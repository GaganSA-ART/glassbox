@@ eda
say: Before you model data, look at it: plot it, summarise it, and hunt for anything strange.
mixup: Summary numbers are not the same as looking. Very different datasets can share the same average, spread and correlation.
real: In 1973 the statistician Francis Anscombe published four small datasets with almost identical averages, spreads, correlation and best-fit line. Plotted, one is a clean line, one a curve, one a line with a single wild point, and one a vertical stack with one outlier. Anyone who only read the summary numbers would have treated all four the same, and been wrong three times.

## 1
Imagine someone hands you a notebook full of numbers about your town's weather and asks, "Will it rain tomorrow?"

You would not start guessing straight away. You would flip through first. Are there pages missing? Does any day say 90 degrees in winter? Is it usually wetter in some months?

That flipping through is **exploring data**. It is how you get to know the data before you trust it, and it often shows you the answer, or the problem, before any machine does.

?? You are given a spreadsheet of house prices. What should you do first?
- Train a model on it straight away.
- *Look through it: plot it, check for odd values and gaps.
- Delete any row that looks unusual.
- Count how many columns it has and stop.
>> Looking first shows you mistakes, gaps and patterns that decide everything you do next.

## 2
**Exploratory data analysis**, usually shortened to EDA, means looking at [[data]] carefully before building anything with it.

It has three parts:

- **Summaries**: how many rows, the average and spread of each column, the most common values.
- **Pictures**: histograms show how one column is distributed; scatter plots show how two columns move together.
- **Suspicion**: impossible values, gaps, duplicates, and anything that looks too good.

EDA is where you find the [[pattern|patterns]] worth modelling and the problems that would quietly ruin a model: [[missing-values]], [[outliers]], mixed units, and columns that give away the answer. It is not a box to tick. Experienced practitioners come back to it again and again.

?? Why can summary numbers alone mislead you?
- They are always calculated wrongly.
- *Very different data can share the same averages and spreads; only a picture shows the difference.
- They take too long to compute.
- Computers cannot calculate averages.
>> Anscombe's four datasets share their summary numbers but look completely different when plotted.

## 3
**A routine that works for almost any table:**

1. **Shape**: how many rows and columns? Is that what you expected?
2. **Types**: is each column a number, a category, a date, or text? Is "price" stored as text with currency symbols?
3. **Ranges**: minimum and maximum of every number. An age of 212 or a negative house size is a red flag.
4. **Gaps**: how many values are missing in each column, and is there a pattern to which ones?
5. **One column at a time**: a histogram of each number, a count of each category.
6. **Two at a time**: a scatter plot of each feature against the thing you want to predict.

**What the pictures tell you.** A histogram with a long tail to the right (incomes, house prices) suggests working with logarithms. Two bumps suggests two different groups mixed together. A scatter plot that curves warns you a straight [[line]] will not fit.

**The question to keep asking:** how was this data collected, and what does that leave out?

?? A histogram of customer ages shows a tall spike at exactly 0. What is the most likely explanation?
- Many babies are customers.
- *Missing ages were recorded as 0.
- The histogram is drawn wrongly.
- Ages cannot be plotted.
>> Placeholder values like 0, −1 or 999 for "unknown" are one of the most common things EDA uncovers.

## 4
A first pass in code:

```python
import pandas as pd
df = pd.read_csv("houses.csv")
df.shape                      # rows, columns
df.dtypes                     # what pandas thinks each column is
df.describe(include="all")    # ranges, counts, most common values
df.isna().mean().sort_values(ascending=False)   # share missing per column
df["price"].hist(bins=50)     # one variable
df.plot.scatter("size", "price", alpha=0.3)     # two variables
df.corr(numeric_only=True)["price"].sort_values()
```

**What to look for, as an engineer:**

- **Skew**: heavy right tails often behave better after a log transform.
- **Leakage**: a feature with suspiciously high correlation to the target may be computed from it ([[features]]).
- **Duplicates and near-duplicates**, which inflate test scores if they straddle the split.
- **Time**: plot the target over time; trends and breaks mean random splits will flatter the model.
- **Groups**: break results down by region, product or customer type. Simpson's paradox can reverse a trend inside groups ([[pattern]]).

Keep EDA on the **training split only** once you have one. Looking at the test set and then making choices is a slow form of cheating ([[test-set]]).

?? Why should exploratory analysis be done on the training data rather than the full dataset once you have split it?
- The test data is too small to plot.
- *Choices informed by the test data leak information into the model and make the final score over-optimistic.
- Pandas cannot read test data.
- It is faster.
>> Every decision shaped by the test set weakens it as an honest measure of performance.

## 5
**Origins.** John Tukey's *Exploratory Data Analysis* (1977) argued that looking at data deserves as much rigour as testing hypotheses about it, and gave us the box plot and the stem-and-leaf plot. Anscombe's quartet (1973) became the standard warning against trusting summaries alone; Matejka and Fitzmaurice's *Datasaurus Dozen* (2017) generated many more datasets with identical statistics, including one shaped like a dinosaur.

