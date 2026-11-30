@@ vae
say: A variational autoencoder squeezes data into a code that is a small cloud of probability rather than a single point, so new examples can be made by sampling the code and decoding it.
mixup: A VAE is not just an autoencoder with a different name. A plain autoencoder maps each input to one point and has gaps between points where decoding produces junk. A VAE maps each input to a distribution and pushes all of them towards one simple shape, so any random draw from that shape decodes to something sensible.
real: The image model behind Stable Diffusion (Rombach and colleagues, 2022) first uses an autoencoder trained with a variational-style penalty to compress each 512 by 512 colour image into a 64 by 64 grid with 4 channels. That is 16,384 numbers instead of 786,432, about 48 times smaller. The diffusion process then runs in this small space, which is a large part of why the model could run on a single consumer graphics card.

## 1
Imagine describing faces to a friend using just a few sliders: age, smile, hair length. Any face can be roughly described by the slider settings, and your friend, with the sliders, can draw it back. Even better, if you set the sliders to a combination nobody has tried, your friend can draw a brand-new face.

An **autoencoder** learns such sliders by itself. One half (the encoder) squeezes a picture down to a short list of numbers, and the other half (the decoder) rebuilds the picture from the list.

A **variational autoencoder** (VAE) adds one clever twist: instead of one exact setting of the sliders for each face, it learns a small fuzzy zone, and trains all the zones to overlap into one tidy region. Pick any spot in that region and the decoder draws something that looks real. That is how it makes new faces.

?? What is the extra twist a VAE adds to an autoencoder?
- It uses no decoder.
- *Each input is encoded as a small cloud of possibilities, pulled towards one simple shape, so random draws decode into sensible outputs.
- It stores the original pictures.
- It makes the code longer.
>> A tidy, overlapping code space means any sample from it can be decoded into something plausible.

## 2
An [[autoencoders|autoencoder]] has an **encoder** that maps data $x$ to a short code $z$ and a **decoder** that maps $z$ back to $\hat{x}$. It learns by making $\hat{x}$ close to $x$.

**The problem for generation.** The codes of a plain autoencoder are scattered points with empty space between them. A random code lands in the empty space and decodes to nonsense.

**The VAE's changes.**

1. The encoder outputs, for each input, a **mean** $\mu$ and a spread $\sigma$: a small bell curve ([[gaussian]]) over codes, not a point.
2. A code is **sampled** from that bell curve and passed to the decoder.
3. The loss has two parts:
   - **Reconstruction**: the decoder's output should match the input.
   - **KL penalty**: each input's bell curve should stay close to a standard bell curve centred at zero ([[kl-divergence]]).

The two parts pull against each other. Reconstruction wants distinct, precise codes; the penalty wants all codes squeezed into one smooth shape. The balance gives a code space in which nearby points decode to similar things and every region is filled.

**Generating.** Draw $z$ from the standard bell curve, run the decoder, and out comes a new example ([[generative]]).

**Weaknesses.** VAE samples tend to look blurry, because averaging over the cloud of possibilities smooths detail.

**Where they live today.** VAEs are not the main generators any more, but their compressed spaces are: image and video generators compress the picture with a VAE-style autoencoder and do the hard generation in the small space ([[diffusion]], [[text-to-image]]).

**How to think about it.** A VAE makes a code that is both informative and smooth. The smoothness is what turns an autoencoder, which compresses, into a generator, which creates.

?? Why does a plain autoencoder not work well as a generator?
- It cannot compress data.
- *Its codes are scattered points with empty gaps, so random codes decode to nonsense.
- It has no decoder.
- It only works on text.
>> The VAE's KL penalty fills the gaps so that random codes land somewhere meaningful.

## 3
**Sampling the code, with the reparameterisation trick.** To train by gradient descent ([[gradient-descent]]), the sampling step must let gradients through. Write the sample as

$$z = \mu + \sigma \cdot \varepsilon, \quad \varepsilon \sim \mathcal{N}(0, 1)$$

The randomness sits in $\varepsilon$, outside the network. Example: the encoder says $\mu = 1.0$, $\sigma = 0.5$. Draw $\varepsilon = 0.4$. Then $z = 1.0 + 0.5 \times 0.4 = 1.2$.

**The KL penalty for one code number** (against a standard bell curve) has a closed form:

$$\text{KL} = \tfrac{1}{2}\big(\mu^2 + \sigma^2 - 1 - \ln \sigma^2\big)$$

- For $\mu = 1.0$, $\sigma = 0.5$: $\tfrac12(1 + 0.25 - 1 - \ln 0.25) = \tfrac12(0.25 + 1.386) \approx 0.82$.
- For $\mu = 0$, $\sigma = 1$: $\tfrac12(0 + 1 - 1 - 0) = 0$. A perfect match costs nothing.
- For $\mu = 0$, $\sigma = 0.1$ (very sure): $\tfrac12(0 + 0.01 - 1 - \ln 0.01) = \tfrac12(-0.99 + 4.605) \approx 1.81$. Being very sure costs a lot.

With a code of 20 numbers, add up the 20 penalties.

**The total loss** $= \text{reconstruction error} + \text{KL}$. If reconstruction error (say squared error summed over pixels) is 40 and the KL total is 12, the loss is 52. The model can lower it by describing the input more precisely (reconstruction down, KL up) or by staying closer to the simple shape (KL down, reconstruction up).

?? What is the point of writing z = mu + sigma x epsilon?
- To make the code longer.
- *To keep the random draw outside the network so gradients can flow through mu and sigma.
- To remove the decoder.
- To make every sample identical.
>> The randomness is isolated in epsilon, so training can still use gradient descent.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class VAE(nn.Module):
    def __init__(self, d_in=784, d_z=20):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(d_in, 400), nn.ReLU())
        self.mu, self.logvar = nn.Linear(400, d_z), nn.Linear(400, d_z)
        self.dec = nn.Sequential(nn.Linear(d_z, 400), nn.ReLU(), nn.Linear(400, d_in), nn.Sigmoid())

    def forward(self, x):
        h = self.enc(x)
        mu, logvar = self.mu(h), self.logvar(h)
        z = mu + torch.randn_like(mu) * torch.exp(0.5 * logvar)      # reparameterise
        return self.dec(z), mu, logvar

def vae_loss(x, x_hat, mu, logvar, beta=1.0):
    recon = F.binary_cross_entropy(x_hat, x, reduction="sum")
    kl = -0.5 * torch.sum(1 + logvar - mu.pow(2) - logvar.exp())
    return recon + beta * kl
```

The network predicts the log of the variance, which keeps it positive and stable.

**What the loss means.** Minimising reconstruction plus KL is maximising a lower bound on the log-probability of the data (the evidence lower bound, ELBO), hence "variational" ([[approx-inference]], [[mle]]).

**Practical knobs and problems.**

| Issue | What happens | Remedy |
|---|---|---|
| Blurry samples | Pixel-wise loss averages possibilities | Perceptual or adversarial losses; use the VAE as a compressor only |
| Posterior collapse | The decoder ignores $z$ (common with strong decoders such as text models) | KL warm-up (start $\beta$ at 0 and raise it), weaker decoder, free bits |
| Disentangling | Want each code number to mean one factor | $\beta$ above 1 (beta-VAE, Higgins and colleagues, 2017), with a loss in reconstruction |
| Discrete codes | Want a codebook rather than continuous codes | VQ-VAE (van den Oord and colleagues, 2017) |
| Compression for generators | Need a small, faithful latent | Autoencoder with KL penalty set very low, plus perceptual and adversarial losses ([[gan]]) |

**Using one in a pipeline.** Latent diffusion trains the autoencoder first, freezes it, then trains the generator on the encoded latents; at generation time the decoder turns the final latent back into pixels. Decoder quality sets a ceiling on fine detail such as text and small faces.

?? What is posterior collapse?
- The encoder gets bigger.
- *The decoder learns to ignore the code, so the code carries no information.
- The KL penalty is removed.
- The data disappears.
>> A powerful decoder can model the data alone, so the penalty pushes the code to the simple shape and it becomes useless.

## 5
**The founding papers.** Kingma and Welling (2013) and, independently, Rezende, Mohamed and Wierstra (2014) introduced the VAE: a way to train a generative model with latent variables by optimising a bound, using the reparameterisation trick. Higgins and colleagues (2017) studied the beta-VAE for learning separate factors. van den Oord, Vinyals and Kavukcuoglu (2017) made the code discrete (VQ-VAE), which opened the way to modelling images, audio and video as sequences of tokens, as used in several image and audio systems ([[tokens]], [[multimodal]]).

**From generator to component.** For images, VAEs were overtaken by GANs and then diffusion in sample quality. But Rombach and colleagues (2022) showed that running diffusion in a VAE's latent space is far cheaper than in pixel space, and most large image and video generators now work this way ([[diffusion]], [[text-to-image]]). Hierarchical VAEs, such as NVAE (Vahdat and Kautz, 2020) and very deep VAEs (Child, 2021), reached good image likelihoods and quality, showing the idea can go further than its blurry reputation.

**Is a good code the same as a good generator?** A debate: Alemi and colleagues (2018) argued that the VAE bound hides a trade-off between how much the code says about the input and how well it reconstructs, so the same score can come from very different codes. What makes a latent space good for later use, rather than just for reconstruction, is still studied ([[representation]]).

Open: how much information a latent should keep for generation versus detail, how to learn latents shared by text, images and sound, and whether learned compression or token-based approaches will win for video.

?? Why do large image generators run diffusion in a VAE's latent space?
- Because pixels cannot be stored.
- *The latent is far smaller than the image, so generation is much cheaper.
- Because the decoder is not needed.
- Because latents are always more detailed.
>> About 48 times fewer numbers to process makes training and sampling much cheaper.

@@ diffusion
say: A diffusion model learns to remove noise a little at a time; start from pure noise, apply it many times, and a picture appears.
mixup: Diffusion does not search a library of images, and it does not draw a picture stroke by stroke. It starts with a field of random static and repeatedly nudges it towards something that looks like the training data. The noise being removed is the model's raw material, not a glitch.
real: Ho, Jain and Abbeel's 2020 paper "Denoising Diffusion Probabilistic Models" showed that a simple training goal (guess the noise that was added to an image) and a long chain of 1,000 small denoising steps could produce high-quality images, rivalling the GANs of the time. Two years later, the same idea combined with text prompts and a compressed image space powered Stable Diffusion, DALL-E 2 and Imagen.

## 1
Imagine a photo slowly dissolving into TV static. Each minute a little more of the picture is lost, until only snow remains. That is easy; anyone can add noise.

Now imagine you trained a very patient assistant to do it in reverse. Show them a slightly noisy picture and ask, "What did this look like one minute earlier?" They learn to wipe away a tiny bit of noise at a time, using what they know about how real pictures look: faces have eyes, skies are smooth, edges are sharp.

Once they are good, start from pure static. Ask them to clean it up a little. Then again. And again, a few dozen to a thousand times. Out of the snow, a picture emerges, one that never existed.

That is a **diffusion model**. The prompt you type ("a cat in a spacesuit") is a hint that steers which picture the cleaning reveals.

?? What does a diffusion model learn to do?
- Add colour to black-and-white photos.
- *Remove a little noise at a time, so that pure noise can be turned into a new picture.
- Search the internet for pictures.
- Copy the nearest image it has seen.
>> Repeating many small noise-removal steps from random static produces a new image.

## 2
A **diffusion model** has two processes ([[generative]]).

**Forward (adding noise).** Take a real image. Over $T$ steps (often 1,000), add a little [[gaussian|Gaussian]] noise each time. By the end, the image is indistinguishable from pure noise. This process is fixed, with no learning.

**Reverse (removing noise).** Train a [[network]] to undo one step: given a noisy image and how noisy it is, predict the noise that was added. To generate, start from pure noise and repeatedly subtract the predicted noise, step by step.

**Why it is easier than drawing from nothing.** Producing a full picture in one go is very hard. Removing a small amount of noise is a much easier task, and there are plenty of training examples: every image at every noise level.

**Steering with text.** The network also receives a description (turned into vectors by a text model). A trick called **classifier-free guidance** runs the model with and without the text and pushes the result further in the direction the text suggests, making images match prompts more closely ([[text-to-image]], [[clip]]).

**Working in a small space.** Most large systems denoise a compressed version of the image, not the pixels, and decode it at the end ([[vae]]).

**What it does well and badly.** Excellent quality and variety; stable training. Slow generation, because of many steps (modern tricks bring this down to between 1 and 50).

**How to think about it.** Diffusion turns a hard generative problem into many easy denoising problems that can be trained with an ordinary [[training-loop]]. It sits between older ideas ([[gan]], [[vae]]) and newer ones such as [[flow-matching]], which finds straighter routes from noise to image. The same idea powers video ([[world-models]]) and is moving into [[multimodal]] models.

?? Why is removing a small amount of noise easier for a network than drawing a whole picture from scratch?
- Because noise contains the picture's name.
- *Each step is a small, well-defined correction, and plenty of training examples exist at every noise level.
- Because it skips the training.
- Because small steps use no network.
>> Breaking a hard problem into many easy ones makes it learnable.

## 3
**Adding noise in one jump.** Instead of 1,000 steps, there is a shortcut. With a noise schedule, define $\bar\alpha_t$, the fraction of the original signal left at step $t$ (it falls from near 1 to near 0). Then a noisy image at step $t$ is

$$x_t = \sqrt{\bar\alpha_t}\, x_0 + \sqrt{1 - \bar\alpha_t}\, \varepsilon, \quad \varepsilon \sim \mathcal{N}(0, 1)$$

**One pixel, by hand.** Let the true pixel value be $x_0 = 0.8$. At some step, $\bar\alpha_t = 0.64$, so $\sqrt{\bar\alpha_t} = 0.8$ and $\sqrt{1 - \bar\alpha_t} = 0.6$. The random noise drawn is $\varepsilon = 1.0$.

$$x_t = 0.8 \times 0.8 + 0.6 \times 1.0 = 1.24$$

**Training.** The network sees $x_t$ and the step $t$ and predicts the noise. Say it guesses $\hat\varepsilon = 0.9$ (true: 1.0). The loss is the squared error $(1.0 - 0.9)^2 = 0.01$. Over millions of images and random steps, it gets better.

**Recovering the clean pixel from its guess.**

$$\hat{x}_0 = \frac{x_t - \sqrt{1 - \bar\alpha_t}\,\hat\varepsilon}{\sqrt{\bar\alpha_t}} = \frac{1.24 - 0.6 \times 0.9}{0.8} = \frac{0.70}{0.8} = 0.875$$

close to the true 0.8. With a perfect guess of 1.0 it would be exactly 0.8.

**The schedule.** In the original DDPM, the per-step noise grows linearly from 0.0001 to 0.02 over 1,000 steps. Multiplying out the signal fractions gives $\bar\alpha_{T} \approx 4 \times 10^{-5}$, so at the last step less than 1% of the original image's amplitude remains ($\sqrt{4 \times 10^{-5}} \approx 0.006$).

?? In the example, if the network guessed the noise perfectly (1.0), what clean pixel would it recover?
- 0.64
- 1.24
- *0.8, the true pixel value
- 0.6
>> (1.24 - 0.6 x 1.0) / 0.8 = 0.8 exactly.

## 4
```python
import torch, torch.nn.functional as F

def train_step(net, x0, alpha_bar):                   # alpha_bar: tensor of length T
    t = torch.randint(0, len(alpha_bar), (x0.size(0),))
    eps = torch.randn_like(x0)
    a = alpha_bar[t].view(-1, 1, 1, 1)
    xt = a.sqrt() * x0 + (1 - a).sqrt() * eps          # jump to noise level t
    return F.mse_loss(net(xt, t), eps)                 # predict the noise

@torch.no_grad()
def sample(net, shape, alphas, alpha_bar, betas):      # DDPM ancestral sampling
    x = torch.randn(shape)
    for t in reversed(range(len(betas))):
        eps = net(x, torch.full((shape[0],), t))
        x = (x - betas[t] / (1 - alpha_bar[t]).sqrt() * eps) / alphas[t].sqrt()
        if t > 0:
            x = x + betas[t].sqrt() * torch.randn_like(x)
    return x
