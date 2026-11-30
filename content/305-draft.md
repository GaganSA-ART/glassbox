@@ density-clustering
say: Density-based clustering treats clusters as crowded regions separated by empty ones, so it finds groups of any shape and leaves isolated points as noise.
mixup: Density-based clustering is not a better k-means for every case. It finds odd shapes and ignores noise, but struggles when clusters have very different densities or when the data has many dimensions, where "crowded" loses its meaning.
real: DBSCAN was introduced in 1996 by Martin Ester, Hans-Peter Kriegel, Jörg Sander and Xiaowei Xu at the KDD conference. In 2014 it received the conference's test-of-time award, as one of the most cited and used clustering methods, in fields from mapping to astronomy to spotting unusual behaviour.

## 1
Look at a map of a country at night, from space. You see bright clumps: cities. Between them, dark areas with a few scattered lights. You did not need to be told how many cities there are, and no city has to be round. A long city along a coast, or a ring of towns around a lake, is still obviously a cluster. And a lone farmhouse light is just a farmhouse, not a city.

**Density-based clustering** sees data this way. A cluster is a region where points are packed close together. Wherever there are too few neighbours, the points do not belong to any cluster; they are labelled **noise**.

It does not require you to say how many clusters there are, and it can find rings, crescents and snakes that a method built around centres would cut in pieces.

?? What does density-based clustering do with isolated points?
- Forces them into the nearest cluster.
- *Marks them as noise, belonging to no cluster.
- Deletes the whole dataset.
- Makes each its own city.
>> Points with too few neighbours are not part of any dense region.

## 2
**DBSCAN** (density-based spatial clustering of applications with noise) has two settings:

- $\varepsilon$ (eps): a radius, how close counts as "near".
- **minPts**: how many points (including itself) must lie within that radius for a point to count as crowded.

Each point is then one of three kinds:

- **Core**: has at least minPts points within $\varepsilon$.
- **Border**: not core itself, but lies within $\varepsilon$ of a core point.
- **Noise**: neither.

A cluster is a set of core points connected through chains of near neighbours, plus the border points that touch them. Clusters grow outwards from any core point until the crowd thins out.

**Where you meet it.** Mapping crime or accident hotspots, finding groups in geographic data, spotting unusual activity because it sits outside every dense region ([[anomaly]]), and grouping points in sensor and astronomical data.

**What it is not.** It is not [[k-means]]: no centres, no k, any shape. It is not a mixture model; it makes no assumption of a particular distribution. And it is a kind of [[clustering]] that needs a sensible notion of distance.

**How to think about it.** Imagine each point drawing a small circle. Where circles overlap enough, the points join up like a spreading stain, and the stain stops where the points thin out. The two settings control how big the circles are and how much overlap counts.

?? Which two settings does DBSCAN need?
- k and the learning rate.
- *A radius (eps) and a minimum number of neighbours (minPts).
- The number of clusters and their shapes.
- The depth and the width.
>> Together they define what "crowded" means.

## 3
**By hand, in one dimension.** Points: 1, 2, 3, 4, 10, 11, 12, 25. Take $\varepsilon = 1.5$ and minPts = 3 (counting the point itself).

| Point | Neighbours within 1.5 | Count | Kind |
|---|---|---|---|
| 1 | 1, 2 | 2 | border (near core point 2) |
| 2 | 1, 2, 3 | 3 | core |
| 3 | 2, 3, 4 | 3 | core |
| 4 | 3, 4 | 2 | border (near core point 3) |
| 10 | 10, 11 | 2 | border (near core point 11) |
| 11 | 10, 11, 12 | 3 | core |
| 12 | 11, 12 | 2 | border |
| 25 | 25 | 1 | noise |

**Result.** Two clusters, {1, 2, 3, 4} and {10, 11, 12}, and one noise point, 25. The two clusters stay separate because no core point of one is within 1.5 of any point of the other: the gap between 4 and 10 is 6.

**Compare k-means with k = 2.** It would have to put 25 in a cluster, dragging that cluster's centre to the right and misrepresenting it.

**Effect of the settings.** Raise $\varepsilon$ to 7, and 4 and 10 become neighbours-of-neighbours through core points, so everything except 25 merges into one cluster. Lower $\varepsilon$ to 0.5 and nothing has neighbours: all points are noise.

?? In the example, why is 25 noise?
- It is too large.
- *It has no other point within 1.5, so it has fewer than 3 neighbours and touches no core point.
- It is the last point.
- It is a border point.
>> It is neither a core point nor within reach of one.

## 4
```python
import numpy as np
from sklearn.cluster import DBSCAN, HDBSCAN
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import StandardScaler

X = StandardScaler().fit_transform(X)

# Choose eps with a k-distance plot: distance to the k-th nearest neighbour, sorted
k = 5
dist, _ = NearestNeighbors(n_neighbors=k).fit(X).kneighbors(X)
kdist = np.sort(dist[:, -1])               # plot this; eps is at the "knee"

labels = DBSCAN(eps=0.4, min_samples=k).fit_predict(X)     # label -1 means noise
labels2 = HDBSCAN(min_cluster_size=20).fit_predict(X)      # no eps to pick
```

**Choosing the settings.**

- **minPts**: a common rule is at least $d + 1$ for $d$ dimensions, often $2d$; larger for noisy data.
- **eps**: look for the knee in the sorted k-distance plot. Below it, points are in dense regions; above it, they are isolated.

**Strengths.** Any cluster shape; automatic number of clusters; built-in noise; with a spatial index (k-d tree, ball tree) it runs in about $O(n \log n)$.

**Weaknesses.**

| Problem | Why | Remedy |
|---|---|---|
| Clusters of different densities | one eps cannot suit both | HDBSCAN or OPTICS |
| High dimensions | distances concentrate, so "dense" is meaningless ([[curse-dim]]) | reduce dimension first (PCA, UMAP) ([[dim-reduction]]) |
| Sensitive to eps | small changes merge or split clusters | k-distance plot, stability checks |
| Border points | can belong to either of two clusters | assignment depends on processing order |
| Unscaled features | one feature sets the geometry | standardise ([[feature-scaling]]) |

