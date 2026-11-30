@@ cross-attention
say: Cross-attention lets one sequence ask questions of another: the queries come from the text being written, and the keys and values come from the thing being read, such as a source sentence, a spoken clip or a prompt.
mixup: Cross-attention is not a different kind of maths from ordinary attention. It is the same formula with one change: the queries come from one sequence and the keys and values from another, so the two sequences can even have different lengths.
real: The 2017 transformer paper by Vaswani and colleagues, built for translation, had a decoder that wrote the target sentence one word at a time and, in every layer, looked back over the encoder's reading of the source sentence. That look-back step is cross-attention. The idea itself came earlier: Bahdanau, Cho and Bengio (2014) let a translation network look back over the source words each time it produced a new target word.

## 1
Imagine you are translating a French letter into English, with the letter on the desk in front of you. You write one English word at a time. Before each word, your eyes flick back to the part of the French letter that matters for that word. To write "cat", you look at "chat". To write "black", you look at "noir", even though it comes after "chat" in French.

You are holding two pieces of text at once: the one you are writing, and the one you are reading. Your writing asks questions ("what should come next?"), and the letter supplies the answers.

**Cross-attention** gives a model exactly this habit. The text being produced asks, and a second piece of material, such as a source sentence, a recording or a picture's description, answers. The model learns where to look, word by word.

?? In the translation story, which text asks the questions and which one gives the answers?
- The French letter asks and the English text answers.
- *The English text being written asks, and the French letter being read supplies the answers.
- Both texts ask and answer at the same time.
- Neither: the model looks nothing up.
>> The sequence being produced forms the queries; the sequence being read provides the material they look into.

## 2
[[attention]] lets each token gather information from other tokens. In **self-attention**, all three ingredients (queries, keys and values) come from the same sequence, so a text looks at itself. In **cross-attention**, the queries come from one sequence and the keys and values from another ([[qkv]]).

- **Queries** come from the sequence doing the asking, for example the translation so far.
- **Keys and values** come from the sequence being consulted, for example the encoded source sentence.
- The output has one vector per query, so it has the length of the asking sequence, whatever the length of the consulted one.

**Where you meet it.** In [[seq2seq|encoder-decoder models]] such as the original transformer and T5, every decoder layer has a self-attention step (looking at what has been written so far), then a cross-attention step (looking at the encoded input), then a feed-forward step ([[ffn]]). Speech recognisers such as Whisper do the same with audio ([[speech]]). Image generators use it to let every part of a picture look at the words of the prompt ([[text-to-image]]).

**What it is not.** It is not a new kind of network and it is not a search engine over the web. It is the ordinary attention formula, pointed at a second sequence.

**How to think about it.** Attention is a soft lookup: a query is compared with keys, and the answer is a blend of values. Self-attention is a text consulting itself. Cross-attention is a text consulting something else. That is what lets one model tie two different things together: sentences in two languages, sound and words, words and pictures. It needs ordinary attention to make sense, and it is what connects the two halves of an encoder-decoder model. The idea carries on into [[text-to-image]], where it is the link between the prompt and the picture.

?? What decides the length of cross-attention's output?
- The length of the sequence being consulted.
- *The length of the sequence asking the questions, because there is one output per query.
- The sum of both lengths.
- It is always one vector.
>> Each query gets its own blended answer, so the output has as many vectors as there are queries.

## 3
**Cross-attention by hand.** A decoder is about to write the English word for a French phrase. Its query is $q = (2, 0)$. The source has two words, each with a key and a value in two dimensions ($d = 2$):

- "chat": key $(1, 0)$, value $(5, 0)$
- "le": key $(0, 1)$, value $(0, 5)$

**Scores**: $q \cdot k_{\text{chat}} = 2$ and $q \cdot k_{\text{le}} = 0$. Divide by $\sqrt{2}$: $1.41$ and $0$.

**Weights** (softmax): $e^{1.41} \approx 4.10$ and $e^{0} = 1$, which add up to $5.10$. The weights are $0.80$ and $0.20$.

**Output**: $0.80 \times (5, 0) + 0.20 \times (0, 5) = (4.0, 1.0)$. The decoder receives mostly the content of "chat", with a little of "le".

**The shape of it.** If the decoder has written $m$ words and the source has $n$ words, the score table is $m \times n$, not $n \times n$. In translation with $m = 20$ and $n = 25$ that is 500 scores per head. Row $i$ of the table is a distribution over source words: how much target word $i$ is looking at each of them.

**A picture of alignment.** Plot that table as a grid and, for languages with similar word order, bright cells run along the diagonal. For languages that reorder, such as French noun-adjective order, the cells bend away from the diagonal. Bahdanau and colleagues showed grids like this in 2014, and they were among the first glimpses of what attention was doing.

**No mask on the source.** When writing, the decoder's self-attention is masked so it cannot see words it has not written yet ([[causal-mask]]). Cross-attention needs no such mask: the whole source is known in advance, so every query may look at all of it.

?? A decoder has written 6 words and the source sentence has 10. How many scores does one head of cross-attention compute?
- 36
- 100
- 16
- *60
>> The table has one row per query and one column per source word: 6 × 10 = 60.

## 4
```python
import torch, torch.nn as nn

class DecoderLayer(nn.Module):
    def __init__(self, d, heads):
        super().__init__()
        self.self_attn  = nn.MultiheadAttention(d, heads, batch_first=True)
        self.cross_attn = nn.MultiheadAttention(d, heads, batch_first=True)
        self.ffn = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))
        self.n1, self.n2, self.n3 = nn.LayerNorm(d), nn.LayerNorm(d), nn.LayerNorm(d)

    def forward(self, x, memory, causal_mask):
        h = self.n1(x)
        x = x + self.self_attn(h, h, h, attn_mask=causal_mask, need_weights=False)[0]
        h = self.n2(x)
        # queries from the decoder (x), keys and values from the encoder output (memory)
        x = x + self.cross_attn(h, memory, memory, need_weights=False)[0]
        return x + self.ffn(self.n3(x))
```

The only change from self-attention is the arguments: `query=h`, `key=memory`, `value=memory`.

**Design points.**

- **Keys and values from the source are computed once.** At generation time the encoder runs once, and the projected keys and values of the source can be cached and reused for every new token, so cross-attention adds little cost after the first step ([[kv-cache]]).
- **Cost** is proportional to $m \times n$ rather than $n^2$, so a short prompt attending to a very long source is cheap.
- **Conditioning other models.** Flamingo (Alayrac and colleagues, 2022) inserted gated cross-attention layers into a frozen language model so it could look at image features. The Perceiver (Jaegle and colleagues, 2021) lets a small fixed set of latent vectors query a huge input, such as an image or audio, so the cost stays manageable.
- **Image generators.** In latent diffusion the picture's feature map supplies queries and the text encoder's output supplies keys and values ([[diffusion]]).

**Debugging.** Plot the attention weights for one head. For translation or speech you should see a rough left-to-right drift across the source. If the weights are flat, or every query looks at the first token, check masks, padding and the scale factor. In text-to-image models, the weights show which words each part of the picture is reading, which is a handy way to see why a word was ignored.

?? Why is cross-attention cheap during generation after the first step?
- It skips the softmax.
- *The source's keys and values are computed once and reused for every new token.
- It only looks at the last word of the source.
- The decoder stops using the source after the first token.
>> The source does not change while writing, so its projected keys and values can be cached.

## 5
**Origins.** Bahdanau, Cho and Bengio (2014) added a look-back step to recurrent translation networks, replacing one fixed summary vector with a fresh weighted view of the source for every output word. Luong, Pham and Manning (2015) simplified it. Vaswani and colleagues (2017) put cross-attention into the transformer's decoder, with no recurrence at all ([[transformer]]).

**Beyond text pairs.** Radford and colleagues (2022) used cross-attention in Whisper to link the transcript to encoded audio. Rombach and colleagues (2022) used it to steer latent diffusion with a text encoder, the design behind Stable Diffusion. Alayrac and colleagues (2022) used gated cross-attention to teach a language model to read images. There are two ways to give a model a second input: cross-attention, or simply placing the second input's tokens in the same sequence so ordinary self-attention handles it. Many recent multimodal models prefer the second, simpler route, while some keep cross-attention to save cost when the extra input is long.

**What the weights mean.** Attention maps look like explanations, but Jain and Wallace (2019) showed that attention weights can differ greatly while the model's prediction stays the same, so they should be read as hints rather than proofs of why a model answered as it did.

**Reading cross-attention directly.** Hertz and colleagues (2022) showed in "Prompt-to-Prompt" that the cross-attention maps of a text-to-image model tie each word to a region of the picture, and that swapping or reweighting those maps lets you edit an image while keeping its layout.

Open: when a separate cross-attention pathway beats feeding everything into one sequence, and how to make models consult very long sources faithfully.

?? What did Hertz and colleagues (2022) show with cross-attention in text-to-image models?
- That cross-attention is not needed in these models.
- *That the maps link each prompt word to regions of the picture, so changing them edits the image while keeping its layout.
- That attention weights always explain the model's decision.
- That images cannot be edited after they are generated.
>> Because each word's map shows where it acts on the picture, adjusting the maps gives controlled edits.

@@ ffn
say: After attention has mixed information between tokens, the feed-forward block runs a small two-layer network on each token separately, and this is where much of a model's stored knowledge appears to live.
mixup: The feed-forward block is not a minor extra beside attention. In a standard transformer it holds about two thirds of each block's parameters, and it is the part most often linked to stored facts.
real: Geva, Schuster, Berant and Levy (2021) argued that the feed-forward layers in transformer language models work like key-value memories: each hidden unit responds to certain patterns in the text, and its output pushes the model towards certain next words. Later, Meng and colleagues (2022) located the middle-layer feed-forward blocks that seemed to recall particular facts in GPT-style models, and edited those weights to change one fact without retraining the whole model.

## 1
Picture a classroom working on a group project. First, the pupils talk to each other: "What did you find?", "Which part is yours?". That is attention, information moving between people. Then each pupil goes back to their own desk and thinks hard about what they now know, on their own. That second step is the **feed-forward block**.

Every word in a transformer gets this private thinking time. The word's list of numbers goes into a small network, is stretched out into a much wider list so there is room to spot many patterns, and is then squeezed back to its normal size.

All words use the same network, and none of them looks at any other word during this step. The mixing between words has already happened. What is left is processing each word's list of numbers, and this is also where much of the model's memorised knowledge seems to sit.

?? What happens in the feed-forward step?
- Every word looks at every other word.
- *Each word's numbers are processed on their own by the same small network.
- The model chooses the next word.
- The text is split into tokens.
>> Mixing between words is attention's job; the feed-forward step then works on each word separately.

## 2
The **feed-forward block** (FFN, also called the MLP) is the part of each [[transformer]] block that runs after [[attention]]. It takes one token's vector of $d$ numbers and does three things:

1. **Expand**: multiply by a matrix to make a wider vector, usually $4d$ numbers.
2. **Switch**: pass each number through a non-linear function such as GELU, which lets small values fade and larger ones pass.
3. **Compress**: multiply by a second matrix to return to $d$ numbers.

Its result is added back to the token's vector through a skip connection ([[residual]]).

**What it is not.** It does not mix information between tokens, so it cannot tell a token what its neighbours are. And without the switch in step 2 it would be pointless: two matrix multiplications in a row collapse into one, so the non-linearity is what gives the block its power ([[universal-approx]]).

**Why it matters.** Parameters: with width $d$, attention has about $4d^2$ weights and the feed-forward block about $8d^2$. Most of the model is feed-forward. Knowledge: interpretability work suggests the hidden units act like a lookup table of patterns and what to do when they appear ([[interpretability]]).

**How to think about it.** Attention is communication; the feed-forward block is computation and memory. A transformer alternates the two: gather, then think, many times over. The block needs the [[transformer]] around it, and [[moe|mixtures of experts]] build on it by replacing one large feed-forward network with many small ones and sending each token to only a few.

?? Why would two matrix multiplications with nothing between them be pointless?
- They would use too much memory.
- *They collapse into a single matrix multiplication, so the block would add no extra power.
- The matrices would be too small.
- They would only work for images.
>> Without a non-linear step in between, stacked linear maps are just one linear map.

## 3
**One feed-forward block by hand.** Use $d = 2$ and a hidden width of 4, with ReLU as the switch (it keeps positive numbers and turns negative ones to zero).

Input token vector: $x = (1, -1)$.

**Expand** with $W_1 = \begin{pmatrix} 1 & 0 & 1 & -1 \\ 0 & 1 & 1 & 1 \end{pmatrix}$. Each hidden number is $1 \times$ (row 1 entry) $-1 \times$ (row 2 entry):

$$h = (1\cdot1 + (-1)\cdot0,\; 1\cdot0 + (-1)\cdot1,\; 1\cdot1 + (-1)\cdot1,\; 1\cdot(-1) + (-1)\cdot1) = (1, -1, 0, -2)$$

**Switch** with ReLU: $(1, 0, 0, 0)$. Only the first hidden unit is active.

**Compress** with $W_2 = \begin{pmatrix} 2 & 0 \\ 1 & 1 \\ 0 & 3 \\ 1 & 1 \end{pmatrix}$. The output is $1 \times$ row 1 $= (2, 0)$, since the other rows are multiplied by zero.

So the one active hidden unit "chose" the output $(2, 0)$. That is the key-value picture: the first column of $W_1$ is a key (a pattern to detect), the first row of $W_2$ is the value (what to write back when it fires).

**Counting parameters** for GPT-2 small, $d = 768$: $2 \times 768 \times 3072 \approx 4.7$ million per block (not counting small bias vectors). With 12 blocks that is about 57 million of the model's 124 million parameters.

**Same network, every position.** If a text has 1,000 tokens, the same $W_1$ and $W_2$ are applied to each of them. That is why the block can be run on all tokens at once as one big matrix multiplication, which GPUs do very well.

?? In the worked example, why does only the first row of $W_2$ affect the output?
- The other rows are too small.
- *Only the first hidden unit survived the ReLU, and the others were multiplied by zero.
- ReLU deletes the matrix.
- Rows two to four are never learned.
>> The hidden vector became (1, 0, 0, 0), so only the first row of the second matrix contributes.

## 4
```python
import torch.nn as nn, torch.nn.functional as F

class SwiGLU(nn.Module):                      # the gated variant in Llama-style models
    def __init__(self, d, hidden):
        super().__init__()
        self.gate = nn.Linear(d, hidden, bias=False)
        self.up   = nn.Linear(d, hidden, bias=False)
        self.down = nn.Linear(hidden, d, bias=False)
    def forward(self, x):
        return self.down(F.silu(self.gate(x)) * self.up(x))
```

**Choices.**

| Variant | Parameters per block | Notes |
|---|---|---|
| Classic: expand to $4d$, GELU | $8d^2$ | GPT-2, BERT |
| Gated (SwiGLU): three matrices | $3 \times d \times h$ | Shazeer (2020) found gated forms improve quality |
| Mixture of experts | many small FFNs, few active per token | More parameters, same compute per token ([[moe]]) |

To keep the parameter count equal to the classic block, gated models shrink the hidden width $h$ to about $\tfrac{8}{3}d$, since $3 \times d \times \tfrac{8}{3}d = 8d^2$. Many models then round it to a multiple that suits the hardware.

**Practical points.**

- **Compute**: the feed-forward block is about two thirds of a block's arithmetic as well as its parameters at moderate context lengths, and it is plain matrix multiplication, so it runs near peak speed on a GPU ([[gpu]]).
- **Memory traffic**: at generation time, reading these weights from memory for every token is a main cost, which is why [[quantisation]] targets them first.
- **Debugging**: if training loss spikes, look at the activation scale after the expand step. Poor [[initialisation]] or too high a [[learning-rate]] can make the hidden values blow up ([[loss-spikes]]).
- **Editing and probing**: you can record which hidden units fire for a prompt and see which tokens they push up ([[probing]]).

