@@ lr-schedules
say: A learning-rate schedule changes the step size during training: it starts small, warms up to a peak, then slowly comes down so the model settles into a good solution.
mixup: The schedule is not a detail you can ignore. With the same model, data and peak learning rate, a poor schedule can make training diverge or end noticeably worse. And "cosine" or "linear" are only shapes: the warm-up length and the final value matter just as much.
real: In the Llama 2 paper (Touvron and colleagues, 2023), the 7-billion-parameter model was trained with a peak learning rate of 0.0003, a warm-up of 2,000 steps, and a cosine decay down to 10% of the peak by the end of training. This warm-up then cosine pattern is typical of how large language models are trained today.

## 1
Think of parking a car. You do not drive at full speed and then slam into the space. You pull away gently, speed up, and then slow down smoothly as the space gets close, taking smaller and smaller adjustments until you are exactly in place.

The **learning rate** is how big a step a network takes when it adjusts its weights. A **schedule** changes that step size as training goes on.

- At the start, take careful, small steps, because the network knows nothing and wild steps could break it. This is the **warm-up**.
- In the middle, take big steps and make fast progress.
- At the end, take small steps again, to settle into the best spot instead of bouncing around it. This is the **decay**.

Almost every serious model uses a schedule like this, and the shape makes a real difference to how good the model ends up.

?? Why does a schedule use smaller steps at the end of training?
- To make training last longer.
- *To settle precisely into a good solution instead of bouncing around it.
- To forget what was learned.
- Because the data run out.
>> Big steps are good for travelling; small steps are good for fine-tuning the final position.

## 2
A **learning-rate schedule** is a rule that gives the [[learning-rate]] for every step of the [[training-loop]].

**The usual shape.**

1. **Warm-up**: raise the rate from near zero to the peak over the first few hundred or thousand steps.
2. **Decay**: lower it again, most often along a cosine curve, a straight line, or in stages, down to a small final value, such as 10% of the peak or less.

**Why warm up?** At the start the weights are random and the gradients are large and erratic. Adaptive optimisers such as Adam also have unreliable estimates of gradient size in their first few steps ([[optimisers]]). A full-size step then can throw the network into a bad region it never leaves.

**Why decay?** With a fixed rate, the weights keep jumping around the bottom of a valley because of noise in each batch. Lowering the rate averages out that noise and lets the loss fall further.

**Common shapes.**

- **Constant**: simple; leaves loss on the table.
- **Step decay**: cut by 10 at set points; used for many older image models.
- **Cosine**: smooth curve from peak to a floor.
- **Linear**: straight line down.
- **Warm-up, stable, decay**: hold the peak for a long time, then drop quickly at the end.

Schedules are written in [[epochs|steps or epochs]], and they depend on knowing how long training will be, which matters for [[continued-pretraining]].

**How to think about it.** The learning rate is a dial between exploring and settling. The schedule is the plan for turning it, from careful, to bold, to careful again.

?? What is the purpose of warm-up?
- To heat the GPU.
- *To avoid large, destabilising steps while the weights are random and the optimiser's estimates are unreliable.
- To make the loss go up.
- To skip the first epoch.
>> Starting small keeps early training from going off the rails.

## 3
**Linear warm-up then cosine decay, by hand.** Peak rate $3 \times 10^{-4}$, warm-up 2,000 steps, floor $3 \times 10^{-5}$ (10% of the peak), and 100,000 decay steps.

- **Warm-up**: at step $s$, rate $= 3\times10^{-4} \times s / 2000$. At step 500: $7.5 \times 10^{-5}$. At step 1,000: $1.5 \times 10^{-4}$. At step 2,000: the peak, $3 \times 10^{-4}$.
- **Cosine decay**: after warm-up, with $t$ steps into the decay of length $T$:

$$\eta(t) = \eta_{\min} + \tfrac12(\eta_{\max} - \eta_{\min})\left(1 + \cos\frac{\pi t}{T}\right)$$

  - $t = 0$: $\eta_{\min} + (\eta_{\max} - \eta_{\min}) = \eta_{\max}$.
  - Halfway ($t = T/2$): $\cos(\pi/2) = 0$, so $\eta = 3\times10^{-5} + 0.5 \times 2.7 \times 10^{-4} = 1.65 \times 10^{-4}$.
  - End ($t = T$): $\cos \pi = -1$, so $\eta = \eta_{\min} = 3 \times 10^{-5}$.

**The original transformer's schedule.** Vaswani and colleagues (2017) used

$$\eta(s) = d_{\text{model}}^{-0.5}\,\min\!\left(s^{-0.5},\; s \cdot w^{-1.5}\right)$$

with $d_{\text{model}} = 512$ and warm-up $w = 4{,}000$. At step 1: $512^{-0.5} \times 4000^{-1.5} \approx 1.7 \times 10^{-7}$. At step 4,000, the peak: $512^{-0.5} \times 4000^{-0.5} \approx 7.0 \times 10^{-4}$. After that, it falls as $1/\sqrt{s}$.

?? In the cosine example, what is the learning rate halfway through the decay?
- $3 \times 10^{-4}$
- $3 \times 10^{-5}$
- *$1.65 \times 10^{-4}$
- $0$
>> At the halfway point the cosine term is zero, giving the midpoint between the peak and the floor.

## 4
```python
import math
def lr_at(step, peak=3e-4, floor=3e-5, warmup=2000, total=100_000):
    if step < warmup:
        return peak * step / warmup
    t = (step - warmup) / (total - warmup)
    return floor + 0.5 * (peak - floor) * (1 + math.cos(math.pi * t))
# in PyTorch: torch.optim.lr_scheduler.LambdaLR(opt, lambda s: lr_at(s) / 3e-4)
```

**Settings seen in practice.**

| Model type | Warm-up | Decay | Floor |
|---|---|---|---|
| Large language models | 0.1% to 1% of steps | Cosine | 10% of peak |
| Fine-tuning | 3% to 10% | Linear or cosine | 0 |
| Image classifiers (SGD) | A few epochs | Cosine or step | 0 |

**Points to know.**

- **The total length must be known** for cosine or linear decay. Hoffmann and colleagues (2022) found that a cosine cycle more than about 25% longer than the actual training hurts the final loss, which matters when comparing runs of different lengths ([[compute-optimal]]).
- **Warm-up-stable-decay.** Hold a constant rate, then decay at the end (Hu and colleagues, 2024, in MiniCPM). You can branch off a short decay at any time to get a good checkpoint, without committing to a total length. Hägele and colleagues (2024) showed this matches cosine at lower cost for scaling studies.
- **Schedule-free methods.** Defazio and colleagues (2024) proposed an optimiser that gets good results without a decay schedule.
- **Cycles.** Loshchilov and Hutter (2017) restart the cosine, and Smith's one-cycle policy raises then lowers the rate once.
- **Stabilisers.** Warm-up and [[grad-clipping]] together tame early spikes ([[loss-spikes]]).

**Debugging.** Plot the learning rate against step before launching, and plot the loss beside it. Loss spikes right at the peak mean the warm-up is too short or the peak too high.

?? What is the advantage of a warm-up-stable-decay schedule for large runs?
- It needs no learning rate.
- *You do not need to fix the total length in advance, and can take a good, decayed checkpoint at any point.
- It trains with no gradient.
- It guarantees no loss spikes.
>> The constant phase can be extended or ended whenever you choose.

## 5
**Why warm-up works.** Liu and colleagues (2020) argued that the variance of Adam's adaptive step size is very large early in training, because it is estimated from few samples, and proposed a corrected optimiser (RAdam). Xiong and colleagues (2020) showed that putting normalisation before each sublayer in a transformer ("pre-LN") makes gradients better behaved and can reduce the need for warm-up. Goyal and colleagues (2017) used warm-up to train with very large batches.

**Rethinking the decay.** Hägele and colleagues (2024) and Hu and colleagues (2024) found that a constant rate with a short final cool-down reaches similar quality to cosine, which makes training longer or shorter much cheaper to explore. Defazio and colleagues (2024) removed the schedule altogether by combining iterate averaging with the optimiser. Why a final drop in the learning rate gives such a large improvement is still not fully explained: one view is that it reduces gradient noise, another that it moves the weights into a flat valley ([[loss-landscape]]).

**Dependence on the rest of the recipe.** The best peak rate depends on width, batch size and optimiser; parametrisations such as µP aim to make it transferable between model sizes ([[sweeps]]).

Open: a theory that predicts the best schedule for a given model and budget, and whether training can be continued or stopped at any moment without loss.

?? What did Hägele and colleagues (2024) find about constant learning rates with a short cool-down?
- They are far worse than cosine.
- *They can match cosine decay, and make it cheaper to explore different training lengths.
- They only work for images.
- They remove the need for an optimiser.
>> The final decay does most of the work, so the rest can be held constant and reused.

@@ grad-clipping
say: Gradient clipping caps the size of an update, so a single freak batch cannot throw the weights somewhere terrible.
mixup: Clipping does not change the direction of the gradient when you clip by its overall size, it only shortens it. Clipping each number separately is different and can change the direction. Most large models use the first kind.
real: Razvan Pascanu, Tomas Mikolov and Yoshua Bengio (2013) studied why recurrent networks are hard to train and proposed rescaling the gradient whenever its length exceeds a threshold. The trick is now routine: GPT-3's training clipped the global gradient norm at 1.0, and so did Llama 2's.

## 1
Imagine a shower with a tap that sometimes, for no reason, blasts out a jet of scalding water. You cannot predict when it will happen. So you fit a valve that never lets more than a certain amount through. On normal days you do not notice it. On a freak day, it saves you.

When a network learns, each batch gives a push: the **gradient**, which says how to change the weights. Usually the pushes are modest. But now and then one batch, perhaps an odd or corrupted example, gives a push a hundred times too big. If the network obeyed it, the weights would be thrown far away, and months of training could be undone.

**Gradient clipping** is the valve. If a push is bigger than a set limit, it is shrunk to that limit, keeping the same direction. Normal pushes pass untouched.

?? What does gradient clipping do to a gradient that is too large?
- Deletes the batch.
- *Shrinks it to the limit while keeping its direction.
- Reverses its direction.
- Makes it larger.
>> The step is capped, not removed, so the batch still contributes.

## 2
**Gradient clipping** limits how large an update can be.

**By norm (the usual way).** Work out the length of the whole gradient, its norm $\lVert g \rVert$, across all parameters. If it exceeds a threshold $c$, rescale it:

$$g \leftarrow g \cdot \min\!\left(1, \frac{c}{\lVert g \rVert}\right)$$

The direction is the same; only the length changes.

**By value.** Clip each number of the gradient into a range such as $[-1, 1]$. This can change the direction.

**Why it is needed.** In deep or recurrent networks, gradients are multiplied through many layers or time steps. They can fade ([[vanishing]]), but they can also **explode**, growing without limit. Exploding gradients are common in recurrent networks ([[bptt]]), and in large transformers a rare batch can give a huge gradient and cause a [[loss-spikes|loss spike]].

**What it is not.** It is not a fix for a bad model or a learning rate that is too high all the time: if clipping fires on nearly every step, something else is wrong. It is a safety net for rare events.

**Where it sits.** In the [[training-loop]], after `backward()` and before the optimiser step ([[backprop]], [[optimisers]]).

**How to think about it.** Clipping is insurance. It changes nothing on normal days, and on the one day in a hundred thousand that something goes wrong, it stops a small accident becoming a lost run.

?? Where in the training loop does clipping happen?
- Before the forward pass.
- *After the gradients are computed and before the weights are updated.
- After the model is saved.
- Only at the end of an epoch.
>> The optimiser must receive the clipped gradient.

## 3
**Clipping by norm, by hand.** The gradient has two numbers, $g = (30, 40)$, and the threshold is $c = 1$.

- Norm: $\sqrt{30^2 + 40^2} = \sqrt{2500} = 50$.
- Scale factor: $\min(1, 1/50) = 0.02$.
- Clipped gradient: $(30, 40) \times 0.02 = (0.6, 0.8)$, whose norm is $1$.

The direction, 3 to 4, is unchanged.

**Clipping by value instead.** Clip each number to $[-1, 1]$: $(30, 40) \to (1, 1)$. Now the direction is 1 to 1, not 3 to 4. The update points somewhere else.

**A normal step.** If the gradient is $(0.3, 0.4)$, the norm is $0.5 < 1$, so the factor is $\min(1, 2) = 1$ and nothing changes.

**What a spike does.** Say typical gradient norms are around 0.5, and one corrupted batch gives 80. Without clipping, that step is 160 times bigger than usual. With clipping at 1.0, it is only twice as big as usual. The model takes a step that is cautious, not catastrophic.

**Choosing the threshold.** Log the gradient norm for a few hundred steps. Set the threshold a little above the typical value, such as 1.0 if typical norms are 0.2 to 0.8, so that clipping triggers only on outliers.

?? A gradient is $(30, 40)$ and the threshold is 1. What is the clipped gradient when clipping by norm?
- (1, 1)
- (30, 40)
- *(0.6, 0.8)
- (0, 0)
>> The norm is 50, so the gradient is multiplied by 1/50, keeping the direction.

## 4
```python
import torch
for xb, yb in loader:
    loss = loss_fn(model(xb), yb)
    opt.zero_grad()
    loss.backward()
    # with mixed precision and a GradScaler, unscale first: scaler.unscale_(opt)
    total_norm = torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
    opt.step()
    log({"grad_norm": total_norm.item()})        # clip_grad_norm_ returns the norm before clipping
```

**Practical points.**

- **Log the gradient norm every step.** Its history is one of the best health signals of a run: slow drift upwards warns of trouble before the loss shows it.
- **Compute one global norm** over all parameters. Clipping each layer separately changes the balance between layers.
- **Distributed training.** The norm must be computed across all shards, or each GPU clips differently ([[fsdp]], [[data-parallel]]).
- **Adam interaction.** Adam rescales gradients by a running estimate of their size. A huge spike can inflate that estimate and slow learning for many steps afterwards, so clipping before Adam helps. Molybog and colleagues (2023) traced instability of Adam at large scale to updates that grow large and stop pointing along the direction of descent.
- **Typical value.** 1.0 for transformers; for recurrent networks, 0.25 to 5.
- **Skipping.** Some teams skip an update entirely if the norm is far above its recent average.

**Other defences against spikes.** A lower peak learning rate, warm-up ([[lr-schedules]]), normalisation, and data filtering. If a spike still ruins a run, restart from an earlier checkpoint, ideally skipping the batches around the spike ([[checkpoints]]). The PaLM team (Chowdhery and colleagues, 2022) reported doing this, restarting from a checkpoint about 100 steps before a spike and skipping several hundred batches.

?? Why log the gradient norm at every step?
- To make training faster.
- *It is an early warning of instability, often visible before the loss changes.
- To store the data.
- It is required by the optimiser.
>> A rising or spiking norm warns that clipping or other fixes may be needed.

