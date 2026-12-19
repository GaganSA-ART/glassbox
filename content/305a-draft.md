@@ text-features
say: Bag of words describes a document by counting its words, and TF-IDF turns the counts into scores that favour words which are distinctive rather than merely common.
mixup: A bag of words is not a summary of meaning. It throws away word order, so "dog bites man" and "man bites dog" look identical, and TF-IDF does not fix that; it only stops common words such as "the" from drowning out the rare ones.
real: In 1972 the British computer scientist Karen Spärck Jones published the idea now called inverse document frequency: a search term that appears in few documents is a better clue than one that appears in many, so it should count for more. Combined with simple word counts, it became the standard weighting in search engines, and variants of it are still used today.

## 1
Imagine tipping the words of a letter out of an envelope onto a table. You lose the order, but you can still tell a lot. A pile with "invoice", "payment" and "overdue" in it is probably a bill. A pile with "goal", "referee" and "penalty" is about football.

That is the **bag of words**: a document is just the pile, with a count for each word. Throw the words in, count them, forget the order.

There is a catch. Words like "the", "a" and "of" are in every pile, so they tell you nothing. The word "overdue" is rare, so when it shows up it tells you a lot. A good scoring system should make rare words count for more and common words count for less.

That is **TF-IDF**: how often a word appears in this document, times how rare it is across all documents.

?? Why should the word "the" get a low score in TF-IDF?
- Because it is short.
- *Because it appears in almost every document, so it tells you nothing about this one.
- Because it is always spelled correctly.
- Because computers cannot count it.
>> A word found everywhere cannot help tell one document from another.

## 2
A **bag of words** represents a document as a list of numbers, one for each word in a fixed vocabulary: how many times that word appears. It is a way of turning text into [[features]], and a simple example of [[encoding]]: the world turned into numbers.

**TF-IDF** (term frequency times inverse document frequency) adjusts those counts:

$$\text{tf-idf}(t, d) = \text{tf}(t, d) \times \ln\frac{N}{\text{df}(t)}$$

Here $\text{tf}(t,d)$ is how often word $t$ appears in document $d$, $N$ is the number of documents, and $\text{df}(t)$ is the number of documents that contain $t$. A word found in every document gets $\ln(1) = 0$: no weight at all.

**Where you meet it.** Search engines, spam filters, simple document classifiers and "find similar documents" tools. It is cheap, fast and easy to explain.

**What it is not.** It is not understanding. It cannot tell "good" from "not good", and it sees "car" and "automobile" as unrelated words. Modern [[embedding|embeddings]] fix that second problem.

**How to think about it.** A document becomes a point in a space with one axis per word. TF-IDF stretches the axes so that rare words matter more. Then you can compare documents by the angle between their points ([[similarity]]). The same idea feeds [[topic-models]], which find themes in the counts, and [[hybrid-search]], which mixes keyword scores with meaning-based ones.

?? A word appears in every one of 1,000 documents. What is its inverse document frequency, using ln(N / df)?
- 1,000
- 1
- *0
- Negative
>> ln(1,000 / 1,000) = ln 1 = 0, so the word adds nothing.

## 3
**Three tiny documents.**

- D1: "the cat sat on the mat"
- D2: "the dog sat on the log"
- D3: "the cat chased the dog"

There are $N = 3$ documents. Counting how many documents contain each word gives the document frequency, and then $\ln(3/\text{df})$:

| Word | df | idf = ln(3/df) |
|---|---|---|
| the | 3 | 0 |
| cat, sat, on, dog | 2 | 0.405 |
| mat, log, chased | 1 | 1.099 |

**Plain counts.** D1 is (the 2, cat 1, sat 1, on 1, mat 1) and D2 is (the 2, dog 1, sat 1, on 1, log 1). The dot product is $2 \times 2 + 1 + 1 = 6$, and each vector has length $\sqrt{8} \approx 2.83$. The cosine similarity is $6/8 = 0.75$. D1 and D3 score about 0.67. Most of that similarity comes from "the".

**With TF-IDF.** "the" becomes 0. D1 is now (cat 0.405, sat 0.405, on 0.405, mat 1.099), length about 1.30. D2 has the same shape. They share "sat" and "on": the dot product is $0.405^2 \times 2 = 0.33$, and the cosine is $0.33/1.70 \approx 0.19$. D1 and D3 share only "cat", giving about 0.10.

The similarities fell, because the filler no longer counts. What is left is real overlap: D1 and D2 share more meaningful words than D1 and D3.

?? In this example, why do plain counts make D1 and D2 look 75% similar?
- Because they have the same number of letters.
- *Because the word "the" appears twice in each and dominates the dot product.
- Because the idf of "sat" is high.
- Because D3 is missing.
>> Without idf weights, the common word contributes 2 × 2 = 4 of the dot product's 6.

## 4
```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = ["the cat sat on the mat", "the dog sat on the log", "the cat chased the dog"]
vec = TfidfVectorizer(ngram_range=(1, 2), min_df=1, sublinear_tf=True)
X = vec.fit_transform(docs)               # sparse matrix: documents x vocabulary
print(X.shape, cosine_similarity(X[0], X[1]))
```

**Settings that matter.**

- **Stop words and `min_df`**: drop very rare words (typos) and sometimes very common ones.
- **`sublinear_tf`**: use $1 + \ln(\text{tf})$ so a word repeated 50 times does not count 50 times as much.
- **n-grams**: pairs such as "not good" bring back a little word order, at the cost of a much bigger vocabulary.
- **Normalisation**: scikit-learn scales each row to length 1, and uses a smoothed idf, $\ln\frac{1+N}{1+\text{df}} + 1$, so its numbers differ slightly from the textbook formula above.

**Storage.** A vocabulary of 100,000 words and a document of 200 distinct words: the vector is almost all zeros, so use a **sparse** matrix, which stores only the non-zero entries.

**Search.** For ranking, practitioners usually use BM25, a close relative of TF-IDF that saturates the effect of repeated words and adjusts for document length. Common defaults are $k_1$ around 1.2 and $b = 0.75$. Libraries such as Lucene, Elasticsearch and `rank_bm25` provide it.

**Failure modes.** Fitting the vectoriser on test data leaks information ([[leakage]]); fit on training data only. Vocabulary drift means new words (a new product name) are ignored until you refit. Synonyms and spelling variants split the evidence.

?? Why does `sublinear_tf` help?
- It removes stop words.
- *A word repeated many times counts for more, but not in direct proportion to the repeats.
- It makes the matrix dense.
- It sets every idf to 1.
>> Replacing tf with 1 + ln(tf) stops very repetitive documents from dominating.

## 5
**Origins.** Spärck Jones (1972) gave the first statistical argument for weighting terms by how few documents contain them. Salton and colleagues in the 1960s and 70s built the vector space model, in which documents and queries are points compared by angle. Robertson and colleagues developed BM25 in the 1990s from a probabilistic view of relevance.

**Still hard to beat.** Thakur and colleagues (2021) built the BEIR benchmark to test retrieval models across many domains and found that BM25 was a strong baseline: many neural retrievers that did well on the data they were trained on did worse than BM25 on new kinds of text. That result is a large reason hybrid systems keep keyword scores alongside meaning-based ones ([[hybrid-search]], [[embedding-models]]).

**Learned sparse retrieval.** Methods such as SPLADE (Formal and colleagues, 2021) keep the word-by-word structure of a bag of words, but use a language model to decide which words to add to a document and how much each should weigh. The result can still be searched with the same fast inverted indexes.

**For language models.** Bag of words ignores order, but a surprising amount of topic and style survives in the counts, which is why TF-IDF features remain a first baseline for text classification before anyone trains a large model.

Open: how best to combine exact-word matching with learned meaning, and how to build retrieval that holds up on text unlike its training data.

?? What did the BEIR benchmark (Thakur and colleagues, 2021) show about BM25?
- It was useless on new domains.
- *It was a strong baseline that many neural retrievers failed to beat on unfamiliar kinds of text.
- It always beat every neural retriever.
- It cannot be used for search.
>> Simple word-matching generalised well across domains, which is why hybrid search keeps it.

@@ feature-selection
say: Feature selection keeps the inputs that help a model and drops those that add noise, cost or leakage.
mixup: More features do not mean a better model. Extra inputs can add noise, slow everything down, and, worst of all, leak the answer, so a model looks brilliant in testing and fails in real use.
real: In the United States, the Equal Credit Opportunity Act of 1974 bars lenders from using characteristics such as race, sex or religion in credit decisions, and requires them to give applicants specific reasons when they are refused. In 2022 the Consumer Financial Protection Bureau stated that lenders using complex algorithms must still give specific, accurate reasons. So a lender has to be able to say which inputs drove a decision, and can only use inputs it can defend.

## 1
Imagine packing for a hike. You could pack everything in your house, but the bag would be heavy, you could not find anything, and half of it would be useless. A good packer asks of each item: will I really need this?

Models have the same problem. Once you have built dozens or hundreds of inputs, called features, some help, some repeat each other, and some are pure noise. A few are worse: they quietly contain the answer itself, like a student who finds the answer sheet taped inside the exam paper. That student scores full marks but has learned nothing.

**Feature selection** is choosing what goes in the bag: keep what helps, drop what adds weight, noise or cheating.

?? What is a good reason to drop a feature?
- It has a long name.
- *It adds noise or cost without helping, or it contains information that would not be known at decision time.
- It is a number.
- It was easy to build.
>> Useful features carry real signal that will be available when the model is used.

## 2
**Feature selection** is the last step of [[feature-eng|feature engineering]]: after you have made many candidate features, you choose which to keep. Reasons to drop one:

- **No signal**: it says nothing about the target.
- **Redundant**: it is almost a copy of another feature. Two features that are highly [[correlation|correlated]] add little together; one can usually go.
- **Costly**: it needs an expensive lookup or arrives late in production.
- **Leaking**: it contains information that will not be known when the model must decide ([[leakage]]).
- **Unfair or unlawful**: using it is not allowed, or cannot be defended ([[fairness]]).

**Three families of method.**

- **Filters** score each feature on its own (correlation with the target) and keep the top ones. Fast but blind to combinations.
- **Wrappers** try subsets and test each with a model. Accurate but slow.
- **Embedded** methods select during training, such as an L1 penalty that pushes weights to exactly zero ([[l1-l2]]).

**How to think about it.** Selection shrinks the problem you ask a model to solve. Fewer inputs mean less [[overfitting]] and cheaper, faster, easier-to-explain models. Everything depends on honest evaluation ([[cross-validation]]): if you choose features by looking at the test data, the test score is no longer a fair one.

?? Why can one of two highly correlated features usually be dropped?
- Correlated features are always wrong.
- *They carry nearly the same information, so the second adds little.
- Correlation makes the model slower than any other cause.
- The model cannot use them.
>> If one is nearly a copy of the other, removing one loses almost nothing.

## 3
**A tiny fraud example.** Five candidate features for each transaction, with their correlation with the label "was fraud":

| Feature | Correlation with fraud | Comment |
|---|---|---|
| amount | 0.30 | useful |
| amount_in_cents | 0.30 | exact copy of amount, ×100 |
| hour_of_day | 0.12 | useful, a little |
| customer_id_number | 0.01 | an arbitrary label, noise |
| chargeback_filed | 0.85 | filed weeks after the sale |

Walk through them.

1. **amount_in_cents** has correlation 1.0 with amount: drop it.
2. **customer_id_number** carries nothing: drop it.
3. **chargeback_filed** looks superb, but it is only known after fraud is discovered. At decision time it does not exist. It is leakage. Drop it, or the model will score 0.85-level performance in testing and fail live.
4. Keep **amount** and **hour_of_day**.

**Why not try every subset?** With 20 features there are $2^{20} = 1{,}048{,}576$ subsets. **Forward selection** instead adds the single best feature each round. Choosing 5 of 20 needs only $20 + 19 + 18 + 17 + 16 = 90$ model fits.

?? With 20 candidate features, how many subsets are there to choose from?
- 20
- 400
- *1,048,576
- 2,000
>> Each feature is either in or out, so there are 2 multiplied by itself 20 times.

## 4
```python
from sklearn.feature_selection import SelectKBest, mutual_info_classif, RFE
from sklearn.linear_model import LogisticRegression
from sklearn.inspection import permutation_importance

# 1. Filter: top 10 by mutual information with the label
X10 = SelectKBest(mutual_info_classif, k=10).fit_transform(X_train, y_train)

# 2. Wrapper: drop the weakest feature each round
rfe = RFE(LogisticRegression(max_iter=1000), n_features_to_select=10).fit(X_train, y_train)

# 3. Check on held-out data which features the model really uses
model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
imp = permutation_importance(model, X_val, y_val, n_repeats=10, random_state=0)
```

**Practical points.**

- **Do selection inside cross-validation.** If you pick features on all the data and then cross-validate, the score is optimistic. Put the selector in a pipeline so it is refit on each training fold.
- **Permutation importance** shuffles one column at a time and measures how much the score drops. It works for any model, but correlated features share credit, so each looks less important than it is.
- **Tree importances** from a [[random-forests|random forest]] are biased towards features with many distinct values.
- **Leakage hunts**: a feature with suspiciously high importance deserves a question: when is this known? Check timestamps against the prediction time.
- **Stability**: select on several resamples and keep features that are chosen again and again.

**Costs beyond accuracy.** In production, each feature needs a source, an owner, monitoring and a place in the [[feature-store]]. Dropping 40 of 100 features removes 40 things that can break.

?? Why must feature selection happen inside each cross-validation fold?
- It makes the code shorter.
- *Choosing features on all the data lets information from the test folds shape the model and inflates the score.
- Cross-validation needs more features.
- It is not necessary.
>> The held-out data must play no part in any choice, including which features to keep.

