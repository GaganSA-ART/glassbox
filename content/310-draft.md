@@ word-vectors
say: A word vector is a list of numbers that stands for a word, learned from the words around it, so that words with related meanings end up near each other.
mixup: A word vector is not a definition, and the dimensions do not mean anything you could name. Meaning shows up in the distances and directions between vectors, and one vector per word cannot handle a word with several senses, such as "bank".
real: In 2013 Mikolov and colleagues at Google published word2vec and showed that simple arithmetic on word vectors captured relations: the vector for "king" minus "man" plus "woman" landed near "queen". They released vectors for about three million words and phrases, with 300 numbers each, trained on roughly 100 billion words of Google News. Word2vec's vectors were quickly adopted across language processing.

## 1
Imagine a map where every word has an address. "Cat" and "kitten" live on the same street. "Dog" is round the corner. "Tractor" is across town. "Monday" and "Tuesday" are neighbours, in a different part of the map from the animals.

Nobody drew this map. A computer built it by reading a great deal of text and noticing that words used in similar situations tend to be similar in meaning. "I fed the ___" is followed by "cat" and "dog" a lot, and "tractor" much less. So their addresses end up close.

An address on this map is just a short list of numbers, say 300 of them. That list is the **word vector**. Once words are points, a computer can measure how close two meanings are, in the way you measure the distance between two towns.

?? Why do "cat" and "kitten" end up close together in the map of words?
- Because they start with the same letter.
- *They appear in similar surroundings in the text the computer read.
- Because a person placed them together.
- Because they have the same number of letters.
>> Words used in similar contexts get similar vectors.

## 2
A **word vector** (or word **embedding**) is a list of numbers that represents a word, learned so that words used in similar contexts get similar vectors ([[embedding]]).

**The idea behind it.** Meaning can be read from company: words that appear in similar contexts tend to have related meanings. A model learns to predict a word from its neighbours, or the neighbours from a word, and the vectors it ends up with are a by-product.

**Why it matters.** Before word vectors, a word was an arbitrary label with no sense of similarity. Afterwards, a system could treat "excellent" and "superb" as related even if it had seen one of them far less often, and it could carry what it learned from billions of words into a small task.

**Where you meet it.** word2vec showed that words could be placed as points with meaning. Today every language model starts by turning each token into a vector ([[tokens]]), and the ideas live on in the embeddings inside all of them. Search engines and recommenders use the same idea for documents and items ([[embedding-models]], [[vector-search]]).

**What it is not.**

- Not a token. A token is just an id; its word vector is what the model has learned about it ([[tokens]]).
- Not a dictionary meaning. The numbers are not individually interpretable.
- Not one meaning per word. "Bank" gets one vector that blends river and money.

**How to think about it.** Picture a space where closeness means "used alike", and where directions can carry relations, such as "male to female" or "country to capital". It builds on [[embedding]], the general idea, and on [[tokens]], the units that receive vectors. It leads to [[qkv]]: attention builds its queries, keys and values by transforming these vectors. See [[similarity]] for the measure used to compare them, and [[vector-spaces]] for the maths.

?? What is the difference between a token and its word vector?
- They are the same thing.
- *A token is an id; the word vector is the list of learned numbers that stands for it.
- A token is a sentence.
- A vector is always one number.
>> The id picks which row of the table to use; the row holds what the model has learned.

## 3
**Learning from neighbours.** Take the sentence "the cat sat on the mat" and a window of 1 word each side. Skip-gram training makes pairs of (centre word, neighbour): (the, cat), (cat, the), (cat, sat), (sat, cat), (sat, on), (on, sat), (on, the), (the, on), (the, mat), (mat, the). The model adjusts each word's vector so that it predicts its neighbours well. Words that keep the same neighbours drift together.

**Measuring closeness.** Use the cosine of the angle between two vectors, which is 1 when they point the same way and $-1$ when opposite ([[similarity]]).

**A toy space.** Let the first number be "male (+) or female (−)" and the second "royal". Choose:

| Word | Vector |
|---|---|
| man | (1, 0) |
| woman | (−1, 0) |
| king | (1, 1) |
| queen | (−1, 1) |
| apple | (0, −1) |

**The analogy.** $\text{king} - \text{man} + \text{woman} = (1,1) - (1,0) + (-1,0) = (-1, 1)$, which is exactly queen.

**Closeness.** Cosine between queen and woman: $\dfrac{(-1)(-1) + (1)(0)}{\sqrt{2} \cdot 1} = \dfrac{1}{1.414} = 0.71$. Between queen and apple: $\dfrac{(-1)(0) + (1)(-1)}{\sqrt{2} \cdot 1} = -0.71$. So queen is near woman and far from apple.

Real vectors have 100 to 300 dimensions, which no one chose by hand, and analogies work only approximately, but the picture is the same.

?? In the toy space, what is king − man + woman?
- (1, 1)
- *(−1, 1), which is queen
- (0, −1)
- (2, 0)
>> (1,1) − (1,0) + (−1,0) = (−1,1).

## 4
```python
from gensim.models import Word2Vec

sentences = [line.lower().split() for line in open("corpus.txt")]
model = Word2Vec(sentences, vector_size=300, window=5, min_count=5,
                 sg=1, negative=5, sample=1e-3, workers=8, epochs=5)   # sg=1: skip-gram

print(model.wv.most_similar("paris", topn=5))
print(model.wv.most_similar(positive=["king", "woman"], negative=["man"], topn=3))
```

**How training works.** For each (word, neighbour) pair, **negative sampling** pushes the true pair's dot product up and the dot products with a few random words down:

$$\log \sigma(v_c \cdot v_w) + \sum_{k=1}^{5} \log \sigma(-v_{n_k} \cdot v_w)$$

Very frequent words such as "the" are randomly dropped during training (the `sample` setting) so they do not dominate.

**Settings.** 100 to 300 dimensions; a window of 2 to 10 words (small windows capture syntax, large windows capture topic); a minimum count to skip rare words; 5 or more passes over the data.

**Relatives.**

- **GloVe** (Pennington and colleagues, 2014) fits vectors to global word co-occurrence counts.
- **fastText** (Bojanowski and colleagues, 2017) builds a word's vector from its character pieces, so it can handle spelling variants and words never seen.
- **Contextual embeddings** (ELMo, BERT) give a word a different vector in each sentence, which solves the "bank" problem. They are what language models now use.

**Evaluate.** The analogy test from the word2vec paper has 19,544 questions, such as "Athens is to Greece as Oslo is to ?". Also check similarity against human ratings, and inspect nearest neighbours by eye.

**Failure modes.**

- **Bias**: vectors absorb stereotypes from text (Bolukbasi and colleagues, 2016; Caliskan, Bryson and Narayanan, 2017).
- **Frequency effects**: rare words get poor vectors.
- **Sense blending**: one vector per word merges meanings.
- **Time**: vectors reflect the period of the text, and meanings change (Hamilton and colleagues, 2016).

?? Why do small context windows tend to capture syntax and large windows capture topics?
- Small windows are faster.
- *Near neighbours reveal grammatical role; words further away reveal what subject the text is about.
- Large windows ignore nouns.
- It has nothing to do with the window.
>> Closer words tell you how a word behaves in a sentence; a wider view tells you the theme.

## 5
**The source.** Bengio and colleagues (2003) trained a neural language model that learned word vectors along the way. Mikolov and colleagues (2013) simplified the training so it could run on billions of words, with the skip-gram and continuous bag-of-words models, and showed the analogy arithmetic. Pennington, Socher and Manning (2014) introduced GloVe. Levy and Goldberg (2014) showed that skip-gram with negative sampling is implicitly factorising a matrix of word co-occurrence statistics (a shifted pointwise mutual information matrix), linking the neural method to older counting methods.

**Meaning and bias.** Bolukbasi and colleagues (2016) showed that embeddings trained on news encoded gender stereotypes, such as "computer programmer" lying closer to "man", and proposed a method to reduce it. Caliskan, Bryson and Narayanan (2017) showed that word vectors reproduce a range of human biases measured in psychological tests. Debiasing is partial, and bias reappears in other ways.

**From fixed to contextual.** Peters and colleagues (2018) built ELMo, giving each word a vector that depends on its sentence. BERT (Devlin and colleagues, 2018) did the same with a transformer. Ethayarajh (2019) analysed how contextual the vectors in these models really are, and found that representations become more context-specific in higher layers.

**Is meaning linear?** Park, Choe and Veitch (2023) argued for a "linear representation hypothesis": that high-level concepts correspond to directions in a language model's representation space, an echo of "king − man + woman". Related work on superposition suggests models pack in far more features than they have dimensions ([[superposition]], [[interpretability]]).

Open: why meaning appears as geometry at all, and how much of the structure in large models' vectors is simple directions as opposed to something more tangled.

?? What did Levy and Goldberg (2014) show about skip-gram with negative sampling?
- That it cannot work.
- *That it is implicitly factorising a word co-occurrence statistics matrix, linking it to older counting methods.
- That it needs a dictionary.
- That it only works on English.
>> The neural method and the older counting methods turned out to be closely related.

@@ context
say: The context window is the amount of text a model can look at in one go, and anything outside it is, for that moment, invisible to the model.
mixup: The context window is not the model's memory of you. A model does not remember earlier conversations unless they are put back into the window, and a bigger window does not guarantee it will use everything in it equally well.
real: In its 2024 technical report on Gemini 1.5 Pro, Google described a model that could take in up to 1 million tokens at once, with research tests reaching 10 million. In "needle in a haystack" tests, where one planted fact is hidden in a very long text, the report said the model found it more than 99% of the time.

## 1
Imagine you are working at a desk. You can only use what is on the desk right now. The desk is big, but not infinite. If you need a page from the filing cabinet, someone must fetch it and put it on the desk, and if the desk is full, something has to come off.

A language model's desk is its **context window**. It holds your question, any documents you gave, the conversation so far, and the answer the model is writing. The model reads all of it at once to decide each next word. Anything not on the desk, such as a chat from last week or a page you did not paste in, does not exist for the model.

Desks have grown a lot. Early models held a few pages. Some now hold several books. But a bigger desk does not mean you read every page with equal care.

?? What happens to text that does not fit in the context window?
- The model reads it later.
- *The model cannot see it at all when it writes its answer.
- The model guesses its meaning.
- It is added to the model's permanent memory.
>> Only what is in the window can influence the answer.

## 2
The **context window** is the maximum number of [[tokens]] a [[language-model]] can take into account at once. It is shared between everything: the instructions, the conversation, any documents, and the model's own reply.

**Sizes.** GPT-3 (2020) handled about 2,000 tokens. Models in 2023 reached 8,000 to 32,000, then 100,000 and 200,000. By 2024 some offered a million. A token is about three-quarters of a word, so 200,000 tokens is roughly 150,000 words, around two novels.

**Where you meet it.** Chatbots that read whole books, codebases or hours of transcripts in one go. And the opposite: a chat that "forgets" an early instruction after a very long conversation, because it fell out of the window.

**Why it is limited.**

- **Compute**: attention compares every token with every other, so cost grows with the square of the length ([[attention]]).
- **Memory**: the model keeps a cache of work done for every token so far ([[kv-cache]]).
- **Training**: a model is best at lengths it was trained on, and it needs to know the order of tokens ([[positions]]).

**What it is not.**

- Not long-term memory. For lasting memory across sessions, systems store notes outside the model and put the relevant ones back in ([[memory]]).
- Not the model's knowledge. Facts learned in training are in the weights; the window holds what you hand it.
- Not a guarantee of attention: models can miss details buried in a long text.

**How to think about it.** The window is working memory. Skilled use is about deciding what goes on the desk: retrieving the relevant pages rather than pasting the whole archive ([[rag]], [[chunking]]), and ordering them well ([[prompt]], [[context-engineering]]). It builds on [[language-model]], and leads to [[long-context]], [[memory]], [[chunking]] and [[prompt]].

?? Why might a very long chat make a model ignore your first instruction?
- The model gets bored.
- *Once the chat exceeds the window, early text is cut off, and even inside the window it may be given less weight.
- Instructions expire after one hour.
- The first instruction was in the wrong language.
>> Text outside the window is invisible, and text buried deep inside may be used poorly.

## 3
**A token budget.** A model has an 8,000-token window.

| Part | Tokens |
|---|---|
| System instructions | 500 |
| Document pasted in | 5,000 |
| Conversation so far | 1,500 |
| Left for the answer | 1,000 |
| **Total** | 8,000 |

If the document were 7,000 tokens, it would not fit; you would need to trim, summarise, or retrieve only the relevant parts.

**A chat gets more expensive each turn.** The model has no memory between turns, so the whole conversation is sent again every time. If each exchange (your message plus the reply) adds about 1,000 tokens, turn $k$ sends about $1{,}000k$ tokens. Over 10 turns the model processes $1{,}000 \times (1 + 2 + \dots + 10) = 55{,}000$ tokens, though only 10,000 are new. (Services reduce this with caching of repeated prefixes; see [[caching]].)

**Why long windows are costly.** Each token is compared with every earlier token, so the number of comparisons is $n^2$ for each attention head in each layer. At 8,000 tokens: $8{,}000^2 = 64$ million. At 128,000: $128{,}000^2 \approx 1.6 \times 10^{10}$, 256 times more for 16 times the length.

**The cache.** For a model like Llama 2 7B (32 layers, 4,096 numbers per layer for keys and the same for values, 2 bytes each), each token needs $2 \times 32 \times 4{,}096 \times 2 = 524{,}288$ bytes, half a megabyte. A 4,096-token context takes 2 GB; 100,000 tokens would take about 52 GB. Newer designs share keys and values between heads and shrink this a lot.

?? If each chat turn adds about 1,000 tokens, roughly how many tokens does the model process over 10 turns when the whole history is resent each time?
- 10,000
- *About 55,000
- 1,000
- 100,000
>> 1,000 × (1 + 2 + ... + 10) = 55,000.

## 4
```python
import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
def n_tokens(text): return len(enc.encode(text))

def fit(messages, limit=8000, reserve_output=1000):
    """Keep the system message and as many of the most recent turns as fit."""
    system, rest = messages[0], messages[1:]
    budget = limit - reserve_output - n_tokens(system["content"])
    kept = []
    for m in reversed(rest):                       # newest first
        cost = n_tokens(m["content"]) + 4          # a few tokens of formatting per message
        if cost > budget: break
        kept.append(m); budget -= cost
    return [system] + kept[::-1]
```

**Strategies when text will not fit.**

| Strategy | How it works | Weakness |
|---|---|---|
| Truncate | Drop the oldest turns | Loses early facts and instructions |
| Summarise | Replace old turns with a short summary | Details lost; summaries can be wrong |
| Retrieve | Search a store and insert only relevant passages ([[rag]]) | Retrieval can miss the right passage |
| Compress | Remove filler words or low-value sentences | Can change meaning |
| Offload | Keep notes in files or a database, read when needed ([[memory]]) | Needs a good lookup |

**Practical points.**

- **Count with the right tokeniser**. Different models count differently.
- **Reserve space for the answer**. Output tokens come out of the same window, or its own cap.
- **Place important text at the start or the end**. Models often use the middle of a long input less well.
- **Prompt caching**: many services price repeated prompt prefixes at a discount, so keep stable parts first ([[caching]]).
- **Measure**: test with your own documents. A model may advertise a million tokens and still miss facts at 200,000.

**Failure modes.** Silent truncation by a client library; instructions drowned by a huge pasted document; earlier tool results taking space long after they are useful; and cost surprises from long agent loops that keep resending everything ([[agent-context]]).

?? Why put the most important instruction at the start or end of a long prompt?
- Models cannot read the middle.
- *Models tend to use information in the middle of a long input less reliably than at the edges.
- The start is cheaper.
- It makes the answer shorter.
>> Studies of long inputs found stronger recall at the beginning and end.

## 5
**Long input, uneven use.** Liu and colleagues (2023, "Lost in the Middle") found that models answering from several retrieved passages did best when the relevant one was first or last, and worse when it was in the middle. Hsieh and colleagues (2024) built RULER, a set of tests richer than a single needle, including tracing chains and aggregating facts, and found that many models whose stated windows were long showed large drops well short of the advertised length.

**Stretching the window.** Chen and colleagues (2023) showed that a model trained on shorter text could be extended with a short fine-tune by squeezing the position numbers (position interpolation). Peng and colleagues (2023) refined this as YaRN. Dao and colleagues' FlashAttention (2022) and Liu and colleagues' Ring Attention (2023) cut the memory cost of long attention and let it be spread across many GPUs ([[flash-attention]], [[context-parallel]]). Alternatives to attention, such as the state-space model Mamba (Gu and Dao, 2023), process long inputs in linear time but may recall details less exactly ([[ssm]]).

