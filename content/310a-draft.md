@@ determinism
say: To get the same training result twice, you must fix the seeds, choose deterministic GPU operations and pin every software version, because by default a GPU does not repeat itself.
mixup: Setting a random seed is not enough. Even with every seed fixed, a GPU can add the same numbers in a different order from run to run, and that alone changes the answer slightly.
real: Henderson and colleagues (2018) showed that results in deep reinforcement learning varied a great deal between runs that differed only in the random seed, and between different code bases for the same algorithm. Their warning, that a single lucky run proves little, helped push the field to report results over many seeds.

## 1
Picture a thousand helpers adding up a long list of prices. Each helper has a small pocket calculator that keeps only seven digits, so every partial total gets rounded a little. Today the helpers hand in their sub-totals in one order. Tomorrow a different helper finishes first, and the totals are combined in a different order.

Each rounding is tiny. But rounding is not perfectly fair: (big number + small number) − big number can give a different answer from big number − big number + small number. So the grand total changes in the last digits, though nobody made a mistake.

A GPU is those thousand helpers, and thousands more. Which one finishes first changes from run to run. **Reproducible training** means taking away every source of such differences, so that running the same recipe twice gives the same model, digit for digit.

?? Why can the same training recipe give slightly different results on two runs of a GPU?
- The GPU forgets the recipe.
- *Numbers can be added in a different order each time, and rounding makes the order matter.
- The GPU gets tired and makes mistakes.
- Electricity changes the data.
>> Rounding at every step means that adding in a different order gives a slightly different total.

## 2
**Reproducible training** means that, given the same code, data, settings and software, you get exactly the same model weights every time. It is a stricter form of the general idea of [[reproducible]] results, and it takes work on GPUs because they are not deterministic by default ([[gpu]]).

**Where the differences come from.**

- **Chance you chose**: the random starting weights ([[initialisation]]), the order in which examples are shuffled, and which neurons [[dropout]] switches off. A **seed** fixes these.
- **Chance you did not choose**: the order in which a GPU adds numbers, which can depend on timing ([[floating-point]]).
- **Drift in the tools**: a new library version, driver or chip may compute the same thing in a slightly different way.

**Why it matters.** In banks, hospitals and other regulated work, an auditor may ask you to rebuild the exact model that made a decision. Engineers need it too: if a bug appears only in one run, you cannot find it unless you can repeat that run.

**What it is not.** It is not the same as getting the same accuracy to two decimal places. Two runs can have similar accuracy and different weights. And it is not free: deterministic operations are often slower.

**How to think about it.** Treat a training run as a function with hidden inputs. Your job is to find every hidden input and either fix it or record it. Seeds, data order and library versions are easy to record. The hard one is the order of additions inside the hardware. This idea builds on [[reproducible]] and [[gpu]], and ties into [[experiment-tracking]] and [[data-versioning]].

?? Which of these is NOT something a seed controls?
- The random starting weights.
- The shuffling order of the examples.
- *The version of the GPU driver.
- Which neurons dropout switches off.
>> A seed fixes random choices made by the code; software versions must be pinned separately.

## 3
**Why order matters, by hand.** Real GPUs use 32-bit floating point numbers. Near 100,000,000 the gap between neighbouring numbers is 8, so adding 1 changes nothing: it rounds back. Take four numbers: $10^8$, $1$, $-10^8$, $1$. Mathematically they add to 2. Now add them in three different orders:

| Order | Steps | Result |
|---|---|---|
| A: left to right | $10^8 + 1 = 10^8$; $10^8 - 10^8 = 0$; $0 + 1$ | 1 |
| B: cancel first | $10^8 - 10^8 = 0$; $0 + 1 = 1$; $1 + 1$ | 2 |
| C: pair the ones | $1 + 1 = 2$; $10^8 + 2 = 10^8$ (2 is less than half the gap of 8); $10^8 - 10^8$ | 0 |

Same numbers, three answers: 1, 2 and 0. On a GPU, when many threads add into one total with an "atomic add", the order they arrive in depends on timing, so one run behaves like A and the next like C.

**Why a tiny difference grows.** Training is a long chain: each step's weights come from the last step's weights. A difference in the seventh digit changes the next gradient a little, which changes the next weights a little more. After thousands of steps the two runs can finish with visibly different weights, though both are fine models.

**The recipe, in plain words.**

1. Seed every random number generator.
2. Fix the data order.
3. Ask the library to use deterministic versions of each operation.
4. Pin the software: library versions, drivers, container image.
5. Run twice for a few hundred steps and compare the losses. They should match to the last digit.

?? In the table, which order gives the correct mathematical sum of 2?
- A
- *B
- C
- All of them
>> Only cancelling the large numbers first keeps the small ones from being rounded away.

## 4
```python
import os, random, numpy as np, torch
from torch.utils.data import DataLoader

os.environ["CUBLAS_WORKSPACE_CONFIG"] = ":4096:8"   # set before CUDA starts

def seed_everything(seed=0):
    random.seed(seed); np.random.seed(seed)
    torch.manual_seed(seed)                          # also seeds every CUDA device
    torch.use_deterministic_algorithms(True)         # error if an op has no deterministic form
    torch.backends.cudnn.benchmark = False           # no timing-based kernel choice
    torch.backends.cudnn.deterministic = True

def worker_init(worker_id):
    s = torch.initial_seed() % 2**32                 # different, but fixed, per worker
    np.random.seed(s); random.seed(s)

g = torch.Generator(); g.manual_seed(0)
loader = DataLoader(ds, batch_size=64, shuffle=True, num_workers=4,
                    worker_init_fn=worker_init, generator=g)
```

**Where the leaks hide.**

| Source | Fix |
|---|---|
| Atomic adds, scatter and index operations | Turn on deterministic algorithms; a few ops have no deterministic version and raise an error |
| Autotuned kernels (cuDNN benchmark mode) | Switch the autotuner off |
| Data loader workers | Seed workers and the shuffling generator |
| Multi-GPU sums | The reduction order depends on the algorithm and the number of GPUs, so keep the GPU count fixed |
| Library and driver versions | Lock files, a container image pinned by digest, a record of the GPU model |
| Mixed precision | Same dtype and same loss-scaling settings |

**Trade-offs.** Deterministic kernels can be noticeably slower, so many teams run with them while debugging and for audits, and relax them for large exploratory runs.

**Debugging a run that will not repeat.** Run twice and log the loss at every step. Find the first step where they differ. Then hash each layer's output at that step to find the first layer. Use `torch.use_deterministic_algorithms(True, warn_only=True)` to list the operations that are not deterministic. Also log the seed, the library versions and the hardware with every run ([[experiment-tracking]]).

?? Why should you keep the number of GPUs fixed when you need bit-exact repeats?
- More GPUs always make training slower.
- *The order in which partial sums are combined changes with the GPU layout, so the rounding changes too.
- The seed is stored per GPU.
- GPUs refuse to share data.
>> A different split of work means a different order of additions, and so different rounding.

## 5
**Seeds matter.** Henderson and colleagues (2018) showed large variation between seeds in deep reinforcement learning, enough that two groups of runs of the very same algorithm could look significantly different. Zhuang and colleagues (2022) measured how much of the run-to-run variation in standard image models comes from the tools (non-deterministic kernels) as against deliberate randomness, and found that tooling alone can produce noticeable spread in results. Summers and Dinneen (2021) found something striking: changing a single bit in the starting weights, or the smallest tooling noise, gives about as much variation in the final network as using a completely different random seed. Training is chaotic, so tiny differences are amplified.

**Inference too.** Even at a temperature of zero, large language model services can return different answers to the same prompt. He and colleagues at Thinking Machines (2025) traced much of this not to atomic adds but to the fact that the result for one request can depend on how many other requests are batched with it. They showed that "batch-invariant" kernels give identical outputs, at some cost in speed.

**Exactness at scale.** Matching results across different numbers or models of GPUs, which a real fleet needs after repairs and upgrades, is still hard, because the order of additions inside hardware collectives is not under the programmer's control. Some teams give up on bit-exactness and aim for statistical reproducibility: the same distribution of results over many seeds.

Open: how to get exact repeats across hardware at a small speed cost, and how to certify a model's training history in regulated settings.

?? What did Summers and Dinneen (2021) find about tiny changes to training?
- Tiny changes never matter.
- *A one-bit change can cause about as much variation in the trained network as a different random seed.
- Only the data order matters.
- Deterministic kernels remove all variation.
>> Training amplifies small differences, so noise sources that look negligible are not.

@@ segmentation
say: Segmentation labels every pixel of an image, so you learn exactly which pixels belong to each object instead of just where a rough box sits.
mixup: Segmentation is not detection with a better box. A detector says "a car is somewhere in this rectangle"; a segmenter says which individual pixels are car, and which are road, sky or the pedestrian standing in front of it.
real: In 2015 Ronneberger, Fischer and Brox published U-Net, a network for outlining structures in microscope images. It was trained on only 30 annotated electron-microscope images of neural tissue, stretched into many variants by deliberate distortion, and the same approach also won two categories of the 2015 ISBI cell-tracking challenge by a wide margin. It became the default shape of segmentation networks in medicine.

## 1
Think of a colouring book. A box drawn round the cat says "the cat is in here". But the box also holds some floor, a bit of sofa and a chair leg. Colouring in is different: you stay inside the lines, and every bit of the cat gets orange while the sofa stays blue.

A computer can do the colouring too. **Segmentation** gives every single pixel of a photo a label: this pixel is cat, this one is sofa, this one is wall. The result is a picture made of labels instead of colours, a "mask".

That is why it matters when the edges matter. A surgeon needs to know the exact outline of a tumour, not a rectangle that includes healthy tissue. A photo app that removes your background needs the exact edge of your hair.

?? What is the difference between a box around an object and a segmentation?
- A box is in colour and a segmentation is not.
- *A segmentation says, for every pixel, whether it belongs to the object; a box only gives a rough rectangle.
- A box can only be used on animals.
- There is no difference.
>> Segmentation gives the exact shape; a box includes everything inside the rectangle.

## 2
**Segmentation** assigns a label to every pixel of an image. It is classification done once per pixel, and it goes beyond [[detection]], which gives only a rectangle for each object.

**Three flavours.**

- **Semantic**: each pixel gets a class (road, car, person). Two cars side by side become one blob of "car".
- **Instance**: each separate object gets its own mask, so car 1 and car 2 are told apart. Background "stuff" such as sky is ignored.
- **Panoptic**: both at once. Every pixel gets a class, and every countable object gets its own identity.

**Where you meet it.** Medical scans (outlining organs and tumours to measure their size), photo and video editing (cut-outs, blurred backgrounds), self-driving cars (which pixels are drivable road), satellite images (fields, buildings, flooded areas) and robots that must grasp the right thing.

**What it is not.** It is not a single label for the whole picture ([[classification]]), and it is not a box ([[detection]]). It is also not understanding: the mask says where, not why.

**How to think about it.** A segmentation network is an image-in, image-out machine. A [[cnn-architectures|convolutional network]] first squeezes the picture down to learn what is in it, then expands it back up to full size to learn where. The skip links that carry fine detail from the early layers to the late ones are what keep the edges sharp. It builds on [[detection]] and on how [[vision]] networks learn features, and it needs good [[annotation]]: someone has to colour in the training pictures.

?? A photo has two dogs side by side. Which kind of segmentation tells them apart as separate dogs?
- Semantic segmentation.
- *Instance segmentation.
- Classification.
- Pixel averaging.
>> Instance segmentation gives each object its own mask; semantic segmentation merges them into one "dog" region.

## 3
**Scoring a mask by hand.** Take a tiny 4 by 4 image. The truth has a 2 by 2 square of object pixels (1 means object):

```
truth:        prediction:
0 0 0 0       0 0 0 0
0 1 1 0       0 1 1 1
0 1 1 0       0 1 1 0
0 0 0 0       0 0 0 0
```

The truth has 4 object pixels and the prediction has 5. They overlap on 4.

- **Pixel accuracy**: 15 of 16 pixels agree, so $15/16 = 0.94$.
- **Intersection over union (IoU)**: overlap divided by everything covered by either: $4/5 = 0.80$.
- **Dice score**: $2 \times \text{overlap} / (\text{truth} + \text{prediction}) = 2 \times 4 / (4 + 5) = 0.89$.

**Why not just use accuracy?** Suppose a prediction finds only 2 of the 4 object pixels and adds none. Accuracy is $14/16 = 0.875$, which sounds good, but IoU is $2/4 = 0.50$ and Dice is $4/6 = 0.67$. If the object were 1% of a real scan, a model that says "background" everywhere would score 99% accuracy and an IoU of zero. So segmentation is judged by IoU or Dice, usually averaged over classes (mean IoU).

**Training.** For each pixel the network outputs a probability for every class. Suppose for one pixel it says background 0.2, road 0.7, car 0.1, and the truth is road. The loss at that pixel is $-\ln 0.7 \approx 0.36$. Average the loss over all pixels and train as usual ([[cross-entropy]]).

?? A model labels every pixel "background" in an image where the object covers 1% of the pixels. What are its pixel accuracy and IoU for the object?
- 1% and 99%
- *About 99% and 0
- 50% and 50%
- 0% and 0%
>> It is right about the 99% of pixels that are background, but it overlaps none of the object, so the object IoU is zero.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class TinyUNet(nn.Module):
    def __init__(self, n_classes):
        super().__init__()
        c = lambda i, o: nn.Sequential(nn.Conv2d(i, o, 3, padding=1), nn.ReLU())
        self.d1, self.d2 = c(3, 16), c(16, 32)
        self.up = nn.ConvTranspose2d(32, 16, 2, stride=2)
        self.u1 = c(32, 16)                         # 16 from skip + 16 from upsampling
        self.out = nn.Conv2d(16, n_classes, 1)
    def forward(self, x):
        s1 = self.d1(x)                             # full size: fine detail
        s2 = self.d2(F.max_pool2d(s1, 2))           # half size: wider view
        u = self.up(s2)                             # back to full size
        return self.out(self.u1(torch.cat([u, s1], dim=1)))  # (B, classes, H, W)

def dice_loss(logits, target, eps=1e-6):            # target: (B, H, W) of class ids
    p = logits.softmax(1)
    t = F.one_hot(target, p.shape[1]).permute(0, 3, 1, 2).float()
    inter = (p * t).sum((0, 2, 3))
    return 1 - ((2 * inter + eps) / (p.sum((0, 2, 3)) + t.sum((0, 2, 3)) + eps)).mean()

