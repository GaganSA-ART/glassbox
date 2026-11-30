@@ data-parallel
say: Each GPU holds a copy of the model, trains on different data, and they average their gradients.
mixup: Data parallelism does not make one model faster on one example. It processes more examples per step by giving each GPU a different slice of the batch, so the speed-up depends on a large enough batch, and on the GPUs communicating quickly enough not to wait for each other.
real: In 2017 Priya Goyal and colleagues at Facebook trained a ResNet-50 on ImageNet in one hour, on 256 GPUs, using a batch of 8,192 images. Earlier runs of this size took days. The trick was a simple rule for raising the learning rate in proportion to the batch size, plus a gentle warm-up at the start. Accuracy matched the usual small-batch training, showing that data parallelism could scale to hundreds of chips.

## 1
Imagine a teacher with 800 essays to mark and one afternoon. She hires 8 assistants and copies the marking guide for each. Each assistant marks 100 different essays. At the end of the day they meet, compare notes on where the guide needed changing, agree one new version, and everybody takes it away. The next day, the same again.

That is **data parallelism**. Every GPU holds a complete copy of the model. Each one works on its own slice of the training examples and works out how the model should change. Then they all share and average their findings, so every copy makes the same change and stays identical.

With 8 GPUs you get through the data in about an eighth of the time, as long as the meeting does not take too long.

?? In data parallelism, what is different between the GPUs?
- The model they hold.
- *The slice of data each one processes.
- The loss function.
- The number of layers.
>> Every GPU has the same model, but each sees different examples.

## 2
In **data parallel** training, each of $N$ GPUs:

1. holds an identical copy of the model and optimiser state,
2. takes a different slice of the batch (its own mini-batch, see [[sgd]]),
3. runs the forward and backward pass to get its own gradients,
4. joins an **all-reduce**: all GPUs exchange and average their gradients, so each ends up with the same average,
5. applies the same update, so the copies stay identical.

The result is the same as training one model on the whole batch at once. If each of 4 GPUs processes 32 examples, the effective batch is 128.

**What it buys.** More examples per second, almost in proportion to the number of GPUs when communication is quick. It is the simplest way to use many chips, and the most common ([[distributed]]).

**What it needs.** Fast links between GPUs ([[interconnects]]), and enough memory in each GPU to hold the whole model and its optimiser state. When the model is too big for that, the state is split between GPUs ([[sharding]], [[fsdp]]), or the model itself is cut into pieces ([[model-parallel]], [[pipeline-parallel]], [[expert-parallel]]). Large runs combine several of these.

**What it is not.** It is not model parallelism: there, one model is split across chips. It is also different from [[federated]] learning, where data stays on separate devices for privacy.

**How to think about it.** Training on a big batch gives a less noisy gradient. Data parallelism buys a bigger batch by spreading it across chips, but only helps while a bigger batch still improves learning ([[training-loop]]). Past a point, extra chips only reduce noise that was already small.

?? After the all-reduce step, what do all GPUs hold?
- Different gradients.
- *The same averaged gradient, so they make the same update.
- Different models.
- No gradients.
>> Averaging gives every copy the same update, which keeps them in sync.

## 3
**The averaging step, by hand.** Four GPUs compute the gradient for one weight on their own examples: $0.8$, $1.2$, $1.0$, $1.4$. The all-reduce gives the average $(0.8 + 1.2 + 1.0 + 1.4)/4 = 1.1$ to every GPU. With learning rate 0.1 each subtracts $0.11$, and the copies remain identical.

**How much data moves.** A common method is the **ring all-reduce**: each GPU sends and receives around $2\frac{N-1}{N}$ times the size of the gradients. For a model with 1 billion parameters, with gradients in 16-bit (2 GB) and $N = 8$: $2 \times \frac{7}{8} \times 2 \text{ GB} = 3.5$ GB per GPU per step. If the links deliver an effective 100 GB/s (an illustrative figure), that is about 35 ms. If the compute for the step takes 500 ms, communication is a small cost, especially if it overlaps with the backward pass.

**Scaling the batch and the learning rate.** Going from 1 GPU with batch 256 to 32 GPUs with total batch 8,192 multiplies the batch by 32. Goyal and colleagues' **linear scaling rule** multiplies the learning rate by 32 too: from 0.1 to 3.2. Warm-up, starting with a small rate and rising over the first few epochs, stops the early steps from blowing up.

**What does not scale.** If the data of 8,192 examples carries about the same information as 1,024 would, seven eighths of the extra chips are wasted. The point where this begins is the **critical batch size**.

?? Four GPUs compute gradients 0.8, 1.2, 1.0 and 1.4. What does each use for its update?
- 0.8
- 1.4
- *1.1, the average
- 4.4, the total
>> All-reduce averages the gradients, so every GPU uses (0.8 + 1.2 + 1.0 + 1.4) / 4.

## 4
```python
# launch with: torchrun --nproc_per_node=8 train.py
import torch, torch.distributed as dist
from torch.nn.parallel import DistributedDataParallel as DDP
from torch.utils.data import DataLoader, DistributedSampler

dist.init_process_group("nccl")
rank = dist.get_rank()
torch.cuda.set_device(rank)
model = DDP(build_model().cuda(), device_ids=[rank])

sampler = DistributedSampler(dataset)                  # each rank sees its own slice
loader = DataLoader(dataset, batch_size=32, sampler=sampler)
for epoch in range(epochs):
    sampler.set_epoch(epoch)                           # reshuffle differently each epoch
    for x, y in loader:
        loss = loss_fn(model(x.cuda()), y.cuda())
        opt.zero_grad(); loss.backward(); opt.step()   # gradients averaged in backward()
```

**How DDP is fast.** PyTorch's DistributedDataParallel (Li and colleagues, 2020) groups gradients into buckets, 25 MB by default, and starts the all-reduce for each bucket as soon as its gradients are ready, so communication overlaps with the rest of the backward pass. The communication library is NCCL.

**Typical settings.** Per-GPU batch as large as memory allows, global batch up to the critical size, learning rate scaled with it, warm-up, and gradient accumulation if you need a bigger batch than fits.

**Failure modes.**

- **Stragglers**: one slow GPU makes all the others wait.
- **Unequal data**: ranks with fewer examples finish early and the job hangs.
- **Batch norm**: statistics are per GPU unless synchronised ([[normalisation]]).
- **Memory duplication**: every GPU stores the full model, gradients and optimiser state, about 16 bytes per parameter with Adam in mixed precision ([[mixed-precision]]). A 7-billion-parameter model needs about 112 GB per GPU, too much for an 80 GB card, so shard it with FSDP.
- **Different random seeds** for dropout or augmentation on each rank are fine; different initial weights are not.
- **Hardware failures** are frequent at scale, so save checkpoints often ([[checkpoints]], [[failures]]).

**Measuring.** Compare throughput at 1, 8 and 64 GPUs: scaling efficiency is the ratio to perfect scaling ([[profiling]]).

?? Why does DDP start sending gradients before the backward pass finishes?
- To lower the learning rate.
- *Overlapping communication with computation hides the cost of the all-reduce.
- To skip some gradients.
- To change the batch size.
>> Gradients for later layers are ready first and can be sent while earlier layers are still computing.

## 5
**Making big batches work.** Goyal and colleagues (2017) set the template. You and colleagues (2017, LARS; 2019, LAMB) gave layer-wise adaptive rates that allowed batches of tens of thousands, training BERT in 76 minutes with LAMB. McCandlish and colleagues (2018) defined the "gradient noise scale", which predicts the critical batch size. Shallue and colleagues (2019) measured scaling carefully and found the useful batch size depends strongly on the model and data, with no single rule.

**Beyond one data centre.** Frequent all-reduces need very fast links. DiLoCo (Douillard and colleagues, 2023) lets groups of GPUs train locally for hundreds of steps and synchronise rarely, using a two-level optimiser, so slow links suffice. Prime Intellect reported in 2024 training a 10-billion-parameter model, INTELLECT-1, with a DiLoCo-based method on machines spread across three continents. Training across distant data centres could pool power and chips that no single site has ([[datacentres]]).

**Fault tolerance.** Meta reported that a 54-day stretch of Llama 3 training on up to 16,000 GPUs had 466 job interruptions, 419 of them unexpected, and about 78 per cent of the unexpected ones were traced to hardware problems ([[failures]]). Systems must treat failure as routine.

**Learning from slow, sparse sharing.** [[federated]] learning also trains across separated machines, with data that cannot move.

Open: how far communication can be cut without hurting quality, how to train well across unreliable and slow connections, and whether bigger batches keep giving returns for the largest models.

?? What problem was DiLoCo designed to ease?
- Choosing a learning rate.
- *The need for fast links, by letting GPU groups train locally for many steps before synchronising.
- Running out of data.
- Labelling images.
>> Less frequent communication makes distributed training possible over slow connections.

@@ checkpoints
say: Saving the full training state regularly so a crash costs minutes, not weeks.
mixup: A checkpoint is not just the model's weights. To resume exactly, you also need the optimiser's running averages, the step count, the learning-rate schedule position and the data position. Saving only the weights restarts training with a mismatched, forgetful optimiser.
real: When Meta trained its 175-billion-parameter OPT language model in 2021 and 2022, the team's published notes recorded at least 35 manual restarts and the replacement of more than 100 machines over about two months, because hardware failed and training loss sometimes blew up. Each time, the run was restarted from the latest saved checkpoint, sometimes from an earlier one, rather than from the beginning.

## 1
Playing a long video game, you save your progress at the end of each level. If the power goes out, you lose only the last few minutes, not the whole game. And if you take a wrong turn that ruins the run, you can reload an earlier save and try again.

A **checkpoint** is a save point for training. A big model can take weeks on thousands of chips, and at that scale something is bound to break: a chip overheats, a cable fails, the numbers blow up. Every so often, the training program writes down everything needed to carry on from exactly where it was.

When trouble strikes, it reloads the latest save and keeps going. The cost of a crash falls from "start again" to "redo the last few minutes".

?? What is the main purpose of checkpoints during training?
- To make the model smaller.
- *To limit how much work is lost when something fails.
- To speed up the arithmetic.
- To label the data.
>> A saved state means a failure costs only the work since the last save.

## 2
A **checkpoint** is a saved snapshot of the whole training state, written to disk at intervals.

**What goes in it.**

- The **model weights** (often in both full and reduced precision).
- The **optimiser state**: for Adam, two running numbers per parameter ([[optimisers]]).
- The **learning-rate schedule** position and the **step count**.
- The **random-number generator states**, and where in the data the run had got to, so that resuming replays no example twice and skips none ([[reproducible]]).
- For mixed precision, the loss-scale value ([[mixed-precision]]).

Writing and reading these is the job of [[save-load]]. A checkpoint is the practical form of the [[training-loop]]'s state.

**Why it matters.**

- **Failure**: large runs fail often ([[failures]]).
- **Bad turns**: if the loss spikes ([[loss-spikes]]), roll back to a checkpoint from before and continue with a change.
- **Choosing the best model**: keep checkpoints, then pick the one with the best score on held-out data ([[early-stopping]]).
- **Sharing**: a final checkpoint of the weights is what open models release ([[model-formats]]).

**Trade-off.** Saving takes time and storage. Save too rarely and a crash wastes hours. Save too often and you spend a large share of the run writing files.

**What it is not.** It is not the same as gradient checkpointing, a trick to save memory during one step by recomputing some values ([[grad-checkpointing]]), and it is not a backup of the data.

**How to think about it.** Think of insurance: a small steady cost, to avoid a rare large loss.

?? Why save the optimiser's state in a checkpoint, and not just the weights?
- The optimiser state is the data.
- *To resume exactly, the optimiser's running averages are needed; otherwise it restarts with no memory.
- The weights cannot be saved alone.
- It makes the file smaller.
>> Adam's averages affect every step, so losing them changes how training continues.

## 3
**How big is it?** For a model with 7 billion parameters trained with Adam in mixed precision: the 32-bit master weights take 4 bytes each, and the two Adam averages 4 bytes each, so $7 \times 10^{9} \times 12 = 84$ GB. Adding a 16-bit copy of the weights ($14$ GB) makes about 98 GB. Weights only, for sharing, are just 14 GB.

**How often?** Let $\delta$ be the time to write a checkpoint, $\tau$ the time between checkpoints, and $M$ the average time between failures. Roughly:

$$\text{wasted fraction} \approx \frac{\delta}{\tau} + \frac{\tau}{2M}$$

The first term is the time spent saving. The second is the average work lost to a failure, which hits halfway through an interval on average. Take $\delta = 2$ minutes and $M = 6$ hours $= 360$ minutes.

| Interval $\tau$ | Saving cost $\delta/\tau$ | Lost work $\tau/2M$ | Total wasted |
|---|---|---|---|
| 5 min | 40% | 0.7% | about 41% |
| 38 min | 5.3% | 5.3% | about 10.5% |
| 360 min | 0.6% | 50% | about 51% |

Setting the two terms equal gives the best interval, the Young–Daly rule: $\tau \approx \sqrt{2\delta M} = \sqrt{2 \times 2 \times 360} \approx 38$ minutes.

**Make saving cheaper and the best interval gets shorter.** If $\delta$ drops to 10 seconds, $\tau \approx \sqrt{2 \times 0.17 \times 360} \approx 11$ minutes, and waste falls to roughly 3%. That is why teams work hard on fast checkpointing.

?? What happens to the best checkpoint interval if saving a checkpoint becomes much faster?
- It gets longer.
- *It gets shorter, because each save costs less.
- It stays the same.
- Checkpoints are no longer needed.
>> The best interval grows with the square root of the save time, so cheaper saves allow more frequent ones.

## 4
```python
import os, torch

def save_ckpt(path, model, opt, sched, step, scaler=None):
    state = {
        "model": model.state_dict(), "opt": opt.state_dict(),
        "sched": sched.state_dict(), "step": step,
        "rng": torch.get_rng_state(),
        "cuda_rng": torch.cuda.get_rng_state_all(),
    }
    if scaler: state["scaler"] = scaler.state_dict()
    torch.save(state, path + ".tmp")
    os.replace(path + ".tmp", path)          # atomic: never leave a half-written file

def load_ckpt(path, model, opt, sched):
    s = torch.load(path, map_location="cpu", weights_only=False)  # only for files you trust
    model.load_state_dict(s["model"]); opt.load_state_dict(s["opt"])
    sched.load_state_dict(s["sched"]); torch.set_rng_state(s["rng"])
    return s["step"]
```

**Practical points.**

- **Write to a temporary file, then rename**, so a crash during saving does not destroy the previous good checkpoint.
- **Keep several**: the last few, plus one every few thousand steps. A corrupted or already-diverging latest save is a classic trap.
- **Large models**: each GPU saves its own shard in parallel (`torch.distributed.checkpoint`), and saving can happen in the background so training does not stop (asynchronous checkpointing) ([[sharding]], [[fsdp]]).
- **Test the resume** before the real run: stop at step 100, resume, and confirm the loss continues smoothly.
- **Safety**: loading a pickle-based file can run arbitrary code, so never load checkpoints from untrusted sources. Use safer formats for sharing ([[model-formats]]).
- **Change of setup**: resuming on a different number of GPUs needs a format that can reshard.

**Failure modes.** A resume where the loss jumps up (optimiser state or schedule not restored), where data repeats (data position not restored), or where checkpoints were silently truncated because the disk filled up. Log and verify file sizes, and keep a checksum.

?? Why write a checkpoint to a temporary file and then rename it?
- To make the file smaller.
- *If the program crashes mid-write, the previous good checkpoint is still intact.
- To change the file format.
- It is required by the GPU.
>> A rename is atomic, so you never end up with a half-written checkpoint as your only copy.

