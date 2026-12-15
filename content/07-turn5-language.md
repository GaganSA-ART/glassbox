@@ tokens
say: Text is cut into tokens, common pieces such as words or parts of words, and each piece gets a number the model can work with.
mixup: A token is not a word. A long word may be several tokens, a space usually belongs to the word after it, and the same sentence takes a different number of tokens in different languages.
real: Petrov and colleagues (2023) measured how many tokens the same text needs in different languages, using 17 tokenisers. The gap reached 15 times in some cases. With the tokeniser used by ChatGPT at the time, they worked out that Arabic speakers would pay about three times more than English speakers for the same content, because services charge per token, and the extra tokens also make answers slower and use up more of the model's memory.

## 1
Imagine building every word in English from a box of Lego bricks. The box cannot hold a brick for every word that exists, so it is packed cleverly. Very common words, like *the* or *and*, get a brick of their own. Rarer words are built from a few common pieces: *un* + *believ* + *able*. And if all else fails, there are tiny single-letter bricks, so any word at all can be built.

A language model reads text this way. Before it does anything else, it cuts the text into **tokens**, its bricks, and swaps each one for a number from its list. The list is called the vocabulary, and it usually holds somewhere between thirty thousand and a few hundred thousand pieces.

So a model never sees letters, or even words. It sees a row of numbers, something like 464, 3797, 3332, and everything it learns, it learns about those numbers and the order they come in.

This explains some odd behaviour. Ask a chatbot how many letters are in a word and it may get it wrong, because it was never shown the letters, only the bricks. It is like counting the studs on a Lego model you can only see from a distance.

?? Why might a language model miscount the letters in a word?
- It cannot count at all.
- *It sees the word as a few token pieces, not as individual letters.
- Letters are removed before training.
- It only reads numbers written as digits.
>> The model receives token numbers, so the letters inside each piece are hidden from it.

## 2
**Tokenisation** turns text into a list of whole numbers in three steps: cut the text into pieces that are in the vocabulary, look up each piece's number, and hand the numbers to the model, which turns each one into an [[embedding]].

**Why pieces, and not words or letters?** It is a balance between two costs.

- **Whole words** would need an enormous vocabulary and still fail on every new name, typo or made-up word.
- **Single letters** need only a tiny vocabulary, but every text becomes four or five times longer, and the model must work much harder to see that *c*, *a* and *t* make a cat.
- **Pieces** sit between: common words stay whole and short, rare words are built from parts, and nothing is ever impossible to write.

*Too big a vocabulary wastes memory. Too small a vocabulary wastes length.*

Watch for the *token-is-a-word mistake*. *Hello* and *␣Hello* with a space before it are usually different tokens. *Unbelievable* may be three. A number like 2,048 might be one token or four, depending on the tokeniser. Rules of thumb exist: in English, one token is roughly three quarters of a word. But they hold only for English, and only roughly.

**Why it matters to anyone using AI.** Models read, remember and charge by the token. A [[context|context window]] of 200,000 tokens holds roughly 150,000 English words. Prices, speed and length limits are all counted in tokens. Languages that the tokeniser splits into more pieces cost more and fit less, which is a real fairness problem ([[cost]], [[multilingual]]). The vocabulary is fixed before training starts by a separate program, the [[tokeniser]], and cannot easily be changed afterwards: new tokens can be added, but their embeddings must then be trained.

?? Why do most tokenisers use word pieces rather than whole words?
- Whole words are harder to type.
- *Pieces keep the vocabulary manageable while still being able to build any word, including new ones.
- Pieces make every text longer.
- Models cannot learn whole words.
>> Common words stay whole, rare ones are assembled from parts, and nothing falls outside the vocabulary.

## 3
**Packing the Lego box by hand: byte-pair encoding.** Start with single letters, then repeatedly find the pair of neighbouring pieces that appears most often and glue it into a new piece ([[tokeniser]]).

Training text: *low* 5 times, *lower* 2 times, *newest* 6 times, *widest* 3 times.

First count every neighbouring pair, weighting each word by how often it appears. *e+s* appears in *newest* and *widest*: $6 + 3 = 9$. So does *s+t*: also 9. *w+e* appears in *lower* and *newest*: $2 + 6 = 8$. *l+o* and *o+w* each appear $5 + 2 = 7$ times. The winner, by a tie broken alphabetically, is *e+s*.

| Merge | Pair | Times it appears | New piece |
|---|---|---|---|
| 1 | e + s | 9 (newest 6, widest 3) | es |
| 2 | es + t | 9 | est |
| 3 | l + o | 7 (low 5, lower 2) | lo |
| 4 | lo + w | 7 | low |

Notice what merge 1 did to the counts. Once *e* and *s* are glued, *w+e* in *newest* no longer exists, so its count drops from 8 to 2. Each merge changes the next.

After four merges, a word the tokeniser never saw, *lowest*, splits neatly into **low + est**: two meaningful pieces, two tokens instead of six letters. The vocabulary has learned the endings of English without anyone teaching it grammar.

