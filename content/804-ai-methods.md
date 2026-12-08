@@ text-metrics
say: Overlap scores such as BLEU and ROUGE mark a generated text by how much it shares with a reference written by a person; they are cheap and repeatable but blunt, so model graders and human review now sit beside them.
mixup: A high BLEU or ROUGE score does not mean the text is good, only that it shares words with the reference. A correct answer worded differently can score badly, and perplexity is a different thing altogether: it measures how well a model predicts text, not how a finished output compares with a reference.
real: BLEU was proposed in 2002 by Papineni, Roukos, Ward and Zhu at IBM so that machine-translation researchers could test a change in minutes instead of waiting weeks or months for human judges. It became the standard number in translation papers for well over a decade, and later studies, such as Callison-Burch and colleagues (2006), showed that it can disagree with human judgement, especially when comparing very different kinds of system.

## 1
Imagine marking a pupil's essay when you have a model answer in front of you. The quick way is to count how many of the model answer's words and short phrases turn up in the pupil's version. If lots do, give a high mark.

It is fast, and you could do it all day without getting tired. But you can see the trouble. A pupil who says "the film was dreadful" may be marked down against a model answer that says "the movie was awful", though they mean the same. And a pupil who copies the model answer word for word gets full marks without understanding anything.

That is how computers have long given marks to translations and summaries. A person writes a **reference** answer, the computer counts the overlap with it, and a number comes out. The best known of these scores are called **BLEU** (mostly for translation) and **ROUGE** (mostly for summaries).

?? What does a score like BLEU or ROUGE actually measure?
- How true the text is.
- *How much of the wording the generated text shares with a reference text.
- How fast the model wrote it.
- How many people liked it.
>> It counts overlapping words and phrases, which is only a rough stand-in for quality.

## 2
**Text generation metrics** give a number to a piece of generated text. The classic ones need one or more human-written **references** and measure overlap with them.

How do you give a mark to a translation or a summary written by a computer? You have three broad choices.

- **Overlap scores.** Count shared words or word sequences (n-grams, see [[n-grams]]). BLEU is built around *precision*: of the words the machine wrote, how many appear in the reference? ROUGE is built around *recall*: of the words in the reference, how many did the machine's text cover? Others in this family are METEOR (which also credits stems and synonyms) and chrF (which counts overlapping characters, helpful for languages with long, joined-up words).
- **Embedding scores.** BERTScore matches words by the meaning of their vectors instead of their spelling, so "movie" and "film" count as close ([[embedding-models]]).
- **Judges.** People rate the text, or a strong model does ([[llm-judge]]).

**Where you meet them.** Papers on translation and summarisation ([[nlp-tasks]]) still report BLEU or ROUGE next to human and model judgements, and so do some model leaderboards ([[benchmarks]]).

**What they are not.** They are not a measure of truth: a smooth summary that invents a fact can score well ([[hallucination]]). And they are not [[perplexity]], which asks how surprised a model is by text; BLEU and ROUGE compare a finished output with a reference.

**How to think about it.** Every automatic score is a cheap stand-in for a person's judgement. The skill is knowing what each stand-in misses. Overlap scores are one kind of measurement inside a wider evaluation ([[evals]]), useful for spotting that a change made things worse, much less useful for deciding which of two good systems is better.

?? Why can a correct translation get a low BLEU score?
- Because BLEU only works on short sentences.
- *It may use different words from the reference, and BLEU only rewards matching words.
- Because BLEU marks grammar, which it got wrong.
- Because BLEU needs a human to read it.
>> Overlap scores see spelling, not meaning, so a good paraphrase can look like a bad answer.

## 3
**BLEU by hand.** Reference: "the cat is on the mat" (6 words). Machine text: "the cat sat on the mat" (6 words).

Count **n-grams** (runs of n words) in the machine text that also appear in the reference:

| n | Machine n-grams | In reference | Precision |
|---|---|---|---|
| 1 | the, cat, sat, on, the, mat | the, cat, on, the, mat | 5/6 |
| 2 | the cat, cat sat, sat on, on the, the mat | the cat, on the, the mat | 3/5 |
| 3 | the cat sat, cat sat on, sat on the, on the mat | on the mat | 1/4 |
| 4 | the cat sat on, cat sat on the, sat on the mat | none | 0/3 |

BLEU takes the geometric mean of these precisions, so the full four-gram version is zero here, because one precision is zero. That is why real toolkits smooth short texts and why BLEU is meant for whole test sets rather than single sentences. Using only n up to 2: $\sqrt{(5/6)\times(3/5)} = \sqrt{0.5} \approx 0.71$.

**Clipping.** A machine text "the the the the the the" has 6 "the" words, and the reference contains "the" only twice. Each word may be credited at most as often as it occurs in the reference, so the unigram precision is 2/6, not 6/6.

**Brevity penalty.** Short texts would otherwise win on precision. If the machine text is $c$ words and the reference $r$ words, with $c < r$, multiply by $e^{1 - r/c}$. For "cat on the mat" ($c = 4$, $r = 6$): $e^{1-1.5} \approx 0.61$.

**ROUGE-1 by hand.** Same reference, machine summary "cat on the mat". Shared words: cat, on, the, mat, so 4.

- Precision: 4/4 = 1.0
- Recall: 4/6 ≈ 0.67
- F1: $2 \times 1.0 \times 0.67 / (1.0 + 0.67) = 0.8$

**ROUGE-L** uses the longest common subsequence of words, in order but not necessarily next to each other, so it rewards keeping the order.

?? A machine text repeats "the" six times, and the reference contains "the" twice. What is the clipped unigram precision?
- 6/6
- *2/6
- 1/6
- 0
>> Each word is credited at most as often as it appears in the reference, so only 2 of the 6 count.

## 4
```python
import sacrebleu
from rouge_score import rouge_scorer
from bert_score import score as bertscore

hyps = ["the cat sat on the mat"]
ref_sets = [ ["the cat is on the mat"] ]         # one list of references per reference set
bleu = sacrebleu.corpus_bleu(hyps, ref_sets)
print(bleu.score)                                  # 0 to 100 scale
print(sacrebleu.BLEU().get_signature())            # the settings, to quote with the score

scorer = rouge_scorer.RougeScorer(["rouge1", "rougeL"], use_stemmer=True)
s = scorer.score("the cat is on the mat", "the cat sat on the mat")   # (target, prediction)
print(s["rouge1"].precision, s["rouge1"].recall, s["rouge1"].fmeasure)

P, R, F1 = bertscore(hyps, ref_sets[0], lang="en")    # downloads a pretrained model
```

**Which tool, which job.**

| Metric | Idea | Typical use | Weak spot |
|---|---|---|---|
| BLEU | n-gram precision with brevity penalty | Machine translation | Blind to meaning and word order beyond n-grams |
| ROUGE-1/2/L | n-gram or subsequence recall | Summarisation | Rewards copying; ignores facts |
| METEOR | Matches stems and synonyms | Translation | Needs language resources |
| chrF | Character n-gram F-score | Translation, rich morphology | Still surface overlap |
| BERTScore | Embedding similarity of tokens | Paraphrase-tolerant checks | Depends on the encoder; scores bunch together |
| COMET and similar | Trained to predict human ratings | Translation quality | Needs training data; opaque |

**Practical habits.**

- **Report the settings.** BLEU changes with tokenisation, casing and smoothing. Post (2018) argued for sacreBLEU precisely so that scores can be compared; always quote its signature string.
- **Use several references** where you can: more phrasings, fairer marks.
- **Score whole test sets**, with a confidence interval from bootstrap resampling ([[bootstrap]]), not single sentences.
- **Check against people.** Take a sample, have people rate it, and see whether the metric ranks the systems the same way ([[human-in-loop]], [[rubrics]]).
- **Beware of optimising the number.** Tune a system hard against BLEU and it learns to please BLEU ([[goodharts-law]]).

**Failure modes.** Hallucinated text that uses plausible words; fluent answers worded unlike the reference; scores that do not move when a single critical word flips the meaning ("the drug is safe" against "the drug is not safe" share most words).