## 5
**Faster saving.** Mohan and colleagues (2021, CheckFreq) split saving into a quick copy and a slow background write, and tuned the frequency to keep overhead low. Wang and colleagues (2023, Gemini) kept checkpoints in the memory of other machines in the cluster, so they could be fetched in seconds, and reported failure recovery more than 13 times faster than with existing approaches. Eisenman and colleagues (2022, Check-N-Run) saved only the parts of huge recommendation models that had changed.

**Failures are the normal case.** Reports from large runs, such as OPT-175B (Zhang and colleagues, 2022) and Llama 3 (Meta, 2024), show that interruptions arrive every few hours at the scale of thousands of chips, so recovery speed matters as much as peak speed ([[failures]]).

**Checkpoints as artefacts.** Beyond recovery, checkpoints are how open models are shared and versioned: the Hugging Face Hub holds a very large number of them, each a set of weight files with a configuration ([[model-registry]], [[open-weights]]). Intermediate checkpoints are also useful for research: EleutherAI's Pythia models (Biderman and colleagues, 2023) released many checkpoints from each training run, so researchers could study how abilities develop during training.

**Averaging checkpoints.** Averaging the weights of several checkpoints from late in training, or of different fine-tuned models, often gives a better model than any single one ([[model-merging]]).

Open: checkpointing for runs with hundreds of thousands of chips, making recovery nearly instant, and whether averaging and merging can make intermediate checkpoints more useful products.

?? What did Wang and colleagues' Gemini system (2023) do to speed recovery?
- It removed the optimiser.
- *It kept checkpoints in other machines' memory so they could be fetched in seconds, making recovery much faster.
- It stopped checkpointing.
- It compressed the model to 1 bit.
>> Memory is far faster than disk, so recovery from a common failure avoids slow storage.

@@ model-formats
say: Standard file formats for weights and graphs, so a model trained in one place can run in another.
mixup: A model file is not the model's code. Most weight formats store only the numbers, so you still need to know the architecture that uses them. And the file format changes how safe, fast and portable the model is, not what it knows.
real: Python's standard pickle format, long used by PyTorch to save models, can run any code written into the file when it is loaded. Hugging Face developed the safetensors format, with a plain-text header followed by raw numbers, so that loading cannot run code, and in 2023 had it independently audited by the security firm Trail of Bits. Security researchers have reported finding malicious pickle-based models uploaded to public model hubs, and safetensors has become the usual way of sharing open weights.

## 1
Think of a recipe card. It has to be written down so that any cook, in any kitchen, can follow it. If everyone used a private shorthand, a recipe from one kitchen would be useless in another.

A trained model is a very large collection of numbers, its weights, plus a description of how they connect. To move it from where it was trained to where it will run, perhaps a different computer, a phone or a different programme, it has to be saved in a **file format** that both sides understand.

A good format is like a clear recipe card: it says exactly what each number is and where it belongs, it is quick to read, and, importantly, it cannot hide anything harmful. Different formats exist because a data-centre server, a laptop and a phone each want something different.

?? Why do we need standard model file formats?
- So the model will be larger.
- *So a model saved in one place can be loaded and run correctly somewhere else.
- To hide the weights.
- To make training faster.
>> A shared format is a shared language between the trainer and whoever runs the model.

## 2
A **model format** is a way of laying out a model's contents in a file. Two things might be stored.

- **Weights**: the learned numbers, grouped into named tensors ([[tensors]]).
- **The graph or architecture**: which operations connect the tensors, and in what order.

**Common formats.**

| Format | Stores | Typical use |
|---|---|---|
| PyTorch `.pt` / `.bin` (pickle) | weights, plus arbitrary Python objects | training checkpoints; unsafe from strangers |
| **safetensors** | weights only, in a simple layout | sharing open models |
| **ONNX** | graph plus weights | moving models between frameworks and runtimes |
| **GGUF** | weights (often quantised) plus settings and tokeniser | running language models locally |
| TensorFlow SavedModel, TFLite, Core ML | graph plus weights | production and mobile systems |

**Why they matter.**

- **Portability**: train in one framework, serve in another, or on a phone ([[compile-models]], [[edge]]).
- **Safety**: loading a file from the internet should not run code ([[supply-chain]]).
- **Speed**: a good layout lets a server load a 14 GB model in seconds.
- **Reproducibility**: a standard format means the same weights give the same answers anywhere.

**What it is not.** A format is not a model, and converting between formats should not change the model's behaviour, apart from deliberate steps such as shrinking the numbers ([[quantisation]]). It is also not the same as a [[checkpoints|checkpoint]], which includes training state.

**How to think about it.** A [[network]] is a recipe plus numbers. The format decides how the numbers are packed, and whether the recipe travels with them. Because weights in a file are the [[representation]] the model has learned, a trustworthy, well-documented format is how that knowledge is shared.

?? What is the main safety problem with pickle-based model files?
- They are too large.
- *Loading one can run arbitrary code hidden in the file.
- They cannot hold numbers.
- They only work on CPUs.
>> Pickle was designed to rebuild Python objects, which can include running instructions.

## 3
**A tiny safetensors file, by hand.** A model with two tensors: a 2 × 2 weight matrix `w` and a 2-number bias `b`, each number a 32-bit float (4 bytes). The file has three parts.

1. **8 bytes**: a number saying how long the header is.
2. **The header**, in plain JSON:
`{"w":{"dtype":"F32","shape":[2,2],"data_offsets":[0,16]},"b":{"dtype":"F32","shape":[2],"data_offsets":[16,24]}}`
3. **The raw numbers**: 16 bytes for `w`, then 8 bytes for `b`.

The header here is 112 characters long. So the file is $8 + 112 + 24 = 144$ bytes. To read `b`, a program reads 8 bytes, reads the 112-byte header, sees that `b` sits at bytes 16 to 24 of the data section, and goes straight there. It never needs to read `w`, and nothing in the file can be executed.

**How big are real files?** Size is the number of parameters times bytes per number.

| Model | 16-bit (2 bytes) | 8-bit (1 byte) | 4-bit (0.5 bytes) |
|---|---|---|---|
| 7 billion parameters | 14 GB | 7 GB | 3.5 GB (a little more with scales) |
| 70 billion parameters | 140 GB | 70 GB | 35 GB |

Big models are split into several files, such as `model-00001-of-00004.safetensors`, with a small index file saying which tensor lives in which shard.

?? In the example file, how many bytes of raw numbers are there, and how are they used?
- 112 bytes, read in full every time.
- *24 bytes: 16 for the matrix and 8 for the bias, and each tensor can be read separately using the header's offsets.
- 144 bytes of code.
- 0 bytes.
>> 4 floats take 16 bytes and 2 floats take 8; the header says where each starts.

## 4
```python
from safetensors.torch import save_file, load_file
from safetensors import safe_open

save_file(model.state_dict(), "model.safetensors")         # tensors only
weights = load_file("model.safetensors", device="cpu")     # no code can run
model.load_state_dict(weights)

# read one tensor without loading the rest (memory-mapped)
with safe_open("model.safetensors", framework="pt") as f:
    print(f.keys())
    w = f.get_tensor("layers.0.attn.q_proj.weight")
```

```python
# export to ONNX to run anywhere with ONNX Runtime
torch.onnx.export(model, example_input, "model.onnx", opset_version=17,
                  input_names=["x"], output_names=["y"], dynamic_axes={"x": {0: "batch"}})
```

**Choosing.**

- **Share open weights**: safetensors, with a config file naming the architecture ([[open-weights]]).
- **Run on diverse hardware**: ONNX, or a compiler's own format ([[compilers]]).
- **Laptop or phone language models**: GGUF with quantised weights, run by llama.cpp and similar tools ([[local-models]]).
- **Training state**: framework checkpoints, with optimiser state ([[checkpoints]]).

**Pitfalls.**

- **Names must match**: a weight renamed between code versions loads as "missing" or "unexpected" keys. Print them rather than loading with strictness off and ignoring the warning.
- **Dtype surprises**: a model saved in bfloat16 and loaded as float32 uses double the memory, or the reverse loses accuracy.
- **Conversion drift**: exporting a graph can silently change operations. Compare outputs of the original and converted model on test inputs.
- **Untrusted files**: use `weights_only=True` with `torch.load` (the default in recent PyTorch versions), prefer safetensors, and check provenance and hashes ([[model-signing]], [[ai-bom]]).

?? You export a model to ONNX. What should you always do afterwards?
- Delete the original.
- *Run the same test inputs through both and check that the outputs agree closely.
- Rename the layers.
- Retrain the model.
>> Conversion can silently change behaviour, so you verify equivalence.

## 5
**Why many formats exist.** Each came from a need. Pickle was convenient for Python. ONNX (introduced by Facebook and Microsoft in 2017) aimed to let models move between frameworks. GGUF, from the llama.cpp project (2023), replaced its earlier GGML format to put weights, tokeniser and settings in one extensible file that can be memory-mapped and holds many quantisation types. Safetensors (Hugging Face, 2022) put safety and fast loading first.

**Security.** Model files are software supply-chain risks ([[supply-chain]]). Beyond pickle, researchers have shown that even safe-looking weights can hide behaviour planted during training ("backdoors", see [[poisoning]]), which no file format can fix. Work on signing models and recording where they came from aims to let users check who made a file and whether it was altered ([[model-signing]]).

**Standardising the graph.** Compilers turn a model into a graph of operations, which vendor tools then optimise for each chip. Efforts to define common intermediate forms, such as ONNX and MLIR-based representations, aim to make any model run efficiently on any hardware, but the pace of new operations in models, such as new attention variants, keeps outrunning the standards ([[compile-models]]).

**Metadata and documentation.** Model cards (Mitchell and colleagues, 2019) describe intended use, data and limits ([[model-cards]]). Putting such information into the file or next to it, along with the licence, is an open practice question.

Open: a single format that is safe, fast, portable across chips and expressive enough for new designs, and trustworthy ways to verify that a model file matches its claimed origins.

?? Why can't a file format alone make a downloaded model trustworthy?
- Formats always contain viruses.
- *A safe format stops code execution, but the weights themselves could still have been trained to behave badly.
- Formats cannot be signed.
- Weights cannot be read.
>> File safety and model trustworthiness are different problems.