## 5
**Foundations.** Guyon and Elisseeff (2003) wrote the standard survey of variable and feature selection, setting out the filter, wrapper and embedded families and warning about the pitfalls of selecting on the same data used to evaluate. The lasso (Tibshirani, 1996) made selection part of fitting.

**Leakage in the wild.** Kaufman and colleagues (2012) catalogued how leakage ruins data-mining projects and described cases, including a competition in which patient identifiers happened to predict the outcome because of how the data had been collected. Leakage is among the most common reasons a model that shines in testing fails in practice.

**Controlling false discoveries.** Barber and Candès (2015) introduced "knockoff" features: fake copies of the real features that mimic their correlations but have no link to the target. A real feature is kept only if it beats its knockoff, which gives a statistical guarantee on the share of false selections.

**Deep learning.** Neural networks learn their own features, so explicit selection matters less, but it returns for tabular data, for cost, and for explanations. Regulation pushes the same way: where a decision must be explained to the person affected, every input needs a justification.

Open: choosing features that are stable when the world shifts ([[drift]]), and justifying inputs automatically for rules that vary by country.

?? What is the idea behind knockoff features (Barber and Candès, 2015)?
- Replace features with random numbers.
- *Create fake copies of features and keep a real one only if it beats its fake, which controls false selections.
- Remove all correlated features.
- Select features by asking a person.
>> A real signal should beat a decoy that has the same correlations but no link to the outcome.

@@ ingestion
say: Ingestion is the first stage of a data pipeline: bringing data in from apps, files and partners, either in scheduled batches or as a continuous stream.
mixup: Ingesting data is not the same as storing it or cleaning it. Ingestion only gets data to your door reliably and exactly once; checking, cleaning and reshaping are later stages.
real: Apache Kafka was created at LinkedIn around 2010 by Jay Kreps, Neha Narkhede and Jun Rao to handle the flow of activity events, such as page views and searches, from the website into systems that used them. It was open-sourced in 2011 and has since become a very widely used way to move streams of events between systems.

## 1
Think of a restaurant kitchen. Before anyone can cook, the food has to arrive. Some comes once a day on a big lorry. Some comes all through the day: a baker drops by, a fisherman rings the bell. A good kitchen has a back door, a place to check deliveries, and a rule so nothing gets lost or counted twice.

**Ingestion** is the back door of a data system. Data comes from apps, files, partners and sensors. Some arrives in big loads, perhaps every night. Some arrives one event at a time, all day: a card payment, a click, a message.

The job is to bring all of it in safely, on time, and without losing or doubling anything, so the later stages have something good to work with.

?? What is the main job of ingestion?
- To train the model.
- *To bring data in reliably, without losing or duplicating it.
- To delete old data.
- To draw charts.
>> Everything downstream depends on the data arriving complete and once.

## 2
**Ingestion** is the first stage of a [[etl|data pipeline]]: collecting data from its sources and landing it somewhere the rest of the pipeline can use, such as a file store or a [[warehouse]].

**Two styles.**

- **Batch**: collect data over a period, then load it in one go, say every night. Simple, efficient, and fine if a day-old picture is good enough.
- **Streaming**: read each event as it happens, from a queue ([[queues]]). Needed when the answer cannot wait, such as blocking a stolen card in a second ([[event-streaming]]).

**Common sources.** Application databases, files dropped by partners, web APIs ([[apis]]), logs and sensors. Increasingly: documents, emails and chat messages for AI assistants.

**What goes wrong.** Late data, duplicates, a source that changes its format without warning, or one that goes quiet. Good ingestion expects all of these.

**How to think about it.** Ingestion is a promise about delivery: nothing lost, nothing doubled, and a record of where each piece came from ([[lineage]]). Get that wrong and everything after it, including the [[data-quality|quality checks]] and the model, is built on sand. Ingestion at company scale also needs [[connectors]] to the many systems that hold the data.

?? A bank wants to block a stolen card within seconds. Which style of ingestion fits?
- Nightly batch.
- *Streaming.
- Monthly batch.
- Typing the data in by hand.
>> Only a stream delivers each event quickly enough to act on it.

## 3
**How much data is "millions of events a day"?** A bank ingests 1,000,000 transactions a day.

- Per second, on average: $1{,}000{,}000 / 86{,}400 \approx 11.6$ events.
- But traffic is bumpy. If the busiest hour carries 10 times the average, you must handle about 116 events per second, and your system must be built for the peak, not the mean.
- Size: at 1 kilobyte per event, a day is about 1 gigabyte. Small to store, but the speed and reliability are what make it hard.

**Duplicates and replays.** Networks fail, so senders retry, and a retried event can arrive twice. The usual defence: give each event a unique id and ignore ids you have already seen.

| Arrival order | Event id | Amount | Action |
|---|---|---|---|
| 1 | tx-501 | 20.00 | store |
| 2 | tx-502 | 8.50 | store |
| 3 | tx-501 | 20.00 | already seen, skip |
| 4 | tx-503 | 99.00 | store |

Without the id, the 20.00 would be counted twice and the total would be 147.50 instead of 127.50. A pipeline that gives the same final result however many times you run it is called **idempotent**, and it is one of the most useful properties you can design in.

?? In the table, what should the total of stored amounts be?
- 147.50
- 8.50
- *127.50
- 20.00
>> 20.00 + 8.50 + 99.00 = 127.50; the repeated tx-501 is skipped.

## 4
```python
# Streaming: read events, write them, and only then mark them as done
from confluent_kafka import Consumer
c = Consumer({"bootstrap.servers": "broker:9092", "group.id": "ingest",
              "enable.auto.commit": False, "auto.offset.reset": "earliest"})
c.subscribe(["payments"])
while True:
    msg = c.poll(1.0)
    if msg is None or msg.error():
        continue
    write_if_new(msg.key(), msg.value())     # upsert by event id: safe to repeat
    c.commit(msg)                            # commit after the write, not before
```

**Delivery guarantees.**

| Guarantee | Meaning | Risk |
|---|---|---|
| At most once | commit first, then process | lost events after a crash |
| At least once | process first, then commit | duplicates after a crash |
| Exactly once | transactions or idempotent writes | more complexity and cost |

Most teams choose at-least-once delivery plus idempotent writes, which gives the effect of exactly once.

**Batch ingestion.** Load incrementally: remember a high-water mark (the latest timestamp or id loaded) and fetch only newer rows. For changes to existing rows, use change data capture, which reads the source database's own log of changes (Debezium is a common open-source tool).

**Things that bite.**

- **Schema changes**: a new column, or a renamed one, breaks parsers. Protect with schema checks and [[data-contracts]].
- **Late and out-of-order events**: events carry two clocks, when they happened and when they arrived ([[events-time]]).
- **Back-pressure**: when the sink is slower than the source, queues grow. Watch queue lag ([[monitoring]]).
- **Replay**: keep raw data untouched so any bug can be fixed by reprocessing.

?? Why commit the offset after writing the data rather than before?
- It is faster.
- *If the program crashes between the two, the event is read again instead of lost.
- Commits are optional.
- It stops duplicates entirely.
>> At-least-once delivery trades a possible repeat for never losing data, and idempotent writes absorb the repeat.

## 5
**Unifying batch and stream.** Akidau and colleagues (2015), in the Google Dataflow paper, argued that batch should be treated as a special case of streaming over bounded data, and gave a model for dealing with events that arrive late. Kreps (2014) argued for the "Lambda" pipeline to be replaced with a single stream-processing path, called the Kappa architecture. Both ideas shaped tools such as Apache Flink and Beam.

**Exactly once.** Kafka added transactions and idempotent producers in 2017, making end-to-end exactly-once processing possible inside the Kafka ecosystem. It remains hard once data leaves it, which is why designs still rely on idempotent sinks.

**New kinds of data.** For AI assistants, ingestion now means reading documents, emails, chats, tickets and web pages, each with its own format and access rules. Text must be parsed ([[doc-parsing]]), cut into pieces ([[chunking]]) and indexed, while respecting who may see what ([[access-control]]). A document that changes must be re-ingested, and deleted ones must disappear from the index.

**For training data.** Preparing web-scale text means ingesting and filtering hundreds of terabytes or more, a job that needs [[distributed-data|distributed processing]].

Open: ingestion that keeps permissions and meaning intact as data moves, and keeping AI assistants' knowledge fresh without reprocessing everything.

?? What did Akidau and colleagues (2015) propose about batch and streaming?
- That batch is always better.
- *That batch can be treated as a special case of streaming over bounded data, with a model for late events.
- That streaming cannot be accurate.
- That data should never be ingested.
>> A single model that handles unbounded data covers bounded data too.

@@ data-formats
say: A file format decides how data is laid out on disk, and the choice between CSV, JSON and column-based formats like Parquet decides speed, size and safety.
mixup: CSV is not a standard with one meaning; it is a loose habit. It has no data types, no fixed way to say "missing", and no safe way to hold commas or line breaks in text, so two programs can read the same file differently.
real: Parquet was announced in 2013 by Twitter and Cloudera as an open columnar file format for Hadoop, building on ideas from Google's Dremel system, described in a 2010 paper. It became a top-level project at the Apache Software Foundation in 2015, and is now one of the most common formats for analytics data and for the datasets used to train models.

## 1
Imagine a school register. You could keep it as one long list, one student per line: name, age, class, grade, address, and so on. To find the average age, you must read every line, skipping past the names and addresses to find each age.

Or you could keep it in separate columns: one sheet with all the names, one with all the ages. Now the average age needs just the age sheet. The other sheets stay shut. Because all the ages sit together, they are also easy to squash into less space.

Data files come in both styles. **CSV** is the plain list, one row after another, readable by anyone. **Parquet** is the columns. Each has strengths, and picking the wrong one makes jobs slow, files huge, or data wrong.

?? Why is it faster to compute an average from a column-based file?
- The computer is smarter.
- *Only the one column needed is read; the other columns stay untouched.
- Numbers are stored in words.
- Column files are always smaller than the data.
>> Reading less data from disk is the biggest saving in analytics.

## 2
A **data format** is the agreed way to write data into a file or message. The common ones:

- **CSV**: text, one row per line, values separated by commas. Human-readable, opens anywhere, but has no types and no standard way to handle awkward text.
- **JSON**: text with nested fields in labelled form, the language of web [[apis]] ([[http-json]]). Flexible, but repeats every field name in every record.
- **Parquet** (and ORC): binary and **columnar**. Stores each column together, with its type, compressed. Best for analysis on tables ([[tables]]).
- **Arrow**: a columnar layout for data in memory, so tools can share it without copying.
- **Safetensors**: a safe way to store the weights of a model ([[model-formats]]).

**Where you meet them.** A [[warehouse]] or data lake is mostly Parquet files. Training sets for models are often Parquet or sharded text files ([[sharding]]).

**How to think about it.** There are two questions: who reads it, and how? People and small exchanges favour text (CSV, JSON). Machines scanning millions of rows favour columnar binary. Safety matters too: formats that can hold executable code, such as Python's pickle, can run harmful code when opened, so never load one from a source you do not trust. Good [[data-quality|quality checks]] and [[data-contracts]] often begin with a format that has a stated schema.

?? Which format is best for scanning a few columns of a very large table?
- A scanned PDF.
- *Parquet, which stores each column separately and compressed.
- A text file with no structure.
- A photograph of the table.
>> Columnar storage lets a query read only the columns it needs.

## 3
**Worked example: how much is read?** A table has 1,000,000 rows and 20 columns. A query needs the average of one number column, say `amount`.

- **CSV**: every line holds all 20 values, so the whole file must be read, for example 20 columns × 1,000,000 rows = 20 million values.
- **Parquet**: reads only the `amount` column: 1 million values, 5% of the data. And since values in one column are alike, it also compresses well.

**How compression works.** Suppose a `country` column has 1,000,000 rows but only 200 different countries.

- As text, with an average of 8 bytes per name: about 8 MB.
- With **dictionary encoding**: store the 200 names once, then one byte per row (200 fits in a byte, which holds up to 256 values): about 1 MB, an 8-fold saving, before any further compression.
- With **run-length encoding**: if the rows are sorted by country, "Chile ×5,000, China ×12,000" stores two numbers instead of 17,000 names.

**Why CSV goes wrong.** The text `007` can be read as the number 7. A name like `Smith, John` needs quotes. An empty cell may mean zero, unknown or "not applicable". Dates like `03/04/05` mean different days in different countries. A schema, with types, removes these doubts.

?? A 200-value column of 1,000,000 rows uses dictionary encoding with one byte per row. About how big is the column?
- 8 MB
- 200 bytes
- *About 1 MB
- 200 MB
>> One byte for each of 1,000,000 rows gives about 1 MB, plus a tiny dictionary.

## 4
```python
import pandas as pd, pyarrow.parquet as pq

df = pd.read_csv("tx.csv", dtype={"card_id": "string"}, parse_dates=["time"])
df.to_parquet("tx.parquet", compression="zstd", index=False)

# Read only what you need
amounts = pq.read_table("tx.parquet", columns=["amount"]).to_pandas()
# Skip whole chunks using the min/max statistics stored per row group
big = pq.read_table("tx.parquet", filters=[("amount", ">", 10_000)])
```

**How Parquet is built.** A file holds **row groups** (often 128 MB or so before compression). Within each, every column is stored as a **column chunk**, split into pages, with the type, encoding and statistics (minimum, maximum, null count) in the file's footer. A reader can skip row groups whose range cannot match the query.

| Format | Typical use | Strength | Weakness |
|---|---|---|---|
| CSV | exchange, small data | readable anywhere | no types, slow, large |
| JSON Lines | logs, API data | nested, flexible | repeated keys, slow |
| Parquet | analytics, training sets | fast column scans, compact | not for single-row edits |
| Avro | messages in streams | schema travels with data, row-based | slower for column scans |
| Arrow | in-memory sharing | no copying between tools | memory-heavy |