## 5
**Origin.** Pascanu, Mikolov and Bengio (2013) gave a geometric account of exploding and vanishing gradients in recurrent networks: the loss surface has steep cliffs, and a normal-sized step over one flings the weights far away. Clipping the norm turns a step over a cliff into a safe step along it ([[loss-landscape]]).

**Why it can speed up training.** Zhang, He, Sra and Jadbabaie (2020) showed theoretically that when the gradient's own variation grows with its size, as in many language models, clipped gradient descent can converge faster than plain gradient descent, so clipping can help even on normal days, not only in emergencies.

**Spikes at scale.** Large language model runs have loss spikes even with clipping. Chowdhery and colleagues (2022) described them in PaLM, and Wortsman and colleagues (2023) reproduced instabilities in small models and tied them to growth of attention logits and to the output logits drifting away from the log probabilities, and found that fixes used at large scale, such as query-key normalisation, work there too ([[loss-spikes]]).

**Related uses.** Clipping per example is part of private training, where each example's influence is capped before noise is added ([[differential-privacy]]).

Open: a clear account of what triggers large-scale spikes, and training recipes that avoid them without relying on restarts.

?? What did Zhang and colleagues (2020) show about clipped gradient descent?
- It never converges.
- *In some settings, clipping can make convergence faster, not only safer.
- It only works with value clipping.
- It removes the need for a learning rate.
>> When gradient smoothness depends on the gradient's size, clipping adapts the step well.

@@ bptt
say: To train a recurrent network, you unroll it into one copy per time step and backpropagate through all of them, which is costly and makes the learning signal fade or explode over long sequences.
mixup: Training through time is not a different learning algorithm. It is ordinary backpropagation applied to the unrolled network, where the same weights are reused at every step, so their gradients are added up across all the steps.
real: Paul Werbos, who had described backpropagation in his 1974 thesis, wrote a 1990 paper in the Proceedings of the IEEE called "Backpropagation through time: what it does and how to do it", which set out the method for training recurrent networks. It remains the standard name for the technique.

## 1
Imagine a person reading a story one sentence at a time, keeping a mental summary that they update after each sentence. At the end, you ask a question and they answer wrongly. To teach them, you must go back through the whole chain: the last sentence, the summary before it, the sentence before that, and so on, asking at each point "how did your summary here lead to the mistake?"

A **recurrent network** reads like this, reusing the same small machine at every step. To train it, we draw the machine once for each step, as a long chain of copies, one after another. That is called **unrolling**. Then we walk backwards down the chain, from the last copy to the first, working out how each step contributed to the error.

That walk is **backpropagation through time**. It works, but the chain gets very long for long sequences, and the teaching signal weakens or blows up as it travels back.

?? What does "unrolling" a recurrent network mean?
- Deleting its memory.
- *Drawing the same step once for each time step, as a long chain.
- Making the network smaller.
- Reading the text backwards.
>> The unrolled chain is a normal deep network that shares one set of weights.

## 2
**Backpropagation through time** (BPTT) trains a [[sequence-nets|recurrent network]] by:

1. **Unrolling** it over the $T$ steps of a sequence into a deep network with $T$ copies of the same layer, all sharing one set of weights.
2. Running **forward** through the chain, storing every step's values.
3. Running **backward**, from the final loss, with ordinary [[backprop]]. Because the same weights are used at every step, their gradient is the **sum** of the contributions from all steps.

**Why it is hard.**

- **Vanishing or exploding.** The signal travelling back $k$ steps is multiplied by a similar factor $k$ times. A factor below 1 fades; above 1 explodes ([[vanishing]], [[grad-clipping]]).
- **Memory.** Every step's values must be stored until the backward pass: memory grows with $T$ ([[activation-memory]]).
- **No parallelism.** Step $t$ needs step $t-1$, so the chain runs one link at a time. This slowness is a main reason [[transformer|transformers]] replaced recurrent networks.

**The practical compromise: truncated BPTT.** Cut long sequences into windows of $k$ steps (say 35 or 200). Run forward and backward within a window, then carry the hidden state forward to the next window, but cut the gradient link between windows. The network cannot learn dependencies longer than a window, but memory and cost stay bounded.

**How to think about it.** BPTT is backprop on a very deep, very narrow network whose layers share weights. Everything hard about it, such as fading signals, memory, and slowness, comes from that depth. Gated designs such as [[lstm|LSTMs]] keep the signal alive along the chain.

?? In BPTT, why is the gradient of a shared weight a sum over time steps?
- The weight changes between steps.
- *The same weight is used at every step, so each step contributes its own part to the gradient.
- Gradients cannot be negative.
- Each step uses a different weight.
>> One weight, used $T$ times, receives $T$ contributions.

## 3
**A tiny example.** A one-number recurrent unit with no squashing: $h_t = w\,h_{t-1} + x_t$, starting from $h_0 = 0$. Let $w = 0.5$ and the inputs be $x = (1, 0, 0)$. The loss is just the final value, $L = h_3$.

- Forward: $h_1 = 1$, $h_2 = 0.5$, $h_3 = 0.25$.

**Gradient of the loss with respect to $w$.** Work back through time. $h_3 = w h_2 + x_3$, so

$$\frac{\partial h_3}{\partial w} = h_2 + w\,\frac{\partial h_2}{\partial w}, \quad \frac{\partial h_2}{\partial w} = h_1 + w\,\frac{\partial h_1}{\partial w}, \quad \frac{\partial h_1}{\partial w} = h_0 = 0.$$

So $\partial h_2 / \partial w = 1$ and $\partial h_3 / \partial w = 0.5 + 0.5 \times 1 = 1.0$. Check: here $h_3 = w^2 x_1 = w^2$, whose derivative is $2w = 1.0$. ✓ The two terms are the contributions from steps 3 and 2.

**How far the signal travels.** The influence of the first input $x_1$ on $h_T$ is $w^{T-1}$.

| $w$ | After 19 steps ($w^{19}$) |
|---|---|
| 0.5 | about $1.9 \times 10^{-6}$ (vanished) |
| 1.0 | 1 |
| 1.5 | about 2,200 (exploded) |

Only a weight very close to 1 carries a signal over long distances, which is why plain recurrent networks struggle.

**Memory.** Batch 32, 1,000 steps, hidden size 512, 32-bit numbers: one saved tensor of hidden states takes $32 \times 1000 \times 512 \times 4 \approx 65$ MB. A real layer saves several such tensors, and a stack of layers multiplies it.

?? In the example, why does a weight of 0.5 make a signal from 19 steps back almost vanish?
- The signal is deleted by the loss.
- *It is multiplied by 0.5 at each step, and $0.5^{19}$ is about two millionths.
- Weights below 1 are not allowed.
- The unrolled network has no connections.
>> Repeated multiplication by a number below 1 shrinks the signal exponentially.

## 4
```python
import torch
h = torch.zeros(num_layers, batch, hidden)
for chunk_x, chunk_y in chunks(long_sequence, k=200):         # windows of 200 steps
    h = h.detach()                                            # cut the gradient link between windows
    out, h = rnn(chunk_x, h)                                  # forward through one window
    loss = loss_fn(out, chunk_y)
    opt.zero_grad(); loss.backward()                          # backward only within the window
    torch.nn.utils.clip_grad_norm_(rnn.parameters(), 1.0)
    opt.step()
```

**Choices.**

| Choice | Effect |
|---|---|
| Window length $k$ | Longer sees more context but costs memory and risks instability |
| Full BPTT | Exact gradient; only for short sequences |
| Gated cells (LSTM, GRU) | Keep the gradient alive across more steps ([[lstm]]) |
| Gradient clipping | Prevents explosions ([[grad-clipping]]) |
| Checkpointing | Store only some steps and recompute the rest ([[grad-checkpointing]]) |

**Practical points.**

- **Carry the hidden state** across windows at training and evaluation time, or the model starts each window "blind".
- **Shuffling** is trickier: consecutive windows depend on each other, so batch by running several separate streams in parallel.
- **Padding.** Variable-length sequences need masks so padded steps do not contribute to the loss.
- **Speed.** cuDNN fuses the steps of LSTM and GRU layers into fast kernels.

**Debugging.** Log gradient norms per time step. If they decay to zero for early steps, the model is not using long-range information. Test with a task that needs memory, such as copying a sequence after a delay.

?? Why does the code call `h.detach()` between windows?
- To delete the hidden state.
- *To keep the hidden state's value but cut the gradient path, so backpropagation stays inside one window.
- To move it to a CPU.
- To make the window longer.
>> Detaching keeps the memory and limits how far back the gradient travels.

## 5
**Alternatives to BPTT.** Real-time recurrent learning (Williams and Zipser, 1989) computes exact gradients forward in time without storing history, but costs far too much for large networks. Tallec and Ollivier (2017) built UORO, an unbiased cheap approximation to it. Bellec and colleagues (2020) proposed e-prop, a learning rule for spiking networks that uses only local information and a learning signal, which is closer to what brains could do.

**Making BPTT cheaper.** Gruslys and colleagues (2016) used dynamic programming to choose which steps to store and which to recompute, trading time for memory ([[grad-checkpointing]]).

**Escaping sequential training.** If the recurrence is linear, the whole sequence can be computed in parallel with a prefix-scan. Martin and Cundy (2018) used this for linear recurrent networks, and modern state-space and linear-recurrent models, such as Mamba (Gu and Dao, 2023) and the linear recurrent unit (Orvieto and colleagues, 2023), train in parallel across time while still running as a small recurrent state at inference ([[ssm]]). Attention avoids recurrence by looking at all steps at once ([[attention]]).

**Why it matters now.** Reasoning models that write long chains of tokens face a similar problem of credit assignment over many steps, and recurrent depth, where one block is applied repeatedly, is being explored again.

Open: learning rules for recurrent systems that are as accurate as BPTT but cheap in memory and parallel in time, and long-range credit assignment in general.

?? What lets modern linear recurrent models train in parallel across time?
- They have no weights.
- *Because the recurrence is linear, the whole sequence can be computed with a parallel prefix scan.
- They ignore the loss.
- They use only one time step.
>> Linear recurrences can be combined in an associative way, so steps need not run strictly one after another.

@@ cuda
say: CUDA is NVIDIA's programming layer that lets programmers write small functions, called kernels, that thousands of GPU threads run at the same time.
mixup: CUDA is not the GPU, and it is not a single language you must write by hand. It is a platform of compilers, libraries and tools. Most people using AI never write CUDA: PyTorch calls ready-made CUDA kernels for them.
real: In 2012 Alex Krizhevsky trained AlexNet on two NVIDIA GTX 580 graphics cards with 3 GB of memory each, using GPU code he wrote himself in CUDA, and the training took about five to six days. NVIDIA had released CUDA in 2007, and AlexNet's win in the 2012 ImageNet challenge turned it into the standard tool for deep learning.

## 1
A school kitchen needs to make 10,000 sandwiches by noon. One brilliant chef could make them all, but not in time. Instead, you hire 1,000 helpers who each know how to do one very simple job: put a slice of cheese on a slice of bread. You write one instruction card, and every helper follows it, each on their own sandwich, all at the same moment.

A **GPU** is that kitchen: thousands of simple workers instead of a few brilliant ones. **CUDA** is the way you write the instruction card and hand it out. The card is called a **kernel**: a small piece of code that every worker runs on its own part of the data.

Training an AI model is mostly huge piles of simple arithmetic, which is just what this kitchen is good at. CUDA made that kitchen open to programmers.

?? What is a kernel in CUDA?
- The centre of the operating system.
- *A small function that thousands of GPU threads run at once, each on its own piece of data.
- A type of memory.
- A file format for pictures.
>> One instruction card, followed by many workers in parallel.

## 2
**CUDA** (Compute Unified Device Architecture) is NVIDIA's platform for running general programs on its [[gpu|GPUs]]. It includes:

- an extension of C++ for writing **kernels**,
- a **compiler** that turns the kernel into the GPU's own instructions ([[compilers]]),
- **libraries** of ready-made, tuned kernels: cuBLAS for matrix multiplication, cuDNN for neural-network layers, NCCL for communication between GPUs,
- tools to debug and measure speed ([[profiling]]).

**How a kernel runs.** The programmer launches a **grid** of **blocks**, and each block holds many **threads**. Every thread runs the same code but has its own index, so each can pick its own piece of data. Threads are executed in groups of 32 called **warps**, which move in lock-step.

**Why it matters.** The speed of an AI system depends heavily on how well its kernels use the chip. CUDA's tools and libraries, built up over many years, are the main reason NVIDIA GPUs dominate AI training: the software is as hard to replace as the hardware.

**What it is not.** It is not needed for most users. PyTorch, JAX and others call CUDA for you, and compile your model into kernels ([[frameworks]], [[compile-models]]). You write CUDA directly only when you need a custom, faster operation, as in [[flash-attention|FlashAttention]].

**How to think about it.** A GPU is fast at arithmetic but slow to feed with data. Good kernels keep data close to the cores, in small fast memory, and reuse it, because moving numbers costs more than computing with them ([[hbm]], [[memory-hierarchy]]).

?? Why do most AI engineers never write CUDA themselves?
- CUDA is forbidden.
- *Frameworks such as PyTorch call ready-made, tuned CUDA kernels on their behalf.
- GPUs run without software.
- CUDA can only add numbers.
>> Libraries like cuBLAS and cuDNN, and compilers, provide fast kernels for common operations.

## 3
**Adding two long lists.** To compute $c_i = a_i + b_i$ for $n = 1{,}000{,}000$ numbers, launch one thread per element.

- Choose 256 threads per block.
- Blocks needed: $\lceil 1{,}000{,}000 / 256 \rceil = 3{,}907$ (3,906.25 rounded up).
- Each thread computes its index: $i = \text{blockIdx} \times 256 + \text{threadIdx}$.
- The last block has threads beyond the end of the list, so each thread checks `if i < n`.

**Is the GPU busy with arithmetic?** Each add reads 2 numbers and writes 1: 12 bytes of memory traffic (32-bit floats) for 1 arithmetic operation. On a chip with 3.35 TB/s of memory bandwidth, that allows about $3.35 \times 10^{12} / 12 \approx 2.8 \times 10^{11}$ additions per second, about 0.28 trillion. The same chip can do around 67 trillion 32-bit operations per second. So an addition kernel uses well under 1% of the arithmetic power. It is **memory-bound**: the time is spent moving numbers.

**Matrix multiplication is different.** Multiplying two $4096 \times 4096$ matrices takes $2 \times 4096^3 \approx 1.4 \times 10^{11}$ operations, but reads and writes only 3 matrices. Each number is reused thousands of times, so the chip can be **compute-bound**.

**Why tiling helps.** A naive matrix kernel reads each number from slow memory many times. A tiled kernel loads a $16 \times 16$ tile into fast shared memory once, and every thread reuses it 16 times, cutting slow-memory reads by a factor of 16.

?? How many blocks of 256 threads are needed to cover 1,000,000 elements?
- 1,000
- 3,906
- *3,907
- 256
>> 1,000,000 divided by 256 is 3,906.25, rounded up to 3,907.

