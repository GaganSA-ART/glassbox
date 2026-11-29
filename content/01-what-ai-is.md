@@ information
say: Information is measured by how much uncertainty it removes.
mixup: Information is not the same as meaning, or truth. A string of random letters is full of information in this technical sense and means nothing at all. A true, important sentence you already knew carries almost none.
real: Morse code, developed in the 1830s and 1840s by Samuel Morse and Alfred Vail, gave the most common English letter, E, the shortest signal, a single dot, and rare letters such as Q long ones. Vail is said to have judged letter frequency by counting the type in a printer's cases. A century later Claude Shannon proved why this works: common messages carry less information, so they deserve shorter codes.

## 1
A friend is thinking of an animal. You ask, "Can it fly?" They say no.

You still don't know the animal, but you know more than you did. Every bird, bat and butterfly has just been crossed off your list. That answer was **information**: it made the list of possibilities smaller.

Now suppose you ask, "Is it an animal?" and they say yes. You learn nothing, because you already knew. Information is what you didn't know before and do now.

The best questions cut the list in half. That is why "twenty questions" works: twenty halvings is enough to pick one thing out of about a million.

?? Which answer gives you more information about the animal?
- "Yes, it is alive."
- *"Yes, it lives in water."
- "Yes, it is an animal."
- "It is a real animal, not a made-up one."
>> You already knew it was alive and an animal. "Lives in water" crosses off most of the list.

## 2
**Information is anything that reduces uncertainty.** Before a message arrives, several things could be true. After it, fewer can. The more possibilities a message rules out, the more information it carries.

"The coin landed heads" rules out one of two equal options. "Ticket 4 8 15 16 23 42 won the lottery" rules out millions. The second message carries far more information, even though both are short.

This idea is the ground floor of everything on this site. It lets us measure information, store it as [[bits]], send it, and, most important for AI, learn from it. When a model studies [[data]], it is soaking up information about how the world tends to go. When it makes a [[prediction]], it is betting on what that information implies.

?? Which message carries the most information?
- "The sun rose this morning."
- "A fair coin landed heads."
- *"Your lottery ticket won."
- "It is light outside at noon."
>> The less likely something was, the more possibilities its news rules out. A winning lottery ticket was very unlikely, so learning it happened tells you a great deal.

## 3
We can count information. The unit is the **bit**: the information in one fair yes-or-no answer, which halves the possibilities.

If there are 8 equally likely options, you need 3 halvings to get to one: 8 → 4 → 2 → 1. So picking one of 8 is worth 3 bits. One of 16 is worth 4 bits. In general, one of $N$ equal options is worth $\log_2 N$ bits, which is just "how many times can you halve $N$".

Most things are not equally likely, and here is the key step. A surprising event carries more information than an expected one. If something has [[probability]] $p$, learning that it happened is worth

$$\log_2 \frac{1}{p} \text{ bits.}$$

Rain in a desert, with $p = 1/100$, is worth about 6.6 bits. Sunshine there, with $p = 99/100$, is worth about 0.01 bits. This exact quantity returns later as the way language models are trained: by measuring their [[surprise]] at real text.

?? You learn which of 32 equally likely boxes holds a prize. How many bits is that?
- 2
- 4
- *5
- 32
>> 32 → 16 → 8 → 4 → 2 → 1 is five halvings, so $\log_2 32 = 5$ bits.

## 4
Claude Shannon's definitions, which every engineer in this field uses:

- **Self-information** of an outcome $x$: $I(x) = -\log_2 p(x)$.
- **Entropy** of a random variable $X$: the average self-information, $H(X) = -\sum_x p(x)\log_2 p(x)$.
- **Mutual information** between $X$ and $Y$: $I(X;Y) = H(X) - H(X \mid Y)$, how much knowing $Y$ shrinks your uncertainty about $X$.

Entropy is the floor on compression. Shannon's source coding theorem says you cannot encode outcomes of $X$ in fewer than $H(X)$ bits each on average, and you can get arbitrarily close. A fair coin has $H = 1$ bit. A coin that lands heads 90% of the time has $H \approx 0.47$ bits, so a long record of its flips can be squeezed to under half its length.

```python
import math
def entropy(ps):
    return -sum(p * math.log2(p) for p in ps if p > 0)

entropy([0.5, 0.5])   # 1.0
entropy([0.9, 0.1])   # 0.469
entropy([0.25] * 4)   # 2.0
```

Mutual information is the quantity a good [[features|feature]] maximises with respect to the label, and the one a learned representation tries to keep while throwing the rest away.

?? What is the entropy of a fair four-sided die, in bits?
- 1
- *2
- 4
- 0.25
>> Four equal outcomes, each with $p = 1/4$: $H = -4 \cdot \tfrac14 \log_2 \tfrac14 = 2$ bits.

## 5
Shannon's 1948 paper, *A Mathematical Theory of Communication*, made a deliberate choice: it set meaning aside and measured only how much a message narrows the possibilities. That choice made the theory exact, and it has been arguing with the rest of AI ever since.

Three threads run from it to modern machine learning.

**Compression is prediction.** An ideal compressor needs a model of what comes next; a good predictor can drive an ideal compressor (arithmetic coding turns probabilities into code lengths). Rissanen's Minimum Description Length principle (1978) says the best model of data is the one that compresses it most. Delétang and colleagues (2023) showed large language models are strong general-purpose compressors, even of images and audio they were never trained on.

**Information in a single object.** Kolmogorov complexity defines the information in one string as the length of the shortest program that prints it. It is uncomputable, but it gives a precise meaning to "simple", which is what learning has to prefer.

**What networks keep.** The information bottleneck (Tishby, Pereira and Bialek, 1999) frames learning as compressing the input while keeping what predicts the label. Claims that deep networks go through a distinct compression phase (Shwartz-Ziv and Tishby, 2017) were disputed by Saxe and colleagues (2018), and the question is still debated.

Open: a workable theory of *semantic* information, which Bar-Hillel and Carnap attempted in 1952, and which language models make newly practical to test.

?? Why can a strong next-word predictor also be a strong compressor?
- Because it stores the training text inside its parameters.
- *Because its probabilities can be turned into code lengths, with likely text getting short codes.
- Because it removes words it considers unimportant.
- Because compression and prediction use the same hardware.
>> Arithmetic coding spends about $-\log_2 p$ bits on each symbol. The better the predictions, the smaller the total.

@@ bits
say: A bit is one yes-or-no answer, and everything digital is built from them.
mixup: More bits per number is not always better. In AI the opposite trick matters: storing each number with fewer bits, called quantisation, is often what lets a model fit on a laptop or a phone.
toy: bits
real: Netflix says streaming in HD uses up to about 3 GB an hour. That is roughly 24 billion bits, every frame, colour and sound reduced to a long run of 0s and 1s, decoded fast enough to play smoothly on your screen.

## 1
Think of a light switch. It is either off or on. That is one **bit**: one choice between two.

Two switches can make four patterns: off-off, off-on, on-off, on-on. Three switches make eight. Each extra switch doubles the number of patterns.

With eight switches you can make 256 patterns, enough to give every letter of the alphabet, every digit and every punctuation mark its own pattern. With billions of switches you can store a whole film.

Computers are built from billions of tiny switches. When we write them down, we use 1 for on and 0 for off.

?? You add one more switch to a row of switches. What happens to the number of patterns?
- It goes up by one.
- *It doubles.
- It stays the same.
- It goes up by ten.
>> Every old pattern can now come in two versions: with the new switch off, or on.

## 2
A **bit** (short for *binary digit*) is a 0 or a 1: the answer to one yes-or-no question. It is the smallest possible piece of [[information]].

Eight bits make a **byte**, which can hold 256 different patterns. A thousand bytes is a kilobyte, a million a megabyte, a billion a gigabyte. A text message is a few hundred bytes; a photo a few million; a film a few billion.

Why ones and zeros? Because it is easy to build tiny devices that are reliably in one of two states, and a two-state signal survives noise well: "nearly on" is still clearly on.

This matters for AI in a very practical way. A model's [[parameters]] are numbers, and each takes bits to store. A model with 70 billion parameters, at 16 bits each, needs about 140 gigabytes just to sit in memory. That is why the biggest models run in data centres, and why squeezing each number into fewer bits is such an active area of engineering.

?? How many different patterns can one byte hold?
- 8
- 16
- 128
- *256
>> 8 bits, each with 2 choices: $2^8 = 256$ patterns.

## 3
**Counting in binary.** In everyday numbers, each place is worth ten times the one to its right: ones, tens, hundreds. In binary, each place is worth *two* times: ones, twos, fours, eights.

So `1011` means one 8, no 4, one 2 and one 1: $8 + 0 + 2 + 1 = 11$. With $n$ bits you can write $2^n$ different numbers, from 0 to $2^n - 1$.

