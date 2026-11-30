@@ vision
say: Image networks slide small pattern detectors across a picture, building from edges to shapes to objects.
mixup: A vision network does not see a picture the way you do. It receives a grid of numbers and finds statistical patterns in them, which is why it can be fooled by changes you would never notice, or lean on a background instead of the object.
real: In September 2012 Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton entered a deep convolutional network, later called AlexNet, in the ImageNet competition. It had about 60 million parameters and was trained for five to six days on two gaming graphics cards. It named the right object among its top five guesses with an error of about 15.3%, while the best entry using older methods had an error of about 26.2%. That gap convinced most of the field to switch to deep networks.

## 1
Imagine searching a huge photo for your friend's red hat. You do not take in the whole picture at once. You scan with a small window, asking again and again: is there something red and round here?

A **vision network** does the same, with many windows at once. In its first layer, small detectors slide across the picture, each hunting for one simple pattern: a vertical edge, a patch of green, a diagonal line. The next layer looks at where those patterns appear and spots slightly bigger things: a corner, a curve, a stripe. The layer after that combines those into wheels, eyes, fur, windows. By the last layer, the network is putting together evidence for "this is a bicycle".

The clever part is that each little detector is the same everywhere. A detector for "edge" does not need to be taught separately for the top left and the bottom right of the picture.

So networks that see build understanding in steps, from tiny pieces to whole things.

?? What does the first layer of a vision network typically look for?
- Whole objects such as cars and dogs.
- *Simple patterns such as edges, corners and colour patches.
- The name of the photographer.
- The meaning of the picture.
>> Early layers find small, simple patterns, and later layers combine them into bigger ones.

## 2
A **vision network** is a [[network]] designed for [[images]]. Its input is a grid of pixel values, with three numbers (red, green, blue) at every position, and its output is usually a set of scores: one per category, or one per location.

Its main building block is the [[convolution]]: a small grid of weights, called a filter, that is slid across the image. At each position it gives one number that says how strongly the local patch matches the pattern. A layer has many filters, so it produces many maps of "where was this pattern found".

**What is stacked.**

- **Convolution layers** find patterns.
- **Non-linear steps** (such as ReLU, which keeps positives and zeroes negatives) let the stack represent more than straight-line rules.
- **Pooling or striding** shrinks the maps, so later layers see a wider area.
- **A final classifier** turns the last features into scores.

**Why this shape works.** Two facts about pictures are built into it. Nearby pixels belong together, and a cat is a cat wherever it appears. Sharing one filter across every position builds in the second fact and slashes the number of weights.

**How to think about it.** A vision network is a [[representation]] machine: each layer re-describes the picture in terms that are a little more useful for the task. It is trained like any other network, with the [[training-loop]], on [[image-labels|labelled images]]. Famous designs are in [[cnn-architectures]]. The same machinery, with new heads, finds objects ([[detection]]), joins with language ([[multimodal]]), guides [[robotics]], and can be tricked ([[adversarial-examples]]). The newer [[vit]] drops convolution but keeps the idea.

It is not a camera and not a database of photos. It stores no pictures, only weights.

?? Why does a convolution layer use the same filter at every position?
- To make the picture smaller.
- *An object can appear anywhere, so one detector can be reused everywhere, which also saves many weights.
- Because the filter cannot be changed.
- To remove colour.
>> Sharing weights builds in the fact that a pattern means the same thing wherever it is.

## 3
**One layer, by hand.** Take a 28 × 28 greyscale picture, such as a handwritten digit. Apply 8 filters of size 3 × 3, with no padding and a step of 1.

- Each filter fits in $28 - 3 + 1 = 26$ positions across and 26 down. So each filter gives a 26 × 26 map, and 8 filters give $26 \times 26 \times 8 = 5{,}408$ numbers.
- Each filter has $3 \times 3 = 9$ weights and 1 bias, so 10 numbers. All 8 filters: **80 parameters**.

Now compare with a layer that connects every input pixel to every output number. That needs $784 \times 5{,}408 = 4{,}239{,}872$ weights, over four million. Sharing the filter cuts this by a factor of about 50,000.

**Shrinking.** A 2 × 2 max-pooling step keeps the largest number in each block of four, so the maps become 13 × 13. Now a 3 × 3 filter in the next layer sees a patch that covers 8 × 8 of the original pixels (one pooled cell spans 4 × 4 pixels, and three cells side by side, 2 pixels apart, span 8). The area each unit can "see" is its **receptive field**, and it grows with depth.

**A typical stack for digits.**

| Stage | Output size | Looks for |
|---|---|---|
| Input | 28 × 28 × 1 | raw pixels |
| Conv 3×3, 8 filters + ReLU | 26 × 26 × 8 | strokes and edges |
| Max-pool 2×2 | 13 × 13 × 8 | same, coarser |
| Conv 3×3, 16 filters + ReLU | 11 × 11 × 16 | curves, corners |
| Max-pool 2×2 | 5 × 5 × 16 | same, coarser |
| Flatten and linear | 10 scores | which digit |

The last step turns 400 numbers into 10 scores, and those scores are trained with [[cross-entropy]].

?? Why does sharing one 3 × 3 filter across the image save so many weights?
- Because the filter is only 3 pixels tall.
- *The same 10 numbers are reused at every position, instead of separate weights for every pixel-to-output link.
- Because the image is reduced to one pixel first.
- It does not save any weights.
>> The weights are counted once per filter, not once per position.

## 4
```python
import torch.nn as nn

net = nn.Sequential(
    nn.Conv2d(3, 32, 3, padding=1), nn.BatchNorm2d(32), nn.ReLU(),
    nn.MaxPool2d(2),                                  # 32x32 -> 16x16
    nn.Conv2d(32, 64, 3, padding=1), nn.BatchNorm2d(64), nn.ReLU(),
    nn.MaxPool2d(2),                                  # 16x16 -> 8x8
    nn.AdaptiveAvgPool2d(1), nn.Flatten(),            # one number per channel
    nn.Linear(64, 10),                                # class scores (logits)
)
loss = nn.CrossEntropyLoss()(net(images), labels)     # images: (batch, 3, 32, 32)
```

**Practical points.**

- **Padding** keeps the map size the same, so you can stack many layers.
- **Channels** usually double as the maps shrink, so the work per layer stays roughly even.
- **Augmentation**: random crops, flips and colour changes make a small dataset behave like a larger one.
- **Transfer**: almost nobody trains from scratch. Start from weights pretrained on a large set and adapt them ([[transfer]]). This is the standard route for a photo tagger with a few thousand images.
- **Normalisation and skip connections** ([[normalisation]], [[residual]]) are what let image networks go from 8 layers to 100 or more.

**Typical numbers.** ResNet-50 has about 25.6 million parameters and needs roughly 4 billion multiply-add operations per 224 × 224 image. A phone-sized network such as MobileNetV2 uses about 3.5 million parameters.

**Failure modes and how to find them.**

- **Shortcuts**: the model learns the background, a watermark or a hospital's scanner marking instead of the object. Look at where it is using the image, with saliency maps, and test on photos from other sources.
- **Distribution shift**: new camera, new lighting, new country. Test on data that looks like deployment, not only the held-out set.
- **Label noise**: ImageNet itself has mistakes. Check the most confidently wrong examples by hand.

?? Why would you start a photo tagger from pretrained weights instead of from scratch?
- Pretrained weights are always smaller.
- *Early layers already detect general patterns, so you need far less labelled data and training time.
- Training from scratch is not possible.
- It removes the need for a loss function.
>> Edge and texture detectors transfer well between tasks, so only the later parts need to be adapted.

## 5
**The long road to AlexNet.** Hubel and Wiesel's studies of the cat's visual cortex in the 1950s and 1960s inspired Fukushima's Neocognitron (1980). LeCun and colleagues trained convolutional networks with backpropagation to read handwritten zip codes (1989) and built LeNet-5 for digits (1998). The 2012 AlexNet result came from three things arriving together: a large labelled set (ImageNet), graphics chips, and a few training tricks such as ReLU and dropout.

**What do they actually learn?** Geirhos and colleagues (2019) showed that networks trained on ImageNet rely heavily on texture: an image of a cat shape with elephant skin texture was often called an elephant. Training on a stylised copy of ImageNet, in which each picture's texture was swapped for a random painting style, pushed the networks towards shape and made them cope better with image distortions. People lean the other way, towards shape.

**Do they generalise?** Recht and colleagues (2019) rebuilt a fresh test set for ImageNet, following the original collection process as closely as they could. Almost every model got worse, losing roughly 11 to 14 points of accuracy, although their ranking stayed the same. Small, hard-to-see differences in how data is collected matter.

**New architectures, same task.** Dosovitskiy and colleagues (2020) cut images into patches and fed them to a transformer ([[vit]]). With very large pretraining sets it matched or beat the best convolutional networks. Liu and colleagues (2022) answered with ConvNeXt, a plain convolutional network updated with the training recipes and design choices of transformers, which competed well. The debate is now less "convolution or attention" and more about data, scale and training recipe. Radford and colleagues (2021) trained image and text encoders together on image-caption pairs from the web (CLIP), so vision networks could be pointed at categories described in words ([[multimodal]]).

Open: how to get reliability that holds under real-world change, how much of vision needs 3D and motion rather than still pictures, and whether networks can learn from far fewer labelled examples, as children do.

?? What did Geirhos and colleagues (2019) find about ImageNet-trained networks?
- They rely only on colour.
- *They lean heavily on texture, and shifting them towards shape made them cope better with distortions.
- They cannot see edges.
- They recognise shape better than people do.
>> A cat shape with elephant texture was often labelled as an elephant, which shows what the network was using.

@@ sequence-nets
say: Recurrent networks read a sequence one step at a time, carrying a running summary forward.
mixup: A recurrent network does not store the whole past. It squeezes everything it has read into one fixed-size summary that is rewritten at every step, so old details fade unless the network learns to protect them.
real: In 2014 Ilya Sutskever, Oriol Vinyals and Quoc Le at Google trained a recurrent network of LSTM units to translate English into French. One network read the sentence and compressed it into a vector, and a second wrote the translation from it. On a standard benchmark an ensemble of such networks scored 34.8 BLEU, slightly above the 33.3 of a strong phrase-based system, even though it knew nothing about grammar or phrases. It was one of the first times a plain neural network beat the engineered translation systems.

## 1
Think about listening to a sentence in a language you are learning. You do not keep every word in your head. You hold a rough sense of "what has been said so far", and each new word updates it. By the end you know the meaning, but you may have lost the exact first few words.

A **network with memory**, or recurrent network, reads like this. It takes one item at a time: a word, a sound, a number from a sensor. After each item it updates a short private note, its **hidden state**, using the old note and the new item. Then it moves on.

That note is the memory. It is the same size however long the sentence is, which is both the strength and the weakness. A short note can carry what matters, but a very long sentence will not fit, and details from long ago get overwritten.

?? What is the "memory" in a recurrent network?
- A copy of every word it has read.
- *A fixed-size summary, the hidden state, updated after each step.
- A database on a hard disk.
- The training data.
>> It keeps one note of fixed size and rewrites it at each step.

## 2
A **recurrent neural network** (RNN) processes a sequence $x_1, x_2, \dots, x_T$ one element at a time. At each step it combines the new input with the previous hidden state to make a new one, using the same weights every time:

$$h_t = \tanh(W_x x_t + W_h h_{t-1} + b)$$

The output at any step, or only at the end, is read from $h_t$.

**Why reuse the same weights?** Just as a vision network reuses one filter at every position ([[convolution]]), a recurrent network reuses one step-rule at every time. That is why it can handle sequences of any length with a fixed number of parameters.

**Kinds of task.**

- **Many to one**: read a review, output positive or negative.
- **One to many**: take an image, write a caption.
- **Many to many**: translate, or label every word with its part of speech.

**What goes wrong.** Because the past is squeezed through one narrow note, long-range links are hard to learn. Gradients passing back through many steps shrink or explode ([[vanishing]]). Gated designs, [[lstm|LSTMs and GRUs]], were invented to protect memory. Training through time is explained in [[bptt]]. Pairing a reader with a writer gives the [[seq2seq|encoder-decoder]] model.

**How to think about it.** A recurrent network is a very deep ordinary [[network]] in disguise. Unroll it over $T$ steps and you get $T$ layers that share their weights. That one picture explains how it is trained and why it struggles. The [[transformer]] replaced it for most language work because it looks at all positions at once instead of passing one note along a chain, but the idea of a running summary has come back in [[ssm|state-space models]].

?? Why can a recurrent network handle sentences of any length with the same number of parameters?
- It memorises every sentence length.
- *It applies the same step-rule, with the same weights, at every position.
- It cuts long sentences short.
- It uses a different network for each length.
>> Reusing the same weights at each step means length does not change the parameter count.

## 3
**A tiny recurrent network by hand.** Use a single number as the hidden state, with $h_t = \tanh(0.5\,h_{t-1} + x_t)$ and $h_0 = 0$. Feed the inputs $1, 0, 0$: one signal followed by two blank steps.

| Step | Input $x_t$ | Inside $\tanh$ | New $h_t$ |
|---|---|---|---|
| 1 | 1 | $0.5 \times 0 + 1 = 1$ | 0.762 |
| 2 | 0 | $0.5 \times 0.762 = 0.381$ | 0.364 |
| 3 | 0 | $0.5 \times 0.364 = 0.182$ | 0.180 |

The first input leaves a trace, but it roughly halves at every step. After ten blank steps, almost nothing remains. This is a toy version of **fading memory**.

**The same fact seen through training.** To learn that the first input mattered at step 3, the error signal must travel back through two steps, and each step multiplies it by about 0.5 (times the slope of $\tanh$, which is at most 1). After 20 steps the signal is scaled by roughly $0.5^{20} \approx 10^{-6}$: too small to learn from. If the recurrent weight were 1.5, the signal would instead be multiplied by about $1.5^{20} \approx 3{,}300$ and blow up.

**A real-sized network.** With a hidden state of 256 numbers and an input of 100 numbers, the step uses $256 \times 100$ (for $W_x$) $+ 256 \times 256$ (for $W_h$) $+ 256$ (bias) $= 91{,}392$ parameters, whether the sequence is 10 steps or 10,000 long.

?? In the example, the input 1 gives h = 0.762 at step 1. Roughly what is h after two blank steps?
- 0.762, unchanged.
- *About 0.18, because each step roughly halves the old signal.
- Exactly 0.
- About 1.5.
>> Each blank step multiplies the old state by 0.5 before squashing, so the trace shrinks quickly.

## 4
```python
import torch, torch.nn as nn

class Tagger(nn.Module):
    def __init__(self, vocab, d=128, h=256, classes=5):
        super().__init__()
        self.emb = nn.Embedding(vocab, d)
        self.rnn = nn.GRU(d, h, batch_first=True, bidirectional=True)
        self.out = nn.Linear(2 * h, classes)
    def forward(self, ids):                 # ids: (batch, time)
        states, _ = self.rnn(self.emb(ids)) # states: (batch, time, 2h)
        return self.out(states)             # one prediction per step
```

**Choices.**