?? Why do gated feed-forward blocks shrink the hidden width to about 8d/3?
- To make them less accurate on purpose.
- *They use three matrices instead of two, so a narrower hidden layer keeps the parameter count the same as the classic 4d design.
- Because attention needs the saved space.
- Because GPUs cannot handle wider layers.
>> Three matrices of size d × (8d/3) give 8d² parameters, matching two matrices of d × 4d.

## 5
**Feed-forward layers as memories.** Geva and colleagues (2021) found that individual hidden units in the first matrix respond to recognisable patterns in the text, such as sentences ending in a particular kind of phrase, while the matching rows of the second matrix push up a distribution over likely next words. Layers near the bottom tended to detect surface patterns and layers near the top, meaning.

**Finding and editing facts.** Meng and colleagues (2022) used causal tracing, which restores parts of a corrupted run to see what recovers the answer, and found that recalling a fact about a subject depends on feed-forward layers in the middle of the network, at the subject's last token. Their method, ROME, changes those weights to rewrite one fact. Follow-up work found that edits can be brittle: related facts and paraphrases may not change consistently, and many edits at once degrade the model.

**Superposition.** A hidden layer has more directions to store features in than it has units, so units tend to respond to several unrelated patterns at once. Elhage and colleagues (2022) at Anthropic described this "superposition", which is one reason single units are hard to interpret. Sparse autoencoders trained on activations try to pull the features apart ([[sparse-autoencoders]]).

**Splitting it up.** Mixture-of-experts models such as Switch Transformer (Fedus and colleagues, 2021) and Mixtral replace the single feed-forward network with many, routed per token ([[moe]]).

Open: whether stored knowledge is cleanly located at all, how to edit it reliably, and what the best split is between a model's memory (the feed-forward block) and its reasoning (attention and depth).

?? What did Meng and colleagues (2022) find with causal tracing?
- Facts are stored only in the embedding table.
- *Recalling a fact about a subject relies on feed-forward layers in the middle of the network.
- Attention alone stores every fact.
- Facts cannot be changed without full retraining.
>> Restoring those layers' activations brought back the answer, which is what pointed to them as a place where facts are used.

@@ long-context
say: Long-context models can take in hundreds of thousands of tokens at once, but making that work needs new position signals, fast attention and big memory, and models still use the middle of a long input less well than its start and end.
mixup: A bigger context window does not mean the model uses every part of it equally well. Advertised length tells you how much fits, not how reliably the model finds and reasons over what is buried inside.
real: In February 2024 Google announced Gemini 1.5 Pro, which could take in up to one million tokens in one prompt, and reported tests in research with up to ten million. That is far beyond the few thousand tokens that were normal a few years earlier. In 2023, Liu and colleagues had measured the catch: when a relevant passage sat in the middle of a long input, several models answered questions about it noticeably worse than when it sat near the start or the end.

## 1
Imagine reading a long novel while someone asks you questions about it. If you can only hold one page in your head, you can answer questions about the page in front of you and nothing else. If you can hold fifty pages, you can follow a plot. If you could hold the entire book, you could find the one sentence in chapter two that explains the ending.

A model's **context window** is how much text it can hold in view at once. For years that was a few pages. **Long context** means stretching it to hundreds of thousands of tokens, whole books, or a whole codebase, in one go.

But there is a catch, one you know from experience. When you read something long, you remember the beginning and the end best, and the middle gets hazy. Models show a similar pattern. Having the whole book on the desk is not the same as having read every page with equal care.

?? What is the catch with very long context windows?
- The model forgets how to read.
- *Information in the middle of a long input is often used less reliably than at the start or end.
- Long inputs make the model write in a different language.
- The model can only read numbers.
>> Fitting text in the window does not guarantee the model finds and uses all of it equally well.

## 2
The **context window** is the number of [[tokens]] a model can take into account at once, covering your prompt, any documents you paste in and its own reply ([[context]]). **Long context** usually means windows from about 100,000 tokens up to a million or more. A rough guide is that 100,000 tokens is about 75,000 English words, a long novel.

**Why it is hard.**

- **Attention cost**: every token is compared with every other, so cost grows with the square of the length ([[attention]]).
- **Memory**: the stored keys and values for every earlier token grow with length ([[kv-cache]]).
- **Positions**: the model must know where each token sits, and position signals learned on short texts can fail on much longer ones ([[positions]]).
- **Training data**: very long, truly connected documents are rarer than short ones.

**Why it matters.** You can ask questions about a whole contract, a codebase or a long transcript without cutting it into pieces. It competes with retrieval ([[rag]]), which finds the relevant pieces first. Often the two work together.

**What it is not.** It is not memory across conversations ([[memory]]). When the conversation ends or the window fills, what falls outside is gone.

**How to think about it.** The window is a desk, not a brain. A bigger desk lets you spread out more papers, but you still have to look at the right one. This idea builds on [[context]] and [[positions]], and its needs, spreading enormous inputs over many chips, lead to [[context-parallel|sequence parallelism]].

?? Which of these is a reason very long contexts are hard?
- Words stop being tokens.
- *Attention cost and key-value memory both grow quickly with length.
- Models cannot read more than one language.
- Long texts have no punctuation.
>> Comparing every token with every other grows with the square of the length, and the cache grows with every token.

## 3
**Why length gets costly: two quick calculations.**

*Attention scores.* One attention head compares each of $n$ tokens with every other, so it produces $n^2$ scores.

| Length $n$ | Scores per head per layer |
|---|---|
| 1,000 | $10^6$ (one million) |
| 10,000 | $10^8$ |
| 100,000 | $10^{10}$ (ten billion) |

Ten times the length means a hundred times the scores.

*Cache memory.* Take a model with 32 layers and key and value vectors of 4,096 numbers each, stored in 16-bit form (2 bytes):

$$2 \text{ (keys and values)} \times 32 \times 4096 \times 2 \text{ bytes} = 524{,}288 \text{ bytes} \approx 0.5 \text{ MB per token}$$

At 128,000 tokens that is about 64 GB, just for the cache of one conversation, on top of the weights. A million tokens would need about 500 GB. (Newer designs shrink this a lot with [[gqa|grouped-query attention]], which shares keys and values between heads.)

**Position signals.** A model trained on 4,000-token texts has never seen position 50,000. With rotary position embeddings, each position rotates the query and key vectors by an angle that grows with position, and the rotation angles at 50,000 are ones it never practised. One fix, called position interpolation, squeezes the new range into the old one: to run a model trained to 4,000 on 32,000 tokens, divide every position by 8, so that position 32,000 is treated like 4,000. A short stretch of further training lets the model adjust.

**Testing it.** The "needle in a haystack" test hides a short fact in a long document and asks about it, moving the needle to different depths. A model that finds it at every depth passes the simplest test; harder tests need reasoning across several buried facts.

?? About how many attention scores does one head compute for a 100,000-token input?
- 100,000
- 10 million
- 1 billion
- *10 billion
>> 100,000 squared is 10,000,000,000.

## 4
**How long-context models are built.** Training on very long texts from the start is expensive, so a common recipe is to pretrain on short texts, then continue training for a short time on longer ones, with the position scheme adjusted ([[continued-pretraining]]). Llama 3.1 (Meta, 2024) extended its window to 128,000 tokens this way.

| Technique | What it does |
|---|---|
| Position interpolation (Chen and colleagues, 2023) | Rescales positions to fit the trained range, then brief fine-tuning |
| YaRN (Peng and colleagues, 2023) | Rescales different rotation frequencies differently and adjusts attention sharpness |
| ALiBi (Press and colleagues, 2021) | Adds a penalty that grows with distance, so models trained short can run longer |
| FlashAttention | Exact attention without the $n^2$ table in slow memory ([[flash-attention]]) |
| Grouped-query attention, cache compression | Smaller cache per token |
| Sequence parallelism, ring attention | Split one huge sequence over many GPUs ([[context-parallel]]) |

```python
# Rotary angle for one frequency, with and without interpolation
import numpy as np
def angle(pos, freq, scale=1.0):
    return (pos / scale) * freq             # scale = new_length / trained_length

print(angle(32000, 0.01), angle(32000, 0.01, scale=8))   # 320.0 vs 40.0
```

**Practical advice.**

- **Evaluate on your own task.** Public needle tests are easy. Hide several facts, add distractors, and ask for reasoning that combines them. RULER (Hsieh and colleagues, 2024) found that many models' effective length was shorter than the length they advertised.
- **Place important material at the start or end** of a long prompt, and put the question after the documents.
- **Cost and speed**: filling a 200,000-token prompt takes real time before the first word appears, and you pay for every token of it ([[latency]], [[cost]]). Cached prompts can cut repeated costs.
- **Compare with retrieval**: long context is simpler, retrieval is cheaper per question and scales past any window ([[rag]]).

?? Why is it wise to test long-context models on your own task rather than only on a needle-in-a-haystack test?
- Needle tests are against the law.
- *Needle tests are easy; real tasks need reasoning across several facts and distractors, where effective length is often shorter than advertised.
- Needle tests only work for short inputs.
- Your task always scores higher.
>> RULER-style tests showed that models passing simple retrieval can still fail harder long-input tasks.

## 5
**Lost in the middle.** Liu and colleagues (2023) placed the passage containing an answer at different positions among many distractors. Accuracy was highest when the passage was first or last and dipped when it was in the middle, a U-shaped curve. Newer models have reduced the dip, but long-input performance is still uneven.

**Longer than advertised?** Hsieh and colleagues (2024) built RULER, which goes beyond simple retrieval with tracking, aggregation and question answering, and found performance dropped well before the claimed window for many models. Later benchmarks such as LongBench v2 test realistic multi-document tasks.

**Cheaper ways to see a lot.** Linear-time alternatives such as state-space models read long inputs with a fixed-size memory, trading exact recall for speed ([[ssm]]). Hybrids keep a few attention layers for exact lookup. Another path compresses old context into summaries or learned memory slots, which is closer to how people forget detail but keep the gist.

**Long context versus learning.** A long prompt of examples can teach a model a new task in context. Agarwal and colleagues (2024) showed that "many-shot" prompting with hundreds or thousands of examples can come close to fine-tuning on some tasks, such as translation into low-resource languages ([[in-context]]). Long inputs also widen the attack surface: instructions hidden in a long document can steer the model ([[prompt-injection]]).

Open: how to make use of the whole window as reliably as the edges, how to reason over many facts spread across a million tokens, and how to afford it.

?? What did Liu and colleagues (2023) find about where the relevant passage sits in a long input?
- Models always do best when it is in the middle.
- *Accuracy was often highest at the start or end and dipped in the middle.
- Position makes no difference at all.
- Models cannot find it anywhere.
>> The U-shaped accuracy curve showed that long inputs are not used evenly.

@@ ssm
say: State-space and related recurrent designs carry a fixed-size running memory along the sequence, so they read long inputs in time proportional to their length instead of its square.
mixup: Linear-time designs are not simply better than attention. Their fixed-size memory has to compress the past, so they can be worse at exact recall, such as copying a long string back, which is why many strong systems mix the two.
real: In December 2023 Albert Gu and Tri Dao released Mamba, a state-space model whose memory update depends on the input, and reported that a Mamba model matched or beat transformers of about twice its size on language tests, while running faster on long inputs. In March 2024 the company AI21 Labs released Jamba, which interleaves Mamba layers with attention layers, as an open model with a 256,000-token context window.

## 1
Imagine listening to a long story and keeping notes on a single sticky note. The note is small and never gets bigger. After each sentence, you glance at the note, then rewrite it: cross out what is no longer needed, add what just happened. When someone asks a question at the end, you answer from the sticky note alone.

That is very different from a reader who keeps the whole book open and can flip back to any page. The sticky-note reader is quick, because each new sentence costs the same small effort however long the story has been. But the note cannot hold everything, and if a tiny detail from chapter one was not worth keeping when you wrote it, it is gone.

**State-space models** read this way. They carry a small, fixed-size memory along the text and update it at every step. Attention is the reader with the whole book open: more precise, but the cost of looking back grows quickly as the book gets longer.

?? Why can a sticky-note reader handle very long texts cheaply?
- It skips most of the text.
- *Each new word costs the same small update to a fixed-size note, however long the text already is.
- It has a bigger memory than attention.
- It reads every page twice.
>> Work per step stays constant, so total work grows in line with the length.

## 2
A **state-space model** (SSM) reads a sequence one token at a time while keeping a hidden **state**, a vector of fixed size that summarises the past. At each step:

1. The new input is blended with the old state to make a new state.
2. An output is read from the new state.

This looks like the older recurrent networks ([[sequence-nets]]), and it is. The new part is how they are built and trained. Their update is a simple, nearly linear rule, which means that during training the whole sequence can be processed in parallel with a clever scan, avoiding the slow step-by-step training that held old recurrent networks back. At generation time they run like a recurrent network: constant memory and time per token, with no growing cache.

**Why it matters.** [[attention]] compares every token with every other, so cost grows with the square of length and the cache grows with every token. SSMs grow only in line with length and keep a fixed-size state ([[long-context]], [[kv-cache]]).

**What it is not.** It is not a transformer with a trick, and it does not keep a lookup table of the past. The state is a compressed summary, and compression loses detail.

**How to think about it.** Attention is a database of the past: exact, but growing. An SSM is a summary of the past: small, but lossy. Modern designs try to make the summary smart, deciding what to keep based on the content. The family reaches back to recurrent networks ([[sequence-nets]]) and is an alternative to the [[transformer]], often now used inside hybrids with it.

?? What is the main trade-off of an SSM compared with attention?
- It is slower on long inputs.
- *It uses a fixed-size memory, so it is cheaper on long inputs but may lose exact detail.
- It cannot be trained on GPUs.
- It needs more memory as the input grows.
>> A fixed-size state must compress the past, whereas attention keeps all of it.

## 3
**A tiny state-space model by hand.** Use a one-number state with the update

$$h_t = a\,h_{t-1} + b\,x_t, \qquad y_t = c\,h_t$$

with $a = 0.5$, $b = 1$, $c = 1$, starting from $h_0 = 0$. Feed in the inputs $x = (4, 0, 2)$.

| Step | Input $x_t$ | Old state | New state $h_t$ | Output $y_t$ |
|---|---|---|---|---|
| 1 | 4 | 0 | $0.5 \times 0 + 4 = 4$ | 4 |
| 2 | 0 | 4 | $0.5 \times 4 + 0 = 2$ | 2 |
| 3 | 2 | 2 | $0.5 \times 2 + 2 = 3$ | 3 |

The first input, 4, decays by half at each step: after two steps its share of the state is $4 \times 0.5^2 = 1$. The number $a$ is the **forgetting rate**. If $a$ were 0.99 the memory would last for around a hundred steps; if it were 0.1, for only a few.

**Why training can be parallel.** Unrolling gives $h_3 = a^2 b x_1 + a b x_2 + b x_3$. Here that is $0.25 \times 4 + 0.5 \times 0 + 2 = 3$, the same answer. Because the rule is linear, these sums can be computed together over the whole sequence rather than one step at a time.

**Making it selective.** A fixed $a$ and $b$ treat every input the same. Mamba lets $a$, $b$ and $c$ depend on the current input, so the model can choose to hold on to something important and let filler fade. That is the "selective" in selective state-space model.

**Memory cost.** A transformer's cache for a 100,000-token text holds about 100,000 entries per layer. An SSM layer's state stays the same size, say a few thousand numbers, at 100 or 100,000 tokens.

