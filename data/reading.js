/* glassbox · going further. Where each idea is treated in six standard books, by chapter.
   Chapter pointers only; the writing on glassbox is original. Free editions are marked. */
(() => {
const BOOKS = {
  mml:   {short:'Mathematics for Machine Learning', by:'Deisenroth, Faisal and Ong (2020)', url:'https://mml-book.com', free:true},
  udl:   {short:'Understanding Deep Learning', by:'Prince (2023)', url:'https://udlbook.github.io/udlbook/', free:true},
  hml:   {short:'The Hundred-Page Machine Learning Book', by:'Burkov (2019)', url:'https://themlbook.com', free:'read first, buy later'},
  aima:  {short:'Artificial Intelligence: A Modern Approach', by:'Russell and Norvig (4th ed., 2020)', url:'https://aima.cs.berkeley.edu'},
  homl:  {short:'Hands-On Machine Learning', by:'Géron (2nd ed., 2019)', url:'https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/'},
  psds:  {short:'Practical Statistics for Data Scientists', by:'Bruce and Bruce (2017)', url:'https://www.oreilly.com/library/view/practical-statistics-for/9781491952955/'}
};
/* book: [[chapter, title, [ideas]]]. Built from the books’ section headings matched to the genome, plus curated whole-chapter topics. */
const MAP = {
 "aima": [
  [
   1,
   "Introduction",
   [
    "ai",
    "alignment"
   ]
  ],
  [
   2,
   "Intelligent agents",
   [
    "agent",
    "rational-agent",
    "environments"
   ]
  ],
  [
   3,
   "Solving problems by searching",
   [
    "state-space",
    "astar",
    "bfs-dfs",
    "heuristics"
   ]
  ],
  [
   4,
   "Search in complex environments",
   [
    "local-search",
    "classical-planning",
    "pomdp",
    "search"
   ]
  ],
  [
   5,
   "Adversarial search and games",
   [
    "game-theory",
    "game-search",
    "heuristics",
    "mcts",
    "chance-games"
   ]
  ],
  [
   6,
   "Constraint satisfaction problems",
   [
    "csp",
    "propagation",
    "backtracking",
    "local-search"
   ]
  ],
  [
   7,
   "Logical agents",
   [
    "facts",
    "logic",
    "propositional",
    "theorem-proving",
    "sat"
   ]
  ],
  [
   8,
   "First-order logic",
   [
    "logic",
    "first-order",
    "knowledge-engineering"
   ]
  ],
  [
   9,
   "Inference in first-order logic",
   [
    "first-order",
    "chaining",
    "theorem-proving"
   ]
  ],
  [
   10,
   "Knowledge representation",
   [
    "ontologies",
    "categories",
    "events-time",
    "default-reasoning"
   ]
  ],
  [
   11,
   "Automated planning",
   [
    "classical-planning",
    "heuristics",
    "hierarchical-planning",
    "scheduling-time"
   ]
  ],
  [
   12,
   "Quantifying uncertainty",
   [
    "probability",
    "independence",
    "bayes",
    "naive-bayes"
   ]
  ],
  [
   13,
   "Probabilistic reasoning",
   [
    "bayes-nets",
    "approx-inference",
    "causality"
   ]
  ],
  [
   14,
   "Probabilistic reasoning over time",
   [
    "time-models",
    "hmm",
    "kalman",
    "bayes-nets"
   ]
  ],
  [
   15,
   "Probabilistic programming",
   [
    "prob-programs",
    "time-models"
   ]
  ],
  [
   16,
   "Making simple decisions",
   [
    "utility",
    "decision-networks",
    "value-of-information"
   ]
  ],
  [
   17,
   "Making complex decisions",
   [
    "mdp",
    "value-iteration",
    "bandits",
    "pomdp"
   ]
  ],
  [
   18,
   "Multiagent decision making",
   [
    "multi-agent",
    "game-theory"
   ]
  ],
  [
   19,
   "Learning from examples",
   [
    "learning",
    "supervised",
    "trees",
    "cross-validation",
    "logistic",
    "neighbours",
    "ensembles",
    "tech-debt"
   ]
  ],
  [
   20,
   "Learning probabilistic models",
   [
    "bayesian-ml",
    "mle",
    "em"
   ]
  ],
  [
   21,
   "Deep learning",
   [
    "network",
    "computation-graph",
    "convolution",
    "optimisers",
    "generalisation",
    "sequence-nets",
    "transfer"
   ]
  ],
  [
   22,
   "Reinforcement learning",
   [
    "reinforcement",
    "deep-rl",
    "policy-gradient"
   ]
  ],
  [
   23,
   "Natural language processing",
   [
    "language-model",
    "n-grams",
    "nlp-tasks"
   ]
  ],
  [
   24,
   "Deep learning for natural language processing",
   [
    "word-vectors",
    "sequence-nets",
    "seq2seq",
    "transformer",
    "pretraining"
   ]
  ],
  [
   25,
   "Computer vision",
   [
    "vision",
    "images",
    "detection"
   ]
  ],
  [
   26,
   "Robotics",
   [
    "robotics",
    "reinforcement"
   ]
  ],
  [
   27,
   "Philosophy, ethics and safety of AI",
   [
    "ai",
    "fairness"
   ]
  ]
 ],
 "udl": [
  [
   1,
   "Introduction",
   [
    "supervised",
    "unsupervised",
    "reinforcement",
    "fairness"
   ]
  ],
  [
   2,
   "Supervised learning",
   [
    "supervised",
    "regression"
   ]
  ],
  [
   3,
   "Shallow neural networks",
   [
    "neuron",
    "universal-approx",
    "network"
   ]
  ],
  [
   4,
   "Deep neural networks",
   [
    "network"
   ]
  ],
  [
   5,
   "Loss functions",
   [
    "mle",
    "regression",
    "logistic",
    "multiclass",
    "network",
    "cross-entropy"
   ]
  ],
  [
   6,
   "Fitting models",
   [
    "gradient-descent",
    "sgd",
    "optimisers",
    "hyperparameters"
   ]
  ],
  [
   7,
   "Gradients and initialisation",
   [
    "convexity",
    "backprop",
    "initialisation"
   ]
  ],
  [
   8,
   "Measuring performance",
   [
    "fitting",
    "bias-variance",
    "double-descent",
    "hyperparameters",
    "test-set",
    "overfitting",
    "underfitting"
   ]
  ],
  [
   9,
   "Regularisation",
   [
    "regularisation",
    "augmentation"
   ]
  ],
  [
   10,
   "Convolutional networks",
   [
    "convolution",
    "pooling"
   ]
  ],
  [
   11,
   "Residual networks",
   [
    "residual",
    "vanishing",
    "normalisation",
    "cnn-architectures"
   ]
  ],
  [
   12,
   "Transformers",
   [
    "tokens",
    "qkv",
    "transformer",
    "masked-lm",
    "model-families",
    "seq2seq",
    "long-context",
    "vit",
    "attention",
    "multi-head",
    "positions",
    "language-model"
   ]
  ],
  [
   13,
   "Graph neural networks",
   [
    "graphs",
    "network",
    "convolution",
    "gnn"
   ]
  ],
  [
   14,
   "Unsupervised learning",
   [
    "unsupervised",
    "generative"
   ]
  ],
  [
   15,
   "Generative adversarial networks",
   [
    "gan"
   ]
  ],
  [
   16,
   "Normalising flows",
   [
    "flows",
    "network"
   ]
  ],
  [
   17,
   "Variational autoencoders",
   [
    "gmm",
    "vae"
   ]
  ],
  [
   18,
   "Diffusion models",
   [
    "training-loop",
    "diffusion",
    "vae"
   ]
  ],
  [
   19,
   "Reinforcement learning",
   [
    "mdp",
    "reinforcement",
    "q-learning",
    "policy-gradient",
    "actor-critic"
   ]
  ],
  [
   20,
   "Why does deep learning work?",
   [
    "double-descent",
    "loss-landscape",
    "generalisation",
    "universal-approx"
   ]
  ],
  [
   21,
   "Deep learning and ethics",
   [
    "alignment",
    "deepfakes",
    "ai-society",
    "values",
    "governance"
   ]
  ]
 ],
 "hml": [
  [
   1,
   "Introduction",
   [
    "learning",
    "supervised",
    "generalisation"
   ]
  ],
  [
   2,
   "Notation and definitions",
   [
    "random-variables",
    "sampling-distribution",
    "bayes",
    "mle",
    "classification",
    "neighbours",
    "network"
   ]
  ],
  [
   3,
   "Fundamental algorithms",
   [
    "regression",
    "logistic",
    "trees",
    "svm",
    "neighbours"
   ]
  ],
  [
   4,
   "Anatomy of a learning algorithm",
   [
    "training-loop",
    "gradient-descent",
    "tech-debt",
    "optimisers"
   ]
  ],
  [
   5,
   "Basic practice",
   [
    "feature-eng",
    "model",
    "validation-set",
    "underfitting",
    "regularisation",
    "metrics",
    "hyperparameters"
   ]
  ],
  [
   6,
   "Neural networks and deep learning",
   [
    "network"
   ]
  ],
  [
   7,
   "Problems and solutions",
   [
    "kernels",
    "multiclass",
    "anomaly",
    "multilabel",
    "ensembles",
    "sequence-nets",
    "seq2seq",
    "few-labels",
    "supervised",
    "in-context"
   ]
  ],
  [
   8,
   "Advanced practice",
   [
    "imbalance",
    "ensembles",
    "training-loop",
    "dropout",
    "network",
    "transfer",
    "big-o"
   ]
  ],
  [
   9,
   "Unsupervised learning",
   [
    "gmm",
    "clustering",
    "dim-reduction",
    "anomaly"
   ]
  ],
  [
   10,
   "Other forms of learning",
   [
    "metric-learning",
    "ranking",
    "recommenders",
    "supervised"
   ]
  ],
  [
   11,
   "Conclusion",
   [
    "topic-models",
    "gaussian-processes",
    "glm",
    "bayes-nets",
    "mcmc",
    "genetic",
    "reinforcement"
   ]
  ]
 ],
 "homl": [
  [
   1,
   "The machine learning landscape",
   [
    "learning",
    "test-set"
   ]
  ],
  [
   2,
   "End-to-end machine learning project",
   [
    "data",
    "business-metrics",
    "ingestion",
    "optimisers",
    "fitting",
    "hyperparameters",
    "monitoring",
    "eda",
    "cleaning",
    "feature-eng",
    "feature-scaling",
    "missing-values",
    "categorical",
    "test-set"
   ]
  ],
  [
   3,
   "Classification",
   [
    "classification",
    "metrics",
    "multiclass",
    "error-analysis",
    "multilabel",
    "confusion-matrix",
    "precision-recall",
    "roc-auc",
    "thresholds"
   ]
  ],
  [
   4,
   "Training models",
   [
    "regression",
    "gradient-descent",
    "polynomial",
    "learning-curves",
    "regularisation",
    "logistic"
   ]
  ],
  [
   5,
   "Support vector machines",
   [
    "classification",
    "svm"
   ]
  ],
  [
   6,
   "Decision trees",
   [
    "trees",
    "algorithm",
    "big-o",
    "split-criteria",
    "regularisation",
    "regression"
   ]
  ],
  [
   7,
   "Ensemble learning and random forests",
   [
    "ensembles",
    "bagging",
    "random-forests",
    "boosting",
    "stacking"
   ]
  ],
  [
   8,
   "Dimensionality reduction",
   [
    "curse-dim",
    "dim-reduction",
    "kernels"
   ]
  ],
  [
   9,
   "Unsupervised learning techniques",
   [
    "clustering",
    "gmm"
   ]
  ],
  [
   10,
   "Introduction to artificial neural networks",
   [
    "neuron",
    "frameworks",
    "hyperparameters"
   ]
  ],
  [
   11,
   "Training deep neural networks",
   [
    "vanishing",
    "transfer",
    "optimisers",
    "dropout"
   ]
  ],
  [
   12,
   "Custom models and training with TensorFlow",
   [
    "frameworks",
    "computation-graph"
   ]
  ],
  [
   13,
   "Loading and preprocessing data",
   [
    "dataloaders",
    "data-formats",
    "feature-eng",
    "feature-store"
   ]
  ],
  [
   14,
   "Deep computer vision using CNNs",
   [
    "convolution",
    "pooling",
    "cnn-architectures",
    "transfer",
    "detection",
    "segmentation"
   ]
  ],
  [
   15,
   "Processing sequences using RNNs and CNNs",
   [
    "sequence-nets",
    "bptt",
    "time-series",
    "lstm"
   ]
  ],
  [
   16,
   "Natural language processing with RNNs and attention",
   [
    "n-grams",
    "nlp-tasks",
    "seq2seq",
    "attention",
    "language-model"
   ]
  ],
  [
   17,
   "Autoencoders and GANs",
   [
    "autoencoders",
    "vae",
    "gan"
   ]
  ],
  [
   18,
   "Reinforcement learning",
   [
    "reinforcement",
    "policy-gradient",
    "environments",
    "mdp",
    "td-learning",
    "q-learning",
    "deep-rl"
   ]
  ],
  [
   19,
   "Training and deploying models at scale",
   [
    "model-servers",
    "edge",
    "gpu",
    "data-parallel",
    "model-api",
    "docker",
    "model-parallel",
    "quantisation"
   ]
  ]
 ],
 "mml": [
  [
   2,
   "Linear algebra",
   [
    "inverse",
    "matrix",
    "vector-spaces"
   ]
  ],
  [
   3,
   "Analytic geometry",
   [
    "norms",
    "similarity",
    "orthogonality",
    "projection",
    "matrix"
   ]
  ],
  [
   4,
   "Matrix decompositions",
   [
    "determinant",
    "eigen",
    "svd",
    "low-rank"
   ]
  ],
  [
   5,
   "Vector calculus",
   [
    "derivative",
    "partial-derivative",
    "jacobian",
    "autodiff",
    "hessian",
    "taylor"
   ]
  ],
  [
   6,
   "Probability and distributions",
   [
    "probability",
    "densities",
    "bayes",
    "gaussian",
    "dist-zoo",
    "change-of-variables"
   ]
  ],
  [
   7,
   "Continuous optimisation",
   [
    "gradient-descent",
    "lagrange",
    "convexity"
   ]
  ],
  [
   8,
   "When models meet data",
   [
    "model",
    "learning",
    "mle",
    "bayesian-ml",
    "bayes-nets",
    "cross-validation",
    "parameters",
    "loss",
    "generalisation"
   ]
  ],
  [
   9,
   "Linear regression",
   [
    "regression",
    "mle",
    "projection",
    "fitting",
    "closed-form"
   ]
  ],
  [
   10,
   "Dimensionality reduction with PCA",
   [
    "pca",
    "projection",
    "gmm"
   ]
  ],
  [
   11,
   "Density estimation with Gaussian mixtures",
   [
    "gmm",
    "mle",
    "em"
   ]
  ],
  [
   12,
   "Classification with support vector machines",
   [
    "svm",
    "kernels"
   ]
  ]
 ],
 "psds": [
  [
   1,
   "Exploratory data analysis",
   [
    "eda",
    "average",
    "correlation",
    "outliers"
   ]
  ],
  [
   2,
   "Data and sampling distributions",
   [
    "data-bias",
    "selection-bias",
    "regression-to-mean",
    "sampling-distribution",
    "clt",
    "bootstrap",
    "confidence-intervals"
   ]
  ],
  [
   3,
   "Statistical experiments and significance testing",
   [
    "ab-test",
    "hypothesis-tests",
    "bandits",
    "multiple-testing",
    "power",
    "permutation-test",
    "group-tests"
   ]
  ],
  [
   4,
   "Regression and prediction",
   [
    "regression",
    "glm",
    "polynomial"
   ]
  ],
  [
   5,
   "Classification",
   [
    "classification",
    "naive-bayes",
    "logistic",
    "imbalance",
    "roc-auc",
    "precision-recall",
    "confusion-matrix"
   ]
  ],
  [
   6,
   "Statistical machine learning",
   [
    "neighbours",
    "trees",
    "ensembles",
    "boosting",
    "bagging",
    "random-forests"
   ]
  ],
  [
   7,
   "Unsupervised learning",
   [
    "pca",
    "clustering",
    "k-means",
    "hierarchical-clustering",
    "gmm"
   ]
  ]
 ]
};
const byIdea = {};
Object.entries(MAP).forEach(([b, chs]) => chs.forEach(([n, title, ids]) => ids.forEach(id => {
  if (!GBO.byId[id]) throw new Error(`Reading list points at unknown idea ${id}`);
  (byIdea[id] = byIdea[id] || []).push({book: b, ch: n, title});
})));
GBO.READING = {BOOKS, MAP, byIdea};
})();