- **Cell type**: the plain tanh cell above is rarely used. GRUs and LSTMs add gates that decide what to keep and what to forget.
- **Bidirectional**: run one network forwards and one backwards, so each position sees both sides. Impossible for live generation, fine for tagging a finished text.
- **Stacking**: two to four recurrent layers, sometimes with skip connections ([[residual]]).
- **Clipping**: cap the gradient norm (often at 1 to 5) so a single exploding step does not wreck training ([[grad-clipping]]).
- **Truncated backpropagation**: for very long sequences, cut the chain into chunks of, say, 100 to 200 steps, and carry the hidden state across but not the gradient.

**Practical costs.** Step $t$ needs step $t-1$ first, so the work cannot be spread over all positions at once. Training is slower than for a transformer on the same hardware. But at generation time, a recurrent network needs only a fixed amount of memory and compute per new token, while a transformer's cache grows with the length of the text ([[kv-cache]]).

**Debugging habits.** Check that padding is masked, so the network does not treat blank steps as input. Check that the hidden state is reset between unrelated sequences. Plot gradient norms against time steps to see if the signal vanishes.

?? Why do practitioners clip gradients when training recurrent networks?
- To make the network bidirectional.
- *Gradients can explode when passed back through many steps, and clipping caps their size.
- To remove padding.
- To shrink the vocabulary.
>> Repeated multiplication through time can make the update enormous; clipping keeps one bad step from ruining the weights.

## 5
**Origins.** Elman (1990) used a simple recurrent network to show that grammatical structure could be picked up from word sequences. Hochreiter (1991) analysed why gradients vanish over long ranges, and Hochreiter and Schmidhuber (1997) introduced the LSTM to fix it. Bengio, Simard and Frasconi (1994) and Pascanu, Mikolov and Bengio (2013) studied the difficulty of training such networks, the latter proposing gradient clipping.

**Peak and decline.** Sutskever, Vinyals and Le (2014) and Bahdanau, Cho and Bengio (2014) made recurrent networks the engine of neural translation, and Google switched its translation service to a deep LSTM system in 2016. A year later Vaswani and colleagues (2017) showed that attention alone, without recurrence, trained faster and translated better ([[transformer]]). Recurrent networks faded from most language work.

**The return.** Attention costs more as texts get longer. Gu and Dao (2023) introduced Mamba, a state-space model whose update to the running state depends on the input, giving fast processing and constant memory per step ([[ssm]]). Related designs include RWKV (Peng and colleagues, 2023), which trains like a transformer but runs like a recurrent network. The new recurrent models are built so that training can be done in parallel across positions, which removes the old bottleneck.

**Limits.** A fixed-size state cannot store arbitrary amounts of detail. Jelassi and colleagues (2024) showed that state-space models struggle with tasks that need copying long passages from the input, where transformers do well, which is one reason hybrids that mix attention layers and recurrent layers are popular.

Open: how much a fixed memory can hold, how to read and edit what a recurrent state remembers, and whether hybrids become the standard design for very long inputs.

?? Why are recurrent designs returning, after transformers replaced them?
- Transformers stopped working.
- *Attention gets costly for very long inputs, while recurrent designs use fixed memory per step and can now be trained in parallel.
- They are easier to explain.
- They need no training.
>> New recurrent models keep the cheap per-token cost while removing the old sequential training bottleneck.

@@ residual
say: Letting each layer add to its input rather than replace it, which lets networks hundreds of layers deep still train.
mixup: A skip connection does not make a layer's job easier to compute. It changes what the layer has to learn: only a correction to its input, not a complete new version. If the best correction is nothing, the layer can learn to do nothing.
real: In 2015 Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun at Microsoft Research introduced residual networks (ResNets). Their 152-layer network, about eight times deeper than the VGG networks of the time, won the ImageNet classification competition that year with a top-five error of 3.57% for an ensemble. They also found that, on the small CIFAR-10 image set, plain networks of 56 layers did worse than plain networks of 20 layers, even on the training set, which is what skip connections fixed.

## 1
Imagine editing a document. One way is to rewrite every page from scratch in each round. Another is to leave the page as it is and mark up only the changes. If a page is already good, you leave it alone and nothing is lost.

A **skip connection** lets a network edit instead of rewrite. Each layer receives the numbers coming in, works out a correction, and the output is the input plus the correction. The original numbers take a shortcut around the layer, and the layer's work is added on top.

This simple change is why we can build networks with hundreds of layers. Without shortcuts, the message passed through so many layers would be mangled or lost. With them, the original signal always has a clear road through the whole network, and each layer only has to add its small improvement.

?? What does a layer with a skip connection output?
- Only its own computed result.
- *Its input plus the correction the layer computes.
- Nothing, if the input was good.
- The average of all the layers.
>> The output is the input with the layer's work added on top.

## 2
A **residual block** computes

$$y = x + F(x)$$

where $x$ is the input and $F$ is a small stack of layers (the "residual function"). The $+\,x$ is the skip connection. The layers learn the difference from the input rather than the whole output.

**Why this helps.** Before 2015, adding layers to a network made it worse beyond a certain depth. It was not overfitting: even the training error went up, which means the optimiser failed to find a good setting. A deeper network could in theory copy a shallower one by making its extra layers do nothing, but plain layers find "do nothing" hard to learn. In a residual block, "do nothing" just means $F(x) = 0$, which is easy.

**Two jobs.**

- **Forward**: the signal from the first layer reaches the last without being rescaled by every layer in between.
- **Backward**: gradients have a direct path back to early layers, which eases [[vanishing|vanishing gradients]].

**Where you meet it.** It is in nearly every deep network. Image networks ([[cnn-architectures]]) use it, and every block of a [[transformer]] wraps both [[attention]] and the feed-forward network in a skip connection ([[ffn]]). Skip connections usually work with [[normalisation]], and both are why very deep stacks train at all.

**How to think about it.** Picture a main road running through the whole network with side streets (the layers) that add to the traffic on it. Information is rarely transformed on the main road, only added to.

It is not the same as a skip over layers that discards the middle: the middle layers still contribute, as additions.

?? Why is "do nothing" easy for a residual block?
- Because the layers are removed.
- *The block outputs the input plus F(x), so making F(x) close to zero leaves the input unchanged.
- Because the learning rate is zero.
- Because it stores a copy of the training data.
>> y = x + F(x) equals x when F(x) is zero.

## 3
**Why the gradient survives.** For $y = x + F(x)$, the derivative of the output with respect to the input is

$$\frac{\partial y}{\partial x} = 1 + \frac{\partial F}{\partial x}$$

Compare three layers with no shortcut, where each layer's own derivative is 0.1. The gradient reaching the first layer is multiplied by $0.1 \times 0.1 \times 0.1 = 0.001$.

With shortcuts, each layer contributes $1 + 0.1 = 1.1$ instead, and the product is $1.1^3 = 1.331$. The gradient is no longer crushed. Even if each layer's $F$ had a derivative of 0, the factor would be 1, and the gradient would pass through unchanged.

Expand the product for two layers: $(1 + a)(1 + b) = 1 + a + b + ab$. The "1" is a direct path from output to input that skips both layers. In a network with $n$ blocks there are $2^n$ such paths of different lengths, a fact Veit and colleagues (2016) used to describe a residual network as many shallow networks working together.

**A quick count.** Take 50 plain layers with a gradient factor of 0.9 each. The product is $0.9^{50} \approx 0.005$, so the gradient at the first layer is about 200 times smaller than at the last. With shortcuts, the direct path keeps a factor of exactly 1.

**Shapes must match.** $x$ and $F(x)$ must have the same shape to be added. When a block changes the number of channels or shrinks the image, the shortcut uses a $1 \times 1$ convolution (a small learned projection) to match.

?? In y = x + F(x), what is the derivative of y with respect to x if F(x) is almost flat (derivative near 0)?
- Near 0
- *About 1
- Infinite
- About 0.1
>> The "x" term always contributes a derivative of exactly 1, so the gradient still flows.

## 4
```python
import torch.nn as nn

class ResBlock(nn.Module):
    def __init__(self, c):
        super().__init__()
        self.f = nn.Sequential(
            nn.Conv2d(c, c, 3, padding=1, bias=False), nn.BatchNorm2d(c), nn.ReLU(),
            nn.Conv2d(c, c, 3, padding=1, bias=False), nn.BatchNorm2d(c),
        )
    def forward(self, x):
        return nn.functional.relu(x + self.f(x))     # add, then activate
```

**Variants.**

| Design | What changes | Why |
|---|---|---|
| Original ResNet | add, then ReLU | simple, works to 152 layers |
| Pre-activation (He and colleagues, 2016) | normalise and activate before each convolution, and leave the shortcut clean | the identity path is untouched, so training is smoother for very deep stacks |
| Pre-norm transformer | normalise, transform, add | the standard in language models |
| DenseNet (Huang and colleagues, 2017) | join (concatenate) rather than add | reuses features, but memory grows |
| Highway network (Srivastava and colleagues, 2015) | a learned gate decides how much to pass | the idea that came before ResNet |

**Practical tricks.**

- **Zero-initialise the last layer** of each residual branch, so every block starts as the identity. Goyal and colleagues (2017) did this for large-batch ImageNet training. GPT-2 scales the output weights of residual branches down by $1/\sqrt{N}$ for $N$ layers, so the variance does not grow with depth ([[initialisation]]).
- **Stochastic depth** (Huang and colleagues, 2016) randomly skips whole blocks during training, which regularises and speeds up training, and works only because of the shortcut.
- **Watch the residual stream.** In transformers its numbers can grow large with depth. Its size is a useful health check ([[debugging-nets]]).

**Failure mode.** If a branch is too strong relative to the shortcut, its effect swamps the input and training can become unstable early on, which is why warm-up and careful initialisation are standard.

?? What does zero-initialising the last layer of each residual branch do?
- It stops the network from learning.
- *Each block starts as the identity, so the whole deep network starts as a simple, stable one.
- It removes the shortcut.
- It doubles the number of parameters.
>> With F(x) = 0 at the start, y = x, so the signal passes cleanly through the full depth.

## 5
**Origins.** Highway networks (Srivastava, Greff and Schmidhuber, 2015) used gated shortcuts to train networks of hundreds of layers. He and colleagues (2015) showed that a plain, ungated shortcut was enough and trained a 152-layer network on ImageNet and a 1,202-layer one on the small CIFAR-10 images. The 1,202-layer network trained, though it did a little worse than the 110-layer one, probably through overfitting.

**Why does it work?** Several explanations coexist. Veit and colleagues (2016) argued a residual network behaves like an ensemble of many short paths, and found that deleting a single block hurts little. Li and colleagues (2018) visualised loss surfaces and found that skip connections make them far smoother and easier to optimise ([[loss-landscape]]). A third view treats a stack of residual blocks as small steps along a continuous flow, which led Chen and colleagues (2018) to neural ordinary differential equations: a network whose depth is continuous.

**The idea everywhere.** The transformer's residual stream is the main channel through which layers communicate. Interpretability work (Elhage and colleagues, 2021) treats it as a shared memory that attention heads and feed-forward layers read from and write to ([[interpretability]]).

**Depth may be less useful than assumed.** Some recent analyses suggest the later layers of large language models often change the residual stream only slightly, so a few can be removed with little loss. Whether depth is being used efficiently is an open question.

Open: how deep is deep enough, why skipping is so effective in theory, and how to build architectures that make good use of every layer.

?? What picture did Veit and colleagues (2016) offer of a residual network?
- A single very deep chain with no shortcuts.
- *A collection of many paths of different lengths, working like an ensemble of shallow networks.
- A network with only one layer.
- A lookup table.
>> Expanding the shortcut sums produces many routes of different lengths, and removing one block barely changes the result.

@@ normalisation
say: Rescaling the numbers flowing through a network to a steady range, which keeps training stable.
mixup: Normalisation inside a network is not the same as scaling your input data. It is applied again and again to the hidden numbers between layers, and the network can learn to undo it, because it comes with learnable scale and shift settings.
real: In 2015 Sergey Ioffe and Christian Szegedy at Google introduced batch normalisation. Applied to an image classification network on ImageNet, it matched the original model's accuracy with 14 times fewer training steps, allowed much larger learning rates, and let them train a network that used saturating activation functions that were normally hard to use. It quickly became standard in image networks.

## 1
Imagine a relay race where each runner shouts the message to the next. If one runner whispers and another bellows, the next listener either strains to hear or is deafened. The message gets lost.

Deep networks have the same problem. Each layer passes numbers to the next. Left alone, the numbers can drift: some layers send huge values, others tiny ones, and every layer has to keep adapting to the changing scale of what it receives.

A **normalisation layer** acts like a sound engineer between the runners. It looks at the numbers, shifts them so their average is zero and squeezes them so their spread is about one, then passes them on at a steady volume. Every layer now gets input in a familiar range, and the whole network learns faster and more calmly.

?? What does a normalisation layer do to the numbers flowing through it?
- Deletes the smallest ones.
- *Shifts and rescales them to a steady average and spread.
- Turns them into words.
- Makes them all equal to 1.
>> It centres and rescales so each layer sees numbers in a predictable range.

## 2
**Normalisation** takes a group of numbers, subtracts their [[average]] and divides by their spread (standard deviation), exactly as [[feature-scaling]] does to the inputs of a model. The difference is where it happens: here it is done inside the [[network]], to the hidden numbers, again and again, as training goes on.

$$\hat{x} = \frac{x - \mu}{\sqrt{\sigma^2 + \varepsilon}}, \qquad y = \gamma \hat{x} + \beta$$

The tiny $\varepsilon$ avoids dividing by zero. The numbers $\gamma$ (scale) and $\beta$ (shift) are learned, so the network can undo the normalisation if that is better.

**Which numbers form a group?** This is what separates the main types.

- **Batch normalisation**: for each feature, use the mean and spread over the examples in the mini-batch. Standard in image networks.
- **Layer normalisation**: for each example, use the mean and spread over its own features. Standard in transformers, because it does not depend on batch size or sequence length.
- **RMS normalisation**: like layer normalisation, but only divides by the root mean square and does not subtract the mean. Cheaper, and common in recent large language models.
- **Group normalisation**: a middle option, for small batches.

**Why it matters.** Steady scales let you use larger learning rates, make training less sensitive to the starting values ([[initialisation]]), and help gradients behave through deep stacks ([[vanishing]]). It is used together with [[residual|skip connections]] in nearly every large network, including every [[transformer]].

It is not a way of cleaning your data. Dirty or biased data stays dirty.

?? Why do transformers usually use layer normalisation rather than batch normalisation?
- Layer normalisation is a newer idea.
- *It works within each example, so it does not depend on the batch or on the length of the text.
- It removes the need for attention.
- It is slower, which is better.
>> Statistics are taken over an example's own features, so small or varying batches do not matter.

## 3
**Layer normalisation by hand.** One token has four hidden numbers: $[2, 4, 6, 8]$.

- Mean: $(2 + 4 + 6 + 8) / 4 = 5$.
- Variance: $\big((-3)^2 + (-1)^2 + 1^2 + 3^2\big) / 4 = 20 / 4 = 5$, so the standard deviation is $\sqrt{5} \approx 2.236$.
- Normalised (ignoring $\varepsilon$): $[-3, -1, 1, 3] / 2.236 \approx [-1.342, -0.447, 0.447, 1.342]$.

The new numbers have mean 0 and spread 1.

**Learned scale and shift.** If $\gamma = 2$ and $\beta = 1$: $y = 2\hat{x} + 1 \approx [-1.68, 0.11, 1.89, 3.68]$. The network can choose any scale and offset it prefers.