loss = F.cross_entropy(logits, target) + dice_loss(logits, target)
```

**Real tools.** `torchvision.models.segmentation` (for example `deeplabv3_resnet50`, whose forward pass returns a dictionary with the key `"out"`), `segmentation_models_pytorch`, MMSegmentation, Detectron2 for instance masks, and nnU-Net, a self-configuring method that is a strong default for medical volumes.

**Practical numbers and trade-offs.**

- **Memory**: a 1024 by 1024 feature map with 64 channels in half precision is $1024^2 \times 64 \times 2$ bytes, about 134 MB per image per layer. Segmentation is memory-hungry, so people train on random crops and use small batches.
- **Labels are expensive**: the Cityscapes street-scene dataset reported roughly an hour and a half of work for each finely annotated image. That is why weak labels, sparse clicks and model-assisted labelling are common.
- **Class imbalance**: combine cross-entropy with Dice or focal loss, or sample crops that contain the rare class.
- **Boundaries**: most errors sit on edges, so check metrics near the boundary, not only overall.

**Failure modes.** Masks that look right on average but miss thin structures (wires, vessels); a model trained at one hospital failing on another scanner ([[drift]]); and holes or speckles that need post-processing.

?? Why do U-Net style networks pass early-layer features directly to the later layers?
- To save memory.
- *Early layers hold fine detail about edges and position that the squeezed-down middle has lost.
- To skip training them.
- To make the image smaller.
>> The skip links restore sharp boundaries when the picture is expanded back to full size.

## 5
**The main line.** Long, Shelhamer and Darrell (2015) showed that a classification network can be turned into a "fully convolutional" one that outputs a label map. U-Net (Ronneberger and colleagues, 2015) added the symmetric skip links and worked with very few labelled images. DeepLab (Chen and colleagues, 2017) used dilated convolutions to see wide context without losing resolution. Mask R-CNN (He and colleagues, 2017) added a mask branch to a detector to get instance masks. Kirillov and colleagues (2019) defined panoptic segmentation to unify the semantic and instance tasks. Isensee and colleagues (2021) showed with nnU-Net that careful, automatic configuration of a plain U-Net often beat newer, fancier designs on medical benchmarks.

**Promptable segmentation.** Kirillov and colleagues (2023) released the Segment Anything Model (SAM), trained on a dataset of about 11 million images with over a billion masks, built partly by using the model itself to propose masks that people then corrected. You give it a point, a box or a rough mask as a prompt and it returns the object. A follow-up, SAM 2 (Ravi and colleagues, 2024), extended this to video. Adaptations such as MedSAM (Ma and colleagues, 2024) fine-tune it for medical images.

**What is still hard.**

- **Ambiguity**: one click could mean the button, the shirt or the whole person.
- **Domain shift**: models trained on natural photos can falter on scans, satellite images or microscope slides.
- **Open vocabulary**: naming and segmenting any concept described in words, as opposed to a fixed list of classes, by combining segmenters with language models ([[clip]]).
- **Trust**: how to give a surgeon a mask together with an honest sense of where it is unsure ([[uncertainty]]).

Open: how far one promptable model can replace specialist ones in medicine, and how to check masks without redrawing them by hand.

?? What new ability did the Segment Anything Model (Kirillov and colleagues, 2023) bring?
- It labels images with a fixed list of 20 classes.
- *It returns a mask for whatever object you point to with a click, box or rough outline, even objects it was not specifically trained on.
- It removes the need for any images in training.
- It only works on video.
>> Promptable segmentation turns a hint from the user into an exact mask for almost any object.

@@ td-learning
say: Temporal-difference learning improves a guess about the future by comparing it with the very next guess, so it can learn at every step instead of waiting for the end.
mixup: It is not learning from the final outcome alone. It learns from a guess about a guess: the update target contains the learner's own current estimate, which is why it is fast, and also why it can be biased.
real: In 1997 Schultz, Dayan and Montague showed that dopamine neurons in monkeys behave like the error signal in temporal-difference learning. The cells fired when a juice reward arrived unexpectedly, fired at the earlier cue once the cue predicted the reward, and went quiet when an expected reward failed to come. That link made temporal-difference learning a leading model of how brains learn from reward.

## 1
You leave the office and guess the drive home will take 30 minutes. Ten minutes later you reach the motorway and it is jammed. You do not wait until you get home to learn something. You change your guess right there: "now it looks more like 45 minutes in total".

The next time you leave the office at that hour, your first guess is already a bit higher. You learned from the **next guess**, not from the end of the journey.

**Temporal-difference learning** is this habit, written as a rule for a machine. At every step, the learner compares what it predicted a moment ago with what it predicts now, plus any reward it just received. The gap is the surprise, and the learner nudges its earlier prediction towards the newer one.

?? In the drive home story, when do you update your estimate?
- Only after you arrive home.
- *As soon as new information appears on the way, using your next guess.
- Never, estimates cannot change.
- Only on the day after.
>> Temporal-difference learning updates at every step, without waiting for the final outcome.

## 2
**Temporal-difference (TD) learning** estimates a **value**: the total reward the learner expects to collect from a situation onwards. It updates that estimate after each step using the reward just received and its own estimate of the next situation ([[reinforcement]]).

The rule for the value $V$ of a state $s$, after moving to state $s'$ and receiving reward $r$:

$$V(s) \leftarrow V(s) + \alpha \big[\, r + \gamma V(s') - V(s) \,\big]$$

The bracket is the **TD error**: what just happened (the reward plus the new guess) minus what you had expected. $\alpha$ is the step size and $\gamma$ (between 0 and 1) says how much to care about the future.

**Two ways to learn a value.**

- **Monte Carlo**: wait until the episode ends, then move each estimate towards the total reward actually collected. Honest, but slow, and noisy for long episodes.
- **Temporal difference**: move each estimate towards "reward now plus my estimate of what comes next". This is called **bootstrapping**: guessing from a guess. It learns every step, even in tasks that never end.

**Where you meet it.** It sits inside [[q-learning]] and [[deep-rl]], inside the critic of [[actor-critic]] methods, and in the game and robot agents that learn from each step. TD-Gammon, a backgammon program from the early 1990s, learned to play very strongly this way.

**What it is not.** It is not supervised learning, because nobody supplies the right answer, and it is not waiting for a final score.

**How to think about it.** Value at one moment should agree with the reward you get next plus the value at the next moment. TD learning just keeps pushing each moment's value towards its neighbour's, so truth leaks backwards from the rewards. It builds on [[reinforcement]] and the value ideas in [[mdp]] and [[value-iteration]], and leads to [[q-learning]].

?? What does the TD error measure?
- The total time of the episode.
- *The gap between what was expected and the reward just received plus the new estimate.
- The number of steps taken.
- The size of the neural network.
>> It is the surprise: reward plus next value, minus the value you had predicted.

## 3
**A tiny world, done by hand.** There are two states and one path: A leads to B, B leads to the end. The only reward is 1, given on the step from B to the end. Set $\alpha = 0.5$, $\gamma = 1$, and start with $V(A) = V(B) = 0$. Update in the order the steps happen.

**Episode 1.**

- Step A to B: error $= 0 + V(B) - V(A) = 0 - 0 = 0$. $V(A)$ stays 0.
- Step B to end: error $= 1 + 0 - V(B) = 1$. $V(B) = 0 + 0.5 \times 1 = 0.5$.

**Episode 2.**

- Step A to B: error $= 0 + 0.5 - 0 = 0.5$. $V(A) = 0 + 0.5 \times 0.5 = 0.25$.
- Step B to end: error $= 1 - 0.5 = 0.5$. $V(B) = 0.5 + 0.25 = 0.75$.

**Episode 3.**

- Step A to B: error $= 0.75 - 0.25 = 0.5$, so $V(A) = 0.25 + 0.25 = 0.5$.
- Step B to end: error $= 1 - 0.75 = 0.25$, so $V(B) = 0.875$.

| After episode | $V(A)$ | $V(B)$ |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 0 | 0.5 |
| 2 | 0.25 | 0.75 |
| 3 | 0.5 | 0.875 |

Both values creep towards the true value of 1. Notice that the news about the reward travelled backwards from B to A by one step per episode: A learned about the reward only because B had learned first.

**Compare with Monte Carlo.** After episode 1 it would set both $V(A)$ and $V(B)$ to $0.5$, because both were followed by a total reward of 1. That is quicker here, but in a long, random task each final total is noisy, while a TD target changes only by one step's worth of randomness.

?? In the worked example, why does $V(A)$ stay at 0 after episode 1?
- A has no reward ever.
- *When it was updated, B's estimate was still 0, so there was no news to pass back.
- The step size was zero.
- The learner forgot A.
>> A learns from B's estimate, and B only learned about the reward later in the same episode.

## 4
```python
import numpy as np

def td0_random_walk(episodes=200, alpha=0.1, gamma=1.0, n=5, seed=0):
    """States 1..n in a row; 0 and n+1 are ends. Reaching n+1 pays 1, else 0."""
    rng = np.random.default_rng(seed)
    V = np.full(n + 2, 0.5); V[0] = V[-1] = 0.0       # ends are worth nothing further
    for _ in range(episodes):
        s = (n + 1) // 2                              # start in the middle
        while 0 < s < n + 1:
            s2 = s + rng.choice([-1, 1])
            r = 1.0 if s2 == n + 1 else 0.0
            V[s] += alpha * (r + gamma * V[s2] - V[s])  # the TD(0) update
            s = s2
    return V[1:-1]       # true values are 1/6, 2/6, ... 5/6
```

**Design choices.**

- **Step size $\alpha$**: large learns fast but noisily; small is smooth but slow. Often decayed over time.
- **$n$-step and TD($\lambda$)**: look several steps ahead before bootstrapping, or blend all horizons with eligibility traces. They sit between pure TD (low variance, some bias) and Monte Carlo (no bias, high variance).
- **Function approximation**: with a neural network, $V$ is a function of the state's features, and the update becomes a gradient step on the squared TD error, with the target held fixed.
- **Terminal states**: the target must be just $r$ when the episode truly ends. A classic bug is to bootstrap past the end, or to treat a time-limit cut-off as a real end.

**The deadly triad.** Sutton and Barto name three ingredients which together can make learning diverge: bootstrapping, function approximation, and learning from data produced by a different policy (off-policy). Deep Q-networks stay stable thanks to a slowly updated target network and a replay buffer ([[experience-replay]]).

**Debugging.** Plot the average TD error: it should shrink. Watch the value estimates: if they grow without bound, suspect a missing terminal flag, a discount of 1 in a never-ending task, or an unstable target.

?? Why must the update target be just the reward when an episode truly ends?
- Because rewards are always zero at the end.
- *There is no next state, so there is nothing further to bootstrap from.
- To make the network smaller.
- Because $\gamma$ is undefined.
>> Bootstrapping from a state that does not exist would add an invented value.

## 5
**Origins.** Sutton (1988) introduced TD learning and proved it converges for a simple case and can beat Monte Carlo methods on prediction. Tesauro's TD-Gammon (1992 to 1995) trained a small neural network by self-play with TD updates and reached expert-level backgammon, an early sign that reinforcement learning with networks could work. Tsitsiklis and Van Roy (1997) analysed TD with linear function approximation and showed where convergence holds.

**The brain connection.** Schultz, Dayan and Montague (1997) found that dopamine activity matches the TD error. Dabney and colleagues (2020) went further: different dopamine neurons seem to be optimistic or pessimistic about rewards, together encoding a whole distribution of possible outcomes, much like the distributional reinforcement-learning methods of Bellemare, Dabney and Munos (2017) in AI.

**Where it is used now.** Value-learning inside deep reinforcement learning ([[deep-rl]]), and critics for training language models with reinforcement learning from feedback, although some recent methods drop the learned value function and use groups of sampled answers as the baseline instead ([[rlhf]]).

**Open questions.**

- How to keep bootstrapped learning stable with large networks and old data.
- Credit assignment over very long delays, where a reward arrives thousands of steps after the decision that earned it.
- How far the TD story really explains the brain, beyond dopamine.

?? What did Schultz, Dayan and Montague (1997) report?
- Dopamine neurons never respond to rewards.
- *Dopamine neuron activity resembles the TD error: strong for unexpected rewards, shifting to predictive cues, dipping when an expected reward is missing.
- TD learning was invented by neuroscientists.
- Monkeys cannot learn from cues.
>> The match between a learning rule and recorded brain activity linked AI and neuroscience.

@@ offline-rl
say: Offline reinforcement learning learns a good way to act from a fixed record of past decisions, without trying anything new in the real world.
mixup: It is not just copying what the logs show. Imitation repeats the past; offline reinforcement learning tries to do better than the past by working out the rewards, while staying in the territory the data actually covers.
real: In 2018 Komorowski and colleagues at Imperial College London built the AI Clinician. It learned, from the electronic records of tens of thousands of intensive-care patients with sepsis, how to choose doses of intravenous fluids and vasopressor drugs. On held-out records, patients whose real doses were close to the system's suggestion had the lowest death rates. This was a study of past records, not a trial on live patients.

## 1
Imagine learning to drive only by watching hours of dashcam film from thousands of other drivers. You are not allowed on a real road yet, and you cannot ask "what if I had turned left here?" because nobody in the film did.

You can still learn a lot. You see which moves led to crashes and which led to smooth trips. But there is a trap. If nobody in the film ever tried something strange, such as driving at 200 km/h, you have no idea what happens. A careless learner might guess "probably great!" and be badly wrong.

**Offline reinforcement learning** is learning to act from a fixed pile of past experience, like those films. Its main skill is being careful: favouring moves that the records actually support, and being suspicious of moves they never show.

?? Why is it risky to trust an offline learner's idea about an action that never appears in the records?
- Because the records are too long.
- *It has no real evidence about what happens, so its guess can be wildly optimistic.
- Because the action was too common.
- Because computers cannot guess.
>> Without data on an action's results, any score for it is only an extrapolation.

## 2
**Offline reinforcement learning** (also called batch reinforcement learning) trains a decision policy from a fixed dataset of past experience: situations, the actions taken, the rewards that followed and what came next. The learner never interacts with the world while training ([[reinforcement]], [[deep-rl]]).

**Why bother?** Live trial and error can be dangerous, expensive or slow. You do not let an untrained system experiment on patients, on a power grid or on millions of customers. But the logs already exist.

**Where you meet it.** Recommendation systems that learn from logged clicks ([[recommenders]]), healthcare systems that learn treatment policies from past records, advertising and pricing, robots that learn from stored demonstrations, and agents that improve from logs of their own earlier runs ([[learn-from-traces]]).

**What it is not.**

- Not [[imitation]]: imitation copies the actions; offline RL uses the rewards to pick better ones.
- Not online reinforcement learning: there is no new data coming in.
- Not an easy win: logged data is a biased view, because it only shows the actions that earlier decision-makers chose ([[selection-bias]]).

**The central difficulty.** The learner is tempted to choose actions the data barely covers, because errors in its estimates make some of them look excellent. This is called **distribution shift** or *extrapolation error*.

**How to think about it.** Be pessimistic where you have no evidence. Every good offline method, in one way or another, keeps the learned policy close to the actions the data supports. It builds on [[deep-rl]] and the value learning of [[q-learning]], and it feeds into [[learn-from-traces]]. The same worry about hidden causes appears in [[causality]].

?? What is the main difference between imitation learning and offline reinforcement learning?
- Imitation uses more data.
- *Imitation copies the logged actions; offline RL uses the logged rewards to try to choose better ones.
- Offline RL needs a live environment.
- There is no difference.
>> Rewards let offline RL improve on the behaviour that produced the data.

## 3
**Estimating an untried policy from logs.** A website has logged 100 visits. The old rule showed offer A in 90 visits (average reward 1.0) and offer B in 10 visits (average reward 3.0). A new policy would always show B. What would it earn per visit?

The logs hold 10 visits where B was shown. Because the old rule showed B only 10% of the time, each such visit stands for 10 visits of the new policy. The weight is

$$w = \frac{\pi_{\text{new}}(a)}{\mu_{\text{old}}(a)} = \frac{1}{0.1} = 10.$$

The estimate is the weighted average over all 100 logged visits (A visits get weight 0, because the new policy never shows A):

$$\hat V = \frac{1}{100}\sum w\, r = \frac{1}{100} \times (10 \text{ visits} \times 10 \times 3.0) = 3.0.$$

That matches the average reward of B, as it should. But look at how much data this really uses. The **effective sample size** is $(\sum w)^2 / \sum w^2 = (10 \times 10)^2 / (10 \times 100) = 10$. A hundred logs behave like ten. And if B had never been shown, the weight would be $1/0$: the logs say nothing at all.

**Why a learned value is dangerous.** Suppose a Q-network gives Q(A) = 1.0, and Q(B) = 5.0 for an action B that is absent from the data, purely through an extrapolation error. Choosing the best-looking action picks B.

A pessimistic penalty, as in conservative Q-learning, adds the term $\ln\sum_a e^{Q(a)} - Q(\text{data action})$:

$$\ln(e^{1.0} + e^{5.0}) - 1.0 = \ln(151.1) - 1.0 \approx 5.02 - 1.0 = 4.02.$$

Minimising it pushes down the large Q values for actions not in the data (here, mostly B) and keeps up the value of the action that was.

?? In the website example, why does the logged B visit get a weight of 10?
- Because B pays more.
- *The old rule showed B only 10% of the time, so each logged B visit stands in for ten visits of a policy that always shows B.
- Because there are 10 offers.
- Because 10 visits were logged in total.
>> The weight is the new policy's chance of the action divided by the old policy's chance: 1 / 0.1.

## 4
```python
import torch

