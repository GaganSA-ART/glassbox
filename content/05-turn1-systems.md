@@ python
say: Python is the programming language most AI work is written in: easy to read, with fast libraries underneath.
mixup: Python itself is slow at heavy arithmetic. AI code is fast because Python hands the number-crunching to libraries written in C, C++ and CUDA.
real: Guido van Rossum started Python as a hobby project over Christmas 1989 and released it in 1991. By GitHub's 2024 Octoverse report it had become the most used language on the platform, overtaking JavaScript, driven largely by data science and AI projects.

## 1
A computer only does exactly what it is told. To tell it, you write instructions in a programming language.

**Python** is a language designed to be easy for people to read. A line like `total = price * quantity` says what it means.

Almost every AI system you have heard of was built with Python. Not because Python does the heavy maths itself, but because it is a friendly way to tell much faster tools what to do.

?? Why is Python so popular for AI?
- It is the fastest language at maths.
- *It is easy to read and write, and it controls very fast libraries that do the heavy work.
- Computers only understand Python.
- It was invented for AI.
>> Python is the steering wheel; the engine is written in faster languages.

## 2
**Python** is a general-purpose programming language known for clear, readable code. In AI it plays the role of a **glue language**: you write short Python programs that call powerful [[packages|libraries]].

The core pieces you meet first:

- **Values and variables**: `size = 70`, `name = "Asha"`.
- **Lists and dictionaries**: `[1, 2, 3]`, `{"size": 70, "rooms": 2}`.
- **Functions**: reusable steps, `def predict(size): return 3 * size + 50`.
- **Loops and conditions**: `for`, `if`.
- **Imports**: `import numpy as np` brings in a library.

The libraries matter most: NumPy for [[arrays]], pandas for [[tables]], scikit-learn for classic models, and PyTorch or JAX for neural networks. They do the arithmetic in compiled code, often on [[gpu|GPUs]], so a few lines of Python can drive enormous computations.

?? In `def predict(size): return 3 * size + 50`, what is `predict`?
- A variable holding a number.
- *A function that takes a size and returns a predicted price.
- A library.
- A loop.
>> `def` defines a reusable function.

## 3
**The same task, two ways.** Add 1 to ten million numbers.

```python
import time, numpy as np
xs = list(range(10_000_000))
t = time.time(); ys = [x + 1 for x in xs]; print(time.time() - t)   # roughly 0.5 s
a = np.arange(10_000_000)
t = time.time(); b = a + 1; print(time.time() - t)                 # roughly 0.01 s
```

The NumPy version is tens of times faster. A Python loop handles each number as a separate object, checking its type every time. NumPy stores the numbers in one tight block of memory and runs a single compiled loop over it ([[arrays]]).

**The lesson that shapes all AI code:** avoid Python loops over data; express the work as whole-array operations and let the library do it. This is called **vectorisation** ([[vector]]).

**A first model in a few lines:**

```python
from sklearn.linear_model import LinearRegression
model = LinearRegression().fit(X_train, y_train)
model.predict(X_new)
```

?? Why is `a + 1` on a NumPy array so much faster than a Python loop?
- NumPy skips half the numbers.
- *NumPy stores numbers in one block and runs one compiled loop, instead of handling each number as a separate Python object.
- Python loops are broken.
- NumPy uses a different kind of addition.
>> Moving the loop into compiled code removes per-item overhead.

## 4
**What engineers need to know:**

- **The interpreter and the GIL.** The standard Python (CPython) runs bytecode in an interpreter. Its global interpreter lock has historically allowed only one thread to run Python code at a time, so CPU-heavy Python code does not speed up with threads; libraries release the lock in compiled code, and processes or async are used for concurrency ([[threads-async]], [[os-processes]]). Python 3.13 introduced an experimental build without the lock.
- **Types.** Python is dynamically typed, but type hints with checkers such as mypy catch many errors before running.
- **Environments.** Each project needs its own set of library versions ([[laptop-env]], [[packages]]).
- **From research to production.** The same Python model code is often wrapped in a web service ([[model-api]]), or exported to formats that run without Python for speed.

```python
from dataclasses import dataclass
@dataclass
class House:
    size: float
    rooms: int
def predict(h: House) -> float:
    return 3.0 * h.size + 10.0 * h.rooms + 50.0
```

?? Why doesn't adding threads speed up a CPU-heavy pure-Python loop in standard Python?
- Threads are not supported.
- *The global interpreter lock lets only one thread run Python bytecode at a time.
- Python has no loops.
- The operating system blocks threads.
>> Pure-Python work is serialised by the lock; compiled libraries or processes get around it.

## 5
**Why Python won AI.** Not speed but ecosystem: NumPy (2006, building on Numeric and Numarray), SciPy, scikit-learn (2007 onwards), and then deep learning frameworks that chose Python front ends (Theano, then TensorFlow in 2015, PyTorch in 2016). PyTorch's eager, Pythonic style made experiments easy to write and debug and it became the dominant research framework.

**Python as a front end for compilers.** Modern frameworks capture Python code into graphs and compile them for accelerators: JAX traces functions to XLA; `torch.compile` (PyTorch 2.0, 2023) captures and fuses operations. Triton (Tillet and colleagues, 2019) lets researchers write GPU kernels in a Python-like language ([[kernels]]).

**Challengers.** Mojo aims at Python syntax with systems-level speed; Julia offers fast scientific computing natively; Rust increasingly powers Python tools (for example the Polars data frame library and the uv package manager).

**Free-threaded Python** (PEP 703) is gradually removing the global interpreter lock, which may change how Python handles parallel data loading and serving.

Open: whether AI code generation, now often writing the Python itself, changes which languages people need to learn.

?? What does `torch.compile` do?
- Converts Python to Java.
- *Captures Python model code into a graph and compiles fused operations for faster execution.
- Removes the need for a GPU.
- Checks the code for spelling.
>> It keeps Python's convenience while generating faster code underneath.

@@ notebook
say: A notebook mixes code, results, charts and notes in one document you run piece by piece.
mixup: A notebook's cells can be run in any order, so what you see on screen may not match what happens if you run it from the top. That is a feature for exploring and a trap for sharing.
real: When LIGO announced the first detection of gravitational waves in 2016, it released the data together with a Jupyter notebook that let anyone reproduce the key signal-processing steps. Yet a study of over a million notebooks on GitHub (Pimentel and colleagues, 2019) found only about a quarter ran without errors and around 4% reproduced their saved results.

## 1
Picture a lab notebook where, next to your notes, you can press a button and the experiment runs right there on the page, drawing its graph underneath.

That is a **notebook** in programming. You write a few lines of code, run them, and the answer or chart appears just below. Then you write a little more.

It is how most people first explore data and try out AI models: one small step at a time, seeing each result before taking the next.

?? What makes a notebook different from an ordinary program file?
- It cannot run code.
- *Code, results, charts and notes sit together and run in small pieces.
- It only stores text.
- It runs everything at once and hides the results.
>> Seeing each result next to its code is what makes notebooks good for exploring.

## 2
A **notebook** (Jupyter is the most common kind; Google Colab is a hosted version) is a document made of **cells**:

- **Code cells**, which you run one at a time; output appears beneath.
- **Text cells**, written in Markdown, for explanations, headings and maths.

Behind the notebook is a **kernel**: a running [[python|Python]] process that remembers every variable you have created. That memory is what makes notebooks quick for [[eda|exploring data]]: load the data once, then try a dozen plots without reloading.

The same memory causes trouble. Run cells out of order, delete a cell that defined something, or edit a cell above, and the notebook's visible code no longer matches its state. Good practice: regularly **restart and run all** to check the notebook works from the top.

?? You deleted the cell that loaded the data, but later cells still work. Why?
- The data was saved in the cell's text.
- *The kernel still holds the data in memory from when the cell was run.
- Notebooks do not need data.
- The later cells reloaded it.
>> The kernel's memory outlives the cells; restarting reveals the gap.

## 3
**Notebooks are excellent for:**

- Exploring and plotting data.
- Trying out models quickly.
- Teaching and explanation: code and narrative together.
- Sharing an analysis with its results.

**They are poor for:**

- Code that must run reliably and repeatedly, such as training pipelines and services.
- Version control: notebook files store outputs and metadata in JSON, so changes are hard to review in [[git]].
- Testing and reuse.

**A healthy workflow:** explore in a notebook; once code settles, move it into ordinary `.py` modules with functions and tests; import those back into the notebook. The notebook becomes a thin report on top of tested code.

```python
# in the notebook
%load_ext autoreload
%autoreload 2
from houses.features import build_features   # code lives in houses/features.py
df = build_features(raw)
```

?? Why move settled code out of notebooks into ordinary Python files?
- Notebooks cannot run Python.
- *Plain files are easier to test, review in version control, reuse and run reliably in pipelines.
- Python files run faster on screen.
- It deletes the outputs.
>> Notebooks suit exploration; production code needs structure.

## 4
**Making notebooks reproducible:**

- **Restart and run all** before sharing; tools such as `nbval` run notebooks as tests.
- **Pin the environment** alongside the notebook ([[laptop-env]], [[reproducible]]).
- **Set random seeds** and record data versions ([[data-versioning]]).
- **Strip outputs** before committing (`nbstripout`), or pair notebooks with plain-text versions (Jupytext), so diffs are readable.
- **Parameterise** with tools such as Papermill to run the same notebook on different inputs as a batch job.

**Notebooks in teams and platforms.** Hosted notebooks (Colab, Databricks, SageMaker, Vertex AI) give access to [[gpu|GPUs]] and shared data. They also blur the line between exploration and production, which is why many teams forbid scheduling notebooks as production jobs, or require them to pass the same tests as other code ([[ci-cd]]).

**Security.** A notebook runs arbitrary code with your permissions; opening an untrusted notebook and running it is like running an untrusted program.

?? What does stripping outputs before committing a notebook achieve?
- It deletes the code.
- *It keeps version control diffs small and readable, and avoids committing data or secrets that appeared in outputs.
- It makes the notebook run faster.
- It encrypts the notebook.
>> Outputs are large, noisy in diffs, and can leak sensitive values.