**RMS normalisation of the same numbers.** The root mean square is $\sqrt{(4 + 16 + 36 + 64)/4} = \sqrt{30} \approx 5.477$. Dividing gives $[0.365, 0.730, 1.095, 1.461]$. The numbers keep their shape but not their zero average.

**Batch normalisation on a small batch.** Three examples with one feature: $[1, 2, 6]$. Mean 3, variance $(4 + 1 + 9)/3 = 4.67$, standard deviation 2.16. Normalised: $[-0.93, -0.46, 1.39]$. Note that each answer now depends on the other examples in the batch. At test time, the network uses a running average of the mean and spread collected during training instead.

?? Normalising [2, 4, 6, 8] gives a mean of 0. What is its mean before normalising?
- 0
- 2
- *5
- 8
>> The average of 2, 4, 6 and 8 is 20 divided by 4, which is 5.

## 4
```python
import torch

def layer_norm(x, gamma, beta, eps=1e-5):
    mu = x.mean(-1, keepdim=True)
    var = x.var(-1, unbiased=False, keepdim=True)
    return gamma * (x - mu) / torch.sqrt(var + eps) + beta

def rms_norm(x, gamma, eps=1e-6):
    return gamma * x / torch.sqrt(x.pow(2).mean(-1, keepdim=True) + eps)
```

**Choosing.**

| Type | Statistics over | Strength | Catch |
|---|---|---|---|
| Batch | batch, per feature | fast training for image models | needs a decent batch; behaves differently in training and testing |
| Layer | features of one example | independent of batch; good for sequences | a little slower |
| RMS | features, no centring | cheaper, works well in language models | no mean removal |
| Group | groups of channels | stable with small batches | extra setting to choose |

**Placement.** The original transformer put normalisation after the residual addition ("post-norm"). Most modern models put it before each sub-layer ("pre-norm"), which trains more stably without long warm-up (Xiong and colleagues, 2020).

**Failure modes.**

- **Forgetting the mode switch**: batch norm layers must use running statistics at test time. Forgetting `model.eval()` is a classic bug that makes predictions depend on the batch.
- **Tiny batches**: noisy statistics. Use group or layer normalisation, or sync the statistics across GPUs ([[data-parallel]]).
- **Mixed precision**: compute the mean and variance in 32-bit numbers ([[mixed-precision]]).
- **Fine-tuning**: freezing batch norm statistics is common when the new dataset is small ([[transfer]]).

?? What bug happens if you forget to put a network with batch normalisation into evaluation mode?
- The model forgets its weights.
- *Predictions depend on the other examples in the batch instead of the stored running statistics.
- The model trains faster.
- Nothing, because both modes are identical.
>> Training mode uses the current batch's mean and spread; evaluation mode should use the saved averages.

## 5
**What problem does it solve?** Ioffe and Szegedy (2015) argued that batch normalisation reduces "internal covariate shift", the changing input distribution each layer sees. Santurkar and colleagues (2018) tested this and found it did not explain the benefit: when they deliberately added changing noise after each normalisation layer, so the distributions kept shifting, training still worked almost as well. They showed instead that normalisation makes the loss surface smoother, with more predictable gradients, which allows larger steps ([[loss-landscape]]).

**Beyond batches.** Ba, Kiros and Hinton (2016) introduced layer normalisation for recurrent networks ([[sequence-nets]]), and it became the default for transformers. Wu and He (2018) proposed group normalisation for small batches. Zhang and Sennrich (2019) showed RMS normalisation works about as well with less work, and it spread into open language models.

**Normalisation without normalising?** Zhu and colleagues (2025) proposed replacing layer normalisation in transformers with a simple learned element-wise squashing function, "Dynamic Tanh", and reported it matched normalised models across several tasks. Earlier, Brock and colleagues (2021) trained image networks with no normalisation at all by controlling the scale of the weights.

**Side effects.** Normalisation interacts with other settings: it makes the effective learning rate of scale-invariant weights depend on the weights' size, which is why weight decay behaves in subtle ways with it ([[weight-decay]]). Hidden numbers that are very large and uneven also make it harder to shrink a model to low precision ([[quantisation]]).

Open: why normalisation helps so much in theory, whether it can be removed without cost at scale, and how to keep training stable in ever larger models.

?? What did Santurkar and colleagues (2018) conclude about why batch normalisation works?
- That it removes all noise from the data.
- *That the main benefit is a smoother loss surface with more predictable gradients, not fewer shifts in input distributions.
- That it is only a placebo.
- That it works only for text.
>> They tested the "covariate shift" explanation and found smoothing explains the effect better.

@@ cross-entropy
say: The standard loss for choosing between categories: how surprised the model is by the right answer.
mixup: Cross-entropy is not a count of mistakes. A model can get the answer right and still pay a loss, because the loss grows as the probability it gave to the right answer falls, and it punishes confident wrong answers very hard.
real: Samuel Morse and his partner Alfred Vail, designing telegraph code in the 1830s and 1840s, are usually said to have counted the letters in a printer's boxes of type to see which were used most. They gave E a single dot and rarer letters longer codes. That is the idea behind cross-entropy: a code built for the wrong letter frequencies wastes signal, and the waste is the gap between the true frequencies and the ones the code was designed for.

## 1
Imagine a weather forecaster who must give a chance of rain each day. On a day it rains, a forecaster who said "90% rain" looks good. One who said "50%" looks unsure. One who said "1% rain" looks foolish, and you would trust them much less.

**Cross-entropy** turns that feeling into a number. Look at what the model said about the thing that actually happened. If it gave that outcome a high chance, the loss is small. If it gave it a low chance, the loss is large, and it grows very fast as the chance gets close to zero.

A model trained to push this number down learns to put its probability on the right answers, and, just as important, learns not to be certain about things that turn out wrong.

?? Which prediction gets the biggest cross-entropy loss when the true answer is "dog"?
- 70% dog.
- 50% dog.
- *1% dog.
- 99% dog.
>> The loss grows quickly as the probability given to the true answer approaches zero.

## 2
When a model must choose between categories ([[classification]]), its scores are turned into probabilities by [[softmax]]. **Cross-entropy** compares those probabilities with the truth. For one example whose true class is $c$:

$$\text{loss} = -\ln p_c$$

where $p_c$ is the probability the model gave to the correct class. If the model gave it 1, the loss is 0. If it gave 0.5, the loss is 0.69. If 0.01, the loss is 4.6.

This is the model's **surprise** at the right answer ([[surprise]]). Averaged over a dataset, it measures how surprised, on average, the model is by the truth.

**Why this loss?**

- It matches the goal. Minimising it is the same as choosing the model that makes the training data most probable: [[mle|maximum likelihood]].
- It gives a strong learning signal exactly when the model is confidently wrong.
- With softmax, its gradient is simple: predicted probabilities minus the true answer.

**Where you meet it.** Almost every classifier uses it. So does every language model: at each position it is the surprise at the real [[next-token|next token]]. It is the quantity plotted in training curves ([[learning-curves]]) and turned into [[perplexity]].

**How to think about it.** Entropy is the average surprise if you know the true source; cross-entropy is the average surprise when you use a model of the source instead. It can never be lower than the entropy, and the extra is the cost of having the wrong model. The extra has a name, [[kl-divergence]].

It is not accuracy. Accuracy only asks whether the top guess was right and ignores how sure the model was.

?? What does a cross-entropy of 0 mean?
- The model got most answers right.
- *The model gave probability 1 to the correct answer every time.
- The model has not learned anything.
- The model is overfitting.
>> The loss is −ln of the probability given to the right class, which is 0 only when that probability is 1.

## 3
**One example, in full.** Three classes: cat, dog, bird. The truth is "dog". A model gives raw scores (logits) of $1.0$, $2.0$, $-0.5$.

1. Exponentiate: $e^{1.0} = 2.718$, $e^{2.0} = 7.389$, $e^{-0.5} = 0.607$. Sum: 10.714.
2. Softmax: cat 0.254, dog 0.690, bird 0.057.
3. Loss: $-\ln 0.690 \approx 0.37$.

**The gradient is simple.** For softmax with cross-entropy, the gradient with respect to each score is the predicted probability minus the target (1 for the true class, 0 for the others):

| Class | Predicted | Target | Gradient |
|---|---|---|---|
| cat | 0.254 | 0 | +0.254 |
| dog | 0.690 | 1 | −0.310 |
| bird | 0.057 | 0 | +0.057 |

Gradient descent lowers the cat and bird scores and raises the dog score, each in proportion to how wrong it was. When the model is nearly right (dog at 0.99), the gradient nearly vanishes.

**Why punishing confidence matters.** Compare three models on the true class "dog":

| Probability given to dog | Loss |
|---|---|
| 0.70 | 0.36 |
| 0.10 | 2.30 |
| 0.01 | 4.61 |

Going from 0.1 to 0.01 doubles the loss. A model can never safely say "impossible" about something that happens.

**A baseline to remember.** A model that knows nothing and guesses evenly over $K$ classes has loss $\ln K$: 2.30 for ten classes, and about 10.8 for a language model with a 50,257-token vocabulary. A training run that starts far from this number has a bug.

?? A model with no knowledge guesses evenly over 10 classes. What loss should it start near?
- 0
- 1
- *About 2.30, which is ln 10
- 10
>> Each class gets probability 0.1, and −ln 0.1 ≈ 2.30.

## 4
```python
import torch, torch.nn.functional as F

logits = model(images)                   # raw scores, shape (batch, classes)
loss = F.cross_entropy(logits, labels)   # labels: integer class ids

# by hand, written in the stable way
logp = logits.log_softmax(dim=-1)
loss_by_hand = -logp.gather(1, labels[:, None]).mean()
```

**Habits that save you.**

- **Pass logits, not probabilities.** `F.cross_entropy` applies log-softmax inside, in a way that avoids overflow. Applying softmax first and then the loss is a common bug that slows learning without any error message.
- **Binary and multi-label tasks** use binary cross-entropy with a sigmoid, one per label ([[multilabel]]).
- **Class imbalance**: weight the classes, or use focal loss (Lin and colleagues, 2017), which shrinks the loss on easy examples so rare ones count for more ([[imbalance]]).
- **Label smoothing** (Szegedy and colleagues, 2016): train against 0.9 for the true class and spread 0.1 over the rest, so the model is never pushed to infinite confidence.
- **Ignored positions**: language models mask padding tokens so they do not count.

**Calibration.** Guo and colleagues (2017) found that modern deep networks trained with cross-entropy are often overconfident: when they say 90%, they are right less often than that. A small fix called temperature scaling, fitted on held-out data, usually repairs it ([[calibration]]).

**Units.** Natural logs give nats, base-2 logs give bits. Papers on compression quote bits per character or per byte; deep-learning code usually reports nats. Divide nats by $\ln 2 \approx 0.693$ to get bits.

**Failure modes.** A loss of NaN usually means a log of zero from a hand-written softmax. A loss stuck at $\ln K$ means the model has learned nothing: check the labels, the learning rate and the data pipeline ([[debugging-nets]]).

?? Why should you pass raw logits to F.cross_entropy rather than softmax outputs?
- Probabilities are too small.
- *The function applies log-softmax internally in a numerically stable way, and applying softmax twice hurts learning.
- Logits are always positive.
- It makes training slower, which is safer.
>> A second softmax squashes the scores and weakens gradients, while the built-in version is stable.

## 5
**The idea.** Shannon (1948) defined entropy as the average surprise of a source and showed it sets the least number of bits needed to encode it. Cross-entropy is the average code length if the code is built for the wrong distribution, and it equals the entropy plus the KL divergence between the truth and the model. So, minimising cross-entropy means shrinking that gap.

**Is it the right loss?** Hui and Belkin (2021) compared training with squared error against cross-entropy across many tasks and found squared error often did as well, so cross-entropy's dominance owes something to habit. Mukhoti and colleagues (2020) showed focal loss can improve calibration. Label noise is another known weakness: because the loss grows without limit on wrong labels, a mislabelled example pulls hard on the model, and bounded alternatives such as generalised cross-entropy (Zhang and Sabuncu, 2018) were designed to resist it ([[label-noise]]).

**Compression.** Cross-entropy on text is the number of bits a model would need to compress it, which links language modelling to compression. Delétang and colleagues (2024) made this concrete, using large language models as general-purpose compressors for text, images and audio ([[next-token]]).

**Scaling.** Kaplan and colleagues (2020) found that the cross-entropy of language models falls smoothly, as a power law, with more parameters, data and compute ([[scaling]]). Whether a lower cross-entropy always means a better assistant is less clear: loss is an average over all tokens, but the abilities we care about may depend on a few hard ones.

Open: which loss best serves tasks where answers are checked rather than imitated, and how loss relates to the abilities people actually want.

?? What is the relationship between cross-entropy, entropy and KL divergence?
- Cross-entropy is always smaller than entropy.
- *Cross-entropy equals the entropy of the truth plus the KL divergence from the model to it.
- They are unrelated.
- KL divergence is the square of entropy.
>> Entropy is the unavoidable surprise; KL divergence is the extra cost of having the wrong model.

@@ dropout
say: Randomly switching off parts of the network during training so it cannot lean on any one part.
mixup: Dropout is only applied while training. At test time every unit is on and used, with its output scaled to match. It also does not delete anything permanently: a different random set is switched off at every step.
real: Dropout was introduced by Geoffrey Hinton and his students in 2012 and described in full by Srivastava and colleagues in 2014. The 2012 ImageNet-winning AlexNet used dropout with probability 0.5 in its first two fully connected layers to curb overfitting, since those layers held most of its roughly 60 million parameters.
## 1
Imagine a football team in which one star scores all the goals. The team looks brilliant until the star is injured, and then it collapses.

A smart coach would sometimes bench the star in training. The others would be forced to learn to score too, and the team would become strong without relying on any one player.

**Dropout** does this to a neural network. At every training step, it randomly switches off a share of the units, say half, for that step only. The network cannot rely on any particular unit being there, so every part has to learn something useful by itself, and the knowledge gets spread across the network. When training is over, every unit plays together.

?? Why does switching off random units during training help?
- It makes training faster by using fewer units.
- *Each unit has to be useful without relying on specific others, so the network memorises less.
- It removes bad data.
- It permanently shrinks the network.
>> Spreading what is learned across many units makes the network less likely to memorise quirks of the training data.

## 2
**Dropout** sets each unit's output to zero with a chosen probability $p$ (often 0.1 to 0.5) during training, using a fresh random pattern for every example and step. Units that survive are scaled up by $1/(1-p)$, so the total signal keeps the same average size. This is called inverted dropout.

**At test time** nothing is dropped. Because of the scaling during training, no further adjustment is needed.

**What it fights.** It is a form of [[regularisation]] aimed at [[overfitting]]. Without it, units can "co-adapt": a pair of units learn a quirk of the training set that only works when both are present. Dropout breaks such partnerships, because a partner may be missing.

**Two ways to picture it.**

- **An ensemble**: each step trains a different thinned-out sub-network. The full network at test time is like an average of a huge number of them, which usually predicts better than any one.
- **Noise injection**: the randomness makes the network learn features that hold up when parts of the input are missing.

**Where it is used.** In the fully connected layers of older image networks, in the original [[transformer]] (with $p = 0.1$), and in many smaller models. Very large language models trained on huge datasets often use none, since they see each example roughly once and have little chance to memorise.