**Text.** Every character gets a number by agreement. In the old ASCII code, `A` is 65, which is `01000001`. Modern text uses Unicode, written in UTF-8, which handles every script: English letters take one byte, Arabic and Hindi letters two or three, an emoji four.

**Fractions.** Numbers like 3.14 are stored in *floating point*, which is scientific notation in binary: a sign, an exponent that sets the scale, and a set of digits. A 32-bit float keeps about seven decimal digits of precision.

Try the switches below: each pattern of eight bits is a number, and that number can stand for a letter.

?? What number is the binary pattern `1101`?
- 11
- *13
- 1101
- 7
>> $8 + 4 + 0 + 1 = 13$.

## 4
For AI engineering, the important bits are the ones in **number formats**.

| Format | Bits | Exponent | Mantissa | Typical use |
|---|---|---|---|---|
| fp32 | 32 | 8 | 23 | Master copy of weights |
| fp16 | 16 | 5 | 10 | Older mixed-precision training |
| bf16 | 16 | 8 | 7 | Training today |
| fp8 | 8 | 4 or 5 | 3 or 2 | Fast training and serving |
| int4 | 4 | – | – | Running models on small devices |

**bf16** keeps fp32's eight exponent bits, so it covers the same range of sizes, but drops most of the precision. Training cares more about range (gradients can be tiny) than precision, which is why bf16 replaced fp16.

**Memory is parameters × bits ÷ 8.** A 7-billion-parameter model is about 14 GB in bf16 and about 3.5 GB in 4-bit, small enough for a laptop.

Floats are approximations, and the rounding shows:

```python
0.1 + 0.2 == 0.3        # False
0.1 + 0.2               # 0.30000000000000004
```

0.1 has no exact binary form, just as 1/3 has no exact decimal form. In long computations these small errors can add up, which is why training uses careful mixtures of formats.

?? Roughly how much memory do the weights of a 7-billion-parameter model need in bf16?
- 7 GB
- *14 GB
- 28 GB
- 56 GB
>> bf16 is 2 bytes per number: $7 \times 10^9 \times 2 = 14 \times 10^9$ bytes.

## 5
**The physics of a bit.** Landauer (1961) showed that erasing one bit of information must release at least $kT\ln 2$ of energy as heat, about $2.9 \times 10^{-21}$ joules at room temperature. Today's chips spend many orders of magnitude more than this, so the limit is not yet binding, but it ties computation to thermodynamics and motivates research on reversible computing.

**How few bits does a model need?** This is one of the liveliest practical questions in the field.

- FP8 training is now routine (Micikevicius and colleagues, 2022, set out the formats).
- Dettmers and Zettlemoyer (2023) studied inference scaling and found 4-bit weights are close to optimal for a fixed memory budget: a bigger model at 4 bits usually beats a smaller one at 16.
- BitNet b1.58 (Ma and colleagues, 2024) trained models whose weights take only three values, −1, 0 and +1, about 1.58 bits each, and reported quality close to full precision at the scales tested.
- Microscaling formats such as MXFP4 share one exponent across small blocks of numbers, keeping range while spending very few bits on each.

Open: whether precision can keep falling as models grow, and how to measure the information a trained network actually uses per parameter, which seems to be far below what it is given.

A note on **qubits**: a quantum bit is not a "bigger" bit. It is a different object whose measurement gives one classical bit, and its usefulness for machine learning is still unclear.

?? What did BitNet b1.58 restrict each weight to?
- Any 16-bit value.
- Only 0 or 1.
- *Only −1, 0 or +1.
- 4-bit integers.
>> Three values carry $\log_2 3 \approx 1.58$ bits, hence the name.

@@ data
say: Data is information written down, and a model can only learn what its data shows.
mixup: More data is not automatically better data. A smaller, cleaner, more representative dataset often beats a huge messy one.
real: In 1854 the London doctor John Snow marked each cholera death in Soho on a street map. The marks clustered around one water pump on Broad Street, evidence that cholera spread through water rather than bad air. The pump's handle was removed, and the map became one of the founding moments of epidemiology.

## 1
You remember that last week was warm, roughly. But if you had written the temperature in a notebook every day, you could look back, add up, compare and spot things your memory would miss, like "it is always cooler the day after rain".

That notebook is **data**: information written down so it can be checked and counted.

AI learns from data the way you learn from experience. If the notebook is full of mistakes, or only covers summer, the lessons will be wrong too.

?? Which of these is data?
- Your feeling that the bus is usually late.
- *A list of the times the bus actually arrived each day this month.
- The bus company's promise to be on time.
- A dream about a bus.
>> Only the list is recorded observation that you can count and check.

## 2
**Data is recorded observations.** Very often it is a table: each row is one example (a day, a customer, a photo) and each column is one property of it (temperature, age, price).

Some data is neat and tabular, like bank transactions. Much more is messy: emails, photos, voice notes, web pages. Both kinds can be learned from, once they are turned into numbers ([[encoding]]).

Data is the fuel of machine learning, and its quality decides what a model becomes. A model learns only the [[pattern|patterns]] present in its data. Wrong entries, missing values, duplicates and, above all, data that does not represent the real situation all teach the wrong lessons. A face-recognition system trained mostly on one group of people will work worse on everyone else ([[data-bias]]).

?? What is the biggest risk with a very large dataset?
- It has too many rows to be useful.
- *It may not represent the situations the model will actually face.
- It is stored in a table.
- It contains numbers.
>> Size does not fix representativeness. A billion examples from the wrong population still teach the wrong lessons.

## 3
Here is a small table of houses:

| Size (m²) | Rooms | Distance to centre (km) | Price (thousands) |
|---|---|---|---|
| 70 | 2 | 8 | 210 |
| 120 | 4 | 12 | 330 |
| 95 | 3 | 3 | 360 |

Each **row** is an example. Each **column** is a property. If we want to predict the last column from the others, the others are called [[features]] and the last is the label.

Before learning, data is usually **cleaned**: fixing typos, deciding what to do about missing values, removing duplicates, checking units (metres and feet mixed in one column is a classic disaster).

**Scale** varies enormously. A business spreadsheet might have thousands of rows. ImageNet, the photo collection that started the deep-learning boom, has about 14 million labelled images. Recent large language models are trained on around 15 trillion tokens of text, more than a person could read in tens of thousands of lifetimes.

The oldest rule in computing still holds: garbage in, garbage out.

?? In the house table, what is one row?
- One property of every house.
- *One house, with all its properties.
- The label.
- The average price.
>> Rows are examples, columns are properties.

## 4
What a practitioner checks before trusting a dataset:

- **Schema and types.** Is "distance" a number or text? Are dates parsed as dates?
- **Missingness.** Values can be missing completely at random, at random given other columns, or *not* at random (people with high incomes skipping the income question). Only the first is safe to ignore.
- **Duplicates and near-duplicates.** They inflate apparent accuracy when copies land in both training and test sets.
- **Leakage.** A column that would not be known at prediction time (the final sale commission when predicting the price) makes a model look brilliant and then fail.
- **Splits at the right grain.** Split by customer or by time, not by row, if the model will meet new customers or the future.
- **Shift.** The data at use time drifts away from the training data: new products, new slang, a pandemic.

```python
import pandas as pd
df = pd.read_csv("houses.csv")
df.info()                       # types and missing counts
df.duplicated().sum()           # exact duplicates
df.describe()                   # ranges: spot impossible values
```

A widely repeated observation from industry is that most of the effort in applied machine learning goes into data, not models. It is repeated because it keeps being true.

?? You are predicting next month's sales. Why should the test set be the most recent months rather than random rows?
- Random rows are harder to compute.
- *The model will be used on the future, so it should be tested on data that comes after what it learned from.
- Recent months always have more data.
- It makes the model train faster.
>> Random splits let the model peek at the future through neighbouring days, so it looks better than it will be.

## 5
The field has shifted from "better models" toward "better data".

- **Documentation.** *Datasheets for Datasets* (Gebru and colleagues, 2021) proposed recording how a dataset was made, by whom, for what, and with what gaps, much as electronic components come with datasheets.
- **Label quality.** Northcutt and colleagues (2021) estimated that roughly 3% of labels in ten widely used test sets are wrong, enough to change which model appears best.
- **Curation beats volume.** For language models, removing near-duplicates (Lee and colleagues, 2022) and filtering for quality (for example the FineWeb datasets, Penedo and colleagues, 2024) improve models trained on the same compute.
- **Running out.** Villalobos and colleagues estimate that the stock of public human-written text could be fully used for training sometime between about 2026 and 2032 at current trends. Hence the turn to synthetic data, and the worry about *model collapse*: Shumailov and colleagues (2024) showed that training generation after generation on a model's own output loses the rare parts of the original distribution.
- **Valuing data.** Data Shapley (Ghorbani and Zou, 2019) assigns each example a share of the model's performance, borrowing from game theory.

