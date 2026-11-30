@@ flops
say: Training a model costs about six floating-point operations for every parameter and every training token, and that count, in FLOPs, is how labs plan and compare runs.
mixup: FLOPs (a total count of operations) is not the same as FLOP/s or FLOPS (a speed, operations per second). A chip's speed tells you how fast it works; the FLOPs of a run tell you how much work there is. Dividing one by the other gives the time.
real: The GPT-3 paper (Brown and colleagues, 2020) reported that training the 175-billion-parameter model took about 3.14 x 10^23 floating-point operations, on roughly 300 billion training tokens. The six-times rule gives 6 x 175 x 10^9 x 300 x 10^9 = 3.15 x 10^23, almost exactly the reported figure. The EU AI Act (2024) now presumes that a general-purpose model trained with more than 10^25 FLOPs may carry systemic risk, so this count has become a legal threshold as well as an engineering number.

## 1
Think of building a brick wall. To know how long the job will take, you do not ask how fast one bricklayer is. You ask how many bricks the wall needs, and then how many bricks per hour your team can lay.

Training an AI model is a wall made of arithmetic. Every time the model sees a piece of text, it does a huge number of small sums: multiply two numbers, add the result to a running total. Each of those little sums is one **floating-point operation**, or FLOP. The "floating point" part just means the numbers can have decimals.

A big training run needs a number of FLOPs with twenty or more zeros. So people count the whole job in **FLOPs**, then divide by how many the machines can do per second to get the time and the bill.

The nice surprise is that the count is simple. For each tiny setting in the model, and for each piece of text it reads, you need about six sums. That is the whole recipe.

?? What does the number of FLOPs for a training run tell you?
- How fast one chip is.
- *How much arithmetic the whole job needs, like the number of bricks in the wall.
- How many people use the model.
- How long the model's answers are.
>> FLOPs count the total work; dividing by the speed of your machines gives the time.

## 2
A **FLOP** is one floating-point operation: one addition, subtraction, multiplication or division on decimal numbers. In practice, a multiply and an add that go together (a "multiply-accumulate") are counted as two.

Two spellings cause endless confusion:

- **FLOPs** (small s): a count of work done. A run needs, say, $10^{24}$ FLOPs.
- **FLOP/s** (also written FLOPS): a rate. A chip might sustain $4 \times 10^{14}$ FLOP/s.

**The rule of thumb.** For a [[transformer]] with $N$ [[parameters]] trained on $D$ tokens ([[tokens]]):

$$C \approx 6\,N\,D$$

Two of the six come from the forward pass (one multiply and one add per parameter, per token). The other four come from the backward pass, which works out how to nudge each weight ([[backprop]]).

**Why it matters.** The [[compute]] budget fixes what a lab can afford to train. [[scaling]] laws are written in FLOPs, so a team can say "with this budget, the best model has this many parameters and sees this many tokens" ([[compute-optimal]]). Governments have started to use FLOP counts as a threshold for extra checks ([[compute-governance]]).

**How to think about it.** FLOPs turn a messy question (how big a run is this?) into one multiplication. It joins the ideas around it: [[compute]] is the stuff, FLOPs are the units, and [[mfu]] tells you how much of your chips' speed you actually turned into useful FLOPs.

?? A chip is rated at a very high FLOP/s. Does that tell you how many FLOPs a training run needs?
- Yes, they are the same thing.
- *No. FLOP/s is a speed; the run's FLOPs are the amount of work, set by the model size and the data.
- Yes, but only for small models.
- No, because chips cannot do floating-point sums.
>> Rate and count are different: time equals the count divided by the rate you actually achieve.

## 3
**From the rule to a time and a cost.** Take a 7-billion-parameter model trained on 2 trillion tokens.

$$C = 6 \times 7\times10^{9} \times 2\times10^{12} = 8.4 \times 10^{22} \text{ FLOPs}$$

Now suppose each chip really delivers $4 \times 10^{14}$ FLOP/s (an illustrative figure for a modern accelerator running well, well below its peak).

1. Chip-seconds: $8.4\times10^{22} / 4\times10^{14} = 2.1\times10^{8}$.
2. Chip-hours: $2.1\times10^{8} / 3600 \approx 58{,}000$.
3. On 512 chips: $58{,}000 / 512 \approx 114$ hours, about 4.7 days.
4. If a chip-hour costs, say, 2 dollars, the compute bill is about 117,000 dollars.

**Where the six comes from.** One layer's weight matrix has $n$ numbers. For one token, the forward pass multiplies by each weight and adds: $2n$ operations. The backward pass computes two things, the gradient for the inputs and the gradient for the weights, each about the same size: $4n$. Total $6n$ per token.

**What the rule ignores.** Attention adds work that grows with the text length, and the rule leaves it out. For normal context lengths it is a small share of the total, but at very long contexts it matters.

**Writing a run in "tokens per parameter".** Doubling both the parameters and the tokens quadruples $C$. A model trained at the compute-optimal ratio of about 20 tokens per parameter has $C \approx 120\,N^2$.

?? Using $C = 6ND$, what happens to the FLOPs if you keep the model the same but train on twice as many tokens?
- They stay the same.
- *They double.
- They quadruple.
- They halve.
>> C is proportional to the number of tokens D, so doubling D doubles C.

## 4
```python
def train_flops(params, tokens):
    return 6 * params * tokens

def days_to_train(params, tokens, chips, peak_flops_per_chip, mfu):
    achieved = peak_flops_per_chip * mfu            # FLOP/s each chip really delivers
    seconds = train_flops(params, tokens) / (chips * achieved)
    return seconds / 86400

# 7B model, 2T tokens, 512 chips, ~1e15 FLOP/s peak (16-bit), 40% utilisation
print(days_to_train(7e9, 2e12, 512, 1e15, 0.40))   # about 4.7 days
```

**Details that change the answer.**

- **Mixture of experts**: use the *active* parameters per token, not the total ([[moe]]). A model with 100 billion total and 20 billion active parameters costs about $6 \times 20\text{B}$ per token.
- **Recomputation**: saving memory by recomputing activations ([[grad-checkpointing]]) adds roughly one more forward pass, so about $8ND$ real work. Papers often report the model FLOPs ($6ND$), and hardware FLOPs are then higher.
- **Precision**: the peak FLOP/s a chip advertises depends on number format. 16-bit and 8-bit formats are much faster than 32-bit ([[mixed-precision]], [[floating-point]]).
- **Inference**: generating one token costs about $2N$ FLOPs. Serving millions of users can cost more in total than training ([[inference]]).

**Utilisation is the real lever.** [[mfu]] is achieved model FLOP/s divided by the chip's peak. Large training runs commonly land somewhere between 30% and 55%. The gap comes from waiting on memory, on the network between chips ([[interconnects]]), and on data ([[dataloaders]]).

**Sanity checks.** Compute your expected FLOPs first. If a job runs much slower than your estimate says, profile it ([[profiling]]) before buying more chips.

?? A mixture-of-experts model has 100B total parameters but uses 20B per token. Which number goes into $6ND$?
- 100B, the total.
- *20B, the parameters actually used for each token.
- 120B, the sum.
- 80B, the parameters not used.
>> Compute follows the work done per token, which is set by the active parameters.

## 5
**Why the count became central.** Kaplan and colleagues (2020) found that a language model's loss falls smoothly as a power law in compute, with model size and data both mattering. Hoffmann and colleagues (2022), the Chinchilla paper, showed that for a given FLOP budget the best result needs parameters and tokens to grow together, at roughly 20 tokens per parameter ([[scaling]], [[compute-optimal]]).

**How fast the budget grows.** Amodei and Hernandez (2018, OpenAI) estimated that the compute of the largest training runs doubled about every 3.4 months between 2012 and 2018. Sevilla and colleagues (2022) studied a much larger set of systems and found that the compute of notable models doubled roughly every six months in the deep-learning era, with the very largest models growing a little more slowly. Both studies rest on FLOP counts that were estimated after the fact, from papers.

**FLOPs as a policy tool.** The EU AI Act presumes systemic risk above $10^{25}$ FLOPs for general-purpose models. Earlier US rules used a higher number, $10^{26}$, for reporting duties. Critics point out that a fixed threshold ages badly: algorithmic progress means a model with a smaller budget can match what needed more FLOPs a few years earlier, and a model fine-tuned from a big one hides most of its history ([[compute-governance]]).

**New spending.** Spending compute at answer time, with long chains of reasoning, adds a second axis beyond training FLOPs ([[test-time-compute]]).

Open: how to measure effective compute when algorithms keep improving, whether FLOPs remain the right yardstick for rules, and how to count work across mixed hardware, sparse models and long reasoning chains.

?? Why do critics say a fixed FLOP threshold in regulation ages badly?
- Because chips stop counting FLOPs.
- *Better algorithms let smaller budgets reach the same ability, so the same threshold covers less over time.
- Because FLOPs cannot be measured.
- Because only small models use FLOPs.
>> Algorithmic progress lowers the compute needed for a given capability, so a fixed number drifts out of date.

@@ kv-cache
say: While a model writes, it saves the attention keys and values it has already worked out for earlier tokens, so each new token only needs its own.
mixup: The KV cache is not a cache of answers or of whole conversations. It stores intermediate numbers (keys and values) for tokens already in the text, inside the GPU's memory, and it is thrown away when the request ends. It saves time, but it costs memory, and the memory is often the real limit.
real: When Meta released Llama 2 in July 2023, its 70-billion-parameter model used grouped-query attention: 64 query heads shared 8 key-value heads. The reason was mainly the cache. Eight times fewer key-value heads means an eight-times smaller KV cache per token, so more users fit on the same GPU and long conversations cost less to serve.

## 1
You are reading a long story aloud to a friend, one sentence at a time. After each sentence, your friend asks, "So what happens next?" Imagine that before every answer, you had to re-read the whole book from page one. It would take forever.

A sensible friend keeps notes. After reading each page, they jot down what matters. When the next sentence arrives, they only read the new sentence and look at their notes.

A language model faces the same problem. To pick each new word, it must look back over all the words so far ([[attention]]). Working out what to remember about each earlier word takes effort. The **KV cache** is the model's set of notes: for every earlier word, it keeps the two small summaries it will need again (called the key and the value). The next word only adds its own notes.

The catch: notes take space. For a long conversation, the notebook gets big, and on a busy server the space for notes becomes the thing that limits how many people can be served.

?? Why does a model keep a KV cache?
- To store the final answer before it is written.
- *So it does not have to recompute the same information for earlier words every time it adds a new word.
- To remember users between separate conversations.
- To make the model's answers shorter.
>> The notes for earlier words never change, so saving them avoids repeating the same work.

## 2
In [[attention]], each token is turned into a **query**, a **key** and a **value** ([[qkv]]). The new token's query is compared with the keys of all earlier tokens, and the answer is a weighted blend of their values.

Here is the useful fact. With a [[causal-mask|causal mask]], an earlier token's key and value depend only on the tokens before it, and those never change while writing. So after computing them once, the model can keep them.

**The two phases of a request.**

1. **Prefill**: the model reads the whole prompt in one go and fills the cache for every prompt token.
2. **Decode**: the model writes one token at a time. Each step computes the key and value of only the newest token, appends them to the cache, and attends over the cache ([[prefill-decode]]).

**What it costs.** The cache lives in fast GPU memory ([[memory-hierarchy]], [[hbm]]). It grows with the number of tokens, the number of layers, and the number of users at once. A long conversation or a big batch can use more memory than the model itself.

**What it is not.** It is not a cache of previous answers, which is what [[caching]] and [[semantic-cache]] do. And it is not the model's long-term memory ([[memory]]); it disappears when the request finishes, unless the system deliberately keeps a shared prefix for reuse.

**How to think about it.** Writing text is a loop, and the KV cache is what makes each pass through the loop cheap. It trades memory for speed. Almost every serving trick (paging, sharing keys and values, batching) is about managing this one trade.

?? What does the KV cache trade away to gain speed?
- Accuracy.
- *GPU memory.
- Training data.
- The ability to use more than one language.
>> Storing keys and values means less computing but more memory, which is often the scarcer resource.

## 3
**How much work does the cache save?** Say a model writes a reply of $n = 100$ tokens, and for each step it must have the key and value of every token so far.

- Without the cache, step $t$ recomputes keys and values for all $t$ tokens. Total: $1 + 2 + \dots + 100 = 5{,}050$ computations.
- With the cache, each step computes just one. Total: $100$.

That is about 50 times less work on that part, and the gap grows with length: $n(n+1)/2$ against $n$.

**How big is the cache?** For each token, each layer stores one key vector and one value vector per key-value head:

$$\text{bytes per token} = 2 \times L \times H_{kv} \times d_h \times b$$

where $L$ is the number of layers, $H_{kv}$ the key-value heads, $d_h$ the head size and $b$ bytes per number. For a Llama-2-7B-style model ($L = 32$, $H_{kv} = 32$, $d_h = 128$, 16-bit so $b = 2$):

$$2 \times 32 \times 32 \times 128 \times 2 = 524{,}288 \text{ bytes} = 0.5 \text{ MB per token}$$

A 4,096-token conversation needs $4{,}096 \times 0.5 \text{ MB} = 2$ GB. The model's weights are about 14 GB. On an 80 GB GPU with 14 GB of weights, 60 GB or so remains for caches: about 30 such conversations at once.

**Same model, grouped-query attention.** If $H_{kv}$ drops from 32 to 8, the cache is four times smaller, and about 120 conversations fit ([[gqa]]).

?? A model uses 0.5 MB of cache per token. How much does a 2,000-token conversation take?
- 0.5 MB
- 100 MB
- *About 1 GB
- 100 GB
>> 2,000 tokens x 0.5 MB = 1,000 MB, about 1 GB.

## 4
```python
import numpy as np

def attend(q, K, V):                       # q: (d,), K and V: (t, d)
    s = K @ q / np.sqrt(len(q))
    w = np.exp(s - s.max()); w /= w.sum()
    return w @ V

class Layer:
    def __init__(self, Wq, Wk, Wv):
        self.Wq, self.Wk, self.Wv = Wq, Wk, Wv
        self.K, self.V = [], []            # the KV cache for this layer
    def step(self, x):                     # x: embedding of the newest token
        self.K.append(x @ self.Wk)         # compute only the new key and value
        self.V.append(x @ self.Wv)
        return attend(x @ self.Wq, np.array(self.K), np.array(self.V))
```

In real engines the cache is a pre-allocated tensor per layer of shape roughly `(batch, kv_heads, max_len, head_dim)`. Hugging Face exposes it as `past_key_values`, and `model.generate(..., use_cache=True)` is the default.

**Why decoding is slow even with a cache.** Each new token reads all the weights and the whole cache from memory but does little arithmetic on them. It is limited by memory bandwidth, not by FLOPs ([[latency]], [[hbm]]). That is why batching many users helps: the weights are read once and used for everyone ([[batching]]). The cache is the part you cannot share between users, so it grows with each of them.

**Ways to shrink or tame the cache.**

| Technique | What it does | Cost |
|---|---|---|
| Grouped-query or multi-query attention | Several query heads share one key-value head ([[gqa]]) | Slight quality change; must be designed in before training |
| Paging | Store the cache in small blocks ([[paged-attention]]) | Extra bookkeeping |
| Quantising the cache | Store keys and values in 8 or 4 bits ([[quantisation]]) | Some accuracy loss at long length |
| Prefix reuse | Keep the cache of a shared system prompt ([[caching]]) | Memory for the stored prefix |
| Sliding window | Keep only recent tokens | The model forgets older text |

