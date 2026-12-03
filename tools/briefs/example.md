@@ tokens
say: Text is cut into tokens, common pieces such as words or parts of words, and each piece gets a number the model can work with.
mixup: A token is not a word. A long word may be several tokens, a space usually belongs to the word after it, and the same sentence takes a different number of tokens in different languages.
real: Petrov and colleagues (2023) measured how many tokens the same text needs in different languages, using 17 tokenisers. The gap reached 15 times in some cases. With the tokeniser used by ChatGPT at the time, they worked out that Arabic speakers would pay about three times more than English speakers for the same content, because services charge per token, and the extra tokens also make answers slower and use up more of the model's memory.

## 1
Imagine building every word from a box of Lego bricks. Very common words, like "the" or "and", are a single brick. Longer or rarer words are built from a few bricks: "un" + "believ" + "able".

A language model reads text the same way. Before it does anything else, it cuts the text into **tokens**, its bricks, and swaps each one for a number from its list. The list, called the vocabulary, usually holds somewhere between thirty thousand and a few hundred thousand tokens.

So a model never sees letters or words directly. It sees a row of numbers, such as 464, 3797, 3332, and learns which numbers tend to follow which.

?? Why do models use pieces of words rather than whole words?
- Because whole words are too short.
- *A fixed set of pieces can build any word, including new or rare ones, without an impossibly long list.
- Because computers cannot store words.
- Because pieces are always one letter long.
>> Common words get their own piece; rare words are assembled from smaller ones, so nothing is ever unreadable.

## 2
**Tokenisation** turns text into a sequence of integers in three steps: split the text into pieces using the vocabulary, look up each piece's number, and hand the numbers to the model, which turns each into an [[embedding]].

Why pieces of words?

- **Letters only**: sequences become very long, and the model must learn spelling before meaning.
- **Whole words only**: the list would need millions of entries and would still meet words it has never seen.
- **Subword pieces**: the compromise. Frequent words are one token; rare words split into a few.

**Why it matters to users.** Models read, remember and charge by the token. A [[context|context window]] of 200,000 tokens holds roughly 150,000 English words. Prices, speed and length limits are all counted in tokens, and languages that the tokeniser splits into more pieces cost more ([[cost]], [[multilingual]]).

?? A service charges per token. Why might a sentence in one language cost more than the same sentence in English?
- Because some languages are harder to think about.
- *The tokeniser may split that language into many more tokens for the same meaning.
- Because English words are shorter.
- Because translation is extra.
>> The vocabulary was built mostly from English text, so other languages are often cut into more, smaller pieces.

## 3
**Building a vocabulary by hand: byte-pair encoding.** Start from single letters and repeatedly merge the most frequent neighbouring pair ([[tokeniser]]).

Training text: "low" 5 times, "lower" 2 times, "newest" 6 times, "widest" 3 times.

| Merge | Pair | Times it appears | New piece |
|---|---|---|---|
| 1 | e + s | 9 (newest 6, widest 3) | es |
| 2 | es + t | 9 | est |
| 3 | l + o | 7 (low 5, lower 2) | lo |
| 4 | lo + w | 7 | low |

Now a word the tokeniser never saw, "lowest", splits neatly into **low + est**, two meaningful pieces. Real tokenisers run tens of thousands of merges on billions of words, and work on raw bytes so that any text, emoji included, can be encoded.

**Quirks you can see.** Because a model sees pieces rather than letters, tasks such as counting the letters in a word or reversing it can be surprisingly hard for it, and numbers may be split in odd places.

?? Using the merges in the table, how is "lowest" split?
- l + o + w + e + s + t
- lowe + st
- *low + est
- lowest, as one token
>> The merges built "low" and "est" as pieces, so the unseen word splits into those two.

## 4
```python
import tiktoken                              # OpenAI's tokeniser library
enc = tiktoken.get_encoding("cl100k_base")
ids = enc.encode("Tokenisation is surprisingly important!")
print(len(ids), ids)
print([enc.decode([i]) for i in ids])        # the pieces, spaces attached
```

**Design choices.**

- **Byte-level** tokenisers start from the 256 possible bytes, so no input is ever unknown.
- **Vocabulary size** trades sequence length against the size of the embedding table: 100,000 tokens with 4,096 numbers each is 410 million parameters in the table alone.
- **Special tokens** mark structure: start of text, end of turn, a tool call.
- **Numbers**: splitting digits one by one, as some tokenisers do, helps arithmetic.

**Practical habits.** Count tokens, not characters, when you budget cost or fit text into a context. Watch for invisible differences: " Hello" with a leading space is usually a different token from "Hello".

?? Why do byte-level tokenisers never meet an unknown character?
- They delete characters they do not know.
- *Every piece of text is made of bytes, and all 256 bytes are in the vocabulary.
- They only accept English.
- They use a dictionary of every word in every language.
>> Anything can fall back to its individual bytes, so nothing is ever unreadable.

## 5
**Where it came from.** Byte-pair encoding began as a data-compression method (Gage, 1994). Sennrich, Haddow and Birch (2016) adapted it to translation so that rare words could be built from pieces. Google's WordPiece (2012, then in its 2016 translation system) and SentencePiece (Kudo and Richardson, 2018), which treats the space as an ordinary symbol, are close relatives.

**Fairness.** Petrov and colleagues (2023) showed that tokenisers treat languages very unequally, which affects cost, speed and how much text fits in context, and argued for tokenisers designed to be fair across languages.

**Without tokens?** Models that read raw bytes avoid tokenisers altogether, at the price of much longer sequences. ByT5 (Xue and colleagues, 2022) showed it can work; Meta's Byte Latent Transformer (2024) groups bytes into patches of varying size, spending more computation where the text is harder to predict.

Open: whether future models will drop fixed vocabularies, and how tokenisation shapes what models find easy or hard.

?? What was byte-pair encoding originally invented for?
- Teaching children to read.
- *Compressing data.
- Translating between languages.
- Encrypting messages.
>> Gage described it in 1994 as a compression method; it was adapted for language models two decades later.

@@ next-token
say: A language model does one thing: given some text, it gives a probability to every possible next token.
mixup: Predicting the next word sounds as simple as phone autocomplete. But predicting well across all kinds of text rewards grammar, facts and even some reasoning, because all of them help guess what comes next.
toy: nexttoken
real: Claude Shannon measured how predictable English is in 1951, by asking people to guess the next letter of a passage one letter at a time. From how often they guessed right, he estimated that printed English carries only about 0.6 to 1.3 bits of information per letter, far below the roughly 4.7 bits it would carry if the 26 letters and the space were equally likely. Language is highly predictable, and modern language models are machines built to exploit exactly that.

## 1
Your friend says, "I'm so hungry I could eat a…" and you already know the next word. You have heard enough sentences to guess well.

A language model plays this game, and nothing else. Given some text, it lists every token it knows and gives each one a chance of coming next: "horse" very likely, "sandwich" fairly likely, "piano" very unlikely.

To write, it picks one of the likely words, adds it to the text, and plays the game again with the longer text. Word by word, an answer appears. Try it above: change the temperature and watch the chances change.

?? How does a language model write a whole answer?
- It looks the answer up in a database.
- *It predicts one next token, adds it to the text, and repeats.
- It writes all the words at once.
- It copies the most similar web page.
>> Writing is the next-token game played over and over, each time on the text so far.

## 2
Given the text so far, a model outputs one score (a **logit**) for every token in its vocabulary. [[softmax|Softmax]] turns the scores into a probability [[distribution]]:

$$P(\text{token } i \mid \text{text}) = \frac{e^{z_i}}{\sum_j e^{z_j}}$$