def is_estimate(rewards, pi_prob, mu_prob, self_normalise=True):
    """Importance-sampling value estimate from logged data.
    mu_prob must be the logged probability of the action actually taken."""
    w = pi_prob / mu_prob
    return (w * rewards).sum() / w.sum() if self_normalise else (w * rewards).mean()

def cql_penalty(q_net, s, a, alpha=1.0):
    """Conservative term added to the usual TD loss."""
    q_all = q_net(s)                                          # (batch, n_actions)
    q_data = q_all.gather(1, a.unsqueeze(1)).squeeze(1)       # value of the logged action
    return alpha * (torch.logsumexp(q_all, dim=1) - q_data).mean()
```

With the d3rlpy library (2.x style):

```python
import d3rlpy
dataset, env = d3rlpy.datasets.get_cartpole()
cql = d3rlpy.algos.DiscreteCQLConfig().create(device="cpu")
cql.fit(dataset, n_steps=10_000, n_steps_per_epoch=1_000)
```

**Method families.**

| Idea | How it stays safe |
|---|---|
| Behaviour-regularised (BCQ, TD3+BC) | Only pick actions close to those in the data |
| Conservative values (CQL) | Penalise the value of unseen actions |
| Implicit methods (IQL) | Learn values using only actions found in the data |
| Sequence models (Decision Transformer) | Predict actions from a desired return, like next-token prediction |
| Model-based | Learn a world model from the logs, and keep a penalty where it is unsure |

**Practical advice.**

- **Log the propensities**: store the probability with which each action was chosen. Without it, correcting for the old policy is guesswork.
- **Check coverage**: how many logged cases resemble the situations where the new policy would act differently?
- **Evaluate off-policy**: importance sampling, fitted Q evaluation, or the "DR" estimators that combine the two, ideally with confidence intervals ([[confidence-intervals]]).
- **Deploy carefully**: run in shadow, then as a small experiment ([[shadow]], [[canary]], [[ab-test]]).

**Failure modes.** Hidden confounders (the doctor saw something that is not in the record), policies that exploit quirks of a learned simulator, and evaluation estimates that are accurate on average and wild in the cases that matter.

?? Why should you store the probability of each logged action?
- To save disk space.
- *You need it to reweight the logs when judging a different policy.
- To make the model smaller.
- It is required by the GPU.
>> Importance weights divide by the old policy's probability, so it must be known.

## 5
**Landmarks.** Levine, Kumar, Tucker and Fu (2020) wrote the standard tutorial and review of the field. Fujimoto, Meger and Precup (2019) showed that ordinary off-policy deep reinforcement learning can fail badly on fixed data because of extrapolation error, and proposed restricting the learner to actions seen in the data. Kumar and colleagues (2020) introduced conservative Q-learning. Kostrikov, Nair and Levine (2022) proposed implicit Q-learning, which never queries actions outside the data. Fujimoto and Gu (2021) showed that adding a simple behaviour-cloning term to a standard algorithm can be competitive. Chen and colleagues (2021) treated the problem as sequence modelling with the Decision Transformer. Fu and colleagues (2020) built the D4RL benchmarks, so methods could be compared.

**In medicine.** Komorowski and colleagues (2018) studied sepsis treatment from records. Gottesman and colleagues (2019) set out guidelines on how to do such work responsibly, stressing hidden confounders and unreliable evaluation.

**A cousin in language models.** Direct preference optimisation trains from a fixed dataset of preferences without sampling new answers during training ([[dpo]]), so it faces the same question of how far to move from the data.

**What is unresolved.**

- **Reliable evaluation without deployment**: how to tell, from logs alone, which of several policies is best.
- **Model selection**: choosing settings without access to the real environment.
- **Offline-to-online**: starting from logs and then safely improving through a small amount of live experience.
- **Confounding**: guarantees when the logs omit the information that drove the original decisions.

Open: how to learn safe, better-than-the-data behaviour for robots and medicine when live experiments are not an option.

?? What did Fujimoto, Meger and Precup (2019) show?
- Standard deep RL works perfectly on fixed data.
- *Standard off-policy deep RL can fail on fixed data because of extrapolation error, unless actions are kept close to the data.
- Offline RL needs no data.
- Rewards are unnecessary.
>> The learner overvalues actions the data never tried, so the data must constrain its choices.

@@ ai-for-science
say: Neural networks trained on scientific data now act as instruments: they predict results, search huge spaces of candidates and suggest discoveries that scientists then test.
mixup: AI for science does not replace experiments. A network's answer is a prediction or a lead, and it only becomes knowledge once someone checks it against nature.
real: In July 2021 DeepMind and the European Molecular Biology Laboratory's European Bioinformatics Institute opened the AlphaFold Protein Structure Database with predicted shapes for about 350,000 proteins, including nearly the whole human set of proteins. A year later it grew to over 200 million predicted structures, covering most known proteins. In 2024 the Nobel Prize in Chemistry went jointly to Demis Hassabis and John Jumper for protein structure prediction, and to David Baker for computational protein design.

## 1
When Galileo pointed a telescope at the sky, he did not invent new stars. He built an instrument that let people see what was already there but too faint or too far for the eye. A microscope did the same for the very small.

A trained neural network can be an instrument too. It can look at a vast amount of data, such as millions of known protein shapes or decades of weather records, and notice patterns that are too tangled for a person to spot. Once it has learned them, it can answer questions in seconds that used to need days of computer simulation or months in a lab.

Scientists then use those answers to decide where to look. The network points the telescope, and the experiment checks what is really there.

?? What is the best way to describe a network used in science?
- A replacement for experiments.
- *An instrument that finds patterns and makes predictions, which experiments then check.
- A random guesser.
- A way to avoid collecting data.
>> Predictions guide the search; experiments confirm them.

## 2
**AI for science** means using trained networks ([[network]]) on scientific data to predict, search and sometimes propose. They are trained like any other model ([[training-loop]]), but on measurements or on the output of simulations.

**Four jobs they do well.**

- **Predict**: act as a fast stand-in (a *surrogate*) for a slow simulation or a hard calculation. AlphaFold predicts a protein's shape from its sequence of amino acids ([[protein-folding]]).
- **Search**: screen millions of candidates and keep the promising few, for example molecules that might kill bacteria, or crystals that might be stable ([[materials-discovery]]).
- **Generate**: propose new designs, such as proteins or programs, that fit a target.
- **Find structure**: pick out galaxies, particle tracks or cell types in data too large to inspect by eye.

**Where you meet it.** AlphaFold is used by labs around the world; weather services run AI forecasts alongside physics-based ones ([[weather-ai]]); drug and materials companies use networks to narrow long lists of candidates.

**What it is not.** It is not a way to skip the physics: the best systems build in known symmetries and laws. It is not an oracle either. A network can be confidently wrong, especially for cases unlike its training data ([[uncertainty]], [[drift]]).

**How to think about it.** Science often has a slow, accurate method (an experiment, a simulation) and a huge space of things to try. A network learns a quick approximation from a limited number of slow results, then spends its speed on exploring the space. The slow method stays in charge as the judge. This idea needs [[network]] and [[training-loop]], and it leads to [[protein-folding]], [[materials-discovery]] and [[weather-ai]]. Its sibling in another field is [[ai-for-quantum]].

?? In AI for science, what is a surrogate model?
- A backup copy of the data.
- *A fast network trained to stand in for a slow simulation or calculation.
- A human reviewer.
- A model that predicts only the past.
>> It learns from some slow, accurate results and then answers new cases quickly.

## 3
**The screening funnel, with numbers.** Suppose a simulation takes 1 hour to score one candidate molecule. There are 10 million candidates.

- Simulating them all: 10 million hours, about 1,140 years of computer time.
- Instead, simulate 1,000 candidates (1,000 hours) and train a network on the results.
- The trained network scores a candidate in about a millisecond. All 10 million take $10^7 \times 10^{-3}$ s $= 10^4$ s, under 3 hours.
- Take the network's top 1,000 and run the real simulation on them: another 1,000 hours.
- Send the best 20 to the lab.

**How well does it help?** Say only 0.01% of the candidates are truly good: 1,000 out of 10 million. Picking 1,000 at random would find $1{,}000 \times 0.0001 = 0.1$ good ones. If the network's top 1,000 contain 200 good ones (a precision of 20%), it has enriched the hit rate by $200 / 0.1 = 2{,}000$ times. That is the whole value: not perfect answers, but a far better shortlist.

**The catch.** The network learned from 1,000 examples. It is trustworthy near those examples and much less so far from them. Good teams (1) hold back test cases to measure error, (2) check that test cases are truly different from training cases, for instance a different family of molecules, and (3) always confirm the shortlist with the slow, trusted method.

?? Why is a 20% hit rate in the top 1,000 so valuable when only 0.01% of all candidates are good?
- Because 20% is a high pass mark.
- *It is about 2,000 times better than picking at random, which saves enormous simulation and lab time.
- Because the network never makes mistakes.
- Because it removes the need for simulation.
>> The network does not need to be perfect; it needs to make the shortlist far richer than chance.

## 4
**A typical loop: active learning with an ensemble.** Train several networks on the data you have, use their disagreement as a measure of uncertainty, and spend your next expensive experiments where the models are both promising and unsure.

```python
import torch, torch.nn as nn

def mlp(d_in): return nn.Sequential(nn.Linear(d_in, 128), nn.ReLU(), nn.Linear(128, 1))

def train(models, X, y, epochs=300):
    for m in models:                                    # each member sees the data in its own random order
        opt = torch.optim.Adam(m.parameters(), 1e-3)
        for _ in range(epochs):
            idx = torch.randperm(len(X))
            loss = ((m(X[idx]).squeeze(-1) - y[idx]) ** 2).mean()
            opt.zero_grad(); loss.backward(); opt.step()

def pick_next(models, pool, k=10, kappa=1.0):
    with torch.no_grad():
        preds = torch.stack([m(pool).squeeze(-1) for m in models])   # (members, candidates)
    score = preds.mean(0) + kappa * preds.std(0)        # promising and uncertain
    return score.topk(k).indices                        # send these for the real calculation
```

**Tools and patterns.**

- **Graphs and geometry**: molecules and crystals are graphs of atoms; libraries such as PyTorch Geometric and DeepChem handle them ([[gnn]]). Many models are built to be **equivariant**: rotate the molecule and the prediction rotates or stays the same, as physics demands.
- **Physics in the loss**: physics-informed networks add the equation's residual to the training loss, so predictions obey the law.
- **Pretrained science models**: protein language models and structure predictors such as ESM and OpenFold can be fine-tuned ([[fine-tuning]]).

**Typical pitfalls.**

- **Leaky splits**: random splits put near-identical molecules in both train and test sets, so scores look better than real use ([[leakage]]). Split by molecular scaffold, by protein family or by date.
- **Simulation gap**: a model trained on simulations inherits their errors, so it may not match real experiments.
- **Small, noisy data**: measurement error sets a floor on what is learnable.
- **Out-of-range extrapolation**: always report where the model is outside its training range.

?? Why do scientific teams split train and test data by molecular family or date, rather than at random?
- Random splits are illegal.
- *Random splits put near-copies in both sets, making test scores look better than real use on new cases.
- Dates make training faster.
- Families have the same labels.
>> A fair test must look like the unfamiliar cases the model will face.

## 5
**Landmarks.**

- **Proteins.** Jumper and colleagues (2021) described AlphaFold 2, which in the 2020 CASP14 competition predicted structures to near-experimental accuracy for most targets ([[protein-folding]]).
- **Drugs.** Stokes and colleagues (2020) trained a graph network on a couple of thousand molecules measured for killing bacteria, then screened large libraries and found halicin, a compound with broad antibacterial activity in lab and mouse tests.
- **Materials.** Merchant and colleagues (2023) used graph networks to predict about 2.2 million new stable-looking crystals ([[materials-discovery]]).
- **Weather.** Lam and colleagues (2023) built GraphCast, which made 10-day global forecasts in under a minute ([[weather-ai]]).
- **Mathematics.** Romera-Paredes and colleagues (2024) used FunSearch, a language model paired with an automatic checker, to find new constructions for the cap set problem.
- **Physics-informed learning.** Raissi, Perdikaris and Karniadakis (2019) trained networks that obey differential equations.

Wang and colleagues (2023) surveyed the field in *Nature* and stressed that data quality, uncertainty and validation decide whether such tools can be trusted.

**Debates.**

- **Understanding vs prediction**: a network that predicts a protein's shape does not necessarily explain the rules of folding.
- **Hype and verification**: predicted discoveries sometimes prove already known, or hard to make in the lab. Checking is now the bottleneck.
- **Automated scientists**: systems that propose hypotheses, run experiments and write papers are being built, with open questions about quality and honesty.
- **Foundation models for science**: whether one large model across chemistry, biology and physics can beat specialised ones.

Open: how to know when a network's answer can be trusted outside the data it learned from, and how to turn prediction into explanation.

?? What does Wang and colleagues' 2023 survey stress about scientific AI?
- Data quality no longer matters.
- *Data quality, uncertainty estimates and validation determine whether results can be trusted.
- Experiments are obsolete.
- Only large companies can do it.
>> A prediction is only as reliable as its data and its checks.

@@ materials-discovery
say: Graph networks learn to predict which arrangements of atoms make a stable material, so researchers can screen millions of possible crystals before making any.
mixup: A predicted stable crystal is not a made material. Prediction is the cheap part. Turning a list of candidates into real, tested, useful substances is the bottleneck, and some predictions turn out to be already known or hard to make.
real: In November 2023 Merchant and colleagues at Google DeepMind reported GNoME, a graph-network system that predicted 2.2 million new crystal structures, of which about 380,000 were judged the most stable, in a paper in Nature. In the same period, a robotic lab called A-Lab at Berkeley (Szymanski and colleagues, 2023) tried to make 58 predicted compounds and reported 41 successes in 17 days. Other chemists then questioned how novel and useful some of these were, a debate that shows how hard the step from prediction to product is.

## 1
Think of a building made of Lego. Some arrangements of bricks stand firmly. Others wobble and fall apart. If you could test a million designs on a screen instead of building each one, you would find the strong ones much faster.

Atoms are the bricks, and a crystal is a pattern of them repeating in space. Some patterns hold together stably, like the salt on a table. Most do not. Chemists have tested only a tiny fraction of the possible patterns, because making each one in a lab takes days or weeks.

A **graph network** can learn from the patterns already known, and then predict whether a new pattern would be stable, in a fraction of a second. That lets scientists look for new batteries, solar panel materials or magnets by screening on a computer first and walking into the lab only with the best candidates.

?? What does a materials-discovery network predict?
- The price of a material.
- *Whether a new arrangement of atoms would be stable, and what properties it would have.
- The colour of a crystal only.
- Which lab will make it.
>> It screens possible structures cheaply, before anyone makes them.

## 2
**Materials discovery with AI** uses models trained on known materials to predict the stability and properties of atom arrangements nobody has made yet ([[ai-for-science]]).

**Why a graph?** A crystal or molecule is a set of atoms (the nodes) with bonds or near neighbours (the edges). A **graph network** passes messages between neighbouring atoms, so each atom's description gradually absorbs what is around it, and then the whole graph is summarised to a prediction ([[gnn]]).

**What gets predicted.**

- **Stability**: will this structure hold, or fall apart into other substances? Measured as how much energy it has compared to the best combination of competing structures (the *energy above the hull*).
- **Properties**: how well it conducts ions (batteries), absorbs light (solar cells), or resists heat.

**Where you meet it.** AI has proposed hundreds of thousands of possible new crystals, and labs in battery, semiconductor and catalyst research use such models to decide what to try next.

**What it is not.** It is not a recipe. Knowing a structure is stable says nothing about *how to make it*. Not every stable material is useful, and not every prediction is new.

**How to think about it.** Before AI, the reliable way to predict a material was a quantum-mechanical calculation, density functional theory (DFT), which takes hours per structure. A graph network is a fast imitation of DFT, trained on DFT results. It builds on [[ai-for-science]], where a network stands in for a slow, trusted method, and on [[gnn]] for the way atoms pass messages. The slow step that remains, making and measuring real samples, decides what actually counts.

?? Why are atoms and bonds a natural fit for a graph network?
- Atoms are always in a line.
- *A structure is a set of atoms (nodes) linked to neighbours (edges), which is exactly what a graph is.
- Graphs are cheaper than images.
- Bonds are numbers.
>> Graph networks work on nodes and links, and a crystal or molecule is just that.

## 3
**Stability, by hand.** A material is stable if it will not turn into something more favourable. Compare energies per atom for the compound A$_2$B against the best mixture of other substances with the same overall composition.

Suppose the best competing mixture has an energy of $-1.00$ eV per atom. A candidate with energy $-1.03$ eV per atom lies $0.03$ eV below it. That makes it a new, stable compound. A candidate at $-0.97$ eV per atom lies $+0.03$ eV above, so it would tend to break down into the mixture. This gap is the **energy above the hull**: stable if at or below zero, borderline if only slightly above (a few hundredths of an eV per atom).

**One round of message passing.** Take three atoms in a triangle, each described by a single number (say, how strongly it attracts electrons): $x_1 = 1$, $x_2 = 2$, $x_3 = 4$. Let each atom add up its neighbours' numbers and then combine with its own:

$$x_i' = x_i + \sum_{j \in \text{neighbours}(i)} x_j .$$

Then $x_1' = 1 + 2 + 4 = 7$, $x_2' = 2 + 1 + 4 = 7$, $x_3' = 4 + 1 + 2 = 7$. Every atom now carries information about the whole triangle. Real networks use learned functions instead of plain addition, include distances and angles, and repeat for several rounds, so each atom "sees" farther and farther.

**Reading out.** Add or average the final atom descriptions, and a small network turns that summary into one number: the predicted energy. Train by comparing to DFT energies and reducing the error.

?? A candidate crystal lies 0.05 eV per atom above the hull. What does that suggest?
- It is perfectly stable.
- *It would tend to break down into other, more favourable substances.
- It is a new metal.
- It must be cheap to make.
>> Positive energy above the hull means a competing combination has lower energy.

## 4
```python
import torch, torch.nn as nn
from torch_geometric.nn import CGConv, global_mean_pool   # crystal graph convolution