**Failure modes.** Out-of-memory errors when too many long requests arrive together; slow first token because of a long prefill; and wrong answers if cache entries are reused for a request with a different prefix. Capacity planning starts with the formula above ([[gpu-sizing]]).

?? Why is decoding limited by memory bandwidth and not arithmetic?
- The GPU cannot multiply.
- *Each new token must read all the weights and the cache from memory but does comparatively little arithmetic with them.
- Tokens are too long.
- The cache makes the arithmetic slower.
>> Reading gigabytes per token dominates; this is why serving many users together raises efficiency.

## 5
**Cutting the cache by design.** Shazeer (2019) proposed multi-query attention, where all query heads share a single key-value head, to make decoding much faster. Ainslie and colleagues (2023) introduced grouped-query attention as a middle path and showed how to convert an existing model to it with a small amount of extra training. DeepSeek-AI (2024), in DeepSeek-V2, went further with multi-head latent attention, which stores a compressed low-rank summary of keys and values and rebuilds them when needed, cutting the cache by a large factor while keeping quality close to standard attention.

**Managing the memory.** Kwon and colleagues (2023), the vLLM paper, found that systems of the time wasted most of their cache memory through fragmentation and over-reservation, and fixed it by storing the cache in pages ([[paged-attention]]). Zheng and colleagues (2023, SGLang) kept caches in a tree so that requests with a shared start reuse the same entries.

**Dropping what is not needed.** Xiao and colleagues (2023) found that the first few tokens soak up a large share of attention ("attention sinks"), and that keeping those plus a recent window lets a model stream very long text with a fixed-size cache, though it does not remember what was dropped. Other work evicts the entries that earlier attention suggests matter least, or compresses them.

**Alternatives.** Models with fixed-size state, such as state-space models, avoid a growing cache altogether, at the price of squeezing history into a small state ([[ssm]]).

Open: how to keep long-range recall while shrinking the cache, whether cache compression will hold up for reasoning models that write very long outputs, and how to share caches across machines without slow transfers ([[disaggregated]]).

?? What did attention-sink work (Xiao and colleagues, 2023) find?
- The first tokens are never used.
- *A few early tokens attract a large share of attention, and keeping them with a recent window allows long streaming with a fixed-size cache.
- Attention is uniform over all tokens.
- The cache should be deleted every step.
>> Keeping the sink tokens stops the model's behaviour breaking when old tokens are dropped, though dropped content is forgotten.

@@ paged-attention
say: Paged attention stores the KV cache in small fixed-size blocks that can sit anywhere in memory, the way an operating system pages memory, so almost none of it is wasted.
mixup: Paging does not change what attention computes or what the model answers. It changes only where the keys and values are kept in memory, and it is the bookkeeping, not the mathematics, that wins the extra capacity.
real: Kwon and colleagues at UC Berkeley published PagedAttention and the vLLM serving system in 2023. They found that existing serving systems used only about a fifth to two fifths of their cache memory for real tokens, losing the rest to reserved-but-empty space and fragmentation. By paging the cache, vLLM cut that waste to a few percent and, in their tests, served roughly two to four times as many requests per second at similar delay.

## 1
Imagine a car park for a big event, where each car is a conversation and each car's space grows as the conversation gets longer. Nobody knows in advance how long each one will be.

The old way: when a car arrives, paint one huge strip of road long enough for the longest possible car, and reserve it. Most cars are short, so most of every strip sits empty. And you cannot park a new car in the leftover gaps because they are too small and scattered.

The better way: divide the car park into small identical bays. A car takes one bay, and when it grows, it is given another bay from wherever one is free. The bays need not be next to each other. A little list says which bays belong to which car.

That is **paged attention**. The model's notes about earlier words (the [[kv-cache]]) are stored in small blocks, handed out only when needed, and tracked in a list. Almost no space is wasted, so more conversations fit on the same machine.

?? What problem does storing the cache in small blocks solve?
- It makes the model smarter.
- *It stops memory being wasted on space reserved for conversations that never grow that long.
- It makes the text shorter.
- It removes the need for a GPU.
>> Blocks are given out only as a conversation grows, so little memory sits reserved and empty.

## 2
**The old problem.** A request's cache grows one token at a time, and nobody knows how long the answer will be. Early systems reserved one continuous strip of GPU memory per request, sized for the maximum length. That caused three kinds of waste:

- **Over-reservation**: space booked for tokens that never arrive.
- **Internal fragmentation**: the unused tail of each strip.
- **External fragmentation**: free gaps between strips that are too small to use.

**The fix.** Borrow the operating system's idea of [[virtual-memory|virtual memory]]. Cut the cache into **blocks** of a fixed number of tokens (16 is common). A request sees its cache as one continuous sequence, but a **block table** maps each logical block to wherever the physical block sits. New blocks are taken from a free list only when the last one fills.

**Bonus: sharing.** Because blocks are separate, two requests with the same start, such as a long shared system prompt, can point at the same physical blocks. When one of them needs to change a shared block, it copies it first ("copy on write").

**What it is not.** It is not a faster maths trick like [[flash-attention]]. It is a memory manager. The two work together.

**How to think about it.** The [[kv-cache]] is the thing that limits how many users a GPU can hold. Paging turns that limit from "how long might they get?" into "how long are they now?", which is what lets a serving engine pack in far more users ([[batching]], [[serving-engines]]).

?? Two users send requests that begin with the same long system prompt. How can paging help?
- It makes the prompt shorter.
- *Both requests can point to the same stored blocks for the shared start, so it is stored once.
- It removes the prompt from the model.
- It stops either user seeing a reply.
>> The block table lets different requests share identical blocks, copying only if one needs to change.

## 3
**A small worked example.** Blocks hold 4 tokens. Three requests currently have 5, 9 and 3 tokens.

| Request | Tokens so far | Blocks needed | Slots reserved | Empty slots |
|---|---|---|---|---|
| A | 5 | 2 | 8 | 3 |
| B | 9 | 3 | 12 | 3 |
| C | 3 | 1 | 4 | 1 |

Total: 17 tokens in 24 slots, 7 empty, all of them in the last block of each request. The most you can ever waste per request is one block minus one token.

Now compare the old method, which reserved room for the maximum length, say 2,048 tokens, per request: $3 \times 2{,}048 = 6{,}144$ slots for the same 17 tokens. Only about 0.3% of the space is used.

**A block table.** Suppose the free physical blocks were numbered 7, 2, 9, 4, 0, 5 and they were handed out in that order as requests grew:

- A: logical blocks 0, 1 map to physical 7, 2.
- B: logical 0, 1, 2 map to physical 9, 4, 0.
- C: logical 0 maps to physical 5.

When C writes its 5th token, it needs a new block. It takes the next free one from the list, wherever that is. Nothing has to move.

**Sharing.** If A and B began with an identical 4-token prompt, they could both point their logical block 0 at one physical block, saving 4 slots and the work of computing them again.

?? In the example, why is the most waste per request limited to under one block?
- Blocks are filled from both ends.
- *Only the last block of a request can be partly empty; all earlier blocks are full.
- Blocks are deleted when half empty.
- Each request gets exactly one block.
>> A new block is taken only when the last one is full, so at most one block is ever partly used.

## 4
**Core data structures.**

```python
class BlockManager:
    def __init__(self, num_blocks, block_size=16):
        self.free = list(range(num_blocks))          # physical block ids
        self.table = {}                              # request id -> list of block ids
        self.block_size = block_size
        self.ref = [0] * num_blocks                  # for sharing and copy-on-write

    def append_token(self, rid, n_tokens_so_far):
        blocks = self.table.setdefault(rid, [])
        if n_tokens_so_far % self.block_size == 0:   # last block full (or first token)
            b = self.free.pop()                      # raises if memory is exhausted
            self.ref[b] = 1
            blocks.append(b)
        return blocks[-1], n_tokens_so_far % self.block_size   # where to write the new k, v

    def release(self, rid):
        for b in self.table.pop(rid):
            self.ref[b] -= 1
            if self.ref[b] == 0:
                self.free.append(b)
```

The attention kernel is rewritten to follow the block table while it reads keys and values, since they are no longer one continuous array. This is the part that took real engineering.

**Settings that matter in vLLM-style engines.**

- **Block size**: bigger blocks give faster, simpler reads but waste more in the last block. 16 tokens is a common default.
- **GPU memory fraction**: how much memory to claim for weights plus cache (for example `--gpu-memory-utilization 0.9`).
- **Preemption**: when blocks run out, the engine can pause a request and either swap its blocks to CPU memory or throw them away and recompute later.
- **Prefix caching**: keep blocks of common prompts, found by hashing the token contents of each block, so a later request skips re-computing them.

**Failure modes.** Thrashing when memory is tight (the same requests keep being paused and resumed); slower kernels than contiguous ones; and stale shared blocks if the hashing does not include everything that affects the result, such as the system prompt or adapter in use ([[multi-lora]]).

?? What happens when a serving engine runs out of free cache blocks?
- It crashes every request.
- *It can pause some requests, moving their blocks to CPU memory or freeing them to recompute later.
- It shortens the model.
- It deletes the model weights.
>> Preemption lets the engine keep going under pressure, at the price of some delay.

## 5
**Where it came from.** Kwon and colleagues (2023) built PagedAttention directly on the operating-systems idea of paging and showed large gains in serving throughput, and it became the heart of vLLM ([[serving-engines]]). Earlier, Orca (Yu and colleagues, 2022) had shown the value of scheduling requests token by token ([[batching]]), which made cache memory the next bottleneck.

**Sharing across requests.** Zheng and colleagues (2023, SGLang) introduced RadixAttention, which keeps cached blocks in a tree keyed by token sequence, so any request that starts the same way as an earlier one reuses its cache automatically. This matters for agents, which send the same long instructions over and over.

**A debate: is paging worth the kernel cost?** Prabhu and colleagues (2024, vAttention) argued that rewriting attention kernels to follow block tables is costly and slows them down, and proposed using the GPU's own virtual-memory support to keep each request's cache looking continuous while still allocating it on demand. Which approach wins depends on hardware and workload.

**Beyond one GPU memory.** Systems now spill cache blocks to CPU memory, to disk or to other machines, and move them between machines that do prefill and machines that do decoding ([[disaggregated]]).

Open: how to choose block size and eviction policy automatically, how to share caches safely across users without leaking information through timing, and how paging should work for models whose memory per token is not uniform, such as ones that mix attention with recurrent layers.

?? What did vAttention (Prabhu and colleagues, 2024) propose?
- Removing the cache entirely.
- *Using the GPU's virtual memory so each cache looks continuous while still being allocated on demand, avoiding custom paged kernels.
- Making the model smaller.
- Using only CPU memory.
>> It aims for paging's memory savings without rewriting attention to follow block tables.

@@ quantisation
say: Quantisation stores each weight with fewer bits, such as 8 or 4 instead of 16, so a model needs less memory and runs faster, at a small cost in accuracy.
mixup: Quantising a model is not the same as training a smaller model. It keeps the same network and the same number of weights, and just stores each one more coarsely. Quality usually drops a little, and how much depends on the method and the number of bits.
real: In March 2023, soon after Meta released the LLaMA models to researchers, Georgi Gerganov published llama.cpp, a C++ program that ran them on an ordinary laptop CPU using 4-bit quantised weights. A 7-billion-parameter model that needs about 14 GB at 16 bits fits in roughly 4 GB at 4 bits. That is what started the wave of people running language models on their own computers.

## 1
You want to describe how tall everyone in your class is. You could write exact heights: 152.37 cm, 168.91 cm. Or you could round to the nearest centimetre: 152, 169. The numbers are a little less exact, but they are shorter to write, and for nearly every purpose they are just as useful.

A model's weights are millions or billions of such numbers. Normally each is stored with a lot of detail, taking 16 bits, which are tiny on-off switches. **Quantisation** rounds each weight onto a coarser scale that needs only 8 or even 4 bits.

The payoff is big. A model stored in 4 bits takes a quarter of the memory of the same model in 16 bits, so it can fit on a laptop or a cheaper graphics card. Smaller numbers also move around faster. The cost is a little rounding error, which in a well-done job is usually too small to notice.

?? What does quantisation do to a model?
- It removes the least useful words.
- *It stores each weight with fewer bits, so the model takes less memory.
- It trains the model on less data.
- It makes the model think for longer.
>> Coarser numbers mean fewer bits per weight and a much smaller file.

## 2
**Quantisation** maps each number from a fine scale (16-bit decimals) onto a small set of levels (for example 256 whole-number levels at 8 bits, or 16 at 4 bits), plus a **scale** that converts back.

**Why it matters.**

- **Memory**: a 7-billion-parameter model is about 14 GB at 16 bits, 7 GB at 8 bits and 3.5 GB at 4 bits.
- **Speed**: decoding is limited by how fast weights can be read from memory ([[kv-cache]], [[hbm]]), so fewer bytes per weight means more tokens per second.
- **Cost**: smaller models fit on cheaper hardware, or more of them per GPU ([[gpu-sizing]]).

**Kinds.**

- **Post-training quantisation**: take a trained model and round its weights. Quick; no retraining.
- **Quantisation-aware training**: train with the rounding included, so the model adapts. Better quality, more work.
- **Weights only** versus **weights and activations**: activations are the numbers flowing through the network, and they are harder to quantise.

**What it is not.** It is not pruning (removing weights) or [[distillation]] (training a small model to copy a big one), though all three belong to model [[compression]].

**How to think about it.** A [[parameters|parameter]] is just a number, and [[mixed-precision]] training already showed that 16-bit numbers are enough for most of the work. Quantisation asks how much further you can go for the finished model. It is the reason many open models run locally ([[local-models]]) and the reason a large model can be fine-tuned on one card ([[qlora]]).

?? Why does storing weights in fewer bits usually make text generation faster?
- Fewer weights means fewer words.
- *Generation is limited by reading weights from memory, and fewer bits means fewer bytes to read per token.
- The GPU can think in fewer languages.
- It changes the prompt.
>> Decoding is memory-bound, so shrinking the bytes read speeds it up.

## 3
**Rounding five weights to 8 bits by hand.** Take the weights $[0.12, -0.50, 0.31, 0.90, -0.07]$. Use a symmetric scheme: the largest absolute value, 0.90, maps to 127.

1. **Scale**: $s = 0.90 / 127 \approx 0.00709$.
2. **Quantise**: divide each weight by $s$ and round to the nearest whole number.

| Weight | Weight / s | Stored integer | Back-converted (integer x s) | Error |
|---|---|---|---|---|
| 0.12 | 16.9 | 17 | 0.1205 | 0.0005 |
| -0.50 | -70.6 | -71 | -0.5031 | 0.0031 |
| 0.31 | 43.7 | 44 | 0.3118 | 0.0018 |
| 0.90 | 127.0 | 127 | 0.9000 | 0 |
| -0.07 | -9.9 | -10 | -0.0709 | 0.0009 |

The errors are tiny, never more than half a step ($s/2 \approx 0.0035$).