?? In the example with a = 0.5, how much of the first input (4) is left in the state after two further steps?
- 4
- 2
- *1
- 0
>> It is halved at each step: 4 × 0.5 × 0.5 = 1.

## 4
```python
import numpy as np

def ssm_scan(x, a, b, c):
    """Sequential form: constant memory per step."""
    h, ys = np.zeros_like(a), []
    for x_t in x:                      # x_t: scalar input; a, b, c: vectors of size d_state
        h = a * h + b * x_t            # elementwise decay plus new input
        ys.append((c * h).sum())       # read out
    return np.array(ys)

print(ssm_scan([4, 0, 2], a=np.array([0.5]), b=np.array([1.0]), c=np.array([1.0])))
# [4. 2. 3.]
```

Real libraries compute the same thing with a parallel scan written as a fused GPU kernel, because a Python loop would be hopelessly slow ([[cuda]]).

**The family.**

| Model | Idea |
|---|---|
| S4 (Gu and colleagues, 2021) | Linear state-space layers with special initialisation that remember long ranges |
| Mamba (Gu and Dao, 2023) | Selective parameters that depend on the input; hardware-aware scan |
| Mamba-2 (Dao and Gu, 2024) | Shows a link between SSMs and attention, enabling faster training with matrix multiplication |
| RWKV (Peng and colleagues, 2023) | Recurrent design that trains like a transformer and runs like a recurrent network |
| Linear attention (Katharopoulos and colleagues, 2020) | Replaces softmax attention with a form that can be computed as a recurrence |

**Trade-offs and failure modes.**

- **Exact recall** is harder. Jelassi and colleagues (2024) showed that SSMs struggle to copy long strings from the input compared with transformers of similar size.
- **Kernel support**: the fast scan needs custom kernels, so tooling is younger and portability to some chips is poorer.
- **Hybrids** keep a few attention layers for precise lookup and use SSM layers for the bulk, which cuts cache memory several times over.
- **Debugging**: test with a copy task or a needle test early. If it fails, the state is too small or forgetting is too fast; adjust state size and initialisation.

?? Why do hybrid models keep a few attention layers?
- Attention layers are cheaper than SSM layers.
- *Attention gives exact lookup of earlier tokens, which fixed-size states handle poorly.
- SSMs cannot process more than one token.
- Hybrids do not use the GPU.
>> The attention layers cover precise recall and the SSM layers cover most of the long-range work cheaply.

## 5
**The path here.** Gu, Goel and Ré (2021) introduced S4, showing that a carefully built linear state-space layer could model very long ranges in tests designed for that, such as the Long Range Arena. Gu and Dao (2023) made the update selective with Mamba, closing much of the gap on language. Dao and Gu (2024) showed that SSMs and attention are two views of a shared family of structured matrices, which let the same ideas be reused and sped up.

**Hybrids in production.** Jamba (Lieber and colleagues, 2024) mixes Mamba layers, attention layers and mixture-of-experts layers. Other labs have reported hybrid designs, and some recent open models mix linear-time layers with full attention ([[moe]], [[transformer]]). Which blend is best is still being explored, and it depends on whether the aim is long inputs, cheap serving or raw quality.

**What the state can hold.** Jelassi and colleagues (2024) proved that a fixed-size state limits copying: the length of string it can copy exactly is bounded by its size, while a transformer can copy much longer strings. Whether selective states can be made to retain what matters for most real tasks is the central question.

**Beyond language.** SSMs have been applied to audio, genomics with very long DNA sequences, and time series, where length is the main difficulty.

Open: whether linear-time designs can match full attention on tasks needing precise recall, how best to hybridise, and whether new architectures will be found that scale as smoothly as the transformer has.

?? What did Jelassi and colleagues (2024) show about state-space models?
- They match transformers at copying at every size.
- *Their fixed-size state limits how much of the input they can copy back exactly, unlike a transformer.
- They cannot be trained at all.
- They need no memory.
>> A finite state cannot hold an unbounded string, so exact copying is a built-in weakness.

@@ masked-lm
say: A masked language model hides some words in a text and learns to fill them in from the words on both sides, which makes it very good at understanding text but not at writing it.
mixup: BERT-style models do not generate text one word after another like a chatbot. They are built to read a whole passage at once and produce a representation of it, which is why they are used for search, classification and tagging rather than conversation.
real: In October 2019 Google announced that it had begun using BERT to understand search queries, starting with English searches in the United States, and said it affected about one in ten of them. Its example was a query in which a small word such as "to" changed the meaning, and BERT's reading of the words on both sides helped the search match what the person meant. BERT itself had been published by Devlin and colleagues at Google a year earlier, in 2018.

## 1
Do you know the game where a sentence has a word blanked out and you have to guess it? "The ___ barked at the postman." You know it's "dog". You didn't guess from the words before the blank alone. The words after it, "barked at the postman", told you a lot too.

A **masked language model** trains itself by playing this game, millions and millions of times. Take a real sentence, cover about one word in seven, and ask the model to fill in the blanks. The answers are known, so it can check itself. Nobody has to label anything.

To win, the model must use the words on both sides of each blank, so it learns grammar, meaning and a good deal about the world. Afterwards, what it has learned about words in context can be used for jobs like deciding whether a review is happy or sad, or finding the best matching page for a search.

?? Why does the fill-in-the-blank game need no human labelling?
- A teacher marks every answer.
- *The hidden word is already known, because the model blanked it out of a real sentence.
- The model is never checked.
- The words are chosen at random from a dictionary.
>> The text supplies its own answers, which is what makes it self-supervised.

## 2
A **masked language model** (MLM) is trained by hiding some tokens in a passage and predicting them from the rest. It is the training recipe of BERT (Bidirectional Encoder Representations from Transformers).

**Why bidirectional matters.** A chatbot-style model predicts the next token, so it only sees words to the left ([[next-token]]). A masked model sees both sides at once. That helps with understanding: the meaning of "bank" in "the bank of the river" depends on words after it as well as before.

**The recipe.**

1. Take a passage and pick about 15% of its tokens.
2. Replace most of the picked tokens with a special `[MASK]` token.
3. Run the passage through an encoder-only [[transformer]], with no [[causal-mask]], so every token sees every other.
4. At each masked position, predict the original token. The [[loss]] is [[cross-entropy]] on those positions only.

This is [[self-supervised]] learning: the labels come from the text itself.

**What you use it for.** The model's output vectors, one per token, capture meaning in context. Add a small layer on top and fine-tune it for classification, tagging or question answering ([[fine-tuning]], [[nlp-tasks]]). Models that turn sentences into search vectors are built from the same family ([[embedding-models]]).

**What it is not.** It is not a text writer: it was never trained to continue a text.

**How to think about it.** The family of models splits into readers (encoders, like BERT), writers (decoders, like GPT) and translators (both) ([[model-families]]). Masked models are the readers: they see the whole passage and turn it into a rich representation. They need self-supervision to get their labels, and they feed into embedding models.

?? Why can a masked language model use words on both sides of a blank, while a next-token model cannot?
- It has more parameters.
- *It has no causal mask, so every token can see every other token in the passage.
- It reads text backwards.
- It ignores the blank.
>> A next-token model must hide the future to avoid cheating; a masked model hides only the chosen words.

## 3
**One training example by hand.** The sentence "the cat sat on the mat" has six tokens. Hide the second:

> the [MASK] sat on the mat

The model reads all six positions and outputs a probability over the vocabulary at the masked position. Suppose it gives "cat" 0.50, "dog" 0.20, "man" 0.10, and the rest share 0.20. The loss at that position is

$$-\ln 0.50 \approx 0.69.$$

If after more training it gives "cat" 0.90, the loss falls to $-\ln 0.90 \approx 0.11$. Only masked positions contribute to the loss.

**The 80/10/10 rule.** Of the 15% of tokens chosen, BERT replaced 80% with `[MASK]`, 10% with a random token and left 10% unchanged. Why? At test time there are no `[MASK]` tokens, and this mix stops the model from learning that "only `[MASK]` positions matter", so it keeps useful representations for every token.

**An efficiency catch.** In a 100-token passage, 15 positions teach the model something, 15% of the signal. A next-token model learns from all 99 predictions. So a masked model needs more passes over data for the same number of learning signals.

**Counting.** For a 20-token sentence, about $20 \times 0.15 = 3$ tokens are chosen. Of those, expect about 2.4 to become `[MASK]`, 0.3 a random word, and 0.3 stay as they were.

?? In a 100-token passage, roughly how many positions give BERT a learning signal?
- 100
- 99
- 50
- *About 15
>> Only the roughly 15% of tokens chosen for prediction contribute to the loss.

## 4
```python
from transformers import pipeline
fill = pipeline("fill-mask", model="bert-base-uncased")
for r in fill("The capital of France is [MASK]."):
    print(r["token_str"], round(r["score"], 3))      # paris is expected at the top
```

**Building the masking** for training:

```python
import torch
def mask_tokens(ids, mask_id, vocab_size, p=0.15):
    labels = ids.clone()
    chosen = torch.rand(ids.shape) < p
    labels[~chosen] = -100                       # ignored by the loss
    r = torch.rand(ids.shape)
    ids = ids.clone()
    ids[chosen & (r < 0.8)] = mask_id            # 80%: [MASK]
    rand = chosen & (r >= 0.8) & (r < 0.9)       # 10%: random token
    ids[rand] = torch.randint(vocab_size, ids.shape)[rand]
    return ids, labels                           # the remaining 10% stay unchanged
```

**The family and its improvements.**

| Model | Change |
|---|---|
| BERT-base (2018) | 12 layers, 768 wide, about 110 million parameters |
| RoBERTa (Liu and colleagues, 2019) | More data, longer training, new masks each epoch (dynamic masking), no next-sentence task |
| ELECTRA (Clark and colleagues, 2020) | Detects which tokens a small generator swapped, so every position gives a learning signal |
| T5 (Raffel and colleagues, 2019) | Masks spans and generates them, linking the style to encoder-decoder models |
| ModernBERT (Warner and colleagues, 2024) | Modern encoder with long context and faster attention |

**When to use one.** For classification, tagging, ranking and search, a masked encoder of a few hundred million parameters is often far cheaper and faster than prompting a large chat model, and easy to fine-tune ([[fine-tuning]], [[latency]]). **Failure modes**: a limited input length (512 tokens for the original BERT), poor handling of text unlike its training data, and no ability to write answers.

?? Why is a small BERT-style encoder often a good choice for classifying many documents?
- It writes better explanations than a chatbot.
- *It is far cheaper and faster than a large chat model, and easy to fine-tune for the task.
- It never needs training data.
- It can read any length of text.
>> Encoders read the whole input in one pass and are small, so they are efficient for tasks that need a label rather than a written reply.

## 5
**Where it came from.** Devlin and colleagues (2018) published BERT and set new records across a set of language-understanding tests, making "pretrain on a masked task, then fine-tune" the default for several years. The masked idea is older: Taylor (1953) described the "cloze" procedure as a test of readability, in which readers fill in deleted words.

**What improved it.** Liu and colleagues (2019) showed in RoBERTa that BERT had been under-trained, and that more data, bigger batches and simply training longer helped a great deal. Clark and colleagues (2020) made training more efficient with ELECTRA. Warner and colleagues (2024) updated the whole design for longer inputs.

**Masked models versus writers.** Large next-token models have taken over many tasks that encoders once led, and are used by prompting rather than fine-tuning. Yet encoders remain strong where cost and speed matter. Masked prediction also appears inside diffusion-style text models: masked diffusion language models, which fill in many hidden tokens in parallel and refine them over several steps, have been proposed as an alternative to left-to-right writing, and early results suggest they can come close in quality, though this is still being tested.

**Beyond text.** The same recipe was applied to images by hiding patches, in the masked autoencoder (He and colleagues, 2021), and to speech in HuBERT and wav2vec 2.0 ([[vit]], [[speech]]).

Open: how far masked and diffusion-style training can match left-to-right models, and what the best encoder training looks like now that decoders are so large.

?? What did Liu and colleagues (2019) show with RoBERTa?
- BERT could not be improved.
- *BERT had been under-trained, and more data, bigger batches and longer training helped a great deal.
- Masking should be removed.
- Encoders must be smaller than 100 million parameters.
>> Many of BERT's limits came from how long and how widely it was trained, not from its design.

@@ vit
say: A vision transformer cuts an image into small square patches, treats each patch like a word, and runs an ordinary transformer over the sequence.
mixup: A vision transformer does not look at a picture the way a person does, all at once. It sees a list of patch vectors, and it has no built-in idea that neighbouring patches are close together. It has to learn that from data, which is why it needs a lot of it.
real: In 2020 Alexey Dosovitskiy and colleagues at Google published "An Image is Worth 16x16 Words", showing that a transformer with almost no changes could classify images. Pretrained on very large image collections, including a private Google set of about 300 million images, it matched or beat the best convolutional networks at the time while needing less computing to train. Trained on smaller datasets alone it did worse than those networks, which taught the field how much data it needs.

## 1
Imagine a jigsaw puzzle. Instead of looking at the whole picture, you are given the pieces in a pile, each a small square, and you must say what the picture shows. At first each piece is just colours and edges. But as you compare pieces, this one looks like a bit of fur, that one an ear, another an eye, and soon you see a cat.

A **vision transformer** works like this. It slices an image into a grid of small squares, called patches, perhaps 16 pixels wide. Each patch is turned into a list of numbers, exactly as a word is in a language model. Then the same attention machinery that lets words in a sentence look at each other lets patches look at each other.

There is no new magic here. The clever part was noticing that an image could be treated as a short sentence made of picture-words.

?? In a vision transformer, what plays the role of a word?
- A single pixel.
- *A small square patch of the image.
- The whole image.
- The caption.
>> The image is cut into patches and each is turned into a vector, just as words become token vectors.

## 2
A **vision transformer** (ViT) applies a standard [[transformer]] to images by turning them into sequences.

**The steps.**

1. **Cut** the image into equal square patches, for example 16 by 16 pixels.
2. **Flatten and project** each patch into a vector using one learned matrix, so each patch becomes a token embedding ([[embedding]]).
3. **Add position information**, since the transformer otherwise cannot tell where each patch came from ([[positions]]).
4. **Add a special class token** at the start, and run everything through the transformer blocks.
5. **Read the answer** from the class token's final vector with a small classifier. (Some versions average all patch vectors instead.)

**Why it matters.** Before ViT, [[vision|networks that see]] were mostly convolutional, with built-in assumptions that nearby pixels matter most and that a pattern means the same wherever it appears ([[convolution]]). ViT drops those assumptions and learns what it needs from data. The reward: the same architecture, tools and scaling habits work for text and images, which made it the image half of many multimodal systems ([[multimodal]], [[clip]]). It powers image search and medical imaging models.

**What it is not.** Not a recogniser that sees pixels directly, and not a different kind of attention. It is the ordinary transformer fed with patches.

**How to think about it.** A convolutional network comes with opinions about images. A vision transformer comes with none and is willing to learn anything, given enough examples. It needs the [[transformer]] and the idea of networks that see, and it feeds [[clip]], which pairs a vision transformer with a text model to match pictures and words.

?? Why does a vision transformer need position information?
- To make the patches larger.
- *Without it the patches would be an unordered set, and the model could not tell which patch came from where.
- To compress the image.
- To choose the class labels.
>> Attention treats its inputs as a set; position embeddings supply the layout of the image.

## 3
**Counting patches and numbers.** Take a $224 \times 224$ colour image and 16-pixel patches.

- Patches per side: $224 / 16 = 14$, so $14 \times 14 = 196$ patches.
- Numbers per patch: $16 \times 16 \times 3$ colour channels $= 768$.
- A learned matrix of size $768 \times 768$ turns each patch into a token vector of 768 numbers.