**How to think about it.** Dropout is a deliberate handicap to build resilience. It sits alongside other ways to limit what a [[network]] can memorise: [[weight-decay]], data [[augmentation]] and [[early-stopping]].

?? What happens at test time in a network trained with dropout?
- Half the units are dropped at random.
- *All units are used, and no random dropping happens.
- The network is retrained.
- Only the dropped units are used.
>> Dropout is a training-time technique; prediction uses the whole network.

## 3
**Dropout by hand.** A layer outputs $[2, 4, 6, 8]$. Use $p = 0.5$ and a random mask $[1, 0, 1, 0]$ (1 = keep).

- Masked: $[2, 0, 6, 0]$.
- Scaled by $1/(1-p) = 2$: $[4, 0, 12, 0]$.

On a different step, another mask such as $[0, 1, 1, 0]$ gives $[0, 8, 12, 0]$.

**Why the scaling.** Each number survives with probability 0.5 and is then doubled, so its average over many steps is $0.5 \times 2 \times x = x$. At test time the unmasked values are used as they are, which matches the training average. Without the scaling, the next layer would see numbers twice as large at test time as it did in training.

**How many sub-networks?** A layer with 1,000 units can be thinned in $2^{1000}$ different ways, so no two steps use the same sub-network. This is why the "ensemble" idea is a loose picture, not a literal one.

**What it costs.** With $p = 0.5$, only half the units get a gradient on any step, so training takes longer to converge. In exchange, the gap between training and validation loss shrinks. When a network is underfitting, adding dropout makes things worse.

**A rule of thumb.** Try $p = 0.1$ in transformers and small networks, and up to 0.5 in wide fully connected layers.

?? In the example, dropout with p = 0.5 turns [2, 4, 6, 8] with mask [1, 0, 1, 0] into what?
- [2, 0, 6, 0]
- *[4, 0, 12, 0]
- [1, 2, 3, 4]
- [0, 4, 0, 8]
>> The kept values are multiplied by 1/(1 − 0.5) = 2 to keep the average the same.

## 4
```python
import torch.nn as nn

mlp = nn.Sequential(
    nn.Linear(784, 512), nn.ReLU(), nn.Dropout(p=0.3),
    nn.Linear(512, 512), nn.ReLU(), nn.Dropout(p=0.3),
    nn.Linear(512, 10),
)
mlp.train()   # dropout active
mlp.eval()    # dropout off: always do this before validating or serving
```

**Variants.**

| Variant | What it drops | Where |
|---|---|---|
| Standard | individual units | fully connected layers |
| Spatial / channel dropout | whole feature maps | convolution layers, where neighbouring pixels are correlated |
| DropPath / stochastic depth (Huang and colleagues, 2016) | whole residual blocks | very deep networks ([[residual]]) |
| Attention dropout | some attention weights | transformers |
| DropConnect | individual weights | rarely used |

**Monte Carlo dropout.** Gal and Ghahramani (2016) kept dropout on at test time, ran the same input many times and used the spread of the answers as a rough measure of uncertainty ([[uncertainty]]). It is cheap, but the estimates are only approximate and often too narrow.

**Interactions to watch.**

- **With batch normalisation**: dropout changes the variance of the numbers that normalisation measures, which can shift results between training and testing (Li and colleagues, 2019). Many designs drop dropout when they use batch norm.
- **With mixed precision**: no special issue, but the random mask costs a little memory.
- **Underfitting**: if training loss stays high, dropout is not the answer. Lower it or remove it ([[learning-curves]]).
- **A forgotten `model.eval()`** makes validation scores noisy and lower than they should be.

?? A network's training loss is already high and not falling. What should you do about dropout?
- Increase it, to help the network generalise.
- *Lower or remove it, because the network is underfitting, not overfitting.
- Keep it on at test time.
- Switch it to attention only.
>> Dropout fights overfitting; it makes underfitting worse.

## 5
**Origins.** Hinton and colleagues (2012) proposed preventing "co-adaptation of feature detectors" by randomly omitting units; Srivastava, Hinton, Krizhevsky, Sutskever and Salakhutdinov (2014) gave the full account and showed gains across speech, vision and text tasks. Wager, Wang and Liang (2013) showed that, for simple models, dropout acts like an adaptive form of L2 regularisation ([[l1-l2]]).

**A Bayesian reading.** Gal and Ghahramani (2016) interpreted dropout networks as an approximation to Bayesian inference ([[bayesian-ml]]). Critics note that the approximation is crude, and the quality of its uncertainty estimates varies.

**Dropout in the era of scale.** Most large language models trained on one pass over very large datasets use no dropout. Liu and colleagues (2023) found a twist: dropout used only in the early part of training, then switched off, can reduce underfitting and improve final results, and that dropout kept on only late in training can help models that overfit.

**Related ideas.** Masking pieces of the input rather than the units gives masked autoencoders for images (He and colleagues, 2021) and masked language models ([[masked-lm]]). Dropping whole layers or experts connects to [[moe]].

Open: why a trick this crude works so well in some settings and not in others, and how regularisation should change as models see more data than they can memorise.

?? What did Liu and colleagues (2023) find about "early dropout"?
- It permanently damages the network.
- *Using dropout only at the start of training can reduce underfitting and improve results.
- It works only at test time.
- It is the same as weight decay.
>> A brief period of dropout early on helped optimisation, even though dropout is usually thought of as a cure for overfitting.

@@ contrastive
say: Learning by pulling matching pairs close together and pushing mismatched ones apart.
mixup: Contrastive learning does not need someone to label every example with a category. The only labels are which things belong together, such as two crops of one photo or an image and its caption, and the rest of the batch supplies the mismatches for free.
real: In 2021 OpenAI released CLIP, trained by Alec Radford and colleagues on 400 million image and text pairs collected from the internet. With a contrastive objective, it learned to match each image to its caption. Without being trained on any ImageNet labels, it could then classify ImageNet pictures by comparing them with text such as "a photo of a dog", and reached 76.2% top-one accuracy, equal to the original supervised ResNet-50.

## 1
Imagine a party game. Photos from a family holiday are spread over a table, and the captions are in a pile. You pick a caption and have to find the matching photo. At first you guess. But every time you are told "no, that one goes with this other caption", you get a better sense of what makes a caption and a photo belong together.

**Contrastive learning** is that game, played by a model with millions of pairs. It is shown things that belong together (a photo and its caption, two views of the same object) and, by comparison, things that do not. It learns to turn each into a list of numbers, a point in space, so that pairs that match land close together and pairs that do not land far apart.

Nobody had to write "this is a dog". The pairing itself is the teacher. At the end, you have a map in which similar things sit near each other, ready for search, sorting and matching.

?? What does contrastive learning try to do?
- Make every example look identical.
- *Place matching pairs close together and mismatched ones far apart.
- Predict the next word.
- Remove noise from images.
>> The training signal is "these belong together, those do not".

## 2
**Contrastive learning** trains an encoder that maps inputs to [[embedding|embeddings]] (vectors) so that a similarity score is high for **positive** pairs and low for **negative** pairs. It is a kind of [[metric-learning]]: learning a notion of distance.

**Where do the pairs come from?**

- **Two views of one input**: make two random changes to the same photo, such as different crops and colours. They are positives. Pictures of other things are negatives ([[augmentation]]).
- **Two modalities**: an image and its caption, or a sound and its video. This is how [[clip|CLIP]] was trained.
- **Neighbouring text**: two sentences from the same paragraph, or a question and the passage that answers it. This is how many [[embedding-models|text embedding models]] are trained.

**The loss.** For one anchor, compare its similarity to its positive against its similarity to every negative, turn the scores into probabilities with [[softmax]], and use cross-entropy to make the positive win ([[cross-entropy]]). This loss is called InfoNCE. A temperature setting controls how sharply it separates close from far.

**Why it matters.** It gives useful representations from raw, unlabelled data, which is almost all the data there is. The same embeddings drive similarity search ([[vector-search]]), recommendation and zero-shot classification.

**How to think about it.** The model is never told what the features should be. It is told only what must stay the same (a cat is a cat in any crop) and what must differ (this cat is not that dog), and it works out the features that serve both. What you choose to call "the same" defines what the model learns to ignore.

?? In contrastive training on photos, what is a typical positive pair?
- Two different animals.
- *Two randomly altered views of the same photo.
- A photo and a random caption.
- A photo and its file size.
>> Views of the same underlying picture should have similar embeddings, whatever the crop or colours.

## 3
**One batch, by hand.** A batch has 3 image-caption pairs. For image 1, the similarity (cosine, between −1 and 1) with each caption is: caption 1 (its own) 0.9, caption 2 0.1, caption 3 −0.2. Use temperature $\tau = 0.5$ and divide: $[1.8, 0.2, -0.4]$.

Softmax: $e^{1.8} = 6.05$, $e^{0.2} = 1.22$, $e^{-0.4} = 0.67$. Sum 7.94. The probability on the right caption is $6.05 / 7.94 = 0.76$.

$$\text{loss} = -\ln 0.76 \approx 0.27$$

**A bad case.** If the similarities were $[0.2, 0.6, 0.1]$ (the wrong caption looks closest), the scaled scores are $[0.4, 1.2, 0.2]$, the probability on the right one is $0.25$ and the loss is $-\ln 0.25 \approx 1.40$. Training will move image 1 and caption 1 together and push caption 2 away.

**A benchmark.** With $N$ items in a batch and no knowledge at all, each candidate gets probability $1/N$, so the loss is $\ln N$: $\ln 3 = 1.10$ here. Larger batches mean a harder game, since there are more negatives to tell apart.

**Both ways.** CLIP does this twice: for each image, find the caption among all captions, and for each caption, find the image among all images, and takes the average of the two losses.

**What the temperature does.** A low $\tau$ magnifies differences and focuses the loss on the hardest negatives; a high $\tau$ treats all negatives alike. CLIP learns $\tau$ as a parameter.

?? A batch of 8 pairs and a model with no knowledge: roughly what is the starting loss per anchor?
- 0
- 1
- *About 2.08, which is ln 8
- 8
>> Each of the 8 candidates would get probability 1/8, and −ln(1/8) = ln 8 ≈ 2.08.

## 4
```python
import torch, torch.nn.functional as F

def clip_loss(img_emb, txt_emb, logit_scale):
    img = F.normalize(img_emb, dim=-1)
    txt = F.normalize(txt_emb, dim=-1)
    logits = img @ txt.T * logit_scale.exp()          # (N, N), scale = 1 / temperature
    target = torch.arange(len(img), device=img.device) # the diagonal is correct
    return (F.cross_entropy(logits, target) +
            F.cross_entropy(logits.T, target)) / 2
```

**Design choices.**

- **Batch size**: more negatives give a sharper signal. SimCLR (Chen and colleagues, 2020) used batches of up to 8,192, and CLIP used 32,768, spread across many chips. Memory limits this, so tricks such as a queue of stored embeddings (MoCo, He and colleagues, 2020) or chunked loss calculation are used.
- **Hard negatives**: examples that look similar but are not matches teach the most, and are mined deliberately in search models.
- **Augmentations matter**: for images, random crops plus colour changes are the key ingredients in SimCLR. Choose changes that keep what you want to preserve.
- **Sigmoid loss**: SigLIP (Zhai and colleagues, 2023) treats every pair as an independent yes/no, which needs less communication between chips.

**Failure modes.**

- **False negatives**: a different photo of the same dog is treated as a mismatch, pushing apart things that should be close.
- **Collapse**: if all outputs became identical, positives would be perfectly close. Negatives prevent this. Methods without negatives (BYOL, Grill and colleagues, 2020) need other tricks.
- **Shortcuts**: the model solves the game with an easy cue such as the colour histogram instead of the content.
- **Bias from captions**: whatever is in the web captions, including stereotypes, goes into the embeddings ([[data-bias]]).

**Debugging.** Check the loss against $\ln N$ at the start. Look at the nearest neighbours of some embeddings by eye. Track retrieval accuracy on a held-out set of pairs.

?? Why do larger batches usually help contrastive learning?
- They make each step cheaper.
- *Each anchor is compared with more negatives, which gives a harder and more informative task.
- They remove the need for augmentation.
- They lower the temperature automatically.
>> More mismatched examples in the batch means more things to tell apart.

## 5
**Origins.** Hadsell, Chopra and LeCun (2006) trained networks to place similar pairs close and dissimilar pairs apart. Schroff and colleagues (2015) used triplets of an anchor, a positive and a negative to train FaceNet ([[metric-learning]]). Oord, Li and Vinyals (2018) introduced the InfoNCE loss as a bound on the information shared between two views.

**Self-supervised vision.** SimCLR (Chen and colleagues, 2020) and MoCo (He and colleagues, 2020) closed much of the gap between learning without labels and learning with them on ImageNet. Radford and colleagues (2021) then moved the idea to images paired with text, giving CLIP and models that can be pointed at any category in words ([[multimodal]]). For text, SimCSE (Gao and colleagues, 2021) showed that even dropout noise alone can supply positive pairs.

**Why does it work?** Wang and Isola (2020) described the loss as pushing two properties: alignment (positives close) and uniformity (points spread evenly over the sphere). Saunshi and colleagues (2019) gave a theory of when features learned this way help later classification. Yet the full story is incomplete: the results depend heavily on the choice of augmentations, which are a form of human knowledge about what should be ignored.

**Without negatives.** BYOL (Grill and colleagues, 2020) and DINO (Caron and colleagues, 2021) learn by matching a student to a slowly updated teacher, with no negatives at all, and work well.

Open: why methods without negatives avoid collapse, how to choose the "same" and "different" without hand-crafted augmentations, and how to learn from very large unpaired collections of video and sensor data.

?? What did Wang and Isola (2020) describe contrastive loss as encouraging?
- Compression and decompression.
- *Alignment of positive pairs together with uniform spreading of all embeddings.
- Memorising the labels.
- Making every embedding the same.
>> The loss pulls positives together while pushing the whole set of points to cover the sphere evenly.

@@ optimisers
say: Smarter downhill steps that remember past gradients and adapt the step size for every parameter.
mixup: A fancier optimiser does not find a better solution by magic. It takes steps differently, which can reach a good setting in far fewer steps or make training possible at all. The best settings of the learning rate and other dials still need tuning.
real: Diederik Kingma and Jimmy Ba introduced Adam in 2014, and it was published at ICLR in 2015. Its authors recommended default settings of a learning rate of 0.001, and decay rates of 0.9 and 0.999 for the two running averages. The GPT-3 paper (2020) reports training its models with Adam using a decay rate of 0.95 for the second average, together with gradient clipping at 1.0. Variants of Adam are still the default way to train most large models.

## 1
Picture a ball rolling down a bumpy hillside in thick fog. Plain gradient descent is like taking one careful step at a time in whatever direction the ground slopes right now. On a long narrow valley, that means zig-zagging from side to side while barely moving along the valley floor.

Two ideas improve it. First, **momentum**: let the ball keep some of its speed. Side-to-side bumps cancel out, while the steady downhill direction builds up, and the ball rolls along the valley.

Second, **adaptive steps**: give each direction its own step size. If one direction is steep and jumpy, take small steps there. If another is flat and quiet, take bigger ones.

**Adam** combines both. It is the optimiser that most large models are trained with.