## 5
**History.** Notebooks trace back to Mathematica (1988) and Maple; IPython (Fernando Pérez, 2001) grew into the Jupyter project in 2014, named for Julia, Python and R. Knuth's literate programming (1984), programs written as essays for people, is the philosophical ancestor.

**Evidence on quality.** Pimentel and colleagues (2019) analysed about 1.4 million notebooks on GitHub: most could not be run as saved, often because of missing dependencies, hidden state or out-of-order cells, and only a few percent reproduced their results. Studies of data scientists' practices (for example Kery and colleagues, 2018) found notebooks valued for exploration but often messy.

**Reactive notebooks.** Observable, Pluto.jl and marimo re-run dependent cells automatically when one changes, removing hidden state by design, so the notebook always reflects running it from scratch.

**AI in the notebook.** Code assistants now write and run cells; agents can carry out whole analyses, which raises fresh questions of verification: the notebook becomes a record of what the agent did ([[agent-tracing]]).

Open: making exploratory computation both fluid and reproducible by default.

?? How do reactive notebooks such as marimo or Pluto avoid hidden state?
- They save nothing.
- *They automatically re-run every cell that depends on a changed cell, so results always match the code.
- They forbid variables.
- They run cells only once.
>> Dependency tracking keeps the visible code and the state in step.

@@ parallelism
say: Parallelism means doing many pieces of work at the same time instead of one after another.
mixup: More workers do not always mean proportionally faster. Some steps must wait for others, and the parts that cannot be split limit the total speed-up.
real: AlexNet, the network that won the 2012 ImageNet competition, was trained on two consumer NVIDIA GTX 580 graphics cards for about five to six days, with the network split between them. A single modern NVIDIA H100 has 16,896 CUDA cores, built to perform the same kind of arithmetic on thousands of numbers at once.

## 1
Imagine marking 1,000 exam papers. One teacher working alone takes days. A hundred teachers, each marking ten papers, finish in an afternoon.

Doing many things at the same time is **parallelism**.

AI needs huge amounts of simple arithmetic, and most of it can be split up just like the exam papers. That is why AI runs on special chips with thousands of small workers inside, all calculating at once.

?? Why can marking exams be split across many teachers so easily?
- Teachers are faster in groups.
- *Each paper can be marked independently of the others.
- Exams are short.
- Only one teacher can mark at a time.
>> Independent pieces of work can be done at the same time.

## 2
**Parallelism** is running several computations simultaneously. Computers do it at several levels:

- **Within a core**: one instruction processes several numbers at once (vector instructions).
- **Across cores**: a laptop CPU has a handful to a few dozen cores, each running its own work.
- **On a GPU**: thousands of simpler cores run the same operation on different data, ideal for the [[matrix]] arithmetic in AI ([[gpu]]).
- **Across machines**: many computers work on one job, linked by fast networks.

AI is unusually parallel because its core operations, multiplying and adding large [[arrays]] of numbers, can be split into independent pieces. Training a large model on thousands of GPUs at once is only possible because of this.

The limit is the work that cannot be split, and the time spent coordinating workers and moving data between them.

?? Why are GPUs well suited to AI?
- They have one extremely fast core.
- *They have thousands of cores running the same operation on many numbers at once, which matches AI's matrix arithmetic.
- They have more storage.
- They do not use electricity.
>> AI's work is mostly the same simple operation repeated on huge arrays.

## 3
**Amdahl's law.** If a fraction $p$ of a job can be parallelised across $n$ workers, the best speed-up is

$$S = \frac{1}{(1-p) + p/n}$$

**A worked example.** 95% of a job parallelises ($p = 0.95$):

| Workers | Speed-up |
|---|---|
| 2 | 1.9× |
| 10 | 6.9× |
| 100 | 16.8× |
| ∞ | 20× |

The 5% that must run serially caps the speed-up at 20× however many workers you add.

**Kinds of parallel work in AI:**

- **Data parallelism**: every worker has a copy of the model and processes a different slice of the data; their [[gradient|gradients]] are averaged.
- **Model parallelism**: the model is too big for one device, so its layers or matrices are split across devices ([[sharding]]).
- **Pipeline parallelism**: devices handle successive layers, passing work along like an assembly line.

?? A job is 90% parallelisable. What is the maximum possible speed-up with unlimited workers?
- 9×
- *10×
- 90×
- Unlimited
>> 1 / (1 − 0.9) = 10.

## 4
```python
from concurrent.futures import ProcessPoolExecutor
import numpy as np

def score(chunk):                       # CPU-bound work on one chunk
    return np.sqrt(chunk).sum()

chunks = np.array_split(np.random.rand(40_000_000), 8)
with ProcessPoolExecutor(max_workers=8) as ex:
    total = sum(ex.map(score, chunks))

import torch
x = torch.randn(8192, 8192, device="cuda")
y = x @ x                               # one call, thousands of GPU cores
```

**Practical rules:**

- **Threads versus processes.** In Python, CPU-heavy pure-Python work needs processes; I/O-bound work (downloading, waiting on APIs) suits threads or async ([[threads-async]]).
- **Keep the GPU fed.** Data loading in parallel worker processes, so the GPU never waits for input.
- **Batching** turns many small requests into one large parallel operation, raising throughput in training and serving ([[batching]]).
- **Communication costs.** Averaging gradients across machines needs fast interconnects; poor networking can erase the gain from more GPUs ([[data-parallel]]).
- **Determinism.** Parallel floating-point additions can happen in different orders and give slightly different results, which complicates exact reproducibility ([[reproducible]]).

?? Why can a parallel training run give slightly different results each time even with the same seed?
- GPUs are faulty.
- *Floating-point addition is not exactly associative, and parallel reductions may add numbers in different orders.
- Seeds do not work on GPUs.
- The data changes.
>> (a + b) + c can differ from a + (b + c) in the last bits when rounding is involved.

## 5
**Scaling laws of parallel work.** Amdahl (1967) bounded speed-up for fixed problems; Gustafson (1988) observed that people use more processors to solve bigger problems, so scaled speed-up can grow nearly linearly, which is closer to how AI uses compute.

**Training frontier models** combines data, tensor, pipeline and sequence parallelism, plus sharded optimiser states (ZeRO; Rajbhandari and colleagues, 2020), across tens of thousands of accelerators. Megatron-LM (Shoeybi and colleagues, 2019) popularised splitting individual matrix multiplications across GPUs. Failures become routine at this scale: Meta's report on training Llama 3 405B over 54 days noted hundreds of unexpected interruptions, most hardware-related.

**Hardware.** NVIDIA's tensor cores, Google's TPUs (systolic arrays; Jouppi and colleagues, 2017) and other accelerators specialise in dense matrix arithmetic; the bottleneck increasingly shifts from arithmetic to memory bandwidth and interconnect ([[memory-hierarchy]]).

**Parallel algorithms.** The transformer itself was designed partly for parallelism: unlike recurrent networks, it processes all positions of a sequence at once during training ([[attention]]).

Open: training methods that need less communication between workers, so models can be trained across data centres or loosely connected machines.

?? Why was the transformer architecture easier to train in parallel than recurrent networks?
- It has fewer parameters.
- *It processes all positions of a sequence at once during training, instead of one step after another.
- It uses no matrices.
- It needs no GPUs.
>> Removing the step-by-step dependence lets every position be computed simultaneously.

@@ arrays
say: An array is a grid of numbers of one type stored together, the basic container for data in AI code.
mixup: An array is not a Python list. A list can hold anything, scattered in memory; an array holds one type of number in one block, which is what makes it fast.
real: The 2020 paper describing NumPy in Nature highlighted that NumPy arrays underpinned the image processing behind the first picture of a black hole, released by the Event Horizon Telescope in 2019, and the analysis behind the first detection of gravitational waves.

## 1
An egg box holds eggs in neat rows. Every slot is the same size, and you can say "row 2, slot 3" to find any egg.

An **array** is like that egg box, but for numbers. A list of temperatures is a row. A spreadsheet of numbers is a grid. A colour photo is a stack of three grids: red, green and blue.

Because every number sits in a neat, predictable place, a computer can work through millions of them very quickly.

?? How might a black-and-white photo be stored as an array?
- As a single number.
- *As a grid of numbers, one per pixel, giving its brightness.
- As a sentence.
- As a list of colours' names.
>> Each pixel's brightness sits at its row and column.

## 2
An **array** is a collection of numbers, all of the same type, arranged in one or more dimensions:

- **1-D**: a [[vector]], such as one house's features.
- **2-D**: a [[matrix]], such as a table of many houses.
- **3-D and more**: a stack of matrices, such as a batch of colour images (images × height × width × colour). These are often called **tensors** ([[tensors]]).

Every array has a **shape** (the size along each dimension) and a **type** (such as 32-bit floating point).

In Python, NumPy provides arrays; PyTorch and JAX provide the same idea on [[gpu|GPUs]]. Operations apply to whole arrays at once: `a + b`, `a * 2`, `a.mean()`, without writing loops. That style, called vectorisation, is both shorter and far faster than looping in [[python|Python]].

?? A batch of 32 colour images, each 224 × 224 pixels, is stored as one array. What is a likely shape?
- (32,)
- (224, 224)
- *(32, 224, 224, 3)
- (3,)
>> Images × height × width × colour channels.

## 3
**Shapes are where most bugs live.** Get into the habit of printing them.

```python
import numpy as np
X = np.array([[70, 2, 8], [120, 4, 12], [90, 3, 5]], dtype=np.float32)
X.shape            # (3, 3): 3 houses, 3 features
X[0]               # first house: [70, 2, 8]
X[:, 0]            # every house's size: [70, 120, 90]
X.mean(axis=0)     # average of each feature
X > 80             # a True/False array of the same shape
X[X[:, 0] > 80]    # houses bigger than 80
```

**Broadcasting.** When shapes differ, NumPy stretches the smaller one where it can. Subtracting each column's mean:

```python
X_centred = X - X.mean(axis=0)     # (3, 3) minus (3,) → each row minus the means
```

This is exactly the first step of [[feature-scaling]].

**Axis confusion** is the classic mistake: `axis=0` works down the rows (one result per column), `axis=1` across the columns (one result per row).

?? For an array of shape (1000, 5), what shape does `X.mean(axis=0)` return?
- (1000,)
- *(5,)
- (1000, 5)
- A single number.
>> Averaging down the rows leaves one value per column.

## 4
**Memory layout.** An array is a block of memory plus metadata: type, shape and **strides** (how many bytes to step to reach the next element along each dimension). Slicing and transposing usually create **views** that share memory, rather than copies, which is fast but means changing a view changes the original.

```python
a = np.arange(12, dtype=np.float32).reshape(3, 4)
v = a[:, 1]          # a view, no copy
v[0] = 99            # also changes a[0, 1]
a.T.flags["C_CONTIGUOUS"]   # False: transposed view has different strides
```

**Types and memory.** One million float32 values take 4 MB; float64 takes 8 MB; float16 or bfloat16 take 2 MB ([[floating-point]]). Choosing the type is a trade between memory, speed and precision ([[mixed-precision]]).

**Devices.** PyTorch tensors live on a device; moving data between CPU and GPU memory is slow relative to computing on it, so pipelines keep data on the GPU as long as possible ([[memory-hierarchy]]).

**Interoperability.** Standards such as DLPack and the Arrow format let libraries share arrays without copying.

?? Why can modifying a slice of a NumPy array unexpectedly change the original?
- NumPy has a bug.
- *Basic slices are views that share the same memory as the original array.
- Arrays are always copied.
- Slices are read-only.
>> A view is a different window onto the same bytes.

## 5
**History.** APL (Iverson, 1962) introduced whole-array programming; MATLAB, then Numeric and NumPy (Oliphant, 2006), brought it to scientific computing. Harris and colleagues (2020, *Nature*) describe NumPy's design and influence across science.

**The array API standard.** As NumPy, PyTorch, JAX, CuPy and others proliferated, the Python array API standard (from 2020) defined common functions so code can run on any compliant library.

**Named and typed dimensions.** Shape bugs are so common that proposals such as named tensors, einops (Rogozhnikov, 2022) for readable reshaping, and shape-typing tools try to make the meaning of each axis explicit.

```python
from einops import rearrange
patches = rearrange(images, "b (h p1) (w p2) c -> b (h w) (p1 p2 c)", p1=16, p2=16)
```

**Compilers for arrays.** XLA, TVM and Triton compile array programs into fused GPU kernels, removing intermediate arrays from memory. For large models, the cost of moving arrays between memory levels often matters more than the arithmetic itself ([[kernels]]).

Open: array programming models that express sparsity, irregular shapes and distribution across devices as naturally as dense grids.

?? What problem does the einops library address?
- Slow arithmetic.
- *Hard-to-read and error-prone reshaping, by naming the axes in each transformation.
- Missing data.
- GPU memory leaks.
>> Writing the shape change as a pattern makes intent explicit and checkable.

@@ packages
say: Packages are ready-made code that other people wrote and shared, which your project installs and builds on.
mixup: Installing a package means running someone else's code on your machine. Convenience and trust come together; a package is not safe just because it is popular.
real: In 2016 a developer removed his 11-line package "left-pad" from the npm registry, and thousands of projects that depended on it, directly or through other packages, failed to build, including widely used tools such as Babel. In December 2022, a malicious package uploaded to PyPI under the name of a PyTorch dependency was installed by users of PyTorch's nightly builds for several days.

## 1
When you bake, you do not grow your own wheat or make your own oven. You buy flour and use an oven someone else built.

Programmers work the same way. Instead of writing everything from scratch, they use **packages**: bundles of code that others have written, tested and shared. One line installs a package for doing maths, drawing charts or training AI.

Most AI projects stand on hundreds of packages like this.

?? Why do programmers use packages?
- To make programs slower.
- *To reuse tested code others have written, instead of building everything from scratch.
- Because computers require them.
- To hide their own code.
>> Reuse saves enormous amounts of time and effort.

## 2
A **package** (or library) is reusable code distributed for others to install. In [[python|Python]], packages are published on PyPI (the Python Package Index) and installed with a package manager:

```
pip install numpy pandas scikit-learn
```

Packages depend on other packages, forming a **dependency tree**. Installing PyTorch brings in dozens of others. A typical AI project ends up running code from hundreds of authors.

Three things to manage:

- **Versions**: packages change; code written for one version can break on the next. Projects record the exact versions they use.
- **Conflicts**: two packages may need incompatible versions of a third.
- **Trust**: every package runs with your permissions, so a malicious or compromised package can steal data ([[supply-chain]]).

Each project should have its own isolated set of packages ([[laptop-env]]).

?? Why should a project record the exact versions of its packages?
- To make installation slower.
- *So the same code runs the same way later or on another machine, even after packages release changes.
- Because newer versions are always worse.
- PyPI requires it.
>> Unpinned versions let your project change underneath you.

## 3
**Version numbers.** Most packages use semantic versioning, `MAJOR.MINOR.PATCH`:

- `2.1.3 → 2.1.4`: bug fixes only.
- `2.1.3 → 2.2.0`: new features, backwards compatible.
- `2.1.3 → 3.0.0`: breaking changes.

**Two kinds of requirement:**

| | Example | Use |
|---|---|---|
| Ranges | `pandas>=2.0,<3` | What your code is known to work with |
| Lock file | `pandas==2.2.3` plus every sub-dependency's exact version and hash | Reproducing an exact environment |

**A modern setup:**

```
# pyproject.toml declares direct dependencies with ranges
uv add "pandas>=2.0,<3" "scikit-learn>=1.4"
uv lock            # writes exact versions and hashes for everything
uv sync            # installs exactly what the lock says
```

**Native code.** Many AI packages include compiled code built for particular operating systems, Python versions and GPU drivers; the CUDA version must match what PyTorch was built for.

?? A package moves from version 1.8.2 to 2.0.0. Under semantic versioning, what should you expect?
- Only bug fixes.
- New features, fully compatible.
- *Possibly breaking changes.
- Nothing changed.
>> A new major version signals changes that may break existing code.

## 4
**Supply-chain risks and defences** ([[supply-chain]]):

- **Typosquatting**: malicious packages with names close to popular ones (`reqeusts`).
- **Dependency confusion**: a public package with the same name as a private one gets installed instead; the 2022 PyTorch nightly incident was of this kind.
- **Compromised maintainers or build systems**: legitimate packages ship malicious releases.
- **Install-time code**: some packages run code during installation.

Defences:

- Lock files with hashes (`--require-hashes`), so only the exact reviewed files install.
- Private package mirrors and allow-lists in companies, especially banks.
- Vulnerability scanning in [[ci-cd]] (`pip-audit`, Dependabot).
- A software bill of materials (SBOM) listing every component, increasingly required by regulators.
- Minimising dependencies: each one is code you implicitly trust.

```
pip-audit -r requirements.txt
pip install --require-hashes -r requirements.lock
```

?? What is dependency confusion?
- Forgetting which packages you installed.
- *A public package with the same name as an internal one is installed in its place, letting an attacker run code inside the organisation.
- Two packages with different versions.
- Packages that depend on themselves.
>> Package managers may prefer a public package over a private one with the same name unless configured otherwise.

## 5
**Ecosystem scale.** PyPI hosts over half a million projects. Studies of software ecosystems show heavy concentration: a small number of maintainers support packages that much of the world depends on, often unpaid, a fragility made famous by incidents such as left-pad (2016) and the Log4Shell vulnerability in the Java logging library Log4j (2021).

**Models as packages.** Model hubs such as Hugging Face distribute trained models the way PyPI distributes code, with similar risks: serialised models can carry executable payloads ([[save-load]]), and provenance is often unclear. Proposals for model signing (for example through Sigstore) and AI bills of materials extend software supply-chain practice to weights and datasets.

**Standards.** SLSA (Supply-chain Levels for Software Artifacts) defines levels of build integrity; reproducible builds let anyone verify that a binary matches its source.

**Package management itself is evolving.** Tools such as uv (2024) resolve and install dependencies far faster than earlier tools and unify environment and project management.

Open: verifiable provenance for every model, dataset and package that goes into an AI system, from source to deployment.

?? What does a reproducible build let you verify?
- That a package is popular.
- *That a distributed binary was built from the published source code, with nothing added.
- That code has no bugs.
- That the package is free.
>> If anyone can rebuild the same bytes, tampering in the build becomes detectable.

@@ laptop-env
say: A project environment is an isolated set of tools and package versions, so one project's setup cannot break another's.
mixup: "It works on my machine" is not evidence it works. It often means it works with one particular, unrecorded set of versions.
real: When NumPy 2.0 was released in June 2024, it changed its binary interface. Many people who upgraded without pinning versions found that other packages compiled against NumPy 1.x failed with an import error until those packages were rebuilt, a reminder of why projects isolate and pin their environments.

## 1
Imagine sharing one kitchen with a baker and a chef. The baker needs the oven at 180°, the chef at 250°. Every time one changes it, the other's dish goes wrong.

The fix is two separate kitchens.

Computers have the same problem. One project needs version 1 of a tool; another needs version 2. An **environment** gives each project its own separate kitchen, with exactly the tools it needs.

?? Why give each project its own environment?
- To use more disk space.
- *So different projects can use different versions of tools without breaking each other.
- Because computers can only run one project.
- To make code secret.
>> Isolation stops one project's needs from disturbing another's.

## 2
A **development environment** is everything your code needs to run: the operating system, the [[python|Python]] version, the [[packages]] and their versions, and sometimes GPU drivers.

The key idea is **isolation**. Instead of installing packages into one shared system Python, each project gets its own **virtual environment**: a folder with its own Python and packages.

```
uv venv               # create .venv for this project
source .venv/bin/activate
uv pip install pandas scikit-learn
```