?? Why is it good practice to report the sacreBLEU signature along with a BLEU score?
- It makes the score higher.
- *BLEU changes with tokenisation, casing and smoothing, so scores are only comparable if the settings match.
- It proves the translation is correct.
- It is required by law.
>> Different settings give different numbers for the same output, so the settings are part of the result.

## 5
**Where overlap scores stand.** Papineni and colleagues (2002) showed that BLEU tracked human judgement across a handful of systems. Callison-Burch, Osborne and Koehn (2006) found cases where higher BLEU did not mean better translations, especially between systems of different kinds. Mathur, Baldwin and Cohn (2020), in "Tangled up in BLEU", showed that the usual way of checking a metric against human judgement is very sensitive to a few outlier systems, and argued that small score differences should be read with care.

**Summaries.** Fabbri and colleagues (2021) in SummEval re-scored many summarisation systems and compared metrics with expert ratings of coherence, consistency, fluency and relevance. Overlap metrics correlated only weakly with several of these, particularly whether the summary stays faithful to the source ([[faithfulness]]).

**Learned metrics.** BERTScore (Zhang and colleagues, 2020) compares contextual embeddings. COMET (Rei and colleagues, 2020) trains a model on human quality ratings of translations and often agrees with people better than overlap does. These are better, but they inherit the quirks of what they were trained on.

**Models as graders.** Liu and colleagues (2023, G-Eval) prompted a strong language model with scoring criteria and found closer agreement with human ratings than earlier metrics on summarisation. Zheng and colleagues (2023) studied models as judges of chat answers and found they often agree with people, but show position bias (favouring the first answer), a liking for longer answers, and some preference for their own style ([[llm-judge]], [[sycophancy]]).

**Where it is heading.** Evaluation of open-ended output is moving to rubrics scored by models, calibrated against small sets of human labels, with overlap scores kept as a cheap smoke test ([[golden-sets]]).

Open: how to measure factual accuracy and usefulness automatically, how to stop models from favouring answers that look like their own, and how to evaluate text in languages with few human references.

?? What did the SummEval study find about overlap metrics for summaries?
- They matched expert judgement perfectly.
- *They correlated only weakly with expert ratings on several qualities, such as faithfulness to the source.
- They were better than people.
- They only work for translation.
>> Overlap is a poor proxy for whether a summary stays true to its source.

@@ neural-3d
say: A neural radiance field or a Gaussian splatting model learns a 3D scene from a set of photographs, so it can draw the scene from angles no camera ever took.
mixup: A NeRF is not a 3D model made of triangles, and it is not a photo collage. It is a learned function that answers "what colour and how solid is each point in space, as seen from this direction?", and every new image is drawn by asking that question along each pixel's ray. Gaussian splatting is a faster cousin that stores the scene as millions of soft blobs instead of a network.
real: In 2020 Ben Mildenhall and colleagues, at the University of California Berkeley, Google Research and the University of California San Diego, introduced NeRF at the European Conference on Computer Vision. Given photographs of a scene with known camera positions, a small network trained for that one scene could produce convincing new views, including shiny surfaces and thin structures. In 2023 Bernhard Kerbl and colleagues at Inria presented 3D Gaussian splatting, which matched the quality of the best NeRF-style methods while drawing new views in real time, at 30 frames a second or more at full-HD resolution.

## 1
Walk round a statue and take thirty photos. Now someone asks, "What would it look like from just there, between two of your photos?"

You could answer, because your brain has built a picture of the statue's shape. You know the nose sticks out, and that the shiny part catches the light from the left. Nobody gave you a 3D model. You worked it out from the photos.

A computer can do that too. Methods called **neural radiance fields** (NeRF) and **Gaussian splatting** take a pile of ordinary photos of a room, a statue or a street, and learn a 3D version of it: where there is something solid, what colour it is, how it shines. Then they can draw it from any angle, even one where no camera stood. That is how a few photos of a room become a scene you can walk around in. The trick is called **novel view synthesis**: making a new view.

?? What does a method like NeRF learn from the photographs?
- A list of all the words in the room.
- *Where there is something in the scene and what colour it looks from each direction, so it can draw new views.
- A video of the room.
- Only the average colour of each photo.
>> It builds a 3D description of the scene that can be drawn from angles no camera used.

## 2
A **neural radiance field** is a small [[network]] that stores a whole scene. Give it a point in space and a viewing direction. It tells you two things: how dense (solid) the scene is at that point, and what colour light comes out of that point towards you.

To make a picture, you imagine a ray from the camera through each pixel, ask the network about many points along that ray, and blend the answers, with nearer solid points hiding farther ones. This blending is called **volume rendering**. The picture is then compared with the real photo taken from that spot, and the network is adjusted to shrink the difference. Do that over all the photos and the network becomes a stored scene ([[gradient-descent]]).

**Gaussian splatting** stores the scene differently: as a cloud of millions of soft, coloured, see-through blobs (3D Gaussians, see [[gaussian]]), each with a position, size, orientation, opacity and colour. To draw a view, the blobs are flattened onto the screen and blended from back to front. That is much quicker than asking a network about thousands of points per pixel, which is why it can run in real time.

**What you need to start.** Ordinary photos ([[images]]) of the scene from many angles, plus where each camera was. A standard software step called structure from motion works out the camera positions from the photos themselves.

**Where you meet them.** Phone apps and film studios turn sets of photos or video into 3D scenes. Maps, shops and estate agents show places you can look around, and robot and self-driving research uses them to build simulators ([[digital-twins]]).

**What they are not.** They do not make new things up the way an image generator does ([[diffusion]]). They reconstruct what the photos saw. Parts no photo saw can look wrong.

**How to think about it.** The classic task in computer graphics is: given a 3D scene, draw a picture. NeRF runs it backwards: given pictures, find a scene that would draw them. Because drawing is made of smooth, differentiable steps, [[backprop|backpropagation]] can tune the scene directly.

?? Why does a NeRF need photos from many different angles?
- To make the file bigger.
- *Each angle constrains where things are in 3D; with too few, many different scenes would fit the photos equally well.
- Because the network can only see one pixel at a time.
- To add sound.
>> Without views from many angles, the 3D shape is not pinned down.

## 3
**Drawing one pixel, by hand.** Shoot a ray through a pixel and sample three points along it, one unit apart. Suppose the network says:

| Sample | Density σ | Colour (grey, 0 to 1) |
|---|---|---|
| 1 | 0 | 0.2 |
| 2 | 2 | 0.8 |
| 3 | 5 | 0.1 |

For each sample, the chance that the ray is stopped there is $\alpha_i = 1 - e^{-\sigma_i \delta_i}$, where $\delta_i = 1$ is the gap between samples. The share of light that has survived to reach sample $i$ is $T_i = \prod_{j<i} e^{-\sigma_j \delta_j}$.

- Sample 1: $\alpha_1 = 1 - e^0 = 0$. Weight $T_1\alpha_1 = 0$. (Empty air.)
- Sample 2: $T_2 = e^0 = 1$, $\alpha_2 = 1 - e^{-2} \approx 0.865$. Weight $\approx 0.865$.
- Sample 3: $T_3 = e^{-2} \approx 0.135$, $\alpha_3 = 1 - e^{-5} \approx 0.993$. Weight $\approx 0.135 \times 0.993 \approx 0.134$.

The pixel colour is the weighted sum: $0 \times 0.2 + 0.865 \times 0.8 + 0.134 \times 0.1 \approx 0.705$.

Sample 3 is very dense, but it is hidden behind sample 2, so it barely contributes. That is occlusion, falling out of the sum.

**The training loss.** The error is the squared difference between the rendered pixel (0.705) and the real pixel in the photo. If the real pixel was 0.80, the squared error is $(0.80 - 0.705)^2 \approx 0.009$. Training nudges the network to shrink this, summed over many pixels from many photos.