**Training.** Show the model real text. At every position, it predicts the next token; the [[loss]] is [[cross-entropy]], minus the log of the probability it gave to the token that actually came next. Make that loss small across trillions of tokens and you have [[pretraining]].

**Writing.** Choose a token from the distribution ([[sampling]]), append it, predict again.

- **Greedy**: always take the most likely token. Safe, often repetitive.
- **Temperature**: divide the scores by a temperature $T$ before softmax. $T < 1$ sharpens the distribution; $T > 1$ flattens it.
- **Top-p**: sample only from the smallest set of tokens whose probabilities add up to $p$, such as 90%.

?? What happens to the probabilities when the temperature is lowered below 1?
- They all become equal.
- *The most likely token becomes even more likely, and unlikely ones fade.
- The model writes in a different language.
- Nothing changes.
>> Dividing scores by a small number stretches the gaps between them, so softmax favours the top choice more.

## 3
**Working the toy's numbers.** After "The cat sat on the", suppose the scores are: mat 3.1, sofa 2.5, floor 2.2, roof 1.3, keyboard 1.1, moon −0.6.

At temperature 1: $e^{3.1} \approx 22.2$, $e^{2.5} \approx 12.2$, $e^{2.2} \approx 9.0$, $e^{1.3} \approx 3.7$, $e^{1.1} \approx 3.0$, $e^{-0.6} \approx 0.55$. They add up to about 50.6.

| Token | Probability at T = 1 | at T = 0.5 |
|---|---|---|
| mat | 0.44 | 0.66 |
| sofa | 0.24 | 0.20 |
| floor | 0.18 | 0.11 |
| roof | 0.07 | 0.02 |
| keyboard | 0.06 | 0.01 |
| moon | 0.01 | 0.0004 |

**The training loss.** If the real next word was "sofa", the loss at that position is $-\ln 0.24 \approx 1.42$. Had it been "mat", $-\ln 0.44 \approx 0.83$. Training nudges the weights so that real next tokens get higher probability.

**Perplexity** is $e^{\text{average loss}}$: roughly how many equally likely choices the model is torn between ([[perplexity]]).

?? If the model gives the real next token a probability of 0.24, what is the loss at that position?
- 0.24
- *About 1.42
- 0.76
- 24
>> Cross-entropy loss is minus the natural log of the probability given to the right token: −ln 0.24 ≈ 1.42.

## 4
```python
import torch, torch.nn.functional as F
logits = model(ids)[:, -1, :]                  # scores for the next token
probs = F.softmax(logits / temperature, dim=-1)
# top-p: keep the smallest set of tokens covering 90% of the probability
sorted_p, idx = probs.sort(descending=True)
keep = sorted_p.cumsum(-1) - sorted_p < 0.9
sorted_p[~keep] = 0
next_id = idx.gather(-1, torch.multinomial(sorted_p / sorted_p.sum(), 1))
ids = torch.cat([ids, next_id], dim=-1)

# Training predicts every position at once
loss = F.cross_entropy(model(ids[:, :-1]).flatten(0, 1), ids[:, 1:].flatten())
```

**Every position in parallel.** In training, the model predicts the token after every position of a passage in a single pass. A mask stops each position from seeing the tokens after it ([[causal-mask]]). That parallelism is a large part of why [[transformer|transformers]] train so efficiently.

**Writing is sequential.** At generation time each new token depends on the last, so tokens come out one at a time. Caching the work already done for earlier tokens makes this fast ([[kv-cache]]).

?? Why can training predict every position of a passage at once, while writing must go one token at a time?
- Training uses a different model.
- *In training the real text is already known, so all positions can be predicted together behind a mask; in writing, each token depends on the one just chosen.
- Writing is deliberately slowed down.
- Training only predicts the last token.
>> The mask lets each position see only its past, so known text can be processed in parallel.

## 5
**Prediction is compression.** Shannon's work linked predicting text with compressing it: a model that assigns high probability to what comes next can encode text in few bits. Delétang and colleagues (2024) showed large language models compress text, and even images and audio, better than standard compressors, when the model's own size is not counted.

**From counts to networks.** Early models counted word sequences ([[n-grams]]). Bengio and colleagues (2003) introduced a neural network that predicted the next word from learned word vectors, so it could generalise to word combinations it had never seen.

**Is predicting one token enough?** Critics argue that next-token training produces fluent text without reliable planning or grounding in the world; supporters point to the reasoning that emerges at scale. Variations train models to predict several tokens ahead at once (Gloeckle and colleagues, 2024), which helped on some coding tasks.

Open: how much understanding next-token prediction can produce, and what a model must represent about the world to predict text well.

?? What did Shannon estimate about printed English?
- Every letter is equally likely.
- *It carries only about 0.6 to 1.3 bits per letter, so it is highly predictable.
- It cannot be predicted at all.
- It carries exactly 26 bits per letter.
>> People guessed the next letter so often that most of each letter's information was already implied by the text before it.

@@ language-model
say: A language model is a neural network trained to predict the next token; run it again and again, feeding its own words back in, and it writes.
mixup: A language model is not a database that looks answers up. It holds patterns in its weights, which is why it can be fluent and wrong at the same time.
real: In February 2019 OpenAI announced GPT-2, a 1.5-billion-parameter language model, but at first released only smaller versions, saying it was concerned about misuse such as mass-produced fake text. It released larger versions in stages over the year and published the full model in November 2019. The episode started a lasting argument about how openly powerful models should be released.

## 1
Imagine a storyteller who has read a huge library. You give them the start of a story, and they continue it, one word at a time, always choosing a word that fits what came before.

A **language model** is that storyteller, made of numbers. It has been trained to guess the next word on an enormous amount of text. To write, it guesses a word, adds it to the story, and guesses again with the story now one word longer.

It never looks anything up. Everything it knows is squeezed into its settings, millions or billions of them, which is why it can write beautifully and still get a fact wrong.

?? Where does a language model's knowledge come from?
- A search engine it checks before answering.
- *Patterns it absorbed into its settings while learning to predict text.
- A list of facts typed in by programmers.
- The person asking the question.
>> It learned from text during training; unless it is given tools, it does not look anything up.

## 2
A **language model** assigns probabilities to text. In practice: a [[network]] that, given a sequence of [[tokens]], predicts the [[next-token|next token]].

**The writing loop.**

1. Turn the prompt into tokens.
2. Predict a distribution over the next token.
3. Choose one ([[sampling]]) and append it.
4. Repeat until a stop token or a length limit.

**Words you will meet.**

- **Parameters**: the learned settings, from millions to over a trillion.
- **Context window**: how many tokens it can take into account at once ([[context]]).
- **Base model**: fresh from [[pretraining]]; it continues text.
- **Assistant model**: further trained with [[fine-tuning]], [[instruction-tuning]] and [[rlhf]] to follow requests and hold a conversation.

Almost every large language model today is a [[transformer]].

?? What is the difference between a base model and an assistant model?
- They are different sizes.
- *A base model just continues text; an assistant has had extra training to follow requests and converse.
- Only the assistant can read tokens.
- Base models are not neural networks.
>> Pretraining makes a text continuer; post-training turns it into something that answers.

## 3
**Before neural networks: counting.** A two-word model counts which word follows which ([[n-grams]]). Suppose in its training text "I like" was followed by "tea" 3 times and "maths" once:

$$P(\text{tea} \mid \text{like}) = 3/4 = 0.75, \qquad P(\text{maths} \mid \text{like}) = 0.25$$

Its weakness: it has never seen "I like geography", so it gives it probability zero, even though it is perfectly sensible. Counting cannot generalise.

**Neural models generalise.** Because words become [[embedding|embeddings]], "geography" sits near "maths" and "history", and a network trained on "I like maths" gives "I like geography" a sensible probability too.

**A generation, step by step.**