Then **record** the environment so others can rebuild it: a `pyproject.toml` for what you need and a lock file for exact versions.

For more complete isolation, including system libraries, teams use **containers** such as [[docker|Docker]]: a packaged image of the whole environment that runs the same on a laptop, a server or in the cloud.

?? What problem does a lock file solve?
- It stops other people reading your code.
- *It records the exact versions of every package so the environment can be rebuilt identically.
- It speeds up Python.
- It encrypts the environment.
>> Without exact versions, a rebuild may pick up newer releases that behave differently.

## 3
**Layers of an environment, and the tool for each:**

| Layer | Example problem | Tool |
|---|---|---|
| Python packages | pandas 1 vs 2 | venv, uv, poetry |
| Python itself | 3.10 vs 3.12 | uv, pyenv, conda |
| System libraries | different C libraries, CUDA | conda, containers |
| Hardware and drivers | GPU driver version | containers plus host setup |
| Configuration | file paths, secrets | environment variables, `.env` files (never committed) |

**A minimal reproducible project:**

```
my-project/
  pyproject.toml     # dependencies and Python version
  uv.lock            # exact versions
  .python-version
  src/my_project/
  tests/
  README.md          # how to set up: "uv sync, then uv run pytest"
```

**Secrets** (API keys, passwords) belong in environment variables or a secrets manager, not in code or notebooks; a key committed to a public repository can be found and abused within minutes.

?? Where should an API key for a project be kept?
- Written in the code.
- In a notebook cell.
- *In an environment variable or secrets manager, outside version control.
- In the README.
>> Keys in code end up in version history and shared copies.

## 4
**From laptop to cluster.** The environment that trains a model should match the one that serves it; otherwise subtle differences, such as a different version of a feature library, change predictions ([[train-serve-skew]]).

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN pip install uv && uv sync --frozen --no-dev
COPY src/ src/
CMD ["uv", "run", "python", "-m", "my_project.serve"]
```

**GPU environments** are the trickiest: PyTorch wheels are built for specific CUDA versions, which require minimum driver versions on the host. Containers bundle the CUDA libraries; the driver stays on the host ([[gpu]], [[gpus-on-k8s]]).

**Dev containers** and cloud development environments give every team member the same setup in minutes, defined as code in the repository.

**Configuration as code.** Separate code from configuration (paths, hyperparameters, endpoints), and load configuration per environment: development, staging, production ([[environments]]).

?? Why do GPU containers bundle CUDA libraries but not the GPU driver?
- Drivers are too small.
- *The driver must match the physical host's kernel and hardware, so it is installed on the host; the container brings user-space CUDA libraries.
- Containers cannot use GPUs.
- Drivers are illegal to copy.
>> The split lets one host driver serve many containers with different CUDA library versions, within compatibility limits.

## 5
**Why this matters for science.** Studies of computational reproducibility repeatedly find environment problems as a leading cause of failure: missing or changed dependencies, unrecorded versions, platform differences ([[reproducible]]). Collberg and Proebsting (2016) found that a large share of systems papers' code could not be built by others.

**Hermetic, declarative environments.** Nix and Guix describe environments as pure functions of their inputs, so the same description produces bit-identical results; Bazel brings similar ideas to builds. Container images can be pinned by content digest rather than tag.

**Reproducing AI training** needs more than packages: the same data, the same hardware type, the same library kernels and deterministic settings. Even then, nondeterministic GPU operations can make exact replication difficult ([[parallelism]]).

**Agents and environments.** AI coding agents work in sandboxed environments; giving them reproducible, isolated environments is now an engineering concern for agent platforms as well as people ([[sandbox]]).

Open: making exact reproduction of large-scale training, across hardware generations, practical rather than aspirational.

?? What distinguishes tools like Nix from ordinary package managers?
- They are faster.
- *They describe environments declaratively so the same description reproduces the same result exactly.
- They only work on Windows.
- They avoid all dependencies.
>> Treating builds as pure functions of their inputs makes environments exactly reproducible.

@@ save-load
say: Saving writes a trained model's parameters to a file so it can be loaded later, elsewhere, without retraining.
mixup: A saved model is not just "the model". You also need the exact code, the preprocessing and the versions that go with it, or the loaded numbers can mean something different.
real: In 2024 the security firm JFrog reported finding around 100 models on Hugging Face that contained hidden code which would run on the machine of anyone who loaded them, possible because Python's pickle format can execute code during loading. Safer formats such as safetensors store only numbers and cannot.

## 1
After hours of practice, you finally learn to juggle. Wouldn't it be wonderful to write down exactly what you learned, so tomorrow you could pick it straight back up?

A computer can do that. After a model has learned, its settings are written to a file: it is **saved**. Later, perhaps on another computer, the file is **loaded** and the model is ready to use at once, with no learning needed.

When you download an AI model, you are downloading one of these saved files.

?? Why save a trained model?
- To delete it later.
- *So it can be used again, or elsewhere, without repeating the training.
- To make it learn more.
- Saving improves accuracy.
>> Training can take hours to months; saving keeps the result.

## 2
Training produces [[parameters]]: the numbers the model learned. **Saving** (also called serialising or checkpointing) writes them to a [[files|file]]; **loading** reads them back into a model with the same structure.

Two things are saved together, or must be kept together:

- **The weights**: the learned numbers.
- **The recipe**: the model's architecture, the preprocessing steps (such as [[feature-scaling]] values), the label names, and the library versions.

Common formats:

- **pickle / joblib** for scikit-learn models: convenient, but loading can run arbitrary code, so only load files you trust.
- **safetensors** for neural network weights: just numbers and metadata, safe and fast to load.
- **ONNX** to run a model outside the framework that trained it.

Training jobs also save **checkpoints** regularly, so a crash does not lose days of work.

?? Why is loading a pickle file from an unknown source dangerous?
- Pickle files are large.
- *Loading a pickle can execute code embedded in it, which could be malicious.
- Pickle files cannot be loaded.
- It deletes your data.
>> The format can carry instructions, not just data.

## 3
**Saving a whole pipeline, not just the model.** If scaling is fitted in training but the scaler is not saved, production inputs will be scaled differently, and predictions silently go wrong.

```python
import joblib
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
joblib.dump(pipe, "model-v3.joblib")          # scaler and model together
pipe2 = joblib.load("model-v3.joblib")        # only load files you trust
```

**A neural network:**

```python
import torch
torch.save(model.state_dict(), "weights.pt")
model = MyNet(); model.load_state_dict(torch.load("weights.pt", weights_only=True))