**One outlier spoils the scale.** Add a single weight of 10.0 to the group. Now $s = 10/127 \approx 0.0787$, and the original weights become integers 2, -6, 4, 11 and -1. The weight 0.12 comes back as 0.157, a 31% error, and -0.07 comes back as -0.079. A rare large value forces coarse steps for everyone.

**The fix: groups.** Give every small group of weights, say 64 or 128, its own scale. The outlier then only hurts its own group. The cost is a little extra storage for the scales: with 16-bit scales and groups of 64, that is 0.25 extra bits per weight.

?? In the outlier example, why did the other weights become less accurate?
- The outlier deleted them.
- *The scale had to stretch to cover the big value, so the steps between levels became coarser.
- They were rounded up to 10.
- They were stored in fewer bits.
>> One scale shared by the whole group means the largest value sets the step size for all.

## 4
```python
import numpy as np

def quantise_int8(w, group=64):
    w = w.reshape(-1, group)
    scale = np.abs(w).max(axis=1, keepdims=True) / 127.0      # one scale per group
    q = np.clip(np.round(w / scale), -127, 127).astype(np.int8)
    return q, scale

def dequantise(q, scale):
    return (q.astype(np.float32) * scale).ravel()

w = np.random.randn(4096).astype(np.float32) * 0.02
q, s = quantise_int8(w)
print(np.abs(w - dequantise(q, s)).max())                     # small compared with 0.02
```

**Real tools and methods.**

| Method | Idea | Typical use |
|---|---|---|
| bitsandbytes (LLM.int8, NF4) | 8-bit with outliers kept in 16 bit; 4-bit "normal float" | Easy loading in Hugging Face; QLoRA ([[qlora]]) |
| GPTQ | Rounds weights one column at a time, adjusting the rest to cancel the error | 4-bit GPU inference |
| AWQ | Protects the weights that matter most, found from activation sizes | 4-bit GPU inference |
| GGUF with llama.cpp | Block-wise formats from 2 to 8 bits | Laptops, CPUs, phones |
| FP8 | 8-bit decimals on newer GPUs | Fast serving and training |

**Practical notes.**

- **Check quality on your task**, not only on perplexity ([[perplexity]], [[evals]]). Reasoning, long outputs and low-resource languages tend to degrade first.
- **Bigger models tolerate fewer bits** better than small ones: a 70B model at 4 bits often beats a 7B at 16 bits.
- **The cache has its own precision**: you can quantise the [[kv-cache]] separately, which helps long contexts.
- **Speed is not guaranteed**: if the kernels do not support the format, the weights may be converted back to 16 bit on the fly, saving memory but not time.
- **Activations** have a few huge channels, which is the reason weights-and-activations schemes need extra care.

?? Why do some methods keep a few values in 16 bit while storing the rest in 8 bit?
- To make the file bigger.
- *A few outlier values would force coarse steps on everything else, so they are handled separately.
- Because the GPU needs both formats to start.
- To hide the weights.
>> Protecting outliers keeps the rounding error small for the great majority of values.

## 5
**Outliers in large models.** Dettmers and colleagues (2022, LLM.int8) found that above a few billion parameters, language models develop a few feature dimensions with very large activation values, and that handling just those in 16 bit while using 8 bit for everything else keeps quality essentially unchanged. SmoothQuant (Xiao and colleagues, 2022) moves the difficulty from activations into weights with a simple rescaling so that both can be stored in 8 bit.

**Going lower.** GPTQ (Frantar and colleagues, 2022) showed that very large models can be rounded to 3 or 4 bits after training with small losses, by correcting each rounded weight with the others. AWQ (Lin and colleagues, 2024) argued that a small fraction of weights matter far more and protected them by scaling. QLoRA (Dettmers and colleagues, 2023) introduced a 4-bit format shaped to the bell-curve distribution of weights, so that fine-tuning of large models could happen on one card ([[lora]]).

**How low can you go?** Dettmers and Zettlemoyer (2023) measured many models and found that, for a fixed memory budget, 4 bits is close to the best trade-off for weights, with gains below that unreliable. Ma and colleagues (2024, BitNet b1.58) trained models from the start with weights limited to -1, 0 and 1 and reported results close to ordinary models of the same size, which suggests training for low precision may beat rounding afterwards. This is still being tested at large scale.

**A caution.** Several studies have found that rounding can hurt tasks that average scores hide, such as long chains of reasoning or rare languages.

Open: a clear theory of which weights need precision, whether training in very low precision from scratch will beat post-training rounding, and how to measure the quality loss honestly ([[benchmarks]]).

?? What was the main idea of QLoRA's 4-bit format?
- Using four different languages.
- *A 4-bit format matched to the bell-curve shape of weights, so large models can be fine-tuned on a single card.
- Training models with four copies of the data.
- Deleting every fourth weight.
>> Shaping the rounding levels to how weights are distributed reduces error at 4 bits.

@@ batching
say: Continuous batching serves many users on one GPU by letting finished requests leave and new ones join the batch at every single step, so the GPU is never waiting.
mixup: Batching is not waiting to collect a crowd and then answering everyone together. In continuous batching nobody waits for a full batch: new requests join at the next token step, and each request leaves the moment it finishes.
real: The Orca system (Yu and colleagues, 2022, presented at OSDI) introduced what it called iteration-level scheduling for language models: the server decides who is in the batch again after every generated token, not after every whole request. Their tests showed large gains in throughput over the then-standard approach of fixed batches. The idea is now built into serving engines such as vLLM, TensorRT-LLM and Hugging Face's text-generation server.

## 1
Picture a bus that runs all day. In the old way of running it, the bus waits at the stop until it is full, drives the whole route, and nobody can get on or off until it returns. If one passenger is going two stops and another is going twenty, the first one sits there for the whole trip.

Now imagine a better bus. At every stop, anyone who has arrived at their destination steps off, and anyone waiting steps on. The bus is always carrying as many people as it has seats for, and nobody is trapped.

A language model on a GPU is that bus. Writing an answer takes one step per word, and the seats are the slots in a **batch**. Some answers are short and some are long. **Continuous batching** lets a short answer finish and its seat go straight to the next person, at every step, so the GPU stays full and everyone gets answers sooner.

?? What happens in continuous batching when one request finishes early?
- Everyone else's request stops until a new one arrives.
- *Its slot is immediately given to a waiting request, at the next step.
- The batch is deleted.
- The GPU switches off.
>> The batch is reorganised after every step, so no slot sits idle waiting for the longest request.

## 2
**Why batch at all?** Generating one token needs the GPU to read every weight of the model from memory ([[hbm]]). With one user, that is a huge read for a tiny amount of arithmetic. With 32 users in a batch, the weights are read once and used for all 32 at nearly the same time cost. So batching raises **throughput**, the total tokens per second, and cuts the cost per token ([[throughput]], [[cost]]).

**Static batching** forms a group, runs it to the end, and starts again. Problems:

- Requests that finish early leave empty slots until the slowest one is done.
- New arrivals wait for the next group, which adds delay.

**Continuous batching** (also called in-flight or iteration-level batching) checks after every step: finished requests leave; waiting requests join if there is room, including their own [[prefill-decode|prefill]] step. Each request keeps its own slice of the [[kv-cache]], and the cache is the main thing that limits how many can be in the batch ([[paged-attention]]).

**Trade-off.** More users per batch means more total throughput, but each step takes slightly longer, so each individual user may see a slower stream of words. Engines tune this balance ([[latency]]).

**How to think about it.** A [[model-api]] looks like a simple function call, but behind it a scheduler is constantly reshuffling who rides this step. It is a queueing problem ([[queues]]) with requests arriving and leaving at random times ([[threads-async]]), and the winner is whoever keeps the expensive GPU busy.

?? Why does putting more users in a batch usually lower the cost per token?
- Users type more slowly.
- *The weights are read from memory once per step and shared by everyone in the batch.
- Each user gets a smaller model.
- The GPU runs at a lower voltage.
>> Reading the weights is the main cost of a step, and it is the same whether 1 or 32 requests share it.

## 3
**A hand-worked comparison.** Four requests arrive together. They need 2, 5, 3 and 10 output tokens. The GPU has 4 slots.

*Static batching.* The batch runs until the longest request finishes: 10 steps. Slot-steps available: $4 \times 10 = 40$. Slot-steps used: $2 + 5 + 3 + 10 = 20$. Utilisation: 50%.

*Continuous batching.* Now suppose three more requests are waiting, needing 4, 4 and 6 tokens.

| Step | Slots in use | Event |
|---|---|---|
| 1-2 | A(2), B(5), C(3), D(10) | A finishes after step 2 |
| 3 | E(4) joins in A's slot | C finishes after step 3 |
| 4 | F(4) joins in C's slot | |
| 5 | B, D, E, F | B finishes after step 5 |
| 6 | G(6) joins in B's slot | |

The slots stay full. In steps 1 to 6 all 4 slots are busy every step: 24 slot-steps used of 24, 100%, compared with 50% before. More requests are completed in the same time.

**Why decoding gains so much.** Suppose the weights are 14 GB and the memory reads at 2 TB/s. Reading them takes $14 / 2000 = 7$ ms per step, whatever the batch size, as long as the arithmetic is not the limit. One user gets $1000/7 \approx 143$ tokens per second at best. A batch of 32 can produce up to $32 \times 143 \approx 4{,}570$ tokens per second in total, a 32-fold gain, until compute or cache memory becomes the limit.

?? In the example, why is static batching only 50% utilised?
- The GPU is too small.
- *Short requests finish early and their slots sit empty until the longest request is done.
- Requests are sent twice.
- Batches are limited to two users.
>> 20 of 40 slot-steps are doing useful work; the rest wait for the 10-token request.

## 4
```python
def serve_loop(model, waiting, max_slots, kv):
    running = []
    while waiting or running:
        # admit new requests while there is cache space and a free slot
        while waiting and len(running) < max_slots and kv.can_fit(waiting[0]):
            r = waiting.pop(0)
            kv.allocate(r)
            r.tokens = model.prefill(r.prompt, r.cache)   # process the prompt
            running.append(r)
        # one decode step for everyone currently running
        next_ids = model.decode_step([r.last_token for r in running],
                                     [r.cache for r in running])
        for r, t in zip(running, next_ids):
            r.append(t)
        for r in [r for r in running if r.done()]:       # leave at once
            kv.free(r)
            running.remove(r)
            r.send_final()
```

Real engines are asynchronous: requests are streamed back as tokens appear, and the scheduler runs on its own thread.

**Settings that shape behaviour.**

- **Max batch size or max sequences** (`--max-num-seqs` in vLLM): upper limit on requests per step.
- **Max batched tokens**: a per-step cap on the sum of tokens being processed, which limits how long a big prefill can stall everyone else.
- **Chunked prefill**: split a long prompt into pieces that are processed alongside ongoing decodes, so one long prompt does not freeze the other users (Agrawal and colleagues, 2023, the Sarathi work).
- **Priorities and fairness**: first-come first-served, or favour short jobs.

**Trade-offs and failure modes.**

| Problem | Cause | Common response |
|---|---|---|
| Spiky delay for some users | A long prefill arrives mid-stream | Chunked prefill; separate prefill machines ([[disaggregated]]) |
| Out of cache memory | Too many long conversations | Paging, preemption, admission limits ([[paged-attention]]) |
| Lower speed per user at high load | Bigger batches mean longer steps | Set a latency target and autoscale ([[autoscaling]], [[slos]]) |
| Unfair waiting | One huge request hogs resources | Limits per user ([[rate-limits]]) |

**Measuring.** Look at time to first token, time between tokens, and total tokens per second together. Test with a realistic mix of prompt and answer lengths ([[load-testing]]).

?? What does chunked prefill help with?
- Making the model more accurate.
- *Stopping one very long prompt from stalling the users who are already getting answers.
- Making answers longer.
- Reducing the number of users.
>> Splitting the prefill into pieces lets it share each step with ongoing decoding.

## 5
**Origins.** Before Orca (Yu and colleagues, 2022), servers batched whole requests, which suited fixed-size inputs such as images but wasted effort on text of unpredictable length. Kwon and colleagues (2023) added paged cache management, which removed memory as the main thing blocking larger batches ([[paged-attention]]).

**Prefill and decode do not mix well.** Prefill needs a lot of arithmetic and decode needs a lot of memory reading. Agrawal and colleagues (2023, 2024) proposed chunked prefill and "stall-free" scheduling to keep decoding smooth. Zhong and colleagues (2024, DistServe) and Patel and colleagues (2024, Splitwise) went further and ran the two phases on different machines so each can be tuned separately ([[disaggregated]]).

**Scheduling theory meets language models.** Request lengths are not known in advance, so classic shortest-job-first is not directly possible. Work on predicting output length, and on fair scheduling across users, is active. Which policy is best depends on whether you care about average delay, worst-case delay or a contract with each customer ([[slos]]).

**Batching beyond one machine.** With models split across many GPUs ([[model-parallel]]), batching interacts with how the pieces are scheduled, and mixture-of-experts models add the problem that tokens in a batch may all want the same expert ([[moe]]).

Open: scheduling that is both fair and efficient when output lengths are unknown, how to combine batching with speculative decoding ([[speculative]]) which changes how much work each step does, and how to keep tail delays low as agents make long, bursty, multi-step requests.

?? Why is classic shortest-job-first scheduling hard to use for language model requests?
- Short jobs are always slower.
- *The output length is not known when the request arrives.
- GPUs cannot run two jobs.
- Users dislike short answers.
>> A scheduler cannot sort by length when the length depends on text not yet written.

@@ serving-engines
say: A serving engine is specialised software, such as vLLM, TensorRT-LLM or SGLang, that runs a language model for many users at once, fast and cheaply.
mixup: A serving engine is not the model, and it is not the same as a general web server. The model is the file of weights; the engine is the program that loads it, schedules requests, manages the cache and talks to the GPU. Two engines can run the same model at very different speeds and costs.
real: vLLM was released as open-source software in June 2023 by researchers at UC Berkeley, along with the paper by Kwon and colleagues on PagedAttention. It quickly became one of the most widely used engines for open models. The authors reported much higher throughput than the Hugging Face Transformers library and Hugging Face's text-generation server, mostly through better cache memory use and continuous batching.

## 1
You can cook a meal for your family on a home stove. A restaurant serving two hundred diners an evening uses a very different kitchen: stations, a head chef calling orders, ingredients prepared ahead, and plates leaving the moment they are ready.

A language model is the recipe. A **serving engine** is the restaurant kitchen. It takes the model's weights, loads them onto expensive graphics cards, and organises the whole operation: lining up incoming requests, mixing them together so the cards are never idle, keeping each person's notes tidy, and sending words back to each user as soon as they are written.

You could run a model with a simple script, and it would work, for one person. But with a thousand people it would be slow and costly. The engine is what makes the difference between "it runs" and "it runs for a thousand people at a sensible price".

?? What is the job of a serving engine?
- Training models on new data.
- *Running a trained model for many users at once, quickly and cheaply.
- Writing the model's prompts.
- Deleting old models.
>> It handles scheduling, memory and the GPU so one model can serve many users efficiently.

## 2
A **serving engine** is a program built for running [[language-model|language models]] ([[inference]]) at scale. Compared with a general [[model-servers|model server]], it understands how text generation works and optimises for it.

**What it does.**