**The garden of forking paths.** Gelman and Loken (2013) pointed out that flexible exploration followed by formal testing on the same data inflates false discoveries even without deliberate fishing, because every analytical choice is a fork. This is the statistical reason held-out data matters.

**At modern scale.** For datasets with billions of rows, EDA shifts to sampling, sketches (approximate counts and quantiles with small memory) and automated data profiling. For unstructured data, it means reading samples by hand and clustering embeddings to see what kinds of examples exist; many teams training language models report that reading raw data uncovered problems no automated metric caught.

Open: automating the judgement in EDA, deciding what is surprising and worth a human's attention, remains largely unsolved.

?? What problem do Gelman and Loken call "the garden of forking paths"?
- Data stored in too many files.
- *Many analysis choices made after seeing the data inflate apparent findings, even without deliberate cheating.
- Decision trees with too many branches.
- Plotting too many charts.
>> Each data-dependent choice is a fork, and the reported result is the luckiest path.

@@ files
say: A file is information kept on a disk under a name, so it survives after the program stops.
mixup: A file's name and extension are labels, not its contents. Renaming photo.jpg to photo.txt does not turn the picture into text.
real: A trained AI model is ultimately a file. Meta's Llama 3 8B model, saved in 16-bit numbers, is roughly 16 GB on disk; downloading "an AI" mostly means downloading one or a few very large files of numbers.

## 1
When you switch off a computer, everything it was working on in its fast memory disappears. Anything you want to keep has to be written somewhere that lasts: a disk.

A **file** is a named box on that disk. Your photo, your essay and your music each live in one. Close the program, switch off, come back tomorrow, and the file is still there.

AI needs files too: the examples it learns from, and the model it produces, are all stored as files.

?? Why do we need files at all?
- To make the computer faster.
- *So information survives after a program stops or the power goes off.
- So the screen can show pictures.
- Files are only for printing.
>> Fast memory forgets when the power goes; files on disk remember.

## 2
A **file** is a named sequence of [[bits|bytes]] stored on a disk, an SSD or a cloud storage service. Folders (directories) organise files into a tree, and a **path** like `data/houses.csv` says where a file lives.

The bytes mean nothing until a program interprets them in an agreed **format**: plain text, a CSV table, a JPEG image, a model's weights. The extension at the end of the name (`.csv`, `.jpg`) is a hint about the format, not a guarantee.

For AI work, three kinds of file matter most:

- **Data files**, such as [[tables]] of examples, images or text.
- **Code files**, the programs that train and use models.
- **Model files**, which hold the learned [[parameters]] ([[save-load]]).

?? What does a file's extension, like ".csv", tell you?
- It guarantees the contents are a CSV table.
- *It hints at the format the contents are meant to follow.
- It is the size of the file.
- It encrypts the file.
>> The extension is a convention; the bytes inside decide what the file really is.

## 3
**Two ways to store the same table.** Suppose 1 million rows of house data:

| Format | Roughly | Pros | Cons |
|---|---|---|---|
| CSV (text) | 60 MB | Readable, opens anywhere | Slow to read, loses types, bulky |
| Parquet (binary, by column) | 10 MB | Fast, compressed, keeps types | Needs a library to read |

**Reading speed depends on where the file sits** ([[memory-hierarchy]]). An SSD reads gigabytes per second; a network drive or cloud bucket can be far slower, which is why training jobs often copy data close to the machine first.

**Paths are a classic source of bugs.** `C:\Users\Asha\data.csv` works on one laptop and nowhere else. Projects use paths *relative* to the project folder so the code runs on any machine.

**File size limits are real.** Older formats and tools have hard ceilings, such as a maximum number of rows, and silently cutting data at a ceiling is a famous way to lose information.

?? Why do projects prefer paths like `data/houses.csv` over `C:\Users\Asha\Desktop\houses.csv`?
- They are shorter to type.
- *Relative paths work on any machine that has the project folder; absolute paths only work on one.
- Windows cannot read absolute paths.
- They make files smaller.
>> Code that only runs on its author's laptop cannot be shared or reproduced.

## 4
**What engineers need to know about files in AI systems:**

- **Text versus binary.** Text formats (CSV, JSON) are portable but lose type information and are slow to parse. Binary formats (Parquet, Arrow, NumPy `.npy`, `safetensors`) are compact and fast.
- **Columnar storage.** Parquet stores each column together, so reading 3 columns out of 300 touches only those bytes, and similar values compress well.
- **Memory mapping.** Large model and data files are often *memory-mapped*: the operating system loads pages only when they are touched, so a 30 GB file can be "opened" instantly.
- **Object storage.** In the cloud, files usually live in buckets (Amazon S3 and similar) accessed over the network, with different speed and consistency guarantees from a local disk.
- **Integrity.** Store a checksum (a hash) next to important files so corruption or tampering can be detected ([[crypto]]).