**For geographic data**, use haversine distance with a ball tree, with eps in radians (distance divided by the Earth's radius, about 6,371 km).

**HDBSCAN** (in scikit-learn from version 1.3) builds a hierarchy over all eps at once and keeps the clusters that persist longest, so you give a minimum cluster size and not an eps.

?? Why is DBSCAN a poor choice when clusters have very different densities?
- It cannot handle two clusters.
- *A single eps that suits the dense cluster splits the sparse one into noise, and one that suits the sparse one merges dense ones.
- It always crashes.
- It only works in one dimension.
>> The radius is global, so it cannot match both a tight crowd and a loose one.

## 5
**Developments.** OPTICS (Ankerst and colleagues, 1999) orders points so that clusters at many density levels can be read from one plot. HDBSCAN (Campello, Moulavi and Sander, 2013) turned the idea into a hierarchy of density levels and picks stable clusters from it; McInnes and Healy (2017) made it fast enough for large data. Schubert and colleagues (2017) revisited DBSCAN, explained when and why it works and how to set it, and corrected common misconceptions.

**In AI practice.** Embeddings of documents or images are high-dimensional, so a common recipe reduces them first with UMAP (McInnes, Healy and Melville, 2018), then clusters with HDBSCAN. BERTopic (Grootendorst, 2022) follows this recipe to find themes in text and label each with its most distinctive words. The same idea finds groups of near-duplicate documents and can reveal clusters of unusual behaviour in logs or transactions. Because the number of groups is not fixed, it suits exploration when you do not know what is in the data.

**Cautions.** Clusters found in a reduced picture can be artefacts of the reduction, and the points labelled noise can be a large share of the data. Always inspect examples from each cluster and from the noise.

**Theory.** Density-based clustering has statistical foundations in estimating the density of the data and finding its high-density regions (level sets); the hierarchical view relates to the "cluster tree" of a density.

Open: reliable density clustering in very high dimensions, and a principled way to compare clusters found at different density levels.

?? What recipe is commonly used to find themes in embeddings of documents?
- Cluster the raw embeddings with k-means only.
- *Reduce dimension with UMAP, then cluster with HDBSCAN.
- Sort them alphabetically.
- Average all embeddings into one.
>> Reducing dimension first makes density meaningful, and HDBSCAN then finds clusters without a fixed k.

@@ gaussian-processes
say: A Gaussian process is a probability distribution over whole functions, so from a few observations it predicts a value at any point and says how unsure it is.
mixup: A Gaussian process is not a process that happens in time, and it does not assume your data is bell-shaped. The "Gaussian" is a modelling choice about the values of a function at any chosen set of points; the kernel you pick decides what kinds of function are likely.
real: The method was first used in the 1950s by Danie Krige, a South African mining engineer who predicted gold grades across the Witwatersrand goldfields from a limited number of boreholes. The French mathematician Georges Matheron developed the theory in the 1960s and named it kriging in his honour. Statisticians and machine-learning researchers later rediscovered and generalised it as Gaussian-process regression.

## 1
You are walking along a path in thick fog and can read your height above sea level only at a few marked posts. You are at post 1 and at post 5. What is the height halfway between them? You can guess: probably somewhere in between, and the closer you are to a post, the more confident you are. At a spot very far from any post, you know almost nothing.

A **Gaussian process** turns that common sense into numbers. It does not pick one curve through your points. It keeps a whole cloud of plausible curves, those that pass through (or near) what you measured. At each place it gives you a best guess, the middle of the cloud, and an honest error bar, the thickness of the cloud there. The error bar is small near the posts and widens as you move away.

That makes it ideal when each measurement is expensive and you need to know how much to trust the prediction.

?? Where is a Gaussian process's prediction least certain?
- Right at an observed point.
- *Far from any observed point.
- At the average of the data.
- Everywhere equally.
>> Uncertainty grows with distance from data, which is what makes the error bars honest.

## 2
A **Gaussian process** (GP) is a collection of random values, one for each possible input, such that the values at *any* finite set of inputs are jointly [[gaussian|normally distributed]]. It is a distribution over functions. You describe it with two things:

- a **mean function** (often just zero, after centring the data), and
- a **kernel** $k(x, x')$ that says how strongly the function values at two inputs move together ([[kernels]]).

The kernel carries your beliefs about the function. A common choice, the squared-exponential or RBF kernel, says that nearby inputs have similar outputs, with a length-scale $\ell$ deciding how quickly similarity fades: a short length-scale gives wiggly functions; a long one gives smooth ones.

**Prediction is conditioning.** Once you observe some values, the distribution of the function at new inputs is another Gaussian, found by a formula. Its mean is the prediction; its variance is the error bar. This is [[bayesian-ml|Bayesian learning]] applied to a whole function at once ([[bayes]]).

**Where you meet it.** Engineering models of expensive simulations, calibration of instruments, geostatistics (maps of pollution, minerals, rainfall), and tuning settings of other models, where it powers [[bayes-opt|Bayesian optimisation]].

**What it is not.** It is not a fast method for big data: the cost grows with the cube of the number of points. It is for small and medium data, where honest error bars are worth the price.

**How to think about it.** A GP is "similar inputs, similar outputs", made exact: choose a similarity (the kernel) and the maths tells you how every unobserved point relates to every observed one. The kernel is the model.

?? What does the kernel of a Gaussian process describe?
- The number of data points.
- *How similar the function's values are at two different inputs.
- The colour of the plot.
- The training time.
>> It sets how smooth or wiggly the plausible functions are.

## 3
**A hand calculation.** Use the RBF kernel with length-scale 1: $k(x, x') = e^{-(x - x')^2/2}$, and no noise. Observe $f(0) = 2$ and $f(2) = 1$. Predict $f(1)$.

**Kernel numbers.**

- $k(0, 2) = e^{-2} \approx 0.135$ (the two observed points are only weakly related).
- $k(1, 0) = k(1, 2) = e^{-0.5} \approx 0.607$.

The matrix of the observed points is $K = \begin{pmatrix} 1 & 0.135 \\ 0.135 & 1 \end{pmatrix}$, and the vector for the new point is $k_* = (0.607, 0.607)$.

**Mean and variance.**

$$\mu_* = k_*^{\top} K^{-1} y, \qquad \sigma_*^2 = k(1,1) - k_*^{\top} K^{-1} k_*$$

$K^{-1}y = (1.90,\; 0.74)$, so $\mu_* = 0.607 \times (1.90 + 0.74) \approx 1.60$.

$K^{-1}k_* = (0.534, 0.534)$, so $k_*^{\top}K^{-1}k_* \approx 0.648$, and $\sigma_*^2 = 1 - 0.648 = 0.35$, a standard deviation of about 0.59.

So the GP predicts $f(1) \approx 1.6 \pm 0.6$: between the two observed values, but closer to the higher one, with real uncertainty. At $x = 0$ the variance would be 0, since we observed it. Far away, at $x = 10$, the kernel values are almost zero, so the mean returns to 0 and the variance to the prior value 1: it admits it does not know.

**Cost.** Inverting an $n \times n$ matrix takes about $n^3$ steps. 10,000 points means about $10^{12}$ operations and a matrix of 100 million numbers (about 800 MB). That is the practical limit.

?? What does the GP's variance do far from every observation?
- It becomes zero.
- *It returns to the prior variance, reflecting that nothing is known there.
- It becomes negative.
- It equals the mean.
>> The data has no influence out there, so the prior's uncertainty is all that is left.

## 4
```python
import numpy as np
from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF, WhiteKernel, ConstantKernel as C

kernel = C(1.0) * RBF(length_scale=1.0) + WhiteKernel(noise_level=0.1)
gp = GaussianProcessRegressor(kernel=kernel, normalize_y=True, n_restarts_optimizer=5)
gp.fit(X_train, y_train)                  # tunes length-scale, amplitude and noise by maximising the marginal likelihood
mean, std = gp.predict(X_new, return_std=True)
lower, upper = mean - 1.96 * std, mean + 1.96 * std     # about a 95% band
```

**Choosing a kernel.**

| Kernel | Behaviour | Use for |
|---|---|---|
| RBF | very smooth | smooth physical quantities |
| Matérn (3/2, 5/2) | less smooth, more realistic | most real data; the usual default for optimisation |
| Periodic | repeats | seasons, cycles |
| Linear | straight trends | trends |
| Sum or product of kernels | combines the above | trend plus season plus noise |

**Fitting.** The kernel's settings (hyperparameters) are chosen by maximising the **marginal likelihood**, which rewards fits to the data and penalises needless complexity, so it resists overfitting ([[hyperparameters]], [[mle]]).

**Scaling up.** The exact method needs memory $n^2$ and time $n^3$. Remedies: **sparse GPs** with a few hundred inducing points (Titsias, 2009), stochastic training (Hensman and colleagues, 2013), and GPU libraries such as GPyTorch (Gardner and colleagues, 2018) that use iterative solvers.

**Failure modes.** Standardise inputs and outputs. A badly chosen kernel gives confident but wrong error bars. In more than about 20 dimensions, distances become uninformative ([[curse-dim]]). Gaussian noise assumptions fail for counts and categories (use a different likelihood).

?? Why do practitioners often use sparse Gaussian processes?
- To make the error bars larger.
- *Exact GPs cost about n³ time, so a smaller set of inducing points makes large datasets feasible.
- To avoid using kernels.
- To make predictions less accurate on purpose.
>> Summarising the data with a few well-chosen points cuts the cost from cubic to something manageable.

## 5
**The standard reference.** Rasmussen and Williams (2006) set out the theory and practice of GPs for machine learning. The same predictor appears in geostatistics (kriging), in numerical analysis and in spline smoothing: a GP is a way of seeing several older methods in one frame.

**Neural networks as GPs.** Neal (1996) showed that a one-hidden-layer network with random weights becomes a Gaussian process as its width goes to infinity. Lee and colleagues (2018) extended this to deep networks, and Jacot, Gabriel and Hongler (2018) showed that very wide networks trained by gradient descent behave like a kernel method, the neural tangent kernel. These results give a mathematical handle on very wide networks, though practical ones are not infinitely wide.

**Guiding experiments.** In Bayesian optimisation (Snoek, Larochelle and Adams, 2012) a GP models an expensive function, such as a model's validation score as a function of its settings, and the next trial is chosen where the prediction is high or uncertain ([[bayes-opt]]). The same idea chooses which experiment to run next in materials and drug discovery ([[materials-discovery]]).

**Limits.** Exact inference does not scale; kernels for images, text and graphs are harder to design; and GPs are overtaken by deep networks on large data. Combining them, with deep kernels or neural networks that produce uncertainty, is an active direction ([[uncertainty]]).

Open: scalable GPs that keep honest uncertainty, kernels that are learned from data, and understanding what wide networks tell us about real ones.

?? What did Neal (1996) show?
- That GPs are faster than networks.
- *That a wide one-hidden-layer network with random weights approaches a Gaussian process as its width grows without limit.
- That kernels are unnecessary.
- That GPs are always overfit.
>> It linked neural networks to GPs, and later work extended it to deep networks.

@@ topic-models
say: A topic model finds the themes running through a collection of documents, treating each document as a mixture of topics and each topic as a pattern of words.
mixup: A topic is not a label chosen by a person, and the model does not know what the topic means. It is just a group of words that tend to appear together; a person reads the top words and decides what to call it, and sometimes no good name exists.
real: In 2003 David Blei, Andrew Ng and Michael Jordan published latent Dirichlet allocation (LDA), the best-known topic model, in the Journal of Machine Learning Research. It reads a collection of documents with no labels and finds sets of words that tend to occur together, such as one set about courts and law and another about music, and says how much of each topic every document contains. It has been used on news archives, scientific papers, historical records and more.

## 1
Imagine a huge pile of newspaper clippings, with no sections. You start reading and notice patterns. Some clippings keep using "goal", "match", "league" and "coach". Others use "vote", "minister", "law" and "election". A few mix both: an article about a footballer running for parliament.

You never need someone to tell you "this is sport" and "this is politics". The groups of words that keep turning up together tell you. And each article can be a blend: 70% sport, 30% politics.

A **topic model** does this automatically. It reads the whole pile, finds the word groups (the **topics**), and for each document says how much of each topic it contains. A person then looks at each group of words and gives it a name.

?? What does a topic model give you for each document?
- A single label chosen by a person.
- *A mix of topics, such as 70% one theme and 30% another.
- A translation.
- A summary sentence.
>> Each document is described as a blend of discovered topics.

## 2
A **topic model** is an unsupervised method ([[unsupervised]]) for finding themes in a set of documents. In the most common one, **latent Dirichlet allocation** (LDA), the story is:

- A **topic** is a [[distribution]] over words: sport gives high chance to "goal" and "match", low chance to "vote".
- A **document** is a distribution over topics: 70% sport, 30% politics.
- To write a document: for each word, first pick a topic from the document's mix, then pick a word from that topic's word distribution.

The model is run in reverse. You give it only the words in the documents, and it finds topics and mixes that make the collection likely.

**What goes in.** The counts of each word in each document, the [[text-features|bag of words]]. Word order is ignored.

**What comes out.** For each topic, a ranked list of its most likely words; for each document, its topic mix.

**Where you meet it.** Newsrooms and researchers exploring large archives, companies reading support tickets or survey comments, historians searching old texts, and scientists mapping a research field.

**What it is not.** It is not a classifier with set labels, and it does not understand meaning, only word co-occurrence. Different runs can find slightly different topics.

**How to think about it.** Topic models factor a large table (documents by words) into two smaller ones (documents by topics, topics by words), which is why they are a cousin of matrix methods such as [[svd]]. Compared with a modern language model that can summarise themes directly, a topic model is cheap, repeatable, shows exactly which words define each theme, and runs on a laptop.

?? In LDA, what is a topic?
- A sentence.
- *A probability distribution over words.
- A document title.
- A category chosen by hand.
>> Each topic gives some words a high chance and others a low chance.

## 3
**A two-topic example.** Four words and two topics:

| Word | Topic 1 (sport) | Topic 2 (politics) |
|---|---|---|
| goal | 0.50 | 0.05 |
| match | 0.30 | 0.05 |
| vote | 0.10 | 0.50 |
| law | 0.10 | 0.40 |

Each column adds to 1. Suppose a document's mix is $\theta = (0.7, 0.3)$.

**Chance of each word in this document:**

$$P(\text{goal}) = 0.7 \times 0.50 + 0.3 \times 0.05 = 0.35 + 0.015 = 0.365$$

$$P(\text{vote}) = 0.7 \times 0.10 + 0.3 \times 0.50 = 0.07 + 0.15 = 0.22$$

**Which topic produced a "goal"?** By Bayes' rule ([[bayes]]):

$$P(\text{sport} \mid \text{goal}) = \frac{0.35}{0.365} \approx 0.96$$

So when "goal" appears, it almost certainly came from sport, even in a document that is 30% politics.

**Learning the topics.** Real inference reverses the story. It starts with random topics, then repeats: for every word in every document, work out which topic probably produced it (as just done), then re-estimate each topic's word chances and each document's mix from those assignments. Repeated many times, the topics settle into word groups that explain the data.

**The prior.** LDA places a Dirichlet prior on the mixes, controlled by a number $\alpha$. A small $\alpha$ (below 1) makes each document favour just a few topics, which matches how real documents behave.

?? In the example, what is the chance that a randomly chosen word in the document is "vote"?
- 0.10
- 0.50
- *0.22
- 0.30
>> 0.7 × 0.10 + 0.3 × 0.50 = 0.22.

## 4
```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.decomposition import LatentDirichletAllocation

cv = CountVectorizer(stop_words="english", min_df=5, max_df=0.5)   # drop rare and very common words
X = cv.fit_transform(docs)                       # raw counts, not TF-IDF
lda = LatentDirichletAllocation(n_components=20, learning_method="online", random_state=0).fit(X)

words = cv.get_feature_names_out()
for t, comp in enumerate(lda.components_):
    print(t, [words[i] for i in comp.argsort()[-10:][::-1]])   # top 10 words of each topic
```

**Steps that matter more than the algorithm.**

- **Preprocessing**: remove stop words and rare words, lower-case, maybe lemmatise, and drop boilerplate such as email footers.
- **Choosing the number of topics**: try several values and compare **coherence** (do the top words of each topic occur together in real text?). Held-out perplexity can be misleading: Chang and colleagues (2009) found it does not always agree with human judgement of topic quality.
- **Read and name**: look at top words and at example documents for each topic. Merge or drop junk topics.
- **Stability**: run with several seeds; keep topics that reappear.

**Alternatives.**

| Method | Idea | Notes |
|---|---|---|
| LSA (SVD) | linear algebra on the word-document table | fast, topics can be negative and hard to read |
| NMF | non-negative factorisation | often cleaner topics on short text |
| LDA | probabilistic mixture | gives uncertainty, handles mixed documents |
| BERTopic | embeddings, then clustering, then keywords | better on short text, uses a language model |

**Failure modes.** Short texts (tweets) have too few words per document; the model gives vague topics. Frequent boilerplate becomes its own topic. Topics drift when the data covers many years, unless you use a dynamic topic model. Always sanity-check topics with a person.

?? Why is it a good idea to remove very common words before running LDA?
- To make documents longer.
- *Common words appear in all topics and add noise, so topics come out less distinct.
- LDA cannot read common words.
- It saves no time.
>> Frequent filler words do not help to tell topics apart.

## 5
**Origins.** Latent semantic analysis (Deerwester and colleagues, 1990) found word groups by matrix factorisation. Hofmann (1999) made it probabilistic with pLSA, and Blei, Ng and Jordan (2003) added the prior that turned it into a proper model of new documents, LDA. Blei's 2012 overview in *Communications of the ACM* gave the field a readable summary.

**Extensions.** Dynamic topic models (Blei and Lafferty, 2006) let topics change over time. The structural topic model (Roberts and colleagues, 2014) lets document features such as author or date influence which topics appear, and is popular in social science. Neural variants such as ProdLDA (Srivastava and Sutton, 2017) use autoencoders ([[vae]], [[autoencoders]]) for faster, more flexible inference.

**Language models take over, partly.** BERTopic (Grootendorst, 2022) clusters document [[embedding|embeddings]] and describes each cluster with its distinctive words ([[density-clustering]]). TopicGPT (Pham and colleagues, 2024) asks a language model to propose topics in words and to assign documents to them, which gives readable names, at higher cost and with less repeatability than classical models. Topic models remain useful where cost, transparency and repeatability matter.

**Cautions.** A topic model can make patterns that look meaningful but are not. Researchers using topics as evidence should check them against documents and test whether conclusions hold under different settings.

Open: how to evaluate topics (human judgement is costly and automatic scores are imperfect), and how best to combine the transparency of classic models with the fluency of language models.

?? What did Chang and colleagues (2009) find about held-out perplexity as a measure of topic models?
- It perfectly predicts topic quality.
- *It does not always agree with human judgement of how good the topics are.
- It is always zero.
- It is only used for images.
>> A model can fit the data better by statistical measures while its topics become harder for people to interpret.

@@ glm
say: A generalised linear model predicts an outcome by passing a straight-line combination of inputs through a link function and choosing a distribution that fits the type of outcome.
mixup: "Generalised linear" does not mean "general linear model". It is a bigger family: ordinary regression, logistic regression and count regression are all members, and the predictions can be curved, even though the part that combines the inputs is a straight line.
real: The generalised linear model was introduced by John Nelder and Robert Wedderburn in a 1972 paper in the Journal of the Royal Statistical Society. They showed that linear regression, logistic regression, Poisson regression for counts and others could be handled by one theory and one fitting algorithm. Their approach was later set out in a famous book by McCullagh and Nelder, and it became the standard toolkit for pricing insurance and analysing medical data.

## 1
A recipe says "add 2 grams of salt per kilo of dough". That is a straight rule: double the dough, double the salt. But many things in life are not straight. The chance of rain cannot go below 0% or above 100%, however many clouds you add. The number of customers arriving can never be negative.

A **generalised linear model** keeps the straight-rule part and handles the awkward part separately. It does the arithmetic in an easy, unbounded world, where adding and multiplying work fine, and then squeezes the answer through a **link function** into the range the real quantity must stay in: between 0 and 1 for a chance, above 0 for a count.

It is a single, tidy idea behind many methods you have met under different names.

?? Why use a link function?
- To make the line longer.
- *To keep predictions in the range that makes sense, such as 0 to 1 for a probability or above zero for a count.
- To remove the inputs.
- To add noise.
>> The straight-line sum can be any number, so something must map it onto the allowed range.

## 2
A **generalised linear model** (GLM) has three parts:

1. **A distribution** for the outcome, chosen to suit its type: normal for measurements, Bernoulli for yes-or-no, Poisson for counts, gamma for positive, skewed amounts such as claim sizes ([[dist-zoo]]).
2. **A linear predictor**: $\eta = w_0 + w_1 x_1 + w_2 x_2 + \dots$, a plain weighted sum of the inputs.
3. **A link function** $g$ that connects the average outcome $\mu$ to the linear predictor: $g(\mu) = \eta$.

**The family.**

| Outcome | Distribution | Link | Name |
|---|---|---|---|
| A number | Normal | identity | ordinary [[regression|linear regression]] |
| Yes or no | Bernoulli | logit | [[logistic|logistic regression]] |
| A count | Poisson | log | Poisson regression |
| A positive amount | Gamma | log | gamma regression |

Ordinary regression is the simplest member. Logistic regression is the best-known one, and its link, the logit, is the inverse of the [[sigmoid]].

**Where you meet it.** Insurance pricing (claim counts and sizes), medical studies (risk of disease), epidemiology, marketing response, and any setting where you must explain how each input changes the outcome. Regulators in insurance and credit are familiar with GLMs.

**What it is not.** It is not a neural network, although a network's last layer is often a GLM. It is also not able to capture interactions or curves unless you add them as features ([[polynomial]], [[feature-eng]]).

**How to think about it.** In a GLM, the inputs act *additively on the link scale*. With a log link that means *multiplicatively* on the outcome: each extra unit of an input multiplies the expected count by a fixed factor. That is easy to explain and to audit.

?? In a Poisson regression with a log link, what does a weight of 0.5 on an input mean?
- The outcome rises by 0.5 per unit.
- *Each extra unit of the input multiplies the expected count by e^0.5, about 1.65.
- The input is ignored.
- The count is halved.
>> On the log scale, adding 0.5 means multiplying by e^0.5.

## 3
**Counting insurance claims (Poisson, log link).** Model: $\log \mu = -2 + 0.5 \times \text{young}$, where young is 1 for drivers under 25 and 0 otherwise, and $\mu$ is the expected number of claims per year.

- Older driver: $\mu = e^{-2} = 0.135$ claims per year.
- Young driver: $\mu = e^{-1.5} = 0.223$ claims per year.
- Ratio: $e^{0.5} \approx 1.65$: young drivers claim about 65% more often.

Notice that $\mu$ can never be negative, because $e^{\eta} > 0$ whatever $\eta$ is.

**Exposure.** A driver insured for half a year should have half the expected claims. Add $\log(\text{exposure})$ to the linear predictor with a fixed weight of 1 (an **offset**), and the model counts claims per unit of time.

**A yes-or-no outcome (logit link).** $\text{logit}(p) = -2 + 0.8x$. For $x = 1$: $\eta = -1.2$, so

$$p = \frac{1}{1 + e^{1.2}} = \frac{1}{1 + 3.32} \approx 0.23.$$

Each unit of $x$ multiplies the odds $p/(1-p)$ by $e^{0.8} \approx 2.2$.

**How the weights are found.** By maximum likelihood ([[mle]]). For Poisson data, the log-likelihood of observed counts $y_i$ is $\sum_i (y_i \log \mu_i - \mu_i)$ plus a constant, and software maximises it by a repeated weighted least-squares method (iteratively reweighted least squares) that Nelder and Wedderburn described.

?? A Poisson model has log μ = −2 for older drivers. What is the expected number of claims per year?
- −2
- 2
- *About 0.135
- 0.5
>> e^(−2) ≈ 0.135, which is always positive.

## 4
```python
import numpy as np
import statsmodels.api as sm
import statsmodels.formula.api as smf

# Claim counts with exposure (years insured), age band and region as inputs
m = smf.glm("claims ~ C(age_band) + C(region) + vehicle_age",
            data=df, family=sm.families.Poisson(),
            offset=np.log(df["exposure"])).fit()
print(m.summary())                      # coefficients, standard errors, deviance
rate_ratios = np.exp(m.params)          # multiplicative effects on the claim rate

# Same family in scikit-learn, with regularisation
from sklearn.linear_model import PoissonRegressor
pr = PoissonRegressor(alpha=1e-3).fit(X, y)     # rate model (no offset argument: weight rows by exposure instead)
```

**Checking a GLM.**

- **Deviance**: twice the gap in log-likelihood between your model and a perfect fit. Compare models by deviance, AIC or cross-validation ([[cross-validation]]).
- **Residual plots**: look for patterns that mean a missing curve or interaction.
- **Calibration**: do predicted rates match actual ones, by group? ([[calibration]])
- **Overdispersion**: a Poisson model assumes the variance equals the mean. Real counts are often more spread out. Use a negative binomial or quasi-Poisson model, or check the ratio of deviance to degrees of freedom.
- **Zeros**: many more zeros than expected call for a zero-inflated model.

**Typical insurance set-up** (the "frequency–severity" model): claim count by Poisson with a log link; average claim size by gamma with a log link; expected cost per policy is the product. Tweedie models fit the two together in one step.

**Practical tips.**

- Use categorical inputs for age bands and regions, and check each level has enough data.
- Regularise (ridge, lasso, elastic net: the glmnet approach of Friedman, Hastie and Tibshirani, 2010) when there are many inputs ([[l1-l2]]).
- Keep an eye on correlated inputs, which give unstable weights ([[correlation]]).
- Fitted rate ratios are the output regulators and pricing teams read.

?? A Poisson model assumes the variance equals the mean. What do you do if real counts are much more spread out?
- Ignore it.
- *Use a model that allows overdispersion, such as negative binomial or quasi-Poisson.
- Remove the largest counts.
- Switch to a logit link.
>> Wrongly assuming equal variance makes standard errors too small and overstates confidence.

## 5
**Origins.** Nelder and Wedderburn (1972) unified models that had been developed separately, and McCullagh and Nelder (first edition 1983, second 1989) wrote the standard book. GLMs became the working tool of actuaries from the 1990s, and are still the standard in many insurance and credit settings because each weight has a plain meaning, and the models can be reviewed and explained to a regulator ([[model-risk]]).

**Beyond straight lines.** Generalised additive models (Hastie and Tibshirani, 1986) replace each straight-line term with a smooth curve learned from data, keeping the additive structure. Explainable boosting machines (Lou and colleagues, 2012; Nori and colleagues, 2019) fit such additive models with boosting, and are often close to the accuracy of black-box models on tables while staying readable ([[explain-predictions]]).

**Hybrids with neural networks.** Schelldorfer and Wüthrich (2019) proposed the combined actuarial neural network, in which a neural network learns corrections on top of a GLM, so that the familiar model is kept as a baseline and the network adds only what it can prove helpful.

**Inside deep learning.** The last layer of a classifier with softmax is a multinomial GLM ([[multiclass]]), and a network trained to predict counts with a Poisson loss is a GLM over learned features. Seeing this connects classical statistics with modern models.

Open: keeping the transparency of GLMs while capturing complex interactions, and fair pricing when many inputs are proxies for protected characteristics ([[fairness]]).

?? What did the combined actuarial neural network (Schelldorfer and Wüthrich, 2019) do?
- Replaced the GLM completely.
- *Kept a GLM as a baseline and let a neural network learn corrections on top of it.
- Removed the link function.
- Predicted only yes-or-no outcomes.
>> The network adds only what it learns beyond the trusted baseline.

@@ multiclass
say: Multiclass classification chooses one category out of many, usually by scoring every class and turning the scores into probabilities with softmax.
mixup: Multiclass is not the same as multilabel. In multiclass each example belongs to exactly one class; in multilabel it can belong to several at once. The output layers and the loss are different.
real: The ImageNet Large Scale Visual Recognition Challenge asked programs to put each photograph into one of 1,000 categories. In 2012 AlexNet, a deep neural network by Krizhevsky, Sutskever and Hinton, won with a top-five error rate of roughly 15%, against roughly 26% for the next best entry. That large gap persuaded much of the field to move to deep learning.

## 1
A post office sorts letters into pigeonholes, one for each town. Each letter must go to exactly one. A sorter with two pigeonholes only has to decide left or right. One with a thousand pigeonholes has a harder job, but the idea is the same: look at the address and choose the hole.

**Multiclass classification** is that job for a model. Instead of "spam or not spam", it chooses among many classes: which of 10 digits is this? Which of 1,000 kinds of object is in this photo? Which of 50,000 words comes next in this sentence?

The model gives every class a score, then turns the scores into chances that add up to 100%. The class with the highest chance is its answer.

?? In a multiclass problem, how many classes does each example belong to?
- None.
- *Exactly one.
- All of them.
- As many as it likes.
>> That is what separates multiclass from multilabel.

## 2
**Multiclass classification** extends [[classification|choosing between two categories]] to $K$ categories, where each example has exactly one correct class.

**Two ways to build it.**

- **One model with $K$ outputs.** Compute a score $z_k$ for each class, then apply [[softmax]]:

$$p_k = \frac{e^{z_k}}{\sum_j e^{z_j}}$$

The probabilities are positive and add up to 1. Train with [[cross-entropy]] loss. This is the standard choice, and what neural networks do.
- **Many yes-or-no models.** *One-versus-rest* trains $K$ models, each separating one class from all others. *One-versus-one* trains a model for every pair of classes. Used when the base method only handles two classes, such as a support vector machine ([[svm]]).

**Where you meet it.** Reading handwritten digits (10 classes), recognising objects (thousands), identifying languages, routing support tickets, and the largest example of all: [[next-token|predicting the next token]], a choice among tens of thousands of options.

**What it is not.** Not [[multilabel]], where categories are not exclusive. And not regression: the classes have no order or distance (class 7 is not "more" than class 3).

**How to think about it.** Softmax makes the classes compete: raising one class's chance lowers the others'. That suits exclusive categories. It also means the model must choose, even for an input that matches no class at all, so it can be confidently wrong about unfamiliar cases.

?? Why does softmax suit multiclass problems?
- It makes classes independent.
- *It makes the probabilities add up to 1, so the classes compete for the single correct answer.
- It removes the need for training.
- It orders the classes.
>> Exclusive categories mean the chances must share a total of one.

## 3
**Softmax by hand.** A model gives three classes the scores $(2.0, 1.0, 0.1)$.

| Class | Score | $e^{z}$ | Probability |
|---|---|---|---|
| A | 2.0 | 7.39 | 0.66 |
| B | 1.0 | 2.72 | 0.24 |
| C | 0.1 | 1.11 | 0.10 |

The sum of the $e^z$ column is $11.21$; each probability is its row divided by that.

**Loss.** If the true class is B, the cross-entropy loss is $-\ln 0.24 \approx 1.42$. If it were A, only $-\ln 0.66 \approx 0.42$.

**The learning signal.** The gradient of the loss with respect to the scores is simply *probabilities minus the true answer* (written as 1 for the correct class and 0 for others): for true class B, $(0.66, 0.24 - 1, 0.10) = (0.66, -0.76, 0.10)$. Gradient descent pushes B's score up and the others' down, in proportion to how wrong each is.

**Counting models for the many-model approach.** For $K$ classes, one-versus-rest trains $K$ models; one-versus-one trains $K(K-1)/2$.

| Classes $K$ | One-versus-rest | One-versus-one |
|---|---|---|
| 10 | 10 | 45 |
| 1,000 | 1,000 | 499,500 |

That is why a single softmax model is preferred for large $K$.

**Measuring.** Accuracy: share of exact matches. **Top-5 accuracy**: the true class is among the five highest. For ImageNet, with its 1,000 classes, top-5 was the headline measure.

?? For 1,000 classes, about how many models does one-versus-one training need?
- 1,000
- 2,000
- *499,500
- 1,000,000
>> K(K − 1)/2 = 1,000 × 999 / 2.

## 4
```python
import torch, torch.nn as nn
import torch.nn.functional as F

logits = model(x)                                   # shape (batch, K): raw scores
loss = F.cross_entropy(logits, y, label_smoothing=0.1)   # softmax and log are built in
probs = logits.softmax(dim=-1)
pred = probs.argmax(dim=-1)
top5 = logits.topk(5, dim=-1).indices
```

Never apply softmax before `cross_entropy`; it expects raw scores and is more numerically stable that way (it uses the log-sum-exp trick, subtracting the maximum score before exponentiating).

**Handling many classes.**

- **Output layer size.** A language model with 4,096-number hidden vectors and a 100,000-token vocabulary has $4{,}096 \times 100{,}000 \approx 410$ million weights in its output layer ([[tokens]]).
- **Speed-ups.** Sampled softmax and hierarchical softmax avoid normalising over every class during training.
- **Class imbalance.** Rare classes are ignored unless you weight the loss or resample ([[imbalance]]).
- **Label smoothing** (Szegedy and colleagues, 2016) softens the target slightly, so the model is not pushed to infinite confidence; it often improves calibration ([[calibration]]).

**Evaluating.** Use the [[confusion-matrix]], which shows which pairs of classes are mixed up, plus per-class precision and recall. Averaging per-class scores equally (macro-average) stops big classes hiding failure on small ones ([[precision-recall]]).

**Failure modes.**

| Problem | Symptom | Remedy |
|---|---|---|
| Unseen class at test time | confident wrong answer | add an "other" class, or reject low-confidence outputs ([[uncertainty]]) |
| Similar classes | confusion between two near-identical classes | merge them or collect more distinctive data |
| Overconfidence | probabilities too high | temperature scaling, label smoothing |
| Long tail | thousands of classes with few examples | re-balancing, pre-training |

?? Why should you not apply softmax yourself before PyTorch's cross_entropy?
- It makes the loss negative.
- *The function expects raw scores and applies a numerically stable softmax and log itself.
- Softmax is not allowed in PyTorch.
- It makes training faster.
>> Applying softmax twice distorts the loss and loses numerical stability.

## 5
**Reduction methods.** Dietterich and Bakiri (1995) proposed error-correcting output codes: give each class a binary codeword and train a yes-or-no model per bit, so that a few wrong bits can be corrected, as in error-correcting codes for communications.

**Huge label spaces.** Problems with hundreds of thousands to millions of classes (product catalogues, tagging with a very large vocabulary) are called extreme classification. Methods use tree-structured or embedding-based outputs and efficient search among classes instead of a full softmax.

**The softmax bottleneck.** Yang and colleagues (2018) argued that a single softmax over a low-dimensional vector limits how many different next-word distributions a language model can express, and proposed a mixture of softmaxes that improved results. It is a reminder that the output layer can limit a model.

**The biggest multiclass problem.** Predicting the next token is a choice among tens to hundreds of thousands of classes, trained on trillions of examples. Everything from the softmax loss to label smoothing and temperature carries over directly ([[next-token]], [[sampling]]).

**Open set and unknowns.** A multiclass model that must answer "none of these" is harder than it sounds. Open-set recognition, out-of-distribution detection and abstention are active research areas, closely tied to uncertainty and safety ([[uncertainty]]).

Open: calibrated confidence for huge label spaces, and recognising when an input belongs to none of the known classes.

?? What was the "softmax bottleneck" argument (Yang and colleagues, 2018)?
- That softmax is too slow.
- *That one softmax over a low-dimensional vector limits the range of next-word distributions a language model can express.
- That softmax cannot be trained.
- That softmax needs no data.
>> The output layer's rank limits expressiveness, which a mixture of softmaxes can relax.

@@ multilabel
say: Multilabel classification handles cases where one example can belong to several categories at once, by making a separate yes-or-no choice for every category.
mixup: Multilabel is not multiclass. Multiclass picks exactly one category, with probabilities that add up to one. Multilabel decides each category separately, so the probabilities do not add up to one and zero, one or many labels can be chosen.
real: The Reuters news archive known as RCV1, described by Lewis, Yang, Rose and Li in 2004, collected more than 800,000 news stories from 1996 and 1997, each tagged by editors with topic codes. A story about a company's merger might carry several codes at once, for example for corporate news and for markets. It became a standard test for text categorisation with many labels per document.

## 1
Think of tagging a film. "The Italian Job" is a comedy and a crime film. A friend asking "which genre is it?" and wanting only one answer would be forcing you to leave something out. Better to go down the list and ask, for each genre: does it apply? Comedy: yes. Crime: yes. Romance: no. Horror: no.

**Multilabel classification** works the same way. For each possible label, the model makes its own yes-or-no decision. The decisions do not compete. A photo can be tagged "beach", "sunset" and "dog" all at once, or none of them.

You see it whenever things are tagged: photos, news stories, songs, support tickets, medical reports listing several conditions.

?? A news story is about both sport and politics. Which kind of problem is tagging it?
- Regression.
- *Multilabel classification.
- Clustering.
- Multiclass classification with one answer.
>> The story belongs to more than one category at once.

## 2
In **multilabel classification**, each example has a set of labels from a fixed list of $L$ possibilities, which can be empty, one, or many. The model outputs $L$ numbers, one probability per label.

**The usual design.** Give each label its own output with a [[sigmoid]], not a shared [[softmax]]:

$$p_\ell = \frac{1}{1 + e^{-z_\ell}}$$

Each probability stands alone between 0 and 1, and they need not add up to 1. The loss is binary cross-entropy summed or averaged over labels. At prediction time, a label is chosen when its probability passes a **threshold**, often 0.5 but tunable per label ([[thresholds]]).

**Other approaches.**

- **Binary relevance**: train $L$ separate yes-or-no models. Simple, but ignores links between labels.
- **Classifier chains**: predict labels in order, feeding earlier predictions into later ones, to capture links such as "beach" often goes with "sea".
- **Label powerset**: treat each distinct combination as one class. Captures links, but explodes in size.

**Where you meet it.** Tagging photos, news and support tickets; predicting which medical codes apply to a record; recommending several genres or topics; detecting which of many skills a text shows.

**What it is not.** Not a ranking task and not [[multiclass]] choice. It is also a different task from clustering, since the labels are known and fixed.

**How to think about it.** Multilabel is $L$ yes-or-no questions answered together by one model. Sharing the model between questions lets related labels borrow strength from each other ([[classification]]).

?? Why use a sigmoid per label rather than one softmax across labels?
- Softmax is slower.
- *The labels are not exclusive, so each probability must stand alone and the total need not be 1.
- Sigmoid gives bigger numbers.
- Softmax cannot be trained.
>> Softmax forces labels to compete, which is wrong when several can be true together.

## 3
**One film.** The model's scores for three genres: comedy $z = 1.2$, crime $z = -0.5$, romance $z = 0$.

| Label | Score $z$ | Probability $\sigma(z)$ | True answer |
|---|---|---|---|
| comedy | 1.2 | 0.77 | yes |
| crime | −0.5 | 0.38 | yes |
| romance | 0 | 0.50 | no |

Notice that the probabilities sum to 1.65, not 1.

**Loss (binary cross-entropy).** For a true label with probability $p$, the loss is $-\ln p$; for a false label, $-\ln(1-p)$:

- comedy (true): $-\ln 0.77 = 0.26$
- crime (true): $-\ln 0.38 = 0.97$
- romance (false): $-\ln 0.50 = 0.69$
- Total: $1.93$.

With a threshold of 0.5, the model predicts comedy and (just) romance, but misses crime. A threshold of 0.35 would catch crime.

**Scoring sets of labels.** True set: {comedy, crime}. Predicted: {comedy, romance}.

| Metric | Value | Meaning |
|---|---|---|
| Exact match | 0 | the whole set must be right |
| Hamming loss | $2/3$ | 2 of the 3 yes-or-no decisions were wrong |
| Precision | $1/2$ | of 2 predicted, 1 was right |
| Recall | $1/2$ | of 2 true, 1 was found |
| Jaccard | $1/3$ | 1 shared label out of 3 in the union |

Exact match is harsh when there are many labels, so teams usually track precision, recall and F1 per label ([[precision-recall]]).

?? In the example, what is the Hamming loss?
- 0
- 1/3
- *2/3
- 1
>> The model got 2 of the 3 yes-or-no decisions wrong: it missed crime and wrongly added romance.

## 4
```python
import torch, torch.nn as nn

logits = model(x)                                     # shape (batch, L)
loss_fn = nn.BCEWithLogitsLoss(pos_weight=pos_weight) # sigmoid and loss together, stable
loss = loss_fn(logits, y.float())                     # y is a (batch, L) matrix of 0s and 1s

probs = torch.sigmoid(logits)
pred = probs > thresholds                             # one threshold per label, tuned on validation data

from sklearn.metrics import f1_score
f1_score(y_true, pred, average="macro")               # also try "micro" and "samples"
```

**Practical issues.**

- **Label imbalance.** Most labels are rare, so the model learns to say "no" to everything. Use `pos_weight` to boost positives, or focal and asymmetric losses (Ridnik and colleagues, 2021, designed an asymmetric loss for this).
- **Thresholds.** Tune a threshold for each label on validation data, to balance precision and recall for that label ([[thresholds]]).
- **Averaging.** *Micro* pools all decisions, so frequent labels dominate; *macro* averages per label, so rare labels count equally; *samples* averages per example.
- **Label noise.** Taggers disagree and forget labels. Missing labels are treated as negatives, which teaches the model to suppress correct tags ([[label-noise]]).
- **Splitting data.** Random splits can leave rare labels out of the test set; use iterative stratification.
- **Label correlations.** Some pairs go together and some never do. Chains or a shared network layer capture this.

**Many labels.** When the label list has hundreds of thousands of entries (extreme multilabel), a full output layer is too large. Tree-based methods such as FastXML (Prabhu and Varma, 2014) and embedding-based search find the likely labels efficiently.

**Where it appears in modern systems.** Content moderation (one post may break several rules), tagging products, and detecting which skills or topics a text covers.

?? Why is a missing label dangerous in multilabel training data?
- It makes the file smaller.
- *It is treated as a "no", teaching the model to suppress a tag that should have been applied.
- It improves accuracy.
- It cannot happen.
>> Unlabelled does not mean absent, but the loss cannot tell the difference.

## 5
**Dependencies between labels.** Read, Pfahringer, Holmes and Frank (2009, 2011) introduced classifier chains and showed that modelling label dependencies can beat independent models while remaining cheap. Which order of the chain is best, and how to avoid error compounding along it, remain research questions.

**Class imbalance and loss design.** With thousands of labels, almost all decisions are negative for each example. Ridnik and colleagues (2021) proposed an asymmetric loss that down-weights easy negatives, improving results on large multilabel image benchmarks.

**Open labels.** Language-and-image models such as CLIP (Radford and colleagues, 2021) can score an image against any text description, so tagging no longer needs a fixed list: you ask "does this image show a sunset?" in words ([[clip]]). Language models can also tag documents with free-text labels, then map them to a vocabulary. Fixed-list multilabel models stay valuable where outputs must be consistent, auditable and cheap.

**Cautions.** Labels are human choices, and which labels are applied (and to whom) can encode bias ([[data-bias]]). In moderation, thresholds decide what is blocked, so they are policy decisions as well as technical ones.

Open: learning from incomplete labels, handling a growing label set without retraining, and scoring set predictions in a way that matches how people use the tags.

?? What did classifier chains (Read and colleagues) add to independent yes-or-no models?
- Faster training with fewer labels.
- *They feed earlier label predictions into later ones, capturing dependencies between labels.
- They removed the need for thresholds.
- They only work with one label.
>> Predicting labels in sequence lets the model use "beach" to help predict "sea".

@@ metric-learning
say: Metric learning teaches a model what "similar" should mean for your task, by training it to place similar examples close together and different ones far apart.
mixup: A distance is not a fact of nature. The usual straight-line distance treats every feature as equally important, which is rarely what you want; metric learning replaces it with a distance learned from examples of what counts as alike.
real: In 2015 Florian Schroff, Dmitry Kalenichenko and James Philbin at Google described FaceNet, which trained a neural network to turn each face photograph into a list of 128 numbers, so that photographs of the same person land close together and photographs of different people land far apart. Recognising a face then became a matter of measuring distance. It reached about 99.6% accuracy on the standard Labeled Faces in the Wild test, and the same recipe now powers product search and photo grouping.
 
## 1
Suppose you ask two people to say how alike two houses are. One cares about size. The other cares about the street. Ask them to sort a hundred houses into "similar" piles and you get different piles. There is no single right answer: similarity depends on what you want to do.

Computers usually measure similarity as plain distance: the straight-line gap between two lists of numbers. But that treats every number as equally important. A customer's age in years and their income in pounds sit on very different scales, and neither may be what matters for your question.

**Metric learning** lets the computer learn the ruler. You show it pairs or groups: these two are alike, these two are not. It reshapes the space so that alike things come close and different things drift apart. Afterwards, finding "the most similar item" gives the answers you actually wanted.

?? What does metric learning learn?
- The answer to each question.
- *What "similar" should mean for your task, as a distance.
- A new programming language.
- How to label every item.
>> It learns the ruler used to compare examples.

## 2
**Metric learning** trains a model to produce a distance, or an [[embedding]] in which ordinary distance works well, so that examples the task treats as alike are near each other. The training data says which examples are similar and which are not: same person or different, same product or different, clicked together or not.

**Two flavours.**

- **Learn a transformation.** Find a matrix $L$ so that distance is measured after the transformation: $d(x, y) = \lVert L x - L y \rVert$. Equivalent to a weighted, rotated distance (a Mahalanobis distance). Simple, and it works on tabular features.
- **Learn an embedding with a neural network.** The network maps images, text or audio to vectors, trained with a loss that pulls matching pairs together and pushes others apart.

**Why it matters.** Methods that rely on distance, such as nearest neighbours ([[neighbours]]) and [[clustering]], are only as good as the distance they use. And any task phrased as "find me things like this" ([[vector-search]]) needs embeddings in which "like" means what the user means.

**Where you meet it.** Face recognition, product and image search, recommendation, matching duplicate records, and the embedding models behind retrieval for AI assistants ([[embedding-models]]).

**What it is not.** It is not classification into fixed categories. A metric-learned model can compare things it never saw in training, such as a face of a new person, because it learned to compare and not to name.

**How to think about it.** Learning which [[features]] matter for similarity, and by how much. It builds on a plain idea of [[similarity]] and then adjusts it to the problem. The same pull-together, push-apart idea is the heart of [[contrastive|contrastive learning]].

?? Why can a metric-learned face model recognise a person it never saw in training?
- It memorised every face.
- *It learned to compare faces by distance, not to name a fixed list of people.
- It looks the person up online.
- It cannot.
>> A good distance works on new examples, because it measures likeness and not identity.

## 3
**A learned weighting.** Two customers described by (age, yearly spend in pounds): $x = (2, 10)$ and $y = (3, 30)$ in some tiny units. Straight-line squared distance:

$$d^2 = (3-2)^2 + (30-10)^2 = 1 + 400 = 401.$$

Spend dominates because its numbers are bigger. Suppose we learn that spend is mostly noise for our task. A learned weighting $M = \text{diag}(1, 0.01)$ gives

$$d^2 = 1 \times 1 + 0.01 \times 400 = 5.$$

Now the two customers look close. Learning $M$ (or its square root $L$) from examples of "alike" and "not alike" is the oldest form of metric learning.

**The triplet loss, by hand.** Take an *anchor* $a$, a *positive* $p$ (alike) and a *negative* $n$ (unlike). We want $a$ to be closer to $p$ than to $n$, by at least a **margin** $m$:

$$\mathcal{L} = \max\big(0,\; d(a, p) - d(a, n) + m\big).$$

Embeddings in 2-D: $a = (0, 0)$, $p = (1, 0)$, $n = (0.5, 0.5)$, margin $m = 0.5$.

- $d(a,p) = 1$, $d(a,n) = \sqrt{0.25 + 0.25} = 0.707$.
- Loss $= \max(0,\; 1 - 0.707 + 0.5) = 0.793$. The positive is farther than the negative, so training pushes the points to change.

After training: $p = (0.3, 0)$, $n = (2, 0)$.

- Loss $= \max(0,\; 0.3 - 2 + 0.5) = 0$. The rule is satisfied with room to spare, so this triplet no longer contributes.

?? When is the triplet loss zero?
- When the anchor and positive are identical.
- *When the positive is closer to the anchor than the negative is, by at least the margin.
- When the margin is zero.
- When all points coincide.
>> max(0, d(a,p) − d(a,n) + m) is zero once d(a,n) exceeds d(a,p) by m or more.

## 4
```python
import torch, torch.nn as nn
import torch.nn.functional as F

encoder = MyEncoder(out_dim=128)                       # image, text or tabular network
loss_fn = nn.TripletMarginLoss(margin=0.5)

emb_a = F.normalize(encoder(anchor), dim=-1)           # unit length, so distance depends on direction
emb_p = F.normalize(encoder(positive), dim=-1)
emb_n = F.normalize(encoder(negative), dim=-1)
loss = loss_fn(emb_a, emb_p, emb_n)

# In-batch negatives (InfoNCE): every other item in the batch is a negative
sims = emb_a @ emb_p.T / 0.05                          # temperature 0.05
loss = F.cross_entropy(sims, torch.arange(len(sims)))
```

**Losses compared.**

| Loss | Idea | Notes |
|---|---|---|
| Contrastive (pairs) | pull similar pairs, push dissimilar beyond a margin | simple, needs pair labels |
| Triplet | positive closer than negative by a margin | needs good triplet selection |
| InfoNCE / in-batch softmax | one positive against many negatives | efficient, standard for text and image-text embeddings |
| Classification-based (ArcFace and similar) | classify identities with a margin in angle | strong for faces, needs class labels |

**Mining.** Most random negatives are easy and give zero loss. **Hard negatives**, those that look similar but are different, teach the most. But the hardest ones can be label mistakes, and training can collapse, so semi-hard mining (negatives farther than the positive but inside the margin) is a common compromise.

**Evaluating.** Use retrieval metrics on held-out identities or items: recall at k and mean average precision ([[retrieval-metrics]]). Always test on classes not seen in training.

**Failure modes.** Embeddings collapsing to one point; shortcut features, such as image background, that separate classes without capturing the thing you care about; and bias when training data under-represents some groups ([[data-bias]]).

?? Why are "hard negatives" valuable in metric learning?
- They are cheaper to collect.
- *Random negatives are mostly easy and give no learning signal; hard ones sit near the boundary and teach fine distinctions.
- They are always label errors.
- They remove the margin.
>> Training progresses by fixing the cases the current distance gets wrong.

## 5
**Origins.** Xing, Ng, Jordan and Russell (2002) posed distance metric learning as an optimisation problem from similar and dissimilar pairs; Weinberger and Saul (2009) learned a metric for nearest-neighbour classification (LMNN). Hadsell, Chopra and LeCun (2006) trained neural networks with a contrastive loss for dimension reduction, and FaceNet (Schroff and colleagues, 2015) showed the approach at scale.

**A sober look.** Musgrave, Belongie and Lim (2020) re-ran many metric-learning methods under identical, fair settings and found that the gains reported over the years were much smaller than claimed, partly because of unequal training and evaluation. It is a good lesson in careful comparison.

**Toward general-purpose embeddings.** Contrastive pre-training on pairs, such as images with their captions (CLIP, Radford and colleagues, 2021), uses the InfoNCE idea of van den Oord and colleagues (2018) at enormous scale, giving embeddings that match meaning across text and images ([[clip]], [[contrastive]]). Text-embedding models for retrieval are trained the same way, from pairs of questions and passages, and then used in search for AI assistants ([[embedding-models]], [[rag]]).

**Beyond one notion of similar.** Similar by topic? By tone? By answering the same question? Recent embedding models can follow an instruction that says which kind of similarity to use, moving from one fixed ruler to a ruler chosen at query time.

Open: embeddings that stay valid as data changes, fair similarity across groups, and a theory of what makes a learned distance generalise.

?? What did Musgrave, Belongie and Lim (2020) find?
- Metric learning never works.
- *When methods were compared under the same fair settings, the gains reported over the years were much smaller than claimed.
- Triplet loss is always best.
- Embeddings cannot be evaluated.
>> Unequal training and evaluation had flattered some results.

@@ confusion-matrix
say: A confusion matrix is a table that counts what a model predicted against what was true, showing every kind of right and wrong answer in one view.
mixup: Accuracy is not enough, and a confusion matrix is not the same as a score. A model can be 99% accurate and useless if the rare cases it exists to find are the ones it misses; the matrix shows where the mistakes are, not just how many.
real: A 1998 glossary by Ron Kohavi and Foster Provost describes a confusion matrix as a table of actual against predicted classifications, and it is a common machine-learning reference for the term. The idea is older: tables of what people judged against what was true came from studies of human perception, and medical researchers had long tabulated test results against true diagnoses. Jacob Yerushalmy introduced the words sensitivity and specificity in 1947, in a paper on assessing diagnostic methods such as X-ray screening.

## 1
A smoke alarm can be wrong in two ways. It can ring when there is no fire, and it can stay silent when there is one. It can be right in two ways, too: ringing at a fire, and quietly waiting when there is none. Four things can happen, and they are very different: a false alarm is annoying, a missed fire is a disaster.

If someone says only "the alarm is right 99% of the time", you cannot tell which of the four things it gets wrong.

A **confusion matrix** lays them all out in a small table. Rows say what really happened; columns say what the model said; each box counts the cases. One look tells you not just how often the model is right, but what kind of mistake it makes.

?? Why is "99% right" not enough information about a model?
- It is too high.
- *It does not say which kinds of mistake are made, and a rare, important case may be the one it misses.
- It cannot be calculated.
- Models are never 99% right.
>> The matrix separates false alarms from misses, which usually have very different costs.

## 2
For a yes-or-no [[classification|classifier]], the confusion matrix has four boxes:

| | Predicted: yes | Predicted: no |
|---|---|---|
| **Actually yes** | True positive (TP) | False negative (FN) |
| **Actually no** | False positive (FP) | True negative (TN) |

- **True positive**: it said yes, and was right (a fraud caught).
- **False positive**: it said yes, wrongly (a good customer flagged), also called a false alarm.
- **False negative**: it said no, wrongly (a fraud missed).
- **True negative**: it said no, and was right.

**Many classes.** With $K$ classes the table is $K \times K$. The diagonal holds the correct answers; every off-diagonal box says which class was mistaken for which, for instance that "5" is often read as "6".

**Why it matters.** Almost every measure of a classifier is read off this table: accuracy, [[precision-recall|precision and recall]], sensitivity and specificity, the rates behind [[roc-auc|ROC curves]]. And the costs of the four boxes, which are rarely equal, decide what a good model is ([[cost-sensitive]]).

**What it is not.** It is not a single score. It also depends on the threshold used to turn a probability into yes or no ([[thresholds]]).

**How to think about it.** The matrix is the raw evidence; each metric is a different way of summarising it. When metrics disagree, go back to the matrix. It is the clearest way to show what kind of mistakes a model makes, to a technical colleague or to a manager.

?? In fraud detection, what is a false negative?
- A good customer flagged as fraud.
- *A real fraud that the model let through.
- A correct approval.
- A correct fraud flag.
>> The model said "no fraud" when the truth was "fraud".

## 3
**Fraud, 1,000 transactions.** Ten are really fraud. The model flags 18 transactions, of which 8 are real fraud.

| | Flagged | Not flagged | Total |
|---|---|---|---|
| **Fraud** | TP = 8 | FN = 2 | 10 |
| **Not fraud** | FP = 10 | TN = 980 | 990 |

**Accuracy** $= (8 + 980)/1000 = 98.8\%$. That sounds superb. But a "model" that never flags anything gets $990/1000 = 99\%$ while catching no fraud at all. Accuracy hides failure when events are rare ([[imbalance]]).

**Reading the table properly.**

- **Recall** (sensitivity): of the 10 frauds, how many were caught? $8/10 = 0.80$.
- **Precision**: of the 18 flagged, how many were fraud? $8/18 \approx 0.44$.
- **Specificity**: of the 990 good transactions, how many were left alone? $980/990 \approx 0.99$.
- **False alarm rate**: $10/990 \approx 1.0\%$.

The model catches 80% of fraud but more than half of its alerts are false. Whether that is good depends on what an alert costs and what a missed fraud costs.

**A three-class table** (rows are the truth):

| | Pred cat | Pred dog | Pred fox |
|---|---|---|---|
| **cat** | 45 | 4 | 1 |
| **dog** | 6 | 40 | 4 |
| **fox** | 0 | 5 | 45 |

Accuracy $= 130/150 \approx 0.87$. The largest mistake is dogs read as cats (6). Dividing each row by its total gives, for each true class, where its examples went.

?? In the fraud table, what is the recall?
- 8/18
- *8/10
- 980/990
- 988/1000
>> Recall is the share of real frauds caught: TP / (TP + FN).

## 4
```python
from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay, classification_report

cm = confusion_matrix(y_true, y_pred)                  # rows: true, columns: predicted
tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()   # for the two-class case
ConfusionMatrixDisplay.from_predictions(y_true, y_pred, normalize="true")   # each row sums to 1
print(classification_report(y_true, y_pred, digits=3))     # precision, recall, F1 per class
```

**Conventions differ.** scikit-learn puts true classes in rows and predictions in columns; some textbooks and tools do the opposite. Always check the axis labels.

**Normalising.** Divide by row totals to show *recall per class* (where did each true class go?), or by column totals to show *precision per class* (what is behind each prediction?). Raw counts are best for rare classes, so you see how few examples there are.

**Combining classes.** *Macro-averaging* gives each class equal weight, which protects small classes from being drowned out; *micro-averaging* pools all decisions, so large classes dominate; *weighted* averages by class size.

**Using it well.**

- Produce one matrix **per threshold** you may use, or sweep them ([[roc-auc]]).
- Compute it **per group** (age band, region, language) to find uneven errors ([[fairness]]).
- Read the largest **off-diagonal boxes first**; they say which pairs are confused. These are what to fix with more data, clearer labels or better features ([[error-analysis]]).
- Attach a **cost** to each box ([[cost-sensitive]]).
- If **labels are noisy**, many "errors" will be label mistakes ([[label-noise]]).

**Single-number summaries from the matrix.** Matthews correlation coefficient:

$$\text{MCC} = \frac{TP \cdot TN - FP \cdot FN}{\sqrt{(TP+FP)(TP+FN)(TN+FP)(TN+FN)}}$$

It uses all four boxes, runs from $-1$ to $1$, and stays honest on imbalanced data. For the fraud example: numerator $8 \times 980 - 10 \times 2 = 7{,}820$; denominator $\sqrt{18 \times 10 \times 990 \times 982} \approx 13{,}230$; MCC $\approx 0.59$.

?? Why compute the confusion matrix separately for different groups of people?
- To make the table larger.
- *Overall accuracy can hide much higher error rates for one group.
- Groups must always have equal sizes.
- It removes the threshold.
>> Per-group matrices show whether false positives or negatives fall unevenly.

## 5
**A richer summary.** Matthews (1975) introduced the correlation coefficient that bears his name, to compare predicted and observed protein structures. Chicco and Jurman (2020) argued in a study in *BMC Genomics* that on imbalanced binary tasks MCC gives a more truthful summary than accuracy or F1, since it is high only when all four boxes are good.

**Fairness and the matrix.** Many definitions of fairness are statements about confusion matrices computed for each group. Hardt, Price and Srebro (2016) proposed "equalised odds": equal true positive and false positive rates across groups. Kleinberg, Mullainathan and Raghavan (2016), and Chouldechova (2017), showed that when groups differ in how common the outcome is, several reasonable fairness definitions based on these tables cannot all be met at once ([[fairness-definitions]]).

**Beyond classes.** For models that write text or answer questions there is no tidy matrix. Practitioners build one by having a judge, human or model, label each answer as correct or wrong, and count where it fails ([[llm-judge]], [[evals]]). For detectors of harmful content, the same four boxes decide how many harmless posts are blocked and how many harmful ones remain.

**Uncertainty in the counts.** With few positives, the matrix is noisy: 8 caught out of 10 could easily be 6 or 10 with another sample. Report intervals, not just counts ([[confidence-intervals]]).

Open: summarising matrices for many classes and many groups in a way that people can act on, and matrices that account for uncertain or disputed labels.

?? What did Kleinberg and colleagues, and Chouldechova, show about fairness definitions based on confusion matrices?
- All definitions always agree.
- *When outcome rates differ between groups, several reasonable definitions cannot all hold at once.
- Fairness cannot be measured.
- Only accuracy matters.
>> Different fairness conditions on the matrix conflict, so choices must be made.

@@ precision-recall
say: Precision asks how many of the alarms were real; recall asks how many of the real cases were caught; F1 combines the two into one number.
mixup: Precision and recall are not interchangeable, and accuracy is not a stand-in for either. You can raise one by lowering the other, so a high score on just one proves little: flag everything and recall is perfect; flag almost nothing and precision can be.
real: In the 1960s Cyril Cleverdon ran the Cranfield experiments in England to compare ways of indexing documents for retrieval. To score them he used two measures: of the documents returned, how many were relevant, and of all the relevant documents, how many were returned. These became known as precision and recall, and have measured search engines ever since. In his 1979 book on information retrieval, Keith van Rijsbergen set out a single measure that combines them, and the F-measure is derived from it.

## 1
You are fishing with a net. You throw it in and pull up 20 creatures. Twelve are the fish you wanted; eight are old boots and crabs. There were 30 of your fish in the lake, so you missed 18.

Two questions, and they are different.

- **Precision**: of the things I pulled out, how many were what I wanted? 12 out of 20.
- **Recall**: of the things I wanted, how many did I pull out? 12 out of 30.

Use a finer net and you catch fewer boots, but you also let fish through: precision up, recall down. Use a huge net and you catch nearly every fish, but a lot of rubbish: recall up, precision down.

Every system that raises alarms or returns results lives with this tug of war: a fraud team, a search engine, a cancer screening test.

?? You flag everything as fraud. What happens?
- Precision is perfect.
- *Recall is perfect but precision is very low.
- Both are perfect.
- Neither can be calculated.
>> Every real fraud is caught, but nearly all alerts are false.

## 2
From the four boxes of the [[confusion-matrix]]:

$$\text{precision} = \frac{TP}{TP + FP}, \qquad \text{recall} = \frac{TP}{TP + FN}$$

- **Precision**: of the alarms, the share that were real. It says how much you can trust an alert.
- **Recall** (also called sensitivity or true positive rate): of the real cases, the share caught. It says how much slips through.

**F1** is their harmonic mean:

$$F_1 = \frac{2 \cdot \text{precision} \cdot \text{recall}}{\text{precision} + \text{recall}} = \frac{2\,TP}{2\,TP + FP + FN}.$$

The harmonic mean is low unless both are high, so a method cannot score well by being excellent at one and terrible at the other.

**Why not accuracy?** With rare events, accuracy rewards doing nothing: if 1 in 100 transactions is fraud, a model that never flags anything is 99% accurate with zero recall ([[imbalance]]).

**Where you meet it.** Fraud and spam filters, medical screening, search and recommendations, and the retrieval step of AI assistants ([[retrieval-metrics]]).

**How to think about it.** Precision and recall are the two prices of a decision rule. A threshold on a score slides you along the trade-off ([[thresholds]]): stricter means higher precision and lower recall. Which end you want depends on what each error costs ([[cost-sensitive]]): a cancer screen wants high recall and accepts false alarms to be checked later; a system that automatically freezes accounts wants high precision. Tracing the whole trade-off over all thresholds gives a curve; [[roc-auc]] is a related one.

?? A spam filter wants to avoid sending real mail to the junk folder. Which measure matters most?
- Recall of spam.
- *Precision of the spam label.
- Accuracy.
- The number of words.
>> High precision means that what is marked spam really is spam.

## 3
**Fraud, 1,000 transactions, 10 real frauds.** Three thresholds give three confusion matrices.

| Setting | Flagged | TP | FP | FN | Precision | Recall | F1 |
|---|---|---|---|---|---|---|---|
| Strict | 5 | 4 | 1 | 6 | 0.80 | 0.40 | 0.53 |
| Medium | 18 | 8 | 10 | 2 | 0.44 | 0.80 | 0.57 |
| Loose | 60 | 10 | 50 | 0 | 0.17 | 1.00 | 0.29 |

Check the medium row with the formula: $F_1 = 2 \times 8 / (2 \times 8 + 10 + 2) = 16/28 \approx 0.571$. Check the loose row: $20/(20 + 50 + 0) \approx 0.286$.

**Why harmonic?** Suppose precision is 1.0 and recall is 0.01 (it flags a single case, correctly). The arithmetic mean is a flattering 0.505. The harmonic mean is $2 \times 1.0 \times 0.01 / 1.01 \approx 0.02$, exposing the failure.

**Weighting.** $F_\beta$ lets you value recall $\beta$ times as much as precision:

$$F_\beta = (1 + \beta^2)\frac{P\,R}{\beta^2 P + R}.$$

For the medium row with $\beta = 2$: $5 \times 0.444 \times 0.8 / (4 \times 0.444 + 0.8) = 1.778/2.578 \approx 0.69$. The score rises because recall, the stronger side, now counts more.

**Ranked results.** A search returns 5 results; relevant ones are at positions 1, 3 and 4, and there are 4 relevant documents in all. Precision at 5 is $3/5 = 0.6$ and recall at 5 is $3/4 = 0.75$.

?? A model flags 20 cases; 15 are real. There are 30 real cases in all. What are precision and recall?
- 0.75 and 0.75
- 0.5 and 0.75
- *0.75 and 0.5
- 0.5 and 0.5
>> Precision = 15/20 = 0.75; recall = 15/30 = 0.5.

## 4
```python
from sklearn.metrics import precision_recall_curve, average_precision_score, f1_score
import numpy as np

prec, rec, thr = precision_recall_curve(y_true, scores)     # one point per threshold
ap = average_precision_score(y_true, scores)                # area under that curve, roughly

f1 = 2 * prec * rec / np.clip(prec + rec, 1e-12, None)
best = thr[np.argmax(f1[:-1])]                              # threshold that maximises F1
```

**Reading a precision-recall curve.** Recall on the horizontal axis, precision on the vertical. A good model stays high as recall grows. The no-skill baseline is a flat line at the base rate of positives (1% for 1-in-100 fraud), which makes the curve especially informative when positives are rare. Saito and Rehmsmeier (2015) showed it is often more informative than ROC curves for imbalanced data.

**Averaging over classes.**

| Averaging | Meaning | Use |
|---|---|---|
| Micro | pool all decisions | overall performance, dominated by big classes |
| Macro | mean of per-class scores | each class matters equally |
| Weighted | mean weighted by class size | a compromise |

**Search and retrieval.** Use **precision@k** and **recall@k** (do the top $k$ results contain what is needed?), **MRR** (how high is the first right answer?), and **average precision** across queries ([[retrieval-metrics]]). For retrieval-augmented systems, recall of the retrieval step bounds what a language model can possibly answer; low precision floods it with distracting text ([[rag]]).

**Pitfalls.**

- **Base rates change.** Precision depends on how common positives are. If fraud doubles in frequency, precision at the same threshold rises, even though the model is unchanged. Recall does not depend on the base rate.
- **F1 hides the balance.** Two systems with $F_1 = 0.57$ can have precision and recall of (0.8, 0.44) or (0.44, 0.8), and need different handling.
- **Choosing the threshold on test data** gives an over-optimistic estimate; choose on validation data ([[validation-set]]).
- **Uncertainty.** With 10 positives, recall of 0.8 is very uncertain ([[confidence-intervals]]).

?? If the share of fraud in the data doubles but the model and threshold stay the same, what usually happens to precision and recall?
- Both fall.
- *Precision rises, while recall stays about the same.
- Recall rises, precision stays the same.
- Neither changes.
>> More of the flagged items are real because real cases are more common, but the fraction of real cases caught is unchanged.

## 5
**Origins.** Cleverdon's Cranfield tests set the pattern for evaluating search. Van Rijsbergen (1979) derived the F-measure from a measure of effectiveness in information retrieval.

**Relationship to ROC.** Davis and Goadrich (2006) proved that a curve dominates in ROC space exactly when it dominates in precision-recall space, but that the two views can rank algorithms differently, with the precision-recall view more sensitive to false positives when positives are rare.

**Criticism of F1.** Lipton, Elkan and Naryanaswamy (2014) studied how to choose the threshold that maximises F1, showing it depends on the achievable F1 itself, so the best threshold is not 0.5 and not obvious. Hand and Christen (2018) showed that F1 can be rewritten as a weighted mix of precision and recall whose weights depend on the method being scored, when the balance should come from the costs of the application.

**Retrieval for AI.** Assistants that look up documents are judged by whether the right passages are found (recall) and whether too much noise comes with them (precision). Long-context models blur the trade-off, as a very high recall can be had by passing everything to the model, at a cost in money and in how well the model uses what it is given ([[long-context]]).

Open: summaries of the trade-off that reflect real costs, and metrics for generated answers where "relevant" is a matter of degree.

?? What did Davis and Goadrich (2006) show?
- ROC and precision-recall curves are identical.
- *A curve dominates in ROC space exactly when it dominates in precision-recall space, but the two views can rank algorithms differently.
- Precision is meaningless.
- F1 is always best.
>> The spaces are linked, but they emphasise different errors, especially with rare positives.

@@ roc-auc
say: A ROC curve shows how a classifier trades catching real cases against raising false alarms as its threshold moves, and AUC summarises the whole curve in one number.
mixup: AUC is not accuracy, and a high AUC does not mean good decisions at the threshold you will actually use. It measures how well the model ranks positives above negatives overall; with very rare events, a model with high AUC can still produce mostly false alarms.
real: The receiver operating characteristic was developed during the Second World War to analyse how well radar operators could tell enemy aircraft from background noise, and was put on a firm theoretical footing in signal detection theory by Peterson, Birdsall and Fox (1954) and Green and Swets (1966). In 1982 James Hanley and Barbara McNeil showed in radiology that the area under the curve is the chance that a randomly chosen diseased case is ranked above a randomly chosen healthy one, and gave a way to estimate its uncertainty.

## 1
A radar operator watches a screen full of speckle. Is that blip a plane or just noise? She must decide how bright a blip has to be before she raises the alarm. If she sets the bar low, she spots every plane but also raises many false alarms. If she sets it high, she gets few false alarms but misses planes.

There is no single right setting. Each setting gives a pair of results: the share of planes caught, and the share of false alarms. Plot every possible setting as a point, with false alarms along the bottom and planes caught up the side, and you draw a curve. That is a **ROC curve**.

A great detector hugs the top-left corner: catches nearly everything with almost no false alarms. A useless one sits on the diagonal: it is no better than guessing. The **area under the curve (AUC)** is one number for how good the whole curve is: 1 is perfect, 0.5 is guessing.

?? What does a point high on the left of a ROC curve mean?
- Many false alarms and few catches.
- *Most real cases caught with few false alarms.
- The model is untrained.
- The data is missing.
>> Up means more cases caught; left means fewer false alarms.

## 2
Most classifiers give a score or probability, and a **threshold** turns it into yes or no. Changing the threshold changes the results ([[thresholds]]). For each threshold compute two rates from the [[confusion-matrix]]:

- **True positive rate** (TPR, recall): $TP/(TP+FN)$, the share of real cases caught.
- **False positive rate** (FPR): $FP/(FP+TN)$, the share of non-cases wrongly flagged.

The **ROC curve** plots TPR (up) against FPR (across) for every threshold, from "flag nothing" at the bottom left (0, 0) to "flag everything" at the top right (1, 1). The diagonal is a model that guesses.

**AUC** is the area under the curve. It has a neat meaning: **the probability that a randomly chosen positive example scores higher than a randomly chosen negative one** ([[probability]]). An AUC of 0.8 means that in 80% of positive-negative pairs, the positive gets the higher score.

**Where you meet it.** Credit scoring, medical tests, fraud and spam detection, and the judging of detectors of AI-written text and deepfakes ([[deepfakes]]).

**What it is not.** It is not the same as [[precision-recall|precision]], and it ignores how well the scores are calibrated ([[calibration]]): only their order counts. It does not pick a threshold; that takes costs.

**How to think about it.** AUC measures *ranking quality*, separating the model from the choice of threshold. Compare two models without committing to a threshold, then choose one using the costs of each mistake. The curve is the menu of operating points; the threshold is your order.

?? What does an AUC of 0.5 mean?
- A perfect model.
- *The model ranks no better than random guessing.
- The model is right half the time on every case.
- The model catches half of cases and no false alarms.
>> A positive is ranked above a negative in half of pairs, as it would be by chance.

## 3
**Tiny example.** Four cases with model scores. The positives (real cases) are P1 = 0.9 and P2 = 0.6. The negatives are N1 = 0.7 and N2 = 0.3.

**Method 1: sweep the threshold.** Sort by score: 0.9 (P), 0.7 (N), 0.6 (P), 0.3 (N). Lower the threshold past each case in turn:

| Threshold passes | TPR | FPR |
|---|---|---|
| nothing | 0 | 0 |
| 0.9 (P) | 0.5 | 0 |
| 0.7 (N) | 0.5 | 0.5 |
| 0.6 (P) | 1.0 | 0.5 |
| 0.3 (N) | 1.0 | 1.0 |

Plot the points. Area under the curve: from FPR 0 to 0.5 the curve is at height 0.5, giving $0.5 \times 0.5 = 0.25$; from 0.5 to 1 it is at height 1, giving $0.5 \times 1 = 0.5$. Total: $0.75$.

**Method 2: count pairs.** There are $2 \times 2 = 4$ positive-negative pairs.

- 0.9 vs 0.7: positive higher ✓
- 0.9 vs 0.3: ✓
- 0.6 vs 0.7: ✗
- 0.6 vs 0.3: ✓

3 of 4 pairs: AUC $= 0.75$. Both methods agree.

**A warning about rare events.** In 1,000 transactions with 10 frauds, take an operating point with TPR 0.8 and FPR 0.01. That sounds excellent. But 1% of 990 good transactions is about 10 false alarms, against 8 frauds caught: precision is $8/18 \approx 0.44$. A low-looking FPR still produces many false alarms when negatives vastly outnumber positives.

?? A model has TPR 0.8 and FPR 0.01 on 10 frauds and 990 good transactions. About what is its precision?
- 0.99
- 0.80
- *About 0.44
- 0.01
>> 8 true positives against about 10 false positives gives 8/18.

## 4
```python
from sklearn.metrics import roc_curve, roc_auc_score
import numpy as np

fpr, tpr, thr = roc_curve(y_true, scores)
auc = roc_auc_score(y_true, scores)

# Youden's J picks the threshold farthest above the diagonal (equal weight to both errors)
best = thr[np.argmax(tpr - fpr)]

# AUC as a ranking probability (ties count half)
pos, neg = scores[y_true == 1], scores[y_true == 0]
auc2 = ((pos[:, None] > neg[None, :]).mean() + 0.5 * (pos[:, None] == neg[None, :]).mean())
```

**Properties that make AUC useful.**

- It depends only on the **ranking** of scores, so it is unchanged if you rescale or monotonically transform them.
- It does not depend on the **proportion** of positives (the base rate), which makes it stable but also blind to it.
- It is the Mann-Whitney U statistic, so confidence intervals and tests exist (DeLong's method, or bootstrapping) ([[bootstrap]]).

**Limits and traps.**

| Trap | Why | Better |
|---|---|---|
| Rare positives | a tiny FPR can still mean many false alarms | precision-recall curve ([[precision-recall]]) |
| Costs differ | AUC weights all thresholds equally, including ones you will never use | partial AUC, or cost-based choice ([[cost-sensitive]]) |
| Crossing curves | two models with equal AUC can be better in different regions | compare at your operating range |
| Calibration | AUC ignores whether 0.9 means 90% | calibrate separately ([[calibration]]) |
| Multiclass | no single curve | one-versus-rest curves, averaged |
| Leakage | an AUC near 1.0 is usually a bug | check for [[leakage]] |

**Choosing a threshold.** Use the curve to see the options, then pick from the costs. If you can only afford to review 1% of transactions, read off the TPR at FPR near 1%.

**Good practice.** Report AUC with an interval; always show the curve too; test per group, as a model can have a high overall AUC and a lower one for one group ([[fairness]]).

?? Why can AUC stay high while a fraud model gives mostly false alarms?
- AUC measures precision directly.
- *AUC ignores the base rate; with very few positives, even a small false positive rate yields many false alarms compared with true catches.
- AUC cannot be above 0.9.
- False alarms are not counted in AUC.
>> Negatives vastly outnumber positives, so a 1% false positive rate is a large number of cases.

## 5
**Signal detection to machine learning.** Peterson, Birdsall and Fox (1954) and Green and Swets (1966) built ROC analysis into psychology and radiology. Hanley and McNeil (1982) showed that, for rating-scale data, the area equals the Wilcoxon ranking probability, and gave formulas for its standard error. Bradley (1997) argued for it over accuracy in evaluating machine-learning algorithms, and it became a standard.

**Critiques.** Hand (2009) argued that AUC implicitly averages over thresholds in a way that depends on the classifier itself, so that different models are judged with different, unstated cost assumptions, and proposed the H-measure. Lobo, Jiménez-Valverde and Real (2008) listed reasons AUC can mislead in species-distribution modelling, including that it ignores calibration and weights regions of the curve that no user would use.

**Detecting AI-written text and deepfakes.** ROC analysis is used to compare detectors. Sadasivan and colleagues (2023) argued that as language models get closer to human writing, even the best possible detector approaches the diagonal. Liang and colleagues (2023) found that several widely used AI-text detectors often misjudged essays by non-native English writers as AI-written, a high false positive rate that overall AUC figures can hide, which shows why error rates should be broken down by group ([[watermarking]]).

**Beyond one curve.** Probabilistic forecasts and calibrated models are judged by proper scoring rules, which reward honest probabilities and not only ranking ([[regression-metrics]]).

Open: summaries that reflect the costs of the actual users of a classifier, and detectors whose errors are evenly spread across groups.

?? What did Liang and colleagues (2023) find about AI-text detectors?
- They were perfect.
- *Several popular detectors often misclassified essays by non-native English writers as AI-generated.
- They only work on code.
- They had no false positives.
>> A detector can look good on average yet have a much higher false positive rate for one group.

@@ thresholds
say: Choosing a threshold turns a model's probability into a decision, by weighing what each kind of mistake costs.
mixup: The default threshold of 0.5 is not a law. It is only right when the two kinds of mistake cost the same and the probabilities are well calibrated, which is rarely the case in fraud, medicine or safety.
real: Stripe's fraud tool, Radar, gives each card payment a risk score between 0 and 99, and lets businesses write rules that block a payment, or send it for manual review, when the score passes a level they choose. A shop that sells cheap digital goods and a shop that sells expensive jewellery lose very different amounts to fraud and to turning away good customers, so they choose different thresholds for the same model.

## 1
Imagine you are a lifeguard. You watch swimmers and decide when to jump in. Jump at the first splash and you will rescue many people who were fine, and soon be exhausted. Wait until someone has clearly gone under, and sometimes it will be too late.

Where you set your bar depends on what is at stake. At a pool full of toddlers you jump early. At a quiet lake with strong swimmers you can wait.

A model works the same way. It does not say "fraud" or "not fraud". It gives a probability: this payment looks 12% likely to be fraud. Someone must decide how high the probability must be before the system acts. That bar is the **threshold**, and choosing it is a decision about people, money and risk, not a technical detail.

?? Why might a hospital use a lower threshold than a shop for flagging a case?
- Hospitals have better computers.
- *Missing a real case can cost far more than a false alarm, so it accepts more false alarms to catch more cases.
- Shops do not use models.
- Probabilities mean something different in hospitals.
>> The right bar depends on what each kind of mistake costs.

## 2
A **threshold** $t$ turns a probability or score into an action: act if the score is at least $t$. Raising $t$ means fewer alerts, higher precision and lower recall; lowering it means more alerts, higher recall and lower precision ([[precision-recall]]).

**Where the value comes from.** Each choice of $t$ is a point on the [[roc-auc|ROC curve]], so choosing a threshold means choosing an operating point on it. Which point is best depends on the costs of the mistakes ([[cost-sensitive]]), and on how common the cases are.

**Three ways to choose.**

1. **By cost**: set $t$ so that the expected cost is lowest (below).
2. **By capacity**: you can only review 500 cases a day, so take the top 500 scores.
3. **By target**: "catch 90% of fraud" or "no more than 1 false alarm in 100" and read off the matching threshold.

**What it is not.** It is not part of the model's learning, and it is not fixed forever: base rates, costs and the model itself change ([[drift]]).

**How to think about it.** The model estimates *how likely*; the threshold encodes *how much each mistake matters*. Keep them separate. A good team can change the threshold in minutes when the business changes, without retraining. The idea reaches AI agents too: a confidence threshold decides when an agent acts alone and when it asks a person ([[human-in-loop]], [[autonomy]]).

?? What is the difference between the model and the threshold?
- They are the same thing.
- *The model estimates how likely a case is; the threshold decides how likely is enough to act, based on costs.
- The threshold is learned from training data only.
- The model chooses costs.
>> Probability and consequences are separate ingredients of a decision.

## 3
**Deriving the best threshold.** For one payment with fraud probability $p$:

- If we **allow** it: with chance $p$ it is fraud and we lose $C_{FN}$ (say £500, the missed-fraud cost).
- If we **block** it: with chance $1 - p$ it was a good customer and we lose $C_{FP}$ (say £5, the cost of a false alarm: a review, a lost sale, an annoyed customer).

Block when the expected loss from allowing is greater:

$$p \cdot C_{FN} > (1 - p)\cdot C_{FP} \;\;\Longleftrightarrow\;\; p > \frac{C_{FP}}{C_{FP} + C_{FN}} = \frac{5}{505} \approx 0.0099.$$

So the best threshold is about **1%**, not 50%.

| Payment | Fraud probability | Expected loss if allowed | Expected loss if blocked | Decision |
|---|---|---|---|---|
| A | 0.30 | $0.30 \times 500 = 150$ | $0.70 \times 5 = 3.50$ | block |
| B | 0.02 | $0.02 \times 500 = 10$ | $0.98 \times 5 = 4.90$ | block |
| C | 0.005 | $0.005 \times 500 = 2.50$ | $0.995 \times 5 = 4.98$ | allow |

Payment B, only 2% likely to be fraud, should still be blocked or reviewed, because a missed fraud costs a hundred times more than a false alarm.

**If costs change.** If a false alarm costs £50 (a long customer-service call), the threshold becomes $50/550 \approx 0.09$, about 9%.

**Capacity example.** A review team can look at 200 payments a day out of 100,000. Take the 200 with the highest scores: the threshold is whatever score ranks 200th, which moves up and down with the day's traffic.

?? With a missed fraud costing £500 and a false alarm costing £5, which threshold on fraud probability minimises expected cost?
- 50%
- *About 1%
- 90%
- 0.001%
>> The threshold is C_FP / (C_FP + C_FN) = 5/505 ≈ 0.0099.

## 4
```python
import numpy as np

def best_threshold(y_val, p_val, c_fp, c_fn):
    """Choose the threshold that minimises total cost on validation data."""
    grid = np.unique(p_val)
    costs = []
    for t in grid:
        flag = p_val >= t
        fp = np.sum(flag & (y_val == 0))
        fn = np.sum(~flag & (y_val == 1))
        costs.append(c_fp * fp + c_fn * fn)
    return grid[int(np.argmin(costs))], min(costs)

# If probabilities are calibrated, the rule is simply:  t = c_fp / (c_fp + c_fn)
```

**Conditions for the formula to work.**

- **Calibrated probabilities**: the threshold rule assumes a score of 0.02 really means 2%. If your model is overconfident, the cost-based threshold will be wrong ([[calibration]]). Calibrate first, with Platt scaling or isotonic regression, on held-out data.
- **Representative base rate**: if you trained on re-balanced data ([[imbalance]]), probabilities are inflated; correct them or choose the threshold on data with the real base rate.
- **Right costs**: estimate them with finance and operations. Include indirect costs (customer annoyance, regulatory risk) and note that they vary by case: a £10,000 payment is not a £10 payment ([[utility]]).

**Operating practice.**

| Practice | Why |
|---|---|
| Choose the threshold on validation data, report on test data | otherwise results are optimistic ([[validation-set]]) |
| Several thresholds, several actions | e.g. below 1% allow; 1% to 20% extra check; above 20% block |
| Per-segment thresholds | different costs by product, country or amount |
| Monitor alert rates and precision | drift moves both ([[monitoring]]) |
| Document and review | thresholds are policy; record who decided and why |

**Failure modes.** Fixed thresholds after the base rate changes; thresholds tuned until a metric looks good on the test set; one threshold applied across groups with different score distributions, leading to unequal error rates ([[fairness]]); and attackers learning the threshold and staying just under it.

?? Why must probabilities be calibrated before applying the cost-based threshold formula?
- Calibration makes the model faster.
- *The formula treats a score of 0.02 as a 2% chance; if scores are over- or under-confident, the threshold will be wrong.
- Calibration changes the costs.
- The formula works with any scores.
>> The rule compares real probabilities against real costs.

## 5
**Optimal decisions.** Elkan (2001) showed that, with calibrated probabilities, the cost-minimising rule is a single threshold set by the cost ratio, and that changing class weights in training is, in effect, a way of moving that threshold. Lipton, Elkan and Naryanaswamy (2014) did the same for the F1 score, whose best threshold depends on the best F1 achievable.

**Rejecting when unsure.** Chow (1970) studied classifiers allowed to refuse to decide when the error risk is too high, trading coverage against error. Geifman and El-Yaniv (2017) brought selective classification to deep networks. Conformal prediction (Vovk and colleagues; Angelopoulos and Bates, 2021, give a tutorial) provides methods that choose thresholds so that the error rate on new data is controlled at a stated level, without assuming a model is calibrated, given only that new data resembles the data used to set the threshold.

**Threshold on AI confidence.** An AI agent can act when it is confident and ask a person otherwise. Mozannar and Sontag (2020) studied learning when to defer to a human expert. The challenge for language models is that their stated confidence is often poorly calibrated ([[uncertainty]], [[calibration]]).

**Society and policy.** Thresholds often become rules for people: a credit score cut-off, a risk level that triggers an investigation. Moving a threshold shifts burdens between groups, so it is a political and ethical choice as well as a statistical one. Corbett-Davies and colleagues (2017) analysed how decisions that maximise public safety can conflict with fairness constraints on thresholds.

Open: choosing thresholds that remain good as the world and the model change, and deciding fairly when error rates differ by group.

?? What did Elkan (2001) show about class weights and thresholds?
- They are unrelated.
- *With calibrated probabilities the best rule is a threshold set by the cost ratio, and reweighting classes in training effectively moves that threshold.
- Thresholds must be 0.5.
- Weights make models worse.
>> Costs can be handled either by changing the threshold or by reweighting the training data.

@@ regression-metrics
say: RMSE, MAE and R-squared measure how far a model's number predictions are from the truth, in units people can understand.
mixup: A low error is not the same as a good model, and R-squared is not "percent correct". R-squared compares your model with simply predicting the average; it can be high for a model that is useless in practice, and negative for one that does worse than the average.
real: In 2006 Rob Hyndman and Anne Koehler published "Another look at measures of forecast accuracy" in the International Journal of Forecasting. They showed that popular percentage-based measures break down when actual values are near zero, and proposed the mean absolute scaled error, MASE, which compares a forecast with a simple method such as "tomorrow equals today". It has been widely used in forecasting competitions and software since.

## 1
You forecast the temperature for the week and want to know how good the forecast was. Monday you said 20 and it was 21. Tuesday you said 18 and it was 15. How wrong were you, on average?

The simplest answer: ignore whether the error was up or down and average the sizes: 1 and 3 give 2 degrees. "On average, I was 2 degrees out." A person can understand that straight away.

**Regression metrics** are ways of scoring predictions of a number: a price, a temperature, a delivery time. Different scores answer different questions. One gives the typical miss. One punishes big misses more harshly. One asks whether you did better than just guessing the average every time.

A good score is in units you can feel: pounds, degrees, minutes.

?? Why do forecasters prefer an error measure in the original units, such as degrees?
- It is smaller.
- *People can understand what "2 degrees out on average" means.
- Units do not matter in statistics.
- It cannot be negative.
>> A measure in familiar units can be judged against what matters in real life.

## 2
Let $y_i$ be the true values, $\hat{y}_i$ the predictions and $e_i = y_i - \hat{y}_i$ the errors, for $n$ cases.

- **MAE** (mean absolute error): $\frac{1}{n}\sum |e_i|$. The typical size of a miss. Easy to explain.
- **MSE** (mean squared error): $\frac{1}{n}\sum e_i^2$ ([[mse]]). Squaring punishes large misses much more than small ones. Its units are squared, which is hard to picture.
- **RMSE** (root mean squared error): $\sqrt{\text{MSE}}$. Back in the original units, but still dominated by large errors.
- **R²** (coefficient of determination): $1 - \dfrac{\sum e_i^2}{\sum (y_i - \bar{y})^2}$. The share of variation in the data that the model explains, compared with always predicting the average $\bar{y}$.
- **MAPE** (mean absolute percentage error): the average of $|e_i / y_i|$, as a percentage. Easy to read but unstable when $y_i$ is near zero, and it punishes over-prediction more than under-prediction.

**Where you meet it.** Every forecast of sales, demand, prices, energy use or weather. They also guide training: MSE is the usual loss for regression ([[regression]]).

**What they are not.** None is "the accuracy". Which to use depends on what a mistake costs and on the data.

**How to think about it.** The choice between MAE and RMSE is a choice about big errors. If one large miss is far worse than several small ones (a forecast that leaves a shop empty), RMSE reflects that. If every unit of error costs the same, MAE does. Metrics for forecasting over time follow the same logic ([[time-series]]).

?? Which measure punishes a single large error most heavily?
- MAE
- *RMSE
- The median error
- The count of errors
>> Squaring makes an error of 10 count a hundred times as much as an error of 1.

## 3
**Four predictions.**

| Case | Actual $y$ | Predicted $\hat{y}$ | Error $e$ | $\lvert e \rvert$ | $e^2$ |
|---|---|---|---|---|---|
| 1 | 10 | 11 | −1 | 1 | 1 |
| 2 | 12 | 10 | 2 | 2 | 4 |
| 3 | 14 | 15 | −1 | 1 | 1 |
| 4 | 20 | 26 | −6 | 6 | 36 |

- **MAE** $= (1 + 2 + 1 + 6)/4 = 2.5$
- **MSE** $= (1 + 4 + 1 + 36)/4 = 10.5$
- **RMSE** $= \sqrt{10.5} \approx 3.24$

RMSE is larger than MAE because of the one big miss (case 4). When RMSE is much larger than MAE, a few large errors dominate.

**R².** The mean of the actual values is $(10 + 12 + 14 + 20)/4 = 14$. The total variation is $(10-14)^2 + (12-14)^2 + 0 + (20-14)^2 = 16 + 4 + 0 + 36 = 56$. The model's squared errors total $1 + 4 + 1 + 36 = 42$.

$$R^2 = 1 - \frac{42}{56} = 0.25.$$

The model explains a quarter of the variation. Predicting 14 every time would give $R^2 = 0$. A model worse than that gives a negative $R^2$.

**MAPE.** $\frac{1}{4}\left(\frac{1}{10} + \frac{2}{12} + \frac{1}{14} + \frac{6}{20}\right) = \frac{1}{4}(0.100 + 0.167 + 0.071 + 0.300) \approx 0.16$, or 16%.

**Outlier effect.** If case 4's prediction were 46 instead of 26, the error would be −26. MAE becomes $(1+2+1+26)/4 = 7.5$ (three times bigger) but MSE becomes $(1+4+1+676)/4 = 170.5$ and RMSE $\approx 13.1$ (four times bigger). RMSE reacts far more.

?? In the table, what is the MAE?
- 3.24
- 10.5
- *2.5
- 0.25
>> (1 + 2 + 1 + 6) / 4 = 2.5.

## 4
```python
import numpy as np
from sklearn.metrics import (mean_absolute_error, mean_squared_error, r2_score,
                             mean_absolute_percentage_error, mean_pinball_loss)

mae  = mean_absolute_error(y, yhat)
rmse = np.sqrt(mean_squared_error(y, yhat))
r2   = r2_score(y, yhat)                       # computed on TEST data it can be negative
mape = mean_absolute_percentage_error(y, yhat)

# Scale-free forecasting error (MASE): compare with the naive forecast "same as last period"
naive = np.mean(np.abs(np.diff(y_train)))
mase = np.mean(np.abs(y - yhat)) / naive       # below 1 beats the naive forecast

# For a 90th-percentile forecast (quantile regression)
pin = mean_pinball_loss(y, yhat_q90, alpha=0.9)
```

**Choosing.**

| Situation | Suggested metric | Reason |
|---|---|---|
| Typical miss, outliers are noise | MAE | not thrown off by extreme values |
| Large misses are very costly | RMSE | punishes them |
| Compare series on different scales | MASE or a percentage | scale-free |
| Values near zero | not MAPE | divides by tiny numbers |
| Skewed targets (prices, sales) | errors on the log scale (RMSLE) | relative errors matter |
| Under-forecasting costs more than over | pinball (quantile) loss | asymmetric costs |
| Explaining variance | R² (with care) | but check on held-out data |

**What each metric estimates.** Minimising squared error leads to predicting the **mean**; minimising absolute error leads to the **median**. They answer different questions when the data is skewed, so match the training loss to the metric you report.

**Pitfalls.**

- **R² rises when you add features**, even useless ones, on training data. Use held-out data or adjusted R².
- **Aggregating hides structure.** An overall RMSE may mask a bad fit for one region or product. Break it down.
- **Time series** need splits that respect time order and a naive baseline to beat ([[cross-validation]], [[time-series]]).
- **Always include a baseline** such as the mean or last value ([[baseline]]).
- **Errors are not independent** across time or space, so intervals computed as if they were are too narrow ([[confidence-intervals]]).

?? What does minimising absolute error aim to predict, when the data is skewed?
- The mean
- *The median
- The maximum
- The mode only
>> Absolute loss is minimised by the median, while squared loss is minimised by the mean.

## 5
**Which scale?** Hyndman and Koehler (2006) showed that scale-free metrics based on percentages fail near zero, and introduced MASE as a safe alternative that is easy to interpret: values below 1 mean the forecast beats a naive one. The M4 forecasting competition (Makridakis and colleagues, 2018 to 2020) combined sMAPE and MASE, and found that combinations of statistical and machine-learning methods beat either alone.

**Honest uncertainty.** A forecast is better stated as a range. Gneiting and Raftery (2007) set out the theory of **proper scoring rules**: scores, such as the continuous ranked probability score (CRPS) and the pinball loss for quantiles, that a forecaster maximises only by reporting their true beliefs. The M5 competition on retail sales (Makridakis and colleagues, 2022) asked entrants for quantile forecasts as well as point forecasts, scored with such measures.

**For weather and science.** Modern machine-learning weather models are judged against physical forecasts on RMSE for many variables and lead times, and recent ones add probabilistic scores to show they capture uncertainty, not only a best guess ([[weather-ai]]).

**For language models.** There is no number to compare, but the same distinctions return: judging by the average, the worst case or the cost-weighted outcome ([[evals]]).

**Beyond the average.** Fairness and safety need errors by subgroup and extreme cases, not only a mean.

Open: metrics that reflect real decision costs, and scoring forecasts that give full distributions for many related quantities at once.

?? What is special about a proper scoring rule?
- It is always zero.
- *A forecaster scores best in expectation by reporting their true beliefs.
- It only works for yes-or-no questions.
- It ignores uncertainty.
>> It rewards honesty, so it cannot be gamed by hedging or exaggerating.

@@ cost-sensitive
say: When mistakes cost different amounts, such as a missed fraud against a checked good customer, the model's objective and decisions should say so.
mixup: Cost-sensitive learning is not the same as fixing class imbalance. Imbalance is about how common each class is; costs are about how much each mistake hurts. They often go together, but a rare class can be cheap to miss, and a common one can be costly to get wrong.
real: The German Credit dataset, widely used since the 1990s, describes 1,000 loan applicants as good or bad credit risks. It comes with an official cost matrix that treats approving a loan to a bad risk as five times worse than turning away a good applicant. Charles Elkan's 2001 paper "The foundations of cost-sensitive learning" set out how a classifier's decisions should change when costs differ.

## 1
A smoke alarm in your kitchen goes off when you burn toast. Annoying. But you would never want to make it so insensitive that it stays silent in a real fire. You accept a few false alarms, because a missed fire costs so much more.

A bank is in the same position. If its model wrongly flags a good customer's card payment, the cost is a short call and a little irritation. If it misses a real fraud, the bank loses hundreds of pounds, perhaps thousands.

A model trained to get the most answers right counts both mistakes alike. It will happily trade a missed fraud for a few fewer false alarms, even though that is a terrible deal. **Cost-sensitive learning** says: put a price on each kind of mistake, and let the model aim to minimise the total cost, not the number of errors.

?? Why is "fewest mistakes" the wrong goal for a fraud model?
- Mistakes do not matter.
- *Different mistakes cost very different amounts, so the number of errors is not what the bank loses.
- Models cannot make mistakes.
- Fewer mistakes cost more.
>> A missed fraud is far more expensive than a false alarm.

## 2
**Cost-sensitive learning** gives each cell of the [[confusion-matrix]] a price, then chooses the model and decisions that minimise expected total cost.

**The cost matrix.**

| | Predict: act | Predict: don't act |
|---|---|---|
| **Truly positive** | $c_{TP}$ (often 0 or a small cost) | $c_{FN}$ (missed case, usually large) |
| **Truly negative** | $c_{FP}$ (false alarm, usually small) | $c_{TN}$ (often 0) |

**Three ways to use it.**

1. **Move the threshold.** Train a probability model as usual, calibrate it, then act when the probability passes the cost-derived threshold ([[thresholds]]).
2. **Reweight the training data.** Give expensive mistakes more weight in the loss, so the model works harder on them.
3. **Build costs into the algorithm**, as in decision trees that choose splits by cost.

**Where you meet it.** Fraud detection, medical screening, credit approval, quality control, security, and any alert system.

**What it is not.** It is not the same as [[imbalance|handling imbalance]], though both change how you train. Resampling to fix imbalance changes the model's idea of how common classes are, which changes its probabilities; costs change the decision.

**How to think about it.** This is [[utility|utility theory]], the old idea that good decisions weigh outcomes by how much they matter, applied to a classifier. The model supplies probabilities; the cost matrix supplies values; the decision is whichever action has the lowest expected cost. And it shows why "which model is best?" has no answer without saying what the mistakes cost. It sits at the centre of deciding when to automate: an AI mistake that is cheap and reversible can be left alone; one that is costly needs a person.

?? What are the three common ways of making a classifier cost-sensitive?
- Delete data, add data, change the model.
- *Move the decision threshold, reweight the training examples, or build costs into the algorithm.
- Use more features, fewer features, no features.
- Retrain every hour.
>> Each uses the cost matrix, at the decision, in the loss, or inside the learner.

## 3
**Two models, compared by cost.** 100 loan applicants, 70 good and 30 bad. Rule: approving a bad applicant costs 5 units ($c_{FN}$); rejecting a good one costs 1 unit ($c_{FP}$); correct decisions cost 0.

| | Bad approved | Good rejected | Total errors | Accuracy | Cost |
|---|---|---|---|---|---|
| Model A (default threshold) | 12 | 6 | 18 | 82% | $12 \times 5 + 6 \times 1 = 66$ |
| Model B (stricter threshold) | 4 | 20 | 24 | 76% | $4 \times 5 + 20 \times 1 = 40$ |

Model B makes *more* mistakes and is *less* accurate, yet costs 40 against 66. By the measure that matters, it is far better.

**The best threshold.** Let $p$ be the probability an applicant is bad. Approve if the expected cost of approving is lower than rejecting:

$$5p < 1 \cdot (1 - p) \;\Longrightarrow\; p < \tfrac{1}{6} \approx 0.167.$$

So reject anyone whose chance of being bad is over about 17%, not over 50%.

**Equivalent reweighting.** Multiply the weight of each bad applicant in training by 5. A model trained with these weights acts as if bad applicants were five times as common, and its 0.5 threshold on the new scale matches a 1/6 threshold on the original probabilities.

?? Why does Model B have the lower cost despite making more errors?
- It is a simpler model.
- *Its extra errors are the cheap kind (rejecting good applicants) and it makes fewer of the expensive kind.
- Cost and error are the same thing.
- Accuracy is cost.
>> Total cost weights each error by its price, so trading cheap errors for expensive ones lowers cost.

## 4
```python
from sklearn.linear_model import LogisticRegression
import numpy as np

# Method 1: weight the classes in training (bad = class 1 counts five times)
clf = LogisticRegression(class_weight={0: 1, 1: 5}, max_iter=1000).fit(X_tr, y_tr)

# Method 2: train normally, calibrate, then use the cost threshold
p = calibrated_model.predict_proba(X_val)[:, 1]
c_fn, c_fp = 5, 1
t = c_fp / (c_fp + c_fn)                       # 1/6
reject = p > t

# Evaluate with the cost matrix, not accuracy
fp = np.sum(reject & (y_val == 0)); fn = np.sum(~reject & (y_val == 1))
total_cost = c_fp * fp + c_fn * fn
```

**Choosing a method.**

| Approach | Strength | Caution |
|---|---|---|
| Threshold on calibrated probabilities | flexible: change costs without retraining | needs well-calibrated probabilities ([[calibration]]) |
| Class or sample weights | simple; works with most libraries | probabilities become distorted; recalibrate |
| MetaCost (Domingos, 1999) | relabels training examples by minimum-cost class | extra training step |
| Cost-aware loss in neural nets | one training stage | needs tuning |

**Getting the costs.** This is the hard part. Ask finance and operations: what is the average loss from a missed case? What does a review cost, and a lost customer? Costs often differ per case (a £10,000 fraud is not a £10 one), so use **example-dependent costs**: weight each row by its own amount ([[business-metrics]]).

**Evaluation.** Report total or average cost, and show how it changes if the costs are wrong: **cost curves** (Drummond and Holte, 2006) show the cost of a classifier across all possible cost ratios and base rates. If costs are uncertain, choose a threshold that is not fragile to small changes.

**Failure modes.**

- **Guessing costs wrongly** and treating them as certain.
- **Ignoring second-order effects**: too many false alarms may train staff to ignore alerts ([[feedback-loops]]).
- **Using weights and a shifted threshold together**, which double-counts the costs.
- **Ignoring fairness**: costs may fall unevenly on different groups ([[fairness]]).

?? What is a cost curve (Drummond and Holte)?
- A plot of training time.
- *A plot showing a classifier's cost across all possible cost ratios and base rates.
- A list of expensive features.
- A graph of loss against epochs.
>> It shows how a classifier performs when its cost assumptions are wrong or change.

## 5
**Foundations.** Elkan (2001) showed that, given calibrated probabilities, the best decision is a threshold set by the costs, and that resampling or reweighting classes by the cost ratio has the same effect as moving that threshold. Domingos (1999) proposed MetaCost to make any classifier cost-sensitive. The roots go back to statistical decision theory (Wald, 1950) and expected utility (von Neumann and Morgenstern, 1944) ([[utility]]).

**Deep learning.** For deep networks trained to near-zero error, plain reweighting loses much of its effect, since the model fits every training example anyway. Work on this problem, such as Byrd and Lipton (2019), found that reweighting has little influence on over-parameterised networks trained to zero training loss, unless combined with regularisation or early stopping ([[overfitting]], [[early-stopping]]).

**Costs of AI mistakes.** Deciding what to automate comes down to cost: cheap, reversible, frequent decisions suit automation; rare, costly or irreversible ones need review ([[human-in-loop]], [[value-of-information]]). Language-model systems face asymmetric costs too: a wrongly refused harmless request, against a harmful one granted. How to weigh these is as much a policy question as a technical one.

**Fairness and costs.** Different groups can bear different costs from the same error. Corbett-Davies and colleagues (2017) showed how decisions that minimise expected cost, subject to a fairness constraint, differ from unconstrained ones, and that there is a real trade-off ([[fairness]]).

Open: estimating costs well when they are uncertain or contested, and learning costs from the behaviour of decision-makers.

?? What did Elkan (2001) say about reweighting classes by the cost ratio?
- It never has any effect.
- *With calibrated probabilities, it has the same effect as moving the decision threshold to the cost-based point.
- It always improves accuracy.
- It replaces the need for a model.
>> Class weights and thresholds are two routes to the same cost-minimising decision.

@@ split-criteria
say: Gini impurity and entropy measure how mixed the classes are in a group, and a tree chooses the question that makes its resulting groups as pure as possible.
mixup: Gini and entropy are not competing rules that give very different trees. Both are measures of disorder that peak at a 50-50 mix and fall to zero for a pure group, and in practice they pick the same question most of the time.
real: Decision trees were turned into a standard method by two lines of work. Leo Breiman, Jerome Friedman, Richard Olshen and Charles Stone published the book Classification and Regression Trees in 1984, which splits using the Gini index. Ross Quinlan introduced ID3 in 1986, which splits using entropy, and followed it with C4.5. Their tree-growing methods are still the basis of modern boosted-tree systems.

## 1
Play twenty questions with a friend who is thinking of an animal. The first question "Is it bigger than a cat?" is better than "Is it called Fluffy?". The first splits the possibilities into two big, meaningful groups. The second leaves almost everything on one side.

A good question is one whose answers leave each group *less mixed up* than before. If the animals in the "yes" group are mostly mammals and those in the "no" group mostly insects, you have learned a lot.

A decision tree plays this game on data. At each step it tries many possible questions ("Is the amount above £500?") and asks of each: how clean are the groups we get? It picks the question that gives the cleanest groups. To score "clean" it needs a number for how mixed a group is. **Gini impurity** and **entropy** are the two most common.

?? What makes a question good for a decision tree?
- It has a long wording.
- *It splits the data into groups that are each mostly one class.
- It uses the most features.
- It is asked first.
>> The cleaner the resulting groups, the more the question has taught us.

## 2
Take a group of examples with class proportions $p_1, p_2, \dots, p_K$. Two measures of how mixed it is:

$$\text{Gini} = 1 - \sum_k p_k^2, \qquad \text{Entropy} = -\sum_k p_k \log_2 p_k.$$

- A **pure** group (all one class) scores 0 on both.
- A **50-50** group scores the highest: Gini 0.5 and entropy 1 bit (for two classes).

**Choosing a split.** For each candidate question, split the group into a left and a right part, and compute the **weighted** average impurity of the two parts, weighting each by its share of the examples. The **gain** is the drop in impurity from before the split to after. The tree picks the question with the biggest gain, then repeats inside each part ([[cart]]).

**Where you meet it.** Every decision tree ([[trees]]), every [[random-forests|random forest]] and every gradient-boosted tree model, the workhorses of tables in banks, insurers and online platforms.

**What they are not.** They are not measures of how good the final tree is; they only guide each split one step at a time. And they are not the same as the loss used to train a neural network, though entropy is related to [[cross-entropy]] and to [[information|information]] ([[information-gain]], [[bits]]).

**How to think about it.** Entropy is the average number of yes-or-no questions needed to find out a case's class; Gini is the chance of mislabelling a random case if you labelled it by drawing a class from the group's proportions. Both reward groups that are mostly one class. Trees are greedy: they choose the best question *now* without looking ahead.

?? What is the Gini impurity of a group that is half fraud and half not?
- 0
- 1
- *0.5
- 0.25
>> 1 − (0.5² + 0.5²) = 1 − 0.5 = 0.5.

## 3
**A node with 10 examples**: 5 fraud and 5 not.

- Gini: $1 - (0.5^2 + 0.5^2) = 0.5$
- Entropy: $-(0.5 \log_2 0.5 + 0.5 \log_2 0.5) = 1$ bit

**Question A**: splits into left (4 fraud, 1 not) and right (1 fraud, 4 not).

- Each part: proportions 0.8 and 0.2.
- Gini of each: $1 - (0.64 + 0.04) = 0.32$. Both parts are equal size, so the weighted Gini is $0.32$. **Gain** $= 0.5 - 0.32 = 0.18$.
- Entropy of each: $-(0.8 \log_2 0.8 + 0.2 \log_2 0.2) = 0.8 \times 0.322 + 0.2 \times 2.322 = 0.722$ bits. **Gain** $= 1 - 0.722 = 0.278$ bits.

**Question B**: splits into left (3 fraud, 3 not) and right (2 fraud, 2 not).

- Each part is still 50-50: Gini 0.5, entropy 1. Weighted impurity unchanged: **gain 0** by both measures. The question told us nothing.

**Choice.** A beats B under both criteria. That is typical.

**A perfect question**, left (5, 0) and right (0, 5), gives impurity 0 on both sides and the biggest possible gain: $0.5$ for Gini and $1$ bit for entropy.

**Stopping.** The tree keeps splitting until groups are pure, or until a rule stops it: a maximum depth, a minimum number of examples in a leaf, or a minimum gain.

?? Why is Question B useless?
- It has too many examples.
- *Both parts have the same 50-50 mix as before, so impurity does not fall and the gain is zero.
- It uses entropy.
- It makes pure groups.
>> A question that leaves the class mix unchanged has taught the tree nothing.

## 4
```python
import numpy as np

def gini(y):
    p = np.bincount(y) / len(y)
    return 1 - np.sum(p ** 2)

def entropy(y):
    p = np.bincount(y) / len(y)
    p = p[p > 0]
    return -np.sum(p * np.log2(p))

def best_split(x, y, impurity=gini):
    """Try every threshold on one numeric feature; return the one with the largest gain."""
    order = np.argsort(x); x, y = x[order], y[order]
    base, n = impurity(y), len(y)
    best = (0.0, None)
    for i in range(1, n):
        if x[i] == x[i - 1]:
            continue                                   # no threshold between equal values
        gain = base - (i / n) * impurity(y[:i]) - ((n - i) / n) * impurity(y[i:])
        if gain > best[0]:
            best = (gain, (x[i - 1] + x[i]) / 2)       # threshold halfway between neighbours
    return best
```

In scikit-learn: `DecisionTreeClassifier(criterion="gini")`, `"entropy"` or `"log_loss"`. For regression trees the criterion is the reduction in variance (squared error).

**How real libraries work.** Sorting each feature once and sweeping a threshold across it updates the class counts incrementally, so the cost is about $O(n \log n)$ per feature per node. LightGBM and XGBoost use **histograms**: bin each feature into at most 255 buckets, then scan the buckets (Ke and colleagues, 2017). Boosted trees use a gain based on gradients and second derivatives of the loss (Chen and Guestrin, 2016), which reduces to a variance-style gain, with a penalty for adding leaves.

**Known biases and fixes.**

| Issue | Why | Remedy |
|---|---|---|
| Favours features with many distinct values | an ID column splits perfectly | gain ratio (C4.5), min leaf size, or drop IDs ([[feature-selection]]) |
| Greedy | best split now may not give best tree | ensembles ([[random-forests]], [[boosting]]) |
| Instability | small data changes alter the top split | bagging |
| Unbalanced classes | impurity dominated by the big class | class weights ([[imbalance]], [[cost-sensitive]]) |
| Overfitting | splitting until pure memorises noise | depth limits, pruning ([[overfitting]]) |

**Gini or entropy?** Choose either. They often produce the same tree; entropy is slightly slower (a logarithm) and sometimes gives somewhat more balanced splits. Tune `max_depth` and `min_samples_leaf` instead; they matter far more.

?? Why can an ID column look like a perfect feature to a tree?
- IDs are numbers.
- *Each ID is unique, so splitting on it makes pure groups of one example, a perfect-looking gain that does not generalise.
- IDs are always correlated with fraud.
- Trees ignore IDs.
>> Fine-grained splits make groups pure by memorisation, not by finding a real pattern.

## 5
**Origins.** Gini's measure of inequality dates from 1912, and Shannon's entropy from 1948; both were brought to trees in the 1980s by Breiman and colleagues (CART, 1984, Gini) and Quinlan (ID3, 1986, entropy; C4.5, 1993, gain ratio). Information gain was the earliest idea; the CART book also covered pruning and regression trees.

**How much does the choice matter?** Raileanu and Stoffel (2004) compared the two theoretically and empirically, and found that they disagree on the best split in only a small fraction of cases, and that neither is consistently better. Practical gains come from elsewhere: ensembles, careful regularisation and good features.

**Boosting and speed.** Chen and Guestrin (2016, XGBoost) derived a split gain from a second-order approximation of the loss, so that the same machinery supports many losses. Ke and colleagues (2017, LightGBM) added histogram binning and sampling to scale to huge data. These systems keep tree-split search at the centre of the best methods for tabular data ([[boosting]]).

**Beyond one question at a time.** Oblique trees split on combinations of features, and optimal tree methods search for the best whole tree instead of splitting greedily, at higher cost, giving small, interpretable models with good accuracy on some problems. Trees with soft splits and differentiable trees blend the idea into neural networks.

**New demands.** Regulators and users want models whose decisions can be explained, and a small tree is the clearest explanation ([[explain-predictions]]). Fairness-aware splitting criteria add penalties for unequal outcomes between groups.

Open: when optimal trees are worth their cost, and how to build splits that are stable, fair and explainable at once.

?? What did Raileanu and Stoffel (2004) conclude about Gini and entropy?
- Entropy is always better.
- *They rarely disagree about the best split, and neither is consistently better.
- Gini is invalid.
- They give completely different trees.
>> The choice matters little in practice; other design choices matter more.