**Counting tokens.** The phrase *the newest lowest* is 17 letters and spaces. With these four merges it becomes 11 pieces: *t, h, e,* a space, *n, e, w, est,* a space, then *low, est*. Our tiny tokeniser never saw *the*, so it is still spelled out letter by letter. Real tokenisers run tens of thousands of merges over billions of words, so a common word like *the* becomes a single token.

?? After the four merges above, how would the unseen word *lowest* be split?
- l + o + w + e + s + t
- *low + est
- lo + west
- lowest as one piece
>> The merges built *low* and *est*, so the new word is covered by those two pieces.

## 4
```python
import tiktoken                              # OpenAI's tokeniser library
enc = tiktoken.get_encoding("cl100k_base")
ids = enc.encode("Tokenisation is surprisingly important!")
print(len(ids), ids)
print([enc.decode([i]) for i in ids])        # the pieces, spaces attached
```

**Bytes, not letters.** Modern tokenisers start from the 256 possible bytes rather than from letters. Every piece of text in any language, emoji included, is a sequence of bytes, so the box always contains a brick small enough to build anything. A rare Chinese character might become three byte tokens; *the* stays one.

**Rules before merging.** Most tokenisers first split text at spaces and punctuation, so a piece never spans two words, and many split numbers in a set way. Llama's first tokeniser broke every number into single digits, so 2,048 became separate tokens for 2, 0, 4 and 8. That keeps arithmetic consistent: the model always sees digits in the same positions. Others group digits in threes.

**Choosing the vocabulary size.** GPT-2 used 50,257 tokens; the tokeniser above has about 100,000; Llama 3 uses about 128,000. Trade-offs:

- **Bigger vocabulary**: shorter sequences, so more text fits in context and each answer takes fewer steps; better coverage of other languages. But a bigger embedding table, and rare tokens that are seen too few times to learn well.
- **Smaller vocabulary**: a smaller table and well-trained tokens. But longer sequences, so attention costs more, since its work grows with the square of the length ([[attention]]).

**Tokens that are not text.** Every vocabulary also reserves a few special tokens that never appear in ordinary writing: one that marks the end of a text, and in chat models others that mark where a user's message starts and where the model's reply begins. That is how a model knows whose turn it is, and when to stop.

**Practical habits.** Count tokens, not characters, when you budget cost or fit text into a context. Watch for invisible differences: a leading space, a capital letter or a different kind of quotation mark can change the tokens and, occasionally, the answer.

?? What is one cost of a much larger vocabulary?
- Every text becomes longer.
- *The embedding table grows, and rare tokens get too little training.
- The model can no longer read numbers.
- It stops working on English.
>> Bigger vocabularies shorten sequences but need a bigger table, and tokens that seldom appear are learned poorly.

## 5
**1994: a compression trick.** Philip Gage described byte-pair encoding as a way to compress files, replacing common pairs of bytes with single unused bytes. It had nothing to do with language.

**2012 and 2016: words from pieces.** Schuster and Nakajima's WordPiece, built for Japanese and Korean voice search, learned a vocabulary of word pieces. In 2016 Sennrich, Haddow and Birch adapted byte-pair encoding to translation, so that rare words and names could be built from pieces instead of being replaced by an *unknown* marker. Google's translation system adopted word pieces the same year.

**2018: SentencePiece.** Kudo and Richardson treated the space as an ordinary symbol, so the same method works for languages written without spaces, such as Japanese, and text can be turned back into exactly the original. Many of today's models use it or something close.

**2019: bytes as the base.** GPT-2 ran byte-pair encoding over bytes rather than letters, so it never met a character it could not write. Most large models have followed.

**2023: tokens nobody trained.** Rumbelow and Watkins found tokens in the vocabulary shared by GPT-2 and GPT-3, such as an online username, that made GPT-3 models behave strangely: asked to repeat them, the models produced evasions or unrelated words. Their likely explanation is that these strings were common in the text used to build the vocabulary but almost absent from the text used to train the model. It was the rare-token trade-off from the previous depth, seen in the wild.

**2023: who pays.** Petrov and colleagues measured how unequally tokenisers treat languages, with some needing many times more tokens than English for the same text, and argued for tokenisers designed to be fair across languages ([[multilingual]]).

**2022 and 2024: no tokens at all?** Models that read raw bytes avoid a fixed vocabulary, at the price of much longer sequences. ByT5 (Xue and colleagues, 2022) showed it can work. Meta's Byte Latent Transformer (2024) groups bytes into patches of varying size, spending more computation where the next byte is harder to predict.

Still argued: how much tokenisation explains models' trouble with spelling, counting and arithmetic, and whether better tokenisers or none at all is the answer. Open: whether future models will keep a fixed vocabulary.

?? What did byte-pair encoding start out as, in 1994?
- A way to translate languages.
- *A method for compressing files.
- A spelling checker.
- A neural network.
>> Philip Gage designed it to compress data; it was adapted to language over twenty years later.