@@ edge
say: Shrinking a model so it runs on the device itself: faster, private, and free of a network.
mixup: "On the device" does not mean the same model squeezed in unchanged. A model that runs on a phone is usually much smaller and heavily compressed, and it trades some ability for speed, privacy and independence from a connection. Phones are limited by memory and battery more than raw speed.
real: In June 2024 Apple described the language model behind Apple Intelligence that runs on its own devices: about three billion parameters, with the weights compressed to an average of roughly 3.5 to 3.7 bits each (the figure differs between Apple's posts), mixing 2-bit and 4-bit values. Apple reported it generating about 30 tokens per second on an iPhone 15 Pro. At 16 bits the same model would need about 6 GB, so the compression cuts its memory to under a quarter.

## 1
When you use a voice assistant over the internet, your words travel to a distant computer, wait for an answer, and come back. If the signal is weak, you wait. And your words went to someone else's machine.

Now imagine the thinking happens inside your phone. It answers at once, works in a tunnel or on a plane, and your words never leave your hands.

That is **edge AI**: running the model on the device itself, at the "edge" of the network, instead of in a data centre. The problem is that phones are small. A model made for a data centre is too big, too hungry and too hot for one. So it must be put on a diet first: its numbers stored in fewer bits, its size trimmed, its code tuned for the phone's chips.

?? What is the main benefit of running a model on your own device?
- It is always smarter than the cloud version.
- *It responds quickly, works without a connection, and keeps your data on the device.
- It uses no battery.
- It needs no training.
>> No round trip to a server means lower delay, offline use and more privacy.

## 2
**Edge AI** runs trained models on local devices: phones, laptops, watches, cars, cameras, factory sensors.

**Why do it?**

- **Speed**: no network trip, so responses feel instant, important for voice, camera and driving.
- **Privacy**: sensitive data such as photos, messages and health readings stays on the device ([[privacy]]).
- **Reliability**: works with no signal.
- **Cost**: each user's phone supplies the computing, not your servers ([[unit-economics]]).

**Why is it hard?** A phone has a few gigabytes of memory to share with everything else, a battery, limited cooling, and a chip that is much weaker than a data-centre GPU. So models are made small in several ways.

- **Smaller numbers** ([[quantisation]]): store weights in 8, 4 or fewer bits. This is the extension of [[mixed-precision]] to the finished model.
- **Smaller models**: train a small model to copy a large one ([[distillation]]), or design it to be small from the start.
- **Pruning and sharing**: remove or reuse parts that matter little ([[compression]]).
- **Compilation**: turn the model into code tuned for the phone's own accelerator, often called an NPU ([[compile-models]]).

**Where you meet it.** Face unlock, keyboard suggestions, voice recognition, photo search and editing, live translation, and small chatbots.

**What it is not.** It is not training on the device, which is rarer, though [[federated]] learning does some. And it does not replace the cloud: hard questions are often passed to a larger model, a split sometimes called hybrid AI.

**How to think about it.** Every edge model is a negotiation between quality, speed, memory and battery. Compression buys fit; you pay in a little accuracy. Local models ([[local-models]]) are the laptop-sized version of the same idea.

?? Which of these is a way to make a model fit on a phone?
- Add more layers.
- *Store its weights in fewer bits.
- Train it for longer on the phone.
- Send every request to a server.
>> Fewer bits per weight shrink memory use and speed up arithmetic.

## 3
**Does it fit?** Take a 3-billion-parameter model.

| Storage | Bytes per weight | Size |
|---|---|---|
| 32-bit | 4 | 12 GB |
| 16-bit | 2 | 6 GB |
| 8-bit | 1 | 3 GB |
| 4-bit | 0.5 | 1.5 GB |
| 3.7 bits average (mixed) | 0.46 | about 1.39 GB |

A phone with 8 GB of memory, shared with the operating system and apps, cannot spare 6 GB, but it can spare about 1.4 GB. Quantising is what makes the model fit.

**How fast can it write?** To produce each new word-piece the chip must read all the weights once from memory. If the phone's memory delivers, say, 50 GB/s (an illustrative figure) and the model is 1.39 GB:

$$\frac{50 \text{ GB/s}}{1.39 \text{ GB}} \approx 36 \text{ tokens per second}$$

as an upper limit. Memory speed, not the chip's arithmetic, sets the pace ([[hbm]]). A 16-bit version at 6 GB would manage about 8 tokens per second, which would feel slow. So smaller weights give both fit and speed.

**What about the conversation?** The model's cache grows with each word of context and uses extra memory ([[kv-cache]]), which is why on-device assistants often have shorter context.

**Battery.** Moving a byte from memory costs far more energy than doing arithmetic on it, so smaller models also save power.

?? A phone reads 1.5 GB of weights per generated token from memory that supplies 45 GB/s. About how many tokens per second at most?
- 3
- *30
- 300
- 67,500
>> 45 divided by 1.5 is 30 tokens per second.

## 4
```python
# Convert and quantise a small model for phones (conceptual outline)
import torch
model.eval()
example = torch.randn(1, 3, 224, 224)

# 1. Post-training 8-bit dynamic quantisation of linear layers
q = torch.ao.quantization.quantize_dynamic(model, {torch.nn.Linear}, dtype=torch.qint8)

# 2. Export for a phone runtime (ExecuTorch / Core ML / LiteRT)
exported = torch.export.export(model, (example,))
# ...then lower to the target backend and check outputs against the original model
```

**The toolbox.**

| Runtime | For |
|---|---|
| LiteRT (formerly TensorFlow Lite) | Android and microcontrollers |
| Core ML | Apple devices, uses the Neural Engine |
| ExecuTorch | PyTorch models on phones and embedded devices |
| ONNX Runtime Mobile | cross-platform |
| llama.cpp, MLC LLM | language models on phones and laptops, using GGUF files ([[model-formats]]) |

**Methods for language models.** GPTQ (Frantar and colleagues, 2022) and AWQ (Lin and colleagues, 2023) quantise weights to 4 bits after training with little loss, by correcting for the error layer by layer, or protecting the most important weights.

**Engineering concerns.**

- **Test on real devices**: speed and memory differ widely between phone models. Measure latency at the 95th percentile, not only the average.
- **Thermal throttling**: sustained use heats the phone and slows the chip.
- **Memory limits**: an app that exceeds its limit is killed by the operating system.
- **Updating**: models ship inside apps or are downloaded, so versioning matters ([[model-registry]]).
- **Quality loss**: re-run your evaluations on the compressed model, including rare cases ([[evals]]).

?? Why should you test an edge model on real devices rather than only on a development computer?
- Phones have more memory.
- *Speed, memory and heat behaviour differ greatly between devices and from a workstation.
- The model changes when it is copied.
- Real devices cannot run models.
>> Phone chips, memory and cooling are very different from a server's.

## 5
**What is possible now.** Phi-3-mini (Microsoft, 2024) has 3.8 billion parameters and, quantised to 4 bits, was reported to run on an iPhone at over 12 tokens per second. MobileLLM (Liu and colleagues, 2024) argued that for models under a billion parameters, depth matters more than width and that reusing layers helps.

**How low can bits go?** Dettmers and Zettlemoyer (2022) studied many models and found that 4-bit weights gave about the best trade-off between size and accuracy for a fixed memory budget. Ma and colleagues (2024, BitNet b1.58) trained models whose weights take only the values −1, 0 and 1, about 1.58 bits each, and reported performance close to full precision at the same size, which would allow far cheaper arithmetic. Whether this holds at the largest scales is still being tested ([[quantisation]]).

**Hybrid systems.** A small model on the device handles most requests, and a larger cloud model takes the hard ones. Designing the hand-off, deciding what may leave the device, and showing it clearly to the user are active design problems ([[model-routing]], [[privacy]]).

**Learning on the device.** McMahan and colleagues (2017) introduced federated learning, in which phones improve a shared model without sending raw data ([[federated]]). Personalising models on-device, with privacy guarantees, is an open research area ([[differential-privacy]]).

**Hardware.** Phone and laptop chips increasingly carry neural processing units. Memory bandwidth, not arithmetic, remains the main limit, which is why designers favour small, heavily quantised models ([[ai-chips]]).

Open: how capable a fully local assistant can become, how to keep local models up to date, and how to give users real control over what leaves their devices.

?? What did Dettmers and Zettlemoyer (2022) find about bit-width?
- Using 32 bits was always best.
- *For a fixed memory budget, 4-bit weights gave about the best trade-off between model size and accuracy.
- 1-bit weights were perfect.
- Bit-width has no effect.
>> A larger model in 4 bits tends to beat a smaller model in 16 bits at the same memory.

@@ experiment-tracking
say: Recording every run's settings, code, data and results, so you know what worked and why.
mixup: Tracking is not just saving a score. A number without the code version, data version, settings and random seed behind it cannot be repeated or trusted, and a run you cannot repeat is a rumour, not a result.
real: In 2018 Peter Henderson and colleagues published "Deep Reinforcement Learning that Matters". They showed that results of the same reinforcement learning algorithm could differ greatly depending on random seeds, on small implementation details, and on which code library was used, to the point that apparent improvements could be produced by luck. The paper became a standard reference for reporting several runs, with their spread, instead of one lucky one.

## 1
A baker keeps testing a new bread recipe. One loaf is wonderful. But three weeks later, no one can remember how much yeast went in, what temperature the oven was, or which flour was used. The good loaf can never be baked again.

A sensible baker keeps a notebook: for each bake, the recipe, the oven setting, the date and a note on how it came out. When one is great, the notebook explains why.

Training an AI model is baking with thousands of settings, on code and data that keep changing. **Experiment tracking** is the notebook. Every run automatically records what was tried and what happened, so you can compare runs, find what helped, and rebuild the best one exactly.

?? Why keep a record of every training run?
- To make the model larger.
- *So you can compare runs, learn what helped, and reproduce the best result.
- To speed up the GPU.
- To avoid using data.
>> Without a record, a good result cannot be explained or repeated.

## 2
**Experiment tracking** is the practice, and the tools, for logging each training run's details together.

**What to record.**

- **Settings** (hyperparameters): learning rate, batch size, model size, seed ([[hyperparameters]]).
- **Code version**: the exact commit, and any uncommitted changes.
- **Data version**: which dataset, which split, which filtering ([[data-versioning]]).
- **Environment**: library versions, hardware, number of GPUs.
- **Metrics over time**: loss and scores at each step, not just the final one ([[learning-curves]]).
- **Outputs**: the final model, checkpoints ([[checkpoints]]) and sample predictions.

**Why it matters.**

- **Comparison**: which of 50 runs was best, and what differed?
- **Reproducibility**: someone, including you in six months, can repeat the run ([[reproducible]]).
- **Debugging**: when a result drops, find which change did it.
- **Accountability**: show where a deployed model came from ([[lineage]], [[model-registry]]).

**Common tools.** TensorBoard, Weights & Biases, MLflow, Neptune, Comet; DVC for data and models. They all do the same thing: a few lines in your training script send the details to a dashboard.

**What it is not.** It is not version control for code alone, nor a spreadsheet of final scores. It links the code, data, settings and results of each run into one record.

**How to think about it.** An experiment is a question you ask of the world: "does this change help?" The tracker makes sure the answer is written down with the question. It is also the base for automated searches over settings ([[sweeps]]).

?? Which of these must be recorded for a run to be reproducible?
- Only the final accuracy.
- *Settings, code version, data version, random seed and environment.
- Only the learning rate.
- Nothing, if the model is saved.
>> Every input that can change the outcome has to be recorded to repeat it.

## 3
**Why a single number misleads.** Training the same model five times with different random seeds gives these accuracy scores (illustrative): 71.2, 70.1, 72.0, 70.8, 71.4.

- Mean: $(71.2 + 70.1 + 72.0 + 70.8 + 71.4)/5 = 355.5 / 5 = 71.1$.
- Deviations from the mean: $0.1,\ -1.0,\ 0.9,\ -0.3,\ 0.3$. Squares: $0.01, 1.00, 0.81, 0.09, 0.09$, which sum to $2.00$.
- Variance (dividing by $5 - 1 = 4$): $0.50$. Standard deviation: about $0.71$.

Your new method scores 71.6 in one run. Is it better? The baseline's runs range from 70.1 to 72.0 on seeds alone, so 71.6 is within the noise. One run proves nothing. You need several runs of each, and their spread ([[confidence-intervals]]).

**A run table is a detective's tool.**

| Run | Learning rate | Batch | Data version | Val loss |
|---|---|---|---|---|
| a1 | 3e-4 | 256 | v3 | 1.82 |
| a2 | 1e-3 | 256 | v3 | 1.75 |
| a3 | 1e-3 | 256 | v4 | 1.61 |

Between a1 and a2 only the learning rate changed, so it explains the 0.07 gain. Between a2 and a3 only the data changed, so the data helped by 0.14. Without the data-version column, you would have credited the wrong thing. That is the point of recording everything that can vary.

?? The baseline's five-seed scores range from 70.1 to 72.0. A new method scores 71.6 once. What can you conclude?
- It is clearly better.
- *Nothing yet, because the difference is within seed-to-seed noise; run several seeds.
- It is clearly worse.
- The baseline is wrong.
>> 71.6 lies inside the baseline's spread, so one run cannot show an improvement.

## 4
```python
import wandb, subprocess

cfg = dict(lr=1e-3, batch=256, model="resnet18", seed=0, data_version="v4")
run = wandb.init(project="photo-tagger", config=cfg, tags=["baseline"])
run.config.update({"git_commit": subprocess.check_output(
    ["git", "rev-parse", "HEAD"]).decode().strip()})

for step, (x, y) in enumerate(loader):
    loss = train_step(x, y)
    if step % 50 == 0:
        run.log({"train/loss": loss, "lr": sched.get_last_lr()[0]}, step=step)
run.log({"val/acc": evaluate()})
run.finish()
```

The same shape works with MLflow (`mlflow.log_param`, `mlflow.log_metric`) or TensorBoard.

**Habits that pay off.**

- **Log before you need it**: record config automatically from the same object that drives the run, never retyped by hand.
- **Seed everything and record the seed**, and run several seeds before declaring a winner (Bouthillier and colleagues, 2021, found that ignoring sources of variation such as data order and initialisation makes benchmark comparisons unreliable).
- **Name runs by what they test**, and tag baselines.
- **Log system metrics**: GPU use, memory, throughput. A slow run is often a data-loading problem ([[profiling]]).
- **Save the best checkpoint's link** with the run, not on someone's laptop.
- **Report tuning effort fairly.** Dodge and colleagues (2019) showed that results depend on how many settings were tried, and proposed reporting the expected best score as a function of tuning budget.

**Failure modes.** Logging so much that no one looks; runs that differ in untracked ways (an environment variable, a data fix applied by hand); dashboards without access control that leak sensitive prompts or data ([[data-governance]]).

?? Why run several seeds before declaring that a new method is better?
- To use more GPUs.
- *To see whether the difference is larger than the run-to-run noise.
- To make the loss smaller.
- Seeds are required by the framework.
>> Random initialisation and data order change results, so comparisons need an estimate of that spread.

## 5
**The reproducibility problem.** Henderson and colleagues (2018) documented how fragile reinforcement learning results were. Gundersen and Kjensmo (2018) surveyed hundreds of AI papers and found that only a minority shared the information needed to reproduce them. Pineau and colleagues (2021) described the NeurIPS conference's reproducibility programme, with a checklist and code submission, and reported that the share of papers submitted with code rose markedly after it was introduced.

**Variance and honest comparison.** Bouthillier and colleagues (2021) studied sources of variation in benchmarks and recommended randomising all of them when comparing methods. Dodge and colleagues (2019) argued that a single best score hides tuning effort, and that comparing methods requires equal tuning budgets.

**Beyond training runs.** Tracking is spreading to language model applications and agents: recording each prompt, tool call, model version and response as a "trace" so that behaviour can be debugged and evaluated ([[tracing]], [[traces]], [[agent-tracing]]). The record includes things that are not numbers, such as free text, which makes comparison harder.

**Automating it.** Automated tools now suggest what to try next from the history of runs ([[sweeps]], [[bayes-opt]]), and AI agents that run experiments need a trustworthy log to be audited ([[research-agents]]).

Open: standards for recording a run that make results portable across tools and organisations, comparing runs of stochastic systems fairly, and keeping the records useful without burying people in them.

?? What did Dodge and colleagues (2019) argue about reporting results?
- Report only the best single score.
- *Scores should be reported with the tuning budget behind them, since trying more settings tends to find higher scores by chance.
- Never tune.
- Always use the largest model.
>> Comparisons are only fair when methods get equal effort in tuning.

@@ learning-curves
say: Plots of loss over time tell you whether a network is learning, stuck, or memorising.
mixup: A falling training loss does not mean the model is getting better at the real job. Only the loss on data it has never trained on shows that, which is why you always plot two curves, not one.
real: When OpenAI trained GPT-4, it reported in the 2023 technical report that it could predict the final loss of the full model from much smaller training runs, using models trained with no more than a thousandth of the compute. The loss of the smaller runs followed a smooth curve, and extending that curve gave a forecast close to what the large run reached. It is a high-stakes use of reading learning curves: deciding whether to spend a huge budget.

## 1
When you learn a skill, your progress has a shape. At first you improve quickly. Then it slows. Sometimes you hit a plateau where nothing seems to change. And occasionally you only memorise the practice questions and are stuck when the real exam is different.

A network's training has a shape too, and it is easy to draw. After each step, or each pass over the data, you record the **loss**: a number that says how wrong the network is. Plot it against time and you get a **learning curve**.

Reading that curve is like reading a patient's chart. A smooth fall means health. A flat line means the network is stuck. A sudden spike means something went wrong. And two lines, one for training data and one for new data, that drift apart mean the network is memorising instead of understanding.

?? What does a learning curve show?
- The size of the network.
- *How the loss changes as training goes on.
- The number of images in the data.
- How many GPUs are used.
>> It plots a measure of error against time, so you can see how learning is going.

## 2
A **learning curve** plots a measure of error (the [[loss]]) or of success (such as accuracy) against training time: steps, epochs or compute ([[epochs]]).

**Two curves, always.** One for the **training set**, the data the network learns from, and one for a **validation set**, data held back that it never trains on ([[validation-set]]). The gap between them is the key.

**The four common shapes.**

| What you see | What it means |
|---|---|
| Both high and flat | **underfitting**: the model is too small, the learning rate is wrong, or something is broken ([[underfitting]]) |
| Training low, validation much higher | **overfitting**: it has memorised the training data ([[overfitting]]) |
| Both fall and stay close | healthy learning |
| Validation falls, then rises while training keeps falling | overfitting started at the turning point, a signal to stop ([[early-stopping]]) |

**Other signs.** Sudden spikes (a too-high learning rate or bad batch of data, [[loss-spikes]]), a loss that becomes NaN, a curve that is perfectly flat from the first step (nothing is training), or noise so large that the trend cannot be seen.

**Why it matters.** It is the main instrument of the person training a model, the first place to look when something seems wrong ([[debugging-nets]]). The curves also show when to stop, and whether more data or a bigger model would help.

**How to think about it.** The loss is usually [[cross-entropy]] for classifiers and language models. Learning curves can also be drawn against the amount of training data or the model size, which shows whether growing them is worth it; for large models those smooth curves are used to plan runs ([[scaling]]).

?? Training loss keeps falling, but validation loss starts to rise. What is happening?
- Underfitting.
- *Overfitting: the network is memorising training data and getting worse on new data.
- Perfect learning.
- The learning rate is zero.
>> Falling on seen data and rising on unseen data is the signature of overfitting.

## 3
**Reading a table of numbers.** A classifier is trained for 12 epochs.

| Epoch | Training loss | Validation loss | Gap |
|---|---|---|---|
| 1 | 1.20 | 1.25 | 0.05 |
| 3 | 0.60 | 0.70 | 0.10 |
| 5 | 0.35 | 0.62 | 0.27 |
| 8 | 0.15 | 0.68 | 0.53 |
| 12 | 0.05 | 0.80 | 0.75 |

Validation loss is lowest, 0.62, at epoch 5, then rises while training loss keeps dropping. The best model is the epoch-5 checkpoint ([[checkpoints]]). Training after that only memorises. Remedies: more data, [[augmentation]], [[dropout]], [[weight-decay]], a smaller model, or simply stopping.

**Where should a run start?** For $K$ classes, a model with no knowledge has loss $\ln K$. For $K = 10$, that is 2.30. If a run starts at 2.3 and falls, good. If it starts at 9, something was initialised wrongly ([[initialisation]]). If it never leaves 2.30, it learns nothing.

**Smoothing a noisy curve.** Mini-batch losses are noisy. An exponential moving average with $\alpha = 0.1$ is $s_t = 0.9\,s_{t-1} + 0.1\,x_t$. For losses $2.0, 1.8, 2.2, 1.9$: $s = 2.0,\ 1.98,\ 2.002,\ 1.992$. The noisy up-and-down becomes a clear line near 2.0. Always keep the raw curve visible too, because smoothing can hide spikes.

?? In the table, at which epoch should you take the model?
- Epoch 12, where training loss is lowest.
- *Epoch 5, where validation loss is lowest.
- Epoch 1.
- Epoch 8.
>> The best generalising model is the one with the lowest validation loss.

## 4
```python
import matplotlib.pyplot as plt

def ema(xs, a=0.1):
    out, s = [], xs[0]
    for x in xs:
        s = (1 - a) * s + a * x
        out.append(s)
    return out

plt.plot(ema(train_loss), label="train (smoothed)")
plt.plot(val_steps, val_loss, "o-", label="validation")
plt.yscale("log"); plt.xlabel("step"); plt.legend(); plt.show()
```

**A checklist for reading curves.**

- **Starting loss** near $\ln K$ (or the value for a random guess)?
- **Can it overfit one small batch?** A healthy network can drive the loss on 8 to 32 examples close to zero. If not, there is a bug ([[debugging-nets]]).
- **Gap** between training and validation: small, growing, or huge?
- **Learning-rate effect**: too high gives noisy or rising loss, too low gives a slow crawl ([[learning-rate]], [[lr-schedules]]).
- **Steps with a jump** when the learning-rate schedule changes are normal.
- **Validation lower than training** early on can be normal: dropout and augmentation make training loss harder, and training loss is averaged during the epoch while the network is still improving.
- **Unlucky validation set**: if it is too small or not typical, the curve misleads.

**Using the log scale.** Language-model losses fall by large factors over a run. Log axes make later progress visible.

**Failure modes in monitoring.** Plotting only the training curve; judging by a single noisy point; validation data leaking from training data, so validation looks too good ([[leakage]]); stopping a run too early during a plateau that later breaks.

?? A network cannot reduce the loss on a single batch of 16 examples toward zero. What should you suspect?
- It is working perfectly.
- *A bug, such as wrong labels, a broken loss, or a frozen layer.
- The batch is too small to matter.
- The data is too clean.
>> Any decent network should be able to memorise a tiny batch, so failure points to a bug.

## 5
**Curves that predict.** Kaplan and colleagues (2020) found that language model loss falls as a smooth power law in model size, data and compute ([[scaling]]). Hoffmann and colleagues (2022) refined the balance between model size and data. The GPT-4 report (OpenAI, 2023) used such curves to forecast a final loss from runs a thousand or more times smaller ([[compute-optimal]]).

**Curves that surprise.** Power and colleagues (2022) trained small networks on arithmetic-like tasks and found "grokking": training accuracy hit 100% early, validation accuracy stayed near chance for a long time, then jumped. A curve that looks like pure overfitting can later turn into generalisation. Nakkiran and colleagues (2019) described "epoch-wise double descent": validation loss rising, then falling again with longer training ([[double-descent]]).

**Spikes.** The PaLM team (Chowdhery and colleagues, 2022) described loss spikes at random points in training, and handled them by restarting from a checkpoint a little before the spike and skipping the batches around it. Wortsman and colleagues (2023) reproduced instabilities in small models and tied them to growth in attention numbers and output scores, so that cheap small-scale experiments could study them ([[loss-spikes]]).

**Is loss enough?** Loss falls smoothly, but abilities on tasks can appear to jump. Schaeffer and colleagues (2023) argued that much of the apparent jumping comes from how tasks are scored, and that smooth metrics give smooth curves. Choosing what to plot matters.

Open: forecasting capabilities and not just loss, early warning for instabilities, and understanding why learning sometimes happens long after the curve looks finished.

?? What is "grokking"?
- A bug in plotting.
- *Validation accuracy jumping to high values long after training accuracy had already reached 100%.
- Training loss going to zero at once.
- A type of optimiser.
>> A network can seem to have only memorised, then later find a general solution.

@@ debugging-nets
say: Networks fail silently: the code runs and the numbers are wrong. Debugging is a craft of small checks.
mixup: A network that trains without error messages is not a network that works. Wrong labels, mismatched shapes that quietly broadcast, or data that leaks the answer all let training run and the loss fall, while the model is useless. Bugs hide in the data and the numbers, not only in the code.
real: In 2018 John Zech and colleagues at the Icahn School of Medicine at Mount Sinai trained neural networks to detect pneumonia on chest X-rays from several hospital systems. The networks did well on images from the hospitals they were trained on, but in several comparisons did noticeably worse on images from other hospitals. The researchers found that the networks could tell which hospital an image came from, and that this, which correlated with how common pneumonia was at each site, helped their predictions, a shortcut that would fail in a new hospital.

## 1
When a normal program is wrong, it often crashes or prints an error. When a neural network is wrong, it usually does not. It runs happily. The loss number goes down, a model is saved, and everything looks fine. But the model might be useless, because the labels were shuffled, because the test photos secretly appear in the training set, or because one line of code quietly mixed up two things.

That is why debugging a network is less like fixing a broken machine and more like being a doctor. You cannot see inside, so you run small, cheap tests that each answer one question. Can it learn a tiny problem? Does its first guess make sense? Does the data look right to a human eye?

The habit is to check small things first, and never to trust a result until you have tried to break it.

?? Why is a neural network bug often hard to notice?
- Networks always crash when there is a bug.
- *The code usually runs without errors even when something is wrong, and the numbers just come out bad.
- Bugs only appear on CPUs.
- Networks have no code.
>> Mistakes in data, shapes or settings produce wrong results without any error message.

## 2
**Debugging a network** is finding why it does not learn, or learns the wrong thing. Most problems fall into a few families.

- **Data bugs** (the most common): wrong or shuffled labels, a mismatch between inputs and labels, test data in the training set ([[leakage]]), inconsistent preprocessing between training and use, class imbalance ([[data-quality]]).
- **Setting problems**: learning rate too high or too low, batch size, missing warm-up, wrong loss function ([[hyperparameters]]).
- **Code bugs**: wrong tensor shapes that broadcast silently, forgetting to switch off dropout in evaluation, forgetting to zero gradients, operations that cut the gradient ([[frameworks]]).
- **Numerical trouble**: NaN or infinity from overflow, division by zero or a log of zero ([[mixed-precision]]).
- **Model problems**: too small, too large, or badly started ([[initialisation]], [[vanishing]]).

**The method.** Start from something simple that works, then change one thing at a time. The tools are small experiments and plots: the [[learning-curves]], a look at the data, and a look at the model's mistakes ([[error-analysis]]).

**Related.** General habits of [[debugging]] apply, but networks add the fact that wrong behaviour often comes from data, not code.

**What it is not.** It is not tuning for a better score. Debugging asks "is it behaving as I intended?", and only after that does tuning make sense.

**How to think about it.** A network is a pipeline of data, code, numbers and settings. A failure can sit anywhere in it, so you test each stage in isolation, from the inputs to the output, narrowing the search like a game of twenty questions.

?? Which kind of problem is the most common cause of network failures?
- The GPU is too fast.
- *Data problems such as wrong labels, leakage or inconsistent preprocessing.
- Python being slow.
- Using too few layers.
>> Models learn from what they are given, so errors in the data show up as errors in the model.

## 3
**Four quick checks, with numbers.**

**1. Does the first loss make sense?** A 10-class classifier should start near $\ln 10 = 2.30$. If it starts at 9.8, the initial outputs are far too large. If it starts at 0.01, labels may leak into the inputs.

**2. Can it memorise one small batch?** Take 16 examples. Train only on them. The loss should reach nearly 0 within a few hundred steps. If it stalls at 2.30, check the labels, the loss and the learning rate.

**3. Is the update the right size?** For each weight tensor, the ratio $\text{lr} \times \|g\| / \|w\|$ should be about $10^{-3}$. Example: learning rate 0.01, gradient norm 0.2, weight norm 2.0 gives $0.01 \times 0.2 / 2.0 = 10^{-3}$, healthy. Ratios near $10^{-6}$ mean the layer barely moves; near $10^{-1}$ means wild steps.

**4. A silent shape bug.** Predictions have shape $(3, 1)$ with values $[1, 2, 3]$ and targets have shape $(3,)$ with the same values $[1, 2, 3]$. A mean-squared-error should be 0. But the shapes broadcast into a $3 \times 3$ table of differences $\hat{y}_i - y_j$:

| | $y_1 = 1$ | $y_2 = 2$ | $y_3 = 3$ |
|---|---|---|---|
| $\hat{y}_1 = 1$ | 0 | −1 | −2 |
| $\hat{y}_2 = 2$ | 1 | 0 | −1 |
| $\hat{y}_3 = 3$ | 2 | 1 | 0 |

The squares sum to $0+1+4+1+0+1+4+1+0 = 12$, and the mean over 9 entries is $1.33$. The loss is wrong even though every prediction is perfect, and training will push the model towards the average of the targets. Only a deliberate shape check catches it.

?? A 10-class network's loss starts at 9.8 instead of about 2.3. What does that suggest?
- It is working perfectly.
- *The initial outputs are far too large or the starting weights are badly scaled.
- The labels are perfect.
- The learning rate is too low.
>> A random guess should give ln 10 ≈ 2.3; a much higher value means over-confident wrong outputs at the start.

## 4
```python
import torch

# 1. Overfit a tiny batch: should reach ~0 loss
xb, yb = next(iter(loader)); xb, yb = xb[:16], yb[:16]
for i in range(300):
    loss = loss_fn(model(xb), yb); opt.zero_grad(); loss.backward(); opt.step()
print("tiny-batch loss:", loss.item())

# 2. Gradient and update sizes per layer
for name, p in model.named_parameters():
    if p.grad is not None:
        ratio = (lr * p.grad.norm() / (p.norm() + 1e-12)).item()
        print(f"{name:40s} grad {p.grad.norm():.2e} update/weight {ratio:.1e}")

# 3. Catch NaNs where they start, and check shapes explicitly
torch.autograd.set_detect_anomaly(True)
assert pred.shape == target.shape, (pred.shape, target.shape)
```

**More habits.**

- **Look at the data**: print and view real inputs and labels after all preprocessing, exactly as the network receives them.
- **Fix the seed and simplify**: one GPU, no augmentation, no mixed precision, a small model, then add things back one at a time.
- **Compare with a known baseline**: a simple model, or someone else's implementation, on the same data.
- **Check train versus eval mode** ([[dropout]], [[normalisation]]).
- **Test the pipeline in code**: unit tests for shapes, a test that labels line up with inputs, and a check that the train and test sets share no examples ([[ml-tests]], [[data-validation]]).
- **Check for shortcuts**: view saliency maps, test on data from another source ([[saliency]]).

**Failure modes of debugging.** Changing several things at once; trusting the validation score without asking why it is good; chasing noise in a single run; forgetting that the production data differ from the training data ([[drift]], [[train-serve-skew]]).

?? Which check catches the "predictions with shape (N,1) and targets with shape (N,)" bug?
- Increasing the learning rate.
- *Asserting that prediction and target shapes match before computing the loss.
- Adding more layers.
- Using a bigger GPU.
>> Silent broadcasting can only be caught by explicit shape checks.

## 5
**A practical tradition.** Karpathy's 2019 essay "A Recipe for Training Neural Networks" gathered the craft: become one with the data, build a simple baseline first, overfit one batch, then regularise and tune. Breck and colleagues (2017) at Google proposed the "ML Test Score", a rubric of 28 tests for data, models, infrastructure and monitoring.

**Shortcuts and underspecification.** Zech and colleagues (2018) showed a medical network using hospital cues. Geirhos and colleagues (2020) gave "shortcut learning" its name, collecting cases where networks solve a benchmark by using unintended cues. D'Amour and colleagues (2020) showed that models with the same test score can behave very differently on new data, because the training setup does not pin down which solution is found ("underspecification"). A good score on a held-out set from the same source does not show the model uses the right cues.

**Tools.** Interpretability tools can help locate what a model is using ([[interpretability]], [[probing]]). Systems that watch gradients, activations and weight statistics during training, and raise alarms, are used in large runs ([[monitoring]], [[loss-spikes]]).

**AI for debugging.** Language-model agents are beginning to read logs, propose causes and run diagnostic experiments. They can speed up routine diagnosis, but they can also confidently blame the wrong thing, so their suggestions need the same checks ([[ai-coding]], [[agent-evals]]).

Open: tools that explain why a particular run went wrong, automatic detection of data problems and shortcuts, and ways to show that a model is right for the right reasons.

?? What did D'Amour and colleagues (2020) mean by "underspecification"?
- Models are too small.
- *The training process allows many models that all score equally on test data but behave differently on new data.
- Datasets have too few labels.
- Tests are not specified in code.
>> A good score does not determine which of many possible solutions the training found.

@@ convolution
say: Sliding one small pattern detector across a whole image, so the same feature is found wherever it appears.
mixup: In deep learning, "convolution" does not flip the filter first, as the mathematical definition does. Libraries actually compute a cross-correlation, sliding the filter as it is. And the filter's numbers are not designed by hand: they are learned.
real: In 1989 Yann LeCun and colleagues at AT&T Bell Laboratories trained a convolutional network with backpropagation to read handwritten zip code digits from US mail. It built on Kunihiko Fukushima's earlier Neocognitron and on Hubel and Wiesel's discoveries about how the cat's visual cortex responds to edges. Its descendant LeNet-5 (1998) was used commercially to read amounts on bank cheques, and the same design came back in the 2010s to power image recognition.

## 1
Imagine you want to find every vertical edge in a photograph. You make a tiny transparent card, just three squares wide, with a pattern on it that says "dark on the left, bright on the right". You slide the card over the photo, one step at a time, and at each place you note how well the picture underneath matches the pattern.

When you are done you have a new image that lights up wherever there is a vertical edge. It does not matter whether the edge is at the top, bottom, left or right: the same card was used everywhere.

That sliding is **convolution**, and the card is called a **filter** or **kernel**. A convolutional network has many such cards, and, rather than being designed by a person, their patterns are learned from examples. The first layer's cards find edges, the next layer's find combinations of them, and so on up to faces and cars.

?? Why is the same small filter slid over the whole image?
- To make the image bigger.
- *So a pattern can be found wherever it appears, using the same few numbers everywhere.
- To hide parts of the image.
- To save the image to disk.
>> One shared detector finds the same feature at every position.

## 2
A **convolution** slides a small grid of weights (the filter) over an input. At each position, it multiplies the filter's numbers by the numbers underneath and adds them up, giving one number. The results form a new grid, a **feature map**, showing where the pattern was found ([[feature-maps]]).

**Key ideas.**

- **Weight sharing**: the same filter is used at every position, so the number of parameters is tiny compared with a layer wired to every pixel.
- **Locality**: each output depends only on a small neighbourhood, because nearby pixels matter most.
- **Equivariance**: if the pattern moves, its response moves with it. A cat in the corner gives the same detections, shifted.
- **Many filters**: a layer has dozens or hundreds, each producing its own map. The maps are stacked as channels.

**Settings.** **Size** (3 × 3 is the usual), **stride** (how far to step), **padding** (a border of zeros so the output keeps its size).

**Where it appears.** Image recognition, medical imaging, [[detection]], [[segmentation]], audio and even text. A network built from convolutions is a [[vision]] network. [[pooling]] layers shrink the maps between them.

**What it is not.** It is not the only way to see: [[vit]] cuts images into patches and uses attention. And in a transformer each position can look anywhere, while a convolution only looks nearby; stacking layers widens the view.

**How to think about it.** A convolution is a matrix multiplication ([[matrix]]) in which one small block of weights is repeated, so the matrix is mostly zeros and mostly copies. That structure is a built-in belief about [[images]]: patterns repeat and neighbours matter.

?? Which property lets one filter detect a pattern in any part of the image?
- Padding.
- *Weight sharing, with the same filter applied at every position.
- Stride.
- Pooling.
>> Reusing the filter everywhere means a detection does not depend on where the pattern is.

## 3
**A convolution by hand.** A $5 \times 5$ image has a dark region on the left (0) and a bright one on the right (1). Every row is $[0, 0, 1, 1, 1]$. The filter detects a left-to-right brightening:

$$\begin{bmatrix} -1 & 0 & 1 \\ -1 & 0 & 1 \\ -1 & 0 & 1 \end{bmatrix}$$

At the leftmost position the $3 \times 3$ window covers columns 1 to 3, and each row of the window reads $[0, 0, 1]$. For one row: $(-1)(0) + (0)(0) + (1)(1) = 1$. Three rows: $3$. Slide one step right: each row reads $[0, 1, 1]$, giving $0 + 0 + 1 = 1$ per row, total $3$. One more step: rows read $[1, 1, 1]$, giving $-1 + 0 + 1 = 0$, total $0$.

The output is a $3 \times 3$ map in which every row is $[3, 3, 0]$. It is large where the window contains the step from dark to bright, and zero where the area is uniform.

**Output size.** For input size $n$, filter size $k$, padding $p$ and stride $s$:

$$\text{output} = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1$$

Here $(5 + 0 - 3)/1 + 1 = 3$ ✓. A $224$ input with a $7 \times 7$ filter, padding 3 and stride 2 gives $\lfloor (224 + 6 - 7)/2 \rfloor + 1 = 112$.

**Counting parameters.** A $3 \times 3$ convolution taking 64 channels to 64 channels has $3 \times 3 \times 64 \times 64 = 36{,}864$ weights, plus 64 biases. Compare a layer connecting a small $56 \times 56 \times 64$ map to a map of the same size without sharing: about $200{,}704 \times 200{,}704 \approx 4 \times 10^{10}$ weights.

**Stacking.** Two $3 \times 3$ layers see a $5 \times 5$ area; three see $7 \times 7$. Three $3 \times 3$ layers with $C$ channels need $27C^2$ weights, a single $7 \times 7$ needs $49C^2$: the argument behind the VGG networks.

?? Why does the output map in the example have size 3 × 3?
- The filter has 9 numbers.
- *A 3 × 3 window can sit in 5 − 3 + 1 = 3 positions across and 3 down.
- The image is 3 × 3.
- Because of stride 3.
>> With no padding and stride 1, the output size is n − k + 1 in each direction.

## 4
```python
import numpy as np

def conv2d(img, k):
    H, W = img.shape; kh, kw = k.shape
    out = np.zeros((H - kh + 1, W - kw + 1))
    for i in range(out.shape[0]):
        for j in range(out.shape[1]):
            out[i, j] = (img[i:i+kh, j:j+kw] * k).sum()   # no flipping: cross-correlation
    return out

img = np.tile([0, 0, 1, 1, 1], (5, 1)).astype(float)
k = np.tile([-1, 0, 1], (3, 1)).astype(float)
print(conv2d(img, k))        # every row is [3, 3, 0]
```

In PyTorch: `nn.Conv2d(in_channels, out_channels, kernel_size=3, padding=1)`; the weight has shape (out, in, 3, 3).

**How it is computed fast.** Libraries rarely loop like this. They rearrange the patches into a big matrix ("im2col") and use a fast matrix multiplication, or use special algorithms such as Winograd or FFT methods, via cuDNN on GPUs ([[gpu]], [[cuda]]).

**Variants.**

| Variant | What it does | Use |
|---|---|---|
| $1 \times 1$ convolution | mixes channels at each position | change channel count cheaply |
| Depthwise separable (MobileNet, Howard and colleagues, 2017) | one filter per channel, then a $1 \times 1$ mix | far fewer weights, for phones ([[edge]]) |
| Dilated | gaps in the filter | wide view without more weights |
| Strided | steps of 2 or more | shrinks maps |
| Transposed | enlarges maps | decoders, generators |
| 1D and 3D | sequences, video and scans | audio, text, medical volumes |

**Failure modes.** Checkerboard patterns from transposed convolutions; edge effects from zero padding; aliasing when strides ignore the Nyquist limit, which makes small shifts of an image change the output more than they should (Zhang, 2019); mixing up channel order (channels-first versus channels-last) between libraries.

?? What is a 1 × 1 convolution used for?
- Detecting edges.
- *Mixing information across channels at each position, for example to change the number of channels cheaply.
- Making images larger.
- Removing padding.
>> It looks at one position at a time and recombines the channels.

## 5
**Origins.** Hubel and Wiesel (1959, 1962) found cells in the cat's visual cortex that respond to oriented edges in small regions. Fukushima (1980) built the Neocognitron, with layers of local detectors. LeCun and colleagues (1989, 1998) trained such networks end to end with backpropagation. Krizhevsky, Sutskever and Hinton (2012) scaled the idea on GPUs ([[vision]]).

**Symmetry.** Convolution is one example of building a known symmetry into a network. Cohen and Welling (2016) generalised it to group-equivariant networks, which respect rotations and reflections as well as shifts. Bronstein and colleagues (2021) describe "geometric deep learning" as a unified view of grids, graphs and surfaces ([[gnn]]).

**Is convolution really shift-invariant?** Zhang (2019) showed that striding and pooling break exact shift invariance, so tiny shifts of an image can change the prediction, and that blurring before downsampling restores much of it.

**Convolution versus attention.** Dosovitskiy and colleagues (2020) showed that transformers on image patches can match convolutional networks at scale ([[vit]]). Liu and colleagues (2022) updated a plain convolutional network with modern training and design (ConvNeXt) and matched the transformers, and Ding and colleagues (2022) found that very large kernels, up to 31 × 31, help. Convolution also lives on in language and audio: long convolutions replace attention in some sequence models, such as Hyena (Poli and colleagues, 2023).

Open: how much built-in structure is worth having when data is plentiful, and how to design layers that respect richer symmetries such as 3D rotation, which matter in physics and chemistry.

?? What did Zhang (2019) show about convolutional networks?
- They are perfectly shift-invariant.
- *Striding and pooling break exact shift invariance, but blurring before downsampling restores much of it.
- They cannot detect edges.
- They only work on grey images.
>> Aliasing from downsampling makes tiny shifts change the output.

@@ detection
say: Not just "is there a cat?" but where: boxes around objects and outlines of every pixel that belongs to them.
mixup: Detection is not classification applied many times. A detector must decide how many objects there are, where each one is, and what it is, and it has to avoid reporting the same object twice. Its main errors are often about boxes and duplicates, not labels.
real: In 2001 Paul Viola and Michael Jones published a face detector that ran fast enough for real-time video on the hardware of the day, at about 15 frames per second on an ordinary desktop processor. It used a cascade of simple tests, each quickly rejecting regions that were clearly not faces, so most of the picture was discarded after only a little work. A version of it ended up in digital cameras that drew a box round faces to focus on them.

## 1
A photo of a street. Telling a computer "this photo contains a car" is useful, but not much use to a self-driving car. It needs to know: how many cars, where exactly each one is, how far away, and which pixels belong to the pedestrian stepping off the kerb.

**Object detection** answers "what is here, and where?" For each thing it finds, it draws a **box** around it and gives it a name and a confidence ("car, 94%"). The finer version, **segmentation**, colours in exactly which pixels belong to each object.

To do this, the network looks at the picture at many scales, from small to large, proposes places where something might be, and checks each place. Then it tidies up: if five boxes all claim the same car, it keeps only the best one.

?? What extra information does detection give compared with classification?
- The colour of the image.
- *Where each object is, with a box, as well as what it is.
- The name of the camera.
- The age of the photo.
>> Detection returns a location, not only a label.

## 2
**Detection** takes an image and returns a list of objects, each with a **bounding box** (four numbers), a **class** and a **score** of confidence. Related tasks: **semantic segmentation** (a label for every pixel) and **instance segmentation** (a separate outline for each object) ([[segmentation]]).

**How detectors are built.** A [[vision]] network turns the image into feature maps, using one of the [[cnn-architectures|famous image networks]] as a backbone. A detection head then does two jobs at many positions and sizes: say whether an object is there (and which kind), and adjust a box to fit it ("regression").

**Two families.**

- **Two-stage** (R-CNN family): first propose likely regions, then classify and refine each. Accurate.
- **One-stage** (YOLO, SSD, RetinaNet): predict boxes and classes in one pass over the image. Fast, suited to video.

**Clean-up.** Many boxes cover the same object. **Non-maximum suppression** keeps the highest-scoring box and removes others that overlap it too much.

**How it is scored.** A predicted box counts as correct if it overlaps the true box enough, measured by **intersection over union** (IoU). Detectors are summarised by **mean average precision** (mAP).

**Where you meet it.** Self-driving cars, drones, shop cameras, factory inspection, medical scans, wildlife surveys.

**How to think about it.** Detection is classification at every place and every size, plus a measurement of the box. Newer **open-vocabulary** detectors tie [[images]] to words, so you can ask for "a red backpack" without training on that class ([[clip]], [[multimodal]]).

?? What does non-maximum suppression do?
- Makes the image brighter.
- *Removes duplicate boxes that overlap a higher-scoring box on the same object.
- Increases the number of objects.
- Trains the network.
>> It keeps the best box for each object and discards close duplicates.

## 3
**Intersection over union, by hand.** Boxes given as (left, top, right, bottom). Box A is $(0, 0, 4, 4)$ and box B is $(1, 1, 5, 5)$.

- Each area: $4 \times 4 = 16$.
- Overlap: from 1 to 4 in each direction, so $3 \times 3 = 9$.
- Union: $16 + 16 - 9 = 23$.
- IoU: $9 / 23 \approx 0.39$.

Identical boxes give 1 and boxes that do not touch give 0. A common rule counts a detection as correct when IoU is at least 0.5.

**Non-maximum suppression.** Three detections of "car":

| Box | Coordinates | Score |
|---|---|---|
| A | (0, 0, 4, 4) | 0.90 |
| B | (1, 0, 5, 4) | 0.80 |
| C | (10, 10, 14, 14) | 0.70 |

Keep A, the best. A and B overlap in a $3 \times 4 = 12$ area; union $16 + 16 - 12 = 20$; IoU $= 0.6 > 0.5$, so B is removed as a duplicate. C does not touch A (IoU 0), so it stays. Result: A and C.

**Average precision, by hand.** There are 3 true objects. The detector's four detections, ranked by score, are: correct, correct, wrong, correct.

| After detection | Precision | Recall |
|---|---|---|
| 1 | 1/1 | 1/3 |
| 2 | 2/2 | 2/3 |
| 3 | 2/3 | 2/3 |
| 4 | 3/4 | 3/3 |

Taking, for each recall level, the best precision at or beyond it: $1.0$ up to recall $2/3$, then $0.75$ up to 1. The average is $\frac{1}{3}(1) + \frac{1}{3}(1) + \frac{1}{3}(0.75) \approx 0.92$. COCO's headline score averages this over IoU thresholds from 0.5 to 0.95 and over classes.

?? Boxes A and B have IoU 0.6, and the rule removes boxes with IoU above 0.5 with a better one. What happens to B (the lower score)?
- It is kept.
- *It is removed as a duplicate of A.
- Both are removed.
- It becomes a new class.
>> NMS discards lower-scoring boxes that overlap a kept box too much.

## 4
```python
import torch, torchvision
from torchvision.models.detection import fasterrcnn_resnet50_fpn

model = fasterrcnn_resnet50_fpn(weights="DEFAULT").eval()
img = torchvision.io.read_image("street.jpg").float() / 255   # (3, H, W), values 0..1
with torch.no_grad():
    out = model([img])[0]                                      # dict: boxes, labels, scores
keep = out["scores"] > 0.5
print(out["boxes"][keep], out["labels"][keep])

# the building blocks
from torchvision.ops import box_iou, nms
print(box_iou(a_boxes, b_boxes))
print(nms(boxes, scores, iou_threshold=0.5))
```

**The design space.**

| Choice | Options | Trade-off |
|---|---|---|
| Family | Faster R-CNN (Ren and colleagues, 2015), YOLO (Redmon and colleagues, 2016), RetinaNet (Lin and colleagues, 2017), DETR (Carion and colleagues, 2020) | accuracy against speed |
| Backbone | ResNet, ConvNeXt, a transformer | accuracy against cost |
| Multi-scale features | feature pyramids | finds small and large objects |
| Loss | classification (focal loss for the rare-objects problem) plus box regression | balance of easy background and rare objects |

**Typical practice.** Start from a model pretrained on COCO (Lin and colleagues, 2014, with 80 object categories) and fine-tune on your own labelled boxes ([[transfer]]). For a custom task, a few hundred to a few thousand well-labelled images can be enough.

**Failure modes and fixes.**

- **Small or distant objects**: use higher-resolution images and multi-scale features.
- **Crowded scenes**: NMS removes true neighbours; use soft-NMS or set-based models such as DETR, which avoid NMS.
- **Labelling inconsistency**: one annotator boxes the whole truck, another leaves out the mirror. Review a sample of labels ([[annotation]]).
- **Threshold choice**: the score threshold sets the balance of misses and false alarms; choose it from precision and recall on your data ([[precision-recall]]).
- **Domain shift**: night, rain and new cameras. Test on matching data ([[drift]]).

?? Why can plain NMS be a problem in crowded scenes?
- It adds more boxes.
- *It may remove the box of a real object that overlaps heavily with a neighbour.
- It lowers the score threshold.
- It cannot run on a GPU.
>> Truly overlapping objects look like duplicates to a simple overlap rule.

## 5
**Before deep learning.** Viola and Jones (2001) and then histograms of oriented gradients with support vector machines (Dalal and Triggs, 2005) were the standard. Girshick and colleagues (2014) showed that using a convolutional network's features with region proposals (R-CNN) raised accuracy sharply; Ren and colleagues (2015) made it fast with Faster R-CNN. Redmon and colleagues (2016) showed YOLO could run in real time by treating detection as one regression problem, and Lin and colleagues (2017) with RetinaNet explained why one-stage detectors had lagged (the flood of easy background examples) and fixed it with focal loss ([[cross-entropy]]).

**Detection with transformers.** Carion and colleagues (2020) introduced DETR, which treats detection as predicting a set of objects, matched to the truth by an assignment step, so no hand-made anchors or NMS are needed. It trained slowly at first, and later variants fixed that.

**Detect anything.** Minderer and colleagues (2022, OWL-ViT) and Liu and colleagues (2023, Grounding DINO) combined detectors with language models so that boxes could be found from free text. Kirillov and colleagues (2023) released the Segment Anything Model, trained on over a billion masks, a general tool for outlining any object when given a point or box ([[segmentation]]).

**Concerns.** Detection underlies surveillance and face recognition; datasets and errors are unevenly accurate across people, which raises questions of fairness and consent ([[fairness]], [[data-bias]]). In safety-critical use, a missed pedestrian is far worse than a false alarm, so the score threshold and the testing must reflect that ([[model-risk]]).

Open: reliable detection of rare and unusual objects, understanding scenes in 3D and over time, and open-vocabulary models whose confidence can be trusted.

?? What was a main idea of DETR (Carion and colleagues, 2020)?
- To use only colour.
- *To treat detection as predicting a set of objects directly, removing the need for hand-made anchors and NMS.
- To use no neural network.
- To detect only faces.
>> A transformer predicts a set of boxes and matches them to the ground truth, avoiding duplicate removal.

@@ autoencoders
say: A network that squeezes its input into a small code and rebuilds it, learning what matters on the way.
mixup: An autoencoder is not a lossless compressor like a zip file. It learns a lossy, data-specific squeeze, and it only works well on data like what it was trained on. If the code is too big, it can just copy the input and learn nothing useful.
real: In 2006 Geoffrey Hinton and Ruslan Salakhutdinov published a paper in Science showing that a deep autoencoder, with several layers squeezing images or documents down to a handful of numbers, could rebuild its inputs far better than the standard linear method, principal component analysis. To train such a deep network they first trained it one layer at a time. The paper helped restart interest in deep networks, years before the 2012 image-recognition breakthroughs.

## 1
Imagine you must describe a face over the telephone to an artist who has never seen it, and you may only use 20 words. You cannot read out every pixel. You must pick the things that matter most: round face, wide eyes, short dark hair, big smile. The artist then draws a face from your 20 words.

If the drawing looks like the original, your 20 words were a good summary. If you practise with thousands of faces, you get very good at choosing the words.

An **autoencoder** is a network that learns to do both jobs. One half, the **encoder**, squeezes the input down into a short list of numbers, the **code**. The other half, the **decoder**, rebuilds the input from that code alone. Training rewards it for rebuilding well. Since the code is small, the network is forced to discover what matters.

?? Why is the code in the middle of an autoencoder kept small?
- To save electricity.
- *So the network cannot just copy the input and must learn a compact summary of what matters.
- To make the output blurry on purpose.
- So the decoder is not needed.
>> A narrow bottleneck forces useful structure to be learned.

## 2
An **autoencoder** has two parts trained together ([[representation]]).

- **Encoder** $f$: input $x$ to a code $z$ with far fewer numbers.
- **Decoder** $g$: code $z$ back to a reconstruction $\hat{x} = g(f(x))$.

**Training** needs no labels. The loss measures the difference between $x$ and $\hat{x}$, often the mean squared error. The input is its own target, so it is **self-supervised** ([[self-supervised]]).

**What it learns.** The code is a compressed [[representation]]: a map of the data in which similar inputs sit close together and a few numbers capture the main ways the data varies. A purely linear autoencoder learns the same thing as principal component analysis ([[pca]]); nonlinear ones can capture curved structure that PCA cannot.

**Uses.**

- **Compression and dimension reduction** ([[dim-reduction]]).
- **Anomaly detection**: train on normal data. A strange input will be rebuilt badly, and the large error is a warning ([[anomaly]]).
- **Denoising**: feed in noisy inputs, ask for clean outputs.
- **Pretraining**: learn features from unlabelled data.
- **The compressed space for generators**: image and video generators work inside an autoencoder's code space, because it is smaller than pixel space.

**Variants.** The variational autoencoder turns the code into a distribution, so you can sample new data ([[vae]]). Sparse autoencoders, trained on a language model's internal activations, are used to find interpretable features ([[sparse-autoencoders]]).

**What it is not.** It does not understand what it compresses, and a small code is not automatically a meaningful one.

**How to think about it.** Good compression requires understanding patterns: if you can predict the rest from a few facts, those facts are what the data is really about.

?? How can an autoencoder be used to detect anomalies?
- It labels every input as normal.
- *Train it on normal data, then flag inputs that it reconstructs badly.
- Remove the decoder.
- It counts the number of inputs.
>> It rebuilds familiar patterns well and unfamiliar ones poorly, so a large error flags the unusual.

## 3
**A tiny autoencoder by hand.** Suppose the normal data always comes as four numbers in two matching pairs, $[a, a, b, b]$, such as $[3, 3, 5, 5]$ or $[1, 1, 2, 2]$. A two-number code is enough: let the encoder average each pair, $z = (\text{mean of first two},\ \text{mean of last two})$, and the decoder repeat each number twice.

- Normal input $[3, 3, 5, 5]$: code $(3, 5)$, reconstruction $[3, 3, 5, 5]$. Error 0.
- Normal input $[1, 1, 2, 2]$: code $(1, 2)$, reconstruction $[1, 1, 2, 2]$. Error 0.
- **Anomaly** $[3, 3, 5, 9]$: code $(3, 7)$, reconstruction $[3, 3, 7, 7]$. Squared errors $0, 0, (5-7)^2, (9-7)^2 = 0, 0, 4, 4$, total $8$.

The network learned the rule "pairs match", and the anomaly breaks it, so it shows up as a large error. A real autoencoder learns such a rule from data without being told.

**How much is squeezed?** An image of $28 \times 28 = 784$ pixels compressed to a code of 32 numbers is a $784/32 = 24.5$ times reduction. A small fully connected autoencoder 784 → 128 → 32 → 128 → 784 has $(784 \times 128 + 128) + (128 \times 32 + 32) + (32 \times 128 + 128) + (128 \times 784 + 784) = 209{,}968$ parameters.

**Too big a code.** With a code of 784 numbers, the encoder can copy the input and the decoder can copy it back, with zero error and no learning. That is why the bottleneck, or another constraint such as noise or sparsity, is needed.

?? In the example, why is the anomaly [3, 3, 5, 9] reconstructed badly?
- The decoder is broken.
- *The code stores only pair averages, so it cannot represent a pair whose two numbers differ.
- The numbers are too large.
- The encoder ignores the first pair.
>> The network learned that pairs match in normal data, so a break in that pattern cannot be reproduced.

## 4
```python
import torch, torch.nn as nn

class AE(nn.Module):
    def __init__(self, d_in=784, d_code=32):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(d_in, 128), nn.ReLU(), nn.Linear(128, d_code))
        self.dec = nn.Sequential(nn.Linear(d_code, 128), nn.ReLU(), nn.Linear(128, d_in))
    def forward(self, x):
        z = self.enc(x)
        return self.dec(z), z

model = AE(); opt = torch.optim.Adam(model.parameters(), 1e-3)
for x in loader:                       # x: (batch, 784), no labels needed
    xhat, z = model(x)
    loss = nn.functional.mse_loss(xhat, x)
    opt.zero_grad(); loss.backward(); opt.step()
# anomaly score for new data: per-example reconstruction error
score = ((model(x)[0] - x) ** 2).mean(dim=1)
```

**Design choices.**

| Choice | Effect |
|---|---|
| Code size | smaller means more compression and more loss of detail |
| Convolutional layers for images | far fewer parameters, better detail ([[convolution]]) |
| Denoising (corrupt the input, rebuild the clean one) | stops copying; learns features that survive noise (Vincent and colleagues, 2008) |
| Sparsity or a penalty on the code | few active code numbers, easier to interpret |
| Vector-quantised code (VQ-VAE, van den Oord and colleagues, 2017) | a code made of choices from a learned dictionary |
| Masked autoencoder (He and colleagues, 2021) | hide most of the image and rebuild it, for pretraining |

**Loss and blur.** Mean squared error rewards "average" outputs, which look blurry. For sharp images, add perceptual or adversarial losses ([[gan]]).

**Anomaly detection pitfalls.** An autoencoder can sometimes rebuild unfamiliar inputs well, especially simple ones, so a low error does not prove normality. Choose the alarm threshold from a validation set that includes real anomalies where possible ([[thresholds]]). Check that the score is not dominated by brightness or size.

**Failure modes.** Learning the identity function; a "collapsed" code that ignores the input; reconstructions good on average but poor on rare cases that matter; a code with no useful structure that downstream tasks cannot use.

?? Why does mean-squared-error training tend to give blurry reconstructions?
- The learning rate is too small.
- *When details are uncertain, the output that minimises squared error is their average, which looks blurry.
- The decoder is too deep.
- The images are too small.
>> Averaging over possibilities lowers squared error but removes sharp detail.

## 5
**Beginnings.** Early linear versions are tied to PCA (Bourlard and Kamp, 1988; Baldi and Hornik, 1989). Hinton and Salakhutdinov (2006) showed deep autoencoders trained layer by layer beat PCA at compressing images and documents, and produced clear 2D maps of data ([[dim-reduction]]). Vincent and colleagues (2008) proposed denoising autoencoders.

**Generative turn.** Kingma and Welling (2013) introduced the variational autoencoder, which gives the code a probability distribution and allows sampling of new examples ([[vae]], [[generative]]). Van den Oord and colleagues (2017) introduced VQ-VAE with discrete codes, which became a base for image and audio generation.

**Where the field stands.** Rombach and colleagues (2022) showed that diffusion models can work inside an autoencoder's compressed space, the idea behind Stable Diffusion: images of 512 × 512 × 3 numbers are compressed to 64 × 64 × 4, about 48 times fewer, so generation is much cheaper ([[diffusion]]). Much of modern video generation also begins with a learned compressor.

**Interpretability.** Bricken and colleagues (2023) at Anthropic, and Cunningham and colleagues (2023), trained **sparse autoencoders** on the activations inside language models and found that their units often correspond to understandable concepts, a way of unpicking superposition ([[sparse-autoencoders]], [[superposition]], [[interpretability]]). Whether these features are the model's own or an artefact of the method is debated.

Open: how to make the code capture what matters for a task and not just for pixels, how to detect anomalies reliably, and whether sparse features give a faithful picture of what large models compute.

?? What did Rombach and colleagues (2022) do with an autoencoder?
- Used it only to remove noise.
- *Ran diffusion in the autoencoder's compressed code space, making image generation much cheaper.
- Replaced the network with a table.
- Labelled the images by hand.
>> Working on a small code instead of full-size pixels cuts computation sharply.

@@ gnn
say: Networks for data made of things and connections, like molecules, road maps and social networks.
mixup: A graph network is not a network for pictures of graphs. It works directly on a list of things and their links, where there is no fixed order or position: relabelling the nodes must not change the answer. And a graph network is also different from a knowledge graph, which is a database of facts.
real: In 2020 a team led by Jonathan Stokes, James Collins and Regina Barzilay at MIT published in the journal Cell a search for new antibiotics. A graph neural network, which reads a molecule as atoms joined by bonds, was trained to predict whether a molecule stops bacterial growth, then used to rank over a hundred million candidates. It singled out halicin, a compound first studied as a diabetes drug, which went on to kill many drug-resistant bacteria in laboratory tests and in mice.

## 1
Think of a school's friendships. Each pupil is a dot. A line joins two pupils who are friends. To guess whether a new pupil likes football, you would look at their friends: if most of them play, the odds are good.

And you would not stop at friends. Friends of friends matter a little, and so on.

A **graph neural network** does exactly this. Its input is dots (called nodes) with lines between them (edges). Each node starts with some facts about itself. Then, in rounds, every node collects messages from its neighbours, blends them with its own facts, and updates what it knows. After a few rounds, each node's knowledge includes information from nodes several steps away.

This suits anything made of things and connections: atoms and bonds in a molecule, roads and junctions on a map, people and friendships, computers and links.

?? How does a node in a graph network learn about the wider graph?
- It reads the whole graph at once.
- *In each round it gathers messages from its neighbours, so information spreads one step per round.
- It is told by a human.
- It looks at a picture of the graph.
>> Repeated neighbour-to-neighbour exchanges let information travel across the graph.

## 2
A **graph** has **nodes** (things) and **edges** (links between them). Nodes and edges can carry features: an atom's element, a road's length ([[graphs]], [[graph-data]]).

A **graph neural network** (GNN) updates each node's vector by **message passing**:

1. Each node gathers vectors from its neighbours.
2. It combines them with a permutation-proof operation: sum, mean or max. Order cannot matter, because a graph has no first neighbour.
3. A small [[network]] mixes the result with the node's own vector to give its new vector.

Repeat for several layers. After $k$ layers, each node has heard from nodes up to $k$ steps away.

**What it can output.**

- **Node level**: predict something about each node (is this account fake?).
- **Edge level**: predict whether a link exists or what it is like (will these two people connect? recommendations).
- **Graph level**: predict something about the whole graph, after combining all node vectors (is this molecule toxic?).

**Key properties.** The same weights are used at every node and layer, as a convolution reuses one filter, which is why GNNs are sometimes described as convolution on graphs ([[convolution]]). And outputs do not depend on how you number the nodes.

**Where you meet it.** Drug and materials discovery ([[materials-discovery]]), traffic and arrival-time prediction, weather forecasting ([[weather-ai]]), fraud rings, recommendation, chip design and physics simulation.

**What it is not.** A knowledge graph stores facts as edges ([[knowledge-graphs]]) and may be used as input, but the graph network is the learning method, not the data store.

**How to think about it.** Each layer is a round of gossip. The network learns what to listen to and how to summarise it. A [[matrix]] view: the graph's adjacency matrix says who talks to whom, and message passing multiplies by it.

?? Why must the combining step in message passing give the same answer whatever order the neighbours are listed in?
- To save memory.
- *A node's neighbours have no natural order, so the result should not depend on how they are numbered.
- To make the graph smaller.
- Because the matrix is square.
>> Graphs are unordered, so sum, mean or max are used to combine neighbours.

## 3
**Message passing by hand.** A tiny graph: three nodes in a line, A-B-C. Each starts with one number: A = 1, B = 2, C = 3. Rule for a layer: each node's new value is the **mean of its own value and its neighbours' values**.

**Layer 1.**

- A has neighbours B: $(1 + 2)/2 = 1.5$.
- B has neighbours A and C: $(1 + 2 + 3)/3 = 2$.
- C has neighbour B: $(2 + 3)/2 = 2.5$.

**Layer 2** (using layer-1 values).

- A: $(1.5 + 2)/2 = 1.75$.
- B: $(1.5 + 2 + 2.5)/3 = 2$.
- C: $(2 + 2.5)/2 = 2.25$.

**Information travels one step per layer.** Change C from 3 to 9. After layer 1, A is still 1.5, because A is not next to C. B becomes $(1 + 2 + 9)/3 = 4$. After layer 2, A is $(1.5 + 4)/2 = 2.75$, which now depends on C. Two layers are needed for C to reach A, two steps away.

**The danger of too many layers.** Going back to the original numbers, the spread between the largest and smallest values halves each round: $3 - 1 = 2$, then $1$, then $0.5$, then $0.25$. After many layers all nodes look the same, called **over-smoothing**.

**A real layer.** The standard graph convolution (Kipf and Welling, 2017) computes $H' = \sigma\big(\hat{A} H W\big)$, where $\hat{A}$ is the adjacency matrix with self-links added and rows and columns scaled, $H$ holds the node vectors and $W$ is a learned matrix shared by all nodes.

?? In the example, after 1 layer, why is A still 1.5 when C changes from 3 to 9?
- A ignores all neighbours.
- *A is not directly linked to C, and in one layer information moves only one step.
- C is not in the graph.
- Averages never change.
>> Only B is adjacent to C, so B changes first and A hears about it in the next layer.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F
from torch_geometric.nn import GCNConv, global_mean_pool

class MolNet(nn.Module):
    def __init__(self, d_in, d=64, out=1):
        super().__init__()
        self.c1, self.c2, self.c3 = GCNConv(d_in, d), GCNConv(d, d), GCNConv(d, d)
        self.head = nn.Linear(d, out)
    def forward(self, x, edge_index, batch):      # x: (nodes, d_in); edge_index: (2, edges)
        x = F.relu(self.c1(x, edge_index))
        x = F.relu(self.c2(x, edge_index))
        x = F.relu(self.c3(x, edge_index))
        return self.head(global_mean_pool(x, batch))   # one vector per molecule
```

**Libraries.** PyTorch Geometric and the Deep Graph Library (DGL). Graphs are stored as lists of edges (`edge_index`), not as dense matrices, so large sparse graphs fit in memory ([[data-structures]]).

**Layer families.**

| Layer | Idea |
|---|---|
| GCN (Kipf and Welling, 2017) | normalised average of neighbours |
| GraphSAGE (Hamilton and colleagues, 2017) | sample a few neighbours, so huge graphs can be trained in mini-batches |
| GAT (Velickovic and colleagues, 2018) | attention weights over neighbours ([[attention]]) |
| GIN (Xu and colleagues, 2019) | sum aggregation, as expressive as a classic graph-distinguishing test (Weisfeiler–Leman) |
| Message-passing networks (Gilmer and colleagues, 2017) | edge features and learned messages, for molecules |

**Scale.** Pinterest's PinSage (Ying and colleagues, 2018) trained on a graph of about 3 billion nodes and 18 billion edges, by sampling neighbourhoods.

**Failure modes.**

- **Over-smoothing** (Li and colleagues, 2018): deep stacks make nodes alike. Use 2 to 4 layers, skip connections ([[residual]]) or normalisation ([[normalisation]]).
- **Over-squashing** (Alon and Yahav, 2021): information from many distant nodes is forced through a narrow link, so long-range signals get lost. Add shortcuts, or use graph transformers.
- **Leakage**: random train and test splits of nodes in one graph let the test node's neighbours be training nodes. For molecules, split by scaffold ([[leakage]]).
- **High-degree nodes** dominate sums; use means or normalisation.

?? Why do many graph networks use only two to four layers?
- More layers are not allowed in the libraries.
- *Deeper stacks tend to make all node vectors similar (over-smoothing) and squeeze long-range information.
- Graphs only have four nodes.
- Layers cost nothing.
>> Each round blends neighbours, and too many rounds wash out differences between nodes.

## 5
**Origins.** Scarselli and colleagues (2009) defined the graph neural network model. Bruna and colleagues (2014) and Defferrard and colleagues (2016) built convolutions from graph spectra, and Kipf and Welling (2017) simplified them into the GCN. Gilmer and colleagues (2017) unified many variants as message passing and applied it to predicting properties of molecules.

**What GNNs cannot see.** Xu and colleagues (2019) and Morris and colleagues (2019) showed that standard message-passing networks are at most as good at telling graphs apart as the Weisfeiler–Leman test, so some different graphs look identical to them. Richer designs add positional information or higher-order structure.

**Science and engineering.** Stokes and colleagues (2020) found the antibiotic halicin with a graph network. Merchant and colleagues (2023, GNoME) used graph networks to find about 2.2 million crystal structures predicted stable relative to earlier work, of which about 380,000 lie on the updated stability boundary ([[materials-discovery]]). Lam and colleagues (2023, GraphCast) used a graph network on a mesh over the globe to forecast weather ten days ahead, and reported beating the leading conventional forecast on most measures they checked ([[weather-ai]]). Derrow-Pinion and colleagues (2021) used one to improve arrival-time estimates in Google Maps, cutting bad estimates by more than 40% in some cities, such as Sydney.

**Graph transformers.** Ying and colleagues (2021, Graphormer) let every node attend to all others, with the graph structure added as bias, which avoids some over-squashing at higher cost ([[transformer]]).

Open: networks that capture long-range structure, handle graphs that change over time, and respect physical symmetries such as rotation of 3D molecules; also when graph methods beat simpler ones on tabular data.

?? What limit of standard message-passing networks did Xu and colleagues (2019) show?
- They cannot run on GPUs.
- *They can be no better at telling graphs apart than the Weisfeiler–Leman test, so some different graphs look the same.
- They need labels for every edge.
- They only work on trees.
>> The expressive power of simple neighbour aggregation is bounded by a classic graph-isomorphism heuristic.

@@ double-descent
say: Past a point, making a network bigger can make it generalise better, against classical intuition.
mixup: Double descent does not say that bigger is always better, or that overfitting never matters. Test error can get worse as a model grows, right at the point where it just barely fits the training data, and only improves again beyond that. More regularisation, or more data, can remove the peak.
real: In 2019 Mikhail Belkin, Daniel Hsu, Siyuan Ma and Soumik Mandal published "Reconciling modern machine-learning practice and the classical bias-variance trade-off" in the Proceedings of the National Academy of Sciences. They showed that as models grow past the point where they exactly fit the training data, the test error first rises and then falls again, drawing a curve with two descents. The same year, Nakkiran and colleagues at OpenAI and Harvard showed the pattern in modern deep networks.

## 1
Imagine learning for an exam by memorising 20 practice questions. With a tiny notebook you can only keep the main ideas, and you do reasonably on new questions. With a notebook just big enough to copy each of the 20 answers exactly, you do badly: you have memorised the answers, including odd quirks, and any new question confuses you. This is the classic warning about overfitting.

But now give someone a huge library and the ability to find the simplest explanation that matches all 20 answers. They match every practice answer and they pick the smoothest, simplest rule that does so. On new questions they do better than the person with the exact-fit notebook, and often better than the person with the small notebook.

That is **double descent**. As models grow, test error falls, then rises at the point where the model only just fits the data, then falls again.

?? What is surprising about double descent?
- Small models are always best.
- *Making a model bigger, even far past the point of fitting the training data exactly, can bring the test error down again.
- Training error goes up with size.
- Data is not needed.
>> The old rule said that fitting the training data perfectly means poor generalisation; very large models break it.

## 2
The classical picture says test error is U-shaped as model size grows: too small and the model underfits (high bias), too big and it overfits (high variance), with a sweet spot in between ([[bias-variance]]).

**Double descent** adds a second fall. As [[parameters]] grow:

1. **Classical regime**: test error falls, then rises.
2. **Interpolation threshold**: the model has just enough parameters to fit the training data exactly. Test error peaks here.
3. **Modern regime**: with more parameters, many models fit the training data exactly, and the training process picks a smooth one among them. Test error falls again, often below the earlier minimum.

**Why the peak?** At the threshold there is exactly one way to fit the data, including its noise, and fitting the noise forces wild behaviour between the points. With many more parameters, there are many fits, and the optimiser tends to find one of small size that does not swing wildly.

**Three versions.** Nakkiran and colleagues (2019) found the peak when varying **model size**, when varying **training time** (epoch-wise), and even when varying **amount of data** (more data can hurt near the threshold).

**Why it matters.** It explains why huge networks, with far more parameters than examples, still generalise ([[generalisation]]), and why people stopped fearing models that fit the training set perfectly.

**What it is not.** It is not a free lunch. It depends on the training method's preference for simple solutions (implicit bias), on label noise, and on regularisation ([[regularisation]]).

**How to think about it.** Overfitting is not about size alone but about the freedom the model has to fit noise and the preference that decides which fit you get. The peak is where noise has the most damaging effect.

?? Where does the test error usually peak in double descent?
- Where the model is tiny.
- *Near the interpolation threshold, where the model has only just enough capacity to fit the training data exactly.
- Where the model is largest.
- At the start of training only.
>> With just enough capacity, there is only one fit, and it must contort to match the noise.

## 3
**Which solution is picked? A one-example case.** One training example has two features, $x = (1, 2)$ and target $y = 5$. The model is $w_1 + 2w_2 = 5$. There are infinitely many solutions: $(5, 0)$, $(1, 2)$, $(3, 1)$, and so on. Gradient descent started from zero adds only multiples of $x$ to the weights, so it ends at the one that is a multiple of $x$: $w = \lambda(1, 2)$ with $\lambda + 4\lambda = 5$, so $\lambda = 1$ and $w = (1, 2)$. Its size is $\sqrt{5} \approx 2.24$, against 5 for $(5, 0)$. Among all exact fits, it finds the **smallest**. That is the "implicit bias" that makes huge models behave.

**Why the peak, with numbers.** Take $n = 100$ training examples with noise variance $\sigma^2 = 1$, and $p$ features, in an idealised setting (random Gaussian features). The extra test error caused by noise (the "variance" part) is about

$$\frac{p}{n - p - 1} \quad (p < n), \qquad \frac{n}{p - n - 1} \quad (p > n).$$

| Features $p$ | Noise-driven variance |
|---|---|
| 50 | $50/49 \approx 1.0$ |
| 90 | $90/9 = 10$ |
| 98 | $98/1 = 98$ |
| 100 | the peak: unbounded in theory |
| 150 | $100/49 \approx 2.0$ |
| 300 | $100/199 \approx 0.5$ |
| 1000 | $100/899 \approx 0.11$ |

The variance explodes as $p$ approaches $n$ from either side, then shrinks as $p$ grows past it. In real networks the peak is lower and smoother, but it is the same story: noise hurts most at the threshold.

**The role of noise.** With no label noise, the peak is much smaller. Noise in labels is what the model is forced to fit at the threshold.

?? Why does the example's solution (1, 2) beat (5, 0), when both fit the one training point exactly?
- It is larger.
- *Gradient descent from zero finds the smallest-norm solution, which is smoother and typically generalises better.
- It uses fewer features.
- It is chosen at random.
>> The smallest-size fit is picked implicitly by the training method.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
n, d, sigma = 40, 400, 0.5
w_true = rng.standard_normal(d) / np.sqrt(d)
def data(m):
    X = rng.standard_normal((m, d)); return X, X @ w_true + sigma * rng.standard_normal(m)
X, y = data(n); Xt, yt = data(2000)

for p in [5, 10, 20, 35, 40, 45, 80, 160, 400]:
    w = np.linalg.pinv(X[:, :p]) @ y                  # least squares, minimum-norm once p > n
    print(p, "test MSE:", np.mean((Xt[:, :p] @ w - yt) ** 2))
# the error typically rises towards p = n = 40, then falls as p grows
```

**What practitioners see.**

- **In deep networks**, the peak appears with label noise and a long enough training run, and is easiest to see when model size is varied with width.
- **Regularisation removes it**: Nakkiran and colleagues (2021) showed that optimal weight decay can make test error fall steadily with size ([[weight-decay]], [[l1-l2]]).
- **Early stopping** hides the epoch-wise peak ([[early-stopping]]).
- **Data augmentation** and clean labels also lower it.

**What to do.** Do not pick model size by fear of the interpolation threshold. Try a range of sizes, include one or two much larger than needed, and watch validation loss with a good, tuned regulariser ([[learning-curves]]). If you are near the threshold and error is worse than for smaller or larger models, change the size or add regularisation.

**Failure modes.** Reading too much into a single curve; comparing models trained with different settings for each size; using the idea to justify models that cannot be validated; forgetting that the second descent needs the training method to find simple solutions, which not every method does ([[generalisation]]).

?? In the numerical experiment, where does the test error typically peak?
- At p = 5.
- *Near p = n = 40, where the number of features equals the number of training points.
- At p = 1280.
- It never changes.
>> That is the interpolation threshold, where the exact fit is forced to chase the noise.

## 5
**Roots.** Early hints appeared in the 1990s (for example in work by Opper). Belkin and colleagues (2019) named and popularised the curve, showing it for random features, trees and networks. Hastie, Montanari, Rosset and Tibshirani (2019) derived it exactly for linear regression with many features, and Bartlett, Long, Lugosi and Tsigler (2020) described "benign overfitting", conditions under which perfectly fitting noisy data does little harm.

**Deep learning.** Zhang and colleagues (2017) showed that networks can fit random labels, which shattered the idea that small capacity explains generalisation. Nakkiran and colleagues (2019) showed model-wise, epoch-wise and sample-wise double descent in networks, and that "more data can hurt" near the threshold. Schaeffer and colleagues (2023) offered a simple explanation of the effect in terms of the singular values of the data, showing that it needs a few specific ingredients ([[svd]]).

**The bigger puzzle.** Double descent is a piece of a larger question: why do overparameterised models generalise? Candidates are implicit bias of gradient descent, flat minima, and the structure of data. Related lines include the neural tangent kernel (Jacot and colleagues, 2018) and scaling laws ([[scaling]], [[loss-landscape]]). The scaling-law picture, where bigger and longer always helped, sits in the "far past the threshold" regime.

Open: a theory that predicts when and how large the peak is for real networks; how data structure, optimiser and architecture set the implicit bias; and whether very large language models, trained once through the data, show any version of the effect.

?? What did Bartlett and colleagues (2020) call the situation where fitting noisy data perfectly does little harm?
- Bad regularisation.
- *Benign overfitting.
- Gradient clipping.
- Mode collapse.
>> Under certain conditions on the data and model, interpolating noise has little effect on test error.

@@ sgd
say: Stochastic gradient descent estimates the downhill direction from a small random batch, which is cheaper and helps generalise.
mixup: A mini-batch gradient is not the true gradient but a noisy estimate of it. That noise is not just a cost: it lets you take many more steps for the same compute, and it can help the network settle in solutions that generalise. It also means the loss on each step jumps around even when training is going well.
real: Herbert Robbins and Sutton Monro published "A stochastic approximation method" in 1951 in the Annals of Mathematical Statistics, showing how to find the root of a function that can only be measured with noise, by taking steps that shrink over time. Their idea, that a noisy estimate of the right direction is enough if you average over many small steps, is the ancestor of the method that trains nearly every neural network today.

## 1
You are lost in fog on a hillside and want the bottom of the valley. The careful way: before every step, walk all over the hill measuring the slope everywhere, then take one step. You would never arrive.

The quick way: feel the slope under your feet, step that way, feel again, step again. Your reading of the slope is rough, and some steps go a little off, but you take hundreds of steps in the time the careful walker took one, and you reach the bottom.

**Stochastic gradient descent**, or SGD, trains a network the quick way. The "whole hillside" is the entire training set, which might be millions of examples. Instead of checking them all before each step, it looks at a small random handful, a **mini-batch**, works out which way to nudge the weights from just those, and steps. Then it picks another handful. A little noisy, but far faster.

?? Why does SGD use a small random batch instead of all the data for each step?
- It gives a perfectly exact answer.
- *It is much cheaper per step, so many more steps can be taken, and its estimate is good enough.
- It uses less data in total.
- It removes the need for a loss.
>> A rough direction taken many times beats a perfect direction taken rarely.

## 2
Ordinary [[gradient-descent]] computes the gradient of the loss over the whole dataset, then steps. For large datasets that is too slow, and not needed.

**SGD** (stochastic gradient descent) computes the gradient on a **mini-batch** of $B$ examples chosen at random, and steps:

$$\theta \leftarrow \theta - \eta \cdot \frac{1}{B}\sum_{i \in \text{batch}} \nabla_\theta\, \ell(x_i, y_i; \theta)$$

where $\eta$ is the [[learning-rate]].

**Why it works.** The mini-batch gradient is an unbiased estimate of the full gradient: on average it points the right way ([[sampling-stats]]). Its noise shrinks as $B$ grows, in proportion to $1/\sqrt{B}$.

**Words to know.**

- **Batch size** $B$: examples per step. 32 to 512 is typical for images. Large language models use millions of tokens per step.
- **Iteration** (step): one update.
- **Epoch**: one full pass through the data. With 60,000 examples and $B = 100$, an epoch is 600 steps ([[epochs]]).
- **Shuffling**: reorder the data each epoch, so batches differ.

**Why it matters.** Every network is trained with SGD or a close relative such as Adam ([[optimisers]]). It is the engine of the [[training-loop]].

**Three benefits.** Cheap steps; the noise helps escape poor spots and often leads to solutions that generalise better; and data can be streamed, never held all at once.

**What it is not.** "Stochastic" does not mean careless. The randomness is controlled, and the trade-off between batch size, step size and noise is something engineers tune with care.

**How to think about it.** The average of many noisy steps is a good step. The only questions are how noisy, and how big each step should be.

?? How does the noise in a mini-batch gradient change as the batch size grows?
- It grows.
- *It shrinks, in proportion to one over the square root of the batch size.
- It stays exactly the same.
- It becomes zero immediately.
>> Averaging more examples gives a more accurate estimate.

## 3
**SGD on a tiny problem.** Learn $y = wx$ from three examples: $(1, 2)$, $(2, 4)$, $(3, 6)$, so the true $w$ is 2. Loss per example: $(wx - y)^2$, gradient $2x(wx - y)$. Start at $w = 0$ with learning rate $0.1$.

**Full-batch step.** The average gradient is $\frac{2}{3}\big[1(-2) + 2(-4) + 3(-6)\big] = \frac{2}{3}(-28) \approx -18.67$. New $w = 0 + 0.1 \times 18.67 = 1.87$.

**Three single-example SGD steps** (order: $(2,4)$, $(3,6)$, $(1,2)$):

| Step | Example | Gradient | New $w$ |
|---|---|---|---|
| 1 | (2, 4) | $2 \cdot 2 \cdot (0 - 4) = -16$ | 1.60 |
| 2 | (3, 6) | $2 \cdot 3 \cdot (1.6 \cdot 3 - 6) = -7.2$ | 2.32 |
| 3 | (1, 2) | $2 \cdot 1 \cdot (2.32 - 2) = 0.64$ | 2.26 |

SGD took three steps in the time the full-batch method took one (each step looked at one-third of the data), reached 2.26, and overshot to 2.32 in the middle. Noisy, but near the answer 2 already.

**How batch size changes noise.** If one example's gradient has spread $\sigma$, a batch of $B$ has spread $\sigma / \sqrt{B}$.

| Batch size | Noise | Cost per step |
|---|---|---|
| 1 | $\sigma$ | 1 |
| 64 | $\sigma / 8$ | 64 |
| 4,096 | $\sigma / 64$ | 4,096 |

Going from 64 to 4,096 costs 64 times more per step and cuts noise by only 8. Past some point, bigger batches buy little.

?? In the table, going from batch size 64 to 4,096 multiplies cost per step by 64. By how much does the noise fall?
- 64 times.
- *8 times.
- It stays the same.
- 4,096 times.
>> Noise falls with the square root of the batch size: √64 = 8.

## 4
```python
import torch

N, B = len(X), 128
for epoch in range(epochs):
    idx = torch.randperm(N)                       # reshuffle every epoch
    for i in range(0, N, B):
        b = idx[i:i + B]
        loss = loss_fn(model(X[b]), Y[b])
        opt.zero_grad(); loss.backward(); opt.step()   # opt = SGD, or Adam, etc.
```

In practice you use a `DataLoader(shuffle=True, batch_size=B)`, which does the same.

**Choosing the batch size.**

- **Memory** sets the upper limit per GPU; **gradient accumulation** adds up gradients over several small batches before stepping, to act like a larger one.
- **Larger batches** use hardware better and allow more chips ([[data-parallel]]), but need a larger learning rate. The **linear scaling rule** (Goyal and colleagues, 2017) says to multiply the learning rate by $k$ when the batch is multiplied by $k$, with a warm-up at the start.
- **Smaller batches** give more updates per epoch and more noise, which often helps generalisation on small tasks.
- **Language models** use huge batches: GPT-3's largest model used about 3.2 million tokens per batch (Brown and colleagues, 2020), with batch size increased gradually during training.

**Rule of thumb.** Noise in the updates scales with learning rate divided by batch size (Smith and Le, 2018). Changing one without the other changes how noisy training is.

**Failure modes.**

- **Loss jumping up and down**: normal; smooth it for plotting ([[learning-curves]]).
- **Bad shuffling**: sorted or grouped data gives batches of one class and unstable training.
- **A final partial batch** with a different size, which can distort batch normalisation statistics ([[normalisation]]).
- **Too big a batch** for the settings: the loss goes down more slowly per example seen, and results can be worse.
- **Evaluation noise**: use the same fixed validation set each time.

?? If you multiply the batch size by 8, what does the linear scaling rule suggest doing to the learning rate?
- Divide it by 8.
- *Multiply it by 8, with a warm-up at the start.
- Keep it the same.
- Set it to zero.
>> Larger batches give less noisy gradients, so larger steps become safe, proportionally.

## 5
**Origins.** Robbins and Monro (1951) gave the first convergence results. Widrow and Hoff (1960) used a single-example version for adaptive filters, and it was applied to neural networks through backpropagation ([[backprop]]). Bottou and Bousquet (2008) argued that for large datasets, SGD's cheap steps beat more exact methods for the same computing time. Bottou, Curtis and Nocedal (2018) is a standard survey.

**Does the noise help generalisation?** Keskar and colleagues (2017) found that large-batch training tended to reach "sharp" minima that generalised worse. Dinh and colleagues (2017) pointed out that sharpness can be changed by rescaling the weights without changing the function, so the story is incomplete. Hoffer and colleagues (2017) found that much of the large-batch gap can be closed by training longer and adjusting the learning rate. Smith and Le (2018) gave a view in which a "noise scale" proportional to learning rate over batch size controls which solutions are reached.

**How big can batches be?** McCandlish and colleagues (2018) defined a gradient noise scale that predicts the critical batch size, beyond which more examples per step stop helping. Shallue and colleagues (2019) found that the useful range of batch sizes depends strongly on the model and data, and that careful tuning of the learning rate was needed for fair comparisons.

**In giant runs.** Batch size is often increased during training, because the useful batch size grows as the loss falls. Choosing the schedule is still partly art ([[lr-schedules]]).

Open: a precise theory of how the noise shapes the solutions found, how to choose the batch size and learning rate together without sweeps, and how data order affects what models learn.

?? What did Hoffer and colleagues (2017) find about the large-batch generalisation gap?
- It can never be reduced.
- *Much of it could be closed by training longer and adjusting the learning rate.
- Large batches always generalise better.
- It exists only in text models.
>> The gap partly reflected too few update steps rather than something inherent to big batches.

@@ vanishing
say: In deep stacks, gradients can shrink to nothing or blow up as they pass back through the layers.
mixup: Vanishing gradients are not a sign that the network has already learned everything. They mean the early layers receive almost no learning signal, so they stay close to their random starting values, while the loss remains high. Exploding gradients are the opposite failure: huge, unstable updates.
real: In 1991 Sepp Hochreiter, then a student at the Technical University of Munich, analysed in his diploma thesis why networks that process long sequences are so hard to train: the error signal shrinks or grows exponentially as it travels back through time. Bengio, Simard and Frasconi described the same difficulty in 1994, and Hochreiter and Schmidhuber's 1997 LSTM was designed to get around it.

## 1
Remember the game where a message is whispered down a line of twenty children. By the end it is often garbled or lost. Now imagine each child whispers a little more quietly than the last. After twenty, nobody can hear anything.

Training a network works by sending a message backward: "you made this mistake, so change this way." It starts at the last layer and travels back, layer by layer, to the first. Each layer passes it on after multiplying it by a small number. If those numbers are less than one, the message gets quieter and quieter. In a deep network, by the time it reaches the early layers, it is almost silent. Those layers get no instructions, and do not learn.

This is the **vanishing gradient** problem. The opposite, where each layer shouts louder than the last, is the **exploding gradient**.

?? What goes wrong with a vanishing gradient?
- The model forgets its data.
- *The learning signal becomes too small to reach the early layers, so they barely learn.
- The learning rate is too high.
- The network runs out of memory.
>> The signal shrinks as it travels back through many layers.

## 2
Training uses **backpropagation**: the gradient at the output is passed back through each layer by multiplying by that layer's local derivative, following the chain rule ([[backprop]], [[chain-rule]]). The gradient reaching layer 1 is a product of many such factors:

$$\frac{\partial L}{\partial h_1} = \frac{\partial L}{\partial h_n} \cdot \prod_{k=2}^{n} \frac{\partial h_k}{\partial h_{k-1}}$$

If the typical factor is below 1, the product shrinks exponentially with depth (**vanishing**). If it is above 1, it grows exponentially (**exploding**).

**Common causes.**

- **Saturating activations**: sigmoid and tanh have slopes near zero when their input is large. The sigmoid's slope is at most 0.25.
- **Weights that are too small or too large**, so each layer scales the signal down or up ([[initialisation]]).
- **Long sequences** in recurrent networks, where the same weights multiply the signal at every step ([[sequence-nets]], [[bptt]]).

**Cures.**

| Cure | How it helps |
|---|---|
| ReLU activations | slope is 1 for positive inputs |
| Good initialisation | keeps the typical factor near 1 |
| Normalisation layers | keep numbers in a steady range ([[normalisation]]) |
| Skip connections | give the gradient a direct path ([[residual]]) |
| Gated memory (LSTM) | a protected path through time ([[lstm]]) |
| Gradient clipping | tames explosions ([[grad-clipping]]) |

**Where you meet it.** Any deep or recurrent network built without these. It stopped networks of more than a few layers from training for years, and it is one reason the field's progress came in the 2010s.

**How to think about it.** Depth multiplies. Anything slightly off 1, repeated many times, becomes huge or tiny. All the cures make each layer's factor close to 1, or give the signal a route that avoids multiplication.

?? Which activation function has a maximum slope of 0.25, making vanishing gradients likely in deep stacks?
- ReLU.
- *Sigmoid.
- The identity.
- Softmax over one class.
>> The sigmoid's slope is at most 0.25, so each layer can shrink the gradient by at least a factor of four.

## 3
**Vanishing, with numbers.** Suppose each layer multiplies the gradient by the sigmoid's best-case slope, 0.25, and the weights are about 1. Then after $n$ layers the gradient is multiplied by $0.25^n$.

| Layers | Factor |
|---|---|
| 1 | 0.25 |
| 5 | $0.25^5 \approx 0.001$ |
| 10 | $0.25^{10} \approx 9.5 \times 10^{-7}$ |
| 20 | $0.25^{20} \approx 9 \times 10^{-13}$ |

At ten layers the first layer receives about a millionth of the signal. With a learning rate of 0.1, its weights barely move.

**With ReLU.** For positive inputs the slope is exactly 1. If the weights are scaled well (He initialisation, variance $2/n$, see [[initialisation]]), the typical factor per layer is near 1, and the gradient survives ten or twenty layers.

**Exploding, with numbers.** If each layer multiplies the gradient by 1.5, then 50 layers give $1.5^{50} \approx 6.4 \times 10^{8}$: a gradient 640 million times too big, which throws the weights far away in a single step and often produces NaN.

**Even a small difference matters.** Per-layer factor 0.9 over 10 layers: $0.9^{10} \approx 0.35$, tolerable. Over 100 layers: $0.9^{100} \approx 2.7 \times 10^{-5}$. Deep networks need the factor to be very close to 1.

**Clipping.** If the gradient has norm 400 and the cap is 1, scale it by $1/400$ so its direction is kept but its size is limited to 1.

?? With a per-layer factor of 0.25, roughly what factor reaches the first layer of a 10-layer stack?
- 0.25
- 0.0025
- *About a millionth (9.5 × 10⁻⁷)
- 2.5
>> 0.25 multiplied by itself ten times is about 9.5 × 10⁻⁷.

## 4
```python
import torch, torch.nn as nn

def deep_net(act, depth=20, width=64):
    layers = []
    for _ in range(depth):
        lin = nn.Linear(width, width)
        nn.init.kaiming_normal_(lin.weight, nonlinearity="relu") if act is nn.ReLU \
            else nn.init.xavier_normal_(lin.weight)
        layers += [lin, act()]
    return nn.Sequential(*layers, nn.Linear(width, 1))

for act in (nn.Sigmoid, nn.ReLU):
    net = deep_net(act)
    net(torch.randn(256, 64)).pow(2).mean().backward()
    g = [m.weight.grad.norm().item() for m in net if isinstance(m, nn.Linear)]
    print(act.__name__, "first-layer / last-layer gradient norm:", g[0] / g[-1])
# the sigmoid ratio is typically many orders of magnitude below 1; the ReLU ratio is near 1
```

**How to spot it.**

- **Plot gradient norms per layer** (as above, or with TensorBoard histograms). A steady fall towards the input means vanishing; huge values mean exploding.
- **Watch the loss**: stuck at the starting value suggests vanishing; sudden NaN or spikes suggest exploding ([[learning-curves]], [[debugging-nets]]).
- **Check the update-to-weight ratio** for each layer; it should be around $10^{-3}$.

**Fixes in order of use.**

1. Use ReLU-family or GELU activations, and matched initialisation.
2. Add normalisation layers and skip connections. Together these are why networks with hundreds of layers train.
3. For recurrent networks, use LSTM or GRU cells and clip the gradient norm, often to between 0.5 and 5 ([[grad-clipping]]).
4. Lower the learning rate or use warm-up if explosions appear early ([[lr-schedules]]).
5. Use mixed precision carefully: small gradients may underflow ([[mixed-precision]]).

**Failure modes.** Fixing a vanishing gradient by raising the learning rate (this only makes the later layers explode); clipping so hard that learning stalls; ignoring that "dead" ReLUs, which output zero for every input, also produce zero gradient.

?? What is gradient clipping used for?
- Fixing vanishing gradients by making them larger.
- *Limiting the size of the gradient when it explodes, while keeping its direction.
- Deleting layers.
- Removing the loss.
>> It rescales an overly large gradient to a safe norm so one step cannot wreck the weights.

## 5
**History.** Hochreiter (1991) and Bengio, Simard and Frasconi (1994) analysed the problem. Hochreiter and Schmidhuber (1997) answered with the LSTM, whose memory cell passes information forward with a multiplication close to 1. Pascanu, Mikolov and Bengio (2013) gave a clear analysis for recurrent networks and proposed clipping the gradient norm. Glorot and Bengio (2010) showed that sigmoid networks' top layers saturate and proposed a better initialisation; Glorot, Bordes and Bengio (2011) showed ReLU networks train deeper. He and colleagues (2015) gave a rule for ReLU starts and introduced residual networks, training 152 layers ([[residual]]).

**Theory of signals.** Pennington, Schoenholz and Ganguli (2017) and Xiao and colleagues (2018) studied "dynamical isometry": when the layer-to-layer Jacobian has all its singular values close to 1, signals and gradients both survive. With the right starting weights, Xiao and colleagues trained plain convolutional networks 10,000 layers deep ([[initialisation]], [[jacobian]]).

**It returns in new forms.** Dong, Cordonnier and Loukas (2021) showed that stacking attention alone makes all token representations collapse towards each other with depth, and that skip connections and the feed-forward layers prevent this ([[attention]], [[transformer]]). Noci and colleagues (2022) studied how rank collapse hurts gradients in transformers at initialisation. Quantum circuits have their own version, barren plateaus (McClean and colleagues, 2018), where gradients vanish exponentially in the number of qubits ([[barren-plateaus]]).

**Related instability.** Loss spikes in huge runs are not exactly the same problem, but are linked to how signals and gradients grow through depth and across training ([[loss-spikes]]).

Open: building architectures whose signals stay healthy at any depth and scale, with fewer fixes; understanding when depth helps; and predicting instabilities before a costly run.

?? What did Dong, Cordonnier and Loukas (2021) show about stacked attention?
- It always improves with depth.
- *Without skip connections and feed-forward layers, all token representations collapse towards each other as depth grows.
- It has no gradients.
- It only works on images.
>> Pure attention layers keep averaging, so tokens become alike, and skip connections prevent that.
