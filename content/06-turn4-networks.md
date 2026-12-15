@@ neuron
say: An artificial neuron multiplies each input by a weight, adds them up with a bias, and bends the total; it is the smallest working part of a neural network.
mixup: An artificial neuron is a cartoon of a brain cell, not a model of one. A real neuron fires in electrical spikes, changes chemically and is one of about 86 billion in your head; the artificial one is a single line of arithmetic.
toy: neuron
real: The idea made headlines in July 1958, when Frank Rosenblatt demonstrated a learning "perceptron" simulated on an IBM computer. By 1960 his team at the Cornell Aeronautical Laboratory had built it as a machine, the Mark I Perceptron: a 20-by-20 grid of 400 light sensors wired to artificial neurons whose weights were physical dials, potentiometers turned by small electric motors whenever the machine got an answer wrong. It is now in the Smithsonian.

## 1
You are deciding whether to go to the park. You ask yourself three questions. Is it sunny? Is it the weekend? Is homework due tomorrow?

Each answer matters a different amount. Sunshine pushes you towards the park. The weekend pushes a little. Homework pulls hard the other way. You add up the pushes and pulls, and if the total is big enough, you go.

That is an **artificial neuron**. It takes a few numbers in, gives each one an importance called a **weight**, adds them up, and turns the total into an answer. On its own it can only make one simple decision. Joined together by the thousands and millions, neurons can recognise faces and write sentences.

Try it above: switch the questions on and off, and move the weights.

?? In the park example, what does a weight do?
- It stores the answer to the question.
- *It says how much one input should push the decision, and in which direction.
- It counts how many questions there are.
- It decides which question to ask first.
>> A big positive weight pushes strongly towards yes; a negative weight pushes towards no.

## 2
An **artificial neuron** computes

$$z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n + b, \qquad a = f(z)$$

- $x_1 \dots x_n$: the inputs, a [[vector]].
- $w_1 \dots w_n$: the **weights**, one per input.
- $b$: the **bias**, how keen the neuron is before it sees anything.
- $f$: the [[activation]], a simple bend such as the [[sigmoid]], which squashes any total into 0 to 1.

The weights and the bias are the neuron's [[parameters]]. Nobody sets them by hand in a real system: training finds them from examples.

A single neuron is a tiny [[model]] with one big limit. Its decision boundary is a straight line (a flat plane, in more dimensions). It can learn "sunny and weekend", but not "exactly one of the two", because no single straight line separates those cases. That limit is why neurons are stacked into [[layer|layers]] and [[network|networks]].

?? Why can a single neuron not learn "exactly one of two things is true"?
- It has too few weights.
- *Its decision boundary is a single straight line, and those cases cannot be split by one line.
- It cannot add negative numbers.
- The sigmoid only works for two inputs.
>> The cases "both" and "neither" sit on opposite corners from "only one", and no straight line separates the corners that way.

## 3
**A worked decision.** Take the toy's settings: weights $1.5$ (sunny), $1$ (weekend), $-2.5$ (homework), bias $-0.5$.

Sunny weekend, no homework: inputs $(1, 1, 0)$.

$$z = 1.5 + 1 + 0 - 0.5 = 2.0, \qquad \sigma(2.0) = \frac{1}{1 + e^{-2}} \approx 0.88$$

An 88% yes: park.

Add homework: $(1, 1, 1)$ gives $z = 2.0 - 2.5 = -0.5$ and $\sigma(-0.5) \approx 0.38$. Stay in.

**How the old perceptron learned.** Rosenblatt's rule used a hard step instead of a smooth bend (output 1 if $z > 0$, else 0) and changed the weights only after a mistake:

$$w_i \leftarrow w_i + \eta\,(y - \hat y)\,x_i$$

Suppose the neuron said "stay in" ($\hat y = 0$) for $(1, 1, 1)$, but you did go ($y = 1$). With $\eta = 0.5$, every weight whose input was on rises by $0.5$: the homework weight moves from $-2.5$ to $-2$. Weights for inputs that were off do not move, because they did not cause the mistake.

?? With inputs (1, 0, 1), weights (1.5, 1, −2.5) and bias −0.5, what is the total z?
- 2.0
- *−1.5
- 0.5
- −2.5
>> 1.5 × 1 + 1 × 0 + (−2.5) × 1 − 0.5 = −1.5.

## 4
A neuron is a dot product plus a bias, then a function:

```python
import numpy as np
x = np.array([1., 1., 0.])            # inputs
w = np.array([1.5, 1.0, -2.5])        # weights
b = -0.5
z = w @ x + b                          # 2.0
a = 1 / (1 + np.exp(-z))               # 0.88

# A layer is many neurons sharing the same inputs: one matrix multiply
W = np.random.randn(128, 3) * 0.1      # 128 neurons, 3 inputs each
B = np.zeros(128)
A = np.maximum(0, W @ x + B)           # ReLU on all 128 at once
```