from safetensors.torch import save_file, load_file
save_file(model.state_dict(), "weights.safetensors")
```

**Write down what goes with the file:** a small metadata record with version, training data version, metrics, code commit and library versions ([[experiment-tracking]], [[data-versioning]]).

?? A model was trained on standardised features, but only the model's weights were saved. What goes wrong in production?
- Nothing.
- *Inputs are not scaled the same way, so predictions are wrong without any error being raised.
- The model refuses to load.
- The model retrains itself.
>> The preprocessing is part of the model; losing it breaks the meaning of the inputs.

## 4
**Checkpoints in long training runs** hold more than weights: optimiser state (for Adam, two extra values per parameter), the learning-rate schedule position, the random number generator state and the data loader position. Resuming without these changes the run.

**Sizes.** Weights in 16-bit precision take 2 bytes per parameter: a 7-billion-parameter model is about 14 GB; with Adam optimiser state in 32-bit, a full training checkpoint can be several times larger ([[floating-point]]).

**Model registries** store versioned models with metadata, stage labels (staging, production) and lineage, so deployments refer to a specific, approved version rather than a file path ([[experiment-tracking]], [[model-servers]]).

**Integrity and provenance.** Record a hash of each model file; verify it on load; sign models for production. Scan third-party models before use ([[supply-chain]]).

**Format conversion for serving:** ONNX, TensorRT engines or GGUF files for local inference trade generality for speed on particular hardware, often with [[quantisation]].

?? Why must a training checkpoint include optimiser state and random number generator state?
- To make the file larger.
- *So training can resume exactly as if it had never stopped, rather than restarting the optimiser and data order.
- Optimisers cannot run without files.
- It is required by law.
>> Weights alone are not the full state of a training run.

## 5
**Checkpointing at scale.** For models trained across thousands of GPUs, writing terabyte-sized checkpoints can stall training. Techniques include sharded checkpoints written in parallel by each worker, asynchronous checkpointing to host memory and then storage, and in-memory redundancy for fast recovery (for example Gemini's training infrastructure and work such as CheckFreq and Check-N-Run). Checkpoint frequency trades lost work against overhead, given hardware failure rates.

**Weights as artefacts.** Open-weight releases (Llama, Mistral, DeepSeek, Qwen and others) made weight files the unit of distribution for AI; licences, provenance and security of those files now matter to whole industries.

**Model merging and editing.** Saved weights can be combined: averaging fine-tuned models ("model soups", Wortsman and colleagues, 2022), task arithmetic (Ilharco and colleagues, 2023), and adapters saved separately from base weights ([[lora]]).

**Security research** continues: hidden backdoors in weights (rather than in loading code) cannot be caught by safe file formats and require behavioural testing ([[poisoning]]).

Open: verifiable records linking a weight file to the data and code that produced it.

?? Why do safe formats such as safetensors not protect against backdoored models?
- They are not actually safe.
- *They prevent code execution on load, but a backdoor can be learned into the weights themselves, which the format cannot detect.
- Backdoors only exist in pickle files.
- Safetensors removes all weights.
>> Safe loading addresses malicious code, not malicious behaviour.

@@ inference
say: Inference is using a trained model to make predictions on new inputs, which is what happens every time someone uses it.
mixup: Inference is not cheap just because training is the expensive bit. A model used by millions of people can spend far more on inference over its life than its training cost.
real: Google has described how, around 2013, it estimated that if people used voice search for just three minutes a day, running the speech models would require roughly doubling the computers in its data centres. That projection led it to design its own inference chip, the Tensor Processing Unit (Jouppi and colleagues, 2017).

## 1
Learning to ride a bike takes weeks of wobbling and falling. Riding it afterwards is quick and easy.

AI models are the same. **Training** is the long, hard learning. **Inference** is using what was learned: you show the model something new, and it gives an answer.

Every time your phone recognises your face, a translation app turns a sign into English, or a chatbot replies, the model is doing inference.

?? Your phone unlocks when it sees your face. Is that training or inference?
- Training.
- *Inference.
- Neither.
- Both at once, always.
>> The phone uses an already-trained model to make a prediction.

## 2
**Inference** is running a trained [[model]] forward on new inputs to produce outputs, without changing its [[parameters]].

Training and inference differ in important ways:

| | Training | Inference |
|---|---|---|
| Goal | Learn parameters | Use them |
| Work per example | Forward and backward passes | Forward pass only |
| When | Once, or periodically | Every request, for the model's life |
| What matters | Total compute, time to finish | [[latency]], throughput, cost per request |

Two ways to run inference:

- **Batch**: score many records at once, such as every customer overnight.
- **Online**: answer each request as it arrives, often in milliseconds, behind an [[model-api|API]] ([[batch-online]]).

Inference must apply exactly the same preprocessing as training, or predictions quietly go wrong ([[train-serve-skew]], [[save-load]]).

?? A bank scores every customer's credit risk once a night. Which kind of inference is this?
- Online.
- *Batch.
- Training.
- Reinforcement.
>> Many records scored together on a schedule is batch inference.

## 3
**The minimal path from model to prediction:**

```python
import joblib, pandas as pd
model = joblib.load("model-v3.joblib")              # trained pipeline
new = pd.DataFrame([{"size": 85, "rooms": 3, "distance": 6}])
model.predict(new)                                  # inference
```

**Latency and throughput.** Latency is how long one request takes; throughput is how many requests per second the system handles. **Batching** several requests together improves throughput, because hardware works more efficiently on larger arrays, but makes each request wait a little ([[batching]]).

**A worked cost estimate.** A model takes 20 ms per prediction on one CPU core. One core handles about 50 predictions per second. At a peak of 2,000 requests per second you need around 40 cores, plus headroom. A 10× faster model (from a smaller model, [[quantisation]] or a GPU) cuts that to 4.

**The time to make a prediction includes more than the model:** fetching features, network hops and post-processing often dominate.

?? A model takes 10 ms per prediction on one core. Roughly how many predictions per second can one core handle?
- 10
- *100
- 1,000
- 10,000
>> 1 second / 10 ms = 100 predictions.

## 4
**Making inference fast and cheap:**

- **Smaller numbers**: run in 16-bit, 8-bit or even 4-bit precision ([[quantisation]]).
- **Smaller models**: distillation trains a small model to imitate a large one ([[distillation]]).
- **Compilation**: export to ONNX Runtime, TensorRT or similar, which fuse operations for specific hardware.
- **Batching** and request queues; for language models, continuous batching ([[serving-engines]]).
- **Caching** repeated results ([[semantic-cache]]), and for language models, the [[kv-cache]].
- **Hardware choice**: CPUs for small tabular models, GPUs and specialised accelerators for neural networks ([[gpu-sizing]]).

**Operational concerns:** autoscaling with load ([[autoscaling]]), timeouts and fallbacks when the model is slow, [[monitoring]] of input distributions and prediction quality, and logging inputs and outputs for later [[error-analysis]].

```python
import onnxruntime as ort
sess = ort.InferenceSession("model.onnx", providers=["CPUExecutionProvider"])
pred = sess.run(None, {"input": x.astype("float32")})[0]
```

?? What is the trade-off when batching inference requests?
- Lower accuracy for higher speed.
- *Higher throughput, at the cost of each request waiting a little for the batch to fill.
- More memory for less latency.
- There is no trade-off.
>> Grouping requests uses hardware efficiently but adds queueing delay.

## 5
**Inference dominates at scale.** For widely used models, inference compute over the deployment lifetime can exceed training compute many times over. This changed design choices: smaller models trained on more data than compute-optimal rules suggest (as with many open-weight model families) are cheaper to serve ([[compute-optimal]]).

**Inference-time compute.** A newer direction spends more compute at inference to improve answers: sampling several candidates and choosing the best, search over reasoning steps, and models trained to reason at length before answering (OpenAI's o1, 2024; DeepSeek-R1, 2025). Snell and colleagues (2024) studied when extra test-time compute beats a larger model ([[chain-of-thought]]).

**Language-model serving** is limited mostly by memory bandwidth during generation, which drove techniques such as paged attention (vLLM; Kwon and colleagues, 2023), speculative decoding (Leviathan and colleagues, 2023) and disaggregating prompt processing from token generation ([[paged-attention]]).

**At the edge.** Running models on phones and laptops keeps data private and removes network delay, at the cost of tight memory and power limits.

Open: how best to divide compute between training and inference for a given budget and quality target.

?? What does speculative decoding do?
- Guesses the user's question.
- *Uses a small, fast model to draft several tokens that the large model then checks in one pass, speeding up generation without changing its outputs' distribution.
- Skips the model entirely.
- Trains the model during inference.
>> Verification in parallel is cheaper than generating each token one by one with the big model.

@@ test-set
say: The test set is data kept aside and used once at the end, to give an honest estimate of how the model will do on new data.
mixup: A test set that you have looked at repeatedly while making choices is no longer a test set. It has quietly become training data for your decisions.
real: Recht and colleagues (2019) built a fresh test set for ImageNet, following the original collection process as closely as they could. Across dozens of models, accuracy dropped by roughly 11 to 14 percentage points compared with the original test set, showing how much benchmark scores can reflect the particular test set rather than the task.

## 1
A teacher gives practice questions all term. On exam day, she uses brand-new questions nobody has seen.

If the exam reused the practice questions, a pupil who memorised them would look brilliant without understanding anything.

A **test set** is the AI version of those fresh exam questions: examples kept locked away during learning, used only at the end to see how well the model really does.

?? Why must exam questions be new to the pupils?
- New questions are easier.
- *Only unseen questions show whether pupils understand, rather than remember.
- Old questions are lost.
- Teachers must write new questions by law.
>> Unseen questions measure understanding; seen ones measure memory.

## 2
The **test set** is a portion of the [[data]] held back from everything: training, tuning, feature choices, model selection. It is used at the end to estimate how the final model will perform on new data ([[generalisation]]).

A typical split:

- **Training set** (around 60–80%): the model learns from it.
- **[[validation-set]]** (around 10–20%): you use it to compare models and tune settings.
- **Test set** (around 10–20%): used once, for the final report.

The test set must look like the data the model will face in use. For forecasting, that means the most recent period, not a random sample. For data with groups, such as several records per customer, whole groups go into one side only.

The rule that matters most: **decisions must not depend on the test set.** Every time you look and adjust, its estimate becomes more optimistic.

?? You tried 50 models and picked the one with the best test-set score. What is wrong with reporting that score?
- Nothing.
- *The score is biased upwards, because the test set was used to choose the model.
- 50 models is too few.
- Test scores cannot be reported.
>> Selecting on the test set turns it into part of the training process.

## 3
**Splitting correctly is most of the work.**

| Data | Good split | Bad split |
|---|---|---|
| Independent records | Random, stratified by class | Random but unstratified for rare classes |
| Time series | Train on the past, test on the future | Random rows from all dates |
| Grouped (patients, customers) | By group | By record |
| Near-duplicates (images, text) | Deduplicate first, then split | Duplicates on both sides |

```python
from sklearn.model_selection import train_test_split
X_trval, X_test, y_trval, y_test = train_test_split(
    X, y, test_size=0.15, stratify=y, random_state=42)