@@ next-token
say: A language model does one thing: given some text, it gives a probability to every possible next token.
mixup: Predicting the next word sounds as simple as phone autocomplete. But predicting well across all kinds of text rewards grammar, facts and even some reasoning, because all of them help guess what comes next.
toy: nexttoken
real: Claude Shannon measured how predictable English is in 1951, by asking people to guess the next letter of a passage one letter at a time. From how often they guessed right, he estimated that printed English carries only about 0.6 to 1.3 bits of information per letter, far below the roughly 4.7 bits it would carry if the 26 letters and the space were equally likely. Language is highly predictable, and modern language models are machines built to exploit exactly that.

## 1
Finish this: *The cat sat on the…* You thought *mat* before you could stop yourself. Perhaps *sofa* or *floor* came next. You did not think *moon*.

You have read enough sentences to have a feel for what usually comes next. That feel is not a single answer. It is a spread of hunches, strong for some words, weak for others, and close to nothing for most.

A language model plays exactly this game, and nothing else. Given some text, it goes through every token it knows, tens of thousands of them, and gives each one a chance of coming next: *mat* 44 in a hundred, *sofa* 24, *floor* 18, *moon* about 1.

To write, it picks one of the likely tokens, adds it to the end of the text, and plays the game again with the longer text. *The cat sat on the mat*, then *and*, then *purred*. Word by word, an essay, a poem or a working program appears, each piece chosen by the same game.

The surprise is how much the game asks for. To guess the next word of a chemistry lesson, it helps to know chemistry. To guess the next line of a proof, it helps to follow the proof. Try the toy above: change the temperature and watch the chances spread out or pile up.

?? How does a language model write a long answer?
- It plans the whole answer first, then writes it out.
- *It predicts one token, adds it to the text, and predicts again, over and over.
- It copies a stored answer.
- It writes the last word first.
>> Generation is the next-token game repeated, each new token joining the text the model reads next.

## 2
Given the text so far, a model gives one score, called a **logit**, to every token in its vocabulary ([[tokens]]). [[softmax|Softmax]] turns the scores into probabilities that add up to 1, a [[distribution]]:

$$P(\text{token } i \mid \text{text}) = \frac{e^{z_i}}{\sum_j e^{z_j}}$$

Raising $e$ to each score makes every number positive and stretches the gaps, so a token scored a little higher becomes noticeably more likely.

**Learning the game.** Show the model real text. At every position, it predicts the next token, then sees what actually came. The [[loss]] is [[cross-entropy]]: minus the logarithm of the probability it gave to the real next token. Give the real token probability 1 and the loss is 0; give it 0.01 and the loss is 4.6. Make that loss small across trillions of tokens and you have [[pretraining]].

**Playing the game.** To write, choose a token from the probabilities ([[sampling]]), append it and predict again. A setting called **temperature** divides every score before softmax: below 1 it sharpens the spread towards the favourite, above 1 it flattens it towards variety.

Watch for the *autocomplete mistake*: thinking that because the task is simple, what the model learns must be shallow. The task is simple to state, but there is no limit to how much doing it well can demand. *The rule is small. What it takes to follow it well is not.*

And watch for the opposite mistake. A model trained only on this game has learned what text tends to say, not what is true. When the likeliest continuation and the truth part company, it will write the likely thing fluently ([[hallucination]]). That is why later training stages, such as [[fine-tuning]] and [[rlhf]], add other goals on top.

?? What is the training loss when the model gave the real next token a probability of 1?
- 1
- *0
- Infinity
- 0.5
>> Cross-entropy is minus the log of the probability, and the log of 1 is 0.

## 3
**Working the toy's numbers.** After *The cat sat on the*, suppose the scores are: mat 3.1, sofa 2.5, floor 2.2, roof 1.3, keyboard 1.1, moon −0.6.

**Step 1, make them positive.** $e^{3.1} \approx 22.2$, $e^{2.5} \approx 12.2$, $e^{2.2} \approx 9.0$, $e^{1.3} \approx 3.7$, $e^{1.1} \approx 3.0$, $e^{-0.6} \approx 0.55$. They add up to about 50.6.

**Step 2, divide by the total.** *mat* gets $22.2 / 50.6 \approx 0.44$, and so on down the table.

**Step 3, try a temperature.** At temperature 0.5, double every score before step 1. At 2, halve them.

| Token | T = 0.5 | T = 1 | T = 2 |
|---|---|---|---|
| mat | 0.66 | 0.44 | 0.30 |
| sofa | 0.20 | 0.24 | 0.22 |
| floor | 0.11 | 0.18 | 0.19 |
| roof | 0.02 | 0.07 | 0.12 |
| keyboard | 0.01 | 0.06 | 0.11 |
| moon | 0.0004 | 0.01 | 0.05 |

Notice what sampling means. At temperature 1 the model writes *mat* only 44 times in 100. The other 56 times it writes something else, which is why the same question can get different answers. Low temperature makes the model cautious and repetitive; high temperature makes it adventurous and, past a point, odd. At 2, *moon* comes up about one time in twenty.

**Step 4, score the guess.** If the real next word was *sofa*, the loss is $-\ln 0.24 \approx 1.42$. Had it been *mat*, $-\ln 0.44 \approx 0.82$. Training nudges the weights so that real next tokens get higher probability, which lowers the average loss.