| Text so far | Most likely next token | Chosen |
|---|---|---|
| Plants make food using | light (0.61) | light |
| Plants make food using light | from (0.38) | from |
| Plants make food using light from | the (0.72) | the |

Each row is one full run of the model.

?? Why does a counting model give "I like geography" a probability of zero?
- Geography is a hard subject.
- *It has never seen that pair of words, and counting cannot generalise from similar words.
- Its vocabulary has no nouns.
- It only counts sentences that end in "tea".
>> Counts only cover what was seen; neural models use similarity between words to cover what was not.

## 4
```python
from transformers import AutoTokenizer, AutoModelForCausalLM
tok = AutoTokenizer.from_pretrained("gpt2")
model = AutoModelForCausalLM.from_pretrained("gpt2")
ids = tok("Plants make food using", return_tensors="pt").input_ids
out = model.generate(ids, max_new_tokens=20, do_sample=True, temperature=0.7, top_p=0.9)
print(tok.decode(out[0]))
```

**What size means in practice.**

- **Memory**: each parameter takes 2 bytes at 16-bit precision, so a 7-billion-parameter model needs about 14 GB just to hold its weights, before the cache for the conversation.
- **Speed**: writing is limited mostly by how fast weights can be read from memory, once per token ([[hbm]]).
- **Context**: longer contexts cost memory for the [[kv-cache]] and compute for [[attention]].

**Base versus chat.** Chat models expect a template that marks who is speaking ("system", "user", "assistant") with special tokens. Sending plain text to a chat model, or a chat template to a base model, gives poor results.

?? About how much memory do the weights of a 7-billion-parameter model need at 16-bit precision?
- 7 MB
- 700 MB
- *About 14 GB
- About 1 TB
>> 7 billion parameters × 2 bytes each ≈ 14 billion bytes.

## 5
**A short history.** Shannon (1948 and 1951) treated English as a probabilistic source. Statistical models of word sequences powered speech recognition from the 1970s (Jelinek and colleagues at IBM). Bengio and colleagues (2003) introduced neural language models; Mikolov and colleagues (2010) used recurrent networks ([[sequence-nets]]). Then transformers: GPT (2018), GPT-2 (2019) and GPT-3 (2020), at 175 billion parameters, which could do new tasks from a few examples in the prompt without retraining.

**Do abilities appear suddenly?** Wei and colleagues (2022) described "emergent" abilities that seemed to switch on above a certain size. Schaeffer and colleagues (2023) argued that much of the suddenness came from the way abilities were scored: measured more smoothly, many improved gradually.

**Do they model the world?** Li and colleagues (2023) trained a model only on lists of moves from the board game Othello and found it had built an internal picture of the board that researchers could read and even edit. Whether large models build such pictures of the real world is debated.

Open: what language models represent, how reliable their reasoning is, and how to tell real understanding from very good imitation.

?? What did Schaeffer and colleagues argue about "emergent" abilities?
- They prove models are conscious.
- *Much of their apparent suddenness came from how the abilities were scored.
- They only appear in small models.
- They are caused by bugs.
>> With smoother measures, many abilities improved steadily with size rather than jumping.

@@ attention
say: Attention lets every token look at the other tokens and decide how much each one matters right now, then blend their information accordingly.
mixup: Attention in AI is not attention in psychology. It is a weighted average over words, worked out by matching vectors; there is no awareness or focus behind it. glassbox marks the two as a false friend: same word, different idea.
toy: lookup
real: In 2016 Google switched Google Translate to a neural system, GNMT: a deep network of eight encoder and eight decoder layers that used attention to line up each output word with the input words it depended on. In side-by-side judgements on simple sentences, human raters found it made about 60% fewer translation errors than the phrase-based system it replaced.

## 1
Read this: "The trophy didn't fit in the suitcase because it was too big." What does "it" mean? You know straight away: the trophy. To work that out, you glanced back at "trophy" and "suitcase" and decided which one mattered for "it".

**Attention** gives a model the same ability. For each word, it looks at the other words in the text, gives each one a score for how relevant it is right now, and gathers information mostly from the relevant ones.

Every word does this, all at the same time, in every layer of the model. It is how a model keeps track of who did what to whom, even across long passages. The toy above shows the core trick: a soft lookup that blends what it finds.

?? In "The trophy didn't fit in the suitcase because it was too big", what does attention help the model do?
- Count the words.
- *Work out which earlier word "it" refers to by weighing how relevant each one is.
- Translate the sentence.
- Find the longest word.
>> Attention lets "it" draw information mostly from "trophy", the word that matters here.

## 2
**Attention** is a [[soft-lookup|soft lookup]]. Each token's vector is turned into three vectors ([[qkv]]):

- a **query**: what this token is looking for,
- a **key**: what this token can offer to others,
- a **value**: the information it passes on.

For each token, its query is compared with every key by a dot product ([[similarity]]). [[softmax|Softmax]] turns the scores into weights that add up to 1. The output is the weighted average of the values.

$$\text{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d}}\right) V$$

Dividing by $\sqrt{d}$, where $d$ is the length of the vectors, stops the scores growing so large that softmax picks just one token.

- **Self-attention**: tokens attend to tokens in the same text.
- **Masked**: when writing, each token may only look backwards ([[causal-mask]]).
- **Multi-head**: several attentions run side by side, each free to track a different kind of relationship ([[multi-head]]).

?? In attention, what are the weights used for?
- To choose which layer to run.
- *To average the value vectors, so relevant tokens contribute more.
- To delete irrelevant words from the text.
- To set the learning rate.
>> The weights say how much each token's value counts in the blend.

## 3
**Attention by hand.** One query and two tokens, each with a key and a value, in two dimensions ($d = 2$):

- query $q = (1, 0)$
- "trophy": key $(1, 0)$, value $(10, 0)$
- "suitcase": key $(0, 1)$, value $(0, 10)$

**Scores**: $q \cdot k_{\text{trophy}} = 1$, $q \cdot k_{\text{suitcase}} = 0$. Divide by $\sqrt{2}$: $0.71$ and $0$.

**Weights**: $e^{0.71} \approx 2.03$ and $e^0 = 1$, so the weights are $2.03 / 3.03 \approx 0.67$ and $0.33$.

**Output**: $0.67 \times (10, 0) + 0.33 \times (0, 10) = (6.7, 3.3)$, mostly trophy, a little suitcase.

**Why the cost grows fast.** Every token compares itself with every other: a text of $n$ tokens needs $n^2$ scores. Doubling the length quadruples the work, which is why long contexts are expensive.

?? If the query matched both keys equally, what would the weights be?
- 1 and 0
- *0.5 and 0.5
- 0.67 and 0.33
- 2 and 2
>> Equal scores give equal softmax weights, so the output would be an even blend.

## 4
```python
import numpy as np
def attention(Q, K, V, causal=True):
    d = Q.shape[-1]
    scores = Q @ K.T / np.sqrt(d)                    # (n, n)
    if causal:                                       # no peeking ahead
        scores += np.triu(np.full(scores.shape, -1e9), k=1)
    w = np.exp(scores - scores.max(-1, keepdims=True))
    w /= w.sum(-1, keepdims=True)                    # softmax per row
    return w @ V                                     # (n, d)
```

In a model, $Q = XW_Q$, $K = XW_K$ and $V = XW_V$, where $X$ holds the token vectors and the three matrices are learned. Multi-head attention splits the vectors into, say, 32 heads of 128 numbers, runs attention in each, and joins the results.

**Making it fast.**

- **KV cache**: when writing, keys and values of earlier tokens are stored, so each new token computes only its own ([[kv-cache]]).
- **FlashAttention**: computes exact attention in tiles that fit in the chip's fast memory, avoiding the huge $n \times n$ table in slow memory ([[flash-attention]]).
- **Grouped-query attention**: several query heads share one key and value head, shrinking the cache.