Add one class token and the sequence has 197 tokens. (The width 768 is the width of the "base" ViT.)

**What this does to attention cost.** Attention compares every token with every other, so there are about $197^2 \approx 38{,}800$ scores per head per layer. If you used smaller $8 \times 8$ patches for finer detail, you would have $28 \times 28 = 784$ patches, and $784^2 \approx 614{,}700$ scores, about 16 times as many. Patch size is a trade between detail and cost.

**Why the model needs lots of data.** A convolutional network is told: "look at small neighbourhoods; reuse the same detector everywhere". A ViT is told nothing, so it must learn such rules from examples. With a million images that is often too little; with hundreds of millions it works very well.

**A tiny picture.** A $4 \times 4$ image with $2 \times 2$ patches gives 4 patches. Number them 1 2 / 3 4. After flattening, each patch is a list of 4 numbers (greyscale). The model then sees four tokens in a row, and position embeddings tell it that token 2 sits to the right of token 1 and token 3 sits below it.

?? An image of 224 × 224 pixels is cut into 16 × 16 patches. How many patches are there?
- 16
- 224
- *196
- 768
>> 224 divided by 16 is 14 patches per side, and 14 × 14 = 196.

## 4
```python
import torch, torch.nn as nn

class PatchEmbed(nn.Module):
    def __init__(self, img=224, patch=16, d=768):
        super().__init__()
        # a convolution with stride = patch size is the same as "cut, flatten, project"
        self.proj = nn.Conv2d(3, d, kernel_size=patch, stride=patch)
        n = (img // patch) ** 2
        self.cls = nn.Parameter(torch.zeros(1, 1, d))
        self.pos = nn.Parameter(torch.zeros(1, n + 1, d))
    def forward(self, x):                                # x: (B, 3, 224, 224)
        x = self.proj(x).flatten(2).transpose(1, 2)      # (B, 196, 768)
        x = torch.cat([self.cls.expand(len(x), -1, -1), x], dim=1)
        return x + self.pos                              # then ordinary transformer blocks
```

**Sizes.** The original paper's models were ViT-Base (about 86 million parameters), ViT-Large (about 300 million) and ViT-Huge (about 630 million), named with the patch size, such as ViT-B/16.

| Choice | Effect |
|---|---|
| Smaller patches | More tokens, finer detail, cost grows with the square of the token count |
| More data or pretraining | Matters more for ViT than for convolutional networks |
| Strong augmentation, distillation | DeiT (Touvron and colleagues, 2020) trained ViTs on ImageNet-1k alone, using augmentation and a teacher network |
| Local windows (Swin, Liu and colleagues, 2021) | Attention within shifted windows, so cost grows linearly with image size and the model produces multi-scale features |

**Practical points.**

- **Changing resolution**: fine-tune at a higher resolution by interpolating the position embeddings to the new grid.
- **Pretraining without labels**: masked autoencoders (He and colleagues, 2021) hide about 75% of patches and learn to rebuild them, which is cheap because the encoder only sees the visible 25% ([[masked-lm]], [[self-supervised]]).
- **Debugging**: visualise attention from the class token to the patches. If it is spread evenly or fixed on borders, check the position embeddings and learning rate, and try more augmentation.
- **Dense tasks** like segmentation and detection need features at several scales, which plain ViT does not give directly, hence Swin and similar designs ([[segmentation]], [[detection]]).

?? Why do masked autoencoders hide about 75% of the patches?
- To make the image impossible to recognise.
- *Rebuilding a mostly hidden image is a hard task, and the encoder only has to process the visible quarter, so training is cheap.
- To keep the labels secret.
- Because ViTs cannot see more than a quarter of an image.
>> A high masking rate forces the model to learn real structure and cuts compute because hidden patches are skipped.

## 5
**The founding result.** Dosovitskiy and colleagues (2020) showed that a plain transformer on patches can reach the top of image classification when pretrained at large scale. Before it, Ramachandran and colleagues (2019) and others had tried attention inside convolutional networks, and Chen and colleagues (2020) trained a transformer on pixels, but with limited success at scale.

**Making it data-efficient.** Touvron and colleagues (2020) with DeiT, and later self-supervised methods such as DINO (Caron and colleagues, 2021), showed ViTs can be trained without enormous private datasets. DINO also found that its attention maps picked out the main object without any labels.

**Scale and unification.** Zhai and colleagues (2021) trained ViT up to 2 billion parameters and showed errors fell smoothly with scale, in line with scaling laws seen for language ([[scaling]]). Vision transformers now serve as the eyes of most multimodal models, feeding patch tokens to a language model ([[multimodal]]), and the same patch idea carries into video and into diffusion transformers for image generation.

**Do they see like people?** Studies by Tuli and colleagues (2021) found that ViTs are more inclined than convolutional networks to use shape rather than texture, more like human judgements, though both can be fooled in unexpected ways ([[adversarial-examples]]).

Open: whether fixed square patches are the right tokens at all, how to handle very high-resolution images efficiently, and how much hand-built structure to put back.

?? What did Dosovitskiy and colleagues (2020) report about training vision transformers on small datasets alone?
- They beat all convolutional networks easily.
- *They did worse than convolutional networks, but matched or beat them after large-scale pretraining.
- They failed to run at all.
- They required no data.
>> The lack of built-in image assumptions costs data, which large pretraining repays.

@@ clip
say: CLIP trains an image encoder and a text encoder together so that a picture and its caption land close together in one shared space, which lets the model match images to words it was never explicitly trained on.
mixup: CLIP does not generate pictures or describe them. It scores how well an image and a piece of text match. Image generators use it, or similar encoders, as a guide, but CLIP itself only compares.
real: In 2021 OpenAI released CLIP, trained on 400 million image and text pairs collected from the internet. Without being trained on any of ImageNet's labelled examples, CLIP matched the accuracy of the original ResNet-50 classifier on ImageNet, about 76%, simply by asking which of the 1,000 class names, written as a short caption, best matched each image. The authors called this "zero-shot" classification.

## 1
Imagine a huge party where half the guests are photographs and half are captions, all mixed together. Your job is to introduce each photo to its own caption. At first you guess at random. But each time you are told "yes, this pair belongs together" or "no, these do not", you improve. After millions of introductions you can match a new photo to the right caption, even a photo of something you have never been formally taught.

**CLIP** is trained exactly like this. Two models, one that reads images and one that reads text, each turn what they see into a list of numbers. Training pushes the numbers for a matching picture and caption close together, and pushes mismatched pairs apart.

The result is a shared map where "a photo of a dog" and a picture of a dog end up near each other. To classify a photo, just check which caption sits nearest on the map.

?? What does CLIP learn to do?
- Draw pictures from captions.
- *Put matching images and captions close together in a shared space.
- Translate captions into another language.
- Remove noise from images.
>> Both encoders are trained so that a true pair gets similar vectors and mismatched pairs do not.

## 2
**CLIP** (Contrastive Language-Image Pre-training) consists of two encoders:

- an **image encoder**, usually a [[vit|vision transformer]] (sometimes a convolutional network),
- a **text encoder**, a [[transformer]].

Each maps its input to a vector of the same size, say 512 numbers, normalised to length 1. The match between an image and a text is the dot product of their vectors, their [[similarity]].

**Training** uses [[contrastive]] learning on pairs scraped from the internet: an image with its alt text or caption. In each batch, the model must pick out which caption belongs to which image, among all the others in the batch. The correct pairs are pushed together; the incorrect ones apart.

**Why it matters.**

- **Zero-shot classification**: write the class names as sentences ("a photo of a cat", "a photo of a plane"), embed them, and pick the closest to the image. No labelled training set is needed.
- **Search**: find images with a text query, or similar pictures by an example.
- **Steering generators**: CLIP-style text encoders tell image models what the prompt means ([[text-to-image]]).
- **Multimodal models**: its recipe is the base for models that see and read together ([[multimodal]]).

**What it is not.** It is not a caption writer or an image generator, and it can be wrong in ways that sound confident: it matches style and objects better than counting or exact relations.

**How to think about it.** Every embedding method asks: what does "close" mean? In CLIP, close means "these two describe the same thing", across two different kinds of data. It needs [[contrastive]] learning for its objective and [[vit]] as its image half, and it feeds [[multimodal]] models and [[text-to-image]].

?? How does CLIP classify a photo into categories it was never trained on?
- It retrains on the new categories first.
- *It writes each category as a sentence, embeds them, and picks the one closest to the image's vector.
- It asks a person.
- It counts the colours.
>> Because text and images share one space, class names can be compared to the image directly.

## 3
**The contrastive loss by hand.** Take a batch of 3 image-text pairs. After embedding, the scaled similarity between each image (rows) and each text (columns) is:

| | Text 1 | Text 2 | Text 3 |
|---|---|---|---|
| Image 1 | 4 | 1 | 0 |
| Image 2 | 0 | 3 | 1 |
| Image 3 | 1 | 0 | 5 |

The correct pairs lie on the diagonal. For image 1, softmax over its row:

- $e^4 = 54.6$, $e^1 = 2.72$, $e^0 = 1$, total $58.3$.
- Probability of the right text: $54.6 / 58.3 = 0.937$. Loss $= -\ln 0.937 \approx 0.065$.

Image 2: $e^0 = 1$, $e^3 = 20.1$, $e^1 = 2.72$, total $23.8$. Right text: $20.1 / 23.8 = 0.844$. Loss $\approx 0.170$.

Image 3: $e^1 = 2.72$, $e^0 = 1$, $e^5 = 148.4$, total $152.1$. Right text: $0.976$. Loss $\approx 0.024$.

Average image-to-text loss: $(0.065 + 0.170 + 0.024)/3 \approx 0.086$. CLIP also does the same down the columns (text to image) and averages the two.

**Why a bigger batch helps.** With 3 pairs, there are only 2 wrong answers per row. With 32,768 pairs, as in the original training, there are 32,767, so the task is much harder and teaches finer distinctions.

**Zero-shot with two classes.** Embed "a photo of a cat" and "a photo of a dog". If the image's similarity scores are 24 and 18 (after scaling), the softmax gives cat $e^{24} / (e^{24} + e^{18})$; the gap of 6 makes that over 99.7%.

?? In the table, why is the loss for image 3 the smallest?
- Its row has the smallest numbers.
- *Its correct text has a much higher score than the others, so the model is very confident and right.
- It is the last row.
- Softmax ignores the diagonal.
>> A diagonal score of 5 against 1 and 0 gives a probability of about 0.976, so the loss is small.

## 4
```python
import torch, torch.nn.functional as F

def clip_loss(img_emb, txt_emb, log_scale):
    img = F.normalize(img_emb, dim=-1)
    txt = F.normalize(txt_emb, dim=-1)
    logits = img @ txt.T * log_scale.exp()          # (B, B), learned temperature
    labels = torch.arange(len(img), device=img.device)
    return (F.cross_entropy(logits, labels) +       # image -> text
            F.cross_entropy(logits.T, labels)) / 2  # text -> image
```

**Using it.**

```python
from transformers import CLIPModel, CLIPProcessor
model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
proc = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
inputs = proc(text=["a photo of a cat", "a photo of a dog"], images=image, return_tensors="pt", padding=True)
probs = model(**inputs).logits_per_image.softmax(dim=-1)
```

**Practical points.**

- **Prompt wording matters**: "a photo of a {label}" often beats the bare label. Averaging several templates helps further.
- **Open reproductions**: OpenCLIP, trained on the public LAION datasets (Schuhmann and colleagues, 2022), made the recipe available to everyone.
- **Variants**: SigLIP (Zhai and colleagues, 2023) swaps the batch-wide softmax for an independent yes-or-no loss per pair, which scales to bigger batches more easily.
- **Known weaknesses**: counting, spatial relations ("left of"), negation, and reading unusual text. Winoground (Thrush and colleagues, 2022) found that models, CLIP included, often could not tell which of two captions with the same words in different order matched an image.
- **Search deployments** store the image vectors in a vector database and compare against the text query's vector ([[vector-db]], [[vector-search]]).
- **Data**: web captions are noisy and carry the biases of the internet. Filtering and deduplication shape the model as much as the architecture ([[data-bias]], [[dedup]]).

?? What does SigLIP change compared with CLIP's loss?
- It removes the image encoder.
- *It scores each image-text pair with an independent yes-or-no loss instead of a softmax over the whole batch.
- It trains on audio.
- It needs no data.
>> Per-pair sigmoid losses avoid batch-wide normalisation, which makes large batches simpler to handle.

## 5
**The idea and its roots.** Radford and colleagues (2021) showed that natural-language supervision at web scale gives visual features that transfer broadly, and that zero-shot accuracy is competitive with models trained on labelled sets. Contrastive pretraining was already known from methods such as SimCLR (Chen and colleagues, 2020), and concurrent work from Google, ALIGN (Jia and colleagues, 2021), reached similar results with noisier data.

**Resilience to change.** Radford and colleagues reported that zero-shot CLIP lost far less accuracy than an ImageNet-trained classifier when images changed style, for example sketches or renditions rather than photographs. Fang and colleagues (2022) suggested that the diversity of the training data, more than the language supervision, explains much of this.

**Scaling and open work.** Cherti and colleagues (2023) studied scaling laws for CLIP-style training using open data and models. Other work trains with better captions: DALL-E 3's team (Betker and colleagues, 2023) showed that re-captioning training images with a model improved image generation, an argument that caption quality limits what these models learn ([[text-to-image]]).

**Limits and risks.** CLIP picks up social biases from the web and can reflect stereotypes. Its compositional weaknesses remain a research target: understanding "a red cube on a blue sphere" rather than "red, blue, cube, sphere".

Open: how to get genuine compositional understanding, how to learn from less noisy data, and how far contrastive matching goes compared with models that generate text from images.

?? What did Betker and colleagues (2023) suggest about training captions?
- Captions are irrelevant to image generation.
- *Re-captioning training images with more detailed, accurate descriptions improved image generation.
- Captions should be deleted.
- Only short captions work.
>> Better captions give a stronger link between words and pictures, so prompt-following improved.

@@ speech
say: Speech models turn sound into a spectrogram, a picture of how loudness at each pitch changes over time, then use the same transformer machinery to write the words, or to produce sound from words.
mixup: Speech recognition is not just a typed-text model with a microphone. Sound comes as tens of thousands of numbers per second, varies with voice, accent and noise, and has no gaps between words, so it needs its own front end and its own training data.
real: In September 2022 OpenAI released Whisper as open-source software. It was trained on 680,000 hours of audio collected from the internet, with transcripts, covering close to a hundred languages, and was built as a standard encoder-decoder transformer. Because it was trained on such varied audio rather than polished studio recordings, it coped well with accents, background noise and technical words, and it quickly became a common building block in apps that transcribe speech.

## 1
Imagine you are shown a sheet of music. The horizontal axis is time. The vertical axis is pitch. Where it is darker, the note is louder. You can look at the sheet and see the tune, even without hearing it. A spectrogram is that sheet of music for any sound, including speech.

Speech recognition starts by turning sound into this picture. A few seconds of talking becomes a patterned strip: high hissy "s" sounds near the top, low hums of vowels near the bottom, little gaps where a mouth closes.

Then a model does for this picture what language models do for text: it reads along it, a slice at a time, and writes out the words it hears. Going the other way is possible too. A model can read written words and produce the strip, which a final step turns back into sound. That is how voice assistants speak.

?? What does a spectrogram show?
- Only how loud a sound is, with nothing else.
- *How loud each pitch is, moment by moment, like a sheet of music for any sound.
- The words that were spoken.
- The speaker's age.
>> It maps time on one axis and pitch on the other, with brightness for loudness.