**Step 5, read it as choices.** **Perplexity** is $e$ raised to the average loss ([[perplexity]]). An average loss of 1.42 gives $e^{1.42} \approx 4.1$: the model is as unsure as if it were choosing fairly among about four words. A loss of 0.82 gives about 2.3. Lower perplexity means better prediction.

?? At temperature 2, which happens to the probabilities in the table?
- They become more concentrated on mat.
- *They spread out, so unlikely tokens such as moon become more likely.
- They all become zero.
- Nothing changes.
>> Halving every score shrinks the gaps between them, so softmax spreads the probability more evenly.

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

**Training reads in parallel.** In training, the model predicts the token after every position of a passage in a single pass: one passage of 2,000 tokens gives 2,000 predictions to learn from. A mask stops each position from seeing the tokens after it ([[causal-mask]]). That parallelism is a large part of why [[transformer|transformers]] train so efficiently.

**Writing is one step at a time.** At generation time each new token depends on the one before, so a 500-token answer needs 500 passes through the model, one after another. Caching the work already done for earlier tokens makes each pass cheap ([[kv-cache]]), but the steps cannot be done all at once. This is why answers appear word by word, and why speed is measured in tokens per second.

**How to choose from the spread.** Each method trades safety against variety:

- **Greedy**: always take the top token. Predictable, but prone to loops, repeating the same phrase.
- **Temperature**: reshape the spread, as in the table.
- **Top-k**: keep only the $k$ likeliest tokens. Simple, but a fixed $k$ is too many when the model is sure and too few when it is not.
- **Top-p**, or nucleus sampling: keep the smallest set of tokens whose probabilities add up to $p$, as in the code. The set shrinks when the model is confident and grows when it is unsure.

**Guessing ahead to save time.** Speculative decoding lets a small, fast model draft several tokens, then has the large model check them all in one parallel pass, keeping the ones it agrees with. The result follows the large model's own probabilities exactly, only faster.

?? Why does writing a long answer take longer than reading the same text in training?
- The model is larger when writing.
- *Each new token depends on the previous one, so they must be produced one after another.
- Writing uses a different vocabulary.
- Training skips most of the text.
>> In training all positions are predicted together; in writing, each step needs the token chosen at the step before.

## 5
**1948 and 1951: language as prediction.** Claude Shannon founded information theory with a model of English built from letter and word statistics, then measured how well people predict the next letter. He showed that prediction and compression are the same problem seen from two sides: whatever predicts text well can store it in few bits ([[information]], [[compression]]).

**1980s to 2000s: counting.** For decades the best models counted how often short runs of words appeared ([[n-grams]]). They powered speech recognition and translation, but could not generalise to word combinations they had never counted.

**2003: a network plays the game.** Bengio and colleagues trained a neural network to predict the next word from learned word vectors ([[embedding]]), so similar words could share what they had learned.

**2018 to 2020: the game at scale.** OpenAI's GPT (2018) and GPT-2 (2019) showed that a transformer trained only on next-token prediction could then answer questions and summarise without being trained for those tasks. GPT-3 (2020) could pick up a new task from a few examples in its prompt ([[in-context]]).

**2020 to 2023: the argument.** Bender and Koller (2020) argued that a model trained on text alone cannot learn meaning, because it never connects words to the world. Bender and colleagues (2021) warned against mistaking fluent text for understanding. On the other side, Li and colleagues (2023) trained a model only on lists of moves in the board game Othello and found it had built an internal picture of the board, which they could read and edit. Both sides have evidence, and the question of what next-token prediction can and cannot produce is still open.

**2024: prediction is compression, shown.** Delétang and colleagues showed that large language models compress text, and even images and audio, better than standard compression programs, when the model's own size is not counted, just as Shannon's link predicts.

**Beyond one token.** Gloeckle and colleagues (2024) trained models to predict several tokens ahead at once, which helped on some coding tasks. Other work asks whether models plan ahead internally even when trained one token at a time.

Open: how much understanding next-token prediction can produce, and what a model must represent about the world to predict text well.

?? What did Li and colleagues find inside a model trained only on Othello moves?
- Nothing but word statistics.
- *An internal representation of the board that they could read and change.
- A copy of the rules written as text.
- A list of every game ever played.
>> The model was never shown the board, yet it built a picture of it in order to predict legal moves.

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
Read this: *The trophy didn't fit in the suitcase because it was too big.* What was too big? The trophy. You knew without trying.

Now change one word: *The trophy didn't fit in the suitcase because it was too small.* Now *it* is the suitcase. A word at the very end of the sentence reached back and changed what a word in the middle meant.

To get this right, you glanced back over the sentence and asked which earlier word *it* belonged with. You weighed the trophy and the suitcase, leaned hard towards one, kept a little of the other in mind, and read *it* in that light.

**Attention** gives a language model the same habit. For every word, it looks back at the other words, decides how much each one matters right now, and builds a new version of the word out of what it found. After attention, *it* is no longer a bare pronoun. It carries a little of *trophy* inside it.