**Practical rules.**

- **Compression**: zstd or snappy; zstd gives smaller files, snappy slightly faster speed.
- **File size**: thousands of tiny files slow everything; aim for files of hundreds of megabytes.
- **Partition** by a column often filtered on, such as date, in folders.
- **Table formats** such as Delta Lake and Apache Iceberg add transactions and history on top of Parquet files.
- **Safety**: avoid pickle for data from outside; use safetensors for weights.

?? Why can loading a pickle file from an unknown source be dangerous?
- It makes the file larger.
- *Pickle can run code when loaded, so a crafted file can execute harmful commands.
- It deletes the columns.
- It only works offline.
>> Pickle rebuilds objects by executing instructions, which an attacker can abuse.

## 5
**Origins.** Melnik and colleagues (2010) described Dremel, Google's system for fast queries over nested data using a columnar layout; Parquet applied its record-shredding ideas for open use. Column stores for analytics go back further, with C-Store (Stonebraker and colleagues, 2005).

**For training data.** Models need data streamed fast to thousands of chips. Formats such as WebDataset, Mosaic's streaming format and Hugging Face datasets store examples in large shards that can be read in order, shuffled in blocks and resumed after a failure ([[sharding]], [[dataloaders]]). Lance, a newer columnar format designed for machine-learning data, adds fast random access, vectors and images alongside tables.

**Multimodal data.** Images, video, audio and text together do not fit neatly into tables. Designs store the bulky files separately and keep fast, searchable tables of pointers and features beside them.

**Safety.** Researchers have found many malicious files among shared model weights in pickle form; the safetensors format (Hugging Face, 2022) removed the code-execution risk by storing only raw numbers and a header.

Open: one format that serves streaming training, fast analytics and random lookups together, and standard ways to track the provenance of each example.

?? What did the safetensors format change compared with pickle-based model files?
- It makes models smaller by 90%.
- *It stores only raw numbers and a header, so loading a file cannot run hidden code.
- It encrypts the model.
- It removes the need for weights.
>> A format that holds data and no instructions cannot carry an attack in the file itself.

@@ data-quality
say: Data quality checks are automatic tests for missing, impossible or shifted values, run at every stage of a pipeline so bad data is stopped before it spreads.
mixup: Cleaning data once is not the same as checking it. Data keeps changing: a source can break next Tuesday, so the checks must run on every batch, forever, not just when you first build the model.
real: In 2013 three researchers at the University of Massachusetts Amherst, Herndon, Ash and Pollin, tried to reproduce a widely quoted 2010 economics paper by Reinhart and Rogoff on government debt and growth. They found that a spreadsheet formula had left several countries out of one of the averages. Correcting that and some other choices changed the headline picture. The paper had already been cited in debates about government policy.

## 1
A baker checks the flour before baking. Is the bag sealed? Does it smell right? Is it the flour you ordered, or sugar by mistake? These checks take seconds. Skipping them can spoil the whole batch, and by the time you taste the bread it is too late.

Data is the flour of AI. If it is wrong, everything made from it is wrong, and often nobody notices. A column quietly goes empty. A price arrives in cents instead of pounds. A sensor sticks at zero.

**Data quality checks** are the baker's quick tests, done by machine. Before data goes any further, the system asks: is anything missing? Is anything impossible, like an age of 400? Does it look like yesterday's data? If not, the batch is stopped and someone is told.

?? Why run checks on every new batch rather than once?
- Computers forget.
- *Data sources change without warning, so a batch that was fine last week may be broken today.
- Checks are free.
- Once is not allowed.
>> Quality is a property of each batch, not of the dataset's first day.

## 2
**Data quality checks** are automated rules, run inside the [[etl|pipeline]], that test whether data is fit to use. Common kinds:

- **Completeness**: how many values are missing in each column ([[missing-values]])?
- **Validity**: are values possible? Age between 0 and 120, amount above zero, country in a known list.
- **Uniqueness**: no repeated ids.
- **Consistency**: dates in the right order; totals that match their parts.
- **Timeliness**: has today's data arrived at all, and on time?
- **Distribution**: does the data look like usual? Means, spreads and category shares near their normal values. A strong shift is a warning ([[drift]]) and extreme values need a look ([[outliers]]).

**What happens on failure.** Depending on severity: stop the pipeline, quarantine the bad rows, alert a person, or let the data through with a flag.

**What it is not.** Checks cannot prove the data is right, only catch the kinds of wrong you thought to test for. They are also not [[cleaning]]: checking finds problems, cleaning fixes them.

**How to think about it.** Think of checks as tests for data, the way unit tests protect code ([[testing]]). They sit at the border of every stage, so a fault is found where it starts, not three steps later. When teams write the checks down as a promise between producer and consumer, they become [[data-contracts]], and in production they carry on as [[data-validation]].

?? A column that is usually 0.5% empty is suddenly 12% empty. What kind of check catches this?
- Uniqueness
- *Completeness
- Timeliness
- Spelling
>> It counts missing values per column and compares with the usual rate.

## 3
**A day's checks.** Yesterday's batch had 1,000,000 transactions. Today's has 1,020,000. Rules, and what they find:

| Check | Rule | Today | Result |
|---|---|---|---|
| Row count | within ±20% of usual | +2% | pass |
| Duplicate ids | none | 0 | pass |
| Missing `merchant_country` | below 2% | 12% | **fail** |
| `amount` below zero | none | 0 | pass |
| Mean `amount` | within 3 standard deviations of daily means | see below | **fail** |

**The shift check.** Over the last 60 days, the daily mean amount averaged 52 with a standard deviation of 4. Today's mean is 71. The z-score is

$$z = \frac{71 - 52}{4} = 4.75$$

Far beyond 3: very unlikely by chance. Something changed, perhaps a currency, perhaps a new customer type, perhaps a bug.

**Why bother?** If 12% of countries are blank, a fraud model that uses country will quietly lose its best signal, scores will drift, and nothing will crash. With the check, the batch stops and the engineer is paged within minutes instead of someone noticing weeks later.

**Choosing thresholds.** Too tight and you get false alarms that people learn to ignore. Too loose and real faults slip through. Start from historical ranges, then tune.

?? Using z = (today − usual mean) / standard deviation, what is z for a mean of 71 when the usual mean is 52 and the standard deviation is 4?
- 19
- 0.21
- *4.75
- 1.9
>> (71 − 52) / 4 = 19 / 4 = 4.75.

## 4
```python
import pandera as pa

schema = pa.DataFrameSchema({
    "tx_id":    pa.Column(str, unique=True),
    "amount":   pa.Column(float, pa.Check.gt(0)),
    "country":  pa.Column(str, pa.Check.isin(KNOWN_COUNTRIES), nullable=True),
    "time":     pa.Column("datetime64[ns]"),
})
batch = schema.validate(df, lazy=True)      # collects all failures, then raises

null_rate = df["country"].isna().mean()
assert null_rate < 0.02, f"country null rate {null_rate:.1%}"
```