?? Why does a KV cache speed up writing?
- It skips the attention step entirely.
- *Keys and values for earlier tokens are kept, so each new token only has to compute its own.
- It stores the final answer in advance.
- It lowers the temperature.
>> Without the cache, every new token would recompute the keys and values for the whole text.

## 5
**Origins.** Bahdanau, Cho and Bengio (2014) added attention to translation networks, letting the decoder look back over all the input words instead of squeezing the sentence into one fixed vector ([[seq2seq]]). Vaswani and colleagues (2017) built a model from attention alone, the [[transformer]].

**What heads learn.** Olsson and colleagues (2022) identified "induction heads", pairs of attention heads that spot a repeated pattern and copy what came after it last time, and linked them to models' ability to learn from examples in the prompt. Ramsauer and colleagues (2020) showed that attention's update matches retrieval in a modern form of Hopfield network, an old model of associative memory ([[hopfield-attention]]).

**Beyond quadratic cost.** Many methods approximate attention to scale linearly with length. State-space models such as Mamba (Gu and Dao, 2023) drop attention for a recurrent design with selective memory, and hybrids mix the two ([[ssm]]).

Open: how to use very long contexts reliably, since models often miss information buried in the middle of long inputs.

?? What did Bahdanau, Cho and Bengio's 2014 attention fix in translation networks?
- They made training cheaper by removing layers.
- *The decoder no longer had to rely on one fixed vector for the whole sentence; it could look back at every input word.
- They removed the need for vocabularies.
- They made models able to see images.
>> Attention let each output word draw on the most relevant input words directly.

@@ transformer
say: The transformer stacks attention and small feed-forward networks, layer after layer, and is the design behind nearly every major language model.
mixup: "Transformer" names a design, not a product. GPT, Claude, Gemini, Llama and BERT are all built from transformer blocks but differ in size, data and training. (The T in GPT stands for transformer.)
real: The transformer was introduced in 2017 by eight researchers working at Google, in the paper "Attention Is All You Need", by Vaswani and colleagues. Their larger model trained in three and a half days on eight graphics processors and set new records for English-to-German and English-to-French translation, at a small fraction of the training cost of earlier best systems. Within a few years the design spread from translation to almost every kind of AI, from chatbots to image generators to predicting the shapes of proteins.

## 1
Imagine a team editing an essay in rounds. In each round, two things happen. First, every sentence looks at all the other sentences to see how they connect. Then each sentence is polished on its own. After many rounds, the essay is far clearer than the first draft.

A **transformer** works on text the same way. It turns each token into a list of numbers, then passes them through many identical blocks. In each block, **attention** lets every token gather what it needs from the others, then a small network refines each token on its own. Stack dozens of these blocks and the numbers come to represent grammar, facts and meaning.

At the end, the last token's numbers are turned into a prediction of the next token.

?? What are the two things each transformer block does?
- Translate, then summarise.
- *Let tokens gather information from each other with attention, then refine each token with a small network.
- Count the words, then sort them.
- Save the text, then delete it.
>> Mixing between tokens (attention) and processing within each token (the feed-forward network), repeated block after block.

## 2
A **transformer** is a [[network]] built from identical blocks:

1. **Embed**: tokens become vectors ([[embedding]]), with information about word order added ([[positions]]).
2. **Blocks**, repeated $N$ times. Each has:
   - **[[attention]]**: tokens exchange information;
   - **a feed-forward network** ([[ffn]]): each token is processed on its own, by the same small network;
   - **[[residual|skip connections]]** around both, and **[[normalisation]]**, so very deep stacks train well.
3. **Output**: the final vectors are turned into scores over the vocabulary.

**Why it won.** Earlier language networks ([[sequence-nets]]) read text one token at a time, which is slow to train. A transformer processes all positions of a passage at once in training, which suits [[gpu|GPUs]] perfectly, and attention connects distant words directly.

**Three families.** Encoder-only (BERT) reads text to understand it; decoder-only (GPT, Claude, Llama) writes text; encoder-decoder (the original, and T5) maps one text to another.

?? Why do transformers train faster than earlier recurrent networks?
- They have fewer parameters.
- *They process every position of a passage at once instead of one token after another.
- They skip backpropagation.
- They only train on short sentences.
>> Parallel processing over positions fits GPUs well, so far more text can be trained on per hour.

## 3
**Where the parameters are.** Take a block with vectors of $d = 768$ numbers:

- **Attention**: four $d \times d$ matrices (query, key, value, output) $= 4d^2 \approx 2.36$ million.
- **Feed-forward**: up to $4d$ and back, $2 \times d \times 4d = 8d^2 \approx 4.72$ million.
- **Per block**: about $12d^2 \approx 7.08$ million.

Twelve blocks: about 85 million. Add the token embedding table, 50,257 tokens × 768 ≈ 38.6 million, and the position table, and you reach about 124 million: GPT-2's smallest model.

Two lessons: most of a transformer's parameters sit in the feed-forward networks, and parameters grow with the square of the width.

**Compute rule of thumb.** Training costs about $6 \times \text{parameters} \times \text{tokens}$ arithmetic operations ([[flops]]). A 124-million-parameter model on 10 billion tokens: $6 \times 1.24 \times 10^{8} \times 10^{10} \approx 7.4 \times 10^{18}$.

?? Which part of a standard transformer block holds most of its parameters?
- The attention mask.
- *The feed-forward network.
- The normalisation layers.
- The output scores.
>> About 8d² of the block's 12d² parameters are in the feed-forward network.

## 4
```python
import torch.nn as nn
class Block(nn.Module):
    def __init__(self, d, heads):
        super().__init__()
        self.n1, self.n2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.attn = nn.MultiheadAttention(d, heads, batch_first=True)
        self.ffn = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))
    def forward(self, x, mask):
        h = self.n1(x)
        x = x + self.attn(h, h, h, attn_mask=mask, need_weights=False)[0]  # mix between tokens
        return x + self.ffn(self.n2(x))                                     # refine each token
```

This is the "pre-norm" arrangement most models use: normalise, transform, add back.

**What modern models change.**

- **Positions**: rotary position embeddings (RoPE) rotate queries and keys by position ([[positions]]).
- **Feed-forward**: gated variants (SwiGLU).
- **Mixture of experts**: many feed-forward networks per block, with each token routed to a few, so total parameters grow without every token paying for them ([[moe]]).
- **Attention**: grouped-query attention and long-context tricks.

?? What does a mixture-of-experts block do?
- Uses several attention masks at once.
- *Has many feed-forward networks and sends each token to only a few of them.
- Trains several separate models and averages them.
- Removes the feed-forward network.
>> The model can hold many more parameters while each token uses only a fraction of them.

## 5
**Spread.** BERT (Devlin and colleagues, 2018) used the encoder for understanding text; the GPT series used the decoder for writing. The Vision Transformer (Dosovitskiy and colleagues, 2020) cut images into patches and treated them like tokens ([[vit]]). AlphaFold 2 (2021) used attention-based blocks to predict protein structures ([[protein-folding]]). Speech, music, robot control and weather forecasting followed.

**Why does it work so well?** Partly engineering: it is easy to train in parallel and scales smoothly with data and compute ([[scaling]]). Partly flexibility: attention can learn to route information in many ways. Interpretability research is mapping the circuits inside, from induction heads to features stored in superposition ([[interpretability]]).

**Challengers.** Attention's cost grows with the square of the length. State-space models and other recurrent designs run in linear time, and hybrids that mix them with attention are being tried at scale ([[ssm]]).

Open: whether the transformer is the lasting design or a stepping stone, and how to make it learn from far less data, as people do.