```python
import numpy as np, hashlib
a = np.random.rand(1_000_000).astype("float32")
np.save("weights.npy", a)                      # 4 MB binary
m = np.load("weights.npy", mmap_mode="r")      # opens instantly, reads lazily
hashlib.sha256(open("weights.npy","rb").read()).hexdigest()[:16]
```

?? Why is memory mapping useful for very large model files?
- It compresses the file.
- *The operating system loads only the parts that are actually used, so huge files open quickly and share memory.
- It converts the file to text.
- It makes the file read-only forever.
>> Pages are loaded on demand rather than copying the whole file into memory first.

## 5
**Storage is now a first-class constraint in AI.** Training data for frontier language models runs to tens of terabytes of text after filtering, and multimodal datasets to petabytes. Checkpoints of large models, which include optimiser state, can each be several terabytes; writing them quickly without stalling thousands of GPUs is an engineering problem in its own right, addressed by asynchronous and sharded checkpointing.

**Formats as security boundaries.** Python's `pickle` format can execute arbitrary code when loaded, which made sharing models a security risk; the `safetensors` format, introduced by Hugging Face, stores only tensors and metadata so loading cannot run code. Model files have become part of the software supply chain ([[supply-chain]]).

**Data loading as a bottleneck.** As accelerators get faster, keeping them fed with data from storage is often the limit, which drives work on streaming formats, sharding ([[sharding]]) and caching layers.

Open: content-addressed, verifiable storage for datasets and models, so that anyone can prove exactly which bytes trained which model.

?? Why did the community move from pickle files to formats like safetensors for sharing model weights?
- Pickle files are larger.
- *Loading a pickle can execute arbitrary code, so a shared model could carry malware.
- Pickle cannot store numbers.
- Safetensors trains models faster.
>> A format that only holds data removes a whole class of attack.

@@ tables
say: Most small datasets are tables: one row per example, one column per property, often saved as a CSV file.
mixup: A spreadsheet is a tool for people to edit and calculate; a CSV file is just the data. Spreadsheets can silently change data as they open it.
real: In October 2020, Public Health England failed to report almost 16,000 positive COVID-19 cases because test results were being collected in an old Excel file format with a limit of about 65,000 rows; once a file was full, extra rows were simply cut off. Contact tracing for those cases was delayed by days.

## 1
Think of a class register. Each row is one pupil. Each column is one thing about them: name, age, house, test score.

That is a **table**, and it is the simplest way to keep [[data]] tidy. A computer can read across a row to learn about one pupil, or down a column to compare everyone's scores.

When a table is saved as a plain file with commas between the values, it is called a **CSV** file: comma-separated values.

?? In a table of pupils, what is one row?
- One property of every pupil.
- *Everything recorded about one pupil.
- The average score.
- The title of the table.
>> Rows are examples; columns are properties.

## 2
A **table** organises data into **rows** (one per example) and **columns** (one per property). This is the shape almost every machine learning tool expects for structured data.

A **CSV file** stores a table as plain text: one line per row, values separated by commas, usually with a header line naming the columns.

```
size,rooms,distance,price
70,2,8,210
120,4,12,330
```

Tables are easy to share and inspect, which is why they are where most people start. They have weaknesses too: CSV has no idea whether "07" is a number or a code, dates come in many formats, and a comma inside a value needs quoting. When a spreadsheet opens a CSV it may "helpfully" convert values, and those conversions can quietly corrupt data ([[cleaning]]).

?? Why can opening a CSV file in a spreadsheet be risky?
- Spreadsheets cannot open CSV files.
- *Spreadsheets may automatically convert values, such as turning codes into dates, and save the change.
- CSV files are encrypted.
- It deletes the header row.
>> Automatic conversion is convenient for people and dangerous for data.

## 3
**Tidy tables.** Hadley Wickham's rules for "tidy data" make tables easy to analyse:

1. Each variable is a column.
2. Each observation is a row.
3. Each kind of observation has its own table.

**An untidy table and its tidy version:**

| shop | Jan sales | Feb sales |
|---|---|---|
| North | 100 | 120 |

becomes

| shop | month | sales |
|---|---|---|
| North | Jan | 100 |
| North | Feb | 120 |

The second form lets you filter, group and plot by month without rewriting anything.

**Joining tables.** Real data is spread across tables: customers in one, transactions in another. A *join* lines them up on a shared key, such as customer ID. Joins are powerful and error-prone: a key that is not unique silently multiplies rows.

?? You join a table of 1,000 customers to a table of addresses and get 1,400 rows. What probably happened?
- The join failed.
- *Some customers have more than one address, so their rows were duplicated.
- 400 customers were created.
- CSV files add rows automatically.
>> One-to-many keys multiply rows; always check row counts after a join.

## 4
In code, tables are **data frames**:

```python
import pandas as pd
df = pd.read_csv("houses.csv", dtype={"postcode": "string"}, parse_dates=["sold_on"])
df.info()                                   # columns, types, non-null counts
sales = pd.read_csv("sales.csv")
merged = df.merge(sales, on="house_id", how="left", validate="one_to_many")
assert len(merged) >= len(df)
```