Open: how to measure the information a dataset contains for a given task, and how to mix real and synthetic data without slow decay.

?? What is "model collapse" in the sense of Shumailov and colleagues?
- A model crashing during training.
- *Quality loss when models are trained repeatedly on data produced by earlier models, especially loss of rare cases.
- A model becoming too large to run.
- Two models merging into one.
>> Each generation under-samples the tails of the distribution, so they gradually vanish.

@@ encoding
say: Anything can be turned into numbers, and how you do it shapes what a machine can learn.
mixup: The computer does not "see" a cat in a photo. There is no cat in any single number, only patterns across millions of them that tend to come with cats.
toy: pixels
real: Apple's Face ID projects more than 30,000 invisible infrared dots onto your face and reads how they land, turning the shape of your face into numbers: a depth map the phone can compare against the one it stored, without ever needing a photograph in the usual sense.

## 1
Look very closely at a screen and you'll see tiny squares of colour, called **pixels**. Each one's colour is made by mixing red, green and blue light. So each pixel can be described by three numbers: how much red, how much green, how much blue, each from 0 to 255.

A photo is just a huge grid of those numbers. A song is a wobbly line measured thousands of times a second, each measurement a number. Letters are numbers too, as you saw with [[bits]].

Once something is numbers, a computer can store it, change it and, most importantly, learn from it.

?? To a computer, what is a colour photo?
- A picture it looks at like we do.
- *A very large grid of numbers.
- A list of the objects in it.
- A single number.
>> Every pixel is stored as numbers for its red, green and blue. Nothing else is there.

## 2
**Encoding** means turning something from the world into numbers, in an agreed way, so it can be stored and computed with.

- **Images** become grids of pixel values.
- **Sound** becomes *samples*: the height of the sound wave measured many times a second (44,100 times for CD audio).
- **Text** becomes codes for characters, or, for AI, numbers for small pieces of words called [[tokens]].
- **Categories** like "red, green, blue" become numbers too, carefully.

Here is the big idea for AI. After encoding, a photo of a cat is just a long list of numbers, which mathematicians call a [[vector]]. Nowhere in that list is the word "cat". The whole challenge of AI is to find patterns in those numbers that line up with the things we care about. And the choice of encoding matters: a good one makes those patterns easy to find.

?? Why is recognising a cat in a photo hard for a computer?
- The photo has too few numbers.
- *"Cat" is not written in any single number; it is a pattern spread across millions of them.
- Computers cannot store colours.
- Cats move too fast.
>> The meaning lives in the arrangement of the numbers, which is exactly what learning has to discover.

## 3
**A tiny image.** A 3×3 black-and-white picture of a plus sign, with 1 for black and 0 for white:

```
0 1 0
1 1 1
0 1 0
```

Read row by row, that is nine numbers: `0 1 0 1 1 1 0 1 0`. Real images are the same, just bigger. A phone photo has about 12 million pixels, each with three colour values: around 36 million numbers.

**Sound.** One second of CD-quality stereo is 44,100 measurements per second for each of two speakers: 88,200 numbers.

**Categories.** Suppose a column says *red*, *green* or *blue*. You could write 1, 2, 3, but that quietly claims green sits between red and blue and that blue is "bigger", which is nonsense. Instead we use **one-hot** encoding: red = `[1,0,0]`, green = `[0,1,0]`, blue = `[0,0,1]`. Each colour gets its own position, and none is bigger than another.

The lesson: an encoding carries assumptions, and a model will happily learn from assumptions you did not mean to make.

Try painting the grid below and watch the numbers change.

?? Why encode red, green and blue as `[1,0,0]`, `[0,1,0]` and `[0,0,1]` rather than 1, 2 and 3?
- It uses less memory.
- *Using 1, 2 and 3 falsely suggests an order and distances between the colours.
- Computers cannot store the number 3.
- It makes the colours brighter.
>> One-hot vectors are all equally far apart, so no false ordering is implied.

## 4
In practice, encoded data lives in **tensors**: arrays with a shape.

- A batch of colour images: `(batch, height, width, channels)`, for example `(32, 224, 224, 3)`.
- Audio: `(batch, samples)`, or a *spectrogram* `(batch, time, frequency)` showing how much energy each pitch has at each moment.
- Text: `(batch, sequence_length)` of token IDs, later swapped for vectors.

**Normalisation.** Raw pixel values of 0–255 are usually scaled to 0–1, or shifted to mean 0 and standard deviation 1 per channel, which makes training better behaved.

**Sampling rate.** The Nyquist–Shannon theorem says you must sample faster than twice the highest frequency you want to keep. Human hearing tops out near 20,000 Hz, so CD audio samples at 44,100 Hz.

```python
import numpy as np
img = np.random.randint(0, 256, size=(224, 224, 3), dtype=np.uint8)
x = img.astype(np.float32) / 255.0          # scale to [0, 1]
x = (x - x.mean((0, 1))) / x.std((0, 1))    # per-channel standardise
x.shape                                     # (224, 224, 3)
```

**One-hot versus learned.** One-hot vectors grow with the number of categories and say nothing about similarity. A learned [[embedding]] gives each category a short vector placed so that similar categories sit near each other. This is how language models represent words.

?? Why does CD audio use a sampling rate of 44,100 per second?
- It is the fastest speakers can move.
- *It is more than twice the highest frequency people can hear, so no audible detail is lost.
- It matches the number of pixels on a screen.
- It was chosen at random.
>> The Nyquist rate for about 20 kHz is 40 kHz; 44.1 kHz leaves a margin.

## 5
The frontier question is no longer "how do we encode this?" but "can the model learn its own encoding, and what should the basic unit be?"

- **Images as words.** The Vision Transformer (Dosovitskiy and colleagues, 2021) cut an image into 16×16 patches and treated each patch like a word, which let the same architecture handle language and vision.
- **Sound as tokens.** Neural audio codecs such as SoundStream (Zeghidour and colleagues, 2021) and EnCodec (Défossez and colleagues, 2022) compress audio into short sequences of discrete codes, which language-model-style networks can then generate.
- **Text without a fixed vocabulary.** ByT5 (Xue and colleagues, 2022) works directly on bytes. The Byte Latent Transformer (Pagnoni and colleagues, 2024) groups bytes into patches dynamically, spending more computation where text is harder to predict.

Every encoding is an **inductive bias**, an assumption that makes some patterns easy to learn and others hard. Pixels on a grid assume nearby points are related; that is why networks that slide small detectors across images ([[vision]]) worked so well.

Open: whether one universal encoding can serve every kind of data, and how much of a model's ability comes from its encoding rather than its size.

?? What did the Vision Transformer change about how images are fed to a model?
- It converted images to text descriptions first.
- *It cut images into small patches and treated each patch like a word.
- It used only black-and-white images.
- It removed the need for pixels.
>> Patches made images look like sequences, so the transformer could be used unchanged.

@@ algorithm
say: An algorithm is a recipe exact enough for a machine.
mixup: A trained AI model is not an algorithm that someone wrote down step by step. It is produced by an algorithm, and what it does inside is often hard for anyone to read.
real: In 1998 Sergey Brin and Larry Page described PageRank, an algorithm that ranks a web page by how many pages link to it and how important those pages are in turn. The same fixed set of steps, applied to billions of links, became the foundation of Google Search.

## 1
Here is a recipe: crack two eggs into a bowl, add one cup of flour, stir until there are no lumps.

If every step is exact, someone who has never seen a pancake could still make one. That is an **algorithm**: steps so clear that no guessing or understanding is needed.

Computers are perfect followers. They never improvise and never fill in gaps. So the steps have to be perfect, and that is what programmers spend their days doing.

?? Which instruction could a machine follow without guessing?
- "Cook until it looks right."
- *"Heat for exactly 90 seconds."
- "Add a bit of salt."
- "Make it taste nice."
>> Only the second says exactly what to do and when to stop.

## 2
An **algorithm** is a finite list of precise steps that turns an input into an output. Every step must be unambiguous, and the whole thing must finish.

Long division is an algorithm. So are sorting a deck of cards, giving directions to a café, and checking whether a password is correct.

Algorithms matter because they can be handed to a [[computer]]. They also have costs. Two algorithms can give the same answer, but one takes a second and the other longer than the age of the universe.

In AI there is a twist worth noticing early. Training uses an algorithm, such as [[gradient-descent]]. But what training *produces*, the [[model]], is not a list of steps anyone wrote. It is a large set of numbers that happens to behave usefully.

?? Which of these is an algorithm?
- "Be kind to others."
- *"Add the digits from right to left, carrying any tens."
- "Cook until it looks right."
- "Do your best."
>> Column addition is exact, finite and needs no judgement.