## 4
```cuda
__global__ void add(const float* a, const float* b, float* c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) c[i] = a[i] + b[i];
}
// launch: add<<<(n + 255) / 256, 256>>>(a, b, c, n);
```

The same kernel in Triton, a Python-embedded language that handles blocks for you:

```python
import triton, triton.language as tl
@triton.jit
def add(a_ptr, b_ptr, c_ptr, n, BLOCK: tl.constexpr):
    offs = tl.program_id(0) * BLOCK + tl.arange(0, BLOCK)
    mask = offs < n
    tl.store(c_ptr + offs, tl.load(a_ptr + offs, mask=mask) + tl.load(b_ptr + offs, mask=mask), mask=mask)
```

**The layers of choice.**

| Level | Example | When |
|---|---|---|
| Use a framework | PyTorch, JAX | Nearly always |
| Compile your model | `torch.compile`, XLA | To fuse steps and gain speed |
| Write a Triton kernel | Custom attention, fused loss | A new operation, in Python |
| Write CUDA C++ | Hand-tuned FlashAttention, CUTLASS | Maximum speed, much effort |
| Vendor libraries | cuBLAS, cuDNN, NCCL | Standard operations |

**What decides kernel speed.**

- **Memory access.** Neighbouring threads should read neighbouring addresses ("coalescing").
- **Occupancy.** Enough threads to hide waiting for memory.
- **Fusion.** Joining several operations in one kernel avoids writing intermediate results to memory.
- **Precision.** Lower-precision numbers use the chip's specialised matrix units, tensor cores ([[mixed-precision]]).

**Debugging.** Check correctness against a plain PyTorch version, test odd sizes (not multiples of the block size), and use a profiler to see whether a kernel is limited by memory or arithmetic ([[profiling]]).

?? Why does each thread in the add kernel check `if (i < n)`?
- To make the code slower.
- *The last block may contain more threads than elements, and those must not read or write past the end.
- Because n is always zero.
- To sort the data.
>> The grid is rounded up to whole blocks, so some threads have no element to handle.

## 5
**History.** NVIDIA released CUDA in 2007, so researchers could use graphics chips for general computing. Raina, Madhavan and Ng (2009) showed large speed-ups for training unsupervised networks on GPUs, and Krizhevsky, Sutskever and Hinton (2012) made GPU training the norm. The cuDNN library (Chetlur and colleagues, 2014) packaged fast neural-network kernels. CUDA's lasting strength is its ecosystem of libraries, tools and developers.

**Loosening the hold.** Several efforts try to reduce dependence on one vendor's software.

- **Triton** (Tillet, Kung and Cox, 2019; open-sourced by OpenAI in 2021) lets people write fast kernels in Python.
- **AMD's ROCm and HIP**, and **SYCL**, provide similar programming models for other chips.
- **XLA, MLIR and PyTorch's compiler** aim to generate good code for many chips from one model description ([[compile-models]], [[ai-chips]]).

**Writing kernels with models.** Ouyang and colleagues (2025) built KernelBench, a set of tasks for testing whether language models can write efficient GPU kernels. Early results showed that models often produce kernels that are slow or wrong, with promising gains when they get feedback from running and timing their code. Automatic kernel writing could change who can optimise models.

**Hardware moves on.** Each chip generation adds features, such as new number formats and asynchronous memory copies, and kernels must be rewritten to use them. FlashAttention (Dao and colleagues, 2022) is a famous example of a kernel redesigned around the memory hierarchy ([[flash-attention]]).

Open: how to get near-peak speed on many kinds of chip without hand-tuning each one, and how much of kernel engineering can be automated.

?? What does Triton let programmers do?
- Run models without a GPU.
- *Write fast GPU kernels in Python instead of low-level CUDA C++.
- Replace the operating system.
- Draw graphs.
>> Triton handles much of the detail of blocks and memory, so kernels are shorter and easier to write.

@@ hbm
say: High-bandwidth memory is a stack of memory chips placed right next to the GPU, and its size decides what model fits while its speed often decides how fast the model runs.
mixup: GPU memory is not just storage capacity. Its speed matters as much as its size: for many AI jobs, especially generating text, the chip's arithmetic units spend most of their time waiting for numbers to arrive from memory, not calculating.
real: AMD's Radeon R9 Fury X, released in June 2015, was the first graphics card to use high-bandwidth memory. It carried 4 GB stacked beside the processor and offered 512 GB per second of memory bandwidth. Today's AI accelerators use later generations: NVIDIA's H100 has 80 GB of HBM3 delivering about 3.35 TB per second.

## 1
Picture a very fast cook in a kitchen, chopping and mixing at lightning speed. But the ingredients are stored in a warehouse across town, and a delivery van brings them a little at a time. The cook spends most of the day waiting for the van. A faster cook would not help. A bigger van, or a pantry right beside the cook, would.

A GPU is a very fast cook. **GPU memory** is the pantry beside the cook. The ordinary memory of the computer is the warehouse across town, much slower.

**High-bandwidth memory** (HBM) is a clever pantry: layers of memory chips stacked like pancakes and set right next to the GPU chip, joined by thousands of tiny wires. That gives a very wide road between the pantry and the cook.

Two things then matter: how much fits in the pantry (the biggest model you can load), and how fast it moves (how quickly the cook gets fed).

?? Why is HBM built as stacks right beside the GPU chip?
- To make the computer look nicer.
- *Short, wide connections let enormous amounts of data flow between memory and chip every second.
- To make it cheaper.
- To save electricity by switching off the GPU.
>> Closeness and width give the high bandwidth that arithmetic units need.

## 2
**High-bandwidth memory** (HBM) is the main memory of modern AI [[gpu|GPUs]]: several layers of memory chips stacked vertically and connected by thousands of tiny vertical wires, mounted on the same package as the processor.

Two numbers describe it.

- **Capacity** (in gigabytes): how much it can hold. The weights of a model, its working numbers and, when generating text, its [[kv-cache]] all have to fit ([[activation-memory]]).
- **Bandwidth** (in terabytes per second): how fast it can move data to the chip.

**Where it sits.** HBM is one level of the [[memory-hierarchy]]: tiny, very fast registers and caches on the chip itself, then HBM, then the computer's ordinary memory, then disks. Each step down is bigger but slower.

**Why bandwidth often limits AI.** To generate one token, a model must read all of its weights from memory once. The arithmetic done with each number is tiny, so the chip finishes the sums quickly and waits for the next numbers. The job is **memory-bound**. Some jobs, such as multiplying big matrices, reuse each number many times and are **compute-bound**.

**What it is not.** It is not the same as a computer's ordinary RAM, which is slower and sits farther away, and it is not storage like a disk: contents are lost when the power is off.

**How to think about it.** Ask for any job: how many numbers must be moved, and how many calculations are done with each? If the ratio is low, buying more arithmetic power will not help; you need more bandwidth, or a smarter algorithm that moves less ([[flash-attention]]). That is why memory supply and speed now limit AI chips as much as raw compute ([[gpu-sizing]]).

?? Why does generating text with a large model tend to be limited by memory bandwidth?
- The model cannot do arithmetic.
- *Every token requires reading all the weights once, with little arithmetic per number, so the chip waits on memory.
- The text is too long to print.
- GPUs have no memory.
>> Low arithmetic per byte moved means memory speed sets the pace.

## 3
**How fast can a 7-billion-parameter model write?** At 16-bit precision the weights take $7 \times 10^9 \times 2 = 14$ GB. For one token, all of them must be read once. On an H100 with 3.35 TB/s:

$$\frac{14\ \text{GB}}{3350\ \text{GB/s}} \approx 4.2\ \text{ms per token} \;\Rightarrow\; \approx 240\ \text{tokens per second}$$

That is a ceiling for one user at a time, however fast the arithmetic. It is set purely by memory.

**Why batching helps.** If 64 users are served together, the weights are read once and used for 64 tokens. The memory cost per token falls by about 64, so throughput can rise a lot until arithmetic or the [[kv-cache]] becomes the limit ([[batching]]).

**Compute versus memory.** The H100's peak is about 989 trillion 16-bit operations per second. Divided by 3.35 TB/s of bandwidth, that is about 295 operations per byte. A job must do more than roughly 295 operations per byte moved to be compute-bound.

| Job | Operations per byte (approx.) | Limited by |
|---|---|---|
| Elementwise ReLU on 16-bit numbers | 0.25 | Memory |
| One-token decoding of a big model | about 1 | Memory |
| $4096 \times 4096$ matrix multiply, 16-bit | about 1,365 | Compute |

($2 \times 4096^3 \approx 1.4 \times 10^{11}$ operations on $3 \times 4096^2 \times 2 \approx 100$ MB of data.)

**Fitting a model.** An 80 GB card holds a 7B model easily at 16 bits (14 GB), but a 70B model needs 140 GB, so it must be split across two or more cards or compressed ([[quantisation]], [[model-parallel]]).

?? A 14 GB model on a chip with 3,350 GB/s of memory bandwidth: roughly how long does reading the weights once take?
- 0.4 ms
- *About 4 ms
- 40 ms
- 4 seconds
>> 14 divided by 3,350 is about 0.0042 seconds.

## 4
**Typical specifications.**

| GPU (generation) | Memory | Capacity | Bandwidth (approx.) |
|---|---|---|---|
| NVIDIA A100 80 GB | HBM2e | 80 GB | 2.0 TB/s |
| NVIDIA H100 SXM | HBM3 | 80 GB | 3.35 TB/s |
| NVIDIA H200 | HBM3e | 141 GB | 4.8 TB/s |
| Consumer RTX card | GDDR | a few tens of GB at most | well under 2 TB/s |

**How it is made.** DRAM dies are stacked (commonly 8 to 12 high) and joined by through-silicon vias, tiny vertical connections. Each stack has a 1,024-bit-wide interface, and the stacks sit on a silicon interposer next to the GPU die. This advanced packaging is difficult and costly, and only a few companies make HBM, so supply is a bottleneck for AI hardware.

**Checking it in practice.**

```python
import torch
print(torch.cuda.get_device_properties(0).total_memory / 1e9, "GB")
print(torch.cuda.memory_allocated() / 1e9, torch.cuda.max_memory_allocated() / 1e9)
# if out of memory: print(torch.cuda.memory_summary())
```

**Working within the limit.**

- Use lower-precision numbers for weights and activations ([[mixed-precision]], [[quantisation]]).
- Reduce batch size, or use [[grad-checkpointing]] to recompute instead of store.
- Shard the model across devices ([[fsdp]]).
- Fuse operations and use memory-aware kernels such as [[flash-attention|FlashAttention]], which avoids writing huge intermediate tables to HBM.
- Watch fragmentation: free memory can be split into pieces too small to use.

**Debugging out-of-memory errors.** Ask which category filled the card: weights, gradients, optimiser state, activations, or cache ([[activation-memory]]). Reserved memory shown by the system can exceed what your code has actually allocated, because the framework keeps a pool.

?? What is the main benefit of FlashAttention for memory?
- It adds more HBM to the card.
- *It avoids writing large intermediate attention tables to HBM, keeping work in fast on-chip memory.
- It deletes the model weights.
- It lowers the clock speed.
>> Less traffic to and from HBM means faster attention and less memory used.

## 5
**The memory wall.** Wulf and McKee (1995) warned that processors were speeding up much faster than memory. Gholami and colleagues (2024) revisited this for AI: they estimated that over recent decades the peak computing speed of server hardware grew about 3 times every two years, while memory bandwidth grew about 1.6 times and links between chips about 1.4 times, so memory and communication, not arithmetic, increasingly limit large models.

**Attacking it.**

- **Algorithms** that move less data: FlashAttention (Dao and colleagues, 2022), quantised weights, shared key-value heads in attention ([[flash-attention]], [[gqa]]).
- **Newer HBM.** Each generation raises bandwidth and capacity: HBM3e in 2024 chips, and a JEDEC standard for HBM4 in 2025 that doubles the interface width to 2,048 bits per stack.
- **Different designs.** Some chips, such as Groq's and Cerebras', keep weights in large on-chip SRAM, trading capacity for very high speed ([[ai-chips]]). Research on processing in memory moves a little arithmetic into the memory chips themselves.
- **Disaggregation.** Split the compute-heavy prompt-reading stage from the memory-heavy generating stage onto different hardware ([[disaggregated]], [[prefill-decode]]).

**Open problems.** HBM is expensive per gigabyte and its supply is concentrated in a handful of makers. Long-context models and big [[kv-cache|caches]] push demands up faster than capacity grows. Power and heat limit how tightly memory can be stacked.

Open: how to build memory systems that keep up with arithmetic, and which algorithms will matter most once memory is the main limit on model size and speed.

?? What did Gholami and colleagues (2024) argue about AI hardware?
- Arithmetic is the only limit.
- *Compute grew much faster than memory bandwidth and interconnect speed, so memory and communication increasingly limit large models.
- Memory is now faster than compute.
- Bandwidth no longer matters.
>> The growth rates they estimated for compute, memory and links diverged.

@@ activation-memory
say: Training memory goes to four things: the weights, their gradients, the optimiser's notes, and the activations saved for the backward pass, and the last of these often takes the most.
mixup: A model's size on disk is not the memory needed to train it. Training with Adam typically needs many times more than the weights alone, and the activations grow with batch size and sequence length, not with the number of parameters.
real: The 2020 ZeRO paper by Samyam Rajbhandari and colleagues at Microsoft pointed out that a 1.5-billion-parameter GPT-2 model has weights taking only 3 GB at 16-bit precision, yet could not be trained on a 32 GB GPU with the standard tools of the time, because training needs about 16 bytes per parameter, roughly 24 GB, before any activations are counted.

## 1
Imagine packing for a long trip. The suitcase itself, empty, is light. But then you pack clothes, shoes, a spare set of everything in case of rain, a notebook to track what you packed, and souvenirs on the way back. The full case is many times heavier than the empty one.

Training an AI model is like that. The model's **weights** are the empty suitcase. On top of them go:

- the **gradients**, one for every weight, saying how to change it;
- the **optimiser's notes**, extra numbers per weight that help it choose good steps;
- the **activations**, the in-between results from every layer, which must be kept until the backward pass has used them.

All of this has to fit in the GPU's memory at once. Often the biggest item is the activations, and they grow with how many examples and how long a text you process at the same time.

?? Which of these is usually the largest part of training memory for big batches or long texts?
- The name of the model.
- *The activations saved for the backward pass.
- The training script.
- The learning rate.
>> They grow with batch size and sequence length, not just with model size.

## 2
Training memory has four parts.

1. **Weights**: the [[parameters]] themselves.
2. **Gradients**: one number per weight, from [[backprop]].
3. **Optimiser state**: Adam keeps two extra numbers per weight, a running average of gradients and of their squares ([[optimisers]]).
4. **Activations**: the output of each layer from the forward pass, saved because backward needs them ([[computation-graph]]).

The first three scale with the **number of parameters**. The fourth scales with **batch size × sequence length × layers × width**.

**Why activations are saved.** To pass the gradient back through a layer, you need the values that went into it. If they were thrown away, they would have to be recomputed ([[grad-checkpointing]]).