**Coordinates need dressing up.** A plain network is bad at fine detail. NeRF feeds in sines and cosines of the coordinates at several frequencies (positional encoding). With 10 frequencies on a 3D position: $3 + 3 \times 2 \times 10 = 63$ numbers go in instead of 3 ([[fourier]]).

**A Gaussian's budget.** Each blob in splatting stores 3 numbers for position, 3 for size, 4 for rotation, 1 for opacity and, in the usual set-up, 48 for view-dependent colour: 59 numbers. A million blobs is 59 million numbers, about 236 MB at 4 bytes each.

?? In the worked example, why does the dense third sample add so little to the pixel colour?
- Its colour was too dark.
- *Most light was already stopped by the solid second sample in front of it.
- Because density is ignored in the sum.
- Because the ray ended before reaching it.
>> The share of light reaching sample 3 is only about 0.135, so its weight is small.

## 4
```python
import torch, torch.nn as nn

def encode(x, L=10):                                    # positional encoding
    freqs = 2.0 ** torch.arange(L) * torch.pi
    return torch.cat([x] + [f(x * w) for w in freqs for f in (torch.sin, torch.cos)], -1)

class TinyNeRF(nn.Module):
    def __init__(self, width=256):
        super().__init__()
        self.body = nn.Sequential(nn.Linear(63, width), nn.ReLU(),
                                  nn.Linear(width, width), nn.ReLU())
        self.sigma = nn.Linear(width, 1)                # density: position only
        self.rgb = nn.Linear(width, 3)                  # colour (direction omitted for brevity)
    def forward(self, xyz):
        h = self.body(encode(xyz))
        return torch.relu(self.sigma(h)).squeeze(-1), torch.sigmoid(self.rgb(h))

def render(sigma, rgb, delta):                          # sigma: (rays, samples)
    alpha = 1 - torch.exp(-sigma * delta)
    T = torch.cumprod(torch.cat([torch.ones_like(alpha[:, :1]), 1 - alpha + 1e-10], -1), -1)[:, :-1]
    w = alpha * T                                       # weights along each ray
    return (w[..., None] * rgb).sum(1)                  # pixel colours

# loss = ((render(...) - true_pixels) ** 2).mean(); loss.backward(); optimiser.step()
```

The real NeRF network is eight layers of 256 units, takes the viewing direction late in the network (so colour can change with angle, as on shiny surfaces), and samples each ray in two passes: a coarse pass, then more samples where the first pass found something.

**Practical pipeline.**

1. Take 50 to 200 overlapping photos, with steady exposure and little motion.
2. Estimate camera poses with structure-from-motion software such as COLMAP.
3. Train: original NeRF takes hours to days per scene; later methods take minutes.
4. Render new views, or export a mesh or point cloud.

| Method | Scene stored as | Training time | Drawing speed |
|---|---|---|---|
| Original NeRF (2020) | One large network | Hours to days | Seconds per image |
| Instant-NGP (2022) | Small network plus a hash table of learned features | Seconds to minutes | Fast, near real time |
| 3D Gaussian splatting (2023) | Millions of Gaussians | Minutes to under an hour | Real time |

**Tools.** Nerfstudio collects many NeRF and splatting methods behind one interface. The original Gaussian splatting code is open, and tools such as gsplat provide fast splatting kernels ([[gpu]], [[cuda]]).

**Failure modes and how to debug them.**

- **Floaters**: fuzzy blobs hanging in mid-air, from too few views or wrong camera poses. Check the poses first.
- **Blur**: usually motion blur in the photos or poor focus.
- **Reflections and glass**: the geometry may be wrong even when the views look right.
- **Unseen regions**: whatever no photo saw is guessed.
- **Splat-specific**: millions of blobs mean large files and large memory, and the blobs do not always form a clean surface for physics or editing.

?? Why do real NeRF systems encode coordinates with sines and cosines of several frequencies?
- To shrink the network.
- *A plain network struggles to represent fine detail; the encoding makes sharp changes easy to learn.
- To hide the scene.
- To make training use fewer photos.
>> Feeding in high-frequency functions of position lets a small network fit fine texture and edges.

## 5
**Origins.** Mildenhall and colleagues (2020) introduced NeRF, building on earlier work on learned 3D shape representations and on classical volume rendering. Müller and colleagues (2022) showed that a multiresolution hash table of learned features lets a very small network train in seconds to minutes (Instant-NGP). Barron and colleagues (2021 to 2023) tackled aliasing and unbounded scenes in the Mip-NeRF series. Kerbl, Kopanas, Leimkühler and Drettakis (2023) showed that explicit Gaussians with a fast tile-based renderer could match this quality at real-time speed.

**Moving and edited scenes.** Early work such as D-NeRF (Pumarola and colleagues, 2021) and Nerfies (Park and colleagues, 2021) handled scenes that move. Many groups have since extended Gaussian splatting to moving scenes (often called 4D) and to editing, for example removing an object or changing its appearance.

**From few photos, and from text.** Methods such as pixelNeRF (Yu and colleagues, 2021) and later feed-forward models predict a scene from one or a few images, with no per-scene training. DreamFusion (Poole and colleagues, 2022) used a pretrained text-to-image diffusion model as a critic to optimise a NeRF from a text prompt alone ([[text-to-image]], [[diffusion]]).

**Trade-offs under debate.** Neural fields are compact and smooth but slow to train and hard to edit; splats are fast and editable-ish but heavy and not clean surfaces. Hybrids are common. Another debate is how to link these scenes to physics, robotics and simulation, where you need solid, measurable geometry ([[world-models]]).

Open: reliable reconstruction from very few or messy photos, handling moving and reflective things, scenes at city scale, and getting trustworthy geometry, not just good-looking pictures.

?? What did the 2023 Gaussian splatting paper add compared with the original NeRF?
- The ability to create scenes from text alone.
- *Comparable quality, with much faster training and real-time drawing, by storing the scene as explicit Gaussians.
- A way to avoid using photographs.
- A smaller network that needs no GPU.
>> Replacing the network with millions of explicit blobs and a fast renderer made real-time viewing possible.

@@ neuromorphic
say: Neuromorphic chips and spiking networks copy the brain's way of working, with neurons that send brief spikes and keep their memory beside their computing, aiming to use far less energy than GPUs.
mixup: Neuromorphic does not mean "a chip that thinks like a person", and it is not just a normal neural network on a special chip. The difference is in the arithmetic: spiking neurons send events over time and do nothing in between, while an ordinary network multiplies big blocks of numbers on every step. The energy savings are real in some tasks, and unproven in many others.
real: In 2014 an IBM team led by Paul Merolla reported TrueNorth in the journal Science: a chip with about one million digital neurons and 256 million connections, spread over 4,096 small cores, which ran a real-time video object-detection task at 30 frames a second on about 63 milliwatts, far below the power of a typical processor. In 2018 Intel's Mike Davies and colleagues described Loihi, a research chip with 128 cores, about 130,000 neurons and 130 million connections, which can also learn on the chip.

## 1
Your brain runs on about as much power as a dim light bulb, around twenty watts. It does this while you read, balance, recognise faces and remember a song. A large computer chip used for AI can use hundreds of watts, and a whole AI data centre uses as much electricity as a town.

Could a computer chip work more like a brain and use far less power? That is the idea behind **neuromorphic computing**, which means "shaped like a nerve cell".

Two things are different in a brain. First, nerve cells talk with short, sudden pulses called **spikes**, and most of the time they stay quiet. A quiet cell uses very little energy. Second, there is no big separate memory far away: each connection stores its own strength right where the signal passes.

Neuromorphic chips copy both habits. Spend energy only when something happens, and keep memory next to the computing. The networks they run are called **spiking neural networks**, or SNNs.

?? Why might a chip built like a brain use less energy?
- Because it is smaller than other chips.
- *Its neurons only send a pulse when something happens, and stay quiet the rest of the time.
- Because it never stores anything.
- Because it runs more slowly than a clock.
>> Doing nothing costs almost nothing, so a quiet network spends energy only on the events that matter.