## 3
**Find the largest number in a list.**

1. Call the first number "best so far".
2. Look at the next number. If it is bigger than "best so far", it becomes the new "best so far".
3. Repeat step 2 until there are no numbers left.
4. Answer: "best so far".

For a list of $n$ numbers, this takes $n-1$ comparisons. Simple, correct, done.

**Now compare two ways to find a name in a phone book of a million names.**

- *Check every name in order.* Up to 1,000,000 looks.
- *Open at the middle.* If the name you want comes earlier, throw away the second half; otherwise the first. Repeat. Each look halves what is left, so about 20 looks are enough, because $2^{20}$ is just over a million.

Same answer, fifty thousand times less work. Choosing the right algorithm is often worth more than buying a faster computer.

?? Using the halving method, about how many looks does it take to find a name among about 1,000 sorted names?
- *10
- 100
- 500
- 1,000
>> $2^{10} = 1024$, so ten halvings get you down to one name.

## 4
**Cost in "big-O".** We describe how an algorithm's work grows with input size $n$:

| Cost | Example | Doubling $n$ makes it |
|---|---|---|
| $O(\log n)$ | Binary search | One step longer |
| $O(n)$ | Scanning a list | 2× slower |
| $O(n \log n)$ | Good sorting | A bit over 2× |
| $O(n^2)$ | Comparing every pair | 4× slower |
| $O(2^n)$ | Trying every subset | Squared |

```python
def binary_search(xs, target):
    lo, hi = 0, len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target: return mid
        if xs[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1
```

Why this matters for AI: in a transformer, [[attention]] compares every token with every other, which costs $O(n^2)$ in the length of the text. Doubling the length of a document roughly quadruples that part of the work. A great deal of research goes into avoiding this.

**Determinism.** Most textbook algorithms give the same output every time. Many AI algorithms use randomness on purpose: random starting values, random batches of data, random choices when generating text ([[sampling]]).

?? A model's attention step costs $O(n^2)$. If the text gets 3× longer, roughly how much more work does that step take?
- 3×
- 6×
- *9×
- 27×
>> $(3n)^2 = 9n^2$.

## 5
**What can be computed at all.** Turing (1936) gave a precise model of an algorithm, the Turing machine, and used it to prove that some well-defined questions have no algorithm. The best known is the halting problem: no algorithm can decide, for every program, whether it eventually stops. The Church–Turing thesis holds that anything we would intuitively call an algorithm can be done by a Turing machine.

**What can be computed cheaply.** Complexity theory sorts problems by cost. Whether every problem whose answer is quick to *check* is also quick to *find* (P versus NP, posed by Cook in 1971) is still open.

**Algorithms learned, not written.** A newer question is what algorithms neural networks discover inside themselves.

- Nanda and colleagues (2023) reverse-engineered a small transformer trained on modular addition and found it had learned a method based on trigonometric identities.
- Von Oswald and colleagues (2023) showed transformers can implement steps of gradient descent internally when learning from examples in the prompt.
- Merrill and Sabharwal (2023) studied which problems a fixed-depth transformer can solve at all, placing it in a class of shallow circuits, which suggests limits that step-by-step [[reasoning]] can help overcome.

Open: reading the learned algorithms of large models reliably, the goal of mechanistic interpretability.

?? What does the halting problem show?
- Computers eventually overheat.
- *There is no algorithm that can decide, for every program, whether it will finish.
- All programs eventually stop.
- Some algorithms are too slow to be useful.
>> Turing proved it by showing any such decider could be turned against itself.

@@ computer
say: A computer is a very fast, very obedient follower of simple instructions on numbers.
mixup: A computer does not understand what it is doing. The speed of billions of tiny steps is what creates the impression of cleverness.
real: The Apollo Guidance Computer that helped land astronauts on the Moon in 1969 had about 4 kilobytes of working memory and a clock of about 2 MHz. A modern smartphone has millions of times more memory, yet the core idea is the same: a machine that follows stored instructions very quickly.

## 1
Picture a clerk sitting in front of a wall of numbered boxes. Each box holds one number. The clerk has a list of very simple instructions, such as "add box 3 to box 4 and put the answer in box 5", or "if box 7 is zero, skip to instruction 20".

The clerk never gets bored, never makes a mistake, and does several billion of these every second.

That is a computer. The wall of boxes is **memory**; the clerk is the **processor**. Games, films and music are just numbers in boxes changing very quickly.

?? In the clerk story, what is the wall of numbered boxes?
- The screen.
- *The memory.
- The instructions.
- The internet.
>> Memory holds the numbers; the processor changes them.

## 2
A computer has three main parts:

- **Memory** stores numbers: both the data and the instructions themselves.
- The **processor** follows instructions one after another: move a number, add two numbers, compare them, jump to a different instruction.
- **Input and output** connect it to the world: keyboard, camera, screen, speaker, network.

Software is the instructions. Hardware is the machine that runs them. Everything impressive is built from those simple steps repeated at enormous speed: a single modern processor core does a few billion steps every second.

AI runs on the same kind of machine, with one important difference. Training a model needs huge numbers of multiplications that can all happen at once, so AI uses special chips, graphics processors (GPUs), that do thousands of them in parallel ([[compute]]).

?? Why does AI usually run on graphics chips (GPUs)?
- They have bigger screens.
- *They can do thousands of simple calculations at the same time.
- They understand language.
- They store more files.
>> Training is mostly multiplying large grids of numbers, which parallelises perfectly.

## 3
**The cycle.** The processor repeats one loop: *fetch* the next instruction from memory, *decode* what it means, *execute* it. A 3 GHz processor runs that loop about three billion times a second.

**Memory comes in layers.** Small and fast near the processor, large and slow further away:

| Kind | Typical size | Time to fetch |
|---|---|---|
| Registers | A few hundred bytes | Instant |
| Cache | Megabytes | A few nanoseconds |
| Main memory (RAM) | Gigabytes | ~100 nanoseconds |
| SSD | Terabytes | ~100,000 nanoseconds |

A lot of engineering is arranging work so the numbers you need are already in the fast layers.

**How a video appears.** The file holds compressed numbers. The computer decodes them into pixel values ([[encoding]]), about 30 or 60 full screens per second, and sends them to the display. No understanding is needed, only fast, exact steps.

Programming languages like Python are translated into these simple instructions before the processor can run them.

?? Why do computers have several layers of memory instead of one?
- *Fast memory is expensive and small, so a little fast memory is paired with a lot of slow memory.
- Each layer stores a different kind of file.
- To make the computer heavier.
- Because the processor can only read one layer.
>> The layers trade speed for size and cost.

## 4
**CPU versus GPU.** A CPU has a handful of powerful cores, good at varied, branching work. A GPU has thousands of simpler cores that run the same instruction on many numbers at once. Neural networks are mostly large [[matrix]] multiplications, which suit GPUs perfectly.

**Bandwidth often matters more than arithmetic.** An NVIDIA H100 can do roughly a thousand trillion bf16 operations per second, but can read "only" about 3.35 terabytes per second from its memory. When a language model generates one token at a time for one user, it must read every weight from memory for very little arithmetic. That makes generation *memory-bound*: the speed is set by how fast weights can be moved, not how fast they can be multiplied. Batching many users together raises the arithmetic per byte and uses the chip better.

The **roofline model** makes this precise: performance is capped by either peak compute or (bandwidth × arithmetic intensity), whichever is lower.

```python
import numpy as np, time
a = np.random.rand(2000, 2000)
t = time.time(); a @ a; print(time.time() - t)   # well under a second
# The same multiply in pure Python loops would take many minutes.
```

The gap between those two is the gap between telling the clerk every step yourself and handing the job to optimised, parallel hardware.

?? Why is generating text one token at a time for one user usually limited by memory bandwidth?
- The model forgets earlier tokens.
- *Each token needs every weight read from memory, but only a little arithmetic per weight.
- GPUs cannot multiply numbers quickly.
- Text takes more memory than images.
>> Low arithmetic intensity puts the work under the bandwidth part of the roofline.

## 5
The design almost every computer still follows was set out in von Neumann's 1945 *First Draft of a Report on the EDVAC*: one memory holding both program and data, and a processor that fetches from it. Its weakness, the narrow channel between processor and memory, was later called the von Neumann bottleneck. Wulf and McKee (1995) warned of a coming "memory wall" as processors outpaced memory, and for AI workloads that wall is now the main constraint.

**Where the speed-ups went.** Dennard scaling, which let chips get faster without getting hotter, ended in the mid-2000s. Gains since then come mainly from parallelism and specialisation, which is why AI chips look so different from general processors.