# Put X_test away. Do all exploration, tuning and selection on X_trval.
```

**How big should it be?** Big enough that the uncertainty in its score is smaller than the differences you care about. For an accuracy around 90%, a test set of 1,000 examples gives roughly ±2 percentage points (95% interval); 10,000 gives roughly ±0.6.

?? Why should a forecasting model's test set be the most recent period rather than random rows?
- Recent data is cleaner.
- *In use, the model always predicts the future from the past; a random split lets it peek at later data and overstates performance.
- Random splits are slower.
- Older data is wrong.
>> The test must mirror how the model will be used.

## 4
**Keeping the test set honest in a team:**

- **Physical separation**: store it where only a final evaluation job can read it.
- **Limit queries**: log every evaluation against it; competitions limit submissions for this reason.
- **Freeze it**: version the test data so results remain comparable ([[data-versioning]]).
- **Refresh it**: as the world changes, the old test set stops representing deployment; add new, recent examples, and track performance on both.
- **Check for contamination**: for language models, test questions may have leaked into web-scale training data; check overlap with n-gram or embedding search ([[benchmarks]]).

**Report uncertainty**, not just one number: a bootstrap confidence interval over test examples.

```python
import numpy as np
rng = np.random.default_rng(0)
correct = (y_pred == y_test).astype(float)
boots = [rng.choice(correct, len(correct)).mean() for _ in range(2000)]
np.percentile(boots, [2.5, 97.5])
```

?? Why is contamination a special concern for testing large language models?
- They cannot read test sets.
- *Their web-scale training data may already contain benchmark questions and answers, inflating scores.
- Test sets are too small for them.
- They always overfit.
>> If the model has seen the exam, its score measures memory.

## 5
**Adaptive overfitting.** When a whole research community reuses one test set for years, collective model selection can overfit it. Recht and colleagues (2018, 2019) found that newer CIFAR-10 and ImageNet models kept their ranking on fresh test sets, suggesting less adaptive overfitting than feared, but all lost accuracy, pointing to subtle distribution differences between the original and new collections.

**Reusable holdouts.** Dwork and colleagues (2015) showed that answering queries about a holdout set through a differentially private mechanism lets it be reused adaptively many times with valid guarantees ([[privacy]]).

**Dynamic and private benchmarks.** To counter saturation and contamination, newer evaluations refresh questions over time (LiveBench, LiveCodeBench), keep test items private, or have humans write fresh adversarial examples (Dynabench; Kiela and colleagues, 2021) ([[benchmarks]]).

**Beyond a single number.** Test sets increasingly report performance by slice (region, language, demographic group), since an average can hide failures that matter ([[error-analysis]], [[fairness]]).

Open: test sets that stay representative of a changing world and cannot leak into training.

?? What did Dwork and colleagues show about reusing a holdout set?
- It can never be reused.
- *With a differentially private mechanism, a holdout can be queried adaptively many times while keeping valid estimates.
- Reuse always improves accuracy.
- Holdouts are unnecessary.
>> Adding carefully calibrated noise limits how much each query reveals.

@@ overfitting
say: Overfitting is learning the quirks and noise of the training examples so well that the model does worse on new ones.
mixup: Overfitting is not the same as a model being too accurate. It is the gap between training and new-data performance that matters, not how high the training score is.
real: In his essay "Stupid Data Miner Tricks", David Leinweber showed that, over one period, butter production in Bangladesh explained most of the variation in the S&P 500 index, and that adding US cheese production and the sheep population of Bangladesh and the US made the fit almost perfect. Searching enough data for a match will always find one; it predicts nothing.

## 1
A pupil revising for a test notices that last year every answer to question 7 was "C". So she learns "question 7 is always C".

That is not a real rule about the subject; it is a coincidence in last year's paper. This year, it fails.

**Overfitting** is when a model learns coincidences like that: details that happened to be true in its examples but are not true in general. It looks brilliant on the examples it studied and disappoints on new ones.

?? A model learns that every photo of a wolf in its training set had snow in the background, and starts calling any snowy photo a wolf. What has happened?
- It underfitted.
- *It overfitted to a coincidence in its training examples.
- It generalised well.
- It learned the true rule.
>> Snow was a quirk of the examples, not a feature of wolves.

## 2
A model **overfits** when it fits its training [[data]] too closely, capturing noise and accidental [[pattern|patterns]] as well as the real signal. Signs:

- Very low training error.
- Much higher error on unseen data ([[validation-set]], [[test-set]]).

Common causes:

- **Too flexible a model for the amount of data**: many [[parameters]], few examples.
- **Too many features**, some of them irrelevant by chance.
- **Training too long**, so the model starts memorising.
- **Searching too many options** on the same data: features, models and settings.

Remedies: more data, a simpler model, [[regularisation]], stopping early ([[early-stopping]]), and honest evaluation. It is the mirror image of [[underfitting]], and the balance between the two is the [[bias-variance]] trade-off.

?? You have 50 examples and a model with 10,000 parameters. What is the main risk?
- Underfitting.
- *Overfitting, because the model can easily memorise so few examples.
- No risk.
- The model will not train.
>> Capacity far beyond the data invites memorisation.

## 3
**A worked example.** Ten points from a gentle curve plus noise. Fit polynomials of increasing degree:

| Degree | Training error | Validation error |
|---|---|---|
| 1 | 9.8 | 10.4 |
| 3 | 2.1 | 2.6 |
| 6 | 1.3 | 4.9 |
| 9 | 0.0 | 37.0 |

Degree 9 passes through every point exactly, wiggling wildly between them. Training error keeps falling as flexibility grows; validation error falls, then rises. The best model sits at the bottom of the validation curve.

**Training curves show it too.** For a neural network, plot training and validation [[loss]] by epoch. When validation loss turns upward while training loss keeps falling, the model has begun to overfit; that is where early stopping saves the best checkpoint.

**Overfitting by search.** Try 1,000 random features against a random target and some will correlate strongly by chance alone. The more you search, the more coincidences you find; held-out data is the cure.

?? Training loss keeps falling, but validation loss has been rising for five epochs. What should you do?
- Train for much longer.
- *Stop, and keep the checkpoint from where validation loss was lowest.
- Increase the learning rate.
- Remove the validation set.
>> Rising validation loss is the classic signal of overfitting.

## 4
**Regularisation techniques** ([[regularisation]]):

```python
from sklearn.linear_model import Ridge, Lasso
Ridge(alpha=1.0)      # L2: shrinks all weights towards zero
Lasso(alpha=0.1)      # L1: pushes many weights to exactly zero
import torch.nn as nn
nn.Dropout(p=0.1)     # randomly zero activations during training
torch.optim.AdamW(params, lr=3e-4, weight_decay=0.1)   # weight decay
```

- **L2 and L1 penalties** add the size of weights to the loss, favouring simpler functions.
- **Dropout** stops neurons relying on each other too much.
- **Data augmentation** creates varied copies of examples ([[augmentation]]).
- **Early stopping** uses validation loss to decide when to stop.
- **Ensembles** average several models, cancelling their individual quirks ([[random-forests]]).
- **[[cross-validation]]** gives a more reliable estimate of new-data performance for choosing settings.

**Leakage looks like brilliant performance.** If a model is suspiciously good, suspect [[leakage]] before celebrating: a feature derived from the target, duplicates across splits, or future information.

?? A model is 99% accurate on validation data for a hard medical task where experts manage 80%. What should you check first?
- Nothing; publish it.
- *Leakage: a feature that encodes the answer, duplicated patients across splits, or similar.
- Whether it needs more layers.
- The learning rate.
>> Results far above what is plausible usually mean the evaluation is broken.

## 5
**Classical view.** The [[bias-variance]] trade-off (Geman, Bienenstock and Doursat, 1992) predicts a U-shaped test error as capacity grows. Model selection criteria (AIC, BIC) and statistical learning theory penalise capacity.

**Double descent.** Belkin and colleagues (2019) and Nakkiran and colleagues (2020) observed that beyond the point where a model fits training data exactly, test error can fall again as models grow larger: heavily over-parameterised models fit noise yet still generalise, a regime classical theory did not anticipate ([[double-descent]]). "Benign overfitting" (Bartlett and colleagues, 2020) gives conditions under which this happens.

**Grokking.** Power and colleagues (2022) found small networks trained on algorithmic tasks first memorise, then, long after training accuracy reaches 100%, suddenly generalise, a striking example of the timeline of overfitting differing from the classical picture.

**Overfitting in science and finance.** The replication crisis in psychology and medicine (Ioannidis, 2005) and backtest overfitting in quantitative finance (Bailey and López de Prado, 2014) are the same phenomenon in other clothes: many analyses on one dataset, reporting the best.

**Memorisation in large models.** Language models can reproduce rare training text verbatim (Carlini and colleagues, 2021), raising privacy and copyright issues; memorisation grows with model size and repetition of data.

Open: a theory that says when over-parameterised models overfit harmfully and when they do not.

?? What is "double descent"?
- Gradient descent run twice.
- *Test error falling, rising, then falling again as model size grows past the point of fitting the training data exactly.
- Two loss functions.
- Overfitting followed by underfitting.
>> Very large models can re-enter a regime of good generalisation.

@@ git
say: Git records every change to a project's files, so you can see who changed what, undo mistakes and work together safely.
mixup: Git is not a backup of your data or models. It is built for text such as code and configuration; large data and model files need their own versioning tools.
real: Linus Torvalds wrote the first version of Git in about ten days in April 2005, after the Linux kernel project lost free use of its previous version-control tool. Today Git sits underneath GitHub, which reported over 100 million developers in 2023, and almost every AI codebase.

## 1
Imagine writing a story and saving a new copy every time you change something: "story-v1", "story-v2", "story-final", "story-final-really". Soon you have no idea which is which.

**Git** solves this. Each time you finish a change, you take a snapshot with a short note: "added the dragon". Git keeps every snapshot in order. You can look back, compare versions, or return to any earlier point.

Programmers use Git so that many people can work on the same project without losing anyone's work.

?? What does a Git snapshot (commit) usually include?
- Only the newest file.
- *The state of the project's files plus a note describing the change.
- A copy of the whole computer.
- Nothing until the project is finished.
>> Each commit records what changed and why.

## 2
**Git** is a **version control** system. It tracks changes to the files in a project folder (a **repository**):

- **Commit**: a saved snapshot with a message, author and time.
- **History**: the chain of commits, so you can see how the project evolved.
- **Branch**: a separate line of work, such as trying a new feature, without disturbing the main version.
- **Merge**: combining a branch's changes back in.
- **Remote**: a shared copy of the repository, typically on GitHub or GitLab, where a team pushes and pulls changes.

Everyday commands:

```
git init                 # start tracking a folder
git add model.py         # stage a change
git commit -m "Add baseline model"
git switch -c try-trees  # new branch
git push                 # share with the team
```

For AI work, Git tracks code, configuration and small text files. It is not designed for large datasets or model weights ([[data-versioning]], [[save-load]]).

?? Why create a branch to try a new idea?
- Branches run faster.
- *So the experiment is kept separate and the main version stays working until the idea proves itself.
- Git requires one branch per file.
- Branches delete old work.
>> Branches make it safe to experiment.

## 3
**A team workflow, step by step:**

1. Pull the latest main branch.
2. Create a branch: `git switch -c feature/scale-inputs`.
3. Commit small, focused changes with clear messages.
4. Push and open a **pull request**: a request for others to review and merge.
5. Automated checks run tests on the branch ([[ci-cd]]).
6. A colleague reviews; you address comments.
7. Merge into main.

**Good commit messages** say why, not just what: "Scale features before k-NN; distance was dominated by income" helps future readers far more than "update code".

**What not to commit:** secrets, large data, model files, generated outputs and personal environment folders. List them in `.gitignore`:

```
.venv/
data/raw/
*.safetensors
.env
```

**Linking code to results.** Record the commit hash with every experiment, so any result can be traced to the exact code that produced it ([[experiment-tracking]], [[reproducible]]).

?? Why record the Git commit hash alongside an experiment's results?
- To make results secret.
- *So the exact code that produced each result can be recovered later.
- Git requires it.
- It speeds up training.
>> A commit hash names one precise version of the code.

## 4
**How Git works underneath.** Git is a content-addressed store: each file version, folder listing and commit is stored as an object named by the hash of its contents. A commit points to a tree (a folder snapshot) and its parent commits. Branches are just movable labels pointing at commits. Because names are hashes, history cannot be changed silently: altering any old object changes every hash after it ([[crypto]]).

**Merging and conflicts.** Git finds the common ancestor of two branches and combines their changes; where both changed the same lines, it stops and asks a person to resolve the **conflict**. Notebooks conflict badly because of their JSON format ([[notebook]]).

**Large files and data.** Git LFS stores large files outside the repository with pointers inside it. Tools such as DVC version datasets and models in object storage, tracked by small pointer files committed to Git ([[data-versioning]]).

**Protecting main.** Branch protection requires reviews and passing tests before merging; signed commits prove authorship; secret scanning blocks pushed credentials.

```
git log --oneline --graph -10
git diff main...feature/scale-inputs
git bisect start; git bisect bad; git bisect good v1.2   # find the commit that broke things
```

?? What does `git bisect` help you do?
- Split a repository in two.
- *Find which commit introduced a bug, by binary search through history.
- Merge two branches.
- Delete old commits.
>> Testing the midpoint repeatedly narrows thousands of commits to one in a handful of steps.

## 5
**Design.** Git is distributed: every clone has the full history, so work continues offline and nothing depends on a single server. Its data model, a Merkle-style directed acyclic graph of hashed objects, is shared with other systems that need tamper-evident history.

**Monorepos and scale.** Large organisations host very large repositories; Google's monorepo, described by Potvin and Levenberg (2016), held billions of lines across one tree in a custom system. Git has gained features such as partial clones and sparse checkouts to cope with scale.

**Beyond code.** "Everything as code" extends Git to infrastructure (Terraform), deployment (GitOps, where the repository is the source of truth for what runs in production), documentation, and prompts and evaluation sets for AI systems ([[prompt-versioning]]).

**AI and version control.** Coding agents now create branches, commits and pull requests; review practices, provenance and attribution of AI-written changes are active questions ([[coding-agents]]).

Open: version control that handles code, data, models and their relationships as first-class, linked artefacts.

?? Why can't a past Git commit be silently altered without detection?
- Git encrypts all commits.
- *Each object is named by a hash of its contents, and each commit includes its parent's hash, so any change alters every later hash.
- Commits are stored on paper.
- Git forbids editing.
>> The chain of hashes makes history tamper-evident.

@@ reproducible
say: Work is reproducible when someone else, or you later, can rerun it and get the same results.
mixup: Reproducible does not mean correct. A flawed analysis can reproduce perfectly; reproducibility is what lets others find the flaw.
real: In 2010, economists Carmen Reinhart and Kenneth Rogoff published an influential finding linking high public debt to slow growth. In 2013, a graduate student, Thomas Herndon, tried to reproduce it from their spreadsheet and found, among other issues, that a formula range had left out several countries; correcting it substantially weakened the result.

## 1
A friend bakes a delicious cake and you ask for the recipe. If the recipe says "some flour, some sugar, bake until done", you will never make the same cake.

A good recipe lists exact amounts, oven temperature and time, so anyone can get the same result.

AI work needs good recipes too. **Reproducible** work records exactly what data, code and settings were used, so the result can be made again, checked and trusted.

?? Why is "bake until done" a poor instruction?
- It is too short.
- *Different people will interpret it differently, so results will vary.
- Cakes should not be baked.
- It is too precise.
>> Vague steps cannot be repeated reliably.

## 2
A result is **reproducible** when rerunning the same steps on the same data gives the same result. In AI this means recording:

- **Data**: exactly which version ([[data-versioning]]).
- **Code**: exactly which version ([[git]]).
- **Environment**: package and Python versions ([[laptop-env]]).
- **Settings**: [[hyperparameters]] and configuration.
- **Randomness**: random seeds, because shuffling, splits and initial weights are random.

Why it matters:

- **Trust**: others can check your work.
- **Debugging**: you can rerun last month's model to see what changed.
- **Regulation**: in banking and healthcare, you may need to show exactly how a model was built ([[model-risk]]).

A related idea, **replicable**, means a new study with new data reaches the same conclusion. Reproducibility is the minimum; replication is the stronger test.

?? Which of these is NOT needed to reproduce a training run?
- The data version.
- The code version.
- The random seed.
- *The colour of the developer's screen.
>> Everything that affects the result must be recorded; nothing else matters.

## 3
**Sources of randomness to control:**

```python
import random, numpy as np, torch
SEED = 42
random.seed(SEED); np.random.seed(SEED); torch.manual_seed(SEED)
train_test_split(X, y, random_state=SEED)
```

**A reproducibility checklist for one experiment:**

| Item | How |
|---|---|
| Code | Commit hash; no uncommitted changes |
| Data | Dataset version or hash |
| Environment | Lock file or container image digest |
| Config | Saved config file, not edited constants |
| Seeds | Recorded and set |
| Outputs | Metrics, model file and logs stored together ([[experiment-tracking]]) |

**One command to rerun it:** `uv run python train.py --config configs/exp-17.yaml`. If rerunning needs a person to remember steps, it is not reproducible.

**Variation across seeds.** Even reproducible runs vary with the seed. Report the mean and spread over several seeds, otherwise a "better" model may just be a luckier seed.

?? Model B beats model A by 0.3% accuracy on one run each. Why is that not enough to claim B is better?
- 0.3% is too large.
- *Runs vary with random seeds; the difference may be smaller than seed-to-seed variation.
- Model A must be retrained.
- Accuracy cannot be compared.
>> Compare distributions over seeds, not single runs.

## 4
**Pipelines as code.** Express each stage, from raw data to cleaned data, features, trained model and evaluation, as a scripted step with declared inputs and outputs; tools such as DVC, Make, Airflow or Kubeflow rerun only stages whose inputs changed ([[etl]], [[lineage]]).

```yaml
# dvc.yaml
stages:
  clean:
    cmd: python -m houses.clean data/raw.csv data/clean.parquet
    deps: [src/houses/clean.py, data/raw.csv]
    outs: [data/clean.parquet]
  train:
    cmd: python -m houses.train data/clean.parquet models/model.joblib
    deps: [src/houses/train.py, data/clean.parquet, params.yaml]
    outs: [models/model.joblib]
    metrics: [metrics.json]