## 2
A **spiking neural network** is made of neurons that behave a little like real nerve cells ([[action-potential]], [[neuron]]). Each neuron collects incoming signals over time. Its stored charge, the **membrane potential**, leaks away slowly. If the charge reaches a threshold, the neuron fires a spike to its neighbours and resets. Everything is about *when* spikes happen, not just how big a number is.

A **neuromorphic chip** is hardware designed to run such networks efficiently. Instead of a few big processors working through large blocks of numbers and fetching memory from afar, it has many small cores, each holding some neurons and their connection strengths, passing spikes to each other as small messages. It is a special kind of AI chip ([[ai-chips]]).

**Why it matters.** Modern AI uses a great deal of electricity ([[power-efficiency]], [[energy]]). The brain does hard tasks on a tiny budget ([[brain-energy]]). If a chip could copy the knack, devices such as sensors, hearing aids, drones and robots could run smart software on a small battery ([[edge]]).

**Where you meet it.** Research chips such as Intel's Loihi and IBM's TrueNorth, university machines such as SpiNNaker in Manchester, and special cameras that send an event only for pixels whose brightness changes.

**What it is not.** It is not how ChatGPT-style models run, which use dense arithmetic on [[gpu|GPUs]]. And it is not the same thing as a brain simulation: engineers copy only the features that save energy.

**How to think about it.** An ordinary network is like a classroom where everyone shouts their answer every second, whether or not it has changed. A spiking network is like a room where people speak only when they have news. If news is rare, the second room is far cheaper to run, but you need to design the whole task around events and timing. That is why the idea needs the [[neuron|artificial neuron]] as its starting point, and why it is still mostly a research topic.

?? What is a "spike" in a spiking neural network?
- A sudden error in the training data.
- *A brief pulse a neuron sends when its stored charge reaches a threshold.
- A very large number in a table.
- A power cut.
>> Spikes are events in time, and a neuron is silent unless its threshold is crossed.

## 3
**A leaky neuron by hand.** The usual simple model is the *leaky integrate-and-fire* neuron. At each time step:

$$v_t = \lambda\, v_{t-1} + I_t$$

where $v$ is the stored charge, $I_t$ the input, and $\lambda$ the leak (here 0.8, so 20% leaks away each step). If $v_t \ge 1.0$, the neuron spikes and $v$ resets to 0.

| Step | Input $I$ | Calculation | $v$ | Spike? |
|---|---|---|---|---|
| 1 | 0.5 | 0.8 × 0 + 0.5 | 0.50 | no |
| 2 | 0.5 | 0.8 × 0.50 + 0.5 | 0.90 | no |
| 3 | 0.5 | 0.8 × 0.90 + 0.5 | 1.22 | **yes**, reset to 0 |
| 4 | 0 | 0.8 × 0 + 0 | 0 | no |
| 5 | 0.9 | 0.8 × 0 + 0.9 | 0.90 | no |
| 6 | 0.5 | 0.8 × 0.90 + 0.5 | 1.22 | **yes**, reset to 0 |

Two spikes in six steps. A steady input gives a regular rhythm; a stronger input gives a faster one. The information lives in the timing and the rate of spikes.

**Why it can save energy.** Take a layer with 1,000 inputs and 1,000 outputs.

- Ordinary network: every step multiplies all 1,000 inputs by their weights for all 1,000 outputs: $1{,}000 \times 1{,}000 = 1{,}000{,}000$ multiply-adds.
- Spiking network where only 5% of inputs spike in a step: $50$ spikes each add a weight to 1,000 targets: $50 \times 1{,}000 = 50{,}000$ additions. That is 20 times fewer operations, and an addition costs less energy than a multiply-add.

The catch: a spiking network needs several time steps to express what a normal network does in one pass, so the saving shrinks, and reading weights from memory can cost more energy than the arithmetic. The saving is real only when spikes are sparse and the hardware ignores silent neurons.

**Hand check.** If the input in step 3 had been 0.2 instead of 0.5, $v = 0.8 \times 0.90 + 0.2 = 0.92$, so no spike. A small change in input can change when or whether the neuron fires.

?? In the table, why does the neuron fire at step 3?
- Because the input was the largest so far.
- *Its stored charge, 0.8 × 0.90 + 0.5 = 1.22, reached the threshold of 1.0.
- Because the leak was zero.
- Because it fires every third step.
>> The charge builds up over the earlier steps, and the sum finally crosses the threshold.

## 4
```python
import numpy as np

def lif(inputs, leak=0.8, threshold=1.0):
    v, spikes = 0.0, []
    for i in inputs:
        v = leak * v + i                 # leak, then add the input
        fired = v >= threshold
        spikes.append(int(fired))
        if fired:
            v = 0.0                      # reset after a spike
    return spikes

print(lif([0.5, 0.5, 0.5, 0, 0.9, 0.5]))   # [0, 0, 1, 0, 0, 1]
```

In real work you use a library such as snnTorch, Norse, Brian 2, Nengo or Intel's Lava, which treat a spiking layer as a PyTorch-style module:

```python
import torch, torch.nn as nn, snntorch as snn
from snntorch import surrogate

fc = nn.Linear(784, 10)
lif = snn.Leaky(beta=0.9, spike_grad=surrogate.fast_sigmoid())
mem = lif.init_leaky()
for x_t in inputs_over_time:             # one tensor per time step
    spk, mem = lif(fc(x_t), mem)         # spk is 0 or 1
```

**Training is the hard part.** A spike is all or nothing, so its gradient is zero almost everywhere and [[backprop|backpropagation]] stalls. The usual trick is a **surrogate gradient**: use the hard threshold going forward, and a smooth stand-in going backward. Other routes are to train an ordinary network and convert it to a spiking one, or to use local learning rules inspired by the brain ([[synaptic-plasticity]]).

**Choices and numbers.**

| Chip | Notes |
|---|---|
| TrueNorth (IBM, 2014) | 4,096 cores, about 1 million neurons; inference only |
| Loihi (Intel, 2018) | 128 cores, about 130,000 neurons; on-chip learning |
| Loihi 2 (Intel, 2021) | More flexible neuron models; used in multi-chip systems |
| SpiNNaker (Manchester) | Many small general-purpose processors passing spike messages |

**Debugging habits.** Plot spike counts per layer: if neurons never fire, lower thresholds or raise weights; if all fire constantly, the sparsity that saves energy is gone. Measure energy for the whole task, including memory and the sensor, against a well-optimised conventional baseline ([[quantisation]]), not a naive one.

**Failure modes.** Accuracy often trails dense networks on large tasks; the software ecosystem is small; each chip has its own tools; and timing-based coding is hard to design.

?? Why is training a spiking network with ordinary backpropagation difficult?
- Spikes are too small to measure.
- *A spike is all or nothing, so its gradient is zero almost everywhere.
- Spiking networks have no weights.
- Backpropagation only works on images.
>> A hard threshold has no useful slope; surrogate gradients substitute a smooth one in the backward pass.

## 5
**History.** Carver Mead's work in the late 1980s and 1990s is where the word "neuromorphic" comes from: analogue electronics that mimic neurons. Maass (1997) argued that networks of spiking neurons are a more powerful model of computation than those with simple threshold units. Lichtsteiner and colleagues (2008) built event-based "silicon retina" cameras, a natural fit for spiking hardware.

**Hardware.** Merolla and colleagues (2014) described TrueNorth; Davies and colleagues (2018) described Loihi and later reviewed results with Loihi (2021), including searching, optimisation and sensing tasks where it used much less energy than conventional processors. Intel reported in 2024 a system of more than a thousand Loihi 2 chips holding about 1.15 billion neurons.

**Learning.** Neftci, Mostafa and Zenke (2019) described surrogate-gradient learning, which made deep spiking networks trainable. Bellec and colleagues (2020) proposed e-prop, a learning rule that only needs information local in space and time, closer to what chips and brains can afford. Zhu and colleagues (2023) built SpikeGPT, a spiking language model, to see how far the approach stretches.