**Practical rules:**

- **Declare types on read.** Codes such as postcodes, account numbers and gene names should be strings; let nothing guess.
- **Validate joins.** `validate="one_to_one"` makes pandas raise an error instead of silently duplicating rows.
- **Parse dates explicitly**, with time zones, and store them in ISO format (`2026-11-28`).
- **Know the limits of tools.** Spreadsheets cap the number of rows (about 1 million in modern Excel, about 65,000 in the old format); pandas holds everything in memory; beyond that use columnar files and engines built for scale ([[distributed-data]]).

?? Why read a column of account numbers as text rather than numbers?
- Text is faster.
- *As numbers, leading zeros vanish and long values may be rounded, corrupting the identifiers.
- Account numbers cannot be stored.
- Pandas requires it.
>> Identifiers are labels, not quantities; arithmetic on them is meaningless and conversion damages them.

## 5
**The relational model.** Codd's 1970 paper introduced the idea of data as relations (tables) queried by a declarative language, the foundation of SQL databases ([[databases]], [[sql]]). Tidy data (Wickham, 2014) restates normalisation for analysts.

**Tables are still where machine learning is hardest for deep learning.** On medium-sized tabular datasets, tree ensembles such as gradient-boosted trees have repeatedly matched or beaten deep networks (Grinsztajn and colleagues, 2022, *Why do tree-based models still outperform deep learning on tabular data?*). Reasons proposed include irregular target functions and uninformative features, to which trees are more robust.

**Foundation models for tables.** TabPFN (Hollmann and colleagues, 2023; extended in 2025) is a transformer pretrained on millions of synthetic tables that predicts on a new small table in a single forward pass, without training on it, an example of in-context learning applied to rows and columns.

Open: whether one pretrained model can handle tables of any size and meaning as well as specialised models do, which matters because most of the world's business data is tabular.

?? On medium-sized tabular datasets, what has research repeatedly found?
- Deep networks always win.
- *Tree ensembles such as gradient boosting often match or beat deep learning.
- Tables cannot be used for machine learning.
- Linear models always win.
>> Tabular data remains the area where classical methods hold their ground.

@@ cleaning
say: Cleaning means fixing the mistakes, gaps, duplicates and mixed units in data before a model learns them.
mixup: Cleaning is not making data look nicer or removing awkward rows to improve scores. Deleting inconvenient data is a way to fool yourself.
real: NASA lost the Mars Climate Orbiter in 1999 because one team's software produced thrust figures in pound-force seconds while the navigation software expected newton-seconds. The numbers looked perfectly reasonable; only their units were wrong. A $125 million spacecraft entered the Martian atmosphere far too low and was destroyed.

## 1
Imagine copying a recipe that someone scribbled down in a hurry. One line says "2 cups of sugar", another says "200g of sugar", one ingredient is smudged, and the eggs are listed twice.

Before you bake, you would tidy that up: pick one unit, fix the smudge, remove the repeat.

That is **cleaning data**. A computer learning from messy data will learn the mess, so the tidying has to happen first.

?? A list of heights mixes centimetres and inches. What should you do before learning from it?
- Nothing; the computer will work it out.
- *Convert everything to one unit.
- Delete all the heights.
- Add the two kinds together.
>> Mixed units make the same height look like two very different numbers.

## 2
**Data cleaning** is finding and fixing problems in [[data]] so it describes the world accurately:

- **Wrong values**: typos, impossible numbers, values in the wrong column.
- **Inconsistent values**: "UK", "U.K." and "United Kingdom"; mixed units; dates in different formats.
- **Duplicates**: the same record entered twice.
- **Gaps**: [[missing-values]].
- **Odd values**: [[outliers]], which may be errors or the most important rows you have.

Cleaning matters because a [[model]] cannot tell a mistake from a fact. Practitioners often say most of the work in a real project is data preparation, and they are not joking.

Good cleaning is **recorded**: every change is written as code, not done by hand, so it can be repeated on new data and checked by others ([[reproducible]]).

?? Why should cleaning be done in code rather than by editing the file by hand?
- Code is always faster.
- *Code can be rerun on new data and reviewed, so the same fixes are applied consistently and visibly.
- Hand edits are illegal.
- Files cannot be edited by hand.
>> Hand fixes vanish the next time fresh data arrives, and nobody can see what was changed.

## 3
**A worked example.** A table of shop sales:

| shop | country | date | revenue |
|---|---|---|---|
| North | UK | 03/04/2025 | 1,200 |
| North | U.K. | 2025-03-04 | 1200 |
| South | United Kingdom | 05/04/2025 | -50 |
| East | uk | 06/04/2025 | |

Problems found:

1. Country written four ways → map all to "UK".
2. Dates in two formats, and is 03/04 the 3rd of April or March the 4th? → agree a convention with whoever supplied the data, then store as ISO dates.
3. Revenue stored as text with commas → strip and convert to numbers.
4. The first two rows are the same sale → remove the duplicate.
5. A negative revenue → a refund, or an error? Ask, do not guess.
6. A missing revenue → see [[missing-values]].

Notice that several fixes needed a question to a person. Cleaning is detective work, not just tidying.

?? A sales row shows revenue of −50. What is the best response?
- Delete it.
- Change it to 50.
- *Find out whether it is a refund or an error before deciding.
- Leave it and say nothing.
>> The right fix depends on what the value means, which only the data's source can tell you.

## 4
```python
import pandas as pd
df = pd.read_csv("sales.csv", dtype=str)
df["country"] = (df["country"].str.upper().str.replace(".", "", regex=False)
                   .replace({"UNITED KINGDOM": "UK"}))
df["date"] = pd.to_datetime(df["date"], dayfirst=True, format="mixed")
df["revenue"] = pd.to_numeric(df["revenue"].str.replace(",", ""), errors="coerce")
df = df.drop_duplicates(subset=["shop", "date", "revenue"])
assert df["country"].isin({"UK", "FR", "DE"}).all(), "unexpected country"
```

**Principles engineers follow:**

- **Never overwrite raw data.** Keep the original and write cleaned data alongside it.
- **Make assumptions executable.** Assertions such as "every country is known" turn silent errors into loud failures ([[data-quality]]).
- **Clean the same way in training and in production.** Cleaning logic duplicated in two places drifts apart ([[train-serve-skew]]).
- **Beware tools that edit for you.** Spreadsheets convert some gene symbols and product codes into dates on opening.
- **Log what you removed** and how much; if cleaning drops 30% of rows, that is a finding, not a detail.

?? Why keep the raw data untouched and write cleaned data separately?
- Raw data is smaller.
- *So mistakes in cleaning can be found and redone, and the original evidence is never lost.
- Cleaned data cannot be saved over raw data.
- It is required by Python.
>> Cleaning code has bugs too; the raw data is your only way back.

## 5
**The scale of the problem.** Ziemann and colleagues (2016) found that roughly a fifth of published genomics papers with gene lists in Excel supplements contained gene names corrupted into dates (SEPT2 became 2-Sep). The problem was so persistent that in 2020 the HUGO Gene Nomenclature Committee renamed some human genes to avoid it.

**Cleaning at web scale.** For language-model pretraining, "cleaning" means pipelines of heuristics and learned classifiers over billions of documents: language identification, deduplication, removal of boilerplate, quality and toxicity filtering ([[data-filtering]]). Ablations such as those behind FineWeb (Penedo and colleagues, 2024) show that cleaning choices change downstream model quality measurably at equal compute.

**Learning despite dirt.** A parallel research line asks how to learn well from imperfect data: confident learning to find label errors (Northcutt and colleagues, 2021), robust losses, and weak supervision.

Open: principled ways to decide what to fix, what to drop and what to keep, since aggressive cleaning can remove the rare, real cases a model most needs to see.

?? Why did a gene-naming committee rename some human genes in 2020?
- To shorten them.
- *Because spreadsheets kept converting their names into dates, corrupting scientific data.
- Because they were discovered to be wrong.
- To match a new database.
>> When a tool's behaviour cannot be changed, sometimes the data has to be.

@@ missing-values
say: Missing values are gaps in the data; how you fill or flag them depends on why they are missing.
mixup: Missing is not the same as zero. An unknown income is not an income of nothing.
real: During the Second World War, analysts studied bullet holes in bombers returning from missions and proposed armouring the most damaged areas. The statistician Abraham Wald pointed out that the data was missing every plane that did not come back, and those were the ones hit in the places that showed no holes. Armour was needed where the survivors were undamaged.

## 1
You are collecting pupils' heights, but three pupils were absent on measuring day. Their boxes are empty.

You could leave them out, guess using the class average, or write "absent". Each choice changes your results a little.

Now imagine the absent pupils were all from the basketball team. Leaving them out would make the class look shorter than it is. Why data is missing matters as much as how much is missing.

?? Three pupils' heights are missing, and they were all from the basketball team. What happens if you just ignore them?
- Nothing changes.
- *The class looks shorter than it really is.
- The class looks taller than it really is.
- The average becomes exact.
>> When the missing values are different from the rest, ignoring them biases the result.

## 2
**Missing values** are entries in a dataset with no value recorded. They come from skipped questions, broken sensors, systems that did not record something, or data that did not exist yet.

There are three standard ways to handle them:

- **Drop** rows or columns with missing values. Simple, but throws away information and can bias the data.
- **Fill in** (impute) a value, such as the average, the most common value, or a prediction from other columns.
- **Flag** the gap with an extra column saying "this was missing", which lets a [[model]] learn whether missingness itself means something.

The right choice depends on *why* the values are missing. If people with high incomes are more likely to skip the income question, filling in the average makes every skipper look ordinary and hides a real pattern.