1. **Loads** the model, often split across several GPUs ([[model-parallel]]) and often [[quantisation|quantised]].
2. **Accepts requests** through an API, usually one that looks like OpenAI's ([[llm-api]], [[model-api]]).
3. **Schedules** them with [[batching|continuous batching]].
4. **Manages memory** for the [[kv-cache]], often by [[paged-attention|paging]] it, and may reuse shared prompts.
5. **Runs fast kernels** such as [[flash-attention]], and may use [[speculative|speculative decoding]].
6. **Streams** tokens back as they appear ([[streaming]]).

**The main choices today.**

| Engine | Known for |
|---|---|
| vLLM | Open source from UC Berkeley; paged attention; broad model and hardware support |
| TensorRT-LLM | NVIDIA's engine; compiled for NVIDIA GPUs; often fastest there |
| SGLang | Reuses shared prefixes well; good for agent and structured-output workloads |
| Hugging Face TGI | Hugging Face's text-generation server |
| llama.cpp and Ollama | Run on laptops and CPUs with quantised models ([[local-models]]) |

**How to think about it.** The engine sits between the [[model-api]] your application calls and the [[gpu]] doing the work. Everything in this part of the course (cache, batching, paging, quantisation) lives inside it. Usually it runs in containers on [[kubernetes]], so that copies can be added as traffic grows ([[autoscaling]], [[self-hosting]]).

?? Why can two serving engines running the same model differ in cost per answer?
- They use different models.
- *They differ in batching, cache management and kernels, which decide how well the GPU is used.
- One of them is not allowed to use GPUs.
- Their answers have different meanings.
>> The model is the same, but the efficiency of the machinery around it is not.

## 3
**Sizing a deployment by hand.** Suppose you serve a 7-billion-parameter model at 16 bits on one 80 GB GPU.

1. **Weights**: $7 \times 10^9 \times 2 = 14$ GB.
2. **Reserve** 90% of the GPU: $0.9 \times 80 = 72$ GB. Leaving some for working space is why engines have a memory-fraction setting.
3. **Left for the cache**: $72 - 14 = 58$ GB.
4. **Cache per token** (from the [[kv-cache]] idea): about 0.5 MB for this model size.
5. **Tokens that fit**: $58{,}000 \text{ MB} / 0.5 \text{ MB} = 116{,}000$ tokens.
6. **Conversations**: if each uses about 4,000 tokens (prompt plus answer), about $116{,}000 / 4{,}000 \approx 29$ at once.

**Speed.** If a decode step takes about 10 ms, each user sees about 100 tokens per second. With 29 users, the GPU produces about 2,900 tokens per second in total.

**What this means for cost.** If the GPU costs 3 dollars an hour (an illustrative price), it makes $2{,}900 \times 3{,}600 \approx 10.4$ million tokens an hour at full load, about 29 cents per million tokens. At 30% load the same GPU is three times as expensive per token. Utilisation, not just the engine, drives the bill ([[unit-economics]], [[cost]]).

**Squeezing more users.** Four-bit weights would take about 3.5 GB, leaving 68 GB for cache, which holds nearly 20% more conversations. Grouped-query attention could cut cache per token by four times and multiply the number of conversations accordingly ([[gqa]], [[quantisation]]).

?? In the sizing example, what happens to the number of conversations if the cache per token is halved?
- It halves.
- *It roughly doubles.
- It stays the same.
- It falls to zero.
>> Twice as many tokens fit in the same memory, so about twice as many conversations fit.

## 4
**Running one.**

```bash
# an OpenAI-compatible server for an open model
vllm serve meta-llama/Llama-3.1-8B-Instruct \
    --max-model-len 8192 \
    --gpu-memory-utilization 0.90 \
    --max-num-seqs 128
```

```python
from openai import OpenAI
client = OpenAI(base_url="http://localhost:8000/v1", api_key="none")
r = client.chat.completions.create(
    model="meta-llama/Llama-3.1-8B-Instruct",
    messages=[{"role": "user", "content": "Explain batching in one line."}],
    stream=True,
)
for chunk in r:
    print(chunk.choices[0].delta.content or "", end="")
```

Because the API matches a well-known one, an application can switch between a hosted model and your own with one line.

**Settings that matter.**

- **Max model length**: the longest prompt plus answer; longer needs more cache per request.
- **Tensor parallel size**: how many GPUs to split a model over; needed when weights do not fit on one ([[model-parallel]]).
- **Quantisation**: load weights in 8 or 4 bits.
- **Prefix caching**: reuse cache for shared prompts.
- **Max sequences and batched tokens**: control the delay-versus-throughput balance ([[batching]]).

**Choosing an engine.**

| If you need | Lean towards |
|---|---|
| Wide model support and a large community | vLLM |
| The last bit of speed on NVIDIA hardware, and you can afford a build step | TensorRT-LLM |
| Heavy prefix sharing, structured output, agent loops | SGLang ([[structured-output]]) |
| Runs on a laptop or CPU | llama.cpp, Ollama |
| One base model with many small fine-tunes | An engine with adapter support ([[multi-lora]]) |

**Running it in production.** Put it behind a [[gateway]] with authentication and rate limits; monitor time to first token, time per token, queue length and cache usage ([[monitoring]], [[slos]]); scale on queue length, not just CPU ([[autoscaling]], [[gpus-on-k8s]]); and test with realistic traffic ([[load-testing]]). Benchmark your own prompts: published numbers use particular lengths and settings.

?? Why can a team switch between a hosted model and its own vLLM server by changing a single line?
- vLLM copies the hosted model's weights.
- *vLLM can expose an API with the same shape as a common hosted one, so the client code stays the same.
- Hosted models run on laptops.
- The two use the same GPUs.
>> A compatible API hides the difference between the server and the client.

## 5
**Where it is heading.** Early engines were built around a single model answering chat messages. Newer pressures are changing them.

- **Splitting the work.** Prefill and decode have different needs, so engines now place them on different machines and move the cache between them ([[disaggregated]]; Zhong and colleagues, 2024, DistServe; Patel and colleagues, 2024, Splitwise).
- **Agents.** Agent loops send the same long prefix many times, so sharing and keeping caches across calls matters more. SGLang's RadixAttention (Zheng and colleagues, 2023) was built around this.
- **Long context.** Cache size grows with length, so engines are adding cache compression, offloading to CPU memory and clever sharing ([[long-context]]).
- **Many fine-tunes.** Serving hundreds of small adapters on one base model, batching requests for different adapters together ([[multi-lora]]; Sheng and colleagues, 2023, S-LoRA).
- **New hardware.** Engines must support more chips and low-precision formats ([[ai-chips]]).
- **Constrained output.** Forcing valid JSON or a grammar during decoding, without slowing the engine ([[structured-output]]).

**Open questions.** Whether one engine can be best for both a chat service with thousands of short requests and a research agent with a few very long ones; how to compare engines fairly, since benchmark results depend heavily on prompt lengths, hardware and settings; and how to schedule when the work per request keeps changing, as with reasoning models that decide how long to think ([[test-time-compute]]). There is also a security angle: shared caches can leak information through timing differences if requests from different users share them.

?? Why do agent workloads push engines to share and keep caches across calls?
- Agents never use the cache.
- *Agents send the same long instructions and history again and again, so reusing the cache avoids repeating the work.
- Agents use smaller models.
- Agents only send one request ever.
>> Repeated prefixes are common in agent loops, and reusing their cache saves time and money.

@@ speculative
say: In speculative decoding a small, fast model drafts several tokens and the big model checks them all in one go, so the output is exactly what the big model would have written, only sooner.
mixup: Speculative decoding is not an approximation and does not lower quality. A careful accept-or-reject rule guarantees the final text has exactly the same distribution as if the big model had written every token itself. The draft only changes how fast you get there.
real: In 2022 and 2023, two teams independently published speculative decoding: Leviathan, Kalman and Matias at Google, and Chen and colleagues at DeepMind. The Google team reported speedups of about two to three times on the T5-XXL translation and summarisation models with identical outputs. The DeepMind team reported about two to two and a half times on the 70-billion-parameter Chinchilla model, using a much smaller draft model.

## 1
Imagine a famous professor who writes slowly and carefully, one word at a time. Next to her sits a quick assistant who can guess what she is about to write. The assistant scribbles a whole line ahead: "The capital of France is Paris."

The professor then glances at the line. She can check a whole line at once much faster than she could write it. She nods at "The capital of France is" and "Paris", and happily moves on four or five words in one go. If the assistant makes a mistake, she crosses it out, writes the right word herself, and the assistant starts guessing again from there.

The result is exactly what the professor would have written alone, but it arrives sooner, because most of the assistant's guesses are right. That is **speculative decoding**: a small model guesses ahead and a big model checks.

?? In speculative decoding, who decides what the final text says?
- The small model alone.
- *The big model: it checks every guess and keeps only those it agrees with.
- A coin flip.
- The user.
>> The small model only proposes; the big model's check guarantees the same output as writing alone.

## 2
**The bottleneck.** Writing one token with a big model means reading all its weights from memory, which takes a fixed time ([[batching]], [[kv-cache]]). Checking several tokens at once costs almost the same, because the weights are read once. Speculative decoding spends that spare capacity.

**The method.**

1. A small **draft model** quickly proposes $k$ tokens (for example $k = 4$).
2. The big **target model** runs once on all of them and works out, for each position, what it would have predicted.
3. Going from left to right, an **accept or reject rule** decides whether each draft token is kept.
4. At the first rejection, the target's own choice replaces that token, and everything after it is thrown away. If all are accepted, the target gets one bonus token for free.
5. Repeat.

So each round yields between 1 and $k + 1$ tokens for the price of one big-model pass.

**Why the output is exact.** For [[sampling]], the accept rule compares the two models' probabilities for each drafted token. A token the draft over-proposes is accepted less often, and replacements are drawn from the leftover probability. The result: the text has the same probability distribution as the target alone.

**When it helps.** Most when text is predictable (code, boilerplate, quoting from the prompt) and when the draft agrees with the target often. It helps less at high batch sizes, where the GPU is already busy, and when the draft is slow.

**How to think about it.** Speculative decoding turns a memory-bound step into a better-used one. It relies on the [[sampling|sampling rule]] being preserved, and it reuses the [[kv-cache]], keeping cache for accepted tokens and discarding the rest.

?? Why is checking several draft tokens at once cheap for the big model?
- Checking is magic.
- *The weights are read from memory once either way, and decoding is limited by that reading, not by arithmetic.
- The big model skips most layers.
- Draft tokens are shorter.
>> Extra tokens in one pass add little time when the step is memory-bound.

## 3
**The accept rule by hand.** The draft model proposed the token "cat". For this position:

- draft probability $q(\text{cat}) = 0.6$
- target probability $p(\text{cat}) = 0.3$

Accept with probability $\min\!\big(1, p/q\big) = \min(1, 0.5) = 0.5$. Draw a random number: if it is below 0.5, keep "cat".

If it is rejected, draw a replacement from the leftover distribution $\propto \max(0, p - q)$ over all tokens. Suppose the three candidate tokens have:

| Token | $q$ (draft) | $p$ (target) | $\max(0, p - q)$ | Leftover distribution |
|---|---|---|---|---|
| cat | 0.6 | 0.3 | 0 | 0 |
| dog | 0.1 | 0.4 | 0.3 | 0.3 / 0.3 = 1 |
| fox | 0.3 | 0.3 | 0 | 0 |

Only "dog" has a target probability above the draft's, so every rejected guess is replaced by "dog". Check that the whole procedure gives the target's probabilities:

- **dog**: proposed with probability 0.1 and always accepted ($p > q$), giving 0.1. Add the replacements: cat is proposed with probability 0.6 and rejected half the time, so 0.3 of all rounds end in a replacement, and every one becomes "dog". Total $0.1 + 0.3 = 0.4 = p(\text{dog})$.
- **cat**: proposed with probability 0.6, accepted half the time: $0.3 = p(\text{cat})$.
- **fox**: proposed with probability 0.3, always accepted: $0.3 = p(\text{fox})$.

All three match the target exactly. That is the sense in which the output is unchanged.

**How many tokens per round?** If each draft token is accepted with probability $\alpha$ independently, and you draft $k$ tokens, the expected number of tokens per round is

$$\frac{1 - \alpha^{k+1}}{1 - \alpha}$$

With $\alpha = 0.8$ and $k = 4$: $(1 - 0.8^5)/0.2 = (1 - 0.328)/0.2 \approx 3.36$ tokens per big-model pass.

**Net speedup.** If the draft costs 5% of a big-model pass per token, a round costs $1 + 4 \times 0.05 = 1.2$ big-model-equivalents and yields 3.36 tokens: about $3.36/1.2 \approx 2.8$ times faster.

?? With acceptance rate 0.8 and 4 drafted tokens, about how many tokens does each round produce?
- 0.8
- 1
- *About 3.4
- 5.0 exactly
>> The expected count is (1 - 0.8^5) / (1 - 0.8) = 3.36.

## 4
```python
import torch

def speculative_step(target, draft, ctx, k=4):
    # 1. draft k tokens
    toks, q_probs = [], []
    c = ctx
    for _ in range(k):
        q = torch.softmax(draft(c)[-1], -1)
        t = torch.multinomial(q, 1)
        toks.append(t); q_probs.append(q); c = torch.cat([c, t])
    # 2. one target pass over all drafted positions
    p_all = torch.softmax(target(c)[-k - 1:], -1)      # k + 1 distributions
    # 3. accept or reject left to right
    out = []
    for i, t in enumerate(toks):
        p, q = p_all[i], q_probs[i]
        if torch.rand(()) < torch.clamp(p[t] / q[t], max=1.0):
            out.append(t)
        else:
            resid = torch.clamp(p - q, min=0); resid /= resid.sum()
            out.append(torch.multinomial(resid, 1))
            return out                                   # stop at first rejection
    out.append(torch.multinomial(p_all[k], 1))           # bonus token
    return out
```

**Where the draft comes from.**

| Approach | What it is | Note |
|---|---|---|
| Small separate model | A smaller model from the same family | Simple; needs the same tokeniser ([[tokens]]) |
| Extra heads (Medusa) | Several prediction heads on the target itself | No second model; needs training (Cai and colleagues, 2024) |
| Feature-level draft (EAGLE) | A light model that predicts the target's next hidden states | Higher acceptance (Li and colleagues, 2024) |
| Prompt lookup | Copy runs of text from the prompt as the draft | No model at all; good for editing and quoting |

**Practical points.**

- **Acceptance rate is everything.** Track it in production; a falling rate means the draft no longer fits the traffic.
- **Choose $k$** from the acceptance rate. Drafting too far wastes work when early tokens are rejected.
- **Batch size matters**: at large batches the GPU is already busy, and the gain shrinks or disappears ([[batching]]).
- **Memory**: the draft model and its own cache take space ([[kv-cache]]).
- **Greedy decoding** is the simple case: accept a draft token only if it equals the target's top choice.

?? Why does a falling acceptance rate in production signal a problem?
- The target model has been deleted.
- *The draft model no longer predicts the traffic well, so fewer tokens are accepted per round and the speedup shrinks.
- The users are typing faster.
- The cache is too large.
>> Speed gain depends on how many drafted tokens the target accepts.