**The honest debate.** Some studies, for example Dampfhoffer and colleagues (2022), found that headline energy claims for spiking networks often leave out the cost of moving data and of running many time steps, and that well-optimised conventional hardware can compete. Rival approaches such as in-memory analogue computing and low-precision digital chips chase the same savings ([[memory-hierarchy]]).

Open: whether spiking chips can match GPUs on useful tasks while keeping their energy savings, what the best algorithm is for training them, and whether the brain's tricks, such as sparse activity and local learning, can be separated from its biology ([[brain-energy]]).

?? What problem did surrogate-gradient learning address?
- The lack of power in neuromorphic chips.
- *It made it possible to train deep spiking networks with gradient methods despite all-or-nothing spikes.
- It removed the need for training data.
- It made spikes slower.
>> Using a smooth stand-in for the threshold in the backward pass lets gradients flow.

@@ automl
say: AutoML is software that searches over models, features and settings automatically, so someone with less expertise can get a reasonable model quickly.
mixup: AutoML does not replace understanding your problem. It automates the search for a model; it cannot tell you whether your data is leaking the answer, whether your goal is the right one, or whether the model is fair. It also does not mean "no-code AI magic", it is a methodical, often expensive, trial and error.
real: In 2017 Barret Zoph and Quoc Le at Google Brain used a neural network trained with reinforcement learning to propose the designs of other neural networks, rewarding it when those designs scored well on a test. Running on a very large number of graphics processors, the search found networks competitive with the best hand-designed ones on image and text benchmarks. It helped launch the field of neural architecture search, and later searches helped produce image models such as EfficientNet (Tan and Le, 2019).

## 1
A good cook tastes a soup and decides: more salt, less heat, add lemon. A beginner has no idea what to change. Suppose you gave the beginner a robot helper that quietly cooks fifty versions of the soup with different amounts of everything, tastes each one by a fixed rule, and hands you the best.

That is **AutoML**, short for automated machine learning. Instead of an expert choosing which kind of model to use, how to prepare the data and which settings to pick, software tries many combinations, scores each one on data it has not trained on, and reports the winner.

Can software choose the best model for your data without an expert? Often it can find a good one, and quickly. It cannot taste whether you have asked for the right soup in the first place.

?? What does AutoML automate?
- Collecting the data and deciding what question to ask.
- *Trying many models and settings and picking the one that scores best.
- Writing the final report for managers.
- Checking whether the data is fair.
>> It automates the search, not the judgement about the problem.

## 2
**AutoML** automates parts of the machine-learning workflow:

- **Choosing the model type**: a linear model, a random forest, a boosted tree, a small neural network ([[random-forests]], [[boosting]]).
- **Choosing the settings**: the dials set before training, known as [[hyperparameters]].
- **Preparing the data**: filling gaps, scaling, encoding categories, creating new columns ([[feature-eng]], [[missing-values]]).
- **Combining the best models** into one stronger one ([[ensembles]], [[stacking]]).
- **Designing network structure**, in neural architecture search (NAS), a harder cousin of the same idea.

Researchers call the joint choice of model and settings the **CASH problem**: combined algorithm selection and hyperparameter optimisation.

**How it searches.** The simplest version tries combinations on a grid or at random ([[grid-search]]). Smarter versions use earlier results to decide what to try next ([[bayes-opt]]), or give up quickly on poor candidates.

**Where you meet it.** Cloud services and open-source libraries that try many models and settings automatically and report the best. "No-code" and "low-code" AI tools usually have an AutoML engine inside, behind a friendly screen.

**What it is not.** It does not choose your goal, check your data for mistakes, or explain the result. You still need sensible [[validation-set|validation]] and a final untouched [[test-set]].

**How to think about it.** AutoML is the same hand-tuning loop an experienced person follows, run by a machine with a budget of time. It is good at the boring middle of a project. The expert's judgement before and after remains: what to predict, whether the data is trustworthy, whether the result is good enough and fair.

?? Which of these is NOT something AutoML typically decides for you?
- Which model family to try.
- Which settings to use.
- *Whether predicting this thing is the right goal for your organisation.
- How to combine several good models.
>> The goal and its consequences are human questions; AutoML searches only within the setup you give it.

## 3
**A search by hand.** Suppose you let AutoML try three families, and each has a few settings:

| Family | Settings tried | Configurations |
|---|---|---|
| Logistic regression | regularisation C: 5 values | 5 |
| Random forest | depth: 4 values × trees: 3 values | 12 |
| Gradient boosting | learning rate: 4 values × depth: 4 values | 16 |

Total: $5 + 12 + 16 = 33$ configurations. With 5-fold cross-validation ([[cross-validation]]) each needs 5 fits: $33 \times 5 = 165$ fits. That is fine here, but add a fifth setting with 5 values to each model and the count multiplies, which is why smarter search matters.

**Random search.** Try 10 configurations picked at random. Suppose their cross-validated accuracies are:

0.861, 0.874, 0.869, 0.881, 0.872, 0.879, 0.866, 0.870, 0.877, 0.863

The best is 0.881. But look at the spread: the scores are within about 2 points of each other, and each has noise of about 1 point. Picking the maximum of ten noisy numbers is optimistic: when you finally score the winner on fresh data you might see 0.868. That drop is the **winner's curse**, and it is why you keep an untouched test set ([[overfitting]], [[leakage]]).

**Successive halving** saves effort. Start with 16 configurations, train each on a small budget (1 unit), keep the best half, double the budget, and repeat:

| Round | Candidates | Budget each | Cost |
|---|---|---|---|
| 1 | 16 | 1 | 16 |
| 2 | 8 | 2 | 16 |
| 3 | 4 | 4 | 16 |
| 4 | 2 | 8 | 16 |
| 5 | 1 | 16 | 16 |

Total cost 80 units, against $16 \times 16 = 256$ units for training every candidate fully: about a third.

?? In the successive-halving table, what is the total cost compared with training all 16 candidates fully?
- 16 units against 16 units.
- *80 units against 256 units.
- 256 units against 80 units.
- 5 units against 16 units.
>> Five rounds of 16 units each cost 80, while full training of 16 candidates at 16 units each costs 256.

## 4
**Plain scikit-learn search** (see [[ml-libraries]]):

```python
from scipy.stats import loguniform, randint
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import RandomizedSearchCV, train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
search = RandomizedSearchCV(
    HistGradientBoostingClassifier(),
    {"learning_rate": loguniform(0.01, 0.3), "max_depth": randint(2, 8)},
    n_iter=20, cv=5, random_state=0, n_jobs=-1)
search.fit(X_train, y_train)
print(search.best_params_, search.best_score_)    # cross-validated score
print(search.score(X_test, y_test))               # the honest, final number
```

**A full AutoML library** (FLAML shown; AutoGluon, auto-sklearn, H2O AutoML and TPOT work similarly):

```python
from flaml import AutoML
automl = AutoML()
automl.fit(X_train=X_train, y_train=y_train, task="classification",
           time_budget=60, metric="accuracy")      # seconds
print(automl.best_estimator, automl.best_config)
pred = automl.predict(X_test)
```

**Tools.**

| Tool | Approach |
|---|---|
| auto-sklearn | Bayesian optimisation over scikit-learn models, plus meta-learning and ensembling |
| AutoGluon | Trains many models and stacks them in layers; strong on tables |
| FLAML | Cost-aware search, aims to be cheap |
| TPOT | Evolutionary search over whole pipelines |
| Optuna | Not full AutoML, but a popular tuner using adaptive search and early stopping |
| Cloud services | Managed AutoML on the big cloud platforms |

**What the search needs.** A **time or trial budget**, a **metric** that matches your real goal (for imbalanced data, not plain accuracy, see [[imbalance]] and [[metrics]]), and a **proper split** that respects time or groups if your data has them.

**Failure modes.**

- **Leakage**: a column that secretly contains the answer. AutoML will find it and report brilliant scores ([[leakage]]).
- **Over-tuning to the validation set** by running many searches.
- **Complex ensembles** that are slow, large and hard to explain ([[explain-predictions]]).
- **Wrong metric**: the search optimises exactly what you ask for.
- **Cost**: neural architecture search can need huge computing; keep tracking of runs ([[experiment-tracking]]).