```

**Components in real systems.**

| Piece | Typical choice |
|---|---|
| Denoiser | A U-Net with attention, or a transformer (DiT, Peebles and Xie, 2022) |
| Space | Latent space of an autoencoder ([[vae]]), often 8 times smaller per side |
| Text conditioning | Vectors from a language or CLIP-style text encoder ([[clip]]) |
| Guidance | Classifier-free guidance: $\tilde\varepsilon = \varepsilon_{\text{uncond}} + w(\varepsilon_{\text{cond}} - \varepsilon_{\text{uncond}})$, with $w$ often 3 to 8 |
| Sampler | DDPM (about 1,000 steps), DDIM or DPM-Solver (about 20 to 50 steps) |
| Speed-ups | Distillation (Salimans and Ho, 2022), consistency models (Song and colleagues, 2023): 1 to 4 steps |

**Trade-offs.** Higher guidance gives prompts more weight but reduces variety and can burn colours; fewer steps are faster but may lose detail; bigger models follow text better and cost more.

**Failure modes.** Wrong counts of fingers or objects, garbled text in images, bias from the training data, memorised near-copies of repeated training images ([[memorisation]]), and misuse ([[deepfakes]]).

**Tools.** The `diffusers` library (Hugging Face) provides pipelines, schedulers and training scripts; keep seeds and prompts so results can be reproduced ([[reproducible]]).

?? What does classifier-free guidance do?
- Removes the need for text.
- *Runs the model with and without the prompt and pushes the result towards what the prompt adds, so images match it better.
- Increases the number of steps.
- Makes the noise larger.
>> The difference between conditional and unconditional predictions points in the direction of the prompt.

## 5
**Origins.** Sohl-Dickstein and colleagues (2015) first described learning to reverse a gradual noising process. Song and Ermon (2019) arrived at a similar generator from "score matching", learning the direction in which probability grows. Ho, Jain and Abbeel (2020) simplified training to noise prediction and reached excellent quality; Song and colleagues (2021) unified the views as stochastic differential equations. Dhariwal and Nichol (2021) reported that diffusion beat leading GANs on image quality, and Ho and Salimans (2022) introduced classifier-free guidance. Rombach and colleagues (2022) moved the process into a compressed latent space.

**Beyond pictures.** Video: Sora (OpenAI, announced in 2024) described a diffusion model built from transformers that works on patches of video. Audio, 3D shapes, molecules and proteins are also generated this way, and weather forecasts have been made by sampling several diffusion outputs ([[world-models]], [[protein-folding]], [[weather-ai]]).

**Faster and straighter.** A line of work shortens the path from noise to data: DDIM (Song, Meng and Ermon, 2021), distillation, consistency models and flow matching ([[flow-matching]]), which Esser and colleagues (2024) used in Stable Diffusion 3.

**Text with diffusion.** Language is made of discrete tokens, so noise cannot be added in the same way. Researchers are testing diffusion language models that fill in or refine whole passages in parallel instead of left to right (Nie and colleagues, 2025, LLaDA), with interesting but not yet settled results ([[next-token]]).

**Debates.** Do diffusion models understand scenes or memorise textures? Carlini and colleagues (2023) showed they can reproduce some training images. Who owns the training data and the output is being decided in courts and legislatures ([[copyright]]).

Open: one-step generation without a loss in quality, better control and reasoning about physical scenes, and diffusion for discrete data such as text and code.

?? Why can't diffusion be applied to text in exactly the same way as to images?
- Text has no meaning.
- *Text is made of discrete tokens, so the smooth, gradual adding of Gaussian noise does not apply directly.
- Text is always too short.
- Images are not made of numbers.
>> Discrete tokens need other kinds of corruption and recovery than continuous pixel values.

@@ flow-matching
say: Flow matching learns a smooth path that carries random noise to a picture, so a model can generate in a few steps instead of removing noise a thousand times.
mixup: Flow matching is not a rival that throws away diffusion. It learns the same journey from noise to data, but trains a model to predict the velocity along a chosen path, usually a straight line, instead of the noise to be removed. Diffusion's standard paths turn out to be one special case.
real: In 2024 Stability AI's Stable Diffusion 3 (Esser and colleagues) was trained with rectified flow, a straight-path form of flow matching, together with a new transformer design. Black Forest Labs' FLUX models and Meta's Movie Gen video models (2024) also used flow matching. The shift happened because straight paths train stably and can be sampled in fewer steps.

## 1
Picture a hiker who needs to get from a foggy valley (a pile of random noise) to a mountain hut (a finished picture). With diffusion, the hiker takes a thousand tiny, careful steps, wiping off a bit of fog each time. It works, but it takes a long time.

Flow matching asks a better question: what if we mapped out a smooth road from the valley to the hut, and taught the hiker which direction to walk at every point along it? If the road is nearly straight, the hiker can cover it in just a few big strides.

A **flow** is the idea of everything in the valley sliding smoothly along such roads at once. **Flow matching** trains a model to know the direction and speed to move at each point and each moment. To make a picture, drop a point in the noise and let the model carry it along. A handful of steps and you arrive.

?? Why can flow matching generate in fewer steps than classic diffusion?
- It uses a smaller picture.
- *It learns smooth, nearly straight paths from noise to image, which can be followed in big strides.
- It skips training.
- It never uses noise.
>> A straighter road needs fewer steps to follow accurately.

## 2
A [[flows|normalising flow]] changes one probability distribution into another by smoothly moving every point. In a **continuous flow**, a velocity field $v(x, t)$ says how fast and which way a point moves at time $t$. Start with a point of noise at $t = 0$, follow the velocity until $t = 1$, and you arrive at a data point.

**Flow matching** (Lipman and colleagues, 2022) trains a [[network]] to be that velocity field, with a simple regression instead of the costly training that continuous flows needed before.

**The recipe.**

1. Pick a noise sample $x_0$ and a real data sample $x_1$.
2. Pick a time $t$ between 0 and 1 and the point on the straight line between them: $x_t = (1 - t)\,x_0 + t\,x_1$.
3. The velocity along that line is simply $x_1 - x_0$.
4. Train the network to predict that velocity from $x_t$ and $t$.

**Generating.** Draw noise, then take a few steps along the predicted velocity: an ordinary differential equation solved numerically.

**Relation to [[diffusion]].** Diffusion's paths and flow matching's paths are different choices of how to join noise to data. Flow matching with straight lines (also called rectified flow, from Liu and colleagues, 2022) has a simpler training target and tends to give straighter routes, hence faster sampling. Diffusion models can be seen as one case of the general framework.

**Why it caught on.** Simple loss, stable training, flexible choice of paths, and good quality with fewer steps. It is becoming the default way to train large image and video generators ([[text-to-image]], [[world-models]]).

**How to think about it.** Diffusion removes noise; flow matching moves points. Both are ways of turning easy randomness into rich data, which is the central job of any [[generative]] model.

?? In flow matching with straight paths, what does the network predict?
- The exact noise level.
- *The velocity: which direction and how fast to move from the current point.
- The final label of the image.
- The number of steps.
>> The target is the velocity along the line from noise to data.

## 3
**One number, by hand.** Take a single pixel. The noise sample is $x_0 = -1.0$ and the real data value is $x_1 = 2.0$.

- Point on the line at $t = 0.25$: $x_t = 0.75 \times (-1.0) + 0.25 \times 2.0 = -0.75 + 0.5 = -0.25$.
- Target velocity: $x_1 - x_0 = 2.0 - (-1.0) = 3.0$.

The training loss for this example is $(v_\theta(x_t, t) - 3.0)^2$. If the network says 2.5, the loss is $0.25$.

**Why one sample is not the whole story.** The network sees only $x_t$ and $t$, not which pair $(x_0, x_1)$ it came from. Many pairs pass through the same point, each with a different velocity. The best the network can do is predict their average. So the learned paths bend and are not perfectly straight, though they are straighter than diffusion's.

**Sampling by hand.** Suppose the learned velocity were exactly 3 everywhere along this path. Starting at $x = -1.0$:

- With one step of size 1: $x = -1.0 + 3.0 \times 1 = 2.0$. Done.
- With two steps of size 0.5: $-1.0 \to 0.5 \to 2.0$. Same result.

With a perfectly straight path, one step is exact. With a curved one, each step makes a small error, which is why a few steps (say 10 to 50) are used in practice, and why straighter learned paths mean fewer steps.

**Euler's method.** Each step is: new position = old position + step size $\times$ velocity. That is the simplest solver; fancier ones take fewer steps for the same accuracy.

?? Using the straight-line target, with noise -1.0 and data 2.0, what is the velocity the network should learn at the point where t = 0.25?
- -0.25
- 0.25
- *3.0
- 2.0
>> The target velocity is data minus noise, 2.0 minus -1.0, which is 3.0 at every point on the line.

## 4
```python
import torch

def fm_loss(net, x1):                         # x1: batch of real (latent) images
    x0 = torch.randn_like(x1)                 # noise
    t = torch.rand(x1.size(0), 1, 1, 1)
    xt = (1 - t) * x0 + t * x1                # straight-line interpolation
    return ((net(xt, t.flatten()) - (x1 - x0)) ** 2).mean()

@torch.no_grad()
def sample(net, shape, steps=20):
    x = torch.randn(shape)
    for i in range(steps):
        t = torch.full((shape[0],), i / steps)
        x = x + net(x, t) / steps             # Euler step along the velocity
    return x
```

Compare with diffusion's training step: nearly the same code, a different target.

**Design choices.**

| Choice | Options | Effect |
|---|---|---|
| Path | Straight line (rectified flow); diffusion-style curved path; others | Straight is simplest, curved can suit some data |
| Time sampling | Uniform, or biased towards the middle of the path (logit-normal, as in Stable Diffusion 3) | Spends training effort where learning is hardest |
| Solver | Euler, Heun, higher-order | Fewer steps with better solvers |
| Backbone | Transformer such as MMDiT, working on text and image tokens together | Better prompt following |
| Space | Latent space of an autoencoder ([[vae]]) | Cheaper than pixels |
| Guidance | Same classifier-free guidance trick as diffusion | Trade variety for prompt adherence |

**Making it faster still.** Rectified flow's "reflow" retrains on the model's own paired noise and samples to straighten paths further; distillation squeezes sampling to a few steps ([[distillation]]).

**Debugging.** Check the straightness of paths by comparing a 1-step with a 50-step sample; look at samples from a fixed noise seed across training; if output is blurry at low step counts, paths are still curved; watch for the time-sampling choice making early or late steps neglected.

**Trade-offs.** It is more flexible than diffusion, with fewer special cases to remember, but most of the surrounding engineering (guidance, latents, text encoders) is shared with it, so the gain is mostly in training simplicity and sampling speed.

?? Why do real systems still use 10 to 50 steps when the training path is a straight line?
- Because straight lines are not allowed in sampling.
- *The network predicts an average velocity over many possible paths, so the learned paths curve slightly and a single step would be inexact.
- Because noise cannot be removed in fewer steps.
- Because the images are very large.
>> Averaging over crossing paths bends the learned flow, so a few small steps follow it more accurately.

## 5
**Roots.** Chen and colleagues (2018) introduced neural ordinary differential equations and continuous normalising flows, which transform distributions smoothly but were costly to train because they required simulating the flow during training ([[flows]]). Lipman and colleagues (2022), Liu, Gong and Liu (2022, rectified flow) and Albergo and Vanden-Eijnden (2022, stochastic interpolants) independently found simulation-free training: regress the velocity along chosen paths between noise and data.

**Adoption.** Esser and colleagues (2024) tested rectified flow against diffusion-style training at scale and found it performed best, and used it in Stable Diffusion 3. Meta's Movie Gen paper (2024) used flow matching for video and audio generation. The Flow Matching Guide and Code (Lipman and colleagues, 2024) gathered the framework.

**Beyond continuous data.** Gat and colleagues (2024) proposed discrete flow matching for tokens, aiming at language and code. Flow matching has been applied to proteins and molecules, where moving points along smooth paths in space suits the data ([[protein-folding]], [[ai-for-science]]).

**Debates.**

- **Is it really different?** For Gaussian paths, flow matching and diffusion training are closely related and can be converted into each other. Gains reported in practice may come as much from tuning choices, such as time sampling and architecture, as from the framework.
- **Straightness versus quality.** Perfectly straight paths are not always best for quality; the best path likely depends on the data.
- **One step.** Consistency and mean-flow approaches try to learn the whole jump from noise to data in one move.

Open: the best path and time schedule for each kind of data, one-step generation without quality loss, and how to apply flows to discrete data such as text.

?? What did Esser and colleagues (2024) do with rectified flow?
- Showed it cannot work for images.
- *Compared it at scale with diffusion-style training, found it did best, and used it in Stable Diffusion 3.
- Used it only for speech.
- Removed text prompts.
>> Their large-scale comparison helped establish flow matching as a leading way to train image generators.

@@ policy-gradient
say: A policy gradient nudges a model's choices directly, making actions that earned a reward more likely and actions that did badly less likely.
mixup: A policy gradient does not need to be told the right answer or to know how the world works. It only needs a score after the fact. That makes it very general, and also noisy: it learns from luck as well as from skill, so it needs tricks such as baselines to settle down.
real: OpenAI Five, a team of five neural-network players for the video game Dota 2, was trained with Proximal Policy Optimization, a policy-gradient method (Schulman and colleagues, 2017), by playing a huge number of games against itself. In April 2019 it beat OG, the reigning world champions, in a best-of-three match. The same PPO method was then used to tune language models from human feedback in InstructGPT (Ouyang and colleagues, 2022).

## 1
You are learning to shoot basketball free throws, and nobody tells you how to move your arm. You just try, and watch whether the ball goes in. When a throw scores, your brain says: "Do more of that." When it misses: "Less of that."

You never work out the physics. You simply nudge your habits towards whatever has worked. After hundreds of throws, your habits change and you score more.

A **policy** is a fancy word for habits: a rule for choosing what to do. A **policy gradient** is the nudge. After each try, we raise the chance of the choices that led to a good result and lower the chance of those that led to a bad one, a little at a time.

This is how language models are tuned with human feedback: the model writes an answer, gets a score, and its habits shift towards higher-scoring answers ([[rlhf]]).

?? What does a policy gradient do after a good outcome?
- It deletes the model.
- *It makes the choices that led to it a bit more likely.
- It asks a person to explain.
- It stops learning.
>> Rewarded choices become more probable, so good habits grow.

## 2
In [[reinforcement|reinforcement learning]], an agent has a **policy** $\pi_\theta(a \mid s)$: the probability of choosing action $a$ in situation $s$, controlled by parameters $\theta$. It gets rewards. The goal is to maximise expected total reward $J(\theta)$.

**The policy gradient theorem** says how to improve $J$ directly:

$$\nabla_\theta J = \mathbb{E}\big[\, R \;\nabla_\theta \ln \pi_\theta(a \mid s)\,\big]$$

In words: take the direction that raises the log-probability of the action taken, and weight it by how good the result was. Follow that with [[gradient]] ascent.

**Why this is neat.** You never need to differentiate through the environment or the reward. The reward can be any number from any source: a game score, a human rating, a test passing. That is why it works for language models, where the "environment" is a person or a checker.

**The practical problems.**

- **Noise**: a single rollout is a noisy guide. Fixes: subtract a baseline (the average reward) so only better-than-usual actions are pushed up.
- **Big steps break things**: one update that changes the policy too much can ruin it. Fixes: trust-region methods, and PPO's clipping.
- **Cost**: it needs many samples.

**The family.**

| Method | Idea |
|---|---|
| REINFORCE | The basic rule above (Williams, 1992) |
| [[actor-critic]] | A second network estimates how good situations are, to give a better baseline |
| PPO | Limit how far each update moves the policy |
| GRPO | Sample a group of answers to one prompt and compare each to the group average, with no second network |

**How to think about it.** Supervised learning copies known answers; policy gradients learn from scores of the model's own tries. It is the engine inside [[rlhf]] and inside training for reasoning with checkable rewards ([[rl-verifiable]], [[reasoning]]).

?? Why is subtracting a baseline (such as the average reward) helpful?
- It makes rewards bigger.
- *It reduces noise, so only actions better than usual are pushed up and worse than usual pushed down.
- It removes the need for a policy.
- It guarantees the best action.
>> The baseline does not change the direction on average but makes each update much less noisy.

## 3
**A two-action example by hand.** A policy picks between action A and action B using a softmax of two scores (logits) $\theta = (\theta_A, \theta_B)$ ([[softmax]]). Start with $\theta = (0, 0)$, so $\pi = (0.5, 0.5)$. Rewards: A pays 1, B pays 0.

For a softmax policy, the gradient of $\ln \pi(a)$ with respect to the scores is: one for the chosen action minus the probabilities. If A was chosen: $(1 - 0.5,\; 0 - 0.5) = (0.5, -0.5)$.

**Update after trying A** with learning rate 0.1 and reward 1:

$$\theta \leftarrow (0, 0) + 0.1 \times 1 \times (0.5, -0.5) = (0.05, -0.05)$$

New probability of A: $\dfrac{e^{0.05}}{e^{0.05} + e^{-0.05}} = \dfrac{1}{1 + e^{-0.1}} \approx 0.525$. A small nudge towards A.

**Without a baseline, trying B does nothing.** The reward is 0, so the update is $0$. Learning comes only from lucky draws of A.

**With a baseline.** The average reward is 0.5. Advantage = reward minus baseline.

- Try A: advantage $+0.5$, update $0.1 \times 0.5 \times (0.5, -0.5) = (0.025, -0.025)$.
- Try B: advantage $-0.5$, gradient of $\ln \pi(B)$ is $(-0.5, 0.5)$, update $0.1 \times (-0.5) \times (-0.5, 0.5) = (0.025, -0.025)$.

Both outcomes now push towards A. Every sample teaches something, so learning is steadier.

**PPO's clip.** Let $r = \pi_{\text{new}} / \pi_{\text{old}}$ and advantage $A = +2$. With clipping at $\epsilon = 0.2$, the objective is $\min(rA,\; \text{clip}(r, 0.8, 1.2)\,A)$. If $r = 1.3$: $\min(2.6, 2.4) = 2.4$. Raising the probability beyond 20% gives no extra credit, which keeps steps small.

?? In PPO with epsilon 0.2 and a positive advantage, why is there no extra credit once the ratio goes above 1.2?
- Because the reward is zero.
- *The clipped term caps the objective, so a bigger change brings no further gain and the update stays small.
- Because the policy is deleted.
- Because the advantage becomes negative.
>> The min with the clipped ratio removes the incentive to move the policy too far in one update.

## 4
```python
import torch