That second block is why AI runs on [[gpu|GPUs]]: a layer of neurons is one [[matrix]] multiplication, and a GPU does thousands of multiply-and-adds in parallel.

**Choice of bend.**

- **Sigmoid** (0 to 1): smooth, but flat at both ends, so its gradient almost vanishes for large totals and learning stalls ([[vanishing]]).
- **ReLU**, $\max(0, z)$: cheap, and its gradient is 1 whenever it is active. The default in most networks since about 2011. A neuron stuck at negative totals gets no gradient and can "die".
- **GELU** and **SwiGLU**: smooth relatives of ReLU, used inside most [[transformer|transformers]].

**Starting values matter.** Weights start small and random ([[initialisation]]). If every neuron started identical, they would all learn the same thing.

?? Why is a whole layer of neurons computed as one matrix multiplication?
- Because each neuron needs its own computer.
- *Each neuron takes a dot product of the same input vector with its own weight row, and stacking the rows makes a matrix.
- Because matrices are smaller than vectors.
- Because the activation function requires it.
>> Row i of the weight matrix is neuron i's weights; multiplying the matrix by the input computes every neuron's total at once.

## 5
**Origins.** McCulloch and Pitts (1943) described a logical neuron: inputs on or off, a threshold, an output. It could compute logic but not learn. Rosenblatt (1958) made the weights adjustable and gave a learning rule; Novikoff (1962) proved the rule always finds a separating line in a finite number of steps when one exists.

**The winter.** Minsky and Papert's book *Perceptrons* (1969) set out precisely what single-layer perceptrons cannot compute, such as whether exactly one of two inputs is on. It is often blamed for a long fall in funding for neural networks; the way out, multi-layer networks trained by [[backprop|backpropagation]], became practical in the 1980s.

**How far from biology?** Very. Beniaguev, Segev and London (2021) trained artificial networks to copy the input-output behaviour of a single detailed model of a cortical neuron, and needed a network five to eight layers deep to do it. Spiking neural networks and neuromorphic chips try to keep more of the biology, mainly to save energy.

**Open questions.** Which parts of real neurons matter for intelligence, and which are biological accident? Can learning rules that work locally, as synapses seem to, match backpropagation at scale?

?? Which work set out precisely what single-layer perceptrons cannot compute?
- *Perceptrons, by Minsky and Papert (1969).
- The Organization of Behavior, by Hebb (1949).
- Computing Machinery and Intelligence, by Turing (1950).
- Deep Learning, by Goodfellow, Bengio and Courville (2016).
>> Minsky and Papert's 1969 analysis of single-layer limits is widely linked to the first slowdown in neural network research.

@@ network
say: A deep neural network stacks layers of neurons so that each layer builds on the one before, turning raw input into more and more useful descriptions.
mixup: "Deep" means many layers, not deep understanding. And bigger is not automatically better: extra depth helps only with enough data, the right training tricks and enough computing power.
real: In 2012 a deep network called AlexNet, from Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, entered the ImageNet image-recognition contest and got the top-five error down to 15.3%, against 26.2% for the next best entry. It had about 60 million parameters and 650,000 neurons, and was trained for five to six days on two ordinary gaming graphics cards. Within a few years almost every image system had switched to deep networks.

## 1
How do you recognise your friend's face in a crowd? You don't compare every dot of colour. First you notice edges and colours, then shapes such as an eye or a curve of hair, then a whole face, then whose face it is.

A **deep neural network** works in a similar spirit. It is built from layers of artificial [[neuron|neurons]]. The first layer sees the raw numbers, such as the pixels of a photo. Each later layer looks at what the layer before it found, and combines it into something more useful. Early layers pick up simple patterns; later layers pick up whole objects.

"Deep" just means there are many layers. Nobody tells each layer what to look for: the network discovers that for itself during training.

?? What does each layer of a deep network work with?
- The original photo, every time.
- *What the layer before it found, which it combines into something more useful.
- A list of rules written by a programmer.
- Only the final answer.
>> Each layer builds on the previous one's output, so descriptions get richer as you go deeper.

## 2
A **deep neural network** is a chain of [[layer|layers]]. Each layer takes a [[vector]] in, multiplies it by a weight [[matrix]], adds a bias, and applies an [[activation]]:

$$h_1 = f(W_1 x + b_1), \quad h_2 = f(W_2 h_1 + b_2), \quad \dots, \quad \hat y = W_L h_{L-1} + b_L$$

- **Input layer**: the raw data, such as pixels or word [[embedding|embeddings]].
- **Hidden layers**: everything in between. Their outputs are the network's own [[representation|representations]].
- **Output layer**: the prediction.

**Why the bend matters.** Without activations, stacking layers achieves nothing: two linear steps combine into one linear step. The bend between layers is what lets depth build complex shapes.