class CrystalNet(nn.Module):
    def __init__(self, node_dim=64, edge_dim=32, layers=3):
        super().__init__()
        self.embed = nn.Linear(92, node_dim)                       # one-hot-ish element features
        self.convs = nn.ModuleList(CGConv(node_dim, dim=edge_dim) for _ in range(layers))
        self.head = nn.Sequential(nn.Linear(node_dim, 64), nn.ReLU(), nn.Linear(64, 1))
    def forward(self, data):
        x = self.embed(data.x)
        for conv in self.convs:
            x = x + conv(x, data.edge_index, data.edge_attr)       # edge_attr encodes distance
        return self.head(global_mean_pool(x, data.batch)).squeeze(-1)   # energy per atom
```

**How real systems differ.**

- **Training data**: Materials Project and similar databases hold DFT results for well over a hundred thousand inorganic materials. GNoME grew its training set through an *active-learning* loop: predict, check promising candidates with DFT, add the results, retrain.
- **Better physics**: equivariant and interatomic-potential models (for example M3GNet and MACE) respect rotations and give forces as well as energies, so they can run molecular dynamics.
- **Generation**: diffusion-style models such as Microsoft's MatterGen (Zeni and colleagues, 2025) propose structures to order rather than only scoring candidates.
- **Verification**: shortlists are re-checked with DFT, then made and characterised (X-ray diffraction to confirm the structure).

**Failure modes.**

- **Disorder**: a prediction assumes atoms sit on neat sites, but real samples often mix atoms among sites.
- **Duplicates and near-copies**: many "new" structures turn out to be known or minor variants.
- **Kinetics**: a stable material may need conditions that cannot be reached, because competing phases form first.
- **Metric mismatch**: low energy above the hull does not mean good battery or magnet performance.

?? What is the purpose of the active-learning loop in GNoME?
- To avoid using DFT at all.
- *To use the network's predictions to choose which candidates to check with DFT, then add those results and retrain.
- To make the crystals in a robot lab.
- To reduce the number of atoms.
>> Each round turns expensive checks into better training data, so the network improves where it is most needed.

## 5
**Landmarks.** Xie and Grossman (2018) introduced crystal graph convolutional networks for predicting properties from atomic structure. Chen and Ong (2022) built M3GNet, a universal interatomic potential for the periodic table. Merchant and colleagues (2023) scaled graph networks with active learning to predict millions of new stable-looking crystals. Szymanski and colleagues (2023) connected predictions to a robotic synthesis lab. Zeni and colleagues (2025) presented MatterGen, a generative model for designing materials with desired properties.

**The debate.** Cheetham and Seshadri (2024) argued that, in the published lists, much of what was called new was disordered, already related to known compounds, or of unclear use, and that "discovery" should mean verified, useful, made. Some critics also questioned how conclusively the autonomous lab had identified its products. The exchange makes the point that both the prediction stage and the testing stage need independent scrutiny.

**What is hard now.**

- **Synthesis**: predicting *how* to make a compound, and whether it can be made at all.
- **Beyond stability**: predicting properties that matter, such as conductivity or strength, which depend on defects and processing.
- **Reliable benchmarks**: open tests that reward real discovery rather than rediscovery (Matbench Discovery, for example).
- **Closing the loop**: autonomous labs that decide the next experiment themselves.

Open: turning predicted materials into real, tested ones at scale, and measuring how many predictions are truly new and useful.

?? According to the critics, what should "discovery" of a material mean?
- A prediction on a computer.
- *A material that is genuinely new, actually made and shown to be useful.
- A list with a million entries.
- Any stable-looking structure.
>> Prediction is a lead, and the lab step is what turns a lead into a discovery.

@@ weather-ai
say: Networks trained on decades of weather records forecast the whole globe days ahead in about a minute, work that physics-based models need hours on a supercomputer to do.
mixup: AI weather models do not replace the physics models or the observations. They start from a picture of the atmosphere built by physics-based methods and real measurements, and they have learned patterns from the past, so they can struggle with weather unlike anything in their training years.
real: In 2023 Lam and colleagues at Google DeepMind published GraphCast in the journal Science. It forecasts weather worldwide up to 10 days ahead, on a grid of about 28 kilometres at the equator, in under a minute on a single Google TPU chip. It was more accurate than the European Centre for Medium-Range Weather Forecasts' leading deterministic system, HRES, on about 90% of the 1,380 quantities and lead times the authors tested.

## 1
Imagine a forecaster who has pinned up every daily weather map for forty years. Each morning she looks at today's map and thinks, "the last time the clouds and winds looked like this, six hours later the picture looked like that". She does not solve any equations. She has simply seen so many days that she can predict the next stretch from the pattern.

Then she does it again: from her six-hours-ahead map, she predicts the next six hours. Twelve, eighteen, and on, until she has a ten-day forecast.

An AI weather model works this way. The usual method, **numerical weather prediction**, solves the equations of the air on a supercomputer. The AI instead learned, from decades of records, how one picture of the atmosphere turns into the next, and it chains these steps together very fast.

?? How does an AI weather model produce a 10-day forecast?
- It reads tomorrow's newspaper.
- *It predicts the weather a few hours ahead, then uses that prediction as the starting point for the next step, and repeats.
- It looks up the same date last year.
- It asks a supercomputer to solve physics equations.
>> A chain of short learned steps adds up to a long forecast.

## 2
**AI weather prediction** means a trained network that takes the current state of the atmosphere (temperature, wind, humidity, pressure at many heights and places) and predicts the state a few hours later, then repeats the step to reach days ahead ([[ai-for-science]]).

**What it learns from.** Mostly **reanalysis** such as ERA5, a long record in which past observations are blended with a physics model to give a complete picture of the global weather, hour by hour, for decades.

**Where you meet it.** Weather services now use AI models alongside physics models. The European Centre for Medium-Range Weather Forecasts began running its own AI system, AIFS, as an operational product in 2025. Google, Huawei, NVIDIA and Microsoft have published models, and some of their forecasts feed apps and energy planning.

**What it is not.** It is not a replacement for observation. The starting picture still comes from satellites, balloons, aircraft and ground stations, assimilated with physics-based methods. And it is not a different kind of science: it learns the physics' behaviour from examples, not its equations.

**How to think about it.** A language model predicts the next token from the tokens so far ([[next-token]]); a weather model predicts the next state of the globe from the states so far. It is [[time-series]] forecasting on a planet. Because the Earth is a sphere with points that influence their neighbours, several models treat it as a graph, passing messages between nearby points ([[gnn]]); others use transformers ([[transformer]]). Because the weather is chaotic, one forecast is not enough, and good systems produce several, a set called an *ensemble*, to show the range of what might happen ([[ensembles]], [[uncertainty]]).

?? What is ERA5?
- A weather satellite.
- *A long record of global weather, rebuilt by combining observations with a physics model, used to train AI weather models.
- A type of neural network.
- A forecast for next year.
>> Reanalysis gives a complete, consistent history of the atmosphere to learn from.

## 3
**The size of the job.** At 0.25 degree resolution, the globe is a grid of $1{,}440 \times 721 = 1{,}038{,}240$ points, about a million. At each point the model holds several variables at many heights. A step is 6 hours, so a 10-day forecast is $10 \times 24 / 6 = 40$ steps, each using the output of the one before.

**Why errors grow.** If a model's forecast has a small error, it feeds that error into the next step. Imagine each step keeps the earlier error and adds a little of its own. Over 40 steps, the total can be large. The atmosphere is also chaotic: a small difference in the starting picture grows, which is why useful forecasts fade out after about one to two weeks, whatever the method.

**Scoring a forecast by hand.** Errors on a map should count in proportion to the area they cover. Grid points near the poles squeeze together, so we weight by $\cos(\text{latitude})$. Take three points with temperature errors of 1 K, 2 K and 3 K at latitudes 0°, 60° and 80°.

- Weights: $\cos 0° = 1$, $\cos 60° = 0.5$, $\cos 80° = 0.174$. Their mean is $1.674 / 3 = 0.558$, so scaled weights are $1.79$, $0.90$ and $0.31$.
- Plain RMSE: $\sqrt{(1 + 4 + 9)/3} = \sqrt{4.67} = 2.16$ K.
- Latitude-weighted: $\sqrt{(1.79 \times 1 + 0.90 \times 4 + 0.31 \times 9)/3} = \sqrt{2.73} = 1.65$ K.

The big error sits near the pole, where there is little area, so the weighted score is kinder.

**Skill against a baseline.** The simplest forecast is *persistence*: tomorrow equals today. If a model's RMSE is 1.5 K and persistence gets 3.0 K, the skill score is $1 - 1.5/3.0 = 0.5$. A forecast is only useful if it beats such baselines.

?? Why are errors weighted by cos(latitude) when scoring a global forecast?
- To make the numbers bigger.
- *Grid points near the poles cover less area, so they should count for less.
- Because temperature depends on cosines.
- To ignore the tropics.
>> Each grid cell should count in proportion to the area it represents.

## 4
```python
import torch

def rollout(model, prev, cur, forcings, steps=40):
    """Predict `steps` six-hour steps. prev and cur: states at t-6h and t.
    The model predicts the CHANGE over six hours, which is easier than the whole state."""
    out = []
    for t in range(steps):
        delta = model(torch.cat([prev, cur, forcings[t]], dim=1))   # forcings: sun angle, land/sea, time of day
        nxt = cur + delta
        out.append(nxt)
        prev, cur = cur, nxt
    return out