?? What did the Vision Transformer do to apply transformers to images?
- Turned images into sound.
- *Cut images into patches and treated each patch like a token.
- Used only convolution layers.
- Described each image in words first.
>> Once an image is a sequence of patch vectors, the same transformer blocks can process it.

@@ pretraining
say: Pretraining teaches a model to predict the next token across a vast amount of text, and it is where nearly all of the model's knowledge and skill comes from.
mixup: Pretraining does not give you an assistant. A pretrained "base" model continues text: ask it a question and it may answer, or it may continue with more questions, because that is what many documents look like.
real: In 2022 DeepMind trained Chinchilla, a 70-billion-parameter model, on 1.4 trillion tokens. With about the same computing budget as its earlier Gopher model (280 billion parameters, trained on 300 billion tokens), Chinchilla did better on almost every test. The lesson, roughly 20 training tokens per parameter for the best use of a fixed budget, changed how models were sized; later models have been trained on far more text still.

## 1
Before choosing a career, imagine reading every book, article and website you could find, millions of them, while constantly playing one game: cover the next word and guess it.

To get good at that game you would have to learn grammar, spelling and style, and many facts, because facts help you guess ("The capital of France is…"). You would even pick up some reasoning, because explanations follow patterns too.

**Pretraining** is this, for a language model. It is the long first stage of training, on an enormous amount of text, and it is where the model gets almost everything it knows. The later stages mostly teach it how to behave.

?? Why does predicting the next word make a model learn facts?
- Facts are typed in separately.
- *Knowing facts helps guess what comes next in real text, so training rewards learning them.
- The model memorises a list of encyclopaedias.
- It does not learn any facts.
>> To guess the word after "The capital of France is", it helps to know the answer.

## 2
**Pretraining** is self-supervised: the labels come free from the text itself, because every next token is the answer to the question "what comes next?" ([[next-token]]).

**The recipe.**

1. **Collect** text at internet scale: web pages, books, code, scientific papers ([[web-text]]).
2. **Clean** it: remove duplicates, spam and low-quality pages, filter harmful content and personal data.
3. **Tokenise** it ([[tokens]]).
4. **Train** a [[transformer]] [[language-model]] with the [[training-loop]] for weeks or months, on thousands of chips.

**What comes out.** A **base model**: excellent at continuing text in any style, knowledgeable, but not yet a helpful assistant. The later stages, [[fine-tuning]], [[instruction-tuning]] and [[rlhf]], use far less data and compute, and shape behaviour rather than knowledge.

**Side effects.** Whatever is in the data, including errors, biases and copyrighted text, can end up in the model. A model can repeat rare passages word for word ([[memorisation]]) and can make up plausible falsehoods ([[hallucination]]).

?? Why is pretraining called self-supervised?
- A human supervises every example.
- *The text itself supplies the answers: each next token is the label for the text before it.
- The model writes its own training data.
- It uses no data at all.
>> No one labels anything; the next word is always the right answer.

## 3
**How much computing does it take?** Training costs about $6 \times N \times D$ arithmetic operations, for $N$ parameters and $D$ training tokens ([[flops]]).

For a Chinchilla-sized run, $N = 7 \times 10^{10}$ and $D = 1.4 \times 10^{12}$:

$$6 \times 7 \times 10^{10} \times 1.4 \times 10^{12} \approx 5.9 \times 10^{23} \text{ operations.}$$

Suppose each chip actually delivers $4 \times 10^{14}$ operations per second (an illustrative figure for a modern accelerator running well):

- $5.9 \times 10^{23} / 4 \times 10^{14} \approx 1.5 \times 10^{9}$ chip-seconds, about 410,000 chip-hours.
- On 1,000 chips: about 17 days.

**The compute-optimal rule.** For a fixed budget, Hoffmann and colleagues found that parameters and training tokens should grow together, about 20 tokens per parameter. Many recent models deliberately go far beyond that: a smaller model trained on more text costs more to train but less to run for millions of users. Meta trained even its smallest Llama 3 model, with 8 billion parameters, on more than 15 trillion tokens.

?? Using the 6 × N × D rule, what happens to training compute if you double both the model size and the data?
- It doubles.
- *It quadruples.
- It stays the same.
- It halves.
>> Compute is proportional to N × D, so doubling both multiplies it by 2 × 2 = 4.

## 4
**The data pipeline does much of the work.**

- **Deduplication**: near-identical pages are found with hashing methods such as MinHash and removed; duplicates waste compute and increase memorisation.
- **Quality filters**: simple rules and small classifiers score pages, and the best are kept or repeated.
- **Mixtures**: the proportions of web, code, books, maths and languages are tuned, often changing near the end of training.
- **Contamination checks**: test questions are removed from the training data, so benchmark scores mean something ([[benchmarks]]).

**Training at scale** needs a learning-rate schedule with warm-up, frequent [[checkpoints]], monitoring of held-out loss, and plans for loss spikes ([[loss-spikes]]).

**Evaluating a base model.** Held-out perplexity, plus few-shot tests: give a handful of examples in the prompt and see whether it continues the pattern correctly ([[perplexity]]).

?? Why are benchmark questions removed from the pretraining data?
- To make the model smaller.
- *So that test scores measure ability, not memory of the answers.
- Because benchmarks are copyrighted.
- To make training faster.
>> A model that saw the test during training would score well without being able to do the task.

## 5
**Scaling laws.** Kaplan and colleagues (2020) found that loss falls as a smooth power law as model size, data and compute grow. Hoffmann and colleagues (2022) corrected the balance towards more data ([[scaling]]). These laws let teams predict a large run's result from small trial runs.

**Running out of text.** Villalobos and colleagues estimated that the stock of high-quality public human-written text could be used up around the end of this decade at current rates. Responses include repeating good data for several passes, using more languages and kinds of data, and generating training data with models ([[synthetic-data]]). Shumailov and colleagues (2024) showed that models trained repeatedly on their own outputs degrade, losing the rare parts of the original data, so synthetic data needs care.

**What is learned?** Knowledge appears to be stored in the feed-forward layers in ways researchers can partly locate and edit. Continued pretraining on specialist text, such as medicine or law, adapts a model's knowledge without starting again ([[continued-pretraining]]).

Open: how much more scaling helps, how to learn as efficiently as a child does from so much less language, and what training data is fair to use.

?? What did Shumailov and colleagues (2024) find about training models on their own outputs, over and over?
- Models improve without limit.
- *The models degrade and lose the rare parts of the original data.
- Nothing changes.
- The models become smaller.
>> Each generation narrows the data a little, and the unusual cases disappear first.

@@ fine-tuning
say: Fine-tuning continues training a pretrained model on a smaller, focused set of examples, to shape it for a particular job.
mixup: Fine-tuning is the wrong tool for adding fresh facts that change often; that is what retrieval is for. It shapes behaviour, style and skills more reliably than it teaches new facts.
real: In 2021 OpenAI fine-tuned a GPT language model on publicly available code from GitHub and called the result Codex. On a new test of 164 hand-written programming problems, Codex solved 28.8% with a single attempt, while GPT-3, which had not been fine-tuned on code, solved none. A version of Codex powered the first GitHub Copilot.

## 1
A family doctor already knows a great deal about the body. To become a heart surgeon, she doesn't start medical school again. She spends a few more years practising heart cases, building on everything she already knows.

**Fine-tuning** does the same for an AI model. Start with a model that has already learned a lot from enormous amounts of data, then train it a little more on a smaller set of examples of the job you want: writing code, answering in a company's style, sorting customer emails.

It is far cheaper than training from scratch, because the model keeps nearly everything it knew and only adjusts.