Picture a room where every word can hear every other word, and each chooses whom to listen to. That is attention. A model runs this room for every word at once, then runs it again, dozens of times, which is how it keeps track of who did what to whom across a whole page. The toy above shows the trick at its smallest: a lookup that blends instead of choosing.

?? In *The trophy didn't fit in the suitcase because it was too small*, which word should *it* draw most of its information from?
- trophy
- *suitcase
- fit
- because
>> Something too small to hold the trophy must be the suitcase, so attention should weight *suitcase* most.

## 2
**Attention** is a [[soft-lookup|soft lookup]]. An ordinary lookup fetches exactly one item. A soft lookup fetches a blend of every item, weighted by how well each matches what you asked for.

To run that lookup, each [[tokens|token]] makes three vectors from its own numbers ([[qkv]]):

- a **query**: what this token is looking for;
- a **key**: how this token describes itself to others;
- a **value**: what this token hands over if it is chosen.

In the trophy sentence, picture *it* holding up a query that roughly asks *which object here could be too big?*, while *trophy* and *suitcase* each hold up a key. That picture is a helpful story, not a fact about any particular model: nobody writes these questions. Each vector is made by multiplying the token's numbers by a table of weights, and training shapes the tables until the questions are useful.

The lookup then runs in three moves. Compare the query with every key, giving a score for each ([[similarity]]). Turn the scores into weights that add up to 1 ([[softmax]]). Add up the values, each multiplied by its weight. *The query decides what to look for, the keys decide who gets found, and the values decide what gets passed on.*

Watch for the *spotlight mistake*. Attention never picks one word and ignores the rest. Apart from words that are deliberately masked out, every weight is above zero, so every word contributes something. When attention seems to pick, it is only because one weight has grown close to 1.

Why it mattered: before attention, language networks read a sentence one word at a time and had to squeeze everything into a single running memory, so early words faded by the end ([[seq2seq]]). Attention links any two words in one step, however far apart they sit. Three variations matter: **self-attention**, where tokens attend within the same text; **masked** attention, where each token may only look backwards ([[causal-mask]]); and **multi-head** attention, where several lookups run side by side, each free to track a different kind of relation ([[multi-head]]).

?? In attention, what are the weights used for?
- To choose which layer to run.
- *To average the value vectors, so relevant tokens contribute more.
- To delete irrelevant words from the text.
- To set the learning rate.
>> The weights say how much each token's value counts in the blend.

## 3
**Attention by hand.** Take three earlier words, *trophy*, *suitcase* and *the*, each with a key and a value of just two numbers ($d = 2$). Real models use 64 or 128 numbers per head, but two are enough to see every step.

| Word | Key | Value |
|---|---|---|
| trophy | (2, 0) | (10, 0) |
| suitcase | (0, 2) | (0, 10) |
| the | (0, 0) | (0, 0) |

In the *too big* sentence, suppose *it* makes the query $q = (2, 1)$.

**1. Score.** Multiply matching numbers and add (the dot product): trophy $2 \times 2 + 1 \times 0 = 4$, suitcase $2 \times 0 + 1 \times 2 = 2$, the $0$. Divide each by $\sqrt{2} \approx 1.41$: the scores become $2.83$, $1.41$ and $0$.

**2. Weigh.** Raise $e$ to each score: $e^{2.83} \approx 16.9$, $e^{1.41} \approx 4.1$, $e^{0} = 1$. They add up to $22.0$, so the weights are $0.77$, $0.19$ and $0.05$. Together they make 1.

**3. Blend.** $0.77 \times (10, 0) + 0.19 \times (0, 10) + 0.05 \times (0, 0) \approx (7.7, 1.9)$. The new *it* is mostly trophy, with a trace of suitcase.

**Now change one word.** In the *too small* sentence the word *small* shifts the query to $q = (1, 2)$. Run the same three steps and the scores swap: trophy $1.41$, suitcase $2.83$. The weights become $0.19$, $0.77$ and $0.05$, and the blend is about $(1.9, 7.7)$: mostly suitcase. One word changed the question, and the answer tipped the other way.

**Two lessons hidden in the sums.** First, *the* got a weight of $0.05$ although it offered nothing: the spotlight mistake in numbers. Second, the division by $\sqrt{d}$ matters. Without it the weights here would be $0.87$, $0.12$ and $0.02$, already sharper. With 128 numbers per key, dot products grow large, softmax gives almost all the weight to one word, and learning slows to a crawl because the other words stop receiving any signal.

**Why long texts cost so much.** Every word scores itself against every other word, so a text of $n$ tokens needs $n^2$ scores. A thousand tokens need a million; a hundred thousand tokens need ten billion, in every head of every layer ([[long-context]]).

?? If the query matched both *trophy* and *suitcase* equally, say $q = (1, 1)$, how would their two weights compare?
- trophy would get all the weight
- *They would be equal, about 0.45 each, with a little left over for the third word.
- suitcase would get all the weight
- both would be zero
>> Equal scores give equal softmax weights. Here they come to about 0.45 each, and *the* keeps about 0.11.