## 5
**Origins.** Leviathan, Kalman and Matias (2022, published at ICML 2023) and Chen and colleagues (2023) showed that a draft-and-verify scheme with a specially designed accept rule is lossless for sampling. Earlier work by Stern, Shazeer and Uszkoreit (2018) had explored predicting several tokens in parallel and checking them, but for greedy decoding.

**Making drafts better.** Medusa (Cai and colleagues, 2024) adds extra prediction heads to the target model to propose several tokens at once, organising candidates in a tree that the target verifies together. EAGLE (Li and colleagues, 2024) drafts at the level of internal features and reports higher acceptance rates. SpecInfer (Miao and colleagues, 2024) verifies a tree of candidates from several small models. Self-speculative methods skip layers of the target itself to make the draft.

**Fitting into real systems.** Speculative decoding interacts with batching, cache management and structured output, and engines are working out the best combinations ([[serving-engines]], [[structured-output]]). Reasoning models, which write very long outputs, are a promising target.

**Limits.** Gains depend on predictable text and spare compute. When the system is already compute-limited at high load, speculation gives little. The best draft is often specific to the task, so teams may train drafts on their own traffic ([[distillation]]).

Open: how to pick drafts and the number of drafted tokens automatically as traffic changes, how to reach higher acceptance with tiny drafts, and whether the same idea can speed up other models, such as ones that generate images step by step ([[diffusion]]).

?? What does Medusa change compared with using a separate small draft model?
- It removes the need for the target model.
- *It adds extra prediction heads to the target model so it proposes several tokens itself.
- It uses a larger draft than target.
- It accepts every token without checking.
>> Extra heads on the target avoid running a second model, at the price of some extra training.

@@ benchmarks
say: A benchmark is a shared test set and scoring rule that lets people compare models, which is useful for tracking progress and easy to over-trust.
mixup: A benchmark score is not a measure of general intelligence or of how good a model will be at your job. It measures performance on one set of questions, in one format, and a small gap between two scores is often just noise.
real: In 2020 Hendrycks and colleagues released MMLU, a test of multiple-choice questions across 57 subjects, from law and medicine to elementary maths. The largest GPT-3 model scored about 44%, where guessing gives 25%. In 2023 OpenAI's GPT-4 technical report gave 86.4% (with five worked examples in the prompt), and the leading models later climbed higher still, which is why harder successors were built.

## 1
Think of a school exam. Everyone in the country sits the same paper, marked the same way, so you can say "this student scored 72 and that one scored 65" and the numbers mean something. Without a shared exam, every school would invent its own test, and no one could compare.

A **benchmark** is that shared exam for AI models. It is a fixed set of questions or tasks, with a clear way of scoring the answers. Researchers run every new model on it and report the score. When a score goes up year after year, we can see progress.

But exams have limits. A student can cram for one paper and still be unable to do the job. The paper may have mistakes, or may leak out before the day. And two students with 72 and 73 may not really differ at all. Benchmarks are useful, but they are a thermometer, not the whole doctor's visit.

?? Why do researchers use benchmarks?
- To make models bigger.
- *To compare different models on the same questions, scored the same way.
- To teach the models new facts.
- To keep models secret.
>> A shared test makes scores comparable across models and over time.

## 2
A **benchmark** has three parts: a **dataset** of tasks (questions, coding problems, puzzles), a **way of running** it (the prompt format, how many example answers to show, how the answer is extracted), and a **metric** (accuracy, pass rate) ([[metrics]]).

**Common ones today.**

- **MMLU**: multiple-choice questions on 57 subjects.
- **GSM8K**: grade-school maths word problems.
- **HumanEval** and **SWE-bench**: write code; fix real bugs in open-source projects ([[ai-coding]]).
- **GPQA**: very hard science questions written by experts.
- **Chatbot Arena**: not a fixed test but human votes between model answers ([[arena]]).

**What goes wrong.**