?? Why add an "income was missing" column alongside filled-in values?
- To make the table look complete.
- *Because the fact that a value was missing can itself carry information the model can use.
- Models cannot read empty cells.
- It halves the data size.
>> Missingness is often a signal: skipping a question can say something about the person.

## 3
Statisticians name three kinds of missingness (Rubin, 1976):

| Kind | Meaning | Example | Safe to drop? |
|---|---|---|---|
| Completely at random | Unrelated to anything | A sensor drops random readings | Mostly yes |
| At random | Explained by other recorded columns | Older customers skip the email field | With care |
| Not at random | Depends on the missing value itself | High earners skip the income question | No |

**A worked example.** Ten applicants' incomes, two missing: 30, 35, 40, 42, 45, 50, 55, 60, ?, ?. Average of the known eight: 44.6. If the two missing are high earners (say 150 and 200), the true average is 70.7. Filling with 44.6 would understate it badly.

**Better imputation** uses relationships: predict a missing income from job title, postcode and age. Even then, flag the imputed values so the uncertainty is not hidden.

?? Customers who earn the most are the most likely to leave the income field blank. What kind of missingness is this?
- Completely at random.
- At random.
- *Not at random.
- Not missing.
>> The chance of being missing depends on the very value that is missing.

## 4
```python
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.ensemble import HistGradientBoostingRegressor

df.isna().mean()                                  # share missing per column
df["income_missing"] = df["income"].isna()        # keep the signal
imp = SimpleImputer(strategy="median", add_indicator=True)
model = make_pipeline(imp, HistGradientBoostingRegressor())
model.fit(X_train, y_train)                       # imputer learns medians from training data only
```

**Practitioner rules:**

- **Fit imputers on training data only**, then apply the same values to validation, test and production; otherwise test information leaks in ([[leakage]]).
- **Some models handle gaps natively.** Gradient-boosted trees can learn which branch missing values should follow.
- **Watch for disguised missingness**: 0, −1, 999, "N/A", empty strings and the date 1900-01-01.
- **Monitor missingness in production.** A sudden rise usually means an upstream system broke ([[data-quality]]).

?? Why fit the imputer on the training data only?
- It runs faster.
- *Using statistics from the test data would leak information and make the test score over-optimistic.
- The test data has no missing values.
- Imputers cannot read test data.
>> Every learned value, even a median, is part of the model.

## 5
**Theory.** Rubin's 1976 framework (missing completely at random, at random, not at random) determines which analyses remain valid. Under "at random", likelihood-based methods and multiple imputation (Rubin, 1987), which fills each gap several times with plausible draws and combines results, give unbiased estimates with honest uncertainty. "Not at random" generally cannot be fixed from the data alone; it needs assumptions or extra information.

**Survivorship bias** is the most famous case of missing-not-at-random: Wald's wartime analysis of returning aircraft, written up later by Mangel and Samaniego (1984).

**In modern machine learning**, missingness interacts with distribution shift: if the process that creates gaps changes after deployment, a model that learned "missing means low risk" fails silently. Research on learning with missing data (for example Le Morvan and colleagues, 2021) shows imputation-then-regression can be suboptimal and that models given the missingness pattern directly can do better.

Open: detecting missing-not-at-random from data alone, and handling missing modalities in multimodal models, such as a record with text but no image.

?? What does multiple imputation do?
- Deletes rows with gaps several times.
- *Fills each gap several times with plausible values and combines the results, so uncertainty is reflected.
- Uses many models to predict the target.
- Imputes only the test set.
>> One filled-in value pretends to certainty; several show how much the gap matters.

@@ outliers
say: Outliers are values far from the rest: mistakes to fix, or the most interesting rows you have.
mixup: An outlier is not automatically an error. In fraud, disease or engineering failures, the outliers are exactly what you are looking for.
real: In card payments, the transactions that look least like a customer's usual behaviour, an unusual country, amount or time, are the ones most likely to be fraud. Banks' fraud systems are built to find exactly the outliers that a careless cleaning step would delete.

## 1
Your class's test scores are 60, 65, 70, 72, 68, and 3.

That 3 stands out. Maybe someone forgot to write a digit and it was 73. Maybe the pupil was ill. Maybe it is real.

A value that sits far away from all the others is called an **outlier**. Spotting outliers is easy; deciding what they mean is the real job.

?? A list of ages contains 34, 29, 41, 38 and 340. What is most likely?
- Someone is 340 years old.
- *It is a typing mistake, probably 34.
- All the other ages are wrong.
- Ages cannot be compared.
>> An impossible value is almost certainly an error; the question is how to correct it.

## 2
An **outlier** is a data point that is very different from the rest. There are two quite different kinds:

- **Errors**: typos, unit mix-ups, sensor glitches. These should be fixed or removed ([[cleaning]]).
- **Real extremes**: a billionaire in an income survey, a record heatwave, a fraudulent transaction. These are true, and often important.