## 2
**Speech recognition** (also called speech-to-text) converts spoken audio into text. **Speech synthesis** (text-to-speech) does the reverse. Both now mostly use [[transformer]] models.

**The listening pipeline.**

1. **Sample** the sound: a microphone records, for example, 16,000 numbers per second.
2. **Convert** to a log-Mel spectrogram: slice the sound into short overlapping windows and measure the energy at each pitch band, spaced the way human hearing is ([[encoding]]).
3. **Encode**: a transformer reads the spectrogram and builds a representation of the audio.
4. **Decode**: another transformer writes out text, token by token, looking back at the audio through [[cross-attention]].

**Speaking** runs the other way: text goes in, and the model produces either a spectrogram that a vocoder turns into sound, or discrete audio tokens that a codec decodes.

**Why it matters.** Whisper, voice assistants, call-centre transcription, live captions and live translation all rest on it, and it makes AI usable by people who cannot or do not want to type.

**What it is not.** Recognition is not understanding: the model writes down the words but does not know what they mean to the speaker. It is also different from speaker identification, which asks who is talking.

**How to think about it.** Speech is just another sequence to turn into numbers ([[encoding]]). Once sound becomes spectrogram frames, the model treats them like tokens. The need for huge amounts of recorded speech, with the usual [[training-loop]], is the only real difference from text. It builds on the [[transformer]] and [[encoding]], and it is part of how [[multimodal]] systems listen.

?? Why is speech first turned into a spectrogram instead of fed in as raw numbers?
- Spectrograms are always smaller than the audio.
- *A spectrogram shows how energy at each pitch changes over time, which makes the patterns that distinguish speech sounds much easier to learn.
- Models cannot read numbers.
- Raw audio is illegal to process.
>> Speech sounds are defined by their pitch patterns over time, which the spectrogram makes visible.

## 3
**From sound to numbers: worked counts.**

Sound is recorded at 16,000 samples per second (16 kHz). Whisper cuts it into 25-millisecond windows, each 400 samples long, and slides forward 10 milliseconds (160 samples) at a time.

- Frames per second: $16{,}000 / 160 = 100$.
- A 30-second clip: $30 \times 100 = 3{,}000$ frames, each described by 80 numbers (one per Mel band). So the input is a $3000 \times 80$ grid.
- A small convolution layer with stride 2 halves the length to 1,500 positions before the transformer. That is 1,500 tokens for 30 seconds, or 50 per second.

**Measuring accuracy: word error rate.** Compare the system's text with the correct text, counting substitutions $S$, deletions $D$ and insertions $I$ against the $N$ words in the reference:

$$\text{WER} = \frac{S + D + I}{N}$$

Reference: "the cat sat on the mat" ($N = 6$). Output: "the cat sat on a mat now".

- "the" became "a": 1 substitution.
- "now" added at the end: 1 insertion.
- $\text{WER} = (1 + 0 + 1)/6 \approx 0.33$.

A WER of 5% means about 1 word in 20 is wrong. Note that WER can exceed 100% if the output has many insertions.

**Why speech is harder than text.** There are no spaces between spoken words. The same word sounds different for each speaker, and different again in a noisy room. Words that sound alike ("their", "there") must be told apart by context, which the decoder, being a language model, does well.

?? How many spectrogram frames does a 30-second clip give, with 10 ms steps?
- 300
- *3,000
- 30,000
- 480,000
>> 100 frames per second times 30 seconds is 3,000.

## 4
```python
import whisper                                   # pip install openai-whisper
model = whisper.load_model("small")
result = model.transcribe("meeting.mp3", language="en")
print(result["text"])
for seg in result["segments"]:
    print(round(seg["start"], 1), round(seg["end"], 1), seg["text"])
```

**Whisper's design.** An encoder-decoder transformer. The input is padded or cut to 30-second windows of 80-channel log-Mel spectrogram. The decoder is given special tokens that tell it the task (transcribe or translate), the language and whether to give timestamps, so a single model does several jobs. Model sizes run from about 39 million parameters ("tiny") to about 1.5 billion ("large").

**Alternatives and choices.**

| Approach | Notes |
|---|---|
| CTC models (e.g. wav2vec 2.0 fine-tuned) | Encoder only, outputs a letter or piece per frame; fast and good for streaming |
| Encoder-decoder (Whisper) | Reads 30 seconds at once, strong on accents and noise |
| Transducer (RNN-T) models | Built for low-latency streaming on phones |
| Text-to-speech: neural codec language models (VALL-E, Wang and colleagues, 2023) | Predict discrete audio tokens from text, in the way a language model predicts words |

**Practical points.**

- **Long audio** is processed in 30-second chunks, so word boundaries and consistency can break; overlap the chunks and use voice-activity detection to cut at silences.
- **Hallucination**: on silence or music, Whisper-style models sometimes write fluent text that was never said. Filter non-speech first and check confidence scores ([[hallucination]]).
- **Real-time use** needs streaming models and low latency; a voice assistant has to respond in well under a second to feel natural ([[latency]]).
- **Evaluate with your own audio**: accents, microphones and domain words (drug names, product codes) change accuracy a lot, so measure WER on a sample of your own recordings.

?? Why should you filter silence and music before running a Whisper-style model?
- It makes the audio quieter.
- *The model can invent fluent text for audio with no speech in it.
- Music is not recorded in spectrograms.
- Silence is not allowed in mp3 files.
>> Decoders trained to write text will sometimes write something even when there is nothing to transcribe.

## 5
**Learning from audio without labels.** Baevski and colleagues (2020) introduced wav2vec 2.0, which first learns from large amounts of unlabelled speech by predicting hidden stretches of audio, and then needs far less labelled data: they reported useful recognition after fine-tuning on only ten minutes of labelled speech. It is the speech counterpart of language-model pretraining ([[self-supervised]], [[masked-lm]]).

**Scaling up weak labels.** Radford and colleagues (2022) trained Whisper on 680,000 hours of web audio with imperfect transcripts and showed that this breadth gave resilience to new conditions, even without fine-tuning to any particular test set. The lesson matched the one from text: scale and variety of data matter as much as architecture.

**Speech as tokens.** Neural audio codecs such as SoundStream (Zeghidour and colleagues, 2021) and EnCodec (Défossez and colleagues, 2022) compress audio into a small set of discrete codes. With those, language-model methods can generate speech, as VALL-E did, copying a speaker's voice from a few seconds of sample audio. That raises the risk of voice cloning and fraud ([[deepfakes]]).

**Talking in real time.** Newer voice systems listen and speak in one model rather than a chain of recogniser, text model and synthesiser. That removes delays and lets the model keep tone, laughter and interruptions, which text drops.

**Fairness.** Koenecke and colleagues (2020) found that commercial recognisers made about twice as many errors for Black speakers as for white speakers in their US sample, a reminder that accuracy figures depend on whose voices are in the data ([[fairness]]).

Open: low-resource languages with little recorded data, handling overlapping speakers, detecting synthetic voices, and making real-time conversation feel natural and safe.

?? What did Baevski and colleagues (2020) show with wav2vec 2.0?
- Speech models do not benefit from pretraining.
- *Learning from unlabelled audio first lets a model reach useful accuracy with very little labelled speech.
- Speech needs more labels than text.
- Spectrograms are no longer needed in any model.
>> Pretraining on unlabelled speech does most of the learning, so a small labelled set is enough to fine-tune.

@@ text-to-image
say: A text-to-image system starts from noise and removes it step by step, guided at every step by an encoding of your prompt, until a picture matching the words appears.
mixup: The model does not search a library of existing pictures or stitch together collages. It generates new pixels from noise, guided by the prompt; the training images shaped what it learned, which is the root of the rights debates, but it does not hand back stored files.
real: Stable Diffusion was released as open weights on 22 August 2022 by Stability AI together with the researchers behind latent diffusion at Heidelberg and Munich universities, and others. Because anyone could download it and run it on a gaming graphics card, it spread far faster than earlier closed systems, and it also led to lawsuits: in 2023 the photo agency Getty Images sued Stability AI over the use of its pictures in training.

## 1
Imagine a sculptor who starts with a rough block and chips away until a statue appears. Now imagine a painter who starts with a canvas covered in static, like an old television with no signal, and gradually clears it. At each step they ask: "what would this look like with a bit less noise, if it were a picture of a red fox in the snow?" After enough small steps, a fox appears.

That is how a **text-to-image** system works. You type a description. A language part of the system reads it and turns it into numbers. The picture part begins with pure noise and repeatedly cleans it, nudged at every step towards your words. It never copies one particular photo; it has learned, from millions of picture and caption pairs, what things with those words tend to look like.

Words steer, noise supplies the raw material, and many small clean-up steps do the work.

?? How does a text-to-image diffusion system start making a picture?
- With a stored photo that it edits.
- *With random noise, which it cleans up in small steps while being guided by the prompt.
- With a blank white page.
- With the final picture, which it then hides.
>> Generation starts from noise and removes a little at each step, steered by the text.

## 2
A **text-to-image** model combines three parts.

1. **A text encoder** turns the prompt into a set of vectors that capture its meaning. Many use a [[clip|CLIP]] text encoder; others use a large language model's encoder.
2. **A diffusion model** that starts from noise and predicts how to remove it, repeatedly ([[diffusion]]).
3. **A way of linking the two**: at each step, [[cross-attention]] lets every part of the picture look at the prompt's words.

**Latent diffusion.** Working on every pixel is slow. Most systems first compress images with an autoencoder ([[vae]]) into a much smaller "latent" form, do all the denoising there, and only at the end decode back to pixels. That is the "latent" in Stable Diffusion.

**Guidance.** To follow the prompt more strictly, systems run the model twice at each step, with and without the prompt, and push the result further in the direction the prompt adds. This is called classifier-free guidance. A guidance scale around 5 to 8 is common.

**Why it matters.** Pictures from words are now used for design, advertising, games and film, and also for misuse such as fake images ([[deepfakes]]). Open issues are control, consistency of characters and objects across images, and the rights of the people whose images trained these models ([[copyright]]).

**How to think about it.** The text and the picture live in different spaces, and cross-attention is the bridge between them. A text-to-image model needs diffusion for generation, CLIP-style matching for meaning, a VAE for compression and cross-attention for guidance. It feeds [[deepfakes]] as the main misuse concern, and recent models are trained with [[flow-matching]] in place of the original diffusion recipe.

?? Why do most systems denoise in a compressed "latent" space instead of on raw pixels?
- Latent space makes the picture bigger.
- *It is much smaller, so each step is far cheaper, and the final picture is decoded at the end.
- Pixels cannot hold colour.
- It removes the need for a prompt.
>> Compressing first makes diffusion fast enough to run on a single consumer GPU.

## 3
**Why latent diffusion is cheaper: counting.** A $512 \times 512$ colour image has $512 \times 512 \times 3 = 786{,}432$ numbers. The autoencoder in Stable Diffusion shrinks each side by 8 and keeps 4 channels, giving $64 \times 64 \times 4 = 16{,}384$ numbers, about 48 times fewer. The denoiser works on those 16,384, not on 786,432.

**Guidance by hand.** At one step, the model predicts the noise twice:

- without the prompt: $\epsilon_u = 0.2$ (for one number in the latent),
- with the prompt: $\epsilon_c = 0.5$.

Classifier-free guidance combines them:

$$\hat\epsilon = \epsilon_u + w\,(\epsilon_c - \epsilon_u)$$

With guidance scale $w = 7.5$: $\hat\epsilon = 0.2 + 7.5 \times 0.3 = 2.45$. With $w = 1$ the result is just $\epsilon_c = 0.5$. A larger $w$ exaggerates what the prompt adds: stronger match to the words, but too high and colours become harsh and variety falls.

**The loop.** Starting from noise, use about 20 to 50 steps (fewer with faster samplers). At each step: encode, predict the noise with guidance, subtract a portion of it. Total cost is roughly (steps) × 2 runs of the denoiser, since guidance doubles the work.

**Reading the prompt.** The Stable Diffusion text encoder reads a maximum of 77 tokens. A prompt like "a red fox in the snow, oil painting" becomes 77 vectors (padded), and every spatial position in the picture's latent can attend to all of them.

?? With ε_u = 0.2, ε_c = 0.5 and guidance scale 7.5, what is the guided prediction?
- 0.5
- 0.7
- *2.45
- 7.5
>> 0.2 + 7.5 × (0.5 − 0.2) = 0.2 + 2.25 = 2.45.

## 4
```python
import torch
from diffusers import StableDiffusionPipeline

pipe = StableDiffusionPipeline.from_pretrained(
    "stable-diffusion-v1-5/stable-diffusion-v1-5", torch_dtype=torch.float16
).to("cuda")
image = pipe("a red fox in the snow, oil painting",
             num_inference_steps=30, guidance_scale=7.5,
             negative_prompt="blurry, low quality").images[0]
image.save("fox.png")
```

**What is under the hood.** A U-Net (or, in newer models, a diffusion transformer) takes the noisy latent, the time step and the text vectors, and predicts the noise. A negative prompt replaces the "without prompt" run, so guidance pushes away from the unwanted description.

**Design differences.**

| System | Notes |
|---|---|
| Stable Diffusion 1 and 2 | CLIP text encoder, U-Net, latent diffusion (Rombach and colleagues, 2022) |
| Imagen (Saharia and colleagues, 2022) | A frozen large text-only language model (T5) as the encoder; finding that scaling the text encoder helped more than scaling the image model |
| DALL-E 2 (Ramesh and colleagues, 2022) | Generates a CLIP image embedding from the text, then decodes it |
| DALL-E 3 (Betker and colleagues, 2023) | Trained on much better synthetic captions, which improved following long prompts |
| Stable Diffusion 3 (Esser and colleagues, 2024) | Transformer with separate weights for text and image tokens, trained with rectified flow ([[flow-matching]]) |

**Practical points.**

- **Control**: ControlNet (Zhang and colleagues, 2023) adds a side network so the picture follows an edge map, a pose or a depth map.
- **Personalising**: [[lora]] adapters teach a model a style or a face from a few dozen pictures.
- **Speed**: distillation methods cut 30 steps to 1 to 4, for near real-time generation ([[distillation]]).
- **Failure modes**: wrong numbers of fingers or objects, garbled text inside images, objects attached to the wrong attribute ("red cube, blue ball" mixing colours), and drift when generating the same character twice. Check cross-attention maps to see which words each region is attending to.
- **Safety**: filter prompts and outputs, and consider watermarking ([[watermarking]], [[content-filters]]).

?? What does a negative prompt do in classifier-free guidance?
- It deletes the prompt.
- *It replaces the unconditioned run, so guidance moves the picture away from the unwanted description.
- It turns the image black and white.
- It sets the number of steps.
>> The guidance difference is taken between the main prompt and the negative one, pushing results away from the latter.

## 5
**How we got here.** Ho, Jain and Abbeel (2020) showed that denoising diffusion could produce high-quality images. Rombach and colleagues (2022) moved the process into a latent space, giving the efficiency that put it on ordinary hardware. Ho and Salimans (2021) introduced classifier-free guidance, the single trick that made text-following strong. Earlier text-to-image systems had used GANs ([[gan]]) or autoregressive transformers (the first DALL-E, 2021).

**Better captions and text encoders.** Saharia and colleagues (2022) found that a larger text encoder improved image quality and alignment more than a larger image model. Betker and colleagues (2023) showed that training on detailed machine-written captions improved prompt following, evidence that the data's descriptions can be the bottleneck.

**Rights, consent and provenance.** Carlini and colleagues (2023) showed that diffusion models can sometimes reproduce near-copies of training images, especially images duplicated many times in the data, which feeds the legal argument in cases like the Getty suit and others by artists ([[memorisation]], [[copyright]]). Responses include opt-out lists, licensed training data and content credentials that record how an image was made.