## 4
**The whole layer in one line.** Stack every token's query into a matrix $Q$, and likewise the keys into $K$ and values into $V$. Then

$$\text{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d}}\right) V$$

where $Q = XW_Q$, $K = XW_K$ and $V = XW_V$. Here $X$ holds the token vectors and the three $W$ tables are the learned weights. $QK^{\top}$ is the whole table of scores from the hand example, computed in one go, which is exactly the kind of sum a [[gpu]] does well.

```python
import numpy as np
def attention(Q, K, V, causal=True):
    d = Q.shape[-1]
    scores = Q @ K.T / np.sqrt(d)                    # (n, n) table of scores
    if causal:                                       # no peeking ahead
        scores += np.triu(np.full(scores.shape, -1e9), k=1)
    w = np.exp(scores - scores.max(-1, keepdims=True))
    w /= w.sum(-1, keepdims=True)                    # softmax along each row
    return w @ V                                     # (n, d) blended values
```

**Masking** sets the score for every later word to minus infinity, so its weight becomes exactly 0. That is what lets a model learn to write: in training it cannot cheat by looking at the word it is meant to predict.

**Many heads.** A model with vectors of 4,096 numbers, such as Llama 2's 7-billion-parameter version, splits them into 32 heads of 128 numbers. Each head runs its own lookup with its own tables, and the results are joined. One head might lean on the previous word, another on the subject of the sentence; the model is not told which.

**The real cost is memory.** When a model writes, it stores every earlier token's keys and values so it does not recompute them ([[kv-cache]]). For that 7-billion-parameter model the store holds 2 (keys and values) × 32 layers × 4,096 numbers × 2 bytes, about half a megabyte per token. A 4,096-token conversation needs 2 gigabytes just for this cache. Three trade-offs follow:

- **Share keys and values.** In grouped-query attention, several query heads share one key and value head. Llama 2's 70-billion-parameter model uses 8 key-value heads for 64 query heads, shrinking the cache eightfold for a small cost in quality.
- **Keep it exact but smarter.** FlashAttention computes exactly the same result in tiles that fit in the chip's small fast memory, never writing the full $n \times n$ table to slow memory ([[flash-attention]]). Faster, and nothing is lost.
- **Approximate.** Sparse or linear attention skip most scores to escape the $n^2$ cost. They are cheaper, but usually lose some quality, which is why most leading models still keep exact attention and engineer around its cost.

?? Why does a KV cache speed up writing?
- It skips the attention step entirely.
- *Keys and values for earlier tokens are kept, so each new token only has to compute its own.
- It stores the final answer in advance.
- It lowers the temperature.
>> Without the cache, every new token would recompute the keys and values for the whole text so far.

## 5
**2014: a way round the bottleneck.** Translation networks of the time read a whole sentence into one fixed-size vector, then wrote the translation from that vector alone, and quality fell away on long sentences. Bahdanau, Cho and Bengio let the writing network look back over every input word at each step, with learned weights. Attention was born as an add-on to recurrent networks, and long sentences stopped falling apart ([[seq2seq]]).

**2017: attention on its own.** Vaswani and colleagues removed the recurrence and built a model from attention and small feed-forward networks alone, the [[transformer]]. Because every position could now be processed at once, training became far faster on parallel hardware, and that speed was a major reason today's large models became affordable.

**2019: do the weights explain anything?** Jain and Wallace showed that very different attention weights could often give the same prediction, and argued that weights should not be read as explanations. Wiegreffe and Pinter replied that this depends on how explanation is defined and tested. Both sides agree on the practical point: a high weight shows where information flowed, not why the model decided. The argument is still live.

**2020 and 2022: what heads do.** Ramsauer and colleagues showed that one attention update matches retrieval in a modern Hopfield network, an old model of memory that recalls a whole pattern from a part of it ([[hopfield-attention]]). Olsson and colleagues found induction heads, pairs of heads that spot a repeat in the text and copy what followed it last time, and tied them to a model's ability to learn from examples in its prompt ([[in-context]]).

**2023: long but forgetful.** Liu and colleagues found that models use information at the start and end of a long input far better than information in the middle. A model can attend to every token without attending well to every token.

**2023 onwards: challengers.** State-space models such as Mamba (Gu and Dao) replace attention with a recurrent memory that chooses what to keep, at a cost that grows only in step with length ([[ssm]]). Several recent models mix the two, keeping a few attention layers for precise recall.

Open: whether exact attention will stay the heart of language models, or become one tool among several, and how to make long contexts reliable rather than merely long.

?? What problem did Bahdanau, Cho and Bengio's 2014 attention solve?
- It made training cheaper by removing layers.
- *The writing network no longer had to rely on one fixed vector for the whole sentence; it could look back at every input word.
- It removed the need for vocabularies.
- It let models see images.
>> Attention let each output word draw on the most relevant input words directly, so long sentences no longer lost their beginnings.