?? Why can AutoML report a spectacular score that falls apart in use?
- It always cheats on purpose.
- *It will exploit any leaked information in the data, such as a column that gives away the answer.
- It only tries one model.
- It never uses a test set.
>> A search optimises whatever it can see, so a leaky feature produces impressive but worthless scores.

## 5
**Origins.** Thornton and colleagues (2013) defined the CASH problem and built Auto-WEKA. Feurer and colleagues (2015) built auto-sklearn, adding meta-learning (starting from settings that worked on similar datasets) and ensembling. Hutter, Kotthoff and Vanschoren edited a 2019 open book that collects the methods ([[meta-learning]]).

**Neural architecture search.** Zoph and Le (2017) used reinforcement learning to design networks. Real and colleagues (2019) used evolution to do the same. Liu, Simonyan and Yang (2019) made the search differentiable (DARTS), cutting its cost from thousands of GPU-days to a handful. Elsken, Metzen and Hutter (2019) reviewed the area. Later work found that simple random search within a well-chosen space was often a strong baseline, which tempered the early excitement.

**Tables and stacking.** Erickson and colleagues (2020) with AutoGluon-Tabular showed that stacking many diverse models, not tuning one carefully, is often the best use of a time budget on tabular data. Benchmarks such as the AutoML Benchmark (Gijsbers and colleagues) compare tools fairly on many datasets.

**Foundation models and agents.** Pretrained models change the problem: fine-tuning replaces training from scratch, so the "search" becomes choosing a base model, data and prompts ([[fine-tuning]], [[prompt-optimisation]]). Language-model agents are starting to run whole modelling tasks, from cleaning data to tuning ([[coding-agents]], [[research-agents]]). OpenAI's MLE-bench (Chan and colleagues, 2024) collects 75 Kaggle competitions to test how far agents can go at this.

Open: AutoML that reasons about the data and the purpose, not only the score; honest estimates when many searches are run; cheap search for large models; and keeping automated pipelines fair, auditable and free of leaks ([[fairness]]).

?? What is the "winner's curse" in AutoML?
- The best model always takes the longest to train.
- *Choosing the best of many noisy scores gives an optimistic estimate, so the winner usually scores worse on fresh data.
- Searches never finish.
- The worst model gets published.
>> The maximum of many noisy numbers is biased upward, so only a held-out test set gives an honest score.

@@ ml-libraries
say: Machine-learning libraries such as scikit-learn, XGBoost and LightGBM are the everyday Python toolbox for classic machine learning: ready-made models, data splits, pipelines and scores, so a working model takes a few lines.
mixup: scikit-learn is not a deep-learning framework, and a library is not a model. scikit-learn is for classic models on tables of numbers; PyTorch and similar frameworks are for building and training neural networks. Most real tabular projects need the first, not the second.
real: scikit-learn began in 2007 as a Google Summer of Code project by David Cournapeau, and was taken up and grown by researchers, many at the French research institute Inria. Pedregosa and colleagues described it in the Journal of Machine Learning Research in 2011. It is one of the most widely used machine-learning libraries in industry and teaching, and the fit and predict habit it popularised has been copied by many other libraries.

## 1
Suppose you want to bake bread. You do not build the oven, mill the flour and breed the yeast. You buy an oven with dials and follow a recipe.

A **machine-learning library** is that oven. Someone has already written the hard parts: the models, the scoring rules, the tools for splitting your data fairly. You write a short recipe, the same few steps nearly every time:

1. Load your data.
2. Set aside some for a final test.
3. **Fit** a model: let it learn from the rest.
4. **Predict**: ask it about data it has not seen.
5. **Score** it: how often was it right?

So what do people actually type to train a model in Python? Mostly a handful of lines, using a library such as **scikit-learn**. The famous ones for classic machine learning are scikit-learn, XGBoost and LightGBM.

?? What is a machine-learning library?
- A building where books about AI are kept.
- *A collection of ready-made code for models, data splitting and scoring that you call from your own program.
- A single trained model.
- A website that stores data.
>> It saves you from writing the algorithms yourself; you assemble them with a few lines.

## 2
A **machine-learning library** is a package of code you import into your program ([[python]], [[packages]]). The best known for classic machine learning is **scikit-learn** (the name is often shortened to *sklearn*, the name you type when you import it). It handles data in the form of arrays and tables of numbers ([[arrays]], [[tables]]).

This is the pattern people actually type:

```python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
model = RandomForestClassifier(random_state=0)
model.fit(X_train, y_train)           # learn from examples
print(model.score(X_test, y_test))    # accuracy on data it never saw
```

Almost every model in scikit-learn works this way: create it, `fit` it, then `predict` or `score`. Swapping one model for another often means changing a single line.

**What is in the box.**

- **Models**: linear and logistic regression, decision trees, forests, support vector machines, nearest neighbours, clustering and more ([[supervised]], [[classification]], [[regression]], [[k-means]], [[random-forests]]).
- **Data tools**: train and test splits, cross-validation, scaling, encoding categories, filling gaps ([[cross-validation]], [[feature-scaling]], [[missing-values]]).
- **Scores**: accuracy, precision, recall, error measures ([[metrics]], [[confusion-matrix]]).
- **Pipelines**: chain the steps so the same recipe runs in training and in use.

**Its relatives.** XGBoost and LightGBM are libraries for gradient-boosted trees, a very strong method for tables ([[boosting]]). They follow the same fit and predict habit. PyTorch, TensorFlow and JAX are different animals: [[frameworks]] for building and training neural networks, where you design the network yourself and it runs on a [[gpu]].

**What it is not.** It is not an AI model you chat with, and it will not read images or write essays by itself. It gives you the tools; you bring the data and the question.

**How to think about it.** Libraries turn machine learning into a routine: data in, fit, predict, score. The craft left to you is the surrounding judgement: what to predict, how to split fairly, which score matters. That is why a first project in this field nearly always starts here, in a notebook ([[notebook]], [[laptop-env]]), before any deep learning.

?? Which line is the one that actually trains a scikit-learn model?
- model.score(X_test, y_test)
- *model.fit(X_train, y_train)
- train_test_split(X, y)
- import sklearn
>> `fit` is where the model learns from the training examples; the other lines split, evaluate or load.

## 3
**What `fit` and `predict` really do.** Take three tiny examples of house size (in hundreds of square metres) and price (in hundreds of thousands): $(1, 2)$, $(2, 4)$, $(3, 5)$. Use `LinearRegression`.

`fit` finds the straight line $y = ax + b$ that has the smallest total squared error:

- Mean of $x$ is 2, mean of $y$ is $11/3 \approx 3.67$.
- Slope $a = \dfrac{\sum (x - \bar x)(y - \bar y)}{\sum (x - \bar x)^2} = \dfrac{(-1)(-1.67) + 0 + (1)(1.33)}{1 + 0 + 1} = \dfrac{3.0}{2} = 1.5$
- Intercept $b = 3.67 - 1.5 \times 2 = 0.67$

The library gives the same: `model.coef_` is 1.5 and `model.intercept_` is about 0.667.

`predict` for a house of size 4: $1.5 \times 4 + 0.67 \approx 6.67$.

`score` for a regression model returns $R^2$. The line predicts 2.17, 3.67 and 5.17 for the three houses, so the errors are $-0.17$, $0.33$ and $-0.17$. Squared and summed: $0.167$. The total variation of the prices around their mean is $2.78 + 0.11 + 1.78 = 4.67$. So $R^2 = 1 - 0.167/4.67 \approx 0.96$.

**Why you split the data.** Suppose a model gets 100 of 100 training emails right, and 80 of 100 fresh ones. The training score says 100%, but the number that matters is 80%. A model can memorise ([[overfitting]]). So `train_test_split` hides part of the data, and `score` on that part gives an honest figure. If your classes are uneven, add `stratify=y` so that both parts keep the same mix.