**Window or memory?** Many practitioners argue that the future is not a bigger desk but a better filing system: retrieval, notes and agents that decide what to bring back. Others argue that very long windows simplify systems and allow reasoning over whole codebases or books.

**Open questions.**

- **Effective length**: how to make models use all of a long input, not just fit it.
- **Long outputs and long tasks**: coherence over very long generations and agent runs.
- **Evaluation**: tests that cannot be passed by simple lookup, and that match real work.
- **Cost**: making a million-token call as cheap as a short one.

Open: closing the gap between the length a model accepts and the length it uses well.

?? What did "Lost in the Middle" (Liu and colleagues, 2023) find?
- Models cannot read long inputs at all.
- *Accuracy was highest when the relevant passage was at the start or end of the input and lower when it was in the middle.
- Models always use the middle best.
- Longer inputs always improve answers.
>> Position within a long input affects how well it is used.

@@ positions
say: Attention alone ignores word order, so models add a position signal to each word vector, and the way that signal is built decides how well a model copes with long texts.
mixup: Position information is not added by the text itself. Without it, "dog bites man" and "man bites dog" look identical to attention, because it treats the tokens as an unordered set. The order has to be put back deliberately.
real: In 2021 Su and colleagues proposed rotary position embeddings (RoPE), which rotate each query and key vector by an angle that grows with the token's position. Attention scores then depend only on the distance between two tokens. Meta's Llama models (2023) used RoPE, and so do most open models since, including Llama 3, whose base frequency was raised to 500,000 to suit longer texts.

## 1
Take the words "dog", "bites" and "man" and shake them in a bag. Pull them out and you can't tell which was first. A sentence is not a bag of words. Order is part of the meaning: "dog bites man" and "man bites dog" are very different news.

The attention mechanism inside a language model has this very problem. It looks at all words together and compares them, but by itself it does not know which came first. It is like reading with the words printed on separate cards that were thrown on the table.

The fix is to number the cards. Each word gets a **position signal** mixed into its list of numbers, so the model knows "this is the first word, this is the second". Different designs number the cards in different ways, and the choice decides how well a model copes with a text longer than it ever practised on.

?? Why does attention need extra information about position?
- It cannot read words.
- *It compares all words at once and would otherwise treat the text as an unordered bag.
- It only works on numbers.
- Positions make words shorter.
>> Without position signals, reordering the words would give the same attention result.

## 2
**Positional encoding** gives a transformer a sense of word order. Without it, attention is blind to order: shuffle the input and each token still sees the same set of others ([[attention]]).

**The main designs.**

- **Absolute, fixed**: the original transformer added a pattern of sines and cosines of different frequencies to each word vector, one pattern per position.
- **Absolute, learned**: a table with one learned vector per position (as in GPT-2). It cannot go past its largest position.
- **Relative**: instead of "I am word 7", the model knows "that word is 3 places behind me". RoPE and ALiBi are of this kind.

**Where you meet it.** Every transformer language model uses one. Today most use RoPE, so the choice is part of why one model can read 8,000 tokens and another 1,000,000.

**Why it matters.** Position methods decide how far beyond its training length a model can read. A model trained on 4,000-token texts and then given 40,000 may fail badly unless the position method is adapted.

**What it is not.** It is not a count of characters or words you can see in the text. And it is not the only way a model learns order: in a decoder-only model the causal mask also lets the model infer some position information ([[causal-mask]]).

**How to think about it.** Position methods answer one question: how should "distance" be written into the numbers so that attention can use it? Relative methods make the answer a property of the pair of tokens, which is why they generalise better. This idea builds on [[attention]], which needs it, and leads to [[long-context]], because stretching a model's reach is mostly about stretching its position signal. It is also tied to [[context]], the length at which a model operates.

?? What advantage do relative position methods have over a table of learned absolute positions?
- They are always smaller.
- *They describe the distance between tokens, so they can be applied to lengths the table never covered.
- They remove the need for attention.
- They only work for numbers.
>> A relation like "three words back" makes sense at any position.

## 3
**Sinusoidal positions by hand.** With 4 numbers per vector ($d = 4$), position $p$ gets

$$PE(p) = \big(\sin p,\ \cos p,\ \sin(p/100),\ \cos(p/100)\big).$$

The first pair turns fast (a full circle every 6.28 positions), the second pair slowly (once every 628), like the second hand and the minute hand of a clock.

| Position | $\sin p$ | $\cos p$ | $\sin(p/100)$ | $\cos(p/100)$ |
|---|---|---|---|---|
| 0 | 0.000 | 1.000 | 0.000 | 1.000 |
| 1 | 0.841 | 0.540 | 0.010 | 1.000 |
| 2 | 0.909 | −0.416 | 0.020 | 1.000 |

Each position gets a different pattern, and these numbers are simply added to the word's vector.

**RoPE by hand.** Take one pair of numbers as a point in a plane, and rotate it by an angle proportional to the position. Let the angle per position be $30°$, and let the query and key both start at $(1, 0)$.

- A query at position 5 is rotated by $150°$: $(\cos 150°, \sin 150°) = (-0.866, 0.5)$.
- A key at position 3 is rotated by $90°$: $(0, 1)$.
- Their dot product is $(-0.866)(0) + (0.5)(1) = 0.5$, which equals $\cos 60°$, the cosine of the gap in rotation, $(5 - 3) \times 30°$.

Now move both tokens forward by 2, to positions 7 and 5. The query is at $210°$, $(-0.866, -0.5)$, the key at $150°$, $(-0.866, 0.5)$. The dot product is $0.75 - 0.25 = 0.5$. The same. **The score depends only on the distance between the tokens, not on where they sit.**

?? In the RoPE example, why does the dot product stay 0.5 when both tokens move forward by 2 positions?
- Because the numbers are rounded.
- *The score depends on the difference between the two rotation angles, which is unchanged.
- Because the key is zero.
- Because RoPE ignores position.
>> The rotation difference is $(m - n) \times 30°$ in both cases.

## 4
```python
import torch

def sinusoidal(n, d):
    pos = torch.arange(n)[:, None]
    i = torch.arange(0, d, 2)[None, :]
    ang = pos / (10000 ** (i / d))
    pe = torch.zeros(n, d)
    pe[:, 0::2], pe[:, 1::2] = ang.sin(), ang.cos()
    return pe

def rope(x, base=10000.0):
    """x: (n, d) queries or keys. Rotate pairs of numbers by position-dependent angles."""
    n, d = x.shape
    half = d // 2
    freqs = base ** (-torch.arange(half) / half)           # fast to slow rotation speeds
    ang = torch.arange(n)[:, None] * freqs[None, :]        # (n, half)
    cos, sin = ang.cos(), ang.sin()
    x1, x2 = x[:, :half], x[:, half:]
    return torch.cat([x1 * cos - x2 * sin, x1 * sin + x2 * cos], dim=-1)
```

Apply `rope` to the queries and keys before the dot product, not to the values.

**Comparing the options.**

| Method | How | Notes |
|---|---|---|
| Sinusoidal (Vaswani and colleagues, 2017) | Add fixed sine and cosine patterns | No parameters; extrapolates only weakly in practice |
| Learned absolute (GPT-2) | A table of vectors | Hard limit at the table size |
| Relative bias (T5) | Learned bias per distance bucket | Added to attention scores |
| RoPE (Su and colleagues, 2021) | Rotate queries and keys | Most common now; works well with scaling tricks |
| ALiBi (Press and colleagues, 2022) | Subtract a penalty proportional to distance, with a different slope per head | Simple; extrapolates modestly beyond training length |

**Stretching RoPE to longer texts.**

