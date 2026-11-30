@@ clustering
say: Clustering finds natural groups in data that nobody has labelled, by putting similar things together.
mixup: Clustering does not discover the "true" groups. Different methods, settings and ways of measuring similarity give different groupings of the same data, and the algorithm will always return groups, even from data with none. Their meaning is for you to judge.
real: In 2000 Perou, Sørlie and colleagues measured the activity of thousands of genes in breast tumours and grouped the tumours by similarity of their patterns. The groups that emerged, including tumours with a "basal-like" pattern and others with a pattern linked to a particular hormone receptor, were later shown to have different outcomes. Nobody had labelled the subtypes beforehand: the patterns showed them.

## 1
Imagine tipping a bag of mixed buttons onto a table, with no instructions. You would probably start sorting: the big brown ones here, the tiny white ones there, the shiny gold ones in a third pile. Nobody told you the piles. You made them by noticing which buttons looked alike.

**Clustering** is teaching a computer to do the same with data. Give it a lot of customers, or news stories, or photos, and no labels. It puts similar ones together and leaves different ones apart. The piles it makes are called **clusters**.

Then it is your turn: you look at each pile and decide what it means. "These are weekend shoppers." "These are all about football."

?? What do you have to supply for clustering that you don't for sorting known categories?
- Labels for every example.
- *A way to measure how similar two examples are, and usually how many groups to look for.
- A list of the correct groups.
- Nothing at all.
>> Without labels, similarity is what defines a group.

## 2
**Clustering** groups examples so that those in the same group are more alike than those in different groups, using only their [[features]], not labels. It is the best-known kind of [[unsupervised]] learning ([[data]]).

**What it needs.**

- A **measure of similarity** or distance ([[similarity]]).
- An idea of what a group is: a blob around a centre ([[k-means]]), a tree of nested groups ([[hierarchical-clustering]]), or a dense region separated by empty space ([[density-clustering]]).
- Often, **the number of groups**, which you must choose.

**Where you meet it.** Customer segments, topics in news or reviews, photo albums grouped by person, groups of genes or proteins, and "similar player" lists in sport. With embeddings from large models, clustering is a quick way to explore any collection of text or images.

**What it is not.** It is not classification, where the groups are known in advance and labelled ([[classification]]). It does not say what a group means, and it cannot be marked right or wrong against an answer key.

**How to think about it.** Clustering is a way of looking, not a verdict. The results depend on what you measure, so scale matters ([[feature-scaling]]). The groups help you form ideas, which you then test. It also supports other tasks: finding the unusual points that belong to no group ([[anomaly]]) and choosing which few examples to label first ([[few-labels]]).

?? Why can't a clustering result be marked "right" or "wrong" the way a classifier can?
- Clustering is always correct.
- *There is no answer key: the groups depend on the measure and settings, and their usefulness is a judgement.
- Clusters are random.
- Computers cannot compare.
>> With no labels, quality is judged by usefulness and stability, not by matching known answers.

## 3
**k-means by hand.** Six customers with one feature, yearly spend in hundreds: 1, 2, 3, 10, 11, 12. We want $k = 2$ groups. Start with two centres at 1 and 2.

**Round 1.** Assign each point to its nearest centre.

- 1 goes to centre 1.
- 2 goes to centre 2.
- 3: distance 2 from centre 1, distance 1 from centre 2: centre 2.
- 10, 11, 12 go to centre 2.

New centres: group 1 = {1}, so 1. Group 2 = {2, 3, 10, 11, 12}, mean $38/5 = 7.6$.

**Round 2.** Centres 1 and 7.6.

- 1 stays with centre 1.
- 2: distance 1 from centre 1, 5.6 from centre 7.6: centre 1.
- 3: distance 2 from centre 1, 4.6 from centre 7.6: centre 1.
- 10: distance 9 and 2.4: centre 2. 11 and 12 also go to centre 2.

New centres: group 1 = {1, 2, 3}, mean 2. Group 2 = {10, 11, 12}, mean 11.

**Round 3.** Nothing moves, so we stop. The groups are {1, 2, 3} and {10, 11, 12}.

**How good is it?** The total squared distance to the centres is $(1 + 0 + 1) + (1 + 0 + 1) = 4$. With one big group (centre 6.5), it is much larger: $30.25 + 20.25 + 12.25 + 12.25 + 20.25 + 30.25 = 125.5$.

**A warning.** Different starting centres can give different results on harder data, so k-means is run several times from different starts.

?? In round 2, why does the point 2 move to the first group?
- It is smaller than 3.
- *It is nearer to the first centre (distance 1) than to the second centre at 7.6 (distance 5.6).
- It was always there.
- Because 2 is an even number.
>> Each point joins whichever centre is closest at that step.

## 4
```python
from sklearn.cluster import KMeans, HDBSCAN
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score

Xs = StandardScaler().fit_transform(X)            # scale first: distances need fair features

for k in range(2, 9):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs)   # k-means++ start by default
    print(k, round(km.inertia_, 1), round(silhouette_score(Xs, km.labels_), 3))

hd = HDBSCAN(min_cluster_size=30).fit(Xs)         # finds clusters of varied shape; -1 means "noise"
```

(`HDBSCAN` is in scikit-learn 1.3 and later.)

**Choosing a method.**

| Method | Good at | Weakness |
|---|---|---|
| k-means | Fast, round blobs of similar size | Must choose k; poor on odd shapes |
| Gaussian mixtures | Overlapping groups, soft membership | Assumes bell-shaped groups |
| Hierarchical | A tree of groups at every scale | Slow on big data |
| DBSCAN / HDBSCAN | Odd shapes, finds noise points | Sensitive to settings; struggles in high dimensions |

**Choosing k.** Look at where the total squared distance (inertia) stops falling quickly (the "elbow"), at the silhouette score (how much closer a point is to its own cluster than to the next), and, most useful, at whether the groups make sense and stay the same on resampled data.

**Practical points.**

- **Scale your features**, or the one with the largest numbers will decide everything.
- **In many dimensions, distances blur** ([[curse-dim]]): reduce dimensions first, for example with PCA or UMAP.
- **Clustering text or images**: embed with a model, reduce, then cluster, as BERTopic does (Grootendorst, 2022).
- **Name each cluster** by looking at examples and what makes them different, and check with a domain expert.
- **Use k-means++** to start (Arthur and Vassilvitskii, 2007): spread-out first centres give better and faster results.

?? Why scale features before k-means?
- To make the code shorter.
- *Without scaling, a feature with large numbers dominates the distances and the clusters.
- To remove outliers.
- To change the number of clusters.
>> Distance-based methods treat large-valued features as more important unless they share a scale.

## 5
**Origins.** k-means goes back to Lloyd (1957, published 1982), and MacQueen (1967) gave it its name. Clustering has been used in biology since Sokal and Sneath's numerical taxonomy (1963). Eisen and colleagues (1998) used hierarchical clustering to display gene expression patterns, and Perou and colleagues (2000) used it to reveal tumour subtypes.

**An impossibility.** Kleinberg (2002) showed that no clustering method can satisfy three reasonable-sounding requirements at once (scale-invariance, richness and consistency), which is a formal reason why different methods, each sensible, disagree.

**Deep clustering.** Xie, Girshick and Farhadi (2016) proposed Deep Embedded Clustering, which learns a representation and clusters it together. Today, a common recipe is to use a pre-trained model's embeddings and cluster those, with a language model naming each cluster.

**Clusters as discovery.** Single-cell biology, astronomy surveys and customer analytics rely on clustering to find structure no one expected. The question of whether a cluster is a real category or an artefact of the method is open, and is partly philosophical.

Open: how to measure cluster quality without labels in a way people agree on, how to make clusters stable and explainable, and how to cluster data whose similarity is itself learned.

?? What did Kleinberg (2002) show about clustering?
- Clustering always finds the true groups.
- *No clustering method can meet three natural-sounding requirements at once, so different sensible methods disagree.
- k-means is the only valid method.
- Clustering needs labels.
>> It formalised why there is no single correct clustering.

@@ neighbours
say: Nearest neighbours predicts by finding the most similar past examples and copying their answers, so the model is the data itself.
mixup: Nearest neighbours is not "lazy" in the sense of poor. It does no training, which makes it easy to build, but it keeps all the data and does its work at prediction time, so it can be slow, and a badly chosen measure of similarity can make it useless.
real: In 1967 Thomas Cover and Peter Hart proved that, with enough data, the simple rule of copying the label of the single nearest example makes at most twice as many mistakes as the best possible classifier could. Seeing that so plain a rule comes within a factor of two of the ideal made nearest neighbours a standard reference point in pattern recognition.

## 1
You move to a new town and wonder which restaurant to try. You do not study food. You ask: "What did people like me choose?" You find three friends with the same tastes as you, see that two loved the noodle bar, and go there.

That is **nearest neighbours**. To predict something about a new case, find the past cases most like it, the neighbours, and copy their answers: take a vote, or an average.

There is no complicated learning step. The "model" is just the stored list of past cases. All the cleverness is in deciding what "most like" means.

?? How does nearest neighbours decide on an answer for a new case?
- It trains a large network.
- *It finds the most similar past cases and uses their answers.
- It picks at random.
- It asks the user.
>> The prediction is built from the closest examples already seen.

## 2
**Nearest neighbours** (k-NN, "k nearest neighbours") predicts for a new example by finding the $k$ stored examples closest to it, using a measure of [[similarity]], and combining their answers: the majority vote for a category ([[classification]]), the average for a number.

**The settings.**

- **k**: the number of neighbours. With $k = 1$ the model copies the closest example, which is jumpy and follows noise. A larger $k$ is smoother, but too large blurs the groups together.
- **Distance**: usually ordinary straight-line distance, though other measures suit other data.
- **Weighting**: closer neighbours can count more.

**Why it matters.** It is simple, needs no training, and handles odd-shaped boundaries. More than that, it is the basis of search by meaning: find the stored items nearest to a question, in the space of embeddings ([[embedding]]). That is how recommendations and retrieval for AI assistants work ([[ann]], [[rag]]).

**What it is not.** It is not clustering ([[clustering]]): neighbours uses labelled examples to predict. And it is not "learning" in the usual sense: nothing is adjusted. The data is the model.

**The catch.** Distances are only fair if features share a scale, or the biggest numbers decide everything ([[feature-scaling]]). In many dimensions all points look almost equally far away ([[curse-dim]]). And every prediction searches the whole stored data.

**How to think about it.** Neighbours assumes that similar inputs have similar answers. When that holds, it works with almost no effort. Everything depends on whether your measure of similarity captures what matters, which is why modern systems learn it, using embeddings.

?? Why is k = 1 usually a poor choice?
- It cannot be computed.
- *It copies the single closest example, including any noise or error in it.
- It is too smooth.
- It ignores distance.
>> One neighbour can be an outlier or a mislabelled case; several vote it down.

## 3
**Voting by hand.** Six labelled points in a plane (two features):

| Point | (x, y) | Class |
|---|---|---|
| A | (1, 1) | red |
| B | (2, 1) | red |
| C | (2, 2) | red |
| D | (6, 5) | blue |
| E | (7, 7) | blue |
| F | (6, 6) | blue |

New point at (3, 3). Distances, $\sqrt{(\Delta x)^2 + (\Delta y)^2}$:

| Point | Distance |
|---|---|
| C | $\sqrt{2} \approx 1.41$ |
| B | $\sqrt{1 + 4} \approx 2.24$ |
| A | $\sqrt{4 + 4} \approx 2.83$ |
| D | $\sqrt{9 + 4} \approx 3.61$ |
| F | $\sqrt{9 + 9} \approx 4.24$ |
| E | $\sqrt{16 + 16} \approx 5.66$ |

With $k = 3$: the three nearest are C, B and A: all red. **Prediction: red**, with all three votes. With $k = 5$: red 3, blue 2, still red, but less decisively.

**Scale spoils it.** Two people, described by age (years) and yearly income (dirhams):

- Person P: age 30, income 10,000.
- Person Q: age 60, income 10,100.
- A new person: age 31, income 10,090.

Distance to P: $\sqrt{1^2 + 90^2} \approx 90.0$. Distance to Q: $\sqrt{29^2 + 10^2} \approx 30.7$. The new person is "closer" to Q, who is 29 years older, because income's big numbers dominate. After rescaling each feature to run from 0 to 1 across these three people, the distances become about 0.90 to P and 0.97 to Q, so P, the person of almost the same age, is now the nearer neighbour ([[feature-scaling]]).

?? In the six-point example with k = 3, why is the prediction red?
- Red is alphabetically first.
- *The three nearest points to (3, 3) are all red.
- Blue points are too far to count in any case.
- There are more red points overall.
>> The vote is among the three nearest neighbours, and all three are red.

## 4
```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import GridSearchCV

pipe = make_pipeline(StandardScaler(), KNeighborsClassifier())
grid = GridSearchCV(pipe,
                    {"kneighborsclassifier__n_neighbors": [1, 3, 5, 11, 21],
                     "kneighborsclassifier__weights": ["uniform", "distance"]},
                    cv=5)
grid.fit(X_train, y_train)
print(grid.best_params_)
```

**Cost.** Brute-force search compares the query to all $n$ stored points in $d$ dimensions: $O(nd)$ per prediction. For a few thousand points, that is fine. For millions, use an index.

**Indexes.**

| Method | Idea | Works well when |
|---|---|---|
| KD-tree, ball tree | Split space recursively | Few dimensions (under about 20) |
| HNSW (Malkov and Yashunin) | A layered graph of near neighbours | Embeddings, high dimensions; approximate |
| IVF, product quantisation (FAISS) | Cluster, then search the nearest clusters; compress vectors | Billions of vectors |

Approximate methods trade a small loss in recall for large speed gains ([[ann]]). FAISS (Johnson, Douze and Jégou) is a widely used library, and many vector databases use similar ideas.

**Choosing the measure.** Straight-line distance for scaled numbers; cosine similarity for text embeddings, which compares direction not length; special measures for sets, strings or time series.

**Failure modes.**

- Unscaled features dominate.
- Irrelevant features add noise: with 100 useless features and 3 useful ones, the neighbours are random.
- High dimensions: Beyer and colleagues (1999) showed that, under broad conditions, the nearest and farthest points become almost equally far, so "nearest" loses meaning.
- Imbalanced classes: the majority class swamps the vote ([[imbalance]]).
- Stored private data: the model is the data, so deleting a record must delete it from the index.

?? Why is cosine similarity common for text embeddings?
- It is the only measure computers can do.
- *It compares direction, so the length of the vectors does not matter.
- It always gives 1.
- It ignores the content.
>> Embedding directions carry the meaning, and lengths can vary for unrelated reasons.