def reinforce_loss(logprobs, rewards, baseline=None):
    # logprobs: (batch,) sum of log-probabilities of the tokens in each sampled answer
    # rewards:  (batch,) a scalar score per answer
    adv = rewards - (rewards.mean() if baseline is None else baseline)
    return -(adv.detach() * logprobs).mean()      # minimise the negative objective

def ppo_clip_loss(logp_new, logp_old, adv, eps=0.2):
    ratio = (logp_new - logp_old).exp()
    return -torch.min(ratio * adv, ratio.clamp(1 - eps, 1 + eps) * adv).mean()

def grpo_advantages(rewards):                      # rewards for G answers to one prompt
    return (rewards - rewards.mean()) / (rewards.std() + 1e-6)
```

**GRPO example.** Four answers to one maths question get rewards $[1, 0, 0, 1]$ (right or wrong). Mean 0.5, so advantages are about $[+0.87, -0.87, -0.87, +0.87]$ (using the sample standard deviation, about 0.58, as the code does): correct answers are pushed up, wrong ones down, with no value network needed (Shao and colleagues, 2024, DeepSeekMath).

**What a real language-model loop looks like.**

1. Sample several answers per prompt from the current model.
2. Score them (a reward model, a human rule, a unit test).
3. Compute advantages; add a penalty keeping the policy near a reference model ([[kl-divergence]]).
4. Take a few gradient steps; repeat.

**Settings and trade-offs.**

| Setting | Typical effect |
|---|---|
| Learning rate (very small, around $10^{-6}$ for big models) | Too high: collapse |
| KL coefficient | High: stays close to the start; low: can drift or exploit the reward |
| Samples per prompt | More: steadier advantage estimates, higher cost |
| Clip range | Smaller: safer, slower |
| Entropy bonus | Keeps variety in outputs; too little and the policy becomes repetitive |

**Failure modes.** Reward hacking (the model finds a way to score without doing the task), collapse of variety, very long outputs if length is rewarded, and instability from noisy rewards. Watch the reward, the KL to the reference, the output length and a held-out evaluation together ([[evals]], [[spec-gaming]]).

?? In GRPO, how is the advantage of one answer computed?
- From a separate value network.
- *By comparing its reward with the average reward of a group of answers to the same prompt.
- By asking a person each time.
- By ignoring the reward.
>> The group's own average acts as the baseline, which removes the need for a second network.

## 5
**The roots.** Williams (1992) introduced REINFORCE. Sutton and colleagues (1999) proved the policy gradient theorem for function approximation. Schulman and colleagues (2015) introduced trust-region policy optimisation (TRPO) and generalised advantage estimation, and Schulman and colleagues (2017) simplified TRPO into PPO, which became the default for a decade ([[deep-rl]]).

**Language models.** Ziegler and colleagues (2019) fine-tuned language models from human preferences with PPO, and Ouyang and colleagues (2022) did so at scale for InstructGPT ([[rlhf]]). Ahmadian and colleagues (2024) argued that PPO's machinery is heavier than language models need, and that a simple REINFORCE variant with a leave-one-out baseline (RLOO) does as well. Shao and colleagues (2024) introduced GRPO, and DeepSeek-AI (2025, DeepSeek-R1) used it to train models to reason at length from checkable rewards ([[rl-verifiable]]). Direct preference optimisation removes the sampling loop altogether for some uses ([[dpo]]).

**A live debate.** Does this kind of training teach models new reasoning, or just make existing ability more reliable? Yue and colleagues (2025) compared base and reinforcement-trained models when each is allowed many attempts, and found that the base models could solve as many problems when given enough tries, which suggests that much of the gain is in picking good solutions already in reach. Others dispute how general that finding is.

**Hard parts.** Credit assignment over very long outputs (which of thousands of tokens deserved the reward?), reward models that can be exploited ([[reward-models]]), and sample cost.

Open: more efficient and stable training with fewer samples, rewards for tasks without a checkable answer, and whether such training can find strategies not already in the base model.

?? What did Yue and colleagues (2025) compare?
- The cost of GPUs from different makers.
- *Base models and reinforcement-trained models when each is given many attempts, to see whether the trained models can solve problems the base ones cannot.
- Two kinds of tokeniser.
- Human and machine translators.
>> Their result suggested much of the gain from this training is better selection among solutions the model could already reach.

@@ code-data
say: Source code teaches language models structure and step-by-step logic, which helps them write programs and seems to help their reasoning more broadly.
mixup: Training on code does not only make a model a better programmer. Code is a precise, rule-bound kind of text, and mixing it into the training data seems to improve a model's general reasoning and structured output too. But code data is not free text: licences, duplicates and secrets need care.
real: When OpenAI built Codex (Chen and colleagues, 2021), the model behind the first GitHub Copilot, it fine-tuned GPT-3 on about 159 gigabytes of Python code from 54 million public GitHub repositories, after filtering out files that looked auto-generated or were unusually structured. GitHub Copilot launched as a technical preview in June 2021. Today, code makes up a significant share of the training data for most major language models.

## 1
Imagine you want to teach a child to think carefully. You could give them stories, which are lovely but loose. Or you could give them recipes, rules for a board game and maths proofs, where every step must follow from the last and a single missing step ruins the result.

Computer code is like that. A program says exactly what to do, in order, with names that must match and brackets that must close. If the last line uses a variable called `total`, an earlier line must have created it. There is no room for waffle, and a computer can run it to see whether it works.

A language model that reads millions of programs learns a lot: not just how to write code, but how to follow a chain of steps without losing track. That is why companies include a large share of code in the training data, even for models people mostly use for chat.

?? Why is code useful training material even for a chat model?
- It is shorter than normal text.
- *It is precise and step-by-step, which teaches structure and logic, and it can be checked by running it.
- It contains no mistakes.
- It is written in plain English.
>> Programs reward consistent, ordered reasoning, and the lessons carry over to other tasks.

## 2
**Code as training data** means text from programming languages: source files, commit messages, documentation, discussions, notebooks.

**Where it comes from.** Mostly public repositories ([[code-hosting]], [[web-text]]), plus question-and-answer sites. Examples: The Stack (Kocetkov and colleagues, 2022) gathered about 3 terabytes of permissively licensed code in 30 programming languages for open models.

**What models learn from it.**

- **Syntax and conventions** of many languages.
- **Long-range consistency**: a name defined at the top must be used correctly 200 lines later.
- **Structure**: nesting, loops, functions, data formats such as JSON.
- **Logic and order of steps**: to write code, a model must plan what comes first.
- **Links between language and action**: comments describing what the code does teach it to turn descriptions into actions ([[ai-coding]]).

**Why it can help beyond coding.** Evidence suggests that adding code to the training mix improves tasks such as maths word problems, following structured instructions and producing parseable output ([[structured-output]], [[reasoning]]).

**What to watch.** Licences and copyright ([[copyright]]); secrets such as keys and passwords committed by mistake ([[secrets]]); duplicated and low-quality files; and bugs and insecure patterns that a model may copy.

**How to think about it.** Code is an unusually clean source of procedures, and it comes with a built-in judge: run it. That makes it valuable for pretraining ([[pretraining]]), for fine-tuning data ([[instruction-data]]) and, later, for reinforcement learning with test results as rewards ([[rl-verifiable]]).

?? Which of these is a risk of using public code as training data?
- Code is never copied.
- *Some code carries licences with conditions, and some files contain secrets or bugs.
- Code is too easy to read.
- Code cannot be tokenised.
>> Public code is not free of rules or flaws, so data must be filtered.

## 3
**How code ability is scored.** Generate $n$ programs per problem, run each against unit tests, and count how many pass. The chance that at least one of $k$ samples passes (the "pass@k" metric of Chen and colleagues, 2021) is estimated by

$$\text{pass@}k = 1 - \frac{\binom{n - c}{k}}{\binom{n}{k}}$$

where $c$ is the number of the $n$ samples that passed.

**Example.** For one problem the model writes $n = 10$ programs and $c = 3$ pass.

- $\text{pass@}1 = 1 - \binom{7}{1}/\binom{10}{1} = 1 - 7/10 = 0.30$.
- $\text{pass@}5 = 1 - \binom{7}{5}/\binom{10}{5} = 1 - 21/252 = 0.917$.

So a model that is right 30% of the time on a first try is right more than 90% of the time if it can try five times and a test can pick the winner. That is why tests make code unusual: the model can check its own work.

**A small data pipeline.** Start with 1,000 files.

| Step | Files left |
|---|---|
| Keep only permissive licences | 700 |
| Remove exact duplicates | 500 |
| Remove near-duplicates | 400 |
| Remove auto-generated, very long or unreadable files | 320 |
| Remove files with secrets or personal data | 310 |

Illustrative numbers, but real pipelines do lose more than half the raw files. Duplication matters: Allamanis (2019) showed that code duplicated across repositories inflates results when the same code lands in both training and test sets ([[dedup]], [[leakage]]).

?? A model writes 10 programs for one problem and 3 pass. What is pass@1 as estimated by the formula?
- 0.03
- *0.30
- 0.70
- 1.00
>> pass@1 = 1 - 7/10 = 0.3, simply the fraction that passed.

## 4
```python
import numpy as np
from math import comb

def pass_at_k(n, c, k):
    if n - c < k:
        return 1.0
    return 1.0 - comb(n - c, k) / comb(n, k)      # chance that at least one of k samples passes

print(pass_at_k(10, 3, 1), pass_at_k(10, 3, 5))   # 0.3, 0.9166...
```

**Preparing code data.**

- **Licence filtering**: use repository licence metadata; keep permissive ones when that is your policy.
- **Deduplication**: exact hashing plus near-duplicate detection such as MinHash ([[dedup]]).
- **Quality filters**: drop minified, auto-generated, very long-line or data-dump files; keep files with tests or documentation.
- **Secret and personal data removal**: scanners for keys and tokens ([[pii-scrub]], [[secrets]]).
- **Decontamination**: remove benchmark problems and solutions ([[contamination]]).
- **Mixture**: choose the share of code relative to text and the balance of languages; a handful of languages dominate by volume, so check the balance.

**Training tricks specific to code.**

| Trick | What it does |
|---|---|
| Fill-in-the-middle | Split a file into prefix, middle, suffix and train the model to produce the middle from the other two, for editing and completion (Bavarian and colleagues, 2022) |
| Repository-level context | Put related files together in one training sequence so the model learns cross-file references |
| Execution feedback | Reinforcement learning with test results as reward ([[rl-verifiable]]) |
| Synthetic data | Models write exercises and solutions, filtered by running tests ([[synthetic-data]]) |

**Failure modes.** Plausible but wrong code, insecure patterns copied from training, invented library functions, and outdated API usage. Always run tests and review ([[code-review]], [[testing]]).

?? What is the purpose of fill-in-the-middle training?
- To make files shorter.
- *To teach the model to complete code between a given start and end, as in editors.
- To remove comments.
- To train on images of code.
>> Editing happens in the middle of files, so the model must learn to use text after the gap as well as before.

## 5
**Does code help reasoning?** Several studies say yes. Madaan and colleagues (2022) found that code models were better than text models of similar size at turning commonsense reasoning tasks into structured form. Aryabumi and colleagues (2024) trained models with different code shares and found that adding code improved performance on tasks that are not coding, such as reasoning and world knowledge, while models trained with no code did worse on them. Which kinds of code help most, and whether the benefit comes from structure, logic or sheer data quality, is not settled.

**Small, clean data.** Gunasekar and colleagues (2023, phi-1) trained a 1.3-billion-parameter model on a few billion tokens of "textbook-quality" code, part of it generated by a larger model, and reported about 51% on HumanEval, the 164-problem benchmark, far above what its size suggests. The result drew attention to data quality, with later discussion of how much of it was due to similarity to the test.

**Open code models.** The BigCode project's StarCoder (Li and colleagues, 2023) was trained on permissively licensed code with an opt-out for developers, a response to concerns over consent and licence terms ([[copyright]], [[data-governance]]).

**Agents.** Models now write code, run it, read the errors and try again, using execution as feedback ([[coding-agents]], [[ai-coding]]). Training on traces of such work is a growing source of data.

Open: how much of the benefit of code is about logic and how much is data cleanliness, how to keep the supply of good code as AI-written code floods repositories (model collapse risks), and how to credit and licence the code that trained these models.

?? What did Aryabumi and colleagues (2024) find about adding code to training data?
- It only helps coding tasks.
- *Adding code improved performance on some non-coding tasks too, such as reasoning and world knowledge.
- It makes models worse at everything.
- It has no measurable effect.
>> Code seems to teach structured reasoning that transfers to other tasks.

@@ multilingual
say: Most of the text models learn from is in English, so how they learn other languages, and what gets lost on the way, shapes who these tools serve well.
mixup: A multilingual model is not several models glued together, and it is not a translator running in the background. One set of weights learns many languages at once and shares what it can. That helps small languages borrow from big ones, but quality is still uneven, and English usually does best.
real: When Meta released Llama 2 in 2023, its paper reported that about 90% of the pretraining text was English, with every other language each making up a small slice, and the model card said the model was intended for use in English. A year earlier, Meta's No Language Left Behind project (NLLB team, 2022) had published a translation model covering 200 languages, many with very little written data online, to show how much could be done for languages that general models mostly miss.

## 1
Imagine a child who grows up in a house full of English books. They read hundreds of them. On the bottom shelf there are a few books in Hindi, and one in Swahili. By the time they are grown, they speak English beautifully, Hindi quite well, and Swahili haltingly.

That is almost exactly how a language model learns. It reads a huge amount of text, and most of it, on the internet, is English. Other languages are there, but in smaller amounts. So the model is strongest in English and weaker in languages with less text, such as Swahili, Amharic or many regional dialects.

The good news: knowledge carries across. Having learned that "water boils at 100 degrees" in English, a model can often say it in Hindi without any extra lessons. But the model may also miss local culture and jokes, or make odd grammar mistakes, in languages that were barely on its shelf.

?? Why do language models tend to be better in English than in most other languages?
- English is an easier language for computers.
- *Far more of the training text is in English.
- Other languages have no grammar.
- Models are only allowed to answer in English.
>> The more text of a language a model sees, the better it generally knows it.

## 2
**Multilingual models** are trained on text in many languages at once, with one set of weights.

**The imbalance.** Web text is dominated by English and a few other big languages. GPT-3's training data was about 93% English by word count, and Llama 2's about 90%. Thousands of languages have almost no written text online ([[web-text]]).

**What the model does.** It shares what it can. Concepts, facts and even reasoning patterns learned mostly in one language often transfer to others, which is called **cross-lingual transfer** (Conneau and colleagues, 2020, XLM-R). Models such as mBERT and XLM-R, trained on about 100 languages, showed that a task taught in English could be done in other languages with no examples.

**What gets lost.**

- **Quality**: fluency and accuracy drop with less data, and the gap is large for low-resource languages.
- **The curse of multilinguality**: with a fixed model size, adding more languages can eventually hurt each one (Conneau and colleagues, 2020).
- **Cost**: tokenisers trained mostly on English split other languages into many more pieces, so the same content is slower and dearer ([[tokens]], [[bpe]]).
- **Culture**: translated or English-centred data carries English-speaking views and examples.
- **Dialects and scripts**: Arabic has a standard written form plus many spoken dialects; Hindi is often written in Latin letters online. Models may handle some forms much better than others.
- **Tests**: most [[benchmarks]] are in English, so weaker performance elsewhere goes unmeasured.

**Responses.** Regional models built for specific languages and cultures, such as Jais, an Arabic-English model released in 2023 by Inception, MBZUAI and Cerebras; better data balance; and fairer tokenisers.

**How to think about it.** Multilingual ability depends on how much text there is, how the data is balanced, and how the words are cut into tokens ([[data-mix]], [[tokeniser]]). It is also a fairness issue ([[fairness]]).

?? What is cross-lingual transfer?
- Translating a model's weights into another language.
- *Skills and knowledge learned mainly in one language carrying over to other languages the model has seen.
- Moving a model to another country.
- Copying text between files.
>> Shared weights let what was learned in one language help in another.

## 3
**Balancing languages by hand.** Suppose the available text is 1,000 units in English and 10 in Swahili.

*Sample in proportion:* English gets $1000/1010 = 99.0\%$ of training, Swahili $0.99\%$.

*Smooth it* by raising each amount to the power $\alpha$ (XLM-R used $\alpha = 0.3$) and re-normalising:

- $1000^{0.3} = e^{0.3 \times 6.908} \approx 7.94$
- $10^{0.3} \approx 2.00$
- Shares: $7.94/9.94 = 79.9\%$ English and $2.00/9.94 = 20.1\%$ Swahili.

Swahili's share rose from about 1% to 20%. The catch: there are only 10 units of Swahili, but it fills one fifth of training, so the model reads each unit many times more often than the English ones (about 25 times as often per unit, in this example, since $0.201/10$ against $0.799/1000$). Too much repetition means memorising instead of learning, so there is a limit.

**What it costs to speak a language.** Illustrative numbers: suppose a tokeniser needs 1.3 tokens per word for English and 3.9 for another language. A 1,000-word document is 1,300 tokens in English and 3,900 in the other: three times the bill at a fixed price per token, and three times as much of the model's context window used. Petrov and colleagues (2023) measured gaps of this kind across many languages and tokenisers.

**The same question in two languages.** If a model gets 85% on a maths test in English and 60% on the same questions translated, the 25-point gap is the price paid by speakers of that language.

?? In the balancing example, why can't we simply give Swahili half the training time?
- Swahili is not a real language.
- *There is very little Swahili text, so it would be repeated many times and the model could memorise it instead of learning.
- English would disappear.
- Computers cannot count Swahili.
>> Heavy repetition of a small data set leads to overfitting.

## 4
**Practical choices when building or using a multilingual model.**

| Choice | Options | Consequence |
|---|---|---|
| Data balance | Natural proportions; smoothed sampling; fixed quotas | Smoothing lifts small languages at the cost of repetition |
| Tokeniser | Train on a balanced sample of all target languages; larger vocabulary | Fewer tokens per word for non-English text; bigger embedding table |
| Model size | Bigger models cope better with many languages | Fixed-size models face the curse of multilinguality |
| Fine-tuning data | Native-written examples versus translated ones | Translated data teaches "translationese" and can miss local context |
| Evaluation | Native-written tests; Global-MMLU-style relabelled sets; human checks | Translated English tests miss culture and may contain errors |

**Tools and datasets.** Common Crawl with language identification (fastText's language ID model is widely used); CC-100 and mC4 as large multilingual text sets; OSCAR; the FLORES-200 benchmark for translation; XNLI and XQuAD for understanding; MGSM for maths in ten languages (Shi and colleagues, 2023).

**Testing your own use case.** Collect real queries in the target language and dialect; have native speakers rate answers; compare against English on the same questions; watch for answers switching language mid-reply and for script problems such as Arabic text displayed backwards in a user interface ([[evals]], [[golden-sets]]).

**Cost check.**

```python
import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
for name, text in [("English", "How much does this cost?"), ("Hindi", "इसकी कीमत कितनी है?")]:
    print(name, len(text.split()), "words,", len(enc.encode(text)), "tokens")