**What happens when memory runs out.** The program stops with an out-of-memory error. Fixes cost something: a smaller batch (noisier, slower), lower precision (less accurate), recomputing (slower), or splitting across more GPUs ([[fsdp]]).

**Running a model is lighter.** For inference (just using the model) no gradients, optimiser state or saved activations are needed, only weights and the cache of past tokens ([[kv-cache]]).

**How to think about it.** Budget memory like money. Tally the fixed costs (weights, gradients, optimiser: a fixed cost per parameter), then see what is left for the variable cost (activations) and choose a batch size to match. This is the first calculation to do for any training job ([[hbm]], [[gpu-sizing]]).

?? Why does inference need much less memory than training?
- The model is smaller at inference.
- *There are no gradients, optimiser state or saved activations to keep.
- Inference uses the CPU only.
- It stores nothing at all.
>> Only the weights and the cache of earlier tokens are needed.

## 3
**Model states by hand.** Training with Adam in mixed precision. Per parameter:

| Item | Bytes |
|---|---|
| Weights, 16-bit | 2 |
| Gradients, 16-bit | 2 |
| Master copy of weights, 32-bit | 4 |
| Adam first moment, 32-bit | 4 |
| Adam second moment, 32-bit | 4 |
| **Total** | **16** |

For a 7-billion-parameter model: $7 \times 10^9 \times 16 = 112$ GB, before activations. That does not fit on one 80 GB card. For the 1.5-billion-parameter GPT-2: $1.5 \times 10^9 \times 16 = 24$ GB.

**Activations for a transformer layer.** Korthikanti and colleagues (2022) give, for a layer processing $b$ sequences of $s$ tokens, hidden size $h$ and $a$ attention heads in 16-bit precision, about

$$s\,b\,h\,\Big(34 + 5\,\frac{a\,s}{h}\Big)\ \text{bytes.}$$

Take $s = 2048$, $b = 1$, $h = 4096$, $a = 32$. Then $s\,b\,h = 8{,}388{,}608$ and the bracket is $34 + 5 \times 32 \times 2048 / 4096 = 34 + 80 = 114$. So one layer needs about $8{,}388{,}608 \times 114 \approx 0.96$ GB. With 32 layers: about 30.6 GB, for a batch of just one sequence. A batch of 4 would need about 122 GB.

The term with $s$ inside the bracket, 80 of the 114, comes from the attention score tables. With FlashAttention, which never stores them, only 34 remains: $34 \times 8{,}388{,}608 \approx 0.29$ GB per layer, about 9.1 GB for 32 layers.

?? In the 7-billion-parameter example, why does training not fit on an 80 GB card?
- The model has too few layers.
- *With 16 bytes per parameter for weights, gradients and Adam state, the model states alone need 112 GB.
- Because the GPU has no memory.
- Because 7 billion is too small.
>> $7 \times 10^9 \times 16$ bytes is 112 GB.

## 4
```python
import torch
torch.cuda.reset_peak_memory_stats()
loss = model(batch).loss
print("after forward :", torch.cuda.memory_allocated() / 1e9, "GB")      # weights + activations
loss.backward()
print("after backward:", torch.cuda.memory_allocated() / 1e9, "GB")      # activations freed, grads added
opt.step()
print("peak:", torch.cuda.max_memory_allocated() / 1e9, "GB")
# a timeline you can browse: torch.cuda.memory._record_memory_history(); ..._dump_snapshot("mem.pkl")
```

**Levers, and what each costs.**

| Lever | Saves | Cost |
|---|---|---|
| Smaller batch / gradient accumulation | Activations | More steps, slower |
| [[mixed-precision]] (16-bit) | Weights, activations | Care with numerical range |
| [[grad-checkpointing]] | Activations | About a third more compute |
| FlashAttention ([[flash-attention]]) | The attention tables | Needs a kernel |
| [[fsdp|Sharding]] (ZeRO / FSDP) | Weights, gradients, optimiser state | More communication |
| 8-bit optimisers (Dettmers and colleagues, 2021) | Optimiser state | A little accuracy risk |
| Offloading to CPU memory (Ren and colleagues, 2021) | Optimiser state, weights | Much slower transfers |
| Parameter-efficient tuning, e.g. [[lora]] | Gradients, optimiser state | Fewer trainable weights |

**Practical routine.**

1. Compute the fixed cost: parameters × bytes.
2. Measure the activation cost at batch size 1.
3. Raise the batch until about 90% of memory is used, then back off if it fails at long sequences.
4. Watch for **fragmentation**: free but unusable gaps; the memory snapshot tool shows them.
5. Remember temporary spikes: the loss computation over a large vocabulary can need $b \times s \times V$ numbers, for example $8 \times 4096 \times 128{,}000 \times 4$ bytes, about 16.8 GB in 32-bit.

**Common surprise.** Memory often peaks at the start of the backward pass, or at the first optimiser step when Adam creates its state, not at the end of the forward pass.

?? Which lever reduces activation memory at the cost of roughly one extra forward pass of compute?
- Gradient accumulation across devices.
- *Gradient checkpointing, which recomputes activations instead of storing them.
- A larger learning rate.
- Using a bigger model.
>> Recomputing trades arithmetic for memory.

## 5
**Where the numbers come from.** Rajbhandari and colleagues (2020) counted model-state memory carefully and designed ZeRO to remove the duplication of states across data-parallel GPUs ([[fsdp]]). Korthikanti and colleagues (2022) gave the activation formula above and proposed selective recomputation and, combined with sequence parallelism, reported cutting activation memory by about five times and the time lost to recomputation by more than 90%.

**Cutting the optimiser's share.** Dettmers and colleagues (2021) showed 8-bit optimiser states. Shazeer and Stern (2018) built Adafactor, which stores only compact summaries of the second moments. Zhao and colleagues (2024) proposed GaLore, which keeps the optimiser state in a low-rank projection of the gradient and reports training a 7-billion-parameter model on a single consumer GPU with 24 GB of memory.

**Not storing activations at all.** Reversible networks (Gomez and colleagues, 2017) let the backward pass reconstruct a layer's inputs from its outputs. Compiler-based approaches choose automatically what to recompute (Jain and colleagues, 2020, in Checkmate).

**Long inputs.** Activations and attention caches grow with length, which is why memory, more than compute, limits long-context training and serving ([[long-context]], [[context-parallel]]).

Open: training recipes whose memory use does not grow with length, and low-precision methods that cut memory further without hurting quality.

?? What does selective activation recomputation (Korthikanti and colleagues, 2022) aim to do?
- Recompute every layer fully.
- *Recompute only the parts of each layer that are cheap to redo but memory-hungry to store, keeping most of the saving at a much lower cost than full recomputation.
- Remove the activations from training.
- Make the model smaller.
>> It targets the biggest memory users with the cheapest recomputation.

@@ grad-checkpointing
say: Gradient checkpointing saves only a few of the in-between results during the forward pass and recomputes the rest when the backward pass needs them, trading extra arithmetic for much less memory.
mixup: Checkpointing here is not saving the model to disk. The word is borrowed: it means keeping a few "checkpoint" activations in memory and rebuilding the others on demand. It also does not change the maths: the gradients come out the same, only slower.
real: In 2016 Tianqi Chen, Bing Xu, Chiyuan Zhang and Carlos Guestrin showed that a deep network could be trained with memory growing only with the square root of its depth, at the cost of one extra forward pass. They reported cutting the memory for a 1,000-layer residual network on ImageNet-sized problems from 48 GB to 7 GB, with about 30% more running time.

## 1
Imagine you are following a long recipe with 100 steps, and your friend keeps asking "what did the mixture look like at step 37?" You could photograph every step, but 100 photos take up a lot of room on your phone. Instead, you photograph every tenth step. When your friend asks about step 37, you go back to the photo at step 30 and repeat steps 31 to 37, which takes a minute.

You used a tenth of the storage and paid for it with a little repeated work. It is a trade: less space, more time.

**Gradient checkpointing** does this for network training. The network normally remembers every layer's in-between result for the backward pass. With checkpointing, it remembers only a few, and when it needs a forgotten one, it recomputes it from the nearest saved one.

?? What does gradient checkpointing trade?
- Accuracy for speed.
- *Extra computation for lower memory use.
- Memory for accuracy.
- Data for compute.
>> It recomputes forgotten activations instead of storing them.

## 2
During training, the forward pass computes each layer's output (the **activation**), and the backward pass needs them to work out gradients ([[backprop]], [[activation-memory]]). Normally all are kept, so memory grows with the number of layers.

**Gradient checkpointing** (also called activation recomputation or rematerialisation) keeps only some activations, the **checkpoints**. During the backward pass, each segment between checkpoints is re-run forward from its checkpoint, to rebuild the values it needs, and its gradients are then computed and the temporary values dropped.

**What it costs and saves.**

- **Saves**: memory for activations, often by a large factor.
- **Costs**: roughly one extra forward pass. A training step is about one forward plus two forwards' worth of backward, so adding one more forward raises the compute by about a third.
- **Does not change**: the result. The gradients are the same as without it (apart from randomness such as dropout, which needs its random numbers saved or reset).

**When to use it.** When the model does not fit in GPU memory, or when freeing memory lets you use a bigger batch or longer text. It is standard for long-context training and for large [[fine-tuning|fine-tunes]] such as [[qlora|QLoRA]] on a single card ([[hbm]]).

**How to think about it.** Memory and compute are two currencies you can swap. Most training is limited by memory, and the GPU's arithmetic has spare capacity, so spending a third more compute to save most of the memory is usually a good trade, and it is a dial you can turn partway.

?? Does gradient checkpointing change the gradients that training computes?
- Yes, it makes them noisier.
- *No, it gives the same gradients, using more computation and less memory.
- Yes, it makes them larger.
- It removes the backward pass.
>> Recomputed activations are the same values as the ones that would have been stored.

## 3
**Choosing where to put checkpoints.** A network of $n$ layers. Suppose we keep a checkpoint every $k$ layers.

- Stored checkpoints: $n / k$.
- During the backward pass of one segment, we rebuild its $k$ activations at once.
- Peak memory is about $n/k + k$ activations.

For $n = 100$:

| Checkpoint spacing $k$ | Stored checkpoints | Segment rebuilt | Peak (in activations) |
|---|---|---|---|
| 1 (store everything) | 100 | 1 | about 100 |
| 5 | 20 | 5 | 25 |
| 10 | 10 | 10 | 20 |
| 20 | 5 | 20 | 25 |

The best choice is $k = \sqrt{n} = 10$, giving a peak of $2\sqrt{n} = 20$, against 100 without checkpointing. That is the square-root rule.

**Cost in compute.** Each segment's forward pass is repeated once, so total forward work doubles. If the forward pass is 1 unit and the backward is 2, the step goes from 3 to 4 units: 33% more.

**On a real transformer.** Remember the 32-layer example from [[activation-memory]], where one layer's activations took about 0.96 GB for a sequence of 2,048 tokens, 30.6 GB in all. Checkpoint at the input of every layer: each input is $s \times b \times h \times 2 = 16.8$ MB, so $32 \times 16.8 \approx 0.54$ GB. While one layer is being rebuilt, we need its full 0.96 GB. Peak is about $0.54 + 0.96 = 1.5$ GB instead of 30.6 GB, about 20 times less, for a third more arithmetic.

?? With 100 layers, what checkpoint spacing minimises peak memory?
- Every layer.
- *About every 10 layers, the square root of 100.
- Only the first layer.
- Every 50 layers.
>> The peak is about $n/k + k$, which is smallest when $k = \sqrt{n}$.

## 4
```python
import torch
from torch.utils.checkpoint import checkpoint

class Block(torch.nn.Module): ...
class Net(torch.nn.Module):
    def __init__(self, blocks):
        super().__init__(); self.blocks = torch.nn.ModuleList(blocks)
    def forward(self, x):
        for blk in self.blocks:
            x = checkpoint(blk, x, use_reentrant=False)   # keeps blk's input only; recomputes inside on backward
        return x

# In Hugging Face Transformers:
# model.gradient_checkpointing_enable()
```

**Practical points.**

- **Granularity.** Checkpointing each transformer block is the usual choice. Finer checkpointing saves more memory but wastes less compute only if you pick well.
- **Selective recomputation.** Korthikanti and colleagues (2022) noticed that the attention score tables take a lot of memory but are cheap to recompute, and recompute only those. Combined with sequence parallelism, they report about five times less activation memory and over 90% less recomputation time ([[flash-attention]]).
- **Randomness.** Layers such as dropout must use the same random numbers in recomputation. PyTorch's checkpoint saves and restores the random state by default.
- **Compatibility.** With `use_reentrant=False`, checkpointing works better with other features. Check for the warning "none of the inputs have requires_grad".
- **Batch norm** layers that update running statistics can be updated twice, giving slightly different statistics.
- **Speed check.** Measure the actual cost. The overhead is at most about a third of step time, and often less, and you can recover it if the freed memory lets you raise the batch size ([[profiling]]).

**Combined tools.** Use it with [[mixed-precision]], [[fsdp|sharding]], and parameter-efficient methods. It does nothing for weights, gradients or optimiser state, only activations.

?? Why does selective recomputation target the attention score tables?
- They are the smallest tensors.
- *They take a lot of memory but are cheap to recompute.
- They cannot be stored.
- They are the weights.
>> It saves most of the memory for a small fraction of the extra arithmetic.

## 5
**Origins.** Griewank and Walther (2000) gave an optimal schedule for checkpointing in automatic differentiation, known as "revolve", for general computations. Martens and Sutskever (2012) used recomputation to train recurrent networks. Chen and colleagues (2016) brought the square-root scheme to deep learning, and Gruslys and colleagues (2016) applied dynamic programming to recurrent networks ([[bptt]]).

**Smarter choices.** A uniform spacing is optimal only for a chain of equal layers. Real graphs have uneven costs and shapes. Jain and colleagues (2020) formulated the choice as an optimisation problem (Checkmate) and solved it for a given memory budget. Kirisame and colleagues (2020) proposed dynamic tensor rematerialisation, which decides on the fly. PyTorch 2's compiler can pick what to save and what to recompute across the whole graph ([[computation-graph]], [[compile-models]]).

**Beyond recomputing.** Reversible layers rebuild a layer's input from its output, so nothing is stored (Gomez and colleagues, 2017). Offloading activations to CPU memory is another option, trading transfer time.

**Why it matters now.** Long contexts make activation memory the main limit on training, so recomputation is standard practice for long-context runs ([[long-context]]).

Open: automatic choice of the best mix of recomputation, offloading, sharding and kernel fusion for any model on any hardware, and ways to cut the compute overhead further.

?? What do reversible layers do?
- Make training run backwards in time.
- *Allow the inputs of a layer to be rebuilt from its outputs, so activations need not be stored.
- Add extra weights.
- Remove the loss.
>> The backward pass reconstructs what it needs instead of reading it from memory.