**Training.** All the weights in all the layers are learned together, by [[backprop|backpropagation]] and [[gradient-descent|gradient descent]], to make the [[loss]] small. That is called training end to end.

A network is a kind of [[model]]: a [[function]] with millions or billions of adjustable [[parameters]].

?? Why does a deep network need an activation function between layers?
- To make the network run faster.
- *Without it, any stack of layers collapses into a single linear step and depth adds nothing.
- To stop the weights from changing.
- To turn the output into words.
>> A linear map of a linear map is still linear; the bend is what gives depth its power.

## 3
**Solving what one neuron could not.** A single neuron cannot say "exactly one of two inputs is on" (XOR). Two hidden neurons can. Use a step: output 1 if the total is above 0.

- Hidden neuron A: $x_1 + x_2 - 0.5$ (on if at least one input is on: OR).
- Hidden neuron B: $x_1 + x_2 - 1.5$ (on only if both are on: AND).
- Output: $A - B - 0.5$ (on if OR but not AND).

| $x_1$ | $x_2$ | A | B | Output |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 |

The hidden layer has built two new features, OR and AND, out of which the answer is a straight-line decision.

**Counting parameters.** A network for 28-by-28 images of digits: 784 inputs, a hidden layer of 128 neurons, 10 outputs.

- Hidden layer: $784 \times 128$ weights plus 128 biases $= 100{,}480$.
- Output layer: $128 \times 10$ weights plus 10 biases $= 1{,}290$.
- Total: $101{,}770$ parameters.

?? In the digit network above, how many parameters does the hidden layer have?
- 128
- 784
- *100,480
- 101,770
>> 784 inputs × 128 neurons = 100,352 weights, plus 128 biases.

## 4
```python
import torch.nn as nn
model = nn.Sequential(
    nn.Flatten(),
    nn.Linear(784, 128), nn.ReLU(),
    nn.Linear(128, 128), nn.ReLU(),
    nn.Linear(128, 10)          # one score per digit
)
print(sum(p.numel() for p in model.parameters()))   # 118,282
```

**What the layers learn.** Zeiler and Fergus (2013) showed what each layer of an image network responds to: edges and colour blobs first, then textures, then parts such as eyes and wheels, then whole objects. Language models build up from word pieces to grammar to meaning in a similar way.

**Making deep networks trainable.** For decades, networks deeper than a few layers would not train. The fixes that changed that:

- **ReLU** activations, whose gradients do not shrink ([[activation]]).
- **Careful starting weights** that keep signals the right size ([[initialisation]]).
- **Normalisation** of each layer's outputs ([[normalisation]]).
- **Skip connections** that add a layer's input to its output, so gradients flow straight through ([[residual]]). They let He and colleagues train networks with more than 100 layers in 2015.
- **Dropout**, switching neurons off at random during training to prevent [[overfitting]] ([[dropout]]).

**Depth or width?** Deeper networks can express some functions with far fewer neurons than shallow ones; wider layers are easier to run in parallel. Modern designs balance both.

?? What does a skip (residual) connection do?
- It removes a layer from the network.
- *It adds a layer's input to its output, so information and gradients can flow straight through.
- It skips training for that layer.
- It doubles the learning rate.
>> The layer then only has to learn a change to its input, and very deep stacks become trainable.

## 5
**Can a network represent anything?** The universal approximation theorems (Cybenko, 1989; Hornik, 1991) show that a network with just one hidden layer can approximate any continuous function on a bounded region as closely as you like, given enough neurons ([[universal-approx]]). "Enough" can be astronomically many. Depth helps: Telgarsky (2016) built functions that a deep network represents with few neurons but a shallow one needs exponentially many to match.

**Why does it generalise?** Modern networks often have more parameters than training examples and can memorise random labels (Zhang and colleagues, 2017), yet on real data they generalise well. Belkin and colleagues (2019) described "double descent": test error falls, rises near the point where the model can just fit the data, then falls again as the model grows. Frankle and Carbin (2019) found that large networks contain small subnetworks which, trained from the same starting weights, reach similar accuracy: the "lottery ticket hypothesis".

**What is inside?** Interpretability research finds that single neurons often respond to several unrelated things. Elhage and colleagues (2022) argued that networks store more features than they have neurons by overlapping them, which they called superposition ([[interpretability]]).

Open: a full theory of why overparameterised networks trained by gradient descent find solutions that generalise.

?? What do the universal approximation theorems show?
- Deep networks always generalise.
- *A network with one hidden layer can approximate any continuous function closely, given enough neurons.
- Every network can be trained in one step.
- Networks need at least 100 layers to be useful.
>> They are statements about what can be represented, not about how easily it can be learned or how many neurons it takes.