```

Run it on texts of your own and look at tokens per word. The ratio is what you pay for ([[cost]]).

**Failure modes.** Replying in English to a question asked in another language; mixed-language answers; weaker safety behaviour in low-resource languages, where Yong and colleagues (2023) found that translating unsafe requests into such languages could get past safeguards trained mostly in English ([[safety-training]], [[jailbreaks]]).

?? Why can translated test sets give a misleading picture of a model's skill in a language?
- Translation always raises scores.
- *They are English questions in disguise, so they may miss local culture and contain translation errors.
- They are too long.
- They use a different alphabet only.
>> A test written natively in the language reflects what its speakers actually ask and know.

## 5
**What we know.** Pires, Schlinger and Garrette (2019) showed that multilingual BERT transfers skills across languages even without shared vocabulary or parallel text. Conneau and colleagues (2020) trained XLM-R on 100 languages and described the trade-off between coverage and capacity per language. The BLOOM project (BigScience, 2022) built an open 176-billion-parameter model on 46 natural languages and 13 programming languages with a deliberate effort to include languages that big models neglect. NLLB (NLLB Team, 2022) translated between 200 languages, using data mining and language-family sharing to help low-resource ones.

**Tokens and fairness.** Petrov and colleagues (2023) and Ahia and colleagues (2023) showed that tokenisation makes services cost and run unevenly across languages, and argued for tokenisers designed to be fair ([[tokens]]).

**Do models "think" in English?** Wendler and colleagues (2024) looked inside Llama 2 and found that, when it translates between languages, its middle layers appear to pass through representations closest to English words before settling into the target language. This hints at an English-leaning internal space, but the interpretation is debated ([[interpretability]]).

**Regional models.** Models built for particular places, such as Jais for Arabic, or models for Indian and Southeast Asian languages, are pushed by quality, data sovereignty and culture ([[sovereign-ai]]). Whether it is better to build many regional models or improve one global one is a live argument.

**Culture and evaluation.** Singh and colleagues (2024, Global-MMLU) found that a large part of a popular English benchmark depends on Western cultural knowledge, and released a version with human-checked translations and labels for such questions ([[benchmarks]]).

Open: how to give small languages strong models with little text, how to measure real quality in many languages, and how to respect dialect and culture rather than flatten them.

?? What did Wendler and colleagues (2024) observe inside Llama 2 when it translated?
- It translated by looking up a dictionary.
- *Middle layers seemed to pass through representations closer to English words before moving to the target language.
- It never used any layers.
- It always answered in English.
>> This suggests that an English-leaning internal space may shape how multilingual models work, though how to read the evidence is debated.

@@ instruction-data
say: Instruction data is a collection of requests paired with ideal answers, written by people or by models, that teaches an assistant how to respond.
mixup: Bigger is not always better. A thousand carefully written, consistent examples can teach an assistant more than a hundred thousand sloppy ones, because the data teaches style and habits more than facts, and bad habits copy just as well as good ones.
real: In April 2023 Databricks released Dolly 2.0 and with it the dataset databricks-dolly-15k: 15,000 instruction and response pairs written by thousands of the company's own employees, and published under an open licence that allows commercial use. It was made by hand partly because other open instruction sets at the time were generated from the outputs of commercial models, whose terms of use restricted that.

## 1
Think about how a new shop assistant learns the job. On the first day the manager does not hand over an encyclopaedia. They show real situations: "A customer asks where the umbrellas are. Say this, and walk them there." "A customer is upset about a broken item. Say this, and offer these choices." Dozens of examples, each a request and a good way to handle it.

After enough of these, the new assistant has the idea: how to greet, how long to talk, when to apologise, what a helpful answer looks like.

**Instruction data** does this for an AI model. Each example is a request ("Summarise this email in two sentences") and a good reply. The model has already read huge amounts of text, so it knows plenty. These examples teach it the manners: that a request deserves a direct, clear answer in the form asked for.

?? What does a single example in an instruction dataset contain?
- A random web page.
- *A request and a good answer to it.
- Only a list of facts.
- A picture and a sound.
>> The pair shows the model what a helpful reply looks like.

## 2
An **instruction dataset** is a set of examples, each with an instruction (and often some input such as a document) and a high-quality response. It is used for [[instruction-tuning]], a kind of [[fine-tuning]].

**Where it comes from.**

- **Written by people**: expert or crowd writers produce requests and answers. Highest quality, most expensive. Example: Databricks' Dolly 15k, written by employees.
- **Existing datasets rewritten as instructions**: translation pairs, question sets, summaries turned into "Do this" form (FLAN, Super-NaturalInstructions).
- **Mined from the web**: questions and best answers from forums such as question-and-answer sites ([[web-text]]).
- **Written by models**: a strong model writes both the requests and the answers, often starting from a few human examples ([[synthetic-data]]; Self-Instruct, Stanford Alpaca).
- **Real use**: with permission, conversations from users, filtered and cleaned.

**What makes it good.**

- **Quality and accuracy** of answers.
- **Diversity** of tasks: writing, maths, code, advice, refusals, multi-turn chat.
- **Consistency** of style and format.
- **Correct handling of what the model should not do**, such as declining harmful requests or admitting it does not know.
- **No leakage** of test questions ([[contamination]]).

**The business.** As models improve, simple examples stop adding value, so labs now pay experts such as doctors, lawyers and mathematicians for hard examples ([[annotation]], [[labels]]).

**How to think about it.** Pretraining gives the model knowledge; this data gives it habits. Because it is small, every example counts for a lot. Next comes preference data ([[preference-data]]), which teaches the model which of several good answers people like best, and for your own project, a carefully built fine-tuning set ([[ft-data]]).

?? Why do labs now pay experts such as doctors and lawyers to write instruction data?
- Experts write faster.
- *Simple examples add little now; hard, accurate examples in specialist fields teach the model more.
- Experts are cheaper.
- Models cannot read expert text.
>> As models improve, quality and difficulty matter more than volume.

## 3
**One record, and what a dataset looks like.** A typical record in a chat-style file:

```json
{"messages": [
  {"role": "user", "content": "Explain why the sky is blue to a ten-year-old."},
  {"role": "assistant", "content": "Sunlight looks white but is made of all colours. When it hits the air, the blue light is scattered around the most, so blue comes at your eyes from every part of the sky."}
]}
```

Each line of the file is one such record.

**Budgeting a small set by hand.** You want 1,000 examples for a specialist assistant.

- If a writer produces 4 good examples an hour, that is 250 writer-hours.
- At an illustrative 30 dollars an hour, 7,500 dollars.
- A reviewer checks a quarter of them (250 examples) at about 12 an hour: roughly 21 hours, at an illustrative 30 dollars an hour, about 630 dollars.
- Total: a little over 8,000 dollars for a set that could noticeably change a model.

**A mix.** For a general assistant you might plan:

| Type | Share | Examples |
|---|---|---|
| Explaining and answering | 30% | science, history, how-to |
| Writing and editing | 20% | emails, summaries, rewrites |
| Reasoning, maths, code | 25% | worked solutions, debugging |
| Multi-turn conversation | 15% | follow-ups, corrections |
| Safety and honesty | 10% | polite refusals, "I don't know" |

**Why diversity beats volume.** A thousand near-identical questions teach one habit a thousand times. A thousand different ones teach a thousand habits once. That is the idea behind LIMA (Zhou and colleagues, 2023): about 1,000 carefully chosen, varied examples were enough to give a pretrained model good assistant behaviour in their tests.

?? Why does a set of 1,000 varied examples often beat 10,000 near-duplicates?
- Larger sets are not allowed.
- *Variety teaches many different habits, while duplicates repeat the same one.
- Near-duplicates are more accurate.
- Models cannot read more than 1,000 examples.
>> Each distinct example adds new information; repeats add very little.

## 4
```python
import json, hashlib

seen, kept = set(), []
for line in open("raw.jsonl"):
    ex = json.loads(line)
    user = ex["messages"][0]["content"].strip()
    answer = ex["messages"][-1]["content"].strip()
    key = hashlib.md5(user.lower().encode()).hexdigest()
    if key in seen:                       continue   # exact duplicate request
    if len(answer.split()) < 3:           continue   # too short to teach anything
    if "as an ai language model" in answer.lower():  continue   # boilerplate habit
    seen.add(key); kept.append(ex)