?? What does momentum do in an optimiser?
- It adds random noise.
- *It carries over part of the previous direction, so steady progress builds up and zig-zags cancel.
- It makes every step the same size.
- It stops the training.
>> Remembering recent gradients smooths the path and speeds up travel along consistent directions.

## 2
Plain [[gradient-descent]] updates each parameter by $-\eta g$, where $g$ is the gradient and $\eta$ the [[learning-rate]]. **Optimisers** change the rule.

**Momentum.** Keep a running velocity $v \leftarrow \beta v + g$ and step along $v$. With $\beta = 0.9$, the velocity is about an average of the last 10 gradients, which smooths noise from [[sgd|mini-batches]] and speeds up consistent directions.

**Adaptive step sizes.** Keep a running [[average]] of each parameter's squared gradient. Divide that parameter's step by its square root. Parameters with large, jumpy gradients get smaller steps, and those with tiny gradients get larger ones. The idea goes back to AdaGrad (Duchi and colleagues, 2011) and RMSProp (Hinton, 2012).

**Adam** (adaptive moment estimation) does both: a running average of the gradient (the first moment, like momentum) and of its square (the second moment).

$$m \leftarrow \beta_1 m + (1-\beta_1) g, \qquad v \leftarrow \beta_2 v + (1-\beta_2) g^2$$

$$\theta \leftarrow \theta - \eta\,\frac{\hat{m}}{\sqrt{\hat{v}} + \varepsilon}$$

The hats mean a correction for the fact that both averages start at zero.

**Why it matters.** Different parameters of a big network live on very different scales. Adam gives a good step for each without much hand-tuning. It is the default for [[transformer|transformers]] ([[language-model|language models]]).

**What it is not.** It is not a different goal. Every optimiser walks downhill on the same [[loss]]; they differ in how they step. And the learning rate still matters a great deal ([[lr-schedules]]).

**How to think about it.** Plain gradient descent trusts the current slope. Momentum trusts the recent trend. Adam also asks how noisy each direction is, and scales its trust accordingly. Memory costs follow: Adam stores two extra numbers for every parameter.

?? What does Adam's second running average (of squared gradients) do?
- It makes training slower.
- *It scales each parameter's step down when its gradients are large or noisy and up when they are small.
- It removes the learning rate.
- It adds momentum.
>> Dividing by the root of this average gives every parameter a step size suited to its own scale.

## 3
**Momentum by hand.** With $\beta = 0.9$ and velocity starting at 0:

- Gradients $1, 1, 1$ (a steady slope): velocities $1$, $0.9 \times 1 + 1 = 1.9$, $0.9 \times 1.9 + 1 = 2.71$. The speed builds towards 10 times the gradient.
- Gradients $+1, -1, +1$ (a zig-zag): velocities $1$, $-0.1$, $0.91$. The oscillation stays small compared with the steady case.

**Adam by hand.** Settings $\beta_1 = 0.9$, $\beta_2 = 0.999$. Take a single parameter.

Step 1, with gradient $g = 0.1$:

- $m = 0.1 \times 0.1 = 0.01$ and $v = 0.001 \times 0.01 = 0.00001$.
- Correct for the zero start: $\hat{m} = 0.01 / (1 - 0.9) = 0.1$ and $\hat{v} = 0.00001 / (1 - 0.999) = 0.01$.
- Step: $\eta \times 0.1 / \sqrt{0.01} = \eta \times 1$.

Step 2, with gradient $g = 0.2$:

- $m = 0.9 \times 0.01 + 0.1 \times 0.2 = 0.029$ and $v = 0.999 \times 0.00001 + 0.001 \times 0.04 \approx 0.00005$.
- $\hat{m} = 0.029 / 0.19 = 0.153$, $\hat{v} = 0.00005 / 0.002 = 0.025$, so the step is $\eta \times 0.153 / 0.158 \approx 0.97\,\eta$.

The step is about the size of the learning rate whether the gradient is 0.1 or 0.2, or 100. **Adam's steps depend on the direction of the gradient and not on its scale**, which is why one learning rate suits parameters that behave very differently.

**Memory.** For a model with $N$ parameters, plain SGD with momentum stores $N$ extra numbers. Adam stores $2N$. For a 7-billion-parameter model, with the extra numbers in 32-bit, that is 56 GB, more than the weights themselves.

?? In Adam's first step, roughly how big is the update compared with the learning rate?
- Thousands of times larger.
- *About the same size as the learning rate, whatever the gradient's scale.
- Zero.
- Half the gradient.
>> The corrected m divided by the square root of the corrected v is about 1 on the first step.

## 4
```python
import torch

opt = torch.optim.AdamW(model.parameters(), lr=3e-4, betas=(0.9, 0.95),
                        weight_decay=0.1)
sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=3e-4, total_steps=T)

for x, y in loader:
    loss = loss_fn(model(x), y)
    opt.zero_grad(set_to_none=True)
    loss.backward()
    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    opt.step(); sched.step()
```

**Which one?**

| Optimiser | Memory per parameter | Typical use | Note |
|---|---|---|---|
| SGD + momentum | 1 extra | image classifiers | often generalises well, needs tuning |
| Adam | 2 extra | general | may overfit slightly more than SGD in some vision tasks |
| AdamW (Loshchilov and Hutter, 2017) | 2 extra | transformers | decouples weight decay from the adaptive step ([[weight-decay]]) |
| Adafactor | much less | very large models | stores a compressed form of the second moment |
| Lion (Chen and colleagues, 2023) | 1 extra | some vision and language tasks | found by automated search; uses only the sign of the update |
| Muon (Jordan and colleagues, 2024) | 1 extra for matrices | language models | orthogonalises the update of each weight matrix |

**Settings that matter.**

- **Learning rate**: a peak around $10^{-4}$ to $10^{-3}$ for small and medium transformers, lower for bigger ones, with warm-up then decay ([[lr-schedules]]).
- **$\beta_2$**: 0.95 is common for large language models, where the default 0.999 averages over too long a history and reacts slowly when the gradients change ([[loss-spikes]]).
- **$\varepsilon$**: $10^{-8}$ by default; larger values help in low precision ([[mixed-precision]]).
- **Clip gradients** ([[grad-clipping]]).

**Failure modes.** A learning rate too high gives divergence or NaN. Mismatched weight decay leads to a model that trains but generalises worse. Optimiser state must be saved with the weights, or resuming from a checkpoint restarts the averages ([[checkpoints]]).

?? Why must a checkpoint include the optimiser's state, not just the weights?
- Weights are not needed to resume.
- *Without Adam's running averages, resuming restarts the optimiser's memory and can disturb training.
- The state is the training data.
- It makes the file smaller.
>> The running averages are part of what determines the next step.

## 5
**Beginnings.** Polyak (1964) proposed momentum ("heavy ball"), and Nesterov (1983) a lookahead version with better guarantees for smooth convex problems. Adaptive methods came with AdaGrad (2011), RMSProp (2012) and Adam (2014).

**Do adaptive methods generalise worse?** Wilson and colleagues (2017) argued that adaptive methods can find solutions that generalise worse than SGD on some problems. For transformers, Adam clearly beats SGD, and work by Zhang and colleagues (2020) pointed to heavy-tailed gradient noise in language models as one reason. Reddi, Kale and Kumar (2018) found a case where Adam fails to converge and proposed a fix, though in practice the problem rarely appears.

**Second-order ideas.** Shampoo (Gupta and colleagues, 2018) uses matrix-shaped preconditioning, an approximation to second-order information, and distributed versions have been used at scale. The AlgoPerf benchmark (Dahl and colleagues, 2023) was built to compare optimisers fairly across tasks, since many claimed improvements disappear under careful tuning.

**Newer optimisers.** Lion came from a program search over update rules (Chen and colleagues, 2023). Muon, by Keller Jordan and collaborators (2024), orthogonalises the update for each weight matrix, and Liu and colleagues (2025) reported scaling it to large language model training with better efficiency than AdamW at matched settings.

**Hyperparameters transfer.** With the right parameterisation, learning rates found on a small model carry over to big ones (Yang and colleagues, 2021, "μP"), reducing the cost of tuning.

Open: whether a principled optimiser can replace Adam at scale, why Adam works so well on transformers, and how optimiser choice interacts with batch size and data.

?? What was the aim of the AlgoPerf benchmark?
- To prove Adam is the best.
- *To compare training algorithms fairly across tasks, since claimed gains often vanish under careful tuning.
- To measure GPU speed.
- To rank datasets.
>> Fair comparison needs the same tuning effort for every method on many workloads.

@@ initialisation
say: How the parameters are set before training. Badly scaled starts make deep networks impossible to train.
mixup: Starting every weight at zero, or at one big shared number, is not a safe neutral choice. Identical weights make neurons copy each other forever, and badly scaled random ones make the signal shrink to nothing or explode before learning even starts.
real: In 2015 Kaiming He and colleagues at Microsoft Research published a study of rectified activations, including a rule for setting the starting weights of networks that use ReLU. They showed that the earlier popular rule, from Glorot and Bengio (2010), slowed or stalled the training of very deep ReLU networks, while theirs let them train. The same paper reported 4.94% top-five error on ImageNet, the first result reported to beat the roughly 5.1% error of a human labeller on that test.

## 1
Imagine a choir of 100 singers, each told to sing along with the singers on their left. If everyone starts very quietly, the sound fades to silence by the last row. If everyone starts too loudly, it grows louder and louder until it is a roar. Only if each singer adds the right amount does the sound arrive at the back at a sensible volume.

A deep network is like that choir. Numbers pass through layer after layer, and each layer multiplies them by its weights. The **starting values** of those weights decide whether the signal arrives at the end at a sensible size, before any learning has happened. If they are too small, the signal dies. If they are too big, it explodes. In both cases, learning has nothing useful to work with.

Good initialisation is choosing the right volume at the start, and there is a simple rule for it.

?? What can go wrong if a deep network's starting weights are too large?
- Nothing, it just learns faster.
- *The numbers grow layer after layer until they explode, and training fails.
- The network forgets its data.
- It uses less memory.
>> Each layer multiplies the signal, so a small excess per layer becomes an enormous one after many layers.

## 2
**Initialisation** sets the weights before the first step of training. The standard choice is random numbers drawn from a bell curve (or a flat range) with a carefully chosen spread.

**Two jobs.**

- **Break the symmetry.** If all weights in a layer start equal, every neuron receives the same signal and the same update, and they stay copies of each other forever. Random starts make them different, so they can learn different things.
- **Keep the scale steady.** Choose the spread so that the typical size of the numbers stays about the same from layer to layer, going forward, and the gradients stay about the same going backward ([[vanishing|vanishing and exploding gradients]]).

**The rules.** For a layer with $n_{\text{in}}$ inputs:

- **Glorot or Xavier** (for tanh and sigmoid): variance $2 / (n_{\text{in}} + n_{\text{out}})$.
- **He** (for ReLU): variance $2 / n_{\text{in}}$. The 2 makes up for ReLU zeroing about half the numbers.

Biases usually start at zero, which is fine, because the weights already break the symmetry.

**Why it matters.** Before these rules were known, networks deeper than a handful of layers were notoriously hard to train. With good starts, plus [[normalisation]] and [[residual|skip connections]], very deep networks became routine. It also sets the stage for [[transfer]]: a pretrained network is just a very good starting point.

**How to think about it.** Training is a journey downhill; initialisation chooses where on the map you begin. A start that is too steep, too flat or in the wrong region makes the whole trip hard. Any [[network]] has this issue, and it is a direct cause of the problem described in [[vanishing]].

?? Why not start all the weights at zero?
- Zero is not a number.
- *Every neuron in a layer would get identical updates and stay identical, so they could never learn different things.
- It would make the network too large.
- It would make training too fast.
>> Symmetry must be broken with random differences.

## 3
**Watching the scale, by hand.** A layer has $n = 100$ inputs, each with variance 1. One output is a sum of 100 products, each input times a weight with variance $\sigma^2$. Because the pieces are independent, the output variance is

$$n\,\sigma^2 \times 1 = 100\,\sigma^2$$

Now stack 10 such layers (ignoring activation functions for now):

| Weight spread $\sigma$ | Variance per layer | After 10 layers |
|---|---|---|
| 0.05 ($\sigma^2 = 0.0025$) | 0.25 | $0.25^{10} \approx 10^{-6}$ |
| 0.10 ($\sigma^2 = 0.01$) | 1 | 1 |
| 0.20 ($\sigma^2 = 0.04$) | 4 | $4^{10} \approx 10^{6}$ |

Only $\sigma^2 = 1/n$ keeps the scale steady. A choice that looks only slightly off turns into a factor of a million over 10 layers, and over 100 layers it would be astronomically worse.

**Why ReLU needs a 2.** ReLU sets negative numbers to zero, which removes about half of the squared values. The output variance becomes $n\,\sigma^2 / 2$, so to keep it steady you need $\sigma^2 = 2/n = 0.02$ for $n = 100$, which is He's rule.

**Backward as well.** Gradients are multiplied by transposed weights on the way back. Glorot's rule, with $n_{\text{in}} + n_{\text{out}}$ in it, is a compromise that tries to keep both the forward signals and the backward gradients steady when the layer's input and output sizes differ.

?? With 100 inputs and ReLU, which weight variance keeps the signal's scale steady?
- 1
- 0.01
- *0.02
- 0.5
>> He's rule is variance 2 divided by the number of inputs: 2/100 = 0.02.

## 4
```python
import torch.nn as nn

def init_weights(m):
    if isinstance(m, (nn.Linear, nn.Conv2d)):
        nn.init.kaiming_normal_(m.weight, nonlinearity="relu")   # He rule
        if m.bias is not None:
            nn.init.zeros_(m.bias)

model.apply(init_weights)
```

PyTorch's defaults for linear and convolution layers already use a sensible scaled rule, but they are not always the right one for your activation function or architecture.

**What current practice looks like.**

- **Transformers**: weights drawn from a normal distribution with a small standard deviation (GPT-2 used 0.02), with the output projections of each residual branch scaled down by $1/\sqrt{N}$ for $N$ layers, so the sum of many branches does not grow with depth ([[residual]]).
- **Zero-init the last layer of each residual branch** (or the final normalisation scale), so each block starts as the identity. This was used by Goyal and colleagues (2017) to train ImageNet with very large batches.
- **Orthogonal initialisation** (Saxe and colleagues, 2013) for recurrent weights keeps signals from shrinking or growing across time steps ([[sequence-nets]]).
- **Data-driven**: LSUV (Mishkin and Matas, 2015) runs a batch through the net and rescales each layer until its outputs have unit variance.
- **Output layer**: start small, so the first predictions are near uniform and the starting loss is close to $\ln K$ ([[cross-entropy]]).

**Checks.** Before training, print the standard deviation of each layer's output on one batch. Large differences between layers are a warning. Check that the first loss is close to what a random guesser would get ([[debugging-nets]]).

**Failure modes.** A loss that explodes in the first steps, activations that are all zero (dead ReLUs from a bad start and a high learning rate), or a network that sits still at the start and slowly escapes.

?? Why is the output layer often initialised with small weights?
- To make the output larger.
- *So the first predictions are near uniform and the starting loss is close to the value expected from random guessing.
- Because small weights cannot be trained.
- To avoid using a bias.
>> A sensible starting loss makes bugs easy to spot and avoids a huge initial gradient.