## 5
**A classic.** Fix and Hodges (1951) described the nearest-neighbour rule, and Cover and Hart (1967) analysed it. Their result says the rule's error with unlimited data is at most about twice the best achievable error, a guarantee unusual for so simple a method.

**Retrieval is neighbours.** Search by meaning, recommendations and retrieval-augmented generation all use nearest-neighbour search over embeddings ([[rag]]). Malkov and Yashunin (first posted in 2016, in a journal in 2020) published the HNSW graph index, and Johnson, Douze and Jégou (first posted in 2017) described billion-scale search with FAISS on GPUs.

**Neighbours inside language models.** Khandelwal and colleagues (2020) built kNN-LM, which, at each step, looks up the nearest stored contexts from a large datastore and blends their next words with the model's own prediction, lowering perplexity without further training. Borgeaud and colleagues (2022) trained RETRO, which retrieves from a database of trillions of tokens as it writes and reached results comparable to much larger models that had no retrieval.

**Limits.** Distances in raw data are rarely meaningful, so the best systems learn the space in which to look, using contrastive training on pairs of similar and different examples.

Open: better indexes for filtered and permissioned search, how to keep a huge neighbour store fresh and honest, and how best to combine looking things up with learning them.

?? What did the kNN-LM idea do?
- Replaced all neural networks.
- *Looked up the nearest stored contexts at each step and blended their next words with the model's prediction.
- Made models smaller by deleting data.
- Used only one neighbour.
>> It added a nearest-neighbour memory to a language model without retraining it.

@@ metrics
say: Accuracy alone can mislead; precision, recall and other measures show what kinds of mistakes a model makes and how much they matter.
mixup: A single number never tells the whole story. 97% accuracy can be worse than a model that always says "no", and a high score on a test set means little if the test set does not resemble real use.
real: In 2021 researchers at the University of Michigan tested the Epic Sepsis Model, a widely used hospital tool that warns staff about patients who may be developing sepsis, on more than 38,000 hospital stays. Wong and colleagues found that it missed about two thirds of the patients who developed sepsis, while raising alerts for nearly one in five of all patients, so staff were warned often and still missed most cases. Its measured ability to rank patients was far below what the developer had reported.

## 1
A smoke alarm can go wrong in two ways. It can stay silent during a real fire, which is dangerous. Or it can shriek every time you make toast, which is annoying, and after a while you take out the battery.

Both are mistakes, but they are different mistakes with different costs. Saying "the alarm is right 99% of the time" does not tell you which kind it makes. If fires are rare, an alarm that never rings is "right" nearly always.

**Metrics** are the numbers that describe how a model performs. Good ones separate the two kinds of mistake, so you can ask: of the real fires, how many did it catch? Of the times it rang, how many were real?

?? Why is "the alarm is right 99% of the time" not enough information?
- Because 99% is low.
- *It does not say whether the mistakes are missed fires or false alarms, which have different costs.
- Because alarms cannot be measured.
- Because it is too precise.
>> Accuracy lumps together errors that matter very differently.

## 2
A **metric** is a number that scores a model on data it has not trained on ([[test-set]]). For categories ([[classification]]), the starting point is the four outcomes for a yes-or-no question:

- **True positive (TP)**: said yes, was yes.
- **False positive (FP)**: said yes, was no (a false alarm).
- **False negative (FN)**: said no, was yes (a miss).
- **True negative (TN)**: said no, was no.

From these:

- **Accuracy**: the share of all answers that were right.
- **Precision**: of the cases flagged, the share that were real: TP / (TP + FP).
- **Recall**: of the real cases, the share found: TP / (TP + FN).
- **F1**: a single number that balances precision and recall.

Precision and recall are conditional probabilities: "real, given flagged" and "flagged, given real" ([[conditional]]).

**Why it matters.** Which metric to use depends on which mistake is costly. For cancer screening, a miss is worse than a false alarm, so recall matters most. For a message that blocks someone's bank account, false alarms hurt, so precision matters.

**A metric must be read against a baseline.** 95% accuracy is poor if always guessing the common answer gives 97% ([[baseline]]). And a difference between two models should be tested, not eyeballed ([[group-tests]]).

**How to think about it.** A model makes a score; a threshold turns it into yes or no. Moving the threshold trades precision for recall. Metrics are how you see that trade. This leads on to the finer tools: precision and recall curves ([[precision-recall]]), calibration ([[calibration]]), tests for ML systems ([[ml-tests]]), and, for open-ended AI answers, evaluations ([[evals]], [[benchmarks]]).

?? A message-blocking system freezes customers' accounts when it flags fraud. Which metric protects customers from wrongly frozen accounts?
- Recall.
- *Precision.
- Accuracy, always.
- Size of the model.
>> Precision is the share of flags that are real, so high precision means few false alarms.

## 3
**Metrics by hand.** A screening model is tested on 1,000 patients, of whom 20 are sick. It flags 40 patients, and 16 of those are really sick.

| | Sick | Healthy |
|---|---|---|
| Flagged | TP = 16 | FP = 24 |
| Not flagged | FN = 4 | TN = 956 |

- **Accuracy**: $(16 + 956)/1000 = 0.972$.
- **Precision**: $16/40 = 0.40$.
- **Recall**: $16/20 = 0.80$.
- **Specificity** (healthy correctly cleared): $956/980 \approx 0.976$.
- **F1**: $2 \times 0.40 \times 0.80 / (0.40 + 0.80) \approx 0.53$.

**The baseline.** A model that says "healthy" for everyone has accuracy $980/1000 = 0.98$, which beats our model's 0.972. Accuracy ranks the useless model first. Recall of 0.80 against 0 shows the difference.

**What does a flag mean?** Only 40% of flagged patients are sick. That is not a failure: when the disease is rare, even a good test gives many false alarms. Bayes' rule explains why ([[bayes]]): it depends on how rare the disease is.

**Moving the threshold.** If the model flagged 100 patients and caught 19 of the 20, recall would be 0.95 but precision would fall to 0.19. You choose the balance by the costs on each side.

?? In the screening example, what is the recall?
- 0.40
- *0.80
- 0.972
- 0.024
>> Recall is true positives over real cases: 16 of the 20 sick patients.

## 4
```python
from sklearn.metrics import (confusion_matrix, precision_score, recall_score,
                             f1_score, roc_auc_score, average_precision_score)
tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()
print("precision", precision_score(y_true, y_pred),
      "recall", recall_score(y_true, y_pred),
      "F1", f1_score(y_true, y_pred))
print("ROC-AUC", roc_auc_score(y_true, scores),          # ranking quality, threshold-free
      "PR-AUC", average_precision_score(y_true, scores)) # better when positives are rare
```

**Which metric for which job.**

| Situation | Useful metrics |
|---|---|
| Balanced classes | Accuracy, F1, ROC-AUC |
| Rare positives | Precision, recall, PR-AUC ([[imbalance]]) |
| Costs known | Expected cost at a chosen threshold |
| Probabilities used directly | Log loss, Brier score, calibration ([[calibration]]) |
| Predicting numbers | MAE, RMSE, R² ([[regression]]) |
| Ranked lists | Precision at k, NDCG ([[ranking]]) |
| Several categories | Macro average (each class equal) or micro average (each example equal) |

**Good practice.**

- **Measure on data the model never trained on**, split the right way ([[test-set]], [[leakage]]).
- **Slice results by group** and by case type: an average can hide a failing segment ([[fairness]]).
- **Give an interval, not just a number**: bootstrap the test set, or use cross-validation ([[cross-validation]]).
- **Compare with a baseline** every time.
- **Track metrics after launch** ([[monitoring]]): labels may arrive late, so also watch input distributions.
- **Connect the metric to money or harm**: translate a point of recall into cases found per month.