text = tokenizer.apply_chat_template(kept[0]["messages"], tokenize=False)
```

**Pipeline steps.**

1. **Collect or generate** requests, aiming at broad coverage.
2. **Write or generate answers**, with clear style guidelines.
3. **Filter**: remove duplicates and near-duplicates ([[dedup]]), broken or truncated answers, boilerplate refusals, personal data ([[pii-scrub]]).
4. **Check quality**: sample and review by hand; use a model as a judge for scale, but audit it ([[llm-judge]]).
5. **Decontaminate** against test sets ([[contamination]]).
6. **Format** with the model's chat template, which marks who speaks with special tokens.
7. **Train on answer tokens only** ([[instruction-tuning]]).

**Public sets and methods.** FLAN collection; Super-NaturalInstructions; Dolly 15k; OpenAssistant (volunteer-written conversations, Kopf and colleagues, 2023); Tulu mixtures (Wang and colleagues, 2023); Evol-Instruct (Xu and colleagues, 2023), which rewrites instructions into harder ones; and Magpie (Xu and colleagues, 2024), which gets an aligned model to generate its own user requests from just the start-of-turn template.

**Licensing.** Check where each set came from. Data produced by commercial models may carry terms of use that limit its use for training other models, and human-written web text has its own rights ([[copyright]], [[data-governance]]).

**Failure modes.** Style monoculture (every answer starts "Certainly!"), copied errors from the stronger model, overly confident answers to questions the model cannot know ([[hallucination]]), and a skewed language or culture mix ([[multilingual]]).

?? Why train only on the answer tokens, not the request tokens?
- Requests are too long.
- *The goal is to learn to write good answers, not to imitate users.
- Request tokens are not real words.
- It makes the file smaller.
>> Masking the request puts all of the learning signal on the response.

## 5
**What the research says.**

- **Many tasks help.** Chung and colleagues (2022, Flan-PaLM) scaled instruction tuning to about 1,800 tasks and found gains in the number of tasks and in model size, plus a large boost from adding chain-of-thought examples. Longpre and colleagues (2023, the Flan Collection) showed which design choices in the data mattered, such as mixing prompt styles and balancing tasks.
- **Quality over quantity.** Zhou and colleagues (2023, LIMA) trained on 1,000 curated examples and reached good assistant behaviour, proposing that most knowledge comes from pretraining and the data mainly teaches the form of a reply.
- **Model-written data.** Wang and colleagues (2022, Self-Instruct) and Taori and colleagues (2023, Alpaca) showed it can be cheap. Gudibande and colleagues (2023) cautioned that small models tuned on a stronger model's answers copy its style but not its ability, making them sound better than they are.

**Where it is heading.** Experts and specialist tasks (hard maths, medicine, law, long agent tasks), data that includes the steps of working, tool calls and multi-turn corrections ([[chain-of-thought]], [[tool-use]]), and data produced with verification, such as code that has passed its tests ([[rl-verifiable]]). Provenance audits (Longpre and colleagues, 2023, the Data Provenance Initiative) found that licences on many popular datasets were missing or wrong, which matters for legal use.

**Open questions.** How much instruction tuning adds new ability rather than revealing existing ability; how to make synthetic data diverse enough to avoid a narrowing of style (a form of model collapse); how to balance cultures and languages fairly; and how to pay and credit the people who write it.

?? What did Gudibande and colleagues (2023) warn about when small models are tuned on a stronger model's answers?
- It always makes the small model better.
- *The small model copies the style, so it sounds capable while not matching the stronger model's real ability.
- It makes the small model slower.
- It removes the need for pretraining.
>> Style is easy to imitate; knowledge and reasoning are not.

@@ preference-data
say: Preference data is a collection of answer pairs with a judgement of which one is better, and it is the raw material that teaches models what people prefer.
mixup: Preference data does not say what is true, only what some group of people or a judge model liked more. It mixes real quality with habits such as favouring longer, politer or more confident answers, and the model will learn those habits too.
real: For InstructGPT (Ouyang and colleagues, 2022), OpenAI hired about 40 contractors to rank model answers. For each prompt, labellers ranked between four and nine answers, and every pair from the ranking became a comparison: ranking nine answers gives 36 pairs. These comparisons trained the reward model that steered the final model, which people preferred over a much larger one that had not had this training.

## 1
Suppose you are judging a school baking contest, but you are not given a scoring sheet. You are just handed two cakes at a time and asked, "Which is better?" That is easy. You do not need to explain the exact recipe of a perfect cake; you just point.

Do this a few thousand times, with many cakes and many judges, and you have a record of what people like: not too sweet, a moist crumb, neat icing.

**Preference data** is that record for AI. A model writes two (or more) answers to the same question. A person, or sometimes another model, says which answer is better. Each judgement is one data point. A large pile of them teaches a system what "better" looks like, so the model can later be nudged to write the kind of answers people pick ([[rlhf]]).

?? What is one data point in preference data?
- A single correct answer.
- *A question with two answers and a judgement of which is better.
- A picture of a person.
- A list of banned words.
>> The pair and the choice together carry the information about what people prefer.

## 2
**Preference data** records comparisons between responses to the same prompt. A typical record has three parts: the **prompt**, the **chosen** answer and the **rejected** answer.

**Why compare rather than score?**

- It is easier and more consistent for people to say which of two is better than to give each a number out of ten.
- Judges disagree less on rankings than on absolute scores.
- Writing a perfect answer is much harder than recognising a better one.

**How it is made.**

1. Collect prompts that cover what users will ask.
2. Have the model (or models) produce several answers for each.
3. Ask judges to pick or rank them, following written guidelines about what counts as helpful, honest and harmless.
4. Clean the data: remove ties, low-agreement items and personal data.

**Who judges.**

- Paid labellers or experts, following guidelines ([[annotation]], [[labels]]).
- Users, through thumbs up and thumbs down ([[user-feedback]]).
- AI judges that rate answers against written principles, which is cheaper and scalable ([[llm-judge]], [[constitutional]]).

**What it is used for.** Training a [[reward-models|reward model]] that scores answers, or training the model directly on the pairs with [[dpo|direct preference optimisation]]. Both come after [[instruction-tuning]].

**What goes wrong.** Judges favour length, confidence and a polite tone, even when the content is weaker. They may not check facts. Their views reflect who they are, so whose preferences are collected matters ([[sycophancy]], [[fairness]]).

**How to think about it.** Instruction data shows the model what to write; preference data shows which of two good-looking answers is better. It teaches taste, which is hard to write down as rules, and the taste can be wrong or biased.

?? Why do many teams collect comparisons rather than asking judges to score answers from 1 to 10?
- Scores are not allowed.
- *People find it easier and more consistent to say which of two is better than to give an absolute score.
- Comparisons need no judges.
- Numbers cannot be stored.
>> Relative judgements are more reliable than absolute ones.

## 3
**From votes to labels.** Five answer pairs are judged by three people each. For each pair, the votes for the answer called A or B:

| Pair | Votes | Majority | Agreement among the 3 judges |
|---|---|---|---|
| 1 | A, A, A | A | all three agree |
| 2 | A, B, A | A | split |
| 3 | B, B, A | B | split |
| 4 | A, A, A | A | all three agree |
| 5 | B, A, B | B | split |

**Measuring agreement.** Each pair of judges either agrees or not. With three judges there are 3 judge-pairs per item. Unanimous items have 3 agreeing judge-pairs; a 2-1 split has just 1. Total agreeing: $3 + 1 + 1 + 3 + 1 = 9$ out of $5 \times 3 = 15$, or 60%.

That is lowish. Options: keep only unanimous items (2 of 5), which is cleaner but smaller and biased towards easy cases; keep majority labels and mark the weight; or collect more votes on the split items. Studies of human-feedback data typically find that judges agree only around three quarters of the time on pairs, so noise is normal ([[label-noise]]).

**One ranking, many pairs.** If a judge ranks four answers $1 > 2 > 3 > 4$, the pairs are $\binom{4}{2} = 6$: (1,2), (1,3), (1,4), (2,3), (2,4), (3,4). With 9 answers: 36 pairs. Pairs from one ranking are not independent, so training groups them together.

**Turning a pair into a loss.** The reward model gives scores $r_{\text{chosen}}$ and $r_{\text{rejected}}$. The chance it assigns to the human's choice is $\sigma(r_{\text{chosen}} - r_{\text{rejected}})$ (the Bradley-Terry model). If the scores are 1.2 and 0.4: $\sigma(0.8) \approx 0.69$, and the loss is $-\ln 0.69 \approx 0.37$.

?? A judge ranks 5 answers from best to worst. How many pairwise comparisons does that give?
- 5
- 4
- *10
- 25
>> 5 choose 2 is 10.

## 4
```python
# One preference record, in the format used by many training libraries
record = {
    "prompt":   "Explain what a mortgage is in two sentences.",
    "chosen":   "A mortgage is a loan used to buy property, with the property as security. You repay it with interest over many years.",
    "rejected": "Mortgages are complicated financial instruments involving many parties and regulations ...",
}

# Pairwise reward-model loss (Bradley-Terry)
import torch.nn.functional as F
def rm_loss(r_chosen, r_rejected):
    return -F.logsigmoid(r_chosen - r_rejected).mean()
```

In Hugging Face's TRL library, `DPOTrainer` and `RewardTrainer` accept datasets with `prompt`, `chosen` and `rejected` columns.

**Public sets.** Anthropic's HH-RLHF (Bai and colleagues, 2022); Stanford Human Preferences, built from Reddit votes (Ethayarajh and colleagues, 2022); UltraFeedback, with answers from many models rated by GPT-4 (Cui and colleagues, 2023); Chatbot Arena votes (Chiang and colleagues, 2024).

**Designing the collection.**

| Choice | Notes |
|---|---|
| Who writes the prompts | Real user traffic matches use best; synthetic prompts give coverage |
| Which answers to compare | Pairs from the model being trained ("on-policy") teach the most; very different quality makes easy pairs |
| Guidelines | Say how to trade off helpfulness, accuracy, safety; test with a pilot and measure agreement |
| Number of judges | More per item reduces noise but costs more |
| Tie and "both bad" options | Avoid forcing a choice when neither is good |
| Judge training and quality checks | Hidden gold items; track each judge's agreement |
| AI judges | Cheap and fast, but have biases such as favouring the first answer or longer ones (Zheng and colleagues, 2023) |

**Biases and fixes.** Length bias: Singhal and colleagues (2023) found that much of the reward in some RLHF setups tracked length; fixes include controlling for length in evaluation or in the loss. Position bias: randomise answer order. Sycophancy: include pairs where the honest answer disagrees with the user and is preferred.

**Failure modes.** Training on the noise in judgements, a reward model that learns surface features, and shifting preferences over time as the policy changes ([[reward-models]], [[evals]]).

?? What is "position bias" in judging answers?
- Judges prefer answers that mention places.
- *A tendency to favour the answer shown first (or last), regardless of quality.
- Models that move across the page.
- Preferring shorter answers.
>> Randomising order across items stops the bias from favouring one model systematically.

## 5
**Origins.** Christiano and colleagues (2017) trained agents from human comparisons of short video clips. Ziegler and colleagues (2019) and Stiennon and colleagues (2020) brought the idea to text, for summaries. Ouyang and colleagues (2022) scaled it to instruction following, and Bai and colleagues (2022) released helpfulness and harmlessness comparisons and, in the Constitutional AI paper, replaced many human judgements with a model judging against written principles. Lee and colleagues (2023) compared reinforcement learning from AI feedback with human feedback and found them comparable on summarisation and helpfulness tasks.

**Measuring reward models.** Lambert and colleagues (2024, RewardBench) built a benchmark of preference pairs to test reward models, including hard cases where the better answer is subtle or shorter, and found large differences between models.

**Limits and critiques.** Casper and colleagues (2023) surveyed open problems with learning from human feedback: judges make mistakes and disagree, data comes from a small and unrepresentative group, a single reward model cannot capture a diversity of values, and optimising against it can be exploited. Kirk and colleagues (2024, the PRISM dataset) collected feedback from participants across many countries, with their demographic details and the reasons for their choices, to study whose preferences get built into models.

**Beyond pairs.** Richer signals: written critiques and edits, scores for each step of a reasoning chain, expert judgements in fields where non-experts cannot tell which answer is right (the problem of scalable oversight, [[oversight]]), and automatic checks where an answer can be verified ([[rl-verifiable]]).

Open: how to collect preferences that represent many groups without averaging them into blandness, how to supervise models that outperform their judges, and how to stop models learning to please the judge rather than to be right.

?? What did the PRISM dataset (Kirk and colleagues, 2024) aim to study?
- How fast judges can type.
- *Whose preferences are built into models, using feedback from participants in many countries with their reasons and backgrounds.
- How to make models smaller.
- Which hardware is best for training.
>> Collecting who preferred what, and why, makes it possible to see how much preferences differ across groups.

@@ bpe
say: Byte-pair encoding builds a vocabulary by repeatedly merging the most frequent pair of neighbouring symbols, so common words become one piece and rare words split into familiar parts.
mixup: BPE does not know anything about words, grammar or meaning. It only counts adjacent pairs, so its pieces are sometimes sensible ("ing", "tion") and sometimes odd. The vocabulary it learns also depends entirely on the text it was trained on, which is why English-heavy training data gives poor splits for other languages.
real: Philip Gage described byte-pair encoding in 1994 in the C Users Journal as a simple data-compression method. In 2016 Sennrich, Haddow and Birch adapted it to build vocabularies of word pieces for machine translation. OpenAI's GPT-2 (2019) applied it to raw bytes, giving a vocabulary of 50,257 tokens: 256 single bytes, 50,000 learned merges and one end-of-text marker.

## 1
Imagine you are texting, and you find you keep typing "see you later". You invent "syl" for short. Then you notice "syl soon" comes up a lot, so you make that shorter too. Each time you spot a pair of things that always go together, you give the pair its own nickname.

**Byte-pair encoding** (BPE) is that habit, run by a computer over a huge pile of text. It starts with the smallest pieces, single letters (or bytes). It counts which two pieces most often sit side by side, and glues them into one new piece. Then it counts again, including the new piece, and glues the next most common pair. It repeats this tens of thousands of times.

In the end, very common words such as "the" are one piece. Medium words are two or three pieces. Rare words are broken into smaller pieces, and any word at all can still be built from letters. That list of pieces is the vocabulary a language model reads ([[tokens]]).

?? In BPE, what gets glued into a new piece at each step?
- The longest word.
- *The two neighbouring pieces that appear next to each other most often.
- A random pair.
- Any piece that appears once.
>> Frequent pairs become single pieces, so common text takes fewer pieces.

## 2
**BPE** is the most common method for building a [[tokeniser]]'s vocabulary.

**Training the vocabulary.**

1. Start with a base vocabulary of single characters or bytes.
2. Count every adjacent pair of pieces in the training text.
3. Merge the most frequent pair into a new piece, and add it to the vocabulary.
4. Repeat until the vocabulary has the size you want (for example 32,000, 100,000 or 128,000 pieces).
5. Save the ordered list of merges.

**Using it.** To tokenise new text, split it into base characters and apply the saved merges in the order they were learned. Words that appeared often in training end up whole; unseen words fall apart into known pieces.

**Byte-level BPE** starts from the 256 possible byte values instead of letters, so every possible text, in any language or emoji, can be encoded and nothing is ever "unknown".

**Why it works.** It balances two goals: short sequences (so the model is fast and sees more text at once) and a small, manageable vocabulary (so the embedding table is not huge). Frequent patterns get compact codes, a bit like the idea behind compression ([[information]]).

**What it is not.** It is not a word dictionary, and the pieces do not follow grammar. Spaces are usually attached to the start of the following word, and capital letters and numbers may be split oddly.

**Consequences you will notice.** Counting letters or reversing words is hard for models, since they see pieces and not letters; text in languages that were rare in the training data takes many more tokens, costing more money and context space ([[multilingual]]); and arithmetic can suffer if numbers are split into inconsistent chunks.

**How to think about it.** BPE is the answer to a design question: what should the units of text be? It sits between the letters-only extreme and the whole-words extreme, and it feeds directly into [[embedding]] and [[packing|batching]] of training data.

?? What advantage does byte-level BPE have over character-level BPE?
- It makes tokens longer.
- *It can encode any text, including rare scripts and emoji, since every text is made of bytes.
- It removes spaces.
- It needs no training text.
>> The 256 bytes are always in the vocabulary, so nothing is out of vocabulary.

## 3
**Training BPE by hand.** Training words and how often they appear: "hug" 10, "pug" 5, "pun" 12, "bun" 4, "hugs" 5. Start with letters.

**Round 1.** Count adjacent pairs, weighted by word frequency:

| Pair | Where | Count |
|---|---|---|
| u g | hug 10, pug 5, hugs 5 | 20 |
| u n | pun 12, bun 4 | 16 |
| h u | hug 10, hugs 5 | 15 |
| p u | pug 5, pun 12 | 17 |
| g s | hugs 5 | 5 |
| b u | bun 4 | 4 |

The winner is **u + g**, with 20. New piece: "ug". The words now read: h ug (10), p ug (5), p u n (12), b u n (4), h ug s (5).

**Round 2.** Recount. "u n" has 16, "h ug" has 15, "p u" now has only 12 (from pun), "p ug" 5, "ug s" 5, "b u" 4. Winner: **u + n** with 16. New piece "un". Words: h ug (10), p ug (5), p un (12), b un (4), h ug s (5).

**Round 3.** "h ug" is 15 (10 from hug and 5 from hugs), "p un" is 12. Winner: **h + ug** giving "hug".

**Merge list in order:** ug, un, hug.

**Encoding new words.** "bug": split into b, u, g; merge u+g first (rule 1), giving b + ug. Rule 2 and rule 3 do not apply. Result: **b, ug**. "hugs": h, u, g, s becomes h, ug, s, then hug, s: **hug, s**. A word never seen, such as "mug", becomes m, u, g, then m + ug: **m, ug**; the letter "m" was not in the training words, so a real system needs it in the base set, which byte-level BPE guarantees.

?? After the three merges, how is "pugs" split?
- p, u, g, s
- pug, s
- *p, ug, s
- pugs
>> Merge 1 joins u and g to give ug; the other merges do not apply, leaving p, ug and s.

## 4
```python
from collections import Counter

def train_bpe(word_freqs, num_merges):
    vocab = {tuple(w): c for w, c in word_freqs.items()}      # word as tuple of symbols
    merges = []
    for _ in range(num_merges):
        pairs = Counter()
        for symbols, c in vocab.items():
            for a, b in zip(symbols, symbols[1:]):
                pairs[(a, b)] += c
        if not pairs:
            break
        best = max(pairs, key=pairs.get)
        merges.append(best)
        new_vocab = {}
        for symbols, c in vocab.items():
            out, i = [], 0
            while i < len(symbols):
                if i < len(symbols) - 1 and (symbols[i], symbols[i + 1]) == best:
                    out.append(symbols[i] + symbols[i + 1]); i += 2
                else:
                    out.append(symbols[i]); i += 1
            new_vocab[tuple(out)] = c
        vocab = new_vocab
    return merges

def encode(word, merges):
    symbols = list(word)
    for a, b in merges:                                       # apply merges in learned order
        out, i = [], 0
        while i < len(symbols):
            if i < len(symbols) - 1 and symbols[i] == a and symbols[i + 1] == b:
                out.append(a + b); i += 2
            else:
                out.append(symbols[i]); i += 1
        symbols = out
    return symbols