```

**Determinism on GPUs.** Some GPU operations are nondeterministic for speed. Frameworks offer deterministic modes (`torch.use_deterministic_algorithms(True)`) at some cost in speed; for large distributed runs, exact bitwise reproducibility is often impractical, so teams aim for statistical reproducibility instead ([[parallelism]]).

**Model governance.** In regulated industries, a model's documentation must let an independent validator rebuild it and confirm its results ([[model-risk]], [[model-cards]]).

?? Why might a team aim for statistical rather than bitwise reproducibility in large GPU training?
- Statistics are easier to compute.
- *Parallel GPU arithmetic can vary in the last bits between runs, so the realistic goal is results that match within normal variation.
- Bitwise reproducibility is illegal.
- GPUs cannot use seeds.
>> Exactly identical bits are costly at scale; consistent conclusions are what matter.

## 5
**The reproducibility crisis.** Large replication projects in psychology (Open Science Collaboration, 2015) reproduced fewer than half of the studies they attempted. In machine learning, Henderson and colleagues (2018) showed deep reinforcement learning results varied enormously with random seeds and implementation details; Bouthillier and colleagues (2021) quantified how much benchmark variance comes from data splits, initialisation and hyperparameter choices.

**Community responses.** NeurIPS introduced a reproducibility checklist in 2019 (Pineau and colleagues, 2021, report on its effects); many venues now encourage code and data release; ML Reproducibility Challenges have participants reimplement published papers.

**Large models make it harder.** Frontier training runs cost so much that nobody reruns them; their data is often undisclosed; and APIs change model versions behind the same name, so evaluations done months apart may not be comparable. Pinning model versions and logging prompts and parameters is the API-era equivalent of a lock file ([[prompt-versioning]]).

**Nondeterministic outputs.** Even at temperature zero, large language model outputs can vary between calls because of batching and floating-point effects in serving, which complicates testing of AI applications ([[eval-ci]]).

Open: making reproducibility cheap enough to be the default for large-scale AI research and deployment.

?? Why can calling the same language model API months apart give different results for the same prompt?
- The internet changes.
- *The provider may have updated the model behind the same name, and serving itself can introduce small nondeterminism.
- Prompts expire.
- APIs always randomise.
>> Pin model versions and log calls to keep results comparable.

@@ validation-set
say: The validation set is held-out data you use while building, to compare models and tune settings, sparing the test set for the end.
mixup: The validation set is not the test set. You are allowed to look at it often and make choices with it, which is exactly why its score ends up a bit optimistic.
real: In 2015 the organisers of the ImageNet competition disqualified a team from Baidu for submitting results to the test server far more often than the rules allowed, around 200 times in six months against a limit of two per week. Repeated test submissions let a team tune against the test set itself, the very thing a separate validation set exists to prevent.

## 1
Before a big race, a runner does practice runs on a different track, trying different shoes and pacing to see what works best. Only on race day does she run the real course.

The practice track is like a **validation set**: examples set aside to try out different choices. The race-day course is the [[test-set]], used once at the end.

Without a practice track, you would have to experiment on race day, and you would never know whether you won because of skill or because you got lucky with the tries.

?? What is the validation set used for?
- Training the model's parameters.
- *Comparing models and choosing settings during development.
- The final, one-time score.
- Storing backups.
>> It is the practice track for decisions.

## 2
The **validation set** is a slice of data held out from training but used during development to make decisions:

- Which model type to use.
- Which features to keep.
- Settings such as the [[learning-rate]], tree depth or strength of [[regularisation]] ([[hyperparameters]]).
- When to stop training ([[early-stopping]]).

The model's [[parameters]] are learned from the training set; the choices about the model are made with the validation set; the final honest estimate comes from the untouched test set.

Because you look at the validation score many times and keep what scores best, it becomes slightly optimistic. That is acceptable, as long as the test set stays separate.

When data is limited, [[cross-validation]] rotates which part plays the validation role, giving a steadier estimate.

?? Why does the validation score tend to be slightly optimistic?
- Validation data is easier.
- *You choose the settings that score best on it, so some of that score is luck in your favour.
- The model trains on it.
- It is always larger than the test set.
>> Selecting the best of many tries on the same data inflates the winner's score.

## 3
**Tuning with a validation set:**

```python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error