## 5
**History.** LeCun and colleagues' "Efficient BackProp" (1998) advised scaling initial weights by the number of inputs. Hinton and Salakhutdinov (2006) used layer-by-layer pretraining to get deep networks started. Glorot and Bengio (2010) analysed signal and gradient sizes through layers and proposed the Xavier rule, and He and colleagues (2015) adapted it to ReLU.

**Theory of signal propagation.** Schoenholz and colleagues (2017) and Pennington, Schoenholz and Ganguli (2017) used mean-field theory to show that at initialisation, networks sit in an "ordered" or "chaotic" phase, and only near the edge between them can signals travel through hundreds of layers. Xiao and colleagues (2018) used these ideas to train plain convolutional networks 10,000 layers deep with no skip connections, by setting the starting weights to be orthogonal in a special way.

**Starting values and the dials.** Yang and colleagues (2021) showed that with a particular scaling of the initial weights and learning rates (μP), the best learning rate found on a small model stays good as the width grows, so settings can be tuned cheaply and transferred to a very large model. This changed how big runs are planned ([[scaling]]).

**Why pretraining wins.** The best starting point of all is another network's trained weights. The Lottery Ticket paper (Frankle and Carbin, 2019) found that within a randomly initialised network there are small sub-networks which, trained alone from their original starting values, can match the full network, suggesting that the luck of the initial values matters more than expected.

Open: a full theory linking initialisation to which solution training finds, and starting rules that work automatically for new architectures.

?? What did Yang and colleagues' μP scaling allow?
- Networks with no learning rate.
- *Good learning rates tuned on a small model to carry over to a much larger one.
- Training with no data.
- Removing the need for normalisation.
>> With the right scaling of starts and step sizes, the optimal settings stay stable as width grows.

@@ transfer
say: Start from a network trained on a big task and adapt it to yours with far less data.
mixup: Transfer learning does not copy the answers from the old task. It reuses general features, such as edges or word meanings, that were learned on a big task. When the new task is very different, the reused features can help little or even hurt.
real: In 2017 a team at Stanford led by Andre Esteva and Sebastian Thrun published a study in Nature on classifying skin cancer from photographs. They started from an Inception v3 network already trained on ImageNet, everyday photos of objects, and fine-tuned it on 129,450 clinical images covering over 2,000 diseases. On the tests reported, it performed on a par with 21 board-certified dermatologists. A network that had never been shown a skin lesion could, after fine-tuning, match specialists.

## 1
Someone who has learned to play the piano finds the guitar easier than a complete beginner does. They already know how to read music, keep time and train their fingers. They do not start from zero. They only have to learn what is new.

**Transfer learning** gives a network that head start. Take a network that has already been trained on a big task, such as recognising a million kinds of everyday photo, and adjust it to your task, such as spotting plant diseases or sorting X-rays. The early parts of the network already know about edges, textures and shapes. You only need to teach the last part what is special about your problem, and you can do that with far fewer examples, in much less time.

Almost everything built with AI today starts this way, because starting from nothing is slow and costly.

?? Why does transfer learning need less data for the new task?
- The new task is always easier.
- *The network has already learned general features from a large task and only has to adapt them.
- It does not use training data.
- It copies the answers from the old task.
>> General patterns carry over, so only the task-specific part needs to be learned.

## 2
**Transfer learning** reuses what a network learned on a **source** task for a different **target** task. In practice, the weights from a pretrained [[network]] become the starting point, in place of random [[initialisation|initial values]].

**Two common ways.**

- **Feature extraction**: freeze the pretrained network, use its outputs as features, and train only a small new head on top (often just a linear layer).
- **Fine-tuning**: start from the pretrained weights and continue training some or all of them, with a small [[learning-rate]] ([[fine-tuning]]).

**Why it works.** Early layers in vision networks learn general features, such as edges and colour blobs, that are useful for almost any picture. Later layers are more specific to the source task. The same is true in language: a model trained to predict text learns grammar and facts that help with almost any language task. The network's [[representation]] of its input is what is being reused.

**Where it is used.** Medical imaging, satellite images, speech for rare languages, and nearly every language application. It is the reason a team with a few thousand labelled examples can build something good. The step before the transfer is [[pretraining]]; the later specialisation is [[fine-tuning]] and [[instruction-tuning]].

**What it is not.** It does not guarantee success. If the source and target are very different, such as photos and radar images, little transfers. A source with biases passes them on. And a pretrained network can only be reused if you have its weights and its input format.

**How to think about it.** Pretraining makes a general-purpose starting point; transfer is the act of moving it to a new place with a short, gentle training. The better the starting point, the less you need to do.

?? In feature extraction, which part of the network is trained?
- All layers.
- *Only a small new head on top of the frozen pretrained network.
- Only the first layer.
- None of it.
>> The pretrained part is frozen and used as a feature maker; the new head learns the target task.

## 3
**Counting what must be learned.** Take a ResNet-50 pretrained on ImageNet. It has about 25.6 million parameters. You have 1,000 labelled photos of 10 kinds of plant disease.

- **Training from scratch**: 25.6 million parameters from 1,000 images. The network will memorise the training photos and generalise badly.
- **Feature extraction**: the last layer of the network gives 2,048 numbers per image. A new linear layer to 10 classes has $2{,}048 \times 10 + 10 = 20{,}490$ parameters, about 0.08% of the network. That is a task 1,000 images can support.
- **Fine-tuning**: unfreeze some or all layers, use a learning rate around ten times smaller than for the new head, for a few epochs.

**A simple decision table.**

| Your data | Similar to source? | Good approach |
|---|---|---|
| Small | Yes | Feature extraction, or fine-tune only the last block |
| Small | No | Fine-tune more layers, with strong regularisation, or collect data |
| Large | Yes | Fine-tune everything |
| Large | No | Fine-tune everything, and consider training from scratch if the gap is wide |

**A learning rate for each layer.** A common recipe: head at $10^{-3}$, the last block at $10^{-4}$, early layers at $10^{-5}$ or frozen. Early layers hold general features that you do not want to disturb.

**Check the gain.** Train a small baseline from scratch on the same data. If the pretrained one is not clearly better, something is wrong with the setup (wrong input scaling, a frozen layer that should not be, a learning rate too high).

?? A new linear head from 2,048 features to 10 classes has how many parameters?
- 2,048
- 10
- *20,490
- 25.6 million
>> 2,048 × 10 weights plus 10 biases is 20,480 + 10 = 20,490.

## 4
```python
import torch, torch.nn as nn
from torchvision import models

weights = models.ResNet50_Weights.DEFAULT
model = models.resnet50(weights=weights)
preprocess = weights.transforms()              # use the SAME resizing and normalising

for p in model.parameters():                   # stage 1: freeze everything
    p.requires_grad = False
model.fc = nn.Linear(model.fc.in_features, 10) # new head, trainable

opt = torch.optim.AdamW(model.fc.parameters(), lr=1e-3)
# stage 2 (after the head has settled): unfreeze and use small, layer-wise rates
# opt = torch.optim.AdamW([{"params": model.layer4.parameters(), "lr": 1e-4},
#                          {"params": model.fc.parameters(),     "lr": 1e-3}])
```

**Practical rules.**

- **Match the input pipeline.** Use the same image size, colour scaling and tokeniser as in pretraining. A frequent silent bug is feeding numbers in 0 to 255 to a network that expects normalised values.
- **Batch normalisation**: with small batches, keep its running statistics frozen ([[normalisation]]).
- **Gradual unfreezing**: ULMFiT (Howard and Ruder, 2018) unfroze layers one group at a time, from last to first, with lower rates at the bottom, to avoid wiping out what was learned.
- **Parameter-efficient methods**: adapters or LoRA train a small number of extra weights ([[lora]]).
- **Domain gap**: images from a microscope or a different language may call for continued pretraining first ([[continued-pretraining]]).

**Failure modes.**

- **Negative transfer**: the source task pulls the model towards features that do not suit the target, so a model from scratch does better.
- **Catastrophic forgetting**: after fine-tuning, the model loses its old abilities. Fine for a single-purpose model, a problem if you needed both.
- **Inherited problems**: biases, licence terms and security risks in the pretrained weights ([[supply-chain]]).

?? What is a common silent bug when using a pretrained image model?
- Using too many classes.
- *Giving it images with a different size or colour scaling from the ones it was trained with.
- Saving the weights.
- Using a GPU.
>> The pretrained layers expect a particular input format, and a mismatch degrades results without an error.

## 5
**Origins.** Pratt (1993) and others studied reusing network weights for new tasks in the 1990s. Donahue and colleagues (2013, DeCAF) and Razavian and colleagues (2014) showed that features from an ImageNet-trained network, with a simple classifier on top, beat specialised methods on many other vision tasks. Yosinski and colleagues (2014) measured how transferable each layer is: the first layers are general, and the later ones more specific.

**How much does the source matter?** Kornblith, Shlens and Le (2019) found that better ImageNet accuracy generally means better transfer to other tasks, though the link weakens when the networks are fine-tuned on large datasets. He, Girshick and Dollár (2018) showed that, for object detection on COCO, training from scratch can match pretrained models, if given enough time and with proper normalisation. So pretraining mainly speeds things up, and the gain in accuracy is greatest when target data is small.

**The foundation-model era.** Bommasani and colleagues (2021) named very large pretrained models "foundation models", on the grounds that they are adapted to many tasks. In language, Raffel and colleagues (2019, T5) recast every task as text to text, so a single pretrained model could be transferred to all. The default way to build AI has become: choose a pretrained model, then adapt it, or just prompt it.

**Open questions.** Which properties of pretraining data make features transfer? How can we predict, before spending the money, whether a source will help a target? How can a model adapt without forgetting, so it keeps accumulating skills ([[continued-pretraining]])?

?? What did He, Girshick and Dollár (2018) show about ImageNet pretraining for object detection?
- It is always required.
- *Training from scratch could match it with enough training time, so pretraining mainly speeds things up.
- It makes results worse.
- It only works for text.
>> With long enough training and good normalisation, random initialisation caught up, though pretraining still helped with small target datasets.

@@ gpu
say: Graphics chips do thousands of multiplications at once. They turned neural networks from theory into practice.
mixup: A GPU is not simply a faster CPU. It is slower at any one step and much worse at branching, logic and small jobs. It wins because training is mostly the same multiplication repeated on huge grids of numbers, which suits thousands of simple workers.
real: In the 2012 paper that introduced AlexNet, Krizhevsky, Sutskever and Hinton explained that a single GTX 580 graphics card had only 3 GB of memory, which limited the size of network they could train. So they split the network across two cards, with each holding half of the filters, and trained it for five to six days. Graphics chips made for video games had become the tool that made deep networks practical.

## 1
Picture two ways of tiling a huge floor. One is a master craftsman, brilliant and versatile, who lays each tile with perfect skill, one at a time. The other is a crowd of ten thousand ordinary workers, each told only: "lay the tile in front of you". The craftsman does harder jobs. But for a floor of millions of identical tiles, the crowd wins easily.

A computer's main processor, the **CPU**, is the craftsman. A **GPU** (graphics processing unit) is the crowd. It was built to colour the millions of pixels of a video game screen at once, each pixel needing the same simple sums.

Training a neural network turns out to be the same kind of job: the same multiplication and addition repeated over enormous grids of numbers. So the chip built for games became the engine of modern AI.

?? Why is a GPU good at training neural networks?
- It is better at making decisions in complicated code.
- *It can do thousands of simple multiplications and additions at the same time, which is what networks need.
- It stores more data than any other chip.
- It does not use electricity.
>> Network training is mostly the same arithmetic repeated across huge grids, which suits massive parallelism.

## 2
A **GPU** is a chip with thousands of small arithmetic units that run the same instructions on different data at the same time ([[parallelism]]). It was designed for graphics, where each pixel and each corner of a 3D shape needs the same sums.

**The key link: matrices.** Nearly all of a neural network is multiplying big grids of numbers ([[matrix]]). Each output of a matrix product is independent of the others, so thousands can be computed at once. That is a perfect match.

**CPU versus GPU.**

| | CPU ([[cpu]]) | GPU |
|---|---|---|
| Cores | a few to a few hundred | thousands of simpler ones |
| Good at | branching, varied tasks, low delay for one job | the same operation on huge amounts of data |
| Memory | large, fairly slow | smaller, extremely fast ([[hbm]]) |
| Used for | running the operating system and your programs | training and running neural networks |