merges = train_bpe({"hug": 10, "pug": 5, "pun": 12, "bun": 4, "hugs": 5}, 3)
print(merges)                      # [('u','g'), ('u','n'), ('h','ug')]
print(encode("pugs", merges))      # ['p', 'ug', 's']
```

This version rescans everything each round, which is fine for a toy. Real trainers update pair counts incrementally, use priority queues and are written in fast languages (Hugging Face `tokenizers` in Rust; SentencePiece in C++).

**Real settings and choices.**

| Choice | Typical values and notes |
|---|---|
| Vocabulary size | Llama 2: 32,000; GPT-2: 50,257; Llama 3: about 128,000. Bigger vocabularies shorten sequences and help non-English text, but enlarge the embedding table and output layer |
| Pre-tokenisation | A rule (often a regular expression) first splits text into chunks, such as words, numbers and punctuation, so merges do not cross these boundaries |
| Digits | Some tokenisers split numbers into single digits for better arithmetic |
| Special tokens | Markers for the start and end of text, turns in a chat, tool calls |
| Training sample | Should reflect the languages and domains (code, maths) you care about ([[data-mix]]) |
| Regularisation | BPE-dropout randomly skips merges while training, so the model sees varied splits (Provilkov and colleagues, 2020) |

**Failure modes.** Rare "glitch" tokens that were in the vocabulary but almost never in the model's training text, causing odd behaviour (Land and Bartolo, 2024); different tokenisers silently mixed between training and use; and whitespace and case surprises, since " Hello" and "Hello" are different tokens ([[tokens]]).

?? Why do real BPE tokenisers split text into chunks with a rule before merging?
- To make training slower.
- *So merges do not join pieces across natural boundaries, such as a word and the punctuation after it.
- To remove spaces.
- Because BPE cannot handle more than one word.
>> The chunking rule keeps pieces tidy and stops strange merges across words and symbols.

## 5
**Origins.** Gage (1994) proposed replacing the most common byte pair with an unused byte for compression. Sennrich, Haddow and Birch (2016) used merges of characters to build open vocabularies for translation, and Radford and colleagues (2019, GPT-2) applied byte-level BPE with a pre-tokenisation rule. SentencePiece (Kudo and Richardson, 2018) trains directly on raw text and treats space as a symbol.

**Is BPE the best way?** Bostrom and Durrett (2020) found that a different method, the unigram language model tokeniser, gave pieces that matched word structure better and did slightly better on some tasks. Zouhar and colleagues (2023) analysed BPE as a greedy procedure for compression and showed it is a good approximation to the best possible merges in a precise sense. Whether compression is what matters for model quality is still argued, since tokenisers that compress less well sometimes produce better models.

**New directions.**

- **Crossing word boundaries**: SuperBPE (Liu and colleagues, 2025) allows merges that span spaces, producing pieces for common multi-word phrases, and reported shorter sequences and gains on a broad set of tasks.
- **Fairer vocabularies**: Petrov and colleagues (2023) showed how unequally tokenisers treat languages, and argued for building them with that in mind ([[multilingual]]).
- **No tokeniser**: byte-level models such as ByT5 (Xue and colleagues, 2022) and Meta's Byte Latent Transformer (2024) learn their own groups of bytes, at the price of longer sequences or more complex designs.

Open: whether fixed vocabularies will survive, how tokenisation shapes what a model finds easy or hard, and how to build tokenisers that treat all languages and scripts fairly.

?? What did Petrov and colleagues (2023) argue about tokenisers?
- They should have no vocabulary.
- *Tokenisers treat languages very unequally, which affects cost and speed, and should be designed with fairness across languages in mind.
- Only English matters.
- Larger vocabularies are always worse.
>> The same content can need many more tokens in some languages, so those users pay and wait more.

@@ packing
say: Packing stitches many short documents end to end into fixed-length rows, so that every slot in a training batch holds real text instead of padding.
mixup: Packing is not just joining documents with no consequences. If the model's attention can see across document boundaries, the end of one document leaks into the start of the next, and it may learn to use unrelated text as context. Careful packing marks the boundaries and can mask attention at them.
real: Meta's Llama 3 report (Grattafiori and colleagues, 2024) describes pretraining on sequences made by packing documents together (4,096 tokens at first, later 8,192), with an attention mask that stops tokens from attending to other documents in the same sequence. The authors say the mask had limited effect in standard pretraining but mattered for continued pretraining on very long sequences.

## 1
Imagine packing a suitcase. You have a pile of items of different sizes: a big coat, a few shirts, a pair of socks. If you put each item in its own suitcase, you would carry a dozen cases, mostly empty. Instead you fit items together, so the suitcase is full and you carry just one.

Training a language model has the same problem. The machine wants every row of a batch to be the same length, say 4,096 tokens. But documents come in all sizes: a tweet, a recipe, a long article. If you give each document its own row and fill the leftover space with blank "padding", most of the expensive computer time is spent processing nothing.

**Packing** fixes that. Put several short documents into one row, one after another, with a marker between them, until the row is full. Now almost every slot holds real text, and the same hardware learns from far more words per hour.

?? Why is padding wasteful in training?
- It makes the text longer for the reader.
- *The computer spends time and memory processing blank slots that teach nothing.
- It deletes words.
- It changes the language.
>> Packing replaces padding with real text, so more learning happens per second.

## 2
**Why rows need a fixed length.** GPUs work best on rectangular blocks of numbers: a batch of rows all the same length ([[dataloaders]], [[gpu]]). Real text is not that tidy.

**Two simple answers, both wasteful or messy.**

- **Pad**: give each document its own row and fill the rest with a padding token. Simple, but if documents average 600 tokens in rows of 4,096, about 85% of the row is padding.
- **Truncate**: cut long documents to fit. Loses text.

**Packing** concatenates tokenised documents ([[tokeniser]], [[tokens]]), separated by an end-of-text marker, and cuts the stream into rows of exactly the right length. A long document may continue into the next row; several short ones may share a row.

**The catch: cross-document attention.** By default, attention lets every token in a row see all earlier tokens, so a token in document B can look at document A, which is unrelated. This usually hurts only a little at normal lengths, but it can matter, especially for long contexts. The cure: build an attention mask that blocks tokens from seeing other documents, and restart the position numbering at each document ([[attention]], [[positions]], [[causal-mask]]).

**Where it is used.** Pretraining ([[pretraining]]) nearly always; fine-tuning on many short examples too ([[fine-tuning]], [[instruction-data]]).

**How to think about it.** Packing is a scheduling problem like loading a lorry: the goal is a full vehicle on every trip. The price of a full row is a little bookkeeping, which keeps documents separate where it counts.

?? What is the risk of packing documents together without any attention mask?
- The documents are deleted.
- *Tokens in one document can attend to unrelated text from the previous document in the same row.
- The row becomes shorter.
- The tokeniser breaks.
>> Without a mask, unrelated documents leak into each other's context.

## 3
**Counting the waste by hand.** Rows hold 10 tokens. Six documents have lengths 5, 3, 7, 2, 4 and 6, a total of 27 tokens.

**Padding each document.** Six rows, 60 slots. Real tokens: 27. Efficiency: $27/60 = 45\%$. More than half the computing is wasted.

**Simple packing.** Join documents in order with a one-token end marker after each (6 markers): $27 + 6 = 33$ tokens. Cut into rows of 10: 3 full rows and a 4th row holding 3 tokens, which needs 7 padding slots. 40 slots for 33 tokens: 82.5%. In real training the stream is continuous, so the last partial row is carried into the next batch and the waste disappears except at the very end. Documents may be split across rows.

**Packing without splitting (best-fit).** Sort by length: 7, 6, 5, 4, 3, 2. Put each in the fullest row where it still fits:

| Row | Contents | Tokens | Padding |
|---|---|---|---|
| 1 | 7 + 3 | 10 | 0 |
| 2 | 6 + 4 | 10 | 0 |
| 3 | 5 + 2 | 7 | 3 |

3 rows, 30 slots, 27 real tokens: 90% efficiency, and no document is cut. This is the idea of "best-fit packing" (Ding and colleagues, 2024), which showed that avoiding truncation of documents can reduce certain errors, such as made-up content in a model's output.

**The attention cost.** In one row of $L = 4{,}096$ tokens made of 8 equal documents of 512, ordinary attention scores $L^2 = 16.8$ million pairs, while masking to within-document attention needs only $8 \times 512^2 = 2.1$ million: 8 times fewer. The mask can save compute if the kernel can skip blocked regions.

?? In the example, why is best-fit packing 90% efficient?
- It drops three tokens.
- *Documents are arranged so two rows are exactly full and only the last row has 3 padding slots out of 30.
- It uses longer rows.
- It removes the shortest document.
>> 27 real tokens in 30 slots gives 90%.

## 4
```python
import torch

def pack(docs, row_len, eos_id):
    """Concatenate tokenised docs with EOS and cut into rows; also return doc ids per token."""
    stream, doc_ids = [], []
    for i, d in enumerate(docs):
        stream += d + [eos_id]
        doc_ids += [i] * (len(d) + 1)
    n = len(stream) // row_len * row_len               # drop the ragged tail (or carry it over)
    ids = torch.tensor(stream[:n]).view(-1, row_len)
    dids = torch.tensor(doc_ids[:n]).view(-1, row_len)
    return ids, dids

def doc_causal_mask(dids):                              # (rows, L, L) boolean, True = may attend
    L = dids.size(1)
    same_doc = dids[:, :, None] == dids[:, None, :]
    causal = torch.tril(torch.ones(L, L, dtype=torch.bool))
    return same_doc & causal
```

**Position ids** should restart at 0 for each document; otherwise the second document in a row starts at position 700, say, and the model sees positions it will not see at test time.

**Practical tools and settings.**

| Tool or setting | Notes |
|---|---|
| FlashAttention variable-length mode | Takes the cumulative document lengths (`cu_seqlens`) and computes attention only within each document, with no padding ([[flash-attention]]) |
| Hugging Face `DataCollatorWithFlattening` and TRL `packing=True` | Pack examples for fine-tuning with proper boundaries |
| Row length | Match the training context length; longer rows mean more cross-document risk unless masked |
| EOS handling | Include an end-of-text token so the model learns where documents end |
| Shuffling | Shuffle documents before packing so rows are not made of neighbours from the same source |
| Loss on boundaries | Decide whether to train on predicting the first token of the next document (usually fine) |

**Failure modes.**

- **Leakage across documents**: the model learns to use irrelevant context, or in fine-tuning, answers start to depend on the previous example. Check by comparing loss with and without the mask.
- **Truncated documents**: cutting documents at row edges teaches the model that text ends abruptly; best-fit packing avoids this.
- **Position mismatch**: forgetting to reset positions.
- **Uneven rows with masks**: variable-length kernels need the batch to be organised so GPUs get similar work ([[profiling]]).
- **Data order**: packing changes which examples share a batch, which can alter results slightly ([[reproducible]]).

?? Why should position numbers restart at 0 for each document in a packed row?
- To make rows longer.
- *So each document sees positions as it would on its own, instead of seeing large position numbers it will not meet at test time.
- Because documents cannot be numbered.
- To remove the end-of-text token.
>> Resetting positions keeps training consistent with how the model is used.

## 5
**How it began.** Early sequence models padded and sorted batches by length ("bucketing"). Transformer pretraining moved to packing as batches grew: T5 and GPT-style training code both concatenate documents with a separator to fill the context. Krell and colleagues (2021) studied packing for BERT-style models and showed that, with masks and proper position handling, training reaches the same accuracy much faster than with padding.

**Does cross-document attention matter?** Zhao and colleagues (2024) studied how documents are put into training sequences, and found that attending across unrelated documents can hurt, while masking it, or building each sequence from related documents, improved results on several tasks. Ding and colleagues (2024) showed that arbitrary cutting of documents at row edges causes problems such as made-up content, and that best-fit packing reduces truncation while keeping the efficiency. The Llama 3 report found masking mattered more at long context.

**Packing for meaning.** Instead of random neighbours, some work builds each training sequence from related documents, such as code files from one repository or web pages that link to each other, so the long context actually contains useful information to attend to (Shi and colleagues, 2024, "In-context pretraining"). This turns packing from a mere efficiency trick into a way to teach long-range use of context ([[long-context]]).

**Open questions.** What kinds of neighbours help the most; how to pack when training mixes text with images and audio; and how packing interacts with parallel training across many machines, where batches must be balanced ([[data-parallel]], [[context-parallel]]).

?? What did Ding and colleagues (2024) find about arbitrary truncation when packing?
- It always improves quality.
- *Cutting documents at row edges can cause problems such as made-up content, and best-fit packing reduces truncation.
- It has no effect at all.
- It only matters for images.
>> Keeping documents whole where possible helps the model learn complete text.

@@ pii-scrub
say: Scrubbing finds names, emails, phone numbers and other personal details in training text and removes or masks them before a model can memorise them.
mixup: Scrubbing does not make a model private. Detectors miss things and over-remove others, personal facts can be spread across a document with no obvious pattern, and models can sometimes infer personal details from clues. It lowers risk; it does not remove it.
real: Carlini and colleagues (2021) showed that GPT-2 could be prompted to reproduce passages from its training data word for word, including names, phone numbers and email addresses of real people, in some cases from text that appeared only a few times in the training set. This kind of result is a reason labs now filter training data for personal information before training.

## 1
Imagine a teacher who collects thousands of letters to read aloud to a class and learn from. Some letters contain a home address, a phone number or someone's bank details. Before the class reads them, a careful helper goes through each letter with a thick black marker and covers all such details. The letters are still useful for learning how people write, but nobody's private life is on show.

**Scrubbing personal data** is the same job for AI training text. The pile of text is far too big for a person with a marker, so software scans it: it looks for patterns that match email addresses, phone numbers and card numbers, and uses small models to spot names and addresses. It hides or replaces what it finds, often with a label like [EMAIL].

Why bother? A model can remember pieces of what it reads. If it has read your phone number, it might say it to someone else.

?? Why is personal information removed from training text?
- Because it makes the text longer.
- *A model can memorise rare details and repeat them to other people.
- Because computers cannot read numbers.
- Because it improves spelling.
>> Removing private details before training lowers the chance that a model repeats them.

## 2
**PII** means personally identifiable information: anything that can identify a person, such as names, addresses, email addresses, phone numbers, ID and card numbers, account numbers, health details, and sometimes combinations such as job title plus employer plus town.

**Why scrub.**

- **Privacy and harm**: models can reproduce memorised details ([[memorisation]], [[privacy]]).
- **Law and trust**: rules such as the EU's GDPR and the UAE's 2021 personal data protection law restrict how personal data may be collected and used, and regulators are applying them to AI ([[ai-law]], [[data-governance]]).
- **Security**: leaked passwords and keys ([[secrets]]).

**Where it sits.** It is one of the filters applied to web text before [[pretraining]], alongside quality filters and deduplication ([[data-filtering]], [[web-text]]). It is also needed before fine-tuning on company data and before putting text in logs and tools ([[redaction]]).

**Methods.**

- **Patterns** (regular expressions): good for rigid formats such as emails, card numbers, IP addresses.
- **Checksums**: confirm a number really is a card number before removing it.
- **Named-entity recognition**: small models that spot names, places, organisations.
- **Dictionaries and context**: words like "my address is" or "DOB" signal what follows.
- **Language models** as detectors, for hard cases.

**What to do with a match.** Delete it, mask it ("[PHONE]"), or replace it with a fake but realistic value, which keeps the text natural. Replace consistently so the same person gets the same fake name through a document.

**How to think about it.** There is always a trade-off between catching everything and removing too much. Scrubbing is one layer of defence, to be combined with deduplication (repeated text is memorised more), careful training and tests for memorisation ([[dedup]], [[differential-privacy]]).

?? A scrubber replaces every phone number with the label [PHONE]. What is the benefit of this over just deleting them?
- It makes the text longer.
- *The sentence keeps its shape, so the model still learns normal language patterns without learning real numbers.
- It hides the labels.
- It makes the numbers more accurate.
>> A placeholder keeps the structure of the text while removing the sensitive value.

## 3
**Catching details by hand.** Take this made-up text:

"Contact Priya Nair at priya.n@example.com or +44 7700 900123. Her card is 4111 1111 1111 1111."

- **Email**: matches the pattern of letters, an at sign and a domain. Replace with [EMAIL].
- **Phone**: matches a plus sign, country code and digits. Replace with [PHONE].
- **Card number**: 16 digits in groups of four; a checksum (the Luhn check) confirms it is a plausible card number. Replace with [CARD].
- **Name**: "Priya Nair" has no fixed pattern; a name-recognition model would be needed. Replace with [NAME].

Result: "Contact [NAME] at [EMAIL] or [PHONE]. Her card is [CARD]."

**The Luhn check on 4111 1111 1111 1111.** Number the 16 digits from the right. Double the digits in even positions (2, 4, ..., 16); if a doubled digit is above 9, subtract 9. Add everything up.

- The digit in position 16 is the 4, which doubles to 8. The other seven even positions hold 1s, which double to 2 each: 14. Doubled digits total $8 + 14 = 22$.
- The eight odd positions hold 1s: 8.
- Grand total: $22 + 8 = 30$, a multiple of 10, so the number passes. A random 16-digit string passes only about one time in ten, which is why the check cuts false alarms.

**Measuring a scrubber.** Suppose the text really has 20 pieces of personal data. The scrubber flags 18 items, of which 15 are correct and 3 are mistakes (such as a product code that looks like a phone number).

- **Precision**: $15/18 = 0.83$ (of what it flagged, how much was right).
- **Recall**: $15/20 = 0.75$ (of what was there, how much it caught).

Five details remain. At web scale, with billions of documents, 75% recall still leaves a very large number of missed items, which is why scrubbing is not a guarantee ([[precision-recall]]).

?? In the example, the scrubber found 15 of the 20 real items. What is its recall?
- 83%
- *75%
- 20%
- 15%
>> Recall is the share of real items found: 15 out of 20.

## 4
```python
import re