@@ transformer
say: The transformer stacks attention and small feed-forward networks, layer after layer, and is the design behind nearly every major language model.
mixup: Transformer names a design, not a product. GPT, Gemini, Llama and BERT are all built from transformer blocks, and so, it is widely understood, is Claude, though Anthropic has not published its design. They differ in size, data and training. (The T in GPT stands for transformer.)
real: The transformer was introduced in 2017 by eight authors from Google Brain, Google Research and the University of Toronto, in the paper Attention Is All You Need, by Vaswani and colleagues. Their larger model trained in three and a half days on eight graphics processors and set new records for English-to-German and English-to-French translation, at a small fraction of the training cost of earlier best systems. Within a few years the design spread from translation to almost every kind of AI, from chatbots to image generators to predicting the shapes of proteins.

## 1
Picture a tall building where every floor has the same layout. A line of people walks in on the ground floor, one person for each word of a sentence, and each carries a card covered in notes about their word.

On every floor, two things happen. First, everyone meets in one room and listens to the others: *it* learns that it probably means the trophy, *bank* learns whether there is a river nearby. Then each person goes to a desk alone and thinks over what they heard, adding more notes to their card. Then they all climb to the next floor and do it again.

Nobody ever throws a card away. Each floor only adds notes, so by the top the cards hold everything the building worked out: grammar, facts, who did what. At the top, the last person's card is read out as a guess for the next word.

That building is a **transformer**. The meeting room is [[attention]]; the desks are small networks; the floors are called layers or blocks. Large language models are this building with dozens of floors and cards of thousands of numbers, but the floor plan is the same as in the 2017 original.

?? On each floor of the transformer, what happens first?
- Each word thinks alone.
- *All the words share information with each other.
- The sentence is translated.
- The building chooses the next word.
>> Attention comes first, so each word can gather what it needs from the others; then each word is processed on its own.

## 2
A **transformer** is a [[network]] built from identical blocks stacked one on top of another:

1. **Embed.** Each token becomes a vector ([[embedding]]), the card of notes. Information about each token's place in the text is added ([[positions]]), because attention on its own cannot tell *dog bites man* from *man bites dog*: shuffle the words and every blend comes out the same.
2. **Blocks**, repeated many times. Each has an **attention** step, where tokens exchange information, and a **feed-forward** step ([[ffn]]), where the same small network processes each token on its own. **Skip connections** add each step's result back onto the card rather than replacing it ([[residual]]), and **normalisation** keeps the numbers in a steady range ([[normalisation]]). Together these make stacks of a hundred blocks trainable, where without them even a few dozen would stall.
3. **Read out.** The final vector of each position is turned into a score for every token in the vocabulary, and those scores become the [[next-token]] prediction.

*Attention moves information between tokens. The feed-forward network works on what each token now holds.* Every block alternates the two.

Watch for the *bigger-brain mistake*: the idea that a frontier model is a different kind of machine from a small one. GPT-2's smallest model and today's largest systems share this floor plan. They differ mainly in the number of floors, the width of the cards, the data and the training that follows.

**Why it won.** Earlier language networks ([[sequence-nets]]) read text one token at a time, so training could not be spread across many processors at once. A transformer handles every position of a passage together in training, which suits [[gpu|GPUs]] perfectly, and attention joins distant words in a single step.

**Three families.** Encoder-only models such as BERT read text to understand it. Decoder-only models such as GPT and Llama write text, one token after another. Encoder-decoder models, like the original and T5, map one text to another, as in translation.

?? Why does a transformer need position information added to its tokens?
- To make the vocabulary smaller.
- *Attention on its own treats the tokens as an unordered set, so word order would be lost.
- To speed up the feed-forward network.
- To stop the model from overfitting.
>> Without positions, *dog bites man* and *man bites dog* would give the same blends.

## 3
**Counting the building by hand.** Take GPT-2's smallest model: 12 floors, cards of $d = 768$ numbers, a vocabulary of 50,257 tokens and room for 1,024 positions. Every one of its 124 million parameters can be found with school arithmetic.

**Attention, per floor.** Four tables of $768 \times 768$, for queries, keys, values and the output: $4 \times 768^2 = 2{,}359{,}296$ weights, plus $4 \times 768 = 3{,}072$ biases. About 2.36 million.

**Feed-forward, per floor.** The card is widened to $4 \times 768 = 3{,}072$ numbers and narrowed back: two tables of $768 \times 3{,}072$, which is $8 \times 768^2 = 4{,}718{,}592$, plus $3{,}072 + 768$ biases. About 4.72 million.

**Normalisation, per floor.** Two layers with 2 × 768 numbers each: 3,072.

| Part | Parameters |
|---|---|
| One floor (attention, feed-forward, normalisation) | 7,087,872 |
| Twelve floors | 85,054,464 |
| Token table, 50,257 × 768 | 38,597,376 |
| Position table, 1,024 × 768 | 786,432 |
| Final normalisation | 1,536 |
| **Total** | **124,439,808** |