**Where you meet it.** NVIDIA's data-centre GPUs train and serve most of the world's AI. The same chips, in smaller forms, are in gaming computers. Other makers (AMD, Google's TPUs, and others) build similar chips ([[ai-chips]]).

**What it is not.** A GPU does not run ordinary programs faster. To use it, the work must be written as big, regular chunks of arithmetic, which is what the [[training-loop]] does, and what software such as [[cuda]] provides.

**How to think about it.** A GPU turns the cost of training into two questions: how much arithmetic is there, and how fast can numbers be moved to the arithmetic units? Often the moving, not the arithmetic, is the bottleneck. Cost, power and supply of GPUs now decide who can build large models ([[compute]], [[unit-economics]]).

?? What kind of operation do GPUs do best?
- A long chain of dependent decisions.
- *The same simple operation on very many pieces of data at once.
- Reading files from disk.
- Sending emails.
>> Thousands of small cores doing identical work in parallel is the design.

## 3
**How much arithmetic is a matrix multiplication?** Multiplying two $n \times n$ matrices takes $n^3$ multiplications and about the same number of additions, so roughly $2n^3$ operations.

For $n = 4{,}096$: $2 \times 4{,}096^3 \approx 1.37 \times 10^{11}$, about 137 billion operations, for a single layer's product.

**How long?** Using illustrative round numbers:

- A good CPU sustaining about $5 \times 10^{11}$ operations per second: $1.37 \times 10^{11} / 5 \times 10^{11} \approx 0.27$ s.
- A modern data-centre GPU. NVIDIA's A100 peaks at about $3.1 \times 10^{14}$ operations per second in 16-bit arithmetic: $1.37 \times 10^{11} / 3.1 \times 10^{14} \approx 0.44$ ms.

That is a gap of several hundred times, and a training run does this billions of times.

**Is the arithmetic the bottleneck, or moving numbers?** Count operations per byte moved. For the product above, in 16-bit numbers, the three matrices hold $3 \times 4{,}096^2 \times 2 \approx 100$ MB, so there are $1.37 \times 10^{11} / 10^{8} \approx 1{,}365$ operations per byte. The A100 can do about 156 operations in the time it takes to read one byte ($3.1 \times 10^{14}$ against about $2 \times 10^{12}$ bytes per second). Since 1,365 is far above 156, the product is **compute-bound**: the arithmetic units stay busy.

Adding two vectors does one operation for every 6 bytes, about 0.17 operations per byte. That is **memory-bound**: the units wait for data. This is why fast memory ([[hbm]]) and tricks that avoid extra reads and writes matter so much ([[flash-attention]]).

?? A matrix product has far more operations per byte moved than a GPU can do per byte read. It is...
- Memory-bound.
- *Compute-bound.
- Impossible.
- Slower on a GPU than a CPU.
>> The arithmetic units, not the memory, set the speed.

## 4
```python
import torch, time

x = torch.randn(4096, 4096, device="cuda", dtype=torch.bfloat16)
y = torch.randn(4096, 4096, device="cuda", dtype=torch.bfloat16)
for _ in range(3): x @ y                      # warm up
torch.cuda.synchronize()                      # GPU calls are asynchronous
t = time.time()
for _ in range(100): x @ y
torch.cuda.synchronize()
dt = (time.time() - t) / 100
print(f"{2 * 4096**3 / dt / 1e12:.0f} TFLOP/s")  # compare with the chip's peak
```

**What is inside.** A GPU is built from many streaming multiprocessors (an A100 has 108), each running groups of 32 threads in lockstep (a "warp"). **Tensor cores**, added from NVIDIA's Volta generation in 2017, are units that multiply small blocks of numbers in low precision very quickly, and they provide most of the AI speed ([[mixed-precision]]).

**Numbers to remember.**

- A100 (2020): up to 80 GB of memory, about 2 TB/s memory bandwidth, about 312 TFLOP/s dense in bfloat16.
- H100 (2022): 80 GB, over 3 TB/s, close to 1,000 TFLOP/s dense in bfloat16, with FP8 support at about double that.
- Real training reaches only 30% to 60% of the peak, and often less ([[mfu]]).

**What limits you in practice.**

- **Memory size**: the model, its optimiser state and its activations must fit ([[activation-memory]], [[gpu-sizing]]).
- **Memory bandwidth**: dominates when generating text one token at a time.
- **Links between chips**: training across many GPUs needs fast connections ([[interconnects]], [[data-parallel]]).
- **Idle time**: slow data loading or Python overhead leaves the GPU waiting. Use `nvidia-smi` and a profiler to see utilisation ([[profiling]]).

**Failure modes.** Out-of-memory errors (reduce batch size, use lower precision or checkpoint activations: [[grad-checkpointing]]), silent mismatches between devices (tensors on CPU and GPU), and timing results that are wrong because the code did not wait for the GPU to finish.

?? Why call torch.cuda.synchronize() before reading the clock?
- To clear the memory.
- *GPU work is queued asynchronously, so the CPU would otherwise stop the timer before the GPU finished.
- To make the GPU faster.
- To switch to the CPU.
>> Without synchronising, you time only the launch of the work, not the work itself.

## 5
**How it happened.** Early work by Chellapilla and colleagues (2006) ran convolutional networks on graphics chips, and Raina, Madhavan and Ng (2009) showed large speed-ups for training deep models on GPUs. NVIDIA released CUDA in 2007 so ordinary programmers could use its chips. Ciresan and colleagues (2011) won image competitions with GPU-trained networks, and AlexNet (2012) made the approach famous.

**Hardware shapes research.** Hooker (2021) argued in "The Hardware Lottery" that ideas succeed partly because they suit the hardware available. Transformers fit GPUs well; designs that need long sequential steps or irregular memory access suffer. New ideas may be held back, or kept alive, by what chips can do.

**Alternatives.** Google's TPU (Jouppi and colleagues, 2017) is a chip built around a large matrix-multiplication unit. Others include AMD's Instinct line, chips from Cerebras and Groq, and custom designs from large cloud and AI companies ([[ai-chips]]).

**Supply, power and politics.** A single large training cluster can use tens of thousands of GPUs and tens of megawatts of power. Access to chips has become a matter of national policy, with export controls restricting some sales. Energy and manufacturing capacity, as much as ideas, limit who can build the largest models ([[compute-governance]], [[datacentres]], [[energy]]).

Open: how much further the same design can scale, which architectures will replace it when memory movement, not arithmetic, is the limit, and how to make AI hardware affordable and efficient enough to spread beyond a few rich organisations.

?? What was the point of Hooker's "hardware lottery" argument?
- That GPUs are chosen at random.
- *That research ideas can win or lose depending on whether they happen to suit available hardware.
- That hardware does not matter.
- That CPUs are better for AI.
>> The success of an idea depends partly on how well it fits the chips of the day.

@@ compute
say: Training big networks takes enormous amounts of arithmetic, done in parallel on graphics chips. Compute is now a main ingredient of AI.
mixup: Compute is not the same as hardware or as money. It is the amount of arithmetic done, counted in operations, and it can be bought with more chips, more time or better software. A smarter algorithm can be worth as much as a bigger machine.
real: In 2018 Dario Amodei and Danny Hernandez at OpenAI measured how much computation went into the largest published AI training runs. They found it had doubled roughly every 3.4 months between 2012 and 2018, a growth of more than 300,000 times, far faster than the doubling every two years that Moore's law describes for chips. The trend came mostly from using many more chips in parallel, not only from faster individual chips.

## 1
Think of building a pyramid. The size of the pyramid depends on how much work is done: how many stones are cut, moved and placed. More workers or more years means a bigger pyramid.

Training an AI model is like that, with arithmetic in place of stones. Every time the model reads a piece of data and adjusts itself, it does a huge number of small sums. A big model trained on a lot of data needs a staggering number of them: for the largest, a number with more than 23 zeros after the first digit.

We call the total amount of arithmetic **compute**. Chips such as GPUs do it in parallel. Over the last decade, the compute used to train the biggest models has grown far faster than almost anything else in technology, and it has been one of the main reasons AI got better.

?? What does "compute" measure when we talk about training a model?
- How big the computer screen is.
- *The total amount of arithmetic done to train it.
- How many people worked on it.
- How long the model takes to answer a question.
>> Compute counts the operations performed during training.

## 2
**Compute** is the number of arithmetic operations used, counted in **FLOPs** (floating-point operations, [[flops]]). The rate at which a chip does them is FLOP/s. It depends on the chips ([[gpu]]), how well they are used, and how long they run.

**A rule of thumb.** Training a transformer takes about $6 \times N \times D$ operations, where $N$ is the number of parameters and $D$ the number of training tokens ([[pretraining]]). Double the model and the data, and the compute quadruples.

**Why it matters.**

- **Scale gets results.** Loss falls smoothly as compute grows, which makes bigger runs a reliable bet ([[scaling]], [[compute-optimal]]).
- **It sets who can compete.** A frontier run costs tens to hundreds of millions of dollars in chips and power, so few organisations can afford one ([[cost]], [[energy]]).
- **It is used as a measuring stick**, including in policy. The EU's AI Act presumes that general-purpose models trained with more than $10^{25}$ FLOPs carry systemic risk ([[compute-governance]]).

**Three ways to get more.** More chips, longer runs, and better efficiency, meaning more useful work per chip ([[mixed-precision]], [[data-parallel]]).

**What it is not.** Compute is not the only ingredient. Data, algorithms and talent matter, and a well-chosen algorithm can cut the compute needed for a result by a large factor.

**How to think about it.** Compute is the budget; the [[training-loop]] is how it is spent. Almost every other decision (model size, data amount, precision, number of chips) is a question of how to spend a compute budget well. Sutton's 2019 essay "The Bitter Lesson" argued that, over seventy years, methods that used more computation beat methods that built in human knowledge. Today's debate is how far that goes.

?? A training run uses about 6 × N × D operations. If you double both N and D, what happens to compute?
- It doubles.
- *It quadruples.
- It stays the same.
- It halves.
>> Compute is proportional to N × D, so doubling both multiplies it by four.

## 3
**Counting a famous run.** GPT-3 had $N = 175$ billion parameters and was trained on about $D = 300$ billion tokens (Brown and colleagues, 2020).

$$6 \times 175 \times 10^{9} \times 300 \times 10^{9} \approx 3.15 \times 10^{23} \text{ FLOPs}$$

The GPT-3 paper reports about $3.14 \times 10^{23}$, so the rule works well.

**Units that help.** A petaflop/s-day is one quadrillion ($10^{15}$) operations per second for a day: $10^{15} \times 86{,}400 \approx 8.64 \times 10^{19}$ operations. GPT-3 therefore took $3.14 \times 10^{23} / 8.64 \times 10^{19} \approx 3{,}640$ petaflop/s-days, the number given in its paper.

**How long on real hardware?** Suppose each of 1,000 GPUs sustains $10^{14}$ operations per second in practice (a hundred teraflop/s, an illustrative figure, well below peak).

$$\frac{3.15 \times 10^{23}}{1{,}000 \times 10^{14}} = 3.15 \times 10^{6} \text{ seconds} \approx 36 \text{ days.}$$

Ten times as many GPUs would take about 4 days, if the work spreads perfectly. It never does fully.

**Growth.** If compute doubles every 6 months, then after 5 years it has multiplied by $2^{10} = 1{,}024$. Sevilla and colleagues (2022) estimated that, during the deep-learning era, the compute used to train notable systems doubled about every six months, and for the very largest models every ten months or so, slower than the first estimate above.

?? A training run needs 3 × 10²³ operations. About how many seconds is that on 1,000 chips, each doing 10¹⁴ operations per second?
- About 3 seconds.
- About 3,000 seconds.
- *About 3 million seconds, around 35 days.
- About 3 billion seconds.
>> 3 × 10²³ divided by 10¹⁷ is 3 × 10⁶ seconds.

## 4
```python
def train_flops(params, tokens):
    return 6 * params * tokens                      # forward 2ND + backward 4ND

def mfu(params, tokens_per_sec, n_gpus, peak_flops_per_gpu):
    achieved = 6 * params * tokens_per_sec          # useful FLOP/s from the whole job
    return achieved / (n_gpus * peak_flops_per_gpu)

# a 7B model, 4,000 tokens/s/GPU on 64 GPUs with ~990 TFLOP/s peak (bf16, H100)
print(mfu(7e9, 4000 * 64, 64, 990e12))             # about 0.17
```

**The numbers to track.**

- **Model FLOPs utilisation (MFU)**: the share of the chips' peak that goes into useful model arithmetic ([[mfu]]). Google's PaLM paper (Chowdhery and colleagues, 2022) reported 46.2%. Anything above 40% on a large cluster is considered good; first attempts often get 10% to 20%.
- **Tokens per second per GPU** is the practical figure, because it is comparable between runs.
- **Cost per run** equals GPU-hours times price per GPU-hour, plus failures and restarts.

**Where compute is lost.**

- Waiting for data or for other chips ([[interconnects]]).
- Memory-bound steps such as normalisation and attention ([[flash-attention]]).
- Failures: a long run on thousands of chips will see crashes, so restarts from [[checkpoints]] are budgeted for.
- Low-precision settings left on 32-bit ([[mixed-precision]]).

**Compute after training.** Running a model costs compute too. For a model that serves millions of people, total inference compute can exceed the cost of training, which is why many models are trained on more data than the compute-optimal amount, so that they are smaller and cheaper to run ([[inference]], [[unit-economics]]).

**Compute-based decisions.** Plan from the budget: pick the model size and tokens that fit, using scaling laws from small runs, then check on a short run that MFU is where it should be.

?? Why do many labs train smaller models on more data than the compute-optimal amount?
- It saves training compute.
- *A smaller model is cheaper to run for every later user, even if training costs a little more.
- It makes the model smarter per parameter in every case.
- Because they have no GPUs.
>> Over the model's lifetime, serving costs can outweigh the extra training cost.

## 5
**The trend.** Amodei and Hernandez (2018) tracked the explosive growth, and Sevilla and colleagues (2022) refined it into eras. Epoch AI's tracking of notable models has continued to show training compute for frontier systems growing several times a year. Whether this can continue depends on money, chips, power and data.

**Algorithms count too.** Hernandez and Brown (2020) measured that the compute needed to reach AlexNet's accuracy on ImageNet fell by about 44 times between 2012 and 2019, a halving about every 16 months, faster than Moore's law. Better algorithms and better hardware multiply.

**Scaling laws and where to spend.** Kaplan and colleagues (2020) and Hoffmann and colleagues (2022) showed how to split a compute budget between model size and data ([[compute-optimal]]).

**A new place to spend compute.** Snell and colleagues (2024) showed that, for some problems, spending compute at answer time, by sampling many attempts or reasoning longer, can beat using a model with many times more parameters. This moves some compute from training to use ([[test-time-compute]]).

**Limits.** Power supply and grid connections, chip production, and the supply of data now limit growth as much as money. Some argue that more compute will keep bringing gains; others point to diminishing returns and ask for better ideas. Sutton's "bitter lesson" argues for the former.

Open: whether scaling alone leads to more general ability, how much efficiency can still be found, and how to share the benefits and costs of compute fairly ([[ai-society]]).

?? What did Hernandez and Brown (2020) measure?
- The price of GPUs.
- *How much less compute was needed to reach the same ImageNet accuracy over time, which fell by about 44 times between 2012 and 2019.
- The number of AI researchers.
- The speed of the internet.
>> Algorithmic progress made the same result cheaper, on top of hardware gains.

@@ frameworks
say: Frameworks let you write the network forward and compute every gradient backward for you.
mixup: A framework such as PyTorch is not the model and not a language: it is a library that records what you compute and replays it backward to get gradients. If you break the record, for example by leaving the framework to do something in plain Python, the gradient chain breaks too, and nothing warns you.
real: PyTorch was released in January 2017 by Facebook's AI research group, built by a team including Adam Paszke, Sam Gross, Soumith Chintala and Gregory Chanan. Its key choice was to build the computation graph as your Python code runs, so ordinary debugging tools work. It spread quickly in research, and the Linux Foundation took over its governance in 2022 through the PyTorch Foundation. Google's TensorFlow, released as open source in 2015, had asked users to define the graph first and run it later.

## 1
Imagine a recipe that says "mix, bake, frost". If the cake comes out wrong, you want to know which step to change. Suppose a helper watched you cook and wrote down every step. Then, when the cake is bad, the helper could walk backward through the notes and tell you, step by step, how much each one contributed to the problem.

A **deep learning framework** is that helper. You write the forward calculation, the sums that turn input into prediction. While you do, the framework quietly records every operation. Then you say "how wrong was I?" and it walks backward through the record and works out, for every number in the network, which way to nudge it and by how much.

You never do the calculus yourself. That one service, automatic gradients, is what lets people try a new idea in an afternoon instead of a month.

?? What does a framework do while you write the forward calculation?
- Deletes the intermediate results.
- *Records every operation, so it can work out gradients backward automatically.
- Chooses the answer for you.
- Translates the code to English.
>> The recorded steps are replayed backward to compute gradients.

## 2
A **framework** (PyTorch, JAX, TensorFlow) gives you three things.

1. **Tensors**: multi-dimensional arrays, like NumPy's, that can live on a GPU ([[tensors]], [[arrays]], [[gpu]]).
2. **Automatic differentiation**: when you compute with tensors, the framework builds a [[computation-graph]] of operations, then applies the chain rule backwards through it to give gradients for every parameter ([[autodiff]], [[backprop]]).
3. **Building blocks**: ready-made layers, losses, optimisers and data loaders, so a [[network]] takes a few dozen lines.

**What you write**: the forward pass and the loss. **What it does**: every derivative, and the GPU details.

**Define-by-run and define-then-run.** PyTorch builds the graph while your code runs: every operation goes into the record as it happens, and you can use `print` or a debugger anywhere. Early TensorFlow made you describe the whole graph first and run it after, which allows more optimisation but is harder to debug. Modern frameworks blend the two: you write ordinary code and a compiler can capture and speed it up afterwards ([[compile-models]]).

**Where you meet it.** PyTorch is behind most research papers and many production models, and almost every open model is released as PyTorch code. JAX, from Google, treats gradients as a function you apply to your own function.

**What it is not.** It is not a model, and not magic: gradients are only computed through operations the framework knows about, and only for numbers it was told to track.

**How to think about it.** The framework is the [[training-loop]]'s workshop: it turns "describe a model" into "model that can learn". It is where [[backprop]] stops being a derivation on paper and becomes something that runs.

?? Where do the gradients come from when you train with PyTorch?
- You write each derivative by hand.
- *The framework applies the chain rule backward through the operations it recorded.
- They are guessed at random.
- They are loaded from a file.
>> Automatic differentiation replays the recorded graph in reverse.

## 3
**Autograd by hand.** One neuron and one example: $z = wx + b$, error $e = z - t$, loss $L = e^2$. Take $w = 2$, $x = 3$, $b = 1$, target $t = 10$.

Forward, recording each step:

| Step | Value |
|---|---|
| $z = wx + b$ | $2 \times 3 + 1 = 7$ |
| $e = z - t$ | $7 - 10 = -3$ |
| $L = e^2$ | $9$ |

Backward, from the end, using the chain rule ([[chain-rule]]):

- $\partial L / \partial e = 2e = -6$.
- $\partial e / \partial z = 1$, so $\partial L / \partial z = -6$.
- $\partial z / \partial w = x = 3$, so $\partial L / \partial w = -6 \times 3 = -18$.
- $\partial z / \partial b = 1$, so $\partial L / \partial b = -6$.

Both gradients are negative: increasing $w$ or $b$ reduces the loss. With a learning rate of 0.01, the update is $w = 2 + 0.18 = 2.18$ and $b = 1.06$. Check: $z = 2.18 \times 3 + 1.06 = 7.6$, error $-2.4$, loss $5.76$, down from 9.

**The cost of the record.** The framework must keep the intermediate values (7, −3) until the backward pass is done. In a big network these stored activations are what fill memory ([[activation-memory]]), and it is why [[grad-checkpointing]] trades extra compute for lower memory by recomputing some of them.

?? In the example, why is the gradient with respect to w equal to −18?
- It is the loss minus the target.
- *The upstream gradient −6 is multiplied by x = 3, the derivative of z with respect to w.
- Because w is 2.
- Because the learning rate is 0.01.
>> The chain rule multiplies the derivative along each link: −6 × 3.

## 4
```python
import torch

w = torch.tensor(2.0, requires_grad=True)        # track gradients for these
b = torch.tensor(1.0, requires_grad=True)
x, t = torch.tensor(3.0), torch.tensor(10.0)

L = (w * x + b - t) ** 2                         # forward: graph is recorded
L.backward()                                     # backward pass
print(w.grad, b.grad)                            # tensor(-18.) tensor(-6.)

with torch.no_grad():                            # update without recording it
    w -= 0.01 * w.grad
    b -= 0.01 * b.grad
w.grad.zero_(); b.grad.zero_()                   # gradients accumulate otherwise
```

**Everyday bugs.**

- **Forgetting to zero the gradients**: they add up across steps. `optimizer.zero_grad()` goes in every iteration.
- **Breaking the graph**: calling `.detach()`, `.item()`, or converting to NumPy removes the tensor from the record, so no gradient reaches earlier layers.
- **In-place changes** to a tensor that backward needs raise an error.
- **Train versus evaluation mode**: dropout and batch norm behave differently ([[dropout]], [[normalisation]]).
- **No `torch.no_grad()` at inference** wastes memory on a record nobody uses.
- **Device mismatches**: some tensors on CPU, some on GPU.

**What's beyond PyTorch.**

| Tool | Idea |
|---|---|
| JAX (Bradbury and colleagues, 2018) | pure functions plus transformations: `grad`, `jit`, `vmap` |
| `torch.compile` (PyTorch 2.0, 2023) | captures the graph and generates fused GPU code |
| Triton (Tillet and colleagues, 2019) | write custom GPU kernels in Python-like code |
| Hugging Face Transformers | model code and weights for thousands of models ([[model-formats]]) |

**Debugging tools.** `torch.autograd.set_detect_anomaly(True)` finds where NaNs arise. Gradient checking compares autograd with finite differences on a tiny example ([[debugging-nets]]).

?? Why must you call zero_grad() in each training step?
- Gradients are deleted automatically, so you need to reset them.
- *Gradients accumulate by default, so old ones would be added to the new ones.
- To switch to the GPU.
- To avoid using the learning rate.
>> By design, backward() adds into the existing gradient values.

## 5
**History.** Automatic differentiation has roots in the 1960s and 1970s; reverse mode, the form used for networks, is the same as backpropagation, popularised for networks by Rumelhart, Hinton and Williams (1986). Theano (from Montreal, 2010) was an early, widely used framework with automatic gradients, followed by Torch (in Lua), Caffe, TensorFlow (2015) and PyTorch (2017). Paszke and colleagues (2019) described PyTorch's design: imperative, Pythonic, and fast enough.

**Compilers.** The biggest shift since then is capturing Python programs and compiling them. PyTorch 2.0 (2023) introduced `torch.compile`, JAX compiles through XLA, and Triton lets researchers write fast GPU kernels without CUDA ([[compilers]], [[cuda]]). The aim is to keep the ease of writing and gain the speed of hand-tuned code.

**Differentiable everything.** Because gradients come for free, researchers differentiate through physics simulators, renderers and optimisation procedures. Baydin and colleagues (2018) survey automatic differentiation in machine learning.

**Higher-level layers.** More of the work is moving into libraries that train and serve models with a few lines of configuration, and into AI agents that write and debug framework code themselves ([[ai-coding]]).

**Concerns.** Large ecosystems create lock-in: the dominance of a few frameworks and one chip maker's software stack shapes which hardware can compete ([[ai-chips]]).

Open: how much low-level work compilers can take over reliably, how to make differentiable programming easier to debug, and how to share models across frameworks and chips without loss.

?? What was the key design choice in PyTorch that helped it spread in research?
- It required defining the graph before running.
- *It built the computation graph as the Python code ran, so ordinary debugging worked.
- It only worked on CPUs.
- It had no gradients.
>> Define-by-run made models easy to inspect, change and debug.

@@ mixed-precision
say: Doing most arithmetic in 16-bit numbers and keeping a 32-bit master copy: nearly twice as fast, same result.
mixup: Mixed precision does not simply round everything to fewer digits. Tiny numbers such as small gradients can vanish in 16-bit, and tiny weight updates can be lost, so the recipe keeps a 32-bit master copy of the weights and scales the loss to protect small gradients.
real: In 2017 researchers at NVIDIA and Baidu (Paulius Micikevicius and colleagues) published "Mixed precision training", at ICLR 2018. They trained a range of networks, including image classifiers, speech and translation models and GANs, with most numbers stored in 16 bits instead of 32. The results matched the 32-bit versions, while memory use for stored values fell by almost half and speed improved on chips with fast 16-bit units. The recipe, with its 32-bit master weights and loss scaling, became standard.

## 1
Imagine measuring a room. For the floor plan, a measurement to the nearest centimetre is plenty. For cutting a precise piece of glass, you want it to the millimetre. It would be wasteful to use the glass-cutter's ruler on everything, and silly to cut glass with the floor-plan one.

A computer stores each number using a fixed number of bits. More bits means more digits of accuracy, but more memory and slower arithmetic. Most of a neural network's sums do not need great accuracy. A rough answer is fine, because the network is noisy anyway.

**Mixed precision** uses rough numbers (16 bits) for the bulk of the work, which is faster and takes half the space, and keeps careful numbers (32 bits) for the few places where small differences add up. The network trains about as well, in far less time.

?? Why not use only the rough 16-bit numbers for everything?
- Because they are too slow.
- *Tiny updates and tiny gradients can be lost in 16-bit, so a few steps need more accuracy.
- Because 16-bit numbers are not supported.
- Because they use more memory.
>> Small quantities that matter, such as weight updates, can vanish when rounded too coarsely.

## 2
**Mixed precision** trains with two number formats at once ([[floating-point]]).

- **Low precision (16-bit)** for the heavy arithmetic: the matrix multiplications in the forward and backward passes, and for stored activations.
- **32-bit** for sensitive parts: a master copy of the weights, the optimiser's running averages, sums over many numbers, and some operations such as softmax and normalisation.

**Two 16-bit formats.**

| Format | Exponent bits | Fraction bits | Range | Precision |
|---|---|---|---|---|
| FP32 | 8 | 23 | up to about $3 \times 10^{38}$ | fine |
| FP16 | 5 | 10 | up to 65,504 | finer than bf16, but narrow range |
| BF16 (bfloat16) | 8 | 7 | same as FP32 | coarser |

FP16 has more precision but a small range, so very small numbers underflow to zero and very large ones overflow. BF16, from Google's TPUs, copies FP32's range and gives up precision. It rarely needs loss scaling and is now the usual choice on modern GPUs.

**Why it matters.** Modern GPUs have special units (tensor cores) that do 16-bit and smaller multiplications several times faster than 32-bit ones ([[gpu]]). Memory use falls, so bigger models and batches fit. Where you meet it: every large model trained today. It is also the doorway to running models in even fewer bits, as in [[quantisation]] and on [[edge|phones]].

**How to think about it.** Think of two ledgers: a fast, rough working ledger, and a slow, exact master ledger. Every step you work in the rough one and post the result to the exact one.

**What it is not.** It is not the same as quantisation after training, which shrinks a finished model. Mixed precision is a way of training.

?? What does BF16 keep from 32-bit numbers?
- The same number of fraction bits.
- *The same range, with fewer bits of precision.
- The same file format.
- Nothing.
>> Both have 8 exponent bits, so very large and very small numbers fit, at lower precision.

## 3
**The two problems, with numbers.**

**1. Gradients underflow in FP16.** The smallest positive number FP16 can store is about $6 \times 10^{-8}$. A gradient of $10^{-8}$ becomes 0, and learning for that parameter stops. **Loss scaling** fixes it: multiply the loss by a large number, such as $2^{16} = 65{,}536$, before the backward pass. Gradients scale by the same factor: $10^{-8} \times 65{,}536 \approx 6.6 \times 10^{-4}$, which FP16 can store. Before the update, divide by 65,536 again, in 32-bit. If any scaled gradient overflows to infinity or NaN, skip the step and halve the scale.

**2. Small updates vanish.** FP16 has 10 fraction bits, so near the value 1.0 the spacing between numbers is $2^{-10} \approx 0.001$. Suppose a weight is 1.0 and the update is $10^{-4}$. In FP16, $1.0 + 0.0001$ rounds back to $1.0$: the update disappears. In FP32 the spacing is about $10^{-7}$, so it survives. Hence the **32-bit master weights**: the update is added to the master copy, and a 16-bit copy is made for the next forward pass. (BF16's spacing near 1 is $2^{-7} \approx 0.008$, even coarser, so master weights matter even more.)

**Memory per parameter.** With Adam ([[optimisers]]), a mixed-precision setup stores: 16-bit weights (2 bytes), 16-bit gradients (2), 32-bit master weights (4), and Adam's two running averages (4 + 4): **16 bytes per parameter**. For a 7-billion-parameter model, that is 112 GB before counting activations, more than one 80 GB GPU holds. So the saving is in activations and speed, not in the fixed state, which is why big models also need to share this state across chips ([[sharding]]).

?? Why does a 32-bit master copy of the weights help?
- It makes the model smaller.
- *Small updates, which would round away in 16-bit, are accumulated at full precision.
- It removes the need for gradients.
- It allows the model to run on a CPU.
>> Adding 0.0001 to 1.0 is lost in FP16 but kept in FP32.

## 4
```python
import torch

model = model.cuda()
opt = torch.optim.AdamW(model.parameters(), lr=3e-4)       # weights stay in fp32
scaler = torch.amp.GradScaler("cuda")                       # only needed for fp16

for x, y in loader:
    with torch.autocast("cuda", dtype=torch.float16):       # matmuls run in 16-bit
        loss = loss_fn(model(x), y)
    opt.zero_grad(set_to_none=True)
    scaler.scale(loss).backward()                           # scaled loss
    scaler.unscale_(opt)
    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    scaler.step(opt)                                        # skips step on inf/NaN
    scaler.update()                                         # adjusts the scale
# with bfloat16: use dtype=torch.bfloat16 and drop the GradScaler entirely
```

`autocast` picks the precision for each operation: matrix products and convolutions in 16-bit, while sums, softmax, losses and normalisation stay in 32-bit.

**Going lower.**

- **FP8**: two formats (E4M3 and E5M2) were proposed by Micikevicius and colleagues (2022), and H100-class GPUs run them at about twice the speed of 16-bit. Training needs per-tensor scaling to keep numbers in range. The DeepSeek-V3 report (2024) described a large model trained mostly in FP8.
- **FP4 and other 4-bit formats** are supported in the newest hardware, and early research trains with them using finer-grained scaling.

**Failure modes.**

- **NaN or infinity**: overflow in FP16, or division by a tiny number. Check the scaler's scale, and move softmax or normalisation to 32-bit.
- **Loss that stalls**: updates rounding away, or a layer kept in the wrong precision.
- **Slight differences between runs**: low-precision sums depend on the order of addition; that is normal ([[determinism]]).
- **Accumulate in higher precision**: sums over long sequences should use 32-bit accumulators.

**Debugging.** Compare a short run against a 32-bit run: the curves should nearly match ([[debugging-nets]]).

?? On a modern GPU, why is BF16 often preferred over FP16 for training?
- It has more precision.
- *It has the same range as FP32, so it usually needs no loss scaling.
- It uses more memory.
- It only works on CPUs.
>> With 8 exponent bits, small gradients and large values stay representable.

## 5
**Origins.** Reduced precision for deep learning grew from work on low-precision arithmetic in the 2010s. Gupta and colleagues (2015) showed networks could be trained with 16-bit fixed-point numbers if rounding was done stochastically. Micikevicius and colleagues (2018) gave the FP16 recipe, with master weights and loss scaling. Google's bfloat16 for TPUs, described by Kalamkar and colleagues (2019) in a study of the format, became a standard.

**Going lower, carefully.** Micikevicius and colleagues (2022) proposed standard FP8 formats. DeepSeek-AI (2024) reported training a very large mixture-of-experts model with FP8 for most of the arithmetic, using small blocks of numbers each with its own scale, and keeping sensitive operations in higher precision. Research on 4-bit training is active, using rounding tricks and per-block scales to keep gradients unbiased.

**Why do large models seem to tolerate low precision?** Noise from mini-batches already dwarfs the rounding error, so extra rounding noise changes little. But Dettmers and colleagues (2022) found that large language models develop a few hidden dimensions with very large values ("outliers") that break naive 8-bit methods, which is one reason precision is tricky to push lower for the biggest models ([[quantisation]]).

**Training and serving.** A mismatch between the precision used in training and in serving can change behaviour slightly. Using the same numerical format in both avoids surprises.

Open: how low training precision can go before quality suffers at the largest scale, whether new number formats designed for AI will replace the current ones, and how to make low-precision training reliable without delicate tuning.

?? What did Dettmers and colleagues (2022) find about large language models and 8-bit arithmetic?
- They cannot use 8-bit arithmetic at all.
- *A few hidden dimensions with very large values break simple 8-bit methods, so special handling is needed.
- 8-bit makes models smarter.
- 8-bit is always exact.
>> Rare outlier features carry a lot of information and are damaged by coarse rounding.