@@ fsdp
say: FSDP and ZeRO split the weights, gradients and optimiser state across many GPUs, so that each GPU keeps only its own slice instead of a full copy.
mixup: This is not the same as splitting the model into pieces that each run a different part of the network. Each GPU still runs the whole network on its own share of the data. The state is sharded, and each layer's weights are briefly gathered from the other GPUs just in time, then dropped.
real: In February 2020 Microsoft announced Turing-NLG, a 17-billion-parameter language model, then the largest published, trained with ZeRO, a technique that removed the duplication of weights, gradients and optimiser state across GPUs. The ZeRO paper (Rajbhandari and colleagues, 2020) described the method, and PyTorch's version, Fully Sharded Data Parallel (FSDP), grew from the same idea.

## 1
Imagine eight friends each want to follow the same enormous cookbook. In the usual way, every friend buys a full copy of the book. The kitchen shelves are crammed with eight identical books, and the book is so heavy that no friend can even carry one.

A smarter plan: each friend keeps just one eighth of the pages. When someone needs page 400, the friend who owns it reads it out, and everybody copies what they need for the next few minutes, then forgets it. Every shelf now holds one eighth of a book.

That is **sharding**. In training, the "book" is the model's weights, plus the extra numbers kept for learning. **FSDP** and **ZeRO** split them across GPUs so each keeps only its share, and borrows the rest only when it is needed.

?? What does sharding save?
- Time reading the data.
- *Memory on every GPU, since each holds only a slice of the model state.
- The training data.
- Electricity at the wall.
>> Instead of eight full copies, there is one copy spread across eight GPUs.

## 2
In plain [[data-parallel|data parallel]] training, every GPU holds a **full copy** of the weights, the gradients and the optimiser state, and processes a different slice of the data. Gradients are averaged across GPUs each step. It is simple, but wasteful: eight GPUs hold eight identical copies of the model state.

**ZeRO** (Zero Redundancy Optimizer) and **FSDP** (Fully Sharded Data Parallel) remove the duplication in stages.