X_tr, X_val, y_tr, y_val = train_test_split(X_trval, y_trval, test_size=0.2, random_state=0)
results = {}
for depth in (3, 5, 8, None):
    m = HistGradientBoostingRegressor(max_depth=depth).fit(X_tr, y_tr)
    results[depth] = mean_absolute_error(y_val, m.predict(X_val))
best = min(results, key=results.get)
```

Then retrain with the chosen setting on training plus validation data, and evaluate once on the test set.

**Cross-validation instead of one split.** With five folds, each example is used for validation once and for training four times. Average the five scores to choose settings.

```python
from sklearn.model_selection import GridSearchCV
search = GridSearchCV(model, {"max_depth": [3, 5, 8]}, cv=5, scoring="neg_mean_absolute_error")
search.fit(X_trval, y_trval)
```

**Same rules as the test set** for splitting: by time, by group, and deduplicated.

?? After choosing settings on the validation set, what is a common next step before the final test?
- Delete the validation data.
- *Retrain on training plus validation data with the chosen settings, then evaluate once on the test set.
- Tune more on the test set.
- Use the validation score as the final report.
>> More data for the final model, and the test set still untouched.

## 4
**Validation in practice:**

- **Watch the curves.** Plot training and validation loss together; their gap shows [[overfitting]] or [[underfitting]].
- **Validation that mirrors production.** If the model will run on next month's data, validate on the most recent month before the test period. If it will meet new customers, validate on customers not in training.
- **Nested cross-validation** for small datasets: an inner loop chooses settings, an outer loop estimates performance of the whole tuning procedure, avoiding optimism.
- **Hyperparameter search** (random search, Bayesian optimisation, tools such as Optuna) can run hundreds of trials against validation data; the more trials, the more optimistic the best score, so keep the test set for the final word.
- **Track every trial** with its settings and score ([[experiment-tracking]]).

**Leakage through preprocessing.** Fit scalers, imputers and feature selection inside each training fold only, using pipelines; doing it on all the data first leaks validation information ([[leakage]], [[feature-scaling]]).

?? Why should feature selection be done inside each cross-validation fold rather than once on all the data?
- It is faster.
- *Selecting features using all the data lets validation folds influence the choice, inflating the validation score.
- Feature selection only works on small data.
- Cross-validation forbids it.
>> Any step that learns from data must learn only from the training part of each fold.

## 5
**Theory of model selection.** Choosing among many models on one validation set behaves like a multiple-comparisons problem: the expected maximum of noisy scores rises with the number of candidates. Cawley and Talbot (2010) showed that over-fitting in model selection can be as damaging as over-fitting in training, and that nested procedures are needed for unbiased estimates.

**Hyperparameter optimisation** has become a field of its own: random search (Bergstra and Bengio, 2012) beats grid search when few settings matter; Bayesian optimisation, Hyperband (Li and colleagues, 2018) and population-based training (Jaderberg and colleagues, 2017) allocate compute adaptively.

**For large models,** full validation sweeps are unaffordable; teams tune on small proxy models and transfer settings (μP; Yang and colleagues, 2022), and use held-out validation loss on carefully decontaminated data to track training ([[learning-rate]]).

**Validation for AI applications** built on language models means curated evaluation sets of prompts and expected behaviours, run on every change to prompts, models or retrieval, an evolution of the validation set into continuous evaluation ([[eval-ci]]).

Open: principled ways to estimate how much a validation score is inflated by the search that produced it.

?? What did Bergstra and Bengio (2012) find about random versus grid search?
- Grid search is always better.
- *Random search is more efficient when only a few hyperparameters really matter, because it tries more distinct values of each.
- Neither works.
- Random search needs no validation set.
>> A grid wastes trials repeating the same values of the important settings.

@@ error-analysis
say: Error analysis means studying the model's mistakes, grouping them, and fixing the causes that matter most.
mixup: Error analysis is not just reporting one overall score. An average can look fine while the model fails badly for one group or one kind of input.
real: In the 2018 Gender Shades study, Joy Buolamwini and Timnit Gebru broke down the errors of commercial face-analysis systems by gender and skin type. Error rates for lighter-skinned men were under 1%, while for darker-skinned women they reached about 35% for the worst system. The overall accuracy figures had hidden the gap; within a year the companies had released improved versions.

## 1
A pupil gets 70% on a maths test. Knowing the score helps a little. Looking at the wrong answers helps much more: maybe every mistake is on fractions.

Now the pupil knows exactly what to practise.

**Error analysis** is doing this for AI models: looking at the examples the model got wrong, sorting them into kinds, and fixing the biggest kind first. It is usually the fastest way to make a model better.

?? A model is 92% accurate. What is the most useful next step to improve it?
- Celebrate.
- *Look at the 8% it gets wrong and find what they have in common.
- Train it for twice as long without looking.
- Delete the hard examples.
>> Mistakes tell you what to fix; the score alone does not.

## 2
**Error analysis** is the systematic study of a model's mistakes, usually on the [[validation-set]]:

1. **Collect** examples the model got wrong.
2. **Read** a sample of them yourself.
3. **Group** them by cause: blurry images, a particular customer type, mislabelled examples, missing features.
4. **Count** how many errors fall in each group.
5. **Fix** the largest or most important group first, and measure again.

It also means **slicing** results: measuring performance separately for different groups, regions, products or input types. An overall score can hide a group where the model fails badly, which may matter more than the average, both for usefulness and for [[fairness]].

Error analysis often reveals that the problem is not the model at all, but the [[data]]: wrong labels, a missing feature, or a gap in what was collected.

?? Error analysis shows 40% of a model's mistakes are on mislabelled examples. What should you fix first?
- Use a bigger model.
- *The labels.
- The learning rate.
- Nothing; it is normal.
>> Wrong labels teach the model wrong answers and mark right answers as wrong.

## 3
**A worked example.** A model classifying customer emails makes 200 errors on validation data. Reading 100 of them:

| Cause | Count of 100 | Possible fix |
|---|---|---|
| Arabic or mixed-language emails | 34 | Add training examples; language-aware model |
| Very short emails ("pls call") | 22 | Use account context as features |
| Label errors | 18 | Relabel; clearer guidelines |
| Genuinely ambiguous | 15 | Allow "needs human" route |
| Other | 11 | — |

The biggest win is clear: a third of errors involve non-English text. Fixing the label errors is cheap and also helps evaluation. Ambiguous cases suggest the system should hand them to people rather than guess.

**Slicing in code:**

```python
df_val["correct"] = (pred == y_val)
df_val.groupby("language")["correct"].agg(["mean", "count"])
df_val.groupby(["region", "product"])["correct"].mean().sort_values().head(10)
```

**The confusion matrix** shows which classes are mistaken for which, such as complaints labelled as general queries ([[confusion-matrix]]).

?? In the example, why does the "genuinely ambiguous" group suggest a change to the system rather than the model?
- Ambiguous emails are spam.
- *If even people cannot agree, the best design may route those emails to a person instead of forcing a guess.
- The model needs more layers.
- Ambiguous emails should be deleted.
>> Some errors are best handled by system design, not more training.

## 4
**Making error analysis routine:**

- **Log predictions with context**: inputs, outputs, confidence, model version, and later the true outcome, so errors can be studied in production too ([[monitoring]], [[tracing]]).
- **Define slices up front**: regions, products, customer segments, languages, device types. Track metrics for each, and alert when any slice drops ([[metrics]]).
- **Look at confident mistakes**: high-confidence errors often reveal label errors or [[leakage]].
- **Build a regression set**: once a failure is fixed, add examples of it to a test suite so it cannot quietly return ([[ml-tests]], [[eval-ci]]).
- **Weigh by cost**: a missed fraud costs more than a false alarm; rank error groups by business impact, not just count ([[business-metrics]]).

**Tools** such as cleanlab find likely label errors; slice-discovery methods cluster errors automatically to suggest groups you had not thought of.

?? Why add examples of a fixed failure to a permanent test suite?
- To make the test suite larger.
- *So future changes that reintroduce the failure are caught automatically.
- It improves training speed.
- Tests must grow every week.
>> A regression set turns past lessons into ongoing checks.

## 5
**Origins and practice.** Error analysis is central to applied machine learning teaching; Andrew Ng's *Machine Learning Yearning* (2018) popularised the practice of manually examining a hundred errors before choosing what to work on, and estimating the ceiling each fix could reach.

**Hidden stratification.** Oakden-Rayner and colleagues (2020) showed medical imaging models with strong overall performance could fail on clinically important subgroups that were not labelled, such as cancers without visible treatment markers. Methods such as Domino (Eyuboglu and colleagues, 2022) discover such slices automatically using embeddings.

**Shortcut learning.** Geirhos and colleagues (2020) collected cases where models succeeded for the wrong reasons, relying on background, texture or hospital-specific markers; error analysis on carefully varied inputs exposes them.

**For language models and agents,** error analysis means reading transcripts and traces, labelling failure types (wrong tool, hallucinated fact, misunderstood instruction), and building evaluation sets from them; practitioners often describe it as the most valuable and most neglected step in building AI applications ([[agent-tracing]], [[hallucination]]).

Open: scaling error analysis to systems with millions of interactions, where people cannot read even a fraction, without losing the judgement that makes it useful.

?? What is "hidden stratification"?
- Data stored in hidden layers.
- *Subgroups within a class where a model fails, invisible in overall metrics because they are not labelled.
- A secret test set.
- A kind of regularisation.
>> Strong averages can conceal important unlabelled subgroups with poor performance.