**Tools.** Great Expectations and Pandera (checks in Python), dbt tests (inside SQL transformations), Deequ (Amazon's Spark library, described by Schelter and colleagues, 2018), Soda, and TensorFlow Data Validation (Breck and colleagues, 2019, which infers a schema from training data and compares new data to it).

**Design points.**

- **Where**: at ingestion, after each transformation, and just before training or serving.
- **Severity levels**: block, warn or log. Blocking everything makes the pipeline fragile.
- **Quarantine** bad rows with their reasons so they can be fixed and replayed.
- **Metrics over time**: record null rates and counts every run, so slow decay shows on a chart ([[monitoring]]).
- **Learned baselines**: use recent history for thresholds, and allow for weekly patterns (weekends differ).
- **Ownership**: every check needs someone who responds to it ([[alerting]]).

**Failure modes.** Alert fatigue; checks that test the schema but not the meaning (a column of valid-looking but all-wrong prices); tests that were written once and never updated as the business changed; silent upstream changes, which is where [[data-contracts]] help.

?? Why is it useful to store null rates and row counts every run?
- To fill the disk.
- *Slow decay becomes visible on a chart, even when no single day crosses a threshold.
- It replaces the checks.
- Because auditors dislike text.
>> A trend over weeks reveals problems that a single-day rule would not flag.

## 5
**Why it is hard.** Breck and colleagues (2019) described the data validation system used on production pipelines at Google: because ML systems quietly learn from whatever they are given, errors in data do not crash anything, so they must be caught deliberately. Schelter and colleagues (2018) showed how to run such checks at the scale of billions of rows by expressing them as computations that can be done in one pass.

**Errors in famous data.** Northcutt, Athalye and Mueller (2021) estimated that the test sets of ten widely used machine-learning benchmarks contained label errors, averaging at least 3.3% of the labels, and that fixing them could change which model looked best. Quality problems reach even the data we trust most.

**Data-centric AI.** Andrew Ng argued from 2021 that for many practical projects, improving the data gives more than improving the model. For language models, Gunasekar and colleagues (2023) trained a small model on carefully selected "textbook quality" code and found it competitive with much larger ones, which supports the view that quality can substitute for quantity ([[data-filtering]]).

**As data stops being reviewed.** Models now learn from text, images and logs that nobody reads. Automated checks, including models that score documents for quality, duplication and safety, have become part of training pipelines ([[dedup]], [[data-filtering]]).

Open: checks that catch meaning errors and not only format errors, and ways to detect when data has been written by AI and not people.

?? What did Northcutt and colleagues (2021) find about benchmark test sets?
- They contained no errors.
- *They contained label errors, at least 3.3% on average across ten datasets, which could change model rankings.
- Only image datasets had errors.
- Errors never matter.
>> Even trusted benchmark data has mistakes, so quality checks apply to evaluation data too.

@@ data-contracts
say: A data contract is a written agreement between the team that produces a dataset and the teams that use it, so a change on one side cannot silently break the other.
mixup: A data contract is not just a schema file. The schema says what the columns are; the contract also covers meaning and units, freshness, quality promises, who owns the data and how changes are announced.
real: In September 1999 NASA lost the Mars Climate Orbiter as it arrived at Mars. One team's software reported thruster impulses in pound-force seconds, while the navigation software expected newton-seconds. Each side's numbers were fine on their own. The failure sat in an unwritten agreement about units between two teams, which is exactly what a data contract writes down.

## 1
Two friends share a bike. One of them, without telling the other, lowers the saddle for a shorter rider. The next morning the other friend sets off and the knees are up by the ears. Nobody did anything wrong by their own lights. They just never agreed what could change.

Data works the same way. One team makes a table. Other teams, and the AI models they train, depend on it. One day the first team renames a column, or switches prices from pounds to pence. Nothing crashes. The numbers simply become wrong, and the model quietly gets worse.

A **data contract** is the agreement that prevents this. It says what the data looks like, what it means, how fresh it will be and who to talk to, and it says changes must be announced before they are made.

?? What problem does a data contract prevent?
- Data being too large.
- *A producer changing data in a way that silently breaks the people and models that depend on it.
- Models being too slow.
- People sharing data.
>> It makes the promise explicit, so changes become visible instead of surprising.

## 2
A **data contract** is a written, checkable agreement between a **producer** (the team that creates a dataset) and its **consumers**. A good one covers:

- **Schema**: columns, types, which may be empty.
- **Meaning**: what each field means, in what unit, and what a missing value stands for.
- **Quality promises**: the rules the data will meet, such as "amount is never negative" ([[data-quality]]).
- **Freshness**: how late it may arrive.
- **Ownership**: who is responsible, and how to contact them.
- **Change rules**: how changes are announced and versioned.

**The API idea.** A contract treats a dataset like an [[apis|API]]: other people build on it, so it has an interface that cannot change without warning. Software engineers have done this for years with service APIs. Data teams often had no such rule, because the "interface" was a table that anyone could alter.

**What it is not.** It is not a promise that data is correct, only that it will be as described, and it is not paperwork for its own sake: the useful ones are enforced by machines.

**How to think about it.** The contract moves responsibility upstream. Instead of every consumer discovering breakage and patching around it, the producer checks every change against the agreement before release. This is how large organisations keep hundreds of models working while thousands of tables evolve. In production, contracts are enforced by [[data-validation]], and they extend naturally to the tools and documents that AI agents use ([[tool-schemas]]).

?? Which of these is part of a data contract but not of a bare schema?
- The column names.
- *A promise about freshness and an owner to contact.
- The data type of each column.
- The number of rows.
>> A schema is only the shape; a contract adds meaning, promises and ownership.

## 3
**A contract in miniature.**

```yaml
dataset: payments.transactions
owner: payments-data@bank.example
version: 2.1
freshness: arrives within 30 minutes of the event
fields:
  tx_id:   {type: string, unique: true}
  amount:  {type: decimal, unit: pounds, min: 0.01}
  country: {type: string, nullable: false}
```

**A change request.** The payments team wants to store `amount` in pence. Walk through what the contract forces.

| Change | Breaks consumers? | Needed |
|---|---|---|
| Add a new column `channel` | No: old readers ignore it | minor version, announce |
| Rename `country` to `ctry` | Yes | major version, migration period |
| `amount` from pounds to pence | Yes, silently: type unchanged, values 100 times larger | major version, new column name or unit |
| Make `country` nullable | Yes: models assuming no blanks may fail | major version |

The dangerous one is the third. The schema check passes, since both are decimals. Only a contract with a stated unit, plus a range check, catches it. A fraud model trained on pounds, fed pence, would see every payment as 100 times bigger and might block them all.

**The safe process.** Publish version 3 beside version 2, tell consumers, and retire version 2 after a notice period, say 90 days.

?? Why is the pounds-to-pence change dangerous even though the schema check passes?
- Pence are illegal.
- *The type stays decimal, so only a stated unit or a range check shows that every value is 100 times larger.
- Decimals cannot hold large numbers.
- Consumers always notice immediately.
>> The shape is the same but the meaning has changed, which only a contract that states meaning can catch.

## 4
```python
# CI check: fail the producer's build if a change breaks the published contract
from pydantic import BaseModel, Field
from decimal import Decimal

class Transaction(BaseModel):                 # the contract, as code
    tx_id: str
    amount: Decimal = Field(gt=0, le=1_000_000)   # pounds
    country: str = Field(min_length=2, max_length=2)

for row in sample_of_new_output(10_000):
    Transaction(**row)                        # raises on any violation

assert not removed_or_retyped(old_schema, new_schema), "breaking change: bump the major version"
```

**Where enforcement happens.**

- **At the producer, in continuous integration**: block the release that breaks the contract.
- **At the boundary**: validate each batch or event on ingestion; quarantine violations ([[ingestion]]).
- **In consumers**: tests that assert only what they depend on.

**Compatibility rules** are borrowed from message formats such as Avro and Protobuf, with a schema registry (Confluent's is common):

| Mode | Allowed change | Protects |
|---|---|---|
| Backward | new schema can read old data | consumers who upgrade first |
| Forward | old schema can read new data | consumers who lag behind |
| Full | both | everyone |

**Practical advice.**

- Start with the three or four datasets that feed your most important models, not the whole warehouse.
- Keep contracts in version control beside the code that produces the data ([[code-hosting]]).
- Record which models depend on which datasets ([[lineage]]), so a producer can see who a change affects.
- Write units and meanings in words. A machine can check a range, but only a person can say what "amount" means.
- Treat the contract as a product: give it an owner and a changelog.

**Failure modes.** Contracts nobody enforces; contracts so strict that teams route around them; and silent changes in meaning that no schema can show, such as a field redefined from "booked" to "settled" transactions.

?? Why start with the datasets feeding your most important models?
- Smaller datasets are easier to delete.
- *Contracts cost effort, so spend it where a silent break would do the most damage.
- Important models need no checks.
- The rest of the warehouse cannot have contracts.
>> Value comes from protecting the data whose failure would be most costly.

## 5
**Where the idea comes from.** Software engineering has long used interface contracts; Meyer's "design by contract" (1986 onward) described pre- and post-conditions for software components. For data, the Open Data Contract Standard from the Bitol project (under the Linux Foundation) and books such as Andrew Jones's *Driving Data Quality with Data Contracts* (2023) have spread the practice. The idea of validating training data against an expected schema was described for machine-learning pipelines at Google by Breck and colleagues (2019).

**Beyond tables.** AI agents depend on tools, documents and APIs that also change. Tool descriptions and input schemas play the part of a contract for an agent ([[tool-schemas]], [[mcp]]), and a changed description can silently alter agent behaviour. Contracts are being extended to cover prompts, retrieved documents and the outputs of models themselves, which is why structured outputs checked against a schema are so widely used ([[structured-output]]).

**What a schema cannot say.** Many failures are changes of meaning, not shape: a field redefined, a population filtered differently, a delay added. Research and tools aim to catch these through statistical checks on distributions, and through recording meaning in machine-readable form that models can reason about.

Open: how to specify and test meaning, not just structure; who is accountable when data crosses company boundaries; and how to keep contracts light enough that teams will use them.

?? Which kind of failure can a schema alone not catch?
- A column being deleted.
- *A change in meaning, such as a field redefined from booked to settled transactions.
- A change of column type.
- A missing file.
>> The shape stays the same while the meaning changes, so only stated semantics and statistical checks can notice.

@@ catalog
say: A data catalogue is a searchable inventory of what data a company has, where it lives, who owns it, what it means and whether it may be used.
mixup: A catalogue is not the data and not a storage system. It is the library's card index: it describes and points to the data, so people can find the right dataset and trust it.
real: Lyft open-sourced Amundsen in 2019, a search tool for finding data inside the company, after finding that its analysts and scientists spent a great deal of their time simply discovering what data existed and whether it could be trusted. LinkedIn open-sourced DataHub in 2020, a similar system built on its earlier WhereHows. Both treat finding data like web search.

## 1
Walk into a library with a million books and no catalogue. You might find a book by luck, but it could take weeks, and you would never know whether a better one was on the next shelf, or whether it was out of date.

A big company is that library, but with tables, files and dashboards. Thousands of datasets, many with names like `tx_final_v2_new`. Someone building a model needs to know: does a dataset on refunds exist? Who looks after it? What does the column `status` mean? Is it up to date? Am I allowed to use it?

A **data catalogue** is the index that answers those questions. You type what you need, and it shows you the datasets, who owns them, what they mean, and how much people trust them.

?? What question can a data catalogue answer?
- How to train a neural network.
- *What data exists, who owns it and what it means.
- How fast a chip runs.
- Which model is best.
>> A catalogue describes the company's data so people can find and trust the right set.

## 2
A **data catalogue** is a searchable inventory of a company's data assets: tables in a [[warehouse]], files, dashboards, features and models. Each entry holds [[metadata]], which is data about data:

- **Technical**: name, location, columns, types, size, how often it updates.
- **Business**: a plain description, definitions of terms, tags such as "customer" or "finance".
- **Ownership**: the team and person responsible, and how to ask them questions.
- **Quality and trust**: whether checks pass ([[data-quality]]), how often it is used, whether it is certified.
- **Lineage**: where it came from and what depends on it ([[lineage]]).
- **Rules**: whether it holds [[personal-data]], who may see it, how long it may be kept ([[access-control]], [[retention]]).

**Where you meet it.** Data teams use catalogues to find datasets and to check what a change might break. Compliance teams use them to answer "where do we hold customer addresses?".

**What it is not.** It is not a place where data is stored, and it is not [[data-governance]], though it is the main tool of governance. It is also only as good as its upkeep: a catalogue nobody maintains is worse than none, because it is confidently wrong.

**How to think about it.** Think search engine plus map. The search side helps a person find data; the map side shows how pieces connect. Good catalogues fill themselves in automatically from the systems they scan, and then ask humans only for what machines cannot know: meaning and ownership.

?? Which of these is metadata?
- The value of one customer's balance.
- *A description saying what the column "balance" means and who owns the table.
- A photograph.
- The model's weights.
>> Metadata describes the data, it is not the data itself.

## 3
**One entry, and how a search uses it.**

| Field | Value |
|---|---|
| Name | `payments.refunds_daily` |
| Description | One row per refund, updated daily by 06:00 |
| Owner | Payments data team |
| Columns | `refund_id`, `tx_id`, `amount`, `reason`, `date` |
| Tags | finance, contains-customer-ids |
| Used by | 14 dashboards, 3 models |
| Quality checks | 12 of 12 passing |
| Last updated | today 05:47 |

Now a data scientist searches "refund". Suppose three tables match:

| Table | Matching text | Times queried in 30 days | Certified? |
|---|---|---|---|
| `payments.refunds_daily` | name and description | 4,200 | yes |
| `tmp.refunds_test` | name | 3 | no |
| `finance.chargebacks` | description mentions refunds | 800 | yes |

A good catalogue ranks by relevance and trust, so `refunds_daily` comes first and `tmp.refunds_test` last, and it shows "contains customer ids" before the scientist uses it.

**A back-of-envelope on value.** Suppose 50 people each save 2 hours a month because they find the right table at once and not after asking around. That is $50 \times 2 \times 12 = 1{,}200$ hours a year, before counting wrong tables avoided.

?? In the example, why rank `refunds_daily` above `tmp.refunds_test`?
- Alphabetical order.
- *It is more relevant, heavily used, certified and fully checked, which are signs of trust.
- The name is longer.
- It is newer.
>> Usage, certification and passing checks show which data people can rely on.

## 4
```yaml
# DataHub-style ingestion recipe: scan a warehouse and publish metadata to the catalogue
source:
  type: snowflake            # or bigquery, postgres, hive, dbt, airflow ...
  config:
    account_id: my_account
    include_table_lineage: true
    profiling: {enabled: true}   # row counts, null rates, min/max per column
sink:
  type: datahub-rest
  config: {server: "http://datahub:8080"}
```

**What to look for in a catalogue.**

| Capability | Why it matters |
|---|---|
| Automated scanning (crawlers) | stays current without manual typing |
| Column-level lineage | shows which models break if a column changes |
| Search with ranking by usage | finds the trusted table first |
| Glossary of business terms | "active customer" has one meaning |
| Access requests and policies | find and request in one place |
| API and events | lets other tools read and react |

Open-source options include DataHub, Amundsen, OpenMetadata and Apache Atlas; Unity Catalog, which Databricks open-sourced in 2024, combines catalogue and permissions; cloud providers offer their own.

**Failure modes.**

- **Stale descriptions**: set owners and review dates, and show "last reviewed".
- **Nobody writes descriptions**: make it part of the process for publishing a dataset (see [[data-contracts]]).
- **Search that shows everything**: hide test and temporary tables, and promote certified ones.
- **Sensitive data**: a catalogue that shows sample values can itself leak; show metadata and gate the samples.

**Beyond people.** A catalogue's descriptions, lineage and ownership are the context an AI agent needs to answer a business question with the right table ([[agent-context]]).

?? Why do good catalogues use automated crawlers as well as human editing?
- Because humans are not allowed to edit.
- *Machines keep technical details current at scale; humans add only what machines cannot know, such as meaning.
- Crawlers write all the descriptions correctly.
- To delete old tables.
>> Automation keeps the catalogue current; people supply meaning and judgement.

## 5
**From warehouses to context.** Early catalogues were manual wikis that went stale. The generation seen in Amundsen (2019) and DataHub (2020) made them automatic and search-driven, and added lineage and usage. Active metadata, in which the catalogue triggers actions (alert owners, block a deploy, apply a policy), is the current direction.

**A catalogue for AI agents.** Asking a model to write a database query for a business question fails mostly for lack of context: which of 400 tables, which of two "revenue" columns, which filters the company always applies. Benchmarks reflect this. Spider (Yu and colleagues, 2018) tested models on queries over many databases, and BIRD (Li and colleagues, 2023) used larger, messier, real-world databases, where models scored well below people. Descriptions, sample values, definitions and past good queries from a catalogue narrow the gap ([[sql]], [[knowledge-graphs]], [[agent-context]]).

**Semantic layers.** A layer of agreed metrics ("revenue means this") sits between the data and its users, human or AI, so that every answer uses one definition.

**Risks.** An agent with catalogue access can find sensitive data as well as useful data. Catalogues must record permissions, and agents' access must follow the asker's rights ([[access-control]]).

Open: keeping catalogues truthful without armies of people, and giving AI agents enough business meaning to answer correctly, with citations to the data they used.

?? Why do text-to-SQL benchmarks like BIRD matter for catalogues?
- They show catalogues are unnecessary.
- *They show models struggle on large, messy real-world databases, which is where catalogue context helps.
- They only test image tasks.
- They ban descriptions.
>> Models need business meaning and table context that raw schemas do not provide.

@@ annotation
say: Labelling at scale is the organised work of many people attaching labels to data, with clear guidelines, quality checks and fair treatment of the workers.
mixup: Labelling is not a mechanical chore that anyone does the same way. People disagree, tire and misread instructions, so the guidelines, the checks and how the workers are treated decide whether the labels are any good.
real: ImageNet, the image collection that helped start the deep-learning boom, was built from 2007 onwards by a team led by Fei-Fei Li at Princeton. Its millions of images were labelled by crowd workers hired through Amazon Mechanical Turk, with each image checked by several people. The 2009 paper describing it showed how crowd labour could build a dataset of a size no small team could label alone.

## 1
Imagine asking a hundred people to sort a huge pile of photos into "cat" and "not cat". Easy? Then someone asks: is a cartoon cat a cat? A statue? A cat's tail poking out of a box? Different people decide differently, and a few click without looking.

To get a pile sorted that you can trust, you need written rules with examples ("a statue is not a cat"), a few photos where you already know the answer to spot careless clickers, and the same photo shown to several people so you can see where they disagree.

You also need to treat the sorters well. They are doing real, sometimes tiring or upsetting, work, and the quality of the labels reflects how they are trained and paid.

This is **labelling at scale**, or annotation: how people turn raw data into the labelled examples that AI learns from.

?? Why show the same item to several labellers?
- To waste time.
- *To see where people disagree and to combine their answers into a more reliable label.
- Because one person is not allowed.
- To make the data larger.
>> Disagreement shows unclear cases, and agreement raises confidence.

## 2
**Labelling at scale** is the process and tooling for getting [[labels]] on thousands to millions of examples. The parts:

- **Guidelines**: a written definition of each label, with examples and tricky cases.
- **Tools**: an interface that shows an item, takes a label, saves it, and makes the work fast and comfortable.
- **Workforce**: employees, outsourced teams, crowd workers, or domain experts such as doctors or lawyers.
- **Quality control**: gold questions with known answers, agreement between labellers, review by senior staff, and spot checks.
- **Pipeline**: items flow out to labellers and labels flow back in, as part of an [[etl|pipeline]].

**Why it matters.** Models learn what the labels teach them. Noisy labels teach noise ([[label-noise]]). Chatbots are shaped by people who write example answers and compare answers ([[preference-data]], [[rlhf]]).

**What it is not.** Not a one-off task: guidelines change as you discover edge cases, and labels must be refreshed when the world changes.

**How to think about it.** Labelling is a measurement process, like surveying. You need a clear definition of what is being measured, trained observers, repeated measurements, and an estimate of the error. Good teams treat the labels as a product: tested, versioned and improved. The best labelled examples become [[golden-sets]], used to test models.

**The human side.** Many labellers are low-paid workers, and some labelling involves disturbing content. Fair pay, clear instructions, support and the ability to skip upsetting items are part of doing it properly ([[ethics]]).

?? What is a "gold question" in labelling?
- A very expensive item.
- *An item whose correct answer is already known, used to check labeller quality.
- The first item in a batch.
- A question the labeller writes.
>> Gold items let you measure each labeller's accuracy without checking everything.

## 3
**Measuring agreement: Cohen's kappa.** Two labellers mark 100 messages as spam or not spam. They agree on 85, so the observed agreement is $p_o = 0.85$. But some agreement happens by chance. Suppose each calls 30% of messages spam. Chance agreement:

$$p_e = 0.3 \times 0.3 + 0.7 \times 0.7 = 0.09 + 0.49 = 0.58$$

$$\kappa = \frac{p_o - p_e}{1 - p_e} = \frac{0.85 - 0.58}{1 - 0.58} = \frac{0.27}{0.42} \approx 0.64$$

A kappa of 1 is perfect agreement, 0 is no better than chance. 0.64 is moderate to good: usable, but the guidelines probably have gaps.

**Majority vote.** Three labellers each correct 80% of the time, independently. The majority is right if at least two are right:

$$0.8^3 + 3 \times 0.8^2 \times 0.2 = 0.512 + 0.384 = 0.896$$

So the combined label is right about 90% of the time. Three labels cost three times as much, so the choice depends on the cost of an error.

**Budget.** 10,000 items, 3 labels each, 20 seconds per label: $10{,}000 \times 3 \times 20 = 600{,}000$ seconds, about 167 hours of work. Add review, training and tooling, and the cost is far more than the labelling time alone.

?? Three independent labellers are each right 80% of the time. About how often is the majority vote right?
- 80%
- 64%
- *About 90%
- 100%
>> 0.8³ + 3 × 0.8² × 0.2 = 0.896.

## 4
```python
from sklearn.metrics import cohen_kappa_score
from collections import Counter

kappa = cohen_kappa_score(labels_a, labels_b)          # agreement between two people

def majority(votes):                                   # votes for one item
    label, n = Counter(votes).most_common(1)[0]
    return label if n > len(votes) / 2 else None       # None means: send to an expert

# Accuracy of each labeller on gold questions
acc = {w: sum(a == g for a, g in zip(ans[w], gold)) / len(gold) for w in ans}
```

**Pipeline practices.**

- **Pilot first**: label 100 items yourself, then with a small group; revise the guidelines until kappa is stable.
- **Gold items** mixed in at 5 to 10%, to catch careless work early.
- **Adjudication**: items where labellers disagree go to a senior reviewer, and their reasoning updates the guidelines.
- **Active learning**: use the model to choose the items that are most uncertain and most worth labelling ([[few-labels]]).
- **Pre-labelling**: a model proposes a label and humans correct it. Faster, but people may accept wrong suggestions, so measure that.
- **Model-based aggregation**: methods in the style of Dawid and Skene (1979) estimate each labeller's reliability and weigh their votes accordingly.

**Tools.** Label Studio, CVAT (images and video), Prodigy, Labelbox and vendor platforms; Amazon SageMaker Ground Truth and similar managed services.

**Failure modes.**

- **Ambiguous guidelines**: low agreement, yet confident-looking labels.
- **Anchoring on pre-labels**: humans rubber-stamp the model.
- **Drift**: labellers change habits over weeks; track agreement over time.
- **Bias**: one cultural or demographic group labels everything, and its assumptions become "truth" ([[data-bias]]).
- **Leaking test items** into training because the same item went to the same labellers ([[leakage]]).

?? Why do teams run a pilot before labelling at full scale?
- To make the work longer.
- *To find gaps in the guidelines and agree the rules while mistakes are still cheap.
- Because pilots are required by law.
- To remove the need for guidelines.
>> Fixing ambiguous instructions after 100 items is far cheaper than after 100,000.

## 5
**The human work behind AI.** ImageNet (Deng and colleagues, 2009) made crowdsourcing famous for machine learning. Instruction-following models rely on contracted workers who write examples and rank answers; the InstructGPT paper (Ouyang and colleagues, 2022) describes hiring and screening a team of labellers and measuring how well they agreed with each other and with the researchers. Journalists have also reported that outsourced workers who labelled harmful text to train safety systems were paid low wages and exposed to distressing material, which has pushed companies towards better pay and welfare rules. Gray and Suri's *Ghost Work* (2019) describes the hidden labour more widely.

**Can models do the labelling?** Gilardi, Alizadeh and Kubli (2023) found that ChatGPT beat crowd workers on several text-labelling tasks for a fraction of the cost. Models now label, check and draft guidelines ([[llm-judge]], [[synthetic-data]]). But a model that labels data to train another model passes on its own mistakes, so human-checked samples remain necessary.

**Experts, not just crowds.** Specialist AI needs doctors, lawyers, engineers and scientists to write and grade examples. Expert time is scarce and costly, so the work focuses on hard cases, careful review, and tools that make experts fast ([[human-in-loop]]).

**Subjective tasks.** For judgements like toxicity or helpfulness, people legitimately disagree. Some research keeps all labels and models the spread, rather than forcing a single "truth".

Open: how to use scarce expert time best, how to pay and protect the workforce fairly, and how to know when model-made labels are trustworthy.

?? What did Gilardi, Alizadeh and Kubli (2023) find?
- Models cannot label text.
- *ChatGPT outperformed crowd workers on several text-labelling tasks, at much lower cost.
- Crowd workers are always better.
- Labelling is no longer needed.
>> Language models can label some tasks well, though their output still needs human checking.

@@ distributed-data
say: Distributed data engines, such as Spark, split one big data job into many small tasks that run on a cluster of machines at the same time and then combine the results.
mixup: Using many machines does not automatically make a job faster. If the data fits on one machine, a single machine is simpler and often quicker. Distribution pays off only when the data or the work truly outgrows one computer.
real: In 2004 Jeffrey Dean and Sanjay Ghemawat of Google described MapReduce, a way to write a data job as two simple steps, map and reduce, and let a framework spread it across thousands of ordinary machines and recover from failures. Spark, created at the University of California, Berkeley, and described by Zaharia and colleagues in 2012, kept data in memory between steps, which made repeated jobs, such as machine-learning training, much faster.

## 1
Imagine counting the votes in a country-wide election. One person counting every ballot would take months. So each town counts its own ballots, reports a total, and the totals are added up. Many people work at once, each on a small pile, and a short final step combines their results.

**Distributed data processing** works this way. A huge dataset is cut into pieces and stored across many machines. Each machine works on its own piece, at the same time. Then the partial results are gathered and combined.

If one machine breaks halfway, the system hands its piece to another machine, so the job still finishes. Engines such as Spark are the software that organises all this, so the person writing the job only describes what to do, not which machine does what.

?? Why is splitting a big job across many machines faster?
- Machines are lazy individually.
- *Many machines work on different pieces at the same time.
- It makes the data smaller.
- It removes the need to read data.
>> Parallel work on separate pieces shortens the wait, as when towns count their own votes.

## 2
A **distributed data engine** runs a data job across a cluster of machines. You write a short program: read data, filter, group, join, aggregate. The engine splits the data into **partitions**, sends tasks to workers, moves data between them when needed, and combines results.

**Main ideas.**

- **Partitioning**: the data is split into chunks, each handled by one task.
- **Map and reduce**: transform each record independently (easy to parallelise), then combine by key (needs data movement).
- **Shuffle**: moving records between machines so that all records with the same key meet. It is the slow and costly step.
- **Fault tolerance**: if a worker fails, its tasks are re-run elsewhere. The engine remembers how each piece was made.

**Where you meet it.** Spark, Apache Flink, Dask, Ray, and cloud services built on them prepare the data behind recommendation systems, fraud models and language models. When a [[etl|pipeline's]] data outgrows one machine, this is the next step. These engines are [[distributed|distributed systems]] designed for data jobs.

**What it is not.** It is not a database that answers one query quickly, and it is not free: coordination, network traffic and failures add overhead.

**How to think about it.** Ask first whether you need it. A modern server can hold hundreds of gigabytes of memory and many cores, and tools such as DuckDB and Polars can process data of that size on one machine. Move to a cluster when the data is in the terabytes, or when the job is so heavy that one machine would take days.

?? Which step in a distributed job is usually the slowest and most costly?
- Reading the program.
- *The shuffle, which moves records between machines so those with the same key meet.
- The map step.
- Starting the cluster.
>> Moving data across the network is far slower than computing on data that is already in place.

## 3
**Word count, the classic example.** Two machines each hold part of a text.

- Machine A: "to be or not"
- Machine B: "to be is to do"

**Map.** Each machine turns its words into pairs (word, 1) and adds up locally:

| Machine | Local result |
|---|---|
| A | to 1, be 1, or 1, not 1 |
| B | to 2, be 1, is 1, do 1 |

**Shuffle.** Send each word to the machine responsible for it, say words a to l to machine 1, m to z to machine 2.

**Reduce.** Add up what arrived: be $1+1=2$, do 1, is 1, not 1, or 1, to $1+2=3$.

Because B added locally first ("to" 2, not "to" 1, "to" 1), less data crossed the network. This is called a **combiner** and often matters a lot.

**How much faster?** Reading a 1 TB dataset at 200 MB/s from one disk takes about $10^{12} / (2 \times 10^8) = 5{,}000$ seconds, about 83 minutes. Spread over 100 machines, each reading 10 GB: about 50 seconds, ideally. Real speed-up is lower because of shuffling, uneven pieces and start-up time, but the principle holds.

**Failures.** If each machine fails 0.1% of days independently, then with 1,000 machines running a day-long job, the chance that at least one fails is $1 - 0.999^{1000} \approx 63\%$. Failures are normal at that scale, so the engine must handle them.

?? In the word-count example, why does adding up locally before the shuffle help?
- It makes the answer different.
- *Less data has to be sent over the network.
- It removes the reduce step.
- It reduces the number of words in the text.
>> Machine B sends "to 2" in one pair instead of two separate "to 1" pairs.

## 4
```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("daily-features").getOrCreate()
tx = spark.read.parquet("s3://bank-data/transactions/")          # lazy: nothing read yet

daily = (tx.filter(F.col("amount") > 0)
           .groupBy("card_id", F.to_date("time").alias("day"))
           .agg(F.count("*").alias("n_tx"), F.sum("amount").alias("total")))

daily.write.mode("overwrite").partitionBy("day").parquet("s3://bank-data/features/daily/")
```

**How it runs.** Spark builds a plan from your code, optimises it (the Catalyst optimiser pushes filters early and reads only needed columns of Parquet, see [[data-formats]]), and cuts it into **stages** at each shuffle. Each stage runs as many **tasks**, one per partition.

**Things to tune and debug.**

| Problem | Symptom | Usual remedy |
|---|---|---|
| Data skew | one task far slower than the rest (one popular key) | salt the key, or split the hot key |
| Too many small files | slow reads, heavy overhead | compact files to hundreds of MB |
| Too few or too many partitions | idle cores, or tiny tasks | aim for about 100 to 200 MB per partition |
| Out of memory | executors killed | more partitions, less data per task |
| Wide shuffles | slow stages | filter early, broadcast small tables |

**Broadcast join.** To join a huge table with a small one, send the small one to every worker, avoiding a shuffle of the big one.

**Alternatives.** Dask and Ray give Python-native parallelism (Ray Data is often used to prepare training data for deep learning). Flink is strong at streaming ([[ingestion]]). DuckDB and Polars handle data of hundreds of gigabytes on one machine. Cloud warehouses offer SQL over huge tables without a cluster to manage ([[sql]]).

**Costs.** Clusters bill by the hour. Use spot instances for fault-tolerant jobs, shut idle clusters down, and measure cost per job ([[cost]]).

?? One task in a Spark stage takes ten times longer than the others. What is the likely cause?
- The cluster is too fast.
- *Data skew: one key has far more records than the rest.
- Parquet is being used.
- The program has no filter.
>> The stage finishes only when its slowest task does, and a hot key puts too much work on one task.

## 5
**Origins.** MapReduce (Dean and Ghemawat, 2004) made large-scale processing accessible with two simple operations and automatic recovery. Its open-source cousin, Hadoop, spread the model widely. Zaharia and colleagues (2012) introduced Resilient Distributed Datasets, collections that remember how they were computed so lost pieces can be rebuilt, which let Spark keep data in memory without losing fault tolerance.

**Preparing data for language models.** The biggest data jobs in AI today prepare training text. The Dolma corpus (Soldaini and colleagues, 2024) provided about three trillion tokens, with its curation tools released openly, and FineWeb (Penedo and colleagues, 2024) released about 15 trillion tokens of filtered web text together with experiments on which filters help. These jobs read web crawls, extract text, detect languages, filter by quality, remove near-duplicates ([[dedup]]) and shard the result ([[sharding]]), over thousands of cores for days.

**GPU and AI-native engines.** Frameworks such as Ray Data schedule steps that need GPUs, for instance to caption images or to score text quality with a model, in the same job as CPU steps. Streaming datasets directly to training chips avoids storing a second copy.

**Challenges.** Skew, cost, and reproducibility: a result that depends on the order in which a cluster happened to run tasks is hard to debug.

Open: pipelines that mix CPU and GPU work efficiently, tracking exactly which data went into a model ([[data-versioning]]), and how much of this work can be done by smaller, simpler tools.

?? What was the key idea of Resilient Distributed Datasets (Zaharia and colleagues, 2012)?
- Storing everything on tape.
- *Datasets that remember how they were computed, so lost pieces can be rebuilt, allowing in-memory work with fault tolerance.
- Removing the need for a cluster.
- Using only one machine.
>> Recording the steps that made each piece means a failure can be repaired by recomputing, not by keeping copies.

@@ polynomial
say: Polynomial regression adds squared, cubed and higher powers of an input as extra features, so a method that fits straight lines can fit curves.
mixup: A polynomial fit is still linear regression. The curve is bent in the input, but the model is a straight-line sum of its features, which is why the same simple method and its neat formulas still apply. And a higher degree is not better: it chases noise.
real: In 1901 the German mathematician Carl Runge showed that fitting a high-degree polynomial through evenly spaced points on a smooth function can go badly wrong: the curve matches at the points but swings wildly between them near the ends. Runge's example, the function 1/(1 + 25x²) on the interval from −1 to 1, is still the standard warning against using too high a degree.

## 1
A straight ruler can draw a line, but not a hill. Yet you can draw a hill if you are allowed to bend the ruler. Not by changing how you draw, but by giving yourself more tools: a line, and also a curve that bends once, and another that bends twice.

Polynomial regression does exactly this. Suppose you want to predict a ball's height over time. Height is not a straight line in time: it rises, then falls. So you give the method more ingredients: the time, and the time multiplied by itself. Mixing those two in the right amounts makes an arch.

The method itself stays the same simple "draw the best straight combination". We changed what we feed it. That is the trick: **adding squared and cubed copies of an input lets a straight-line method fit curves.**

?? How does polynomial regression fit a curve?
- By drawing it freehand.
- *By adding powers of the input, such as squares and cubes, as extra features for a linear method.
- By ignoring the data.
- By using a different kind of computer.
>> The curve comes from the features, while the fitting method stays linear.

## 2
**Polynomial regression** predicts a number $y$ from an input $x$ as a sum of powers of $x$:

$$\hat{y} = w_0 + w_1 x + w_2 x^2 + \dots + w_d x^d$$

The highest power $d$ is the **degree**. It is [[regression|linear regression]] on the features $x, x^2, \dots, x^d$: the curve is bent in $x$, but the model is linear in the weights $w$. That is why the usual neat solutions still work ([[closed-form]]).

**The choice of degree.**

- Degree 1: a straight line. May **underfit**, missing a real curve ([[underfitting]]).
- Degree 2: a single bend, a parabola. Fits arches and bowls.
- High degree: wiggly, matches the training points but chases noise and **overfits** ([[overfitting]]).

**Where you meet it.** Trend lines in spreadsheets, calibration curves for instruments, fitting engineering and physical data, and finance curves. Fits of a few degrees are common; very high degrees are almost never a good idea.

**What it is not.** Not a different learning method. It is a lesson in **feature engineering** ([[feature-eng]]): choose better inputs and a simple model can do a lot.

**How to think about it.** Adding a feature is adding a direction the model can move in. This is also the seed of [[kernels]]: a kernel lets a method behave as if it had added all the polynomial features, without writing them out. The same thought, nonlinear in the input and linear in the weights, runs from here through [[feature-maps]] to the last layer of a neural network. And the trade-off between too stiff and too wiggly is the [[bias-variance]] trade-off.

?? Why is a polynomial fit called "linear" regression?
- Because the curve is a straight line.
- *Because the model is linear in its weights, even though it bends in the input.
- Because it only uses one input.
- It is not.
>> The weights multiply the features and are added, which keeps the fitting problem linear.

## 3
**Three points, two models.** Data: $(0, 1)$, $(1, 2)$, $(2, 5)$.

**Straight line.** $\bar{x} = 1$, $\bar{y} = 8/3 \approx 2.667$.

$$\text{slope} = \frac{\sum (x-\bar{x})(y-\bar{y})}{\sum (x-\bar{x})^2} = \frac{(-1)(-1.667) + 0 + (1)(2.333)}{2} = \frac{4}{2} = 2$$

Intercept $= 2.667 - 2 \times 1 = 0.667$. Predictions: 0.667, 2.667, 4.667. Errors: $+0.333$, $-0.667$, $+0.333$. Sum of squared errors:

$$0.111 + 0.444 + 0.111 = 0.667$$

**Add an $x^2$ feature.** The features for each point are $(1, x, x^2)$. Try $w = (1, 0, 1)$, that is $\hat{y} = 1 + x^2$:

| x | $1 + x^2$ | actual |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 2 | 2 |
| 2 | 5 | 5 |

Exact fit: squared error 0.

**Be careful.** With 3 points, a degree-2 polynomial always fits perfectly, whatever the data. With $n$ points, degree $n-1$ always hits every point. A perfect fit is a warning, not a prize.

**Extrapolation.** At $x = 10$ the line predicts $0.667 + 20 = 20.67$ and the parabola $101$. The two models agree on the data and disagree wildly outside it. Polynomials are poor at predicting beyond the range they have seen.

?? Three points can always be fitted exactly by a polynomial of which degree?
- Degree 0
- Degree 1
- *Degree 2
- Degree 10
>> A polynomial of degree n − 1 has n weights, enough to pass through any n points with different x values.

## 4
```python
import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import Ridge
from sklearn.model_selection import cross_val_score

for degree in range(1, 11):
    model = make_pipeline(PolynomialFeatures(degree, include_bias=False),
                          StandardScaler(),            # powers have wildly different scales
                          Ridge(alpha=1.0))            # shrink weights to tame wiggles
    score = cross_val_score(model, X, y, cv=5, scoring="neg_root_mean_squared_error").mean()
    print(degree, -score)
```

Choose the degree where the cross-validated error is lowest, not the training error ([[cross-validation]], [[validation-set]]).

**Problems and fixes.**

| Problem | Why | Fix |
|---|---|---|
| Huge, unstable weights | $x^{10}$ is enormous when $x = 10$ | scale inputs first ([[feature-scaling]]) |
| Features nearly copies of each other | $x$, $x^2$, $x^3$ are strongly correlated | use orthogonal polynomials, or regularise ([[regularisation]]) |
| Wild swings at the edges | Runge's phenomenon | lower degree, or splines |
| Poor extrapolation | polynomials shoot to infinity | do not extrapolate; consider other forms |
| Many inputs | features grow fast: with $p$ inputs and degree $d$, $\binom{p+d}{d}$ terms | restrict to low degree or use a kernel |

For example, with 10 inputs and degree 3 there are $\binom{13}{3} = 286$ features including the constant, and with 100 inputs, $\binom{103}{3} = 176{,}851$.

**Better alternatives for curves.** **Splines** fit low-degree pieces joined smoothly, and are much more stable. **Generalised additive models** fit a smooth curve per input. For high-dimensional data, tree ensembles or neural networks.

**Interpolation tip.** If you must interpolate over an interval, use points bunched near the ends (Chebyshev nodes), which tames the swings that evenly spaced points cause.

?? Why should you scale inputs before a high-degree polynomial fit?
- It makes the curve straight.
- *Powers of x differ enormously in size, which makes the fit numerically unstable.
- Scaling removes noise.
- It is required by law.
>> Without scaling, $x^{10}$ dwarfs $x$, and tiny changes in the data can swing the weights.

## 5
**Why polynomials?** Weierstrass (1885) proved that any continuous function on an interval can be approximated as closely as you like by a polynomial. So in principle the family is rich enough; the trouble lies in finding the right one from noisy data. Taylor series ([[taylor]]) are the local version: a function near a point looks like a low-degree polynomial.

**To neural networks.** Universal approximation results for neural networks (Cybenko, 1989; Hornik, 1989) are the same kind of statement, with a different building block ([[universal-approx]]). A network can be seen as learning its own features, where polynomial regression chooses them by hand.

**Bigger than the data.** Classic advice says a model with more parameters than data points must overfit. Belkin and colleagues (2019) showed with models including random features that test error can rise, peak near the point where the model just fits the data exactly, and then fall again as the model grows further: the "double descent" curve ([[double-descent]]). Polynomial and random-feature fits are the clean laboratory for studying it, since the maths is tractable.

**Features in the machine-learning toolbox.** Kernel methods (the polynomial kernel) reach the same fits without spelling out the features. Fourier features, splines and learned embeddings change the family but keep the same recipe: bend the input, keep the fit linear.

Open: why very large models generalise even when they can fit noise, and how far the simple models that we can analyse fully explain the ones that we cannot.

?? What did Weierstrass (1885) prove about polynomials?
- That all polynomials are straight lines.
- *That any continuous function on an interval can be approximated as closely as desired by a polynomial.
- That high degrees always give the best fit to noisy data.
- That polynomials cannot approximate curves.
>> Polynomials are expressive enough in principle, but choosing the right one from noisy data is the hard part.

@@ random-forests
say: A random forest trains hundreds of decision trees, each on a random sample of rows and a random choice of features at every split, and lets them vote.
mixup: A random forest is not one big tree, and its trees are not carefully tuned. Each tree is deliberately a little different and a little overfitted; the strength comes from averaging many different guesses, which cancels their individual mistakes.
real: Microsoft's Kinect sensor, launched in 2010 for the Xbox 360, had to work out where a player's head, hands and feet were from a depth image, fast enough for games. Shotton and colleagues (2011) did this with randomised decision forests, trained on a large collection of images, many of them computer-generated, and the work won the best paper award at the CVPR conference that year. A forest suited the job because each tree's decisions are just a few quick comparisons.

## 1
Suppose you want to guess how many sweets are in a jar. Ask one person and you might be far off. Ask two hundred people and average their guesses, and the answer is often startlingly close, because one person's over-guess is cancelled by another's under-guess.

A **random forest** does this with decision trees. A single tree asks a chain of yes-or-no questions and ends in a decision, but one tree is easily thrown off by oddities in its data. So we grow hundreds of trees. We make each one slightly different, by showing it a different random sample of the examples and letting it consider only some of the questions at each step. Then all the trees vote.

The odd mistakes of one tree are outvoted by the others. The sensible pattern, which most trees find, wins.

?? Why do we make each tree in the forest slightly different?
- To make training slower.
- *So their mistakes differ and cancel out when the trees vote.
- Because identical trees cannot be built.
- To reduce the number of features.
>> Averaging only helps if the guesses are not all wrong in the same way.

## 2
A **random forest** is an ensemble of [[trees|decision trees]] ([[ensembles]]). To build it:

1. **Resample rows.** For each tree, draw a random sample of the training rows, with replacement. This is [[bagging]]: each tree sees a slightly different version of the data.
2. **Randomise features.** At every split in a tree, consider only a random subset of the features, for instance the square root of their number, and pick the best question among those.
3. **Grow each tree deep**, with the usual [[cart]] method, until its leaves are nearly pure.
4. **Combine.** For classification, vote; for regression, average.

**Why it works.** A single deep tree has low bias but high variance: it overfits. Averaging many trees keeps the low bias and cuts the variance ([[bias-variance]]). The random choice of features matters because without it all the trees would pick the same strong features at the top, and make correlated errors that do not cancel.

**Where you meet it.** Credit scoring, medicine, ecology, remote sensing, fraud and many business tables. It needs little tuning, handles mixed kinds of features and non-linear patterns, and rarely does badly.

**What it is not.** It is not a single readable tree. It is far harder to explain than one tree, though it can report which features mattered ([[explain-predictions]]). And it is not the same as [[boosting]], where trees are built one after another, each fixing the last one's errors.

**How to think about it.** Variance reduction by committee. The more different and the more individually decent the members, the better the committee.

?? What is the job of randomly choosing features at each split?
- To make each tree smaller.
- *To make the trees less alike, so their errors are less correlated and cancel better.
- To remove useless features permanently.
- To speed up voting.
>> Without it, every tree would split on the same strong features and make the same mistakes.

## 3
**Bootstrap sampling.** A tree trains on $n$ rows drawn with replacement from $n$. The chance a particular row is never picked is

$$\left(1 - \tfrac{1}{n}\right)^n \to e^{-1} \approx 0.37.$$

So each tree skips about 37% of the rows. Those rows are its **out-of-bag** examples, and predicting each row using only the trees that never saw it gives a free test estimate with no separate validation set.

**Voting.** Three trees, each right 70% of the time, with independent errors. The majority is right if at least two are:

$$0.7^3 + 3 \times 0.7^2 \times 0.3 = 0.343 + 0.441 = 0.784.$$

With many more independent trees, accuracy would approach 100%. But real trees' errors are correlated, which limits the gain.

**How correlation limits the gain.** If each tree's prediction has variance $\sigma^2$ and any two trees have correlation $\rho$, the average of $B$ trees has variance

$$\rho\,\sigma^2 + \frac{1-\rho}{B}\,\sigma^2.$$

Take $\sigma^2 = 1$ and $B = 100$:

| $\rho$ | Variance of the forest |
|---|---|
| 0.5 | $0.5 + 0.005 = 0.505$ |
| 0.1 | $0.1 + 0.009 = 0.109$ |

Adding more trees cannot push below $\rho\sigma^2$. Only making trees less correlated helps further, which is exactly why random feature choice is part of the method.

?? In the variance formula, what stops the forest's variance falling to zero as trees are added?
- The number of rows.
- *The correlation between trees: the term ρσ² stays however many trees you add.
- The depth of the trees.
- The learning rate.
>> Averaging removes independent noise but not the part that all trees share.

## 4
```python
from sklearn.ensemble import RandomForestClassifier

rf = RandomForestClassifier(
    n_estimators=500,          # more trees never hurt accuracy, only time and memory
    max_features="sqrt",       # features tried per split
    min_samples_leaf=3,        # smooths the trees; raise on noisy data
    class_weight="balanced_subsample",   # helps with rare events such as fraud
    oob_score=True,
    n_jobs=-1, random_state=0,
).fit(X_train, y_train)
print(rf.oob_score_)           # estimate of accuracy from out-of-bag rows
```

**Main settings.**

| Setting | Effect |
|---|---|
| `n_estimators` | more trees: lower variance, flat returns after a few hundred |
| `max_features` | smaller: less correlated trees, but each is weaker; try $\sqrt{p}$ or $p/3$ |
| `min_samples_leaf`, `max_depth` | control how much each tree overfits |
| `max_samples` | rows per tree; lower gives more variety and faster training |

**Strengths.** No scaling needed; handles non-linear effects and interactions; works with little tuning; trains in parallel (each tree is independent); gives out-of-bag error.

**Weaknesses.** Big models (hundreds of trees, each with thousands of nodes); slower to predict than a linear model; cannot extrapolate beyond the range of the training targets (a tree predicts averages of values it has seen); impurity-based importances are biased towards features with many distinct values, so prefer permutation importance ([[feature-selection]]).

**Probabilities.** The share of trees voting for a class is a rough probability, often not well calibrated; check and calibrate if you need real probabilities ([[calibration]]).

**Versus boosting.** Gradient-boosted trees (XGBoost, LightGBM) often score a little higher when well tuned, but are fussier. A forest is a strong, hard-to-break baseline.

**Failure modes.** Leaky features give a forest an easy ride ([[leakage]]); heavy class imbalance needs weights or resampling; and a forest trained on old data does not warn you when the world has changed ([[drift]]).

?? Why can a random forest not predict values far outside its training range?
- Because it has too many trees.
- *Each tree predicts an average of target values it has seen, so it cannot go beyond them.
- Because it ignores the features.
- Because it uses logarithms.
>> Leaves hold averages of training targets, so predictions stay within their range.

## 5
**Origins.** Ho (1995) proposed random decision forests built on random subsets of features. Breiman (2001) combined that with bagging (his own 1996 method), added out-of-bag error and feature importance, and gave the method its name and a bound on its error in terms of the strength of the trees and their correlation, the same trade-off seen above.

**Still strong on tables.** Grinsztajn, Oyallon and Varoquaux (2022) compared tree-based models and deep networks on a set of medium-sized tabular datasets and found that tree-based models, including random forests and gradient-boosted trees, still generally came out ahead, even before counting their lower tuning cost. For rows and columns, the forest is a baseline everything else must beat.

**Beyond prediction.** Wager and Athey (2018) developed causal forests, which estimate how the effect of a treatment varies between people and come with confidence intervals ([[causality]]). Isolation forests (Liu and colleagues, 2008) use random trees to find unusual points ([[anomaly]]).

**Theory.** Scornet, Biau and Vert (2015) proved that Breiman's original forests are consistent for regression when the true function is a sum of effects of single inputs (an additive model), meaning the forest approaches the true function with enough data. Why the full practical recipe works so well is still partly open.

Open: honest uncertainty from forests, fair and explainable forests for regulated decisions, and why deep learning has not displaced them on tables.

?? What did Grinsztajn, Oyallon and Varoquaux (2022) find?
- Deep networks always beat trees on tables.
- *On medium-sized tabular datasets, tree-based models still generally outperformed deep networks.
- Random forests cannot work on tables.
- Tables cannot be modelled.
>> Trees handle uneven, mixed features on tables well, and need little tuning.

@@ stacking
say: Stacking trains one model to combine the predictions of several other models, learning which to trust and when.
mixup: Stacking is not just averaging, and it is not free. The combining model must learn from predictions the base models made on data they had not seen; if it learns from their predictions on their own training data, it trusts whichever model overfits most.
real: The Netflix Prize ended in 2009 when the team BellKor's Pragmatic Chaos won one million dollars for beating Netflix's own movie-recommendation system by 10%. Their winning entry was a blend of a very large number of models. Netflix later wrote that it had not put the full winning solution into use, because the extra accuracy did not justify the engineering effort to run it.

## 1
Picture a panel of three doctors looking at the same scan. One is brilliant with bones, one with hearts, one with lungs. A hospital manager who knows this does not simply average their opinions. She learns: when it is a bone question, listen mostly to the first.

**Stacking** does this with models. Several different models each make a prediction. Then a final, small model is trained to look at all their predictions and decide how to combine them. It learns who is reliable for what.

The final model never sees the raw data directly, just the opinions of the others, and its job is to turn a panel of good guesses into a better one.

?? What does the final model in stacking do?
- It collects the raw data.
- *It learns how to combine the other models' predictions.
- It deletes the weakest model.
- It repeats the first model.
>> Its inputs are the base models' predictions, and its output is the combined one.

## 2
**Stacking** (stacked generalisation) is an [[ensembles|ensemble]] method in two levels.

- **Level 0, base models.** Several different models, such as a [[random-forests|random forest]], a [[logistic|logistic regression]] and a neural network, each predict the target.
- **Level 1, meta-model.** A model whose inputs are the base models' predictions, and whose target is the true label. It learns how much to trust each.

**The key rule.** The meta-model must be trained on predictions the base models made on data they were not trained on. Otherwise a model that has simply memorised its training data looks perfect, and the meta-model gives it all the weight. The standard way to get honest predictions is [[cross-validation]]: split the data into folds, train each base model on all but one fold, predict the held-out fold, and repeat. Stack those held-out predictions to train the meta-model.

**How it differs from other ensembles.**

- [[bagging]] and random forests: many copies of the same kind of model, averaged.
- [[boosting]]: models built in sequence, each correcting the last.
- Stacking: different kinds of models, combined by a learned rule.

**Where you meet it.** Winners of data-science competitions, and a few production systems where a small accuracy gain is worth the cost.

**How to think about it.** Stacking pays when the base models make *different* mistakes. Combining ten near-copies adds nothing; combining a tree, a linear model and a neural network, which see the data in different ways, often adds a lot. It is a second round of learning, with a few honest predictions as its data, so it should be kept simple.

?? Why must the meta-model learn from held-out predictions?
- Held-out predictions are cheaper.
- *Otherwise it would trust the base model that overfits most, because that one looks best on its own training data.
- The meta-model cannot read training data.
- It makes the base models faster.
>> Predictions on training data are flattered by memorisation and do not show real reliability.

## 3
**A tiny example.** Six cases with true outcomes $y = (1, 0, 1, 0, 1, 0)$. Two models give probabilities:

| Case | Truth | Model A | Model B | Average |
|---|---|---|---|---|
| 1 | 1 | 0.9 | 0.5 | 0.70 |
| 2 | 0 | 0.1 | 0.4 | 0.25 |
| 3 | 1 | 0.9 | 0.4 | 0.65 |
| 4 | 0 | 0.6 | 0.1 | 0.35 |
| 5 | 1 | 0.4 | 0.9 | 0.65 |
| 6 | 0 | 0.5 | 0.1 | 0.30 |

A is good on cases 1 to 3 and poor on 4 to 6; B is the reverse. Mean squared error:

- A: $(0.01 + 0.01 + 0.01 + 0.36 + 0.36 + 0.25)/6 = 1.00/6 \approx 0.167$
- B: $(0.25 + 0.16 + 0.36 + 0.01 + 0.01 + 0.01)/6 = 0.80/6 \approx 0.133$
- Average: $(0.09 + 0.0625 + 0.1225 + 0.1225 + 0.1225 + 0.09)/6 = 0.61/6 \approx 0.102$

The simple average beats both, because their errors fall in different places. A meta-model could do better still if it can learn *when* each is right, for instance if it also sees a feature such as the transaction type.

**Out-of-fold predictions.** With 5 folds, each base model is trained 5 times, each time on 80% of the rows. Every row gets one prediction from a model that never saw it. A fraud dataset of 100,000 rows, three base models and 5 folds means 15 base trainings, plus a final fit of each on all rows for use at prediction time.

?? Why does the plain average beat both models here?
- Averages are always best.
- *Their errors fall on different cases, so they partly cancel.
- Model A is correct on every case.
- The truth values were changed.
>> Where A is wrong B is mostly right, and the average dilutes each one's mistakes.

## 4
```python
from sklearn.ensemble import StackingClassifier, RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

stack = StackingClassifier(
    estimators=[("rf", RandomForestClassifier(n_estimators=300, n_jobs=-1)),
                ("gb", HistGradientBoostingClassifier()),
                ("lr", make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)))],
    final_estimator=LogisticRegression(),     # simple, regularised meta-model
    cv=5,                                     # out-of-fold predictions for the meta-model
    stack_method="predict_proba",
    passthrough=False,                        # True also feeds raw features to the meta-model
)
stack.fit(X_train, y_train)
```

**Design choices.**

- **Diverse bases**: different algorithms and different feature views, not ten forests.
- **Simple meta-model**: logistic or ridge regression, often with non-negative weights. A complex meta-model overfits the few honest predictions it has.
- **Passthrough**: feeding raw features to the meta-model can help, but invites overfitting.
- **Time series and grouped data**: use time-aware or grouped folds, or the out-of-fold predictions will leak ([[leakage]]).
- **Check the gain**: compare the stack with the best single model on a separate test set ([[test-set]]). A gain of a few tenths of a percent may not be worth it.

**Costs.**

| Cost | Why |
|---|---|
| Training time | each base model is trained several times |
| Serving latency | all base models must run at prediction time |
| Maintenance | many models, many versions, many things to monitor |
| Explainability | harder to say why a prediction was made |

**Failure modes.** Leakage between folds; base models too alike; a meta-model that overfits; and a stack that drifts when one base model's inputs change ([[drift]]). In production, consider whether the same effect could be had from one good gradient-boosted model.

?? What is the risk of using a very complex meta-model?
- It will be too fast.
- *It can overfit the limited honest predictions it learns from.
- It cannot take predictions as input.
- It makes the base models worse.
>> Level 1 has the same number of rows as level 0 but fewer informative signals, so keep it simple.

## 5
**Origins.** Wolpert (1992) introduced stacked generalisation, and Breiman (1996) studied stacked regressions, finding that constraining the combining weights to be non-negative improved results. Van der Laan, Polley and Hubbard (2007) named the cross-validated version the "Super Learner" and proved it performs nearly as well as the best combination available in the library of candidates.

**In practice.** AutoML systems such as AutoGluon (Erickson and colleagues, 2020) stack several layers of models by default, and tabular competitions are often won by blends. The Netflix experience, though, shows the gap between winning and shipping: gains must exceed the cost of running and maintaining many models.

**Modern echoes.** Combining several language models, each checking the others, follows the same idea. Mixture-of-Agents (Wang and colleagues, 2024) had several models draft answers and a final model combine them, and it scored better than single models on some benchmarks. Routers choose which model answers each question ([[model-routing]]), and judge models score drafts ([[llm-judge]]). The caution from stacking carries over: the combiner must be tested on cases the members have not seen, and members must be different enough to help.

**Open questions.** How to build ensembles of large models that are cheap enough to run; how to choose diverse members automatically; and whether one large model can absorb the gain of an ensemble through [[distillation]].

?? What did Van der Laan, Polley and Hubbard (2007) show about the Super Learner?
- That stacking never works.
- *That a cross-validated stack performs about as well as the best combination of its candidate models.
- That one model always beats an ensemble.
- That cross-validation should be avoided.
>> It gave a theoretical guarantee for stacking done with cross-validation.

@@ k-means
say: k-means finds k cluster centres by repeating two steps: assign each point to its nearest centre, then move each centre to the average of its points.
mixup: k-means does not discover the "true" number of groups, and it does not find groups of any shape. You must choose k in advance, and it works best on round, similar-sized clusters; for other shapes it still gives an answer, which can be misleading.
real: Stuart Lloyd, working at Bell Labs in 1957, devised the procedure now called k-means as a way to digitise signals, though his note was not formally published until 1982. James MacQueen gave it the name k-means in 1967. It has been used ever since to group customers, compress images and speed up search in large collections of vectors.

## 1
Imagine a town with no shops, and you are allowed to open two. Where do you put them? A sensible way: guess two spots. Each household walks to its nearest shop. Then, looking at the households each shop serves, you move each shop to the middle of its own customers. Now some households are closer to the other shop, so they switch. Move the shops to the middle again. After a few rounds, nothing changes: each shop sits in the middle of its customers.

That is **k-means**. The "k" is the number of shops, or groups, you ask for. The houses are your data points. The method alternates between two easy steps, assigning and moving, until the groups settle.

You end with k groups of similar items, and no one had to label anything.

?? In k-means, what does "moving the shop to the middle of its customers" mean?
- Moving it to the biggest house.
- *Setting each centre to the average position of the points assigned to it.
- Removing the shop.
- Choosing a random new place.
>> The centre of a cluster is the average of its members.

## 2
**k-means** is a method of [[clustering]]: finding groups in data with no labels. Given points and a number $k$:

1. Pick $k$ starting centres.
2. **Assign**: each point joins its nearest centre.
3. **Update**: each centre moves to the [[average]] of the points assigned to it.
4. Repeat 2 and 3 until nothing changes.

It always stops, because each step can only lower (or keep) the total squared distance from points to their centres, and there are finitely many ways to assign points.

**Where you meet it.** Grouping customers by behaviour, compressing colours in an image, creating "visual words", and building the indexes for fast searches in huge collections of vectors ([[ann]]). It is also the starting point for [[gmm|mixture models]].

**What it is not.**

- It does not choose $k$ for you.
- It is not guaranteed to find the best grouping: the answer depends on the starting centres, so you run it several times.
- It assumes clusters that are roughly round and of similar size. Long thin shapes, rings or very different densities defeat it ([[density-clustering]]).
- It uses distance, so features must be on comparable scales ([[feature-scaling]]).

**How to think about it.** k-means is **compression**: it summarises thousands of points by k representatives. Each point is replaced by its nearest representative. That is why it turns up wherever you need to shrink a huge set of vectors into something manageable. It is also **the simplest case of a bigger idea**: a mixture model does the same job, but with soft assignments and clusters of varying shape.

?? What stays fixed once you run k-means?
- The number of points that are in each cluster.
- *The number of clusters k, which you chose in advance.
- The shape of each cluster.
- The starting centres.
>> k-means does not choose k; the answer depends on the value you provide.

## 3
**By hand, in one dimension.** Points: 1, 2, 4, 9, 10, 11. Choose $k = 2$ with starting centres 1 and 4.

**Round 1.** Assign: 1 and 2 are nearest the centre 1; 4, 9, 10, 11 are nearest the centre 4 (for 2, the distance to 1 is 1 and to 4 is 2). Update: new centres $1.5$ and $(4+9+10+11)/4 = 8.5$.

**Round 2.** Assign using 1.5 and 8.5. The point 4 is 2.5 from 1.5 and 4.5 from 8.5, so it moves to the first cluster. Clusters: $\{1, 2, 4\}$ and $\{9, 10, 11\}$. Update: centres $7/3 \approx 2.33$ and $10$.

**Round 3.** Point 4: distance 1.67 from 2.33, 6 from 10. Nothing moves: converged.

**Quality: inertia**, the sum of squared distances to centres.

- Cluster 1: $(1-2.33)^2 + (2-2.33)^2 + (4-2.33)^2 = 1.78 + 0.11 + 2.78 = 4.67$
- Cluster 2: $1 + 0 + 1 = 2$
- Total: $6.67$

With $k = 1$ the centre is the mean $6.17$ and the inertia is about $94.8$. So $k = 2$ lowers the inertia from 94.8 to 6.7: a huge drop. Adding a third cluster would lower it less. The **elbow method** looks for where the drop levels off.

?? In the example, why does point 4 change cluster in round 2?
- It was removed.
- *The centres moved, and 4 is now closer to 1.5 than to 8.5.
- It is the largest point.
- Because k changed.
>> After the first update the left centre sits at 1.5, which is nearer to 4 than the right centre at 8.5.

## 4
```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

X = (X - X.mean(0)) / X.std(0)               # scale first: distances are the method
for k in range(2, 10):
    km = KMeans(n_clusters=k, init="k-means++", n_init=10, random_state=0).fit(X)
    print(k, km.inertia_, silhouette_score(X, km.labels_))

# the whole algorithm, in a few lines
def lloyd(X, centres, iters=100):
    for _ in range(iters):
        d = ((X[:, None, :] - centres[None, :, :]) ** 2).sum(-1)    # (n, k) squared distances
        labels = d.argmin(1)
        new = np.array([X[labels == j].mean(0) if (labels == j).any() else centres[j]
                        for j in range(len(centres))])
        if np.allclose(new, centres): break
        centres = new
    return labels, centres
```

**Starting well.** Random starts can give poor answers. **k-means++** (Arthur and Vassilvitskii, 2007) picks the first centre at random and each next one with probability proportional to its squared distance from the nearest chosen centre, spreading the starts out and carrying a guarantee on quality. Run several starts (`n_init`) and keep the lowest inertia.

**Choosing k.** Elbow plots of inertia; the **silhouette score** (how much closer a point is to its own cluster than to the next nearest, from $-1$ to $1$); or a use-driven choice, such as "we can afford five campaigns".

**Cost.** Each round takes about $n \times k \times d$ operations for $n$ points of dimension $d$. For big data use **mini-batch k-means** (Sculley, 2010), which updates centres from small random batches, or a GPU library such as FAISS.

**Failure modes.**

| Problem | Symptom | Remedy |
|---|---|---|
| Unscaled features | one feature dominates | standardise |
| Outliers | a centre is dragged away | remove, or use k-medoids |
| Non-round clusters | a ring split in half | density-based or spectral clustering |
| Empty clusters | a centre captures no points | re-seed from far points |
| High dimensions | all distances look alike ([[curse-dim]]) | reduce dimension first ([[dim-reduction]]) |

?? What is the purpose of k-means++ initialisation?
- To choose k automatically.
- *To spread the starting centres out, giving better and more reliable results.
- To make clusters round.
- To scale the features.
>> Well-separated starting centres avoid many poor local solutions.

## 5
**Theory.** Finding the best k-means grouping is NP-hard in general (Aloise and colleagues, 2009), so Lloyd's method is a heuristic that finds a local best. k-means++ comes with a guarantee that the expected cost is within a factor of order $\log k$ of the best possible (Arthur and Vassilvitskii, 2007).

**Inside AI systems.** Searching billions of vectors exactly is too slow, so indexes first cluster them with k-means and search only the nearest few clusters ([[vector-search]], [[ann]]). Product quantisation (Jégou, Douze and Schmid, 2011) runs k-means separately on slices of each vector, compressing it to a handful of bytes. In speech, HuBERT (Hsu and colleagues, 2021) used k-means clusters of audio features as training targets for a self-supervised model ([[self-supervised]]).

**Learned representations.** The idea of replacing a vector with its nearest member of a learned list, called a codebook, returns in discrete autoencoders, where the codebook is learned by gradient descent instead of Lloyd's steps.

**Alternatives.** Gaussian mixtures give soft assignments and elliptical clusters; spectral and density-based methods find non-round shapes; deep clustering learns the features and the clusters together.

Open: choosing $k$ in a principled way, clustering that is fair to groups, and clustering at the scale of the largest embedding collections.

?? What do vector indexes use k-means for?
- To train the language model.
- *To cluster vectors so a search only has to look inside the few clusters nearest the query.
- To translate queries.
- To remove duplicates exactly.
>> Searching a few nearby clusters is much cheaper than comparing against every vector.

@@ hierarchical-clustering
say: Hierarchical clustering repeatedly merges the two closest groups, building a tree that shows how the data groups together at every scale.
mixup: Hierarchical clustering does not give you one clustering; it gives a whole tree of them. You choose how many groups you want afterwards by cutting the tree, and the tree depends heavily on how you measure distance between groups.
real: In 1998 Michael Eisen, Paul Spellman, Patrick Brown and David Botstein, at Stanford, used hierarchical clustering to group yeast genes by how their activity rose and fell over time, and displayed the result as a coloured grid beside a tree. Genes that were switched on together, often because they do related jobs, ended up as neighbours. The paper helped make clustering a standard tool in genetics.

## 1
Think of how you would tidy a pile of photographs by hand. You first put the two most alike side by side, perhaps two shots of the same beach. Then you notice that another pair, of the same mountain, are close too. Next you put the beach pair near a seaside pair. You keep joining the nearest groups, until everything is in one big pile.

If you wrote down every joining, you would have a tree. At its bottom: single photographs. Above them: small groups of near-duplicates. Higher: holidays. At the top: everything.

That is **hierarchical clustering**. Unlike methods that need you to decide "I want five groups" at the start, it gives you the whole tree. Slice it low for many small groups, or high for a few big ones.

?? What does hierarchical clustering produce?
- A single list of five groups.
- *A tree showing how items merge into groups at every scale.
- A table of probabilities.
- A prediction of the next item.
>> You pick how many groups you want afterwards by cutting the tree.

## 2
**Hierarchical clustering** (agglomerative form) works from the bottom up:

1. Start with every point as its own cluster.
2. Find the two closest clusters and merge them.
3. Repeat until one cluster holds everything.

The record of merges is a **dendrogram**, a tree whose branch heights show the distance at which clusters joined. Cut it at a chosen height and the branches below become your clusters.

**What "closest" means.** You need a rule for the distance between two groups, the **linkage**:

- **Single**: the nearest pair, one from each group. Follows chains and can join clusters through a thin bridge.
- **Complete**: the farthest pair. Prefers compact, similar-sized groups.
- **Average**: the mean over all pairs. A compromise.
- **Ward**: merge the pair that increases total within-group spread the least. Tends to give neat, even groups.

**Where you meet it.** Biology (gene and species family trees), organising documents into topics, customer segmentation where you want to see structure at several levels, and heatmaps in research papers.

**What it is not.** It is not [[k-means]]: there is no k to choose in advance, no centres to move, and a merge can never be undone. It does not scale easily to millions of points.

**How to think about it.** The tree is a map of the data's structure. Long vertical branches mean clearly separate groups; short ones mean the data blends together. Read the heights, not just the shape. It is a close relative of [[clustering]] generally, and the same distance idea as in [[similarity]] decides what groups form.

?? What does a long branch in a dendrogram tell you?
- That the group is large.
- *That the clusters it connects were far apart before they merged.
- That the data has an error.
- That the clusters are identical.
>> Branch height is the distance at which the merge happened.

## 3
**Five points on a line.** A = 1, B = 2, C = 6, D = 8, E = 15. Use **single linkage** (distance between groups is the smallest gap).

| Step | Closest pair | Distance | New cluster |
|---|---|---|---|
| 1 | A, B | 1 | {A, B} |
| 2 | C, D | 2 | {C, D} |
| 3 | {A, B}, {C, D} | $\lvert 2 - 6 \rvert = 4$ | {A, B, C, D} |
| 4 | {A, B, C, D}, E | $\lvert 15 - 8 \rvert = 7$ | everything |

Five points need four merges: always $n - 1$.

Read as a tree: A and B join at height 1, C and D at height 2, those two groups join at height 4, and E joins last at height 7.

**Cutting.** Cut at height 5, and the clusters are {A, B, C, D} and {E}. Cut at 3, and they are {A, B}, {C, D} and {E}.

**Complete linkage** on the same points merges the same first two pairs, but the third merge happens at $\lvert 1 - 8 \rvert = 7$ (the farthest pair) and the last at $\lvert 1 - 15 \rvert = 14$. The shape of the tree changed, because the definition of "close" changed.

**Cost.** A naive method stores all pairwise distances, $n(n-1)/2$ of them. For 100,000 points that is about 5 billion numbers: too many. This is why the method is used on thousands or tens of thousands of points, not millions.

?? How many merges does hierarchical clustering make for 5 points?
- 5
- *4
- 10
- 2
>> Each merge reduces the number of clusters by one, from 5 down to 1.

## 4
```python
import numpy as np
from scipy.cluster.hierarchy import linkage, dendrogram, fcluster
from scipy.spatial.distance import pdist

X = np.array([1, 2, 6, 8, 15], dtype=float).reshape(-1, 1)   # 5 points, 1 feature
Z = linkage(pdist(X), method="single")       # each row: cluster a, cluster b, distance, size
labels = fcluster(Z, t=5, criterion="distance")      # cut the tree at height 5
dendrogram(Z)                                         # draw it (with matplotlib)
```

For real data use `method="ward"` (with Euclidean distance) as a default, or `"average"` with cosine distance for text embeddings. In scikit-learn, `AgglomerativeClustering(n_clusters=None, distance_threshold=..., linkage="ward")`.

**Choosing a cut.** Look for a large gap in the merge heights, then cut inside it. Check clusters with the silhouette score, and check that they make sense to a person.

**Speed.** The standard algorithm takes about $O(n^2)$ memory and up to $O(n^3)$ time; clever methods bring time to about $O(n^2)$ (Müllner, 2011; his fastcluster library, 2013). Beyond tens of thousands of points, reduce the data first, for instance by running k-means with many clusters and building the tree over the centres.

**Practical advice.**

- Scale features, as always with distances ([[feature-scaling]]).
- Pick the linkage to match the shape you expect: single for chains, Ward for compact groups.
- Single linkage suffers from chaining: one stray point can link two real clusters.
- Heatmaps: cluster rows and columns, then reorder them by the dendrogram so patterns show up.

**Failure modes.** A bad distance gives a meaningless tree; early merges cannot be undone, so one wrong merge spoils everything above it; and in high dimensions all distances look alike ([[curse-dim]]).

?? What is "chaining" in single linkage?
- Joining clusters in a fixed order.
- *A chain of close points linking two clusters that are otherwise far apart.
- Deleting outliers.
- Using several linkages together.
>> Single linkage uses only the nearest pair, so a thin bridge of points is enough to merge clusters.

## 5
**Older than machine learning.** Sokal and Michener (1958) used average linkage (UPGMA) to build trees of species from similarities, and Ward (1963) proposed his criterion. The method became a common way to draw trees of genes and species, later joined by methods built for evolution such as neighbour-joining and maximum likelihood, and Eisen and colleagues (1998) brought it to gene-expression data.

**A principled objective.** For years there was no clear question that hierarchical clustering answered. Dasgupta (2016) proposed a cost function for trees, rewarding trees that split dissimilar points high up and keep similar points together, and showed how to analyse algorithms against it. This started a line of work with approximation guarantees.

**Density and hierarchy.** HDBSCAN (Campello, Moulavi and Sander, 2013) combines hierarchical clustering with density, so it finds clusters of different densities and discards noise ([[density-clustering]]). It underlies the topic-finding tool BERTopic (Grootendorst, 2022), which clusters document embeddings and describes each cluster in words.

**For AI systems.** Hierarchies organise knowledge at several levels: GraphRAG (Edge and colleagues, 2024) groups a knowledge graph into communities at several levels, then summarises each, so a question can be answered from a broad overview or fine detail ([[graph-rag]]). Hierarchical structure in embeddings of words, concepts and documents is an active research area.

Open: tree-building that scales to billions of items, methods that choose the right cut automatically, and a firm theory of what makes a hierarchy "good".

?? What does HDBSCAN add to the hierarchical idea?
- It forces every point into a cluster.
- *It uses density, so it finds clusters of different densities and treats sparse points as noise.
- It removes the dendrogram.
- It requires k in advance.
>> Hierarchy plus density gives flexible clusters and a clear way to leave out noise.

