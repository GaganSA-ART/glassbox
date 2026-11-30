@@ svm
say: A support vector machine draws the boundary between two classes so that the gap on either side of it is as wide as possible.
mixup: The "support vectors" are not all the data. They are the few points closest to the boundary, and they alone decide where it goes. Move any other point and nothing changes, as long as it stays on its side.
real: In 1995 Corinna Cortes and Vladimir Vapnik, at AT&T Bell Laboratories, published "Support-vector networks" in the journal Machine Learning. It introduced the soft margin, which lets the method cope with messy data where classes overlap, and reported strong results on recognising handwritten digits. Support vector machines then became one of the leading methods for classification through the late 1990s and 2000s.

## 1
Two villages sit on either side of a river, and you must build a fence between them. Many fence lines would keep the villages apart. But which is best? Most people would run it down the middle of the widest gap, so that nobody's house is close to the fence. If a new house is built slightly out of place, it is still on the correct side.

A **support vector machine** (SVM) does the same for data. Given examples of two types, it does not just find any boundary that separates them. It finds the one with the widest possible empty strip on each side, the **margin**.

A wide margin is a safety cushion. New examples that are a bit different from the old ones are still likely to land on the right side. And only the few houses nearest the fence matter for where it goes; those are the **support vectors**.

?? Why choose the boundary with the widest margin?
- It is the shortest line.
- *Fresh examples that differ a little from the training ones are still likely to fall on the correct side.
- It makes the data smaller.
- It uses fewer features.
>> A big gap on both sides tolerates noise and small differences.

## 2
A **support vector machine** is a [[classification]] method that finds the boundary between two classes with the largest margin: the distance from the boundary to the nearest training points on either side.

- The boundary is a straight line (or flat surface in more dimensions).
- The points sitting exactly on the edge of the margin are the **support vectors**. They alone fix the boundary.
- **Soft margin**: real classes overlap, so SVMs allow some points inside the margin or on the wrong side, each paying a penalty. A setting $C$ controls how heavy: large $C$ punishes mistakes hard; small $C$ prefers a wider margin with more mistakes.
- With a **kernel**, the boundary can be curved ([[kernels]]).

**Why it matters.** SVMs ran much of image and text classification before deep learning, and they are still used where data is small and margins matter. They work well on small and medium data with many features.

**What it is not.** It is not a probability model: it outputs which side of the boundary a point is on and how far, not a probability. And it is not a neural network, though it can be trained in similar ways.

**How to think about it.** An SVM turns "separate the classes" into an optimisation: maximise the width of the gap. The width is measured with a [[norms|norm]] of the weights: a smaller norm means a wider margin. Finding it is a [[convexity|convex problem]], so training always finds the single best answer. It is solved under constraints with [[lagrange|Lagrange multipliers]], which is also how the support vectors appear. Compared with [[logistic]] regression, both draw a line, but logistic regression cares about every point's probability, while an SVM cares only about the points that decide the margin. Kernels build on it ([[kernels]]).

?? What are the support vectors?
- All the training points.
- *The few points on the edge of the margin that alone determine the boundary.
- The points farthest from the boundary.
- The weights of the model.
>> Remove the other points and the boundary does not move.

## 3
**A tiny SVM by hand.** Four points in a plane.

- Class $+1$: $(2, 2)$ and $(3, 2)$.
- Class $-1$: $(0, 0)$ and $(-1, 0)$.

The nearest opposite pair is $(2,2)$ and $(0,0)$. By symmetry the boundary is the perpendicular bisector of the line joining them, and the weights point along $(1,1)$. Write $f(x) = w \cdot x + b$ with $w = (a, a)$. The margin conditions $f(2,2) = +1$ and $f(0,0) = -1$ give:

- $b = -1$ (from the origin point),
- $4a - 1 = 1$, so $a = 0.5$.

So $w = (0.5, 0.5)$, $b = -1$, and the boundary is $0.5x + 0.5y = 1$, that is $x + y = 2$.

**Checks.**

- $f(3,2) = 2.5 - 1 = 1.5 \ge 1$: correct side, outside the margin.
- $f(-1,0) = -0.5 - 1 = -1.5 \le -1$: correct side, outside the margin.

So only $(2,2)$ and $(0,0)$ are support vectors. Delete $(3,2)$ and $(-1,0)$ and the answer does not change.

**Margin width.** $\|w\| = \sqrt{0.25 + 0.25} \approx 0.707$, so the full margin is $2/\|w\| \approx 2.83$, which equals the distance from $(0,0)$ to $(2,2)$: $2\sqrt{2}$.

**Prediction.** A new point $(1.5, 1)$: $f = 0.75 + 0.5 - 1 = 0.25 > 0$, class $+1$, but it lies inside the margin, so it is not a confident call.

**The cost being minimised.** $\tfrac{1}{2}\|w\|^2 = 0.25$ here, plus $C$ times the hinge loss $\max(0, 1 - y f(x))$ of each point. If $(1.5,1)$ were labelled $-1$, its hinge loss would be $1 - (-1)(0.25) = 1.25$.

?? What is the hinge loss of a point whose label is +1 and whose score f(x) is 1.5?
- 1.5
- 0.5
- *0
- 2.5
>> The point is outside the margin on the correct side, so $\max(0, 1 - 1.5) = 0$.

## 4
```python
from sklearn.svm import SVC, LinearSVC
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import GridSearchCV

pipe = make_pipeline(StandardScaler(), SVC(kernel="rbf"))
grid = GridSearchCV(pipe, {"svc__C": [0.1, 1, 10, 100], "svc__gamma": ["scale", 0.01, 0.1]},
                    scoring="roc_auc", cv=5)
grid.fit(X, y)
svs = grid.best_estimator_[-1].support_vectors_      # the points that define the boundary
```

The prediction is

$$f(x) = \sum_{i \in \text{SV}} \alpha_i\, y_i\, K(x_i, x) + b$$

a sum over support vectors only, where $K$ is the kernel and the $\alpha_i$ come from the optimisation.

**Choices and costs.**

| Choice | Notes |
|---|---|
| Linear SVM (`LinearSVC`, `SGDClassifier(loss="hinge")`) | Fast on hundreds of thousands of rows and many features; the usual choice for text |
| Kernel SVM (`SVC`) | Training time grows between $n^2$ and $n^3$; fine to about tens of thousands of rows |
| $C$ | Bigger means fewer errors on training data and a narrower margin; tune on validation data |
| $\gamma$ (RBF width) | Bigger means wigglier boundary and overfitting ([[overfitting]]) |
| Scaling | Always scale features; the margin depends on distances ([[feature-scaling]]) |

**Probabilities.** SVMs give scores, not probabilities. Platt scaling fits a small [[sigmoid]] on top, and scikit-learn can do this at extra cost ([[calibration]]).

**Imbalance.** Use `class_weight="balanced"`, or different $C$ per class ([[imbalance]]).

**Library.** scikit-learn's `SVC` wraps LIBSVM (Chang and Lin); `LinearSVC` wraps LIBLINEAR.

**Failure modes.** Unscaled features dominating; kernel SVM on millions of rows; huge numbers of support vectors (a sign of overlap or too small a margin); trusting scores as probabilities.

?? Why must features be scaled before using an SVM?
- SVMs only accept numbers between 0 and 1 by law.
- *The margin is measured with distances, so a feature with large units would dominate the geometry.
- Scaling makes the support vectors disappear.
- To make the kernel linear.
>> Distance-based methods treat all feature units alike, so unscaled data distorts the result.

## 5
**Origins.** Vapnik and Chervonenkis developed the theory of statistical learning from the 1960s, including the idea that capacity, measured by VC dimension, controls generalisation. Boser, Guyon and Vapnik (1992) combined maximum-margin classification with kernels; Cortes and Vapnik (1995) added the soft margin. Joachims (1998) showed SVMs worked very well for text classification with thousands of word features, a result that made them a default there.

**Scaling up.** Shalev-Shwartz and colleagues (2007) introduced Pegasos, a simple stochastic method for training linear SVMs on very large data, linking SVMs to the same stochastic gradient methods used in deep learning ([[sgd]]).

**Why did deep learning overtake them?** On images, speech and text, learned representations beat hand-built features and fixed kernels, once there was enough data and compute. SVMs remain strong on small, structured data, and the margin idea lives on: Bartlett and colleagues (2017) proved margin-based bounds for neural networks, in which a larger margin relative to the size of the weights suggests better generalisation, and many networks are trained with hinge-like or margin-based losses ([[generalisation]]).

**Open questions.** How to choose kernels without trial and error; how to get reliable uncertainty from margin-based models; and whether margin explains why very large networks generalise ([[double-descent]]).

?? What did Joachims (1998) show?
- SVMs fail on text.
- *SVMs work very well for text classification, even with thousands of word features.
- SVMs only work on images.
- Text needs no features.
>> Maximum-margin classifiers cope well with many sparse features, which made them a standard for text.

@@ kernels
say: A kernel measures similarity as if the data lived in a much richer space, without ever building that space, so straight-line methods can draw curves.
mixup: A kernel is not a filter or an operating-system component, and it is not a new algorithm. It is a similarity function that you can drop into many algorithms in place of the plain dot product.
real: In 1992 Bernhard Boser, Isabelle Guyon and Vladimir Vapnik, at AT&T Bell Laboratories, showed that a maximum-margin classifier could be run in an enormous feature space without constructing it, by replacing dot products with a kernel function. Aizerman, Braverman and Rozonoer had used the same trick in 1964 in the Soviet Union. It made support vector machines far more powerful.

## 1
Imagine a pile of red and blue marbles on a table, mixed so that you cannot separate them with a single straight ruler: the reds are in the middle, the blues in a ring around them. Now toss the marbles upward so that the reds go higher than the blues. Suddenly a flat sheet of paper, held in mid-air, separates them.

By adding a new direction (height), a tangled problem became easy. That is the idea behind kernels. Lift the data into a space with extra dimensions, where a straight cut works, then bring the cut back down, where it looks like a curve.

The surprise is that you never have to do the lifting. A **kernel** is a shortcut: a recipe that gives you the similarity of two examples as it would be after lifting, directly from their original values.

?? What is the point of lifting data into extra dimensions?
- To make it smaller.
- *A problem that needs a curve in the original space can be solved with a straight cut in the lifted one.
- To hide it.
- To delete labels.
>> Straight-line methods become powerful when the data is arranged so a straight cut works.

## 2
A **kernel** $k(x, z)$ is a function that takes two examples and returns a similarity score, and that equals a dot product in some feature space: $k(x, z) = \phi(x) \cdot \phi(z)$. The map $\phi$ may be huge, even infinite-dimensional, but you never compute it.

This works because many algorithms, among them the [[svm|support vector machine]], need the data only through dot products between pairs of examples. Replace each dot product by $k(x, z)$ and the algorithm acts as if it were run in the lifted space. This is the **kernel trick**.

**Common kernels.**

- **Linear**: $k(x,z) = x \cdot z$. The plain method.
- **[[polynomial|Polynomial]]**: $(x \cdot z + c)^p$. Gives the effect of adding all products of features up to degree $p$.
- **RBF (Gaussian)**: $e^{-\gamma \|x - z\|^2}$. High for near points, near zero for far ones; the usual default.

**Why it matters.** Kernels power SVMs and [[gaussian-processes|Gaussian processes]] in science and engineering, and they give a clean way to say "similar" for non-numeric things, such as strings, graphs or molecules.

**What it is not.** It is not [[feature-eng|feature engineering]]: you do not choose the lifted features by hand. And it is not a free lunch: it needs an $n \times n$ table of similarities, which gets large.

**How to think about it.** A kernel is a [[similarity|similarity score]] between two examples, computed as if in a much bigger space. Kernels let an SVM draw curved boundaries without ever building the extra features, and let other methods do the same. Kernel theory has also turned out to explain how very wide neural networks learn, and quantum computers have been proposed as a way to compute kernels classical ones cannot ([[feature-maps]]).

?? What is the "kernel trick"?
- Hiding data in a kernel file.
- *Replacing dot products with a kernel function, so the algorithm acts as if the data were in a bigger space without building it.
- Using only the first feature.
- Deleting half the data.
>> The algorithm only needs similarities between pairs, and the kernel supplies them directly.

## 3
**Why a straight line fails: XOR.** Four points: $(0,0)$ and $(1,1)$ are class $-1$; $(0,1)$ and $(1,0)$ are class $+1$. No straight line separates them.

Add one new feature, the product $x_1 x_2$, so each point becomes $(x_1, x_2, x_1 x_2)$: $(0,0,0)$, $(1,1,1)$ for class $-1$; $(0,1,0)$, $(1,0,0)$ for class $+1$. Now the rule "$x_1 + x_2 - 2x_1x_2 > 0.5$" separates them: it gives 0, 0, 1, 1. A flat cut in 3D is a curve in the original plane.

**The shortcut, checked by hand.** For two-dimensional points, take $k(x, z) = (x \cdot z)^2$. Let $x = (1, 2)$ and $z = (3, 1)$.

- Shortcut: $x \cdot z = 3 + 2 = 5$, so $k = 25$.
- Explicit lift $\phi(x) = (x_1^2,\; \sqrt{2}\,x_1 x_2,\; x_2^2)$: $\phi(x) = (1,\; 2\sqrt{2},\; 4)$ and $\phi(z) = (9,\; 3\sqrt{2},\; 1)$.
- Dot product: $1 \cdot 9 + 2\sqrt{2} \cdot 3\sqrt{2} + 4 \cdot 1 = 9 + 12 + 4 = 25$. The same.

Same answer, but the shortcut costs one dot product, while the lift needs a new set of features. With 1,000 original features and degree 2, the lift has about 500,000 features, but the kernel still needs only 1,000 multiplications. Degree 5 would need trillions of features.

**RBF by hand.** With $\gamma = 0.5$ and the same two points, $\|x - z\|^2 = 4 + 1 = 5$, so $k = e^{-2.5} \approx 0.082$. Identical points give $e^0 = 1$. So the value is a similarity between 0 and 1.

?? In the example, why is the kernel shortcut cheaper than the explicit lift?
- It gives a different answer.
- *It computes the lifted dot product from the original values, without building the lifted features.
- It skips the data.
- It uses fewer examples.
>> One dot product in the original space gives the same number as a dot product in the lifted space.

## 4
```python
import numpy as np
from sklearn.metrics.pairwise import rbf_kernel
from sklearn.svm import SVC
from sklearn.kernel_approximation import Nystroem
from sklearn.linear_model import SGDClassifier
from sklearn.pipeline import make_pipeline

K = rbf_kernel(Xtrain, Xtrain, gamma=0.5)             # the n x n Gram matrix
svm = SVC(kernel="precomputed").fit(K, ytrain)
pred = svm.predict(rbf_kernel(Xtest, Xtrain, gamma=0.5))

# Scale up: approximate the kernel with a few hundred random landmarks
approx = make_pipeline(Nystroem(gamma=0.5, n_components=500, random_state=0),
                       SGDClassifier(loss="hinge"))
```