@@ backprop
say: Backpropagation works out how much each weight in a network contributed to the error by running the chain rule backwards, so that every weight can be nudged at once.
mixup: Backpropagation is not the learning itself. It only computes the gradient; gradient descent then uses that gradient to change the weights. And nobody has shown that the brain learns this way.
real: At Bell Labs in 1989, Yann LeCun and colleagues used backpropagation to train a network to read handwritten zip codes. Its descendants were built into cheque-reading machines for banks, deployed commercially from 1993; LeCun's own account is that by the early 2000s the system was reading between 10 and 20% of all cheques written in the United States.

## 1
A relay team loses a race by two seconds. The coach wants to know who to help. She starts at the finish line and works backwards: the last runner lost half a second, partly because the baton arrived late; the third runner lost more, partly because of a slow handover from the second; and so on, back to the start.

**Backpropagation** does this for a neural network. After the network makes a guess and sees how wrong it was, it works backwards from the answer, layer by layer, and gives every weight a share of the blame. Weights that caused a lot of the mistake get changed a lot; weights that did not matter barely move.

Doing this for millions of weights at once, in one backward sweep, is what makes training large networks possible.

?? In which direction does backpropagation pass through the network?
- From the input to the output.
- *From the error at the output back towards the input.
- In a random order.
- It only looks at the last layer.
>> It starts from the error and carries the blame backwards, layer by layer.

## 2
Training needs the [[gradient]] of the [[loss]] with respect to every weight: how much the loss would change if that weight moved a little. **Backpropagation** computes all of them efficiently.

1. **Forward pass.** Run the input through the network, keeping every layer's output.
2. **Loss.** Compare the prediction with the right answer.
3. **Backward pass.** Starting from the loss, apply the [[chain-rule|chain rule]] layer by layer: the sensitivity of the loss to a layer's output, multiplied by how that output depends on the layer's weights and inputs.

The trick is reuse. Each layer's backward step reuses the result from the layer above, so the whole backward pass costs only a small multiple of the forward pass, whether the network has a thousand weights or a trillion.

Backpropagation hands the gradients to [[gradient-descent|gradient descent]], which takes the step. Together they are the core of the [[training-loop|training loop]].

?? What does backpropagation hand to gradient descent?
- The training data.
- *The gradient of the loss with respect to every weight.
- The final prediction.
- A new learning rate.
>> Backprop answers "which way, and how much"; gradient descent takes the step.

## 3
**A worked backward pass.** A network with two weights: $h = w_1 x$, then $\hat y = w_2 h$. Loss $L = (\hat y - y)^2$.

Start with $x = 2$, $y = 1$, $w_1 = 0.5$, $w_2 = 3$.

**Forward:** $h = 1$, $\hat y = 3$, $L = (3 - 1)^2 = 4$.

**Backward**, one link of the chain at a time:

| Quantity | Rule | Value |
|---|---|---|
| $\partial L / \partial \hat y$ | $2(\hat y - y)$ | 4 |
| $\partial L / \partial w_2$ | $\partial L / \partial \hat y \times h$ | 4 |
| $\partial L / \partial h$ | $\partial L / \partial \hat y \times w_2$ | 12 |
| $\partial L / \partial w_1$ | $\partial L / \partial h \times x$ | 24 |

**Step** with learning rate $0.01$: $w_2 = 3 - 0.04 = 2.96$, $w_1 = 0.5 - 0.24 = 0.26$.

**Check:** now $h = 0.52$, $\hat y = 1.5392$, and the loss has fallen from 4 to about $0.29$.

Notice that $w_1$, deeper in the network, got the bigger gradient here, because its effect passed through $w_2 = 3$ on the way out. In deep networks that multiplication can also shrink gradients towards nothing ([[vanishing]]).

?? In the worked example, why is ∂L/∂h equal to 12?
- Because h = 1.
- *It is ∂L/∂ŷ = 4 multiplied by w₂ = 3, how much ŷ changes when h changes.
- Because the loss is 4 and there are 3 layers.
- It is the learning rate times 1,200.
>> The chain rule multiplies the sensitivity at the output by the local derivative of ŷ with respect to h.

## 4
Nobody writes backward passes by hand any more. Frameworks record the forward computation as a graph and run it backwards automatically ([[autodiff]], [[frameworks]]):

```python
import torch
x, y = torch.tensor(2.), torch.tensor(1.)
w1 = torch.tensor(0.5, requires_grad=True)
w2 = torch.tensor(3.0, requires_grad=True)
loss = (w2 * (w1 * x) - y) ** 2
loss.backward()
print(w1.grad, w2.grad)          # tensor(24.) tensor(4.)
```

**What it costs.**

- **Time**: about two to three times the forward pass.
- **Memory**: every layer's forward output must be kept until the backward pass needs it. For large models this "activation memory" can exceed the memory used by the weights themselves. **Activation checkpointing** keeps only some outputs and recomputes the rest, trading time for memory.

