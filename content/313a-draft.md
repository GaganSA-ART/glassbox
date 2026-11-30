@@ prefill-decode
say: A model reads your whole prompt in one big parallel pass (prefill), then writes the answer one token at a time (decode), and the two phases strain the hardware in opposite ways.
mixup: Prefill and decode are not two models or two settings. They are two phases of the same forward pass, and the slow, memory-hungry one is the writing, not the reading.
real: In 2024 Patel and colleagues, from Microsoft and the University of Washington, published Splitwise, a study of how LLM services behave on real production traces. They showed that the prompt phase is limited by arithmetic and the token-by-token phase is limited by memory, and that mixing the two on one machine wastes hardware. Their finding became one of the main arguments for serving the two phases separately.

## 1
Think of a chef who gets a long order slip. First she reads the whole slip in one go, taking in every dish at once. That is quick for what it covers, but it uses all her concentration. Then she cooks and plates the dishes one at a time, in order. Each plate needs a trip to the fridge and the pantry, and most of her time goes on walking, not on chopping.

A language model works the same way. First it reads your entire prompt at once. This is called **prefill**. Then it writes the answer one token at a time, and each new token needs a fresh trip to fetch all of the model's settings from memory. This is called **decode**.

Reading is a burst of heavy thinking. Writing is a long trickle of small, repeated trips. Serving a model well means treating the two differently.

?? Which phase happens one token at a time?
- Prefill, because the prompt is read word by word.
- *Decode, because each new token depends on the one before.
- Both phases, equally.
- Neither; the whole answer appears at once.
>> The model cannot pick token 50 until it has chosen token 49, so writing is sequential, while the prompt is already known and can be read together.

## 2
**Prefill** processes every token of the prompt in one parallel pass and builds the [[kv-cache|KV cache]] for them. It ends when the first new token is chosen. **Decode** then repeats: feed in the latest token, reuse the cache for everything earlier, add one new entry to the cache, choose the next token ([[next-token]]).

Why they behave so differently:

- **Prefill is compute-bound.** With thousands of tokens at once, the chip does a great deal of arithmetic for each byte of weights it reads. The arithmetic units are the bottleneck.
- **Decode is memory-bound.** With one token, the chip must still read all the weights (and the whole cache) from memory, but does very little arithmetic with them. The memory speed is the bottleneck ([[hbm]]).

**What users feel.** Prefill sets the **time to first token**: how long before anything appears. Decode sets the **time per output token**: how fast the text streams ([[latency]], [[streaming]]). A long document makes the first wait longer; a long answer makes the whole reply longer.

**How to think about it.** Ask one question of any step: is the chip waiting for numbers to arrive, or for sums to finish? Prefill waits on sums; decode waits on numbers. Almost every serving trick, from [[batching]] to [[speculative|speculative decoding]], is a way of giving decode more arithmetic per byte, or stopping prefill from getting in decode's way. This idea is where [[kv-cache]] meets [[throughput]].

?? Why does a very long prompt mainly delay the first word of the reply?
- The model decodes slowly when prompts are long.
- *Prefill has to process all of the prompt before the first new token can be chosen.
- The answer is written backwards.
- Long prompts reduce the vocabulary.
>> The first token only appears when prefill has finished, so its cost grows with prompt length.

## 3
**A worked example on one H100.** Take a 7-billion-parameter model in 16-bit numbers. Its weights are 7 billion × 2 bytes = 14 GB. An H100 can read about 3.35 TB per second from memory and do roughly 990 trillion arithmetic operations per second in 16-bit (peak figures; real runs reach a fraction of them).

A forward pass costs about 2 operations per parameter per token, so 14 billion operations per token.

| | Prefill, 1,000-token prompt | Decode, 1 token |
|---|---|---|
| Arithmetic | 1,000 × 14 billion = 14 trillion | 14 billion |
| Time if arithmetic-limited | 14 trillion / 990 trillion per s ≈ **14 ms** | 0.014 ms |
| Memory to read | 14 GB of weights | 14 GB of weights |
| Time if memory-limited | 14 GB / 3.35 TB per s ≈ 4.2 ms | **4.2 ms** |
| Operations per byte read | about 1,000 | about 1 |

The chip can do about 990 / 3.35 ≈ 300 operations for each byte it reads before arithmetic becomes the limit. Prefill, at 1,000 per byte, is far above that line, so it is compute-bound. Decode, at about 1, is far below it, so it is memory-bound.

**A reply of 300 tokens.** Prefill about 14 ms at best. Decode 299 more steps × 4.2 ms ≈ 1.26 seconds. So the 1,000 words you read cost almost nothing next to the 300 you write. Real systems are slower than these ideal numbers, but the proportions hold.

?? In the example, why does decoding one token take about 4.2 ms even though it needs almost no arithmetic?
- The arithmetic units are slow.
- *All 14 GB of weights must be read from memory for every token, and memory reads take about 4.2 ms.
- The tokeniser is slow.
- The network connection adds the delay.
>> 14 GB divided by 3.35 TB per second is about 4.2 ms, and that read happens at every step.

## 4
Timing the two phases by hand with a Hugging Face model (greedy, no batching):

```python
import time, torch

def timed(model, ids, n_new=64):
    torch.cuda.synchronize(); t0 = time.perf_counter()
    out = model(input_ids=ids, use_cache=True)                    # prefill
    past, nxt = out.past_key_values, out.logits[:, -1].argmax(-1, keepdim=True)
    torch.cuda.synchronize(); ttft = time.perf_counter() - t0
    t1 = time.perf_counter()
    for _ in range(n_new - 1):                                    # decode
        out = model(input_ids=nxt, past_key_values=past, use_cache=True)
        past, nxt = out.past_key_values, out.logits[:, -1].argmax(-1, keepdim=True)
    torch.cuda.synchronize()
    return ttft, (time.perf_counter() - t1) / (n_new - 1)         # TTFT, TPOT
```

Run it with prompts of 100, 1,000 and 8,000 tokens. TTFT should grow roughly in line with prompt length; TPOT should stay nearly flat, rising slowly as the cache grows.

**The interference problem.** In a real server both phases share GPUs. A big prefill occupies the chip for tens or hundreds of milliseconds, and every user who is mid-answer sees a stall in their stream.

| Technique | What it does | Trade-off |
|---|---|---|
| Continuous batching | Joins new requests into a running batch ([[batching]]) | Prefills still interrupt decodes |
| Chunked prefill | Splits a long prompt into slices mixed with decode steps | Slightly slower first token |
| Prefix caching | Reuses the cache of a shared prefix, such as a system prompt | Needs memory and exact matches ([[paged-attention]]) |
| Disaggregation | Runs the phases on different machines ([[disaggregated]]) | Cache must be moved between them |

**Debugging habits.** Report TTFT and TPOT separately, as percentiles, never as one average. If TTFT spikes under load, look at prefill queueing and prompt lengths. If TPOT is jumpy, look for prefills landing in the middle of decodes. Engines such as vLLM expose both numbers ([[serving-engines]]).

?? A user complains that streaming text sometimes freezes for a moment, then continues. What is a likely cause?
- The model forgot the prompt.
- *Someone else's long prefill is occupying the GPU between this user's decode steps.
- The temperature is too low.
- The tokeniser is rebuilding its vocabulary.
>> Prefills are heavy, and when they share a GPU with decodes they delay the decodes' next steps.

## 5
**Characterising the phases.** Pope and colleagues (2022) at Google analysed how to split large transformer inference across chips, showing that the best layout differs between processing many prompt tokens and generating one token at a time. Patel and colleagues (2024, Splitwise) measured production traces and showed the two phases have very different resource profiles and power use.

**Removing the interference.** Agrawal and colleagues (2024, Sarathi-Serve) proposed chunked prefill with stall-free scheduling: cut prompts into slices sized so that each step mixes a slice with ongoing decodes, keeping streams smooth without wasting the chip. Zhong and colleagues (2024, DistServe) went the other way and put the phases on separate GPUs, tuning each for its own latency target, and argued that the right measure is **goodput**: requests per second that meet both latency targets, not raw throughput.

**What is changing.** Reasoning models write thousands of hidden tokens before answering, which pushes cost towards decode. Long contexts push cost towards prefill and cache size. Agents resend a growing prompt at every step, so reuse of cached prefixes becomes a main lever on cost.

Open: how to schedule mixed workloads fairly, how best to share cache between requests, and whether hardware built specially for decode, with more memory bandwidth and less arithmetic, will beat general GPUs on cost.

?? What does goodput measure in the DistServe argument?
- The raw number of tokens per second regardless of delay.
- *Requests per second that meet both the first-token and per-token latency targets.
- The size of the model.
- How much power the GPU uses.
>> A server that is fast on average but misses latency targets is not serving users well, so only on-target requests count.

@@ disaggregated
say: Disaggregated serving runs the prompt-reading phase and the answer-writing phase on separate groups of machines, so each group can be sized and tuned for its own kind of work.
mixup: Splitting the phases is not splitting the model. Both groups hold a full copy of the model; what moves between them is the KV cache for each request.
real: In 2024 Moonshot AI described Mooncake, the system behind its Kimi chatbot, as a serving design centred on the KV cache, with prefill and decode on separate clusters and a shared pool of cache built from the spare CPU memory and SSDs in its GPU servers. The same year, two research groups, Zhong and colleagues (DistServe) and Patel and colleagues (Splitwise), published the case for the split.

## 1
Picture a restaurant kitchen at lunchtime. Some staff do the heavy prep: chopping, marinating, building each order's base. Others stand at the pass, plating and sending dishes out the door one by one. If every cook does both jobs, prep keeps interrupting plating, and diners wait while a cook is elbow-deep in onions.

A better kitchen has a **prep station** and a **plating station**. The prep station is built for heavy work: big boards, lots of hands. The plating station is built for speed and smoothness. Half-finished dishes are carried from one to the other.

**Disaggregated serving** does this for an AI model. One group of machines reads prompts, which is heavy, bursty work. Another group writes answers, which is steady and needs fast memory. Each can be built and sized for its own job, and neither interrupts the other.

?? Why does the kitchen, and the model server, run better with the work split into two stations?
- Because the cooks are lazy.
- *Heavy bursts of one job no longer interrupt the steady flow of the other, and each station can be tuned for its job.
- Because splitting always halves the cost.
- Because the dishes are smaller.
>> The point is separation of unlike work, so each side stops getting in the other's way.

## 2
In **disaggregated serving**, requests take a two-leg journey:

1. A **prefill worker** reads the prompt and builds its [[kv-cache|KV cache]], then produces the first token.
2. The cache is sent across a fast network link to a **decode worker**.
3. The decode worker writes the rest of the answer, token by token, and streams it back.

Both groups run the same model weights. What differs is how each is configured, because [[prefill-decode|the two phases]] stress a GPU differently: prefill is limited by arithmetic, decode by memory.

**Why bother.**

- **No interference.** A long prompt no longer stalls other users' streams.
- **Separate targets.** Prefill can be tuned for time to first token, decode for time per token.
- **Separate sizing.** If traffic has long prompts and short answers, add prefill machines; if it has short prompts and long answers, add decode machines.

**What it costs.** The cache must travel between machines, so you need a fast interconnect and software to manage the hand-off. For short prompts, the hand-off may not be worth it.

**How to think about it.** It is the old idea of specialising a pipeline, applied to one request's life. It sits inside the large [[serving-engines]], which now ship it as an option, and it exists to lift [[throughput]] without breaking latency promises.

?? What is sent from the prefill worker to the decode worker?
- The model's weights.
- *The KV cache built for the prompt, and the first token.
- The user's password.
- A summary of the answer.
>> Decode needs the cache so it does not have to read the prompt again.

## 3
**How big is the hand-off?** Take Llama 2 7B: 32 layers, 4,096 numbers per token vector, 16-bit values. For each token, each layer stores one key and one value, each 4,096 numbers of 2 bytes:

$$2 \times 32 \times 4096 \times 2 \text{ bytes} = 524{,}288 \text{ bytes} \approx 0.5 \text{ MB per token}$$

For a 2,000-token prompt: about 1 GB of cache to move.

| Link | Speed | Time to move 1 GB |
|---|---|---|
| Ordinary 10 Gbit/s Ethernet | about 1.25 GB/s | about 800 ms |
| 400 Gbit/s network card (InfiniBand or RoCE) | about 50 GB/s | about 20 ms |
| GPU-to-GPU link inside a server (NVLink) | several hundred GB/s | a few ms |

The prefill itself, for 2,000 tokens on this model, takes tens of milliseconds. So with a 400 Gbit/s link the transfer adds a noticeable but acceptable slice; on slow Ethernet it would swamp the gain. That is why this design lives in data centres with fast networking.

**Sizing the two groups.** Suppose one prefill GPU handles 20 requests a second of this size, and one decode GPU holds 40 answers in progress, each lasting 6 seconds. Decode serves 40 / 6 ≈ 6.7 requests a second per GPU. To serve 60 requests a second you need 3 prefill GPUs and 9 decode GPUs. A single mixed pool would have to guess a compromise; here each side is counted separately.

?? On a slow 10 Gbit/s link, why might splitting the phases be a bad idea for a 2,000-token prompt?
- The model would forget the prompt.
- *Moving roughly 1 GB of cache could take around 800 ms, wiping out the benefit.
- Slow links delete the cache.
- Decode needs no cache.
>> Transfer time grows with cache size and falls with link speed, so the split pays off only on fast links.

## 4
**What a deployment looks like.**

- Two pools of workers behind one router. The router sends each new request to a prefill worker, then tells it which decode worker should receive the cache.
- A transfer layer moves cache blocks directly between GPUs. Libraries such as NIXL (from NVIDIA) and the connectors in vLLM and SGLang do this; NVIDIA's Dynamo framework and Mooncake are systems built around the pattern.
- Cache is stored in blocks ([[paged-attention]]), so it can be sent block by block and decode can start as the last blocks land.

```python
# Pseudo-code for a router
def handle(request):
    p = pick_least_loaded(prefill_pool)
    kv_blocks, first_token = p.prefill(request.prompt)
    d = pick_decode_worker(decode_pool, need_blocks=len(kv_blocks))
    d.receive(kv_blocks)                        # network transfer
    return d.decode_stream(first_token, request.max_tokens)
```

**Choices and trade-offs.**