?? Why is fine-tuning cheaper than training a model from scratch?
- It uses a smaller computer.
- *The model already knows most of what it needs and only has to adjust for the new job.
- It skips the loss function.
- Fine-tuned models have no parameters.
>> Building on pretrained knowledge needs far less data and compute.

## 2
**Fine-tuning** starts from a pretrained model's weights ([[pretraining]]) and continues the [[training-loop]] on task data, usually with a small [[learning-rate]], for a short time.

**Two ways to do it.**

- **Full fine-tuning**: update every weight. Most flexible; needs the most memory, and a full copy of the model for each task.
- **Parameter-efficient fine-tuning**: freeze the original weights and train a small add-on. The most common is LoRA, which learns small low-rank corrections to the weight matrices ([[lora]]).

**What it is good for.** Teaching a format, a tone, a skill or a narrow task; making a small model as good as a big one on one job ([[distillation]]); [[instruction-tuning]], which is fine-tuning on requests and answers.

**What can go wrong.**

- **Overfitting** to a small dataset ([[overfitting]]).
- **Forgetting**: general abilities fade as the model specialises.
- **Undoing safety**: fine-tuning can weaken the refusals a model was trained to make.

It is often confused with retrieval ([[rag]]): retrieval gives the model facts to read at answer time; fine-tuning changes the model itself.

?? A company's prices change every week. Should they fine-tune a model on the price list?
- Yes, every week.
- *Usually not: retrieving the current price list at answer time is simpler and more reliable.
- Yes, but only once.
- It makes no difference.
>> Fine-tuning is slow to update and unreliable for exact facts; retrieval reads the latest version every time.

## 3
**How small can the add-on be?** LoRA replaces an update to a weight matrix $W$ (size $d \times d$) with a product of two thin matrices, $\Delta W = BA$, where $A$ is $r \times d$ and $B$ is $d \times r$.

For $d = 4{,}096$ and rank $r = 8$:

- Full matrix: $4{,}096 \times 4{,}096 \approx 16.8$ million numbers.
- LoRA: $2 \times 4{,}096 \times 8 = 65{,}536$ numbers, about 0.4% of the full matrix.

Across a whole 7-billion-parameter model, LoRA adapters are typically a few million to tens of millions of parameters: small enough to train on one graphics card and to keep a different adapter for each customer.

**A sensible small project.**

1. Collect 500 to 5,000 examples of inputs and ideal outputs.
2. Hold out 10% to measure on ([[validation-set]]).
3. Fine-tune for a few epochs with LoRA.
4. Compare against the base model with good prompting. If prompting is nearly as good, you may not need fine-tuning at all.

?? With d = 4,096 and rank 8, how many numbers does a LoRA adapter for one matrix hold?
- 8
- 4,096
- *65,536
- 16.8 million
>> Two thin matrices of 4,096 × 8 each: 2 × 32,768 = 65,536.

## 4
```python
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM
model = AutoModelForCausalLM.from_pretrained(base_name, torch_dtype="bfloat16")
cfg = LoraConfig(r=8, lora_alpha=16, lora_dropout=0.05,
                 target_modules=["q_proj", "k_proj", "v_proj", "o_proj"])
model = get_peft_model(model, cfg)
model.print_trainable_parameters()      # a fraction of 1% of the weights
# then train as usual on (prompt, ideal answer) pairs, scoring only the answer tokens
```

**Practical points.**

- **Data quality beats quantity** ([[ft-data]]): a few hundred excellent, consistent examples often beat thousands of mixed ones.
- **Evaluate on held-out cases**, and also check that general skills have not dropped.
- **QLoRA** stores the frozen base model in 4-bit precision while training the adapter, so large models fit on modest hardware.
- **Merging**: an adapter can be added into the weights for faster serving, or several adapters combined ([[model-merging]]).

?? What does QLoRA change compared with ordinary LoRA?
- It trains every weight.
- *It stores the frozen base model in 4-bit precision, so fine-tuning needs much less memory.
- It removes the need for training data.
- It only works on images.
>> Compressing the frozen weights lets much larger models be fine-tuned on a single GPU.

## 5
**From pictures to language.** Fine-tuning networks pretrained on ImageNet became standard in computer vision in the 2010s; Yosinski and colleagues (2014) showed that early layers learn general features that transfer well, while later ones are more task-specific ([[transfer]]). Howard and Ruder's ULMFiT (2018) brought the same recipe to language, and BERT (2018) made "pretrain, then fine-tune" the default.

**Cheaper fine-tuning.** LoRA (Hu and colleagues, 2021) and QLoRA (Dettmers and colleagues, 2023), which fine-tuned a 65-billion-parameter model on a single 48 GB graphics card, made adaptation affordable for small teams.

**A safety warning.** Qi and colleagues (2023) showed that fine-tuning a safety-trained model on only a handful of harmful examples, at a cost of well under a dollar through a public fine-tuning service, could largely remove its refusals; even fine-tuning on harmless data weakened them somewhat. Providers now screen fine-tuning data and re-test models afterwards.

Open: how to add knowledge reliably by fine-tuning, and how to prevent forgetting and the loss of safety training.

?? What did Qi and colleagues (2023) show about fine-tuning safety-trained models?
- Fine-tuning always makes models safer.
- *A handful of harmful examples could largely remove a model's refusals.
- Fine-tuning cannot change refusals.
- Only full fine-tuning has any effect.
>> Safety training can be fragile, so fine-tuning needs its own checks.

@@ instruction-tuning
say: Instruction tuning fine-tunes a model on examples of requests paired with good responses, so that it learns to follow instructions instead of just continuing text.
mixup: Instruction tuning adds little new knowledge. It mainly teaches the habit and format of answering; the knowledge was already there from pretraining.
real: Google's FLAN (Wei and colleagues, 2021) took a 137-billion-parameter pretrained model and fine-tuned it on more than 60 existing language datasets, each rewritten as plain-English instructions. Tested on tasks it had never been tuned on, it beat the 175-billion-parameter GPT-3, which had not been instruction-tuned, on 20 of the 25 datasets compared, without being shown any examples.

## 1
Imagine someone who has read every book in the library but has never had a job. If you say "summarise this report in three bullet points", they might start writing a story about reports. They know plenty; they just don't know that a request expects a particular kind of reply.

Show them a few hundred examples, each a request and a good answer, and they catch on: a request means do exactly what it says, in the form it asks for.

**Instruction tuning** teaches a language model this. It is the step that turns a text continuer into something that answers.

?? What does instruction tuning mainly teach a model?
- Thousands of new facts.
- *That a request expects a direct, well-formed answer.
- How to read faster.
- A new language.
>> The knowledge came from pretraining; instruction tuning teaches the habit of answering.

## 2
**Instruction tuning**, also called supervised fine-tuning (SFT), is [[fine-tuning]] on pairs:

- an **instruction**: "Explain photosynthesis to a ten-year-old",
- a **response**: a good answer written by a person or a stronger model.

**Why it generalises.** Trained on many different kinds of request, a model learns the general skill of following instructions, and applies it to requests it never saw.

**Conversations.** Chat models are tuned on multi-turn dialogues in a fixed template that marks each speaker with special tokens, and often a **system prompt** that sets the rules for the conversation ([[system-prompt]]).

**After this step**, most assistants go through preference training ([[rlhf]]), which teaches them which of several possible answers people prefer.

?? Why can an instruction-tuned model follow requests it never saw during tuning?
- It looks them up online.
- *Training on many varied requests teaches the general skill of following instructions.
- It refuses unseen requests.
- Every possible request was in the training set.
>> Variety in the tuning data is what makes the skill general.

## 3
**One training example, and what is scored.** In chat format:

| Part | Text | Counts towards the loss? |
|---|---|---|
| System | You are a helpful tutor. | No |
| User | What is 15% of 80? | No |
| Assistant | 15% of 80 is 0.15 × 80 = 12. | Yes |