**What makes a valid kernel.** The Gram matrix $K_{ij} = k(x_i, x_j)$ must be symmetric and positive semi-definite for any set of points (Mercer's condition). Sums and products of valid kernels are valid, so kernels can be combined.

**Costs.** The Gram matrix has $n^2$ entries: 100,000 examples means $10^{10}$ numbers, around 80 GB in double precision. Remedies:

- **Nyström** approximation: use a few hundred landmark points.
- **Random Fourier features** (Rahimi and Recht, 2007): approximate the RBF kernel with random cosine features, then use a fast linear method.
- **Sparse solutions**: SVMs keep only support vectors.

**Choosing the kernel and its width.**

| Kernel | Good for | Warning |
|---|---|---|
| Linear | High-dimensional sparse data (text) | Cannot curve |
| RBF | General-purpose smooth boundaries | Width $\gamma$ must be tuned; unscaled features ruin it |
| Polynomial | Known interactions of low order | Large values; unstable at high degree |
| String, graph, tree kernels | Structured objects | Slow, specialised |

**Other users of kernels.** Kernel ridge regression, Gaussian processes ([[gaussian-processes]]), kernel PCA, kernel two-sample tests.

**Failure modes.** A $\gamma$ too large makes every point similar only to itself and the model memorises ([[overfitting]]); too small, and everything looks alike and it underfits.

?? What does the RBF kernel value approach as two points get very far apart?
- 1
- *0
- Infinity
- Negative values
>> $e^{-\gamma d^2}$ shrinks towards zero as the distance $d$ grows.

## 5
**Theory.** Schölkopf and Smola's "Learning with Kernels" (2002) is the standard account of kernel methods, covering reproducing kernel Hilbert spaces, the representer theorem (the best function can be written using only the training points), and kernels for structured data.

**Scale.** Rahimi and Recht (2007) showed that random features can approximate shift-invariant kernels, making kernel methods run on large data.

**Kernels and deep learning.** Jacot, Gabriel and Hongler (2018) showed that as a network becomes infinitely wide, training by gradient descent behaves like a kernel method with a fixed "neural tangent kernel", giving a mathematical handle on training. Belkin and colleagues (2018) argued that understanding kernel learning, which also fits training data perfectly yet generalises, is a step towards understanding deep networks. Tsai and colleagues (2019) re-read the attention in transformers as a kernel, and linear-cost attention variants later approximated that kernel with random features ([[attention]], [[double-descent]]).

**Quantum.** Havlíček and colleagues (2019) proposed computing kernels with feature maps on a quantum processor, which might be hard to compute classically; whether this gives useful advantage on real data is unresolved ([[feature-maps]], [[qml]]).

Open: learning the kernel from data efficiently, making kernel methods work at the scale of modern datasets, and understanding when kernels explain what neural networks do and when they do not.

?? What did Jacot, Gabriel and Hongler (2018) show?
- Networks cannot be trained.
- *Infinitely wide networks trained by gradient descent behave like a kernel method with a fixed kernel.
- Kernels are always worse than networks.
- Wide networks cannot generalise.
>> It connected deep learning to kernel theory in the limit of large width.

@@ pca
say: Principal component analysis finds the few directions along which data varies most and describes every example by its position along them.
mixup: PCA picks directions of greatest variation, not directions most useful for your prediction. The biggest spread may be noise or the feature with the largest units, and a small direction may hold the signal you care about.
real: In 2008 John Novembre and colleagues published "Genes mirror geography within Europe" in the journal Nature. They applied PCA to the genetic variation of about 1,400 Europeans. When the people were plotted by their first two components, the picture looked like a map of Europe, with people from nearby places lying next to one another. A pair of numbers distilled from huge genetic data had recovered geography.

## 1
Stand a pencil on a table and shine a torch to cast its shadow on the wall. Turn the pencil end-on and the shadow is a dot. Turn it sideways and the shadow is a long line. From the long line you can tell the pencil's length. From the dot, you cannot.

**Principal component analysis** (PCA) searches for the best way to cast the shadow of your data. Your data may have a hundred features, a shape in a hundred-dimensional room. PCA turns the shape until its shadow is as spread out as possible, then keeps the first few shadows, perhaps two or three. Most of what mattered about the shape is still visible, in far fewer numbers.

It works because features are rarely independent. Height and weight rise together; so do income and spending. PCA notices these joint patterns and describes them with fewer, cleverly chosen numbers.

?? Why is the spread-out shadow more useful than the dot-like one?
- It is darker.
- *More spread means more of the differences between examples are preserved.
- It uses less light.
- It has fewer pixels.
>> Where the data varies most is where the information about differences lives.

## 2
**Principal component analysis** finds new axes for the data, called **principal components**, with three properties:

- The first points along the direction of greatest variance.
- Each next one points along the greatest remaining variance, at right angles to the earlier ones ([[orthogonality]]).
- Together they describe the data as fully as the original features did; keeping only the first $k$ gives the best $k$-dimensional straight-line summary.

Each example is then described by its coordinates along these axes, called **scores**. The share of variance each axis holds is its **explained variance**.

**Why it matters.** PCA compresses data, cleans noise (the small components are often noise), makes high-dimensional data plottable, and removes the correlation between features. It is among the first things to try on a new table.

**What it is not.** It is not [[feature-selection]]: components mix all the original features, so they are harder to name. It is not a classifier and it ignores labels. And it is linear: curved structure needs other methods ([[dim-reduction]]).

**How to think about it.** PCA is [[projection]] onto the few directions that keep the most variation. The directions come from the covariance matrix, which records how features vary together ([[correlation]]); they are its eigenvectors ([[eigen]]), and in practice PCA is computed with the [[svd|singular value decomposition]] of the centred data. Features must be on a common scale first, or PCA just picks whichever feature has the biggest units ([[feature-scaling]]). It is one answer to the [[curse-dim|curse of dimensionality]], and it leads to the nonlinear maps in [[dim-reduction]].

?? Why scale features before PCA?
- To make them integers.
- *Otherwise the feature with the biggest units dominates the variance and therefore the first component.
- To remove the mean.
- Scaling is not allowed.
>> PCA chases variance, which depends on units.

## 3
**PCA by hand on four points.** Centred points: $(3,2)$, $(-3,-2)$, $(1,2)$, $(-1,-2)$. The mean is already $(0,0)$.

**Covariance matrix** (divide by $n-1 = 3$):

- Variance of $x$: $(9+9+1+1)/3 = 6.67$.
- Variance of $y$: $(4+4+4+4)/3 = 5.33$.
- Covariance: $(6+6+2+2)/3 = 5.33$.

$$C = \begin{pmatrix} 6.67 & 5.33 \\ 5.33 & 5.33 \end{pmatrix}$$

**Eigenvalues** (the variance along each principal axis). The trace is 12 and the determinant is $6.67 \times 5.33 - 5.33^2 = 7.11$, so

$$\lambda = 6 \pm \sqrt{36 - 7.11} = 6 \pm 5.375 \;\Rightarrow\; \lambda_1 = 11.375,\; \lambda_2 = 0.625.$$

The first component holds $11.375 / 12 \approx 94.8\%$ of the variance.

**Direction.** The eigenvector for $\lambda_1$ is about $(0.750, 0.662)$.

**Scores on the first component** (dot product with that direction):

| Point | Score |
|---|---|
| $(3, 2)$ | $3(0.750) + 2(0.662) = 3.57$ |
| $(-3, -2)$ | $-3.57$ |
| $(1, 2)$ | $0.750 + 1.324 = 2.07$ |
| $(-1, -2)$ | $-2.07$ |

The variance of these four scores is $(3.57^2 \times 2 + 2.07^2 \times 2)/3 = 11.375$, matching $\lambda_1$. Four two-number points have become four one-number points, keeping 95% of the variation.

**How many components?** Keep enough to reach a target such as 90% or 95% explained variance, or look for the "elbow" in a plot of eigenvalues.

?? In the example, what share of the variance does the first component hold?
- 50%
- *About 95%
- About 5%
- 100%
>> $11.375 / (11.375 + 0.625) \approx 0.948$.

## 4
```python
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
import numpy as np

pca = make_pipeline(StandardScaler(), PCA(n_components=0.95))   # keep 95% of variance
Z = pca.fit_transform(X)                                         # scores
p = pca[-1]
print(p.n_components_, p.explained_variance_ratio_.cumsum()[-1])
Xhat = pca.inverse_transform(Z)                                  # reconstruction
err = np.mean((pca[0].transform(X) - p.inverse_transform(Z))**2) # reconstruction error

# What the library does: centre, then SVD
Xc = Xs - Xs.mean(0)
U, S, Vt = np.linalg.svd(Xc, full_matrices=False)
explained_var = S**2 / (len(Xc) - 1)       # eigenvalues; rows of Vt are the components
```

**Practical points.**

- **Centre always**; **scale** unless the units are meaningful and comparable.
- **Fit on training data only**, then apply the same transform to test data, or you leak information ([[leakage]]).
- **Large data**: randomised SVD (`svd_solver="randomized"`) and `IncrementalPCA` for data that does not fit in memory.
- **Use it for**: speeding up models, removing collinearity, denoising, visualisation, and as a first step before t-SNE or UMAP ([[dim-reduction]]).
- **Variants**: Kernel PCA for curved structure; Sparse PCA for readable components; variants that resist the pull of outliers ([[outliers]]).

**Reading components.** Look at the loadings, the weights of each original feature in a component. A first component with all-positive loadings often means "overall size".

**Failure modes.**

- **Variance is not relevance**: the best direction for classification may be a low-variance one. Check on the downstream task, or use supervised methods.
- **Outliers** can tilt a component.
- **Interpreting signs**: components are unique only up to sign.
- **Mixed data types**: PCA on one-hot columns is awkward.

?? Why should PCA be fitted on training data only?
- Test data has no features.
- *Fitting on all data lets information from the test set shape the transform, which leaks into evaluation.
- It would run too slowly.
- PCA cannot handle more than one dataset.
>> Everything learned from data, including the components, belongs to the training stage.

## 5
**History.** Pearson (1901) described fitting lines and planes of closest fit to points, and Hotelling (1933) developed PCA as a method for analysing variance. Turk and Pentland (1991) used it for "eigenfaces", a landmark in face recognition.

**In science.** Novembre and colleagues (2008) showed PCA recovering geography from genetic data; later work in population genetics noted how easily PC plots can be over-read. Elhaik (2022) argued that PCA results depend heavily on the choices made and should not be read as proof of ancestry, a claim other geneticists have disputed. PCA is used across genomics, climate science and finance to find the dominant modes of variation.

**Inside neural networks.** Researchers use PCA to find the main directions in a model's internal activations and to study how representations change across layers and training ([[interpretability]], [[representation]]). Directions found this way can be used to steer behaviour ([[steering]]). Linear autoencoders trained to minimise reconstruction error learn the same subspace as PCA ([[autoencoders]]).

**Theory.** Random matrix theory explains how many components of a noisy, high-dimensional dataset come from signal and how many from chance; it gives sharp thresholds for when small real components can be recovered at all.

Open: finding low-dimensional structure that is not linear, doing so stably with outliers and missing data, and interpreting the directions that models learn.

?? What do linear autoencoders trained to reconstruct their input learn?
- Random directions.
- *The same subspace as PCA.
- Nothing useful.
- A curved surface.
>> Minimising reconstruction error with a linear network selects the principal subspace.

@@ dim-reduction
say: Dimensionality reduction squeezes many features into two or three you can plot, trying to keep similar examples near each other.
mixup: A two-dimensional map of high-dimensional data is a useful picture, not a measurement. The sizes of clusters and the distances between them on a t-SNE or UMAP plot often mean nothing, and different settings can give different pictures from the same data.
real: Laurens van der Maaten and Geoffrey Hinton published t-SNE in the Journal of Machine Learning Research in 2008. They showed it on handwritten digits, where it separated the ten digits into clear groups on a flat page. In 2018 Leland McInnes, John Healy and James Melville introduced UMAP, a faster method that is now the other standard choice. Both are widely used to look at embeddings, genes and images.

## 1
You have a list of a thousand songs, each described by two hundred numbers: tempo, loudness, a whole range of sound measures. You would love to see them, to find which songs cluster together. But nobody can see two hundred dimensions.

So you ask for a map. A flat sheet, like a map of the Earth, where each song becomes a dot, and songs that sound alike are placed close together. A map of the Earth cannot be perfect: flattening a globe always stretches something. But a good flat map still lets you see countries and neighbours.

**Dimensionality reduction** methods draw such maps for data. They squeeze many features into two or three, trying to keep neighbours as neighbours. Then you can look at the map, spot clusters and odd ones out, and ask why.

?? Why can a flat map of the Earth never be perfect?
- Maps are drawn badly.
- *Flattening a curved surface must stretch or squash something.
- Land moves.
- The Earth is flat.
>> The same is true of squeezing high-dimensional data into two dimensions: something has to give.

## 2
**Dimensionality reduction** maps data from many features to a few, either to compress it for later use or to visualise it. Two families:

- **Linear**: [[pca|PCA]] finds the best flat summary. It keeps the big picture (which groups are far apart) and is fast, predictable and invertible.
- **Non-linear "neighbour" maps**: **t-SNE** and **UMAP** bend the space so that points that are neighbours in the original data stay neighbours on the map. They show clusters that PCA squashes together.

**Why it matters.** Maps of embeddings help teams see clusters in customers, documents or images, check whether a model separates classes, and find mislabelled or odd examples.

**What it is not.** It is not clustering: the map does not tell you what the groups are, and apparent gaps may be artefacts. It is not a faithful ruler: on t-SNE plots, distances between clusters and the sizes of clusters are not reliable. And it is not the same as feature selection.

**How to think about it.** Real data usually varies along only a few directions, so a good map is possible: it is a way round the [[curse-dim|curse of dimensionality]], finding the few dimensions that matter. PCA is the simplest such tool; t-SNE and UMAP bend where PCA cannot. A map is a hypothesis generator, so test what you see with the original data ([[clustering]], [[eda]]). Maps of what a model has learned, such as its [[embedding|embeddings]], also help people inspect AI ([[interpretability]]).

?? What do t-SNE and UMAP try to preserve?
- The exact distances between all points.
- *Which points are neighbours of which.
- The order of the rows.
- The number of features.
>> They place near neighbours close together, at the cost of distorting larger distances.

## 3
**How t-SNE works, on three points.** Three points on a line: A at 0, B at 1, C at 3.

**Step 1: neighbour probabilities in the original space.** From A's point of view, the chance that B is its neighbour is proportional to a bell curve of the distance, $e^{-d^2/2}$ (with width 1):

- B: $e^{-0.5} = 0.607$.
- C: $e^{-4.5} = 0.011$.

Normalise: $p_B = 0.607 / 0.618 \approx 0.982$ and $p_C \approx 0.018$. A thinks B is almost surely its neighbour.

**Step 2: the same in the map.** Suppose the map also places A, B, C at 0, 1, 3. In the map t-SNE uses a heavier-tailed curve, $1/(1 + d^2)$:

- B: $1/2 = 0.5$.
- C: $1/10 = 0.1$.

Normalise: $q_B = 0.833$, $q_C = 0.167$.

**Step 3: the mismatch.** t-SNE measures $\sum p \ln (p/q)$ (KL divergence, [[kl-divergence]]): $0.982 \ln(0.982/0.833) + 0.018 \ln(0.018/0.167) \approx 0.161 + (-0.040) = 0.121$ here. It then moves the map points by gradient descent to shrink this mismatch, over all points at once ([[gradient-descent]]).

**Why the heavy tail?** It lets moderately far points sit farther apart in the map, which stops everything crowding in the middle and separates clusters.

**Perplexity.** The width of the bell curve is set for each point so that it has about a chosen number of effective neighbours, the *perplexity*, typically 5 to 50.

?? In this example, how likely does point A consider B to be its neighbour in the original space?
- 0.018
- 0.5
- *About 0.98
- 0.01
>> $e^{-0.5} / (e^{-0.5} + e^{-4.5}) \approx 0.982$.

## 4
```python
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
import umap                                   # pip install umap-learn

Z50 = PCA(n_components=50, random_state=0).fit_transform(X)    # denoise and speed up first
tsne = TSNE(n_components=2, perplexity=30, init="pca", learning_rate="auto", random_state=0)
Y_tsne = tsne.fit_transform(Z50)
Y_umap = umap.UMAP(n_neighbors=15, min_dist=0.1, random_state=0).fit_transform(Z50)
```

**What to know.**

| | PCA | t-SNE | UMAP |
|---|---|---|---|
| Kind | Linear | Non-linear | Non-linear |
| Global layout (far-away clusters) | Faithful | Often not | Better than t-SNE, still not reliable |
| Local neighbours | Weak | Strong | Strong |
| Speed on 1 million points | Seconds | Slow; use FIt-SNE or openTSNE | Minutes |
| New points | Easy | No simple way | Possible with a fitted model |
| Randomness | None | Different runs differ | Different runs differ |

**Settings.**

- **t-SNE perplexity** (about 5 to 50): low shows tiny clusters; high shows broader structure. Try several.
- **UMAP** `n_neighbors` (local versus global) and `min_dist` (how tightly points pack).
- **Initialise from PCA** to keep global layout steadier (Kobak and Linderman, 2021).

**Reading a map safely.**

- Do not trust cluster size, distances between clusters, or the shape of a cluster.
- Run several seeds and settings; only trust what appears each time.
- Colour by a known label, or by a feature, to check what a pattern means.
- Check with a number: the fraction of each point's true neighbours that stay neighbours on the map ("trustworthiness").

**Use for modelling.** Do not feed t-SNE coordinates to a model as features. Use PCA, or train a proper embedding ([[embedding]]).

**Failure modes.** "Discovering" clusters that only exist because of perplexity; ignoring that a map shows only 2 of many dimensions of structure.

?? Why run t-SNE or UMAP with several settings and seeds?
- To make plots larger.
- *Patterns that change with settings may be artefacts; only features that appear each time deserve trust.
- Because each run uses different data.
- To raise accuracy.
>> The pictures depend on settings and randomness, so stable features are the ones worth believing.

## 5
**Methods.** van der Maaten and Hinton (2008) introduced t-SNE; McInnes, Healy and Melville (2018) introduced UMAP, based on ideas from topology; Linderman and colleagues (2019) made t-SNE fast enough for millions of points.

**Reading the pictures.** Wattenberg, Viégas and Johnson (2016) showed with interactive examples how t-SNE plots mislead: cluster sizes and distances can be meaningless, and "clusters" can appear from random noise at the wrong settings. Kobak and Linderman (2021) showed that much of the difference in global structure between t-SNE and UMAP comes from how they are initialised, not from the methods themselves; with the same PCA start they preserve similar structure. Chari and Pachter (2023) argued that popular maps in single-cell biology distort the data so much that they can mislead about biology, and called for care.

**Tools for AI.** Embedding maps are standard for inspecting learned representations: the TensorFlow Embedding Projector (Smilkov and colleagues, 2016) and later tools let people explore the embeddings of words, images and documents interactively. Interactive maps of model internals help people inspect what AI has learned ([[interpretability]], [[sparse-autoencoders]]).

**Theory.** The result that high-dimensional data lie near low-dimensional shapes motivates the whole field, but guarantees for t-SNE-style methods are limited to special cases such as well-separated clusters.

Open: maps with honest uncertainty and measurable distortion, methods that preserve both local and global structure, and ways to tell real structure from artefacts.

?? What did Kobak and Linderman (2021) find about t-SNE and UMAP?
- UMAP is always better.
- *Much of the difference in global structure comes from initialisation; with the same PCA start, they preserve similar structure.
- t-SNE cannot be run twice.
- Neither shows any structure.
>> Starting positions explain a lot of what had been blamed on the algorithms.

@@ gmm
say: A mixture model describes data as a blend of a few bell curves, and works out how likely it is that each point came from each curve.
mixup: A mixture model does not say a point belongs to just one group. It gives each point a share in every group, and the groups themselves are guessed from the data, not provided. It is a soft version of k-means.
real: In 1894 the statistician Karl Pearson analysed measurements of about a thousand crabs that the biologist Walter Weldon had collected from the Bay of Naples. The ratio of forehead width to body length did not follow a single bell curve. Pearson fitted a blend of two bell curves instead, suspecting two kinds of crab. It is one of the earliest uses of a mixture model.

## 1
You measure the heights of everyone at a school and plot them. You expect one hill. But you see two humps: a lower one and a higher one. Why? The school has young children and teenagers, two groups blended in the same picture.

Nobody wrote "child" or "teen" on the list. You only see the heights. But the shape of the picture hints that there are two groups, each with its own typical height and spread.

A **mixture model** captures this idea. It says the data is a blend of a few bell curves, one for each hidden group. For a given person, it can tell you: "70% likely from the tall group, 30% from the short". It finds the groups from the shape of the data alone.

?? What does the two-humped height picture suggest?
- That the measuring tape is broken.
- *That the data is a blend of two groups, each with its own typical value.
- That heights are random.
- That one person is very tall.
>> Several humps hint at several hidden groups mixed together.

## 2
A **Gaussian mixture model** (GMM) says each data point came from one of $K$ hidden groups, each described by a [[gaussian|normal distribution]] with its own centre and spread, and groups have different sizes:

$$p(x) = \sum_{k=1}^{K} \pi_k\, \mathcal{N}(x \mid \mu_k, \Sigma_k)$$

- $\pi_k$: the share of data in group $k$ (they sum to 1).
- $\mu_k$: its centre; $\Sigma_k$: its spread and shape.

**Soft assignment.** For any point, Bayes' rule gives the **responsibility** of each group: the probability that the point came from it ([[bayes]]).

**How it is fitted.** You do not know which point belongs to which group, so you alternate: guess the memberships, update the groups, repeat. This is the EM algorithm ([[em]]), and it climbs the likelihood ([[mle]]).

**Why it matters.** Mixture models segment customers, model speech sounds and describe any data made of several groups. They also model "what normal looks like" so that points with very low probability stand out ([[anomaly]]).

**What it is not.** It is not a classifier with labels (it is [[unsupervised]]), and the bell curves are an assumption: real groups may not be bell-shaped.

**How to think about it.** A mixture model is a soft [[k-means]]. k-means gives each point to its nearest centre outright; a mixture model gives each point partial membership in every group, and also learns each group's size and shape. Both fit data with [[clustering|clusters]]. It is fitted by [[mle|maximum likelihood]], and the algorithm that does it, [[em|expectation-maximisation]], is the later idea this builds toward.

?? How does a mixture model differ from k-means?
- It uses no centres.
- *It gives each point a partial membership in every group and learns each group's size and shape.
- It needs labels.
- It always finds exactly two groups.
>> Soft assignment and flexible shapes are the main differences.

## 3
**One point, two groups.** Two groups of heights (in decimetres, for neat numbers): group A with centre 2 and spread 1, share 0.6; group B with centre 5 and spread 1.5, share 0.4. A point $x = 4$ arrives.

**Density under each group** (normal curve):

- A: $\dfrac{1}{1 \cdot \sqrt{2\pi}}\, e^{-(4-2)^2/2} = 0.399 \times 0.135 = 0.0540$.
- B: $\dfrac{1}{1.5\sqrt{2\pi}}\, e^{-(4-5)^2/(2 \times 2.25)} = 0.266 \times 0.801 = 0.2130$.

**Weight by the shares.**

- A: $0.6 \times 0.0540 = 0.0324$.
- B: $0.4 \times 0.2130 = 0.0852$.

**Responsibilities**: divide each by the total $0.1176$:

$$r_A = 0.0324 / 0.1176 \approx 0.276, \qquad r_B \approx 0.724.$$

So $x = 4$ is 72% likely to come from B. This is the "E step" (expectation).

**Updating a centre, the "M step".** The new centre of A is the average of the points weighted by their responsibilities for A. If three points $1, 4, 6$ have $r_A = 0.9, 0.28, 0.02$:

$$\mu_A = \frac{0.9(1) + 0.28(4) + 0.02(6)}{0.9 + 0.28 + 0.02} = \frac{2.14}{1.2} \approx 1.78.$$

Points that clearly belong to A pull its centre most. Repeat both steps until nothing changes.

**How many groups?** Fit $K = 1, 2, 3, \dots$ and compare the Bayesian information criterion, $\text{BIC} = p \ln n - 2 \ln L$ (with $p$ parameters and $n$ points), which rewards fit and penalises extra parameters. Choose the lowest.

?? In the example, why does point x = 4 get a larger responsibility for group B?
- Because B has a larger share.
- *Its weighted density under B is higher: it is closer to B's centre and B is wider.
- Because B comes first.
- It does not.
>> 0.0852 against 0.0324 after weighting by shares, so B is more than twice as likely.

## 4
```python
from sklearn.mixture import GaussianMixture
import numpy as np

best = None
for k in range(1, 8):
    gm = GaussianMixture(n_components=k, covariance_type="full", n_init=5, random_state=0).fit(X)
    bic = gm.bic(X)                                   # lower is better
    if best is None or bic < best[0]:
        best = (bic, k, gm)
bic, k, gm = best
resp = gm.predict_proba(X)                            # soft memberships, one column per group
logp = gm.score_samples(X)                            # log density: low means unusual
```

**Covariance choices** (the shape of each blob):

| `covariance_type` | Shape | Parameters per group (in $d$ dims) |
|---|---|---|
| spherical | round | 1 |
| diag | axis-aligned ellipse | $d$ |
| tied | same shape for all | shared |
| full | any tilted ellipse | $d(d+1)/2$ |

**Practical points.**

- **Initialise well**: k-means starts, and several restarts (`n_init`), because EM finds local optima ([[k-means]]).
- **Scale features** first ([[feature-scaling]]).
- **Collapse**: a component centred on a single point has a variance tending to zero and an infinite likelihood. Add a small regularisation (`reg_covar`).
- **Choose $K$** with BIC, a held-out likelihood, or domain knowledge; and check stability across seeds.
- **High dimensions**: full covariances need many parameters and many points; use diagonal ones, or reduce dimensions first ([[pca]]).

**Where used.**

- **Customer segments** with soft membership.
- **Anomaly detection**: flag points with very low log-density ([[anomaly]]).
- **Speech**: Reynolds and Rose (1995) used GMMs to recognise speakers from the sound of their voice.
- **Image backgrounds** and colour modelling.

**Failure modes.** Non-bell-shaped groups get split into several components; too many components memorise noise; groups of very different sizes confuse initialisation.

?? Why fit a mixture model with several random restarts?
- Each restart uses different data.
- *EM can get stuck in poor local solutions, so you keep the best of several.
- The first run is always wrong.
- It lowers the number of groups.
>> The result depends on the starting guess, so restarts guard against bad ones.

## 5
**History.** Pearson (1894) fitted a two-component mixture by hand-computed moments. Dempster, Laird and Rubin (1977) described the EM algorithm in general form, making mixture fitting routine ([[em]]).

**Speech.** Mixture models of sound features, combined with hidden Markov models ([[hmm]]), were the standard speech recognisers until Hinton and colleagues (2012) showed deep neural networks gave much better acoustic models.

**Extensions.** Bishop's textbook (2006) describes Bayesian versions that infer the number of components, and Dirichlet-process mixtures let the number grow with the data. Bishop (1994) proposed mixture density networks, where a neural network outputs the parameters of a mixture, so it can predict multi-valued answers. Jacobs and colleagues (1991) proposed "mixtures of experts", where a gate chooses among specialist models; the idea reappears in modern large language models as mixture-of-experts layers ([[moe]]).

**Theory.** Fitting a mixture is a hard problem in general. Dasgupta (1999) gave the first proofs that, if the bell curves are far enough apart, they can be learned efficiently from data, and later work narrowed the separation required.

**Today.** Mixtures sit under the surface of modern models: variational autoencoders with mixture priors ([[vae]]), clustering of embeddings, and generative models whose outputs are blends.

Open: reliably choosing how many groups, fitting mixtures in very high dimensions, and mixtures for data that is not bell-shaped.

?? What did Dempster, Laird and Rubin (1977) contribute?
- The first mixture model.
- *The EM algorithm in general form, which made fitting mixture models routine.
- The k-means algorithm.
- The BIC.
>> EM alternates guessing memberships and updating groups, and works for many models with hidden variables.

@@ anomaly
say: Anomaly detection learns what normal looks like, so that the rare and strange stands out, from fraud to failing machines.
mixup: An anomaly is not the same as a mistake or a fraud. It is only something unusual. Many unusual things are harmless, and a clever criminal tries to look normal. A flag is a reason to look, not a verdict.
real: In 2008 Fei Tony Liu, Kai Ming Ting and Zhi-Hua Zhou published "Isolation Forest" at the IEEE International Conference on Data Mining. Instead of describing normal data, it isolates each point with random cuts. Odd points are few and different, so they are cut off after only a few splits. The method is now in scikit-learn and is widely used for finding fraud, faults and intrusions.

## 1
A teacher knows her class. One morning a child walks in wearing a winter coat in the middle of summer. Nobody told her to look for that. She noticed because she has seen hundreds of ordinary mornings and her mind has built a picture of "normal".

**Anomaly detection** teaches a computer to do the same. It studies lots of ordinary examples: normal card payments, a healthy machine's vibrations, usual network traffic. Then, for each new case, it asks: how unlike normal is this?

You never have to describe every kind of strangeness in advance. You only need to show it plenty of normal, and the odd ones stand out by themselves. That matters because the next fraud or fault may look like nothing you have seen before.

?? Why is it useful to learn what is normal rather than list every kind of fault?
- Normal is always easy to define.
- *New kinds of problems you have never seen can still stand out as unlike normal.
- Faults do not exist.
- It needs no data.
>> Whatever is far from normal gets flagged, even when it is a new kind of strange.

## 2
**Anomaly detection** finds cases that differ strongly from the rest. Kinds of anomaly:

- **Point**: a single value is odd (a payment of 10,000 on a card that spends 50).
- **Contextual**: odd only in context (heating on in July; a big payment at 3 a.m.).
- **Collective**: each point looks fine but the pattern is odd (many small payments in a row).

**Families of method.**

- **Statistical**: fit a [[gaussian|normal distribution]] and flag points far out in its tails.
- **Distance and density**: points far from all neighbours, or in sparse regions ([[neighbours]]).
- **Cluster-based**: points far from every cluster centre ([[clustering]], [[gmm]]).
- **Isolation**: points that random cuts separate quickly.
- **Reconstruction**: a model trained on normal data rebuilds it well, but rebuilds odd data badly ([[autoencoders]]).

**Why it matters.** Card fraud alerts, network intrusion detection and factory sensors all flag the unusual. It is the main tool when examples of the bad thing are few or unknown.

**What it is not.** It is not ordinary [[classification]], which needs plenty of labelled examples of each class. And it is not guaranteed to find what you care about: it finds the unusual, which is not the same as the harmful.

**How to think about it.** Anomaly detection turns spotting [[outliers]] into a model that runs on its own. It rests on a basic idea: points that sit far from every [[clustering|cluster]] are candidates. And because anomalies are rare by definition, the usual accuracy measures mislead ([[imbalance]]): a detector that says "normal" every time is 99.9% accurate and useless. It is one of the ways [[monitoring]] flags unusual traffic or answers.

?? A detector that always says "normal" is 99.9% accurate when anomalies are 0.1% of cases. What does this show?
- It is an excellent detector.
- *Accuracy is a misleading measure when the cases you care about are rare.
- Anomalies cannot exist.
- The data is too small.
>> Rare events make plain accuracy meaningless, so other measures are needed.

## 3
**Simplest detector: how many standard deviations away?** A card's payments average 60, with a standard deviation of 20. A payment of 480:

$$z = \frac{480 - 60}{20} = 21$$

That is 21 standard deviations out: extremely unusual. (Real payment amounts are skewed, so people usually apply the logarithm first.)

**The rarity trap.** Fraud is 0.1% of payments. A detector catches 99% of fraud and wrongly flags 1% of normal payments. Out of 100,000 payments:

- Frauds: 100; caught: 99.
- Normal: 99,900; wrongly flagged: 999.
- Total flagged: 1,098. Of these, only 99 are real.

$$\text{precision} = 99 / 1098 \approx 9\%$$

So 91% of alerts are false, even with a very good detector. Investigators drown, which is why alert budgets and precision matter ([[precision-recall]], [[bayes]]).

**Isolation by random cuts.** Pick a random feature and a random cut between the minimum and maximum. Keep cutting the side that contains your point. A point far from the rest is cut off after few cuts; a point in the middle of the crowd needs many. The score uses the average number of cuts $h$:

$$s = 2^{-E[h]/c(n)}, \qquad c(n) = 2(\ln(n-1) + 0.577) - \frac{2(n-1)}{n}$$

For $n = 256$, $c \approx 10.2$. A typical point needing 10 cuts scores $2^{-10/10.2} \approx 0.51$; an odd point isolated in 4 cuts scores $2^{-4/10.2} \approx 0.76$. Scores near 1 are anomalous; near 0.5, ordinary.

?? In the fraud example, why are only 9% of the flagged payments real fraud?
- The detector is broken.
- *Normal payments vastly outnumber fraud, so even a 1% false-alarm rate produces far more false alerts than true ones.
- Fraud is hard to define.
- The detector only reads the first digit.
>> 999 false alarms against 99 true ones, because there are 999 times more normal payments.

## 4
```python
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
from sklearn.svm import OneClassSVM
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

iso = make_pipeline(StandardScaler(),
                    IsolationForest(n_estimators=300, contamination=0.001, random_state=0))
iso.fit(X_normal)                                   # mostly normal data
score = -iso.score_samples(X_new)                   # higher means more anomalous
flag = score > np.quantile(score, 0.999)            # alert budget: top 0.1%

lof = LocalOutlierFactor(n_neighbors=20, novelty=True).fit(X_normal)
```

**Choosing a method.**

| Method | Strength | Weakness |
|---|---|---|
| z-score or median-based statistics | Simple, explainable | One feature at a time; assumes bell shape |
| Gaussian mixture ([[gmm]]) | Several normal modes | Needs tuning in high dimensions |
| Isolation Forest | Fast, scales, few settings | Weak for odd combinations inside dense areas |
| Local outlier factor | Handles varying density | Slow on large data |
| One-class SVM | Flexible boundary | Needs scaling and tuning |
| Autoencoder | Complex data (images, sensors) | Needs training and monitoring |

**Evaluating.** Few labels exist, so use whatever you have: a small labelled set for precision-recall and area under the precision-recall curve (not ROC alone), injected synthetic anomalies, and expert review of the top-ranked cases ([[precision-recall]], [[roc-auc]]).

**Setting the threshold.** Choose it from cost: how many alerts can analysts handle each day, and what is a missed anomaly worth? An alert budget (top 100 per day) is often easier than a score cutoff ([[thresholds]], [[cost-sensitive]]).

**Practical points.**

- **Training data is never perfectly clean**; some anomalies hide in it. Use methods tolerant of contamination, or clean first.
- **Scale and choose features** well ([[feature-eng]], [[feature-scaling]]).
- **Explain each flag**: show which features were unusual.
- **Normal changes**: seasons and growth shift it, so retrain and watch for [[drift]].

**Failure modes.** Alert fatigue; an adversary who learns to look normal; labelling every novelty as fraud.

?? Why is an "alert budget" (such as the top 100 cases a day) often a good way to set the threshold?
- It makes the model more accurate.
- *It ties the number of alerts to what analysts can actually review.
- It removes false alarms.
- It needs no scores.
>> A detector that raises more alerts than people can check is wasted.

## 5
**Surveys and ideas.** Chandola, Banerjee and Kumar (2009) surveyed anomaly detection across fields and organised it into types of anomaly and families of method. Breunig and colleagues (2000) introduced local outlier factor; Schölkopf and colleagues (2001) one-class support vector machines; Liu and colleagues (2008) isolation forest.

**Deep methods.** Ruff and colleagues (2018) introduced deep one-class classification, training a network to map normal data into a tight ball so that anything outside it is flagged. Autoencoders and generative models were also tried.

**A surprising failure.** Nalisnick and colleagues (2019) showed that some deep generative models assign higher likelihood to images of a completely different kind than the data they were trained on, such as a model trained on one image set rating house-number photos as more likely than its own training images. So "low likelihood" is not always a good test of "unusual".

**Benchmarks.** Han and colleagues (2022) compared many methods across dozens of datasets in ADBench and found that no method wins everywhere, and that even a small number of labels helps a lot.

**For language models.** Detecting out-of-distribution inputs, jailbreak attempts and unusual agent behaviour borrows the same ideas, often with embeddings ([[red-teaming]], [[monitoring]]).

Open: detecting new kinds of attack and failure, not just known ones, and doing so against opponents who adapt.

?? What did Nalisnick and colleagues (2019) show?
- Generative models never fail.
- *Some deep generative models give higher likelihood to a different kind of data than the data they were trained on, so likelihood alone can mislead.
- Images cannot be anomalies.
- Anomaly detection needs no data.
>> A model's probability for something is not always a trustworthy measure of how unusual it is.

@@ recommenders
say: A recommender predicts what someone will like from what they, and people like them, chose before.
mixup: A recommender does not know your taste. It knows patterns in clicks and ratings, and it optimises what it can measure, such as watching time. What it predicts you will click is not always what is good for you, and its choices shape what you do next.
real: In October 2006 Netflix launched the Netflix Prize: one million dollars to anyone who could improve the accuracy of its movie rating predictions by 10% over its own system, Cinematch. After nearly three years and thousands of teams, the team "BellKor's Pragmatic Chaos" won in September 2009. Netflix later said it never put the full winning blend into production, because the engineering cost was too high for the gain, and its business had moved towards streaming.

## 1
In a village shop, the owner knows you. "You liked that crime novel. Here is another by the same author. And my other customers who liked it also loved this one." She recommends from two kinds of knowledge: what you have chosen, and what people like you have chosen.

A **recommender** does this for millions of people and millions of items at once. It cannot know you personally, but it can see that you and thousands of others watched many of the same films, and that those others also loved a film you have not seen yet. So it suggests it.

Behind it is a simple idea: if two people agree in the past, they will probably agree in the future; and if two items are liked by the same people, they are probably alike.

?? What are the two kinds of knowledge a recommender uses?
- Your age and address.
- *What you chose before, and what people similar to you chose.
- The weather and the time of day only.
- The price of items.
>> Past choices, yours and others', are the main evidence of taste.

## 2
A **recommender system** predicts a score for each (user, item) pair, then shows the top few.

**Main approaches.**

- **Collaborative filtering**: use the table of who liked what. User-based: find users like you. Item-based: find items liked by the same people as an item you liked. It needs no knowledge of what the items are.
- **Content-based**: use the items' own features (genre, text, image) and match them to what you liked.
- **Matrix factorisation**: squeeze the huge user-by-item table into two small tables of numbers, one vector per user and one per item, so that a high [[vector|dot product]] means a good match. This is a [[low-rank|low-rank approximation]].
- **Hybrid and deep models**: combine all of these with context such as time and device, using [[embedding|embeddings]].

**Why it matters.** Netflix, YouTube, TikTok and Amazon decide what you see next with recommenders; they drive a large share of what people watch and buy.

**What it is not.** It is not a [[ranking]] of items by popularity, though popularity is a strong baseline. It is not search, where the user states a need.

**How to think about it.** Everything rests on [[similarity|measuring similarity]] between people or items. The classic version learns a vector for each user and item by [[gradient-descent|gradient descent]], so that the dot product predicts the rating. Real systems face four hard problems: **cold start** (new users or items with no history), **sparsity** (most of the table is empty), **feedback loops** (what you are shown shapes what you click, which shapes what is shown next, [[feedback-loops]]) and **choosing the right goal** (clicks, watch time, satisfaction).

?? What is the "cold start" problem?
- A recommender that only works in winter.
- *New users or items have no history, so there is little to base a recommendation on.
- A slow computer at start-up.
- A user who dislikes everything.
>> Without past behaviour, collaborative methods have nothing to work from.

## 3
**Similarity by hand.** Three users rate three films (out of 5): $A = (5, 4, 1)$, $B = (4, 5, 2)$, $C = (1, 2, 5)$.

Cosine similarity: $\cos(u, v) = \dfrac{u \cdot v}{\|u\|\,\|v\|}$.

- $A \cdot B = 20 + 20 + 2 = 42$; $\|A\| = \sqrt{42} = 6.48$; $\|B\| = \sqrt{45} = 6.71$; $\cos = 42 / 43.5 \approx 0.97$.
- $A \cdot C = 5 + 8 + 5 = 18$; $\|C\| = \sqrt{30} = 5.48$; $\cos = 18 / 35.5 \approx 0.51$.

A and B have very similar taste; C is different. If A has not seen film 3 and B rated it 2, a user-based recommender says A will probably not like it.

**Matrix factorisation, one step.** Give each user and each film two numbers, say (action, romance). User A: $p = (0.9, 0.1)$. Film "Fast Cars": $q = (4, 1)$. Predicted rating $p \cdot q = 3.6 + 0.1 = 3.7$.

Suppose A actually rated it 5. Error $e = 5 - 3.7 = 1.3$. With a learning rate of 0.02, update:

- $p \leftarrow p + 0.02 \times 1.3 \times q = (0.9, 0.1) + (0.104, 0.026) = (1.004, 0.126)$.
- $q \leftarrow q + 0.02 \times 1.3 \times p_{\text{old}} = (4, 1) + (0.0234, 0.0026) = (4.0234, 1.0026)$.

New prediction: $1.004 \times 4.0234 + 0.126 \times 1.0026 \approx 4.17$. Closer to 5. Repeat over millions of ratings, and the vectors come to capture taste.

?? In the factorisation example, what does the dot product of a user's vector and a film's vector give?
- The film's length.
- *The predicted rating.
- The number of users.
- The user's age.
>> Matching tastes with film qualities gives a high score; mismatches give a low one.

## 4
```python
import torch, torch.nn as nn

class MF(nn.Module):
    def __init__(self, n_users, n_items, k=64):
        super().__init__()
        self.U, self.I = nn.Embedding(n_users, k), nn.Embedding(n_items, k)
        self.ub, self.ib = nn.Embedding(n_users, 1), nn.Embedding(n_items, 1)
        for e in (self.U, self.I): nn.init.normal_(e.weight, std=0.01)
    def forward(self, u, i):
        return (self.U(u) * self.I(i)).sum(-1) + self.ub(u).squeeze(-1) + self.ib(i).squeeze(-1)

opt = torch.optim.AdamW(MF(n_u, n_i).parameters(), lr=1e-2, weight_decay=1e-4)
# loss = mse(model(u, i), rating)  for explicit ratings
# for clicks (implicit): sample negative items and use a logistic or ranking loss
```

**What real systems do.**

- **Two stages**: a fast retrieval step picks a few hundred candidates from millions using embeddings and approximate nearest-neighbour search ([[ann]], [[vector-search]]); a heavier ranking model scores them with many features. Covington and colleagues (2016) described this design for YouTube.
- **Implicit feedback**: clicks and watch time, not ratings. Missing means "not seen", not "disliked", so negatives are sampled.
- **Two-tower models**: one network for the user, one for the item, trained so their embeddings' dot product predicts a click.
- **Context and sequences**: the last things you watched matter more than your long-term average.

**Evaluating.** Offline: hold out the latest interactions (a time split) and measure recall at $k$ or NDCG for the ranked list ([[ranking]], [[metrics]]). Offline wins often fail online, so confirm with an [[ab-test]].

**Problems and fixes.**

| Problem | Remedy |
|---|---|
| Cold start | Use item content and popularity; ask new users; explore ([[bandits]]) |
| Popularity bias | Re-rank, penalise popular items, measure coverage |
| Feedback loops | Randomised exploration; log what was shown |
| Filter bubbles | Diversity and novelty as explicit goals |
| Wrong objective | Combine clicks with longer-term signals, such as returns and surveys |

**Failure modes.** Training on logged data that the old recommender created (selection bias, [[selection-bias]]); leakage in offline tests; metrics that reward clickbait.

?? Why do recommenders use two stages, retrieval then ranking?
- To make the answer less accurate.
- *Scoring millions of items with a heavy model is too slow, so a quick step first narrows the choice to a few hundred.
- Because retrieval and ranking use the same model.
- To save the user's data.
>> A cheap filter makes room for an expensive, accurate ranker on a small set.

## 5
**The Netflix Prize and after.** Koren, Bell and Volinsky (2009), members of the winning team, described matrix factorisation as the key ingredient, together with blending many models. It remained the baseline for a decade.

**Neural methods and doubts.** Dacrema and colleagues (2019) tried to reproduce a number of neural recommenders published at top conferences and found that many could be beaten by simple, well-tuned older methods. Rendle and colleagues (2020) showed that a properly tuned dot-product model beat the multilayer networks that had been proposed to replace it, and that learning a dot product with a network is hard.

**Industrial scale.** Covington and colleagues (2016) described YouTube's two-stage neural system. Zhai and colleagues (2024) at Meta proposed treating recommendation as sequence generation with a transformer ("generative recommenders") and reported scaling behaviour like that of language models.

**Social effects.** Chaney, Stewart and Engelhardt (2018) used simulations to show that when users follow a recommender's suggestions, the system can make users more alike and reduce variety, even if they began with different tastes. Fairness for creators and users, and effects on wellbeing and polarisation, are active research areas ([[fairness]], [[ethics]]).

**Agents.** Language-model agents that shop on your behalf may change who makes the choice: the recommender's audience becomes another program, with different tastes and weaknesses ([[agent]]).

Open: optimising long-term satisfaction rather than clicks, recommending without feedback loops, and evaluating offline in a way that predicts real effects.

?? What did Rendle and colleagues (2020) show?
- Neural networks always beat dot products.
- *A well-tuned dot-product model beat the multilayer networks proposed to replace it.
- Recommenders cannot be evaluated.
- Matrix factorisation is invalid.
>> Careful baselines can outperform more complicated models that were not tuned as carefully.

@@ time-series
say: Forecasting predicts the next values of something measured over time, where order, trends and seasons matter.
mixup: Time order is not optional. You cannot shuffle the rows and split at random, because that lets the model peek at the future. And a clever model must first beat the dull rule "tomorrow will be like today" or "like the same day last week".
real: In 2018 the forecaster Spyros Makridakis and colleagues ran the M4 competition, asking entrants to forecast 100,000 time series from fields such as finance, industry and demographics. Methods that combined several simple statistical forecasts did strikingly well. The winning entry, by Slawek Smyl of Uber, was a hybrid of exponential smoothing and a neural network, while most entries using only machine learning did worse than simple benchmarks.

## 1
A shopkeeper wants to know how many loaves to bake tomorrow. She does not guess from nothing. She remembers that Saturdays sell more than Tuesdays, that sales are growing slowly, that rain keeps people home, and that last Saturday she sold 60. A fair guess for this Saturday: about 60, a little more because of the growth.

**Forecasting** does this with numbers. A series of measurements over time has structure: a **trend** (slowly up or down), a **season** (a pattern that repeats by day, week or year) and **noise** (random leftovers). A forecast carries the first two forwards and accepts it cannot predict the third.

Because order matters, last week tells you far more about next week than a random day from last year does.

?? Why is last Saturday's sales a good guide for this Saturday?
- Saturday is a lucky day.
- *Sales follow a weekly pattern, so the same weekday in the past is a strong clue.
- Past values do not matter.
- All days are the same.
>> Seasonal patterns repeat, so the same point in the cycle is a good guide.

## 2
**Forecasting** (time-series prediction) is [[regression|predicting a number]], such as tomorrow's sales, from earlier values of the series and other information, where the order of observations matters.

**Pieces of a series.**

- **Trend**: long-run direction.
- **Seasonality**: regular repeats (weekly, yearly).
- **Cycles and events**: irregular but known effects, such as holidays and promotions.
- **Noise**: what is left over.

**Common methods.**

- **Simple rules**: naive (same as last time), seasonal naive (same as the same time last cycle).
- **Exponential smoothing**: a weighted average that favours recent values.
- **ARIMA**: models each value from past values and past errors.
- **Machine learning**: turn the past into features (lags, averages, calendar) and fit trees or networks ([[feature-eng]]).
- **Deep and foundation models**: networks trained on many series.

**Why it matters.** Sales, energy demand and stock levels are forecast from past data, and good forecasts save money on stock, staffing and power.

**What it is not.** It is not predicting the unforeseeable. Shocks, such as a pandemic, break forecasts, and a forecast is only as good as the history it learns from. The past is one [[sampling-stats|sample]] of what could have happened.

**How to think about it.** Every forecast should first beat the dull one: tomorrow will be like today, or like the same day last week ([[baseline]]). Judge forecasts with errors in units people understand, such as mean absolute error ([[regression-metrics]]). Give a range as well as a point, because the future is uncertain. Machine learning on a sequence ([[sequence-nets]]) and [[weather-ai|forecasting the weather with AI]] extend these ideas.

?? What should any forecasting model be compared against first?
- A random guess.
- *A simple baseline such as "same as the same day last week".
- A larger neural network.
- Nothing; it should be trusted.
>> If a complex model cannot beat the simple rule, it is not worth its cost.

## 3
**Two weeks of daily sales** (Monday to Sunday):

| | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|---|
| Week 1 | 10 | 12 | 11 | 13 | 20 | 30 | 25 |
| Week 2 | 11 | 13 | 12 | 14 | 22 | 32 | 27 |

**Forecast week 2 from week 1, two baselines.**

- **Naive** (each day equals the previous day): predictions Mon to Sun are 25, 11, 13, 12, 14, 22, 32. Absolute errors: 14, 2, 1, 2, 8, 10, 5. Sum 42, mean absolute error (MAE) $= 42/7 = 6.0$.
- **Seasonal naive** (each day equals the same day last week): predictions 10, 12, 11, 13, 20, 30, 25. Errors: 1, 1, 1, 1, 2, 2, 2. Sum 10, MAE $= 10/7 \approx 1.43$.

Seasonal naive is four times better because it respects the weekly shape.

**Exponential smoothing.** Level $s_t = \alpha y_t + (1-\alpha) s_{t-1}$. With $\alpha = 0.5$ and series $10, 12, 11$: $s_1 = 10$; $s_2 = 0.5(12) + 0.5(10) = 11$; $s_3 = 0.5(11) + 0.5(11) = 11$. The forecast for the next value is 11. A large $\alpha$ trusts recent values; a small one smooths noise.

**Splitting data.** Always train on the past and test on the future. A random split would train on Thursday week 2 and test on Wednesday week 2, leaking information that would not be available in real use ([[leakage]]).

**Rolling-origin testing.** Repeat: train up to week $k$, forecast week $k+1$, score, move forward. This gives many tests and shows stability.

?? Why is the seasonal naive forecast so much better here than the plain naive one?
- It uses more data.
- *Sales follow a weekly pattern, and the same day last week captures it while yesterday does not.
- It is a neural network.
- It is random.
>> Yesterday's Sunday says little about Monday; last Monday says a lot.

## 4
```python
import numpy as np, pandas as pd
from sklearn.model_selection import TimeSeriesSplit
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error

def make_features(s: pd.Series) -> pd.DataFrame:
    d = pd.DataFrame({"y": s})
    for lag in (1, 7, 14, 28):
        d[f"lag{lag}"] = s.shift(lag)                       # only past values
    d["roll7"] = s.shift(1).rolling(7).mean()
    d["dow"], d["month"] = s.index.dayofweek, s.index.month
    return d.dropna()

d = make_features(sales)
X, y = d.drop(columns="y"), d["y"]
errs, base = [], []
for tr, te in TimeSeriesSplit(n_splits=5, test_size=28).split(X):
    m = HistGradientBoostingRegressor().fit(X.iloc[tr], y.iloc[tr])
    errs.append(mean_absolute_error(y.iloc[te], m.predict(X.iloc[te])))
    base.append(mean_absolute_error(y.iloc[te], X.iloc[te]["lag7"]))      # seasonal naive
print(np.mean(errs), np.mean(base))
```

**Tools.** statsforecast and statsmodels (ETS, ARIMA), Prophet (Taylor and Letham, 2018) for business series with holidays, sktime, darts, GluonTS; LightGBM on lag features; neural models such as DeepAR and N-BEATS; pretrained models such as Chronos, TimesFM and Moirai.

**Choices.**

| Situation | Good start |
|---|---|
| One series, strong season | Seasonal naive, then ETS |
| Many related series (thousands of products) | One global model on lag features, such as gradient boosting |
| Many external drivers (price, weather) | Regression with lags plus those drivers |
| Very short history | Pretrained forecasters, or pool related series |

**Uncertainty.** Report prediction intervals, from model assumptions, quantile models, or conformal methods; check that, say, 80% intervals contain about 80% of outcomes ([[calibration]]).

**Scale-free error.** MASE divides the error by the in-sample error of the seasonal naive method, so values below 1 beat the baseline.

**Failure modes.** Leakage by features that use the future (a centred rolling average); random splits; ignoring holidays and promotions; forecasts that feed back into demand; models that were never compared with seasonal naive; structural breaks ([[drift]]).

?? Why does the code use `s.shift(1).rolling(7).mean()` rather than `s.rolling(7).mean()`?
- To make the average longer.
- *The shift keeps today's value out of the feature, so the model uses only information available before the day.
- To remove the weekly pattern.
- To speed up the code.
>> A window that includes the value being predicted leaks the answer into the features.

## 5
**Statistics versus machine learning.** The M competitions (Makridakis and colleagues) have long tested forecasting methods on many series. M4 (2018) favoured combinations and hybrids over pure machine learning. M5 (2020), on Walmart sales with many related series and price information, was won by gradient boosting on lag features, showing that the right method depends on the data. Zeng and colleagues (2023) showed that a very simple linear model could beat several transformer designs built for long-horizon forecasting, prompting a reassessment of how those results were measured.

**Neural forecasters.** Salinas and colleagues (2020) introduced DeepAR, a recurrent network trained across many related series that outputs a full probability distribution. Oreshkin and colleagues (2020) introduced N-BEATS, a network of stacked blocks that was competitive with statistical methods without time-series-specific tricks.

**Foundation models.** Models pretrained on large collections of series, such as Chronos (Ansari and colleagues, 2024), which treats values as tokens like a language model, and TimesFM (Das and colleagues, 2024), are starting to forecast without being trained on your data ("zero-shot"). Early benchmarks show them competitive with tuned models on many datasets, though they are not always better than strong baselines ([[language-model]], [[tokens]]).

**Open problems.** Forecasting through regime shifts; combining forecasts with decisions, since the cost of too little stock is not the cost of too much ([[utility]]); honest uncertainty; and explaining why a forecast moved.

?? What did Zeng and colleagues (2023) show about long-horizon forecasting?
- Transformers always win.
- *A simple linear model beat several transformer designs, suggesting those results needed a careful second look.
- Forecasting is impossible.
- Linear models cannot use past values.
>> Strong simple baselines matter, even in a field with fashionable architectures.

@@ bayesian-ml
say: Bayesian learning keeps a whole distribution over what the model's parameters might be, instead of one best guess, so uncertainty comes with the answer.
mixup: Bayesian does not mean "uses Bayes' theorem somewhere". Plenty of methods do. It means the unknown parameters are treated as uncertain quantities with probability distributions that are updated by data. The price is that exact answers are rare, and approximations are needed.
real: When the US Navy submarine USS Scorpion vanished in the Atlantic in May 1968, the Navy's John Craven used a Bayesian search method: experts gave probabilities for different ways the submarine might have been lost, these were turned into a map of where it was likely to be, and the map was updated as areas were searched. The wreck was located in October 1968. The story is told in Sharon Bertsch McGrayne's 2011 book on Bayes' rule.

## 1
You find a coin and want to know whether it is fair. You flip it three times and get three heads. A stubborn calculator says "the chance of heads is 100%". You know that is silly: three flips is little evidence, and most coins are close to fair.

A sensible person starts with a prior belief, "probably fair", then moves it a bit towards the evidence. After three heads, they think "maybe slightly biased towards heads, but I am not sure". After a hundred flips, the evidence dominates and the belief sharpens.

**Bayesian learning** does exactly this. Instead of one number for the coin's bias, it keeps a whole spread of possible values, each with a probability. New data reshapes the spread. A wide spread means "I'm unsure"; a narrow one means "I'm fairly sure". The uncertainty comes for free.

?? What does a wide spread of beliefs about the coin's bias tell you?
- The coin is fair.
- *There is little evidence so far, so the bias is still uncertain.
- The coin is broken.
- The flips were wrong.
>> A wide distribution is an honest statement of how little the data has pinned down.

## 2
**Bayesian learning** treats the unknown parameters $\theta$ of a model as uncertain, and uses Bayes' theorem to update beliefs about them from data ([[bayes]]):

$$\underbrace{p(\theta \mid D)}_{\text{posterior}} \;=\; \frac{\overbrace{p(D \mid \theta)}^{\text{likelihood}}\;\overbrace{p(\theta)}^{\text{prior}}}{p(D)}$$

- **Prior**: what you believed before seeing data.
- **Likelihood**: how well each possible $\theta$ explains the data.
- **Posterior**: what you believe after.

To predict, you do not pick a single $\theta$. You average the predictions of all plausible values, weighted by the posterior. This gives predictions with honest error bars.

**Contrast with the usual approach.** Training by [[mle|maximum likelihood]] gives one best set of [[parameters]]. Bayesian learning keeps the whole distribution. With little data, the two can differ greatly.

**Why it matters.** Drug trials, A/B tests and risk models use Bayesian learning to express uncertainty. It builds in prior knowledge, works with small data, and gives probabilities that mean something.

**What it is not.** It is not just "a different formula". The prior is a real modelling choice that can be argued about. And it is not cheap: for most real models the posterior has no formula.

**How to think about it.** A prior plus data gives a posterior, which becomes the next prior. For simple models, [[conjugate-priors]] make this update exact and quick. For real models, the posterior has no closed form, so Bayesian learning relies on [[approx-inference|approximate inference]]: sampling ([[mcmc]]) or approximations. Bayesian models are often written as [[prob-programs|probabilistic programs]]. They link to [[uncertainty|knowing what a model does not know]] and to [[gaussian-processes]]. And [[regularisation]] has a Bayesian reading: a penalty on weights is a prior that prefers small ones.

?? In Bayesian learning, what is the posterior?
- The data before cleaning.
- *Your updated belief about the parameters after combining the prior with the data.
- The loss function.
- The last layer of a network.
>> Prior times likelihood, normalised, gives the posterior.

## 3
**A worked update.** A new website button: what is its click rate $\theta$? Prior belief: about 20%, but fairly unsure. Represent it with a Beta(2, 8) distribution, whose mean is $2/(2+8) = 0.2$. The Beta is a conjugate prior for yes/no data, which means the update is just addition ([[conjugate-priors]]):

$$\text{Beta}(a, b) \;+\; (s \text{ successes},\ f \text{ failures}) \;\longrightarrow\; \text{Beta}(a + s,\ b + f)$$

Data: 3 clicks in 10 visits ($s = 3$, $f = 7$). Posterior: Beta(5, 15).

- Posterior mean: $5/20 = 0.25$.
- Maximum likelihood estimate: $3/10 = 0.30$.
- The posterior pulls the estimate a little towards the prior (0.2), which is sensible with only 10 visits.
- A 95% credible interval is about 0.09 to 0.46: still wide, honestly reflecting 10 visits.

**Little data, a big difference.** Suppose 0 clicks in 3 visits. Maximum likelihood says 0%, which is unreasonable. The posterior is Beta(2, 11) with mean $2/13 \approx 0.15$ and a 95% interval of roughly 0.02 to 0.38.

**More data.** With 300 clicks in 1,000 visits, the posterior is Beta(302, 708): mean $0.299$, and the interval is only about $\pm 0.03$. The prior's influence shrinks as data grows.

**Predicting.** The chance that the next visitor clicks is the posterior mean, 0.25, averaged over uncertainty.

?? With a Beta(2, 8) prior and 3 clicks in 10 visits, which posterior results?
- Beta(3, 10)
- Beta(2, 8)
- *Beta(5, 15)
- Beta(10, 3)
>> Add the successes to the first parameter and the failures to the second: 2 + 3 and 8 + 7.

## 4
```python
import pymc as pm, arviz as az

with pm.Model() as model:
    theta = pm.Beta("theta", alpha=2, beta=8)               # prior
    pm.Binomial("clicks", n=10, p=theta, observed=3)        # likelihood
    idata = pm.sample(2000, tune=1000, chains=4, target_accept=0.9, random_seed=0)

print(az.summary(idata, hdi_prob=0.95))                     # mean, interval, R-hat, ESS
```

For a regression with uncertainty on every weight:

```python
with pm.Model() as m:
    w = pm.Normal("w", 0, 1, shape=X.shape[1])              # prior: weights likely small
    b = pm.Normal("b", 0, 2)
    p = pm.math.sigmoid(pm.math.dot(X, w) + b)
    pm.Bernoulli("y", p=p, observed=y)
    idata = pm.sample()
```

**Ways to compute a posterior.**

| Method | Idea | Trade-off |
|---|---|---|
| Conjugate update | Exact formula | Only simple models |
| MCMC (Hamiltonian Monte Carlo, NUTS) | Draw samples from the posterior ([[mcmc]]) | Accurate, slower; needs diagnostics |
| Variational inference | Fit a simpler distribution to the posterior | Fast; can understate uncertainty |
| Laplace approximation | A bell curve around the best point | Cheap; crude if the posterior is skewed |

**Tools.** Stan, PyMC, NumPyro, TensorFlow Probability, brms.

**Diagnostics.** Check $\hat{R}$ close to 1 (chains agree), effective sample size large, no divergent transitions, and posterior predictive checks: simulate data from the fitted model and see if it looks like the real data. Test how sensitive the answer is to the prior (try a few different priors and see).

**Choosing priors.** Weakly informative priors (such as a Normal(0,1) on standardised effects) keep estimates sensible without forcing an answer. Simulate from the prior to see whether it implies absurd data.

**Failure modes.** A prior that dominates small data without being noticed; chains that have not converged; treating variational approximations as exact; slow sampling on large data ([[approx-inference]]).

?? What does a posterior predictive check do?
- It checks the prior only.
- *It simulates data from the fitted model and compares it with the real data, to see whether the model is plausible.
- It speeds up sampling.
- It removes outliers.
>> If data simulated from the model looks nothing like real data, the model is missing something.

## 5
**Foundations and practice.** Gelman and colleagues' "Bayesian Data Analysis" is the standard reference. Hoffman and Gelman (2014) introduced the No-U-Turn sampler, which made Hamiltonian Monte Carlo automatic enough for everyday use in Stan and PyMC.

**Bayesian neural networks.** Blundell and colleagues (2015) proposed "Bayes by Backprop", putting distributions on network weights and training them by variational inference. Gal and Ghahramani (2016) showed that dropout can be read as an approximate Bayesian method. Lakshminarayanan and colleagues (2017) found that simple ensembles of independently trained networks often give better uncertainty than approximate Bayesian ones, which many now treat as a practical alternative. Wilson and Izmailov (2020) argued that the Bayesian view is especially useful for deep learning, in particular for averaging over many solutions. Izmailov and colleagues (2021) used heavy computation to sample the true posterior of modern networks and found that it behaves differently from what common approximations assume, and that the common priors may be poor choices.

**Where it goes.** Bayesian ideas appear in language models through in-context learning viewed as inference, in calibrated uncertainty, and in methods that decide what data to collect next ([[value-of-information]], [[bandits]]).

Open: bringing Bayesian uncertainty to large neural networks at reasonable cost, choosing priors for them, and testing whether the uncertainty they report can be trusted.

?? What did Lakshminarayanan and colleagues (2017) find?
- Ensembles never give good uncertainty.
- *Simple ensembles of independently trained networks often give uncertainty as good as, or better than, approximate Bayesian methods.
- Dropout is useless.
- Bayesian networks need no computation.
>> Deep ensembles became a strong practical baseline for uncertainty.

@@ few-labels
say: Active, semi-supervised and weak learning get the most from a handful of labelled examples by choosing which to label, using unlabelled data, and using noisy rules.
mixup: Few labels does not mean few data. You often have vast amounts of unlabelled data. The trick is to use it, to choose carefully which cases a human labels, and to accept noisy labels from cheap sources, rather than to hand-label everything.
real: In 2016 Alexander Ratner and colleagues at Stanford proposed "data programming". Instead of labelling examples one by one, experts write many small, imperfect labelling rules. A model learns how reliable each rule is and combines them into probabilistic labels. The idea became the Snorkel system, and in 2019 researchers at Google and Stanford reported using a version of it, Snorkel DryBell, to build classifiers at industrial scale.

## 1
A doctor can label X-rays, but her time costs a great deal. You have 100,000 scans and she can label 200. How do you make the most of her?

First, ask her to label the scans the computer finds most confusing, not random ones. Each of those teaches the most. Second, let the computer look at all 100,000 and notice that many scans cluster together; if one in a cluster is labelled "healthy", the neighbours probably are too. Third, write quick rules, such as "bright spot here means check", that label thousands of scans roughly, which a model can learn to use while distrusting the rules a little.

These three ideas, **active learning**, **semi-supervised learning** and **weak supervision**, squeeze a lot from a few precious labels.

?? Why ask the expert to label the scans the computer finds most confusing?
- They are the easiest scans.
- *Labels on uncertain cases teach the model more than labels on cases it already gets right.
- Confusing scans are always disease.
- It costs less.
>> An answer you already know teaches nothing; one you are unsure of teaches most.

## 2
When labels are expensive ([[labels]]), three families help.

- **Active learning**: the model picks which unlabelled examples a person should label next, usually those it is most uncertain about, or those that would change it most ([[value-of-information]]).
- **Semi-supervised learning**: use unlabelled data too. Methods include self-training (the model labels its own confident cases, then trains on them), label propagation along a graph of similar points, and consistency (the model should give the same answer for slightly changed copies of one input). Clusters in unlabelled data spread a few labels further ([[clustering]]).
- **Weak supervision**: use cheap, noisy sources of labels, such as rules, keyword lists, existing databases or other models, and learn how much to trust each.

Newer, cheaper options: start from a large pretrained model that already knows the field and **fine-tune on a handful of examples**, or give it a few examples in the prompt ([[fine-tuning]], [[examples-in-prompt]]).

**Why it matters.** Medical and legal AI often has only a handful of expert-labelled examples, because expert time is scarce and costly.

**What it is not.** It is not a way to avoid evaluation: you still need a reliable labelled test set, and a small one gives noisy estimates ([[confidence-intervals]]). And weak labels are not free: they carry errors ([[label-noise]]).

**How to think about it.** Labelling is a budget. Active learning spends it where it teaches most; semi-supervised learning stretches it with unlabelled structure; weak supervision buys many cheap labels instead of a few dear ones. Pretraining and [[self-supervised|self-supervised learning]] move the learning of general structure out of the labelled set, which is why large pretrained models have made learning from few examples far easier.

?? How does weak supervision get labels cheaply?
- By asking nobody.
- *By using noisy sources such as rules, keyword lists or other models, and learning how reliable each is.
- By guessing at random.
- By copying the test set.
>> Many imperfect labels, combined with care, can stand in for a few perfect ones.

## 3
**Choosing which to label (uncertainty sampling).** A model predicts the chance that each of five unlabelled cases is "positive": 0.95, 0.52, 0.10, 0.48, 0.80. Uncertainty is highest near 0.5. Entropy in bits, $H(p) = -p\log_2 p - (1-p)\log_2(1-p)$:

| Case | $p$ | $H(p)$ |
|---|---|---|
| 1 | 0.95 | 0.29 |
| 2 | 0.52 | 1.00 |
| 3 | 0.10 | 0.47 |
| 4 | 0.48 | 1.00 |
| 5 | 0.80 | 0.72 |

Ask for labels on cases 2 and 4 first. Labelling case 1 would teach almost nothing, as the model already seems sure.

**Combining weak rules.** Three rules vote on one email. Rule 1 says spam and is right 80% of the time; rule 2 says not spam, right 60%; rule 3 says spam, right 70%. Treat the rules as independent. In log-odds, each rule contributes $\ln(\text{accuracy}/(1-\text{accuracy}))$ for its vote:

- Rule 1 (spam): $+\ln(0.8/0.2) = +1.39$.
- Rule 2 (not spam): $-\ln(0.6/0.4) = -0.41$.
- Rule 3 (spam): $+\ln(0.7/0.3) = +0.85$.

Total $= +1.83$, so $P(\text{spam}) = 1/(1 + e^{-1.83}) \approx 0.86$. A simple majority vote would also say spam, but this gives a calibrated probability, and the weights adjust when the rules' accuracy differs.

**Self-training.** Train on 50 labelled cases; label the unlabelled cases it is more than 95% sure of; add them; retrain. Danger: early mistakes reinforce themselves, so use a high confidence threshold and keep a clean validation set.

?? Why does a case with predicted probability 0.52 get labelled before one with 0.95?
- It has the larger probability.
- *It has the highest uncertainty, so its label teaches the model most.
- It is easier to label.
- It is from a different class.
>> Entropy peaks near 0.5; a 0.95 case is already nearly decided.

## 4
```python
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.semi_supervised import SelfTrainingClassifier

# Active learning loop: uncertainty sampling with a budget
labelled = list(initial_idx)                         # a few seed labels
for round_ in range(20):
    clf = RandomForestClassifier(n_estimators=300, random_state=0).fit(X[labelled], y[labelled])
    p = clf.predict_proba(X_pool)[:, 1]
    pick = np.argsort(np.abs(p - 0.5))[:10]          # the 10 most uncertain pool points
    new_idx = pool_idx[pick]
    labelled += list(new_idx)                        # ask the expert for y[new_idx]
    pool_idx = np.setdiff1d(pool_idx, new_idx)

# Semi-supervised: -1 marks unlabelled
y_partial = np.where(is_labelled, y, -1)
st = SelfTrainingClassifier(RandomForestClassifier(), threshold=0.95).fit(X, y_partial)
```

**Tools.** modAL and small-text for active learning; scikit-learn's `SelfTrainingClassifier`, `LabelSpreading`; Snorkel for labelling functions; cleanlab to find wrong labels; SetFit (Tunstall and colleagues, 2022) for few-shot text classification by fine-tuning a sentence encoder.

**Which to use when.**

| Situation | Try |
|---|---|
| Plenty of unlabelled data, expert time is the limit | Active learning with uncertainty or diversity sampling |
| Unlabelled data plus a few labels | Pretrained model plus fine-tuning; self-training; label propagation |
| Domain experts can state rules | Weak supervision with labelling functions |
| A strong language model is available | Few-shot prompts; use the model to draft labels, check a sample by hand |

**Cautions.**

- **Keep an honest test set** labelled by experts, drawn at random, not by active selection (which is biased towards hard cases).
- **Sampling bias**: uncertain cases are not typical; the labelled set no longer mirrors reality ([[selection-bias]]).
- **Diversity**: pick batches that are different from one another, or you label ten copies of the same case.
- **Cold start**: uncertainty is unreliable with very few labels; begin with random or cluster-based picks.
- **Noise**: audit weak labels and measure their accuracy on a labelled sample ([[annotation]]).

**Failure modes.** Self-training that reinforces its own errors; rules that are correlated, so the combined confidence is overstated; calling it finished without testing on fresh labelled data.

?? Why keep a randomly sampled test set when using active learning?
- Active learning needs no test.
- *Actively chosen cases are biased towards hard ones, so they do not show how the model does on typical data.
- Random sets are easier to label.
- It makes the model larger.
>> Evaluation must reflect the real mix of cases, not the ones chosen for being tricky.

## 5
**Active learning.** Settles (2009) surveyed the field: uncertainty sampling, query by committee, expected error reduction and more. Sorscher and colleagues (2022) studied data pruning and showed that, with a good way to rank examples by difficulty, one can in principle beat the usual power-law gains from more data by keeping the informative ones.

**Semi-supervised learning.** Chapelle, Schölkopf and Zien's book (2006) collected the main ideas and assumptions: that points close together share labels, and that classes form clusters. Sohn and colleagues (2020) proposed FixMatch, which labels weakly altered images and trains the model to predict those labels on strongly altered versions, reaching high accuracy on image benchmarks with very few labels per class.

**Weak supervision.** Ratner and colleagues (2016, 2018) developed data programming and Snorkel; Bach and colleagues (2019) described its use at Google.

**Foundation models.** Brown and colleagues (2020) showed that a large language model can do many tasks from a few examples in the prompt. Gilardi, Alizadeh and Kubli (2023) found that ChatGPT labelled several text-annotation tasks more accurately than crowd workers, at a fraction of the cost. This raised hopes of cheap labels, along with worries about hidden bias, drift in the labelling model and circular evaluation, where a model is judged by labels it helped create.

Open: knowing how many labels are enough, labelling reliably with models while keeping humans where they matter, and learning from few examples in the way people do.

?? What did Sohn and colleagues' FixMatch do?
- Replaced images with text.
- *Used predictions on lightly altered images as labels for strongly altered copies, so the model learned well with very few labels.
- Removed the need for any data.
- Labelled everything by hand.
>> Consistency between weak and strong views of an input turns unlabelled images into a training signal.

@@ bandits
say: In a bandit problem you try options to learn which is best while still mostly using what already works.
mixup: A bandit is not a type of A/B test that ends with a verdict. It is a way of deciding as you go, trading some short-term reward for learning. Its answer is never final: it keeps checking, which is a strength when the world changes and a nuisance when you want a clean experiment.
real: In 2010 Lihong Li, Wei Chu, John Langford and Robert Schapire published a paper on choosing news articles for the front page of Yahoo!. They treated each visit as a bandit decision: show one article, see whether it was clicked, and learn which kinds of article suit which kinds of reader. Their method, called LinUCB, was tested on logged Yahoo! data, and showed the value of exploring when little is known about new articles.

## 1
You have just moved to a new town. There are five restaurants. On your first night you choose one at random. It was good. Do you eat there every night for ever? Probably not: one of the others might be better. But do you try a new place every night? That wastes meals at places you know are good.

The sensible path is to explore at the start, and as you learn, go to the best place more and more often, still trying a different one now and then in case you were unlucky.

This is the **explore or exploit** problem, and a **bandit** is its cleanest form. The name comes from slot machines, "one-armed bandits": you face several machines with unknown payouts and want to win as much as possible over many pulls. Every pull gives you both a reward and a little information.

?? What is the tension in a bandit problem?
- Between big and small machines.
- *Between trying options to learn more (explore) and using what already seems best (exploit).
- Between fast and slow computers.
- Between two people.
>> Every choice both earns something now and teaches something for later.

## 2
A **multi-armed bandit** is a repeated decision. In each round you choose one of $K$ options (arms), see a reward for that option only, and want to maximise the total reward. It is the simplest [[mdp|sequential decision]] problem: there is no changing state, only the choice and its reward.

**Popular strategies.**

- **Epsilon-greedy**: with probability $\varepsilon$ (say 10%) pick a random arm, otherwise the best so far.
- **UCB (upper confidence bound)**: pick the arm with the highest optimistic estimate, mean plus a bonus that is bigger for arms tried less. Uncertain arms get a chance.
- **Thompson sampling**: keep a probability distribution for each arm's reward, draw one random sample from each, and pick the arm with the highest draw. Likely-best arms are chosen often, uncertain ones sometimes.
- **Contextual bandits**: use information about the situation (the user, the time) to choose, so the best arm can differ between users.

**Why it matters.** News sites, ads and app layouts use bandits to try options and favour winners while the test is still running.

**What it is not.** It is not full [[reinforcement]] learning, where actions change the state of the world and rewards come later. And it is not the same as an A/B test.

**How to think about it.** A bandit is an [[ab-test|A/B test]] that shifts traffic towards the winner while it runs. An A/B test spends equal traffic on both arms to be sure of the answer; a bandit accepts a less clean answer in exchange for fewer wasted visitors. That is why bandits suit cases where losing is costly or the best option changes. They are used to choose between AI models and prompts on live traffic ([[model-routing]]), and the choice of when to switch to a [[retraining|retrained model]] is itself an explore-or-exploit decision.

?? What does Thompson sampling do each round?
- Always picks the arm with the highest average.
- *Draws a random sample from each arm's belief about its reward, and picks the arm with the highest draw.
- Picks arms in a fixed order.
- Chooses a random arm every time.
>> Arms that might be best get picked in proportion to how likely they are to be best.

## 3
**UCB by hand.** Three ad variants after 16 rounds in total:

| Arm | Pulls $n$ | Clicks | Mean |
|---|---|---|---|
| A | 10 | 3 | 0.30 |
| B | 5 | 2 | 0.40 |
| C | 1 | 0 | 0.00 |

UCB1 score $= \text{mean} + \sqrt{2 \ln t / n}$, with $t = 16$, so $2\ln 16 = 5.545$.

- A: $0.30 + \sqrt{5.545/10} = 0.30 + 0.745 = 1.045$.
- B: $0.40 + \sqrt{5.545/5} = 0.40 + 1.053 = 1.453$.
- C: $0.00 + \sqrt{5.545/1} = 2.355$.

Arm C wins. It looks poor on one pull, but one pull proves little. If C keeps failing, its bonus shrinks as $n$ grows and it fades out.

**Regret.** Suppose two buttons have true click rates 10% and 12%, and 10,000 people visit.

- Always showing the better one would give $0.12 \times 10{,}000 = 1{,}200$ clicks.
- A 50/50 A/B test for all visitors: $500 + 600 = 1{,}100$ clicks. **Regret** $= 100$ clicks.
- A test on 2,000 visitors each (4,000 in all: $200 + 240 = 440$ clicks), then everyone else sees the winner (if identified correctly): $6{,}000 \times 0.12 = 720$. Total 1,160. Regret 40.
- A good bandit does better still, because it starts shifting traffic as soon as evidence leans one way, without waiting for a fixed end.

Good algorithms keep regret growing only like $\ln t$, instead of in a straight line as it does with a fixed random split.

?? In the UCB example, why does arm C get the highest score?
- Its mean is highest.
- *It has been tried only once, so its uncertainty bonus is large.
- It always wins.
- It has the most clicks.
>> UCB is optimistic about what it does not yet know.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
true = np.array([0.10, 0.12, 0.08])            # unknown to the algorithm
a, b = np.ones(3), np.ones(3)                  # Beta(1, 1) priors for each arm
clicks = 0
for t in range(10_000):
    k = np.argmax(rng.beta(a, b))              # Thompson sampling: one draw per arm
    r = rng.random() < true[k]                 # show arm k, observe click or not
    a[k] += r; b[k] += 1 - r
    clicks += r
print(clicks, a + b - 2)                       # total clicks and pulls per arm
```

**Choosing a strategy.**

| Situation | Method |
|---|---|
| Few arms, binary reward | Thompson sampling or UCB |
| Rewards depend on the user | Contextual bandits (LinUCB, or a neural model with exploration) |
| The world changes | Discount old data or use a sliding window |
| Delayed rewards (a purchase days later) | Update in batches; account for the delay |
| Need a clean causal answer | A/B test ([[ab-test]]) |

**Practical points.**

- **Log the probability** with which each arm was chosen. Without it, you cannot later evaluate other policies from logged data ("off-policy evaluation", for example by inverse propensity weighting).
- **Keep some exploration** so that new options and changes are noticed ([[drift]]).
- **Guard against bad arms**: set a floor of traffic, and a stop rule for harmful ones.
- **Optimise the right reward**: clicks may differ from long-term value.
- **Tools**: Vowpal Wabbit, the Open Bandit Pipeline (Saito and colleagues, 2021), Ax and BoTorch for experiment tuning.

**Failure modes.**

- **Non-stationarity**: an arm that was good last month stops being good, and a greedy algorithm never rechecks.
- **Feedback loops**: favoured arms collect data and look better still ([[feedback-loops]]).
- **Delayed or noisy rewards** mislead early decisions.
- **Many arms, few trials**: exploration cost dominates.

?? Why record the probability with which each arm was shown?
- To make the arms appear faster.
- *So that logged data can later be used to estimate how other strategies would have performed.
- To reduce exploration.
- To keep users from seeing it.
>> Without knowing the chance of each choice, the logs are biased towards what the old policy chose.

## 5
**History.** Thompson (1933) described the problem for choosing between two medical treatments as evidence accumulates, and proposed the sampling idea that now carries his name. Robbins (1952) formalised the multi-armed bandit. Lai and Robbins (1985) proved that regret must grow at least logarithmically with time, and gave algorithms that achieve it. Auer, Cesa-Bianchi and Fischer (2002) gave the simple UCB1 algorithm with finite-time guarantees.

**Thompson sampling returns.** Chapelle and Li (2011) showed experimentally that Thompson sampling performs very well on display advertising and news, and Agrawal and Goyal (2012) proved it achieves near-optimal regret, which brought the method into wide industrial use. Russo and colleagues (2018) wrote a tutorial that spread it further.

**Contextual bandits.** Li and colleagues (2010) applied LinUCB to Yahoo! news. Lattimore and Szepesvári's book (2020) is the standard modern reference.

**Bandits and AI.** Bandit methods choose among language models, prompts and tools on live traffic, tuning settings such as retrieval parameters ([[prompt-optimisation]], [[model-routing]]). They link to Bayesian optimisation ([[bayes-opt]]), where each "arm" is a setting of a costly experiment, and to reinforcement learning from human feedback, where choices must be made with limited and noisy preference data ([[rlhf]]).

Open: bandits with delayed, long-term and shifting rewards; guarantees under feedback loops between users and the policy; and safe exploration when a wrong arm can harm people.

?? What did Lai and Robbins (1985) prove?
- That bandits never work.
- *That regret must grow at least logarithmically with time, and that algorithms can achieve this.
- That A/B tests are optimal.
- That exploration is unnecessary.
>> Learning has an unavoidable cost, but a good algorithm keeps it growing very slowly.

@@ label-noise
say: Some of the answers in training data are simply wrong, and a model learns those mistakes too.
mixup: Noisy labels are not only a training problem. The test set has errors as well, so a model's score is blurred and its ceiling is below 100%. Even a perfect model cannot get all the answers "right" when some of the answers are wrong.
real: In 2021 Curtis Northcutt, Anish Athalye and Jonas Mueller examined the test sets of ten of the most-used machine learning datasets, across images, text and audio. Using a method to find suspect labels and then checking them with people, they estimated that about 3.4% of test labels were wrong on average. In the ImageNet validation set, the figure was about 6%. They also showed that on the corrected labels, some simpler models beat larger ones.

## 1
A teacher marks 500 exam papers using a model answer sheet. But the answer sheet has some mistakes. A student who gives the right answer is marked wrong; a student who copies the mistake is marked right. Over time, students who study the answer sheet, rather than the subject, pick up the errors. The marks no longer reflect the truth.

That is **label noise**. A model learns from examples: here is a photo, and here is its label, "cat". If some labels are wrong (a dog labelled "cat", a fraud labelled "legitimate"), the model treats the wrong answers as truth. And when we test the model on labels that also contain errors, the score is unfair too.

Labels are made by people, or by automatic tools, and both make mistakes.

?? Where can label errors do harm?
- Only in training data.
- *In both training data, which the model learns from, and test data, which scores it.
- Only in test data.
- Nowhere; labels are always right.
>> Errors teach the model wrong things and also blur the measurement of how good it is.

## 2
**Label noise** means some training or test labels are wrong. Where it comes from:

- **Human slips and disagreement**: tired, rushed or unsure annotators; genuinely ambiguous cases ([[labels]]).
- **Automatic labels**: rules, scrapers or earlier models that are right most of the time but not always.
- **Delayed or missing outcomes**: a loan marked "good" because no default has happened yet.
- **Unclear instructions**: different people read the guidelines differently ([[annotation]]).

**Kinds.**

- **Random noise**: any label may flip with the same chance. The mildest kind.
- **Class-dependent noise**: some labels flip more than others (cats become dogs more than lorries).
- **Systematic noise**: a consistent bias, such as one annotator who always labels a certain group harshly. The worst kind, because it looks like a pattern the model should learn.

**Why it matters.** Crowdsourced and auto-generated labels contain errors that models copy. Noise lowers accuracy, can make a model overconfident in wrong ways, and, in test data, makes comparisons between models unreliable.

**What it is not.** It is not [[data-bias]] in the sense of unrepresentative data, though systematic noise can create bias. It is not the same as noise in the inputs.

**How to think about it.** Labels are made by people, and people make mistakes, so treat the dataset as a measurement with error. Neural networks have enough capacity to memorise wrong labels ([[overfitting]], [[memorisation]]), so noise can hurt even when the model is big. Fortunately, finding and fixing wrong labels automatically is improving many datasets. Cleaning is part of [[annotation|labelling at scale]], and [[error-analysis]] is how you spot it in practice.

?? Which kind of label noise is usually most damaging?
- Random flips at a low rate.
- *Systematic noise, because it looks like a real pattern the model learns.
- Noise in unused columns.
- Spelling errors in file names.
>> Random errors tend to cancel out; consistent errors get learned.

## 3
**Noise blurs the score.** Suppose a fraction $\eta = 10\%$ of test labels in a yes/no task are wrong, at random. A model whose true accuracy is $a$ will measure at

$$\text{observed} = a(1 - \eta) + (1 - a)\,\eta$$

- A very good model, $a = 0.95$: observed $= 0.95 \times 0.9 + 0.05 \times 0.1 = 0.855 + 0.005 = 0.860$.
- A good model, $a = 0.90$: observed $= 0.81 + 0.01 = 0.820$.
- A perfect model, $a = 1.0$: observed $= 0.90$.

So the best possible score is 90%, and the 5-point real gap between two models shrinks to 4 points (0.86 against 0.82). With a small test set, that could vanish in the noise.

**Several annotators.** One annotator is right 80% of the time. Take the majority of three, independent:

$$P(\text{majority right}) = 3(0.8)^2(0.2) + (0.8)^3 = 0.384 + 0.512 = 0.896$$

Five annotators: $10(0.8)^3(0.2)^2 + 5(0.8)^4(0.2) + (0.8)^5 = 0.205 + 0.410 + 0.328 = 0.942$. More votes help, at a cost, and only if errors are independent: if all annotators misread the same confusing guideline, voting changes nothing.

**Spotting suspects (the idea behind confident learning).** For each class, find the average confidence the model has in examples labelled with that class, for instance 0.70 for "cat". Now an image labelled "cat" has a predicted cat probability of 0.10 and a dog probability of 0.85, above dog's own average of 0.80. It is probably mislabelled, and goes to a person to check. Predictions must come from a model that did not train on that example, such as in cross-validation.

?? A perfect model is tested on labels where 10% are wrong at random. What accuracy will it appear to have?
- 100%
- 110%
- *About 90%
- 10%
>> It disagrees with every wrong label, so it loses those 10 points.

## 4
```python
import numpy as np
from sklearn.model_selection import cross_val_predict
from sklearn.linear_model import LogisticRegression
from cleanlab.filter import find_label_issues

clf = LogisticRegression(max_iter=1000)
pred_probs = cross_val_predict(clf, X, y, cv=5, method="predict_proba")   # out-of-fold only
issues = find_label_issues(labels=y, pred_probs=pred_probs,
                           return_indices_ranked_by="self_confidence")
print(len(issues), "suspect labels; review the first few by hand")
```

**What to do about noise.**

| Approach | Idea |
|---|---|
| Better labelling | Clear guidelines, examples, training, spot checks, several annotators for hard cases ([[annotation]]) |
| Find and fix | Confident learning (cleanlab), loss-based filtering, review by experts |
| Noise-tolerant training | Label smoothing, early stopping, symmetric or bounded losses, mixup, co-teaching ([[early-stopping]], [[regularisation]]) |
| Model the noise | Estimate a matrix of how often each true class is flipped to each label |
| Clean the test set first | Cheaper than cleaning everything, and it makes comparisons honest |

**Why early stopping helps.** Networks tend to learn clean, consistent patterns first and memorise wrong labels later, so stopping before that point keeps the benefit of the good labels.

**Practical points.**

- **Measure agreement** between annotators on a sample (for example, Cohen's kappa). Low agreement means the task is ambiguous, not that people are careless.
- **Audit by slice**: noise is often concentrated in certain classes or sources.
- **Keep a gold set** labelled carefully by experts for evaluation ([[golden-sets]]).
- **Keep the noise level in mind** when reading scores: a model "at 92%" on 8%-noisy labels may already be at the ceiling.

**Failure modes.** Cleaning labels with a model, then testing on those cleaned labels, which flatters the model; removing every hard example and ending up with an unrealistically easy dataset; ignoring systematic noise that agreement checks do not reveal.

?? Why must the predicted probabilities used to flag suspect labels be out-of-fold?
- Out-of-fold predictions are larger.
- *A model that has trained on an example may simply have memorised its wrong label, so it would not flag it.
- It makes the labels cleaner.
- It lowers the number of classes.
>> Predictions on unseen examples show what the data pattern says, not what the model memorised.

## 5
**Theory.** Natarajan and colleagues (2013) gave theory for learning binary classifiers with class-conditional noise, showing how to adjust the loss to compensate. Zhang and colleagues (2017) showed that deep networks can fit even completely random labels on image data, which is why noise can hurt large networks. Arpit and colleagues (2017) found that networks tend to learn simple, clean patterns before memorising noisy examples.

**Confident learning.** Northcutt, Jiang and Chuang (2021) introduced confident learning, which estimates the joint distribution of noisy and true labels and finds the likely errors; it underlies the cleanlab library and the 2021 audit of test sets, which suggested that noisy test sets can change which model looks best.

**Surveys.** Song and colleagues (2022) surveyed deep learning with noisy labels: noise-tolerant architectures, losses, sample selection and label correction, noting that many methods are tested on artificial noise that differs from the real thing.

**Language models.** Pretraining data contains countless errors and contradictions, and instruction and preference data are noisy because people disagree ([[preference-data]], [[rlhf]]). Labels from language models themselves are used as cheap annotators, with their own systematic errors ([[few-labels]], [[llm-judge]]).

Open: handling realistic, instance-dependent noise; knowing how much label noise a benchmark can bear before its rankings are meaningless; and using disagreement between annotators as information instead of error.

?? What did Zhang and colleagues (2017) show about deep networks?
- They cannot memorise anything.
- *They can fit even completely random labels, so noisy labels can be memorised.
- They always ignore wrong labels.
- They need no labels.
>> A large enough network can learn wrong answers by heart.

@@ selection-bias
say: Selection bias happens when the way data was collected decides what it shows, like surveying only the customers who stayed.
mixup: Selection bias is not the same as a small sample. A huge sample can be badly biased if it was gathered in a way that leaves out or favours some cases. More data of the same kind does not fix it.
real: During the Second World War the mathematician Abraham Wald, at the Statistical Research Group at Columbia University, was asked where to add armour to bombers. The military had counted bullet holes on planes that returned. Wald saw that these were the survivors: planes hit in other places had not come back. So armour belonged where returning planes were rarely hit. It is the best-known example of survivorship bias.

## 1
A school wants to know whether its pupils enjoy reading, so it sends a survey to everyone and counts the replies. Almost all the replies say "yes". Is the school a reading paradise? Perhaps not: the pupils who like reading were the ones who bothered to reply. The pupils who dislike it threw the form away.

The data was real, and the answers were honest. But the way it was collected, **who ended up in the data**, shaped what it shows. That is **selection bias**.

A model learns from whatever it is given. If the data left out the people or cases that matter, the model will be confident and wrong about exactly them.

?? Why is the reading survey misleading?
- The pupils lied.
- *The replies come only from pupils who chose to answer, who are not typical.
- The school was too small.
- Surveys are never useful.
>> The process that decided who appears in the data is linked to the answer.

## 2
**Selection bias** arises when the cases in your data were chosen, by design or by accident, in a way that is related to what you want to learn, so the sample differs from the population you care about.

**Common forms.**

- **Survivorship bias**: you see only what survived (returning planes, successful companies, customers who stayed).
- **Self-selection**: people choose whether to take part (survey replies, online reviews).
- **Filtering by past decisions**: you only see outcomes for people the old system approved. Loans never made have no repayment record.
- **Berkson-style selection**: admission or inclusion depends on two traits together, which makes unrelated traits look related.
- **Convenience samples**: the data you could easily get, such as English-language web pages.

**Why it matters.** Training only on approved loans or on surviving patients skews what a model learns, and the damage is hidden: test scores on the same biased data look fine. Selection bias in web data shapes whose voices large models reflect.

**What it is not.** It is not [[leakage]] (information from the future in the features), and it is not random noise: it pushes results in one direction.

**How to think about it.** Selection bias is one of the commonest ways data ends up unfair ([[data-bias]]). The question to ask of any dataset is: "what had to be true for a case to be here at all?" Picking only extreme cases and then watching them return to normal is a classic trap of selection ([[regression-to-mean]]). Randomising who gets which version, as in an [[ab-test]], is the cleanest cure, because the way people are assigned cannot then be related to their outcomes.

?? What is the key question for spotting selection bias?
- How many rows are there?
- *What had to be true for a case to appear in the data at all?
- Which algorithm was used?
- How fast is the computer?
>> If entering the data depends on the outcome or something linked to it, the sample is biased.

## 3
**Survivorship in bombers.** Suppose bullets hit engine, fuselage and cockpit equally often, but a hit on the engine is fatal. If you inspect only returned planes, you see many fuselage holes and few engine holes. The right conclusion is the opposite of the obvious one: protect the engine.

**Loans, with numbers.** A bank historically approved 400 of 1,000 applicants, those with scores above 600. Among the 400, 10% defaulted. A model is trained on those 400 only.

- It has never seen how applicants below 600 behave. Suppose in truth 25% of them would default.
- Applying the model to all 1,000 applicants, it will be too optimistic about the low scorers.
- Overall default rate if everyone were approved: $(400 \times 0.10 + 600 \times 0.25)/1000 = (40 + 150)/1000 = 19\%$, nearly double what the training data shows.

**Berkson's paradox, exactly.** Let grades $G$ and test score $T$ each be 0 or 1 with probability 0.5, independent. A college admits those with $G + T \ge 1$. The admitted pairs are $(0,1), (1,0), (1,1)$, each with probability $1/3$.

- Among the admitted, $E[G] = E[T] = 2/3$ and $E[GT] = 1/3$.
- Covariance $= 1/3 - (2/3)^2 = -1/9$; variance of each is $2/9$; correlation $= -0.5$.

Among admitted students, good grades and good test scores are negatively correlated, though in the whole population they are completely independent. A model trained on admitted students would wrongly learn that high grades predict low test scores.

?? In the Berkson example, why are grades and test scores negatively related among admitted students?
- They were negatively related in the population.
- *Admission required at least one to be high, so a student with low grades must have a high test score to be there.
- The test is unfair.
- Grades are random.
>> Conditioning on a shared outcome creates a relationship that was not there before.

## 4
**Detecting it.**

- **Compare to the population**: how do the age, region, device or income mix in your data compare with the real population or with deployment traffic? Large gaps are a warning.
- **Ask how each row got there**: write down every filter and rule between the real world and your table.
- **Look for missing outcomes**: if labels exist only for approved cases, you have selective labels ([[labels]]).
- **Check stability**: train on one source, test on another. A big drop signals that the first source is unrepresentative ([[generalisation]]).

**Correcting it.**

| Method | Idea | Needs |
|---|---|---|
| Collect better data | Include the missing cases, sample at random | Cost, sometimes ethics |
| Randomised exploration | Approve a small random slice of rejected applicants to see outcomes | Willingness to lose some money ([[bandits]]) |
| Reweighting | Give each case weight $1/P(\text{selected})$ | A model of who is selected |
| Reject inference, Heckman correction | Model the selection step explicitly | Assumptions |
| Holdout of unfiltered traffic | Keep a slice where the old rule is not applied | Operational discipline |

```python
from sklearn.linear_model import LogisticRegression
# features X_all for everyone, selected = 1 if the case made it into the labelled data
sel = LogisticRegression(max_iter=1000).fit(X_all, selected)
p_sel = sel.predict_proba(X_labelled)[:, 1]
w = 1.0 / np.clip(p_sel, 0.05, 1.0)               # inverse probability weights, clipped
model.fit(X_labelled, y_labelled, sample_weight=w)
```

Reweighting works only if selection depends on things you measured. If it depends on unmeasured traits, no reweighting can fully fix it.

**Practical habits.**

- **Evaluate on the population you will serve**, not on the convenient sample.
- **Log what you did not choose**: records of rejected or unseen cases.
- **Treat feedback loops with care**: a model that decides who gets seen then shapes its own future data ([[feedback-loops]]).

**Failure modes.** Trusting a high test score from the same biased process; clipping weights too little, so a few cases dominate; assuming "more data" will fix it.

?? Why does reweighting by 1/P(selected) help?
- It deletes the selected cases.
- *Cases that were unlikely to be selected stand in for many similar unselected ones, so the sample resembles the population.
- It makes all weights equal.
- It removes labels.
>> Giving rare-to-be-selected cases more weight restores their share of the population.

## 5
**Econometrics.** Heckman (1979) treated sample selection as a specification error and proposed a two-step correction, work for which he shared the 2000 Nobel Prize in economics. Berkson (1946) described how selection in hospital data can create associations that do not exist in the population. Hernán, Hernández-Díaz and Robins (2004) gave a unified view of selection bias using causal diagrams, showing that it arises from conditioning on a common effect ([[causality]]).

**Selective labels.** Lakkaraju and colleagues (2017) studied how to evaluate decision-making when outcomes are only observed for cases that the earlier decision-maker, such as a judge granting bail, let through. They showed that naive comparisons can be misleading, and proposed methods that account for unobserved factors.

**Web data and language models.** Bender and colleagues (2021) argued that large web-scraped text collections over-represent some groups, such as younger, English-speaking internet users, and under-represent others, so models trained on them inherit those viewpoints. Filtering for "quality" can add its own selection effects, for instance when classifiers trained on certain sources remove dialects or topics ([[web-text]], [[data-filtering]]).

**A/B tests and feedback.** Randomisation removes selection bias in an experiment, but analyses of only some users, such as those who stayed, reintroduce it ([[ab-test]]).

Open: correcting selection bias when selection depends on things nobody recorded, detecting it automatically, and avoiding the feedback loops where deployed models decide whose data exists tomorrow.

?? According to Hernán, Hernández-Díaz and Robins (2004), when does selection bias arise?
- Whenever the sample is small.
- *When the analysis is conditioned on a common effect of the exposure and the outcome (or of their causes), such as being included in the data.
- Only in medical studies.
- Only with random samples.
>> Restricting to cases that share a result can create associations that are not causal.

@@ categorical
say: Encoding categories turns labels like city or product into numbers a model can use, without inventing a false order between them.
mixup: Numbering the categories 1, 2, 3 is not harmless. It tells the model that category 3 is more than 2, and that 2 lies halfway between 1 and 3. For most categories (cities, colours, products) there is no such order, and many models will treat the numbers as if there were.
real: In 2016 Cheng Guo and Felix Berkhahn described how they used "entity embeddings" for categorical variables such as store identity and day of the week in the Kaggle Rossmann Store Sales competition. A neural network that learned a short list of numbers for each category took third place, and the learned numbers placed similar categories close to each other. The approach is now common in large recommendation and tabular systems.

## 1
Imagine sorting your friends for a party. You cannot put "Anna", "Bilal" and "Chen" on a number line and say that Bilal is the average of the other two. They are just different people.

Models, however, only take numbers. A column like "city" holds names: London, Dubai, Singapore. We must turn them into numbers. The tempting trick is London = 1, Dubai = 2, Singapore = 3. But now the model sees Dubai as sitting between London and Singapore, and Singapore as three times London. Nothing in the real world says that.

The fix is to give each city its own switch: a column per city, with 1 where it applies and 0 elsewhere. There is no order and no false distance. Choosing such a representation well is the craft of **encoding categories**.

?? What goes wrong if cities are simply numbered 1, 2, 3?
- Nothing; numbers are always fine.
- *The model may treat the numbers as an ordered scale, with false gaps and sizes.
- The file becomes too large.
- The cities are renamed.
>> Numbers carry order and distance, which categories do not have.

## 2
A **categorical feature** takes values from a set of labels with no natural size: city, product, job title, card type. To use them, you encode them as numbers.

**Common encodings.**

- **One-hot**: one 0/1 column per category. Safe and clear, but with 40,000 postcodes it needs 40,000 columns.
- **Ordinal (label) encoding**: one integer per category. Fine only when the categories have a real order (small, medium, large) or when the model is a tree that can split between them.
- **Target encoding**: replace each category with the average outcome for it (such as default rate by city), usually smoothed. Compact, powerful, easy to leak.
- **Frequency or count encoding**: how common the category is.
- **Hashing**: hash each category into one of a fixed number of columns. No lookup table, but different categories can collide.
- **Embeddings**: learn a short list of numbers for each category, trained with the model, so that similar categories get similar numbers.

**Why it matters.** Cities, products and job titles must be turned into numbers for most models, and the choice changes accuracy, size and speed. It also decides how well the model handles a category it has never seen.

**What it is not.** It is not [[cleaning]] (fixing "LONDON" versus "london"), though you do that first. It is not [[text-features|text processing]], although words can be treated as categories too.

**How to think about it.** Categories must become numbers before a model can use them, a special case of [[encoding|turning the world into numbers]]. Many useful [[features]] are categories rather than measurements. Encoding categories is part of [[feature-eng|feature engineering]]. The big shift is from fixed, hand-made encodings to learned [[embedding|embeddings]], which have largely replaced long one-hot lists in large systems: a category becomes a point in space, and distance means similarity.

?? When is simple integer encoding acceptable?
- Always.
- *When the categories have a real order, or the model is a tree that can split on the numbers.
- Never.
- Only for names.
>> Order and splits are meaningful for ordered categories and for tree models.

## 3
**One-hot, by hand.** Colour has three values.

| Colour | red | green | blue |
|---|---|---|---|
| red | 1 | 0 | 0 |
| green | 0 | 1 | 0 |
| blue | 0 | 0 | 1 |

Every pair of colours is the same distance apart, $\sqrt{2}$: no false order. With integers 1, 2, 3, red and blue would look twice as far apart as red and green.

(One column is redundant: if red and green are 0, blue must be 1. For plain linear models, dropping one column avoids a perfect redundancy, called the dummy-variable trap.)

**Target encoding with smoothing.** City A: 10 customers, 3 defaults. City B: 2 customers, 2 defaults. The overall default rate is 0.10.

- Raw averages: A $= 0.30$; B $= 1.00$. B's 100% rests on two people, which is unreliable.
- Smoothed: $\dfrac{\text{defaults} + m \times \text{overall rate}}{\text{count} + m}$ with $m = 10$.
- A: $(3 + 10 \times 0.1)/(10 + 10) = 4/20 = 0.20$.
- B: $(2 + 10 \times 0.1)/(2 + 10) = 3/12 = 0.25$.

Smoothing pulls rare categories towards the overall rate, and leaves common ones nearly unchanged.

**How many embedding numbers?** One rule of thumb (used in the fast.ai library) gives roughly $1.6 \times n^{0.56}$ for $n$ categories: for 1,000 products, $1.6 \times 47.9 \approx 77$ numbers per product, instead of 1,000 columns.

**Hashing.** Hash 40,000 postcodes into 1,024 buckets: about 39 postcodes share each bucket on average. The model cannot tell them apart, but the table is small and unseen postcodes still work.

?? Why smooth a target encoding?
- To make the numbers bigger.
- *A category with very few cases has an unreliable average, so it is pulled towards the overall rate.
- To remove categories.
- To make it an integer.
>> Two defaults out of two people is weak evidence of a 100% default rate.

## 4
```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder, TargetEncoder, StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.ensemble import HistGradientBoostingClassifier

pre = ColumnTransformer([
    ("onehot",  OneHotEncoder(handle_unknown="ignore", min_frequency=20), ["card_type", "channel"]),
    ("target",  TargetEncoder(smooth="auto", cv=5),                      ["city", "merchant"]),  # cross-fitted
    ("order",   OrdinalEncoder(categories=[ ["low", "mid", "high"] ]),     ["income_band"]),
    ("num",     StandardScaler(),                                         ["amount", "age"]),
])
clf = make_pipeline(pre, HistGradientBoostingClassifier())
```

**Choosing.**

| Situation | Good choice |
|---|---|
| Few categories (under about 20) | One-hot |
| Linear model, many categories | One-hot with rare values grouped, or target encoding done carefully |
| Tree models (random forest, boosting) | Ordinal codes, native categorical support (LightGBM, CatBoost, scikit-learn's histogram boosting), or target encoding |
| Thousands to millions of categories | Hashing or learned embeddings ([[embedding]]) |
| Truly ordered categories | Ordinal encoding with the real order |

**Leakage in target encoding.** The encoding uses the label. If you compute it on the same rows you train on, each row's own label leaks into its feature. Remedies: cross-fitting (compute each row's encoding from other folds, as scikit-learn's `TargetEncoder` does in `fit_transform`), adding noise, or using ordered statistics as CatBoost does (Prokhorenkova and colleagues, 2018) ([[leakage]]).

**Practical points.**

- **Unseen categories** will appear in production. Plan for them: an "unknown" bucket or `handle_unknown="ignore"`.
- **Rare categories**: group those with fewer than, say, 20 cases into "other".
- **Same encoding in training and serving**: store the fitted encoder ([[train-serve-skew]], [[feature-store]]).
- **Missing values** are a category of their own sometimes ([[missing-values]]).
- **Scale of embeddings**: train them with the model; for new categories, start from the average of existing ones.

**Failure modes.** Leaky target encoding that gives suspiciously great validation scores; an enormous one-hot matrix that exhausts memory; encodings that differ between training and serving.

?? Why is target encoding computed with cross-fitting?
- To make it slower.
- *So that a row's own label is not used to build its own feature, which would leak the answer.
- To increase the number of categories.
- Because one-hot cannot be used.
>> Each row's encoding must come from other rows, or the model sees its own answer.

## 5
**High-cardinality categories.** Micci-Barreca (2001) proposed the smoothed target encoding that blends a category's mean with the overall mean. Weinberger and colleagues (2009) introduced feature hashing for large-scale learning. Prokhorenkova and colleagues (2018) designed CatBoost's ordered target statistics to avoid the leakage that plain target encoding creates.

**Learned embeddings.** Guo and Berkhahn (2016) showed that learning embeddings for categories with a neural network gave better results than one-hot encoding and the learned vectors captured meaningful similarity; they also found the learned embeddings could improve other methods. Word embeddings (Mikolov and colleagues, 2013) are the same idea at scale: each word is a category, and its learned vector places similar words nearby ([[word-vectors]]). A language model's tokens are categories too, each mapped to an embedding ([[tokens]]).

**Messy strings.** Cerda and Varoquaux (2022) studied encoding high-cardinality string categories, such as job titles with typos and variants, and showed that encodings based on string similarity or language models can beat one-hot encoding without manual cleaning; their ideas appear in the skrub library.

**For recommender and ranking systems.** Billions of user and item ids are embedded in tables so large that they are split across machines, with tricks such as hashing and sharing rows ([[recommenders]], [[sharding]]).

Open: encoding new categories with no history (cold start), keeping encodings consistent as categories change meaning, and treating categories with structure, such as a hierarchy of product groups, without losing it.

?? What did Guo and Berkhahn (2016) show?
- One-hot encoding is always best.
- *Learning embeddings for categories in a neural network can beat one-hot encoding and gives vectors in which similar categories lie close.
- Categories cannot be used by neural networks.
- Embeddings need no training.
>> The network discovers a useful geometry for the categories while it learns the task.