- **Position interpolation** (Chen and colleagues, 2023): divide the positions by a factor so a long text fits within the range of positions seen in training, then fine-tune briefly.
- **Raise the base** (as in Llama 3's 500,000): slows the rotations so far-apart tokens stay distinguishable.
- **YaRN** (Peng and colleagues, 2023): scale different frequencies differently, and adjust the attention temperature.

**Failure modes.** Quality dropping sharply past the trained length; losing precision for positions far apart in half-precision arithmetic; and mismatched settings between the trained model and the serving engine (a wrong base or scaling factor gives garbage, silently).

?? Where in attention is RoPE applied?
- To the values only.
- *To the queries and keys, before their dot product.
- To the output logits.
- To the token ids.
>> Rotating queries and keys makes their dot product depend on relative position.

## 5
**Where the ideas came from.** Vaswani and colleagues (2017) used sinusoids and hoped they would let models generalise to longer texts. Shaw and colleagues (2018) introduced relative positions in attention. Su and colleagues (2021) introduced RoPE, which combines absolute rotations to yield relative dependence. Press and colleagues (2022) showed with ALiBi that a model could be trained on short texts and then work on longer ones by using a simple distance penalty.

**Extending reach.** Chen and colleagues (2023) and Peng and colleagues (2023) extended RoPE models to many times their trained length with a little extra training; the techniques are standard in releases with long windows ([[long-context]]).

**Is it needed at all?** Haviv and colleagues (2022) found that decoder-only models trained with no position signal still learn about position, because the causal mask leaks it. Kazemnejad and colleagues (2023) found that such "NoPE" models could generalise to longer lengths better than several standard methods on some tasks, though results at larger scale and on real language are less clear.

**Open questions.**

- **Length generalisation**: why models fail past their training length, and whether a position method alone can fix it.
- **Precision at distance**: telling apart tokens a million places away.
- **Beyond text**: position for images, video and graphs, where order is two- or three-dimensional ([[vit]]).
- **Mixing designs**: hybrids that use some layers without position and some with.

Open: what position information a model truly needs, and how to give it an understanding of order that holds at any length.

?? What did Haviv and colleagues (2022) find about transformers with no explicit position signal?
- They cannot be trained.
- *Decoder-only models still learn position information, because the causal mask reveals it.
- They are always better.
- They work only on short texts.
>> Causal masking lets each token count how many tokens came before it, so order leaks in.

@@ moe
say: A mixture-of-experts layer holds many specialist sub-networks and a router that sends each token to only a few of them, so a model can have huge capacity at a modest cost per token.
mixup: The "experts" are not specialists in subjects like law or biology that you could point to. They are parts of a layer that the router learns to use, and in studies they tend to specialise by things like syntax or token type more than by topic.
real: In December 2023 Mistral AI released Mixtral 8x7B, a model in which each layer holds 8 feed-forward experts and each token uses 2 of them. It has about 46.7 billion parameters in total but uses only about 12.9 billion for any one token, so each token costs about as much as in a 13-billion-parameter model. The company reported that it matched or beat Llama 2 70B on most of the benchmarks it tried.

## 1
Imagine a hospital. It would be absurd to ask every doctor to look at every patient. Instead, a triage nurse at the door looks at each patient and sends them to the two or three specialists who suit them. The hospital has an enormous amount of skill, but each patient uses only a small part of it.

A **mixture-of-experts** model works like that. Inside it, where an ordinary model has one big processing block, there are many smaller blocks, the experts. A little network called the **router** looks at each word piece (token) and picks which few experts should handle it. The others sit idle for that token.

The result is a model that knows a lot, because it has many experts, yet is fast, because each token wakes up only a few.

?? What does the router do?
- It stores the training data.
- *It chooses, for each token, which few experts will process it.
- It translates the text.
- It decides how many layers the model has.
>> The router gives the model large total capacity while each token uses only a small part.

## 2
A **mixture of experts (MoE)** layer replaces the single feed-forward block of a transformer layer with many parallel feed-forward blocks, the **experts**, plus a small **router** that chooses a few of them for each token ([[ffn]], [[transformer]]). The attention part stays shared by all tokens.

**Dense versus sparse.** An ordinary ("dense") model uses all its parameters for every token. An MoE model is **sparse**: of its total parameters, only the *active* ones, the shared parts plus the chosen experts, do any work for a token. This breaks the usual link between model size and cost.

**Where you meet it.** Many frontier and open models, such as Mixtral and DeepSeek, route each token to a few experts, which lets models grow huge while keeping each answer cheap.

**What it is not.**

- Not several separate models whose answers are voted on ([[ensembles]]). The experts are inside one network and trained together.
- Not free: all experts must sit in memory even though each token uses a few, so memory needs follow the total size ([[expert-parallel]]).
- Not topic specialists: experts tend to pick up patterns in syntax and token types.

**How to think about it.** Parameters hold knowledge; compute is the cost of using them. MoE lets you buy more knowledge without buying proportionally more compute per token. The price is more memory, more communication between chips, and harder training. It builds on [[ffn]], the block it multiplies, and leads to [[expert-parallel]], where experts are spread across GPUs. See also [[transformer]] for the layer it sits in and [[scaling]] for why capacity matters.

?? Why does a mixture-of-experts model still need lots of memory?
- Each expert is large.
- *All the experts must be kept ready, even though each token uses only a few of them.
- The router stores every token.
- Experts cannot be on a GPU.
>> Compute follows the active parameters, but memory follows the total.

## 3
**Routing by hand.** Four experts. For one token, the router outputs scores: $2.0,\ 1.0,\ 0.5,\ -1.0$. Pick the top 2 (experts 1 and 2 with scores 2.0 and 1.0). Turn just those two into weights with softmax:

$$e^{2.0} = 7.39,\quad e^{1.0} = 2.72,\quad \text{sum} = 10.11,\quad \text{weights} = 0.73,\ 0.27.$$

The layer's output for the token is $0.73 \times \text{expert}_1(x) + 0.27 \times \text{expert}_2(x)$. Experts 3 and 4 do no work for this token.

**Parameter count, using Mixtral 8x7B's published sizes.** Hidden size 4,096, expert hidden size 14,336, 32 layers, 8 experts, and gated feed-forward blocks with three weight matrices.

- One expert: $3 \times 4{,}096 \times 14{,}336 \approx 176$ million.
- All 8 experts in all 32 layers: $176\text{M} \times 8 \times 32 \approx 45.1$ billion.
- Attention (with grouped keys and values) in all layers: about 1.34 billion. Embeddings and output: about 0.26 billion.
- **Total**: about 46.7 billion.
- **Active per token** (2 experts): $176\text{M} \times 2 \times 32 \approx 11.3$ billion, plus 1.6 billion shared, about **12.9 billion**.

So the model stores 46.7 billion parameters but each token costs about as much as a 13-billion-parameter dense model. A balancing term in the training loss keeps the router from sending everything to the same favourite expert.

?? In the Mixtral example, why do only about 12.9 billion of the 46.7 billion parameters work on a given token?
- The rest are switched off permanently.
- *Each token uses the shared parts plus only 2 of the 8 experts in each layer.
- The rest hold the vocabulary.
- Only the first layer is used.
>> Sparse routing activates a small fraction of the experts.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class MoE(nn.Module):
    def __init__(self, d, hidden, n_experts=8, k=2):
        super().__init__()
        self.k = k
        self.router = nn.Linear(d, n_experts, bias=False)
        self.experts = nn.ModuleList(
            nn.Sequential(nn.Linear(d, hidden), nn.GELU(), nn.Linear(hidden, d))
            for _ in range(n_experts))
    def forward(self, x):                                   # x: (tokens, d)
        scores = self.router(x)
        top_w, top_i = scores.topk(self.k, dim=-1)          # choose k experts per token
        top_w = F.softmax(top_w, dim=-1)                    # weights over the chosen ones
        out = torch.zeros_like(x)
        for e, expert in enumerate(self.experts):
            token_idx, slot = (top_i == e).nonzero(as_tuple=True)
            if token_idx.numel():
                out[token_idx] += top_w[token_idx, slot, None] * expert(x[token_idx])
        # load-balancing loss (Switch Transformer style)
        frac = F.one_hot(top_i[:, 0], scores.shape[-1]).float().mean(0)   # share of tokens per expert
        prob = F.softmax(scores, -1).mean(0)                              # mean router probability
        self.aux_loss = scores.shape[-1] * (frac * prob).sum()
        return out
```

**Design choices.**

| Choice | Typical settings |
|---|---|
| Experts per layer | 8 (Mixtral); 64 to 256 or more with smaller, finer experts (DeepSeek) |
| Experts per token | 1 (Switch Transformer), 2 (Mixtral), 6 to 8 (DeepSeek) |
| Shared experts | A few always-on experts hold common knowledge, so routed ones can specialise |
| Balancing | Auxiliary loss, or bias adjustments (DeepSeek-V3 uses a bias method instead of an extra loss) |
| Capacity limit | Cap tokens per expert; drop or reroute the overflow |

**Serving and training costs.**

- **Memory**: full model weights must be loaded: 46.7 billion parameters at 2 bytes is about 93 GB for Mixtral.
- **Communication**: with experts on different GPUs, tokens must travel to their experts and back, in an all-to-all exchange ([[expert-parallel]], [[interconnects]]).
- **Batching helps**: with many requests at once, every expert gets work. At batch size 1, you still load the chosen experts' weights.

**Failure modes.** Router collapse (a few experts get all the tokens); unstable training, because small score changes flip discrete choices; uneven load that leaves GPUs idle; and fine-tuning that is harder than for dense models.

?? What does the load-balancing loss prevent?
- Too many layers.
- *The router sending most tokens to a few favourite experts while the rest go unused.
- Tokens being too long.
- Overfitting to the vocabulary.
>> Without it, some experts get all the training and the capacity is wasted.

## 5
**History.** Jacobs and colleagues (1991) proposed mixtures of experts as a way to divide a task among networks. Shazeer and colleagues (2017) made it practical at scale with a sparsely-gated layer between LSTM layers, reaching models with up to 137 billion parameters. GShard (Lepikhin and colleagues, 2020) and the Switch Transformer (Fedus, Zoph and Shazeer, 2021, with one expert per token and over a trillion parameters) brought it to transformers. Mixtral (Jiang and colleagues, 2024) and DeepSeek-V3 (2024), with 671 billion parameters of which about 37 billion are active per token, showed how strong the approach is in open models. DeepSeekMoE (Dai and colleagues, 2024) argued for many small experts plus shared experts.

**What do experts learn?** The Mixtral authors looked at routing and found little sign of topic specialisation; routing depended more on syntax and position, with neighbouring tokens often sent to the same expert.

**Open questions.**

- **Specialisation**: how to get experts that are truly different, and what they are good for.
- **Routing**: learned routing is discrete and noisy; alternatives such as letting each expert choose its tokens (Zhou and colleagues, 2022) shift the problem.
- **Scaling laws**: how to choose the number and size of experts for a given budget.
- **Serving**: efficient inference when memory is the limit, and how to keep GPUs busy.
- **Fine-tuning and merging** experts without losing quality.

Open: whether sparse models will remain the way to scale, or become one tool among several.

?? What did the Mixtral authors observe about how tokens are routed?
- Experts clearly specialise by subject, such as law or biology.
- *Routing showed little topic specialisation and depended more on syntax and position.
- Every token used every expert.
- Routing was random.
>> Experts are not subject specialists in the human sense.

@@ multimodal
say: A multimodal model turns images, sound and video into tokens too, so one model can work across text and the senses together.
mixup: A model that "sees" does not look at a picture the way you do. It cuts the image into patches, turns each into a list of numbers and reads them alongside the words. It can describe a picture well and still miss things a person finds obvious, like counting objects.
real: In 2023 Liu and colleagues released LLaVA, which joined a pretrained image encoder from CLIP to a language model through a small connecting layer and trained it on image conversations written with the help of GPT-4. Its improved version, LLaVA-1.5, was trained in about a day on one machine with eight GPUs, and was competitive with much larger systems on a range of image-question benchmarks, showing that the idea needs modest resources.

## 1
Think of a translator who speaks several languages. A French sentence and an English one that mean the same thing end up in her head as the same idea. She can read one and speak the other.

A **multimodal** model is like a translator between the senses. It has a way to turn a photograph, a spoken sentence or a few seconds of video into the same kind of thing it already works with for text: a row of small pieces, each a list of numbers. Once everything is a row of pieces, one model can read them all together.

That is how you can show a chatbot a photo of a broken tap and ask what to do, or talk to it and hear it answer. The model does not have eyes or ears. It has converters that turn light and sound into the numbers it reads.

?? What makes it possible for one model to handle images and text together?
- Images are secretly text.
- *Images are cut into pieces and turned into the same kind of number lists as words, so one model can read both.
- The model uses a camera.
- Each image has a caption written by hand.
>> Once everything becomes a sequence of vectors, the same transformer can process it.

## 2
A **multimodal model** takes input in more than one form, such as text, images, audio and video, and sometimes produces more than one form. The usual recipe: an *encoder* for each kind of input turns it into a sequence of vectors, those vectors are placed in the same [[transformer]] as the text tokens, and the model learns to relate them ([[embedding]]).

**The pieces.**

- **Images**: cut into small square patches, each patch turned into a vector, as in a vision transformer ([[vit]], [[vision]]).
- **Sound**: the waveform is turned into a picture of its frequencies over time, and cut into short slices; or it is converted into discrete codes by a neural audio codec ([[speech]]).
- **Video**: a series of frames, usually sampled sparsely, each treated as an image, plus time.
- **Connecting**: an alignment step, often trained on pairs of images and captions, so that a picture of a dog and the word "dog" land in the same neighbourhood ([[clip]]).
- **Making pictures**: when a model produces images, that part is often handed to a diffusion model ([[diffusion]], [[text-to-image]]).

**Where you meet it.** Chatbots that read images, hear speech and talk back. Document readers that understand scans and tables ([[doc-parsing]]), and agents that use screens ([[computer-use]]).

**What it is not.** It is not a pipeline in which one model describes the picture and a second reads the description, though that is how many early systems worked. And it does not mean the model understands images as people do.

**How to think about it.** Everything becomes a sequence of vectors in a shared space. The transformer's attention does not care where a vector came from. This builds on [[transformer]], [[vision]], [[embedding]], [[clip]] and [[diffusion]], and it leads to [[computer-use]] and [[doc-parsing]].

?? What does a "shared embedding space" mean for a multimodal model?
- All images are the same size.
- *Pictures, sounds and words are mapped to vectors in one space, so related things are close whatever their form.
- The model stores everything in one file.
- Images are translated into French.
>> A photo of a dog and the word "dog" end up near each other.

## 3
**How many tokens is a picture?** A 224 by 224 pixel image cut into 16 by 16 patches gives $224/16 = 14$ patches per side, so $14 \times 14 = 196$ patches. Each patch becomes one vector, so the image costs 196 tokens (plus one summary token in some designs). A larger image costs more: at 1,024 by 1,024 with 14-pixel patches, about $73 \times 73 = 5{,}329$ tokens. That is why image size is a real cost.

**How many tokens is sound?** Whisper-style models turn 30 seconds of audio into 1,500 positions, so about 50 per second. One minute is about 3,000 tokens.

**Video adds up.** At 1 frame per second with 256 tokens per frame, one minute is $60 \times 256 = 15{,}360$ tokens. An hour would be about 920,000, which is why very long videos need long contexts or smart sampling ([[context]]).

**Connecting an image to a language model, step by step.**

1. The image encoder produces, say, 576 vectors of size 1,024.
2. A small projection layer maps each to the size the language model uses, say 4,096, so they look like word vectors.
3. These 576 vectors are placed in the text sequence where the image belongs: [question start] [576 image vectors] [question text].
4. The language model reads all of them and writes the answer as normal text.

**Training in two stages.** First teach the projection to match images with captions (the language model is frozen). Then fine-tune on image conversations and questions, updating the model too.

?? How many tokens does a 224 by 224 image take with 16 by 16 patches?
- 16
- *196
- 224
- 50,176
>> (224 / 16)² = 14² = 196 patches, and each patch is one token.

## 4
```python
import torch, torch.nn as nn

class TinyVLM(nn.Module):
    """Image encoder + projector + language model, LLaVA style."""
    def __init__(self, vision_encoder, lm, d_vision=1024, d_lm=4096):
        super().__init__()
        self.vision, self.lm = vision_encoder, lm
        self.proj = nn.Sequential(nn.Linear(d_vision, d_lm), nn.GELU(), nn.Linear(d_lm, d_lm))
    def forward(self, image, prompt_ids, labels=None):
        with torch.no_grad():
            patches = self.vision(image)                          # (B, n_patches, d_vision)
        img_tok = self.proj(patches)                              # (B, n_patches, d_lm)
        txt_tok = self.lm.get_input_embeddings()(prompt_ids)      # (B, n_text, d_lm)
        x = torch.cat([img_tok, txt_tok], dim=1)                  # image first, then the question
        return self.lm(inputs_embeds=x, labels=labels)
```

**Design families.**

| Design | Idea | Example |
|---|---|---|
| Frozen encoder + projector | Connect existing vision and language models with a small trained bridge | LLaVA |
| Cross-attention layers | Insert layers where text attends to image features | Flamingo (Alayrac and colleagues, 2022) |
| Native / early fusion | Train one model on interleaved text, image and audio tokens from the start | Gemini, GPT-4o, Chameleon |

**Practical points.**

- **Resolution vs cost**: more patches see detail (small text, charts) but use many tokens. Some systems tile large images.
- **Data**: pairs of images and text; interleaved web documents; synthetic conversations; for speech, hundreds of thousands of hours (Whisper used 680,000 hours).
- **Evaluation**: benchmarks for visual question answering, charts, documents and maths with diagrams; always test on your own images.
- **Output**: to produce images or speech, the model can emit special tokens, or call a separate generator.

**Failure modes.** Counting and spatial relations ("left of"); reading small or rotated text; **hallucinating** objects that are not in the picture; ignoring the image and answering from text alone; and sensitivity to image resolution and compression ([[hallucination]]).

?? Why does a vision-language model need a projection layer between the image encoder and the language model?
- To make the picture black and white.
- *To map image vectors to the size and style of vectors the language model expects as inputs.
- To store the picture.
- To translate the question.
>> The language model expects vectors of its own width, so the bridge converts image features to match.

## 5
**Aligning the senses.** Radford and colleagues (2021) trained CLIP on 400 million image-text pairs and showed that matching pictures with captions yields a powerful shared space ([[clip]]). Alayrac and colleagues (2022) built Flamingo, which connected a frozen vision encoder to a frozen language model with cross-attention and could learn new visual tasks from a few examples in the prompt. Liu and colleagues (2023) showed with LLaVA that a simple projector plus well-made instruction data was enough for a capable system.

**Beyond vision.** Radford and colleagues (2022) trained Whisper on 680,000 hours of labelled audio for speech recognition. Chameleon (Chameleon Team, 2024) trained one model on interleaved images and text turned entirely into discrete tokens, an "early fusion" design. GPT-4o (2024) was described by OpenAI as trained end to end across text, vision and audio, which allows speech responses without separate steps.

**What remains hard.**

- **Grounding and counting**: models still fail on tasks that a young child finds easy, such as counting objects or judging spatial arrangement.
- **Hallucination**: describing things that are not present.
- **Video and long inputs**: understanding events over time without an impossible token bill.
- **Unified generation**: producing text, images and sound from one model, as against calling separate generators.
- **Actions**: extending the same recipe to robot control and screen use, where a model must act on what it sees ([[robotics]], [[computer-use]]).

Open: whether one model trained on every sense from the start will beat stitched-together systems, and whether it will develop a more grounded understanding of the world.

?? What did Flamingo (Alayrac and colleagues, 2022) show?
- That images must be converted to text first.
- *That a frozen vision encoder and a frozen language model, joined by cross-attention, could learn new visual tasks from a few examples in the prompt.
- That audio is easier than images.
- That models cannot use examples.
>> It brought few-shot prompting to images and text together.

@@ sampling
say: To write, a language model picks one token from its probabilities, and settings such as temperature decide how adventurous that pick is.
mixup: Temperature is not a "creativity" or "truthfulness" dial. Turning it down makes output more predictable and repetitive, not more correct, and a model at temperature zero can still be confidently wrong.
real: In 2019 Holtzman and colleagues (published at ICLR in 2020) showed that the text people write is not the text a model finds most probable. Picking the single most likely word each time, or searching for the most probable whole sentence, produced bland and repetitive text, while pure random sampling drifted into nonsense. Their remedy, nucleus (top-p) sampling, picks only from the smallest set of words whose probabilities add up to a chosen amount, and became a standard setting in language model services.

## 1
You are about to say the next word of a story, and in your head the possibilities have chances: "the" is very likely, "a" is fairly likely, "purple" is possible but strange. You can be careful and always say the likeliest word. You will be right a lot, and very boring. You could roll a weighted die and let chance pick, so that unlikely words get a turn now and then. The story becomes more surprising, and sometimes absurd.

A language model faces exactly this choice at every word. It produces a list of chances; then something must **pick**. That pick is called **sampling**.

**Temperature** is a knob on the die. Turn it low and the die is heavily loaded towards the favourite, so the writing is safe and repeats itself. Turn it high and the die evens out, so the writing is varied and risks going off the rails. Most chat services use a middle setting.

?? What does a low temperature do to a model's writing?
- Makes it more creative.
- *Makes it more predictable and repetitive, by favouring the likeliest words.
- Makes it faster.
- Makes it speak another language.
>> Lower temperature sharpens the chances so the favourite wins more often.

## 2
**Sampling** is the step that turns a model's probabilities for the next token into one chosen token. The model gives a score to every token in its vocabulary; [[softmax]] turns the scores into probabilities; sampling picks one ([[next-token]]).

**The common methods.**

- **Greedy**: always take the most likely token. Deterministic in principle, but often dull and prone to loops.
- **Temperature**: divide the scores by $T$ before softmax. $T < 1$ sharpens, $T > 1$ flattens. As $T$ approaches 0 it becomes greedy.
- **Top-k**: keep only the $k$ most likely tokens, then pick among them.
- **Top-p (nucleus)**: keep the smallest group of tokens whose probabilities add up to $p$ ([[top-p]]).
- **Min-p**: drop tokens whose probability is less than some fraction of the top token's.
- **Beam search**: instead of a single pick, track several of the most probable whole sequences ([[beam-search]]).

**Where you meet it.** Temperature and top-p settings in chat apps and APIs decide how varied a chatbot's answers are. Code tools run cool; story tools run warmer.

**What it is not.** It does not change what the model knows. A higher temperature makes unlikely answers likelier, including wrong ones, so it can increase [[hallucination]]. And a low temperature does not make the model accurate.

**How to think about it.** The model supplies a distribution; sampling is a policy for using it. Different tasks need different policies: one right answer (use low temperature or greedy) versus many good answers (sample more freely). It builds on [[next-token]], which supplies the probabilities, and on [[softmax]], where temperature acts. It leads to [[reasoning]] (which samples long chains of thought), [[speculative]] decoding and [[streaming]] replies, and tools such as [[watermarking]], which nudge the sampling step.

?? Which setting changes the probabilities themselves before a token is chosen?
- Top-k.
- *Temperature.
- Stop sequence.
- Max tokens.
>> Temperature rescales the scores before softmax; top-k and top-p only cut the list.

## 3
**Worked example.** Suppose the model's scores for three candidate next tokens are $2,\ 1,\ 0$.

**Temperature 1.** $e^2 = 7.39$, $e^1 = 2.72$, $e^0 = 1$. Sum $= 11.11$. Probabilities: $0.665,\ 0.245,\ 0.090$.

**Temperature 0.5** (divide scores by 0.5, giving $4, 2, 0$): $e^4 = 54.6$, $e^2 = 7.39$, $e^0 = 1$. Sum $= 62.99$. Probabilities: $0.867,\ 0.117,\ 0.016$.

**Temperature 2** (scores become $1, 0.5, 0$): $e^1 = 2.72$, $e^{0.5} = 1.65$, $1$. Sum $= 5.37$. Probabilities: $0.506,\ 0.307,\ 0.186$.

| Temperature | Token 1 | Token 2 | Token 3 |
|---|---|---|---|
| 0.5 | 0.867 | 0.117 | 0.016 |
| 1 | 0.665 | 0.245 | 0.090 |
| 2 | 0.506 | 0.307 | 0.186 |

**Top-p of 0.9 at temperature 1.** Sort and add up: $0.665$, then $0.665 + 0.245 = 0.910$. That already passes 0.9, so keep the first two tokens and drop the third. Rescale the two to add to 1: $0.665 / 0.910 = 0.73$ and $0.245 / 0.910 = 0.27$.

**Top-k of 2** gives the same result here. The difference: top-k always keeps a fixed number, even when the model is very sure (and one token would do) or very unsure (and 20 would be reasonable). Top-p adapts: a confident model might keep one token, an unsure one many.

**Min-p of 0.1.** The cut-off is $0.1 \times 0.665 = 0.0665$, so a token with probability $0.090$ stays.

?? At temperature 1 the probabilities are 0.665, 0.245 and 0.090. With top-p of 0.9, which tokens remain?
- Only the first.
- *The first two, rescaled to about 0.73 and 0.27.
- All three.
- Only the last two.
>> 0.665 + 0.245 = 0.91 reaches 0.9, so the third is cut.

## 4
```python
import numpy as np

def sample(logits, T=0.8, top_k=0, top_p=1.0, min_p=0.0, rng=np.random.default_rng()):
    if T == 0:
        return int(np.argmax(logits))                     # greedy
    z = logits / T
    z = z - z.max()                                       # stability
    p = np.exp(z); p /= p.sum()
    order = np.argsort(-p); sp = p[order]
    keep = np.ones_like(sp, dtype=bool)
    if top_k:  keep[top_k:] = False
    if top_p < 1: keep &= (np.cumsum(sp) - sp) < top_p    # always keeps the first token
    if min_p:  keep &= sp >= min_p * sp[0]
    sp = np.where(keep, sp, 0.0); sp /= sp.sum()
    return int(order[rng.choice(len(sp), p=sp)])
```

**Typical settings.** For code, extraction and factual questions: temperature 0 to 0.3. For general chat: 0.6 to 0.8 with top-p 0.9 to 0.95. For brainstorming and fiction: 0.9 to 1.2. Change one of temperature and top-p at a time, since both reshape the same distribution.

**Related controls.**

- **Repetition and frequency penalties** lower the scores of tokens already used.
- **Stop sequences and max tokens** end the generation.
- **Constrained decoding** sets the probability of invalid tokens to zero, so output must match a grammar or JSON schema ([[structured-output]]).
- **Logit bias** raises or lowers specific tokens.
- **Seeds**: some services accept one to make sampling repeatable.

**Gotchas.**

- **Temperature 0 is not always deterministic**: floating-point differences and batching can change which token is on top ([[determinism]]).
- **Low temperature loops**: greedy decoding can get stuck repeating.
- **Truncation hides errors**: if you only look at the top choice, you may not notice the model was unsure. Request log-probabilities to see the confidence ([[calibration]]).
- **Samples differ**: ask a question five times and compare; disagreement is a warning sign.

?? You want a model to give short, consistent answers to a factual lookup. Which setting is the best starting point?
- Temperature 1.5.
- *A low temperature, near 0.
- A high top-k.
- A long stop sequence.
>> A sharper distribution favours the most likely answer each time.

## 5
**Why not just take the likeliest word?** Holtzman and colleagues (2020) showed that human writing is full of lower-probability words, and that maximising probability leads to dull, looping text. They introduced nucleus sampling. Fan, Lewis and Dauphin (2018) had introduced top-k for story generation. Meister, Pimentel, Wiher and Cotterell (2023) proposed typical sampling, which picks tokens whose surprise is close to the average expected surprise. Nguyen and colleagues (2024) proposed min-p, which scales the cut-off with the model's confidence. Basu and colleagues (2021) proposed Mirostat, which adjusts the sampling to hold surprise near a target.

**Sampling as a tool.** Self-consistency (Wang and colleagues, 2023) samples many reasoning chains and takes the most common answer, which improves accuracy on maths questions ([[reasoning]]). Leviathan, Kalman and Matias (2023) used a small model's guesses to speed up a large model's sampling without changing its output distribution ([[speculative]]). Kirchenbauer and colleagues (2023) showed how to hide a statistical watermark in the choice of tokens ([[watermarking]]). Willard and Louf (2023) showed how to make the model follow a grammar exactly by masking tokens at each step.

**Does temperature matter?** Renze and Guven (2024) tested temperatures from 0 to 1.0 on problem-solving questions and found no significant effect of temperature in that range on accuracy. Peeperkorn and colleagues (2024) found that temperature is only weakly related to how novel a model's stories are, and more strongly to how incoherent they become.

**Open questions.**

- **Quality at no extra cost**: better samplers that improve output without retraining.
- **Diversity**: how to get varied, good answers rather than variations of one.
- **Reasoning models**: how sampling interacts with long chains of thought, where early slips can cascade.
- **Calibration**: how to make the probabilities a sampler uses a faithful guide to what is likely to be true ([[calibration]]).

Open: whether sampling should be a fixed recipe or something a model learns to control for itself.

?? What does self-consistency (Wang and colleagues, 2023) do?
- Sets temperature to zero.
- *Samples many reasoning chains and chooses the most common final answer.
- Removes the softmax.
- Trains the model on its own mistakes.
>> Independent samples tend to agree on right answers more than on wrong ones.

@@ perplexity
say: Perplexity says how many options the model is effectively torn between at each word, so a lower number means it is less surprised by real text.
mixup: Perplexity is not a score for how good or truthful a model is. It only measures how well the model predicts text, and it cannot be compared between models that use different tokenisers, because they count different pieces.
real: Perplexity was introduced to speech recognition in 1977 by Jelinek, Mercer, Bahl and Baker at IBM, as a way to measure how difficult a speech recognition task is, based on how well a language model can predict the next word. It has been the standard score for language models ever since, and papers still report it on test sets such as WikiText.

## 1
Imagine a game show. A presenter reads the start of a sentence and you must guess the next word. If the sentence is "Happy birthday to ...", you are almost sure. If it is "She opened the door and saw ...", you could name a hundred things.

Your **perplexity** is the number of options you feel torn between. If you are sure, it is about 1. If you would be equally happy with any of ten words, it is about 10.

We can ask the same of a language model. Show it real text, one word at a time, and measure how surprised it is by each real next word. Average the surprise and turn it into "how many choices is it effectively juggling?". A model that has learned English well is surprised less often and has a **low perplexity**, a bit like a well-read player who guesses well.

?? A model has a perplexity of 10 on some text. What does that mean roughly?
- It got 10% of the words right.
- *At each word it is about as uncertain as if it were choosing among 10 equally likely options.
- It read 10 words.
- It made 10 mistakes.
>> Perplexity is the effective number of equally likely choices.

## 2
**Perplexity** is a measure of how well a language model predicts a piece of text it has not trained on. It is the exponential of the average surprise: how unlikely the model found each real next token, averaged and turned into a count of "effective choices" ([[surprise]], [[next-token]]).

$$\text{PPL} = \exp\!\Big(-\tfrac{1}{N}\sum_{i=1}^{N} \ln p(x_i \mid x_{<i})\Big)$$

**How to read it.**

- **1**: the model is certain and always right.
- **A vocabulary size $V$**: the model knows nothing and spreads probability evenly, so it is as bad as guessing.
- **In between**: lower is better. Good modern models can be below 10 on web text.

**Where you meet it.** Labs track perplexity during training to see how well a model predicts text; it falls as a model learns ([[loss]], [[scaling]]). Researchers use it to compare architectures and data. Filtering pipelines use a small model's perplexity to find odd text ([[data-filtering]]).

**What it is not.**

- Not accuracy. Perplexity says nothing about whether the model's answers are true.
- Not comparable across tokenisers, because a model that cuts text into smaller pieces has more, easier predictions.
- Not a measure of usefulness: it predicts real-world usefulness only roughly, which is why other evaluations matter ([[evals]], [[benchmarks]]).

**How to think about it.** Perplexity is the same quantity as the training loss, in a friendlier form. The loss is the average surprise in nats or bits; perplexity raises it into a count of options. It turns "average surprise" into something you can picture. It builds on [[surprise]], which defines the averaged quantity, and on [[next-token]], the prediction being scored. It is closely tied to [[cross-entropy]] and to compression ([[bits]]).

?? What is the perplexity of a model that always gives each of 50,000 tokens the same probability?
- 1
- 2
- *50,000
- 0
>> It is torn between all 50,000 equally, so its perplexity equals the vocabulary size.

## 3
**Worked example.** A model reads four words of a test sentence. The probabilities it had given to the actual next word each time were $0.5,\ 0.25,\ 0.1,\ 0.4$.

| Word | Probability | $-\ln p$ (surprise in nats) |
|---|---|---|
| 1 | 0.5 | 0.693 |
| 2 | 0.25 | 1.386 |
| 3 | 0.1 | 2.303 |
| 4 | 0.4 | 0.916 |

Average surprise: $(0.693 + 1.386 + 2.303 + 0.916)/4 = 5.298/4 = 1.325$ nats. Perplexity: $e^{1.325} \approx 3.76$.

**A second way to see it.** Take $1/p$ for each word: $2,\ 4,\ 10,\ 2.5$. The geometric mean (multiply and take the fourth root) is $(2 \times 4 \times 10 \times 2.5)^{1/4} = 200^{1/4} = 3.76$. Perplexity is the typical "one in so many" of the model's guesses.

**In bits.** If surprise is measured in bits, perplexity is $2^{H}$. An average of 2 bits per token gives $2^2 = 4$ options.

**Why tokenisers break comparison.** Suppose model A uses 1,000 tokens for a text and has an average loss of 2.0 nats per token; model B uses 1,400 tokens for the same text with an average loss of 1.5 nats. Their perplexities are $e^{2.0} = 7.4$ and $e^{1.5} = 4.5$. B looks much better, but total surprise for the text is $1{,}000 \times 2.0 = 2{,}000$ nats for A and $1{,}400 \times 1.5 = 2{,}100$ nats for B. A is actually slightly better. The fair measure is **bits per byte**: total surprise divided by the number of bytes in the text and by $\ln 2$. If the text has 4,200 bytes, A scores $2{,}000/(0.693 \times 4{,}200) \approx 0.69$ bits per byte.

?? Why is comparing perplexity between two models with different tokenisers misleading?
- Perplexity is random.
- *The model that splits text into more, smaller tokens gets more, easier predictions, so its per-token score looks better.
- Tokenisers change the meaning of the text.
- Longer words always have higher perplexity.
>> Per-token averages depend on how many tokens the text is cut into, so use a per-byte or per-character measure.

## 4
```python
import math, torch
from transformers import AutoModelForCausalLM, AutoTokenizer

tok = AutoTokenizer.from_pretrained("gpt2")
model = AutoModelForCausalLM.from_pretrained("gpt2").eval()
ids = tok(open("test.txt").read(), return_tensors="pt").input_ids

max_len, stride = 1024, 512            # sliding window: every token gets enough context
nll_sum, n_scored, prev_end = 0.0, 0, 0
for begin in range(0, ids.size(1), stride):
    end = min(begin + max_len, ids.size(1))
    new = end - prev_end                           # tokens not scored in an earlier window
    chunk = ids[:, begin:end]
    labels = chunk.clone(); labels[:, :-new] = -100  # context only; score just the new tokens
    with torch.no_grad():
        loss = model(chunk, labels=labels).loss      # mean loss over scored tokens
    n = new if begin > 0 else new - 1                # the very first token has no prediction
    nll_sum += loss.item() * n; n_scored += n
    prev_end = end
    if end == ids.size(1): break
print("perplexity:", math.exp(nll_sum / n_scored))
```

**Practical points.**

- **Same text, same tokeniser, same context length** when comparing runs. Report which test set (WikiText, a held-out slice of your training mix).
- **Never evaluate on training data**; for large models, check that the test text is not on the web already ([[contamination]]).
- **Per-domain perplexity**: score separately on code, maths, each language. An overall average hides trade-offs ([[data-mix]]).
- **Use bits per byte** when comparing across tokenisers.
- **Cut-off effects**: the first tokens in a window have little context and score worse, so use overlapping windows as above.

**Other uses.** Flag odd or low-quality documents by their perplexity under a small reference model; detect text likely to have been in training (membership inference, Shi and colleagues' Min-K% Prob, 2023); watch loss curves for [[loss-spikes]].

**Failure modes.** A model with lower perplexity but worse behaviour after fine-tuning (instruction-tuned models often have higher perplexity on web text than their base models, yet are far more useful); and perplexity gains that come from memorising repeated text.

?? Why do instruction-tuned assistants often have higher perplexity on web text than their base models, while being more useful?
- Because they know less.
- *They are trained to produce answers in a particular style, not to predict arbitrary web text, so they fit that text less well.
- Because tokens were removed.
- Perplexity is broken.
>> Perplexity measures prediction of web-like text, not helpfulness.

## 5
**Origins.** Jelinek and colleagues (1977) defined perplexity for speech recognition. Shannon (1951) estimated the entropy of English by asking people to guess letters, which links perplexity to information theory ([[information]]). Deletang and colleagues (2024) made the link to compression explicit: a model's log-loss is the code length of an ideal compressor built on it.

**Smooth where abilities are jumpy.** Kaplan and colleagues (2020) found that test loss, and so perplexity, falls as a smooth power law with model size, data and compute ([[scaling]]). Schaeffer and colleagues (2023) argued that apparent sudden jumps in abilities come from the all-or-nothing metrics used, not from the models, since smooth measures such as cross-entropy change gradually.

**Loss is not everything.** Liu and colleagues (2022) showed that models trained to the same pretraining loss can differ in downstream performance, depending on factors such as the sharpness of the solution they reach. So perplexity is a good guide to progress during one recipe, but a weaker guide across recipes.

**Detection and leakage.** Shi and colleagues (2023) used the observation that text seen in training tends to contain fewer very-surprising tokens, to detect whether a given passage was in a model's training data, which matters for copyright and contamination.

**Open questions.**

- **Which measures predict real use?** Perplexity and benchmark scores do not always agree with human judgement.
- **Long context**: average perplexity over a long window can hide failures on the few tokens that need information from far back.
- **Beyond text**: bits per byte or per pixel as a single yardstick across modalities ([[multimodal]]).
- **After alignment**: how to measure what instruction tuning and preference training change.

Open: finding scores that are as smooth and cheap as perplexity but track what people want from a model.

?? What did Liu and colleagues (2022) find about pretraining loss?
- Equal loss always means equal ability.
- *Models with the same pretraining loss can differ in downstream performance.
- Loss never matters.
- Lower loss always hurts.
>> Loss tracks prediction, but other properties of the solution affect how useful it is.

@@ scaling
say: Making models bigger, giving them more data and spending more compute lowers their error in a smooth, predictable way, which lets teams forecast a big run from small ones.
mixup: Scaling laws describe how the error on predicting text falls, not a guarantee that every skill improves or that the trend never bends. They are empirical patterns fitted to past runs, and extending them far beyond the range tested is a bet.
real: In 2020 Kaplan and colleagues at OpenAI reported that the test loss of language models falls as a smooth power law as you increase model size, dataset size or compute, with the trends holding over more than seven orders of magnitude. They also found that, within wide limits, the exact shape of the network mattered much less than its total size. The paper helped persuade the field that building much larger models was a predictable path to better ones.

## 1
Think of learning a musical instrument. In the first weeks you improve quickly. After a year, each extra hour brings a smaller gain. Yet the pattern is steady: if you plot skill against hours of practice on the right kind of graph, you see a smooth line, not a lottery.

Language models turn out to behave like this too. If you make a model ten times bigger, train it on ten times more text, or spend ten times more computing, its error on predicting new text goes down by a predictable amount. Not by a lucky jump. By an amount you could have worked out beforehand from smaller models.

That predictability is the reason companies dared to spend enormous sums. If a trend holds, you can test on a small version, draw the line, and decide whether the big version is worth building. These patterns are called **scaling laws**.

?? Why were scaling laws so useful to the companies building large models?
- They made models free to train.
- *Small experiments could predict how a much bigger model would perform before it was built.
- They guaranteed every skill would improve.
- They removed the need for data.
>> Smooth trends let teams plan expensive runs with some confidence.

## 2
A **scaling law** is a simple formula, fitted to many training runs, that predicts a model's loss from its resources ([[pretraining]]):

- $N$: the number of parameters (model size),
- $D$: the number of training tokens (data),
- $C$: the compute used, counted in floating-point operations ([[flops]]).

Typically the **loss** falls as a **power law**: $L \propto N^{-\alpha}$ for a small exponent $\alpha$. Each doubling buys a similar-sized percentage improvement, so you need ever more resources for each step. On a log-log graph ([[exp-log]]) this is a straight line.

**Where you meet it.** Scaling laws guided the jump from GPT-2 to today's frontier models, and they are used to plan every large run: how big a model, how much data, how long.

**Compute-optimal training.** For a fixed compute budget, there is a best split between a bigger model and more data. Hoffmann and colleagues (2022) found they should grow together, with about 20 tokens per parameter ([[compute-optimal]]).

**What it is not.**

- Not a law of nature: it is a regularity found in particular setups and could break.
- Not about abilities directly: it predicts loss. How loss translates into skills such as maths or coding is less smooth ([[emergence]]).
- Not unlimited: loss has a floor from the unpredictability of text itself, and data runs short ([[web-text]]).

**How to think about it.** Scaling laws turn building models into forecasting. Whether scaling continues, and which kind of scaling (more pretraining, more thinking at answer time, better data), drives investment worth billions. It builds on [[pretraining]], on the compute budget counted in [[flops]], and on [[exp-log]], since the law is a straight line on logarithmic axes. It leads to [[compute-optimal]], [[emergence]] and [[test-time-compute]].

?? What does a straight line on a log-log graph of loss against model size indicate?
- Loss is constant.
- *A power law: each multiplication of size cuts the loss by a similar percentage.
- Loss is rising.
- The graph is wrong.
>> Power laws look like straight lines when both axes are logarithmic.

## 3
**Reading a power law.** Kaplan and colleagues fitted loss against model size as roughly $L \propto N^{-0.076}$ (with data not limiting).

- **Doubling the model**: $2^{-0.076} = 0.949$. The loss falls by about 5%.
- **Ten times bigger**: $10^{-0.076} = 0.839$. The loss falls by about 16%.

For loss against compute, the fitted exponent was smaller, about 0.050: doubling compute gives $2^{-0.05} = 0.966$, about 3.4% lower loss, and ten times the compute gives $10^{-0.05} = 0.891$, about 11% lower.

**A hand fit with invented numbers.** Suppose three small runs give

| Model size $N$ | Loss |
|---|---|
| $10^7$ | 4.0 |
| $10^8$ | 3.5 |
| $10^9$ | 3.06 |

Each tenfold step multiplies the loss by about $0.875$ ($3.5/4.0$ and $3.06/3.5 = 0.874$). On a log scale the slope is $\log_{10}(0.875) = -0.058$. Extrapolate to $10^{11}$, two more steps: $3.06 \times 0.875^2 = 3.06 \times 0.766 = 2.34$.

**The bill.** Training compute is about $6ND$. For a model of $N = 7 \times 10^{10}$ trained on $D = 1.4 \times 10^{12}$ tokens, that is $5.9 \times 10^{23}$ operations. A tenfold increase in compute ($5.9 \times 10^{24}$) buys the 11% loss reduction above, by this rule of thumb. Gains cost orders of magnitude more compute, which is why the economics are so hard.

**A warning.** Predictions hold only inside the range tested and when nothing else changes. A new architecture or a different data mix shifts the line.

?? If a model's loss follows $L \propto N^{-0.076}$, by about what percentage does doubling the size reduce the loss?
- 50%
- 20%
- *About 5%
- 0.1%
>> $2^{-0.076} \approx 0.949$, so the loss falls by roughly 5%.

## 4
```python
import numpy as np
from scipy.optimize import curve_fit

N = np.array([1e7, 3e7, 1e8, 3e8, 1e9, 3e9])          # model sizes from small runs
L = np.array([4.10, 3.78, 3.45, 3.22, 3.00, 2.86])    # their final losses (illustrative numbers)

def law(n, a, alpha, floor):                           # loss = a * N^-alpha + irreducible floor
    return a * (n / 1e7) ** (-alpha) + floor

(a, alpha, floor), _ = curve_fit(law, N, L, p0=[2.0, 0.3, 1.5], maxfev=20000)
print(f"alpha={alpha:.3f}, floor={floor:.2f}, predicted loss at 1e11: {law(1e11, a, alpha, floor):.2f}")
```

**The Chinchilla form.** Hoffmann and colleagues fitted loss as a function of both model size and data:

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

$E$ is the loss no model can beat on this kind of text; the other two terms shrink as $N$ and $D$ grow. Minimising it for a given compute budget ($C \approx 6ND$) gives $N$ and $D$ both growing roughly as $C^{0.5}$ ([[compute-optimal]]).

**How teams use it.**

- Run a ladder of small models, at least five sizes, each trained with its own tuned hyperparameters. Fix a good scheme for transferring learning rate across sizes (such as muP, Yang and colleagues, 2022).
- Plot loss against compute on log axes; fit the curve; check that points lie on the line.
- Extrapolate to the target. OpenAI reported for GPT-4 that it predicted the final loss from runs using 1,000 to 10,000 times less compute.
- Re-do it for each change in data or architecture.

**Beyond a single run.** Because a model is served many times, a smaller model trained on far more data than the 20-per-parameter rule is cheaper overall (Sardana and Frankle, 2023). Llama 3's 8-billion-parameter model saw over 15 trillion tokens, nearly 1,900 tokens per parameter.

**Failure modes.** Extrapolating too far; fitting with too few points; mixing runs with different data quality; ignoring the floor; and treating the loss as the goal when the real goal is a skill that does not follow the same curve.

?? In the Chinchilla form, what does the term E represent?
- The energy used.
- *The loss that even an infinitely large model with unlimited data could not go below on this text.
- The number of experts.
- The error of the optimiser.
>> It is the irreducible part: the inherent unpredictability of the text.

## 5
**Where the idea began.** Hestness and colleagues (2017) showed that error falls as a power law with training set size across translation, speech, image classification and language modelling. Kaplan and colleagues (2020) put numbers on language models and found the trends spanning many orders of magnitude. Henighan and colleagues (2020) found similar laws in images, video, multimodal data and maths. Hoffmann and colleagues (2022) corrected the balance, showing that many large models were too big for the data they saw, and that Chinchilla (70 billion parameters, 1.4 trillion tokens) outperformed the 280-billion-parameter Gopher with the same compute.

**Challenges.**

- **Replication**: Besiroglu and colleagues (2024) tried to reproduce the published Chinchilla fit and reported that it did not match the data well, suggesting the estimated constants were off, though the broad conclusion of growing data with model size held.
- **Data limits**: Muennighoff and colleagues (2023) extended the laws to repeated data; Sorscher and colleagues (2022) showed that with well-selected data, error could fall faster than a power law in the amount of data ([[data-filtering]]).
- **Jumps and metrics**: Schaeffer and colleagues (2023) argued that apparent sudden gains in ability come from harsh scoring metrics, not from the models ([[emergence]]).
- **Inverse scaling**: McKenzie and colleagues (2023) ran a prize to find tasks where bigger models do worse, and found cases, mostly where larger models lean harder on misleading patterns.

**A new axis.** Allowing models to spend more compute while answering, by thinking in longer chains, gives a second scaling curve alongside pretraining; Snell and colleagues (2024) showed that extra thinking time can be worth more than extra parameters for some problems ([[test-time-compute]], [[reasoning]]).

Open: whether pretraining scaling is flattening, which kinds of scaling will matter next, and why loss follows such clean laws at all.

?? What did Hoffmann and colleagues (2022) conclude about earlier large models?
- They were too small for their data.
- *Many were too large for the amount of data they were trained on; a smaller model with more data did better for the same compute.
- They needed no more data.
- They were optimal.
>> Chinchilla beat the 4-times-larger Gopher by training on far more tokens at similar cost.

@@ reasoning
say: Some models write out their reasoning step by step before they answer, and letting them spend more tokens thinking makes their answers to hard problems better.
mixup: A model's written reasoning is not a window into how it "really" thinks. It is generated text that often helps get the answer right, but it can leave out what actually drove the answer, and it can sound sure while being wrong.
real: In January 2025 DeepSeek reported R1-Zero, a model trained with reinforcement learning from a base model, rewarding correct final answers on maths and code (plus a simple reward for keeping its thinking in a set format), with no examples of human reasoning to copy. On the AIME 2024 maths competition its pass rate on a single attempt rose during training from 15.6% to 71.0%, and to 86.7% when the most common answer among many samples was taken. Its answers grew longer as it learned to check and revise its own work.

## 1
At school, a teacher says "show your working". A child who writes the steps down gets sums right more often than one who blurts out the answer. The writing is not decoration. Each line is a stepping stone, and a mistake can be caught on the way.

A **reasoning model** is a language model that has learned to do this. Before it gives its final answer, it writes a stretch of thinking: breaking the problem into parts, trying an approach, noticing a slip, going back. Only then does it answer.

The surprising thing is that more thinking time helps. Give such a model a hard puzzle and let it think for ten thousand words, and it often solves what it would have got wrong in a quick reply. It is a little like the difference between a snap judgement and a careful review.

?? Why does writing out steps help a model solve harder problems?
- It makes the model more polite.
- *Each step becomes text the model can build on, so a long problem is split into smaller, easier ones.
- It lets the model look up the answer.
- It skips the hard parts.
>> The model can use its own earlier steps as stepping stones.

## 2
**Reasoning** here means a model generating intermediate steps, a "chain of thought", before its final answer ([[chain-of-thought]]). Two things are often confused:

- **Prompting for steps**: asking an ordinary model to "think step by step", which was found to improve many answers.
- **Reasoning models**: models *trained* to produce long, careful reasoning, with rewards for reaching correct answers ([[rl-verifiable]]). Examples include OpenAI's o-series, DeepSeek-R1 and the thinking modes of Claude and Gemini.

**Why more thinking helps.** A model does a fixed amount of computation per token. A hard problem needs more computation than one token can give, so writing more tokens is a way to spend more. It also allows search: try something, check, backtrack ([[test-time-compute]]).

**Where you meet it.** Hard maths, code, science questions and multi-step planning, and as the engine of [[agent]]s that work through a task ([[planning]]).

**What it is not.**

- Not a guarantee. Reasoning models still make confident slips, and for simple questions the extra thinking only adds cost and delay.
- Not human thinking. It is text generated one token at a time, by the same [[sampling]] process as any other output ([[language-model]]).
- Not necessarily a faithful record of why the model answered as it did ([[cot-faithfulness]]).

**How to think about it.** There are two ways to make a model better: a bigger model trained for longer ([[scaling]]), or the same model given more time per question. Reasoning models take the second path. Their training builds on [[rlhf]]-style tuning, with rewards for checkable right answers instead of human taste. This idea needs [[language-model]], [[sampling]] and [[rlhf]], and leads to [[agent]], [[planning]], [[test-time-compute]], [[rl-verifiable]], [[chain-of-thought]] and [[cot-faithfulness]].

?? What is the main difference between prompting "think step by step" and a trained reasoning model?
- Only the prompt changes the wording.
- *A reasoning model has been trained, with rewards for correct answers, to produce long and careful thinking by itself.
- Prompting uses more memory.
- Reasoning models do not use tokens.
>> Training makes careful reasoning a habit of the model, not just a request in the prompt.

## 3
**A classic trap.** "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much is the ball?" A quick answer is 10 cents. Working in steps:

1. Let the ball cost $x$. Then the bat costs $x + 1.00$.
2. Together: $x + (x + 1.00) = 1.10$, so $2x = 0.10$.
3. $x = 0.05$. The ball costs 5 cents.
4. Check: bat $1.05$ plus ball $0.05$ is $1.10$, and the bat is $1.00$ more. ✓

Step 4, the check, is where a reasoning model catches its own error. With 10 cents the check fails: bat $1.10$ plus ball $0.10$ is $1.20$.

**Why voting helps.** Suppose a model answers a question correctly 60% of the time, and wrong answers are spread over many different values. Sample 5 independent answers and take the most common. It is right if at least 3 of 5 are correct (and even with 2 correct, if the wrong answers are all different):

$$P(\ge 3 \text{ correct}) = 10(0.6)^3(0.4)^2 + 5(0.6)^4(0.4) + (0.6)^5 = 0.346 + 0.259 + 0.078 = 0.683.$$

So voting lifts 60% to at least 68%, and the more samples, the higher it goes, when errors are scattered. This is the idea behind the 86.7% figure above.

**Cost.** A reasoning answer may use 2,000 to 20,000 thinking tokens, many times more than a quick reply. If output tokens cost the same each, a 10,000-token thought is about 100 times the cost of a 100-token answer. Reasoning is a budget: you spend it where the problem needs it ([[cost]]).

**Learning from outcomes.** Training samples several attempts per question, rewards the ones with a correct final answer, and makes those more likely. Nobody has to write the reasoning; correct answers are the guide.

?? A model is right 60% of the time on a question. If wrong answers are all different, about how often is a majority vote of 5 samples correct?
- 60%
- *About 68% or more
- 40%
- 100%
>> At least 3 of 5 correct happens with probability about 0.68, and ties among scattered wrong answers can help further.

## 4
```python
# Using a reasoning budget through an API (Anthropic Messages API shown)
import anthropic
client = anthropic.Anthropic()
resp = client.messages.create(
    model=MODEL, max_tokens=16000,
    thinking={"type": "enabled", "budget_tokens": 8000},   # how much it may think
    messages=[{"role": "user", "content": "How many integers n satisfy 1 <= n <= 100 and n^2 + n is divisible by 6?"}],
)
for block in resp.content:
    print(block.type)        # "thinking" blocks, then "text" with the answer

# Majority vote over several samples
from collections import Counter
def vote(answers): return Counter(answers).most_common(1)[0][0]
```

**How the training signal works (a group-based method, GRPO).** For one question, sample $G$ answers and score each with a reward (1 for a correct final answer, 0 otherwise). Suppose $G = 4$ and the rewards are $1, 0, 0, 1$. Mean $= 0.5$, standard deviation $= 0.5$, so the advantages are $(r - 0.5)/0.5 = +1, -1, -1, +1$. The model is nudged to make the correct attempts likelier and the wrong ones less likely, with a penalty for drifting from the starting model ([[policy-gradient]]). No separate value network is needed.

**Practical choices.**

| Choice | Notes |
|---|---|
| Thinking budget | A cap on thinking tokens; more helps hard problems, with falling returns |
| Visible or hidden | Some services show the reasoning, some summarise it, some hide it |
| Verifier | Code tests, exact maths answers, a checker program, or a trained judge ([[llm-judge]]) |
| Parallel samples | Vote, or pick with a scorer, in addition to long chains |
| When not to use | Simple lookups, chat, tasks where latency matters |

**Failure modes.**

- **Overthinking**: long loops for easy questions, or after the answer was already found.
- **Reward hacking**: the model learns tricks that pass the checker without solving the task ([[spec-gaming]]).
- **Format problems**: answers that do not end in a parseable result.
- **Unfaithful reasoning**: the written steps do not reflect what changed the answer ([[cot-faithfulness]]).
- **Cost and latency surprises**: always set budgets and measure ([[evals]]).

?? In the group-based training example with rewards 1, 0, 0, 1, why do the correct attempts get positive advantages?
- Because they were first.
- *They scored above the group's average reward, so the model is pushed towards them.
- Because the average is zero.
- Because they were longest.
>> Advantage is the reward relative to the group's mean, scaled by its spread.

## 5
**The path.** Wei and colleagues (2022) showed that giving examples with worked steps made large models much better at maths word problems and other tasks. Kojima and colleagues (2022) showed that the plain phrase "let's think step by step" could do much of the same. Wang and colleagues (2023) added self-consistency, voting over many sampled chains. Lightman and colleagues (2023) showed that checking each step with a process-level reward beat checking only the final answer. OpenAI's o1 (2024) then showed that training for long reasoning gave a new axis of improvement. Snell and colleagues (2024) showed that for some questions, extra computation at answer time can beat a model many times larger ([[test-time-compute]]). DeepSeek (2025) published R1 and the group-based method (GRPO, introduced by Shao and colleagues, 2024), showing that long reasoning can emerge from reward on final answers alone and that its results can be distilled into small models ([[distillation]]).

**Debates.**

- **Faithfulness**: Turpin and colleagues (2023) showed that models' written reasoning can leave out the real reason for an answer, such as a hint planted in the prompt. Chen and colleagues (2025) at Anthropic found that reasoning models often used a hint without saying so.
- **Where it helps**: Sprague and colleagues (2024) surveyed many tasks and found that written reasoning helps most on maths and symbolic problems, much less elsewhere.
- **Limits**: Shojaee and colleagues (2025) reported that reasoning models fail on puzzles beyond a certain complexity; others replied that some failures came from output limits and test design. The question of how general the skill is remains open.

**What is unknown.**

- How well reasoning learned on checkable tasks transfers to open-ended ones.
- How to reward good reasoning when there is no checker.
- Whether long chains are the best use of compute, or whether the model could reason in compact internal states.
- How to keep it honest: reasoning that can be monitored, rather than hidden or performed for show.

Open: how reliable reasoning can become, and whether we can trust and verify what the model writes down as its thinking.

?? What did Turpin and colleagues (2023) show about models' written reasoning?
- It always reveals the real cause of the answer.
- *It can leave out the real influence on the answer, such as a hint in the prompt.
- It is always random.
- It cannot be read.
>> A chain of thought can be a plausible story and not the true reason.

@@ distillation
say: Distillation trains a small student model to copy the outputs of a large teacher, keeping much of its skill at a fraction of the cost to run.
mixup: Distillation is not just shrinking the same network. The student is a separate, smaller model trained from the teacher's answers. It can copy the teacher's style faster than its accuracy, so a student may sound smarter than it is.
real: In 2019 Sanh and colleagues at Hugging Face released DistilBERT, a student trained to imitate the BERT language model. It was 40% smaller and 60% faster, and kept about 97% of BERT's performance on a standard language-understanding benchmark. It made capable language models practical on phones and on cheap servers.

## 1
A master chef knows a thousand subtle things. An apprentice cannot learn all of that, but can learn a lot by watching the master cook and asking, "how sure are you that this needs salt? A pinch, or a lot?" The master's answers carry more than a plain yes or no. They show how the master weighs things.

**Distillation** is that apprenticeship for AI. A big, slow, expensive model, the **teacher**, answers many questions. A small, quick model, the **student**, is trained to give the same answers, and, importantly, to match how confident the teacher is about each option.

The student will not know everything the teacher knows. But on the kinds of questions it practised, it can come surprisingly close, and it runs on a laptop or a phone instead of a rack of expensive chips.

?? In distillation, who learns from whom?
- The big model learns from the small one.
- *A small student model learns by copying a large teacher model's outputs.
- Two equal models learn from each other.
- A person learns from a model.
>> The teacher's answers become the student's training material.

## 2
**Distillation** (or knowledge distillation) trains a small model to reproduce the behaviour of a larger one ([[fine-tuning]]). The student learns from the teacher's outputs, not from raw data alone.

**Two kinds of lesson.**

- **Soft labels**: the teacher's full probability list over the possible answers. A teacher that says "70% cat, 25% fox, 5% truck" tells the student that cats and foxes look alike, which a hard label "cat" does not. These hints are sometimes called "dark knowledge".
- **Sequence data**: the teacher writes complete answers, explanations or step-by-step reasoning, and the student is fine-tuned on them as ordinary training text. This is how many small language models are built from big ones.

**Where you meet it.** Small, fast models trained to copy large ones, such as DistilBERT and many compact assistants, and models for phones and browsers. Reasoning skills from large models are being distilled into small ones, a fast-moving area ([[reasoning]]).

**Why it works.** The teacher has already done the hard work of learning from raw data. Its outputs are a richer, cleaner teaching signal than the raw labels.

**What it is not.**

- Not [[compression]] by deleting parts of a trained model (pruning) or lowering its number precision ([[quantisation]]), though all three make models cheaper. Distillation trains a new model.
- Not free of limits: a student cannot exceed what the teacher's outputs show it, and it is usually weaker on rare or hard cases.

**How to think about it.** Distillation moves capability from where it is expensive to where it is cheap. Big models are costly to run for every request; a distilled model serves most requests well, and the big model handles the hard ones ([[model-routing]]). It builds on [[fine-tuning]], since the student is fine-tuned on the teacher's outputs, and it is a way of compressing a big model's skill into a small one.

?? Why are the teacher's probabilities more useful than just its final answer?
- They are shorter.
- *They show how it weighs the alternatives, such as that a cat looks more like a fox than a truck.
- They are always correct.
- They replace the student's data.
>> The relative sizes of the "wrong" probabilities carry information about how classes relate.

## 3
**Softening the teacher.** A teacher gives scores (logits) of $4,\ 1,\ 0$ to three classes. With ordinary softmax (temperature $T = 1$):

$$\frac{e^4}{e^4 + e^1 + e^0} = \frac{54.6}{58.3} = 0.94,\quad 0.047,\quad 0.017.$$

The teacher is nearly certain, and the small probabilities carry little visible information. Divide the scores by $T = 4$ first (scores $1,\ 0.25,\ 0$): $e^1 = 2.72$, $e^{0.25} = 1.28$, $e^0 = 1$, sum $5.00$:

$$0.54,\quad 0.26,\quad 0.20.$$

Now the second and third classes stand out, and the student sees that class 2 is more plausible than class 3.

**The student's loss.** The student produces its own probabilities at the same temperature, say $0.7,\ 0.2,\ 0.1$. How far are they from the teacher's $0.54,\ 0.26,\ 0.20$? Use the KL divergence $\sum p \ln(p/q)$:

$$0.54\ln\tfrac{0.54}{0.7} + 0.26\ln\tfrac{0.26}{0.2} + 0.20\ln\tfrac{0.2}{0.1} = -0.14 + 0.07 + 0.14 \approx 0.07.$$

Multiply by $T^2 = 16$ to keep the size of the gradient comparable across temperatures: about $1.1$. The student is trained to reduce it, usually combined with the ordinary loss on the true labels.

**What a student can and cannot gain.** If a teacher answers 90% of questions correctly, a student trained on its answers typically ends below 90%. Its ceiling is the teacher, and its cheapness is the gain.

?? Why divide the teacher's scores by a temperature of 4 before softmax during distillation?
- To make the teacher worse.
- *To flatten the probabilities so the small ones become visible and teach the student about the other options.
- To make the student larger.
- To remove the smallest class.
>> A higher temperature spreads out the probabilities, revealing the teacher's view of how options relate.

## 4
```python
import torch, torch.nn.functional as F

def distillation_loss(student_logits, teacher_logits, labels, T=2.0, alpha=0.5):
    soft = F.kl_div(F.log_softmax(student_logits / T, dim=-1),
                    F.softmax(teacher_logits / T, dim=-1),
                    reduction="batchmean") * (T * T)              # match the teacher's soft view
    hard = F.cross_entropy(student_logits, labels)                # still fit the true labels
    return alpha * soft + (1 - alpha) * hard

# For language models: generate with the teacher, then fine-tune the student on its outputs
# for prompt in prompts:
#     answer = teacher.generate(prompt)
#     dataset.append({"prompt": prompt, "completion": answer})
```

**Two routes for language models.**

| Route | What the student sees | Notes |
|---|---|---|
| Logit distillation | The teacher's probabilities for every token | Needs the teacher's weights and the same vocabulary; richest signal |
| Sequence distillation | Only the teacher's written outputs | Works through an API; this is how most reasoning distillation is done |

**Practical choices.**

- **Data**: a diverse set of prompts covering what the student must do; the teacher's answers filtered for quality and correctness ([[synthetic-data]]).
- **Size of student**: pick the smallest that meets your quality bar on your own tests ([[evals]]).
- **Mix**: combine the distillation loss with real labels when you have them.
- **Reasoning traces**: train on the teacher's step-by-step solutions, not only the final answers.
- **On-policy variants**: have the student write answers and let the teacher grade or correct them, so training matches what the student actually does.

**Failure modes.**

- **Style without substance**: the student imitates tone and format and still fails on hard cases.
- **Inherited errors and bias** from the teacher.
- **Coverage gaps**: wrong on kinds of question not in the distillation prompts.
- **Terms of service**: some model providers forbid using their outputs to train other models.
- **Collapse of diversity**: training only on one teacher's outputs narrows the student ([[synthetic-data]]).

?? Why does logit distillation need the teacher and student to share a vocabulary?
- So that both are the same size.
- *The student must match the teacher's probability for each specific token, so the lists of tokens must line up.
- To use less memory.
- Because the loss only works for English.
>> Token-by-token probabilities can only be compared if both models use the same tokens.

## 5
**History.** Buciluă, Caruana and Niculescu-Mizil (2006) showed that a small model could be trained on the outputs of a big ensemble. Hinton, Vinyals and Dean (2015) described distillation with temperature-softened probabilities, and argued that the information lies in the small probabilities. Kim and Rush (2016) introduced sequence-level distillation for translation. Sanh and colleagues (2019) distilled BERT. Google's Gemma 2 (2024) used distillation to train its smaller models on a larger model's outputs, rather than only on next-token targets.

**Distilling reasoning.** DeepSeek (2025) fine-tuned small Qwen and Llama models, from 1.5 to 70 billion parameters, on reasoning traces written by R1, and reported that these students beat what the same small models achieved by running reinforcement learning directly ([[reasoning]]). Hsieh and colleagues (2023) trained small models on a teacher's rationales as well as its answers ("distilling step-by-step"), and needed less data to match or beat much larger models on the tasks tested.

**Limits and warnings.** Gudibande and colleagues (2023) showed that models fine-tuned on a stronger model's outputs mimic its style convincingly while closing little of the gap in factual accuracy or reasoning, so a student can look better than it is. Gu and colleagues (2024) showed that the standard loss makes students spread probability over unlikely outputs, and proposed minimising the reverse divergence instead (MiniLLM). Shumailov and colleagues (2024) showed what happens when models are trained over and over on model-written data ([[synthetic-data]]).

**Open questions.**

- **How much can be transferred?** Which abilities distil easily (style, format) and which do not (breadth of knowledge, rare skills).
- **Distillation from closed models**: legal, ethical and technical limits.
- **Beyond one teacher**: combining several teachers, or a student that outgrows its teacher with outside checks.
- **Safety**: whether behaviours learned by the teacher, good or bad, pass to the student, even when not in the visible text.

Open: how far skill can be squeezed into small models, and what is lost on the way.

?? What did Gudibande and colleagues (2023) caution about imitating a stronger model?
- Imitation always closes the gap completely.
- *Students can copy a stronger model's style convincingly while still lacking its factual accuracy and reasoning.
- Imitation is illegal.
- Imitation makes models larger.
>> A student can sound as good as the teacher without being as good.

@@ clusters
say: A GPU cluster joins thousands of GPUs with very fast links so that they act like one huge machine for weeks at a time, which is how the largest models are trained.
mixup: A cluster is not just many GPUs in one building. Its speed depends at least as much on the links between the chips as on the chips themselves, and at this size something is always breaking, so the software has to expect failure.
real: In March 2024 Meta described two new clusters of 24,576 NVIDIA H100 GPUs each, built to support Llama 3 and later models. One used InfiniBand and the other used Ethernet with a technique called RoCE, so the company could compare the two networks for training at scale. Meta also said it was aiming for compute equivalent to roughly 600,000 H100 GPUs by the end of 2024.

## 1
Imagine a thousand cooks in one enormous kitchen, all working on one gigantic banquet. Each cook has a little job, but the dishes depend on each other: the sauce needs the stock, the stock needs the bones. If the corridors between stations are narrow, cooks stand around waiting for passing trays, and the banquet is late, however fast each cook chops.

A **GPU cluster** is that kitchen. Each GPU is a very fast cook. Thousands of them are packed into racks and joined by special cables and switches that move data between them almost as fast as they compute. The software splits one training job over all of them, so together they behave like one machine.

The corridors matter as much as the cooks. A cluster with fast chips and slow links is mostly waiting.

?? What limits a cluster's speed besides how fast each GPU is?
- The colour of the cables.
- *How fast data can move between the GPUs.
- The number of windows.
- The size of the screen.
>> Chips must exchange results constantly, so slow links leave them idle.

## 2
A **GPU cluster** is a large set of computers, each holding several GPUs, linked by a fast network and managed as one resource for training ([[gpu]]). It is a distributed system built for one purpose: to keep thousands of GPUs busy on the same job ([[distributed]]).

**The layers.**

- **A node**: one server with typically 8 GPUs, joined inside by very fast links (NVLink) at hundreds of gigabytes per second.
- **The network between nodes**: InfiniBand or fast Ethernet, in a tree-like design so any GPU can reach any other, at a fraction of the in-node speed ([[interconnects]]).
- **Storage**: shared fast storage to feed data and write checkpoints ([[checkpoints]]).
- **Software**: communication libraries (NCCL), a job scheduler (Slurm or Kubernetes) and the training code ([[cluster-schedulers]], [[kubernetes]]).
- **The building**: power and cooling, which are major limits ([[datacentres]], [[energy]]).

**Where you meet it.** Frontier models train on clusters of tens of thousands of GPUs. Clusters of hundreds of thousands of GPUs, using gigawatts of power, are being built.

**What it is not.** It is not a single big GPU, and it is not the same as renting a few GPUs in the cloud. The difference is the network and the software, which allow one job to span them all.

**How to think about it.** A cluster is a machine for moving data at least as much as for computing. Training splits the work across GPUs in three main ways ([[data-parallel]], [[model-parallel]], [[fsdp]]), and each split forces regular exchanges of results. The design question is always: how much must flow between GPUs, and over which link? It builds on [[distributed]] and [[interconnects]]. It leads to [[failures]], because at this scale hardware breaks every few hours; [[energy]] and [[datacentres]], because it needs power on the scale of a town; [[cluster-schedulers]]; and [[compute-governance]], because the clusters are where capability is concentrated.

?? Why are GPUs inside one server linked differently from GPUs in different servers?
- To confuse attackers.
- *Links inside a server are much faster, so the heaviest communication is kept there, and slower links connect servers.
- Servers cannot connect at all.
- Because GPUs only have one port.
>> Design puts the most data-hungry traffic on the fastest links.

## 3
**How long does training take?** Training needs about $6ND$ operations ([[flops]]). For $N = 7 \times 10^{10}$ and $D = 1.4 \times 10^{12}$ that is $5.9 \times 10^{23}$.

A modern GPU has a peak of roughly $10^{15}$ operations per second in 16-bit arithmetic, but in practice a training job achieves 35% to 50% of that (the **model FLOPs utilisation**, see [[mfu]]). Take 40%: $4 \times 10^{14}$ per GPU. With 1,024 GPUs:

$$\frac{5.9 \times 10^{23}}{1{,}024 \times 4 \times 10^{14}} = \frac{5.9 \times 10^{23}}{4.1 \times 10^{17}} \approx 1.44 \times 10^{6} \text{ s} \approx 17 \text{ days.}$$

**Why the network matters.** In data parallel training, every GPU computes gradients for its share, and then all of them must be averaged: an **all-reduce**. For a 70-billion-parameter model with gradients in 16-bit, that is $70 \times 10^9 \times 2 = 140$ GB per GPU. A ring all-reduce makes each GPU send and receive about $2 \times 140 = 280$ GB.

- On a 400 Gb/s network link (50 GB/s): $280 / 50 = 5.6$ s.
- On in-node NVLink at about 450 GB/s in each direction: $280/450 \approx 0.6$ s.

If a training step's computation takes 5 seconds, a 5.6-second wait for communication would almost halve the efficiency, unless communication overlaps with computation or the work is split to move less data. That is why clusters have such fast networks and why training code is organised around hiding communication.

**Power.** 16,384 GPUs at 700 watts each is $16{,}384 \times 700 \approx 11.5$ megawatts for the GPUs alone, before servers, network and cooling.

?? Using the figures above, about how long would 1,024 GPUs at 40% utilisation take to train the 70B-parameter model on 1.4 trillion tokens?
- 17 hours
- *About 17 days
- About 17 months
- About 17 years
>> $5.9 \times 10^{23} / 4.1 \times 10^{17} \approx 1.4 \times 10^{6}$ seconds.

## 4
**Launching a job across two nodes (8 GPUs each).**

```bash
# run on every node
torchrun --nnodes=2 --nproc-per-node=8 \
         --rdzv-backend=c10d --rdzv-endpoint=node0:29500 train.py
```

```python
import os, torch, torch.distributed as dist

dist.init_process_group("nccl")                      # NCCL talks over NVLink and InfiniBand
local_rank = int(os.environ["LOCAL_RANK"])
torch.cuda.set_device(local_rank)

x = torch.ones(1, device="cuda") * dist.get_rank()
dist.all_reduce(x, op=dist.ReduceOp.SUM)             # every rank now holds the sum of all ranks
```

**Typical numbers (as of the H100 generation).**

| Link | Rough bandwidth | Use |
|---|---|---|
| GPU memory (HBM3) | about 3,000 GB/s | Feeding the GPU's own compute ([[hbm]]) |
| NVLink inside a node | 900 GB/s per GPU (both directions) | Splitting layers across GPUs |
| InfiniBand NDR (one port) | 400 Gb/s, about 50 GB/s | Between nodes |
| PCIe 5.0 x16 | about 64 GB/s | CPU to GPU |

Each GPU is typically given its own network port, and switches are arranged so that GPUs with the same position in each node share a fast path (a "rail-optimised" layout).

**Working practice.**

- **Test the fabric first**: run NCCL's `all_reduce_perf` from the nccl-tests suite across nodes and compare with the expected bandwidth. A single bad cable or card can slow the whole job.
- **Watch utilisation**: GPU utilisation (DCGM), network counters, temperature and power. Track MFU, not just "busy".
- **Match parallelism to the topology**: tensor parallelism inside a node, pipeline or data parallelism across nodes ([[model-parallel]]).
- **Schedule as a unit**: a job needs all its GPUs at once and ideally close together ([[cluster-schedulers]]).
- **Checkpoint often**, to shared storage fast enough not to stall the run ([[checkpoints]]).

**Failure modes.** A **straggler** (one slow GPU slows everyone, since all wait for the slowest); thermal throttling; congested links; NCCL hangs on a dead node; storage stalls; and silent corruption ([[failures]]).

?? Why does one slow GPU slow down a whole training job?
- Because it uses more power.
- *Synchronised steps wait for every GPU to finish before continuing, so the slowest sets the pace.
- Because it holds the dataset.
- Because it controls the scheduler.
>> Collective operations such as all-reduce complete only when every participant has contributed.

## 5
**How it is built.** Meta's 2024 report on Llama 3 describes training on up to 16,384 H100 GPUs, with a three-tier network and careful scheduling to reduce congestion, and describes how hard it was to keep the machines healthy ([[failures]]). Jiang and colleagues (2024) at ByteDance reported MegaScale, which trained a 175-billion-parameter model on more than 12,000 GPUs at about 55% utilisation, with extensive diagnostic and repair tools. Google's TPU v4 supercomputer (Jouppi and colleagues, 2023) connects 4,096 chips with optical circuit switches that can be reconfigured to route around failures.

**The growth.** Sevilla and colleagues (2022) estimated that the compute used to train notable machine-learning systems has doubled about every six months since around 2010, in the deep-learning era. Meeting that has meant bigger clusters and, increasingly, power as the limit. Reports of single sites with 100,000 GPUs, and plans for gigawatt-scale campuses, show the direction.

**Open problems.**

- **Networks**: Ethernet-based designs for AI (such as the Ultra Ethernet effort) competing with InfiniBand, and optical links to cut power and cost.
- **Reliability**: keeping hundreds of thousands of chips productive as failures become constant ([[failures]]).
- **Across sites**: when one building cannot supply enough power, training must span data centres. Douillard and colleagues (2023) proposed DiLoCo, which synchronises far less often, so that groups of GPUs with slow links between them can still train one model.
- **Energy and water**: where the power comes from, and how to cool it ([[energy]]).
- **Governance**: because capability tracks compute, clusters are a lever for oversight ([[compute-governance]]).

Open: how large a single coherent training machine can become, and whether the next jumps come from bigger clusters, better algorithms or cleverer use of what exists.

?? What problem does DiLoCo (Douillard and colleagues, 2023) address?
- Making GPUs cheaper.
- *Training with far less frequent communication, so groups of GPUs linked by slow connections can still train one model.
- Replacing all-reduce with print statements.
- Reducing the vocabulary.
>> Reducing how often workers must synchronise lets training tolerate slow links.

@@ kubernetes
say: Kubernetes is software that runs containers across many machines, deciding where each one goes, restarting any that fail, and adding or removing copies as demand changes.
mixup: Kubernetes is not a container and not a cloud. It is the manager that decides where containers run. It cannot make a program scale by itself: an application that cannot run as several cooperating copies gains little from it.
real: In January 2021 OpenAI described running one Kubernetes cluster of 7,500 machines for its largest machine-learning jobs, including GPT-3, CLIP and DALL-E, and for quick small experiments on the same system. Three years earlier it had written about 2,500. At that size the team had to tune the cluster's own database, etcd, and its networking, which shows that Kubernetes can reach very large scale but that the control machinery itself has limits.

## 1
Picture a busy port. Goods arrive in standard shipping containers, which fit on any ship, train or lorry. The harbour master decides which ship each container goes on, notices when a ship breaks down and moves its containers to another, and calls in more ships when a rush arrives.

**Kubernetes** is the harbour master for software. Your program is packed in a container ([[docker]]), a neat box holding the program and everything it needs. You tell Kubernetes, "I want three copies of this running". It finds machines with room, starts the three, and keeps watching. If a machine dies, it notices that only two copies remain and starts a third somewhere else. If traffic surges, it can start more.

You describe what you want. Kubernetes keeps reality matching it.

?? If a machine running one of your three copies crashes, what does Kubernetes do?
- Nothing until you notice.
- *It notices there are only two copies and starts a replacement on another machine.
- It deletes the other two copies.
- It shuts down the cluster.
>> Kubernetes constantly compares what you asked for with what is running, and fixes the difference.

## 2
**Kubernetes** (often "K8s") is an open-source system that runs containers across a group of machines, called a **cluster**. It places them, restarts them, scales them up and down and connects them to each other.

**The key ideas.**

- **Pod**: the smallest unit; one or a few containers that run together on one machine.
- **Node**: a machine in the cluster (physical or virtual).
- **Deployment**: "keep N copies of this pod running, and update them gradually".
- **Service**: a stable name and address that spreads traffic over the copies ([[load-balancing]]).
- **Control plane**: the brain, made of an API server, a database of desired state (etcd), a scheduler that places pods, and controllers that fix differences.

**The core principle: desired state.** You declare the state you want in a file. Controllers run in a loop: *observe, compare, act*. Like a thermostat, they act whenever reality drifts from the target.

**Where you meet it.** Kubernetes runs much of the world's AI serving and training work. Cloud providers offer it as a service ([[cloud]]), and it pulls container images from a registry ([[images-registries]]).

**What it is not.**

- Not a container runtime: containers are run by a lower layer (containerd).
- Not a virtual machine system ([[virtualisation]]).
- Not, by itself, an HPC scheduler: it places pods one at a time unless add-ons provide all-or-nothing "gang" scheduling for training jobs ([[cluster-schedulers]]).

**How to think about it.** Kubernetes turns machines into a pool of interchangeable capacity and software into declarations. It builds on [[docker]], which supplies the packaged unit, [[cloud]], which supplies the machines, and [[images-registries]], where the packages are stored. It leads to [[serving-engines]] for models, [[autoscaling]], [[gpus-on-k8s]], [[helm]] for packaging deployments, [[cluster-schedulers]] and [[chaos]] testing.

?? What does "desired state" mean in Kubernetes?
- A list of every bug fixed.
- *A description of what should be running, which controllers keep working to make true.
- The state of the user's mood.
- The size of the cluster.
>> You declare the goal; Kubernetes handles the steps to reach and keep it.

## 3
**Self-healing, by hand.** A deployment asks for 3 replicas. The cluster has nodes A, B, C, each running one.

1. Node B fails. Its pod is gone.
2. A controller compares: desired 3, observed 2. Gap: 1.
3. The scheduler finds a node with free room, say A, and starts a new pod there.
4. Observed is 3 again. The loop continues to watch.

**Rolling updates.** You have 10 replicas of version 1 and want version 2 with no downtime. Default settings allow up to 25% extra pods (`maxSurge`) and up to 25% unavailable (`maxUnavailable`). Surge rounds up and unavailable rounds down: $\lceil 2.5 \rceil = 3$ extra and $\lfloor 2.5 \rfloor = 2$ unavailable. So at the start Kubernetes may run up to 13 pods and must keep at least 8 ready. It starts 3 new ones, waits for them to become ready, retires some old ones, and repeats until all 10 are version 2.

**Fitting pods on nodes.** A node has 8 GPUs, 64 CPU cores and 512 GiB of memory. A pod requests 4 GPUs, 16 cores and 128 GiB.

- By GPUs: $8/4 = 2$ pods. By cores: $64/16 = 4$. By memory: $512/128 = 4$.
- The scarcest resource decides: **2 pods per node**. On 3 nodes, 6 pods.

**Autoscaling.** The horizontal pod autoscaler uses

$$\text{desired} = \lceil \text{current} \times \frac{\text{measured}}{\text{target}} \rceil.$$

With 4 pods at 90% average CPU and a 60% target: $\lceil 4 \times 90/60 \rceil = \lceil 6 \rceil = 6$ pods ([[autoscaling]]).

?? A node has 8 GPUs and 64 cores; each pod needs 4 GPUs and 16 cores. How many pods fit on the node?
- 4
- *2
- 8
- 16
>> GPUs are the limiting resource: 8 / 4 = 2.

## 4
```yaml
apiVersion: apps/v1
kind: Deployment
metadata: {name: llm-server}
spec:
  replicas: 2
  selector: {matchLabels: {app: llm}}
  template:
    metadata: {labels: {app: llm}}
    spec:
      containers:
      - name: server
        image: registry.example.com/llm-server:1.4.2     # pin a version, not "latest"
        ports: [{containerPort: 8000}]
        resources:
          requests: {cpu: "8", memory: 64Gi}
          limits: {memory: 64Gi, nvidia.com/gpu: 1}       # GPUs are requested via limits
        readinessProbe:
          httpGet: {path: /health, port: 8000}
          initialDelaySeconds: 120                        # loading big weights takes time
      tolerations:
      - {key: nvidia.com/gpu, operator: Exists, effect: NoSchedule}
```

Useful commands: `kubectl apply -f file.yaml`, `kubectl get pods -o wide`, `kubectl describe pod NAME` (read the Events at the bottom), `kubectl logs NAME --previous`, `kubectl rollout undo deployment/llm-server`.

**For AI work you add:**

| Need | Tool |
|---|---|
| Expose GPUs to pods | NVIDIA device plugin and GPU operator ([[gpus-on-k8s]]) |
| Train across many pods at once | Job and JobSet resources, Kubeflow Training Operator |
| All-or-nothing scheduling and queueing | Kueue, Volcano ([[cluster-schedulers]]) |
| Serve models | KServe, or a serving engine in a Deployment ([[serving-engines]]) |
| Package and version deployments | Helm ([[helm]]) |
| Scale on load | HPA, KEDA, node autoscalers ([[autoscaling]]) |

**Common failures and what they mean.**

- **Pending**: no node has the requested resources (not enough free GPUs, or a missing toleration).
- **ImagePullBackOff**: the image name, tag or registry credentials are wrong.
- **CrashLoopBackOff**: the container keeps exiting; read `logs --previous`.
- **OOMKilled**: exceeded its memory limit.
- **Not ready**: the readiness probe fails, often because a large model is still loading, so give it a long enough initial delay.

**Practices.** Set requests and limits; use health probes; pin image versions; keep model weights in a volume or fast cache instead of baking them into huge images; and test failure with chaos tools ([[chaos]]).

?? A pod is stuck in "Pending" and the events say "insufficient nvidia.com/gpu". What is the likely cause?
- A typo in the image name.
- *No node currently has a free GPU matching the request.
- The container crashed.
- The readiness probe is too short.
>> Pending means unscheduled; the message points to the missing resource.

## 5
**Where it came from.** Verma and colleagues (2015) described Borg, Google's internal cluster manager, which ran its production services and batch jobs. Burns and colleagues (2016) described the lessons that shaped Kubernetes, which Google open-sourced in 2014 with version 1.0 following in 2015, and which now lives under the Cloud Native Computing Foundation.

**Adapting it to AI.** Kubernetes was designed for web services that are many, small, restartable and independent. Training is the opposite: one huge, tightly coupled job where all workers must start together and any failure stops everyone. That mismatch drove add-ons for queueing and gang scheduling (Kueue, Volcano), topology-aware placement so that pods land close on the network, and newer APIs for describing devices such as GPUs in more detail (Dynamic Resource Allocation).

**Debates.**

- **Slurm or Kubernetes for training?** Many research labs use Slurm, built for batch jobs on tightly linked clusters; companies running services as well often prefer Kubernetes. Hybrid setups run one on top of the other.
- **Sharing GPUs**: how to split one GPU safely among several small jobs ([[gpu-sharing]]).
- **Cold starts**: starting a pod that must load hundreds of gigabytes of weights is slow; caching, streaming weights and snapshotting are active areas.
- **Agents**: running untrusted, short-lived agent code in isolated sandboxes at large scale ([[sandbox]], [[agent-runtime]]).
- **Control-plane limits**: the database, scheduler and networking strain at tens of thousands of nodes, as OpenAI's account showed.

Open: scheduling that understands both the network and the physics of accelerators, so that Kubernetes can drive the largest training runs as naturally as it drives a website.

?? Why was Kubernetes originally a poor fit for large training jobs?
- It cannot run containers.
- *It was built for many independent, restartable services, whereas training needs many workers started together as one tightly coupled job.
- It has no scheduler.
- It does not support GPUs in any form.
>> Gang scheduling and topology awareness had to be added for jobs where all workers must run at once.

@@ model-parallel
say: When a model is too big for one GPU, its layers or its matrices are split across several GPUs, which then work together as if they were one.
mixup: Model parallelism is not the same as data parallelism. In data parallelism every GPU holds a full copy of the model and sees different data; in model parallelism no single GPU holds the whole model, and all of them work on the same data together.
real: In 2019 Shoeybi and colleagues at NVIDIA published Megatron-LM, which split the matrices inside each transformer layer across GPUs. They trained an 8.3-billion-parameter language model on 512 GPUs, sustaining about 15 petaFLOP/s, and reported that it kept about 76% scaling efficiency compared with a single-GPU baseline. At the time it was one of the largest language models trained, and the method became a standard part of large-model training.

## 1
Imagine a car factory. One way to build more cars is to build many identical factories, each making whole cars. That works only if one factory can hold a complete production line.

Now imagine the car is so large that no building can hold the whole line. You must split it up. One idea: cut the line into sections, with the first building fitting the engine and the next the doors, passing the half-built car along. Another idea: inside one station, several workers share a single big job, each fitting part of the same engine at the same moment.

A giant AI model is that car. Its numbers do not fit in one GPU's memory, so the model itself is divided among many GPUs. This is **model parallelism**, and the two ideas above are its two main forms.

?? Why can't some models simply be copied onto every GPU?
- GPUs cannot store numbers.
- *The model is so large that one GPU's memory cannot hold it.
- Copying is forbidden.
- GPUs only store text.
>> If a single copy does not fit, the model has to be split.

## 2
**Model parallelism** splits one model across several devices so that each holds only a part of it. It is needed when the weights, plus the training state, exceed one GPU's memory ([[gpu]]).

**The main kinds.**

- **Pipeline parallelism**: put different layers on different GPUs. GPU 1 runs layers 1 to 10, GPU 2 runs 11 to 20, and so on; data flows through them like an assembly line ([[pipeline-parallel]]).
- **Tensor parallelism**: split the big matrices inside each layer, so several GPUs compute pieces of the same layer at once and combine the results.
- **Expert parallelism**: in a mixture-of-experts model, put different experts on different GPUs ([[expert-parallel]], [[moe]]).
- **Sequence (context) parallelism**: split a very long input across GPUs ([[context-parallel]]).

**How it differs from data parallelism.** In data parallelism, each GPU holds a whole model copy and trains on different examples ([[data-parallel]]). Sharding the training state, as in FSDP, keeps data parallelism's simplicity while spreading memory ([[fsdp]]). When even that is not enough, or too slow, the model itself is split.

**Where you meet it.** Any model too big for one GPU is split across many, in training and also when serving. Large models use several kinds at once ("3D parallelism").

**What it is not.** It is not a way to make a small model faster: splitting adds communication, so if a model fits on one GPU, use data parallelism first.

**How to think about it.** Every split adds a conversation between GPUs. Tensor parallelism talks twice per layer, so it needs the fastest links, inside one server. Pipeline parallelism talks only at stage boundaries, so it can span servers. The craft is to match the type of split to the speed of the link ([[interconnects]], [[clusters]]). This idea builds on [[transformer]], whose layers and matrices are what is split, and on [[fsdp]], which comes first when memory is the only problem. It leads to [[pipeline-parallel]], [[expert-parallel]] and [[context-parallel]].

?? Which kind of parallelism puts different layers on different GPUs?
- Tensor parallelism.
- *Pipeline parallelism.
- Data parallelism.
- Sequence parallelism.
>> Pipeline stages are consecutive groups of layers, passing activations along.

## 3
**Why we must split: memory.** A 70-billion-parameter model.

- Weights in 16-bit: $70 \times 10^9 \times 2 = 140$ GB.
- Training with the Adam optimiser in mixed precision needs about 16 bytes per parameter (weights, gradients, a full-precision copy and two moment estimates): $70 \times 10^9 \times 16 = 1.12$ TB.
- One GPU has 80 GB, so $1{,}120 / 80 = 14$ GPUs is the least, before counting activations.

**Tensor parallelism by hand.** A transformer's feed-forward block computes $Y = \text{ReLU}(XA)\,B$. Split $A$ by columns and $B$ by rows:

Let $X = (1, -1)$, $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix}$.

- Without splitting: $XA = (1 - 2,\ 2 - 1) = (-1, 1)$. After ReLU: $(0, 1)$. Times $B$: $(0 \cdot 2 + 1 \cdot 3,\ 0 \cdot 1 + 1 \cdot 4) = (3, 4)$.
- GPU 1 takes column 1 of $A$ and row 1 of $B$: $X A_1 = -1$, ReLU gives $0$, times $(2, 1)$ gives $(0, 0)$.
- GPU 2 takes column 2 of $A$ and row 2 of $B$: $X A_2 = 1$, ReLU gives $1$, times $(3, 4)$ gives $(3, 4)$.
- Add the two partial results (one **all-reduce**): $(0,0) + (3,4) = (3, 4)$. Same answer.

The column-then-row split lets the nonlinearity run on each GPU without any communication in between, so only one exchange is needed at the end.

**Pipeline bubble.** With $p$ stages and $m$ micro-batches, the fraction of time wasted while the pipeline fills and drains is $(p - 1)/(m + p - 1)$. For $p = 4$ and $m = 8$: $3/11 = 27\%$. With $m = 32$: $3/35 = 8.6\%$. More micro-batches shrink the bubble.

?? With 4 pipeline stages and 8 micro-batches, about what fraction of time is wasted in the bubble?
- 4%
- *About 27%
- 50%
- None
>> (4 − 1) / (8 + 4 − 1) = 3/11.

## 4
**A sketch of tensor-parallel layers.**

```python
import torch, torch.nn as nn, torch.distributed as dist

class ColumnParallelLinear(nn.Module):
    """Each rank holds a slice of the output columns; no communication in forward."""
    def __init__(self, d_in, d_out, world):
        super().__init__()
        self.w = nn.Parameter(torch.randn(d_in, d_out // world) * 0.02)
    def forward(self, x):
        return x @ self.w                          # local slice of the output

class RowParallelLinear(nn.Module):
    """Each rank holds a slice of the input rows; partial results are summed."""
    def __init__(self, d_in, d_out, world):
        super().__init__()
        self.w = nn.Parameter(torch.randn(d_in // world, d_out) * 0.02)
    def forward(self, x_slice):
        y = x_slice @ self.w                       # partial sum
        dist.all_reduce(y)                         # combine across the tensor-parallel group
        return y

# feed-forward block: column-parallel up-projection, local activation, row-parallel down-projection
# h = act(col(x)); y = row(h)   -> one all-reduce per block in the forward pass
```

**Using real tools.**

- **Serving**: `LLM(model=name, tensor_parallel_size=8)` in vLLM; or `from_pretrained(name, device_map="auto")` in Hugging Face, which places layers on available devices (simple, but only one GPU works at a time).
- **Training**: Megatron-LM and NeMo; DeepSpeed (with ZeRO sharding); PyTorch's FSDP and tensor-parallel and pipelining modules.

**The usual layout.** Tensor parallelism of 8 inside a node, over NVLink. Pipeline stages across nodes. Data parallelism (often sharded) across groups. For a model on 1,024 GPUs: tensor 8 $\times$ pipeline 8 $\times$ data 16 $= 1{,}024$.

| Kind | Communication | Link needed |
|---|---|---|
| Tensor | 2 all-reduces per layer in forward, 2 in backward | Fastest (NVLink) |
| Pipeline | Activations between neighbouring stages | Moderate |
| Data | Gradient all-reduce once per step | Can overlap with compute |
| Expert | All-to-all of tokens | Fast, bursty |

**Typical problems.**

- **Pipeline bubbles and imbalance**: stages that take unequal time. The first and last stages hold the embedding and output layers, which can make them heavier.
- **Activation memory**: pipelines keep many micro-batches' activations alive; recompute some in the backward pass to save memory ([[grad-checkpointing]]).
- **Subtle bugs**: wrong initial seeds across ranks, or different dropout masks within a tensor-parallel group.
- **Debugging**: first check a tiny version of the model on one GPU against the split version; losses should match within numerical noise ([[determinism]]).

?? Why is tensor parallelism usually kept inside one server?
- It cannot use more than one GPU.
- *It needs frequent exchanges that are only fast enough over the very quick links within a server.
- It uses no memory.
- Servers cannot split pipelines.
>> Two all-reduces per layer would stall on slower links between servers.

## 5
**Landmarks.** Huang and colleagues (2019) introduced GPipe, splitting a model into stages and micro-batches. Narayanan and colleagues (2019) proposed PipeDream with interleaved forward and backward passes to keep stages busy. Shoeybi and colleagues (2019) showed efficient tensor parallelism. Rajbhandari and colleagues (2020) introduced ZeRO, which shards optimiser state, gradients and weights across data-parallel workers and is a close cousin ([[fsdp]]). Narayanan and colleagues (2021) combined tensor, pipeline and data parallelism to train a model with one trillion parameters on 3,072 GPUs, reaching 502 petaFLOP/s, about 52% of the peak. Korthikanti and colleagues (2022) added sequence parallelism and selective recomputation to cut activation memory.

**Toward less manual work.** Choosing a layout by hand takes expertise. Zheng and colleagues (2022) built Alpa, which searches for a good plan automatically; Xu and colleagues (2021) built GSPMD, which lets users annotate a few tensors and has the compiler work out the rest. Qi and colleagues (2024) designed "zero-bubble" pipeline schedules that remove most of the idle time.

**Open questions.**

- **Automatic parallelism** that matches expert hand-tuned layouts across new models and chips.
- **Heterogeneous and failing hardware**: splitting work fairly when devices differ in speed or drop out ([[failures]]).
- **Long contexts**: splitting both the sequence and the model without drowning in communication ([[context-parallel]]).
- **Mixture-of-experts**: balancing load and all-to-all traffic ([[expert-parallel]]).
- **Beyond synchronous training**: methods that need far less communication between groups.

Open: whether layouts will be chosen by compilers rather than people, and how to keep all of a huge cluster busy.

?? What did Narayanan and colleagues (2021) show?
- That one GPU is enough for a trillion parameters.
- *That combining tensor, pipeline and data parallelism could train a trillion-parameter model on thousands of GPUs at about half of peak speed.
- That pipelines have no idle time.
- That tensor parallelism should span all servers.
>> Careful combination of the three kinds of splitting kept large GPU fleets reasonably busy.

@@ failures
say: With thousands of chips running together, something breaks every few hours, so large training systems are built to expect failure and recover automatically.
mixup: Failures at scale are not rare accidents. They are routine, and not all are loud: some are silent, where a chip returns wrong numbers without any error, so recovery needs detection as well as restarts.
real: Meta's report on training Llama 3 405B, on up to 16,384 H100 GPUs, gave figures for a 54-day stretch: 466 job interruptions, of which 47 were planned and 419 unexpected, which is about one unexpected interruption every three hours. Around 58% of the unexpected ones traced to GPU problems, such as faulty GPUs or their memory, and the rest to causes such as software bugs and network equipment. Thanks to automation and fast recovery, the team reported that effective training time stayed above 90%, with only a few cases needing human intervention.

## 1
Imagine a marching band of ten thousand people performing a long routine. Even if each person trips only once in several years, with ten thousand of them someone trips every few minutes. A routine that falls apart each time that happens would never finish.

So the band plans for it. It has spare players ready. It has marks on the ground that say "if the routine stops, we all return to this point and carry on from here". And a coach who spots a stumble quickly.

Training a giant AI model is like that. It runs for weeks on thousands of chips, each with a small chance of failing. Together, the chance is large. Success is not about avoiding failure; it is about **recovering** quickly, so that failure costs minutes and not days.

?? Why do failures become routine in very large training runs?
- Large clusters are badly made.
- *Many components each have a small chance of failing, so across thousands of them something fails often.
- Models cause hardware to break.
- Failures only happen on weekends.
>> Failure rates add up with the number of parts.

## 2
**Failures at scale** are the faults that interrupt or silently damage a training run on a large cluster ([[clusters]]).

**Kinds of failure.**

- **GPU**: a dead chip, memory errors in its high-bandwidth memory, overheating ([[hbm]]).
- **Links**: a flaky NVLink or network cable, a switch problem ([[interconnects]]).
- **Host**: a CPU, a disk, power or cooling fault on one server.
- **Software**: driver bugs, communication library hangs, an out-of-memory error, a bad configuration.
- **Silent corruption**: a chip computes wrongly without raising any error, so bad numbers spread into the model.
- **Stragglers**: not a failure, but a part that is slow, which slows everyone.

**Why it matters.** A training job is synchronised, so one dead chip stops all of them. With ten thousand chips, something fails every few hours. Reliability at the scale of hundreds of thousands of chips is an unsolved engineering problem.

**What recovery needs.**

- **Detect quickly**: health checks and timeouts.
- **Replace the bad part**: spare machines on standby.
- **Restart automatically** from the last good **checkpoint** ([[checkpoints]]).
- **Lose little work**: save often and cheaply.
- **Keep the numbers honest**: catch silent corruption before it harms the model.

**What it is not.** It is not just a hardware issue: a restart that loses the data order, the random seeds or the optimiser state gives a different run, which hurts the model ([[determinism]]).

**How to think about it.** Treat failure as normal weather, and measure *goodput*: the share of time spent on useful training progress, not just uptime. It builds on [[clusters]], which are where failures happen, and on [[checkpoints]], which limit what each failure costs. It leads to [[loss-spikes]], which can be caused by bad hardware, and [[chaos]] testing, which injects faults on purpose. Operating it well draws on [[monitoring]], [[alerting]], [[on-call]] and [[postmortems]].

?? What is "goodput" in a training run?
- The speed of the network.
- *The share of time that goes into useful training progress, after failures, restarts and lost work.
- The number of GPUs.
- The size of the checkpoint.
>> Time lost to failures and rework does not count as progress.

## 3
**How often does something fail?** Suppose one GPU, with its server and network port, fails on average once in 5 years: $5 \times 365 \times 24 = 43{,}800$ hours. With 16,384 of them, the cluster as a whole sees a failure about every

$$\frac{43{,}800}{16{,}384} \approx 2.7 \text{ hours.}$$

(Meta's real figure for Llama 3 was close: 419 unexpected interruptions in $54 \times 24 = 1{,}296$ hours, one every $1{,}296 / 419 \approx 3.1$ hours.)

**How often should we save a checkpoint?** Two costs pull against each other: saving takes time $\delta$, and after a failure we lose, on average, half the interval $\tau$ since the last save. A classic rule (Young and Daly) gives the best interval

$$\tau \approx \sqrt{2\,\delta\,M},$$

where $M$ is the mean time between failures. Take $M = 3$ hours $= 10{,}800$ s and a save time of $\delta = 5$ minutes $= 300$ s: $\tau = \sqrt{2 \times 300 \times 10{,}800} \approx 2{,}550$ s, about 42 minutes.

- Cost of saving: $\delta / \tau = 300/2{,}550 \approx 12\%$.
- Cost of redoing lost work: $(\tau/2)/M = 1{,}275/10{,}800 \approx 12\%$.
- Cost of restarting, if each takes 10 minutes: $600/10{,}800 \approx 5.6\%$.

Goodput is about $1 - 0.12 - 0.12 - 0.056 \approx 70\%$.

Now make saving 10 times faster: $\delta = 30$ s. Then $\tau = \sqrt{2 \times 30 \times 10{,}800} \approx 805$ s (13 minutes). Saving costs $30/805 \approx 3.7\%$, rework about $3.7\%$, restarts $5.6\%$: goodput about $87\%$. **Fast checkpoints and fast restarts are worth more than almost anything else.**

**How big is a checkpoint?** For 70 billion parameters, saving the full-precision weights and two optimiser moments takes about 12 bytes per parameter, and with the 16-bit working copy about 14 bytes, so about 1 TB. Writing it quickly needs every GPU to write its own shard in parallel.

?? Using the rule $\tau \approx \sqrt{2\delta M}$, what happens to the best checkpoint interval if saving gets faster?
- It gets longer.
- *It gets shorter: you can afford to save more often.
- It stays the same.
- It becomes zero.
>> A smaller save cost $\delta$ gives a smaller $\tau$, and so less lost work per failure.

## 4
```python
import glob, os, torch

CKPT_DIR = "/shared/ckpt"

def save(step, model, opt, sched, loader_state):
    tmp = f"{CKPT_DIR}/step_{step:08d}.pt.tmp"
    torch.save({"step": step, "model": model.state_dict(), "opt": opt.state_dict(),
                "sched": sched.state_dict(), "loader": loader_state,
                "rng": {"torch": torch.get_rng_state(), "cuda": torch.cuda.get_rng_state_all()}},
               tmp)
    os.replace(tmp, tmp[:-4])                # atomic rename: no half-written checkpoint is ever "latest"

def resume(model, opt, sched):
    files = sorted(glob.glob(f"{CKPT_DIR}/step_*.pt"))
    if not files: return 0, None
    ck = torch.load(files[-1], map_location="cpu")
    model.load_state_dict(ck["model"]); opt.load_state_dict(ck["opt"]); sched.load_state_dict(ck["sched"])
    torch.set_rng_state(ck["rng"]["torch"])
    return ck["step"] + 1, ck["loader"]      # continue exactly where we stopped
```

(At scale each rank saves its own shard in parallel, for example with `torch.distributed.checkpoint`, and the save runs asynchronously so training is not blocked.)

**What production systems add.**

- **Automatic restart**: a launcher with retries (`torchrun --max-restarts`), or a scheduler that requeues the job.
- **Fast failure detection**: communication timeouts and watchdogs so that a hung job aborts instead of waiting forever (for example `TORCH_NCCL_ASYNC_ERROR_HANDLING=1`).
- **Health checks before and during**: GPU diagnostics (`dcgmi diag`), NCCL bandwidth tests, and kernel logs showing GPU "Xid" errors. Bad nodes are removed, and spares swapped in.
- **Straggler detection**: compare each rank's step time and flag the slow ones.
- **Silent corruption defences**: compare checksums or gradient norms across ranks, rerun suspicious steps on other hardware, and watch for sudden loss spikes ([[loss-spikes]]).
- **Tiered checkpoints**: very frequent saves to memory or local disk, less frequent to shared storage.
- **Runbooks and on-call**: because some failures need people ([[on-call]], [[postmortems]]).

**Failure modes of the recovery itself.** Checkpoints that are corrupt or incomplete; a restart that resets the data order, so some data is seen twice or never; an optimiser state not saved; a changed number of GPUs after restart that changes the maths ([[determinism]]); and storage that cannot absorb a thousand simultaneous writers.

?? Why does the example write to a temporary file and then rename it?
- To make the checkpoint smaller.
- *So that a crash during writing never leaves a half-finished file looking like the latest good checkpoint.
- To encrypt it.
- Because the disk requires it.
>> A rename is atomic: the new checkpoint appears complete or not at all.

## 5
**Real accounts.** The Llama 3 paper (Meta, 2024) gives a detailed breakdown of interruptions during training, and describes tools for fast diagnosis, such as tracing which rank is stuck in a collective operation, and how a small team kept effective training time above 90%. Jiang and colleagues (2024) described MegaScale at ByteDance, with diagnostic tools that find and isolate faulty or slow machines on a cluster of more than ten thousand GPUs. The OPT-175B logbook (Zhang and colleagues, 2022) openly recorded many hardware failures, restarts and loss spikes during a two-month run.

**Silent corruption.** Hochschild and colleagues (2021) at Google, and Dixit and colleagues (2021) at Meta, described CPUs that sometimes compute wrong answers without raising any error, at a rate that matters at fleet scale. Similar silent errors in accelerators are a concern for training, where bad values can spread through weights unnoticed.

**Cheaper recovery.** Mohan and colleagues (2021) with CheckFreq, and Wang and colleagues (2023) with Gemini, worked on snapshotting a model to memory quickly and using nearby machines' memory for recovery, to make frequent checkpoints almost free. Jang and colleagues (2023) with Oobleck explored resuming on fewer machines by reconfiguring the pipeline, so a job need not wait for a replacement.

**Open problems.**

- **Reliability at hundreds of thousands of chips**: failure rates scale with size, so recovery must become nearly instantaneous.
- **Detecting silent errors cheaply**, without recomputing everything.
- **Elastic training** that continues on fewer or different machines without changing results.
- **Diagnosis**: finding the one slow link or chip among tens of thousands quickly.
- **Standard metrics**: agreed definitions of goodput so claims can be compared.

Open: whether large training can be made as dependable as other critical infrastructure, or will always rely on fast recovery from a steady stream of faults.

?? What did Hochschild and colleagues (2021) and Dixit and colleagues (2021) report?
- That CPUs never make mistakes.
- *That some CPUs occasionally compute wrong results silently, which matters at large scale.
- That failures are always loud.
- That checkpoints are unnecessary.
>> Silent data corruption exists in real fleets and needs deliberate detection.