**Straighter paths.** Flow matching and rectified flow train models to move from noise to image along nearly straight paths, needing fewer steps ([[flow-matching]]). Many recent generators use them with diffusion transformers.

Open: reliable control over layout, counting and text rendering; consistent characters and objects across images and video; fair rules for training data; and reliable ways to tell generated images from real ones.

?? What did Carlini and colleagues (2023) show about diffusion models?
- They never reproduce training images.
- *They can sometimes produce near-copies of training images, especially ones duplicated many times in the data.
- They only create black-and-white images.
- They require no training data.
>> The finding showed that memorisation can occur, which is part of the copyright debate.

@@ flows
say: A normalising flow turns simple noise into data through a chain of reversible steps, and because each step can be undone and its stretching measured, it can compute the exact probability of any example.
mixup: A flow is not just another image generator. Its special feature is exactness: it can tell you how likely a given example is under the model, which GANs cannot and diffusion models can only estimate. The price is that every step must be reversible.
real: In 2015 Danilo Rezende and Shakir Mohamed at DeepMind popularised "normalising flows" in deep learning, using chains of invertible transformations to build flexible probability distributions. Three years later Durk Kingma and Prafulla Dhariwal released Glow, a flow that generated sharp, high-resolution face images and let users change attributes, such as adding a smile, by moving in its latent space. In 2019 Frank Noé and colleagues used flows in physics to sample the shapes of molecules according to their physical probabilities.

## 1
Imagine a lump of clay shaped like a smooth ball. You can squash it, stretch it and twist it into the shape of a horse, but with one rule: you may never cut or glue it. Every move can be undone. Because nothing is cut, you can keep exact track of how much each part got stretched.

A **normalising flow** does this to probability. Start with a very simple spread of possibilities, such as the familiar bell-curve cloud of random noise. Then pass it through a chain of reversible squashes and stretches, each one learned, until the cloud takes the complicated shape of real data, such as faces.

To create something new, pick a random point in the simple cloud and push it through the chain. To find out how typical a given face is, run the chain backwards to the simple cloud and use the record of stretching to work out how likely it is.

?? Why must each step of a flow be reversible?
- It makes the pictures prettier.
- *So data can be mapped back to the simple distribution and the stretching can be tracked, giving exact probabilities.
- Because computers cannot go forwards.
- It reduces the number of layers.
>> Reversibility lets you run the chain in both directions and keep an exact account of how probability is spread or squeezed.

## 2
A **normalising flow** is a [[generative]] model made of invertible functions. It starts with a simple distribution, usually a standard Gaussian (the bell-curve cloud in many dimensions), and applies a sequence of learned invertible transformations to reach the data distribution.

**Two directions.**

- **Generate**: sample noise $z$, apply the chain to get $x$.
- **Evaluate**: take a real example $x$, run the chain backwards to $z$, and compute its exact probability using the [[change-of-variables|change-of-variables rule]]: the probability of $x$ is the probability of $z$, adjusted by how much the chain stretched space there.

**Why it matters.** Most generative models give only approximate likelihoods or none. Flows give exact ones, which suits tasks that need real probabilities: anomaly detection, scientific sampling, and anywhere a calibrated density matters. In physics they are used to sample molecules and lattice systems with known target distributions.

**What it is not.** Not a GAN (no adversary, and exact likelihood). Not a diffusion model (a flow uses a fixed small number of invertible steps, while diffusion removes noise over many steps and only approximates likelihood). Not a [[vae]], which uses an encoder and decoder that are not exact inverses and optimises a bound.

**How to think about it.** A flow is a change of coordinates for probability. Think of the data as a messy shape that is secretly a simple shape seen through a warped lens. If you can learn the lens, and it never loses information, you get exact bookkeeping. It needs [[generative]] modelling and [[change-of-variables]], and its continuous version leads to [[flow-matching]], which now trains many image and video models.

?? How does a flow compute the exact probability of a real example?
- It guesses and then checks.
- *It maps the example back to simple noise and corrects the probability by how much the chain stretched space.
- It counts how many identical examples exist.
- It asks a discriminator.
>> The change-of-variables rule links the probability at the data end to the simple noise probability through the stretching factor.

## 3
**One-dimensional example.** Let noise $z$ follow a standard normal distribution, and let the flow be $x = 2z + 1$. This is invertible: $z = (x - 1)/2$.

The change-of-variables rule says

$$p_X(x) = p_Z(z)\,\left|\frac{dz}{dx}\right|.$$

Here $\left|dz/dx\right| = 1/2$ (the map stretches space by a factor 2, so density is halved). At $x = 1$, we have $z = 0$ and $p_Z(0) = 0.399$, so

$$p_X(1) = 0.399 \times 0.5 \approx 0.199.$$

Check: $x = 2z + 1$ is a normal distribution with mean 1 and standard deviation 2, whose peak height is $1/(2\sqrt{2\pi}) \approx 0.199$. It matches.

**Many dimensions.** The stretching factor becomes the absolute value of the determinant of the Jacobian matrix of partial derivatives ([[jacobian]], [[determinant]]). Working it out for a general network costs about $d^3$ operations in $d$ dimensions, which is why flows use special layers whose determinant is cheap.

**A coupling layer by hand.** Split a two-number input into $(x_1, x_2)$. Keep $x_1$ unchanged, and transform $x_2$ using numbers computed from $x_1$:

$$y_1 = x_1, \qquad y_2 = x_2\,e^{s(x_1)} + t(x_1).$$

Say $x = (1, 2)$ and a small network gives $s(1) = 0.5$ and $t(1) = 1$. Then $y_2 = 2 \times e^{0.5} + 1 = 2 \times 1.649 + 1 = 4.30$. The Jacobian is triangular, so its determinant is just $e^{s} = e^{0.5}$, and the log-determinant is $0.5$, the sum of the $s$ values. Invert it: $x_2 = (y_2 - t)/e^{s} = (4.30 - 1)/1.649 = 2$. Nothing was lost, and the cost of the determinant is trivial.

?? In the coupling layer, why is the determinant easy to compute?
- Because the layer has no weights.
- *The Jacobian is triangular, so its determinant is the product of the diagonal terms, here just e to the power s.
- Because the input is always one number.
- The determinant is skipped in training.
>> A triangular matrix's determinant is the product of its diagonal entries, which here are 1 and e^s.

## 4
```python
import torch, torch.nn as nn

class Coupling(nn.Module):
    def __init__(self, d):
        super().__init__()
        self.half = d // 2
        self.net = nn.Sequential(nn.Linear(self.half, 64), nn.ReLU(),
                                 nn.Linear(64, 2 * (d - self.half)))
    def forward(self, x):                                  # data -> noise direction
        x1, x2 = x[:, :self.half], x[:, self.half:]
        s, t = self.net(x1).chunk(2, dim=-1)
        s = torch.tanh(s)                                  # keeps scales stable
        z2 = (x2 - t) * torch.exp(-s)
        return torch.cat([x1, z2], dim=-1), -s.sum(-1)     # log |det|
    def inverse(self, z):                                  # noise -> data
        z1, z2 = z[:, :self.half], z[:, self.half:]
        s, t = self.net(z1).chunk(2, dim=-1)
        s = torch.tanh(s)
        return torch.cat([z1, z2 * torch.exp(s) + t], dim=-1)
```

**Training** maximises the exact log likelihood of the data. Send each example $x$ through the chain to get $z$ and the summed log-determinant, then

$$\log p(x) = \log \mathcal{N}(z;0,I) + \sum_k \log\left|\det J_k\right|.$$

Minimise the negative of that average. Between coupling layers, swap or permute which numbers are kept so that every number gets transformed.

**The family.**

| Model | Idea |
|---|---|
| NICE, RealNVP (Dinh and colleagues, 2014, 2016) | Coupling layers with cheap Jacobians |
| Glow (Kingma and Dhariwal, 2018) | Adds learned invertible 1×1 convolutions and normalisation; high-resolution faces |
| Autoregressive flows (MAF, IAF) | Each number depends on the previous; fast in one direction, slow in the other |
| Neural ODEs and FFJORD (Chen and colleagues, 2018; Grathwohl and colleagues, 2018) | A continuous-time flow, defined by a differential equation, with likelihood from an integral |

**Trade-offs and failure modes.**

- **Dimension must match**: the noise and the data have the same number of dimensions, so flows cannot compress the way a [[vae]] does.
- **Constrained layers** limit how expressive each step is, so flows need many layers and lots of memory.
- **High likelihood does not guarantee good samples**: Nalisnick and colleagues (2019) found that flows trained on one image dataset sometimes gave higher likelihood to a very different dataset, so likelihood alone is unreliable for spotting unfamiliar inputs ([[anomaly]]).
- **Debugging**: check invertibility numerically, `(f.inverse(f(x)) - x).abs().max()` should be tiny, and watch for log-determinants that blow up.

?? What is the worrying finding of Nalisnick and colleagues (2019) about flows and likelihood?
- Flows can never be trained.
- *A flow trained on one dataset can give higher likelihood to a different, unfamiliar dataset, so likelihood alone is a poor anomaly signal.
- Flows give negative probabilities.
- Likelihood is the same for every input.
>> Exact likelihoods turned out to be a misleading guide to whether an input resembles the training data.

## 5
**Origins.** Tabak and Vanden-Eijnden (2010) and Tabak and Turner (2013) developed related ideas for density estimation. Rezende and Mohamed (2015) brought flows into deep learning, mainly to give variational autoencoders more flexible approximate posteriors. Dinh and colleagues (2014, 2016) and Kingma and Dhariwal (2018) built flows as standalone generators.

**Why diffusion won images.** Diffusion models (Ho and colleagues, 2020) scaled better to high-quality images without needing invertible layers, and flows lost ground in image generation. But the idea returned: Chen and colleagues (2018) showed continuous-time flows, and Lipman and colleagues (2022) introduced flow matching, which trains a continuous flow by regressing on simple paths without computing exact likelihood during training. That turned flows into a practical training method for many current image and video generators ([[flow-matching]], [[diffusion]], [[text-to-image]]).

**Where exactness pays.** In science, Noé and colleagues (2019) built "Boltzmann generators", flows that learn to sample molecular configurations in line with their physical energies, avoiding slow simulation. Flows are also used to speed up sampling in lattice quantum field theory and in statistical inference, where correctness of probabilities matters more than image sharpness. Papamakarios and colleagues (2021) wrote a widely used review of the field.

**Limits.** The reversibility constraint makes flows less flexible than unrestricted networks, and exact likelihood does not by itself yield good samples or reliable out-of-distribution detection.

Open: more expressive invertible designs, flows at very high dimensions, and how best to combine exact-likelihood tools with the scale of diffusion-style training.

?? What did Noé and colleagues (2019) use flows for?
- Compressing videos.
- *Sampling molecular configurations according to their physical probabilities.
- Translating languages.
- Training chatbots.
>> Their Boltzmann generators used flows to draw physically correct samples without long simulations.

@@ world-models
say: A world model learns how a scene changes from one moment to the next, so it can imagine what happens next, whether as generated video or as a simulator an agent can practise in.
mixup: A video generator that looks convincing is not automatically a good simulator of the world. It may produce smooth footage while breaking physics, such as objects that merge or vanish, because it was trained to look right, not to obey rules.
real: In 2018 David Ha and Jürgen Schmidhuber published "World Models", in which a neural network, trained on recordings of a Doom-based game (VizDoom), predicted what the next frames would look like, and a small agent was trained entirely inside those imagined frames and then did well in the real game. In February 2024 OpenAI showed Sora, a model that generates up to a minute of video from text, and described it as a step towards simulators of the physical world.

## 1
Close your eyes and imagine rolling a ball off a table. You can see it fall, bounce and roll under the sofa. Nothing is really moving, yet you predicted it. You carry a little model of how the world works in your head, and you use it to imagine what happens before it happens. That is how you know not to put a glass at the edge of the table.

A **world model** is a computer version of that picture in the head. It watches many scenes unfold, such as video, game play or robot sensor data, and learns what usually comes next. Show it the present and an action, and it imagines the next moment.

That gives two uses. One is to make films: the model just keeps imagining. The other is practice: a robot or a game-playing program can try out plans inside the imagined world, which is cheaper and safer than trying them in the real one.

?? What can an agent do with a good world model?
- Skip all learning.
- *Try out plans in an imagined version of the world before acting in the real one.
- Replace its cameras.
- Read the future with certainty.
>> The model predicts what would happen next, so plans can be tested cheaply in imagination.

## 2
A **world model** predicts how a situation changes over time. In its simplest form it takes the current state of the world $s$ and an action $a$, and predicts the next state $s'$. When the "world" is video, the model predicts future frames, with or without a text description and actions to guide them.

**Two main uses.**

- **Generation**: text-to-video systems such as Sora and Veo produce clips that follow a prompt.
- **Planning and training agents**: a model learns the dynamics of a game, a driving scene or a robot's surroundings, and an agent practises inside the learned simulation ([[rl-agents]], [[robotics]]).

**How video models are built.** A video is turned into a sequence of small patches of space and time. A [[transformer]] processes them, and a [[diffusion]] process, often with [[flow-matching]], learns to turn noise into coherent frames. They extend the image generators of [[text-to-image]] to include time.

**What it is not.** A world model is not a physics engine written by hand. It learns patterns from data, so it can be wrong in ways nobody coded in. It is also not proof that the model understands the world: a video can look right while breaking rules.

**How to think about it.** Language models predict the next word; world models predict the next moment. The hope is that to predict well, a model must capture how things really work: objects keep existing, gravity pulls, doors open. Whether prediction alone gets there is unsettled. World models build on [[diffusion]] for generation and the [[transformer]] for handling patches of space and time, and they lead into [[robotics]], where a learned simulator could supply practice that real robots cannot afford.

?? What is the simplest form of a world model's job?
- To translate languages.
- *To predict the next state of the world from the current state and an action.
- To label objects in photos.
- To store a map.
>> A model of how the world changes: given what is now and what is done, what comes next.

## 3
**A world model in a toy world.** A cart moves along a line. State: position $p$ and velocity $v$. Action: push $a$. Suppose the true rule, which the model must learn from data, is

$$v' = v + 0.1\,a, \qquad p' = p + 0.1\,v'.$$

Start with $p = 0$, $v = 0$ and push with $a = 5$ for three steps.

| Step | $v'$ | $p'$ |
|---|---|---|
| 1 | $0 + 0.5 = 0.5$ | $0 + 0.05 = 0.05$ |
| 2 | $0.5 + 0.5 = 1.0$ | $0.05 + 0.10 = 0.15$ |
| 3 | $1.0 + 0.5 = 1.5$ | $0.15 + 0.15 = 0.30$ |