**The hardware lottery.** Hooker (2021) argued that research ideas succeed partly because they happen to suit the hardware of their time. Neural networks waited decades for GPUs; ideas that do not map onto matrix multiplication may be under-explored for the same reason.

Research directions include in-memory and analogue computing, which do arithmetic where the numbers are stored; optical interconnects between chips; and chips designed around a single model architecture.

Open: energy per useful token. Training and serving large models now draw power on the scale of small cities, and efficiency, not only speed, is becoming the limit.

?? What is the "von Neumann bottleneck"?
- The limit on how many programs can be installed.
- *The narrow path between processor and memory that limits how fast data can move.
- The maximum size of a hard drive.
- The slowest instruction a processor can run.
>> Program and data share one channel to the processor, so moving data becomes the constraint.

@@ rules
say: Rules work when someone can write them down. Many important problems have rules nobody can write.
mixup: Learning does not replace rules everywhere. Banks, hospitals and airlines still wrap learned models in hard rules that must never be broken.
fig: rules-flip
real: On 1 August 2012, a software release at the trading firm Knight Capital accidentally reactivated old, unused trading code on one of its servers. The code followed its rules exactly, sending millions of unintended orders, and the firm lost about $440 million in 45 minutes. Rules do precisely what they say, even when the world has moved on.

## 1
You can teach a computer noughts and crosses by writing every rule: "If you can win, win. If they are about to win, block them. Otherwise take the middle." It will never lose.

Now try writing rules for "Is there a cat in this photo?"

Pointy ears? Some cats fold theirs. Whiskers? So do dogs and seals. Four legs? So does a table. Every rule has exceptions, and the exceptions have exceptions.

You recognise cats instantly, yet you cannot say how. That is the wall that hand-written rules hit, and it is why AI exists.

?? Why is "is there a cat in this photo?" hard to solve with hand-written rules?
- Cats are rare in photos.
- *Every simple rule has exceptions, and people cannot fully describe how they recognise cats.
- Computers cannot store photos.
- There are too few cats to test on.
>> We know far more than we can put into words.

## 2
Ordinary software works like this: **a person writes rules, the computer applies them to data, and out come answers.**

It works beautifully when the rules are known and exact: payroll, bank transfers, airline bookings, tax. These systems are predictable, testable and explainable.

It breaks down when the rules are fuzzy, too many, or unknown even to experts. Recognising faces, understanding speech, translating a joke, judging whether an email is a scam: experts can do these, but cannot write a complete rulebook for them.

In the 1980s, "expert systems" tried anyway, capturing specialists' knowledge as thousands of if-then rules. Some worked in narrow areas, but they were brittle, hard to keep up to date, and failed on anything slightly new.

The alternative is to turn the process around: give the computer examples and answers, and let it work out the rules. That is [[learning]] from examples.

?? Which task is best suited to hand-written rules?
- *Calculating tax from a fixed table of rates.
- Recognising handwriting.
- Translating jokes between languages.
- Detecting sarcasm in a tweet.
>> Tax rules are written down exactly; the others are not.

## 3
**A spam filter made of rules.**

- If the subject contains "FREE MONEY", mark as spam.
- Spammers write "FR3E M0NEY". Add a rule.
- They write "F.R.E.E". Add another.
- A real customer writes "is the free delivery offer still on?" and gets blocked. Add an exception.

You are now in an arms race you cannot win by hand.

**Turning it around.** The picture below shows the swap. Traditional programming takes *rules and data* and produces *answers*. Machine learning takes *data and answers* and produces the *rules*, in the form of a [[model]].

**Rules still have a job.** Real systems usually combine both. A learned model scores how risky a payment looks; hard rules then say "never approve more than the account limit, whatever the score". The rules give guarantees; the model gives judgement on cases no one foresaw.

?? In machine learning, what does the computer produce?
- The data.
- The answers for the training examples.
- *The rules, in the form of a model.
- A list of exceptions.
>> It is given examples with answers and works out a model that maps one to the other.

## 4
**Rule-based techniques** still in daily use: decision tables, regular expressions, business-rules engines, and production systems that chain if-then rules forward from facts to conclusions.

**Why large rule systems fail.**

- *Interaction*: with $n$ rules there are about $n^2$ pairs that can conflict, and nobody can check them all.
- *Coverage*: real inputs drift beyond what the authors imagined.
- *Maintenance*: each fix risks breaking another case, and the original authors leave.

**Where rules beat learning.** Anywhere you need a guarantee: legal and regulatory constraints, safety interlocks, permissions, spending limits. Rules are also how you put a fence around an AI system's behaviour ([[guardrails]]).

```python
# Rules: brittle but exact
def rule_spam(email):
    return "free money" in email.lower()

# Learned: flexible but statistical
score = model.predict_proba([email])[0, 1]   # a probability, not a guarantee
is_spam = score > 0.9 and not sender_is_known_contact(email)   # rule wraps model
```

The last line is the common production pattern: a learned score, bounded by explicit rules.

?? Where should a hard rule, not a learned model, make the final call?
- Guessing which film a user will enjoy.
- *Refusing any transfer above a customer's legal limit.
- Suggesting the next word in a message.
- Ranking search results.
>> When a guarantee is required, use a rule that cannot be argued with.

## 5
Three classic observations explain why rules alone could not get to intelligence.