Outliers matter because some methods are very sensitive to them. A single huge value can drag an average, or pull a fitted [[line]] towards it, because squared errors punish distance heavily ([[mse]]).

The decision is never automatic. The right question is: *what process produced this value, and do I want my model to handle cases like it?*

?? Why can one extreme value distort a fitted line so much?
- Lines cannot handle large numbers.
- *Squared errors make a far-away point count enormously, so the line bends towards it.
- Outliers are always deleted first.
- Computers round large values.
>> Squaring a big gap makes it dominate the total loss.

## 3
**Two quick ways to flag outliers in one column:**

- **The z-score**: how many standard deviations a value is from the mean. Beyond about 3 is unusual for bell-shaped data. But the mean and standard deviation are themselves pulled by outliers.
- **The IQR rule**: take the middle half of the data (between the 25th and 75th percentiles, a range called the IQR). Values more than 1.5 × IQR beyond those edges are flagged. This is what box plots show, and it resists being fooled.

**A worked example.** Monthly spend: 20, 22, 25, 26, 28, 30, 31, 33, 35, 400.
Median 29. 25th percentile ≈ 25.25, 75th ≈ 32.5, IQR ≈ 7.25. Upper fence ≈ 32.5 + 10.9 = 43.4. So 400 is flagged.

**What next?** If 400 is a data-entry error, fix it. If it is a real big spender, keep it, and consider a robust method, such as the median instead of the mean, or a loss that does not square errors.

?? Why is the IQR rule often preferred to the z-score for flagging outliers?
- It is newer.
- *It uses percentiles, which outliers barely move, whereas the mean and standard deviation are pulled by them.
- It flags more values.
- It only works on small datasets.
>> A detector should not be corrupted by the very thing it is trying to detect.

## 4
```python
import numpy as np, pandas as pd
x = pd.Series([20, 22, 25, 26, 28, 30, 31, 33, 35, 400])
q1, q3 = x.quantile([.25, .75]); iqr = q3 - q1
flag = (x < q1 - 1.5*iqr) | (x > q3 + 1.5*iqr)

from sklearn.linear_model import HuberRegressor   # robust to outliers
from sklearn.ensemble import IsolationForest       # multivariate outlier detection
iso = IsolationForest(contamination=0.01, random_state=0).fit(X_train)
scores = iso.decision_function(X_new)              # lower = more unusual
```

**Engineering choices:**

- **Univariate rules miss multivariate outliers.** A height of 2 m and a weight of 45 kg are each normal; together they are strange. Use methods that look at all features at once, such as isolation forests or distances in feature space ([[anomaly]]).
- **Robust losses** (Huber, absolute error) let a model fit the bulk of the data without being dragged by extremes.
- **Clip or log-transform** heavy-tailed features instead of deleting rows.
- **Never remove outliers from the test set** to improve scores; production will contain them.

?? A customer's height and weight are each within normal ranges, but the combination is very unusual. Which approach catches it?
- A z-score on height.
- The IQR rule on weight.
- *A multivariate method that looks at features together, such as an isolation forest.
- Deleting the tallest customers.
>> Some outliers only appear when features are considered jointly.

## 5
**Robust statistics** (Huber, 1964; Hampel and colleagues, 1986) studies estimators that stay accurate when some data is wrong. The **breakdown point** of an estimator is the fraction of arbitrarily bad points it can take before giving nonsense: 0% for the mean, 50% for the median.

**Outliers as signal.** Anomaly detection turns outliers into the target: fraud, intrusion detection, equipment failure and rare diseases. Isolation Forest (Liu, Ting and Zhou, 2008) isolates anomalies with random splits, since rare points need fewer splits to separate.

**Out-of-distribution inputs in deep learning.** A network shown an input unlike anything in training often still gives a confident answer. Detecting such inputs (Hendrycks and Gimpel, 2017, as a baseline) remains a live research problem with direct safety implications ([[uncertainty]]).

**Heavy tails are not outliers.** In finance, insurance and web traffic, extreme values are part of the distribution's shape; treating them as errors underestimates risk, a lesson associated with Mandelbrot's work on markets and popularised by Taleb.

Open: reliable out-of-distribution detection for large models, where "unusual" is defined in a learned, high-dimensional representation.

?? What is the breakdown point of the median?
- 0%
- 10%
- *50%
- 100%
>> Up to half the data can be arbitrarily corrupted before the median can be pushed anywhere.

@@ feature-scaling
say: Putting features on a comparable scale stops a feature measured in large units from drowning out the others.
mixup: Scaling does not change what the data says, only the units it is written in. It does not remove outliers or fix bad data.
real: A credit model that compares customers by distance, using income in dirhams (tens of thousands) and number of credit cards (one to five), would effectively ignore the number of cards: a difference of 1,000 dirhams of income swamps any difference in cards. Scaling both to similar ranges lets each feature count.

## 1
Suppose you compare two friends by height in millimetres and age in years. One is 1,500 mm and 12 years; the other 1,520 mm and 40 years.