**Things that go wrong.**

- **Vanishing gradients**: many small factors multiplied together shrink to nothing, so early layers stop learning. Fixed largely by ReLU, [[residual]] connections and [[normalisation]].
- **Exploding gradients**: many large factors blow up. Fixed by clipping the gradient's size.
- **Bugs**: check a few gradients against finite differences, $(L(w + \epsilon) - L(w - \epsilon)) / 2\epsilon$.

?? Why can backpropagation use more memory than the weights themselves?
- It stores a copy of the training set.
- *It must keep every layer's forward output until the backward pass uses it.
- It stores every past gradient.
- The chain rule needs extra parameters.
>> Each backward step needs the forward values at that layer, so they are held until then.

## 5
**Who invented it?** The mathematics, reverse-mode automatic differentiation, was set out by Seppo Linnainmaa in his 1970 master's thesis. Paul Werbos proposed applying it to neural networks in his 1974 doctoral thesis. Rumelhart, Hinton and Williams (1986, in *Nature*) made it famous by showing that the hidden layers of a network trained this way learn useful internal features of their own. Similar ideas also appeared earlier in control theory.

**Does the brain do it?** Probably not in this form. Exact backpropagation needs each connection's weight to be known on the way back as well as the way forward (the "weight transport problem"). Lillicrap and colleagues (2016) showed that learning still works surprisingly well when the backward pass uses fixed random weights instead ("feedback alignment"). Hinton (2022) proposed a "forward-forward" algorithm that learns with two forward passes and no backward pass.

**At scale**, the backward pass is split across thousands of chips, and its memory and communication shape how models are built and trained ([[data-parallel]]).

Open: how brains assign credit across billions of synapses, and whether a more local learning rule can match backpropagation on large problems.

?? Who first set out reverse-mode automatic differentiation, the mathematics behind backpropagation?
- Isaac Newton, 1687.
- *Seppo Linnainmaa, 1970.
- Geoffrey Hinton, 1986.
- Yann LeCun, 1989.
>> Linnainmaa's 1970 thesis gave the method; Werbos and then Rumelhart, Hinton and Williams brought it to neural networks.

@@ training-loop
say: Training repeats one short cycle millions of times: take a batch of examples, predict, measure the loss, backpropagate, and adjust the weights.
mixup: Training sounds like one event, but it is a long loop that has to be watched. Most of the real work is keeping it healthy (good data, a sensible learning rate, regular saves) rather than writing the loop itself.
real: Meta trained its Llama 3 405B model on 16,384 GPUs and more than 15 trillion tokens. In one 54-day stretch the training job was interrupted 466 times, 419 of them unexpectedly, most often by faulty GPUs or their memory. Because the loop saved checkpoints regularly and restarted automatically, the team reported keeping more than 90% of the time spent actually training.

## 1
Think of practising basketball free throws. You take a few shots, see where they land, adjust your aim, and shoot again. Hundreds of times. You get better because the loop of try, check, adjust keeps going.

A neural network learns in the same kind of loop, only much faster and much longer:

1. Take a handful of examples.
2. Make predictions.
3. Measure how wrong they were.
4. Work out which way to adjust every weight.
5. Adjust a little, and go again.

This is the **training loop**. A small model might go round it a few thousand times; a large language model goes round it hundreds of thousands of times, each round on millions of words.

?? Why does the loop make only a small adjustment each time?
- Because computers cannot make big changes.
- *Each adjustment is based on a small batch, so small careful steps add up to steady progress without overshooting.
- To save electricity.
- Because the weights are locked after the first round.
>> Many small steps, each nudging the weights the right way, are what training is.

## 2
One pass round the **training loop** does:

1. **Batch**: take a [[sgd|mini-batch]] of examples from the training data.
2. **Forward**: run the [[network]] to get predictions.
3. **Loss**: measure the error with the [[loss]] function.
4. **Backward**: compute the gradient with [[backprop|backpropagation]].
5. **Update**: change the weights with [[gradient-descent|gradient descent]] at the chosen [[learning-rate|learning rate]].

**Words you will meet.**

- **Step**: one pass round the loop.
- **Epoch**: enough steps to see every training example once.
- **Validation**: every so often, measure the loss on held-out examples the model never trains on ([[validation-set]]), to check it is learning things that carry over rather than memorising ([[overfitting]]).
- **Checkpoint**: a saved copy of the weights, so a crash does not lose the work ([[checkpoints]]).

**When to stop?** When the validation loss stops improving, or when the budget of time and computing power runs out ([[early-stopping]]).

?? What is an epoch?
- One step of gradient descent.
- *Enough steps to go through every training example once.
- The time it takes to save a checkpoint.
- One forward pass of a single example.
>> With 60,000 examples in batches of 100, one epoch is 600 steps.

## 3
**Doing the sums.** A digit classifier with 60,000 training images, batch size 100.