- **Stage 1**: shard the optimiser state, the biggest part (Adam's extra numbers).
- **Stage 2**: also shard the gradients.
- **Stage 3** (full FSDP): also shard the weights.

**How stage 3 runs a layer.**

1. **All-gather** the layer's weights from all GPUs, so each has the full layer briefly.
2. Run the layer forward on the local data, then free the gathered weights.
3. In the backward pass, gather again, compute the gradients, then **reduce-scatter** them, so each GPU gets only the averaged gradient for the slice it owns.
4. Each GPU updates only its slice with its slice of the optimiser state.

**What you pay.** More communication: about 1.5 times that of plain data parallelism. Good networks and overlapping the transfers with computation hide most of it ([[interconnects]]).

**What it is not.** It is not [[model-parallel|model parallelism]], which splits the layers or matrices so that different GPUs compute different parts of the same example. FSDP keeps the same arithmetic as ordinary data parallelism, so it is simpler to adopt.

**How to think about it.** The memory a model needs is dominated by state ([[activation-memory]]). Sharding makes memory per GPU fall as you add GPUs, so adding GPUs lets you train bigger models, not just faster.

?? How is FSDP different from model parallelism?
- It is exactly the same.
- *Each GPU still runs the whole network on its own data; only the stored state is split and gathered when needed.
- It uses no GPUs.
- It splits the training data into layers.
>> FSDP is data parallelism with sharded state, not a split of the computation.

## 3
**The ZeRO paper's example.** A 7.5-billion-parameter model, 64 GPUs, mixed-precision Adam at 16 bytes per parameter ($\Psi = 7.5 \times 10^9$).

| Method | Per-GPU memory for model state |
|---|---|
| Plain data parallel: $16\Psi$ | 120 GB |
| Stage 1 (shard optimiser, 12 of the 16 bytes): $4\Psi + 12\Psi/64$ | 31.4 GB |
| Stage 2 (also gradients): $2\Psi + 14\Psi/64$ | 16.6 GB |
| Stage 3 (also weights): $16\Psi/64$ | 1.9 GB |

Check stage 1: $4 \times 7.5 = 30$ GB for weights and gradients, plus $12 \times 7.5 / 64 = 1.4$ GB. ✓ Stage 3: $120 / 64 = 1.9$ GB. ✓ With 64 GPUs, the per-GPU state falls by 64 times, leaving the rest of memory for activations.

**Communication.** In plain data parallelism, one all-reduce of the gradients costs about $2\Psi$ numbers of traffic per GPU per step. Stage 3 does two all-gathers (forward and backward) of $\Psi$ each and one reduce-scatter of $\Psi$: $3\Psi$, which is 1.5 times more. Stages 1 and 2 cost the same as plain data parallelism.

**Rule of thumb.** If the model state fits on one GPU with room for activations, use plain data parallel. If not, use FSDP or ZeRO-3. If even that is too slow because of the network, combine sharding inside a machine with plain replication between machines.

?? In the example, how much model-state memory does each of 64 GPUs need with stage 3?
- 120 GB
- 31.4 GB
- *About 1.9 GB
- 0 GB
>> $120\ \text{GB} / 64 \approx 1.9$ GB.

## 4
```python
import torch
from torch.distributed.fsdp import FullyShardedDataParallel as FSDP, MixedPrecision
from torch.distributed.fsdp.wrap import transformer_auto_wrap_policy
from functools import partial

policy = partial(transformer_auto_wrap_policy, transformer_layer_cls={TransformerBlock})
model = FSDP(model,
             auto_wrap_policy=policy,                         # one shard unit per transformer block
             mixed_precision=MixedPrecision(param_dtype=torch.bfloat16, reduce_dtype=torch.float32),
             device_id=torch.cuda.current_device())
opt = torch.optim.AdamW(model.parameters(), lr=3e-4)           # create the optimiser after wrapping
```

Newer PyTorch versions provide `fully_shard`, a per-parameter version ("FSDP2"). DeepSpeed offers ZeRO through a config file: `{"zero_optimization": {"stage": 3}}`.

**Tuning choices.**

| Setting | Effect |
|---|---|
| Wrap granularity | Per block: gather one block at a time, lower peak memory |
| Prefetching | Gather the next layer while the current one computes, hiding communication |
| Sharding strategy | Full shard, shard only gradients and optimiser, or hybrid |
| Hybrid sharding | Shard within a node, replicate across nodes, to keep traffic on fast links |
| CPU offload | Saves GPU memory, but is much slower |
| Checkpoint saving | Sharded checkpoints are fast; a full checkpoint needs a gather |

**Failure modes.**

- **Slow scaling.** If communication is not overlapped with compute, GPUs idle; use the profiler ([[profiling]]).
- **Memory spikes** from gathering a huge layer, such as the embedding table, at once.
- **Save and load** mistakes: loading a sharded checkpoint on a different number of GPUs requires resharding ([[checkpoints]]).
- **Mixing with other parallelism** (tensor, pipeline) needs care ([[model-parallel]], [[pipeline-parallel]]).

?? Why might you choose hybrid sharding on a large cluster?
- To use fewer GPUs.
- *To keep the heavy gather traffic within a machine, on fast links, and only average gradients across machines.
- To remove the optimiser.
- To avoid training.
>> Fast links inside a node make sharding cheap there, while slower links between nodes carry less traffic.

## 5
**Origins.** Rajbhandari, Rasley, Ruwase and He (2020) introduced ZeRO, and reported that it could train models of up to about 13 billion parameters with plain data parallelism, and, combined with model parallelism, models of over 100 billion. Ren and colleagues (2021) added offloading to CPU memory (ZeRO-Offload), and Rajbhandari and colleagues (2021) extended it to disk (ZeRO-Infinity). Facebook's FairScale and then PyTorch built FSDP, described by Zhao and colleagues (2023), and the open-source community used it to train and fine-tune a large share of today's open models. Xu and colleagues (2020) developed a similar automatic sharding scheme for TPUs.

**Cutting the communication.** The ZeRO++ work (Wang and colleagues, 2023) reduced communication volume by about four times, by quantising the gathered weights and gradients and keeping a second copy within each node. Hybrid and hierarchical sharding follow the same idea ([[interconnects]]).

**Role in the larger picture.** Frontier training combines sharding with tensor, pipeline, sequence and expert parallelism, giving "3D" or "4D" layouts ([[model-parallel]], [[expert-parallel]], [[context-parallel]]). Choosing the layout is a hard search problem, and tools to choose it automatically are an active area.

**Fault tolerance.** With thousands of GPUs, failures are routine. Sharded checkpoints and elastic restarts matter as much as raw speed ([[checkpoints]]).

Open: how best to combine sharding with other kinds of parallelism, how to keep it efficient on slower networks, and how to automate the layout for new architectures.

?? What did ZeRO show in 2020?
- That data parallelism cannot work for big models.
- *That removing redundant copies of state across GPUs lets much larger models fit, with the arithmetic unchanged.
- That GPUs are not needed.
- That models should be smaller.
>> Sharding removes the memory wasted on duplicate copies.

@@ interconnects
say: Inside a server, NVLink lets GPUs talk to each other very fast, and between servers, InfiniBand or fast Ethernet do the same, and these links often decide how well training scales.
mixup: Adding more GPUs does not make training proportionally faster. If the links between them are too slow, the GPUs spend their time waiting to exchange gradients, and the extra chips sit idle. A cluster is only as good as its network.
real: In 2024 Meta described two clusters it built for AI training, each with 24,576 NVIDIA H100 GPUs, one using an InfiniBand network and the other using Ethernet with RDMA, a way of copying memory directly between machines. It built both so it could compare the two types of network for large-scale training.

## 1
Imagine a team of builders putting up a house, each working on a different wall. After every hour they must stop and tell each other exactly what changed, so every wall still fits the plan. If they can shout across the room, the meeting takes a minute and they get back to work. If they must send letters by post, they spend more time waiting than building.

GPUs training one model are those builders. After every step, they must share what they learned (the **gradients**). A **link** is how they talk. Between two GPUs inside one machine, the link is a very wide, very fast road called **NVLink**. Between machines, it is a fast network such as **InfiniBand**.

The faster the talking, the less time the builders spend waiting, and the more of their expensive time goes into building.

?? Why does link speed matter in training with many GPUs?
- It changes the answers.
- *GPUs must exchange gradients every step, and slow links leave them idle.
- It affects the screen colour.
- It decides the data's label.
>> Waiting for communication is wasted GPU time.

## 2
Training on many GPUs ([[data-parallel]]) needs constant communication, so the physical links set the pace. There are layers of them, each slower than the one inside it.

| Link | Where | Rough speed per GPU |
|---|---|---|
| On-chip and memory ([[hbm]]) | Inside one GPU | about 3 TB/s |
| **NVLink** with **NVSwitch** | Between GPUs in a server (or rack) | up to 900 GB/s (H100), 1.8 TB/s (Blackwell) |
| **PCIe** | GPU to CPU and the network card | about 64 GB/s each way (PCIe 5) |
| **InfiniBand** or fast Ethernet | Between servers | about 50 GB/s per 400 Gb/s port |

**The collective operations.** GPUs mostly perform a few group operations:

- **all-reduce**: add up every GPU's gradients and give everyone the sum;
- **all-gather**: collect the pieces from everyone so all have the whole thing ([[fsdp]]);
- **reduce-scatter**: add up and give each GPU only its piece;
- **all-to-all**: every GPU sends a different message to every other, used by mixture-of-experts models ([[moe]], [[expert-parallel]]).

NVIDIA's NCCL library implements them and picks routes to suit the wiring.

**How clusters are wired.** Usually 8 GPUs per server sit on an NVLink switch. Servers connect through a "fat tree" or rail-optimised network, with enough switches that any pair can talk at full speed. Blackwell racks (the GB200 NVL72 design) put 72 GPUs in one NVLink domain.

**How to think about it.** Every extra layer of hardware is a step down in speed, and software tries to keep the heaviest traffic on the fastest link. Network engineering is a large part of making [[clusters|GPU clusters]] work. These are specialised cousins of the [[networks|ordinary networks]] that carry the internet, built for far higher speeds and much lower delay.

?? Which link is typically the fastest for GPU-to-GPU traffic?
- Ordinary home Wi-Fi.
- *NVLink inside a server or rack.
- A USB cable.
- A phone line.
>> It offers hundreds of gigabytes per second per GPU.

## 3
**How long does sharing gradients take?** A 7-billion-parameter model has gradients of 14 GB at 16 bits. In a **ring all-reduce** with $N$ GPUs, each GPU sends and receives about $2 \times (N-1)/N$ times the data size.

- With $N = 8$ GPUs: $2 \times 7/8 \times 14 = 24.5$ GB per GPU.
- Over NVLink at about 450 GB/s in each direction (900 GB/s total): $24.5 / 450 \approx 0.054$ s, about 54 ms.
- Over a single InfiniBand port at 50 GB/s: $24.5 / 50 \approx 0.49$ s, nearly half a second.

(Simplified: real systems use hierarchical methods and overlap the transfer with computation.)

**What that does to speed.** If a training step's computation takes 0.5 s and communication takes 0.49 s and cannot be hidden, a step takes about 1 s, and the GPUs are busy half the time. If communication is hidden behind computation, the step takes about 0.5 s. Good training code starts sending gradients for early layers while later layers are still computing.

**Why bandwidth per GPU matters more than the total.** Each GPU must move about twice its gradient size in every all-reduce regardless of $N$: the volume per GPU barely grows with more GPUs, but the number of hops, and the chance of a slow link or a failure, does.

?? In the ring all-reduce example, why does the 7B model's gradient exchange over NVLink take about 54 ms?
- Because NVLink has no bandwidth.
- *Each GPU must move about 24.5 GB, and at about 450 GB/s in each direction that takes roughly 0.054 s.
- Because 14 GB is tiny.
- Because the gradients are compressed to nothing.
>> 24.5 GB divided by 450 GB/s is about 0.054 s.

## 4
```python
import torch, torch.distributed as dist
dist.init_process_group("nccl")                    # NCCL: NVIDIA's collective library
x = torch.ones(1024, 1024, device="cuda")
dist.all_reduce(x, op=dist.ReduceOp.SUM)           # every rank now holds the sum over all ranks
# launch: torchrun --nproc_per_node=8 script.py
```

**Measuring.** Use `nccl-tests` (the `all_reduce_perf` program) to measure the real bandwidth for each message size. Compare "bus bandwidth" with the link's rating. Results far below it point to mis-wired cables, wrong settings, or congestion.

**Design choices.**

| Choice | Notes |
|---|---|
| InfiniBand | Low delay, mature, strong collective support, usually costlier |
| Ethernet with RoCE | Cheaper and familiar; needs careful congestion control |
| Topology | Fat tree, or "rail-optimised" so that GPU $k$ of every server shares one switch |
| In-network reduction | Switches can add gradients on the way (NVIDIA SHARP) |
| Ratio of GPUs to network ports | One 400 Gb/s port per GPU is common in training clusters |

**Tricks in software.**

- **Overlap** communication with computation.
- **Bucket** small gradients into larger messages to use bandwidth well.
- **Compress** gradients to 8 bits or lower for slow links, accepting some error.
- **Hierarchical collectives**: reduce inside a server first over NVLink, then across servers.
- **Place** chatty jobs, such as tensor parallelism, inside one NVLink domain ([[model-parallel]]).

**Failure modes.** One slow or flaky link slows the whole job, because every step waits for the slowest GPU. Teams monitor for "stragglers", and reroute or replace parts ([[checkpoints]], [[mfu]]).

?? Why is one slow link a problem for a whole training job?
- It affects only its own GPU.
- *Every step waits for the slowest participant, so one slow link slows everyone.
- It deletes data.
- It makes the job restart from scratch every time.
>> Collective operations finish only when all GPUs are done.

## 5
**Where the speed comes from.** NVLink arrived with NVIDIA's Pascal generation in 2016 and has grown with each generation; each step let larger groups of GPUs behave almost like one device. Efficient collective algorithms matter as much as hardware: the ring all-reduce is bandwidth-optimal (Patarasuk and Yuan, 2009) and was popularised for deep learning by Baidu in 2017 and by Horovod.

**Optical switching.** Jouppi and colleagues (2023) described Google's TPU v4 supercomputer, which connects thousands of chips through optical circuit switches that can be reconfigured to route around failures and to change the shape of the network for different jobs. Light is increasingly seen as the way to keep up with growing demand, with "co-packaged optics" putting lasers beside the switch chips to save power.

**Open standards.** The Ultra Ethernet Consortium, formed in 2023, is building an Ethernet-based standard for AI and high-performance computing, and the UALink group is developing an open way to link accelerators from several companies, as alternatives to proprietary links.

**Scale.** The biggest clusters now count tens of thousands to hundreds of thousands of GPUs. Spreading them over several buildings brings new limits: delay, power, and the cost of moving gradients between sites ([[datacentres]], [[compute]]). Methods that communicate less, such as local updates with occasional averaging, are being studied.

Open: how to build networks that scale to millions of accelerators within the limits of power and cost, and algorithms that tolerate slower links without losing quality.

?? Why were optical circuit switches used in Google's TPU v4 supercomputer?
- To play music.
- *They can be reconfigured to route around failures and to reshape connections for different jobs.
- They replace the chips.
- They make memory larger.
>> Reconfigurable optical links give flexibility and resilience at large scale.

@@ ai-chips
say: AI chips such as Google's TPUs are built around one job, the matrix arithmetic of neural networks, and gain speed and efficiency by giving up the flexibility of a general processor.
mixup: An AI chip is not simply a faster computer. It is faster at one kind of arithmetic and may be poor at everything else. And the chip alone is not the product: the software that lets researchers use it is just as important, which is why NVIDIA's lead has been hard to challenge.
real: In 2017 Google engineers (Jouppi and colleagues) described the first Tensor Processing Unit, which had been running in Google's data centres since 2015. They reported that on the neural-network workloads Google actually ran, it was about 15 to 30 times faster than contemporary CPUs and GPUs, and 30 to 80 times better in operations per watt. Its core was a 256 by 256 grid of 8-bit multiply-and-add units.

## 1
Think of the difference between a Swiss Army knife and a bread knife. The Swiss Army knife can do almost anything, a little. The bread knife does only one thing, but it slices bread far better and with less effort.

A normal computer processor (CPU) is the Swiss Army knife. A graphics chip (GPU) is a tool with thousands of small blades, fine for many jobs that can be done in parallel. An **AI chip** is the bread knife. Neural networks spend nearly all their time on one thing, multiplying big grids of numbers and adding the results. A chip built only for that can leave out everything else, and use the saved space and power for more multiply-and-add units.

Google's **TPU** is the best-known example. Amazon, Microsoft, Meta and many start-ups now build their own.

?? What makes an AI chip fast at neural networks?
- It runs any program equally well.
- *It is built around the matrix arithmetic that networks spend nearly all their time on.
- It has a bigger screen.
- It stores more photos.
>> Specialising for one operation lets it drop other features and do much more of that operation.

## 2
An **AI accelerator** is a chip designed for the arithmetic of [[network|neural networks]]: mostly large matrix multiplications, done on low-precision numbers.

**What the designs share.**

- **Matrix units**: big blocks of multiply-and-add circuits. NVIDIA calls them tensor cores; Google's TPU uses a **systolic array**, a grid in which numbers pass from cell to cell like a bucket chain, so each fetched number is used many times.
- **Low-precision numbers**: 16-bit, 8-bit and even 4-bit arithmetic, which is smaller, faster and cheaper than 32-bit ([[mixed-precision]], [[floating-point]]).
- **Fast, close memory**: high-bandwidth memory beside the chip, and sometimes lots of on-chip memory ([[hbm]]).
- **Fast links** between chips, since models run on thousands at once ([[interconnects]]).
- **A compiler** that turns a model into instructions for the chip ([[compile-models]]).

**The field.**

- **NVIDIA GPUs**: the general market leader, with the CUDA software ecosystem ([[cuda]]).
- **Google TPUs**: designed for Google's own workloads, and available on its cloud.
- **Amazon Trainium and Inferentia**, **Microsoft Maia**, **Meta MTIA**: in-house chips for each company's cloud or services.
- **AMD Instinct GPUs**, **Intel Gaudi**, and chips from Huawei and others.
- **Start-ups**: Cerebras (a whole wafer as one chip), Groq, Graphcore, and more.

**Why not use GPUs for everything?** Specialised chips can be cheaper to run per unit of work, and companies that run huge services save money by making their own. The trade-off is flexibility: when models change, a chip fixed to one pattern may fit less well.

**How to think about it.** Ask what limits the work: arithmetic, memory, or communication. A good accelerator balances all three for the workloads it targets. Designing and manufacturing one is a multi-year, multi-billion project ([[chip-design]]).

?? What is a systolic array?
- A type of screen.
- *A grid of multiply-and-add cells through which numbers flow rhythmically, so each number fetched is reused many times.
- A kind of battery.
- A programming language.
>> Passing data between neighbouring cells avoids repeated trips to memory.

## 3
**A systolic array by hand.** A tiny grid holds a weight matrix fixed, one weight per cell:

$$W = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad x = \begin{pmatrix} 5 \\ 6 \end{pmatrix}$$

The input $x$ flows through the grid, and each cell multiplies the passing value by its weight and adds the result to a running total passed along.

- Output 1: $1 \times 5 + 2 \times 6 = 17$.
- Output 2: $3 \times 5 + 4 \times 6 = 39$.

Each weight was loaded into its cell once, and each input value was fetched once, yet each took part in two multiplications. In the TPU's $256 \times 256$ array, each fetched value is reused 256 times.

**How fast is the TPU's grid?** There are $256 \times 256 = 65{,}536$ cells. Each does one multiply and one add (2 operations) per clock cycle, and the first TPU's clock ran at 700 MHz:

$$65{,}536 \times 2 \times 0.7 \times 10^{9} \approx 9.2 \times 10^{13}\ \text{operations per second} = 92\ \text{trillion}.$$

That matches the 92 trillion 8-bit operations per second Google reported.

**Why low precision saves energy.** Horowitz (2014) estimated, for a 45-nanometre chip, about 0.03 picojoules for an 8-bit integer add, 3.7 pJ for a 32-bit floating-point multiply, and about 640 pJ to fetch a 32-bit number from off-chip memory. Fetching costs about 170 times the multiply. So the winning designs make arithmetic small and avoid fetching.

?? In the tiny systolic example, what is output 2?
- 17
- 11
- *39
- 24
>> $3 \times 5 + 4 \times 6 = 15 + 24 = 39$.

## 4
**Chips compared (qualitatively).**

| Chip | Strength | Software route |
|---|---|---|
| NVIDIA GPU | Flexible, huge ecosystem | CUDA, PyTorch, Triton |
| Google TPU | Large, efficient training pods; optical links | JAX or PyTorch via XLA |
| AWS Trainium / Inferentia | Lower cost on AWS | Neuron SDK, PyTorch |
| AMD Instinct | Large memory, rising software support | ROCm, PyTorch |
| Cerebras | Whole-wafer chip with a huge amount of on-chip memory; very fast generation | Own compiler |
| Groq | Weights held in on-chip memory, very low delay | Own compiler |

Cerebras's WSE-3 (2024) puts about 4 trillion transistors, 900,000 cores and 44 GB of on-chip memory on a single wafer.

**Using one.** For TPUs from Python:

```python
import jax, jax.numpy as jnp
print(jax.devices())                          # e.g. [TpuDevice(id=0), ...]
@jax.jit                                      # compiled by XLA for the chip
def layer(x, w): return jax.nn.relu(x @ w)
y = layer(jnp.ones((128, 512)), jnp.ones((512, 512)))
```

**Choosing in practice.**

- **Software support first.** Does your framework, your kernels (such as FlashAttention) and your favourite libraries run on it?
- **Measure real work**, not peak figures. Use throughput per dollar and per watt on your own model ([[mfu]], [[cost]]).
- **Memory and links** often matter more than arithmetic ([[gpu-sizing]]).
- **Inference and training differ.** Chips for serving prefer low delay and low cost per token; chips for training prefer big memory and fast links ([[inference]]).
- **Portability.** Code tuned for one chip may not move easily; compilers aim to fix that.

?? Why should you compare AI chips on your own model rather than on peak arithmetic numbers?
- Peak figures are always exact.
- *Real speed depends on memory, links and software, so the peak number may never be reached on your workload.
- Peak numbers apply only to games.
- Models do not use arithmetic.
>> Utilisation of the peak depends on the whole system.

## 5
**Origins.** Systolic arrays came from H. T. Kung and Charles Leiserson in the late 1970s. Google's first TPU (Jouppi and colleagues, 2017) was built for inference, and later versions added training, high-bandwidth memory and pods of thousands of chips (Jouppi and colleagues, 2020 and 2023). Chen and colleagues (2014) built the DianNao family of accelerators, and Sze and colleagues (2017) surveyed the design of efficient neural-network hardware.

**The hardware lottery.** Hooker (2021) argued that research ideas succeed partly because they happen to suit available hardware: matrix-heavy ideas such as transformers won because chips were built for matrices, and ideas needing other kinds of computation may have been starved. Specialised chips could deepen that effect.

**Where the competition is going.**

- **Inference chips.** Serving models cheaply is a huge, growing cost, so chips tuned for generating tokens, with large memory and low delay, are multiplying.
- **In-house chips** from cloud and internet companies, to cut costs and reduce reliance on one supplier.
- **Wafer-scale and on-chip-memory designs**, which trade capacity for speed.
- **Lower precision**, with 4-bit formats becoming usable for training and serving ([[quantisation]]).
- **Policy.** Access to advanced chips and the factories that make them is now a matter of national strategy and export controls ([[compute-governance]]).

Open: whether a few general designs will keep their lead, or models will change to suit new hardware, and how to make software portable across very different chips.

?? What did Hooker (2021) mean by "the hardware lottery"?
- Chips are given out by raffle.
- *Research ideas can win mostly because they suit the hardware that happens to exist, not only because they are best.
- GPUs are random.
- Models are chosen by chance.
>> Hardware shapes which algorithms look successful.

@@ compile-models
say: A model compiler reads a trained network as a graph of operations, then fuses and rewrites it into fewer, faster programs for one kind of hardware.
mixup: Compiling a model does not change what it computes, and it is not the same as shrinking it. The answers stay the same, apart from tiny rounding differences. What changes is how the work is arranged on the chip, so less time goes on moving numbers and launching tiny jobs.
real: PyTorch 2.0, released in March 2023, added torch.compile, which captures a model's operations and turns them into fused GPU code with a single line of code. The paper describing it (Ansel and colleagues, 2024) reported average speed-ups of about 2.3 times for inference and 1.4 times for training across more than 180 real models on NVIDIA A100 GPUs.

## 1
Imagine a baker making toast, butter and jam, one slice at a time. The slow way: toast one slice, carry it to the counter, put it down. Pick it up, butter it, put it down. Pick it up again, add jam, put it down. Most of the time goes on carrying and putting down.

A smart baker looks at the recipe first and rearranges: toast, butter and jam in one go, without putting the slice down in between. Same toast, a fraction of the time.

A **model compiler** is that smart baker. It reads the whole recipe of a network, which is a long list of small operations, and joins them into bigger steps so the numbers are carried to and from memory far fewer times. The model is the same. The route through the chip is better.

?? What does a model compiler change?
- What the model knows.
- *How the operations are grouped and run on the chip, not what they compute.
- The training data.
- The model's name.
>> The results stay the same, but fewer, bigger, better-arranged steps run faster.

## 2
A **model compiler** takes a model, written in a framework such as PyTorch or exported in a standard format ([[model-formats]], [[frameworks]]), and produces faster code for a target chip.

**What it does.**

1. **Capture** the model as a [[computation-graph|graph]] of operations.
2. **Optimise** the graph:
   - **fuse** operations that can share one trip through memory, such as multiply, add and ReLU;
   - **fold constants** and remove work that does nothing;
   - **choose layouts** for the data that the chip prefers;
   - **pick the best kernel** for each operation, sometimes by trying several.
3. **Generate code**, often kernels for the chip ([[cuda]]), and run it.

**Why it helps.** Most small operations are limited by moving numbers, not by arithmetic ([[hbm]]). Fusing three steps into one reads the input once and writes the output once, instead of three times each. It also cuts the cost of launching many tiny jobs.

**Where you meet it.**

- `torch.compile` in PyTorch; `jax.jit`, which uses the XLA compiler.
- NVIDIA TensorRT and ONNX Runtime for serving.
- Apache TVM and MLIR-based tools for many chips.
- Mobile and browser runtimes ([[edge]]).

**What it is not.** It is not [[compression|pruning or quantisation]], which change the model. It is also not training: compilers work on a fixed network, though they can compile the training step too.

**How to think about it.** The framework is a convenient way to say *what* to compute. The compiler decides *how*. As chips diversify ([[ai-chips]]), compilers decide whether new hardware is usable at all.

?? Why does fusing operations make a model faster?
- It adds more neurons.
- *Intermediate results are not written to and read from memory between steps, which saves time spent moving data.
- It uses less electricity by switching off the GPU.
- It reduces the accuracy.
>> Memory traffic, not arithmetic, is often the limit for small operations.

## 3
**Counting the memory traffic.** Compute $y = \mathrm{ReLU}(a \cdot x + b)$ for a vector $x$ of $n = 10^8$ numbers (32-bit, so 400 MB), where $a$ and $b$ are single numbers.

**Unfused**, three separate kernels:

| Kernel | Reads | Writes |
|---|---|---|
| multiply: $t_1 = a x$ | 400 MB | 400 MB |
| add: $t_2 = t_1 + b$ | 400 MB | 400 MB |
| ReLU: $y = \max(0, t_2)$ | 400 MB | 400 MB |

Total traffic: $6 \times 400 = 2{,}400$ MB $= 2.4$ GB. At 3.35 TB/s: $2.4 / 3350 \approx 0.72$ ms.

**Fused**, one kernel: read $x$ once (400 MB), write $y$ once (400 MB) = 0.8 GB. At 3.35 TB/s: about 0.24 ms. Three times faster, and the arithmetic is identical.

**Launch overhead.** Each kernel launch costs a few microseconds of waiting. A model with 2,000 tiny kernels might lose several milliseconds per pass just launching. Compilers fuse them, and tools like CUDA graphs record the whole sequence and replay it with one launch.

**Cost of compiling.** The compile itself may take seconds to minutes. If a model compiles in 40 s and each batch gets 20 ms faster, the break-even is after $40 / 0.02 = 2{,}000$ batches. For short jobs, it may not pay off.

?? If unfused traffic is 2.4 GB and fused traffic is 0.8 GB, how many times less memory traffic does fusion give?
- 1.5
- 2
- *3
- 6
>> 2.4 divided by 0.8 is 3.

## 4
```python
import torch
model = MyModel().cuda().eval()
fast = torch.compile(model)                       # default mode
fast_max = torch.compile(model, mode="max-autotune")           # slower to compile, tries more kernel options
fast_cg = torch.compile(model, mode="reduce-overhead")         # uses CUDA graphs to cut launch cost

with torch.no_grad():
    for _ in range(3): fast(x)                    # first calls compile; warm up before timing
    torch.cuda.synchronize()
    # time here ...
```

**The PyTorch 2 pipeline.** TorchDynamo captures Python code into graphs, AOTAutograd traces the backward pass too, and TorchInductor generates code, mostly Triton kernels for GPUs and C++ for CPUs.

**The common tools.**

| Tool | Strength |
|---|---|
| `torch.compile` / Inductor | Easy, works on training and inference |
| XLA (JAX, TensorFlow, TPUs) | Whole-program optimisation, many chips |
| TensorRT | Highly tuned NVIDIA inference |
| ONNX Runtime | Portable serving across hardware |
| Apache TVM | Searches for good kernels for many chips (Chen and colleagues, 2018) |
| MLIR | Shared compiler building blocks (Lattner and colleagues, 2021) |

**Problems you will hit.**

- **Graph breaks.** Python control flow that depends on tensor values, printing, or unsupported calls splits the graph; each break loses fusion. Use `torch._dynamo.explain(model)(x)` to see them.
- **Recompilation.** A new input shape may trigger a new compile; mark dimensions as dynamic or pad to fixed sizes.
- **Numerical differences.** Fusion changes the order of operations, so small rounding changes appear. Compare outputs with a tolerance, such as `rtol=1e-3`.
- **Debugging.** Errors point into generated code. Turn compile off to confirm that the bug is not yours, and use `TORCH_LOGS` to inspect the graph.
- **Startup time.** Cache compiled artefacts between runs.

?? Why might `torch.compile` not speed up a short job?
- It deletes the data.
- *Compiling takes time up front, which a short job may not recover.
- It only works on CPUs.
- It lowers accuracy.
>> The compile cost must be paid back by the faster steps.

## 5
**Lineage.** Halide (Ragan-Kelley and colleagues, 2013) separated *what* an image-processing pipeline computes from *how* it is scheduled, an idea carried into TVM (Chen and colleagues, 2018), which searches automatically for fast schedules with a learned cost model. Google's XLA, begun for TensorFlow and then used by JAX, compiles whole programs, especially for TPUs. MLIR (Lattner and colleagues, 2021) created a common infrastructure for many levels of representation. Ansel and colleagues (2024) showed in PyTorch 2 that a compiler could work on ordinary, dynamic Python code.

**Where the speed-ups come from.** Beyond fusion, the biggest gains come from rewriting algorithms, as in FlashAttention (Dao and colleagues, 2022), which a compiler did not discover by itself ([[flash-attention]]). Research aims to have compilers find such transformations automatically.

**Compilers meet language models.** Models are now used to write and tune kernels. Benchmarks such as KernelBench (Ouyang and colleagues, 2025) test whether they can produce correct, faster code, and results so far show promise with feedback from running the code but many failures without it ([[cuda]]).

**Why it matters for the hardware market.** A new chip is only useful if models can run on it. Good compilers lower the cost of switching from one vendor to another ([[ai-chips]]). They also let researchers write simple code and still get speed, which is a large part of why PyTorch's approach won.

Open: compilers that handle dynamic shapes and control flow without breaking, find algorithmic changes and not just local rewrites, and make results portable and reproducible across chips.

?? What was Halide's key idea, carried into TVM?
- Make images smaller.
- *Separate what is computed from how it is scheduled, so the schedule can be tuned or searched without changing the result.
- Remove all loops.
- Use only integers.
>> The separation lets a compiler try many schedules for the same computation.

@@ compression
say: Pruning removes weights a trained network barely uses, and together with quantisation and distillation it makes models smaller and faster, often with little loss in accuracy.
mixup: A compressed model is not just a smaller copy that is equally good everywhere. Average accuracy may hardly change, while rare or unusual cases get worse, and removing weights does not always make a model faster unless the hardware can skip the zeros.
real: In 2016 Song Han, Huizi Mao and William Dally presented "Deep Compression", which combined pruning, quantisation and compact coding. They shrank the image network AlexNet from 240 MB to 6.9 MB, about 35 times smaller, and VGG-16 from 552 MB to 11.3 MB, about 49 times smaller, with no loss of accuracy on ImageNet. The paper won a best-paper award at ICLR 2016.

## 1
Think of packing for a flight with a strict weight limit. You lay everything out and ask of each item: will I really use this? The fifth pair of socks stays at home. The big shampoo bottle is swapped for a travel-size one. Two heavy jackets become one light one. The trip works just as well, and the bag is a fraction of the weight.

A trained neural network can be packed the same way.

- **Pruning**: find the connections the network barely uses, and remove them.
- **Quantising**: store each number with fewer digits.
- **Distilling**: train a small network to copy the answers of a big one.

The goal is a model small and quick enough for a phone, a watch or a cheaper server, that still does nearly the same job.

?? What is pruning?
- Making the training set larger.
- *Removing weights the trained network barely uses.
- Adding more layers.
- Changing the learning rate.
>> Small or unimportant weights can often be removed with little loss.

## 2
**Compression** makes a trained model smaller or cheaper to run. The main ways:

- **Pruning**: set unimportant [[parameters]] to zero, and skip them.
  - **Unstructured**: any individual weight, usually the smallest in size. Flexible, hard to speed up.
  - **Structured**: whole neurons, channels or attention heads. Easier to turn into real speed.
- **Quantisation**: store weights, and sometimes activations, in 8, 4 or fewer bits instead of 16 or 32 ([[quantisation]]).
- **Distillation**: train a small "student" to imitate a large "teacher" ([[distillation]]).
- **Low-rank factorisation**: replace a big matrix by a product of two thin ones ([[low-rank]]).

**Why it matters.** Memory, speed, energy and cost all scale with size. A model that fits on a phone can work offline and keep data private ([[edge]]). A smaller model serves more users per server ([[cost]]).

**Why it works at all.** Networks are usually over-parameterised. Many weights are near zero or duplicated. Training with a larger network and then removing the excess often works better than training the small network directly.

**What it is not.** It is not a free lunch. Each saving has a cost in accuracy, and the cost is uneven.

**How to think about it.** There are three questions: what is redundant, how to remove it without hurting what matters, and whether the hardware can turn the saved parameters into real speed. Different hardware supports different shapes of sparsity, so the best method depends on where the model will run ([[compile-models]]).

?? Why is structured pruning often easier to speed up than unstructured pruning?
- It removes fewer weights.
- *Removing whole channels or heads leaves smaller dense matrices, which hardware handles well, whereas scattered zeros are hard to skip.
- It needs no training.
- It changes the data.
>> Regular shapes map neatly onto the chip's fast matrix units.

## 3
**Magnitude pruning by hand.** A row of eight weights:

$$[\,0.80,\ -0.05,\ 0.30,\ 0.01,\ -0.60,\ 0.02,\ 0.15,\ -0.04\,]$$

To remove 50%, zero the four with the smallest absolute values: $0.01$, $0.02$, $0.04$, $0.05$. The result:

$$[\,0.80,\ 0,\ 0.30,\ 0,\ -0.60,\ 0,\ 0.15,\ 0\,]$$

The big weights, which do most of the work, remain. After pruning, the network is usually fine-tuned for a short time to recover.

**A pattern hardware can use: 2 out of 4.** NVIDIA's recent GPUs can run at up to twice the matrix speed if, in every group of 4 weights, at most 2 are non-zero. Take the groups of four above:

- $[0.80, -0.05, 0.30, 0.01] \to$ keep the two largest: $[0.80, 0, 0.30, 0]$.
- $[-0.60, 0.02, 0.15, -0.04] \to [-0.60, 0, 0.15, 0]$.

Same result here, and the hardware can exploit it.

**Memory by quantising.** A 7-billion-parameter model:

| Precision | Bytes per weight | Memory |
|---|---|---|
| 16-bit | 2 | 14 GB |
| 8-bit | 1 | 7 GB |
| 4-bit | 0.5 | 3.5 GB |

At 4 bits it fits on a laptop GPU or a phone with enough memory, while at 16 bits it would not. Combining 4-bit weights with 50% pruning could in principle halve the data again, but the hardware must support it.

?? In the 2:4 pattern, how many of every four weights may be non-zero?
- All four.
- *At most two.
- At most one.
- Exactly three.
>> Two out of four gives a regular pattern that supported GPUs can speed up.

## 4
```python
import torch.nn.utils.prune as prune
for m in model.modules():
    if isinstance(m, torch.nn.Linear):
        prune.l1_unstructured(m, name="weight", amount=0.5)      # zero the smallest 50% by magnitude
        prune.remove(m, "weight")                                # make the zeros permanent
# then fine-tune briefly, and check accuracy on held-out data
```

**The usual recipe.** Train, prune a little, fine-tune, and repeat (iterative pruning). Han and colleagues (2015) found this reached far higher sparsity than pruning once.

**Compression methods compared.**

| Method | Typical saving | Needs training? | Hardware benefit |
|---|---|---|---|
| Post-training quantisation to 8-bit | 2 times memory | No | Wide |
| 4-bit weight quantisation (GPTQ, AWQ) | about 4 times | Small calibration set | Common for serving |
| Unstructured pruning | Up to 50% to 90% | Often fine-tuning | Little, unless sparse kernels exist |
| 2:4 structured sparsity | 2 times matrix speed | Fine-tuning | Recent NVIDIA GPUs |
| Distillation | Any size you choose | Yes, a lot | Wide |
| Head or layer removal | Proportional | Fine-tuning | Wide |

For large language models, SparseGPT (Frantar and Alistarh, 2023) pruned models of 175 billion parameters to about 50% sparsity in one pass, without retraining, with small loss in perplexity. Wanda (Sun and colleagues, 2023) does something similar with a simpler rule that multiplies each weight's size by the typical size of its input.

**Checks before shipping.**

- Measure **speed on the real device**, not just the parameter count.
- Test on **slices of data**, including rare cases, not only the average.
- Check **outputs** such as safety behaviour and long-text quality, as well as benchmark scores.

?? Why measure the speed of a pruned model on the real device?
- The parameter count tells you nothing.
- *Zeros only help if the hardware and software can skip them, so fewer parameters does not always mean faster.
- Pruning always makes models slower.
- Devices do not run models.
>> Speed depends on whether the sparsity matches what the hardware supports.

## 5
**Early ideas.** LeCun, Denker and Solla (1990) proposed "Optimal Brain Damage", using second-derivative information to decide which weights to remove. Hinton, Vinyals and Dean (2015) described distillation. Han and colleagues (2015, 2016) revived pruning for modern networks and combined it with quantisation and coding.

**Why small networks hide inside big ones.** Frankle and Carbin (2019) found that large networks contain small sub-networks, "winning tickets", that can be trained on their own, from the original starting values, to match the full network. Whether this holds in the largest models, and how to find such sub-networks cheaply, remains debated.

**Language models.** SparseGPT and Wanda showed that very large models can be pruned heavily after training. Sanh and colleagues (2019) distilled BERT into DistilBERT, which was about 40% smaller and 60% faster while keeping about 97% of its language-understanding performance. Ma and colleagues (2024) described BitNet b1.58, in which each weight takes one of three values ($-1$, $0$, $1$), roughly 1.58 bits, and which was trained that way from the start.

**What is lost.** Hooker and colleagues (2019, 2020) showed that pruning and quantisation can leave overall accuracy almost unchanged while sharply hurting a small set of rare or hard examples, and that these are often the cases that matter for fairness. Evaluation of compressed models must look beyond the average ([[fairness]]).

Open: how far low-bit and sparse models can go while keeping reasoning and rare knowledge, and how to design hardware that benefits from irregular sparsity.

?? What did Hooker and colleagues find about compressed networks?
- They are always worse everywhere.
- *Average accuracy may barely change, while a small set of rare or hard examples gets much worse.
- They never lose accuracy.
- They only fail on images.
>> The damage is concentrated where the model had least data or most difficulty.

@@ profiling
say: Profiling measures where a training run spends its time and memory, so you can fix the real bottleneck instead of guessing.
mixup: A GPU that shows 100% utilisation is not necessarily working hard. The figure only says that some kernel was running during the sample period, even if it used a tiny part of the chip. The honest measure of efficiency is how much of the chip's possible arithmetic you actually use.
real: When Google trained its 540-billion-parameter PaLM model on 6,144 TPU v4 chips, the team (Chowdhery and colleagues, 2022) reported that it reached 46.2% of the chips' peak arithmetic rate, which they presented as high for a model of that size. So even in a carefully tuned run, more than half of the available arithmetic was lost to waiting and overhead, which profiling is meant to find.

## 1
A family drives to the seaside and the trip takes six hours. Everyone complains. Why so slow? You could blame the car, buy a faster one and still be stuck. Or you could look at the log: two hours of traffic, an hour of stopping for lunch, an hour lost to a wrong turn, and only two hours of actual driving at speed.

Now you know where the time went, and you know what to fix. A faster car would have helped almost nothing.

**Profiling** is keeping that log for a computer program. You run it with a stopwatch on every part and ask: where did the time and the memory go? In AI training, the answer is often a surprise. The expensive GPU may be sitting idle, waiting for the next batch of data, while everyone argues about the model.

?? What is the point of profiling?
- To make the program prettier.
- *To find out where time and memory are really spent, so you fix the right thing.
- To check the spelling of the code.
- To delete the slow lines automatically.
>> You cannot reliably guess the bottleneck; measuring shows it.

## 2
**Profiling** measures what a program does with time and memory. For a training job on a [[gpu|GPU]], the usual suspects are:

- **Data loading**: the GPU waits while the CPU reads and prepares the next batch ([[dataloaders]]).
- **Compute**: the arithmetic itself, in kernels ([[cuda]]).
- **Memory movement**: kernels that spend their time reading and writing memory ([[hbm]]).
- **Launch overhead**: many tiny kernels, each with a fixed start-up cost.
- **Communication**: waiting for other GPUs to share gradients ([[interconnects]]).
- **Synchronisation**: the program stopping to wait, for example by printing a value from the GPU.

**Why it matters.** GPUs are expensive, and an idle GPU wastes money. Doubling efficiency halves the bill or doubles the experiments you can run. On large runs, small percentages amount to a great deal.

**The process.**

1. **Measure** a few steps of the [[training-loop]], after warm-up.
2. **Find** the biggest slice of time.
3. **Fix** that one thing.
4. **Measure again.** The next bottleneck is now the biggest.

**Rules.** Profile before optimising. Change one thing at a time. Always compare with the same data and settings.

**How to think about it.** The question is "what fraction of the possible speed am I getting, and what is the biggest thing in the way?" That fraction, for large models, is tracked as [[mfu]]. Working out what the *possible* speed is needs the idea of being compute-bound or memory-bound, which the roofline picture of a chip describes: some jobs are limited by arithmetic, others by memory.

?? What should you do right after fixing the biggest bottleneck?
- Stop, because you are done.
- *Measure again, because a different bottleneck is now the biggest.
- Double the batch size.
- Delete the profiler.
>> Removing one limit exposes the next one.

## 3
**A timeline by hand.** One training step takes 140 ms.

| Phase | Time (ms) | GPU busy? |
|---|---|---|
| Wait for the next batch | 40 | No |
| Forward pass | 30 | Yes |
| Backward pass | 60 | Yes |
| Optimiser step | 10 | Yes |

The GPU is busy for $30 + 60 + 10 = 100$ ms out of 140: about 71%. The biggest slice of waste is the 40 ms of waiting for data. A faster model would not help. Using more data-loading workers and prefetching the next batch while the GPU computes overlaps the 40 ms, and the step drops to about 100 ms, a $140/100 = 1.4$ times speed-up from fixing one thing.

**Compute-bound or memory-bound?** On an H100, with 989 trillion 16-bit operations per second and 3.35 TB/s of memory bandwidth, the break-even is about $989 / 3.35 \approx 295$ operations per byte.

- A $4096 \times 4096$ matrix multiply in 16-bit: $2 \times 4096^3 \approx 1.37 \times 10^{11}$ operations on about $3 \times 4096^2 \times 2 \approx 100$ MB. That is about 1,365 operations per byte: compute-bound. Make the arithmetic faster or use lower precision.
- A ReLU on 16-bit numbers: 1 comparison per 4 bytes moved (2 read, 2 written), $0.25$ operations per byte: memory-bound. Fuse it with its neighbours ([[compile-models]]).

**Timing correctly.** GPU work is asynchronous: the CPU launches a kernel and moves on. Time without synchronising and you measure only the launch. Call `torch.cuda.synchronize()` before reading the clock.

?? In the timeline, what is the most useful fix?
- Making the optimiser faster.
- *Hiding the 40 ms data wait by loading the next batch while the GPU computes.
- Shrinking the model.
- Training for fewer epochs.
>> The GPU is idle for 40 of the 140 ms; overlapping that wait gives the biggest gain.

## 4
```python
import torch
from torch.profiler import profile, schedule, ProfilerActivity, tensorboard_trace_handler

with profile(activities=[ProfilerActivity.CPU, ProfilerActivity.CUDA],
             schedule=schedule(wait=1, warmup=1, active=3, repeat=1),   # skip the noisy first steps
             on_trace_ready=tensorboard_trace_handler("./trace"),
             record_shapes=True, profile_memory=True, with_stack=True) as prof:
    for step, (x, y) in enumerate(loader):
        if step >= 5: break
        loss = loss_fn(model(x.cuda()), y.cuda())
        loss.backward(); opt.step(); opt.zero_grad()
        prof.step()
print(prof.key_averages().table(sort_by="cuda_time_total", row_limit=10))
```

**Tools.**

| Tool | Shows |
|---|---|
| PyTorch Profiler | Operator timings, a timeline you can open in a browser trace viewer, memory |
| NVIDIA Nsight Systems | System-wide timeline: CPU, GPU, copies, communication |
| NVIDIA Nsight Compute | One kernel in detail: memory traffic, occupancy |
| `nvidia-smi`, `nvtop` | Rough utilisation, memory use and power |
| Memory snapshot tool in PyTorch | Which tensors fill memory, and when |

**What to look for in a timeline.**

- **Gaps** between kernels: the GPU is waiting on the CPU or on data.
- **Many tiny kernels**: launch overhead; fuse or use CUDA graphs.
- **Copies between CPU and GPU** in the middle of a step: unnecessary transfers, often from `.item()` or `.cpu()` calls.
- **Long communication blocks** not overlapped with compute: tune bucket sizes or use hybrid sharding ([[fsdp]]).
- **Uneven GPUs**: one slow GPU makes all wait.

**Quick wins.** More `DataLoader` workers, `pin_memory=True`, bigger batches, mixed precision, compile ([[mixed-precision]]), avoiding Python in the inner loop.

**Caution.** Profiling itself slows the program, so use a short window, and watch for results that change between runs.

?? Why does the profiler schedule skip the first step or two?
- They do not matter to anyone.
- *Early steps include one-off set-up costs and warm-up that would distort the picture.
- The profiler cannot read them.
- It saves disk space only.
>> Steady-state steps show the typical cost.

## 5
**The roofline.** Williams, Waterman and Patterson (2009) proposed the roofline model: plot achievable speed against operations per byte, and the chip's two limits, peak arithmetic and memory bandwidth, form a roof. Where a program sits under the roof tells you which limit it hits. It is now standard for analysing AI kernels ([[hbm]]).

**Measuring efficiency at scale.** Model FLOPs utilisation, MFU, proposed in the PaLM paper (Chowdhery and colleagues, 2022), divides the arithmetic a model needs per second by the chip's peak, so that clever tricks like recomputation do not inflate the number ([[mfu]]). Reported MFUs for large runs are often in the range of 30% to 50%.

**Profiling large clusters.** With thousands of GPUs, the problems are rare stragglers, network hiccups and failing hardware, not single kernels. Companies build tools to collect traces from every rank and compare them, such as Meta's open-source Holistic Trace Analysis. The cost of idle time at this scale is measured in millions of dollars ([[clusters]]).

**Profile-guided design.** Several well-known algorithm changes came from profiling. FlashAttention (Dao and colleagues, 2022) was motivated by the observation that attention was limited by traffic to GPU memory, not arithmetic ([[flash-attention]]).

**Automation.** Researchers are exploring tools that read a profile and suggest or apply fixes, including with language models.

Open: low-overhead, always-on profiling for huge jobs, and tools that turn a profile directly into code changes.

?? What does the roofline model show?
- The cost of the building.
- *Whether a program is limited by the chip's arithmetic or its memory bandwidth, given how many operations it does per byte moved.
- Which programming language is fastest.
- How many GPUs to buy.
>> The two limits form a roof, and the program's operations per byte decide which one it hits.

@@ sweeps
say: A hyperparameter sweep trains many versions of a model with different settings, often in parallel, and compares them to choose the best settings.
mixup: A sweep is not training one model many times to get a better model. Each run is an experiment about the settings, and the best score on your validation data is a slightly optimistic estimate, because you picked the winner. Also, a grid is often worse than random settings for the same number of runs.
real: Greg Yang and colleagues (2021) showed that for a suitable way of setting up a network, the best learning rate and other settings found on a small model carry over to a much larger one. By tuning small models and transferring the settings, they trained a 6.7-billion-parameter GPT-3-style model that beat the published one at a cost for tuning of about 7% of the cost of pretraining it.

## 1
You are baking bread for the first time. How hot should the oven be, and for how long? You do not know, so you bake several loaves at once: one at 180 degrees for 30 minutes, one at 200 for 30, one at 200 for 40, and so on. Then you taste them all and write down which settings made the best loaf.

A **sweep** is the same for a network. The settings you choose before training, such as the learning rate, the batch size and how much to shrink the weights, are called **hyperparameters**. You cannot work them out in advance, so you try many combinations, often at the same time on many machines, and compare the results.

The loaves taste different because of the oven, not the dough. In the same way, differences in sweep results come from the settings you changed.

?? What does a sweep compare?
- Different datasets.
- *The results of training runs that differ in their settings.
- Different computers.
- Different programmers.
>> The point is to see how the chosen settings change the outcome.

## 2
A **hyperparameter sweep** runs many training jobs with different settings and compares their results on a validation set ([[hyperparameters]], [[validation-set]]).

**Ways to choose the settings.**

- **Grid search**: every combination of a few values for each setting ([[grid-search]]). Simple, but the number of runs multiplies with each new setting.
- **Random search**: draw settings at random from ranges. Often better for the same cost, because it tries more distinct values of the settings that matter most (Bergstra and Bengio, 2012).
- **Bayesian search**: use the results so far to choose promising new settings ([[bayes-opt]]).
- **Early-stopping methods** (successive halving, Hyperband): start many runs, stop the poor ones early, and give the rest more time.
- **Population-based training**: runs share and mutate their settings during training, like a small evolution ([[genetic]]).

**What you need.** A tracker that logs every run's settings and results, or you cannot compare them ([[experiment-tracking]]). A scheduler to run jobs in parallel on a cluster ([[cluster-schedulers]]).

**Which settings matter most?** Usually the learning rate, by a wide margin, then batch size, warm-up and weight decay ([[learning-rate]], [[lr-schedules]], [[weight-decay]]). Try the learning rate on a log scale: $10^{-5}, 10^{-4}, 10^{-3}$, not $0.001, 0.002, 0.003$.

**What it is not.** It is not a way to improve a bad model idea. If a sweep shows that no setting works, the problem is elsewhere.

**How to think about it.** Training budget is split between searching and the final run. The art is to search cheaply, on small or short runs, and to make the search results carry to the full-size run.

?? Why is the learning rate usually searched on a log scale?
- Because logs are easier to type.
- *Good values span orders of magnitude, so equal steps in the exponent cover the range evenly.
- Because it has to be negative.
- Because logs make training faster.
>> A change from 0.0001 to 0.001 matters as much as 0.001 to 0.01, so ratios matter more than differences.

## 3
**Grid versus random, by hand.** Two settings: learning rate (which matters a lot) and weight decay (which matters little). With 9 runs:

- **Grid** $3 \times 3$: only 3 different learning rates, each tried 3 times with the same three decay values.
- **Random**: 9 draws give 9 different learning rates, as well as 9 different decay values.

If only the learning rate matters, the grid has effectively tried 3 values. Random search has tried 9, so it has a better chance to land near the best. With 12 runs: a grid over 3 learning rates, 2 decays and 2 warm-ups ($3 \times 2 \times 2 = 12$) tries just 3 learning rates; 12 random draws try 12.

**Saving compute with successive halving.** Start 27 configurations. Train all for 1 unit, keep the best 9, train those to 3 units in total, keep the best 3, train those to 9 units.

- Cost: $27 \times 1 + 9 \times 2 + 3 \times 6 = 27 + 18 + 18 = 63$ units.
- Training all 27 for the full 9 units would cost $27 \times 9 = 243$ units.

That is $243 / 63 \approx 3.9$ times cheaper. The risk is that a setting that starts slowly but finishes well gets dropped.

**The winner's curse.** If you try 100 settings and take the best validation score, that score is a little too good, partly by luck. Report the final result on a separate test set ([[test-set]]).

?? In the successive-halving example, about how much cheaper is it than running all 27 configurations in full?
- Twice as cheap.
- *About 3.9 times cheaper.
- The same cost.
- 27 times cheaper.
>> 63 units against 243 units.

## 4
```python
import wandb
sweep_config = {
    "method": "bayes",
    "metric": {"name": "val_loss", "goal": "minimize"},
    "parameters": {
        "lr": {"distribution": "log_uniform_values", "min": 1e-5, "max": 1e-2},
        "weight_decay": {"values": [0.0, 0.01, 0.1]},
        "batch_size": {"values": [32, 64, 128]},
    },
    "early_terminate": {"type": "hyperband", "min_iter": 3},
}
sweep_id = wandb.sweep(sweep_config, project="photo-tagger")
wandb.agent(sweep_id, function=train, count=30)     # run on several machines to go in parallel
```

**Tools.** Weights & Biases Sweeps, Optuna (Akiba and colleagues, 2019), Ray Tune, Google Vizier (Golovin and colleagues, 2017), and the sweep features of cloud platforms.

**Good practice.**

- **Search coarse, then fine.** First wide ranges on short runs; then narrow around the best.
- **Check the edges.** If the best value is at the end of your range, widen the range.
- **Fix the seed or repeat runs.** The difference between two runs of the same settings can be as large as the differences you are trying to measure; run the best few with several seeds.
- **Tune on a small budget that predicts the large one.** Short runs and small models can mislead if settings interact with scale ([[compute-optimal]]).
- **Keep sweeps reproducible.** Log code version, data version and seeds ([[reproducible]]).
- **Mind cost.** A sweep of 100 runs of an hour each on 8 GPUs is 800 GPU-hours.

**Parallel use.** Jobs are independent, so sweeps use clusters well. Leaving each GPU idle between jobs wastes money; queue systems fill the gaps ([[cluster-schedulers]]).

?? Why re-run the best few settings with several random seeds?
- To use more electricity.
- *Run-to-run noise can be as big as the differences between settings, so one lucky run can mislead.
- To change the dataset.
- Seeds are needed to start the computer.
>> Repeating shows whether the winner is really better, or just lucky.

## 5
**Why random beats grid.** Bergstra and Bengio (2012) showed that for most problems only a few hyperparameters matter, and that random search finds good settings in fewer runs than grid search. Li and colleagues (2018) introduced Hyperband, which combines random search with early stopping. Jaderberg and colleagues (2017) introduced population-based training, which tunes settings during training ([[genetic]]).

**Settings that transfer.** The cost of a sweep at scale is enormous, so researchers look for ways to tune small and trust the result at large. Yang and colleagues (2021) proposed the "maximal update parametrisation" (µP), in which the best learning rate and some other settings stay almost fixed as a model grows wider, so they can be found on a small model and reused ("µTransfer"). Everett and colleagues (2024) ran a large empirical study of how the best learning rate scales with width under different parametrisations and optimisers. Wortsman and colleagues (2023) used small-scale models to reproduce and study the instabilities that arise at large scale.

**Scaling laws as sweeps.** The studies behind scaling laws are huge sweeps over model size, data and compute, and they allow predictions of the best size and data for a budget ([[scaling]], [[compute-optimal]]).

**Automation.** Language-model agents are beginning to propose and run experiments, which makes careful tracking and honest reporting of how many settings were tried more important ([[research-agents]]).

Open: settings that transfer across model size, data size and training length for all components, and principled ways to account for the optimism of picking the best of many runs.

?? What does µTransfer let a team do?
- Skip training altogether.
- *Tune settings on a small model and reuse them on a much larger one.
- Change the dataset automatically.
- Avoid using a validation set.
>> Under the right parametrisation, the best settings stay nearly the same as the model grows.