Just adding up the differences, 20 for height and 28 for age, makes them look similar, even though one is a child and one an adult. And if you had used height in micrometres instead, height would swamp age completely.

**Scaling** puts every feature on a similar measuring stick so that the units we happened to pick do not decide which one matters.

?? Why can comparing people by height in millimetres and age in years be misleading?
- Height cannot be measured in millimetres.
- *The size of the numbers depends on the units chosen, so one feature can drown out the other.
- Age is not a feature.
- Millimetres are always wrong.
>> Raw units are arbitrary; scaling removes their accidental influence.

## 2
**Feature scaling** transforms each numeric [[features|feature]] so they have comparable ranges. The two most common forms:

- **Standardisation**: subtract the column's [[average]] and divide by its spread (standard deviation). Values end up centred on 0, mostly between −3 and 3.
- **Min–max scaling**: squash each column into the range 0 to 1.

It matters for methods that compare distances, such as [[neighbours|nearest neighbours]] and [[clustering]], and for methods trained by [[gradient-descent]], which takes much longer to find good [[parameters]] when features have wildly different scales.

It barely matters for decision trees, which split on one feature at a time and only care about order.

The scaling numbers (each column's average and spread) must be learned from the training data and reused unchanged everywhere else.

?? Which kind of model is least affected by feature scaling?
- Nearest neighbours.
- A model trained by gradient descent.
- *A decision tree.
- Clustering by distance.
>> Trees split on thresholds of one feature at a time, so units do not matter.

## 3
**Standardising by hand.** House sizes (m²): 50, 70, 90, 110, 130. Average 90, standard deviation ≈ 28.3.

| Size | Standardised |
|---|---|
| 50 | (50 − 90) / 28.3 ≈ −1.41 |
| 90 | 0 |
| 130 | +1.41 |

Do the same for number of rooms (1 to 5) and both features now live on the same scale.

**Why gradient descent cares.** With one feature in thousands and another in single digits, the [[loss]] surface becomes a long, narrow valley. Steps big enough to make progress along the shallow direction overshoot across the steep one, so training zigzags. Scaling makes the valley rounder and lets the steps head straight down ([[learning-rate]]).

**Heavy tails.** For incomes or prices, take a logarithm first, then standardise; otherwise a few huge values squeeze everyone else into a narrow band.

?? A house of 70 m² in the example above standardises to roughly what?
- 0
- *−0.71
- +0.71
- −20
>> (70 − 90) / 28.3 ≈ −0.71.

## 4
```python
from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler
from sklearn.pipeline import make_pipeline
from sklearn.neighbors import KNeighborsClassifier

model = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=15))
model.fit(X_train, y_train)          # scaler learns means and spreads from training data only
model.score(X_test, y_test)          # the same transformation is applied to test data
```

**Choosing a scaler:**

| Scaler | Use when |
|---|---|
| Standard | Roughly bell-shaped features; linear models, neural networks |
| Min–max | Features with natural bounds; pixel values |
| Robust (median and IQR) | Features with [[outliers]] |
| Log then standard | Heavy right tails, such as income |

**Pitfalls:**

- **Leakage**: fitting the scaler on all the data before splitting lets test statistics leak into training.
- **Production skew**: the serving system must apply exactly the same stored means and spreads ([[train-serve-skew]]).
- **Sparse data**: subtracting the mean destroys sparsity; scale without centring.

?? Why put the scaler inside a pipeline with the model?
- Pipelines are faster.
- *It guarantees the scaler is fitted only on training data and that identical transformations are applied at test and prediction time.
- Scalers cannot run alone.
- It removes outliers automatically.
>> Bundling preprocessing with the model prevents both leakage and mismatched transformations.

## 5
**Conditioning.** For linear models trained by gradient descent, convergence speed depends on the condition number of the input covariance matrix (the ratio of its largest to smallest eigenvalue, [[eigen]]). Standardisation reduces it, which is why it speeds training. Whitening goes further by decorrelating features entirely.

**Inside networks.** Deep learning moved scaling inside the model: batch normalisation (Ioffe and Szegedy, 2015) and layer normalisation (Ba, Kiros and Hinton, 2016) rescale intermediate activations during training, which stabilises and speeds up deep networks ([[normalisation]]). Why batch normalisation works was itself debated; Santurkar and colleagues (2018) argued it smooths the loss landscape rather than fixing "internal covariate shift" as first proposed.

**Learned preprocessing.** In modern pipelines for tabular deep learning, embeddings for numerical features (Gorishniy and colleagues, 2022) replace fixed scaling with learned transformations.

Open: principled, automatic choice of transformation per feature, which practitioners still mostly decide by inspection.

?? What did Santurkar and colleagues (2018) argue about batch normalisation?
- It has no effect.
- *Its benefit comes mainly from smoothing the optimisation landscape, not from reducing internal covariate shift.
- It should replace feature scaling entirely.
- It only works on images.
>> The original explanation for a widely used method turned out to be questionable.