```

**How the main models differ.**

| Model | Idea |
|---|---|
| GraphCast (Google DeepMind) | Graph network on a mesh of points covering the globe, two earlier states in, one step out |
| Pangu-Weather (Huawei) | Transformer with 3D, Earth-aware attention; separate models for different step lengths |
| FourCastNet (NVIDIA) | Fourier-based neural operator on the grid |
| GenCast (Google DeepMind) | Diffusion model that samples many possible futures to make an ensemble |
| Aurora (Microsoft) | Large pretrained model, adapted to weather, air quality, ocean waves and storm tracks |
| AIFS (ECMWF) | Graph encoder and decoder around a transformer, run operationally |

**Training tricks.** Train first on single steps, then fine-tune on multi-step rollouts (GraphCast went up to 12 steps, three days) so the model learns to correct its own drift. Use latitude-weighted loss and weight the variables by how much they matter.

**Evaluation.** WeatherBench 2 (Rasp and colleagues, 2024) provides standard data and scores. Use RMSE for single forecasts, anomaly correlation, and probabilistic scores such as CRPS for ensembles. Check specific events, such as storm tracks, heatwaves and heavy rain, not only global averages.

**Failure modes.**

- **Blurring**: a model trained to minimise average error learns to hedge, so forecasts get smoother and weaker extremes as lead time grows.
- **Imbalance**: the output may not obey physical balances such as conservation laws.
- **Distribution shift**: trained on past climate, they may be less reliable in a warming world or in record-breaking events.
- **Dependence on the starting state**: poor initial data means poor forecasts.

?? Why do many models fine-tune on multi-step rollouts?
- To make the model smaller.
- *So the model learns to cope with the errors it feeds into its own later steps.
- To avoid using ERA5.
- Because a single step is always perfect.
>> Training on a chain of steps teaches the model to reduce error build-up.

## 5
**The leap.** Early deep-learning forecasts (such as FourCastNet, Pathak and colleagues, 2022) were fast but less accurate than physics models. Pangu-Weather (Bi and colleagues, 2023) and GraphCast (Lam and colleagues, 2023) matched or beat the leading physics-based system on many standard scores. GenCast (Price and colleagues, 2025) produced ensembles with a diffusion model and beat the leading physics-based ensemble on most scores tested ([[diffusion]]). Aurora (Bodnar and colleagues, 2025) showed a single large pretrained model could be adapted to many Earth-system tasks. Allen and colleagues (2025) went further with Aardvark Weather, which replaces the whole pipeline, from raw observations to forecast, with a learned system.

**Cautions.**

- Bonavita (2024) found that several machine-learned models produce forecasts that lose small-scale detail and fail to keep physical balances.
- Selz and Craig (2023) tested whether such a model shows the "butterfly effect", the growth of tiny errors in a chaotic system, and found that it did not reproduce it as the real atmosphere does. That suggests a model can be a good forecaster without having captured how the atmosphere really behaves.

**Open questions.**

- **Extremes**: tropical cyclone intensity, flash floods and record heat are rare, so there is little data to learn from. Careful tests on rare events matter more than average scores.
- **Longer ranges**: seasonal forecasts and climate projections are different problems, with changing conditions that the past does not cover.
- **Trust**: forecasters need to know when to trust a model and why, which depends on [[interpretability]] and honest uncertainty.
- **Physics and data together**: hybrid designs that keep conservation laws while learning from data.

Open: how far learned models can go beyond the weather they have seen, especially for extremes.

?? What did Selz and Craig (2023) examine?
- Whether AI forecasts are faster.
- *Whether an AI weather model reproduces the butterfly effect, the growth of tiny errors, as the real atmosphere does; it did not.
- How much electricity forecasts use.
- Whether ERA5 is correct.
>> A good score does not prove the model has learned the atmosphere's real dynamics.

@@ experience-replay
say: Experience replay stores past experiences in a memory and trains on random samples from it, so a learner reuses each experience many times and does not forget what it saw earlier.
mixup: Replay is not memorising the answers or looking things up at decision time. It is a way of shuffling the learner's own past into its training, so that today's experience does not wipe out yesterday's.
real: In 2015 Mnih and colleagues at DeepMind described the Deep Q-Network (DQN), which learned to play 49 Atari games from the pixels of the screen, using the same network design and settings for every game. It stored the last million frames of its own play in a replay memory and trained on random samples from it. In their tests, switching replay off made scores drop sharply.

## 1
A student has a lesson each day. If she studies only today's lesson and then moves on, she gradually forgets last week's. And if all of today's practice questions are about the same tiny topic, she over-learns that topic.

A better student writes each question on a flashcard and drops it in a box. Each evening she pulls a random handful from the box: some from today, some from last month. Each card is studied many times. The mix covers everything, and nothing is forgotten.

**Experience replay** gives a learning machine that box. Every time it acts, it files what happened: where it was, what it did, what it got, and where it ended up. Then it learns not from the latest event but from a random handful drawn out of the box.

?? What does the flashcard box represent in experience replay?
- The reward.
- *A memory of past experiences that the learner samples from at random.
- The neural network.
- The final goal.
>> Random draws from stored experience mix old and new lessons.

## 2
**Experience replay** is a memory buffer of past transitions: (situation, action, reward, next situation, whether it ended). While the learner keeps acting, it trains on random mini-batches drawn from this buffer, not only on the latest step ([[q-learning]], [[deep-rl]]).

**Three problems it solves.**

- **Correlation**: consecutive moments are nearly identical, such as thirty frames of the same corridor. Training on them in order makes learning unstable, as ordinary training expects examples to be shuffled ([[sgd]]).
- **Waste**: acting is often the costly part (a robot, a simulator, a game). Each experience would be used once and thrown away. Replay lets it be used many times.
- **Forgetting**: a learner trained only on recent data drifts to fit that data and loses earlier lessons. This is what happens to any [[online-learning|online learner]] as data arrives.

**Where you meet it.** Game-playing agents (DQN and its relatives), robots and control systems, and, as a general idea, any continual learner that mixes old examples back into new training.

**What it is not.** It is not [[rag]] or a memory the model reads when deciding. The buffer is only used during training. And it needs a learner that can learn from data collected by an older version of itself (off-policy), such as [[q-learning]], so it fits some methods and not others.

**How to think about it.** Replay turns a stream of events into something close to a shuffled dataset, which is what neural networks like. It is the bridge from learning online to learning in batches. It builds on [[q-learning]] (which can learn from old data) and [[online-learning]] (which forgets), and it is a key ingredient of [[deep-rl]].

?? Why does replay help when consecutive experiences are nearly identical?
- It makes them more similar.
- *Random draws from a large buffer break up the similarity, so each training batch is varied.
- It deletes duplicates forever.
- It reduces the number of actions.
>> A shuffled, mixed batch looks more like the independent examples that training expects.

## 3
**A buffer by hand.** Capacity 3. New experiences push out the oldest when it is full.

| Step | Experience added | Buffer after |
|---|---|---|
| 1 | $e_1$ | $e_1$ |
| 2 | $e_2$ | $e_1, e_2$ |
| 3 | $e_3$ | $e_1, e_2, e_3$ |
| 4 | $e_4$ | $e_2, e_3, e_4$ ($e_1$ dropped) |
| 5 | $e_5$ | $e_3, e_4, e_5$ |

At each step, the learner draws a random mini-batch from what is in the buffer.

**How many times is each experience used?** In the original DQN, the agent trained on a batch of 32 experiences once every 4 new steps. So for every new experience, 8 are sampled for training, and in the long run each stored experience is used about 8 times before it leaves. Without replay, each would be used once.

**Smarter sampling: prioritised replay.** Some experiences teach more: those where the prediction was most wrong (a big TD error $\delta$, see [[td-learning]]). Give each a priority $p_i = |\delta_i|$ and sample with probability $P(i) = p_i / \sum p$. Take three experiences with $p = 3, 1, 1$. Then $P = 0.6, 0.2, 0.2$.

Sampling the surprising ones more often skews the training data, so weights fix the bias: $w_i = 1/(N \cdot P(i))$, here $1/1.8 = 0.56$ for the first and $1/0.6 = 1.67$ for the others. Scaled so the largest is 1, they become $0.33, 1, 1$. The common surprising experience counts for less per draw, to compensate for being drawn more.

?? With priorities 3, 1 and 1, what is the chance of sampling the first experience?
- 1/3
- *0.6
- 0.2
- 1
>> 3 / (3 + 1 + 1) = 0.6.

## 4
```python
import numpy as np, torch, torch.nn.functional as F

class Replay:
    def __init__(self, cap, obs_dim):
        self.s  = np.zeros((cap, obs_dim), np.float32)
        self.s2 = np.zeros((cap, obs_dim), np.float32)
        self.a  = np.zeros(cap, np.int64)
        self.r  = np.zeros(cap, np.float32)
        self.d  = np.zeros(cap, np.float32)          # 1.0 if the episode truly ended
        self.i = self.n = 0; self.cap = cap
    def add(self, s, a, r, s2, d):
        i = self.i
        self.s[i], self.a[i], self.r[i], self.s2[i], self.d[i] = s, a, r, s2, d
        self.i = (i + 1) % self.cap                  # ring buffer: overwrite the oldest
        self.n = min(self.n + 1, self.cap)
    def sample(self, b):
        idx = np.random.randint(0, self.n, b)
        return [torch.as_tensor(x[idx]) for x in (self.s, self.a, self.r, self.s2, self.d)]

# one training step
s, a, r, s2, d = buf.sample(32)
with torch.no_grad():
    y = r + gamma * (1 - d) * target_net(s2).max(1).values   # slowly updated copy
q = q_net(s).gather(1, a[:, None]).squeeze(1)
loss = F.smooth_l1_loss(q, y)
```

**Typical DQN settings.** Buffer of 1 million transitions, batch of 32, one update every 4 steps, target network copied at long, fixed intervals, discount 0.99, learning starting only after an initial stretch of random play (tens of thousands of frames) has filled part of the buffer.

**Memory cost.** A stored Atari frame (84 by 84 pixels, one byte each) is about 7 KB, so a million frames take roughly 7 GB. Storing each frame once, and rebuilding stacks of four on the fly, avoids storing every frame four times.

**Design choices.**

- **Size**: too small and the buffer fills with near-duplicates and forgets; too large and it holds stale data from a much worse policy.
- **Prioritisation**: sample by surprise, with importance weights to correct bias.
- **N-step returns**: use rewards over several steps; they combine well with replay.
- **Distributed replay**: many actors fill one shared buffer while a learner trains (Ape-X, Horgan and colleagues, 2018).
- **Hindsight**: relabel failed attempts as successes at a different goal (Andrychowicz and colleagues, 2017).

**Failure modes.** Stale data from old policies, bugs with the done flag at episode ends, and a buffer swamped by uninformative moments. Watch the age of the oldest data, the spread of the sampled rewards, and the average TD error.

?? Why does a replay buffer for a deep Q-learner need a done flag in each transition?
- To count the steps.
- *So that, at the true end of an episode, the target uses only the reward and does not add the value of a non-existent next state.
- To mark the most important examples.
- To make samples random.
>> The target is $r + \gamma(1-d)\max Q$, which drops the future term when the episode ends.

## 5
**Origins.** Lin (1992) introduced experience replay for reinforcement learning with neural networks. Mnih and colleagues (2015) made it famous in DQN, with a target network to keep training stable. Schaul and colleagues (2016) introduced prioritised replay, and Hessel and colleagues (2018) combined it with other improvements in Rainbow. Andrychowicz and colleagues (2017) added hindsight replay for tasks with sparse rewards.

**What matters in replay?** Zhang and Sutton (2017) found that performance can be sensitive to buffer size, and that a very large buffer can hurt. Fedus and colleagues (2020) studied the pieces separately and found that larger buffers help when combined with multi-step returns, and that the age of the oldest data in the buffer also matters.

**Beyond reinforcement learning.** Rolnick and colleagues (2019) used replay to reduce forgetting in continual learning, and Chaudhry and colleagues (2019) found that even a tiny memory of past examples helps a lot. In language-model training, mixing earlier data into later stages serves the same purpose.

**The brain.** Wilson and McNaughton (1994) found that rats' hippocampal place cells replay sequences of earlier experience during sleep. McClelland, McNaughton and O'Reilly (1995) proposed that such replay lets the brain learn slowly from experience without overwriting what it already knows. Replay in AI was inspired in part by this idea.

Open: what to store and what to forget when memory is limited, how to correct for data that came from an old policy, and how to give a model lifelong learning without forgetting.

?? What did Fedus and colleagues (2020) find about experience replay?
- Replay never matters.
- *Buffer size and the age of the data matter, and larger buffers help most when combined with multi-step returns.
- Only prioritised replay works.
- Replay is useful only in supervised learning.
>> The benefits of replay depend on how much data is kept, how old it is, and the returns used.

@@ web-text
say: Language models learn from trillions of words of web pages, books and code, which is a large but uneven sample of what people have written, not a picture of everything people know.
mixup: "Trained on the internet" does not mean a model has read everything online. Most of the web is thrown away as junk or duplicates, much of what people know was never written down, and what remains leans towards some languages, regions and voices.
real: The GPT-3 paper (Brown and colleagues, 2020) listed what the model was trained on. The largest part was a filtered copy of Common Crawl, a public archive of web pages, which began as roughly 45 terabytes of compressed text and was cut down to about 570 gigabytes, around 410 billion tokens. Smaller sets of curated web text, books and English Wikipedia were added, and the better-quality sources were sampled more often than their size alone would suggest. The model saw about 300 billion tokens in all.

## 1
Imagine a gigantic library where anyone may leave anything they like. Some shelves hold great books. Others hold shopping lists, the same advert printed a million times, arguments, recipes, spam, school essays and computer code. Nobody checked it all.

A language model learns by reading a huge sample of that library. Its teachers cannot read it first, so they use software to take the good-looking parts and throw away the worst.

Whatever ends up on the shelves the model reads is what it will know and how it will sound. If a language is rare in the library, the model will know it less well. If a view is common, the model will tend to repeat it. **Web text** is the name for this raw material: trillions of words gathered from the public internet, plus books and code.

?? Why does the library the model reads matter so much?
- Because the model memorises the building.
- *The model learns the patterns of whatever it reads, so what is missing or over-represented shapes what it knows and how it speaks.
- Because it only learns spelling.
- It does not matter at all.
>> A model is a reflection of its data, including the gaps.

## 2
**Web text** is the large body of written material that language models learn from: public web pages, books, scientific papers, forums, encyclopaedias and source code ([[data]]). It is measured in [[tokens]], and modern models see from trillions of them during [[pretraining]].

**Where it comes from.**

- **Web crawls**: Common Crawl, a non-profit archive of billions of web pages gathered since 2008, is the base for most open training sets.
- **Curated sources**: Wikipedia, books, scientific articles, question-and-answer sites.
- **Code**: public repositories ([[code-data]]).
- **Licensed or private data**: deals with publishers, and data a company has the rights to ([[copyright]]).

**A sample, not the whole.** Think of the web as a [[sampling-stats|sample]] of human writing. It is skewed: more English than its share of speakers, more recent than old, more of the rich world than the rest ([[multilingual]], [[data-bias]]). Much knowledge, such as oral traditions, private conversations and paywalled text, is simply absent.

**Why it matters.** Models are only as good, and as fair, as their data. Today the amount of good public text is limited, and publishers and authors are making licensing deals and sometimes challenging the use of their work in court.

**What it is not.** It is not a database the model looks things up in. The model keeps patterns, not pages (though it can memorise some passages, see [[memorisation]]).

**How to think about it.** Raw web text is an enormous, messy supply. Before it becomes training data it passes through filtering ([[data-filtering]]), removal of repeats ([[dedup]]) and mixing ([[data-mix]]). The quantity sets what is possible, and the quality and mix decide what the model becomes. It builds on [[data]], [[tokens]] and [[sampling-stats]].

?? Why is the web best described as a sample of human writing?
- Because it contains every book ever written.
- *It leaves out much of what people know and favours some languages and voices over others.
- Because it is selected at random.
- Because it is small.
>> A sample can be large and still be unrepresentative.

## 3
**How big is a trillion tokens?** One token is about three-quarters of an English word. A 15-trillion-token training set is then

$$15 \times 10^{12} \times 0.75 \approx 1.1 \times 10^{13} \text{ words.}$$

- A typical book has about 80,000 words, so this is $1.1 \times 10^{13} / 8 \times 10^{4} \approx 140$ million books.
- A fast reader at 250 words a minute, reading 8 hours a day, reads $250 \times 60 \times 8 = 120{,}000$ words a day. It would take $1.1 \times 10^{13} / 1.2 \times 10^{5} \approx 9 \times 10^{7}$ days, about a quarter of a million years.

**How a web page becomes training text.** Here are the usual stages:

| Stage | What happens | Left |
|---|---|---|
| Crawl | Download pages as raw HTML | everything |
| Extract | Strip menus, adverts and code; keep the main text | a fraction of the bytes |
| Language filter | Keep the languages you want | fewer pages |
| Quality filter | Drop spam, gibberish and very short pages | fewer still |
| Deduplicate | Remove repeated or near-repeated text | fewer still |

The shares differ between projects, but the result is always a small fraction. GPT-3's pipeline, for example, went from about 45 terabytes of compressed crawl text to about 570 gigabytes.

**A mix, not one pot.** A model is usually trained on several sources in chosen proportions. The GPT-3 paper, for example, gave filtered Common Crawl about 60% of the sampling weight despite being 82% of the tokens, and gave small, high-quality sources such as Wikipedia about 3% of the sampling, so those were seen several times.

?? About how many words is 15 trillion tokens, if a token is three-quarters of a word?
- 15 trillion
- *About 11 trillion
- About 1 trillion
- About 150 billion
>> 15 × 0.75 = 11.25 trillion.

## 4
**Reading a crawl.**

```python
from datasets import load_dataset