A learned model fits this rule from examples of $(s, a, s')$. Once learned, an agent can test many plans in imagination: "what if I push 5, then 5, then 0?" without touching the real cart.

**Errors compound.** Suppose each imagined step keeps 98% of the accuracy of the last. After 50 steps, the accuracy left is $0.98^{50} \approx 0.36$. Long imagined futures drift. That is why video models struggle with minute-long clips, and why agents using world models often replan after a few steps.

**Why video is large.** Take a clip of 16 frames, each cut into $16 \times 16 = 256$ patches. That is $16 \times 256 = 4{,}096$ tokens. Full attention across all of them needs $4096^2 \approx 16.8$ million scores per head per layer. If attention is split, so that each patch looks at patches in its own frame and then at the same location across frames, the cost is about $16 \times 256^2 + 256 \times 16^2 \approx 1.1$ million, roughly 15 times lower. That is why practical video transformers factorise attention in space and time.

?? Each imagined step keeps 98% of the accuracy of the last. About what fraction remains after 50 steps?
- 98%
- 50%
- *About 36%
- 2%
>> 0.98 multiplied by itself 50 times is about 0.36.

## 4
**A minimal world model for an agent.**

```python
import torch, torch.nn as nn

class Dynamics(nn.Module):
    def __init__(self, s_dim, a_dim, hidden=256):
        super().__init__()
        self.f = nn.Sequential(nn.Linear(s_dim + a_dim, hidden), nn.ReLU(),
                               nn.Linear(hidden, s_dim))
    def forward(self, s, a):
        return s + self.f(torch.cat([s, a], dim=-1))     # predict the change

def imagine(model, s, policy, horizon=10):
    states = []
    for _ in range(horizon):
        s = model(s, policy(s))
        states.append(s)
    return torch.stack(states)       # plan or learn on these without touching the real world
```

**Systems you will meet.**

| System | Idea |
|---|---|
| World Models (Ha and Schmidhuber, 2018) | Compress frames with a VAE, predict with a recurrent network, train a tiny controller in the dream ([[vae]]) |
| Dreamer (Hafner and colleagues, 2020 onward) | Learns a latent world model and trains behaviour entirely in imagination; DreamerV3 collected diamonds in Minecraft from scratch |
| Sora (OpenAI, 2024) | Diffusion transformer over "spacetime patches" of compressed video |
| Genie (Bruce and colleagues, DeepMind, 2024) | Learned from unlabelled internet video to create playable, action-controllable worlds, with latent actions discovered without labels |
| V-JEPA (Meta, 2024) | Predicts missing parts in an abstract representation rather than pixels |

**Practical points.**

- **Pixels versus latents**: predicting every pixel wastes capacity on unpredictable details such as leaf motion. Many systems predict in a compressed latent space.
- **Action-conditioning** is the difference between a film and a simulator. A model that cannot respond to what you do cannot be used for planning.
- **Evaluation** is hard. Frame quality scores miss physics. Build tests that check specific things: does a dropped object fall, does a hidden object reappear, does the scene stay consistent when the camera returns?
- **Failure modes**: drifting over long rollouts, objects changing identity, broken physics, and forgetting what was off-screen. Hallucinated dynamics can fool a planner into trusting plans that fail in reality, so check on the real system ([[hallucination]]).

?? Why does action-conditioning matter for using a world model for planning?
- It makes videos longer.
- *A model that responds to chosen actions can be used to test plans, while one that only produces footage cannot.
- It removes the need for data.
- It makes images sharper.
>> Planning needs to ask "what happens if I do this?", which requires the action as an input.

## 5
**From small worlds to large.** Ha and Schmidhuber (2018) showed the dream-training idea on simple games. Hafner and colleagues developed the Dreamer line (2019 to 2023), culminating in DreamerV3, a single set of settings that worked across more than 150 tasks and was the first to collect diamonds in Minecraft without human examples. Brooks and colleagues (2024) at OpenAI described Sora as a diffusion transformer trained on spacetime patches and argued that scaling such models gives "emergent" simulation abilities such as 3D consistency and object permanence.

**Interactive worlds.** Bruce and colleagues (2024) trained Genie on unlabelled internet video and let users control the generated worlds with actions it inferred itself. Later releases from DeepMind, such as Genie 2 and Genie 3, extend this to longer and more interactive environments, and Wayve's GAIA-1 (Hu and colleagues, 2023) did something similar for driving.

**The debate.** Do video models learn physics or just appearance? Kang and colleagues (2024) tested video generators on physical scenes and found they often follow training examples closely, generalising poorly to new combinations, rather than discovering laws. LeCun and others argue that predicting every pixel is the wrong goal and that models should predict abstract representations, as in JEPA designs. The other side points to steady gains with scale.

**Why it matters for robots.** Real robot practice is slow and costly. A reliable learned simulator could produce unlimited practice, and could be used to check whether a robot's plan is safe before it acts ([[robotics]]).

Open: whether scale alone produces reliable physics, how to keep worlds consistent over minutes, how to measure fidelity, and how to turn video models into controllable simulators.

?? What did Kang and colleagues (2024) find when they tested video generators on physical scenes?
- The models always discovered exact physical laws.
- *The models often followed close examples from training and generalised poorly to new situations.
- The models could not make video at all.
- Physics does not matter for video.
>> Imitating training cases is different from learning a rule that holds for new cases.

@@ top-p
say: Top-k and top-p sampling cut off the long tail of unlikely tokens before choosing, so a model can be varied without wandering into nonsense.
mixup: Top-p is not "the top p percent of words". It keeps the smallest group of tokens whose probabilities add up to p, so the number of tokens kept changes: a few when the model is sure, many when it is not.
real: In 2019 Ari Holtzman and colleagues published "The Curious Case of Neural Text Degeneration", which introduced nucleus (top-p) sampling. They found that the most probable text is not what people write: human sentences are full of less likely words, so always picking the top choice or searching for the highest-probability sentence gave dull, repetitive text, while sampling from the whole distribution sometimes produced nonsense from the long tail of unlikely words. Cutting the tail at a threshold gave text closest to human writing.

## 1
Imagine a restaurant with a long menu. A few dishes are what most people order. A few are fairly popular. Then comes a long list of odd items that almost nobody picks, and a couple that would be a bad idea, like a soup of boiled socks. If you picked a dish completely at random, you would sometimes get the socks.

A language model faces this menu every time it picks a word. It gives each possible next word a chance. Most of the chance sits on a few words. But there are tens of thousands of other words, each with a tiny chance, and together those tiny chances can add up. Pick at random from the whole list often enough and one will be a nonsense word.

**Top-k** and **top-p** are two ways of trimming the menu before choosing. Top-k says "only look at the best 40 dishes". Top-p says "look at the best dishes until together they cover 90% of what people order, then stop". Both keep the sensible choices and drop the socks.

?? Why trim the list of possible next words before sampling?
- To make the model faster at reading.
- *To stop rare, nonsensical words from being picked by chance, while keeping variety among sensible ones.
- To always get the same answer.
- To shorten the vocabulary permanently.
>> Many tiny chances add up, so cutting the tail avoids occasional nonsense.

## 2
After each step, a language model gives a probability to every token ([[next-token]]). **Sampling** picks one at random according to those probabilities ([[sampling]]). The trouble is the tail: in a vocabulary of 100,000 tokens, thousands of unlikely tokens can together hold a few percent of the probability, so every few dozen words, one is a bad choice.

Two common cuts:

- **Top-k**: keep only the $k$ most likely tokens, set the rest to zero, and renormalise so the probabilities add up to 1. A common value is 40 or 50.
- **Top-p** (nucleus sampling): sort tokens from most to least likely, add up their probabilities and stop as soon as the total reaches $p$, such as 0.9. Keep those tokens only, renormalise, then sample.

**Why top-p is often better.** When the model is very sure ("The capital of France is ___"), the top token might hold 95% alone, so top-p 0.9 keeps just one or two tokens. When it is unsure (the first word of a story), it keeps many. Top-k always keeps exactly $k$, which is too many in the first case and too few in the second.

**What they are not.** They are not the same as temperature, which reshapes the probabilities. They cut the list; temperature squeezes or flattens it. They are usually combined: temperature first, then top-p.

**How to think about it.** Sampling is a dial between predictable and surprising. Temperature is one hand on the dial; top-p adds a safety rail that removes the nonsense end. It builds on [[sampling]] and gives the knobs that chat APIs expose. Alternatives that search instead of sample are covered in [[beam-search]].

?? In a case where one token already holds 95% of the probability, how many tokens does top-p = 0.9 keep?
- All of them.
- *Just that one token.
- Exactly 40.
- None.
>> The first token alone passes the 0.9 threshold, so the group stops there.

## 3
**Worked example.** After "She opened the", the model's probabilities are:

| Token | Probability | Running total |
|---|---|---|
| door | 0.50 | 0.50 |
| window | 0.20 | 0.70 |
| box | 0.15 | 0.85 |
| letter | 0.10 | 0.95 |
| sock | 0.03 | 0.98 |
| xylophone | 0.02 | 1.00 |

**Top-k with $k = 3$.** Keep door, window, box (total 0.85). Renormalise by dividing by 0.85: door $0.588$, window $0.235$, box $0.176$.

**Top-p with $p = 0.9$.** Add tokens until the running total reaches at least 0.9: door, window, box, letter (0.95). Keep those four. Renormalise by dividing by 0.95: door $0.526$, window $0.211$, box $0.158$, letter $0.105$.

Notice that "sock" and "xylophone" were never choosable. Without any cut, there would be a 5% chance of one of them every time.

**Over a whole paragraph.** If a text has 100 words, and each time there is a 5% chance of picking a tail token, the chance of no tail token at all is $0.95^{100} \approx 0.006$. So almost every long passage would contain several odd words, without a cut.

**The other direction.** Cut too much (for example $p = 0.1$) and you keep only the top token every time: the text turns repetitive and dull, because that is greedy decoding in all but name. Typical settings are $p$ between 0.9 and 0.95, and $k$ between 20 and 50.

?? With top-p = 0.9 in the table, why is "letter" kept?
- Because it is a common word.
- *The running total before "letter" was 0.85, below 0.9, so "letter" is needed to reach the threshold.
- Because k is 4.
- Because it comes last.
>> Tokens are added until the total first reaches p, and the total only reaches 0.95 after "letter".

## 4
```python
import torch

def sample(logits, temperature=0.8, top_k=0, top_p=1.0, min_p=0.0):
    probs = torch.softmax(logits / temperature, dim=-1)
    sorted_p, idx = probs.sort(descending=True)

    keep = torch.ones_like(sorted_p, dtype=torch.bool)
    if top_k > 0:
        keep &= torch.arange(len(sorted_p), device=sorted_p.device) < top_k
    if top_p < 1.0:
        keep &= (sorted_p.cumsum(-1) - sorted_p) < top_p     # keep until the total reaches p
    if min_p > 0.0:
        keep &= sorted_p >= min_p * sorted_p[0]              # relative to the best token
    sorted_p = sorted_p * keep
    sorted_p = sorted_p / sorted_p.sum()
    return idx[torch.multinomial(sorted_p, 1)]
```

The line `cumsum - sorted_p < p` makes sure the token that crosses the threshold is kept, and the first token is always kept.

**Order and combinations.** Libraries apply temperature, then top-k, then top-p. Settings interact: a low temperature already concentrates probability, so top-p then has little to cut.

**Variants.**

| Method | Idea |
|---|---|
| Top-k (Fan and colleagues, 2018) | Fixed number of candidates |
| Top-p, nucleus (Holtzman and colleagues, 2019) | Smallest set covering probability $p$ |
| Min-p (Nguyen and colleagues, 2024) | Keep tokens at least some fraction of the top token's probability, scaling with confidence |
| Typical sampling (Meister and colleagues, 2022) | Keep tokens whose surprise is close to the average surprise |
| Repetition penalties | Lower the score of tokens already used, to reduce loops |

**Practical advice.**

- **Use one tail cut**, and change temperature or top-p, not both, when testing, so you know which knob did what.
- **For facts, code and structured output**, use low temperature (0 to 0.3) and rarely need top-p. For creative writing, try 0.8 to 1.0 with top-p 0.9 to 0.95.
- **Reproducibility**: sampling is random. Set a seed, or use temperature 0, when you need repeatable outputs, though GPU arithmetic can still cause small differences ([[determinism]]).
- **Some APIs fix these settings** for reasoning models, so check what your provider allows ([[llm-api]]).

?? Why does the code keep a token when "cumsum minus its own probability" is below p?
- To remove the first token.
- *So the token that pushes the total over p is still included, and the first token is always kept.
- To make the probabilities add to 2.
- To sort the vocabulary.
>> Checking the total before adding each token guarantees the group reaches at least p.

## 5
**The problem it solves.** Holtzman and colleagues (2019) showed that probability and quality are not the same thing: text with the highest probability under the model is bland and loops, while human text has a varied probability profile. Their nucleus sampling gave text whose statistics matched human writing more closely than top-k or beam search. Fan and colleagues (2018) had earlier proposed top-k for story generation.

**Newer rules.** Meister and colleagues (2022) proposed typical sampling, arguing that good text is neither the most nor the least surprising but sits near the average surprise. Nguyen and colleagues (2024) proposed min-p, which scales the cut-off with the top token's confidence and holds up better at high temperatures. Hewitt and colleagues (2022) gave a view of truncation as protecting against the model's tendency to put some probability on implausible words, in "Truncation Sampling as Language Model Desmoothing".

**Does sampling still matter?** For reasoning models, the main gain often comes from sampling many answers and choosing the best or the most common, rather than careful word-level cuts ([[test-time-compute]]). Yet for open-ended writing, tone and diversity still depend heavily on these settings. Evaluation is subtle: Shi and colleagues (2024) compared many decoding methods and found that the best choice depends on the task.

**Beyond truncation.** Speculative decoding speeds up sampling without changing the output distribution ([[speculative]]). Constrained decoding restricts choices to those that fit a grammar or schema ([[structured-output]]).

Open: how best to trade diversity against quality, whether decoding can be learned rather than set by hand, and how to measure what makes text feel natural.

?? What did Holtzman and colleagues (2019) conclude about the highest-probability text?
- It is the most human-like.
- *It tends to be bland and repetitive, because human writing often uses less likely words.
- It is always false.
- It cannot be computed.
>> Human writing is not the mode of the model's distribution, so maximising probability gives dull text.

@@ beam-search
say: Beam search keeps several of the best partial sentences at every step instead of committing to a single word, so it can find a better full sentence than picking the best word each time.
mixup: Beam search finds the most probable sentence, not the best one, and for open-ended chat it often gives worse, more repetitive text than sampling. It shines when there is one right answer, as in translation and speech recognition.
real: In 2014 Sutskever, Vinyals and Le at Google showed that a neural network could translate English to French by reading a sentence and writing the translation one word at a time, with a beam search over candidate translations. They found that a small beam, even of size two, captured most of the gain over writing greedily, which helped make beam search the standard way to decode neural translation systems for years.

## 1
Imagine you are lost in a maze and must pick a route at every junction. One strategy: at each junction, take the path that looks best right now, and never look back. That is quick, but a path that looks great at the first junction might lead to a dead end.

A more careful traveller sends a small group of scouts. At each junction, every scout tries the options in front of them, and you keep only the three best-looking routes found so far. You send the three onwards, and again keep the best three. Sooner or later, the group reaches the exit by a route that looked second-best at the start.

**Beam search** is the scouts' strategy for writing. Instead of choosing one word at every step, it keeps the best few partial sentences, called the beam, and extends all of them. At the end it picks the best full sentence. It is slower than going with one guess, but it avoids early mistakes that cannot be undone.

?? Why can keeping several partial sentences give a better result than keeping one?
- It makes the model larger.
- *A first word that looks second-best can lead to a much better full sentence, and keeping it alive lets that be discovered.
- It shortens the sentence.
- It stops the model reading the prompt.
>> A one-at-a-time choice cannot undo an early mistake; a beam keeps alternatives alive.

## 2
When a model writes, it picks one token at a time, each with a probability. The probability of a whole sentence is the product of the probabilities of its tokens.

- **Greedy decoding** takes the most likely token at each step. It is fast but short-sighted: a token that is best now may force bad tokens later.
- **Exhaustive search** would check every possible sentence. It is impossible: with a vocabulary of 50,000 and ten words, there are $50{,}000^{10}$ sentences.
- **Beam search** is the middle way. Keep the $B$ best partial sentences (the **beam width**). At each step, extend each by every possible next token, score all the candidates, and keep the best $B$. Stop when the beams end and pick the highest-scoring one.

Scores are added in log form, because multiplying many small probabilities gives tiny numbers: the log probability of a sentence is the sum of the log probabilities of its tokens.

**Where it is used.** Translation, speech recognition and summarisation, where there is close to one right answer and you want the most likely one ([[nlp-tasks]], [[speech]]). It is a classic example of [[search]]: explore a tree of choices while pruning to a fixed width.

**What it is not.** It is not sampling and it is not guaranteed to find the best sentence, only a better one than greedy. And for open-ended writing it is a poor fit.

**How to think about it.** Greedy is a beam of width 1. Exhaustive search is a beam of infinite width. The beam width dials between speed and care. Compare with [[sampling]], which deliberately adds randomness. Beam search is the ancestor of the searches over reasoning paths used by modern models ([[test-time-compute]]).

?? What is greedy decoding in terms of beam search?
- A beam of width 100.
- *A beam of width 1.
- A beam of width 0.
- It is unrelated.
>> Greedy keeps only the single best candidate at each step, which is a beam of one.

## 3
**A worked example, beam width 2.** Vocabulary: x, y, z. First-step probabilities: $a$ = 0.5, $b$ = 0.4, $c$ = 0.1 (call the first-step choices $a$, $b$ and $c$).

After $a$, the next-step probabilities are: x 0.4, y 0.3, z 0.3. After $b$: x 0.9, y 0.05, z 0.05.

**Greedy**: pick $a$ (0.5), then x (0.4). Probability of "a x" $= 0.5 \times 0.4 = 0.20$.

**Beam search with width 2.**

- Step 1: keep $a$ (0.5) and $b$ (0.4). Drop $c$.
- Step 2: extend both.

| Candidate | Probability |
|---|---|
| a x | $0.5 \times 0.4 = 0.20$ |
| a y | $0.5 \times 0.3 = 0.15$ |
| a z | $0.5 \times 0.3 = 0.15$ |
| b x | $0.4 \times 0.9 = 0.36$ |
| b y | $0.4 \times 0.05 = 0.02$ |
| b z | $0.4 \times 0.05 = 0.02$ |

Keep the best two: "b x" (0.36) and "a x" (0.20). The winner is "b x" with 0.36, almost twice greedy's 0.20. The word $b$ looked worse than $a$ at step 1, and beam search kept it alive long enough to see that it led somewhere better.

**Log scores.** Use $\ln 0.36 = -1.02$ versus $\ln 0.20 = -1.61$. Higher (less negative) is better.

**The length problem.** Each extra token multiplies by a probability below 1, so longer sentences always score lower. Beam search then prefers short outputs. A common fix is to divide the log score by the length raised to a power:

$$\text{score} = \frac{\log P(y)}{|y|^{\alpha}}$$

with $\alpha$ around 0.6 to 1.

?? In the example, why does beam search find a better sentence than greedy?
- It looks up the answer.
- *It keeps the second-best first word, b, alive, and b leads to a sentence of probability 0.36.
- It uses a bigger vocabulary.
- It skips the second step.
>> Greedy committed to a at step 1, but "b x" has a higher total probability than any sentence starting with a.

## 4
```python
import math

def beam_search(step_fn, start, B=4, max_len=20, eos="</s>", alpha=0.7):
    beams = [(0.0, [start])]                      # (log probability, tokens)
    finished = []
    for _ in range(max_len):
        candidates = []
        for score, seq in beams:
            for tok, p in step_fn(seq):           # list of (token, probability) pairs
                candidates.append((score + math.log(p), seq + [tok]))
        candidates.sort(key=lambda c: c[0], reverse=True)
        beams = []
        for score, seq in candidates[:B]:
            (finished if seq[-1] == eos else beams).append((score, seq))
        if not beams:
            break
    pool = finished or beams
    return max(pool, key=lambda c: c[0] / (len(c[1]) ** alpha))
```

In practice libraries do this on batches of tensors:

```python
out = model.generate(ids, num_beams=5, length_penalty=1.0, early_stopping=True,
                     no_repeat_ngram_size=3, max_new_tokens=60)
```

**Cost.** Time and memory are about $B$ times those of greedy, since $B$ candidates are processed per step, and each beam needs its own [[kv-cache]] (with shared prefixes reused where possible).

**Practical points.**

- **Beam width**: 4 to 5 is typical for translation and speech. Gains flatten after about 5 to 10.
- **The beam search curse**: Koehn and Knowles (2017) found that increasing the beam beyond a modest size can lower translation quality, because the model's top-scoring sentences are not always the best ones, and often too short.
- **Repetition**: beams tend to loop. A block on repeating 3-word sequences (`no_repeat_ngram_size`) helps.
- **Open-ended text**: Holtzman and colleagues (2019) showed beam search gives bland, repetitive text, so use sampling there ([[top-p]]).
- **Speech systems** such as Whisper can use beam search with a width of 5 as an option, trading speed for accuracy.
- **Diverse beam search** (Vijayakumar and colleagues, 2016) adds a penalty so beams differ from each other, useful for generating alternatives.

?? Why might a very large beam give worse translations?
- Large beams run out of memory in every case.
- *The model's highest-probability sentences are not always the best, and probability often favours short outputs.
- Large beams delete words.
- Beam size never matters.
>> Searching harder for the most probable sentence can expose flaws in what the model considers probable.

## 5
**Roots.** Beam search predates neural networks: it was used in speech recognition in the 1970s, notably in the Harpy system at Carnegie Mellon. It became the default for neural translation after Sutskever and colleagues (2014) and Wu and colleagues (2016), whose Google translation system used beam search with length normalisation and a coverage penalty to prevent dropping words.

**Why it can fail.** Stahlberg and Byrne (2019) found that for translation models, the exact most-probable output is often an empty sentence, and that good results from beam search partly depend on the search failing to find it. That suggests model probability and quality are only loosely linked, and that beam search works partly by luck. Holtzman and colleagues (2019) showed the same disconnect for open-ended text.

**Alternatives.** Minimum Bayes risk decoding samples many candidates and picks the one most similar to the others, which often beats beam search in translation (Eikema and Aziz, 2020, among others). Re-ranking a beam with a better model, or with human preference scores, is common.

**The modern descendants.** Search over reasoning steps is beam search in a new setting. Tree of Thoughts (Yao and colleagues, 2023) explores and prunes branches of reasoning, and process reward models score partial solutions so that a search can keep promising ones, as in work by Lightman and colleagues (2023) ([[reasoning]], [[reward-models]]). Monte Carlo tree search follows a related idea in games ([[mcts]]).

Open: how to search over thoughts rather than words, how to score partial reasoning without a verifier, and whether more search at answer time keeps paying off.

?? What did Stahlberg and Byrne (2019) find about the exactly most-probable output of translation models?
- It is always perfect.
- *It is often an empty sentence, so beam search's quality partly depends on not finding it.
- It is always the longest sentence.
- It is random.
>> Probability under the model is only loosely tied to quality, so a perfect search could do worse.

@@ compute-optimal
say: For a fixed training budget, there is a best balance between how big to make the model and how much text to train it on, and the Chinchilla study found that earlier models were too big and under-trained.
mixup: Compute-optimal does not mean best to use. It minimises training cost for a given quality. A model that will serve millions of users is often better trained on much more data than the optimum, because a smaller model is cheaper to run every day.
real: GPT-3, announced in 2020, had 175 billion parameters but was trained on only about 300 billion tokens. In 2022 DeepMind's Chinchilla study suggested that for the same training cost, a model several times smaller trained on several times more text would do better, and then showed it: Chinchilla, with 70 billion parameters trained on 1.4 trillion tokens, beat the 280-billion-parameter Gopher, which DeepMind had trained with a similar budget, on a wide range of tests.

## 1
Imagine you have a fixed amount of flour and a fixed number of hours to make bread. You can make a few huge loaves, or many small ones. Huge loaves look impressive, but if you make them too quickly, they are raw in the middle. Many tiny loaves waste the oven. Somewhere in between there is a best size for the time you have.

Training an AI model is like that. You have a fixed budget of computing power. You can build a very big model and show it only a little text, or a smaller model and show it a lot of text. Spend too much on size and the model is "raw", not taught enough. Spend too much on data and the model is too small to absorb what it has seen.

**Compute-optimal training** is the study of finding the best split. The famous answer, from a model called Chinchilla in 2022, was a surprise: the biggest models of the time were too big and had read too little.

?? What does compute-optimal training ask?
- How to make the model as big as possible.
- *For a fixed budget, how to split it between model size and amount of training text.
- How to avoid using any data.
- How to run the model for free.
>> A fixed budget can be spent on a bigger model or on more data, and there is a best mix.

## 2
Training cost rises with both the number of **parameters** $N$ and the number of training **tokens** $D$ ([[parameters]], [[tokens]]). A good approximation of the arithmetic is

$$C \approx 6\,N\,D$$

([[flops]]). For a fixed $C$, a bigger $N$ means a smaller $D$. **Scaling laws** describe how the final [[loss]] depends on $N$ and $D$ ([[scaling]]). Using them, you can ask which pair $(N, D)$ with $6ND = C$ gives the lowest loss.

**The finding.** Kaplan and colleagues (2020) had suggested that most of a growing budget should go into a bigger model. Hoffmann and colleagues (2022), the Chinchilla paper, re-measured with more care and concluded that model size and data should grow in step: roughly **20 tokens per parameter**. By that rule, GPT-3's 175 billion parameters needed about 3.5 trillion tokens, but it saw about 300 billion.

**What it changed.** After Chinchilla, labs trained smaller models on much more text. Training cost for a given quality fell.

**What it is not.** It is not a law of nature and not the cheapest way to get a model for use. It answers one question: lowest loss for a given training budget.

**How to think about it.** It is an optimisation problem with two knobs. Scaling laws provide the map of how loss responds to each knob, and sweeps over many model and data sizes provide the measurements ([[sweeps]]). The answer then depends on what you count as cost: if you also pay for every question the finished model will answer, the best choice shifts towards a smaller model trained longer. That is why recent models often use far more than 20 tokens per parameter.

?? According to the Chinchilla rule, roughly how many training tokens per parameter are compute-optimal?
- 1
- 2
- *20
- 2,000
>> Hoffmann and colleagues found model size and data should grow together at about 20 tokens per parameter.

## 3
**Working out the split.** With $C = 6ND$ and the rule $D = 20N$:

$$C = 6N \times 20N = 120\,N^2 \quad\Rightarrow\quad N = \sqrt{C/120}, \qquad D = 20N.$$

**Example: Chinchilla's budget.** $C \approx 5.8 \times 10^{23}$ operations.

- $C/120 = 4.8 \times 10^{21}$.
- $N = \sqrt{4.8 \times 10^{21}} \approx 6.9 \times 10^{10}$, about 70 billion parameters.
- $D = 20 \times 6.9 \times 10^{10} \approx 1.4 \times 10^{12}$, about 1.4 trillion tokens.

That matches Chinchilla exactly: 70 billion parameters and 1.4 trillion tokens.

**Check Gopher.** $6 \times 2.8 \times 10^{11} \times 3 \times 10^{11} \approx 5.0 \times 10^{23}$. The budget was about the same as Chinchilla's, but spent on four times the parameters and about one fifth of the tokens.

**What happens if you double the budget?** $N$ and $D$ each grow by $\sqrt 2 \approx 1.41$. So a model twice as expensive to train is only 41% bigger, trained on 41% more data.

**Running costs.** Serving a model costs about $2N$ operations per generated token. A 70-billion-parameter model uses roughly $1.4 \times 10^{11}$ operations per token, versus about $1.6 \times 10^{10}$ for an 8-billion-parameter model, nearly nine times less. If a model will answer billions of requests, the saving over its life can far exceed the extra training cost, even though the small model is trained well past "optimal".

**Meta's choice.** Llama 3's 8-billion-parameter model was trained on more than 15 trillion tokens, nearly 1,900 tokens per parameter, about 90 times the Chinchilla rule.

?? Using D = 20N and C = 6ND, a budget 4 times larger gives a model how many times bigger?
- 4 times
- *2 times
- 16 times
- 1.4 times
>> N grows with the square root of the budget, and the square root of 4 is 2.

## 4
```python
import math

def chinchilla_split(C, tokens_per_param=20):
    N = math.sqrt(C / (6 * tokens_per_param))
    return N, tokens_per_param * N

for C in (1e21, 5.8e23, 1e25):
    N, D = chinchilla_split(C)
    print(f"C={C:.1e}  N={N/1e9:.1f}B params  D={D/1e12:.2f}T tokens")
```

**How the result was found.** Hoffmann and colleagues trained over 400 models, from about 70 million to over 16 billion parameters, on 5 to 500 billion tokens, and fitted a formula of the form

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

where $E$ is the loss no model can beat, and the other terms shrink as model size and data grow. They used three different methods to estimate where the best split lies and found they agreed approximately. This depends on careful [[sweeps]] and on learning-rate schedules matched to each run's length ([[lr-schedules]]).

**Beyond the basic rule.**

| Consideration | Effect |
|---|---|
| Inference cost | Favours smaller models trained on more tokens (Sardana and Frankle, 2023) |
| Limited data | Repeated data helps for a few passes, with diminishing returns after about 4 (Muennighoff and colleagues, 2023) |
| Data quality | Cleaner data shifts the curve; "tokens" are not all equal ([[data-mix]], [[dedup]]) |
| Mixture of experts | Total versus active parameters change what $N$ means ([[moe]]) |
| Hardware | Memory and network limits can force a different shape ([[mfu]]) |

**Practical advice.** Run small trial models at several sizes, fit a curve, and extrapolate before committing a large run. Keep the learning-rate schedule matched to the number of tokens. When deciding size, include the expected lifetime inference volume.

**Caution.** Besiroglu and colleagues (2024) tried to reproduce one of the Chinchilla fits and found that the published numbers did not fit well, though the overall conclusion stayed close to 20 tokens per parameter.

?? Why do labs often train models on far more than 20 tokens per parameter?
- The Chinchilla rule is illegal.
- *A smaller model trained longer costs more to train but much less to run for millions of users.
- Because data is free.
- Because models cannot learn from fewer tokens.
>> Compute-optimal minimises training cost only; including inference costs favours smaller, longer-trained models.

## 5
**Before and after.** Kaplan and colleagues (2020) established that loss falls smoothly, as a power law, with model size, data and compute. Hoffmann and colleagues (2022) corrected how to split a budget, partly because Kaplan's runs had not matched the learning-rate schedule to the run length. The result reshaped the field: LLaMA (Touvron and colleagues, 2023) explicitly trained smaller models on more tokens, and later open models went further.

**Inference-aware scaling.** Sardana and Frankle (2023) built the cost of serving into the calculation and showed that when many requests are expected, the best model is smaller and trained longer than Chinchilla suggests. Others have studied how far data can be repeated (Muennighoff and colleagues, 2023), and how scaling behaves when data runs short ([[synthetic-data]]).

**Does the curve keep going?** Some reports suggest small models trained very long have continued to improve at rates beyond what the original fits implied. Whether loss keeps falling as a clean power law, and whether lower loss translates into better abilities, are open. The link from loss to useful skills is not simple ([[emergence]]).

**New axes.** Spending extra computation at answer time rather than during training is a new dimension to balance ([[test-time-compute]]). A budget can now be split between training, post-training with reinforcement learning, and thinking at inference.

Open: the best split between training, post-training and inference; how to scale under data limits; and whether the same laws hold for multimodal and agentic training.

?? What did Sardana and Frankle (2023) add to the Chinchilla analysis?
- They showed that data is not needed.
- *They included the cost of serving the model, which makes smaller, longer-trained models the better choice when demand is high.
- They proved the 20 tokens per parameter rule is exact.
- They found training should stop early.
>> Counting inference as part of the total cost moves the best design towards fewer parameters and more training tokens.