PATTERNS = {
    "EMAIL": re.compile(r"\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b"),
    "PHONE": re.compile(r"(?<!\w)\+?\d[\d\s().-]{7,}\d(?!\w)"),
    "IPV4":  re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b"),
}

def scrub(text):
    for label, pat in PATTERNS.items():
        text = pat.sub(f"[{label}]", text)
    return text

print(scrub("Mail me at priya.n@example.com or call +44 7700 900123."))
```

Regular expressions are a start. For names and addresses, use a trained detector. Microsoft's open-source Presidio combines patterns, checksums and name recognition:

```python
from presidio_analyzer import AnalyzerEngine
from presidio_anonymizer import AnonymizerEngine
results = AnalyzerEngine().analyze(text=text, language="en")
clean = AnonymizerEngine().anonymize(text=text, analyzer_results=results).text
```

**Design choices.**

| Choice | Options | Trade-off |
|---|---|---|
| Action | Delete, mask with a label, replace with a fake value | Fakes read naturally but can look like real data; masks are safest |
| Strictness | Aggressive (high recall) or gentle (high precision) | Aggressive removes useful text, such as public figures' names |
| Scope | Direct identifiers only, or also quasi-identifiers (age, town, job) | Combinations can identify a person even with no name |
| Public figures and code | Keep well-known names; handle licence headers and author emails in code | Context matters ([[code-data]]) |
| Where | Before training; again on model outputs and logs | Defence in depth ([[guardrails]], [[redaction]]) |
| Languages | Patterns and name models for each region's formats and scripts | English-only tools miss most other formats ([[multilingual]]) |

**Evaluate it.** Label a sample by hand and measure precision and recall per type of data, not in total. Sample misses regularly. For code, the BigCode project trained a dedicated detector (StarPII) to find names, emails, keys and passwords in source files.

**Failure modes.** False positives that damage text (product codes, dates, version numbers), misses on unusual formats, over-reliance on English patterns, and leaving unique combinations of details that identify a person. After training, test the model: prompt it with the beginnings of known sensitive strings and see if it completes them ([[memorisation]]).

?? Why measure precision and recall separately for each type of personal data?
- Because every type behaves the same way.
- *A scrubber may be excellent on emails and poor on names, and a total score would hide that.
- Because it is required by the tokeniser.
- Because types cannot be counted.
>> Different kinds of data need different detectors, so each has its own error rate.

## 5
**How much does it help?** Kandpal, Wallace and Raffel (2022) showed that repeated text is memorised much more readily, and that deduplicating training data sharply reduces how often models emit memorised sequences ([[dedup]]). Lukas and colleagues (2023) studied how personal information leaks from language models and found that scrubbing reduced leakage but did not remove it, partly because detectors miss items, and that other defences such as differential privacy cost accuracy ([[differential-privacy]]).

**Beyond direct identifiers.** Staab and colleagues (2023) showed that large language models can infer personal attributes, such as location, age or occupation, from ordinary text with no explicit identifiers, often at close to the accuracy of human reviewers. This means that removing names and numbers does not stop a model from working out personal facts, which scrubbing alone cannot address.

**Rules.** Regulators are asking whether personal data in a trained model counts as stored personal data, and how a person can exercise rights to erasure when the data is in the weights ([[unlearning]], [[ai-law]]). Where such rules apply, scrubbing is moving from good practice to a duty, and records of what was done will be needed ([[audits]], [[model-cards]]).

**Techniques under study.** Detectors that use language models to understand context; pseudonymisation that keeps text useful while hiding identities; training with differential privacy; unlearning methods to remove specific data after training; and tests for memorisation that run before release.

**Tension.** Over-scrubbing can erase public figures and names that models should know, hurt performance on tasks such as legal and medical text, and bias against names common in some cultures when detectors work worse on them ([[fairness]]).

Open: scrubbing that is both high-recall and cheap at web scale, defences against inference of personal facts, and a clear legal standard for what counts as "removed".

?? What did Staab and colleagues (2023) show about personal data and language models?
- Models can never infer anything personal.
- *Models can infer attributes such as location or age from ordinary text, so removing names and numbers alone is not enough.
- Scrubbing is always perfect.
- Only small models can infer personal facts.
>> Personal facts can be worked out from context, so scrubbing direct identifiers does not remove all risk.

@@ qkv
say: Each token asks a question (its query), advertises what it offers (its key) and carries content (its value); attention matches queries to keys and blends the values.
mixup: Queries, keys and values are not three different inputs. They are three different views of the same token vector, made by three separate learned matrices. Using one matrix for all three would force a token to ask for the same thing it advertises, which is too limiting.
real: In "Attention Is All You Need" (Vaswani and colleagues, 2017), the base model used vectors of 512 numbers and eight attention heads, so that each head's queries, keys and values were 64 numbers long. The authors described the three roles through a retrieval picture: a query is compared with a set of keys, and the matching values are returned.

## 1
Think about a school careers fair. Each stall has a sign saying what it offers: "Engineering", "Art", "Medicine". Behind the sign, each stall has a leaflet with the details. You walk in with a question in mind: "I like building bridges." You compare your question with each sign. The Engineering sign matches best, Art matches a little, Medicine hardly. You go home with mostly the Engineering leaflet, plus a pinch of the Art one.

Attention in a language model works this way, for every word at once.

- The **query** is the question a word is asking.
- The **key** is the sign on each word's stall: what it offers.
- The **value** is the leaflet: the actual content it hands over.

A word compares its query with every key, decides how well each one matches, and takes a blend of the values, mostly from the best matches. In "The trophy did not fit in the suitcase because it was too big", the word "it" asks something like "which thing was too big?", the key of "trophy" matches best, and "it" collects mostly the content of "trophy".

?? In the careers fair picture, what is the "key"?
- The leaflet you take home.
- *The sign on each stall that says what it offers, which your question is matched against.
- Your own question.
- The door of the hall.
>> Keys are what queries are compared against; values are what actually gets passed on.

## 2
Every token starts as a vector of numbers ([[word-vectors]], [[embedding]]). Three learned [[matrix|matrices]], $W_Q$, $W_K$ and $W_V$, turn that one vector $x$ into three:

$$q = xW_Q, \qquad k = xW_K, \qquad v = xW_V$$

**What each does.**

- **Query $q$**: what this token is looking for in the other tokens.
- **Key $k$**: what this token makes available to be found by others.
- **Value $v$**: the information this token will contribute if it is chosen.

**How they combine.** For one token, take its query and measure how [[similarity|similar]] it is to every token's key (a dot product). Turn the scores into weights that sum to 1 with [[softmax]]. The output is the weighted blend of the values ([[attention]], [[soft-lookup]]):

$$\text{output} = \sum_j \text{weight}_j \; v_j$$

**Why three, not one?**

- **Asking and advertising differ.** A pronoun "it" looks for a noun; a noun advertises that it is a thing. If query and key were the same, the match would be symmetric: "it" would match "it" best.
- **Matching and carrying differ.** What makes a token easy to find is not always the content it should pass on. The key can be about role ("I am a subject noun") and the value about content.

**Where the three are used.** In self-attention all three come from the same tokens. In [[cross-attention]], queries come from one sequence (the text being written) and keys and values from another (the source text or an image).

**How to think about it.** Queries, keys and values turn attention into a soft database lookup. The key-matching part decides where to look; the value part decides what to bring back. This split is what later designs exploit to save memory: sharing keys and values across heads makes the [[kv-cache]] smaller ([[gqa]]).

?? Why is it useful for a token to have a separate key and query?
- It uses more memory.
- *What a token looks for and what it advertises are different, so the match need not be symmetric.
- It makes the model faster.
- Queries and keys are always identical.
>> A pronoun looks for a noun, but nouns do not look for pronouns, so the roles need separate views.

## 3
**A full calculation by hand.** Three tokens, each a vector of 2 numbers:

- $x_1 = (1, 0)$, $x_2 = (0, 1)$, $x_3 = (1, 1)$.

Matrices (chosen to keep the arithmetic easy):

- $W_Q$ is the identity, so $q = x$.
- $W_K$ swaps the two numbers, so $k = (x_2, x_1)$.
- $W_V$ doubles everything, so $v = 2x$.

**Keys and values.**

| Token | Query | Key | Value |
|---|---|---|---|
| 1 | (1, 0) | (0, 1) | (2, 0) |
| 2 | (0, 1) | (1, 0) | (0, 2) |
| 3 | (1, 1) | (1, 1) | (2, 2) |

**Attention for token 3** (no mask), query $q_3 = (1, 1)$:

1. **Scores** $q_3 \cdot k_j$: with key 1: $1 \times 0 + 1 \times 1 = 1$; key 2: $1$; key 3: $2$.
2. **Scale** by $\sqrt{d} = \sqrt 2 \approx 1.414$: $0.707,\ 0.707,\ 1.414$.
3. **Softmax**: $e^{0.707} \approx 2.03$, $e^{0.707} \approx 2.03$, $e^{1.414} \approx 4.11$. The sum is $8.17$. Weights: $0.248,\ 0.248,\ 0.503$.
4. **Blend of values**: $0.248 \times (2,0) + 0.248 \times (0,2) + 0.503 \times (2,2) \approx (0.50 + 1.01,\ 0.50 + 1.01) = (1.50,\ 1.50)$.

Token 3 matched itself best (score 2), so it takes half its output from its own value, and the other half evenly from tokens 1 and 2.

**Size of the matrices.** For vectors of $d = 4{,}096$ numbers, each of $W_Q$, $W_K$ and $W_V$ has $4{,}096^2 \approx 16.8$ million entries, so a layer's three projections hold about 50 million parameters, before the output matrix and the feed-forward network ([[parameters]], [[ffn]]).

?? In the example, why does token 3 give itself the biggest weight?
- It is the last token.
- *Its query matches its own key best (score 2 against 1 for the others).
- Tokens always attend to themselves most.
- Its value is the largest.
>> A larger dot product gives a larger softmax weight.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class SelfAttention(nn.Module):
    def __init__(self, d, causal=True):
        super().__init__()
        self.qkv = nn.Linear(d, 3 * d, bias=False)     # one matrix multiply makes all three
        self.out = nn.Linear(d, d, bias=False)
        self.causal = causal
    def forward(self, x):                              # x: (batch, tokens, d)
        q, k, v = self.qkv(x).chunk(3, dim=-1)
        y = F.scaled_dot_product_attention(q, k, v, is_causal=self.causal)
        return self.out(y)
```

Real models fuse the three projections into one large multiplication because it is faster on a GPU, then split the result. With several heads, each head gets a slice of the numbers ([[multi-head]]).

**Shapes and costs.** For $n$ tokens and width $d$: $Q, K, V$ are $n \times d$ each; the score matrix $QK^\top$ is $n \times n$ ([[big-o]]). Producing $Q$, $K$, $V$ costs about $3nd^2$ multiplications. The score matrix costs about $n^2 d$, and takes over as $n$ grows past $d$.

**What gets cached and shared.**

| Design | What changes | Effect |
|---|---|---|
| Standard multi-head | Every head has its own $Q$, $K$, $V$ | Most flexible; the largest [[kv-cache]] |
| Multi-query (Shazeer, 2019) | All heads share one $K$ and one $V$ | Much smaller cache; faster decoding; some quality loss |
| Grouped-query (Ainslie and colleagues, 2023) | Groups of heads share one $K$ and $V$ | Close to standard quality with most of the cache savings ([[gqa]]) |
| Latent attention (DeepSeek-AI, 2024) | Store a compressed low-rank form of $K$ and $V$ | Cache cut by a large factor |

**Practical notes.**

- Only $K$ and $V$ of earlier tokens are cached when writing; $Q$ is needed just for the newest token.
- With rotary position embeddings, positions are applied by rotating $Q$ and $K$ (not $V$) ([[positions]]).
- Debugging: check shapes at each step, confirm the mask, and plot attention weights for a short example to see what each head looks at ([[debugging-nets]]).
- Numerical care: scores are computed in higher precision or with a stable softmax, as large scores in 16-bit can overflow ([[floating-point]], [[flash-attention]]).

?? Why do real models compute Q, K and V with a single large matrix multiplication?
- Because they are the same matrix.
- *One big multiplication is faster on a GPU than three small ones, and the result is simply split.
- Because it removes the need for keys.
- Because it reduces the number of tokens.
>> The result is mathematically the same as three separate projections, with better hardware efficiency.

## 5
**Origins of the picture.** Memory networks (Sukhbaatar and colleagues, 2015) and key-value memory networks (Miller and colleagues, 2016) used separate keys for addressing and values for reading, the idea that Vaswani and colleagues (2017) carried into the transformer. Ramsauer and colleagues (2020) showed that the attention update has the same form as retrieval in a modern Hopfield network, a model of associative memory, linking the picture to an older theory ([[hopfield-attention]]).

**Reading them inside models.** Elhage and colleagues (2021) rewrote attention heads into two parts: a "QK circuit", made from the query and key matrices, which decides where a head looks, and an "OV circuit", from the value and output matrices, which decides what it copies and writes. This split made it possible to study heads as separate pieces of machinery, and led to the discovery of induction heads (Olsson and colleagues, 2022), which complete patterns by finding an earlier match ([[interpretability]]). Geva and colleagues (2021) argued that the feed-forward layers also work like key-value memories, with keys that detect patterns and values that add to the output.

**Cutting the cost.** Sharing or compressing keys and values (multi-query, grouped-query and latent attention) is now standard because the cache of keys and values dominates serving memory ([[kv-cache]]). Alternatives drop the key-value table for a fixed-size state, as in linear attention and state-space models, and trade away exact lookup ([[ssm]]).

**Debates.** Do queries and keys really need separate matrices? Only their product $W_Q W_K^\top$ matters for the scores, so some designs merge or factor it differently. And do attention weights explain a model's decisions? Studies caution that the weights alone can be misleading, since the values and later layers also shape the result.

Open: how to keep exact retrieval over very long contexts at low memory cost, what the keys and queries of large models represent, and whether better routing than softmax lookup exists.

?? What did Elhage and colleagues (2021) do with the query, key, value and output matrices?
- Removed them from the model.
- *Split an attention head into a QK part that decides where to look and an OV part that decides what to copy.
- Made them identical.
- Stored them in the cache.
>> Separating "where" from "what" made heads easier to analyse as circuits.

@@ multi-head
say: Multi-head attention runs several attention patterns side by side, each free to track a different kind of relationship, and then joins the results.
mixup: More heads does not mean more parameters or more computation by itself. The model's width is split among the heads, so eight heads of 64 numbers cost about the same as one head of 512. Also, heads are not assigned jobs by designers; each head's specialty, if it has one, is learned.
real: The original transformer base model (Vaswani and colleagues, 2017) used eight attention heads on vectors of 512 numbers, each head working with 64. The authors reported that a single head did worse than several, and that too many heads also reduced quality. Later work by Clark and colleagues (2019) found that some heads in BERT attend mostly to the next word, and others to the object of a verb, though many heads show no clear pattern.

## 1
Suppose you are reading a sentence and trying to understand it. At the same moment you may be asking several different things: "Who is doing the action?", "What word does this pronoun refer to?", "What came just before this word?", "Is there a negative earlier on?" One pair of eyes can only look at one place at a time, but imagine you had a team of readers, each assigned a different question. At the end, they put their notes together.

**Multi-head attention** gives a model such a team. Each reader is a **head**. All heads look at the same sentence at the same time, but each follows its own pattern: one may watch the previous word, another the subject, another a matching bracket. Their findings are joined into one richer picture, ready for the next layer.

Nobody tells the heads what to specialise in. They find useful jobs by themselves during training.

?? Why use several attention heads instead of one?
- To make the sentence longer.
- *Different heads can track different relationships at the same time, and their results are combined.
- Because each head must look at a different language.
- To avoid training.
>> A team of readers following different cues sees more than one reader does.