**Reading a result.** Suppose a spam filter on 100 test emails gives: 40 spam caught, 10 spam missed, 45 good emails passed and 5 good emails wrongly flagged.

- Accuracy: $(40 + 45)/100 = 85\%$.
- Precision (of flagged, how many really spam): $40/45 \approx 89\%$.
- Recall (of real spam, how many caught): $40/50 = 80\%$.

?? In the house example, what price does the fitted line predict for size 4?
- 4.0
- 5.0
- *About 6.67
- 15
>> 1.5 × 4 + 0.67 is about 6.67.

## 4
Real projects wrap preparation and model in a **pipeline**, so the same steps happen in training and in use, and so that nothing from the test data leaks into the preparation:

```python
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

pre = ColumnTransformer([
    ("num", Pipeline([("fill", SimpleImputer(strategy="median")),
                      ("scale", StandardScaler())]), ["age", "income"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = Pipeline([("prep", pre), ("clf", RandomForestClassifier(n_estimators=300, random_state=0))])

print(cross_val_score(model, df, y, cv=5, scoring="f1").mean())   # df is a pandas DataFrame
model.fit(df, y)

import joblib
joblib.dump(model, "model.joblib")        # save; load later with joblib.load
```

Putting the scaler inside the pipeline matters: cross-validation then refits the scaler on each training fold. Scaling the whole dataset first lets information from the test folds seep in ([[leakage]]).

**Boosted trees** for tables, with the same habit:

```python
from xgboost import XGBClassifier
clf = XGBClassifier(n_estimators=500, learning_rate=0.05, max_depth=4,
                    subsample=0.8, early_stopping_rounds=30)
clf.fit(X_tr, y_tr, eval_set=[(X_val, y_val)], verbose=False)

from lightgbm import LGBMClassifier
clf2 = LGBMClassifier(n_estimators=500, learning_rate=0.05, num_leaves=31)
```

scikit-learn also has its own fast version, `HistGradientBoostingClassifier`, which accepts missing values directly.

| Library | Good at | Watch for |
|---|---|---|
| scikit-learn | Wide range of classic models, pipelines, scoring | Not built for GPUs or huge data |
| XGBoost | Strong boosted trees on tables | Many settings to tune |
| LightGBM | Fast boosted trees, large tables | Can overfit small data if leaves are many |
| PyTorch, JAX | Neural networks on images, text, audio | More code, GPUs |
| statsmodels | Statistical models with detailed summaries | Different style from sklearn |

**Habits that save projects.**

- Fix `random_state` so results repeat ([[reproducible]]).
- Compare against a dumb baseline first, such as always predicting the most common class ([[baseline]]).
- Tune with cross-validation on the training part only; touch the test part once ([[hyperparameters]], [[automl]]).
- A saved model is tied to library versions; record them, because loading a file under a different version can fail or behave differently.
- Choose scores that match the job; accuracy misleads when classes are uneven ([[imbalance]], [[precision-recall]]).

**Failure modes.** Scaling before splitting; a column that gives away the answer; random splits on data that is really a time series ([[time-series]]); forgetting that a model can only predict categories seen in training.

?? Why is it better to put the scaler inside a pipeline than to scale the whole dataset first?
- It makes the model smaller.
- *Cross-validation then learns the scaling from training folds only, so no test information leaks in.
- Scalers do not work outside pipelines.
- It removes the need for a test set.
>> Scaling before splitting lets statistics from the held-out data influence training.

## 5
**Origins and design.** Pedregosa and colleagues (2011) presented scikit-learn as a way to bring machine learning to non-specialists, with a clean Python interface and good documentation. Buitinck and colleagues (2013) described its API design: consistent objects with `fit`, `predict` and `transform`, which let users combine and swap parts with confidence. Chen and Guestrin (2016) introduced XGBoost, and Ke and colleagues (2017) LightGBM, both of which won or powered many competition entries on tabular data.

**Trees against deep learning on tables.** Grinsztajn, Oyallon and Varoquaux (2022) compared tree-based models with neural networks on many medium-sized tables and found trees still ahead, and offered reasons: tables hold uneven, uninformative columns and features without rotation symmetry, which suits trees. McElfresh and colleagues (2023) found, across many datasets, that the choice between boosted trees and neural networks mattered less than properties of the data, and that well-tuned boosted trees remained very hard to beat. Hollmann and colleagues (TabPFN, 2022 onwards, published in Nature in 2025) trained a transformer on huge numbers of synthetic tables so that it can predict on a new small table in one pass, with no fitting, challenging the old pattern ([[foundation-models]]).

**Where libraries are heading.** Faster back ends: scikit-learn has been adding support for the array API so that some algorithms can run on GPU arrays, while projects such as RAPIDS cuML and Intel's extension offer accelerated versions of its models. Scientific Python also now handles dataframes from newer libraries such as Polars. And as language models write more code, libraries with simple, uniform interfaces suit tool-calling and code-writing assistants well ([[coding-agents]], [[tool-use]]).

Open: how much of the classic pipeline, from cleaning to model choice, can be handed to automatic tools ([[automl]]); whether pretrained table models will replace fitting; and how to make routine machine-learning code reproducible and free of leakage by default.

?? What did Grinsztajn, Oyallon and Varoquaux (2022) find?
- Neural networks beat trees on every table.
- *On many medium-sized tabular datasets, tree-based models still outperformed deep learning.
- Libraries make no difference to accuracy.
- Tables cannot be used for machine learning.
>> Their benchmark favoured trees on typical tables, and they analysed why.

@@ neurosymbolic
say: Neurosymbolic AI combines neural networks, which learn patterns from data, with symbolic tools such as logic and knowledge graphs, which follow explicit rules and can be checked.
mixup: Neurosymbolic AI is not a return to old hand-written expert systems, and a language model is not "symbolic" just because it handles words. A language model turns words into vectors and works on those; symbolic systems manipulate explicit symbols by rules that you can inspect and prove things about.
real: In January 2024 Trinh and colleagues at Google DeepMind published AlphaGeometry in Nature. A language model suggested helpful extra points and lines to draw, and a symbolic engine did the strict logical deduction and checked every step. On a set of 30 olympiad geometry problems it solved 25, where the best earlier program solved 10 and the average gold medallist among human contestants solved about 26. It had been trained on about 100 million synthetic proofs it generated itself, with no human examples.

## 1
Think of two kinds of helper. One is a gifted artist with great instincts. Show them a thousand paintings and they sense what looks right, but ask them to prove a sum and they hesitate. The other is a careful accountant. They cannot guess what looks pretty, but every line they write follows a rule and can be checked.

You might want both in one team: the artist suggests, the accountant checks.

**Neurosymbolic AI** does exactly that. The "neuro" half is a neural network that learns from examples and is good at messy things: recognising a cat in a photo, reading handwriting, guessing a promising next step. The "symbolic" half works with clear rules and facts, such as "if A is the parent of B and B is the parent of C, then A is the grandparent of C", and it never loses track.

Can you get a neural network to follow strict rules and logic as well as learn from examples? Not easily on its own. So you pair it with a partner that does.

?? Why pair a neural network with a symbolic engine?
- Because neural networks cannot learn anything.
- *The network is good at messy patterns and guessing; the symbolic part is good at strict rules and checking.
- To make the computer slower on purpose.
- Because symbolic engines can recognise photos.
>> Each half covers the other's weakness.

## 2
**Neurosymbolic AI** joins two traditions in AI.

- **Neural**: networks that learn patterns from data ([[network]]). Strengths: they cope with noisy, real-world input such as images and language. Weaknesses: they can be wrong without warning, need a lot of data, and cannot easily explain or guarantee anything ([[hallucination]]).
- **Symbolic**: explicit facts and rules, as in [[logic]], [[knowledge-graphs]], [[rule-engines]] and [[theorem-proving]]. Strengths: exact, checkable, and you can read the reasoning. Weaknesses: brittle, hard to write by hand, and unable to read a raw photo or a messy sentence ([[expert-systems]]).