Three things fall out of the table. Within each floor, the desks hold twice as many parameters as the meeting room: two thirds of the block. Every table grows with the square of the width, so doubling $d$ makes each floor four times bigger. And in a small model the token table is a third of everything; in large models it becomes a small share, because the floors grow and the vocabulary does not.

**What the building weighs and costs.** At 4 bytes a number, 124 million parameters take about 500 megabytes. A common rule says training costs about $6 \times \text{parameters} \times \text{tokens}$ operations ([[flops]]): for 10 billion tokens, $6 \times 1.24 \times 10^{8} \times 10^{10} \approx 7.5 \times 10^{18}$. Writing costs about $2 \times \text{parameters}$ operations per token, roughly 250 million for each word it produces.

?? If you doubled the width $d$ from 768 to 1,536 and kept 12 floors, roughly how would the parameters in the floors change?
- They would stay the same.
- They would double.
- *They would grow about four times.
- They would halve.
>> Each floor's tables are about $12 d^2$, so doubling $d$ multiplies them by four.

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
        x = x + self.attn(h, h, h, attn_mask=mask, need_weights=False)[0]  # the meeting room
        return x + self.ffn(self.n2(x))                                     # the desks
```

Read the two `x = x + ...` lines as the card. Each step reads a normalised copy and adds its notes back. Researchers call the card the **residual stream**: a shared channel every attention head and every feed-forward network reads from and writes to. This arrangement, normalising before each step rather than after, is called pre-norm, and it is what lets very deep stacks train steadily.

**What modern models change, and why.** The floor plan has held since 2017, but most parts have been refined:

- **Positions by rotation.** Instead of adding a position table, rotary embeddings turn each query and key by an angle that depends on position, so attention sees how far apart two words are ([[positions]]). With some extra tuning, it can also be stretched to texts longer than those seen in training.
- **A cheaper normaliser.** RMSNorm skips one step of layer normalisation and works as well in practice.
- **Gated desks.** Feed-forward layers with a gate (SwiGLU) let one half of the layer decide how much of the other half passes through, which trains to slightly better quality for the same cost.
- **Shared keys and values.** Grouped-query attention shrinks the memory needed while writing ([[kv-cache]]).
- **Many desks, few used.** A [[moe|mixture of experts]] replaces one feed-forward network with many and sends each token to only a few. Mixtral 8x7B has about 47 billion parameters but uses about 13 billion for each token, so it holds more knowledge for the same work per word.

**The trade-offs.** Depth against width: more floors give more steps of reasoning in sequence, wider cards hold more per step, and both are limited by memory and by how well the stack trains. Context against cost: attention's work grows with the square of the text length. Dense against sparse: a mixture of experts saves computation per token but needs memory for all its experts at once.

?? In a mixture-of-experts transformer, what is saved?
- The memory needed to store the model.
- *Computation per token, because each token uses only a few of the feed-forward experts.
- The need for attention.
- The training data.
>> All experts must still be stored, but each token runs through only a few of them.

## 5
**2017: one floor plan for translation.** Vaswani and colleagues built the transformer for translation, and its larger model trained in three and a half days on eight graphics processors. What changed was speed of training: dropping step-by-step reading made the design fit parallel hardware.

**2018: read first, then specialise.** BERT (Devlin and colleagues) used the encoder half, trained to fill in hidden words, and then adapted it to many tasks with little extra data. OpenAI's first GPT used the decoder half, trained to predict the next word. Together they made [[pretraining]] on raw text, then [[fine-tuning]], the standard recipe.

**2020: size as a strategy.** GPT-3, with 175 billion parameters, could do new tasks from a few examples in its prompt, with no retraining. The same year Kaplan and colleagues measured how loss falls smoothly as parameters, data and compute grow ([[scaling]]). In 2022 Hoffmann and colleagues, with the Chinchilla model, showed that many large models had been trained on too little data, and that parameters and training tokens should grow roughly together.

**2020 and 2021: beyond words.** The Vision Transformer cut pictures into patches and treated them as tokens ([[vit]]). AlphaFold 2 used attention-based blocks to predict the shapes of proteins with accuracy close to laboratory methods for many of them ([[protein-folding]]). The same floor plan now handles speech, music, weather forecasting and robot control.

**2021 onwards: looking inside.** Elhage and colleagues described the residual stream as a shared channel and began tracing circuits through it; later work found that models pack more features into it than they have numbers, by overlapping them ([[interpretability]]). Why the design works so well is still argued: part is engineering, since it trains in parallel and scales smoothly, and part may be that attention can learn to route information in almost any pattern.

**Challengers.** Because attention's cost grows with the square of the length, state-space models such as Mamba run in time that grows only in step with length. Hybrids such as AI21's Jamba (2024) mix the two kinds of layer in one model ([[ssm]]).

Open: whether the transformer is the lasting design or a stepping stone, and how to make it learn from far less data, as people do.

?? What did Hoffmann and colleagues' Chinchilla work show about large transformers?
- That attention is unnecessary.
- *That many had been trained on too little data for their size.
- That smaller vocabularies work better.
- That transformers cannot handle images.
>> They found that parameters and training tokens should grow roughly together, and many earlier models were undertrained.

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