## 2
In a single [[attention]] layer with width $d$ (the length of each token's vector), **multi-head attention** with $h$ heads works like this:

1. **Split.** Make queries, keys and values as usual ([[qkv]]), then cut each into $h$ slices of size $d/h$. Each head gets its own slice.
2. **Attend.** Each head runs ordinary attention on its slice: its own weights over the tokens, its own blend of values.
3. **Join.** Put the $h$ outputs side by side to rebuild a vector of $d$ numbers.
4. **Mix.** Multiply by an output matrix $W_O$ so the heads' findings are combined.

**Cost.** Because each head works on $d/h$ numbers, the total work and the number of parameters are about the same as one big head. You get several patterns for the price of one.

**What heads learn.** Studies of trained models find heads that:

- attend to the previous token,
- link a pronoun to its noun,
- match brackets or quotation marks,
- copy a token seen earlier in the text (induction heads, [[interpretability]]),
- or do something that has no clear name.

Many heads can be removed with little loss, so some are redundant.

**Where it matters in practice.** The number and arrangement of heads set the size of the [[kv-cache]], since each head stores keys and values. That is why designs such as grouped-query attention make several query heads share one key-value head ([[gqa]]).

**How to think about it.** One attention head produces a single weighted average, which can only express one pattern per token. Several heads give a layer several patterns at once, and stacking layers lets later heads build on what earlier ones found.

?? Does using 8 heads of size 64 instead of 1 head of size 512 greatly increase the cost?
- Yes, it is eight times more expensive.
- *No, the total width is the same, so the cost and parameters are about the same.
- It makes the model eight times smaller.
- It removes the attention.
>> The width is divided among the heads, not multiplied.

## 3
**A tiny example by hand.** The sentence "The cat sat down" has four tokens. These attention weights are invented to illustrate two heads; real heads are learned and messier. Each row shows where one token looks (rows sum to 1, and each token may only look backwards).

*Head A, which tends to look at the previous token:*

| Token | The | cat | sat | down |
|---|---|---|---|---|
| The | 1.0 | 0 | 0 | 0 |
| cat | 0.9 | 0.1 | 0 | 0 |
| sat | 0 | 0.9 | 0.1 | 0 |
| down | 0 | 0 | 0.9 | 0.1 |

*Head B, which tends to look at the subject, "cat":*

| Token | The | cat | sat | down |
|---|---|---|---|---|
| The | 1.0 | 0 | 0 | 0 |
| cat | 0.2 | 0.8 | 0 | 0 |
| sat | 0.1 | 0.8 | 0.1 | 0 |
| down | 0.1 | 0.7 | 0.1 | 0.1 |

For the token "down": Head A gets mostly the content of "sat" (the action just before), while Head B gets mostly "cat" (who is doing it). Their results are joined, so the next layer receives both pieces: "the cat" and "sat".

**Counting parameters.** Width $d = 512$, $h = 8$ heads, so each head has size $d_k = 512/8 = 64$.

- One head's query matrix: $512 \times 64 = 32{,}768$ numbers.
- Eight heads: $8 \times 32{,}768 = 262{,}144 = 512 \times 512$.
- So $W_Q$, $W_K$, $W_V$ together have $3 \times 262{,}144 = 786{,}432$ numbers, plus $W_O$ with another $262{,}144$.

A single 512-wide head would have exactly the same count. The heads do not add parameters; they divide up the space.

**Scores per head.** With $n$ tokens, each head makes an $n \times n$ table. With 8 heads, 8 tables. For $n = 100$: $8 \times 10{,}000 = 80{,}000$ scores per layer, which is why long contexts get expensive.

?? With d = 512 and 8 heads, how many numbers does each head work with?
- 8
- 512
- *64
- 4,096
>> 512 divided by 8 is 64.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class MultiHeadAttention(nn.Module):
    def __init__(self, d, heads):
        super().__init__()
        assert d % heads == 0
        self.h, self.dk = heads, d // heads
        self.qkv = nn.Linear(d, 3 * d, bias=False)
        self.out = nn.Linear(d, d, bias=False)
    def forward(self, x):                                   # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = self.qkv(x).view(B, T, 3, self.h, self.dk).unbind(dim=2)
        q, k, v = (t.transpose(1, 2) for t in (q, k, v))    # (B, heads, T, dk)
        y = F.scaled_dot_product_attention(q, k, v, is_causal=True)
        y = y.transpose(1, 2).reshape(B, T, d)             # join the heads
        return self.out(y)
```

The reshape is the whole trick: heads are just an extra batch-like dimension, so all heads run in parallel on the GPU.

**Typical settings.**

| Model scale | Width $d$ | Heads | Head size |
|---|---|---|---|
| Original transformer (base) | 512 | 8 | 64 |
| BERT-base | 768 | 12 | 64 |
| GPT-2 small | 768 | 12 | 64 |
| Many large models | 4,096 to 8,192 | 32 to 64 | 128 |

Head size of 64 or 128 is common, which means larger models mostly add heads and layers rather than widening heads.

**Variants for cheaper serving.**

- **Multi-query attention**: one shared key-value head for all query heads.
- **Grouped-query attention**: each group of query heads shares one key-value head. A 64-head model with 8 key-value heads has an 8 times smaller cache ([[gqa]], [[kv-cache]]).

**Analysing heads.**

- Plot the weights of a head on a short prompt ([[saliency]]).
- Zero out (ablate) a head and see how loss changes. Michel, Levy and Neubig (2019) found that many heads could be removed at test time with little loss in some models.
- Be careful reading too much into plots; what a head moves depends on the values it carries as well.

**Failure modes.** Redundant heads wasting compute, heads that attend almost only to the first token (an "attention sink", which acts like an off switch), and heads that behave differently in 16-bit arithmetic.

?? Why can all heads be computed in parallel with one operation?
- Because there is only one head.
- *Heads are treated as an extra dimension of the tensor, so one batched operation covers them all.
- Because they share the same weights.
- Because the GPU computes them one by one.
>> Reshaping puts the head index alongside the batch index, so the GPU handles them together.

## 5
**The idea.** Vaswani and colleagues (2017) introduced multi-head attention and reported that it beat single-head attention at the same total width, with too many heads hurting slightly. They suggested that heads let the model attend to information from different representation subspaces at once.

**Specialisation and redundancy.** Voita and colleagues (2019) studied translation models and found that a small number of heads did most of the work, with roles such as attending to the previous or next word, or to rare tokens, and that the rest could be pruned with little loss. Michel, Levy and Neubig (2019) reached a related finding for BERT and translation. Clark and colleagues (2019) described heads in BERT linked to syntax, such as verb objects. In GPT-2 small, Wang and colleagues (2022) traced a circuit of 26 heads, in several classes, that completes sentences such as "When Mary and John went to the store, John gave a drink to" with "Mary" (indirect-object identification).

**Heads with clear jobs.** Olsson and colleagues (2022) described induction heads that find an earlier occurrence of the current token and copy what followed it, and tied their formation to a sudden improvement in in-context learning during training ([[in-context]]). Wu and colleagues (2024) found "retrieval heads", a small set that copy needed facts from long contexts, whose removal makes models fail at retrieving them.

**Economy.** Multi-query (Shazeer, 2019) and grouped-query attention (Ainslie and colleagues, 2023) reduce the key-value heads to cut cache, and many recent models use them. Mixtures of attention heads and sparse head selection are also being studied.

**Debates.** If many heads are redundant, why does training produce them? One view: redundancy helps training and later pruning. And are neat head descriptions real mechanisms or stories we tell? Interpretability work tests them by editing and ablation ([[interpretability]], [[probing]]).

Open: how to find which heads do which jobs automatically, how heads cooperate across layers, and whether the head structure is the best way to split attention.

?? What did Olsson and colleagues (2022) identify?
- Heads that translate languages.
- *Induction heads, which find an earlier occurrence of the current token and copy what followed it, linked to in-context learning.
- Heads that never attend to anything.
- A way to remove all heads.
>> Induction heads give a concrete mechanism for learning patterns from the prompt.

@@ causal-mask
say: When a model is trained to predict the next word, a mask hides the later words from each position, so every token can look only at the words before it.
mixup: The mask is not about forgetting or secrecy at writing time. It exists for training: the model reads a whole passage at once, and without the mask each position could simply look at the answer, the very next word, and learn nothing. At writing time the future does not exist yet, so the mask just keeps training and use consistent.
real: The decoder of the original transformer (Vaswani and colleagues, 2017) used masked self-attention: the authors describe changing the attention so that the prediction for position i can depend only on known outputs at positions before i, by setting the blocked scores to minus infinity before the softmax. The same trick, usually called the causal or look-ahead mask, is used in GPT-style models and in nearly every large language model since.

## 1
Imagine a reading test. The teacher gives you a story, but covers the page with a card. She slides the card down one line at a time. At each step you must guess the next word using only what is uncovered above the card. If the card were not there, you could just read the answer, and the exercise would teach you nothing.

A language model is trained on exactly this game, but to save time it practises on a whole passage at once: all positions in parallel, each with its own card. The **causal mask** is the set of cards. For position 5, it hides positions 6, 7, 8 and onwards. For position 6, it hides 7 onwards. Every position sees only its own past.

The result is a model that can really predict, and that can later be used to write one word at a time, because it never learned to rely on words that would not exist.

?? What would go wrong in training without the causal mask?
- Training would be slower.
- *Each position could read the next word directly, so the model would copy the answer instead of learning to predict.
- The model would forget everything.
- The text would be translated.
>> Without the mask, the target word is visible, and the task becomes trivial.

## 2
**Where it appears.** Inside [[attention]], each token's output is a weighted blend of other tokens' values. The scores that decide the weights form a table: row $i$ holds the scores of token $i$ against every token $j$.

**The mask.** For next-word prediction ([[next-token]]), token $i$ must not use tokens $j > i$. So before the [[softmax]], the scores for all $j > i$ are set to minus infinity. After the softmax they become exactly 0, and the remaining weights still add up to 1. The mask's shape is a **lower-triangular** matrix: the lower triangle is allowed, the upper triangle blocked.

**Why this makes training efficient.** A passage of $n$ tokens gives $n$ separate next-word predictions, and with the mask all of them are computed in one parallel pass ([[language-model]], [[transformer]]). Without it, you would have to feed $n$ separate shortened passages.

**Writing time.** When generating, the future tokens do not exist, so the mask is automatic, and earlier tokens' keys and values can be saved and reused ([[kv-cache]]).

**Other masks.**

- **No mask** (bidirectional): used by models that read to understand, such as BERT ([[model-families]], [[masked-lm]]).
- **Prefix mask**: tokens in the prompt see each other fully, while the answer tokens see the prompt and their own past.
- **Cross-attention**: the decoder sees the whole encoder output, but its own writing is masked ([[cross-attention]], [[seq2seq]]).
- **Document mask**: stops tokens seeing other documents packed into the same row ([[packing]]).
- **Sliding window**: only the last few thousand tokens are visible.

**How to think about it.** The mask is what makes a transformer a *predictor* of the next word and not a mere reader. It turns one sentence into many training examples at no extra cost, and the price is that each token sees less than a bidirectional reader would.

?? What shape does the causal mask have?
- A circle.
- *Lower-triangular: each position may look at itself and earlier positions only.
- A single column.
- Fully filled with ones.
>> Row i allows columns 1 to i, which is a lower triangle.

## 3
**A masked softmax by hand.** Four tokens. Token 2's raw scores against tokens 1 to 4 are $[1.0,\ 2.0,\ 0.5,\ 3.0]$.

*Without the mask:*
$e^{1.0} = 2.72$, $e^{2.0} = 7.39$, $e^{0.5} = 1.65$, $e^{3.0} = 20.09$. Sum $= 31.84$.
Weights: $[0.085,\ 0.232,\ 0.052,\ 0.631]$.

Token 2 would put **63%** of its attention on token 4, a word from the future. In training, that word could be the answer.

*With the mask:* tokens 3 and 4 are blocked, so their scores become $-\infty$ and $e^{-\infty} = 0$. Left: $e^{1.0} = 2.72$ and $e^{2.0} = 7.39$, sum $10.11$.
Weights: $[0.269,\ 0.731,\ 0,\ 0]$.

Now token 2 divides its attention between itself (73%) and token 1 (27%), exactly what it could know.

**The whole table for four tokens** (1 means allowed):

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 0 |
| 2 | 1 | 1 | 0 | 0 |
| 3 | 1 | 1 | 1 | 0 |
| 4 | 1 | 1 | 1 | 1 |

**Many training examples from one passage.** For the 4-token passage "the cat sat down", the model learns three predictions at once from the positions that have a next word: after "the" predict "cat"; after "the cat" predict "sat"; after "the cat sat" predict "down". With a passage of 2,048 tokens, that is 2,047 training signals in one pass.

?? In the masked example, why do the weights for tokens 3 and 4 become exactly 0?
- Because they are deleted from the text.
- *Their scores were set to minus infinity, and e to the power of minus infinity is 0.
- Because they are smaller than 1.
- Because softmax removes the largest values.
>> Minus infinity before softmax gives zero weight after it.

## 4
```python
import torch, torch.nn.functional as F

def masked_attention(q, k, v):                         # shapes: (B, heads, T, d)
    T = q.size(-2)
    scores = q @ k.transpose(-2, -1) / q.size(-1) ** 0.5
    mask = torch.tril(torch.ones(T, T, dtype=torch.bool, device=q.device))
    scores = scores.masked_fill(~mask, float("-inf"))   # block the future
    return F.softmax(scores, dim=-1) @ v

# In practice, let the fused kernel do it (faster, never builds the full table):
# out = F.scaled_dot_product_attention(q, k, v, is_causal=True)
```

**Practical points.**

- **Use the fused path.** `is_causal=True` lets FlashAttention-style kernels skip the blocked half of the table, saving about half the work ([[flash-attention]]).
- **Use a large negative number**, or `-inf`, but never a row that is fully blocked: softmax of all minus infinity gives not-a-number. Padding masks combined with causal masks are the usual source of this bug.
- **Combine masks** with a logical AND: causal, padding and document masks ([[packing]]).
- **Positions**: models can infer position from the mask alone, since token $i$ can see exactly $i$ tokens; some models therefore need no position embeddings at all (Haviv and colleagues, 2022; Kazemnejad and colleagues, 2023) ([[positions]]).
- **Sliding windows** (as in Mistral 7B, 2023) combine the causal mask with a limit on how far back to look, bounding memory.

**Debugging checks.**

| Symptom | Likely cause |
|---|---|
| Training loss falls to near zero very quickly | The mask is missing or off by one: the model can see the answer |
| Great training loss but nonsense when writing | Same cause: the model learned to peek |
| NaN values | A row fully masked, or float16 overflow |
| Different results with and without the cache | Mask applied inconsistently during incremental decoding |

A good unit test: change a future token in the input and check that the outputs at earlier positions do not change at all.

**Trade-off.** Causal models see only one direction, so for tasks needing understanding of a whole text, such as embeddings, bidirectional models are cheaper, though large causal models cope well ([[embedding-models]]).

?? What simple test checks that a causal mask is working?
- Make the text longer.
- *Change a later token and confirm the outputs at earlier positions do not change.
- Count the parameters.
- Turn off the optimiser.
>> If earlier outputs change when only the future changes, information is leaking backwards.

## 5
**Origin.** Masked self-attention in the decoder was part of the original transformer (Vaswani and colleagues, 2017). The GPT line (Radford and colleagues, 2018 and after) used a stack of masked blocks alone, which became the standard design for language models ([[language-model]]).

**Does the mask limit models?** A famous symptom is the "reversal curse": Berglund and colleagues (2023) found that a model trained on statements of the form "A is B" often fails to answer questions in the form "B is A", which suggests learning is tied to the direction of the text. Whether that comes from the mask, from the next-word objective or from the data is debated. Researchers have also tried training with bidirectional masks and fill-in-the-middle objectives, and converting a causal model into a good encoder by switching on bidirectional attention with a little extra training, as LLM2Vec (BehnamGhader and colleagues, 2024) did for embeddings ([[model-families]]).

**Position without positions.** Haviv and colleagues (2022) and Kazemnejad and colleagues (2023) showed that causal transformers can work without explicit position information, since the mask carries order, though length generalisation behaves differently.

**Beyond left-to-right.** Diffusion-style language models predict masked tokens in any order and refine whole passages in parallel, removing the fixed direction (Nie and colleagues, 2025, LLaDA; Google announced a text diffusion model in 2025) ([[diffusion]]). Others predict several future tokens at once from the same prefix (Gloeckle and colleagues, 2024).

**Efficiency.** Half the score table is wasted if computed and then masked, so kernels skip it; long-context systems add sliding windows, sinks and sparse patterns ([[long-context]]).

Open: whether left-to-right is the best order for generating text, why some knowledge is stored in one direction only, and how to give models the benefits of two-way reading without losing cheap parallel training.

?? What does the "reversal curse" (Berglund and colleagues, 2023) refer to?
- Models writing text backwards by accident.
- *A model trained on "A is B" often cannot answer in the reverse direction, "B is A".
- Models forgetting their training data.
- Attention weights becoming negative.
>> Learning seems tied to the direction of the text it was trained on.