**Common ways to combine them.**

- **Neural suggests, symbolic checks.** A model proposes steps or programs; an engine accepts only valid ones. AlphaGeometry works like this.
- **Neural reads, symbolic reasons.** A network turns a picture or text into facts such as "box A is left of box B", and a rule engine answers questions about them.
- **Tools.** A language model hands arithmetic to a calculator, a question to a database or a program to a code interpreter ([[tool-use]]). Many people would count this as neurosymbolic too.
- **Rules inside learning.** Logical constraints are added to the training loss, so a network is penalised for breaking them.
- **Knowledge bases as memory.** A model reads from a graph of facts instead of guessing them ([[graph-rag]], [[ontologies]]).

**Where you meet it.** Maths and code systems where answers can be verified, question-answering over company data, and robotics planning.

**How to think about it.** The expert's mental model is "proposal and verification". Neural networks are cheap, wide-ranging generators of candidates. Symbolic tools are narrow but reliable verifiers. The pair works because checking is often much easier than finding ([[verification]]). It also connects to the idea of letting models reason with explicit steps ([[reasoning]]) and to training with answers that can be checked automatically ([[rl-verifiable]]).

?? In "neural suggests, symbolic checks", what does the symbolic part contribute?
- Fresh creative ideas.
- *Strict verification that each step is valid.
- More training data.
- A larger vocabulary.
>> A rule-based engine can accept only steps that logically follow, so errors from the network are filtered out.

## 3
**Rules over facts a network read.** A language model reads some family captions and extracts facts with confidences:

- parent(Ann, Bob): 0.9
- parent(Bob, Cy): 0.8

The symbolic rule: *grandparent(X, Z) if parent(X, Y) and parent(Y, Z).*

To carry confidences through the "and", one simple choice multiplies them (a product t-norm): $0.9 \times 0.8 = 0.72$. So grandparent(Ann, Cy) holds with confidence 0.72.

Suppose a second, separate path, a different caption, gives 0.5 for the same conclusion. Combining two independent supports with a probabilistic "or":

$$1 - (1 - 0.72)(1 - 0.5) = 1 - 0.28 \times 0.5 = 0.86$$

The logic stays strict, but the inputs and outputs carry the network's uncertainty. Because every step is a smooth formula, a learning signal can flow back to the network ([[probability]], [[gradient-descent]]).

**Guess and check.** Suppose a model's proposed step is valid only 20% of the time, but a checker can reject the bad ones perfectly. With 10 independent proposals, the chance at least one is valid is

$$1 - 0.8^{10} \approx 0.89$$

With 5 proposals it is $1 - 0.8^5 \approx 0.67$. A weak but diverse generator plus a perfect checker is a strong combination. The catch is that the checker must be correct and the proposals must cover the right answers.

**Forward chaining in four lines of thought.** Start with facts. Look for a rule whose conditions are all met. Add the new fact it gives. Repeat until nothing new appears. This always ends, and every fact can be traced back to the facts and rules that produced it.

?? If one step of a model is valid 20% of the time and a perfect checker filters the rest, what is the chance that at least one of 5 independent proposals is valid?
- 20%
- 100%
- *About 67%
- About 5%
>> 1 − 0.8⁵ ≈ 0.67.

## 4
**A tiny symbolic engine** that reasons over facts a network might have extracted:

```python
facts = {("parent", "Ann", "Bob"), ("parent", "Bob", "Cy"), ("parent", "Bob", "Di")}

def step(facts):
    new = set()
    for (r1, x, y) in facts:
        for (r2, y2, z) in facts:
            if r1 == r2 == "parent" and y == y2:
                new.add(("grandparent", x, z))        # rule: parent + parent -> grandparent
    return new - facts

while (new := step(facts)):
    facts |= new
print(sorted(f for f in facts if f[0] == "grandparent"))
# [('grandparent', 'Ann', 'Cy'), ('grandparent', 'Ann', 'Di')]
```

**Real tools.**

| Tool | Role |
|---|---|
| Prolog, Datalog | Rule languages for facts and logical queries |
| Z3 and other SAT/SMT solvers | Check whether constraints can all be satisfied ([[sat]], [[solvers]]) |
| Lean, Isabelle | Proof assistants that accept only correct proofs |
| Knowledge graph stores | Facts and relations at scale ([[graph-db]]) |
| DeepProbLog, Scallop | Languages that let logic rules sit on top of neural predictions |
| Python interpreter, calculators, SQL | Tools a language model calls (program-aided approaches) |

**A common pattern with language models.** Ask the model to write a program or a formal statement instead of the final answer, run it, and use the result. This was shown to help arithmetic and symbolic tasks (Gao and colleagues, 2022, "program-aided" models). For structured outputs, constrained decoding forces text to obey a grammar or schema ([[structured-output]]).

**Trade-offs and failure modes.**

- **The interface is the hard part.** Turning messy perception into exact symbols loses information, and one wrong extracted fact can derail a chain of reasoning.
- **Brittleness**: a rule that is nearly right gives confident wrong answers.
- **Search cost**: logical search can blow up ([[search-limits]]), so the neural half is often used to guide it.
- **Engineering effort**: you must write or collect the rules and keep them in step with the model ([[knowledge-engineering]]).
- **Debugging**: log which rule fired on which facts; this makes errors easier to trace than in a pure network.

?? Why is the interface between the neural and symbolic parts often the hardest piece?
- Symbolic engines cannot read numbers.
- *Turning messy input into exact symbols can lose information or introduce errors that logic then treats as certain.
- Neural networks only output text.
- The two parts need different electricity.
>> Logic is exact about its inputs, so a wrongly extracted fact can lead to a confidently wrong conclusion.

## 5
**Roots.** Early AI was mostly symbolic ([[expert-systems]]), then neural methods took over with data and computing power. Garcez and Lamb (2020) argued for a "third wave" of AI that merges learning and reasoning. Marcus (2020) argued that dependable intelligence needs explicit structure and reasoning alongside learning. The opposite view, put in Sutton's "bitter lesson" (2019), is that general methods that scale with computing tend to beat hand-built knowledge.

**Landmark systems.** Mao and colleagues (2019) built the Neuro-Symbolic Concept Learner, which learned to answer questions about images by parsing the question into a small program and running it over objects found in the picture. Manhaeve and colleagues (2018) introduced DeepProbLog, adding neural predicates to a probabilistic logic language. Trinh and colleagues (2024), AlphaGeometry, trained a language model on synthetic proofs and paired it with a symbolic deduction engine to solve olympiad geometry. DeepMind later reported that a pair of systems, AlphaProof and an improved AlphaGeometry, reached silver-medal level on the 2024 International Mathematical Olympiad, scoring 28 of 42 points. AlphaProof worked in the Lean proof language, where every proof is checked by machine. A year later, at the 2025 Olympiad, a Gemini model from DeepMind reached gold-medal level writing its proofs in ordinary language, and OpenAI reported the same for one of its models.

**Blurring the line.** Language models now write code, call tools and train against checkable answers, so much of what once needed a bespoke neurosymbolic design happens inside a general model plus tools ([[theorem-proving]], [[rl-verifiable]]). Whether a model can reason reliably without any outside verifier is still debated.

**Neural networks that imitate logic.** Researchers also study whether networks can learn algorithms and logic on their own, and what errors they make when problems grow longer than those they were trained on ([[compositionality]], [[symbol-grounding]]).

Open: how much explicit logic large models need; how to learn symbols and rules from data instead of writing them; how to keep guarantees when a neural component feeds the logic; and how to scale symbolic reasoning to messy, open-ended knowledge.

?? What did the AlphaGeometry system show about combining neural and symbolic parts?
- That symbolic engines are no longer needed.
- *A language model proposing constructions plus a symbolic engine checking deductions solved olympiad geometry problems far beyond earlier programs.
- That synthetic data never works.
- That geometry cannot be done by computers.
>> The language model's suggestions guided the search and the symbolic engine kept every step correct.