- **Ratio of pools.** Too few prefill workers and first-token time balloons; too few decode workers and streams queue. The ratio should follow the traffic mix and be adjusted as it drifts ([[autoscaling]]).
- **Parallelism per pool.** Prefill often favours splitting one prompt across more GPUs for lower latency; decode often favours larger batches on fewer GPUs.
- **Cache reuse.** A shared store of prefix caches lets repeated system prompts skip prefill entirely.

**Failure modes.** A slow or lossy network stalls every request in flight. A crashed decode worker loses its cache, and the request must be prefilled again. Debug by logging transfer time next to prefill time and decode wait time for each request, and watching queue lengths at both pools.

?? What is the main thing a router must decide for each request in a disaggregated system?
- Which tokeniser to use.
- *Which prefill worker reads the prompt and which decode worker receives its cache and writes the answer.
- Which language the user speaks.
- Whether to delete the model.
>> The two legs happen on different machines, so each request needs a route through both pools.

## 5
**The case for the split.** Zhong and colleagues (2024, DistServe) showed that on shared GPUs the two phases interfere and force one to compromise for the other, and that giving each its own GPUs and its own parallel layout lets a cluster serve more requests within the same latency targets. Patel and colleagues (2024, Splitwise) reached a similar design from the view of cost and power, and also noted that decode can run on older, cheaper hardware.

**Cache as the centre.** Qin and colleagues (2024, Mooncake) built the design around a pool of cache spread over the memory and disks of the cluster, so that prompts sharing a prefix can skip work, and scheduled requests by where their cache already lives. It shows a shift: serving is becoming a problem of moving and storing cache as much as of computing.

**Against the trend.** Agrawal and colleagues (2024, Sarathi-Serve) showed that chunked prefill on a shared pool gets much of the benefit without moving any cache. Which is better depends on prompt lengths, the network, and the targets.

**Heading further.** Some researchers split attention from the feed-forward layers across different machines, since the two parts also have different memory and compute profiles. Hardware makers are also designing chips for each phase.

Open: the best split for mixed and agent-style traffic, cheap and reliable cache transfer at scale, and how to schedule across pools when demand shifts every minute.

?? What did Sarathi-Serve show about the alternative to disaggregation?
- Chunked prefill cannot reduce interference.
- *Chunked prefill on a shared pool removes much of the interference without moving any cache.
- Disaggregation is impossible.
- Decode needs no GPU.
>> Mixing slices of prompts into decode steps keeps streams smooth, so the split is not always needed.

@@ gqa
say: In grouped-query attention, several query heads share one set of keys and values, which shrinks the KV cache several times over with little loss in quality.
mixup: Sharing keys and values does not mean sharing everything. Each query head still has its own queries, so every head can still ask its own question; only the answers it looks up are shared with its group.
real: Meta's Llama 2 70B model, released in July 2023, and the Llama 3 models of 2024 use grouped-query attention with 8 key-value heads. In Llama 2 70B that is 64 query heads sharing 8 key-value heads, which makes the per-token cache 8 times smaller than it would be with a separate pair for every head.

## 1
Imagine a classroom of 64 students, each with a different question for a big reference library. In the old way, every student has their own personal librarian who fetches books and keeps a pile ready on their desk. The desks overflow with piles.

In the new way, 8 librarians each serve a table of 8 students. Every student still asks their own question. But the books fetched for a table are shared, so there are only 8 piles, not 64. The room is much emptier, and the answers are nearly as good because students at one table were often after similar books anyway.

That is **grouped-query attention**. In a model, the "piles" are the stored keys and values for everything written so far, called the KV cache. Sharing them across groups of heads makes the cache several times smaller, so the model can serve more people or read longer texts on the same chip.

?? In the classroom story, what stays separate for each student?
- The books on the table.
- *Their own question.
- The librarian.
- The table.
>> Query heads remain separate, so each can ask something different; only the keys and values are shared.

## 2
In [[multi-head]] attention, each head has its own query, key and value ([[qkv]]). When a model writes, the keys and values of all earlier tokens are kept in the [[kv-cache]], and that store grows with the number of heads, layers and tokens. For long texts and many users it can use more memory than the model's weights.

**Three designs.**

- **Multi-head (MHA)**: every query head has its own key and value head. Best quality, biggest cache.
- **Multi-query (MQA)**: all query heads share a single key and value head. Smallest cache, but quality can drop and training can be less stable.
- **Grouped-query (GQA)**: the middle path. Query heads are divided into $g$ groups, each sharing one key and value head. With $g$ = number of heads you get MHA; with $g = 1$ you get MQA.

**Why it helps.** Writing is limited by how fast data can be read from memory ([[prefill-decode]]). Each new token must read the whole cache, so a smaller cache means faster writing, room for more simultaneous users and for longer texts.

**How to think about it.** Queries are cheap to keep, since they are used once and thrown away. Keys and values are the part that must be stored. So share what is stored, and keep what is private. The size of the saving is the ratio of query heads to key-value heads, and this idea sits where [[attention]], memory limits and [[throughput]] meet.

?? Why does shrinking the cache speed up writing?
- It makes the model smaller.
- *Each new token has to read the whole cache from memory, so less to read means less time.
- It removes the softmax.
- It lowers the temperature.
>> Decoding is limited by memory reads, and the cache is a large part of what is read.

## 3
**Counting the cache.** For each token, each layer stores one key and one value for every key-value head:

$$\text{bytes per token} = 2 \times \text{layers} \times n_{kv} \times d_{head} \times \text{bytes per number}$$

**Llama 2 70B**: 80 layers, 64 query heads, head size 128, 16-bit numbers (2 bytes).

| Design | Key-value heads | Bytes per token | For a 4,096-token chat |
|---|---|---|---|
| Multi-head | 64 | 2 × 80 × 64 × 128 × 2 = 2,621,440 (2.5 MiB) | about 10 GiB |
| **Grouped-query (actual)** | **8** | 2 × 80 × 8 × 128 × 2 = 327,680 (320 KiB) | about 1.25 GiB |
| Multi-query | 1 | 2 × 80 × 1 × 128 × 2 = 40,960 (40 KiB) | about 0.16 GiB |

So grouped-query attention here is 64 / 8 = 8 times smaller than multi-head, at the same layer count and head size.

**What it means in practice.** Suppose 40 GB of GPU memory is free for cache after loading the weights. With multi-head you could hold about 4 simultaneous 4,096-token chats; with grouped-query, about 32. That is the same hardware serving eight times as many people, at the cost of a small change in the model.

**The grouping itself.** Heads 0 to 7 use key-value head 0, heads 8 to 15 use key-value head 1, and so on. When computing, each key-value head's output is simply reused for its 8 query heads.

?? A model has 32 query heads and 8 key-value heads. By what factor is its cache smaller than full multi-head attention with 32 key-value heads?
- 2
- *4
- 8
- 32
>> The cache scales with the number of key-value heads: 32 / 8 = 4 times smaller.

## 4
```python
import torch, torch.nn.functional as F

def gqa(q, k, v, causal=True):
    # q: (batch, n_q_heads, T, d)   k, v: (batch, n_kv_heads, T, d)
    n_q, n_kv = q.shape[1], k.shape[1]
    group = n_q // n_kv                          # query heads per key-value head
    k = k.repeat_interleave(group, dim=1)        # share each K/V across its group
    v = v.repeat_interleave(group, dim=1)
    return F.scaled_dot_product_attention(q, k, v, is_causal=causal)
```

In practice the repeat is not materialised: fused kernels such as FlashAttention read each key-value head once and use it for the whole group ([[flash-attention]]).

**Parameters.** Fewer key-value heads also means smaller key and value projection matrices, so the model has slightly fewer parameters. Many designs add them back elsewhere to keep the size the same.

**Typical settings.** Group sizes of 4 to 8 query heads per key-value head are common. Llama 3 8B uses 32 query heads and 8 key-value heads; Llama 3 70B uses 64 and 8.

**Converting an existing model.** Ainslie and colleagues (2023) showed you can start from a multi-head checkpoint, average the heads in each group into one key-value head, and train a little more, using only a small share of the original training compute ("uptraining").

**Checks.** Compare perplexity and a few benchmarks against the full multi-head version. Measure memory and tokens per second at realistic batch sizes and context lengths, since the gain grows with both. When using tensor parallelism, make sure the number of key-value heads is at least the number of GPUs, or the heads must be duplicated and some saving is lost ([[model-parallel]]).

?? Why can a model with 8 key-value heads suffer when split across 16 GPUs?
- Softmax stops working.
- *There are fewer key-value heads than GPUs, so heads must be copied across devices and part of the saving is lost.
- The weights double in size.
- The tokeniser breaks.
>> Splitting heads across devices needs enough heads to divide evenly.

## 5
**Origins.** Shazeer (2019) proposed multi-query attention in "Fast Transformer Decoding: One Write-Head is All You Need", showing that a single shared key-value head greatly speeds up decoding with a small loss in quality. Ainslie and colleagues (2023) introduced grouped-query attention as the middle path and showed it comes close to multi-head quality at nearly multi-query speed.

**Beyond sharing heads.** DeepSeek-AI's DeepSeek-V2 (2024) introduced multi-head latent attention, which compresses keys and values into a small shared latent vector and rebuilds them when needed. The company reported a much smaller cache than grouped-query attention at equal or better quality. Other directions include storing the cache at lower precision ([[quantisation]]), dropping or merging cache entries for tokens judged unimportant, and sharing cache between layers.

**Different problem, same cause.** Sliding-window attention limits how far back each token looks; state-space models keep a fixed-size memory instead of a growing one ([[ssm]]). All attack the same cost: memory that grows with text length ([[long-context]]).

Open: how far the cache can be squeezed before quality falls, whether the best ratio of query to key-value heads changes with model size, and whether shared designs limit what long-context retrieval can do.

?? What did Ainslie and colleagues (2023) show about converting existing models?
- That conversion needs training from scratch.
- *A multi-head model can be converted to grouped-query by merging head groups and training briefly.
- That grouped-query attention cannot match multi-head quality.
- That the cache grows when heads are shared.
>> The "uptraining" recipe reuses the existing model and needs only a small share of the original compute.

@@ open-weights
say: Open-weight models are ones whose trained weights are published for anyone to download, run and adapt; closed models keep the weights private and sell access through an API.
mixup: Open weights is not the same as open source. You may get the finished model but not the training data, the training code or the freedom to do anything with it, because many releases come with a licence that limits use.
real: In July 2023 Meta released Llama 2, a family of language models up to 70 billion parameters, with downloadable weights under a licence that allowed commercial use but required companies with more than 700 million monthly users to ask Meta for permission. In October 2024 the Open Source Initiative published its first Open Source AI Definition, which asks for more than weights, including detailed information about the training data and the code used to train.

## 1
There are two ways to share a cake. You can sell slices at a counter: people taste it, but they never see the recipe or the oven. Or you can hand out the finished cake whole, so anyone can eat it, cut it up, add icing, or take it to a party.

A language model after training is a huge file of numbers, called its **weights**. Some labs keep that file locked away and let you use the model only through a website or an API, like the counter. Others publish the file, like handing out the whole cake. These are **open-weight** models.

With the file in hand you can run the model on your own computer, change it for your own job, and keep your data to yourself. What you do not automatically get is the recipe: how it was made, and with what ingredients.

?? What can you do with an open-weight model that you cannot with an API-only model?
- Nothing; they are identical.
- *Download the weights, run them on your own machine and adapt them.
- Read the company's private emails.
- Get the training data for free.
>> The weights file is yours to run and change, subject to the licence.

## 2
**Open-weight** means the trained parameters of a model are published and downloadable ([[save-load]]). Today's well-known families include Llama (Meta), Mistral, Qwen (Alibaba), DeepSeek and Gemma (Google). Closed or API-only models keep their weights private.

**Not the same as open source.** Open-source software gives you the code and the right to use, change and share it. For models there are more pieces:

| Piece | Open-weight release usually gives | Fully open release gives |
|---|---|---|
| Weights | Yes | Yes |
| Inference code | Often | Yes |
| Training code | Sometimes | Yes |
| Training data | Rarely | Yes, or full description |
| Licence | Often restricted | A standard open licence |

Examples at the "fully open" end include the OLMo models from the Allen Institute for AI, which publish data and training code with the weights.

**Why people want it.**

- **Privacy and control**: data stays on your own machines ([[self-hosting]], [[local-models]]).
- **Adaptation**: you can [[fine-tuning|fine-tune]] it, including with [[lora]].
- **Cost and stability**: no per-token fee, and the model cannot be changed or withdrawn underneath you.
- **Research**: others can study, test and improve what was built.

**How to think about it.** An open release shares the result of an expensive [[pretraining]] run, which few organisations can afford, so everyone else can build on top of it. It is a way of splitting the cost of the hardest step.

?? A company releases weights under a licence that bans use by very large companies. Is it fully "open source"?
- Yes, any release of weights is open source.
- *No: it is open-weight, but the restriction means it does not meet the usual open-source definition.
- Yes, because the weights are public.
- It is closed, because weights are never shared.
>> Open source requires freedom to use for any purpose; use limits make a release open-weight only.

## 3
**What you actually download.** A model release is a folder of files: the weights (often in several shards in the safetensors format), a config file giving layer counts and sizes, and the tokeniser files. The weights are most of the size.

**Sizing by hand.** Memory for weights = parameters × bytes per parameter.

| Model | 16-bit (2 bytes) | 8-bit (1 byte) | 4-bit (0.5 byte) |
|---|---|---|---|
| 7B | 14 GB | 7 GB | 3.5 GB |
| 70B | 140 GB | 70 GB | 35 GB |
| 405B | 810 GB | 405 GB | about 203 GB |

So a 7-billion-parameter model fits on one 24 GB graphics card at 16 bits, and on a laptop at 4 bits ([[quantisation]]). A 70-billion-parameter model at 16 bits needs two 80 GB cards. Add some memory for the [[kv-cache]] and working space on top.

**Download to answer, in five steps.**

1. Pick a model and check the licence terms.
2. Download the files, for example from the Hugging Face Hub.
3. Load them in a library that runs the model.
4. Tokenise your prompt and generate.
5. Optionally fine-tune on your own data.

**A cost comparison, roughly.** Paying per token has no start-up cost but a bill that grows with use. Running your own hardware has a fixed cost that is spread over every token you serve, so it only wins if the machines stay busy ([[unit-economics]]).