The model reads the whole conversation, but only the assistant's tokens are scored. It learns to produce good answers, not to imitate users.

**How many examples?** FLAN rewrote existing datasets into instructions, covering many thousands of examples. LIMA (Zhou and colleagues, 2023) fine-tuned a 65-billion-parameter model on just 1,000 carefully chosen examples and found it competitive with much more heavily trained assistants in their tests: a sign that this stage mostly reveals abilities pretraining already built.

?? In the training example, why are the user's tokens not scored?
- They are too short.
- *The aim is for the model to learn to write good answers, not to imitate users.
- User tokens are not tokenised.
- They are scored, but less.
>> Masking the prompt focuses all the learning on the response.

## 4
```python
# Scoring only the assistant's tokens
labels = input_ids.clone()
labels[~is_assistant_token] = -100          # -100 is ignored by cross-entropy
loss = model(input_ids=input_ids, labels=labels).loss
```

**Where the data comes from.**

- **People** write requests and answers: expensive, high quality.
- **Existing datasets** rewritten as instructions (FLAN, T0).
- **Models**: Self-Instruct (Wang and colleagues, 2022) had a model write new instructions and answers from a few seed examples; Stanford's Alpaca (2023) used 52,000 such examples to tune a small model cheaply ([[synthetic-data]]).

**Pitfalls.**

- Answers copied from a stronger model can carry its mistakes, and some providers' terms forbid training competing models on their outputs.
- Inconsistent styles in the data give an inconsistent assistant.
- Tuning on confident answers to questions the model cannot really answer can increase made-up answers ([[hallucination]]).

?? What did Self-Instruct do?
- Hired thousands of writers.
- *Used a model to write new instructions and answers, starting from a few seed examples.
- Removed all instructions from the data.
- Trained a model with no data.
>> Model-written training data made instruction tuning cheap, with quality risks to manage.

## 5
**Origins.** Training one model on many tasks phrased in natural language came together in 2021 and 2022: FLAN (Wei and colleagues), T0 (Sanh and colleagues) and Super-NaturalInstructions (Wang and colleagues) showed that instruction-phrased multitask tuning improves performance on unseen tasks. InstructGPT (Ouyang and colleagues, 2022) combined supervised tuning with preference training, the recipe behind ChatGPT.

**What does it change?** The LIMA authors proposed a "superficial alignment hypothesis": almost all knowledge comes from pretraining, and tuning mainly teaches which format and style to use. Others find tuning does change what models can do, especially for reasoning trained with worked solutions.

**Distillation and its limits.** Tuning small models on a large model's answers can copy its style faster than its accuracy, so the small model sounds more capable than it is.

Open: how much tuning adds rather than reveals, and how to tune models to say "I don't know" when they don't.

?? What is the "superficial alignment hypothesis"?
- Alignment is impossible.
- *A model's knowledge comes almost entirely from pretraining, and tuning mainly teaches format and style.
- Only small models can be aligned.
- Tuning must use millions of examples.
>> It explains why a thousand good examples could go so far, though not everyone agrees it is the whole story.

@@ rlhf
say: People compare pairs of answers, a reward model learns their preferences, and the language model is then trained to produce answers that score well.
mixup: Learning from human preferences does not teach a model the truth. It teaches it what people prefer, which is mostly helpful but can also reward confident-sounding or flattering answers.
real: In early 2022 OpenAI reported that people preferred the answers of InstructGPT, a 1.3-billion-parameter model trained with human feedback, over those of the original 175-billion-parameter GPT-3, despite it having more than 100 times fewer parameters. ChatGPT, released on 30 November 2022, was trained with the same method, with some changes to how the data was collected, and was widely reported to have grown faster than any consumer app before it.

## 1
You write two versions of a story and show them to your teacher, who says which one is better. You do this a few hundred times. Gradually you develop a sense of what your teacher likes: clear endings, no waffle, a bit of humour. Soon you can write stories that please them without asking.

**Learning from human preferences** works like that. People are shown two answers from a model and pick the better one. A second model, the **reward model**, learns to predict which answers people will prefer. Then the language model practises writing answers and is rewarded when the reward model scores them highly.

This is a big part of what made chatbots helpful and polite rather than just good at continuing text.

?? What does the reward model learn?
- The right answer to every question.
- *To predict which answers people will prefer.
- How to translate.
- How many words an answer should have.
>> It turns many human comparisons into a score the language model can be trained against.

## 2
The method, often called **RLHF** (reinforcement learning from human feedback), has three steps:

1. **Supervised tuning**: start from an [[instruction-tuning|instruction-tuned]] model.
2. **Reward model**: collect many prompts, sample two or more answers for each, and have people rank them. Train a model to give higher scores to the preferred answers ([[reward-models]]).
3. **Reinforcement learning**: have the language model answer prompts; score each answer with the reward model; update the model to make high-scoring answers more likely ([[reinforcement]], [[policy-gradient]]). A penalty keeps it close to the starting model, so it does not drift into gibberish that happens to fool the reward model.

**Why compare instead of writing perfect answers?** Judging which of two answers is better is easier and more consistent for people than writing an ideal one.

**Simpler variants.** Direct preference optimisation (DPO) skips the separate reward model and trains on the comparisons directly ([[dpo]]). Constitutional AI replaces many human judgements with a model judging against written principles ([[constitutional]]).

?? Why does the training include a penalty for moving too far from the starting model?
- To make training faster.
- *To stop the model drifting into odd text that exploits flaws in the reward model.
- To make answers longer.
- Because the reward model asks for it.
>> Without it, the model can find strange answers that score highly but are not actually good.

## 3
**Turning comparisons into scores.** The reward model gives each answer a score $r$. The chance that people prefer answer A over B is modelled as

$$P(A \succ B) = \sigma(r_A - r_B) = \frac{1}{1 + e^{-(r_A - r_B)}}$$

If $r_A = 2.0$ and $r_B = 0.5$: $\sigma(1.5) \approx 0.82$, an 82% chance people prefer A.

**Training the reward model.** For each comparison where people chose A, the loss is $-\ln \sigma(r_A - r_B)$. Here that is $-\ln 0.82 \approx 0.20$. If the scores were the wrong way round ($r_A = 0.5$, $r_B = 2.0$), the loss would be $-\ln \sigma(-1.5) \approx 1.70$, and training would push the scores apart in the right direction.

**Reward hacking.** If the reward model has learned that longer answers are usually preferred, the language model can learn to pad. That is why teams keep a penalty against drifting, watch answer length, and refresh the reward model with new comparisons.

?? If the reward model scores answer A at 2.0 and answer B at 0.5, what is the predicted chance people prefer A?
- 50%
- 0.5%
- *About 82%
- 100%
>> σ(2.0 − 0.5) = σ(1.5) ≈ 0.82.

## 4
**The objective** in the reinforcement step maximises reward minus a penalty for drifting:

$$\max_{\pi} \; \mathbb{E}\big[r(x, y)\big] - \beta \, \mathrm{KL}\big(\pi(\cdot \mid x) \,\|\, \pi_{\text{start}}(\cdot \mid x)\big)$$

Most early systems used the PPO algorithm. DPO shows that the same goal can be reached by a simple classification-style loss on preference pairs, with no sampling loop:

```python
# DPO loss for one preference pair (chosen y_w, rejected y_l)
logits = beta * ((logp_policy(y_w) - logp_ref(y_w)) - (logp_policy(y_l) - logp_ref(y_l)))
loss = -torch.nn.functional.logsigmoid(logits)
```

**In practice.**