- **Saturation**: when models score close to the maximum, the test no longer separates them.
- **Contamination**: test questions leak into training data ([[contamination]]).
- **Errors in the test**: wrong answer keys or ambiguous questions.
- **Gaming**: teams tune for the benchmark rather than for real use. A measure that becomes a target stops measuring well (Goodhart's law).
- **Noise**: a small gap may be luck ([[multiple-testing]]).

**How to think about it.** A benchmark is a sample of a skill, not the skill. It joins [[evals]] (testing a system on your own task), the [[test-set]] idea from classic machine learning, and the question of what [[language-model]] is being asked to do. Treat public scores as a rough shortlist, then build your own tests.

?? A model scores 80.0% and another scores 80.4% on the same benchmark. What is the sensible reading?
- The second is definitely better.
- *The gap may be within noise, so you cannot say which is better without more evidence.
- The first has been trained on the benchmark.
- Both are perfect.
>> Small differences on a limited number of questions are often luck.

## 3
**How much can a score be trusted?** A model answers each of $n$ questions right or wrong, with true accuracy $p$. The score varies from run to run of the questions by the standard error

$$\text{SE} = \sqrt{\frac{p(1-p)}{n}}$$

Suppose a model scores 80% on a test of $n = 100$ questions.

- $\text{SE} = \sqrt{0.8 \times 0.2 / 100} = 0.04$, or 4 points.
- A rough 95% range is $\pm 2 \times 4 = \pm 8$ points: somewhere from 72% to 88%.

So 80% and 83% on 100 questions cannot be told apart.

With $n = 1{,}000$ questions: $\text{SE} = \sqrt{0.16/1000} \approx 0.0126$, a range of about $\pm 2.5$ points. With $n = 10{,}000$: about $\pm 0.8$ points. Quadrupling the questions only halves the error.

**Many models, many tests.** If you compare 20 models on one benchmark and pick the best, the winner is likely to be a little lucky as well as good. And if you tune your prompt until the score rises, the score on a fresh test will likely be lower ([[multiple-testing]], [[hypothesis-tests]]).

**The format matters too.** The same model can score differently when the answers are listed as A to D versus when it must write the answer in full, or with a few example questions shown first or not. Scores are only comparable when the setup is the same.

?? On a 100-question test, a model scores 80%. About how wide is its rough 95% range?
- Exactly 80%, no range.
- *About 72% to 88%.
- 0% to 100%.
- 79% to 81%.
>> The standard error is 4 points, and two standard errors each way give about 8 points.

## 4
```python
import numpy as np

def evaluate(model, items, n_boot=2000):
    correct = np.array([model.answer(it.question) == it.gold for it in items], float)
    acc = correct.mean()
    # bootstrap the questions to get a confidence interval
    rng = np.random.default_rng(0)
    boots = [rng.choice(correct, len(correct)).mean() for _ in range(n_boot)]
    return acc, np.percentile(boots, [2.5, 97.5])
```

For comparing two models, use a **paired** test on the same questions: only the questions where they differ carry information ([[hypothesis-tests]], [[bootstrap]]).

**Practical tools.** `lm-evaluation-harness` (EleutherAI) and `HELM` (Stanford) run many standard benchmarks with fixed prompts. Use their exact settings, record the version, and save the model's raw outputs.

**Good practice.**

| Habit | Why |
|---|---|
| Report the setup (prompt, examples shown, decoding settings) | Scores shift with these |
| Report an interval, not only a number | Shows whether differences are real |
| Read a sample of failures by hand | Reveals answer-key mistakes and extraction bugs ([[error-analysis]]) |
| Keep a private test set from your own task | Public ones leak and saturate ([[golden-sets]]) |
| Check for contamination | Inflated scores mislead ([[contamination]]) |
| Look at several benchmarks | One can be gamed; a pattern is harder to fake |

**Failure modes.** Answer-extraction bugs (the model writes "The answer is B." and the parser fails); sensitivity to small prompt changes such as the order of options; judge models that favour long answers when a model grades free-text ([[llm-judge]]); and results that do not carry over to your domain or language ([[multilingual]]).

?? Why is a paired comparison better than comparing two overall scores?
- It uses fewer models.
- *It looks at the same questions for both models, so the only information is in the questions where they disagree.
- It hides the questions.
- It removes the need for a test set.
>> Shared easy and hard questions cancel out, leaving a sharper comparison.

## 5
**How benchmarks drive the field.** Deng and colleagues' ImageNet (2009) showed how a shared benchmark can steer a whole field. Language models followed with GLUE (Wang and colleagues, 2018) and SuperGLUE (2019), which were solved within a few years, then MMLU (Hendrycks and colleagues, 2020) and BIG-bench (Srivastava and colleagues, 2022), a collaborative set of over two hundred tasks.

**Cracks.** Gema and colleagues (2024) re-checked MMLU by hand and found a noticeable share of questions with wrong answers or unclear wording, and released a cleaned subset. Sclar and colleagues (2023) showed that small changes to the prompt format, which humans would call trivial, can swing scores widely. Chatbot Arena (Chiang and colleagues, 2024) turned to votes from real users to avoid fixed questions, with its own questions about who the voters are and what they reward ([[arena]]).

**New directions.** Tests of real work, such as fixing issues in real code repositories (SWE-bench, Jimenez and colleagues, 2023), of very hard expert questions (GPQA, Rein and colleagues, 2023), and of long tasks completed by agents ([[agent-evals]]). Kiela and colleagues (2021) proposed dynamic benchmarks where people keep writing new questions to beat the current best models. Fresh, privately held and regularly renewed tests help against leaks ([[contamination]]).

**Deeper debate.** Are we measuring ability or familiarity? Does a high score on a test of reasoning mean the model reasons, or that it matches patterns it has seen? And as models become better than most people at some tasks, who writes the answer key?

Open: how to build tests that stay informative as models improve, that resist leaking, and that predict how a model will behave in real use.

?? What was the idea behind dynamic benchmarks (Kiela and colleagues, 2021)?
- Make tests fixed and secret forever.
- *People keep writing new questions that current models get wrong, so the test does not saturate.
- Remove all human involvement.
- Test only one task.
>> A test that keeps being refreshed against the best models stays hard and informative.

@@ contamination
say: Contamination is when test questions, or their answers, have leaked into a model's training data, so a benchmark score reflects memory instead of ability.
mixup: Contamination is not always cheating. Most of it is accidental: the internet is full of copies of popular tests, and a model trained on the web sees them. The harm is the same either way, because a high score no longer shows the skill the test was built to measure.
real: In the GPT-3 paper (Brown and colleagues, 2020), OpenAI reported that it had tried to remove overlaps between its training data and the benchmarks it tested on, but because of a bug in the filtering some overlaps remained, and retraining was too costly to fix. The team therefore analysed how results changed on the overlapping and clean parts of each test. This kind of honest check, which showed most tests were barely affected but a few were, became a model for later reports.

## 1
Imagine a teacher who accidentally leaves the exam paper, with answers, on a table the day before. Some students find it and learn the answers by heart. On exam day they score full marks. The teacher sees excellent results and thinks, "What a clever class!" But the marks measure memory, not understanding.

That is **contamination** in AI. A model is trained on huge amounts of text from the internet. If the questions from a benchmark, and their answers, are somewhere in that text (on a forum, in a blog post, in a copy of the test), the model may have read them during training. It then does well, not because it can solve new problems, but because it has seen these ones.

The score looks great. It tells you much less than you think.

?? Why is a contaminated benchmark score misleading?
- Because the model was too slow.
- *The model may have seen the questions during training, so it shows memory, not the ability being tested.
- Because the questions were too easy for humans.
- Because the benchmark had too few answers.
>> The score no longer measures what the benchmark was built to measure.

## 2
**Contamination** happens when material from an evaluation appears in the training data. It is a form of [[leakage]] at the scale of the web ([[benchmarks]], [[test-set]]).

**How it leaks.**

- **Direct copies**: the benchmark is published online, on code sites, in papers and in forum discussions.
- **Near copies**: the same question translated, reworded or reformatted.
- **Answers only**: solutions appear in other places even if the question does not.
- **Indirect**: a model is trained on text written by other models that had seen the test.
- **Through tuning**: developers pick the model version that does best on the public test, which leaks the test into decisions ([[multiple-testing]]).

**Why it is hard to prevent.** Training sets contain trillions of tokens ([[web-text]], [[pretraining]]), and a test that matters gets copied widely. Labs filter, but filters miss rewrites.

**What it does.** Inflated scores, wrong claims of progress, and bad choices of which model to use. Not every overlap helps a model equally: a question seen once may do little, but one seen many times can be memorised ([[memorisation]]).

**How to think about it.** Contamination turns a [[test-set]] into a training set without anyone intending it. The defence is to keep tests fresh, private or checkable, and to test for memory directly.

?? A benchmark question is translated into another language and posted online. Could it contaminate a model?
- No, the model only reads English.
- *Yes, a translated copy can still teach the answer, and filters that look for exact text will miss it.
- Only if the translation is perfect.
- Only if the model is small.
>> Near copies leak the same information in a form simple matching does not catch.

## 3
**Detecting overlap by hand.** A common test checks whether runs of $n$ consecutive words from a test question also appear in the training text. The GPT-3 team used $n = 13$. Here, for readability, take $n = 4$.

Test question: "the capital of France is Paris" (6 words).

The number of 4-word runs is $6 - 4 + 1 = 3$:

1. the capital of France
2. capital of France is
3. of France is Paris

Search the training data. A page says "Quiz: the capital of France is Paris, true or false?" Runs 1, 2 and 3 all appear. Overlap: 3 out of 3, or 100%. That question is flagged.

Another page says "France's capital city is Paris." No 4-word run matches. The overlap is 0%, though it says the same thing. This is the weakness: exact matching misses rewrites.

**Measuring the damage.** Split the test into "clean" questions (no overlap) and "contaminated" ones. Say a model scores 90% on 40 contaminated questions and 70% on 60 clean ones. Overall: $(0.9 \times 40 + 0.7 \times 60)/100 = (36 + 42)/100 = 78\%$. On the clean part alone it scores 70%. The contamination added 8 points to the headline.

**A caution.** The difference between the two groups can also reflect that contaminated questions are easier or more popular, so the gap is a hint, not a proof.

?? In the example, why does the overall score (78%) overstate the model's ability?
- The model got every question right.
- *Questions it may have seen score 90%, while those it has not seen score 70%.
- The test was too long.
- Clean questions are marked twice.
>> The clean-question score of 70% is the better guide to ability on unseen problems.

## 4
```python
def ngrams(tokens, n=13):
    return {tuple(tokens[i:i + n]) for i in range(len(tokens) - n + 1)}

def contamination_rate(test_items, train_ngram_index, n=13):
    flagged = 0
    for q in test_items:
        grams = ngrams(tokenise(q), n)
        if grams and any(g in train_ngram_index for g in grams):
            flagged += 1
    return flagged / len(test_items)
```

At web scale the training index is held in hashes or a suffix array, not a Python set ([[n-grams]], [[dedup]]).

**Ways to find contamination.**

| Method | How it works | Limits |
|---|---|---|
| n-gram overlap | Look for long exact matches in training data | Needs access to the data; misses paraphrase |
| Embedding search | Find training text similar in meaning ([[embedding-models]], [[vector-search]]) | Many false alarms |
| Memory probes | Give half a test item and see if the model completes the rest word for word | Works without training data, but needs care |
| Likelihood tests | Compare the probability of the original item with shuffled versions; models that saw the original prefer its order (Oren and colleagues, 2023) | Needs the model's probabilities |
| Min-K% Prob (Shi and colleagues, 2023) | Flag text whose rarest words are unusually well predicted | Probabilistic, not proof |
| Held-out comparison | Compare with a fresh test of the same style | Needs a new test |

**Prevention.**

- **Canary strings**: tag test files with a unique marker so crawlers and trainers can skip them, and so you can check whether a model has seen it.
- **Private tests**: keep part of the data secret and run it yourself.
- **Fresh tests**: build tests from material that appeared after the model's training cut-off, as LiveCodeBench does for programming problems (Jain and colleagues, 2024).
- **Rewritten tests**: change names and numbers; models that memorised the original fail.
- **Report it**: say how much of each test was found in the training data.

**Failure modes.** Filtering too aggressively (removing legitimate text), claiming a model is clean because exact matching found nothing, and ignoring contamination via synthetic data ([[synthetic-data]]).

?? What does a canary string do?
- It makes the model sing.
- *It marks test files with a unique marker, so trainers can skip them and anyone can check whether a model has seen them.
- It deletes the test.
- It speeds up training.
>> A unique marker lets filters remove the file and lets auditors detect leaks later.

## 5
**Measuring the effect.** Zhang and colleagues (2024) wrote a new test in the style of GSM8K, a standard school-maths benchmark, with fresh problems of the same difficulty. Several model families scored noticeably lower on the new problems than on the original, by as much as about eight percentage points in some cases, and the drops tracked how likely a model was to reproduce the original questions. The best models showed little drop, which suggests that they genuinely generalise, but the study also shows how much an old public test can flatter.

**Detecting it without the training data.** Oren and colleagues (2023) proposed a statistical test: if a test set's order is arbitrary, a model that has not seen it should assign about the same probability to every ordering, while one that memorised the published order will favour it. Shi and colleagues (2023) built Min-K% Prob for the same black-box situation. Carlini and colleagues (2021, 2023) showed that models can reproduce training text word for word, which is the memory contamination relies on ([[memorisation]]).

**Is it always bad?** There is a deeper question. If the training data contains a thousand solved problems of the same type, the model has also learned the skill. Where does memory end and generalisation begin? Studies that rewrite problems, and the response of the model to such changes, are one way to probe it.

**Responses.** Live and rolling benchmarks, private tests held by independent organisations, tests that need fresh facts, human-vote evaluation ([[arena]]), and reports that include contamination analysis.

Open: reliable detection for closed models, a clear dividing line between memory and skill, and an incentive for labs to report contamination honestly when higher scores sell models.

?? What did Zhang and colleagues (2024) find with their new GSM8K-style test?
- All models improved on it.
- *Several model families scored noticeably lower on fresh problems than on the original public test.
- The test was too easy to use.
- Models could not read it.
>> A drop on equally difficult new problems suggests that part of the original score came from having seen the test.

@@ n-grams
say: An n-gram model, the first kind of language model, predicts the next word from counts of how often it followed the previous few words in a large body of text.
mixup: An n-gram model does not understand anything and does not look at the whole sentence: it only sees the last n minus 1 words. And it cannot handle a word sequence it never saw, which is why it gave way to neural models, though n-gram counting is still useful today for checking whether text was copied.
real: In 2006 Google released its Web 1T 5-gram data set, built from about one trillion words of public web text, giving counts for every sequence of up to five words that appeared often enough. Researchers at Google (Brants and colleagues, 2007) used n-gram models trained on trillions of words in machine translation and found that more text kept improving the results, even with a very simple way of handling unseen sequences. It was an early sign that scale matters more than clever tricks.

## 1
Your phone suggests the next word as you type. How could it guess? One simple way: it has counted. In the millions of messages it has seen, after the words "see you" came "soon" a lot, "later" quite often, and "elephant" almost never.

So it picks the words with the biggest counts. It only looks at the last word or two, like a person who hears just the end of your sentence and guesses the rest.

This counting method is called an **n-gram** model. An "n-gram" is just a run of n words in a row: two words are a bigram, three a trigram. It was the first successful way to make computers predict language, and it is easy to build with a pen, paper and a pile of text.

?? How does an n-gram model guess the next word?
- By understanding the meaning of the whole paragraph.
- *By counting which words followed the last few words in lots of text.
- By looking the word up in a dictionary.
- By asking a person.
>> It uses stored counts of what came next after the same few words before.

## 2
An **n-gram** is a sequence of $n$ tokens ([[tokens]]). An **n-gram language model** estimates the chance of the next token from the previous $n-1$:

$$P(w_t \mid w_{t-2}, w_{t-1}) \approx \frac{\text{count}(w_{t-2}, w_{t-1}, w_t)}{\text{count}(w_{t-2}, w_{t-1})}$$

That is a table of [[conditional]] probabilities, filled in by counting. The assumption that only the last few words matter is a [[markov|Markov]] assumption.

**Why it mattered.** From the 1970s, n-gram models powered speech recognition, spelling correction, machine translation and phone keyboards. They are fast, simple and easy to explain.

**Why it was replaced.**

- **Unseen sequences get probability zero**, even sensible ones. Fixes ("smoothing") help but do not solve it.
- **The table explodes.** With 50,000 words, there are $50{,}000^5 = 3 \times 10^{23}$ possible 5-grams.
- **Short memory.** It cannot link a word to something 20 words back.
- **No sense of similarity.** It does not know "cat" and "dog" are alike.

Neural models fix these by turning words into [[embedding|embeddings]] and learning smooth patterns, so they can [[generalisation|generalise]] to sequences they never saw ([[language-model]], [[next-token]]).

**Today.** N-gram counting survives as a tool: checking whether test text appears in training data ([[contamination]]), finding duplicates ([[dedup]]), and detecting memorised passages ([[memorisation]]).

?? Why does a plain n-gram model give zero probability to a sensible new sentence?
- It cannot read.
- *It only has counts for sequences it saw, so an unseen sequence has a count of zero.
- It dislikes new words.
- It uses the wrong alphabet.
>> Counting cannot generalise beyond the exact sequences in the training text.

## 3
**Building a bigram model by hand.** Training text (one line, 11 words):

the cat sat on the mat the cat ate the fish

Count what follows "the". The word "the" appears 4 times, followed by cat, mat, cat, fish.

| Next word | Count | Probability |
|---|---|---|
| cat | 2 | 2/4 = 0.50 |
| mat | 1 | 0.25 |
| fish | 1 | 0.25 |

What follows "cat"? Sat once, ate once: P(sat | cat) = 0.5, P(ate | cat) = 0.5.

**Scoring a sentence.** "the cat sat" has probability $P(\text{cat} \mid \text{the}) \times P(\text{sat} \mid \text{cat}) = 0.5 \times 0.5 = 0.25$.

**The zero problem.** What is $P(\text{sat} \mid \text{the})$? "the sat" never occurred, so it is 0. Any sentence containing it gets probability 0.

**Add-one smoothing** pretends every possible pair was seen once more. With a vocabulary of 7 distinct words (the, cat, sat, on, mat, ate, fish):

$$P(w \mid \text{the}) = \frac{\text{count} + 1}{4 + 7} = \frac{\text{count} + 1}{11}$$

So P(cat | the) = 3/11 = 0.27, and P(sat | the) = 1/11 = 0.09. Nothing is zero any more, but a lot of probability has leaked to nonsense pairs. Better methods, such as Kneser-Ney smoothing (Kneser and Ney, 1995), do this more cleverly. A simple alternative, "stupid backoff", falls back to the shorter n-gram when the longer one is missing.

**Perplexity.** To compare models, compute how surprised each is by new text ([[perplexity]]). Lower is better.

?? In the example, what is P(mat | the) without smoothing?
- 1
- 0.5
- *0.25
- 0
>> "the" appears 4 times and is followed by "mat" once, so 1/4.

## 4
```python
from collections import Counter, defaultdict
import random

def train_bigram(tokens):
    counts = defaultdict(Counter)
    for a, b in zip(tokens, tokens[1:]):
        counts[a][b] += 1
    return counts

def sample_next(counts, word):
    nxt = counts.get(word)
    if not nxt:                            # a word never seen with a follower (the last word)
        return random.choice(list(counts))
    words, freqs = zip(*nxt.items())
    return random.choices(words, weights=freqs)[0]

text = "the cat sat on the mat the cat ate the fish".split()
model = train_bigram(text)
w = "the"; out = [w]
for _ in range(6):
    w = sample_next(model, w); out.append(w)
print(" ".join(out))
```

This will wander through plausible two-word patterns and quickly lose track, which shows the limit of a short window.

**Real systems.**

- **Libraries**: KenLM (Heafield, 2011) builds and queries very large n-gram models with smoothing; it was widely used in speech and translation.
- **Storage**: counts for billions of n-grams are stored with hashing, pruning (dropping rare entries) and compression.
- **Order**: 3 to 5 is common; going higher helps only with enormous data.
- **Smoothing**: Kneser-Ney is the usual strong choice; stupid backoff is simplest at web scale.

**Where counting still helps.**

| Use | How |
|---|---|
| Contamination checks | Find 13-grams of a test set in training text ([[contamination]]) |
| Deduplication | Overlapping n-grams reveal near-copies ([[dedup]]) |
| Spotting memorised text | Long exact n-gram matches with the training data ([[memorisation]]) |
| Cheap draft model | An n-gram table drafts tokens for [[speculative|speculative decoding]] |
| Features | Bag of words and character n-grams for classifiers ([[text-features]]) |

**Trade-off.** Training is just counting, so it takes seconds, but memory grows rapidly with order and data, and quality plateaus well below that of neural models.

?? Why do n-gram models need smoothing?
- To make training slower.
- *To avoid giving zero probability to sequences that were not seen in the training text.
- To remove long words.
- To translate between languages.
>> Smoothing moves a little probability from seen to unseen sequences.

## 5
**History.** Shannon (1948) generated approximate English by hand, using n-gram statistics of letters and words, to show how much structure language has. Jelinek and colleagues at IBM applied n-gram models to speech recognition from the 1970s, and they dominated language modelling for decades. Chen and Goodman (1999) compared smoothing methods and found modified Kneser-Ney the best.

**Scale.** Brants and colleagues (2007) built n-gram models over trillions of words for translation, and showed that, with that much data, even crude smoothing worked well. Michel and colleagues (2011), using the Google Books n-gram data, launched "culturomics": tracking word frequencies over centuries.

**The move to neural models.** Bengio and colleagues (2003) proposed a neural network that predicts the next word from learned word vectors, which solved the unseen-sequence and similarity problems ([[language-model]]). Mikolov and colleagues (2010) showed recurrent networks beating n-grams, and transformers made the gap large ([[transformer]]).

**A revival of counting.** Liu and colleagues (2024) built infini-gram, an index over trillions of tokens that can count n-grams of any length in milliseconds, using suffix arrays. They used it to study how text in training data relates to model output, and showed that very long n-gram matches can predict the next word of human-written text surprisingly often. Such tools give researchers a way to ask what a model has seen.

Open: how much of a large language model's behaviour is simply retrieval and recombination of seen phrases, and how to measure it ([[memorisation]]).

?? What is infini-gram (Liu and colleagues, 2024)?
- A model with infinite parameters.
- *A fast index over trillions of tokens that can count n-grams of any length.
- A new way to translate.
- A small phone keyboard.
>> It brings n-gram counting back as a way to study what language models have seen.

@@ seq2seq
say: An encoder-decoder model has one network read a whole input sequence into vectors and a second network write a new sequence from them, as in translation.
mixup: The original encoder-decoder squeezed the whole input into one fixed-size vector, which lost detail on long sentences. Attention fixed that by letting the writer look back at every input position. Encoder-decoder is a layout, not a particular network: it can be built from recurrent networks, transformers or others.
real: In September 2016 Google began using its Neural Machine Translation system (GNMT, Wu and colleagues) in Google Translate, starting with Chinese to English. It was an encoder-decoder network with eight layers on each side and attention between them. Google reported that it cut translation errors by about 60% against the phrase-based system on a set of sentences judged by human raters.

## 1
Imagine a translator who listens to a whole sentence in French, thinks about its meaning for a moment, and then speaks it in English. Two jobs happen in order. First comes understanding: taking in the whole input. Then comes writing: producing the output word by word, using that understanding.

An **encoder-decoder** model splits the work the same way. The **encoder** reads the full input (a French sentence, a spoken clip, a long article) and turns it into a set of numbers that capture what it means. The **decoder** takes those numbers and writes the output, one word at a time, until it decides to stop.

This layout was the breakthrough behind the first good neural translation, and it is still used wherever the input and the output are different kinds of thing: text to text, speech to text, a document to its summary.

?? In an encoder-decoder model, what does the encoder do?
- It writes the output word by word.
- *It reads the whole input and turns it into numbers that capture its meaning.
- It checks spelling.
- It stores the model's memory of past users.
>> The encoder understands the input; the decoder then writes from that understanding.

## 2
An **encoder-decoder** (or **sequence-to-sequence**, seq2seq) model maps one sequence to another of a possibly different length and kind.

1. The **encoder** reads the input tokens ([[tokens]]), turning them into vectors ([[embedding]]).
2. The encoder's output is a summary of the input.
3. The **decoder** writes the output one token at a time, each time conditioning on what it has written and on the encoder's summary, until it writes a stop token.

**The first versions** (Sutskever and colleagues, 2014; Cho and colleagues, 2014) used recurrent networks with memory ([[sequence-nets]]). The encoder's last state was a single vector handed to the decoder. That worked for short sentences and got worse on long ones: a fixed-size vector cannot hold a long paragraph.

**The fix was attention.** Bahdanau, Cho and Bengio (2014) let the decoder look back at all of the encoder's positions and focus on the relevant ones at each step ([[attention]], [[soft-lookup]]). When transformers arrived, the same design used attention in both halves, with a special kind that lets the decoder look at the encoder's output ([[cross-attention]], [[transformer]]).

**Where you meet it.** Translation, summarisation, speech recognition (Whisper is an encoder-decoder), and models that turn text to code or one language of code into another ([[nlp-tasks]], [[speech]]).

**How to think about it.** Encoder-decoder separates *reading* from *writing*. Later chatbots dropped the separation and use one decoder for both, but the idea of a reader and writer connected by attention remains the foundation for [[cross-attention]] and for models that mix images, audio and text ([[multimodal]], [[model-families]]).

?? Why did the original encoder-decoder struggle with long sentences?
- It could only read five words.
- *It had to squeeze the whole input into one fixed-size vector, which cannot hold all the detail of a long sentence.
- It had no decoder.
- Long sentences are written in a different language.
>> A single vector is a bottleneck; attention removed it by letting the writer look at every input position.

## 3
**Translating "I like tea" by hand.** Say the encoder reads the three words one by one, updating a state vector $h$:

| Step | Word read | State after reading |
|---|---|---|
| 1 | I | $h_1$ |
| 2 | like | $h_2$ (depends on $h_1$ and "like") |
| 3 | tea | $h_3$ (depends on $h_2$ and "tea") |
| 4 | end marker | $h_4$ |

In the original design, $h_4$ is the only thing passed to the decoder. The decoder then writes:

| Step | Input to decoder | Writes |
|---|---|---|
| 1 | $h_4$ and a start marker | J' |
| 2 | previous word "J'" | aime |
| 3 | "aime" | le |
| 4 | "le" | thé |
| 5 | "thé" | end marker (stop) |

Each output word is chosen with a probability from the model, and the decoder stops when it picks the end marker.

**The bottleneck in numbers.** Suppose the state is 1,000 numbers. A 5-word sentence has 200 numbers per word of room; a 100-word paragraph has only 10 per word. Cho and colleagues (2014) saw translation quality fall as sentences grew longer, which is what you would expect.

**With attention.** The decoder keeps all of $h_1, h_2, h_3, h_4$. When writing "thé", it gives most weight to the state after "tea", say weights 0.05, 0.05, 0.85, 0.05, and blends the states using those weights. The blend, not a single vector, goes into the choice. No information has to squeeze through one narrow pipe.

?? When the decoder writes "thé", where does attention let it look?
- Only at the last state of the encoder.
- *At all the encoder's states, weighting most the one for "tea".
- At nothing; it guesses.
- Only at the start marker.
>> Attention weights pick the relevant input positions at each output step.

## 4
```python
import torch, torch.nn as nn

class Encoder(nn.Module):
    def __init__(self, vocab, d):
        super().__init__()
        self.emb = nn.Embedding(vocab, d)
        self.rnn = nn.GRU(d, d, batch_first=True)
    def forward(self, src):                    # src: (batch, src_len)
        states, last = self.rnn(self.emb(src))
        return states, last                     # all states, and the final one

class Decoder(nn.Module):
    def __init__(self, vocab, d):
        super().__init__()
        self.emb = nn.Embedding(vocab, d)
        self.rnn = nn.GRU(d, d, batch_first=True)
        self.out = nn.Linear(d, vocab)
    def forward(self, tgt_in, state):           # teacher forcing: feed the true previous words
        h, state = self.rnn(self.emb(tgt_in), state)
        return self.out(h), state               # scores over the vocabulary
```

Training uses **teacher forcing**: the decoder is fed the correct previous words while it learns to predict the next one, with cross-entropy loss ([[cross-entropy]]). At test time it must feed back its own words, which can compound mistakes ("exposure bias").

**Choosing the output.** Greedy picking can get stuck; **beam search** keeps the best few candidate sentences at each step and returns the best overall ([[beam-search]]).

**Design choices today.**

| Choice | Notes |
|---|---|
| Transformer encoder and decoder | Standard; encoder reads all positions at once with no masking, decoder uses a [[causal-mask]] plus cross-attention |
| Pretrained families | T5 and BART for text; Whisper for speech; NLLB for translation |
| Length | The encoder cost grows with input length squared; the decoder generates one token at a time and uses a [[kv-cache]] |
| Evaluation | BLEU and chrF for translation, ROUGE for summaries, plus human checks ([[metrics]]) |

**Failure modes.** Dropping or repeating parts of the input, hallucinating content not in the source, and trouble with rare words and with languages that have little data ([[hallucination]], [[multilingual]]).

?? What is teacher forcing?
- Punishing the model when it is wrong.
- *Feeding the decoder the correct previous words during training while it learns to predict the next word.
- Letting a teacher write the output.
- Training without a decoder.
>> The true previous words give the decoder a reliable context to learn from, though at test time it must use its own.

## 5
**The founding papers.** Sutskever, Vinyals and Le (2014) showed that a deep LSTM encoder and decoder, with the input sentence reversed, could translate English to French well enough that an ensemble outscored a strong phrase-based system on a standard test (34.8 against 33.3 BLEU). Cho and colleagues (2014) introduced the encoder-decoder with gated units and studied how quality falls as sentences grow. Bahdanau and colleagues (2014) added attention. Wu and colleagues (2016) brought a refined version to production at Google. Vaswani and colleagues (2017) built the transformer as an encoder-decoder first ([[transformer]]).

**Is it still needed?** Decoder-only models now do translation and summarisation by treating them as ordinary text continuation. Wang and colleagues (2022) compared architectures and training objectives at scale and found decoder-only models best for zero-shot ability without tuning, while encoder-decoder models did well after multi-task fine-tuning. Raffel and colleagues (2020, T5) had earlier argued for casting every language task as text-to-text with an encoder-decoder. Encoder-decoder remains strong in speech: Radford and colleagues (2022, Whisper) trained one on 680,000 hours of audio for transcription and translation.

**Efficiency.** An encoder-decoder reads the input once with full attention, then writes with the decoder, which can suit tasks where the input is long and the output short.

Open: whether separate reading and writing parts have lasting advantages over one decoder, how best to connect encoders from other types of data (images, audio) to decoders ([[multimodal]]), and how to avoid dropping or inventing content when the source is long.

?? Why do Whisper-style speech models use an encoder-decoder layout?
- Speech cannot be turned into numbers.
- *The input (audio) and output (text) are different kinds of data, so one part reads the audio and another writes the text.
- Only decoders can write text.
- It is the cheapest layout for all tasks.
>> A reader for audio connected by cross-attention to a writer for text fits the task naturally.

@@ model-families
say: BERT-style models read and understand text, GPT-style models write it, and some do both; the design follows the job.
mixup: "Bidirectional" does not mean "better". Encoder models see the whole sentence, which suits understanding, but they cannot write text freely. Decoder models see only the past, which is exactly what writing needs, and at large scale they have also turned out to be good at understanding.
real: In October 2019 Google announced that it was using BERT, an encoder-only model published a year earlier by Devlin and colleagues, to better understand search queries in English in the United States, and said it affected about one in ten searches. Google gave the example of the query "2019 brazil traveler to usa need a visa", where small words like "to" change who is going where. The chatbots that followed, such as GPT-style assistants, use a different design: decoder-only models built to write.

## 1
Think of three kinds of helper in a library. The first is a **reader**: give them a page and they can tell you what it is about, who is angry, which sentence answers your question. They look at the whole page at once, but they do not write anything new.

The second is a **writer**: they look only at what has been written so far and continue the story, one word at a time. They cannot peek ahead, because the future words have not been written yet.

The third is a **translator**: they read a whole text in one language, then write a version in another.

AI models come in the same three families. Readers are **encoder** models (BERT is the famous one). Writers are **decoder** models (GPT, Claude, Llama). Translators are **encoder-decoder** models (T5). The design follows the job.

?? Which family is built to write new text one word at a time?
- Encoder-only models.
- *Decoder-only models.
- Sorting models.
- Models that cannot use words.
>> A writer must predict the next word from the past only, which is what decoders do.

## 2
All three families are built from the same blocks ([[transformer]]). The difference is mostly **which tokens may look at which** ([[attention]]).

| Family | Attention | Trained to | Examples | Good for |
|---|---|---|---|---|
| **Encoder-only** | Every token sees every other, both directions | Fill in hidden words ([[masked-lm]]) | BERT, RoBERTa | Search, classification, tagging, embeddings |
| **Decoder-only** | Each token sees only earlier tokens ([[causal-mask]]) | Predict the next token ([[next-token]]) | GPT, Claude, Llama | Chat, writing, code, reasoning |
| **Encoder-decoder** | Encoder sees all; decoder sees the past plus the encoder | Turn one sequence into another ([[seq2seq]]) | T5, BART, Whisper | Translation, summarising, speech to text |

**Why the split.** To understand a sentence, it helps to read it in both directions: "bank" means something different depending on the words after it. To write, you cannot use the future, because it does not exist yet.

**What changed.** For several years each family had its own tasks. Now decoder-only models dominate: one very large decoder, trained on next-word prediction, can also do classification, translation and answering when asked. The reason is mostly practical: one design, one training method, and the same training data feeds every skill ([[language-model]], [[scaling]]).

**Where encoders still win.** Search and retrieval need compact vectors for many documents, quickly and cheaply, and encoders are small, fast and good at this ([[embedding-models]], [[vector-search]]).

**How to think about it.** The family is a choice about the attention mask. Everything else (layers, embeddings, feed-forward blocks) is shared.

?? Why does an encoder-only model read both directions while a decoder-only model reads one?
- Encoders are larger.
- *Encoders are for understanding, where later words help interpret earlier ones; decoders write, where the future words do not exist yet.
- Decoders are older.
- Encoders do not use attention.
>> The attention mask matches the job: full view to understand, past-only view to write.

## 3
**Same words, different masks.** For four tokens, a 1 means "this row's token may look at this column's token".

*Encoder-only (all can see all):*

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 1 | 1 |
| 3 | 1 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 | 1 |

*Decoder-only (past and present only):*

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 0 |
| 2 | 1 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |
| 4 | 1 | 1 | 1 | 1 |

Allowed looks: 16 for the encoder grid, 10 for the decoder grid ($n(n+1)/2$ for $n = 4$).

**Training tasks differ too.** BERT hides about 15% of tokens and predicts them: "The [MASK] sat on the mat" asks for "cat". A decoder trains on every position: given "The cat sat", predict "on". So a 1,000-token passage gives a decoder 999 training signals but a BERT-style model only about 150 from the same text. This is one reason decoders learn so much from so much text.

**Sizes of famous models.** BERT-base has 110 million parameters and BERT-large 340 million (Devlin and colleagues, 2018). T5's largest model had 11 billion. GPT-3 had 175 billion. Encoders have stayed small and decoders have grown, which also explains the cost gap in serving.

?? In a 4-token decoder-only mask, how many look-pairs are allowed, counting a token looking at itself?
- 4
- 6
- *10
- 16
>> 1 + 2 + 3 + 4 = 10 allowed pairs.

## 4
```python
from transformers import AutoTokenizer, AutoModel, AutoModelForCausalLM, AutoModelForSeq2SeqLM

# Encoder: turn text into vectors (understanding)
tok = AutoTokenizer.from_pretrained("bert-base-uncased")
enc = AutoModel.from_pretrained("bert-base-uncased")
vec = enc(**tok("Where is the nearest bank?", return_tensors="pt")).last_hidden_state[:, 0]

# Decoder: continue text (writing)
lm = AutoModelForCausalLM.from_pretrained("gpt2")

# Encoder-decoder: text to text
t5 = AutoModelForSeq2SeqLM.from_pretrained("t5-small")
```

**Choosing a family.**

| Need | Pick | Why |
|---|---|---|
| Classify or tag text, on a small budget | Fine-tuned encoder | Small, fast, accurate |
| Embeddings for search | Encoder-based embedding model, such as Sentence-BERT-style | Cheap vectors at scale ([[embedding-models]]) |
| Chat, writing, reasoning, tool use | Decoder-only | The standard now |
| Fixed input to fixed output at scale (translation, speech) | Encoder-decoder | Efficient; reads input once |
| Few labelled examples, wide range of tasks | Large decoder with prompts ([[in-context]]) | Flexible |

**Modern updates.** ModernBERT (Warner and colleagues, 2024) brings recent training and architecture ideas, such as long context of 8,192 tokens, to encoders. Some embedding models are decoders with the mask removed or retrained, as in LLM2Vec (BehnamGhader and colleagues, 2024), which shows the families blend.

**Failure modes.** Using a decoder for a job an encoder does cheaply (expensive classification), trying to make an encoder write (it cannot, fluently), and mixing tokenisers between models ([[tokens]]).

?? You need to classify millions of support emails into five categories at the lowest cost. What is often the best choice?
- A trillion-parameter decoder.
- *A small fine-tuned encoder model.
- A model that cannot read text.
- No model at all.
>> Encoders are compact and quick, and a classification task does not need free-form writing.

## 5
**Where the families came from.** Vaswani and colleagues (2017) built the transformer as an encoder-decoder for translation. BERT (Devlin and colleagues, 2018) kept only the encoder, and GPT (Radford and colleagues, 2018) only the decoder. Raffel and colleagues (2020, T5) tried to cast every task as text-to-text with an encoder-decoder.

**Which is best?** Wang and colleagues (2022) compared architectures and objectives at scale. For zero-shot use, a causal decoder trained on next-word prediction did best; encoder-decoders with a masking objective did best after multi-task fine-tuning. Tay and colleagues (2022, UL2) proposed mixing several training objectives so one model learns to both fill gaps and continue text. The field has mostly settled on decoders because of simplicity and scale, not because a clean proof showed they are strictly better.

**Understanding without bidirectional attention.** A decoder cannot see later words, yet very large ones do well at understanding. Part of the reason: tokens at the end of a passage can see everything before, and prompts can place the question after the text. Work such as LLM2Vec (BehnamGhader and colleagues, 2024) turns a decoder into a good encoder by enabling two-way attention and a little training.

**Alternatives.** Diffusion-style language models fill in text in any order, blurring the line between families ([[diffusion]]); state-space models replace attention ([[ssm]]).

Open: whether encoders and decoders will merge into one design that can both read freely and write fluently, and how to get the fast, cheap retrieval encoders provide from the same models that write.

?? What did Wang and colleagues (2022) find about architectures?
- Encoder-only models were best at everything.
- *For zero-shot use a causal decoder did best; encoder-decoders did well after multi-task fine-tuning.
- Architecture made no difference.
- Decoders cannot learn from text.
>> The best design depended on whether the model was used straight away or after extra tuning.

@@ generative
say: Generative models learn the shape of a whole body of data well enough to draw brand-new examples from it, whether text, images or sound.
mixup: A generative model is not a copying machine or a search engine. It learns a probability distribution over the data and samples new things from it. It can reproduce training examples if it overfits or memorises, but producing new, plausible examples is the point.
real: In August 2022 Stability AI, with researchers at the CompVis group in Munich and the company Runway, released the weights of Stable Diffusion, a generative model that makes images from text and that ran on a single consumer graphics card. Because the weights were public, people could download it, run it, and build on it within days. It showed how quickly a generative model can spread when it is released openly.

## 1
Suppose you have looked at thousands of photos of cats. Now someone says: "Draw me a cat nobody has ever seen." You can. You do not copy one cat; you know what cats are like (pointy ears, whiskers, a certain way of sitting) and you invent a new one that fits.

Most AI you may have met is the other kind: **discriminative**. Show it a picture and it answers a question about it: "cat or dog?" It tells things apart.

A **generative** model works in the opposite direction. Instead of answering questions about data, it learns what the data is like, so well that it can produce new examples: a face that does not exist, a paragraph nobody wrote, a tune never heard.

ChatGPT writes text, Midjourney paints pictures, Suno composes songs. All are generative models.

?? What can a generative model do that a "cat or dog?" classifier cannot?
- Tell cats from dogs more accurately.
- *Produce new examples that look like the data it learned from.
- Count the cats in a photo.
- Avoid using data.
>> A generative model has learned what the data is like, so it can create new samples.

## 2
A **generative model** learns the probability [[distribution]] of its data, $p(x)$, closely enough to draw new samples from it.

Compare:

- **Discriminative** model: learns $p(y \mid x)$, the label given the data. "Given this photo, what is the animal?"
- **Generative** model: learns $p(x)$, or $p(x \mid c)$ given a condition $c$ such as a text prompt. "Draw a photo of a cat."

**What it needs.** A good [[representation]] of the data, to capture structure (what makes a face a face), and a way to sample from it.

**Main families.**

| Family | Idea | Example |
|---|---|---|
| Autoregressive | Predict each piece from the pieces before it ([[next-token]]) | GPT, Claude |
| [[vae|VAE]] | Compress to a code and decode back; sample the code | Image compressors |
| [[gan|GAN]] | A generator fools a critic | Early deepfakes |
| [[diffusion|Diffusion]] | Learn to remove noise step by step | Stable Diffusion, video models |
| [[flows|Normalising flows]] and [[flow-matching|flow matching]] | Smoothly transform noise into data | Newer image and video models |

**Why it matters.** Generation is useful on its own (writing, design, code, drug-like molecules) and as a tool: generated data can train other models ([[synthetic-data]]). It also raises problems: fakes, copyright, and made-up content ([[watermarking]], [[hallucination]], [[copyright]]).

**How to think about it.** Every generative model answers one question: how do I turn a simple thing I can sample (random numbers, or a growing sequence) into a complicated thing that looks real? The families differ in the answer. Understanding that one question links all the ideas on this page.

?? What is the main difference between discriminative and generative models?
- Discriminative models are always larger.
- *Discriminative models predict a label from data; generative models learn what the data is like so they can create new data.
- Generative models cannot be trained.
- Discriminative models only handle text.
>> One answers questions about data; the other models the data itself.

## 3
**A tiny generative model by hand.** You look at 10 pizzas ordered at a shop: 5 margherita, 3 pepperoni, 2 veggie.

1. **Learn**: count and divide. $p(\text{margherita}) = 0.5$, $p(\text{pepperoni}) = 0.3$, $p(\text{veggie}) = 0.2$. That is the whole model.
2. **Sample**: draw a random number $u$ between 0 and 1 and see which band it falls in.

| Band for $u$ | Pizza |
|---|---|
| 0.0 to 0.5 | margherita |
| 0.5 to 0.8 | pepperoni |
| 0.8 to 1.0 | veggie |

If $u = 0.62$, you draw pepperoni. Over many draws, about half will be margherita.

This model generates new orders. It is not very clever, since it ignores everything else, but it contains the two steps every generative model has: **learn a distribution, then sample from it**.

**A bit richer.** Learn two things from 5 adults: heights $[160, 165, 170, 175, 180]$ cm. Mean 170, standard deviation about 7.9. To generate a new person, draw from a normal distribution with those values ([[gaussian]]). Draw 172.4, say.

**Why images are hard.** A small 28 by 28 grey picture has 784 numbers. There are far more possible pictures than atoms in the universe, and nearly all look like static. The model must find the thin sheet of "real-looking" pictures inside that huge space. Counting does not work; a [[network]] has to learn the shape.

**Conditional generation.** Learn $p(x \mid c)$: count only pizzas ordered on Fridays, or, for images, those labelled "cat". That is how a prompt steers generation.

?? A model learned p(margherita) = 0.5, p(pepperoni) = 0.3, p(veggie) = 0.2. A random draw is u = 0.85. Which pizza is generated?
- Margherita.
- Pepperoni.
- *Veggie.
- None.
>> The band from 0.8 to 1.0 is veggie, and 0.85 falls in it.

## 4
```python
import numpy as np
from sklearn.mixture import GaussianMixture

X = np.vstack([np.random.randn(500, 2) + [4, 4], np.random.randn(500, 2) - [4, 4]])
gm = GaussianMixture(n_components=2).fit(X)     # learn the distribution
new_points, _ = gm.sample(10)                   # draw new examples from it
print(gm.score(X))                              # average log-likelihood of the data
```

A mixture of bell curves is the simplest real generative model. Deep generative models replace it with a [[network]] that can capture much more complex shapes.

**Choosing between families.**

| Family | Can give exact likelihood? | Sample quality | Speed to sample | Typical weakness |
|---|---|---|---|---|
| Autoregressive | Yes | Very good for text | One token at a time | Slow for long outputs |
| VAE | Approximate bound | Often blurry alone | Fast | Blur; used as a compressor |
| GAN | No | Sharp | Fast (one pass) | Unstable training; may miss modes |
| Diffusion | Approximate | Excellent | Many steps (fewer with tricks) | Slow sampling |
| Flow-based | Yes | Good | Fast to moderate | Restricted network design |

**Measuring a generator is hard.** There is no single right answer to compare against. Common measures: for text, [[perplexity]]; for images, FID, which compares statistics of real and generated images through a pretrained network, plus human ratings. Theis, van den Oord and Bethge (2016) warned that high likelihood, good samples and good features can be separate, so a model can look good on one measure and poor on another.

**Failure modes.** Memorising training data, collapse onto a few modes (all outputs similar), artefacts and hallucinated detail, bias reflecting the training data, and misuse ([[data-bias]], [[deepfakes]]).

?? Why is it hard to judge how good a generative model is?
- Because generators produce no output.
- *There is no single correct answer to compare against, and different measures can disagree.
- Because every measure is perfect.
- Because they are all the same size.
>> Quality, variety and likelihood can differ, so several measures plus human judgement are used.

## 5
**A short history.** Deep belief networks (Hinton and colleagues, 2006) kept deep generative models alive. Kingma and Welling (2013) introduced variational autoencoders and Goodfellow and colleagues (2014) generative adversarial networks, which made realistic samples possible. van den Oord and colleagues (2016) showed autoregressive models of pixels and audio (PixelCNN, WaveNet). Ho, Jain and Abbeel (2020) showed diffusion models could match GANs, and Dhariwal and Nichol (2021) showed they could beat them on image quality. In text, the GPT series (2018 to 2020 and beyond) scaled autoregressive prediction.

**Open questions.**

- **Do they understand, or only interpolate?** Whether a generator builds a model of the world or merely recombines patterns is debated; probing studies find some structure, such as depth and objects, inside image models ([[probing]]).
- **Memorisation and copyright.** Carlini and colleagues (2023) extracted near-copies of training images from diffusion models, mostly for images that were duplicated many times in training data; the legal and ethical response is still unsettled ([[memorisation]], [[copyright]]).
- **Model collapse.** Shumailov and colleagues (2024) found that training generative models repeatedly on their own output narrows the distribution and loses rare cases.
- **Provenance.** Marking or detecting generated content is an arms race ([[watermarking]]).
- **Unification.** Text, images, audio and video are being modelled together, sometimes as tokens in one transformer and sometimes with diffusion on top ([[multimodal]], [[world-models]]).

Open: how to evaluate generators reliably, how to control them precisely, and how to make sure what they make can be trusted or traced.

?? What did Carlini and colleagues (2023) show about diffusion models?
- They never reproduce anything.
- *They can sometimes output near-copies of training images, especially ones that appeared many times.
- They only work on text.
- They always improve with more copies.
>> Memorisation is a real risk for image generators, linked to duplicated training data.

@@ gan
say: A GAN trains two networks against each other, a generator that makes fakes and a critic that spots them, until the generator's fakes become convincing.
mixup: A GAN is not one network that creates and checks its own work. It is two separate networks with opposite goals, and the critic is thrown away after training. The generator never sees real data directly; it only learns from the critic's verdicts.
real: Ian Goodfellow and colleagues published generative adversarial networks in 2014 at the NeurIPS conference. By 2018 and 2019, NVIDIA's StyleGAN (Karras and colleagues) could make photographs of faces that most people could not tell from real ones, and in 2019 the website ThisPersonDoesNotExist showed a new, nonexistent face on every page refresh. That site made many people aware that a realistic photo could be fully synthetic.

## 1
Think of a forger and an art detective. The forger paints fake banknotes; the detective inspects notes and says "real" or "fake". At first the forger is clumsy and the detective catches every fake. But each time the detective explains what gave the fake away, the forger improves. The detective, in turn, has to look harder. They push each other, round after round.

After a long contest, the forger's notes are so good that the detective can only guess, right half the time. At that point the forger has learned to make fakes that look just like the real thing.

A **generative adversarial network** (GAN) is exactly this, with two neural networks. The **generator** is the forger and the **discriminator** (the critic) is the detective. Once training is done, you keep the forger and send the detective home.

?? When training is finished, which network do you keep to make new images?
- The detective (discriminator).
- *The forger (generator).
- Both are needed every time.
- Neither.
>> The critic only exists to teach the generator; the generator is the thing that makes new samples.

## 2
A **GAN** has two [[network|networks]] trained together.

- The **generator** $G$ takes random numbers $z$ (noise) and turns them into a sample, for example an image: $G(z)$.
- The **discriminator** $D$ takes a sample and outputs the probability that it is real.

**Training alternates:**

1. Show $D$ a batch of real samples (label 1) and a batch of generated ones (label 0). Update $D$ to tell them apart better.
2. Update $G$ so that $D$ gives its fakes a higher "real" score.

This is a two-player game ([[game-theory]]). In theory it ends when $G$'s samples have the same distribution as the real data, and $D$ can do no better than a coin flip.

**Why it was a big deal.** Before GANs, generative models had trouble making sharp images. GANs produced crisp faces, bedrooms and animals. They also need no explicit formula for the probability of an image; the critic does the judging ([[generative]]).

**What went wrong.** GANs are hard to train. The two networks can get out of balance, the generator can learn only a few outputs that fool the critic ("mode collapse"), and training can swing or fail.

**Where they stand.** [[diffusion|Diffusion models]] largely replaced GANs for image quality and variety, but GANs are still used when speed matters, since one pass of the generator makes an image, and the adversarial idea lives on in the training of fast generators, in super-resolution, and in [[deepfakes]]. The same contest idea appears in [[adversarial-training]].

**How to think about it.** A GAN replaces a hand-written measure of "how realistic?" with a learned one, the critic, which improves as the generator improves.

?? What is "mode collapse"?
- The critic becomes too accurate.
- *The generator produces only a few kinds of output that fool the critic, instead of the full variety of the data.
- The model runs out of memory.
- The noise input is removed.
>> A generator can win by repeating one convincing fake, so variety is lost.

## 3
**One round of the game, with numbers.** Suppose the critic outputs the probability that a sample is real.

- On a real sample: $D(x) = 0.9$.
- On a fake: $D(G(z)) = 0.2$.

**Critic's loss** (it wants $D(x)$ near 1 and $D(G(z))$ near 0):

$$-\ln D(x) - \ln\big(1 - D(G(z))\big) = -\ln 0.9 - \ln 0.8 = 0.105 + 0.223 = 0.33$$

**Generator's loss** (the common non-saturating version wants $D(G(z))$ near 1):

$$-\ln D(G(z)) = -\ln 0.2 \approx 1.61$$

The generator is doing badly: a high loss. Its update pushes $G$'s output towards whatever made $D$ say "real".

**At the perfect end.** If $G$ is perfect, $D$ cannot tell the difference and outputs 0.5 for everything. The critic's loss is then $-\ln 0.5 - \ln 0.5 = 2 \ln 2 \approx 1.39$, and the generator's is $-\ln 0.5 \approx 0.69$.

**The best critic.** For a given generator, the best possible critic at a point $x$ outputs
$$D^*(x) = \frac{p_{\text{data}}(x)}{p_{\text{data}}(x) + p_G(x)}.$$
If real data is three times more likely than fakes at some $x$ (say $0.6$ against $0.2$), $D^* = 0.6/0.8 = 0.75$. Goodfellow and colleagues showed that, with this best critic, the generator's objective measures how different the two distributions are (the Jensen-Shannon divergence), so winning the game means matching the data.

?? If the critic outputs exactly 0.5 for every sample, what does that suggest?
- The critic has broken.
- *It cannot tell real from fake, so the generator's samples match the data.
- The generator has stopped working.
- The data is empty.
>> A 50-50 critic is the sign of an ideal generator in the theory.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

def gan_step(G, D, real, optG, optD, z_dim=128):
    z = torch.randn(real.size(0), z_dim)
    fake = G(z)

    # 1) critic: real -> 1, fake -> 0
    optD.zero_grad()
    d_loss = F.binary_cross_entropy_with_logits(D(real), torch.ones(real.size(0), 1)) \
           + F.binary_cross_entropy_with_logits(D(fake.detach()), torch.zeros(real.size(0), 1))
    d_loss.backward(); optD.step()

    # 2) generator: make the critic say "real" for fakes
    optG.zero_grad()
    g_loss = F.binary_cross_entropy_with_logits(D(fake), torch.ones(real.size(0), 1))
    g_loss.backward(); optG.step()
    return d_loss.item(), g_loss.item()
```

Note `fake.detach()` in the critic step: the critic's update must not change the generator.

**Known problems and fixes.**

| Problem | Symptom | Common remedy |
|---|---|---|
| Unstable training | Losses oscillate; images get worse | DCGAN design rules (Radford and colleagues, 2015); spectral normalisation (Miyato and colleagues, 2018) |
| Vanishing gradients | Critic wins too easily; the generator gets no signal | Non-saturating loss; Wasserstein loss (Arjovsky and colleagues, 2017) |
| Mode collapse | Many samples look alike | Minibatch statistics; Wasserstein GAN; more diverse batches |
| Hard to evaluate | The loss does not track quality | Inception score, FID, and human inspection ([[metrics]]) |
| Overfitting of the critic | Training stalls on small data sets | Augmentation of both real and fake images (Karras and colleagues, 2020) ([[augmentation]]) |

**Important variants.** Conditional GANs give the generator a label or text to follow; Pix2Pix and CycleGAN translate images from one style to another; Progressive GAN and StyleGAN make high-resolution faces; BigGAN scales up class-conditional images.

**Debugging habits.** Look at samples every few hundred steps, not just the curves; track FID on a fixed set of noise vectors; keep both networks about equally strong; and save checkpoints often ([[checkpoints]], [[debugging-nets]]).

?? Why is `fake.detach()` used in the critic's update?
- To make the fake image smaller.
- *So that the critic's gradient does not flow back into and change the generator.
- To delete the fake image.
- To speed up the generator.
>> Each network is updated on its own turn, with its own optimiser.

## 5
**The founding result.** Goodfellow and colleagues (2014) framed the generator and discriminator as a minimax game and proved that, in an idealised setting, the unique solution makes the generator copy the data distribution. Arjovsky, Chintala and Bottou (2017) analysed why the original objective gives poor gradients when the real and fake distributions barely overlap, and proposed the Wasserstein GAN. Karras and colleagues (2018, 2019) built progressively better face generators (Progressive GAN, StyleGAN), and Brock and colleagues (2019, BigGAN) scaled class-conditional generation.

**The fall from first place.** Dhariwal and Nichol (2021) reported that diffusion models beat the best GANs on standard image-quality scores at the time, and diffusion became the main image generator, helped by stable training and strong coverage of the data ([[diffusion]]).

**What survives.** Adversarial losses are still used as an extra training signal, for sharp detail in the image decoders of latent models ([[vae]], [[text-to-image]]), for speech synthesis, and to turn slow diffusion models into one-step generators: Sauer and colleagues (2023) combined a diffusion model with an adversarial loss to make good images in a handful of steps. Kang and colleagues (2023, GigaGAN) showed a large GAN could do text-to-image generation quickly. Studies of the training game ([[game-theory]]) remain a source of ideas about how optimisation behaves when two learners affect each other.

**Misuse.** GAN-made faces were used in fake profiles and early deepfakes, which spurred work on detection ([[deepfakes]], [[detection]]).

Open: whether better theory and engineering can make adversarial training as reliable as diffusion, and how to combine the speed of GANs with the coverage of diffusion.

?? Why did diffusion models take over from GANs for image generation?
- GANs cannot make images.
- *Diffusion trains more stably and covers the data's variety better, and reached higher image-quality scores.
- Diffusion is faster at sampling.
- GANs need no data.
>> Stable training and good coverage outweighed the GAN's speed advantage for quality-focused uses.