- **Polanyi's paradox** (1966): we know more than we can tell. Much human skill is tacit and cannot be written down, so it cannot be programmed directly.
- **Moravec's paradox** (1988): high-level reasoning like chess turned out to need little computation, while perception and movement, which toddlers manage, need enormous amounts. What feels easy to us is hard to write as rules.
- **Dreyfus** (*What Computers Can't Do*, 1972) argued from philosophy that symbolic rule systems would fail at common sense, a criticism that aged well for expert systems.

The research tradition built on explicit symbols and rules is often called GOFAI, "good old-fashioned AI" (Haugeland, 1985). Its rival, connectionism, learned from data with networks of simple units. Sutton's essay *The Bitter Lesson* (2019) summarised seventy years of history: general methods that learn and search with more computation have repeatedly beaten methods built on human knowledge.

Open: **neurosymbolic** systems that combine learned models with rules, logic or formal verification, aiming for the flexibility of learning with the guarantees of rules. Systems that pair language models with formal proof checkers in mathematics are a current example.

?? What does Moravec's paradox say?
- Computers will never play chess well.
- *Skills that feel effortless to people, like seeing and moving, are among the hardest to program.
- Rules always beat learning.
- Large rule systems are cheap to maintain.
>> Abstract reasoning proved easy to mechanise; everyday perception did not.

@@ pattern
say: A pattern is something that tends to hold, and that tendency is what makes prediction possible.
mixup: A pattern is not a cause. Two things can rise and fall together because a third thing drives them both, or by pure chance.
real: In 2012 the New York Times reported how the US retailer Target had found purchase patterns, such as switching to unscented lotion and buying certain supplements, that suggested a customer was pregnant, sometimes before her family knew. The pattern was real; whether it should be used raised questions that are still debated.

## 1
Dark clouds, then rain. Your friend laughs just before the funny part of a story. The bus is late every time it rains.

These are **patterns**: things that tend to repeat or go together. They are not perfect rules; sometimes dark clouds pass with no rain. But they happen often enough to be useful.

Spotting patterns lets you guess what comes next. You do it all day without noticing. AI is an attempt to build a machine that does it too.

?? What makes something a pattern?
- It happens exactly the same way every time.
- *It tends to happen, often enough to rely on.
- It has happened once.
- Someone wrote it down as a rule.
>> Patterns are tendencies, not guarantees.

## 2
A **pattern** is a regularity in [[data]]: a relationship that holds often enough to be useful.

- Taller people tend to weigh more.
- Emails containing "unsubscribe" are usually marketing.
- In English, "the" is usually followed by a noun or an adjective.

Real patterns are rarely perfect, so they come with exceptions and uncertainty, which is why AI leans so heavily on [[probability]].

Two warnings come with patterns.

**Some are coincidences.** Look at enough data and things will line up by chance.

**A pattern is not a cause.** Ice-cream sales and drownings rise and fall together. Ice cream does not cause drowning. Hot weather drives both. A model that learns patterns learns *what goes with what*, not *what causes what*.

?? Ice-cream sales and drownings rise together each summer. What is the best explanation?
- Eating ice cream causes drowning.
- *Hot weather increases both.
- Drowning makes people buy ice cream.
- It is pure chance and means nothing.
>> A hidden common cause, here the weather, makes both go up together.

## 3
**Kinds of pattern** you will meet:

| Kind | Example |
|---|---|
| Trend | Phone prices fall over the years |
| Cycle | Electricity use peaks every evening |
| Association | Hours of study and exam marks rise together |
| Sequence | After "q" in English almost always comes "u" |
| Group | Customers fall into a few distinct types |

**Measuring how strong an association is.** The *correlation* runs from −1 (perfectly opposite) through 0 (no straight-line relationship) to +1 (perfectly together).

| Hours studied | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Mark | 52 | 55 | 63 | 64 | 71 |

Plotted, these climb steadily. The correlation is about 0.98, a strong pattern.

**Chance patterns.** Check twenty unrelated measurements against exam marks and one will probably look related by luck. The defence is simple and appears again and again on this site: check whether the pattern still holds on fresh data it was not found in ([[generalisation]]).

?? A correlation of −0.9 between two measurements means:
- They are unrelated.
- *When one is high, the other tends to be low, strongly.
- One causes the other to fall.
- The data is wrong.
>> Negative and close to −1 means a strong opposite-direction relationship. It says nothing about cause.

## 4
Formally, a pattern between $X$ and $Y$ is **statistical dependence**: knowing $X$ changes your belief about $Y$, written $p(y \mid x) \neq p(y)$ ([[conditional]]).

- **Correlation** captures only *linear* dependence. $Y = X^2$ for $X$ spread evenly around zero has correlation zero, yet $Y$ is completely determined by $X$.
- **Mutual information** captures any dependence, linear or not.

**Simpson's paradox.** A trend can reverse when data is split into groups. A treatment can look worse overall yet better within every subgroup, if sicker patients were more likely to receive it. Patterns depend on what you condition on.

```python
import numpy as np
hours = np.array([1, 2, 3, 4, 5]); marks = np.array([52, 55, 63, 64, 71])
np.corrcoef(hours, marks)[0, 1]          # ≈ 0.98

x = np.linspace(-1, 1, 101)
np.corrcoef(x, x**2)[0, 1]               # ≈ 0: dependent but uncorrelated
```

**Multiple comparisons.** Test 100 unrelated features at a 5% threshold and about 5 will look significant by chance. Hold-out testing, corrections and pre-registration exist for this reason.

?? $Y = X^2$ with $X$ spread evenly from −1 to 1. What is the correlation between $X$ and $Y$?
- Close to 1
- Close to −1
- *Close to 0
- Undefined
>> The relationship is a U shape, not a line, so the linear measure misses it entirely.

## 5
**Why learning works at all.** The no-free-lunch theorems (Wolpert, 1996) show that, averaged over every possible world, no learning method beats any other, including guessing. Learning succeeds only because our world is not arbitrary: it has structure, and every learner bets on some kind of structure. That bet is its **inductive bias**. A preference for simple explanations (Occam's razor, made precise by Minimum Description Length) is the most important one.

**From association to cause.** Pearl's ladder of causation (popularised in *The Book of Why*, 2018) separates three levels: seeing associations, predicting the effect of interventions, and reasoning about counterfactuals. Standard learning from observational data lives on the first rung.

**Shortcut learning.** Geirhos and colleagues (2020) collected cases where networks learned an easy correlate instead of the intended concept: recognising cows partly by green pasture, or diagnosing from the hospital's marker on an X-ray. The model found a real pattern, just not the one that mattered.

Open: when patterns learned by large models reflect the causal structure of the world, and how to tell. Studies that probe language models for internal representations of games and spatial layouts are early attempts to answer this.

?? What do the no-free-lunch theorems imply?
- All learning methods are equally good on real problems.
- *A learner can only beat chance by assuming the world has some particular structure.
- More data always helps.
- Learning is impossible.
>> Averaged over all conceivable worlds, nothing wins; real gains come from assumptions that fit our world.

@@ prediction
say: A prediction is a guess about the unseen, made from a pattern in the seen. Almost all AI is prediction.
mixup: Prediction is not only about the future. Guessing someone's age from a photo, or a missing word in a sentence, are predictions too.
real: Weather forecasting has improved by about a day per decade: a five-day forecast today is roughly as accurate as a three-day forecast was a few decades ago (Bauer, Thorpe and Brunet, Nature, 2015). Each forecast is a prediction made from patterns and physics, checked against what actually happens the next day.

## 1
You see dark clouds and take an umbrella. That is a **prediction**: a guess about something you can't see yet, based on a [[pattern]] you know.

When your phone suggests "you" after you type "thank", it is predicting. When a doctor looks at an X-ray and says "broken", that is a prediction about something hidden inside you.

Predictions can be about the future, or about something happening now that you just can't see.

?? Which of these is a prediction?
- Writing down today's temperature.
- *Guessing someone's age from their photo.
- Counting the chairs in a room.
- Reading the time on a clock.
>> The age is hidden; the guess uses patterns in what is visible.

## 2
A **prediction** is an informed guess about something unknown, made from something known. The unknown thing can be in the future (next month's sales), hidden (whether a tumour is cancerous) or missing (the next word in a sentence).

Almost every AI system is, underneath, a prediction machine:

- A spam filter predicts "is this spam?"
- A translation app predicts the best sentence in the other language.
- ChatGPT predicts the next word, again and again, until it has written an answer ([[next-token]]).

The most useful predictions say how sure they are. "80% chance of rain" lets you decide whether to carry an umbrella; a bare "yes" does not.

?? Why is "80% likely to be spam" more useful than just "spam"?
- It is shorter.
- *It tells you how confident the guess is, so you can decide what to do with borderline cases.
- It is always correct.
- It uses less memory.
>> Confidence lets you set different actions for sure and unsure cases.

## 3
Every prediction has three parts: an **input** (what you know), an **output** (the guess) and, later, the **truth** to judge it against.

**A worked example.** Predict today's top temperature from yesterday's. The simplest possible rule: "same as yesterday".

| Yesterday | Prediction | Actual | Error |
|---|---|---|---|
| 24 | 24 | 27 | 3 |
| 27 | 27 | 26 | 1 |
| 26 | 26 | 26 | 0 |

The average size of the error is $(3+1+0)/3 \approx 1.3$ degrees. A number like this, measuring how wrong predictions are, is called a [[loss]].

That simple rule is a **baseline**. Any clever model must beat it to be worth anything. Baselines are humbling: in many real problems, "same as last time" or "always guess the most common answer" is surprisingly hard to beat.

Predictions can be a single value (27 degrees) or a spread of possibilities with probabilities (60% between 25 and 28). The second kind carries more information.

?? A fancy weather model has an average error of 1.5 degrees. "Same as yesterday" has 1.3. What should you conclude?
- The fancy model is better because it is more complex.
- *The fancy model is not yet worth using; it does not beat the simple baseline.
- Both are useless.
- Errors under 2 degrees do not matter.
>> A model earns its place only by beating the simplest sensible alternative.

## 4
A predictor is a function $f: X \to Y$, or, better, a conditional distribution $p(y \mid x)$ that gives a probability to each possible answer.

**Which single number to predict depends on the loss.** If mistakes are scored by squared error, the best single prediction is the *mean* of the possible outcomes. Under absolute error it is the *median*. The "best" guess is defined by how you will be judged.

**Calibration.** A forecaster is calibrated if, of all the times they say 70%, the event happens about 70% of the time. Accuracy and calibration are different: a model can be often right but overconfident. Reliability diagrams plot predicted against observed frequency; the Brier score, the mean squared error of probabilities, rewards both.

```python
import numpy as np
p = np.array([0.9, 0.7, 0.2, 0.6])   # predicted probability of rain
y = np.array([1,   1,   0,   0  ])   # what happened
brier = np.mean((p - y) ** 2)        # 0.125; lower is better
```

**Prediction is not explanation.** A model can predict well from patterns that do not reflect causes, and can fail when the world changes in ways that break those patterns.

?? If you will be judged by squared error, what single value should you predict?
- The most common outcome.
- The median outcome.
- *The mean of the possible outcomes.
- The largest outcome.
>> The mean minimises expected squared error.

## 5
**Prediction as the core of intelligence.** In neuroscience, predictive processing theories hold that the brain constantly predicts its own sensory input and learns from the errors (Rao and Ballard, 1999; Friston's free-energy principle). Language models make a strikingly similar bet: next-token prediction as the single training signal.

**The ideal predictor.** Solomonoff induction (1964) combines every computable hypothesis, weighted by simplicity, into a predictor that is provably near-optimal and also uncomputable. It is the theoretical limit that practical learners approximate.

**Scoring rules.** A proper scoring rule is minimised only by reporting your true beliefs, so it cannot be gamed by exaggerating (Gneiting and Raftery, 2007). Log loss and the Brier score are proper; accuracy is not.

**Do models know what they know?** Kadavath and colleagues (2022) found large language models are reasonably well calibrated on multiple-choice questions, and that preference training can make that calibration worse unless it is corrected.

**Does prediction produce understanding?** Li and colleagues (2023) trained a transformer only to predict legal moves in the board game Othello and found it formed an internal representation of the board that could be read and edited. Whether next-token prediction leads to rich world models in general is one of the central open questions in AI.

?? What did the Othello-GPT study find?
- The model memorised every game.
- *A model trained only to predict moves built an internal picture of the board.
- The model could not learn the rules.
- Prediction and understanding are unrelated.
>> Probing found board state encoded inside, and editing it changed the predicted moves.

@@ learning
say: Machine learning finds the rules from examples, instead of being given them.
mixup: "Learning" here does not mean understanding the way a person does. It means adjusting numbers until the examples are handled well.
fig: learn-loop
real: Google says Gmail blocks more than 99.9% of spam, phishing and malware. Nobody wrote a rule for every scam: the filters learn from billions of messages and from people pressing "Report spam", and keep learning as spammers change tactics.

## 1
Nobody ever gave you a definition of "dog". You saw lots of dogs. People pointed and said "dog". Your brain worked out the rest, and now you can recognise breeds you have never seen before.

**Machine learning** copies this idea. Instead of writing the rules, we show a computer thousands of examples with the right answers, and it works out its own rules.

It starts out guessing badly. Each time it is wrong, it adjusts itself a tiny bit. After enough examples, its guesses become good, even on new examples it has never seen.

?? How does machine learning differ from ordinary programming?
- It uses a faster computer.
- *The computer works out the rules from examples instead of being told them.
- It does not need any data.
- A person writes more rules.
>> Examples go in; rules come out.

## 2
**Machine learning** is getting a computer to improve at a task through experience, meaning examples, rather than through instructions written by a person.

You provide examples (photos labelled "cat" or "not cat") and a way to measure success. A learning algorithm adjusts a [[model]] until it gets most examples right. The finished model can then handle new cases.

It flips ordinary programming around: rules come *out* instead of going *in*. That makes it powerful exactly where hand-written [[rules]] fail, and it tends to improve as you give it more data.

It has costs too. It needs a lot of good examples. It can learn the wrong lesson from bad ones. And because it produces numbers rather than readable rules, it can be hard to explain why it gave a particular answer.

?? What does a learning system need to be given?
- A complete list of rules.
- *Examples, and a way to measure how well it is doing.
- A finished program.
- A dictionary definition of the task.
>> Examples supply the experience; the measure tells it which direction is "better".

## 3
**The loop at the heart of all machine learning:**

1. Start with a model that guesses badly, usually at random.
2. Show it an example.
3. Compare its guess with the right answer.
4. Adjust the model slightly so it would be a bit less wrong.
5. Repeat, thousands or millions of times.

The picture below shows that loop. Everything in the rest of this site, from fitting a straight line to training a chatbot, is a version of it.

**Example.** Learn to spot spam from 10,000 emails labelled by people. At first every word counts the same. After training, words like "winner" and "urgent" push the score toward spam, and your colleagues' names push it away. Nobody wrote those rules; they came out of the examples.

**Three families of learning:**

- **Supervised**: every example has the right answer. "This photo is a cat."
- **Unsupervised**: no answers; find structure, such as groups ([[clustering]]).
- **Reinforcement**: no answers, only rewards for good outcomes ([[reinforcement]]).

Language models use a clever fourth arrangement, **self-supervised** learning: the right answer is taken from the data itself. Hide the next word of a sentence; the real next word is the answer. No human labelling needed, which is why they can learn from so much text.

?? A model learns by predicting the next word of real sentences. What kind of learning is that?
- Reinforcement learning.
- Unsupervised clustering.
- *Self-supervised learning, because the answers come from the data itself.
- Hand-written rules.
>> The text supplies its own labels.

## 4
The standard formal setup:

- Examples $(x_i, y_i)$ are drawn from some unknown distribution $P$.
- A **hypothesis class** $\mathcal{H}$ is the set of functions the model can represent.
- A [[loss]] $\ell(h(x), y)$ scores each prediction.
- **Empirical risk minimisation**: choose $h \in \mathcal{H}$ that minimises the average loss on the training data,

$$\hat{h} = \arg\min_{h \in \mathcal{H}} \frac{1}{n}\sum_{i=1}^n \ell(h(x_i), y_i).$$

What we actually care about is the *true risk*, the expected loss on new data from $P$. The difference between the two is the **generalisation gap** ([[generalisation]]).

Three levers decide the outcome: the data (how much, how clean, how representative), the model class (what it can express), and the optimiser (how well it searches).

```python
from sklearn.linear_model import LogisticRegression
model = LogisticRegression().fit(X_train, y_train)   # learn from examples
model.score(X_test, y_test)                          # judge on unseen ones
```

?? What is the "generalisation gap"?
- The time between training and use.
- *The difference between a model's error on its training data and its error on new data.
- The number of missing labels.
- The gap between two layers of a network.
>> Training error is what you can see; true error is what you need.

## 5
**Defining learning.** Mitchell's textbook definition (1997), still the standard one, says a program learns when its performance on some class of tasks, as measured by some score, improves with experience.

**When is learning possible?** Valiant's PAC framework (1984, "probably approximately correct") asks how many examples are needed to find, with high probability, a hypothesis that is nearly as good as the best in its class. Vapnik and Chervonenkis (1971) measured the capacity of a hypothesis class (the VC dimension) and bounded the generalisation gap in terms of it. Classical theory says capacity must be limited relative to data.

**The modern puzzle.** Deep networks often have far more parameters than training examples and still generalise. Zhang and colleagues (2017) showed standard networks can perfectly fit images with *random* labels, so capacity alone cannot explain why they generalise on real labels. Explanations based on implicit regularisation by the optimiser, flat minima and compression are active areas of research.

**Learning without changing weights.** Brown and colleagues (2020) showed that GPT-3 could pick up new tasks from a few examples in its prompt, with no training at all. This *in-context learning* blurs the line between learning and using a model, and is still not fully understood.

?? What did Zhang and colleagues (2017) show by training networks on randomly labelled images?
- Networks cannot learn from images.
- *Standard networks can memorise random labels, so their size alone cannot explain why they generalise on real data.
- Random labels improve accuracy.
- Networks always generalise.
>> If capacity were the whole story, the same networks should not generalise on real labels.

@@ ai
say: AI is the goal; machine learning is the main method; deep learning and language models are today's frontier inside it.
mixup: AI is not the same thing as ChatGPT. Most AI in use today is narrow: one system, one task, such as fraud detection or route planning.
fig: ai-circles
real: In 2020, DeepMind's AlphaFold 2 predicted the 3D shapes of proteins with accuracy close to laboratory experiments in the CASP14 assessment, a problem biologists had worked on for fifty years. Demis Hassabis and John Jumper shared the 2024 Nobel Prize in Chemistry for the work.

## 1
"AI" is a big umbrella word for machines doing things that seem clever: playing chess, understanding speech, recognising faces, chatting.

Under that umbrella there is a smaller one: machines that **learn from examples**. That is machine learning.

Under that, a smaller one still: **deep learning**, which uses huge networks loosely inspired by the brain.

And under that: the chatbots everyone talks about, which learn from enormous amounts of text.

So ChatGPT is AI, but not all AI is like ChatGPT.

?? Which statement is right?
- All AI is a chatbot.
- *Chatbots are one kind of AI, inside the smaller group of machine learning.
- Machine learning contains all of AI.
- A chess program cannot be AI.
>> The circles nest: AI contains machine learning, which contains deep learning, which contains language models.

## 2
**Artificial intelligence** is the field that tries to make machines do tasks we associate with intelligence: perceiving, reasoning, using language, making decisions.

There are two broad approaches. One writes the knowledge in by hand, as [[rules]]; classic chess programs and expert systems work this way. The other has machines [[learning]] from data. Almost all progress since 2010 has come from the second.

Inside machine learning sits **deep learning**, which uses large neural networks ([[network]]). Inside that sit **generative models**, which create text, images and sound, including **language models** ([[language-model]]).

**Narrow AI** does one task well. Nearly all AI in use is narrow. **General intelligence**, often called AGI, would be flexible across tasks the way a person is. It is a goal, and people disagree on what exactly it means and how close we are.

People also disagree about what counts as AI at all. Once something works reliably, it often stops being called AI and becomes "just software". This is sometimes called the AI effect.

?? Which of these is "narrow AI"?
- *A system that only detects fraudulent card payments.
- A machine as flexible as a person across all tasks.
- Any robot.
- A science-fiction computer.
>> It does one specific job; that is what narrow means.

## 3
**A short history, and the lesson in it.**

| Year | What happened |
|---|---|
| 1950 | Alan Turing asks whether machines can think, and proposes the imitation game |
| 1956 | A summer workshop at Dartmouth names the field "artificial intelligence" |
| 1960s–80s | Rule-based systems; bursts of optimism, then funding collapses ("AI winters") |
| 1997 | IBM's Deep Blue beats world chess champion Garry Kasparov, mostly by search |
| 2012 | A deep neural network wins the ImageNet image contest by a wide margin |
| 2016 | DeepMind's AlphaGo beats Lee Sedol at Go |
| 2017 | The [[transformer]] design is published |
| 2022 | ChatGPT is released and reaches a mass audience within weeks |

The pattern across seventy years: methods that **learn from data and get better with more computing power** have repeatedly overtaken methods built on hand-written knowledge.

**What "AI" usually means in a product today:** a learned model at the centre, surrounded by a lot of ordinary software, data pipelines and human checks.

?? What was unusual about Deep Blue's win in 1997 compared with AlphaGo's in 2016?
- *Deep Blue relied mainly on fast search and hand-tuned evaluation; AlphaGo relied heavily on learned neural networks.
- Deep Blue used a language model.
- AlphaGo used no computing power.
- They used the same method.
>> The shift from search with hand-built knowledge to learning is the story of the field.

## 4
A working taxonomy for practitioners:

| Family | Typical task | Typical method |
|---|---|---|
| Prediction on tables | Credit risk, churn, demand | Gradient-boosted trees, linear models |
| Perception | Images, speech, documents | Deep networks ([[vision]]) |
| Generation | Text, code, images, audio | Language models, diffusion models |
| Decision-making | Games, robotics, control | Reinforcement learning, planning |
| Acting | Multi-step tasks with tools | Language-model [[agent|agents]] |

**Choosing an approach.**

- Rules are known and must be guaranteed → write rules.
- Structured tabular data → classical machine learning is often best and cheapest.
- Images, audio, language → deep learning.
- Knowledge work on your own documents → a language model with retrieval ([[rag]]).

**Capability is not reliability.** A model that scores highly on a public benchmark may still fail on your data, your users and your edge cases. Always measure on your own task ([[evals]]).

?? You need to predict loan defaults from a table of 40 numeric columns. What is usually the strongest first choice?
- A large language model.
- An image network.
- *A classical method such as gradient-boosted trees.
- Hand-written rules only.
>> On tabular data, tree ensembles remain very hard to beat and are cheap to run.

## 5
**What is intelligence?** Turing (1950) side-stepped the question with a behavioural test. Russell and Norvig's standard textbook frames AI as building *rational agents* that act to achieve the best expected outcome. Legg and Hutter (2007) proposed a formal measure: an agent's ability to achieve goals across all computable environments, weighted towards simpler ones. Chollet (2019), in *On the Measure of Intelligence*, argued that intelligence is the *efficiency* of acquiring new skills, not skill itself, and introduced the ARC benchmark of novel puzzles to test it.

**Levels of AGI.** Morris and colleagues at Google DeepMind (2023) proposed grading systems by both performance (from "emerging" to "superhuman") and generality, instead of treating AGI as a single line to cross.

**Live debates.**

- *Scaling*: will today's methods, given more data and compute, keep improving towards general capability, or are new ideas needed?
- *Understanding*: Bender and Koller (2020) argued that systems trained only on text form cannot learn meaning; others point to evidence of internal world models.
- *Measurement*: benchmarks saturate quickly and can leak into training data, so measuring progress honestly is itself a research problem.

Open: a definition of general intelligence precise enough to measure, and agreement on what evidence would show it.

?? How did Chollet (2019) define intelligence?
- As performance on a fixed set of tasks.
- *As the efficiency with which a system acquires new skills.
- As the ability to pass the Turing test.
- As the number of parameters in a model.
>> Skill can be bought with data; efficient skill acquisition cannot.

@@ model
say: A model is a function with adjustable numbers, shaped by examples, that turns inputs into predictions.
mixup: A model is not a database of its examples. It stores numbers shaped by the data, not the data itself, although very large models can memorise some passages.
real: In 2021 the property company Zillow shut down Zillow Offers, its business of buying homes using prices suggested by its models, after it overpaid for thousands of houses as the market shifted. It wrote down more than $300 million and cut about a quarter of its staff. A model is a simplification, and it was trusted beyond what it could know.

## 1
A model aeroplane is a small, simple version of a real one. It keeps what matters (the shape) and drops the rest (the engines, the seats).

An **AI model** is similar: a simplified machine that captures a pattern. Give it something, like a photo, and it gives back a guess, like "cat, 92% sure".

Training is like sculpting. You start with a shapeless lump that guesses at random, then shape it with thousands of examples until its guesses are good.

?? What does a trained model do?
- It stores every photo it was trained on.
- *It takes an input and gives back a prediction.
- It writes new rules for people to read.
- It only works on the examples it was trained on.
>> A model maps inputs to guesses, including inputs it has never seen.

## 2
A **model** is a mathematical [[function]] with adjustable settings, called [[parameters]], that turns inputs into predictions.

Before training, the settings are random and the guesses are poor. Training sets them using examples. Afterwards the model can be used on new inputs; using a trained model is called **inference**.

When people say they have "downloaded a model", what they mostly have is that list of settings, often billions of numbers, plus a description of how to combine them with an input.

Every model is a simplification. It is meant to be useful, not perfect. A weather model does not simulate every air molecule, and a language model does not know everything that is true.

?? What changes inside a model when it is trained?
- People rewrite its instructions.
- *Its adjustable numbers, the parameters.
- Its training data.
- The computer chip it runs on.
>> Training only ever changes the parameter values.

## 3
**The life of a model:**

1. **Choose a type.** A straight line, a decision tree, a neural network. This decides what patterns it *can* represent.
2. **Train.** Adjust the parameters on training examples.
3. **Evaluate.** Test it on examples held back during training ([[test-set]]).
4. **Deploy.** Use it to make predictions on new inputs.
5. **Monitor and retrain.** The world changes; models drift out of date.

**A tiny model.** Predict a house price from its size:

$$\text{price} = a \times \text{size} + b$$

This model has two parameters, $a$ and $b$. With $a = 2$ and $b = 50$ (prices in thousands), a 100 m² house is predicted at $2 \times 100 + 50 = 250$.

A large language model is the same idea with billions of parameters and a far more elaborate function.

**Training versus using.** Training is slow and expensive, done once or occasionally. Inference is fast and cheap per prediction, done millions of times.

?? With $a = 3$ and $b = 20$, what does the house model predict for 50 m²?
- 70
- 150
- *170
- 1,020
>> $3 \times 50 + 20 = 170$.

## 4
In engineering terms, a model is **architecture plus weights**.

- The **architecture** is the form of the function: which operations, in what order, with what shapes. It is code.
- The **weights** are the parameter values. They are data, saved in files (commonly the `safetensors` format) next to a configuration file describing the architecture.

```python
import numpy as np

class LinearModel:
    def __init__(self, n_features):
        self.w = np.random.randn(n_features) * 0.01   # parameters start small and random
        self.b = 0.0
    def predict(self, X):
        return X @ self.w + self.b                     # the architecture: one line of maths
```

**Parametric versus non-parametric.** A parametric model compresses what it learned into a fixed number of parameters. A non-parametric one, like *k*-nearest neighbours, keeps the training data and consults it at prediction time.

**Inductive bias.** The architecture decides which patterns are easy to learn. A linear model can only draw straight lines; an image network assumes nearby pixels matter together. Choosing an architecture is choosing assumptions.

**Capacity.** More parameters and a richer architecture can represent more complex patterns, with more risk of memorising noise ([[overfitting]]).

?? A model's file holds billions of numbers. What else do you need to use it?
- The original training data.
- *The architecture: code that says how to combine those numbers with an input.
- A list of hand-written rules.
- Nothing else.
>> Weights without the architecture are just a long list of numbers.

## 5
"All models are wrong, but some are useful," as the statistician George Box put it. Every model is a deliberate simplification, and the question is always whether it is useful for a purpose.

**Choosing among models.** Learning theory frames training as picking a function from a *hypothesis class*; Bayesian methods instead keep a distribution over many models and average their predictions. Ensembles, which combine several models, are a practical version of the same idea and remain among the most reliable ways to improve accuracy and calibration.

**Foundation models.** Bommasani and colleagues (2021) coined this term for large models trained on broad data and then adapted to many tasks. It changed the unit of work: organisations now adapt one model to many jobs instead of training one model per job.

**World models.** Do models build an internal picture of the world they predict? Ha and Schmidhuber (2018) trained agents inside a learned model of their environment. Probing studies of language models look for internal representations of space, time and game boards.

**Open questions.** What exactly a large model represents, and where (the goal of interpretability). And what counts as "the same model" after fine-tuning, merging and distillation, a question with practical stakes for safety testing and regulation.

?? What is a "foundation model"?
- A model trained only on legal documents.
- *A large model trained on broad data and then adapted to many different tasks.
- The first model ever built.
- A model with no parameters.
>> One broad model, many adaptations.