# Stream a cleaned web dataset without downloading it all
ds = load_dataset("HuggingFaceFW/fineweb", name="sample-10BT",
                  split="train", streaming=True)
for i, row in enumerate(ds):
    print(row["url"], len(row["text"].split()), "words")
    if i == 4: break
```

**What the main public sets are.**

| Dataset | Size and note |
|---|---|
| Common Crawl | Raw archive of web pages, many petabytes in total and still growing; the starting point for most others |
| C4 (Raffel and colleagues, 2020) | A cleaned English crawl of about 156 billion tokens, made for the T5 model |
| The Pile (Gao and colleagues, 2020) | About 825 GiB mixing 22 sources, including books, code and papers |
| FineWeb (Penedo and colleagues, 2024) | About 15 trillion tokens of English web text, with its cleaning steps published |

**Practical issues.**

- **Extraction quality**: the choice of tool for pulling text out of HTML changes the result noticeably; tuned extractors keep more good text and fewer menus.
- **Licences and opt-outs**: respect `robots.txt` and published opt-outs, and keep a record of where each document came from ([[copyright]], [[data-governance]]).
- **Personal data**: scrub addresses, numbers and other private information ([[pii-scrub]]).
- **Contamination**: test questions that appear on the web can leak into training sets, so benchmark scores need checking ([[contamination]]).
- **Language balance**: English dominates, so other languages need extra collection or more weight ([[multilingual]]).

**Documenting the data.** Dodge and colleagues (2021) audited C4 and found, among other things, that its blocklist filter removed disproportionately more text from some communities. Keep a datasheet for every dataset you build.

?? Why do teams keep a record of where each document came from?
- To make the files smaller.
- *For licensing, privacy and bias checks, and to be able to remove data later.
- Because tokens need addresses.
- To speed up the GPUs.
>> Provenance makes it possible to audit, correct and respect the rights attached to data.

## 5
**Scale.** GPT-2 (2019) used about 40 GB of text from pages linked on Reddit. GPT-3 (2020) used around 300 billion tokens. Later open models grew to trillions: Meta's Llama 3 (2024) reported more than 15 trillion tokens.

**Running out.** Villalobos and colleagues (Epoch AI, 2022, updated 2024) estimated the stock of public human-written text at the order of hundreds of trillions of tokens, and projected that, at current growth in training-set size, it could be fully used between about 2026 and 2032. Responses include repeating data for several passes (Muennighoff and colleagues, 2023, found that a few repeats cost little), adding code, other languages and other forms of media, and generating text with models ([[synthetic-data]]).

**Whose text?** Court cases and licensing deals about training on books, news and images are under way in several countries ([[copyright]]). Publishers are also adding blocks and machine-readable opt-outs. Bender, Gebru and colleagues (2021) argued that very large web datasets over-represent dominant groups and warned against using size as a stand-in for diversity.

**The shrinking commons.** Longpre and colleagues (2024) at the Data Provenance Initiative found that, in just a year, many websites had added restrictions on crawlers, so the freely available part of the web is shrinking.

**A new feedback loop.** As more web text is itself written by models, future crawls contain more machine text, which may affect later models ([[synthetic-data]]).

Open: how to learn more from less text, how to compensate creators fairly, and how to represent the world's languages and ways of knowing in training data.

?? What did Longpre and colleagues (2024) find about the web?
- Websites have removed all text.
- *Many sites added restrictions against crawlers in a short time, shrinking the openly available data.
- Crawlers ignored all rules.
- The web has stopped growing.
>> Data that was easy to collect is becoming less so.

@@ data-filtering
say: Data filtering removes spam, repeats, gibberish and harmful pages from raw text before training, and better data usually beats more data.
mixup: Filtering is not just deleting the bad. Every rule or classifier makes a choice about what counts as good, and those choices decide whose writing, which dialects and which topics the model learns from.
real: In 2024 Penedo and colleagues released FineWeb-Edu, a subset of the FineWeb crawl chosen by an educational-quality score. A large language model rated about 450,000 web pages from 0 to 5 for how useful they are for teaching, a small classifier learned to imitate those ratings, and the classifier then scored the whole crawl. Keeping pages scoring 3 or more gave about 1.3 trillion tokens, and models trained on them did clearly better on knowledge and reasoning benchmarks than models trained on the unfiltered data.

## 1
Imagine you must feed a growing child, and you are given a warehouse of food of every kind. Some of it is fresh and good. Some is stale, some is a million copies of the same biscuit, and some is not food at all. You would not feed them from the warehouse unsorted. You would sort first.

Filtering does that sorting for an AI. Before a language model trains on web text, software goes through billions of pages and throws out the spam, the pages that are nothing but menus and adverts, the gibberish, the pages in the wrong language, and the content that would teach the model harmful habits.

It is a surprise to many people how much this matters. A model fed less, but cleaner, text can learn better than one fed a lot of junk.

?? Why can a smaller, cleaner training set beat a bigger, messier one?
- Because small is always better.
- *Junk wastes the model's learning on useless or harmful patterns, while clean text teaches useful ones.
- Because messy text is illegal.
- Because models cannot read long text.
>> Training time spent on bad data is time not spent on good data.

## 2
**Data filtering** is the set of steps that select which raw documents, and which parts of them, become training data. Raw web text is mostly spam, boilerplate, duplicates and low-quality writing ([[web-text]]).

**What gets filtered.**

- **Language**: identify the language and keep the ones you want ([[multilingual]]).
- **Quality**: drop gibberish, tiny fragments, keyword-stuffed pages and lists of links.
- **Repeats**: remove exact and near-duplicate text ([[dedup]]).
- **Harm**: remove adult and abusive content, and malware.
- **Personal data**: scrub names, emails, numbers ([[pii-scrub]]).

**Three kinds of filter.**

- **Rules**: simple tests such as "at least 50 words", "most lines end in punctuation", "not too many symbols".
- **Classifiers**: a small model trained to tell good pages from bad. The labels come from examples such as Wikipedia (good) versus random crawl (bad), or from a larger model's ratings.
- **Model-based scoring**: use a language model's own measure of how surprising a page is ([[perplexity]]).

**Why it matters.** Labs treat data quality as one of their biggest levers. It improves benchmark results and cuts the cost of training. But it carries a risk: whatever a filter throws away, the model never sees ([[data-bias]]).

**How to think about it.** Filtering is a funnel with a judge at each stage, and each judge has opinions. It builds on [[web-text]], which it cleans, and on [[data-bias]], which warns that the judge can be unfair. It feeds [[data-mix]], [[synthetic-data]] and [[poisoning]] defences.

?? What is the risk of a quality classifier trained on Wikipedia as the "good" example?
- It will keep too many pages.
- *It may reject good writing in styles, dialects or topics that Wikipedia does not cover.
- It will use too much memory.
- It makes pages longer.
>> A filter is only as fair as its definition of good.

## 3
**A filter by hand.** Apply four simple rules to five pages: at least 50 words; at least 80% of the characters are letters or spaces; fewer than 10% of lines are bullet points or menu items; and not on a spam list of words.

| Page | Words | Letters/spaces | Menu lines | Spam words | Keep? |
|---|---|---|---|---|---|
| Recipe blog | 420 | 96% | 4% | no | yes |
| Shop page | 90 | 85% | 55% | no | no (too many menu lines) |
| "BUY NOW!!!" ad | 30 | 60% | 0% | yes | no (too short, too many symbols, spam) |
| News article | 700 | 97% | 2% | no | yes |
| Forum post | 55 | 91% | 0% | no | yes (just passes) |

Two out of five pages remain obvious keepers, one is borderline, two are dropped.

**Teaching a classifier.** Suppose you rate 8 sample pages 0 to 5 for teaching value and the ratings are 5, 4, 4, 3, 2, 1, 0, 0. If you keep pages scoring 3 or more, 4 of 8 survive. If you raise the bar to 4, only 3 of 8 survive: cleaner, but smaller. FineWeb-Edu showed this trade-off on a large scale: the threshold of 3 kept about 1.3 trillion tokens, the threshold of 2 about 5.4 trillion tokens.

**Choosing the threshold.** Train small models on each version, and compare scores on benchmarks. The best threshold is the one that gives the best small model for the budget, not the one that looks cleanest.

?? A page has 700 words, 97% letters and spaces, 2% menu lines and no spam words. What do the four rules do?
- Remove it.
- *Keep it: it passes every test.
- Keep only half of it.
- Flag it as spam.
>> It meets all four conditions.

## 4
```python
import fasttext   # a fast, small text classifier library

# train.txt: one example per line, "__label__good <text>" or "__label__bad <text>"
model = fasttext.train_supervised(input="train.txt", lr=0.1, epoch=5, wordNgrams=2)

def keep(text, threshold=0.8):
    labels, probs = model.predict(text.replace("\n", " "))
    return labels[0] == "__label__good" and probs[0] >= threshold

def passes_rules(text):
    words = text.split()
    if not 50 <= len(words) <= 100_000: return False
    mean_len = sum(map(len, words)) / len(words)
    if not 3 <= mean_len <= 10: return False                  # Gopher-style rules
    lines = [l for l in text.splitlines() if l.strip()]
    if sum(l.rstrip().endswith((".", "!", "?", '"')) for l in lines) / max(len(lines), 1) < 0.2:
        return False                                          # not prose
    return True
```

**A typical pipeline.**

1. Extract the main text from HTML (for example with trafilatura).
2. Identify language (the fastText language-ID model).
3. Rule-based quality filters (the Gopher rules from Rae and colleagues, 2021, and the C4 rules: for example, keep lines ending in punctuation, drop pages with "lorem ipsum" or curly braces).
4. Deduplicate ([[dedup]]).
5. Classifier or model-scored quality, keep the top slice.
6. Safety and personal-data filters.

**Ablation is the judge.** Train small models, for example with a billion or two parameters on tens of billions of tokens, on each variant and compare them on a set of tasks. FineWeb (Penedo and colleagues, 2024) ran this kind of ablation for each step, and kept only the steps that improved the results.

**Failure modes.**

- **Over-filtering**: the model loses the languages, registers and topics the filter dislikes.
- **Classifier bias**: if "good" means "like Wikipedia", then casual, regional and non-Western writing is cut.
- **Filtering by blocklist**: removing every page with certain words also removes health, education and support pages for the groups concerned (Dodge and colleagues, 2021).
- **Benchmark tuning**: filters tuned to maximise benchmark scores can narrow the model's range.

?? Why do teams train small test models for each filtering choice?
- To save money on tokens in the final run.
- *To measure which choice actually produces a better model, instead of trusting what looks clean.
- Because small models are always correct.
- To avoid using classifiers.
>> The result of training is the only honest test of whether data is good.

## 5
**What the research shows.** Raffel and colleagues (2020) found that cleaning web text made the T5 models better, as did starting from a cleaned crawl. Rae and colleagues (2021) published the Gopher rules for quality filtering. Penedo and colleagues (2024) published FineWeb with open ablations, plus FineWeb-Edu using a classifier distilled from a large model's ratings. Li and colleagues (2024) built the DataComp-LM benchmark, which fixes the training recipe and compares data selections, and found that a simple fastText classifier trained on carefully chosen examples worked best among the options tested. Gunasekar and colleagues (2023) showed with the phi-1 model that "textbook quality" data could make a small code model strong with far less training.

**The cost of the judge.** Dodge and colleagues (2021) showed that blocklist filtering of C4 removed a larger share of text associated with some groups. Longpre and colleagues (2023) found that filtering out toxic text makes a model less likely to produce it but also worse at recognising it, so no setting is simply right ([[data-bias]], [[fairness]]).

**Models choosing data.** Using a model to judge each document is now routine. Open questions include how to avoid a loop in which today's model decides what tomorrow's model learns, how to measure diversity so that filtering for quality does not collapse it, and how to filter for *usefulness to a particular goal* instead of a global notion of quality.

**Data selection beyond quality.** Methods that choose documents because they move the model closer to a target skill, as in influence and gradient-based approaches, are early but promising.

Open: how to define and measure quality without hiding its biases, and how much of a model's ability is a property of its data rather than its architecture.

?? What did Dodge and colleagues (2021) show about C4's blocklist filter?
- It removed no useful text.
- *It removed a disproportionate amount of text from or about some communities, such as African American English.
- It only affected code.
- It made the data more balanced.
>> A crude filter can silently remove whole groups of writers.

@@ synthetic-data
say: Synthetic data is training text written by models. It is useful and cheap, but a model trained over and over on its own output can lose the rare cases.
mixup: Synthetic data is not automatically fake or useless. Checked, filtered and mixed with real data, it can teach models a lot. The danger comes from using model output blindly and repeatedly, which narrows the variety of what a model learns.
real: In 2024 Trinh and colleagues at Google DeepMind published AlphaGeometry in Nature. It was trained on 100 million synthetic geometry problems and proofs, generated by computer from scratch with no human-written examples. On a set of 30 olympiad geometry problems it solved 25, where the previous best program solved 10. The achievement showed how powerful generated data can be when an automatic checker can confirm the answers.

## 1
Imagine a teacher who runs out of exercise sheets. She writes new ones herself, in the same style, with answers. If she is careful and checks her answers, her pupils learn well. But if she copies yesterday's sheets, with small errors, and then tomorrow copies those, the mistakes pile up and the unusual, tricky questions slowly disappear.

**Synthetic data** is training material made by a computer model, usually a language model, instead of written by people. Labs use it because good human text is limited and costly, and because a model can write millions of examples on demand: practice problems, dialogues, explanations, code.

Used well, it fills gaps. Used carelessly, it can make a model more bland and less accurate, as every round of copying loses a little of the variety in the original.

?? What is the main risk of training a model again and again on its own outputs?
- It becomes too large.
- *It slowly loses the rare, unusual cases and variety of the original data.
- It stops using tokens.
- It gets faster.
>> Each round narrows the data, and the rare cases disappear first.

## 2
**Synthetic data** is data produced by a model or program, not collected from people or the world, and used to train another model ([[language-model]], [[augmentation]]).

**Why use it.**

- **Scarcity**: public human text is running low ([[web-text]]).
- **Coverage**: you can make examples of rare or dangerous situations, or in the exact format you need.
- **Verification**: for maths, code and logic, an automatic checker can confirm whether an answer is right, so only correct examples are kept.
- **Distillation**: a strong model's outputs can teach a smaller one ([[distillation]]).

**Where you meet it.** Labs train new models on examples written by older ones. Instruction data and fine-tuning sets are often generated this way ([[instruction-data]], [[ft-data]]). Textbook-style explanations, practice problems, reasoning traces, translations and image captions are all common.

**What it is not.** It is not a free supply of new knowledge. A model can only write what it has, in some form, already learned, plus anything added by tools, checkers or retrieved sources. The new value comes from filtering, checking and rewriting, not from the writing alone.

**The risk.** If models learn mostly from model-written text, then errors and blandness can pile up, a problem called **model collapse**.

**How to think about it.** Think of a photocopier. One copy of a good original is fine. A copy of a copy loses detail. The remedy is to keep the originals in the mix, and to put a quality gate between the machine that writes and the machine that learns. Generated data needs the same filtering as web data ([[data-filtering]]), or the model learns its own mistakes.

?? When is synthetic data most reliable?
- When nobody checks it.
- *When an automatic checker can verify answers, as with maths or code.
- When it is generated in a single huge batch.
- When it is entirely copied from one model.
>> Verified examples carry correct answers, not just plausible ones.

## 3
**Why rare cases vanish.** Suppose real data holds a common kind of case 90% of the time and a rare kind 10% of the time. A first model learns this from a large sample and generates 10 new examples, which become the training data for the next model. How likely is it that the rare kind does not appear at all in those 10?

$$P(\text{no rare case in 10}) = 0.9^{10} \approx 0.35.$$

So about one time in three, the next generation never sees the rare case, estimates its chance as 0%, and can never produce it again. That is permanent loss in a single step. With 100 examples per generation the chance falls to $0.9^{100} \approx 0.00003$, so bigger samples protect against sudden loss.

Even when the rare case survives, its estimated share wobbles from generation to generation. A share of 0.10 may become 0.07, then 0.12, then 0.03. Once it hits zero it stays there, so over many generations the data drifts to fewer and fewer kinds of case.

**What helps.**

- **Keep real data in the mix**: do not replace it, add to it.
- **Sample widely**: use varied prompts and raise diversity.
- **Filter hard**: keep only examples that pass a checker or a quality score.
- **Check the tails**: measure how well the rare cases are covered.

?? A generation produces 10 samples and a rare case has a 10% chance each time. About how likely is it that the rare case is missing from all 10?
- 10%
- *About 35%
- About 1%
- Never
>> $0.9^{10} \approx 0.35$.

## 4
```python
import numpy as np