- Steps per epoch: $60{,}000 / 100 = 600$.
- Ten epochs: $6{,}000$ steps.

**Reading the curves** ([[learning-curves]]):

| Epoch | Training loss | Validation loss |
|---|---|---|
| 1 | 0.45 | 0.30 |
| 3 | 0.12 | 0.11 |
| 6 | 0.05 | 0.09 |
| 10 | 0.01 | 0.13 |

Both fall at first: the model is learning. After about epoch 6 the training loss keeps falling but the validation loss rises: the model has started memorising the training set. Keep the checkpoint from epoch 6.

**Healthy and unhealthy signs.**

- Loss falling smoothly: good.
- Loss stuck from the start: learning rate too small, or a bug.
- Loss jumping or becoming "not a number": learning rate too high, or exploding gradients.
- Training loss far below validation loss: overfitting.

?? In the table, which checkpoint should you keep?
- Epoch 1, because it was first.
- *Epoch 6, where validation loss is lowest.
- Epoch 10, where training loss is lowest.
- Any of them; they are all the same.
>> Validation loss measures performance on unseen data, and it is lowest at epoch 6.

## 4
```python
model.train()
for epoch in range(epochs):
    for xb, yb in train_loader:                  # 1. batch
        with torch.autocast("cuda", dtype=torch.bfloat16):
            loss = loss_fn(model(xb), yb)        # 2-3. forward and loss
        opt.zero_grad(set_to_none=True)
        loss.backward()                          # 4. backward
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        opt.step(); sched.step()                 # 5. update, adjust learning rate
    val = evaluate(model, val_loader)            # validation
    log({"epoch": epoch, "val_loss": val})
    torch.save({"model": model.state_dict(), "opt": opt.state_dict(),
                "epoch": epoch}, f"ckpt_{epoch}.pt")   # checkpoint
```

**What real loops add.**

- **Mixed precision**: 16-bit arithmetic for speed, with care where precision matters ([[mixed-precision]]).
- **Gradient clipping**: caps the size of each update.
- **Schedules**: warm the learning rate up, then decay it.
- **Optimiser state**: methods such as Adam keep running averages per weight, which must be saved in the checkpoint too ([[optimisers]]).
- **Reproducibility**: fixed random seeds, recorded data versions and settings ([[experiment-tracking]]).
- **Many machines**: each GPU takes a slice of the batch and the gradients are averaged ([[data-parallel]]).

?? Why does a checkpoint save the optimiser state as well as the weights?
- To make the file bigger.
- *Optimisers such as Adam keep running averages per weight; without them, a restarted run would not continue the same way.
- Because the weights cannot be saved on their own.
- To record the training data.
>> Restoring only the weights would reset Adam's memory, and training would jolt on restart.

## 5
**The loop at the largest scale.** Frontier models are trained for weeks or months on tens of thousands of accelerators. One training step is then a coordinated computation: the model is split across chips by layer and within layers, the batch across groups of chips, and gradients are combined over fast networks ([[clusters]]). A single failed chip can stop the whole job, so frequent, fast checkpoints and automatic restarts are essential, as Meta's account of training Llama 3 shows.

**Choosing the budget before you start.** Scaling laws (Kaplan and colleagues, 2020; Hoffmann and colleagues, 2022) predict the final loss from model size, data size and compute, so teams can choose the size of model and dataset in advance ([[scaling]]).

**Trouble mid-run.** Large runs sometimes show sudden loss spikes. Common responses are to restart from an earlier checkpoint and skip the offending batches, lower the learning rate, or change the normalisation ([[loss-spikes]]).

Open: predicting which abilities will appear at which scale, and making very long runs stable without trial and error.

?? According to Meta's account, why could Llama 3 training keep more than 90% of its time productive despite 419 unexpected interruptions?
- The GPUs never actually failed.
- *Frequent checkpoints and automatic restarts meant little work was lost each time.
- The training was paused until the hardware was replaced.
- The interruptions happened only during validation.
>> Saving often and restarting automatically turns a crash from a disaster into a short delay.

@@ embedding
say: An embedding is a learned list of numbers for a thing, placed so that similar things end up close together.
mixup: An embedding is not a definition. Its individual numbers usually mean nothing on their own; the meaning is in the distances and directions between embeddings. And embeddings learn the biases of their data along with everything else.
real: Google's word2vec method (Mikolov and colleagues, 2013) was used to release vectors of 300 numbers for three million words and phrases, learned from about 100 billion words of news text. Arithmetic on them worked: once the starting words were left out, king minus man plus woman landed nearest to queen. In 2016 Bolukbasi and colleagues showed the same arithmetic also produced stereotypes, pairing man with computer programmer and woman with homemaker, and proposed ways to reduce it.