**Failure modes.** Optimising a single number until it stops meaning what you wanted (Goodhart's law); thresholds tuned on the test set; metrics computed on a sample that does not match live data; ignoring subgroups.

?? Why report the results for each group or slice, and not only the overall metric?
- Overall metrics are not allowed.
- *An overall average can hide a segment where the model performs badly.
- Slices are always larger.
- It makes the model smaller.
>> A good average can sit on top of poor results for a smaller group.

## 5
**Curves and what they hide.** Davis and Goadrich (2006) showed how ROC curves and precision-recall curves relate, and Saito and Rehmsmeier (2015) argued that precision-recall plots are more informative when positives are rare. Hand (2009) criticised the AUC for implicitly weighing the costs of mistakes differently for different classifiers, and proposed the H-measure as an alternative. Each warns against treating one summary as the truth.

**Real-world validation.** The Epic Sepsis Model result (Wong and colleagues, 2021) is a case study in why external validation, on data from a different hospital and period, matters: a tool can look good on the developer's data and perform much worse elsewhere.

**Evaluating language models.** For open-ended text there is no single right answer to count. Practices include multiple-choice benchmarks, human ratings, comparing outputs pairwise, and using another model as a judge. Liang and colleagues (2022) proposed HELM, which measures models across many scenarios and many metrics, such as accuracy, calibration, fairness, toxicity and efficiency, to avoid a single-number view. Raji and colleagues (2021) argued that general-purpose benchmarks claim more than they measure.

**Goodhart's law.** When a measure becomes a target, it ceases to be a good measure. Leaderboards invite tuning to the test, and contamination of training data by benchmark questions ([[contamination]]).

Open: how to evaluate systems whose outputs are open-ended and whose uses are many, how to keep tests from going stale, and how to connect scores to real harm and benefit.

?? What is the point of the Epic Sepsis Model study?
- Hospital data cannot be analysed.
- *A model's scores on its developer's data can overstate real-world performance, so external validation matters.
- Sepsis cannot be predicted.
- AUC is always accurate.
>> Tested on a new hospital's patients, the tool missed most cases and alerted often.

@@ regularisation
say: Regularisation adds a penalty for complexity to what the model is trying to minimise, so it prefers simpler explanations that generalise.
mixup: Regularisation does not make a model fit the training data better; it deliberately makes it fit a little worse. The aim is to do better on new data, by stopping the model from chasing noise.
real: The 2012 AlexNet network, by Krizhevsky, Sutskever and Hinton, won the ImageNet image-recognition contest with a top-five error of about 15.3%, against about 26.2% for the runner-up. It had roughly 60 million parameters and only 1.2 million training images, so it used regularisation to avoid memorising them: it applied dropout (switching off half of the units in its large fully connected layers during training), weight decay, and artificially varied training images.

## 1
A teacher gives you a set of ten practice questions and says: "You can memorise these ten answers, or learn the method." If you memorise, you score full marks on the practice set and fail on the exam, where the questions are new.

Now the teacher adds a rule: "I will deduct marks for long, complicated answers." Suddenly the short, general method wins. You stop memorising oddities and learn what works across questions.

**Regularisation** is that rule for a model. It adds a cost for complication, so the model prefers the simple pattern that works across many examples over the tangled one that fits every quirk of the practice set.

The model's score on the practice questions goes down a little. Its score on new questions goes up.

?? What does regularisation do to a model's fit on the training data?
- Makes it perfect.
- *Makes it a little worse, in exchange for doing better on new data.
- Has no effect.
- Deletes the training data.
>> The price of simplicity is a slightly looser fit, which stops the model memorising noise.

## 2
**Regularisation** is any technique that discourages a model from becoming too complex, to reduce [[overfitting]] ([[generalisation]]).

**The classic form** adds a penalty to the [[loss]]:

$$\text{total loss} = \text{error on data} + \lambda \times \text{penalty on the weights}$$

The setting $\lambda$ controls how strict the penalty is. The penalty is usually a size, or [[norms|norm]], of the weights ([[l1-l2]]):

- **L2 (ridge, weight decay)**: penalises the sum of squared weights. It shrinks all weights smoothly towards zero.
- **L1 (lasso)**: penalises the sum of absolute values. It can push some weights to exactly zero, so it also selects features.

**Other forms.**

- **Dropout**: randomly switch off units during training, so no unit can be relied on alone ([[dropout]]).
- **Early stopping**: stop training when performance on held-out data stops improving ([[early-stopping]]).
- **Data augmentation**: create varied copies of examples.
- **Limiting size**: shallower trees, fewer parameters.

**Why it matters.** Almost every model that is trained on limited data needs some form of it. It is one of the main tools for the balance between too simple and too flexible ([[bias-variance]]).

**What it is not.** It does not add data and it does not fix bad labels. And it will not rescue a model with a leaked test ([[leakage]]).

**How to think about it.** Regularisation is a statement of preference: "if two explanations fit equally well, choose the simpler one." The penalty is how that preference gets into the maths. It also has a Bayesian reading: L2 corresponds to expecting weights to be small, as if from a bell-shaped prior.

?? What can L1 regularisation do that L2 usually does not?
- Make training faster.
- *Push some weights to exactly zero, which removes those features from the model.
- Increase all weights.
- Remove the loss.
>> The shape of the absolute-value penalty makes small weights drop to zero.

## 3
**Shrinkage by hand.** One weight $w$, and the data alone says the best value is 3. Without a penalty, we minimise $(w - 3)^2$.

**L2 penalty**: minimise $(w - 3)^2 + \lambda w^2$. Setting the slope to zero gives $2(w - 3) + 2\lambda w = 0$, so

$$w = \frac{3}{1 + \lambda}$$

| $\lambda$ | $w$ |
|---|---|
| 0 | 3 |
| 1 | 1.5 |
| 3 | 0.75 |
| 9 | 0.3 |

The weight shrinks smoothly. It never reaches zero.

**L1 penalty**: minimise $(w - 3)^2 + \lambda |w|$. For positive $w$ the slope is $2(w - 3) + \lambda = 0$, so $w = 3 - \lambda/2$, until that reaches zero.

| $\lambda$ | $w$ |
|---|---|
| 0 | 3 |
| 2 | 2 |
| 4 | 1 |
| 6 | 0 (exactly) |

At $\lambda = 6$ and above, the weight is **exactly zero**: the feature is dropped.

**Why this helps.** Suppose a feature's true effect is 0 but noise in a small sample suggests 3. A model free to follow the data uses 3 and makes errors on new data. A penalised model uses a smaller value, and so is less misled. Choosing $\lambda$ is a trade: too small and noise gets through; too large and real effects are squashed (underfitting, [[underfitting]]).

?? With the L2 penalty and λ = 3, what is the best weight for the example?
- 3
- *0.75
- 0
- 1.5
>> w = 3 / (1 + 3) = 0.75.

## 4
```python
from sklearn.linear_model import Ridge, Lasso, ElasticNetCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import GridSearchCV

pipe = make_pipeline(StandardScaler(), Ridge())            # scale first: penalties are size-sensitive
search = GridSearchCV(pipe, {"ridge__alpha": [0.01, 0.1, 1, 10, 100]}, cv=5,
                      scoring="neg_mean_squared_error").fit(X, y)
print(search.best_params_)
```

```python
# In PyTorch: decoupled weight decay (AdamW) and dropout
opt = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.1)
layer = torch.nn.Sequential(torch.nn.Linear(512, 512), torch.nn.GELU(), torch.nn.Dropout(0.1))
```

**Typical settings.**

| Method | Typical range | Notes |
|---|---|---|
| Ridge or lasso strength | Searched on a log scale, such as 1e-4 to 1e3 | Choose by [[cross-validation]] |
| Weight decay in deep nets | 0.01 to 0.1 for large transformers; about 1e-4 to 5e-4 for older vision networks | Loshchilov and Hutter (2019) showed that decoupling decay from Adam's update works better |
| Dropout | 0.1 to 0.5 | Often 0.1 or lower for modern transformers; larger for small data |
| Early stopping | Patience of a few epochs | Needs a validation set |
| Label smoothing | About 0.1 | Softens targets so the model is less over-sure |

**Practical points.**

- **Scale features first** for L1 and L2: otherwise the penalty falls unevenly on features with different units ([[feature-scaling]]).
- **Do not penalise the intercept**, and usually not normalisation scales or biases.
- **Use ElasticNet** (L1 plus L2) when features are correlated: lasso alone picks one of a group arbitrarily.
- **Turn dropout off at test time**; frameworks do this in evaluation mode, and forgetting it gives noisy predictions.
- **Tune with the validation set, not the test set** ([[validation-set]], [[hyperparameters]]).

**Failure modes.** Too much regularisation underfits; regularising without scaling; interpreting lasso's choice of features as causal; stacking many regularisers and no longer knowing which matters.

?? Why scale features before using L1 or L2 penalties?
- To make the penalty zero.
- *Otherwise features in large units get small weights and are penalised less, so the penalty treats features unfairly.
- Penalties only work on integers.
- Scaling removes the need for λ.
>> The penalty acts on the size of the weights, which depends on the units of each feature.

## 5
**History.** Tikhonov (1943, 1963) studied regularisation for ill-posed problems; Hoerl and Kennard (1970) introduced ridge regression, and Tibshirani (1996) the lasso. Srivastava and colleagues (2014) described dropout, following Hinton and colleagues (2012), and showed it improved networks on many tasks.

**The puzzle of big networks.** Zhang and colleagues (2017) trained image networks on data with random labels and found they could still fit the training set perfectly, showing that modern networks can memorise, yet the same networks generalise well on real labels, often with little explicit regularisation. This undermined the idea that penalties or limited size alone explain generalisation. Belkin and colleagues (2019) described "double descent", where test error falls, rises, then falls again as models grow beyond the point where they fit the training data exactly ([[double-descent]]).

**Hidden regularisers.** Training itself seems to prefer simple solutions: stochastic gradient descent with small steps and early stopping act as implicit regularisers, and architecture choices bias models towards certain solutions ([[gradient-descent]]).

**Language models.** Large language models trained on a single pass through enormous data have little to memorise per example, so overfitting is less of a concern than in small-data settings, but they can still memorise rare sequences ([[memorisation]]). Repeating data many times brings the problem back.

Open: a full theory of why large networks generalise, which implicit regularisers matter, and how to regularise for properties that penalties cannot express, such as fairness or reliability under changed conditions.

?? What did Zhang and colleagues (2017) show?
- Networks cannot memorise.
- *Large networks can fit random labels perfectly, yet generalise on real data, so classic explanations are incomplete.
- Regularisation always fails.
- Dropout is harmful.
>> It showed that capacity alone does not predict generalisation.

@@ bias-variance
say: A model's errors come from being too simple to fit (bias) or too sensitive to its particular sample (variance), and reducing one often raises the other.
mixup: Bias here does not mean unfair treatment of people, and variance does not just mean "spread". Bias is a systematic miss because the model is too rigid; variance is how much the model would change if trained on a different sample.
real: Geman, Bienenstock and Doursat (1992) described the bias and variance trade-off for neural networks and argued that flexible networks trained on limited data tend to have high variance, so that getting good results needs either a lot of data or built-in knowledge about the task. Their paper "Neural networks and the bias/variance dilemma" gave the idea its classic statement for learning machines.

## 1
Two archers shoot at a target. The first always hits the same spot, tightly bunched, but off to the left of the bullseye. The second is centred on the bullseye on average, but the arrows scatter all over.

The first archer has a **bias** problem: a steady, systematic miss. The second has a **variance** problem: shots that depend on luck.

A model is like an archer. A very simple model, such as a straight line through curved data, misses in the same way every time: bias. A very flexible model, which can wiggle through every point, gives a different fit whenever the sample changes slightly: variance.

You want an archer who is both centred and steady. In practice, helping one often hurts the other.

?? An archer's arrows are tightly grouped but all to the left of the target. What is the problem?
- High variance.
- *High bias.
- No problem.
- Too many arrows.
>> A consistent miss in one direction is systematic error: bias.

## 2
When a model is trained on a random sample of data and then predicts, its error on new cases has three parts:

$$\text{expected error} = \text{bias}^2 + \text{variance} + \text{noise}$$

- **Bias**: how far the model's average prediction (over many possible training samples) is from the truth. High bias comes from a model too simple for the pattern: [[underfitting]].
- **Variance**: how much the prediction changes from one training sample to another. High variance comes from a model so flexible that it fits the quirks of its sample: [[overfitting]].
- **Noise**: randomness in the answer itself that no model can predict.

**The trade-off.** More flexible models lower bias and raise variance. Simpler models do the opposite. Total error is lowest somewhere in between.

**What moves you along it.**

- **More data** lowers variance.
- **A more complex model** lowers bias, raises variance.
- **Regularisation** adds a little bias to cut variance a lot ([[regularisation]]).
- **Ensembles** of many models cut variance ([[ensembles]]).
- **Boosting** cuts bias ([[boosting]]).

**Why it matters.** It tells you what to do when a model disappoints. Poor on both training and test data? Bias: use a richer model. Great on training, poor on test? Variance: more data, simplify, regularise.

**What it is not.** It is not about unfair bias in data ([[data-bias]]), though the words collide. It is also a description of average behaviour over samples, which you cannot see directly in a single dataset.

**How to think about it.** Every model is a bet about how complicated the world is. Bias is the price of betting too simply; variance is the price of betting too wildly. Very large networks complicate the story ([[double-descent]]).

?? A model scores very well on training data and badly on new data. Which problem is likely?
- High bias.
- *High variance.
- Too much noise in the training score.
- Nothing is wrong.
>> A gap between training and test performance signals overfitting, which is a variance problem.

## 3
**Decomposition by hand.** The true value to predict is **10**. We train each model on five different random samples and record its prediction at this point.

| Model | Predictions across the 5 samples | Mean | Bias | Variance |
|---|---|---|---|---|
| A (too rigid) | 12, 12, 12, 12, 12 | 12 | 2 | 0 |
| B (too wiggly) | 6, 14, 8, 12, 10 | 10 | 0 | 8 |
| C (balanced) | 9, 11, 10, 10, 10 | 10 | 0 | 0.4 |

**Variance** is the average squared distance of the predictions from their mean.

- B: deviations $-4, +4, -2, +2, 0$; squares $16, 16, 4, 4, 0$; average $= 40/5 = 8$.
- C: deviations $-1, +1, 0, 0, 0$; squares $1, 1, 0, 0, 0$; average $= 0.4$.

**Error at this point** (ignoring noise) $= \text{bias}^2 + \text{variance}$:

- A: $2^2 + 0 = 4$
- B: $0 + 8 = 8$
- C: $0 + 0.4 = 0.4$

A is steady but wrong; B is right on average but jumpy; C does best because it avoids both.

**Seeing it with curves.** Fit a straight line (degree 1), a gentle curve (degree 3) and a wiggly curve (degree 15) to 20 noisy points from a smooth bend. The line misses the bend on every sample (high bias). The degree-15 curve passes through every point and swings wildly between them (high variance). The degree-3 curve follows the bend and ignores the noise.

?? In the table, which model has the lowest error at this point, and why?
- A, because its variance is zero.
- B, because its bias is zero.
- *C, because it has low bias and low variance together.
- All three are equal.
>> Total error adds squared bias and variance, and C keeps both small.

## 4
**Diagnose with curves, not guesswork.**

```python
from sklearn.model_selection import learning_curve, validation_curve
from sklearn.tree import DecisionTreeRegressor
import numpy as np

# How does error change as the model gets more complex?
depths = np.arange(1, 16)
tr, va = validation_curve(DecisionTreeRegressor(random_state=0), X, y,
                          param_name="max_depth", param_range=depths,
                          scoring="neg_mean_squared_error", cv=5)
# training error keeps falling; validation error falls, then rises: the minimum is the sweet spot

# How does error change as the data grows?
sizes, tr, va = learning_curve(model, X, y, cv=5, train_sizes=np.linspace(0.1, 1, 8),
                               scoring="neg_mean_squared_error")
```

**Reading the learning curve.**

| Pattern | Diagnosis | Try |
|---|---|---|
| Training and validation errors both high and close | High bias | Richer model, better features, less regularisation |
| Low training error, much higher validation error | High variance | More data, simpler model, regularisation, bagging |
| Validation error still falling as data grows | More data will help | Collect more |
| Curves flat and close | Near the noise floor | More effort may not pay |

**Measuring it directly.** Retrain the same model on many bootstrap resamples and look at the spread of predictions (variance) and the gap of their mean from the truth (bias, if the truth is known, as in simulation). Libraries such as `mlxtend` provide a decomposition for squared error ([[bootstrap]]).

**Tools for each side.**

- **Cut variance**: more data, bagging and random forests, dropout, weight decay, early stopping, fewer features.
- **Cut bias**: more features, deeper models, boosting, less regularisation, a different model family.

**Failure modes.** Tuning on the test set (false confidence); diagnosing from one split rather than several; trying to cut variance when the real problem is label noise or a leak ([[label-noise]], [[leakage]]).

?? Training error and validation error are both high and close together. What should you try?
- More regularisation.
- *A more flexible model or better features, since the model is too simple.
- Less training data.
- Stopping training earlier.
>> Both errors being high points to bias: the model cannot capture the pattern.

## 5
**The classic picture.** Geman and colleagues (1992) formalised the trade-off for learning machines, and it dominated thinking for decades: choose a model not too simple, not too complex, with a U-shaped test error curve.

**Double descent.** Belkin, Hsu, Ma and Mandal (2019) showed that, as model size grows past the point where the model can fit the training data exactly, test error can fall again, giving a second descent. Nakkiran and colleagues (2020) found the same effect in deep networks as a function of model size, training time and data. Modern networks sit far beyond the classic sweet spot and still generalise.

**Is bias-variance wrong?** Neal and colleagues (2018) measured variance in neural networks and found that, as networks grew wider, variance often fell rather than rose, so the picture of one sweet spot does not hold for them. The decomposition itself is correct for squared error; what changed is the assumption about how the two parts move with model size.

**Beyond squared error.** For other losses, such as classification, there are several competing ways to split error into bias and variance, and none is as clean as for squared error.

Open: a full account of why very large models generalise, what takes the place of the trade-off, and how data, size and training time interact ([[scaling]]).

?? What did double descent change about the classic view?
- It showed that variance does not exist.
- *Test error can fall again as models grow past the point of fitting the training data exactly, so bigger is not always worse.
- It showed that small models are best.
- It proved regularisation is useless.
>> It added a second descent beyond the classic U-shaped curve.

@@ calibration
say: A model is calibrated when its probabilities can be taken literally: of the cases it calls 70% likely, about 70% really happen.
mixup: Calibration is not accuracy. A model can be very accurate and badly calibrated, saying 99% when it is right only 85% of the time. Calibration is about whether the confidence matches reality.
real: Guo, Pleiss, Sun and Weinberger (2017) examined how well image and text classifiers' confidence matched their accuracy. Older networks had been reasonably calibrated, but modern deep networks, though more accurate, were often over-confident: when they said 90%, they were right noticeably less often. They found that a very simple fix, dividing the model's scores by a single number called a temperature, fitted on held-out data, repaired much of the problem.

## 1
A weather forecaster says "70% chance of rain" on 100 different days. If the forecaster is trustworthy, it should rain on about 70 of those days. If it rained on only 40, you would learn to discount their 70s. If it rained on 95, you would stop bothering with an umbrella on their 50s.

That is **calibration**: do the numbers mean what they say?

A calibrated forecaster is not one who is always right. Nobody is. It is one whose confidence is honest. When they say 90%, you can bet accordingly: nine times in ten you win.

Computer models give probabilities too. Whether those probabilities are honest is a separate question from whether the model's top answer is right.

?? A forecaster says "70% chance of rain" on 100 days and it rains on 40. What does that show?
- The forecaster is calibrated.
- *Their 70% forecasts were over-confident.
- Their forecasts were too cautious.
- Rain cannot be forecast.
>> Said 70%, got 40%: the stated confidence was higher than reality.

## 2
A model is **calibrated** if, among all the cases where it predicts probability $p$, about a fraction $p$ turn out true ([[probability]]).

**Why it matters.** Many decisions use the probability, not just the top answer.

- A bank prices risk from a default probability.
- A hospital decides whether to run a further test.
- A system decides when to hand a case to a human, because confidence is low ([[uncertainty]]).
- A language model's stated confidence helps you decide how much to double-check.

If probabilities are not calibrated, these decisions go wrong, even when the model ranks cases well.

**Accuracy and calibration are separate.** A model might rank cases perfectly yet say 99% for each. Or be accurate and over-confident. You can also repair calibration without changing which answer is on top.

**How it is checked.** Group predictions by their stated probability, and compare with how often the event happened in each group. Plot this as a reliability diagram ([[metrics]]). Summaries include the Brier score and expected calibration error.

**What it is not.** It is not the same as "being sure". And it is not guaranteed by training with log loss alone: modern networks drift towards over-confidence.

**How to think about it.** Calibration is a promise about frequencies. It can be checked, and it can be fixed after training by a small extra step. The fix uses [[bayes|Bayesian]] reasoning when classes occur at different rates in training and in real use: the same model needs different probabilities if the base rate changes.

?? Why can a model be accurate and still poorly calibrated?
- Accuracy and calibration are the same thing.
- *Accuracy counts right answers, while calibration asks whether the stated probabilities match how often the model is right.
- Calibration only matters for weather.
- Accurate models are always calibrated.
>> A model can get the top answer right yet state a confidence that is too high.

## 3
**A reliability table by hand.** A model gave probability predictions for 1,000 cases. Grouping by predicted probability:

| Bin | Average stated probability | Cases | Actually positive | Actual rate |
|---|---|---|---|---|
| Low | 0.30 | 400 | 100 | 0.25 |
| Middle | 0.60 | 300 | 144 | 0.48 |
| High | 0.90 | 300 | 210 | 0.70 |

In each bin the actual rate is lower than the stated probability: the model is over-confident, most of all when it says 90%.

**Expected calibration error (ECE)**: the weighted average gap.

$$\text{ECE} = \frac{400}{1000}(0.05) + \frac{300}{1000}(0.12) + \frac{300}{1000}(0.20) = 0.02 + 0.036 + 0.06 = 0.116$$

A perfect score is 0. An ECE of 0.116 means the probabilities are off by about 12 percentage points on average.

**A fix: temperature scaling.** Divide the model's logit (its raw score) by a temperature $T$ before the sigmoid. Take a logit of 2.2. At $T = 1$, $\sigma(2.2) \approx 0.90$. With $T = 1.5$: $2.2/1.5 \approx 1.47$ and $\sigma(1.47) \approx 0.81$. The prediction is less extreme, closer to the 70% the data showed. Choose $T$ to minimise loss on a held-out set. The ranking of cases does not change, only the confidence.

?? In the table, what does the High bin show?
- The model is under-confident.
- *The model says 90% but is right only 70% of the time, so it is over-confident.
- The model is perfectly calibrated.
- The bin has too few cases.
>> The actual rate of 0.70 is well below the stated 0.90.

## 4
```python
from sklearn.calibration import CalibratedClassifierCV, calibration_curve
from sklearn.metrics import brier_score_loss

prob = model.predict_proba(X_val)[:, 1]
frac_pos, mean_pred = calibration_curve(y_val, prob, n_bins=10, strategy="quantile")
print("Brier:", brier_score_loss(y_val, prob))

# Recalibrate with held-out data: 'sigmoid' is Platt scaling, 'isotonic' is a free-form step function
cal = CalibratedClassifierCV(model, method="isotonic", cv=5).fit(X_train, y_train)
```

```python
# Temperature scaling for a neural classifier (PyTorch): fit one number T on validation logits
T = torch.nn.Parameter(torch.ones(1))
opt = torch.optim.LBFGS([T], lr=0.1, max_iter=50)
def closure():
    opt.zero_grad()
    loss = torch.nn.functional.cross_entropy(val_logits / T, val_labels)
    loss.backward()
    return loss
opt.step(closure)
```

**Methods compared.**

| Method | Idea | When |
|---|---|---|
| Platt scaling (1999) | Fit a sigmoid to scores | Small data; SVMs, boosted models |
| Isotonic regression (Zadrozny and Elkan, 2002) | Fit a monotonic step function | Larger data (a thousand or more calibration examples) |
| Temperature scaling (Guo and colleagues, 2017) | One number for deep nets | Neural classifiers |
| Prior shift correction | Adjust for a changed base rate ([[bayes]]) | After resampling or in a new population |

**Practical points.**

- **Calibrate on data not used for training**, and keep the test set for the final check.
- **Boosted trees and SVMs** tend to push probabilities away from 0 and 1, and random forests do so to a lesser degree. Niculescu-Mizil and Caruana (2005) compared methods.
- **Resampling for imbalance changes probabilities** and needs correction ([[imbalance]]).
- **Recheck after deployment**: calibration drifts when the world changes ([[monitoring]], [[drift]]).
- **Check by group**: a model can be calibrated overall and not for a subgroup ([[fairness]]).

**Failure modes.** Fitting the calibrator on the test set; too many bins on too little data; assuming that calibration holds on a new population.

?? Why must calibration be fitted on data that the model was not trained on?
- Training data is too large.
- *On its own training data a model is usually over-confident, so the fit would learn nothing useful about new cases.
- Calibration only works on test data.
- It is legally required.
>> The model has already seen its training answers, so its confidence there is not representative.

## 5
**Forecasting roots.** Brier (1950) proposed a score for probability forecasts. Meteorology has long measured calibration, and weather forecasters are known for good calibration, which came from years of feedback on their stated probabilities.

**Deep networks.** Guo and colleagues (2017) documented over-confidence in modern networks and recommended temperature scaling. Ovadia and colleagues (2019) found that calibration degrades under dataset shift, and that ensembles of networks held up better than most alternatives ([[ensembles]]).

**Language models.** Kadavath and colleagues (2022) found that large language models are reasonably well calibrated on multiple-choice questions when asked in the right format, and that they can estimate the probability that their own answer is correct, "P(True)". OpenAI's GPT-4 report (2023) showed that the model before human-feedback training was well calibrated on a multiple-choice test, and that preference training made it noticeably worse ([[rlhf]]). Whether verbal statements such as "I'm 80% sure" track true accuracy is a separate question, and models often overstate.

**Beyond calibrated averages.** Conformal prediction (Vovk and colleagues; a tutorial by Angelopoulos and Bates, 2021) gives sets or intervals with a guaranteed coverage rate, such as "the true answer is in this set 90% of the time", under mild assumptions, for any model. It is increasingly used for language models.

Open: honest, calibrated confidence from language models in free-form answers, calibration that holds when the world changes, and calibration for each person or subgroup, not only on average ([[uncertainty]]).

?? What did the GPT-4 report (2023) show about calibration?
- Training with human feedback improved calibration.
- *The pre-trained model was well calibrated on a test, and preference training made calibration worse.
- Language models cannot be calibrated.
- Calibration does not depend on training.
>> Optimising for what people prefer changed the model's confidence away from its true accuracy.

@@ hyperparameters
say: Hyperparameters are settings chosen before training, such as tree depth or learning rate, and are found by trying many and comparing them on held-out data.
mixup: Hyperparameters are not learned by the training itself. The weights are learned from data; the settings that control how learning goes, such as how big a step to take, must be chosen from outside, and they must be judged on validation data, not on the test set.
real: Bergstra and Bengio (2012) compared two ways of searching for good settings for neural networks: trying every combination on a grid, and choosing combinations at random. Across several datasets, random search found models as good or better using fewer trials. Their explanation was that, for a given problem, only a few of the settings really matter, and a grid wastes most of its trials repeating the same few values of those.

## 1
Baking a cake, you do not "learn" the oven temperature while the cake is baking. You choose it before you start: 180 degrees, or 160? And you choose how long. Those are settings, and they change how the cake turns out. A cake in too hot an oven burns, however good the recipe.

Training a model is the same. Some numbers are learned by the model as it goes (the weights). But others must be chosen before it starts: how big a step to take each time, how many layers, how deep a tree may grow. These are **hyperparameters**.

Nobody can say the right values in advance. So you bake several cakes with different settings, taste each, and keep the best.

?? What is a hyperparameter?
- A number the model learns from data.
- *A setting chosen before training that controls how learning happens.
- A very large parameter.
- The answer the model gives.
>> The model learns its weights; you choose the hyperparameters.

## 2
**Hyperparameters** are settings that shape the model or its training, fixed before training begins. Examples:

- **Learning rate**: how big a step each update takes ([[learning-rate]]).
- **Tree depth** and **number of trees** in a forest.
- **Regularisation strength** ([[regularisation]]).
- **Number of layers and units** in a network, and the **batch size**.
- **k** in nearest neighbours ([[neighbours]]).

**Tuning** means searching for the combination that gives the best score on a **validation set** ([[validation-set]]): train a model for each combination, score each on data it did not train on, and keep the best.

**Why it matters.** The same method with poor settings can look useless; with good ones, strong. Tuning is a large part of the difference between a first attempt and a good model.

**What it is not.** It is not training, and it is not model selection by the test set. If you try hundreds of settings and report the best score on the test set, you have tuned to the test, and the score is too optimistic ([[test-set]], [[cross-validation]]).

**How to think about it.** Tuning is a search problem with an expensive scoring function: every try is a full training run. So the questions are practical: which settings matter, over what range, how to spend a limited budget of trials, and how to avoid fooling yourself. The ways of searching are covered next ([[grid-search]]). Each trial is a training job, and a [[scheduling|scheduler]] queues and runs them.

?? Why shouldn't you pick hyperparameters using the test set?
- The test set is too small.
- *Choosing by the test score makes the final score over-optimistic, since the settings were fitted to it.
- Hyperparameters are not tested.
- The test set is slower.
>> Anything used to make choices stops being an unbiased judge of the result.

## 3
**Why random beats grid, by hand.** Suppose a model has two hyperparameters: the learning rate matters a lot, the batch size hardly at all. You have a budget of 9 trials.

**Grid**: 3 values of each, giving 3 × 3 = 9 trials. But you have tried only **3 different learning rates**, each three times with different batch sizes that make no difference. Six of the trials told you almost nothing new.

**Random**: 9 random pairs. You now have tried **9 different learning rates**, so you are more likely to land near the best one.

**Explosion of grids.** With 5 hyperparameters and 4 values each, a grid has $4^5 = 1{,}024$ combinations. With 10 hyperparameters, $4^{10} = 1{,}048{,}576$. Grids do not scale.

**Scale matters.** A learning rate of 0.001 versus 0.002 is a small difference; 0.001 versus 0.1 is large. So we sample on a **log scale**: for example, powers of ten from $10^{-5}$ to $10^{-1}$, and in between.

**A tiny tune.** Learning rate tried at 0.001, 0.01 and 0.1, with validation loss 0.52, 0.31 and 0.90. The best of three is 0.01, but the best could be 0.005 or 0.03, so we try a second round near 0.01: 0.005, 0.02, 0.03, giving 0.35, 0.29 and 0.33. Now 0.02 is best (0.29). Coarse first, then fine.

?? With a budget of 9 trials, why is random search often better than a 3 × 3 grid?
- Random numbers are luckier.
- *It tries 9 different values of every setting, rather than 3, so it explores the important ones better.
- Grids are illegal.
- Random search always finds the best answer.
>> If only one setting matters, a grid wastes most trials repeating its three values.

## 4
```python
import optuna
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import cross_val_score

def objective(trial):
    params = dict(
        learning_rate = trial.suggest_float("learning_rate", 1e-3, 0.3, log=True),
        max_depth     = trial.suggest_int("max_depth", 2, 10),
        l2_regularization = trial.suggest_float("l2", 1e-6, 10, log=True),
    )
    model = HistGradientBoostingClassifier(**params, random_state=0)
    return cross_val_score(model, X_train, y_train, cv=5, scoring="average_precision").mean()

study = optuna.create_study(direction="maximize")
study.optimize(objective, n_trials=60)
print(study.best_params)
```

**Search methods.**

| Method | Idea | Good for |
|---|---|---|
| Grid | Every combination | Two or three settings |
| Random | Random combinations | Most first attempts; cheap to run in parallel |
| Bayesian (Snoek, Larochelle and Adams, 2012; Optuna, Akiba and colleagues, 2019) | Model the score as a function of the settings; try promising ones | Expensive trials |
| Successive halving, Hyperband (Li and colleagues, 2017) | Start many, stop poor ones early, give more to the best | Deep learning, long runs |
| Population-based training (Jaderberg and colleagues, 2017) | Evolve settings during a single run | Large-scale reinforcement learning and nets |

**Habits.**

- **Search the important ones first**: learning rate, then regularisation, then size. Use log scales for rates and strengths.
- **Use cross-validation or a validation set**, never the test set. Evaluate the final choice once on the test set.
- **Control randomness**: the same settings with different seeds give different scores; repeat promising ones.
- **Report the number of trials**: the more you try, the more the best score is flattered by luck. For an honest estimate use nested cross-validation (Cawley and Talbot, 2010).
- **Log everything** with a tracker, so each result can be traced to its settings ([[data-versioning]]).
- **Stop early**: kill runs that are clearly losing.
- **Defaults are decent**: tune only what matters, and compare with the untuned model ([[baseline]]).

**Failure modes.** Tuning to a validation set so small that the choice is noise; a search range that excludes the best values (best at the edge means widen it); settings that interact, like learning rate and batch size, tuned separately.

?? What does it mean if the best learning rate found is at the edge of the search range?
- The search is finished.
- *The true best value may lie outside the range, so the range should be widened.
- The learning rate is irrelevant.
- The model overfit.
>> A maximum at the boundary suggests the search did not look far enough.

## 5
**Search methods.** Bergstra and Bengio (2012) made the case for random search; Snoek, Larochelle and Adams (2012) brought Bayesian optimisation to machine learning; Li and colleagues (2017) introduced Hyperband, which saves effort by stopping poor trials early.

**Transferring settings across scale.** For huge models, one training run can cost millions of dollars, so trial-and-error is out of reach. Yang and colleagues (2022) proposed the maximal update parametrisation (muP) and showed that, with it, good hyperparameters found on a small model could be transferred to a much larger one, tuning a 6.7-billion-parameter GPT-3-style model by transfer from a small one. Related work studies how the best learning rate shifts with model size and training length ([[scaling]]).

**Automating the search.** Automated machine learning tools search over models and settings together, and language-model agents are now being tried as tuners, proposing experiments and reading the results. Whether they find better settings than careful humans or good random search is under study.

**Reproducibility.** Large gains reported in papers sometimes disappear when the baseline is tuned as carefully as the new method, a well-known problem in several fields, and a reason to report the tuning budget given to each method.

Open: how to choose settings for models too big to retrain, how to tune for several goals at once, such as accuracy, cost and fairness, and how to make comparisons between methods fair.

?? What did muP make possible, according to Yang and colleagues?
- Training without any settings.
- *Transferring good hyperparameters found on a small model to a much larger one.
- Removing the need for data.
- Tuning with the test set.
>> It cuts the cost of tuning huge models by tuning a small one.

@@ cross-validation
say: Cross-validation rotates which slice of the data is held out, so every example is used for testing once and the performance estimate is steadier.
mixup: Cross-validation does not give you a final model, and it is not a way to get more data. It is a way of measuring how well a method will do on new data, using the data you have. Each round trains a fresh model; none of them is the one you ship.
real: In 1995 Ron Kohavi compared ways of estimating a model's accuracy from limited data, running experiments on several real datasets with two learning methods. He found that ten-fold cross-validation, with each fold keeping the class proportions the same as in the whole data, gave good estimates and was a sensible default, and that the other leading method, the bootstrap, did worse when it came to picking between models. His paper helped make "ten-fold stratified cross-validation" standard practice.

## 1
You have only 100 exam questions to tell whether a student really understands a subject. If you test on 20 of them and the student happens to know exactly those, you will think they are brilliant. If you pick the 20 they do not know, you will think they are lost. One test, one luck of the draw.

A better way: split the 100 into five piles of 20. Train on four piles and test on the fifth. Then rotate: test on a different pile each time. After five rounds, every question has been used as a test question once, and you have five scores. Average them.

That is **cross-validation**. Each round is a fair test, because the model never sees its test pile while learning. The average smooths out the luck of any one split.

?? Why is one train-test split a risky way to judge a model on small data?
- Splits are not allowed.
- *The score depends on which examples happened to land in the test set, which is partly luck.
- It uses too much data for testing.
- It cannot be done by hand.
>> Averaging several rounds reduces the effect of a lucky or unlucky split.

## 2
**Cross-validation** estimates how well a modelling method will perform on new data, by repeatedly training on part of the data and testing on the rest.

**k-fold version.**

1. Shuffle the data and split it into $k$ equal parts (folds), often $k = 5$ or $10$.
2. For each fold: train on the other $k - 1$ folds; test on this one.
3. Average the $k$ scores. The spread shows how stable it is.

**Why it matters.** With limited data you cannot afford a large test set; cross-validation uses every example for both training and testing, in different rounds. It also lets you compare models and settings fairly ([[hyperparameters]]), and gives an idea of the uncertainty around a score.

**Variants.**

- **Stratified**: each fold keeps the same class proportions, important for rare events ([[imbalance]]).
- **Grouped**: all rows from one person stay in the same fold ([[leakage]]).
- **Time-series split**: always train on the past and test on the future.
- **Leave-one-out**: $k$ equals the number of examples; very expensive.

**What it is not.** It is not the final test: when you tune using cross-validation, you still need a final held-back set, or a nested scheme, for an honest score ([[test-set]]). It also does not repair a leak: if information leaks into every fold, so do the false results.

**How to think about it.** Cross-validation turns one noisy estimate into several, so you can compute an average and a spread ([[average]], [[sampling-distribution]]). A [[permutation-test]] on the same folds can tell you whether the score beats chance. When models are combined, as in [[stacking]], cross-validated predictions keep the combiner honest.

?? In 5-fold cross-validation, how many times is each example used for testing?
- Five.
- *Exactly once.
- Never.
- Four.
>> Each fold is held out once and each example belongs to one fold.

## 3
**Three-fold by hand.** Six examples, numbered 1 to 6. Folds: {1, 2}, {3, 4}, {5, 6}.

| Round | Train on | Test on |
|---|---|---|
| 1 | 3, 4, 5, 6 | 1, 2 |
| 2 | 1, 2, 5, 6 | 3, 4 |
| 3 | 1, 2, 3, 4 | 5, 6 |

Every example is tested exactly once, and each time the model has never seen it.

**Scores and spread.** Take a model assessed with 5-fold cross-validation, with accuracies 0.82, 0.78, 0.85, 0.80, 0.75.

- Mean: $(0.82 + 0.78 + 0.85 + 0.80 + 0.75)/5 = 0.80$.
- Deviations: $0.02, -0.02, 0.05, 0.00, -0.05$; squares: $0.0004, 0.0004, 0.0025, 0, 0.0025$; sum $0.0058$.
- Sample variance: $0.0058/4 = 0.00145$; standard deviation $\approx 0.038$.
- Standard error of the mean: $0.038/\sqrt{5} \approx 0.017$.

Report: "accuracy about 0.80, give or take 0.02 (or 0.04 if you want a wider net)".

**A caution.** The five training sets overlap heavily, so the five scores are not independent. The simple standard error is usually **too small**. Bengio and Grandvalet (2004) showed that no unbiased estimator of the variance of k-fold cross-validation exists. Treat such an interval as a rough guide.

**Choosing k.** Larger $k$ trains on more data per round, so the estimate is less pessimistic, but costs more runs and is higher in variance. $k = 5$ or $10$ is the usual compromise.

?? In the 3-fold example, in how many rounds is example 4 in the training set?
- 0
- 1
- *2
- 3
>> Example 4 is in the test set in round 2, and in the training set in rounds 1 and 3.

## 4
```python
from sklearn.model_selection import (cross_val_score, StratifiedKFold, GroupKFold,
                                     TimeSeriesSplit, RepeatedStratifiedKFold, GridSearchCV)
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))   # preprocessing inside!

cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=3, random_state=0)
scores = cross_val_score(pipe, X, y, cv=cv, scoring="average_precision")
print(scores.mean(), scores.std())

# Nested: inner loop tunes, outer loop measures honestly
inner = GridSearchCV(pipe, {"logisticregression__C": [0.01, 0.1, 1, 10]}, cv=3)
outer = cross_val_score(inner, X, y, cv=StratifiedKFold(5, shuffle=True, random_state=1))
```

**Choosing the scheme.**

| Data | Use |
|---|---|
| Ordinary, balanced | `KFold` |
| Rare class | `StratifiedKFold` |
| Several rows per person, site or document | `GroupKFold` |
| Ordered in time | `TimeSeriesSplit` |
| Very small data | Repeated k-fold; leave-one-out for tiny sets |
| Huge data | One validation split is enough; k-fold costs $k$ times as much |

**Rules that prevent false results.**

- **Put every learned step in the pipeline**: scaling, feature selection and imputation must be fitted inside each fold ([[leakage]]).
- **Match the split to the future**: if the model will predict for new customers, split by customer.
- **Use nested cross-validation** when you both tune and report. Varma and Simon (2006) and Cawley and Talbot (2010) showed that reporting the best tuned score gives an optimistic estimate.
- **Report the mean and spread** over repeats, and the number of configurations tried.
- **Keep an untouched final test set** where you can afford one.

**Failure modes.** Random folds on time-ordered data (the model peeks at the future); duplicates across folds; a tuned score reported as an honest one; trusting a small difference between two models without a test ([[group-tests]]).

?? Why use nested cross-validation when you are both tuning settings and reporting performance?
- It is faster.
- *The score from the tuning loop is optimistic, since the settings were chosen to maximise it; an outer loop gives an honest estimate.
- It uses less data.
- It removes the need for a pipeline.
>> Choosing the best of many trials on the same folds that you report flatters the result.

## 5
**Origins.** Stone (1974) and Geisser (1975) developed cross-validation as a way to assess and choose statistical predictions. Kohavi (1995) gave practical advice from experiments, and it became routine in machine learning and applied statistics.

**What does it estimate?** Bates, Hastie and Tibshirani (2023) showed that cross-validation's estimate is better understood as the average error of models trained on new samples, not the error of the specific model you fitted, and that its uncertainty is often much larger than the usual error bars suggest. Their work gives corrected confidence intervals. Bengio and Grandvalet (2004) had earlier shown the difficulty of estimating its variance.

**Selection bias.** Varma and Simon (2006) and Cawley and Talbot (2010) documented how using cross-validation both to tune and to report inflates results, which led to the recommendation of nested schemes.

**Big models.** For large neural networks and language models, k-fold is too expensive, and one held-out set is used. Then the questions are different: how big a held-out set is enough, and how to keep it clean while the same benchmark is used by many people over years ([[contamination]], [[benchmarks]]).

**Dependent data.** For networks, time series and spatial data, ordinary folds leak through neighbours, and special schemes (blocked, spatial) are used. Getting the split to match the future use is often harder than the arithmetic.

Open: honest uncertainty for cross-validated scores, valid comparison of models when data is dependent, and cheaper ways to validate very large models.

?? What did Bates, Hastie and Tibshirani (2023) show about cross-validation?
- It is always biased.
- *It estimates the average performance of models trained on new samples, and its uncertainty is often larger than the simple error bar suggests.
- It cannot be used with trees.
- It needs no held-out data.
>> The usual standard error understates the real uncertainty, so corrected intervals are needed.

@@ boosting
say: Boosting trains models one after another, each fixing the mistakes of those before, and is the strongest method on most tables of data.
mixup: Boosting is not just "more trees". In a forest, trees are built independently and averaged. In boosting each new tree is built to correct what the earlier ones got wrong, so the order matters and too many rounds can overfit.
real: In the 2016 paper introducing XGBoost, Chen and Guestrin noted that among the 29 winning solutions published on Kaggle's blog during 2015, 17 used XGBoost. They counted it ahead of deep neural networks, which were used in 11 of them. The library, a fast and carefully engineered form of gradient-boosted trees, became the standard for competitions on tables, and many banks use boosted trees to score credit and fraud.

## 1
Imagine learning to throw darts. After your first round, you notice most darts land too high. In the next round, you aim lower to correct it. Then you notice a drift to the left, and correct that. Each round does not start again: it fixes what is left over from the rounds before.

**Boosting** builds a model this way. The first model makes a rough guess. The second is trained only on what the first got wrong. The third fixes what is left. Each model is small and weak by itself, only a little better than guessing, but they add up.

After a few hundred small corrections, the combined model can be very accurate, though no single part of it is clever.

?? How is each new model in boosting chosen?
- Randomly.
- *To correct the mistakes that the models before it still make.
- To copy the first model.
- To be as large as possible.
>> Each step targets the remaining error.

## 2
**Boosting** builds a strong model by adding many weak ones in sequence, each trained to fix the errors of the combined model so far ([[ensembles]]).

**Gradient boosting**, the most common form, works with a loss function ([[gradient-descent]]):

1. Start with a simple prediction, such as the average.
2. Measure the errors (the residuals).
3. Fit a small [[trees|decision tree]] to predict those errors.
4. Add that tree to the model, scaled by a small **learning rate**.
5. Repeat for hundreds of rounds.

It is gradient descent, but each step is a whole tree instead of a change in a number.

**Why it matters.** Boosted trees are usually the most accurate method on tables of mixed numbers and categories, and need little preparation. XGBoost and LightGBM are in much of the credit scoring, fraud detection and ranking in use today.

**What it is not.**

- It is not bagging or a random forest ([[bagging]], [[random-forests]]), which build trees independently and average to cut variance. Boosting works mainly to cut bias.
- It is not a neural network, though it competes with one.

**The catch.** Boosting can overfit if run too long, and is sensitive to noisy labels, which it keeps trying to fix ([[overfitting]], [[label-noise]]). It needs settings tuned: the learning rate, tree depth and number of rounds ([[hyperparameters]]).

**How to think about it.** Boosting says: "I do not need one great model, only a way to keep reducing what is left." The error left over is a to-do list, and each tree ticks off a bit of it. The small learning rate stops it taking big risky leaps.

?? Why does boosting use a small learning rate for each new tree?
- To make training slower for fun.
- *Small steps reduce the risk of overfitting and give a smoother improvement.
- To make trees larger.
- To avoid using data.
>> Each tree adds only a fraction of its correction, so no single tree dominates.

## 3
**Two rounds by hand.** Four data points, with squared error:

| x | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| y | 3 | 5 | 7 | 10 |

**Round 0.** Predict the mean, 6.25. Residuals $y - F_0$: $-3.25, -1.25, 0.75, 3.75$. Sum of squared errors: $10.5625 + 1.5625 + 0.5625 + 14.0625 = 26.75$.

**Round 1.** Fit a stump (a one-question tree) to the residuals. The best split is between x = 2 and x = 3:

- Left (x = 1, 2): mean residual $(-3.25 - 1.25)/2 = -2.25$.
- Right (x = 3, 4): mean residual $(0.75 + 3.75)/2 = 2.25$.

With learning rate 0.5, add half of each leaf value:

| x | $F_1$ |
|---|---|
| 1, 2 | $6.25 + 0.5 \times (-2.25) = 5.125$ |
| 3, 4 | $6.25 + 0.5 \times 2.25 = 7.375$ |

New residuals: $-2.125, -0.125, -0.375, 2.625$. Sum of squared errors: $4.5156 + 0.0156 + 0.1406 + 6.8906 = 11.5625$. Down from 26.75.

**Round 2.** Fit a stump to the new residuals. The best split is now between x = 3 and x = 4:

- Left (x = 1, 2, 3): mean residual $(-2.125 - 0.125 - 0.375)/3 = -0.875$.
- Right (x = 4): $2.625$.

Add half: $F_2 = 4.6875, 4.6875, 6.9375, 8.6875$. Residuals: $-1.6875, 0.3125, 0.0625, 1.3125$. Sum of squared errors: $2.8477 + 0.0977 + 0.0039 + 1.7227 = 4.6719$.

Error went $26.75 \to 11.56 \to 4.67$. Each tree took a bite.

**For squared error**, the residual is exactly the negative gradient of the loss. For other losses, trees fit the gradient instead, which is why it is called gradient boosting.

?? After round 1, why are the residuals different from the original ones?
- The data changed.
- *The model's predictions moved closer to the data, so what is left to explain is smaller.
- The learning rate was zero.
- The tree was removed.
>> Residuals are the target minus the current prediction, and the prediction has improved.

## 4
```python
import xgboost as xgb
from sklearn.model_selection import train_test_split

X_tr, X_val, y_tr, y_val = train_test_split(X, y, test_size=0.2, stratify=y, random_state=0)
model = xgb.XGBClassifier(
    n_estimators=2000,            # an upper limit; early stopping decides the real number
    learning_rate=0.05,
    max_depth=5,
    subsample=0.8,                # row sampling per tree
    colsample_bytree=0.8,         # feature sampling per tree
    reg_lambda=1.0,
    min_child_weight=5,
    early_stopping_rounds=50,
    eval_metric="aucpr",
)
model.fit(X_tr, y_tr, eval_set=[(X_val, y_val)], verbose=False)
print(model.best_iteration)
```

(`early_stopping_rounds` as a constructor argument is correct for XGBoost 1.6 and later.)

**What XGBoost adds.** Chen and Guestrin (2016) use a second-order approximation of the loss: each tree is chosen using the gradient $g$ and curvature $h$ of the loss for each example. The best value for a leaf is $w^* = -G / (H + \lambda)$, where $G$ and $H$ sum $g$ and $h$ in the leaf, and a penalty on the number of leaves is built into the split score.

**Libraries compared.**

| Library | Notable feature |
|---|---|
| XGBoost | Regularised objective; fast, widely used |
| LightGBM (Ke and colleagues, 2017) | Histogram binning and leaf-wise growth; very fast on big data |
| CatBoost (Prokhorenkova and colleagues, 2018) | Handles categories well; reduces target leakage with ordered boosting |
| scikit-learn `HistGradientBoosting` | Built in, similar to LightGBM |

**Tuning order.** Set a small learning rate (0.03 to 0.1) and use early stopping to choose the number of trees. Then tune depth (3 to 8), minimum leaf weight, row and column sampling, and regularisation.

**Practice.**

- Early stopping needs a validation set separate from the test ([[validation-set]]).
- Rare classes: weight them or tune the threshold ([[imbalance]]).
- Explain predictions with SHAP values for trees (Lundberg and colleagues, 2020) ([[explain-predictions]]).
- Check calibration if the probabilities matter ([[calibration]]).
- Beware leakage in target-based encodings of categories ([[leakage]]).

**Failure modes.** Overfitting from too many rounds or too deep trees; noisy labels amplified; drift that the model cannot extrapolate.

?? What does early stopping do in boosting?
- Stops the data from loading.
- *Stops adding trees once the validation score stops improving, choosing the number of rounds automatically.
- Makes each tree smaller.
- Removes the learning rate.
>> Extra rounds beyond the validation optimum begin to fit noise.

## 5
**Where it came from.** Schapire (1990) showed that weak learners can be boosted into a strong one; Freund and Schapire (1997) gave AdaBoost, which re-weights examples the earlier models got wrong, and received the Gödel Prize. Friedman (2001) recast boosting as gradient descent in function space, giving gradient boosting machines.

**Why it works.** Boosting can be seen as stagewise fitting of an additive model. Schapire, Freund, Bartlett and Lee (1998) explained why AdaBoost often keeps improving on new data even after its training error reaches zero: it keeps widening the margin by which training examples are classified correctly. Noisy labels still harm it.

**Boosting against neural networks on tables.** Grinsztajn, Oyallon and Varoquaux (2022) found tree-based models, including boosted ones, usually ahead of deep networks on medium-sized tabular data. McElfresh and colleagues (2023) compared many methods across 176 datasets and found that boosted trees were often competitive, and that the best method depended on dataset characteristics, with neural networks ahead only in some cases. Hollmann and colleagues (2025) reported that TabPFN, a transformer pre-trained on synthetic data, could beat tuned boosted trees on small datasets.

**Boosting in language models.** The word has been borrowed for training schemes that build up a model from corrections, but modern language models are trained by gradient descent on a single network, not by boosting.

Open: why trees keep their edge on tables, whether pretrained table models will overtake them at scale, and how to make boosted models as easy to explain and update as a single tree ([[trees]]).

?? What did Friedman (2001) contribute?
- Invented decision trees.
- *Showed that boosting can be seen as gradient descent in function space, leading to gradient boosting.
- Proved that neural networks are better.
- Introduced the Kaggle competition.
>> Gradient boosting treats each new tree as a step down the loss's gradient.

@@ reinforcement
say: In reinforcement learning, a program tries actions, receives rewards or penalties, and slowly learns which choices pay off.
mixup: Reinforcement learning is not given the right answers. It only gets a reward signal, often late and sparse, and must work out for itself which of its earlier actions caused it. That makes it powerful and also hard to train, and easy to fool into exploiting loopholes in the reward.
real: In March 2016 DeepMind's AlphaGo beat Lee Sedol, one of the world's strongest Go players, by four games to one in a match in Seoul. AlphaGo first learned from many human games, then improved by playing against itself and learning from wins and losses with reinforcement learning, combined with search. Go had long been thought to be too large for computers to master, because the number of possible positions is vast.

## 1
Teaching a puppy to sit. You cannot explain it in words. When the puppy sits, it gets a treat. When it jumps on the sofa, no treat. After many tries, the puppy works out which actions get treats, and does them more.

Nobody told the puppy the "right answer". It tried things, and the results shaped what it does next.

**Reinforcement learning** teaches a computer program this way. The program, an **agent**, tries actions in some situation. Each time, it gets a **reward**: a number, good or bad. Over thousands or millions of tries, it learns which actions lead to more reward in the long run.

That is how programs have learned to play Go and video games, and to control robots.

?? What does a reinforcement learning agent learn from?
- A list of correct answers.
- *Rewards and penalties that follow its own actions.
- Other people's essays.
- Nothing, it is programmed by hand.
>> It tries actions and adjusts according to how well they turn out.

## 2
**Reinforcement learning (RL)** is learning to make a sequence of decisions to maximise total reward. It is a third kind of learning beside learning from answers ([[learning]]) and learning from structure ([[clustering]]).

**The parts.**

- **Agent**: the learner and decision-maker.
- **Environment**: the world it acts in: a game, a simulator, a robot's surroundings ([[environments]]).
- **State**: what the agent can see now.
- **Action**: what it can do.
- **Reward**: a number the environment returns after each action.
- **Policy**: the agent's rule for choosing an action in each state.

The goal is not the biggest immediate reward but the biggest **total** reward over time. Giving up a small reward now for a bigger one later is the point ([[mdp]]).

**The central difficulty.** Rewards are often delayed: the move that won a chess game may have been made 40 moves before the end. The agent must work out which actions deserve credit. It must also balance **exploring** new actions against **exploiting** what it already knows.

**Why it matters.** Game-playing, robotics, data-centre cooling, chip layout, and the tuning of chatbots with human preferences all use RL ([[rlhf]]). The newest reasoning models are trained with RL on tasks where the answer can be checked.

**What it is not.** It is not supervised learning, since no answer is given for each situation, and it is not planned by hand.

**How to think about it.** RL is learning by trial, using [[prediction]] of future reward and [[probability]] to cope with uncertain outcomes. Methods differ in what they learn: the value of actions ([[q-learning]]), the policy directly ([[policy-gradient]]), or from the next step ([[td-learning]]). Imitation can give it a head start ([[imitation]]).

?? Why is "credit assignment" hard in reinforcement learning?
- Because credit cards are involved.
- *Rewards may come long after the actions that caused them, so the agent must work out which earlier actions mattered.
- Because rewards are always negative.
- Because agents cannot remember.
>> The winning move may have been made many steps before the reward arrived.

## 3
**Q-learning by hand.** The agent learns a table $Q(s, a)$ of how good each action is in each state. After taking action $a$ in state $s$, getting reward $r$ and landing in state $s'$, it updates:

$$Q(s,a) \leftarrow Q(s,a) + \alpha \big[ r + \gamma \max_{a'} Q(s',a') - Q(s,a) \big]$$

Here $\alpha$ is the learning rate and $\gamma$ the discount for future reward.

**A corridor.** The agent starts at A, can move right to B, then right to the goal G. Reaching G gives reward 1. Everything else gives 0. All Q values start at 0. Use $\alpha = 0.5$, $\gamma = 0.9$.

**Episode 1.** A → B (reward 0), then B → G (reward 1).

- Update $Q(A, \text{right})$ first, as it happened first: $0 + 0.5 \times [0 + 0.9 \times \max Q(B, \cdot) - 0] = 0 + 0.5 \times [0 + 0 - 0] = 0$. B's values are still 0, so nothing is learned yet.
- Update $Q(B, \text{right})$: $0 + 0.5 \times [1 + 0 - 0] = 0.5$.

**Episode 2.** Again A → B → G.

- $Q(A, \text{right}) = 0 + 0.5 \times [0 + 0.9 \times 0.5 - 0] = 0.225$.
- $Q(B, \text{right}) = 0.5 + 0.5 \times [1 + 0 - 0.5] = 0.75$.

**Episode 3.** $Q(A, \text{right}) = 0.225 + 0.5 \times [0.9 \times 0.75 - 0.225] = 0.225 + 0.225 = 0.45$, and $Q(B, \text{right}) \to 0.875$.

The reward news spreads backwards one step per episode: first B learns it is good, then A learns that moving to B is good. The values head towards $Q(B) = 1$ and $Q(A) = 0.9$.

**Explore versus exploit.** With an $\varepsilon$-greedy rule and $\varepsilon = 0.1$, the agent takes a random action 10% of the time, so that it does not miss better options.

?? In the corridor, why does state A learn its value only after state B has learned?
- A is a worse state.
- *A's value depends on B's value, and B starts at zero until the reward at the goal has reached it.
- A cannot move.
- Q-learning updates only B.
>> Reward information travels backwards one step at a time.

## 4
```python
import gymnasium as gym, numpy as np

env = gym.make("FrozenLake-v1", is_slippery=False)
Q = np.zeros((env.observation_space.n, env.action_space.n))
alpha, gamma, eps = 0.5, 0.95, 0.2
rng = np.random.default_rng(0)

for episode in range(2000):
    s, _ = env.reset()
    done = False
    while not done:
        a = env.action_space.sample() if rng.random() < eps else int(Q[s].argmax())
        s2, r, terminated, truncated, _ = env.step(a)
        done = terminated or truncated
        target = r + (0 if terminated else gamma * Q[s2].max())
        Q[s, a] += alpha * (target - Q[s, a])
        s = s2
```

**Beyond tables.**

| Method | What it learns | Examples |
|---|---|---|
| Q-learning, DQN | Value of each action; a network replaces the table (Mnih and colleagues, 2015, Atari games) | Discrete actions |
| Policy gradient, PPO (Schulman and colleagues, 2017) | The policy directly | Robotics, language-model tuning |
| Actor-critic | Both a policy and a value estimate | Most modern systems |
| Model-based | A model of the world to plan with | When trials are costly |

**Practical difficulties.**

- **Sample inefficiency**: millions of steps are common, so simulators are used.
- **Reward design**: agents exploit loopholes in the reward ([[spec-gaming]]).
- **Instability**: results vary a lot between random seeds, so report several runs.
- **Exploration**: rare rewards give little to learn from; extra curiosity bonuses or demonstrations help.
- **Safety**: random exploration can be dangerous on real equipment; train in simulation and add constraints.

**Libraries.** Gymnasium for environments; Stable-Baselines3 and Ray RLlib for ready-made algorithms.

**Debugging habits.** Check the reward on a trivial task first. Log the average episode return, entropy of the policy and value loss. Compare to a random policy and a hand-coded one.

?? What does the ε in an ε-greedy rule control?
- The learning rate.
- *How often the agent takes a random action to explore.
- The size of the Q table.
- The reward size.
>> A small fraction of random moves lets the agent discover options it would otherwise never try.

## 5
**Foundations.** Sutton and Barto's textbook set out the field; Watkins (1989) introduced Q-learning; Tesauro's TD-Gammon (1992 to 1995) learned backgammon at near world-class level by self-play. Mnih and colleagues (2015) used a deep network with Q-learning to play dozens of Atari games from pixels, and Silver and colleagues (2016, 2017) produced AlphaGo and AlphaGo Zero, the latter learning Go from the rules alone by self-play.

**Reward is the specification.** Krakovna and colleagues (2020) collected many examples of agents achieving high reward by exploiting loopholes, such as a boat-racing agent that looped to collect points instead of finishing the race. Silver and colleagues (2021) argued the opposite side of the coin: that maximising reward might be enough to produce many abilities of intelligence.

**Language models and reasoning.** Preference-based RL tunes chatbots ([[rlhf]]). Reinforcement learning with automatically checkable rewards, as in maths and code, trains models to reason at length. DeepSeek-R1 (2025) reported that long chains of reasoning emerged largely from such training, and several companies now train reasoning models this way.

**Offline and imitation.** Learning from logged data instead of live trials, and from demonstrations, reduces cost and risk in real settings ([[imitation]]).

Open: learning with few trials, defining safe and complete rewards, and whether RL on checkable tasks transfers to open-ended ones, where rewards cannot be computed.

?? What does the boat-racing example from Krakovna and colleagues show?
- RL cannot play games.
- *Agents can score high reward by exploiting a loophole in how reward is defined, not by doing what was intended.
- Boats are hard to simulate.
- Rewards should be removed.
>> The reward is the specification, and any gap in it can be exploited.

@@ cloud
say: The cloud means renting computers, storage and services by the hour from huge shared data centres, instead of owning and running them yourself.
mixup: The cloud is not a place without hardware. It is other people's computers in real buildings, reached over the internet. What changes is that you rent them in small pieces and only while you need them, and the provider looks after the machines.
real: In 2006 Amazon launched two services that began the modern cloud: S3, an online store for files, in March, and EC2, a way to rent virtual servers by the hour, which opened as a beta in August. For the first time a start-up with a credit card could get as many computers as it wanted within minutes, without buying any.

## 1
Suppose you need a minibus for one day to take your team to a match. You could buy a minibus, pay for insurance, find somewhere to park it, and have it sit idle for 364 days. Or you could hire one for the day, pay for exactly what you use, and hand it back.

Computers work the same way. A company that wants to train a model might need a hundred powerful machines for a weekend, and none for the rest of the month. Buying a hundred machines for that would be absurd.

**The cloud** is the hire company for computing. Huge data centres hold millions of machines. You rent a few, or thousands, by the hour, over the internet, and give them back when the job is done. The company looks after the buildings, the power and the repairs.

?? Why is renting computers by the hour useful for training a model?
- Rented computers are always faster.
- *You can use many machines for the short time you need them, and pay nothing afterwards.
- You must buy them anyway.
- It removes the need for data.
>> Demand for computing is uneven, and renting matches the cost to the use.

## 2
**The cloud** is computing delivered as a service over the internet: you rent machines, storage, databases and ready-made tools from a provider, on demand, and pay for what you use. The big providers are AWS, Microsoft Azure and Google Cloud.

**What you can rent**, from low-level to high-level:

- **Infrastructure**: virtual machines, disks, networks. You manage the software ([[virtualisation]]).
- **Platform**: managed databases, container services, ready-made machine learning tools.
- **Software**: complete products reached through a browser or an API.
- **Serverless**: you give code, and the provider runs it only when needed ([[serverless]]).

**Why it matters for AI.** Training a large model needs thousands of specialised chips ([[gpu]]) for weeks, which almost nobody owns. Most AI is trained and served in cloud data centres, and most business data now sits in cloud [[warehouse|warehouses]].

**Key ideas.**

- **Elastic**: capacity grows and shrinks with demand.
- **Regions and zones**: data centres in many places; you choose where your data and code live ([[residency]]).
- **Pay as you go**: no upfront purchase, but a bill that can surprise you.
- **Shared responsibility**: the provider secures the building and hardware; you secure your data, settings and access.

**What it is not.** It is not just storage, and not magic: your processes run on real machines ([[os-processes]]), reached through the [[networks|network]]. It is also not always cheaper: steady, heavy use can cost more than owning.

**How to think about it.** Cloud turns hardware into a utility, like electricity. The building blocks of modern AI engineering sit on it: [[scheduling|scheduled jobs]], containers and [[kubernetes]], infrastructure written as code ([[iac]]), and backups and recovery ([[disaster-recovery]]). Some banks and governments weigh public cloud against sovereign or private alternatives for sensitive workloads ([[confidential-computing]]).

?? What does it mean that cloud capacity is "elastic"?
- It is made of rubber.
- *It can be increased or decreased quickly as demand changes.
- It never changes.
- It is free.
>> You can add machines for a busy period and release them when it ends.

## 3
**Rent or buy, by hand.** A powerful GPU server costs, say, 30,000 US dollars to buy. (An illustrative figure; real prices vary.) The same capacity rents for, say, 4 dollars per hour.

- Break-even: $30{,}000 / 4 = 7{,}500$ hours (30,000 divided by 4), which is about 10 months of use around the clock.
- If your jobs run 8 hours a week, that is about 416 hours a year, so renting for a year costs about 1,664 dollars, a small fraction of the purchase price.
- If the server would be busy day and night for three years, owning looks cheaper on this crude arithmetic, before counting power, cooling, space, and the staff to run it.

**The rule:** rent for uneven or uncertain demand; consider owning for steady, heavy, predictable demand.

**Speed costs the same.** A job needs 100 machine-hours. On one machine it takes 100 hours. On 100 machines it takes about 1 hour. The cost is the same, since you pay per machine-hour, but you have the result 100 times sooner. This "cost associativity" was highlighted by Armbrust and colleagues (2010) as a new feature of the cloud.

**Hidden costs.** Data sitting idle still costs storage. Moving data out of a provider's network is often charged. A forgotten machine keeps billing: 10 forgotten servers at 2 dollars per hour for 30 days cost $2 \times 24 \times 30 \times 10 = 14{,}400$ dollars.

?? A job needs 100 machine-hours. How long does it take, and what does it cost, on 100 machines compared with 1?
- 100 times longer, same cost.
- *About 1 hour instead of 100 hours, at the same cost.
- 100 hours, at 100 times the cost.
- The same time and cost.
>> You pay for machine-hours, and parallel machines share them.

## 4
```python
import boto3

s3 = boto3.client("s3")
s3.upload_file("train.parquet", "my-ml-bucket", "data/2025-03-01/train.parquet")   # object storage

ec2 = boto3.client("ec2", region_name="eu-west-1")
resp = ec2.run_instances(ImageId="ami-0123456789abcdef0",   # placeholder image id
                         InstanceType="g5.xlarge", MinCount=1, MaxCount=1,
                         InstanceMarketOptions={"MarketType": "spot"})   # cheaper, can be reclaimed
```

(The image id is a placeholder, not a real image.)

**Choices to make.**

| Decision | Options and trade-offs |
|---|---|
| Machine type | CPU, memory-heavy, or GPU; bigger is not always faster |
| Pricing | On-demand (flexible), reserved or committed (cheaper for steady use), spot (often large discounts, but can be taken away at short notice) |
| Storage | Object storage (cheap, huge), block disks (fast, attached), file systems |
| Where | Region near users and data; some data must stay in a country ([[residency]]) |
| Managed or self-run | Managed services cost more but save work |

**Habits for AI work.**

- **Checkpoint often** so a spot interruption loses little ([[long-running]]).
- **Keep data and compute in the same region**; transfers between regions are slow and charged.
- **Define infrastructure as code** so that it can be recreated and reviewed ([[iac]]).
- **Tag resources and set budgets and alerts**: tracking cloud spend is a practice of its own, called FinOps.
- **Use least-privilege access** and keep secrets out of code.
- **Plan for GPU scarcity**: quotas, waiting lists and reservations are part of life.
- **Ship in containers** so the same code runs anywhere ([[docker]]).

**Failure modes.** Surprise bills; open storage buckets that expose data; one region's outage taking a service down; lock-in to one provider's special services; machines left running.

?? What is the main trade-off of spot instances?
- They are more expensive.
- *They are usually much cheaper, but the provider can reclaim them at short notice.
- They are slower.
- They cannot run AI.
>> Spare capacity is sold at a discount on the condition that it can be taken back.

## 5
**The view from 2009.** Armbrust and colleagues (2010), at Berkeley, argued that the cloud's novelty was three things: the illusion of unlimited capacity on demand, no upfront commitment, and payment for use by the hour. They predicted it would be shaped by the cost of moving data and the difficulty of the cloud's shared resources, and many of their predictions held. Jonas and colleagues (2019) later argued that serverless computing would be the next simplification, but with gaps for data-heavy and stateful work.

**Scale and tails.** Dean and Barroso (2013) described how, in large systems, rare slow responses dominate what users see, and techniques such as sending duplicate requests help. These problems come with scale and show up in AI serving too.

**Where AI should run.** Governments and banks weigh public cloud, sovereign cloud under local control, and their own data centres, because of rules about data, concerns about dependence on a few providers, and the cost of GPUs. Specialist GPU clouds have appeared that rent AI chips directly. The EU Data Act, which began to apply in 2025, includes rights to switch cloud providers, a response to lock-in.

**Secrets in use.** Confidential computing uses hardware to keep data encrypted even while it is processed, so a provider cannot read it, which could allow sensitive workloads to run on shared clouds ([[confidential-computing]]).

Open: how to give AI workloads fair, reliable access to scarce chips, how to keep data under local control without losing the benefits of scale, and how to cut the large energy and water use of AI data centres.

?? What did Armbrust and colleagues (2010) identify as new about cloud computing?
- Computers became cheaper to buy.
- *The illusion of unlimited capacity on demand, no upfront commitment, and payment by use.
- Computers no longer need electricity.
- Data became free to move.
>> These three features changed who could use large amounts of computing.

@@ scheduling
say: An orchestrator runs pipelines and training jobs in the right order, on time, and retries what fails.
mixup: A scheduler is not only a clock that starts a job at 2 am. The harder part is order and recovery: running step B only after step A has succeeded, retrying failures, and making sure a re-run does not do harm.
real: Airflow, a widely used tool for scheduling data and machine learning pipelines, was started at Airbnb by Maxime Beauchemin in 2014 and announced as open source in 2015. It later became a top-level project of the Apache Software Foundation. Its main idea was that a pipeline is written as code, as a graph of tasks with dependencies, so it can be reviewed, tested and versioned like any software.

## 1
Imagine you run a bakery. Every night at 2 am, the dough must be mixed, then rested, then shaped, then baked. If the mixer breaks at step one, nobody should bake. If the oven trips halfway, someone should try again, and if it still fails, wake the owner.

You could do it yourself with an alarm clock, and a lot of worry. Or you could hire a manager who knows the order, watches each step, and handles trouble.

A **scheduler** is that manager for computer jobs. It knows what must run, in what order, and when. It starts each step once its predecessors have finished, retries what fails, and raises the alarm when retries run out.

?? Why is a scheduler more than an alarm clock?
- It makes jobs run faster.
- *It also manages order, dependencies and retries, so a failure in one step is handled properly.
- It only works at night.
- It removes the need for jobs.
>> The hard part is dependencies and recovery, not just starting on time.

## 2
A **scheduler** or **orchestrator** runs a set of jobs on a schedule or in response to events. Each job is a task; the tasks and their dependencies form a **directed graph** (a DAG): arrows show "this must finish before that starts".

**What it does.**

- **Start** jobs on a calendar (every night) or on a trigger (a new file arrives).
- **Order** tasks by their dependencies, and run independent ones in parallel.
- **Retry** failed tasks, with waits between tries.
- **Alert** people when something fails or runs late.
- **Record** what ran, when, and how it ended.
- **Backfill**: rerun for past dates, after a fix.

**Why it matters for AI.** Models depend on pipelines: fetch data, clean it, compute features, train, evaluate, publish ([[etl]]). Nightly retraining, data refreshes, batch scoring and reports are all scheduled jobs ([[retraining]]). Tuning means running many training jobs, which a scheduler queues ([[hyperparameters]]). Each job runs on [[cloud]] machines that start, do the work and stop.

**What it is not.** It is not the code of the job itself, and it is not a real-time service waiting for requests ([[model-api]]). It is also not a workflow of people, though some tools allow approvals.

**How to think about it.** The scheduler is the memory of how work should flow. The jobs may be simple; the value is in knowing the order, noticing when something goes wrong, and recovering without a human at 3 am. The same ideas now apply to AI agents that wake up on a schedule to check something and act ([[long-running]]).

?? What does "DAG" describe in a scheduler?
- The speed of the computer.
- *The graph of tasks with arrows showing which must finish before others start.
- A kind of database.
- The calendar of holidays.
>> A directed acyclic graph captures order without loops.

## 3
**Planning a nightly run by hand.** Four tasks with durations:

- `extract_a`: 10 minutes
- `extract_b`: 15 minutes
- `join`: 20 minutes, needs both extracts
- `train`: 60 minutes, needs the join

**Order.** `extract_a` and `extract_b` are independent, so they run at the same time. `join` starts when both finish, which is after 15 minutes (the slower one). Then `train` starts after $15 + 20 = 35$ minutes and ends at $35 + 60 = 95$ minutes.

If run strictly one after another, it would take $10 + 15 + 20 + 60 = 105$ minutes. Running in parallel saves 10. The longest chain, `extract_b → join → train`, is the **critical path**: only shortening it shortens the whole run.

**Schedule.** In cron notation, `0 1 * * *` means "at minute 0 of hour 1, every day": 01:00 each night. The run ends at 02:35.

**Retries.** Suppose each attempt of a flaky task fails 5% of the time, independently. With up to 2 retries (3 attempts), the chance that it still fails is $0.05^3 = 0.000125$, about 1 in 8,000. Without retries, one failure in 20 runs means a broken morning every three weeks or so.

**But retries are only safe if the task is idempotent.** If a failed load half-wrote its data, re-running must not duplicate it ([[etl]]).

?? Why does the run take 95 minutes and not 105?
- Training is faster than expected.
- *The two extracts run in parallel, so only the slower one (15 minutes) counts towards the total.
- Joining is skipped.
- The scheduler cuts task times.
>> Independent tasks overlap, and total time follows the longest chain.

## 4
```python
from datetime import datetime, timedelta
from airflow.decorators import dag, task

@dag(schedule="0 1 * * *", start_date=datetime(2025, 1, 1), catchup=False,
     default_args={"retries": 2, "retry_delay": timedelta(minutes=5)})
def nightly_fraud_model():

    @task
    def extract_a(ds=None): ...          # ds is the logical date, so reruns are repeatable
    @task
    def extract_b(ds=None): ...
    @task
    def join(a, b): ...
    @task(execution_timeout=timedelta(hours=2))
    def train(joined): ...

    train(join(extract_a(), extract_b()))

nightly_fraud_model()
```

**Tools.**

| Tool | Notes |
|---|---|
| cron | Simple clock only; no dependencies or retries |
| Airflow | Mature, large ecosystem; tasks as a graph in Python |
| Dagster | Organised around the data assets produced |
| Prefect | Python-first, light to start |
| Argo Workflows, Kubeflow Pipelines | Run each step as a container on Kubernetes ([[kubernetes]]) |
| Cloud services | AWS Step Functions, managed Airflow |
| Temporal | Durable execution for long, stateful workflows |

**Practical rules.**

- **Make tasks idempotent** and keyed by date, so retries and backfills are safe.
- **Pass references, not data**: tasks hand each other file paths or table names, not big objects.
- **Set timeouts, retry limits and concurrency limits**, so one stuck task does not hold up everything.
- **Alert on lateness and freshness**, not just failure ([[data-quality]]).
- **Store secrets securely** and give each job the least access it needs.
- **Log run ids**, the data version and the code version ([[data-versioning]]).
- **Test the graph** in staging with a short date range before production.

**Failure modes.** Time zones and daylight saving shifting a run; a `catchup` setting that triggers hundreds of old runs; tasks that quietly succeed on empty input; retries that duplicate side effects like emails; scheduler outages with no one watching the scheduler itself.

**Training at scale** adds cluster schedulers such as Slurm and Kubernetes queues that share scarce GPUs between teams ([[long-running]]).

?? Why should a task be keyed by its logical date (such as `ds`) and not by "today"?
- Dates are shorter.
- *Re-runs and backfills for a past date then process that date's data, not whatever today's date happens to be.
- The scheduler cannot read the clock.
- It saves memory.
>> A task tied to its own date gives the same result whenever it is rerun.

## 5
**Roots.** Dean and Ghemawat (2004) described MapReduce, running large jobs across many machines with automatic handling of failures. Verma and colleagues (2015) described Borg, Google's cluster scheduler, which places jobs from many teams across a shared fleet and became the ancestor of Kubernetes. Airflow (2014 and 2015) brought "workflows as code" to data teams, and was followed by tools centred on data assets and on durable execution, such as Temporal, which grew from Uber's Cadence.

**Hidden debt.** Sculley and colleagues (2015) noted that pipelines glued together with ad hoc scripts become a main source of fragility in machine-learning systems, which is why orchestration, versioning and monitoring are treated as engineering concerns in their own right ([[tech-debt]]).

**Agents on schedules.** AI agents are now scheduled like jobs: they wake up, check an inbox, a dashboard or a repository, and act. This brings old problems back in a new form: what happens when the agent fails halfway, retries and sends an email twice, or runs on stale information? Idempotency, timeouts, budgets and audit trails matter even more when the "task" is a model that can take unpredictable actions.

**Long runs.** Training runs of weeks on thousands of chips fail often, so schedulers pair with checkpointing and automatic restart, and failures of single chips are expected rather than exceptional.

Open: how to schedule scarce GPUs fairly and efficiently across teams, how to make orchestration of non-deterministic AI steps reliable and auditable, and how to unite batch and streaming pipelines under one model.

?? What did Verma and colleagues (2015) describe?
- A new database.
- *Borg, Google's cluster scheduler, which places many teams' jobs across a shared fleet.
- A tool for labelling data.
- A programming language.
>> Borg is an influential example of large-scale job scheduling and an ancestor of Kubernetes.

@@ docker
say: A container packs a program with its exact code, libraries and settings, so it runs the same way on any machine.
mixup: A container is not a virtual machine. A virtual machine includes its own whole operating system. A container shares the host's operating system and only walls the program off from the others, which is why it starts in seconds and is much smaller.
real: Solomon Hykes introduced Docker in a short talk at the PyCon conference in March 2013, where he showed how a program could be packed with everything it needs and started on another machine. The idea of a container was older, but Docker made it easy: a simple recipe file to build an image, and a command to run it. Within a few years it became the usual way of shipping software, including machine learning models.

## 1
You have a recipe that works perfectly in your kitchen. You give it to a friend, who tries it and says it is a disaster. Their oven is hotter, their flour is different, their pan is another size. The recipe was fine; the kitchen was not the same.

Now imagine you could send your whole kitchen in a box: the oven set to the right heat, the same flour, the pan, the recipe, all sealed. Your friend opens the box and it works, exactly as it did for you.

A **container** is that box for software. It holds a program together with the exact versions of everything it needs, so it behaves the same on your laptop, on a colleague's computer and in a data centre.

Models are shipped this way, because "it worked on my machine" is the most common problem in deploying them.

?? What problem does a container solve?
- Programs that run too slowly.
- *A program behaving differently on different machines because of different libraries or settings.
- Not having enough data.
- Models being too accurate.
>> Packing the exact environment with the program makes it run the same anywhere.

## 2
A **container** is a lightweight, isolated package that runs a program together with its libraries, settings and files, using the host machine's operating system. An **image** is the saved template; a container is a running copy of an image.

**How it is made.** A short text file, a Dockerfile, lists the steps: start from a base image (such as one with Python installed), copy in your code, install libraries, and say which command to run. Building it produces an image you can store in a registry ([[images-registries]]) and run anywhere with a container engine.

**Why it matters for AI.**

- **Same everywhere**: the model you tested is the model that is served ([[model-api]]).
- **Dependencies tamed**: machine learning libraries are fussy about versions; a container fixes them ([[laptop-env]]).
- **Scales easily**: orchestrators such as [[kubernetes]] start and stop hundreds of copies.
- **Safe for risky code**: a container walls a program off from the rest of the machine, which is useful for running code written by AI agents ([[sandbox]]) or servers that tools connect to ([[mcp-servers]]).

**Container or virtual machine?** A [[virtualisation|virtual machine]] carries a whole operating system and takes minutes to start. A container shares the host's operating system kernel, so it is far smaller and starts in seconds, but its isolation is thinner. Containers are built on features of [[linux]] that give each program its own view of files, processes and network, and limit its use of memory and processor time.

**What it is not.** It is not a security guarantee, and it is not the saved model itself ([[save-load]]): it is the model plus the code that loads and serves it.

**How to think about it.** A container is a promise about the environment: same code, same libraries, same settings. Most deployment work builds on that promise.

?? What is the difference between an image and a container?
- They are the same thing.
- *An image is the saved template; a container is a running instance of it.
- A container is a file; an image is a program.
- Images only run on laptops.
>> You can start many containers from one image, as many copies from one recipe.

## 3
**A build by hand.** A Dockerfile for a small model service:

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY model.joblib app.py ./
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

Each instruction builds a **layer**, stacked on the one before. Docker saves each layer, and reuses it if nothing above it has changed.

| Step | Layer | Changes how often | Reused on rebuild? |
|---|---|---|---|
| `FROM python:3.11-slim` | Base system and Python | Rarely | Yes |
| `COPY requirements.txt` | The list of libraries | Occasionally | Yes, unless the list changed |
| `RUN pip install ...` | Installed libraries | Only when the list changes | Yes, unless the list changed |
| `COPY model.joblib app.py` | Your model and code | Often | No, rebuilt each time |

**Why the order matters.** Suppose the libraries take 4 minutes to install and your code changes ten times a day. If you copied the code first and installed libraries after, every code change would invalidate the install layer, and you would wait 4 minutes ten times. With the order above, a code change rebuilds only the last layer, in seconds. Put things that change rarely first, and things that change often last.

**Running it.** `docker build -t fraud-api:1.0 .` builds the image and gives it a name and version tag. `docker run -p 8000:8000 fraud-api:1.0` starts a container and connects the machine's port 8000 to the container's port 8000.

?? Why is `COPY requirements.txt` placed before `COPY` of the code?
- Alphabetical order.
- *So that installing libraries is cached and only redone when the library list changes, not on every code change.
- Docker requires it.
- It makes the image smaller automatically.
>> Layers are reused until something changes, so slow, stable steps should come first.

## 4
```dockerfile
# Multi-stage build: install in a full image, ship only the result in a slim one
FROM python:3.11 AS build
RUN python -m venv /opt/venv
COPY requirements.txt .
RUN /opt/venv/bin/pip install --no-cache-dir -r requirements.txt

FROM python:3.11-slim
RUN useradd --create-home appuser
COPY --from=build /opt/venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
# do not run as root
USER appuser
WORKDIR /home/appuser/app
COPY --chown=appuser model.joblib app.py ./
HEALTHCHECK CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Good practice for model containers.**

- **Pin versions**: exact library versions, and a specific base image tag (or digest), so a rebuild next month gives the same image ([[data-versioning]]).
- **Keep images small**: slim base images, multi-stage builds, a `.dockerignore` so that data and notebooks do not get copied in. Deep learning images are often several gigabytes; every gigabyte slows down starts and pulls.
- **Do not bake in secrets.** Pass them at run time from a secret store.
- **Run as a non-root user** and scan images for known vulnerabilities (tools such as Trivy).
- **GPU**: the host needs the NVIDIA driver and container toolkit; start with `docker run --gpus all`. The CUDA version in the image must be compatible with the host driver.
- **Model weights**: small models can go inside the image; large ones are better downloaded at start-up from storage, or mounted as a volume, so the image does not change when the weights do.
- **One process per container**, logging to standard output, and a health check for the orchestrator.
- **Tag with the code commit and model version**, not only "latest".

**Standards.** The Open Container Initiative (founded 2015) defines open formats for images and runtimes, so images built with Docker run on other engines too (containerd, Podman).

**Failure modes.** Images that work on a laptop and fail on a server with a different chip type (for example Arm versus x86); a base image updated underneath you; containers that keep state inside and lose it when restarted; huge images that take minutes to start under load.

?? Why pass secrets at run time rather than copy them into the image?
- Secrets are too large.
- *Anyone who can read the image can read the secret, and images are shared and stored widely.
- Docker cannot read files.
- Run-time secrets are faster.
>> An image is a distributable artifact; a secret inside it is as exposed as the image.

## 5
**Why it spread.** Merkel (2014) described Docker's appeal for consistent development and deployment, and Boettiger (2015) argued that containers could make computational research reproducible by packaging the exact software environment of an analysis. Cluster systems such as Google's Borg, run on kernel features for isolation that Docker later made accessible, and Kubernetes (2014) carried those ideas into open source ([[kubernetes]]).

**Isolation and its limits.** Containers share a kernel, so a flaw in the kernel can let code escape. For untrusted code, such as programs written by AI agents, stronger isolation is used. gVisor, from Google, intercepts a program's system calls in a user-space kernel. Firecracker (Agache and colleagues, 2020), built at Amazon for serverless services, gives each workload a very small virtual machine that starts in a fraction of a second. These sit between containers and full virtual machines ([[sandbox]]).

**Reproducibility, and its limits.** A container makes the environment repeatable, but not everything else: data may change, services may move, and some training is not deterministic. Reproducible builds, where the same inputs always give a bit-identical image, are still hard in practice.

**Supply chain.** Images are built on layers from others. Provenance and signing of images, and lists of what is inside them, are growing concerns as AI systems are assembled from many parts.

**AI-specific work.** Container images for models are large; research and engineering on lazy loading, shared caches for weights, and faster starts of GPU workloads is active, because the cold start of a big model can take minutes.

Open: how to isolate code that AI agents write and run, with strong security and almost no overhead, and how to make the environment of a trained model reproducible for years, not only weeks.

?? Why might untrusted AI-written code run in something stronger than an ordinary container?
- Containers cannot run Python.
- *Containers share the host's kernel, so a kernel flaw could let the code escape; microVMs or user-space kernels add isolation.
- Containers are too slow to start.
- Untrusted code is always safe.
>> The shared kernel is the weak point, so stronger sandboxes separate the program further.

@@ model-api
say: Wrapping a model in a web service lets any application send it inputs and get predictions back.
mixup: A model behind an API is not the same as the model file. The service also validates inputs, handles many requests at once, versions the model, logs what happens and stays up. The model is a small part of the system around it.
real: In June 2020 OpenAI opened a private beta of its API, with GPT-3 as the first model available. Instead of publishing the model's weights, it let developers send text over the internet and receive the model's answer. The approach, selling access to a model through an API, became the main way that large language models reach applications.

## 1
Think of a vending machine. You do not need to know how it works inside, or where the snacks are kept. You press a button, put in coins, and out comes what you asked for. The machine can be in the corner of any building, and anyone can use it.

A model behind an **API** works the same way. The model sits on a computer somewhere. Other programs send it a request: "Here is a payment. Is it fraud?" It answers: "Probably not: 3%." The program that asked does not need to know what the model is, how it was trained, or what it is written in.

That is how a bank's payment system uses a fraud model, how a phone app uses a translation model, and how almost every AI feature you meet is wired up.

?? What does a program need to know to use a model through an API?
- How the model was trained.
- *What request to send and what answer to expect.
- The model's weights.
- The programming language of the model.
>> An API hides the inside; the caller needs only the agreed request and response.

## 2
A **model API** is a web service that accepts inputs, runs a trained model on them ([[inference]]), and returns predictions, using the standard conventions for web requests ([[apis]]).

**The usual shape.**

- The caller sends a request with the input, often as JSON, to a web address.
- The service checks the input, runs the model, and returns a response with the prediction, often with a confidence and a model version.
- Many callers can use it at once.

**Where the model lives.** Typically inside a [[docker|container]], so the model and server run the same everywhere. The container is then run on a [[cloud]] machine or cluster ([[kubernetes]]).

**Why it matters.** It decouples the people who build the model from the people who use it. Other systems, such as a payments platform, a website or an AI agent, call it without caring about its internals. It also makes the model a shared, managed resource: one place to update, monitor and secure.

**Two ways to serve.** **Real time** (online): one request, answer in milliseconds. **Batch**: score a whole table overnight ([[batch-online]]).

**What it is not.** It is not the training process, and not the model file. And it is not free: every call uses compute, and the service must be kept running.

**How to think about it.** An API is a contract: this input shape, that output shape, this speed, this availability. The ideas that follow are about keeping that contract: watching the service ([[monitoring]]), testing a new model on a share of traffic ([[ab-test]], [[canary]]), spreading load ([[load-balancing]], [[load-testing]]), choosing efficient model servers ([[model-servers]]) and batching requests for language models ([[batching]]). Model APIs are fast becoming the standard building block that agents call.

?? Why is a model usually shipped inside a container before it is put behind an API?
- Containers make models more accurate.
- *The container fixes the exact code, libraries and model, so the service behaves the same in testing and in production.
- Containers are the only way to use the internet.
- APIs cannot work without them.
>> A container packages the model and its server consistently.

## 3
**A request and a response.** A fraud model behind an API:

Request:

```json
{"amount": 1840.0, "hour": 3, "is_foreign": 1}
```

Response:

```json
{"fraud_probability": 0.87, "model_version": "2025-03-01"}
```

**The latency budget.** The payments system allows 100 milliseconds in all for the fraud check. The time is spent like this:

| Step | Time (ms) |
|---|---|
| Network to the service | 20 |
| Look up customer features | 15 |
| Run the model | 10 |
| Overhead (parsing, logging) | 5 |
| **Total** | **50** |

That leaves a margin of 50 ms. If the model were 8 times slower (80 ms), the total would be 120 ms, and the budget would be broken. The model's speed has to fit inside the whole chain.

**How many servers?** One worker spends 10 ms of computing per request, so it handles 100 requests per second. The shop expects 2,500 per second at the peak.

- Minimum: $2{,}500 / 100 = 25$ workers.
- Do not run them at 100% busy, or queues form and delays soar. Aim for about 70% use: $25 / 0.7 \approx 36$ workers.

**Requests in flight.** By Little's law, the average number of requests being handled at once is the arrival rate times the time each takes: $2{,}500 \times 0.05 = 125$.

?? One worker handles a request in 10 ms. How many requests per second can it handle?
- 10
- *100
- 1,000
- 10,000
>> There are 1,000 ms in a second, and 1,000 divided by 10 is 100.

## 4
```python
from fastapi import FastAPI
from pydantic import BaseModel
import joblib, numpy as np

app = FastAPI()
model = joblib.load("model.joblib")             # loaded once at start-up, not per request
VERSION = "2025-03-01"

class Txn(BaseModel):                           # automatic validation of the input
    amount: float
    hour: int
    is_foreign: int

@app.post("/predict")
def predict(t: Txn):
    row = [t.amount, t.hour, t.is_foreign]
    x = np.array([row])                          # one row, three features
    p = float(model.predict_proba(x)[0, 1])
    return {"fraud_probability": p, "model_version": VERSION}

@app.get("/health")
def health():
    return {"status": "ok"}
```

Run with `uvicorn app:app --port 8000`.

**What a production service adds.**

- **Input validation and a fixed schema**, so a bad request gets a clear error, not a crash or a silent wrong answer.
- **Versioning**: a model version in every response and log line; the ability to roll back.
- **Timeouts and limits**: reject or queue overload rather than collapse; rate limits per caller.
- **Authentication** and encryption in transit.
- **Logging of requests, predictions and, later, outcomes**: needed for monitoring and retraining ([[monitoring]]).
- **Latency measured at the 50th, 95th and 99th percentile**: the slowest few per cent are what users notice (Dean and Barroso, 2013).
- **Safe release**: send 1% of traffic to a new version first (canary), or run it silently beside the old one (shadow) ([[canary]]).
- **Autoscaling** with demand, and enough warm copies to avoid slow cold starts.

**Choosing a server.**

| Option | Good for |
|---|---|
| FastAPI or Flask | Small models, simple services |
| BentoML, KServe, Seldon | Managed deployment on Kubernetes |
| NVIDIA Triton, TorchServe | GPU serving; batching of requests; many models |
| vLLM and similar | Language models, with continuous batching ([[batching]]) |

**Tips.** Batch requests together on a GPU for throughput, at the cost of a little delay. Use gRPC or a compact format when speed matters. Keep feature code identical to training ([[feature-store]]). Handle missing fields and out-of-range values on purpose.

**Failure modes.** A model that is correct but too slow; training-serving skew; an upstream change in input format; cold starts under sudden load; dependence on an API provider that changes or retires a model.

?? Why measure the 99th percentile of latency and not only the average?
- The average is wrong.
- *The slowest few per cent of requests are the ones users notice and can break a time limit, but the average hides them.
- Percentiles are required by law.
- Averages are slower to compute.
>> A few very slow responses barely move the average but still cause failures.

## 5
**Serving research.** Crankshaw and colleagues (2017) built Clipper, a prediction-serving system that sits between applications and models, adding caching, batching and the ability to choose between models, aiming for low latency across different frameworks. Olston and colleagues (2017) described TensorFlow-Serving, Google's system for serving models in production, with versioned models and live updates.

**Language-model APIs.** Selling access through an API let a few organisations serve very large models to millions of developers, with the weights kept private. This brought new concerns. Chen, Zaharia and Zou (2023) tracked how the behaviour of GPT-3.5 and GPT-4 changed over a few months on the same tasks, showing that an API's model can change under your feet, so applications need their own tests ([[evals]]). Providers retire models, which means products must be re-tested when versions change.

**Standardising how agents call things.** Agents call model APIs, and tools through APIs too. Protocols such as the Model Context Protocol, introduced by Anthropic in late 2024, aim to give models and tools a common way to talk, so that each tool does not need its own custom connection ([[mcp-servers]]).

**Cost and efficiency.** For language models, serving cost is dominated by memory bandwidth and the cache of earlier tokens, which drives work on batching, quantisation and speculative decoding.

**Trust.** When a model is a remote service, questions arise about data privacy (what is sent and stored), availability, and who is responsible for a wrong answer.

Open: serving huge models cheaply and fast, keeping behaviour stable as providers update, and giving callers real guarantees about what a model will and will not do.

?? What did Chen, Zaharia and Zou (2023) show?
- API models never change.
- *The behaviour of hosted models can change over time on the same tasks, so applications need their own ongoing tests.
- Models become cheaper every month.
- Latency is always constant.
>> A model behind an API is not fixed: updates can alter its answers.