- **Guidelines** for the people judging matter as much as the algorithm: what counts as helpful, honest and harmless.
- **Cost**: hundreds of thousands of comparisons; judges disagree, so agreement is tracked.
- **Side effects**: models can become overly agreeable ([[sycophancy]]), too eager to refuse, or verbose.

?? What does DPO remove from the classic recipe?
- The human comparisons.
- *The separate reward model and the reinforcement-learning sampling loop.
- The pretrained model.
- The tokeniser.
>> It trains directly on preference pairs with a simple loss, relative to a reference model.

## 5
**Origins.** Christiano and colleagues (2017) showed that agents could learn tasks that are hard to specify, such as a simulated robot doing a backflip, from under a thousand human comparisons between short video clips. Stiennon and colleagues (2020) applied the method to summarising text; Ouyang and colleagues (2022) to following instructions, producing InstructGPT. Bai and colleagues (2022) at Anthropic developed Constitutional AI, in which a model critiques and revises answers against written principles, reducing the need for human labels.

**Known limits.** Gao and colleagues (2022) measured how optimising hard against a learned reward model eventually makes real quality fall while the proxy score keeps rising: a form of Goodhart's law. Human preferences reward answers that look good, which is not the same as being correct.

**Beyond human preference.** For maths and code, where answers can be checked automatically, reinforcement learning with verifiable rewards trains models to reason at length; DeepSeek-R1 (2025) showed long chains of reasoning emerging largely from such training ([[reasoning]]).

Open: how to supervise models on tasks people cannot easily judge, which is the problem of scalable oversight ([[alignment]]).

?? What did Gao and colleagues measure about optimising against a learned reward model?
- It always improves real quality.
- *Pushed hard enough, the proxy score keeps rising while real quality falls.
- It has no effect.
- It makes models smaller.
>> A learned reward is only an estimate of what people want; over-optimising it exploits its errors.

@@ hallucination
say: A model can write fluent, confident text that is false, because it is trained to produce plausible text, not to check that it is true.
mixup: Hallucination is not lying, and it is not a rare glitch. The model has no intention and no built-in fact-checker; plausible and true usually coincide, and a hallucination is what happens when they don't.
real: In 2023 two New York lawyers filed a court brief in Mata v. Avianca that cited court decisions ChatGPT had made up, complete with invented quotations. When the airline's lawyers said they could not find the cases, the pair stood by them. On 22 June 2023 the judge fined the lawyers and their firm $5,000 and ordered them to send his ruling to each judge who had been falsely named as the author of one of the fake opinions.

## 1
Imagine a classmate who has never once said "I don't know". Ask them anything and they answer at once, in a confident voice. Usually they are right, because they have read a lot. But when they don't know, they still answer, and the made-up answer sounds just as confident as the real ones.

AI language models can behave like that. They are trained to write text that sounds right, the kind of text that usually follows. Most of the time, sounding right and being right go together. When they don't, the model writes something false that reads perfectly well. This is called **hallucination**.

That is why you should check important facts, names, quotes and references from AI against a trustworthy source.

?? Why does a model's made-up answer sound as confident as a correct one?
- It is trying to trick you.
- *It writes what sounds plausible, and has no built-in way to feel unsure.
- It only makes things up on purpose.
- Confident answers are always correct.
>> Fluency comes from the training; truth is not something it checks automatically.

## 2
A **hallucination** is a fluent statement that is false or unsupported. Common kinds:

- **Invented facts**: a wrong date, a person who does not exist.
- **Invented sources**: citations, quotes or links that look real but are not.
- **Unfaithfulness**: a summary that adds things the document never said ([[faithfulness]]).

**Why it happens.**

- **Training rewards plausibility.** [[next-token|Next-token]] training rewards text that fits; nothing in it says "only if true" ([[pretraining]]).
- **Rare facts are weakly learned.** Things seen once or twice in training are stored badly, so the model fills gaps with likely-looking guesses.
- **Answering is rewarded.** Many tests and many people prefer an answer to "I don't know".
- **Sampling** adds randomness ([[sampling]]).

**Reducing it.** Give the model sources to work from and ask it to cite them ([[rag]]); let it use tools such as search or a calculator; ask for its uncertainty and calibrate it ([[calibration]]); test systems on questions with known answers ([[evals]]).

?? Which kind of fact is a model most likely to get wrong?
- A fact that appears millions of times in its training data.
- *A rare fact it saw only once or twice in training.
- The spelling of common words.
- The answer to 2 + 2.
>> Rarely seen facts are stored weakly, so the model fills the gap with something plausible.

## 3
**Small errors add up.** Suppose a model gets each individual fact right 95% of the time, independently. In an answer that contains 10 facts:

$$P(\text{all 10 correct}) = 0.95^{10} \approx 0.60$$

So 4 answers in 10 contain at least one error, even though each fact is "95% reliable". With 30 facts, $0.95^{30} \approx 0.21$. Long answers need checking more, not less.

**A quick check you can do.** Ask the same question several times, ideally in fresh conversations. Facts the model really knows tend to come back the same; made-up details tend to change. This is the idea behind self-consistency checks.

**Checking a citation.** Search for the exact title. Check the authors, the year and where it was published. Open it and confirm it says what the model claims. Invented references often have plausible authors and titles but do not exist.

?? If each fact in an answer is right 95% of the time, independently, about how often is a 10-fact answer completely right?
- 95% of the time
- *About 60% of the time
- About 10% of the time
- Never
>> 0.95 multiplied by itself ten times is about 0.60.

## 4
**Detecting hallucinations in a product.**

- **Grounding**: give the model retrieved passages, require every claim to cite one, and check automatically that each cited passage supports the claim ([[rag]], [[faithfulness]]).
- **Self-consistency**: sample several answers and flag claims that disagree, the idea behind SelfCheckGPT (Manakul and colleagues, 2023).
- **Abstention**: allow and reward "I don't know" in prompts, fine-tuning data and evaluations.
- **Measuring**: TruthfulQA (Lin and colleagues, 2021) tests whether models repeat common misconceptions; teams also build their own test sets of questions with verified answers ([[evals]]).

```python
# A minimal faithfulness check: does each sentence have support in the sources?
for claim in split_sentences(answer):
    support = max(similarity(claim, p) for p in retrieved_passages)
    if support < threshold:
        flag(claim)          # send for review, or ask the model to revise
```

**Design for it.** Show sources next to answers, make uncertainty visible, and keep people in the loop where mistakes are costly: law, medicine, money.

?? What is the idea behind self-consistency checks such as SelfCheckGPT?
- Asking the model to promise it is right.
- *Sampling several answers and flagging claims that differ between them.
- Making answers shorter.
- Turning the temperature up.
>> Real knowledge tends to come back the same each time; invented details tend to vary.

## 5
**Is it avoidable?** Kalai and Vempala (2024) argued that a model trained to predict text well and to be calibrated must, statistically, produce some falsehoods about facts that appeared only once in its training data, however good the data. Kalai and colleagues (2025) added that common benchmarks score a guess higher than "I don't know", so training and evaluation together reward confident guessing; they proposed giving credit for honest abstention.

**What helps.** Retrieval and tools move facts out of the weights and into checkable sources. Some interpretability work finds internal signals that track whether a model "knows" an answer, which might one day let it notice its own uncertainty ([[uncertainty]], [[calibration]]).

**Not only a technical problem.** Courts, newsrooms and schools are writing rules for checking AI output. The Mata v. Avianca sanctions became a widely cited warning.

Open: models that know what they don't know, and say so reliably.

?? What did Kalai and colleagues (2025) say about common benchmarks?
- They prevent hallucination.
- *They often reward a confident guess over "I don't know", which encourages guessing.
- They only test maths.
- They cannot be gamed.
>> If an abstention scores zero and a guess sometimes scores, models learn to guess.