## 1
Picture a school canteen at lunch, seen from above. Nobody has a name badge, but you could learn a great deal from the seating plan alone. Best friends sit side by side. The football team fills one table, the chess club another. Two people who always sit together probably have something in common.

An **embedding** gives every word, picture or song a seat like that, as a point in an imaginary space. Nobody assigns the seats. They are learned, by watching how things are used, so that things used in similar ways end up close together: *cat* near *dog*, *Paris* near *London*, and both a long way from *spoon*.

Once everything has a seat, a computer can do something that used to be very hard. It can tell which things are alike just by measuring the distance between them. A music app does this when it plays you a song you have never heard but will probably like: it sits near the songs you already play.

The seating plan has a second trick. Directions mean something too. Walk from *man* to *woman*, then take the same walk starting from *king*, and you end up close to *queen*. The canteen has a direction for *female*, another for *royal*, and many more no one has names for.

?? In an embedding, what does it mean when two words sit close together?
- They are spelled alike.
- *They tend to be used in similar ways.
- They are the same length.
- They were added at the same time.
>> Seats are learned from use, so neighbours are words that appear in similar company.

## 2
An **embedding** is a [[vector]], typically a few hundred to a few thousand numbers, assigned to each item: a word, a [[tokens|token]], a picture, a product, a user. The vectors start as random numbers and are adjusted during training until their positions help with the task.

Why should usage give meaning? Because of an old idea in linguistics: words that keep the same company tend to mean similar things ([[distributional-meaning]]). *Coffee* and *tea* turn up beside *cup*, *hot* and *drink*, so a model that predicts neighbouring words is pushed to give them nearby seats. Nobody tells it that both are drinks.

Closeness is usually measured by the angle between two vectors, called cosine similarity ([[similarity]]): 1 when they point the same way, 0 when they are at right angles, below 0 when they point apart. In real embeddings, unrelated words usually score a little above 0. *Distance tells you how alike two things are. Direction tells you in what way they differ.*

Watch for the *dictionary mistake*: the idea that each number stands for something, like *number 7 = furriness*. Usually no single number means anything on its own. The meaning lives in the geometry: which points are near, which directions are shared. Rotate the whole space and nothing important changes.

And remember that the seating plan copies its canteen. Embeddings learn from human text, so they learn human biases too, such as linking some jobs with one sex ([[data-bias]]).

**Where they are used.** Every language model begins by turning tokens into embeddings ([[word-vectors]]). Search engines use them to find documents with the same meaning even when the words differ ([[vector-search]]). Music, video and shopping apps use them to recommend things near what you liked ([[recommenders]]).

?? What does cosine similarity measure between two embeddings?
- The difference in their lengths.
- *The angle between them: how closely they point the same way.
- How many numbers they share.
- How often the words appear.
>> Cosine similarity is 1 for vectors pointing the same way and falls as the angle between them grows.

## 3
**Seats you can check by hand.** Real embeddings have hundreds of numbers, but two are enough to see every step.

| Word | Vector |
|---|---|
| cat | (0.9, 0.8) |
| dog | (0.8, 0.9) |
| car | (−0.7, 0.2) |

Cosine similarity ([[similarity]]) is $\cos\theta = \dfrac{a \cdot b}{|a|\,|b|}$: multiply matching numbers and add, then divide by both lengths.

**Cat and dog.** $a \cdot b = 0.9 \times 0.8 + 0.8 \times 0.9 = 1.44$. Both lengths are $\sqrt{0.81 + 0.64} = \sqrt{1.45} \approx 1.204$, so $\cos\theta = 1.44 / 1.45 \approx 0.99$. The angle between them is under 7 degrees: neighbours.

**Cat and car.** $a \cdot b = 0.9 \times (-0.7) + 0.8 \times 0.2 = -0.47$. The length of *car* is $\sqrt{0.49 + 0.04} \approx 0.728$, so $\cos\theta = -0.47 / (1.204 \times 0.728) \approx -0.54$. About 122 degrees apart: far ends of the canteen.

**Search by hand.** A new word, *kitten*, arrives with the vector (0.85, 0.75). Work out its cosine with each stored word and sort: cat 1.00, dog 0.99, car −0.54. The nearest seat is *cat*, then *dog*, and *car* is nowhere near. That small sort is exactly what a search engine does when it finds documents by meaning, only over millions of vectors with hundreds of numbers each.

**Walking in a direction.** Now give four words two numbers each, the first for *royal* and the second for *female*. In real embeddings no direction comes labelled like this, but it makes the arithmetic plain:

| Word | Vector |
|---|---|
| man | (0, 0) |
| woman | (0, 1) |
| king | (1, 0) |
| queen | (1, 1) |

The walk from *man* to *woman* is $(0, 1) - (0, 0) = (0, 1)$. Add it to *king*: $(1, 0) + (0, 1) = (1, 1)$, exactly *queen*. In real embeddings the walk lands *near* queen rather than on it, and the famous result holds only if you leave the starting words out of the search, since the nearest point to *king + woman − man* is often *king* itself.