def collapse_demo(p_rare=0.1, n=20, generations=30, runs=1000, seed=0):
    """Fit and resample a two-category distribution repeatedly; count how often the rare one dies out."""
    rng = np.random.default_rng(seed)
    died = 0
    for _ in range(runs):
        p = p_rare
        for _ in range(generations):
            p = rng.binomial(n, p) / n          # next model = frequencies seen in n generated samples
            if p == 0: died += 1; break
    return died / runs
```

Run it and watch the fraction grow with the number of generations and shrink with larger $n$.

**A practical pipeline.**

1. **Seed**: start from real examples, topics or documents.
2. **Generate**: prompt a strong model, with varied instructions, personas and formats.
3. **Verify**: run code against tests, check maths with a solver, or have another model grade the output ([[llm-judge]]).
4. **Filter and deduplicate**: remove near-duplicates and low-scoring items ([[dedup]]).
5. **Mix** with real data and measure on real held-out tests.

**Well-known uses.**

- **Instruction data**: Self-Instruct and Alpaca ([[instruction-tuning]]).
- **Textbooks**: Hugging Face's Cosmopedia, about 25 billion tokens of synthetic textbook-style text produced from open models.
- **Alignment data**: NVIDIA reported that about 98% of the alignment data for its Nemotron-4 340B model was synthetic.
- **Reasoning**: sample many solutions, keep the ones that reach a verified answer, and train on them ([[rl-verifiable]]).

**Pitfalls.**

- **Teacher mistakes** are inherited.
- **Style narrowing**: synthetic text sounds alike.
- **Contamination**: generated items can echo benchmark questions ([[contamination]]).
- **Licence terms**: some providers forbid using their outputs to train competing models.

?? In the collapse demo, how can you reduce how often the rare case dies out?
- Use fewer samples per generation.
- *Use more samples per generation, or keep real data in the mix.
- Add more generations.
- Lower the temperature to zero.
>> Bigger samples make losing a rare case in one step much less likely.

## 5
**Collapse.** Shumailov and colleagues (2024, Nature) showed that models trained recursively on their own output gradually lose the tails of the original distribution and end up producing narrower, more repetitive results. Dohmatob and colleagues (2024) analysed why. Gerstgrasser and colleagues (2024) showed that if you accumulate synthetic data alongside the real data, rather than replacing it, collapse can be avoided in their settings. So whether collapse happens depends on how the data is used, not just that it is synthetic.

**What works.** Gunasekar and colleagues (2023) trained the phi-1 code model partly on synthetic "textbooks" and exercises written by a larger model, and got strong results for its size. Trinh and colleagues (2024) trained AlphaGeometry on 100 million automatically generated proofs. Reasoning models are improved by training on their own verified solutions ([[reasoning]]).

**What is hard.**

- **Beyond the teacher**: can a model improve by training on its own data without a stronger teacher? It can when there is an external check, as in maths and code, but it is unclear in open-ended writing.
- **Diversity**: how to measure and preserve variety.
- **Evaluation**: telling real gains from learning the generator's habits.
- **Provenance**: knowing which data on the web is machine-made, so that future crawls can be handled properly ([[watermarking]]).

Open: how far models can improve on their own generated data, and what limits it.

?? According to Gerstgrasser and colleagues (2024), what can prevent model collapse?
- Using only synthetic data.
- *Accumulating synthetic data alongside the original real data instead of replacing it.
- Using a larger vocabulary.
- Stopping training early.
>> Keeping real data in the mix stops the tails from disappearing.

@@ dedup
say: Deduplication finds exact and near-identical documents among billions and removes the repeats, so a model learns more and memorises less.
mixup: Deduplication is not only about spotting identical files. The web is full of near-copies, such as the same article with a different header or a licence text pasted onto thousands of pages, and those are the hard ones to find at scale.
real: Lee and colleagues (2022) studied the standard C4 web dataset and found, for example, that a single 61-word English sentence appeared more than 60,000 times in it. They built tools to remove repeated text and showed that language models trained on the cleaned data emitted memorised text roughly ten times less often, and matched or beat the accuracy of models trained on the original data.

## 1
Imagine a school where one pupil hands out the same song lyric sheet to every class, and the song is on the board every morning. Soon all the pupils can recite it perfectly, but they have learned little else. Meanwhile the unusual poems that only appeared once are barely remembered.

A language model is like those pupils. If the same text appears thousands of times in its training data, it spends its learning on that text and can repeat it word for word. Text that appeared once barely makes a mark.

The web repeats itself a lot: licence notices, product descriptions copied between shops, the same news story on many sites. **Deduplication** is the clean-up that finds these repeats, including near-copies with a few changed words, and keeps one.

?? Why is repeated text a problem for a model?
- It makes files bigger.
- *The model memorises it, and the learning spent on repeats could have gone on varied text.
- It makes tokens longer.
- It is always wrong.
>> Repeats are over-weighted in training, so they get memorised at the expense of variety.

## 2
**Deduplication** removes repeated documents, or repeated passages inside documents, from a training set. Two kinds:

- **Exact**: byte-for-byte identical. Easy: compute a hash (a short fingerprint) of each document and keep one per fingerprint.
- **Near-duplicate**: almost the same, such as one page with a different sidebar, or an article with one paragraph edited. Needs a measure of how similar two documents are ([[similarity]]).

It can work at the level of whole documents, or at the level of long repeated strings inside documents (for example, any shared run of 50 tokens).

**Why it matters.** Models trained on deduplicated data learn at least as well, memorise less, and waste less compute ([[memorisation]]). That helps with privacy and copyright concerns, and keeps test questions that appear on the web from leaking into training ([[contamination]]).

**Where you meet it.** In every serious pretraining pipeline ([[web-text]]), right after quality filtering ([[data-filtering]]).

**What it is not.** It is not the same as quality filtering: a repeated page may be well written, and a unique page may be junk. And it is not always right to remove every repeat; a phrase such as a famous quotation may appear many times for good reasons.

**How to think about it.** The web repeats itself endlessly, and repeated text gets memorised. The challenge is cost: comparing every document with every other one is out of the question when there are billions, so dedup uses clever fingerprints that make similar documents land in the same bucket. It builds on [[similarity]], the way to measure how alike two documents are, and on [[distributed-data]], because the job is spread across many machines. It protects [[web-text]] from its own repetition.

?? Why can't we just compare every pair of documents among billions?
- Documents cannot be compared.
- *The number of pairs grows with the square of the number of documents, which is far too many.
- Pairs are always identical.
- It would delete all the data.
>> With billions of documents there would be quintillions of pairs, so we need shortcuts.

## 3
**Measuring overlap.** Cut each document into overlapping 3-word pieces (*shingles*) and compare the sets using the **Jaccard similarity**: the size of the overlap divided by the size of the union.

Document A: "the cat sat on the mat". Shingles: {the cat sat, cat sat on, sat on the, on the mat}.
Document B: "the cat sat on the sofa". Shingles: {the cat sat, cat sat on, sat on the, on the sofa}.

They share 3 shingles, and together they have $4 + 4 - 3 = 5$. So $J = 3/5 = 0.6$. A threshold of, say, 0.8 would call real near-duplicates; these two are similar but not duplicates.

**MinHash: a short fingerprint.** For each of many random hash functions, record the smallest hash value among a document's shingles. The chance that two documents share the same minimum equals their Jaccard similarity. So with 100 hash functions, the fraction that agree estimates $J$. A document becomes a list of 100 numbers, however long it is.

**Locality-sensitive hashing (LSH).** Split the 100 numbers into $b = 20$ bands of $r = 5$. Two documents are *candidates* if any one band matches exactly. The chance that a pair with similarity $s$ becomes a candidate is $1 - (1 - s^r)^b$:

| Similarity $s$ | Chance of being flagged |
|---|---|
| 0.3 | $1 - (1 - 0.00243)^{20} \approx 0.05$ |
| 0.5 | $1 - (1 - 0.03125)^{20} \approx 0.47$ |
| 0.8 | $1 - (1 - 0.328)^{20} \approx 0.9996$ |

The curve is steep around $s \approx (1/b)^{1/r} \approx 0.55$: near-copies are almost always caught, unrelated pages almost never. Only the flagged pairs are then checked properly.

?? What is the Jaccard similarity of two documents whose shingle sets share 3 items and have 5 items together?
- 3
- *0.6
- 0.4
- 5
>> Overlap divided by union: 3 / 5 = 0.6.

## 4
```python
from datasketch import MinHash, MinHashLSH

def signature(text, num_perm=128, n=5):
    words = text.lower().split()
    m = MinHash(num_perm=num_perm)
    for i in range(max(len(words) - n + 1, 1)):
        m.update(" ".join(words[i:i + n]).encode("utf8"))   # 5-word shingles
    return m

lsh = MinHashLSH(threshold=0.8, num_perm=128)
keep = []
for doc_id, text in docs:
    sig = signature(text)
    if not lsh.query(sig):          # no similar document already kept
        lsh.insert(doc_id, sig)
        keep.append(doc_id)
```

**At scale.** On a single machine this works for millions of documents. For billions:

1. Compute signatures in parallel (Spark, Ray or similar; see [[distributed-data]]).
2. Group by band hash across the cluster.
3. Build a graph in which candidate pairs are edges, and find connected components with union-find.
4. Keep one document per component.

**Exact substring dedup.** Lee and colleagues (2022) also used a suffix array, an index of every position in the text, to find any string of 50 or more tokens that occurs more than once, and removed the repeats. It catches repeated boilerplate that MinHash misses.

**Choices and trade-offs.**

- **Threshold**: 0.8 is common. Lower removes more but risks deleting distinct texts.
- **Scope**: per crawl snapshot or across all of them. Penedo and colleagues (2024) found for FineWeb that deduplicating across all snapshots made models worse than deduplicating each separately, probably because it removed more good data than it saved.
- **Semantic dedup**: embedding documents and removing those too close in meaning (SemDeDup, Abbas and colleagues, 2023).
- **Keep which copy?** Prefer the one with better quality or the most informative context.

**Failure modes.** Over-removal of legitimate repeats such as code licences and standard legal text; chains in which A matches B and B matches C joining unlike pages; and memory blow-ups from huge buckets that hold boilerplate.

?? Why does FineWeb deduplicate each crawl snapshot separately rather than all at once?
- Global dedup is impossible.
- *In their tests, global dedup removed more good data than it saved and made models worse.
- Snapshots do not contain repeats.
- It is cheaper in every case.
>> The authors found that per-snapshot deduplication gave better models in their ablations.

## 5
**Why repeats hurt.** Lee and colleagues (2022) showed that deduplication reduces verbatim memorisation. Kandpal, Wallace and Raffel (2022) linked repeated text to privacy risk: the more often a sequence appears in the training data, the more likely a model is to reproduce it. Hernandez and colleagues (2022) at Anthropic found that repeating even a small slice of the data many times could weaken a model so much that it performed like one with roughly half as many parameters.

**Not all repetition is bad.** Muennighoff and colleagues (2023) found that, when fresh data is limited, repeating it for a few passes (up to about four) is almost as good as new data, after which returns fall off. So the question is not "remove all repeats" but "avoid giving any text far more weight than it deserves".

**Smarter selection.** Abbas and colleagues (2023) removed semantically redundant examples with embeddings; Tirumala and colleagues (2023) combined deduplication with selection of examples that are prototypical or not. Both found that smaller, better-chosen sets could match training on more data.

**Open engineering problems.**

- **Trillion-token scale**: near-duplicate search over tens of trillions of tokens, repeated as data changes, is a hard distributed-systems problem.
- **Meaning, not text**: paraphrases and translations are duplicates in meaning but not in words.
- **Machine-made text**: pages generated from templates by models can be near-copies in style without sharing exact phrases ([[synthetic-data]]).
- **Right to forget**: when a document must be removed later, dedup records make it possible to find all its copies.

Open: how to measure and remove redundancy in meaning, at scale, without throwing away useful variety.

?? What did Muennighoff and colleagues (2023) find about repeating data?
- Repeating data always hurts.
- *When data is limited, a few repeated passes (up to about four) are almost as good as new data, then returns fade.
- Repeating works only for code.
- Repeating improves privacy.
>> Moderate repetition is fine; extreme repetition is where the harm lies.

@@ tokeniser
say: A tokeniser learns, from the training text itself, which pieces of words to use as tokens, so that common strings get short codes and rare words can still be spelled out.
mixup: A tokeniser is not part of the neural network, and it is not trained with it. It is built first, by a counting procedure, and then frozen. A model cannot easily change it later, which is why mistakes in it can last a model's whole life.
real: In April 2024 Meta released Llama 3 with a tokeniser of 128,256 pieces, up from the 32,000 of Llama 2. Meta reported that this encodes text more efficiently, giving up to about 15% fewer tokens than Llama 2 for the same text. Fewer tokens for the same words means cheaper, faster runs and more text fitting in the context window.

## 1
Imagine you are inventing a shorthand for a language. You count which letter groups come up most. "th", "ing" and "the" are everywhere, so each gets its own quick symbol. Rare groups are not worth a symbol; when they appear, you spell them out from the symbols you do have.

A **tokeniser** does this for a language model, and it learns the shorthand from the text itself. It starts with single letters (or bytes), notices which neighbouring pairs are most common, glues them into a new piece, and repeats thousands of times. The result is a list of pieces, the vocabulary.

Because the pieces came from the data, a tokeniser built on English text will know many English pieces and few from other languages. That is the same effect you would get if you invented your shorthand from a single book.

?? How does a tokeniser decide which pieces to include?
- A person lists them by hand.
- *It counts which neighbouring pieces occur most often in the training text and merges them.
- It copies a dictionary.
- It picks them at random.
>> The vocabulary comes from the statistics of the data.

## 2
**Building a tokeniser** means choosing the vocabulary of pieces and the rules for cutting text into them, before any model is trained. The model's [[tokens]] are then the entries on that list.

**The main methods.**

- **Byte-pair encoding (BPE)**: start from single characters or bytes, repeatedly merge the most frequent adjacent pair ([[bpe]]).
- **WordPiece**: similar, but picks merges that most increase the likelihood of the training text. Used in BERT.
- **Unigram**: start with a very large list of candidate pieces and prune away those that matter least, keeping the list that best explains the data. Used in SentencePiece models.

**What else gets decided.**

- **Vocabulary size**: from about 30,000 to 250,000.
- **Pre-tokenisation**: a first split on spaces and punctuation, so pieces do not cross word boundaries.
- **Special tokens**: markers for the start of a text, the end of a turn, a tool call.
- **Byte fallback**: so any input can be encoded and nothing is ever unknown.

**Why it matters.** The vocabulary decides how many tokens a text takes, which sets cost, speed and how much fits in the context window ([[context]]). It also decides which languages and kinds of text are cheap ([[multilingual]]).

**What it is not.** It is not a dictionary of words, and it is not learned by gradient descent.

**How to think about it.** This is compression: frequent strings get short codes and rare strings long ones, the same idea as measuring [[surprise]]. The shorter the code for the strings you see most, the fewer tokens a typical text needs. So a good tokeniser is a good model of the training text's frequent patterns. It builds on [[tokens]] and [[surprise]], and leads to [[bpe]] and to [[packing]], where tokenised documents are laid into batches.

?? Why would a tokeniser built from mostly English text be unfair to other languages?
- English has more letters.
- *It has few pieces for other languages, so their text is cut into many small pieces and costs more tokens.
- It refuses to read other scripts.
- It translates everything to English first.
>> Pieces come from the data, so under-represented languages get less efficient codes.

## 3
**BPE by hand.** Training words with their counts: "hug" 10, "pug" 5, "pun" 12, "bun" 4, "hugs" 5. Start from single letters.

Count adjacent pairs:

| Pair | Count |
|---|---|
| u g | 10 (hug) + 5 (pug) + 5 (hugs) = 20 |
| p u | 5 + 12 = 17 |
| u n | 12 + 4 = 16 |
| h u | 10 + 5 = 15 |
| g s | 5 |
| b u | 4 |

**Merge 1**: "u g" is most frequent, so create the piece **ug**. Now the words are: h ug (10), p ug (5), p u n (12), b u n (4), h ug s (5).

**Merge 2**: recount. "u n" is 16, the highest, so create **un**. Words: h ug (10), p ug (5), p un (12), b un (4), h ug s (5).

**Merge 3**: "h ug" is 10 + 5 = 15, the highest, so create **hug**. Words: hug (10), p ug (5), p un (12), b un (4), hug s (5).

The vocabulary is now: h, u, g, p, n, b, s, ug, un, hug.

**Using it on new words.** Apply the merges in the order learned. "bug" becomes b + ug. "pugs" becomes p + ug + s. "mug" contains "m", which is not in the vocabulary: with only these letters it would be unknown. That is why real tokenisers start from all 256 bytes, so every string can be spelled out.

**Counting efficiency.** The word "hugs" would be 4 tokens as letters, 2 as hug + s. Merges cut the length of common text, which is the whole point.

?? After the first merge, which piece is created in the example?
- hug
- *ug
- un
- bug
>> "u g" was the most frequent pair, with a count of 20.

## 4
```python
from tokenizers import Tokenizer, models, trainers, pre_tokenizers, decoders