?? Roughly how much memory do the weights of a 7B model need at 4 bits per parameter?
- 14 GB
- 7 GB
- *About 3.5 GB
- 35 GB
>> 7 billion × 0.5 byte is 3.5 billion bytes.

## 4
```python
from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

name = "mistralai/Mistral-7B-Instruct-v0.3"      # check the licence and any access form first
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForCausalLM.from_pretrained(name, torch_dtype=torch.bfloat16, device_map="auto")
msgs = [{"role": "user", "content": "Explain open weights in one sentence."}]
ids = tok.apply_chat_template(msgs, add_generation_prompt=True, return_tensors="pt").to(model.device)
print(tok.decode(model.generate(ids, max_new_tokens=60)[0], skip_special_tokens=True))
```

**Things to check before you build on a release.**

- **Licence**: Apache 2.0 and MIT are permissive; Llama and Gemma licences add conditions and acceptable-use policies; some research-only licences ban commercial use.
- **Format and safety**: prefer safetensors over pickle-based files, which can run code when loaded.
- **Provenance**: check the publisher, and be aware that anyone can upload a modified copy under a similar name.
- **Evaluation**: published benchmark scores may not match your task, and may be affected by contamination ([[contamination]]). Run your own tests ([[evals]]).
- **Serving**: engines such as vLLM, llama.cpp and TGI run most popular architectures ([[serving-engines]]).

**Trade-offs.** You take on operations, security patches, scaling and monitoring. Safety training in the released weights can be removed by fine-tuning, so you also own the guardrails ([[guardrails]]).

?? Why is a safetensors file preferred over a pickle-based weights file?
- It is always smaller.
- *Loading it cannot run arbitrary code hidden in the file.
- It makes the model more accurate.
- It works only on CPUs.
>> Pickle files can execute code on load; safetensors stores only raw numbers.

## 5
**The debate.** Kapoor and colleagues (2024, "On the Societal Impact of Open Foundation Models") argued that policy should look at the marginal risk, meaning the extra harm that open release adds beyond what people could already do with existing tools, and listed benefits such as competition, research and transparency. Others worry that safeguards are easy to remove: Qi and colleagues (2023) showed that fine-tuning can strip a model's safety training with little data, and a released model cannot be recalled.

**Defining it.** The Open Source Initiative's definition (version 1.0, October 2024) says an open-source AI system must let people use, study, modify and share it, and requires access to the weights, the code and detailed information on the training data. Few popular releases meet it, which is why "open-weight" is the more accurate label for most.

**The competitive picture.** The gap between the best open and best closed models has narrowed and widened at different times. DeepSeek's releases in 2024 and 2025 showed that open models can reach near-frontier results at lower training cost, and sharpened debates about national strategy and export controls ([[compute-governance]], [[sovereign-ai]]).

**Open questions.** Whether open release of the most capable models is wise as capabilities grow, what evidence would settle the marginal-risk argument ([[dangerous-capabilities]]), how to attach safeguards that survive fine-tuning, and who will pay for pretraining runs if the results are given away.

?? What is the idea of "marginal risk" in the debate over open models?
- The risk that a model is too small.
- *The extra harm that releasing a model adds, beyond what people could already do with other tools.
- The risk of a licence being broken.
- The cost of downloading weights.
>> It asks policymakers to compare the world with and without the release, not to look at the model's dangers alone.

@@ local-models
say: Quantised open models can run on your own laptop or phone, using tools such as llama.cpp, Ollama and LM Studio, so your data never leaves the device.
mixup: A model on a laptop is not a weaker copy that secretly calls a server. It is the real set of weights, squeezed into fewer bits per number and run locally; it is smaller and a little less accurate than the big hosted models, but fully offline.
real: In March 2023, a few weeks after Meta made its LLaMA weights available to researchers, the developer Georgi Gerganov released llama.cpp, a plain C and C++ program that ran LLaMA on an ordinary MacBook using 4-bit numbers. It started a wave of tools for running language models on personal machines, and its GGUF file format is now widely used for quantised models.

## 1
Think of a huge book you want to carry in your bag. The full edition is the size of a suitcase. But if you write in smaller handwriting, and drop the decorations, you fit the same story in a pocket paperback. A few fine details are lost, but you can read the story anywhere, without a library.

A big AI model is the suitcase edition: its settings, called weights, can fill hundreds of gigabytes. **Quantisation** is the smaller handwriting: it stores each number with fewer bits. A model that needed a rack of server chips can then fit in the memory of a laptop.

Tools such as Ollama and LM Studio do the packing and unpacking for you. You download a model, type a question, and the answer is written on your own machine, with no internet needed. Your words never leave the room.

?? What does quantisation do to a model?
- Teaches it new facts.
- *Stores each number with fewer bits, so the model takes less memory.
- Turns it into a different model.
- Connects it to a server.
>> The same weights are kept at lower precision, trading a little accuracy for a lot of space.

## 2
**Running models locally** means loading an open-weight model ([[open-weights]]) into your own device's memory and generating text there, with no server involved.

Three things make it possible:

- **Open weights**: you need the file ([[open-weights]]).
- **Quantisation**: storing weights in 8, 6, 5 or 4 bits instead of 16 shrinks them by 2 to 4 times ([[quantisation]]).
- **Efficient runtimes**: programs such as llama.cpp (and Apple's MLX) are written to use the CPU, the GPU and the machine's fast memory well.

**Why do it.**

- **Privacy**: sensitive documents stay on the device ([[privacy]]).
- **Offline use**: planes, hospitals, factories and remote sites.
- **Cost**: no per-token bill; electricity only.
- **Control**: the model does not change under you.

**What you give up.** Local models are usually smaller, so they are less capable on hard reasoning and rarely match the best hosted models. Speed depends on your hardware.

**How to think about it.** Running a model is limited by two numbers: how much memory holds the weights, and how fast memory can be read. This is the same story as [[edge|AI on your phone]], now applied to large language models. It is also the first step towards [[self-hosting]], where a team runs a shared model on its own servers.

?? A company must summarise confidential contracts and is not allowed to send them outside its network. Which option fits?
- A public chatbot website.
- *An open-weight model running on its own machines.
- A model that needs an internet connection to a vendor.
- Printing the contracts.
>> A local model keeps the text on the company's own hardware.

## 3
**Will it fit?** Start with the weights, then add working memory.

For a model with about 8 billion parameters:

| Precision | Bits per weight | Memory for weights |
|---|---|---|
| 16-bit | 16 | about 16 GB |
| 8-bit | 8 | about 8 GB |
| 4-bit, simple blocks | about 4.5 | about 4.5 GB |

Why 4.5 and not 4? In llama.cpp's simplest 4-bit format (Q4_0), weights are stored in blocks of 32. Each block holds 32 numbers of 4 bits (16 bytes) plus one 16-bit scale (2 bytes): 18 bytes for 32 weights, or 4.5 bits each. The scale lets the block's small integers be turned back into approximate real numbers.

**Working memory.** The [[kv-cache]] grows with the conversation. For Llama 3 8B it is about 128 KB per token (32 layers, 8 key-value heads of 128 numbers, 16-bit; see [[gqa]]). An 8,000-token chat adds about 1 GB.

So an 8B model at 4-bit with a long chat needs about 5.5 GB: comfortable on a laptop with 16 GB.

**How fast?** Writing is limited by memory speed ([[prefill-decode]]): each token reads all the weights once. A laptop with 200 GB/s of memory bandwidth reading 4.5 GB per token can manage at most 200 / 4.5 ≈ 44 tokens a second. Real speeds are lower, but this ceiling explains why a laptop with fast unified memory beats one with slower memory, and why a 70B model (about 40 GB at 4-bit) runs about ten times slower than an 8B one on the same machine.

?? Roughly what is the maximum speed of a 4.5 GB model on a machine with 200 GB/s memory bandwidth?
- 4.5 tokens per second.
- *About 44 tokens per second.
- 900 tokens per second.
- It cannot run.
>> Each token must read all the weights once, so 200 GB/s divided by 4.5 GB is about 44 reads per second.

## 4
**Three common ways to run models.**

| Tool | What it is | Good for |
|---|---|---|
| llama.cpp | C++ engine, GGUF files, CPU and many GPU types | Control, embedding in apps |
| Ollama | Command-line and local server built on llama.cpp | Quick start, a local API |
| LM Studio | Desktop app with a model browser and chat | Non-programmers |
| MLX | Apple's array framework for Apple silicon | Fast on Mac, fine-tuning |

```bash
ollama run llama3.1:8b          # downloads a 4-bit build on first use
```

```python
# llama-cpp-python: use a GGUF file directly
from llama_cpp import Llama
llm = Llama(model_path="model-Q4_K_M.gguf", n_ctx=8192, n_gpu_layers=-1)
out = llm.create_chat_completion(messages=[{"role": "user", "content": "Hello"}], max_tokens=100)
print(out["choices"][0]["message"]["content"])
```

**Choosing a quantisation.** Names like Q4_K_M and Q5_K_M describe the bit width and block scheme. As a rule, 8-bit is nearly lossless, 5- and 6-bit are very close, and 4-bit is the usual sweet spot. Below about 3 bits quality drops quickly. Dettmers and Zettlemoyer (2023) studied this across many models and found 4-bit to be close to the best trade-off for a given memory budget.

**Method names.** GPTQ and AWQ are ways of choosing the rounding so that the errors that matter most are small ([[quantisation]]). Mixed schemes keep sensitive layers at higher precision.

**Debugging.** If it is slow, check that layers are on the GPU and not the CPU. If it crashes, reduce the context length or the number of layers offloaded. If answers are poor, try a higher-bit file before blaming the model, and check that the correct chat template is applied.

?? Why might a local model give strange answers even though it loaded fine?
- The weights are secretly edited.
- *The chat template may be wrong or the quantisation too aggressive.
- It is connected to the internet.
- Local models cannot answer in English.
>> Chat models expect a specific template, and very low-bit files lose accuracy.

## 5
**Smaller and better.** Small models have improved fast through better data. Microsoft's Phi-3 report (Abdin and colleagues, 2024) described a 3.8-billion-parameter model, trained on heavily filtered and synthetic data, that was small enough to run on a phone after quantisation, with benchmark results reported close to much larger models. Whether those results carry over to real-world, open-ended tasks is still debated.

**Smarter squeezing.** GPTQ (Frantar and colleagues, 2022) and AWQ (Lin and colleagues, 2023) showed that 4-bit weights keep most of a model's quality when rounding is chosen carefully. QLoRA (Dettmers and colleagues, 2023) added fine-tuning on top of a 4-bit base. Research into 2-bit and even ternary weights asks how far the idea goes.

**Where it is heading.** Operating systems and phones now ship small models for tasks like summarising notifications, with larger tasks handed to the cloud. Hybrid designs decide per request which side runs it ([[model-routing]]). Chips with more memory bandwidth are being built for this, and techniques that cut memory reads per token, such as [[speculative|speculative decoding]], help.

**Limits.** Local models are harder to keep up to date and secure, and they give up the scale of the best hosted systems. Phones add heat and battery limits.

Open: how much of everyday AI work can be done well on a device, how to keep small models safe and up to date, and how to verify that private on-device processing is what it claims.

?? What did Dettmers and Zettlemoyer (2023) study?
- How to train 2-bit models from scratch only.
- *How quality changes with bit width at a fixed memory size, finding 4-bit close to the best trade-off.
- How to translate between languages.
- The price of GPUs.
>> Their scaling study compared bit widths across many models and found 4-bit hard to beat for a given memory budget.

@@ arena
say: In an arena, people see two anonymous answers to the same question and pick the better one, and ratings for the models emerge from thousands of those votes.
mixup: A high arena rating does not mean a model is best at your job. It measures what a crowd of voters preferred on the questions they chose to ask, which includes style, length and friendliness as well as correctness.
real: In 2023 a group at UC Berkeley and collaborators, under the name LMSYS, launched Chatbot Arena, a public website where visitors chat with two anonymous models side by side and vote for the better answer. Zheng and colleagues described it that year, and Chiang and colleagues (2024) analysed it as an open platform for evaluating models by human preference. It later became known as LMArena and became one of the most-watched rankings of chatbots.

## 1
Imagine a blind taste test at a fair. You get two cups, labelled only A and B, with no brand names. You sip both and say which you prefer. Thousands of visitors do the same with different pairs. At the end, each drink has a score based on how often it beat the others, and nobody could be swayed by the label.

An **arena** does this for AI chatbots. You type any question you like. Two anonymous models answer. You pick the better answer, or call it a tie. Only then are the names revealed.

One vote tells you little. But thousands of votes, across many pairs, build up a clear ranking.

?? Why are the model names hidden until after you vote?
- To make the answers shorter.
- *So that brand and reputation cannot sway the vote.
- Because the models have no names.
- To save space on the page.
>> Blind comparison keeps voters honest about the answers themselves.

## 2
An **arena** is a live, blind head-to-head comparison:

1. A visitor writes a prompt.
2. Two randomly chosen models answer, names hidden.
3. The visitor votes for A, for B, or for a tie.
4. Votes are fed into a rating system, so each model gets a score.

**Why it caught on.** Fixed [[benchmarks]] have right answers but get used up: models are tuned to them and test questions leak into training data ([[contamination]]). In an arena, real people bring fresh, varied questions, and judge what actually matters to them. It is a very large blind [[ab-test|A/B test]].

**What it is good for.** Measuring general helpfulness, tone and chat quality, and spotting big differences between models.

**What it is not.** It is not a test of correctness on hard questions that voters cannot check, and the crowd is not a random sample of the world. People who visit tend to be technical and to ask about code, writing and curiosity.

**How to think about it.** A benchmark asks "can the model get the answer I know?". An arena asks "which answer would people rather get?". They answer different questions, and the useful move is to read both, then run your own tests on your own task ([[evals]], [[llm-judge]]).

?? What is a main advantage of an arena over a fixed benchmark?
- It has right answers for every question.
- *It uses fresh, varied questions from real people, so models cannot simply memorise it.
- It is free of any bias.
- It needs no votes.
>> Open-ended prompts from the public are hard to train on in advance.

## 3
**From votes to ratings: the Elo idea.** Every model starts at 1000. The expected chance that A beats B is

$$E_A = \frac{1}{1 + 10^{(R_B - R_A)/400}}$$

After a battle, A's rating moves by $K\,(S_A - E_A)$, where $S_A$ is 1 for a win, 0.5 for a tie and 0 for a loss, and $K$ is a step size, here 32.

**One example.** Model A is rated 1100, model B is 1000. A is expected to win with probability $1/(1 + 10^{-0.25}) = 1/1.562 \approx 0.64$.

- If A wins as expected: A gains $32 \times (1 - 0.64) = 11.5$ points.
- If B wins, an upset: B gains $32 \times 0.64 = 20.5$ points, and A loses the same.

Surprising results move ratings more.

**How many votes are enough?** Suppose A beats B in 60% of votes. The uncertainty in a win rate is about $\sqrt{0.6 \times 0.4 / n}$, and a 95% interval is roughly twice that.

| Votes n | Interval around 60% |
|---|---|
| 100 | about 50% to 70% |
| 1,000 | about 57% to 63% |
| 10,000 | about 59% to 61% |

With 100 votes you cannot even be sure A is better. Two models whose ratings are within each other's error are effectively tied, which is why good leaderboards show intervals and not just ranks.

?? With 100 votes and a 60% win rate, can you be confident that model A is truly better?
- Yes, 60% is clearly above 50%.
- *No, the interval of roughly 50% to 70% still includes a 50-50 split.
- Yes, because 100 is a big number.
- No, because win rates can't be computed.
>> With so few votes, chance alone can produce 60% from two equal models.

## 4
Online Elo depends on the order of votes. The arena's published rankings use a more stable approach, the **Bradley-Terry model**, fitted on all votes at once: the chance A beats B is $\sigma(\theta_A - \theta_B)$. This is a logistic regression.

```python
import numpy as np
from sklearn.linear_model import LogisticRegression

# battles: list of (model_a, model_b, winner) with winner "a" or "b"; ties dropped here
models = sorted({m for a, b, _ in battles for m in (a, b)})
ix = {m: i for i, m in enumerate(models)}
X = np.zeros((len(battles), len(models))); y = np.zeros(len(battles))
for r, (a, b, w) in enumerate(battles):
    X[r, ix[a]], X[r, ix[b]] = 1, -1
    y[r] = 1 if w == "a" else 0
fit = LogisticRegression(fit_intercept=False, C=1e6).fit(X, y)
elo = 1000 + 400 * fit.coef_[0] / np.log(10)      # convert to the familiar Elo scale
```

Resample the battles many times (a bootstrap) and refit to get intervals around each score ([[bootstrap]]).

**Biases to control for.**

- **Style**: people tend to prefer longer, more formatted answers. Li and colleagues (2024) added "style control" to the arena, which adjusts for answer length and formatting, and the ranking shifts.
- **Prompt mix**: coding, maths and long prompts can be analysed as separate categories, because the best model differs between them.
- **Voter noise and gaming**: duplicates, spam and coordinated voting must be filtered.
- **Pair selection**: sampling pairs unevenly makes some ratings more precise than others.

**Practical use.** Pick candidates from the arena, then test on your own prompts with a blind comparison, your own rubric ([[rubrics]]) and enough examples to see past noise.

?? Why do arena designers apply "style control"?
- To make answers longer.
- *Voters tend to prefer long, well-formatted answers, so rankings may reflect presentation, not just quality.
- To hide model names.
- To reduce the number of votes.
>> Adjusting for length and formatting separates how an answer looks from how good it is.

## 5
**Origins.** Zheng and colleagues (2023) introduced MT-Bench and the arena together, and showed that strong language models used as judges agreed with human preferences about as often as humans agreed with each other, which made cheap automatic comparison possible ([[llm-judge]]). Chiang and colleagues (2024) described the arena's statistical methods and analysed its votes.

**Style and substance.** Li and colleagues (2024) showed that answer length and markdown formatting affect votes, and proposed controlling for them. When they did, some models' positions changed.

**Can it be gamed?** Singh and colleagues (2025, "The Leaderboard Illusion") argued that a few large providers tested many private variants and published only the best, and received much more of the arena's battle data than others, which distorts comparisons and can lead to tuning for the arena itself. The platform's maintainers have disputed parts of the analysis and changed some policies. Voters can also be steered by a model's style, as people learn to recognise it.

**New directions.** Arenas for specific tasks: coding with live running, search, image generation, and agents acting on websites. Researchers are also studying how to weight votes by expertise and how to detect low-effort votes.

Open: how to rank models fairly when many voters cannot judge correctness, how to stop a public target from being tuned for, and how to join vote-based and answer-checked evidence into one picture.

?? What did Singh and colleagues (2025) argue in "The Leaderboard Illusion"?
- Arenas are perfectly fair.
- *Some providers could test many private variants and gain more data, which can distort the rankings.
- Models should never be compared.
- Votes cannot be counted.
>> Unequal access to testing and data can make a public leaderboard misleading.

@@ mfu
say: Model FLOPs utilisation (MFU) is the share of a chip's peak arithmetic speed that a training run actually turns into useful model work.
mixup: A busy GPU is not an efficient GPU. A chip can show 100% "utilisation" in a monitoring tool while doing only a small fraction of its possible arithmetic, because that tool only checks whether something is running, not how much work it does.
real: The PaLM paper (Chowdhery and colleagues, 2022) introduced MFU as a way to compare training efficiency across different hardware and model designs, and reported 46.2% MFU for training the 540-billion-parameter PaLM on 6,144 TPU v4 chips. Meta's Llama 3 paper (2024) reported 38% to 43% on up to 16,000 H100 GPUs. Even the best-run frontier training uses well under all of the peak.

## 1
Picture a delivery lorry that could carry 10 tonnes. On a typical day it carries 4. It stops at red lights, waits while it is loaded, drives half-empty back to the depot. The engine is on all day, and the driver is "busy", but only 40% of the lorry's capacity is used for deliveries.

A graphics chip used to train a model is the lorry. Its maker states a **peak** number: the most arithmetic it could do each second. Real training never reaches it. Chips wait for data from memory, wait for messages from other chips, and spend time on bookkeeping.

**MFU** is the honest score: of the arithmetic the chip could do in a second, what share went into the model's real work? 40% means the lorry is carrying four tonnes of ten.

?? What does an MFU of 40% mean?
- The chip is switched on 40% of the time.
- *40% of the chip's peak arithmetic rate went into useful model computation.
- 40% of the training data was used.
- The model is 40% accurate.
>> It compares the useful work done with the maximum the hardware could do.

## 2
**MFU** (model FLOPs utilisation) is

$$\text{MFU} = \frac{\text{FLOPs the model needs per second, at the measured speed}}{\text{peak FLOPs per second of the hardware}}$$

The top is worked out from the model's size and the measured number of tokens per second ([[flops]]). It counts only the arithmetic the model needs in theory, not extra work caused by tricks such as recomputing results to save memory. A closely related number, hardware FLOPs utilisation (HFU), counts that extra work too.

**Why it matters.** Training a large model costs millions of dollars in chip time. Moving from 25% to 45% MFU means the same run finishes in a little over half the time, or costs about 44% less. Because MFU does not depend on the model's size, it also lets you compare setups fairly.

**What it is not.** The "GPU utilisation" shown by monitoring tools reports the share of time any work was running. A kernel that barely uses the chip still counts as busy. MFU is stricter and more useful.

**Why it is never 100%.** Waiting for memory, [[interconnects|communication between chips]], data loading, operations that are not matrix multiplications, and idle gaps between steps.

**How to think about it.** MFU is the bridge between the [[flops|compute budget]] you plan and the time and money you spend. [[profiling|Profiling]] tells you where the missing percentage went. Understanding it also tells you why smart training systems overlap communication with arithmetic.

?? Why is "GPU utilisation" in a monitoring tool not the same as MFU?
- It measures memory only.
- *It shows whether the GPU was running anything, not how much useful arithmetic it did.
- It is always lower.
- It is the same number under another name.
>> A chip can be busy with small or wasteful work and still show full utilisation.

## 3
**Measuring MFU by hand.** Use the rule from the compute budget: a training step costs about $6N$ FLOPs per token for a model with $N$ parameters (forward 2N, backward 4N), ignoring the smaller attention term.

Take a 13-billion-parameter model on A100 GPUs. An A100's peak in bf16 is 312 trillion FLOPs a second.

- Measured: 1,500 tokens per second per GPU.
- Useful FLOPs per second: $6 \times 13\times10^9 \times 1500 = 1.17\times10^{14}$, that is 117 trillion.
- MFU $= 117 / 312 = 0.375$, or **37.5%**.

**What an improvement is worth.** Training on 1 trillion tokens needs $6 \times 13\times10^9 \times 10^{12} = 7.8\times10^{22}$ FLOPs.

| MFU | FLOPs per GPU-second | GPU-hours | On 1,000 GPUs |
|---|---|---|---|
| 25% | 78 trillion | about 278,000 | about 11.6 days |
| 37.5% | 117 trillion | about 185,000 | about 7.7 days |
| 50% | 156 trillion | about 139,000 | about 5.8 days |

From 25% to 50% saves about 139,000 GPU-hours. At an illustrative two dollars per GPU-hour, that is roughly 280,000 dollars on one modest run.

**A pipeline example of lost time.** If a model is split over $p = 4$ stages and each batch has $m = 16$ micro-batches, the fraction of time lost to the pipeline "bubble" is $(p-1)/(m+p-1) = 3/19 \approx 16\%$. That alone caps the MFU.

?? A run measures 100 trillion useful FLOPs per second on a chip whose peak is 400 trillion. What is its MFU?
- 4%
- 40%
- *25%
- 75%
>> 100 divided by 400 is 0.25.

## 4
```python
def mfu(params, tokens_per_sec_per_gpu, peak_flops, layers=None, d_model=None, seq=None):
    flops_per_token = 6 * params
    if layers:                                    # add the attention term if you want precision
        flops_per_token += 12 * layers * d_model * seq
    return flops_per_token * tokens_per_sec_per_gpu / peak_flops

print(mfu(13e9, 1500, 312e12))     # about 0.375
```

**Use the right peak.** Use the dense (non-sparse) peak for the precision you train in. Datasheet figures that assume structured sparsity are twice the dense figure and make MFU look half as big for no reason. If training in FP8, the peak is higher and the same run scores a lower MFU.

**Where the missing percent goes, and what practitioners do.**

| Loss | Typical cause | Fix |
|---|---|---|
| Waiting for data | Slow storage or data loading | More loader workers, prefetching, local caching |
| Small kernels | Many tiny operations, launch overhead | Fused kernels, `torch.compile`, FlashAttention ([[flash-attention]]) |
| Communication | Gradient or tensor exchange between chips | Overlap with compute, better placement ([[interconnects]], [[fsdp]]) |
| Pipeline bubbles | Stages idle during fill and drain | More micro-batches, interleaved schedules ([[pipeline-parallel]]) |
| Stragglers | One slow chip stalls all | Health checks, replacing bad nodes |
| Recomputation | Activation checkpointing ([[grad-checkpointing]]) | Checkpoint only what must be |

**Workflow.** Measure MFU on a small run first. Use the profiler to find gaps in the GPU timeline ([[profiling]]). Change one thing at a time. Watch MFU as a standing metric in dashboards, since drops reveal failing hardware before anything crashes.

**Typical numbers.** Well-tuned large runs reach roughly 35% to 55%. Below 20% usually means something is wrong.

?? A datasheet quotes a peak twice as large because it assumes sparsity your training does not use. What happens to MFU if you use that number?
- It doubles.
- *It halves, because you divide by a peak you cannot reach.
- It stays the same.
- It becomes negative.
>> A larger denominator makes the same work look like a smaller share.

## 5
**Reference points.** Chowdhery and colleagues (2022) reported 46.2% MFU for PaLM on TPU v4. Korthikanti and colleagues (2022, NVIDIA) separated model from hardware utilisation and showed how selective recomputation of activations cuts wasted work. Dao (2023, FlashAttention-2) reported GPT-style training at about 225 trillion FLOPs a second per A100, roughly 72% of peak. Jiang and colleagues (2024, MegaScale from ByteDance) reported about 55% MFU on a 175-billion-parameter model across more than 12,000 GPUs, stressing that at that scale the work is as much about failures, stragglers and diagnosis as about kernels. The Llama 3 report (2024) put Meta's runs at 38% to 43%.

**Why it gets harder at scale.** As more chips cooperate, communication grows and one slow chip delays all. Faster arithmetic in new chips outpaces memory and network speed, so the same software scores lower on newer hardware until it is tuned for it.

**Beyond a single number.** MFU says nothing about whether the arithmetic was well spent. Better data, better architectures and better training recipes may matter more than a few more percent. Mixture-of-experts models and low-precision training make the "model FLOPs" count itself a matter of convention ([[moe]], [[mixed-precision]]).

Open: agreed standards for counting FLOPs across architectures, sustaining high utilisation across very large and unreliable clusters, and measuring efficiency in terms of progress per dollar and per kilowatt-hour instead of per peak FLOP ([[energy]]).

?? Why does MFU use "model FLOPs" and not all the arithmetic performed?
- Extra work is impossible.
- *So that setups can be compared fairly without rewarding wasted recomputation.
- Because model FLOPs are easier to hide.
- Because hardware FLOPs are always lower.
>> Counting only the work the model needs means recomputation tricks cannot inflate the score.

@@ loss-spikes
say: A loss spike is a sudden jump in the training loss during a long run, and teams recover from it by rolling back to a saved checkpoint and, often, skipping the data that triggered it.
mixup: A spike is not always a bug in the code or bad data. Often the training is simply unstable at that moment, for example from the optimiser's running averages getting out of step with the gradients, and the same data may train fine on a retry.
real: The PaLM paper (Chowdhery and colleagues, 2022) reported that its 540-billion-parameter model's loss spiked about 20 times during training, even with gradient clipping. The team's fix was to restart from a checkpoint saved roughly 100 steps before the spike and skip a few hundred batches of data. When they fed the same batches to the model from a different, earlier checkpoint, the spike did not return, which showed it came from a mix of the data and the model's state at that moment, not from the data alone. Meta's team published a logbook of the many restarts and manual fixes in its OPT-175B run.

## 1
Imagine walking a long, steady mountain path with a heavy backpack. Most of the time you move forward without trouble. Then, with no warning, you step on loose gravel and your feet shoot out. You are suddenly far down the slope, and in the dust you can no longer even see the path.

A big training run is a very long walk, taking weeks and costing millions of dollars. The **loss**, the number measuring how wrong the model is, normally drifts slowly down. A **loss spike** is the slip: the number suddenly shoots up, and the model forgets much of what it had learned.

Sometimes the model climbs back by itself. Sometimes it never does. So teams save their position often, like leaving flags along the trail, and when a bad slip happens they walk back to the last flag and try that stretch again, perhaps by a slightly different way.

?? What should a team do if a loss spike does not recover on its own?
- Keep training and hope.
- *Go back to an earlier saved checkpoint and resume, often skipping the data around the spike.
- Delete the model.
- Raise the learning rate.
>> Checkpoints let the run return to a healthy state, and skipping or changing the data around the spike often avoids repeating it.

## 2
During pretraining ([[pretraining]]) the loss should fall smoothly with small wiggles. A **loss spike** is a sharp, sudden rise, often several times the usual value, which may last a few steps or the rest of the run.

**Why they happen.** There is rarely one cause. Common contributors:

- **Large updates**: a few bad batches or an unlucky gradient push the weights too far.
- **Optimiser state out of date**: Adam keeps running averages of gradients and their squares ([[optimisers]]). If a parameter's gradients were tiny for a long time and then become large, the update can be too big.
- **Growing internal values**: attention scores or activations get so large that [[softmax]] saturates and gradients become sharp.
- **Numerical limits**: low-precision numbers overflow ([[mixed-precision]]).
- **Data**: odd or repeated batches.

**Standard defences.**

- [[grad-clipping|Gradient clipping]] caps the size of each update.
- Lower learning rates and warm-up ([[lr-schedules]]).
- Normalising queries and keys before attention.
- Frequent [[checkpoints]], and automatic detection.

**How to think about it.** A spike is a symptom that a very large run is operating near the edge of stability ([[failures]]). It is what [[debugging-nets]] looks like when each experiment costs a small fortune: you cannot easily rerun it, so you build rollback and monitoring in advance.

?? Why do large runs save checkpoints frequently?
- To make the model larger.
- *So that after a spike or hardware failure they can resume from a recent good state, losing little work.
- To compress the data.
- To reduce the learning rate.
>> The shorter the gap between checkpoints, the less compute is thrown away on a rollback.

## 3
**A spike, step by step.** A run saves a checkpoint every 1,000 steps. Each step takes 4 seconds on 1,000 GPUs.

| Step | Loss | Note |
|---|---|---|
| 3,000 | 2.26 | checkpoint saved |
| 3,100 | 2.27 | normal |
| 3,150 | 2.90 | warning: rising |
| 3,200 | 5.40 | clear spike |

A simple monitor flags a problem when the loss exceeds the average of the last 100 steps by, say, 25%. Here it triggers around step 3,150.

**The rollback.** Resume from step 3,000. The run lost 200 steps of work, if stopped at 3,200:

- Repeat work: 200 steps × 4 s = 800 s.
- Restart time (reload checkpoint, rebuild jobs): suppose 15 minutes = 900 s.
- Total lost: 1,700 s on 1,000 GPUs, about $1{,}700 \times 1000 / 3600 \approx 472$ GPU-hours.

**Skipping data.** On the restart, the loader jumps forward past the batches around the spike, for example steps 3,100 to 3,400, so the model does not meet the same combination again. If it spikes again at the same place after a retry, look at the data. If it does not, the cause was the state of the model.

**Choosing the checkpoint gap.** Saving more often costs time writing files; saving less often costs more work lost per spike. If a spike happens once every 2 days on average and a save takes 1 minute, then saving every 500 steps (about 33 minutes) loses about 17 minutes per spike, on average, plus the cost of writing.

?? In the example, why is it sensible to skip some batches after rolling back?
- To make the run shorter.
- *The same data at the same model state may trigger the spike again, so moving past it reduces the chance.
- Because those batches are always corrupt.
- Because the model has already learned them.
>> A spike often comes from data meeting a fragile model state, so avoiding that combination helps.

## 4
**Detecting it.** Log loss, gradient norm and per-layer statistics every step. Alert on loss above a rolling baseline, on gradient-norm outliers, and on non-finite values. A rising gradient norm often appears before the loss itself jumps.

```python
from collections import deque

window = deque(maxlen=100)

def check(loss, grad_norm, step):
    base = sum(window) / len(window) if window else loss
    window.append(loss)
    if not (loss == loss) or loss > 1.25 * base:      # NaN or 25% above baseline
        return "rollback"
    if grad_norm > 5 * median_grad_norm():             # leading indicator
        return "warn"
    return "ok"
```

**Fixes that practitioners use.**

| Fix | What it does |
|---|---|
| Gradient clipping (norm 1.0 is a common setting) | Caps the update size |
| Lower Adam beta2, such as 0.95, and a suitable epsilon | Lets the optimiser react faster to changing gradients |
| Z-loss, a small penalty on the size of the output logits (used in PaLM) | Keeps output scores from drifting large |
| QK-normalisation | Normalises queries and keys before attention, preventing huge attention scores (Dehghani and colleagues, 2023; Wortsman and colleagues, 2023) |
| Embedding gradient shrink | Scales down the gradient reaching the embeddings (GLM-130B, Zeng and colleagues, 2022) |
| Smaller learning rate, longer warm-up | Reduces step size ([[lr-schedules]]) |
| Bit-exact data order and skip lists | Makes retries reproducible and lets you avoid trouble spots ([[determinism]]) |

**Test small first.** Wortsman and colleagues (2023) showed that instabilities seen in huge models can be reproduced in small models run at high learning rates, which lets teams test fixes cheaply before the real run.

**Debugging order.** Check the data around the spike, then the numerics (any infinities), then the optimiser state, then recent changes to the code or hardware ([[debugging-nets]]).

?? What does z-loss do?
- It speeds up data loading.
- *It adds a small penalty on the size of the output logits so they do not drift to very large values.
- It deletes the spike from the plot.
- It doubles the learning rate.
>> Keeping the final scores small avoids numerical trouble in the softmax.

## 5
**What the big reports tell us.** Chowdhery and colleagues (2022) reported the PaLM restarts and the skip-and-replay fix. Zhang and colleagues (2022) published the OPT-175B logbook, an unusually frank day-by-day record of hardware failures, restarts and manual changes to the learning rate. Zeng and colleagues (2022, GLM-130B) described gradient shrinking on embeddings after seeing early loss collapse.

**Why Adam spikes.** Molybog and colleagues (2023) tied divergence in large runs to Adam itself, finding that it can reach a state where its update is large and unrelated to the useful descent direction, which is more likely in deep models trained with large batches. Wortsman and colleagues (2023) showed that growth of attention logits and drift in output logits are two reproducible causes, both preventable with normalisation and small penalties. Takase and colleagues (2023) examined why some designs avoid spikes.

**Open questions.** Whether spikes are a normal part of how optimisation finds sharper valleys of the loss, or only a problem to be removed ([[loss-landscape]]). Whether stability fixes cost quality at the largest scales. And how to predict from a small run whether a large one will blow up. As runs get bigger, with hundreds of thousands of chips and low-precision arithmetic, instabilities grow more costly, so understanding them has become part of making giant runs reliable.

?? What did Wortsman and colleagues (2023) show about instability?
- Spikes only occur in models over a trillion parameters.
- *Instabilities such as growing attention logits can be reproduced in small models at high learning rates, so fixes can be tested cheaply.
- Spikes cannot be prevented.
- Adam is never involved.
>> Studying small models makes the causes visible and fixes testable before spending on a giant run.

@@ nlp-tasks
say: Translation, sentiment, summarising, question answering and information extraction were once separate systems; a single language model now does them all from a plain-language instruction.
mixup: Classic tasks have not disappeared, and their measures still matter. What changed is that one general model replaced many special-purpose ones, so the task is now chosen by the prompt, but you still have to measure how well it is done, task by task.
real: In 2019 Raffel and colleagues at Google published T5, which recast every language task as text in, text out. A translation request began with a phrase such as "translate English to German:", a classification request named the task in the same way, and one model with one training recipe handled all of them. The idea of "one model, many tasks, chosen by the instruction" is now how chat assistants work.

## 1
Imagine a town where every job has its own specialist. One person only translates French into English. Another only reads reviews and says whether they are happy or angry. A third only shortens long letters. A fourth only finds names and dates in contracts. To get five jobs done you must find five people.

Then someone arrives who has read an enormous library and can do all five. You simply say what you want: "Translate this", "Is this review happy?", "Shorten this letter", "List the names and dates".

That is what has happened in language AI. These five jobs, **translation, sentiment, summarising, question answering and extraction**, were each once a separate system, built by separate teams. A **language model** now handles all of them. The task is no longer a different machine, only a different instruction.

?? What changed about classic language tasks?
- They stopped being useful.
- *One general language model now handles them, with the task given as an instruction.
- They became impossible.
- Each one now needs a bigger computer.
>> A single model trained on text can follow an instruction to do any of them.

## 2
The classic tasks, in plain words:

| Task | What goes in | What comes out |
|---|---|---|
| **Translation** | Text in one language | The same meaning in another |
| **Sentiment analysis** | A review, message or post | Positive, negative or neutral |
| **Summarising** | A long text | A short text with the main points |
| **Question answering** | A question, often with a passage | An answer |
| **Information extraction** | A document | Names, dates, amounts, relations, as structured fields |

**How it used to work.** Each task had its own model, its own labelled data and its own tests. A translation system could not do sentiment. Teams built pipelines: tokenise, tag the parts of speech, find names, then classify.

**How it works now.** A [[language-model]] is told what to do in the [[prompt]]. All five tasks become "continue the text in the right way". This is possible because predicting text well ([[next-token]]) forces a model to learn grammar, meaning, and many languages.

**What did not change: you still need to measure.** Each task has its own measures ([[metrics]]): BLEU for translation, accuracy or F1 for sentiment and extraction, ROUGE for summaries, exact-match for answers. A general model can be excellent at one and poor at another, in a language, or on your kind of text.

**How to think about it.** These tasks are the standard exercises that show what a language model can do, and the older ones still give you ways to test it. The question is no longer "which system?" but "which instruction, and how do I check the result?".

?? A team wants to test a model's sentiment ability. What do they still need?
- Nothing, since general models are always right.
- *Labelled examples and a metric such as accuracy or F1, to measure how well it does on their kind of text.
- A separate sentiment model.
- To retrain the tokeniser.
>> One model for many tasks does not remove the need to measure each task.

## 3
**Two metrics by hand.**

*Sentiment, with F1.* A model labels 100 reviews. 40 are truly positive. It says "positive" for 45 reviews, and 36 of those are right.

- Precision = 36 / 45 = 0.80 (of what it called positive, how much was).
- Recall = 36 / 40 = 0.90 (of the real positives, how many it found).
- F1 = $2 \times 0.80 \times 0.90 / (0.80 + 0.90) \approx 0.847$.

*Translation, with a simplified BLEU idea.* Reference: "there is a cat on the mat". Model output: "the cat is on the mat".

Count each output word, but only as often as it appears in the reference (the "clip"):

| Output word | In output | In reference | Counted |
|---|---|---|---|
| the | 2 | 1 | 1 |
| cat | 1 | 1 | 1 |
| is | 1 | 1 | 1 |
| on | 1 | 1 | 1 |
| mat | 1 | 1 | 1 |

Counted: 5 of 6 output words, so unigram precision is 5/6 ≈ 0.83. Real BLEU (Papineni and colleagues, 2002) combines such precisions for word pairs, triples and quadruples and adds a penalty for outputs that are too short. Note what it misses: a perfect translation worded differently would score low.

**One model, five prompts.**

| Task | Prompt idea |
|---|---|
| Translate | "Translate to French: ..." |
| Sentiment | "Is this review positive, negative or neutral? Answer with one word." |
| Summarise | "Summarise in two sentences." |
| Answer | "Using the passage, answer the question." |
| Extract | "List every person and date as JSON." |

?? A model calls 50 reviews positive, and 30 of them truly are. There are 60 truly positive reviews. What is the recall?
- 30 / 50 = 0.60
- *30 / 60 = 0.50
- 50 / 60 = 0.83
- 60 / 30 = 2
>> Recall is the share of real positives found: 30 out of 60.

## 4
```python
def ask(llm, instruction, text, **kw):
    return llm(f"{instruction}\n\n{text}", **kw)

review = "The battery is great but the screen scratches too easily."
print(ask(llm, "Label the sentiment as positive, negative or mixed. One word.", review))
print(ask(llm, "Translate to Arabic.", review))
print(ask(llm, "Return JSON with keys product_part and complaint.", review))
```

**Choosing metrics by task.**

| Task | Common metrics | Weakness |
|---|---|---|
| Translation | BLEU, chrF, learned metrics such as COMET (Rei and colleagues, 2020) | Overlap metrics punish valid rewordings |
| Sentiment | Accuracy, macro-F1 ([[confusion-matrix]]) | Sarcasm and mixed opinions |
| Summarising | ROUGE (Lin, 2004), human ratings, model judges ([[llm-judge]]) | ROUGE rewards copying; faithfulness needs separate checks ([[faithfulness]]) |
| Question answering | Exact match, F1 (SQuAD, Rajpurkar and colleagues, 2016) | Correct answers worded differently |
| Extraction | Precision and recall on fields | Format errors; use [[structured-output]] |

**Practical advice.**

- **Keep a golden set**: 100 to 500 real examples with checked answers, and re-run it on every model or prompt change ([[golden-sets]]).
- **Compare with a small specialist.** For high-volume, narrow tasks such as sentiment, a small fine-tuned model can be cheaper and faster than a large general one ([[tune-or-retrieve]]).
- **Check languages separately.** Quality varies widely across languages ([[multilingual]]).
- **Check for invented content** in summaries and extractions.

?? Why is ROUGE a weak judge of summaries on its own?
- It only works on short texts.
- *It rewards word overlap, so it can score copying highly and miss invented claims.
- It requires a GPU.
- It cannot be calculated.
>> Overlap with a reference does not show whether each claim is supported.

## 5
**The unification.** Raffel and colleagues (2019, T5) showed that one text-to-text model could handle many tasks. Brown and colleagues (2020, GPT-3) showed that a large model could do many of them from a few examples in the prompt, with no task-specific training ([[in-context]]). Instruction tuning then made it work from a plain request ([[instruction-tuning]]).

**How good is it?** Goyal, Li and Durrett (2022) found that readers preferred GPT-3 summaries of news to those of specialised models trained on thousands of examples, and that the usual reference summaries and automatic scores had become a poor yardstick. Zhang and colleagues (2023) reported that instruction-tuned models' news summaries were comparable to those of freelance writers. For translation, Hendy and colleagues (2023) found GPT models competitive with strong dedicated systems for high-resource languages, but weaker for many low-resource ones, where specialised work such as Meta's NLLB (2022), covering 200 languages, remains important.

**What is hard.** Evaluation, above all. Reference-based metrics fail when the output is better than the reference. Model judges bring their own biases. Summaries and extractions can look right while containing unsupported statements. Long documents, rare languages, specialised vocabulary and exact numbers remain weak spots.

Open: how to measure open-ended text quality reliably, how to cover low-resource languages, and how to guarantee that a summary or an extraction says only what the source says.

?? What did Goyal, Li and Durrett (2022) find about news summaries?
- Specialised models always won.
- *Readers preferred GPT-3 summaries to those of specialised models, and old reference-based scores became unreliable.
- Summaries cannot be evaluated.
- GPT-3 could not summarise.
>> General models had improved to the point that the old benchmarks no longer tracked what people preferred.

@@ actor-critic
say: In actor-critic methods one network, the actor, chooses actions while another, the critic, judges how good the situation is, so the actor learns from steadier feedback than raw rewards give.
mixup: The critic does not choose actions and is not the final judge of what is right. It is a learned estimate of how well things are going, used to tell the actor whether its last action turned out better or worse than expected.
real: In 1983 Barto, Sutton and Anderson published a learning system with two parts, an "adaptive search element" that chose actions and an "adaptive critic element" that learned to predict future reward and turned it into a better teaching signal. It learned to balance a pole on a moving cart from nothing but failure signals. That two-part design, now called actor-critic, is the ancestor of the methods used to train game-playing agents and, in modified form, language models.

## 1
Imagine learning to throw darts with a friend watching. You are the thrower, the **actor**. Your friend is the **critic**. Each throw, you try something, and your friend says, "That was better than your usual," or "Worse than usual."

If you only had the final score of the whole game, you would not know which throws helped. Your friend's running comments turn a distant, noisy result into quick, useful feedback after every throw.

Your friend also learns. At first they guess badly what a "normal" throw scores. After many throws they get good at it, and their comments become more accurate, which makes you improve faster.

In AI, an **actor-critic** method has the same two parts: a network that acts, and a network that judges how things are going.

?? In the dart story, what does the critic's comment "better than your usual" tell the actor?
- The final score of the game.
- *Whether the last throw did better or worse than expected, so the actor knows which way to adjust.
- That the game is over.
- Nothing, it is just encouragement.
>> The comparison with what was expected is the useful teaching signal.

## 2
In reinforcement learning an agent acts, gets rewards, and wants to do well over time ([[reinforcement]]). Two families of method:

- **[[policy-gradient|Policy gradients]]** adjust the policy (the rule for choosing actions) directly, pushing up the chance of actions that led to high reward. Simple, but the signal is very noisy.
- **Value learning**, such as [[q-learning]], learns how good each situation or action is, and acts on that.

**Actor-critic** joins them:

- the **actor** is a policy $\pi(a \mid s)$: it chooses actions;
- the **critic** is a value estimate $V(s)$: it predicts the future reward from a state.

After each step the critic computes a **surprise**, called the TD error:

$$\delta = r + \gamma V(s') - V(s)$$

If $\delta > 0$, things went better than the critic expected, so the actor makes that action more likely. If $\delta < 0$, less likely. Meanwhile the critic learns to shrink its own surprise.

**Why it helps.** Raw rewards swing wildly from episode to episode. Subtracting the critic's expectation (a **baseline**) removes much of that noise without changing what the actor learns on average.

**How to think about it.** Actor-critic is policy gradient with a learned baseline, and the baseline comes from value learning. It is how modern game and robot agents ([[deep-rl]]) learn, and the same structure sits inside the [[rlhf]] recipe, where a value network helps update the language model.

?? What does the critic provide that raw rewards do not?
- A different set of actions.
- *An estimate of what to expect, so the actor learns from the difference and gets less noisy feedback.
- A bigger reward.
- A copy of the environment.
>> Comparing the outcome with a prediction cancels much of the noise.

## 3
**One update by hand.** Discount $\gamma = 0.9$. The agent is in state $s$, where the critic says $V(s) = 4$. It takes action $a$, gets reward $r = 1$, and lands in $s'$ where $V(s') = 5$.

- Target for the critic: $r + \gamma V(s') = 1 + 0.9 \times 5 = 5.5$.
- Surprise: $\delta = 5.5 - 4 = 1.5$. Better than expected.

**Critic update.** Move $V(s)$ towards 5.5. With a step size of 0.1, $V(s)$ becomes $4 + 0.1 \times 1.5 = 4.15$.

**Actor update.** Suppose there are two actions and the actor currently picks $a$ with probability 0.3 and $b$ with 0.7. For a softmax policy, the gradient of $\ln \pi(a)$ with respect to the logit of $a$ is $1 - 0.3 = 0.7$, and with respect to the logit of $b$ it is $-0.7$. With step size 0.1:

- logit of $a$ rises by $0.1 \times 1.5 \times 0.7 = 0.105$,
- logit of $b$ falls by 0.105.

The gap between the logits changes by 0.21. Starting from logit difference $\ln(0.3/0.7) = -0.847$, it becomes $-0.637$, and the chance of $a$ becomes $1/(1 + e^{0.637}) \approx 0.346$.

So one surprising success moved the probability of $a$ from 0.30 to 0.35. Over thousands of steps, good actions win out.

**Why $\gamma$?** It makes future rewards count a little less than immediate ones, which keeps values finite and focuses learning.

?? In the example, why does the actor make action a more likely?
- Because its probability was already high.
- *Because the surprise was positive: the outcome was better than the critic expected.
- Because the reward was exactly zero.
- Because the critic chose it.
>> A positive error means the action did better than predicted, so it is reinforced.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class ActorCritic(nn.Module):
    def __init__(self, obs, n_actions):
        super().__init__()
        self.body = nn.Sequential(nn.Linear(obs, 64), nn.Tanh())
        self.pi = nn.Linear(64, n_actions)          # actor head: action logits
        self.v = nn.Linear(64, 1)                   # critic head: state value
    def forward(self, x):
        h = self.body(x)
        return self.pi(h), self.v(h).squeeze(-1)

def loss_fn(model, s, a, r, s2, done, gamma=0.99):
    logits, v = model(s)
    with torch.no_grad():
        target = r + gamma * (1 - done) * model(s2)[1]
    adv = target - v.detach()                       # the surprise, no gradient into critic
    logp = F.log_softmax(logits, -1).gather(-1, a[:, None]).squeeze(-1)
    entropy = -(F.softmax(logits, -1) * F.log_softmax(logits, -1)).sum(-1).mean()
    return -(logp * adv).mean() + 0.5 * F.mse_loss(v, target) - 0.01 * entropy
```

**Design choices.**

- **Shared or separate networks.** Sharing a body saves compute and helps with features, but the two losses can interfere.
- **Advantage estimates.** Generalised advantage estimation (Schulman and colleagues, 2015) blends one-step and long-run estimates to trade bias against variance.
- **Parallel workers.** A3C (Mnih and colleagues, 2016) ran many actors at once; later systems batch them synchronously on GPUs.
- **Safe updates.** PPO (Schulman and colleagues, 2017) clips each update so the policy cannot change too far at once.
- **Entropy bonus.** Keeps the actor exploring.
- **Continuous actions.** Methods such as SAC (Haarnoja and colleagues, 2018) suit robots.

**Failure modes.** A bad critic misleads the actor, and the critic is trained on data produced by the changing actor. Watch the critic's loss, the advantage's spread, the policy's entropy and the average return together. If entropy collapses early, the agent has stopped exploring.

?? Why is the critic's value detached when forming the advantage in the code?
- To make training slower.
- *The actor's loss should not change the critic's estimate; the critic is trained by its own loss.
- Because values must be negative.
- Because it deletes the reward.
>> Each network learns from its own loss, so the advantage is treated as a fixed number inside the actor's loss.

## 5
**From brains to language models.** Barto, Sutton and Anderson (1983) built an early actor-critic. Mnih and colleagues (2016, A3C) made it work with deep networks at scale. PPO (Schulman and colleagues, 2017) became the standard, and was used in the reinforcement stage of InstructGPT (Ouyang and colleagues, 2022), where a value network estimates the expected reward for each point in an answer ([[rlhf]]).

**Do we need the critic?** For language models the critic is as big as the actor, doubling memory, and it is hard to train when the reward arrives only at the end of a long answer. Shao and colleagues (2024, DeepSeekMath) proposed GRPO, which samples a group of answers to the same question and uses the group's average reward as the baseline, with no critic. It was used to train DeepSeek-R1 ([[rl-verifiable]], [[reasoning]]). Ahmadian and colleagues (2024) argued that simpler REINFORCE-style methods with a good baseline work as well as PPO for feedback-based training.

**Open questions.** How to give credit to individual steps in a long chain of reasoning or an agent's many tool calls ([[rl-agents]]), whether learned critics can be made reliable for such long tasks, and how to avoid agents exploiting flaws in the critic or the reward ([[spec-gaming]]).

?? What baseline does GRPO use in place of a learned critic?
- A fixed number such as zero.
- *The average reward of a group of sampled answers to the same question.
- The length of the answer.
- A second language model.
>> Comparing each answer with its peers gives a baseline without training a value network.

@@ helm
say: Helm packages the many Kubernetes files that make up a service into one reusable chart, so a whole model service can be installed, configured, upgraded and rolled back with a single command.
mixup: Helm is not a different way of running containers. It writes and applies ordinary Kubernetes configuration for you. And it is not the same as an operator, which is a program running in the cluster that keeps managing an application after it is installed.
real: Helm began in 2015 at the company Deis as a package manager for Kubernetes and was later given to the Cloud Native Computing Foundation, where it became a graduated project in 2020. Version 3, released in November 2019, removed Tiller, the server component that earlier versions ran inside the cluster, because it had broad powers that caused security worries.

## 1
Imagine moving house. You could carry every item to the new place one by one and put each in the right room from memory. Or you could use a **removals box set** with a checklist: this box for the kitchen, this one for the bedroom, a label on each, and a sheet saying where everything goes. To move to a bigger house, you change a line on the sheet ("two beds, not one") and repeat.

Setting up a model service on Kubernetes involves many small pieces: the program that runs the model, a network address, settings, storage, a request for a graphics card. Doing them by hand each time invites mistakes, and every environment, testing and live, needs a slightly different version.

**Helm** is the box set. It bundles all the pieces into a **chart** with a settings sheet. One command sets everything up. Change a few settings and the same chart sets up a small test copy or a large live one. If an upgrade goes wrong, one command puts the old version back.

?? What is the main benefit of a Helm chart for a model service?
- It makes the model more accurate.
- *All the pieces are bundled and configured together, so the service can be installed, changed and rolled back repeatably.
- It removes the need for Kubernetes.
- It trains the model faster.
>> A chart makes a complicated setup repeatable.

## 2
**Kubernetes** runs applications from configuration files that describe what you want: how many copies, which container image, how much memory, which graphics cards ([[kubernetes]]). A real model service needs several such files (deployment, service, config, autoscaler, storage), and each environment needs different values.

**Helm** is the package manager for this. Its parts:

- **Chart**: a folder with the templates and defaults for one application.
- **Values**: the settings you can change, in a file (`values.yaml`) or on the command line.
- **Template**: a configuration file with blanks, such as `replicas: {{ .Values.replicas }}`, that Helm fills in.
- **Release**: one installed copy of a chart in a cluster, with a name and a revision number.
- **Repository**: a place where charts are published and shared, including container registries.

**The commands you use.** `helm install` to create a release, `helm upgrade` to change it, `helm rollback` to return to an earlier revision, `helm template` to see the files without applying them.

**Operators are different.** A chart sets things up; an **operator** is a program inside the cluster that continues to watch and manage a particular application, for example restarting a failed model replica in a way that suits that application. Many AI systems, such as KServe and KubeRay, use operators, and operators themselves are often installed with Helm.

**How to think about it.** Helm turns "a pile of files" into "one versioned thing with settings". That is what lets [[gitops]] keep a repository as the single record of what runs.

?? What is the difference between a Helm chart and an operator?
- None; they are the same.
- *A chart packages and installs configuration; an operator is a program that keeps managing an application while it runs.
- An operator is a kind of chart for images.
- A chart only works on laptops.
>> Helm does the setup; an operator provides ongoing, application-specific management.

## 3
**A chart is a folder.**

```
llm-service/
  Chart.yaml          # name and version of the chart
  values.yaml         # default settings
  templates/
    deployment.yaml   # files with blanks
    service.yaml
```

**A template with blanks (part of `templates/deployment.yaml`).**

```yaml
spec:
  replicas: {{ .Values.replicas }}
  template:
    spec:
      containers:
        - name: server
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          args: ["--model", "{{ .Values.model }}"]
          resources:
            limits:
              nvidia.com/gpu: {{ .Values.gpus }}
```

**Two environments, one chart.** Defaults in `values.yaml`:

```yaml
replicas: 1
gpus: 1
model: small-7b
image: {repository: registry.example.com/llm, tag: "1.4.0"}
```

For production, a second file `prod.yaml` overrides only what differs:

```yaml
replicas: 4
gpus: 2
model: large-70b
```

**What Helm produces.** In testing: 1 replica, 1 GPU, 1 GPU in total. In production: 4 replicas × 2 GPUs = 8 GPUs, and the model argument changes. The same templates are used; only the values differ.

**Order of precedence.** Chart defaults, then `-f prod.yaml`, then `--set` on the command line: later wins.

**An upgrade and a rollback.**

1. `helm install llm ./llm-service -f prod.yaml` creates revision 1.
2. `helm upgrade llm ./llm-service -f prod.yaml --set image.tag=1.5.0` creates revision 2.
3. Revision 2 misbehaves. `helm rollback llm 1` restores revision 1's configuration in seconds.

Helm records each revision in the cluster, which is what makes rollback possible.

?? In the example, how many GPUs does production request in total?
- 2
- 4
- *8
- 70
>> 4 replicas, each asking for 2 GPUs, makes 8.

## 4
**Everyday workflow.**

```bash
helm lint ./llm-service                               # catch mistakes in the chart
helm template llm ./llm-service -f prod.yaml          # render files to read before applying
helm upgrade --install llm ./llm-service -f prod.yaml -n inference --create-namespace --atomic --timeout 20m
helm history llm -n inference
helm rollback llm 3 -n inference
```

`--atomic` rolls back automatically if the upgrade does not become ready in time. Model servers can take many minutes to load weights, so set generous timeouts and use readiness probes that check the model is loaded.

**What goes in a model-serving chart.**

| Piece | Why |
|---|---|
| Deployment or a custom resource for the server | Runs the model ([[model-servers]]) |
| GPU request, node selector, tolerations | Lands on a GPU node ([[gpus-on-k8s]]) |
| Volume or init step for weights | Avoids downloading tens of gigabytes at each start |
| Service and ingress | Network address, TLS |
| Autoscaler | Adds replicas under load ([[autoscaling]]) |
| Monitoring and alert rules | Dashboards and alerts ([[monitoring]]) |

**Good habits.**

- **Pin versions** of charts, images and models. Never deploy `latest`.
- **Keep secrets out of values files.** Use a secrets manager or sealed secrets ([[secrets]]).
- **Review a diff** before upgrading; the community `helm-diff` plugin shows what will change.
- **Test charts** in a throwaway cluster, as part of [[ci-cd]].
- **Charts in registries.** Helm can store charts in container registries (OCI), alongside images, and can sign them.

**Failure modes.** Mistakes in template whitespace and indentation, values that silently do nothing because of a typo in the key, upgrades that change an immutable field, and releases stuck half-installed. `helm template` and `helm lint` catch many of these before they reach a cluster.

?? Why use --atomic in a model-serving upgrade?
- It makes the model smaller.
- *The upgrade is rolled back automatically if the new version does not become ready in time.
- It turns off the GPU.
- It deletes old images.
>> A failed rollout returns to the last working revision without waiting for a person.

## 5
**Where it stands.** Helm is the most widely used way to package Kubernetes applications, and many AI serving stacks publish charts for installing a full inference service. Operators, a pattern introduced by CoreOS in 2016, take over where installation ends: KServe, KubeRay and similar projects manage model servers or Ray clusters with their own custom resources.

**Criticisms and alternatives.** Text templating over YAML is easy to get wrong and hard to test. Kustomize (built into `kubectl`) overlays patches on plain files instead of templating. Newer tools such as Timoni and cdk8s generate configuration from typed languages. Many teams combine them: Helm for third-party software, overlays for their own.

**Supply chain.** A chart pulls in images and configuration from outside, so signing and provenance matter. Charts can be signed, stored in OCI registries and scanned, and organisations restrict which sources are allowed ([[supply-chain]]).

**Agents.** AI assistants now write and modify charts, and propose changes through the same review and delivery path as humans do. This makes tested, typed and reviewable configuration more valuable, since the cost of a plausible but wrong value is high ([[gitops]], [[agent-runtime]]).

Open: configuration that is typed and testable without becoming harder to read, standard ways to describe GPU model services so they are portable between clouds, and how much of the setup should be a chart and how much an operator.

?? Why did Helm 3 remove Tiller?
- To make charts smaller.
- *Tiller, a server component with broad powers inside the cluster, was a security concern; Helm 3 works with the user's own permissions.
- Because Kubernetes no longer needed it.
- Because charts no longer used templates.
>> Removing Tiller simplified security and made permissions follow the person running Helm.

@@ throughput
say: Throughput is how many tokens a server produces per second across all its users, and it has to be balanced against how fast each individual user is served.
mixup: Higher throughput does not mean any user is served faster. Packing more users into each step raises the total tokens per second while slowing each person's stream, so throughput and per-user speed pull in opposite directions.
real: In 2023 Kwon and colleagues at UC Berkeley published vLLM and PagedAttention, which managed the memory of the KV cache in small blocks so that many more requests could run together. Measured against existing serving systems, including FasterTransformer and Orca, they reported 2 to 4 times higher throughput at the same latency. The system became one of the most widely used engines for serving open models.

## 1
Think of a bus. A taxi takes one person across town quickly, with no waiting and no sharing. A bus takes fifty people along the same road: every passenger's trip is a bit slower, because the bus stops and starts, but in one hour the bus moves far more people than the taxi.

A model server is a road with a fixed number of vehicles, the graphics chips. **Throughput** is how many words it delivers per second to everyone combined, like the number of passengers moved per hour. Serving one user at a time is the taxi: fast for them, wasteful overall. Serving many at once is the bus: each person's text appears a little slower, but the machine delivers far more in total, so each word costs less.

Providers choose how full to make the bus. Fuller means cheaper but slower; emptier means faster but pricier.

?? A server moves from serving 1 user at a time to 32 at a time. What typically happens?
- Total output falls and each user gets faster.
- *Total output rises a lot, while each user's text appears more slowly.
- Nothing changes.
- Total output and each user's speed both rise greatly.
>> Sharing each step across users raises the total, at some cost to each person's speed.

## 2
**Throughput** is the number of tokens a system generates per second, summed over all requests. It is usually quoted per GPU or per machine.

Three numbers that go together:

- **Throughput**: total tokens per second (the system's view).
- **Per-user speed**: tokens per second one person sees, and the **time to first token** (the user's view, see [[latency]]).
- **Cost per token**: the price of the machine per hour divided by the tokens it produces in that hour ([[cost]], [[unit-economics]]).

**Why bigger batches help.** Writing a token means reading all of the model's weights from memory ([[prefill-decode]]). If the machine is serving one user, that whole read is spent on one token. If it is serving 32 users together, the same read serves 32 tokens ([[batching]]). Total output rises, and the cost per token falls.

**What limits it.**

- **Memory for the cache**: every user's conversation needs [[kv-cache]], and the chip's memory runs out.
- **Memory speed**: reading each user's cache takes time too.
- **Arithmetic**: at very large batches the chip becomes compute-limited.
- **Latency targets**: users will not wait forever.

**How to think about it.** Throughput is a trade, not a quantity to maximise blindly. Operators pick a point on the curve to meet a latency promise at the lowest cost. This idea is the base for [[gpu-sizing]]: how many chips you need for a given number of users.

?? Why does batching more users together lower the cost per token?
- The model becomes smaller.
- *The cost of reading the weights is shared across more tokens produced in the same step.
- The users pay less tax.
- The tokens are shorter.
>> One read of the weights now produces many tokens, so each is cheaper.

## 3
**A worked model.** One H100 with 80 GB of memory and 3,350 GB/s of memory speed serves a 7-billion-parameter model (14 GB of weights). Each user has a 2,000-token conversation whose cache takes about 1 GB (the 0.5 MB per token of Llama 2 7B). In each step the chip reads the weights once and every user's cache, so:

$$\text{step time} \approx \frac{14 + B \times 1}{3350}\ \text{seconds}, \qquad B = \text{users in the batch}$$

| Batch B | Step time | Total tokens per second | Each user's tokens per second |
|---|---|---|---|
| 1 | 4.5 ms | 223 | 223 |
| 16 | 9.0 ms | 1,786 | 112 |
| 32 | 13.7 ms | 2,330 | 73 |
| 64 | 23.3 ms | 2,749 | 43 |

**Reading the table.** Going from 1 to 32 users multiplies total output by about 10, while each user's speed drops to a third. Beyond 32 the gains shrink, because each added user adds cache to read.

**Where it stops.** Memory: (80 − 14) GB / 1 GB ≈ 66 users at most. A model with a smaller cache per user (see [[gqa]]) would fit more.

**Cost per million tokens.** If the GPU costs an illustrative 3 dollars an hour:

- At B = 1: 223 × 3,600 ≈ 0.8 million tokens an hour, so about 3.75 dollars per million.
- At B = 32: 2,330 × 3,600 ≈ 8.4 million an hour, about 0.36 dollars per million.

Ten times cheaper, from the same chip. This is the main reason hosted services are cheaper than a lone machine at low use.

?? In the table, what limits the batch to about 66 users?
- The users' patience.
- *GPU memory: after 14 GB of weights, about 66 GB remain for 1 GB caches.
- The tokeniser.
- The model's number of layers.
>> Each user's cache must fit in memory alongside the weights.

## 4
```python
def decode_model(batch, weights_gb=14.0, cache_gb_per_user=1.0, bandwidth_gb_s=3350.0):
    step_s = (weights_gb + batch * cache_gb_per_user) / bandwidth_gb_s
    total_tps = batch / step_s
    user_tps = 1 / step_s
    return step_s * 1000, total_tps, user_tps

for b in (1, 16, 32, 64):
    print(b, decode_model(b))
```

This ignores prefill, communication and arithmetic limits, but it shows the shape: a curve that rises quickly, then flattens.

**Measuring for real.** Use the engine's benchmark tool (vLLM and others ship one) with a realistic mix of prompt and answer lengths. Report:

- tokens per second per GPU, output and input counted separately;
- time to first token and time per output token at percentiles (p50, p95, p99);
- goodput: the rate of requests that meet the latency targets.

**Levers that raise throughput.**

| Lever | Effect |
|---|---|
| Continuous batching | New requests join a running batch at every step ([[batching]]) |
| Paged cache memory | Fits more users per GPU ([[paged-attention]]) |
| Fewer key-value heads | Smaller cache per user ([[gqa]]) |
| Quantised weights and cache | Less to read ([[quantisation]]) |
| Speculative decoding | More tokens per read of the weights ([[speculative]]) |
| Prefix caching | Skips repeated prompt work |
| Separate prefill and decode | Fewer stalls ([[disaggregated]]) |

**Traps.** Benchmarks with short prompts overstate throughput. Average latency hides slow tails. Pushing the batch until memory is full can cause the engine to evict and recompute caches, and everything slows. Leave headroom for traffic bursts ([[autoscaling]], [[load-testing]]).

?? Why can a benchmark with very short prompts mislead?
- Short prompts use more memory.
- *Short prompts mean small caches, so the measured throughput is higher than real traffic would achieve.
- Short prompts are illegal.
- They make the GPU slower.
>> Real conversations have longer caches, which limit batch size and slow each step.

## 5
**Making batches smarter.** Yu and colleagues (2022, Orca) showed that scheduling at the level of each generated token, so finished requests leave and new ones join at once, greatly raises throughput over waiting for a whole batch to finish. Kwon and colleagues (2023, vLLM) tackled memory waste in the cache and reported 2 to 4 times more throughput at similar latency.

**Throughput against latency.** Agrawal and colleagues (2024, Sarathi-Serve) analysed the trade-off, showing that big prompts stall other users' streams and that chunking prompts improves both. Zhong and colleagues (2024, DistServe) argued for measuring goodput, the rate of requests that meet their latency targets, since raw throughput can hide poor service.

**Why it matters to prices.** Cost per token falls when throughput rises, through better software, cheaper memory per token (smaller caches, lower precision) and faster chips. That is why prices have kept falling even for fixed model quality ([[cost]]).

**Pressure from new workloads.** Reasoning models write long chains of hidden tokens, agents resend long prompts at each step, and long contexts need large caches. All of these shift the balance between prompt work and writing.

Open: how best to schedule mixed traffic, how to price latency tiers fairly, and how far cache and weight compression can go before quality suffers.

?? What does goodput measure that raw throughput does not?
- Total electricity used.
- *The rate of requests that meet their latency targets.
- The size of the model.
- The number of GPUs.
>> A system can produce many tokens per second while letting users wait too long; goodput counts only the service that meets the promise.

@@ gitops
say: In GitOps the wanted state of every cluster is written down in a Git repository, changes ship by merging, and software in the cluster keeps the real state matching what the repository says.
mixup: GitOps is not just "using Git in your deployment pipeline". The defining feature is a controller inside the cluster that continuously compares what is running with what the repository declares and corrects any difference, so no one needs to run deploy commands by hand.
real: The word GitOps was introduced in 2017 by Alexis Richardson and colleagues at Weaveworks, who described operating Kubernetes through pull requests to a Git repository. Their open-source tool Flux, and Argo CD, which came out of work at Intuit, both became graduated projects of the Cloud Native Computing Foundation in 2022. In 2021 a working group of the foundation published four principles, called OpenGitOps, to say what the practice means.

## 1
Imagine a restaurant where the head chef keeps one master recipe book. To change a dish, you write the change in the book, and a colleague reads it and agrees. Cooks do not invent versions at their stations. A manager walks the kitchen all day with the book, and whenever a dish on a plate differs from the book, the manager sends it back to be made right.

That is **GitOps**. The recipe book is a Git repository, which keeps every version of every change, with a name and a date. The "dishes" are the real systems running in the cloud. A program in the cluster plays the manager: it keeps comparing what is running with what the book says, and fixes any difference.

You never "push" a change onto the live system. You change the book, get it checked, and the system follows.

?? In GitOps, how do you change what is running?
- Log in to each server and edit it.
- *Change the files in the repository and get the change approved; the system follows.
- Ask the cloud provider by phone.
- Restart everything at night.
>> The repository is the single place where the wanted state is written and reviewed.

## 2
**GitOps** is a way of running systems whose wanted state is written as files ([[iac]]) in a Git repository ([[git]]). The OpenGitOps principles say the system should be:

1. **Declarative**: the files say what should exist, not the steps to get there.
2. **Versioned and immutable**: every change is a commit you can look back at.
3. **Pulled automatically**: software in the cluster fetches the wanted state itself.
4. **Continuously reconciled**: the software keeps checking and correcting any difference.

**What this gives you.**

- **Review and audit**: every change to production has an author, a reason and an approval.
- **Easy rollback**: undo a change by reverting a commit.
- **Drift correction**: if someone changes a live system by hand, the controller puts it back, or at least flags it.
- **Recovery**: a lost cluster can be rebuilt by pointing a new one at the repository.
- **Safer access**: engineers need rights to the repository, not to the cluster.

**How it differs from ordinary [[ci-cd]].** In a traditional pipeline, a CI/CD server pushes new versions into the cluster using powerful credentials. In GitOps, the pipeline builds and tests the software and then only updates the repository; the cluster pulls the change.

**How to think about it.** GitOps is [[iac|infrastructure as code]] plus a control loop. Kubernetes already works by comparing wanted and actual state ([[kubernetes]]); GitOps extends the same loop up to the repository. Tools usually deploy [[helm|Helm charts]] from it.

?? What does the controller do when someone changes a live setting by hand?
- Nothing; it never looks.
- *It notices the difference from the repository and puts it back, or flags it.
- It deletes the repository.
- It saves the manual change into Git.
>> Continuous reconciliation is what keeps the live state equal to the declared state.

## 3
**One change, from start to finish.** A model service runs 2 replicas of version 1.4 in production. The team wants 4 replicas and version 1.5.

1. An engineer edits `clusters/prod/llm/values.yaml` on a branch: `replicas: 2` becomes `replicas: 4`, and `tag: 1.4.0` becomes `tag: 1.5.0`.
2. They open a pull request. Automated checks render the chart and validate it. A colleague reviews it and approves.
3. The pull request is merged. Git now says 4 replicas and 1.5.0.
4. The controller (Argo CD or Flux) in the cluster sees the new commit, compares it with what is running (2 replicas of 1.4.0), and applies the difference.
5. The controller reports "in sync" once the cluster matches.

**Drift.** Later, during an incident, someone runs `kubectl scale --replicas=6`. The controller notices that the cluster shows 6 but the repository says 4, and sets it back to 4 within minutes. Anything that should last has to go through the repository.

**Rollback.** Version 1.5.0 misbehaves. The engineer runs `git revert` on the merge commit. The controller sees the revert and returns to 2 replicas of 1.4.0 (or whatever the earlier state was). The history shows what was done and when.

**Counting the work saved.** With 3 clusters and 12 services, that is 36 deployments. Before, each needed hand-run commands and a risk of differences. Now each is a folder in the repository, and a change that touches all 36 is a single reviewed commit.

?? A team needs to undo a bad release. In GitOps, what is the usual first step?
- Log in to the cluster and delete the pods.
- *Revert the commit in the repository so the controller restores the earlier state.
- Rebuild the cluster from nothing.
- Wait for the next day.
>> Because the repository is the source of truth, undoing the change there undoes it in the cluster.

## 4
**A typical setup with Argo CD.**

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: llm-prod
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://git.example.com/platform/deploy.git
    targetRevision: main
    path: clusters/prod/llm
  destination:
    server: https://kubernetes.default.svc
    namespace: inference
  syncPolicy:
    automated:
      prune: true        # delete things removed from Git
      selfHeal: true     # undo manual changes
```

Flux does the same with its `GitRepository` and `Kustomization` resources. The idea of the loop is simple:

```python
while True:
    wanted = render(git.fetch(path))            # manifests from the repository
    actual = cluster.read()
    for change in diff(wanted, actual):
        cluster.apply(change)                   # create, update or (if pruning) delete
    sleep(interval)                             # also triggered by webhooks
```

**Design decisions.**

- **Repository layout**: one repository per environment or one with folders; a common pattern separates application source code from the deployment repository.
- **Secrets**: never commit them plain. Use sealed secrets, SOPS-encrypted files, or an external secrets operator that pulls values from a vault ([[secrets]]).
- **Promotion**: move a version from staging to production by a pull request that copies the tag; automation may open it.
- **Progressive delivery**: tools such as Argo Rollouts and Flagger shift traffic gradually and roll back on bad metrics ([[canary]]).
- **Models and data**: large weights do not belong in Git. Keep a pointer, such as a version tag or image digest, in the repository and the files in a registry ([[model-registry]]).

**Failure modes.** A broken commit can propagate everywhere quickly, so use review, staged rollouts and checks. A stuck sync, an ignored field that another controller keeps changing (it can cause a constant fight), and a lost repository credential are common problems. Alert when an application is out of sync for longer than expected.

?? Why should model weights not be stored in the Git repository?
- Git cannot store text.
- *They are very large; the repository should hold a reference to the version, with the files kept in a registry.
- Weights must always be secret.
- Git deletes old files.
>> Git is made for small, reviewable text; the repository records which version to run, not the files themselves.

## 5
**Roots.** The idea of a system converging on a declared state goes back to Mark Burgess's CFEngine (1993) and to Kubernetes, whose design of declarative objects and control loops Burns and colleagues (2016) described in "Borg, Omega, and Kubernetes". GitOps adds a version-controlled source of truth and review as the way to change that state. It grew from practice, so the main sources are engineering writing and the OpenGitOps principles, not research papers.

**New pressure from AI.** Model services are heavy: large images, slow starts, expensive GPUs. A bad rollout costs real money, which raises the value of staged rollouts, automatic rollback and reviews. Agents that write infrastructure changes increasingly propose them as pull requests, so the repository becomes the checkpoint where a person, a policy check and an automated test can all look before anything changes ([[agent-runtime]], [[human-in-loop]]).

**Limits.** Not everything is a file: data, model weights, and the state inside databases need other tools. Drift between the cloud and the repository can hide in resources the controller does not manage. Large organisations struggle with how to share and override configuration across hundreds of clusters.

**Where it is heading.** Policy as code that checks every change, signed commits and signed artefacts so the cluster trusts only approved sources ([[supply-chain]]), and tools that explain a change's impact before merging.

Open: how to keep configuration understandable as it grows, how to extend the same discipline to models and data, and how much authority to give automated agents inside the loop.

?? What is the key difference between GitOps and a traditional CI/CD pipeline that pushes to the cluster?
- GitOps does not use Git.
- *In GitOps, software in the cluster pulls the wanted state from the repository and keeps reconciling to it.
- GitOps never builds software.
- A traditional pipeline cannot be automated.
>> Pull-based reconciliation avoids handing the pipeline powerful cluster credentials and corrects drift continuously.

@@ chaos
say: Chaos testing breaks parts of a system on purpose, in a controlled way, to find out whether it survives the failures that will eventually happen anyway.
mixup: Chaos testing is not random destruction, and it is not the same as load testing. It starts from a clear hypothesis about normal behaviour, limits the damage it may do, and checks that the system stays healthy while one specific thing goes wrong.
real: Around 2010 and 2011, after moving its streaming service to Amazon's cloud, Netflix built Chaos Monkey, a tool that randomly shut down servers in production during working hours, so engineers had to build services that survived losing a machine. Netflix released it as open source in 2012, and later engineers there, including Basiri and colleagues (2016), described the wider practice as chaos engineering. The approach is now used well beyond Netflix.

## 1
A fire drill. Nobody wants a fire, but the school runs the drill anyway, on a calm morning with teachers watching, because the only way to know the exit plan works is to use it. If a door turns out to be locked, you find out during the drill, with no smoke, and fix it that week.

**Chaos testing** is a fire drill for computer systems. Real systems fail all the time: a machine overheats, a network cable is cut, a graphics chip stops working, a service you depend on goes slow. The team does not wait for it to happen at 3 a.m. During a planned window, with people ready, they switch off one machine on purpose and watch. If users notice nothing, the plan works. If something falls over, they have found the weak spot cheaply, and they fix it before the real emergency.

The trick is that it is done carefully: small, planned, watched, and stopped at the first sign of real harm.

?? Why break things on purpose?
- Because it is fun.
- *To find weak spots under controlled conditions, before a real failure finds them at a bad moment.
- To make the system slower.
- To train the staff to type faster.
>> A planned, small failure is a cheap way to learn what an unplanned one would cost.

## 2
**Chaos testing** (or chaos engineering) is the practice of injecting failures into a system to check that it keeps working. The usual method is an experiment:

1. **Define steady state**: measures that show normal health, such as "99% of requests succeed and the 95th percentile of latency stays under 2 seconds".
2. **Hypothesise**: "If we kill one of four decode servers, the steady state will hold."
3. **Inject a failure**: stop a pod or machine, slow the network, make a dependency return errors.
4. **Observe**: did the measures stay within bounds?
5. **Learn and fix**: if not, repair the weakness. Then repeat, perhaps with a bigger failure.

**Limit the blast radius.** Start in a test environment, then on a small slice of real traffic, with a button to stop at once.

**What kinds of failure.** Killing processes and machines, filling disks, adding network delay or loss, cutting off a dependency, making a clock jump, taking out a whole zone. For model services: a GPU falling off the bus, a node going down mid-answer, a slow or failing upstream model API, a full queue.

**How to think about it.** Systems built from many parts have more ways to fail than anyone can predict on paper ([[failures]]). Chaos tests turn "we think it recovers" into "we saw it recover". They run inside [[kubernetes]], they are most informative under realistic [[load-testing|load]], and they pair with monitoring and on-call practices: a test is only useful if you can see what it did.

?? What is a "steady state" in a chaos experiment?
- The server's fastest possible speed.
- *Measurable signs of normal health that should still hold during the failure.
- A state where no failure ever occurs.
- The name of a tool.
>> Without a clear definition of normal, you cannot say whether the failure mattered.

## 3
**A worked experiment.** A model service has 4 decode servers. Each can produce 2,000 tokens per second, so total capacity is 8,000. Normal traffic needs 6,400, or 80% of capacity.

- **Steady state**: no request waits more than 2 seconds for its next token; error rate under 0.5%.
- **Hypothesis**: killing one server will not break the steady state.
- **Calculate before you test**: capacity after losing one is 3 × 2,000 = 6,000 tokens per second. Demand is 6,400. The shortfall is 400 tokens per second, so queues grow and latency climbs.

The arithmetic says the hypothesis is false. The test confirms it: after the kill, latency rises steadily. Chaos tests often confirm a calculation you could have done, but only the test shows the full effect, such as retries that make the overload worse.

**Fixes to consider.**

- Run at lower utilisation: with 4 servers you must stay below 75% to survive losing one ($3/4$). 
- Add a fifth server: capacity of 10,000 falls to 8,000 after one loss, comfortably above 6,400.
- Shed or queue low-priority traffic during overload.
- Autoscale quickly ([[autoscaling]]).

**Why "N + 1" matters.** The more servers share load, the less each loss hurts, but only if demand stays below the remaining capacity. Re-run the experiment after the fix, and also test a bigger failure, such as losing a rack.

**Availability sums.** If three independent copies each work 99% of the time, at least one is up with probability $1 - 0.01^3 = 99.9999\%$. Real failures are often not independent: one bad update, one network switch or one overloaded dependency can take all three down together. Chaos tests look for exactly those shared causes.

?? In the example, why does losing one of four servers cause trouble at 80% load?
- Four servers cannot work together.
- *The remaining three can produce 6,000 tokens per second, less than the 6,400 needed.
- The tokens become longer.
- Traffic drops to zero.
>> Losing a quarter of capacity pushes demand above what is left.

## 4
**Tools.** Chaos Mesh and LitmusChaos (both Cloud Native Computing Foundation projects), Gremlin (commercial), AWS Fault Injection Service, and the Chaos Toolkit. In Kubernetes a failure is itself a configuration file:

```yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: PodChaos
metadata:
  name: kill-one-decoder
  namespace: chaos-testing
spec:
  action: pod-kill
  mode: one                    # pick one matching pod at random
  selector:
    namespaces: ["inference"]
    labelSelectors:
      app: llm-decode
```

Other actions include network delay and packet loss, disk faults, CPU and memory stress, and clock skew.

**A safe routine.**

1. Write the hypothesis and the stop conditions before starting.
2. Run in a test environment first, then in production on a small share of traffic.
3. Watch dashboards and traces the whole time ([[monitoring]], [[tracing]]).
4. Define an automatic abort, for example "stop if the error rate goes above 2%".
5. Write what you learned and add a fix to the backlog. Turn the test into a repeated, scheduled one so regressions are caught.

**Faults worth trying on model services.**

| Fault | Question it answers |
|---|---|
| Kill a decode pod mid-stream | Do users get a clean retry or a broken answer? |
| Remove a GPU node | Does the scheduler place the pod elsewhere, and how long does the model take to load? |
| Slow the network between prefill and decode | Does the transfer of cache stall everyone? ([[disaggregated]]) |
| Make the upstream model API return errors or time out | Are there fallbacks and sensible retries? ([[fallbacks]], [[rate-limits]]) |
| Fill the queue | Does the system reject politely or collapse? |
| Corrupt a tool's output | Does an agent notice, or act on bad data? |

**Common mistakes.** Testing only in a quiet environment, running without a measurable steady state, injecting a failure no one can see, and leaving experiments running unattended.

?? Why should a chaos experiment have an automatic abort condition?
- To make the experiment more exciting.
- *So that if real users are harmed beyond a set limit, it stops without waiting for a human to react.
- To measure the abort button.
- Because tools require it.
>> A safe experiment limits its own damage.

## 5
**From practice to a discipline.** Basiri and colleagues (2016) described Netflix's principles: define steady state, vary real-world events, run in production, automate, and minimise the blast radius. Later work from Netflix (Basiri and colleagues, 2019) described automated experiments that compare a small group of users receiving a failure with a matching control group, so the effect can be measured with statistics ([[ab-test]]).

**Smarter failure selection.** Alvaro, Rosen and Hellerstein (2015) proposed lineage-driven fault injection: study how successful requests got their results, and inject only the failures that could break those paths, instead of trying everything. Kyle Kingsbury's Jepsen tests, which look for faults in distributed databases by injecting network partitions and checking the results, showed how often systems fail their own promises.

**New targets: AI systems.** Agent systems add failure types that do not look like crashes: an upstream model returns plausible nonsense, a tool returns wrong data, a prompt injection arrives through a document ([[prompt-injection]]), a model update changes behaviour overnight. Teams are starting to inject such faults deliberately and measure whether agents notice, recover or ask for help ([[sim-tests]], [[agent-evals]]). Large training runs treat hardware failure as routine and test restarts and checkpoint recovery ([[failures]], [[checkpoints]]).

**Limits.** Chaos tests show only the failures you thought to inject. Complex interactions across teams and services are hard to cover, and a culture that blames engineers when a test reveals a flaw will stop testing.

Open: how to choose the most informative failures automatically, how to test systems whose behaviour is not fully predictable even without faults, and how to measure resilience in a single trustworthy number.

?? What did lineage-driven fault injection propose?
- Injecting failures at random everywhere.
- *Using knowledge of how successful requests were served to inject only the failures that could break them.
- Never testing databases.
- Replacing monitoring.
>> Targeting faults by tracing the paths that matter finds problems with far fewer experiments.