?? Using the table, what is cos θ between *dog* (0.8, 0.9) and *car* (−0.7, 0.2), roughly?
- 0.99
- 0.5
- *−0.43
- −1
>> $0.8 \times (-0.7) + 0.9 \times 0.2 = -0.38$, divided by $1.204 \times 0.728 \approx 0.877$, gives about −0.43.

## 4
An embedding layer is a learned table: row $i$ is the vector for item $i$.

```python
import torch, torch.nn as nn, torch.nn.functional as F
emb = nn.Embedding(num_embeddings=50_000, embedding_dim=768)
ids = torch.tensor([17, 4021, 9])        # three token ids
vecs = emb(ids)                           # shape (3, 768)
sim = F.cosine_similarity(vecs[0], vecs[1], dim=0)
```

Looking up row $i$ is the same sum as multiplying a vector of zeros with a single 1 at position $i$ by the table, so the table is trained by [[backprop|backpropagation]] like any other weights. A 50,000 by 768 table already holds 38.4 million parameters.

**Where the seats come from.** Every method moves pairs that belong together closer and pushes other pairs apart. They differ in what counts as belonging together:

- **Neighbouring words.** Word2vec takes a word and tries to predict the words around it. Each correct neighbour pulls the two vectors together; a few random words, drawn as negative examples, are pushed away.
- **Matching pairs.** Contrastive training takes pairs that should match, such as a photo and its caption, and pulls them together while pushing apart every mismatched pair in the batch. CLIP learned a shared space for pictures and text this way ([[clip]]).
- **The task itself.** Inside a language model, the token table is trained along with everything else, simply because good seats make the next word easier to predict ([[next-token]]).

**Searching millions of seats.** Comparing a query with every stored vector is too slow at scale, so search systems use approximate nearest-neighbour indexes, which build a map of the space and check only the promising regions ([[indexing]]). They trade a little accuracy for speed: an index may miss a few true neighbours in return for answering in milliseconds.

**The trade-offs.** More numbers per vector capture finer distinctions but cost memory: a million vectors of 768 numbers at 4 bytes each take about 3 gigabytes. Normalising every vector to length 1 makes the dot product equal the cosine, which simplifies search. Some newer embeddings are trained so that the first 64 or 256 numbers still work on their own, letting one system choose its own balance of size and accuracy.

?? Why do search systems use approximate nearest-neighbour indexes?
- They are more accurate than checking every vector.
- *Checking every stored vector is too slow at scale, so they check only promising regions and accept missing a few.
- They make the vectors shorter.
- They remove bias from embeddings.
>> They trade a little accuracy for a very large gain in speed.

## 5
**1950s: the idea.** The linguists Zellig Harris (1954) and J. R. Firth (1957) argued that words used in similar contexts have similar meanings. For decades this was a principle without a practical method; embeddings turned it into geometry.

**2003: words get vectors.** Bengio and colleagues trained a neural network to predict the next word using a learned vector for each word. Because similar words got similar vectors, the network could handle word combinations it had never seen.

**2013 and 2014: cheap and good.** Word2vec (Mikolov and colleagues) made training so cheap that vectors could be learned from 100 billion words, and showed that directions could carry analogies. GloVe (Pennington and colleagues) reached similar vectors from a table of word co-occurrence counts.

**2016 to 2020: the arguments.** Bolukbasi and colleagues showed that the same arithmetic reproduced stereotypes and proposed removing a *gender direction*. Gonen and Goldberg (2019) found the bias was still recoverable from the neighbours after that removal. Nissim and colleagues (2020) argued that the famous analogy results were overstated, since they depend on excluding the input words from the answer. Both debates continue.

**2018: one vector per use.** Word2vec gives *bank* one vector, whether beside a river or in a city. ELMo and BERT produced contextual embeddings: a different vector for each use, computed by a network reading the whole sentence. Inside a [[transformer]], every layer refines each token's vector using its neighbours ([[attention]]).

**2021: one space for many kinds of data.** CLIP (Radford and colleagues) trained 400 million picture-caption pairs into one space, so words can find pictures and pictures can find words ([[multimodal]]).

**Directions inside models.** The *linear representation hypothesis* proposes that many concepts a model uses correspond to directions in its internal space. Researchers have found directions for truthfulness, sentiment and topic, and can add them to steer a model's behaviour ([[steering]]). How far the hypothesis holds is open, and so is how to remove harmful bias without removing the knowledge that travels with it.

?? What did Gonen and Goldberg find about removing a gender direction from word embeddings?
- It removed all bias completely.
- *The bias could still be recovered from which words sat near each other.
- It made the embeddings useless.
- It only worked for verbs.
>> Removing one direction hid the bias on one measure, but the neighbourhoods still carried it.