tok = Tokenizer(models.BPE())
tok.pre_tokenizer = pre_tokenizers.ByteLevel(add_prefix_space=False)
tok.decoder = decoders.ByteLevel()
trainer = trainers.BpeTrainer(
    vocab_size=32_000,
    special_tokens=["<|endoftext|>"],
    initial_alphabet=pre_tokenizers.ByteLevel.alphabet(),   # all 256 bytes, so nothing is unknown
)
tok.train(files=["corpus.txt"], trainer=trainer)

ids = tok.encode("Tokenisation is surprisingly useful.").ids
assert tok.decode(ids) == "Tokenisation is surprisingly useful."   # always test the round trip
```

An alternative is SentencePiece: `spm.SentencePieceTrainer.train(input="corpus.txt", model_prefix="m", vocab_size=32000, model_type="bpe", character_coverage=0.9995)`.

**Choices that matter.**

| Choice | Effect |
|---|---|
| Vocabulary size | Bigger means fewer tokens per text but a bigger embedding table: 128,256 tokens with 4,096 numbers each is about 525 million parameters |
| Training sample | Mirror the mix the model will see: languages, code, maths; otherwise some are chopped into many tokens |
| Digits | Splitting numbers into single digits helps arithmetic; merging them saves tokens |
| Whitespace | Code needs efficient runs of spaces and tabs; early tokenisers wasted tokens on indentation |
| Normalisation | Unicode forms (such as NFKC) can merge look-alike characters, but may destroy information |

**Measure it.** *Fertility* is tokens per word. Compute it for each language you care about on a sample of real text. A value of 1.2 versus 3.5 is a threefold difference in cost.

**Failure modes.**

- **Glitch tokens**: a token that exists in the vocabulary but was almost never seen in the model's training, so its embedding is untrained and the model behaves oddly when it appears. Land and Bartolo (2024) built a method to find such under-trained tokens automatically.
- **Mismatch**: using a different tokeniser from the one the model was trained with silently ruins results.
- **Leaky formatting**: a trailing space or newline changes the tokens and so the prediction.

?? Why does a byte-level tokeniser never produce an unknown token?
- It skips unknown characters.
- *Every text is a sequence of bytes, and all 256 bytes are in its starting alphabet.
- It uses a dictionary of all words.
- It converts to English.
>> Anything can fall back to its bytes.

## 5
**Methods.** Sennrich, Haddow and Birch (2016) brought byte-pair encoding to translation. Kudo (2018) proposed the unigram language-model tokeniser and subword regularisation, which samples different segmentations of the same text during training; Kudo and Richardson (2018) released SentencePiece, which treats text as a raw stream with no need for pre-splitting.

**Does the tokeniser matter?** Rust and colleagues (2021) showed that how well a tokeniser fits a language strongly affects a multilingual model's performance in that language. Petrov and colleagues (2023) showed large differences in tokens needed for the same text across languages, which turn into differences in price and speed. Land and Bartolo (2024) showed that even big models contain tokens that were never properly learned.

**Beyond fixed vocabularies.** Liu and colleagues (2025) proposed SuperBPE, which lets pieces cross word boundaries, and reported fewer tokens and better results at equal training. Models that read bytes directly avoid a tokeniser altogether: ByT5 (Xue and colleagues, 2022) and the Byte Latent Transformer (Pagnoni and colleagues, 2024), which groups bytes into patches according to how predictable the text is.

**Open questions.**

- Can tokenisers be made fair across languages without losing efficiency for the major ones?
- Do tokenisers shape what models find easy, from spelling to arithmetic?
- Can a model's vocabulary be changed after training, without starting again?
- Will future models read raw bytes, or learn their own units?

Open: whether fixed vocabularies are a temporary convenience or a lasting design choice.

?? What does subword regularisation (Kudo, 2018) do?
- Fixes the tokenisation of every word forever.
- *Samples different valid ways to split the same text during training, so the model is less tied to one segmentation.
- Removes rare words.
- Doubles the vocabulary.
>> Showing several segmentations makes models less sensitive to exactly how text is cut.

@@ data-mix
say: A data mixture is the recipe for how much web text, code, books, maths and other languages a model sees, and the recipe shapes what the model becomes good at.
mixup: More data of one kind is not always better, and the mix is not just the proportions found in the raw collection. Small, high-quality sources are often given more weight than their size, and the best recipe can change as training goes on.
real: The Llama 3 paper (Meta, 2024) reported the final pretraining mix of its models: about 50% general knowledge, 25% mathematical and reasoning tokens, 17% code and 8% multilingual text. The team chose it by training many small models on different mixes, predicting how a large model would do on each, and then adjusting. In the last part of training they shifted weight towards the highest-quality data.

## 1
Think of a chef making a stew for a thousand people. The same ingredients in different amounts give very different dishes. Too much salt, and all you taste is salt. Too little spice, and it is bland.

Training a language model is cooking on a vast scale. The ingredients are kinds of text: web pages, books, computer code, mathematics, many languages. The chef decides how much of each. A model fed lots of code gets good at code. A model fed little maths struggles with maths. One fed almost only English will be clumsy in Hindi.

This choice of proportions is the **data mixture**. It is made before training starts, tested on small versions, and sometimes changed near the end of training.

?? What does the data mixture decide?
- The size of the screen.
- *How much of each kind of text, such as code, maths and web pages, the model sees.
- How fast the GPUs run.
- Which token is next.
>> The recipe sets which skills the model gets the most practice in.

## 2
A **data mixture** assigns a share of the training tokens to each source or domain: web text, code, books, scientific papers, maths, conversation, each language. It comes after cleaning and filtering ([[data-filtering]]), and decides what the model reads in what quantity.

**Why proportions matter.**

- **Skill**: a domain you under-feed is a skill you under-train. Code and maths text improve reasoning even for non-code questions.
- **Cost**: tokens are limited; every token spent on one domain is not spent on another.
- **Quality**: a small amount of excellent data can be worth showing several times.
- **Balance**: raw collections are dominated by whatever is most common on the web, usually English.

**Where you meet it.** Labs tune how much code, maths, chat and web text each model sees, and they report it in their papers.

**What it is not.** It is not the same as the size of each dataset. Real proportions are chosen, not inherited. And it is not a fixed thing: modern training often changes the mixture over time, for example a final stage focused on high-quality data.

**How to think about it.** Training data is a budget. You have a limited number of tokens, and the mix is how you spend them. Mixes are found by experiment, because nobody can say in advance exactly how much code is the right amount. Experiments on small models then predict the large one. It builds on [[data-filtering]], which supplies the clean sources, and on [[web-text]] and [[code-data]] for what those sources hold. See also [[multilingual]] for the language balance, and [[scaling]] for how the experiments transfer upwards.

?? Why might a lab give a small, high-quality dataset more weight than its share of the total?
- Because it is cheaper.
- *Showing excellent data several times can be worth more than adding more average data.
- To make training shorter.
- Because small datasets are always correct.
>> Quality can matter more than quantity, within limits.

## 3
**Turning percentages into tokens.** A run of 15 trillion tokens with the Llama 3 mix:

| Domain | Share | Tokens |
|---|---|---|
| General knowledge | 50% | 7.5 trillion |
| Maths and reasoning | 25% | 3.75 trillion |
| Code | 17% | 2.55 trillion |
| Multilingual | 8% | 1.2 trillion |
| **Total** | 100% | 15 trillion |

**Repeats.** Suppose you have only 1 trillion unique tokens of code but the mix wants 2.55 trillion. Then each code token is seen $2.55 / 1 = 2.55$ times, that is, 2.55 *epochs*. A few passes over good data are usually fine; many passes are not (see [[dedup]]).

**Balancing languages with a temperature.** Suppose a collection has 90% of its text in language A and 10% in language B. Sampling in proportion gives B only 10% of the training. Instead, sample with probability proportional to $n_i^{\alpha}$, with $\alpha = 0.5$:

- $\sqrt{0.9} = 0.949$ and $\sqrt{0.1} = 0.316$. Their sum is $1.265$.
- Probabilities: $0.949 / 1.265 = 0.75$ for A and $0.316 / 1.265 = 0.25$ for B.

Language B rises from 10% to 25%. Smaller $\alpha$ pushes the mix closer to equal. The mT5 model used $\alpha = 0.3$ for this purpose.

**Checking.** After training small models with each mix, look at the loss and benchmark scores per domain. If code loss improves but general knowledge drops, you have moved too far.

?? With a mix of 17% code and 15 trillion tokens, how many code tokens are used?
- 1.7 trillion
- *2.55 trillion
- 17 trillion
- 255 billion
>> 0.17 × 15 trillion = 2.55 trillion.

## 4
```python
from datasets import load_dataset, interleave_datasets

names = ["web", "code", "maths", "multilingual"]
probs = [0.50, 0.17, 0.25, 0.08]
streams = [load_dataset("json", data_files=f"{n}/*.jsonl", split="train", streaming=True)
           for n in names]
mixed = interleave_datasets(streams, probabilities=probs, seed=0,
                            stopping_strategy="all_exhausted")   # smaller sources repeat
```

**Finding the mix.**

| Method | Idea |
|---|---|
| Hand-tuning | Try several mixes on small models; choose by benchmark results |
| DoReMi (Xie and colleagues, 2023) | Train a small proxy model, use it to find domain weights that reduce the worst domain's excess loss, then train the big model with them |
| RegMix (Liu and colleagues, 2024) | Train many tiny models on random mixes, fit a regression to predict loss from the mix, pick the best, and scale up |
| Mixing laws (Ye and colleagues, 2024) | Fit a formula for how loss in each domain depends on the mix |
| Annealing | In the last phase, upweight the best data and lower the learning rate |

**Practical advice.**

- **Evaluate per domain**: a single overall loss hides trade-offs.
- **Cap epochs**: set a maximum number of repeats per source.
- **Watch for contamination** between domains and with benchmarks ([[contamination]]).
- **Be careful transferring**: the best mix for a small model is not always the best for a large one, and the best mix depends on the amount of training.
- **Record everything**: with the mix in the model card, results can be explained and reproduced ([[model-cards]]).

**Failure modes.** A domain's quality is below the threshold so it adds noise; the code share crowds out natural-language skill; the mix is tuned to benchmarks that do not reflect real use; and late-stage changes cause loss spikes ([[loss-spikes]]).

?? What is the point of the "annealing" stage at the end of training?
- To make the model smaller.
- *To raise the weight of the highest-quality data while the learning rate falls, giving a final boost.
- To restart from scratch.
- To remove the mixture.
>> Ending on the best data lets the model settle on it.

## 5
**Found by search.** Xie and colleagues (2023) reported that DoReMi, using a small proxy model, improved average few-shot accuracy of an 8-billion-parameter model by several percentage points over default weights and reached the baseline's accuracy in about 2.6 times fewer training steps. Liu and colleagues (2024) showed RegMix could find strong mixes cheaply from many tiny runs. Ye and colleagues (2024) proposed data mixing laws that predict performance from the mix.

**Repeats and limits.** Muennighoff and colleagues (2023) found that up to about four passes over the same data are nearly as good as new data, which sets how far small, good sources can be upweighted.

**Upweighting at the end.** Blakeney and colleagues (2024) found that increasing the share of high-quality, domain-specific data towards the end of training gave gains, and Meta used a similar late-stage "annealing" for Llama 3.

**A field in itself.** Albalak and colleagues (2024) surveyed methods for selecting and mixing data for language models and described how fast this area is moving.

**What is unresolved.**

- **Transfer across scale**: whether a mix found on small models holds at a hundred times the size.
- **Dynamic mixtures**: when to change the mix during training, and by how much.
- **Beyond benchmarks**: mixes tuned for test scores may not give the best behaviour in real use.
- **Fairness**: which languages and communities get weight, and who decides ([[data-bias]]).

Open: a principled theory of the mix, so that choosing it becomes prediction instead of trial and error.

?? What did Muennighoff and colleagues (2023) find that limits how much a small, good dataset can be upweighted?
- Repeating data has no cost at all.
- *Beyond about four passes over the same data, extra repeats are worth much less than new data.
- Good data should never be repeated.
- Only code can be repeated.
>> Moderate repetition is nearly as good as fresh data, but returns fade quickly.

