@@ emergence
say: Emergent abilities are skills that seem to be absent in small models and then appear quite suddenly as models grow, but part of the apparent suddenness may come from how we measure.
mixup: Emergence does not mean magic or that a model has woken up. It is an observation that a score jumps sharply with scale, and a lively debate about whether the jump is real or an effect of using an all-or-nothing way of scoring.
real: In 2022 Jason Wei and colleagues listed tasks on which large language models scored near chance until they reached a certain size, then improved sharply, and called these emergent abilities. In 2023 Rylan Schaeffer, Brando Miranda and Sanmi Koyejo argued that many such jumps disappear when the same models are scored with smoother measures that give partial credit, and that the sharpness came from how success was defined.

## 1
Imagine learning to ride a bicycle. For weeks you wobble, put your feet down and fall. Your balance is improving the whole time, a little each day, but from the outside it looks like nothing. Then one afternoon you pedal off down the road. It feels like a sudden switch, though underneath the progress was gradual.

Something like this happens with AI models. Small ones fail at a task. Bigger ones also fail. Then, at some size, they suddenly seem to get it. People call that **emergence**: a new ability appearing as if from nowhere.

The puzzle is whether the switch is real. Maybe the models were improving steadily all along, and our test only gave credit for a fully correct answer, so the progress stayed invisible until it crossed the line. Like marking only the bicycle ride, not the balance.

?? What is the puzzle about emergent abilities?
- Whether models can be bigger.
- *Whether the sudden jump is real, or hides steady progress that the scoring only reveals once it crosses a threshold.
- Whether bicycles are easy.
- Whether small models are better.
>> A sharp jump in a score may reflect how the test is graded rather than a sudden change in the model.

## 2
An **emergent ability**, in the sense of Wei and colleagues (2022), is one that is not present in smaller models but is present in larger ones: performance stays near random up to some scale, then rises sharply. Examples reported included multi-step arithmetic, answering in a chosen way after a few examples, and some word and logic puzzles.

**Why people care.**

- **Prediction**: if abilities can appear suddenly, you cannot easily predict from small models what a bigger one will do. That matters for planning and for safety ([[dangerous-capabilities]]).
- **Scaling**: smooth scaling laws predict the overall loss well, but not necessarily when a particular skill switches on ([[scaling]]).

**The challenge.** Schaeffer and colleagues (2023) argued the sharpness is partly caused by the metric. If you score "exact match", a long answer must be perfect to count, so a model that is gradually getting each part right still scores zero until nearly everything is right. With a smoother measure, such as how many pieces are right, the same model's progress looks gradual.

**What it is not.** Emergence in this sense is not a claim about consciousness or about new physical laws. It is also not necessarily an illusion: some jumps persist under smoother measures, and some behaviours, like following instructions given in the prompt, plausibly need a minimum capacity.

**How to think about it.** Ask two questions of any claimed emergence: what is being measured, and how smooth is it? It builds on [[scaling]], where average loss falls smoothly, and the main practical use is in safety testing, where sudden changes matter ([[dangerous-capabilities]]).

?? Why might an exact-match score make progress look sudden?
- Exact match is harder to compute.
- *A long answer must be entirely right to count, so gradual improvement in each part stays hidden until nearly all parts are right.
- It gives extra credit for partial answers.
- It only works for small models.
>> All-or-nothing scoring turns steady gains into a late, sharp rise.

## 3
**How a smooth curve becomes a sudden one.** Suppose a model writes a 10-token answer and each token is correct with probability $p$, independently. The chance the whole answer is exactly right is $p^{10}$.

| Model size | Per-token accuracy $p$ | Exact match $p^{10}$ |
|---|---|---|
| Small | 0.50 | 0.001 |
| Medium | 0.70 | 0.028 |
| Large | 0.90 | 0.349 |
| Larger | 0.95 | 0.599 |

Per-token accuracy rises gently from 0.50 to 0.95. But exact match goes from 0.1% to 3%, which looks like nothing, then to 35% and 60%. On a chart it appears flat, then abruptly rising: "emergence".

Score the same models by per-token accuracy and the curve is smooth.

**A mixed picture.** Not every jump goes away with a different metric. If a task needs a particular step, such as holding a rule in mind while applying it, a model below a threshold of capacity may have a near-zero chance of any partial credit. And the choice of metric is not neutral: a user cares whether the final answer is right, so exact match is the relevant measure for them. For a user, the ability really does appear suddenly, even if the underlying skill improved smoothly.

**Rule of thumb.** To test a claim of emergence, (1) plot a smooth metric as well as an exact one, (2) use many model sizes, finely spaced, and (3) check whether the jump lines up with training compute or with something else, such as data.

?? If per-token accuracy is 0.90 and the answer has 10 tokens, what is the exact-match probability?
- 0.90
- 0.09
- *About 0.35
- About 0.60
>> 0.9 to the power 10 is about 0.349.

## 4
```python
import numpy as np
sizes = np.logspace(7, 11, 9)                     # model sizes, 10 million to 100 billion
p_token = 1 - 0.5 * (sizes / 1e7) ** -0.25         # a smooth, assumed improvement in per-token accuracy
for L in (1, 5, 10, 20):
    exact = p_token ** L                           # chance a length-L answer is entirely right
    print(L, np.round(exact, 3))                   # longer answers give a sharper-looking rise
```

**What this shows.** The longer the answer, the later and sharper the apparent jump, though the underlying skill is the same smooth curve.

**How to evaluate for emergence in practice.**

| Practice | Why |
|---|---|
| Report a continuous metric (log-likelihood of the right answer, partial credit) next to accuracy | Reveals gradual progress hidden by all-or-nothing scoring |
| Use many model sizes and many random seeds | Single points can mislead; variation between runs is large |
| Fix the prompt format across sizes | Small models may fail because they cannot follow the format, not the task |
| Check training compute and data, not only parameters | Wei and colleagues noted that abilities depend on training compute and also on data and quality |
| Test on held-out variants | Guards against contamination ([[contamination]], [[benchmarks]]) |

**Failure modes.** Benchmarks near chance have huge noise, so sudden jumps may come from a handful of questions. Prompting changes can shift where an ability appears, as with chain-of-thought prompting, which helped only large models in early studies ([[chain-of-thought]]). Fine-tuning and better prompts often bring abilities to smaller models, which suggests the ability was present but hard to elicit ([[fine-tuning]]).

**Predicting rather than waiting.** Ganguli and colleagues (2022) described the tension: overall loss improves predictably with scale, while specific abilities can be surprising. Teams respond by testing on many tasks at intermediate checkpoints and tracking fine-grained measures ([[evals]]).

?? Why can a small model look as if it lacks an ability when it only lacks the right prompt?
- Small models cannot read prompts.
- *It may fail to follow the format or elicit the skill, though a better prompt or fine-tuning shows the ability was partly there.
- Prompts do not affect models.
- Small models are always more accurate.
>> Failure under one prompt format is not proof that the underlying ability is absent.

## 5
**The claim.** Wei and colleagues (2022) defined emergent abilities as ones not present in smaller models but present in larger ones, citing examples from GPT-3, LaMDA and other families across many tasks in collections such as BIG-bench (Srivastava and colleagues, 2022). Earlier work by Ganguli and colleagues (2022) had pointed to the same mix of predictable loss and surprising specific abilities.

**The rebuttal.** Schaeffer and colleagues (2023), in "Are Emergent Abilities of Large Language Models a Mirage?", showed that the choice of metric produced the apparent jumps, using both an analytic model and tests on models in the GPT-3 family, and even produced "emergent" abilities in simple image models by choosing a harsh metric. Their conclusion is not that nothing is surprising, but that sharp transitions are not guaranteed to be a property of the model.

**Remaining questions.** Some effects hold up. In-context learning improves in ways that vary strongly across sizes. Models trained longer on the same data can show sudden "grokking" transitions from memorising to generalising, as found by Power and colleagues (2022) on small algorithmic tasks ([[generalisation]]). Whether large-model abilities are phase-change-like or smooth in a suitable measure may depend on the ability.

**Why it matters for safety.** If dangerous skills such as designing attacks or deceiving evaluators could appear suddenly, testing small models would not warn us. If instead they grow smoothly, careful measurement could give early notice. Capability evaluations therefore try to use sensitive, continuous measures ([[dangerous-capabilities]]).

Open: which abilities are truly threshold-like, how to forecast the arrival of new skills, and whether smooth progress on a good measure can always be found.

?? What did Schaeffer and colleagues (2023) argue?
- That models never improve with size.
- *That many apparent jumps come from harsh, all-or-nothing metrics, and disappear with smoother ones.
- That emergent abilities are proof of consciousness.
- That only small models can be measured.
>> Re-scoring the same models with partial credit made many sharp transitions gradual.

@@ reward-models
say: A reward model is a network trained on people's choices between pairs of answers, so that it can give any answer a score and stand in for human judges while a chatbot is being trained.
mixup: A reward model does not know what is true or good. It has learned to predict what the people who rated its training examples tended to prefer, so it can be fooled by answers that merely look good, such as long, confident or flattering ones.
real: In 2023 Lightman and colleagues at OpenAI released PRM800K, a set of about 800,000 labels in which people marked each step of a maths solution as correct or not. They used it to train a reward model that scores reasoning step by step, rather than only the final answer, and found it picked out correct solutions among many sampled attempts better than a model that scored final answers alone.

## 1
Imagine training a puppy, but you cannot be in the room all day. So you teach a robot helper to be your eyes. First you sit with the helper and show it pairs of things the puppy did: "this one was good, that one was not". After many pairs, the helper learns what you like, and can say "that looks like a 7 out of 10" without you. Now the helper can hand out treats around the clock.

A **reward model** is that helper for AI. People look at two answers a chatbot wrote and say which they prefer, thousands and thousands of times. A reward model learns from those choices and then gives any new answer a score. During training, the chatbot is nudged towards answers that earn higher scores, so people no longer need to read every one.

The helper only knows your tastes from the examples it saw. If it has a blind spot, such as liking long answers, the puppy will find it and exploit it.

?? What does a reward model do?
- Writes answers for people.
- *Gives an answer a score that predicts how much people would prefer it.
- Stores the training data.
- Translates between languages.
>> It stands in for human judges, turning learned preferences into a number.

## 2
A **reward model** takes a prompt and an answer and outputs a single number: the reward. Higher means that people would prefer the answer more.

**How it is built.**

1. Start from an [[instruction-tuning|instruction-tuned]] language model, which already understands text.
2. Remove its word-prediction output and add a small layer that produces one number from the final token.
3. Train it on [[preference-data]]: for each prompt, people chose a better answer and a worse one. The model learns to give the chosen answer a higher score.

**Where it is used.** In [[rlhf]], the chatbot generates answers, the reward model scores them, and the chatbot is updated to make high-scoring answers more likely ([[policy-gradient]]). Reward models also pick the best of several candidate answers and filter training data. Other methods such as [[dpo]] skip the separate reward model.

**What it is not.** It is not a fact-checker, and it is not the chatbot. Its score is an estimate of preference, and preference is not the same as truth.

**Why it matters.** Human judges are slow and costly. A reward model can score millions of answers. But the chatbot optimises against it, so every flaw in the scorer becomes a flaw the chatbot may exploit: that is reward hacking ([[spec-gaming]]).

**How to think about it.** A reward model compresses many human judgements into a function you can query. Using it is a trade: you gain scale and lose fidelity. It needs [[preference-data]] to learn from and an [[instruction-tuning|instruction-tuned]] base to start with, and it feeds [[rlhf]], where its flaws matter most. Making reward models hard to fool is one of the central problems of alignment.

?? Why can a chatbot trained against a reward model end up with odd habits?
- The reward model is deleted.
- *The chatbot optimises the score, so any flaw in the scorer, such as favouring long answers, can be exploited.
- Reward models always prefer short answers.
- Humans never look at the answers.
>> Optimising a proxy hard enough finds its weak spots.

## 3
**From choices to scores.** The usual model for pairwise choices is the Bradley-Terry model (1952). If answer A has score $r_A$ and answer B has $r_B$, the chance people prefer A is

$$P(A \succ B) = \sigma(r_A - r_B) = \frac{1}{1 + e^{-(r_A - r_B)}}.$$

Only the difference in scores matters.

**Training on one comparison.** People preferred A over B. The loss is $-\ln \sigma(r_A - r_B)$.

| Scores | Gap | $\sigma$(gap) | Loss |
|---|---|---|---|
| $r_A = 0.5$, $r_B = 0.5$ | 0 | 0.50 | $0.69$ |
| $r_A = 1.0$, $r_B = 0.0$ | 1 | 0.73 | $0.31$ |
| $r_A = 3.0$, $r_B = 0.0$ | 3 | 0.95 | $0.05$ |
| $r_A = 0.0$, $r_B = 2.0$ | $-2$ | 0.12 | $2.13$ |

The last row is a wrong ranking, and its loss is large, so the model is pushed to score A higher.

**A small dataset.** Three comparisons: A beats B, B beats C, C beats A. These cannot all be satisfied by scores: no assignment gives $r_A > r_B > r_C > r_A$. Real data has such contradictions, since people disagree, and the model finds scores that satisfy as many as possible. Typical agreement between two human judges on such tasks is often only about 70% to 80%, so a reward model cannot be much better than that on fresh data.

**Scores are only relative.** Adding 10 to every score changes nothing, since only gaps matter. So rewards are usually normalised before being used.

?? If r_A = 3.0 and r_B = 0.0, about what is the predicted chance that people prefer A?
- 50%
- 73%
- *95%
- 100%
>> The sigmoid of a gap of 3 is about 0.95.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F

class RewardModel(nn.Module):
    def __init__(self, backbone, d):
        super().__init__()
        self.backbone = backbone            # a pretrained transformer returning hidden states
        self.head = nn.Linear(d, 1)         # one number per sequence
    def forward(self, ids, attn_mask):
        h = self.backbone(ids, attention_mask=attn_mask).last_hidden_state   # (B, T, d)
        last = attn_mask.sum(1) - 1                                           # index of final token
        return self.head(h[torch.arange(len(ids)), last]).squeeze(-1)         # (B,)

def pairwise_loss(rm, chosen, rejected):
    r_c, r_r = rm(*chosen), rm(*rejected)
    return -F.logsigmoid(r_c - r_r).mean()
```

**Practical points.**

- **Size and data**: reward models in published work range from about 6 billion parameters, as in InstructGPT, to the size of the chatbot itself. Quality depends mostly on the preference data and the guidelines given to judges.
- **Evaluation**: hold out comparisons and check accuracy. RewardBench (Lambert and colleagues, 2024) compares many reward models on chat, safety and reasoning cases.
- **Known biases**: favouring longer answers, confident tone, and answers that agree with the user ([[sycophancy]]). Check score against length, and add length penalties or balanced data.
- **Outcome versus process models**: an outcome reward model scores the final answer, a process reward model scores each step (Lightman and colleagues, 2023), which gives finer guidance for maths and code ([[reasoning]]).
- **Over-optimisation**: Gao and colleagues (2022) measured that as a chatbot is pushed harder against a reward model, true quality first rises, then falls. Limit this with a penalty for drifting from the starting model, early stopping, and ensembles of reward models (Coste and colleagues, 2023).
- **Model as judge**: instead of a trained scorer, a prompted language model can rate answers ([[llm-judge]]).

?? Why do practitioners sometimes use an ensemble of reward models?
- To make training slower.
- *Disagreement between models flags uncertain cases, and averaging reduces the chance the chatbot exploits one model's blind spot.
- Because a single reward model cannot output numbers.
- To increase answer length.
>> Different reward models have different weaknesses, so a policy has a harder time fooling all of them at once.

## 5
**Origins.** Christiano and colleagues (2017) trained agents using a reward model learned from human comparisons of short clips. Ziegler and colleagues (2019) applied the method to language, Stiennon and colleagues (2020) to summarisation, and Ouyang and colleagues (2022) to instruction following, which led to InstructGPT and then ChatGPT ([[rlhf]]).

**Process supervision.** Uesato and colleagues (2022) compared rewarding only final answers with rewarding each reasoning step on school maths. Lightman and colleagues (2023) scaled this with PRM800K and found step-level scoring selected correct solutions more reliably.

**Over-optimisation.** Gao and colleagues (2022) fitted how true quality, measured by a larger "gold" reward model, depends on how far the policy moves from its start, and found the shape depends on the size of the reward model and the amount of data: bigger reward models resist over-optimisation better. That is a quantitative version of Goodhart's law.

**Generative and verifiable rewards.** Recent work uses language models as reward models that reason about an answer before scoring it, and uses programs that can check answers where they exist, avoiding learned scorers on maths and code ([[rl-verifiable]]). Constitutional AI replaces many human comparisons with model judgements against written principles ([[constitutional]]).

**Whose preferences?** A single scalar averages over people with different values. Work on pluralistic alignment and on reward models that capture disagreement is growing.

Open: reward models that cannot be gamed, that stay accurate on answers better than any rater can judge, and that represent differing human values rather than an average.

?? What did Gao and colleagues (2022) find about bigger reward models?
- They are always worse.
- *They resist over-optimisation better, so the policy can be pushed further before true quality falls.
- They make no difference.
- They remove the need for preference data.
>> The fitted curves showed that proxy and true scores diverge later when the reward model is larger.

@@ dpo
say: Direct preference optimisation trains a model on pairs of preferred and rejected answers with one simple loss, reaching the same goal as reinforcement learning from human feedback without a separate reward model or a sampling loop.
mixup: DPO does not skip human preferences. It still needs pairs of better and worse answers. What it skips is the separate reward model and the reinforcement-learning step; the reward is hidden inside the model's own probabilities.
real: In 2023 Rafailov and colleagues at Stanford published "Direct Preference Optimization: Your Language Model Is Secretly a Reward Model". They showed that the preference-tuning problem could be solved with a loss as simple as the one used in classification. Soon after, open models such as Zephyr from Hugging Face, which tuned a 7-billion-parameter Mistral model using preference pairs, made the method popular, and Meta reported using it in the post-training of Llama 3.

## 1
Imagine learning to cook from a friend who tastes two of your dishes and says "this one is better". You could go the long way round: learn to predict your friend's scores, then cook thousands of experimental dishes to maximise the predicted score. Or you could take a shortcut: look at each pair and simply cook more like the winner and less like the loser.

The shortcut is the idea behind **direct preference optimisation**, or DPO. You still need pairs, a better answer and a worse one. But instead of training a second model to be the judge, you adjust the chatbot directly: make the better answer a bit more likely and the worse answer a bit less likely, while staying close to how it used to behave so that it does not lose its manners.

It is simpler, uses less computer power, and is easier to get working than the long way round.

?? What does DPO do with a pair of answers?
- Deletes the worse one.
- *Raises the likelihood of the preferred answer and lowers that of the rejected one, relative to the starting model.
- Trains a second judge model.
- Averages the two answers.
>> The pair is used directly as a training signal on the chatbot.

## 2
**Direct preference optimisation** (DPO) fine-tunes a language model on [[preference-data]]: triples of a prompt, a chosen answer and a rejected answer.

**The older route** ([[rlhf]]): train a [[reward-models|reward model]] on the pairs, then use reinforcement learning to push the chatbot towards high scores, with a penalty for drifting from the starting model. It works but is delicate, because it needs sampling answers during training, several models in memory and careful tuning.

**The DPO shortcut.** Rafailov and colleagues noticed that the best answer to the penalised reward problem has a closed form: the optimal chatbot's probabilities, compared with the starting model's, tell you the reward. So the reward can be written in terms of the chatbot itself, and the preference data can train the chatbot directly with a classification-style loss.

**What the loss does.** For each pair it compares how much the chatbot has raised the probability of the chosen answer over the starting model's, against how much it has raised the rejected answer. It rewards a bigger gap in favour of the chosen one.

**Where it is used.** Open models, because it is easy to run with ordinary fine-tuning tools ([[fine-tuning]]), and in many labs' post-training recipes.

**What it is not.** It is not unsupervised: it needs pairs. It is also not obviously better than reinforcement learning; it trades flexibility for simplicity.

**How to think about it.** DPO is the "turn a hard training problem into a supervised one" move. It needs preference data and fine-tuning, and it sits beside rewards from [[reward-models]] and [[rlhf]] as a simpler way to the same goal.

?? What does DPO remove from the older preference-training recipe?
- The preference pairs.
- *The separate reward model and the reinforcement-learning sampling loop.
- The language model.
- The need for a starting model.
>> The reward is expressed through the model's own probabilities, so a simple loss on pairs replaces both.

## 3
**The DPO loss.** For a prompt $x$, a chosen answer $y_w$ and a rejected answer $y_l$:

$$\mathcal{L} = -\ln \sigma\!\Big(\beta\big[(\ln \pi(y_w) - \ln \pi_{\text{ref}}(y_w)) - (\ln \pi(y_l) - \ln \pi_{\text{ref}}(y_l))\big]\Big)$$

Here $\pi$ is the model being trained, $\pi_{\text{ref}}$ is the frozen starting model, and $\beta$ (often 0.1) controls how far the model is allowed to move.

**By hand.** Suppose after some training, compared with the reference:

- chosen answer: log-probability has gone up by $+2.0$,
- rejected answer: log-probability has gone down by $-1.0$,
- $\beta = 0.1$.

The bracket is $2.0 - (-1.0) = 3.0$. Multiply by $\beta$: $0.3$. Then $\sigma(0.3) = 1/(1 + e^{-0.3}) = 0.574$ and the loss is $-\ln 0.574 \approx 0.55$.

At the start, both changes are 0, so the bracket is 0, $\sigma(0) = 0.5$ and the loss is $\ln 2 \approx 0.69$. As the model learns, the gap grows, and the loss falls towards 0. If the chosen answer's log-probability went down by 1 and the rejected one's by 3, the bracket is still $+2$, and the loss still falls. Notice that nothing here forces the chosen answer's probability to actually go up.

**Why the reference matters.** Without the reference terms, the model could just make everything chosen-like very probable and wander far from sensible text. The reference anchors it.

**Scale of the signal.** Each pair needs the log-probability of two full answers under two models: four forward passes. The reference's can be computed once and stored.

?? At the start of training, when the model equals the reference, what is the DPO loss for a pair?
- 0
- 1
- *About 0.69
- 2
>> Both log-ratios are zero, so the loss is −ln σ(0) = −ln 0.5 = ln 2 ≈ 0.69.

## 4
```python
import torch, torch.nn.functional as F

def sequence_logp(model, ids, answer_mask):
    logits = model(ids[:, :-1]).logits
    logp = torch.log_softmax(logits, dim=-1).gather(-1, ids[:, 1:, None]).squeeze(-1)
    return (logp * answer_mask[:, 1:]).sum(-1)        # only the answer tokens count

def dpo_loss(policy, ref, chosen, rejected, beta=0.1):
    pw = sequence_logp(policy, *chosen)
    pl = sequence_logp(policy, *rejected)
    with torch.no_grad():
        rw = sequence_logp(ref, *chosen)
        rl = sequence_logp(ref, *rejected)
    margin = beta * ((pw - rw) - (pl - rl))
    return -F.logsigmoid(margin).mean()
```

Libraries such as Hugging Face TRL provide a ready-made trainer. Typical settings: $\beta$ around 0.1, a learning rate much lower than for ordinary fine-tuning (around $10^{-6}$ to $5 \times 10^{-7}$ for full fine-tuning), one to three epochs, starting from a model already tuned on instructions ([[instruction-tuning]]).

**Variants.**

| Method | Change |
|---|---|
| IPO (Azar and colleagues, 2023) | A different loss that guards against overfitting to the pairs |
| KTO (Ethayarajh and colleagues, 2024) | Needs only "good" or "bad" labels, not pairs |
| ORPO (Hong and colleagues, 2024) | Combines supervised tuning and preference loss, no reference model |
| SimPO (Meng and colleagues, 2024) | Uses the average log-probability, no reference model |

**Failure modes and fixes.**

- **Both probabilities can fall.** DPO only enforces a gap, so the chosen answer can become less likely too, which can hurt quality (Pal and colleagues, 2024, for one fix).
- **Length bias**: longer answers tend to win, and the loss can drive verbosity. Length-normalised variants or length-controlled evaluation help.
- **Off-policy data**: if the pairs come from a different model than the one being trained, the signal is weaker. Generating pairs from the current model and re-training, called online or iterative DPO, usually helps.
- **Noisy labels**: filter pairs where judges disagreed, or where the margin is tiny ([[label-noise]]).
- **Evaluate** on held-out preferences, but also on general tasks, to check you have not harmed other skills ([[evals]]).

?? Why can the chosen answer's probability fall during DPO training and still lower the loss?
- The loss ignores the chosen answer.
- *The loss only depends on the gap between the chosen and rejected answers, so both can go down as long as the rejected falls more.
- The reference model changes.
- Probabilities cannot fall.
>> The margin compares two changes, so the absolute level of each is not controlled.

## 5
**The derivation.** Rafailov and colleagues (2023) started from the standard objective of reward minus a penalty for drifting, solved for the best policy, and rearranged to write the reward in terms of the policy. Substituted into the Bradley-Terry model of preferences, this gives the DPO loss. The title's claim that the language model is "secretly a reward model" refers to this equivalence.

**Debate over quality.** Some careful comparisons found that well-tuned online reinforcement learning with PPO can beat DPO on harder tasks such as code, and that DPO can exploit quirks in the preference data (Xu and colleagues, 2024). Others show DPO can match reinforcement learning when data is on-policy. Tang and colleagues (2024) studied how the benefit of online data comes from sampling from the current model.

**Beyond preferences.** The ideas behind DPO have been extended to reasoning, where pairs of correct and incorrect solutions are used (Pang and colleagues, 2024), and to images and speech models. For tasks with checkable answers, direct reinforcement learning from verified rewards has become popular instead ([[rl-verifiable]]).

**Theory.** DPO assumes preferences follow Bradley-Terry and are consistent, but human preferences are noisy and sometimes cyclic. Azar and colleagues (2023) showed that DPO can over-fit when preferences are nearly deterministic, motivating IPO.

Open: how to get DPO's simplicity with online learning's strength, how to avoid length and style shortcuts, and how to learn from preferences that conflict.

?? What did Azar and colleagues (2023) point out about DPO?
- It cannot be run on a GPU.
- *When preferences are nearly deterministic it can over-fit, which motivated the IPO variant.
- It always beats reinforcement learning.
- It needs no reference model.
>> Pushing the probability gap without limit on near-certain preferences leads to over-fitting the pairs.

@@ continued-pretraining
say: Continued pretraining keeps training an already pretrained model on a large amount of specialist text, such as law, medicine or code, so that it learns the field's vocabulary and facts before any fine-tuning.
mixup: Continued pretraining is not fine-tuning. It uses the same next-token objective on a lot of raw text, not a small set of examples of a task, and its main risk is different: the model may forget some of what it knew before.
real: In August 2023 Meta released Code Llama. Rather than training from scratch, its team started from the Llama 2 models and kept pretraining them on code-heavy data, several hundred billion tokens, producing models that were much better at programming than Llama 2 yet still able to handle general text. They then fine-tuned versions of it for following instructions and for filling in code in the middle of a file.

## 1
Imagine a talented all-round doctor who now wants to become a cancer specialist. She doesn't go back to school at age five. Instead, she spends a year reading nothing but cancer research papers, case notes and textbooks, thousands of pages. Afterwards she still knows general medicine, but now speaks the specialist's language fluently and recalls details the generalist never learned.

**Continued pretraining** does this to a language model. Take a model that has already read a large slice of the internet. Then let it read a great deal more of one specialist kind of text, such as legal contracts, financial reports, medical papers or one language it knew little of, doing the same fill-in-the-next-word exercise as before.

The risk is that if she reads only cancer papers for years, she may start to forget how to treat a broken arm. Models can forget too, so the trick is to mix in some general reading as well.

?? What is the main risk of continued pretraining?
- The model learns too slowly.
- *The model may forget some of its general knowledge while focusing on the new field.
- The model cannot read text.
- The model becomes smaller.
>> Training on narrow text can overwrite earlier skills unless some general data is mixed in.

## 2
**Continued pretraining** (also called continual or domain-adaptive pretraining) restarts [[pretraining]] from an existing model's weights and trains further with the same next-token objective, on a new body of text.

**Why do it.**

- **Domain knowledge**: legal, medical, financial or scientific text, so the model knows the terms and facts.
- **Language coverage**: a model strong in English but weak in Arabic or Hindi can be given a large dose of text in that language ([[multilingual]]).
- **Code or maths**: Code Llama and similar models.
- **Freshness**: newer text, so that knowledge is less out of date.
- **Longer context**: training on longer documents to extend the window ([[long-context]]).

**How it differs from related steps.**

| Step | Data | Aim |
|---|---|---|
| Pretraining | Trillions of tokens, broad | General ability |
| Continued pretraining | Billions of tokens, specialist | Add knowledge and vocabulary |
| [[fine-tuning]] | Thousands of examples of a task | Teach a task or style |
| [[rag]] | Not training: documents read at answer time | Supply current facts |

**What it is not.** It is not a quick fix for facts that change daily. For those, retrieval is easier to keep current. And it is not free: it needs real compute and a lot of clean text.

**How to think about it.** It is the middle step: more than a fine-tune, less than a rebuild. The main technical problem is a tension between learning new things and keeping old ones. It rests on [[pretraining]], and on [[lr-schedules]], because restarting training means managing the learning rate carefully. Teams often follow it with [[fine-tuning]] for the final task.

?? Which is a better fit for facts that change every day?
- Continued pretraining each morning.
- *Retrieval, which reads current documents at answer time.
- Fine-tuning once a year.
- Neither can handle changing facts.
>> Retraining is slow and costly, while retrieval simply reads the latest version.

## 3
**How much does it cost?** Use the rule that training takes about $6ND$ operations ([[flops]]). Take a 7-billion-parameter model.

- Original pretraining on 2 trillion tokens: $6 \times 7 \times 10^{9} \times 2 \times 10^{12} = 8.4 \times 10^{22}$.
- Continued pretraining on 10 billion tokens of legal text: $6 \times 7 \times 10^{9} \times 10^{10} = 4.2 \times 10^{20}$.

The second is $4.2 \times 10^{20} / 8.4 \times 10^{22} = 0.5\%$ of the first. Cheap compared with starting again, though still a large job.

**Mixing to prevent forgetting.** Suppose you train on 90% legal text and 10% a general mix. The 10% is called **replay**. In each batch of 100 documents, about 90 are legal and 10 are general, which keeps the model from drifting too far from its general skills.

**The learning rate.** The original run ended with the learning rate near zero. Restarting at a high rate can damage what was learned, a jolt called the stability gap. Restarting at a low rate learns slowly. The usual compromise: **warm up** to a moderate peak, often lower than the original peak, then **decay** again to a small value ([[lr-schedules]], [[learning-rate]]).

| Phase | Learning rate |
|---|---|
| Warm-up, first 1% of steps | 0 up to $1\times10^{-4}$ |
| Main phase | Decays gently, for example cosine |
| End | Around 10% of the peak |

**Reading the result.** Track both specialist and general scores. A good run raises the specialist score a lot and lowers the general one slightly, say a few points. A bad run raises the specialist score and lowers the general one by a lot.

?? Why is a replay of 10% general data mixed in?
- To slow the training.
- *To keep the model from drifting away from, and forgetting, its general skills.
- To make the specialist text shorter.
- To increase the learning rate.
>> Seeing some general text throughout reminds the model of what it already knew.

## 4
```python
# Sketch of a data mixture and learning-rate schedule for continued pretraining
import math, random

mixture = {"legal": 0.80, "general_replay": 0.15, "code_and_math": 0.05}

def lr_at(step, total, peak=1e-4, warmup=500, final_frac=0.1):
    if step < warmup:
        return peak * step / warmup
    t = (step - warmup) / (total - warmup)
    return peak * (final_frac + (1 - final_frac) * 0.5 * (1 + math.cos(math.pi * t)))

def sample_source():
    return random.choices(list(mixture), weights=mixture.values())[0]
```

**What published work suggests.**

- **Domain-adaptive pretraining** (Gururangan and colleagues, 2020): continued pretraining of RoBERTa on domain text (biomedical, computer science, news, reviews) improved results on tasks in those domains, and further training on the task's own unlabelled text helped more.
- **Simple strategies** (Ibrahim and colleagues, 2024): re-warming the learning rate, re-decaying it, and replaying a share of earlier data (about 5% worked well when the new data was similar, and about 25% when it was very different) let models match the quality of retraining from scratch on all the data, at a fraction of the compute.
- **Example systems**: Code Llama (Rozière and colleagues, 2023) from Llama 2; Meditron (Chen and colleagues, 2023) for medicine from Llama 2.

**Practical checklist.**

- **Data**: clean it, remove duplicates, and keep a held-out set from each source ([[dedup]], [[data-quality]]).
- **Tokeniser**: if the domain has many unseen terms, or a new language, check how badly it splits them. Extending the vocabulary is possible but requires extra training of the new embeddings ([[tokeniser]]).
- **Evaluate before and after** on general benchmarks and on your own domain tests, including tasks it should not forget ([[evals]]).
- **Checkpoints**: save often, so you can pick a point before forgetting grows ([[checkpoints]]).
- **Order**: after continued pretraining, apply [[instruction-tuning]] and preference tuning, since base-model changes can undo earlier alignment.
- **Contamination**: make sure benchmark text is not in your domain data ([[contamination]]).

?? Why might the instruction-tuning be done after, not before, continued pretraining?
- Instruction tuning cannot be done twice.
- *Continued pretraining on raw text can undo earlier chat and safety tuning, so those steps are applied afterwards.
- Raw text is more expensive.
- It makes the model smaller.
>> Further next-token training changes the weights, and the assistant behaviour should be built on the final base.

## 5
**Evidence.** Gururangan and colleagues (2020) showed the value of adapting to a domain and to a task. Ibrahim and colleagues (2024) studied continual pretraining of large models across data changes and found that careful learning-rate schedules and replay greatly reduce forgetting. Gupta and colleagues (2023) reached similar conclusions about warming up and replay.

**The forgetting problem.** Neural networks lose old skills when trained on new data. Luo and colleagues (2023) reported forgetting in large models when they were fine-tuned further, and Biderman and colleagues (2024), in "LoRA Learns Less and Forgets Less", compared low-rank adapters with full training, finding that adapters forgot less but also learned less on code and maths.

**When it beats the alternatives.** Wu and colleagues built BloombergGPT (2023) from scratch on a mixture of financial and general text. Whether that beats adapting a strong general model, by continued pretraining or just by good prompting, depends on how special the domain is and how much text is available, and results have been mixed.

**Keeping models current.** Jang and colleagues (2022) studied continual learning for language models, in which knowledge must be updated over time without losing old facts, and found that updating some facts caused others to be forgotten. Yet retrieval and tools solve much of the freshness need more cheaply ([[rag]]).

Open: how to add knowledge without forgetting, how to know in advance how much replay is enough, and how to keep models up to date when the world changes.

?? What did Biderman and colleagues (2024) find when comparing LoRA adapters with full training?
- LoRA learned more and forgot more.
- *LoRA forgot less but also learned less on code and maths.
- They gave identical results.
- LoRA cannot be used on language models.
>> Updating fewer parameters limits both gains and losses, a trade-off between learning and forgetting.

@@ test-time-compute
say: A model can often give better answers if it is allowed to spend more computation while answering, by thinking in longer chains of steps or by trying several times and choosing the best.
mixup: Thinking longer is not free and it is not magic. It helps most on problems with checkable steps, such as maths and code, and a model that is wrong in a confident way can simply be wrong for longer.
real: In September 2024 OpenAI released o1-preview, a model trained to produce a long chain of thought before answering. The company reported that its accuracy on competition maths problems rose steadily as it was allowed to think for longer, a new dial that did not require a bigger model. In the same year, Snell and colleagues at Google DeepMind and Berkeley showed that, on some tasks, giving a smaller model extra thinking time at answer time could match a much larger model that answered straight away.

## 1
Two students sit the same hard maths exam. The first is handed the paper and must write the first answer that comes to mind. The second gets scrap paper and three hours. She writes out her working, checks it, spots a slip, and tries a different method when one fails. She is no cleverer than the first student, but she scores far higher because she was allowed to spend more effort on each question.

AI models have this dial now. Normally, a model reads your question and writes its answer in one go. **Test-time compute** is the extra effort you can let it spend while answering: thinking step by step at length, trying several different solutions and picking the best, or checking its own work.

Effort costs time and money. So a sensible system uses little for easy questions and a lot for hard ones.

?? What is test-time compute?
- The time it takes to train a model.
- *The extra computation a model spends while answering a question, for example by thinking longer or trying several times.
- The cost of building a data centre.
- The speed of the internet connection.
>> It is effort spent at answer time rather than during training.

## 2
For most of the history of language models, improvement came from spending more on **training**: bigger models, more data. **Test-time compute** (also called inference-time compute) is a second way to buy quality: spend more at answer time. Two main forms:

1. **Sequential**: let the model write a long chain of reasoning before the final answer ([[chain-of-thought]], [[reasoning]]). It can check, backtrack and try again within that chain.
2. **Parallel**: sample many independent answers and pick one, by majority vote ("self-consistency") or by scoring them with a verifier or [[reward-models|reward model]] ("best of $n$").

Often the two are combined, along with search over partial solutions ([[beam-search]]).

**Why it works.** Many problems are easier to check than to solve. If a model solves a problem 30% of the time and you can tell when it is right, trying ten times gives a high chance that at least one is right. Longer reasoning also gives the model room to carry out steps that cannot fit in one pass.

**What it is not.** It does not teach the model new facts. A model cannot think its way to knowledge it never had. And without a way to tell good answers from bad, extra attempts can just add up to more wrong answers.

**Why it matters.** It acts as a new axis of [[scaling]]: reasoning models improve with both training compute and thinking time. Costs shift from one-off training to every question ([[cost]], [[latency]]).

**How to think about it.** Training is learning; test-time compute is working through the problem. Thinking before answering is the idea of [[reasoning]], and the way to use more thinking well is to have something that can check answers ([[verification]]).

?? Why does trying ten times help a model that is right 30% of the time on a problem?
- Because it learns from the first nine tries.
- *If you can tell which answer is right, the chance that at least one of ten tries is correct is high.
- Because ten tries are always identical.
- Because it uses more training data.
>> Independent attempts multiply the chances of finding a correct answer, provided you can recognise it.

## 3
**Best-of-$n$ with a checker.** A model solves a problem with probability $p = 0.3$ in one try, and tries are independent. The chance at least one of $k$ tries succeeds is $1 - (1 - p)^k$:

| Tries $k$ | Chance at least one is right |
|---|---|
| 1 | 0.30 |
| 2 | 0.51 |
| 4 | 0.76 |
| 10 | 0.97 |

(For $k = 4$: $1 - 0.7^4 = 1 - 0.2401 = 0.76$. For $k = 10$: $0.7^{10} = 0.028$, so $0.97$.) This only helps if a checker can recognise the right answer, as with unit tests for code.

**Majority vote.** With no checker, take the most common final answer. Suppose a yes-or-no question where each try is right with probability 0.7, and you take three tries. You are right if at least two tries are right:

$$P = 3 \times 0.7^2 \times 0.3 + 0.7^3 = 0.441 + 0.343 = 0.784.$$

So three votes raise 70% to about 78%. Five votes give about 84%. But if the model's chance of being right on a question is below 50%, voting makes it worse: the wrong answer wins more often. Votes help where the model is usually right but occasionally slips.

**Cost.** $k$ tries cost about $k$ times as many tokens. A reasoning chain of 10,000 tokens instead of 500 costs 20 times as much to generate. If a question is worth it, fine. If not, a smaller model answering at once is cheaper.

**Trading off.** Suppose a small model with 8 tries (cost 8 units) gets 76% and a large model with one try (cost 10 units) gets 70%. The small model with thinking wins on both counts. Whether that trade exists depends on the task.

?? A yes-or-no question is answered correctly 70% of the time per try. About how often is a majority of three tries right?
- 70%
- *About 78%
- 90%
- 100%
>> 3 × 0.49 × 0.3 + 0.343 = 0.784.

## 4
```python
from collections import Counter

def best_of_n(prompt, n, generate, score):
    answers = [generate(prompt, temperature=0.8) for _ in range(n)]
    return max(answers, key=score)                     # needs a verifier or reward model

def self_consistency(prompt, n, generate, extract_answer):
    finals = [extract_answer(generate(prompt, temperature=0.8)) for _ in range(n)]
    return Counter(finals).most_common(1)[0][0]        # majority vote
```

**Designing a test-time system.**

| Method | How it spends compute | Needs |
|---|---|---|
| Long chain of thought | More tokens in one answer | A model trained to reason |
| Self-consistency (Wang and colleagues, 2022) | Many answers, vote | A clear final answer to compare |
| Best-of-$n$ with a verifier (Cobbe and colleagues, 2021) | Many answers, pick top-scored | A verifier or reward model |
| Step-level search | Expand and prune partial solutions | A process reward model |
| Revision | Draft, critique, redo ([[self-correction]]) | Reliable self-assessment |

**Findings that guide practice.**

- **Allocate by difficulty**: Snell and colleagues (2024) found that the best strategy depends on how hard the question is. Easy ones are best answered by revising a first attempt; hard ones by broad search. Giving each question a budget matched to its difficulty beat using a fixed budget.
- **Coverage grows steadily**: Brown and colleagues (2024), in "Large Language Monkeys", found that the share of problems solved by at least one of many samples kept rising with the number of samples over several orders of magnitude, when answers could be verified automatically.
- **The verifier is the limit.** Without reliable checking, gains stall: picking the best of many is only as good as the picker.
- **Latency and cost**: reasoning tokens are billed and slow things down. Cap them, cache shared prefixes, and offer users a "thinking budget" setting ([[latency]], [[cost]]).

**Failure modes.** Rambling chains that go in circles, confidently wrong reasoning, and models that "overthink" simple questions, where a longer answer is no better than a short one.

?? Why did Snell and colleagues (2024) recommend matching the compute budget to question difficulty?
- Difficulty does not matter.
- *Different strategies work best on easy and hard questions, and a fixed budget wastes effort on the easy ones.
- Hard questions need no compute.
- It makes the answers shorter.
>> Adaptive allocation gave better results for the same total compute than spending equally on every question.

## 5
**Roots.** Wei and colleagues (2022) showed that prompting a large model to write out its steps improves reasoning ([[chain-of-thought]]). Cobbe and colleagues (2021) trained verifiers for school maths and found that sampling many solutions and picking the best with a verifier beat fine-tuning a larger model. Wang and colleagues (2022) introduced self-consistency.

**A new scaling axis.** Snell and colleagues (2024) argued that for suitable problems, extra answer-time compute can be worth more than the same compute spent on a larger model. Brown and colleagues (2024) found that coverage rose smoothly with sampling budget and that a cheaper model sampled many times could solve more problems than a stronger model sampled once. OpenAI (2024) and DeepSeek (2025) reported reasoning models trained with reinforcement learning whose accuracy rises with the length of their thoughts ([[rl-verifiable]]).

**Doubts.** Wu and colleagues (2024) studied inference scaling laws and the cost of compute-optimal inference. Others found that longer chains are not always better, and that models can reach the right answer early and keep going. Turpin and colleagues (2023) showed that a model's written reasoning may not reflect what actually drove its answer, so a long chain is not always an honest explanation ([[cot-faithfulness]]).

**Effects on the field.** Thinking costs money at the point of use, so efficiency of inference matters more. Training reasoning models and serving them with long outputs strains hardware and shifts demand ([[compute-optimal]]).

Open: how to scale thinking where no automatic checker exists, how to stop wasted or unfaithful reasoning, and the best way to divide effort between training and answering.

?? What did Brown and colleagues (2024) find in "Large Language Monkeys"?
- More samples never help.
- *The share of problems solved by at least one sample kept rising with the number of samples, when answers can be verified.
- Only large models can be sampled.
- Sampling reduces coverage.
>> Repeated sampling kept finding solutions on more problems, which makes verification the key.

@@ rl-verifiable
say: Reinforcement learning on tasks with checkable answers, such as maths and code, lets a model practise by trying, being told automatically whether it was right, and improving, with no human judge or learned scorer in the loop.
mixup: Learning from checkable rewards does not give a model new knowledge out of nothing, and it works only where answers can be verified. Some evidence suggests it mostly makes the model more reliable at things it could already sometimes do, rather than adding abilities it had no chance of showing.
real: In January 2025 DeepSeek published DeepSeek-R1, including a version called R1-Zero trained with reinforcement learning on maths and similar problems where simple rules could check the answer, with no human-written reasoning examples to start from. They reported that its score on the AIME 2024 maths competition rose from around 16% to above 70% during training, and that its answers grew longer as it learned to check and revise its own work.

## 1
Think of learning to play a video game with no instructions and no teacher. You press buttons. Sometimes the score goes up, sometimes you lose a life. Nobody explains why. Yet after thousands of tries, you get good, because the game itself tells you what worked.

For some school problems, the problem itself can tell you whether you got it right. A maths question has a correct answer, so a program can compare yours with it. A coding task has tests, and either they pass or they fail. No teacher is needed to mark it.

**Reinforcement learning from checkable rewards** uses this. A model tries a problem, many times. A program checks each attempt and gives a reward of 1 for right and 0 for wrong. The model is nudged towards the kinds of thinking that earned the reward. Done on a very large number of problems, it teaches a model to work carefully, check itself and try again.

?? Why can maths and code be used to train a model without human markers?
- Computers have strong opinions.
- *Answers can be checked automatically by comparing with the correct answer or running tests.
- They have no wrong answers.
- Humans always check them later.
>> An automatic check gives a reliable reward signal at huge scale.

## 2
**Reinforcement learning with verifiable rewards** (RLVR, a term popularised by the Tülu 3 work from the Allen Institute for AI, 2024) trains a language model by trial and error on problems where a program can verify the answer.

**The loop.**

1. Pick a problem with a known answer, or with tests.
2. Have the model write several attempts, each with its reasoning.
3. A **verifier** checks each final answer and gives a reward, often 1 if correct and 0 otherwise, plus a small reward for following the required format.
4. Update the model so that attempts that earned rewards become more likely ([[policy-gradient]]).
5. Repeat on very many problems.

**Why it matters.** It is how recent reasoning models learned to think at length, double-check and change approach ([[reasoning]], [[test-time-compute]]). Compared with learning from human ratings ([[rlhf]]), the reward cannot be flattered or fooled by confident-sounding style, only by loopholes in the checker.

**What it is not.** It is not unsupervised and it is not limited to maths: any task with a reliable check can use it, such as code, logic puzzles, formatting rules and some games. But where there is no reliable check, such as writing a kind letter, it does not apply directly.

**How to think about it.** Pretraining gives the model its knowledge; verifiable rewards teach it to use that knowledge by practising. It needs [[reasoning]], since the practice is on reasoning problems, and [[policy-gradient]], the learning rule behind it. It leads on to [[rl-agents]], which learn from trying in richer worlds, and the frontier is extending checks to messier tasks.

?? Where does the reward come from in verifiable-reward training?
- A panel of human judges.
- *A program that checks the answer, such as comparing with the known result or running tests.
- The model itself, with no checking.
- A reward model trained on preferences.
>> The check is automatic and objective, so no human judging is needed.

## 3
**Learning from a group of attempts.** One popular method, GRPO (Group Relative Policy Optimisation, from DeepSeek), compares attempts to each other. Take one problem and sample $G = 4$ attempts. The verifier gives rewards 1, 0, 0, 0 (only the first is right).

- Mean reward: $0.25$.
- Standard deviation: the squares of differences are $0.5625, 0.0625, 0.0625, 0.0625$ which sum to $0.75$; dividing by 4 gives $0.1875$, and the square root is $0.433$.
- **Advantage** of each attempt $= (\text{reward} - \text{mean}) / \text{std}$:
  - correct attempt: $(1 - 0.25)/0.433 = +1.73$
  - each wrong attempt: $(0 - 0.25)/0.433 = -0.58$.

The update makes tokens in the correct attempt more likely (positive advantage) and tokens in the wrong attempts less likely (negative advantage). No separate value network is needed, since the group's average serves as the baseline.

**When all attempts are the same.** If all four get 1, or all four get 0, the standard deviation is 0 and every advantage is 0: nothing is learned. So training works best on problems that are neither too easy nor too hard for the model, where it sometimes succeeds. That is why problem selection matters.

**A simple verifier.** For a maths problem with answer 42, the program extracts the text after "Answer:" and compares: "Answer: 42" gets 1, "Answer: 41" gets 0. For code, run the tests: 10 of 10 passed gets 1.

**Why attempts get longer.** If longer attempts that check and revise tend to be right more often, the update favours those, so the model learns to think longer on its own.

?? In the group of four with rewards 1, 0, 0, 0, why is the correct attempt's advantage positive?
- Because it came first.
- *Its reward is above the group's average of 0.25.
- Because it is longest.
- Advantages are always positive.
>> Advantage measures how much better than the group average an attempt did, here (1 − 0.25) divided by the standard deviation.

## 4
```python
import numpy as np, re

def verify_math(output, gold):
    m = re.search(r"Answer:\s*(-?\d+(?:\.\d+)?)", output)
    correct = (m is not None) and abs(float(m.group(1)) - gold) < 1e-6
    formatted = m is not None
    return 1.0 * correct + 0.1 * formatted             # small bonus for following the format

def group_advantages(rewards, eps=1e-6):
    r = np.array(rewards, dtype=float)
    return (r - r.mean()) / (r.std() + eps)             # population std, as in the worked example

print(group_advantages([1, 0, 0, 0]).round(2))          # [ 1.73 -0.58 -0.58 -0.58]
```

A training step: sample $G$ answers per prompt, compute rewards and advantages, then take a policy-gradient step on the log-probabilities of the sampled tokens weighted by the advantage, with a penalty (or clipping) to prevent large jumps from the starting model.

**Making it work.**

| Concern | Practice |
|---|---|
| Verifier quality | Sandbox code execution, handle equivalent answers (`1/2` and `0.5`), run tests with time limits ([[sandbox]]) |
| Reward hacking | Models may special-case tests, edit tests or exploit parser quirks; hold out tests, inspect samples ([[spec-gaming]]) |
| Problem difficulty | Filter out problems that are always solved or never solved |
| Format | A small format reward keeps answers parseable; avoid over-rewarding a style |
| Stability | Clip updates, keep a penalty from the starting model, monitor length and entropy |
| Cost | Sampling many long attempts dominates the cost; generation speed matters ([[serving-engines]]) |

**What to monitor.** Mean reward, answer length, the fraction of problems with mixed outcomes, entropy of the model's choices (a collapse means it has stopped exploring), and accuracy on held-out problems from a different source. Always read examples: rising reward with odd answers usually means a loophole.

**Warm-start or not.** DeepSeek-R1-Zero began with no examples of reasoning; DeepSeek-R1 added a small amount of supervised reasoning data first to improve readability and avoid mixing languages.

?? Why does training work best on problems where the model sometimes succeeds?
- Easy problems are not allowed.
- *If every attempt is right or every attempt is wrong, all advantages are zero and there is nothing to learn from.
- Hard problems are illegal.
- Rewards only exist for successes.
>> Learning comes from differences between attempts, which need a mix of right and wrong.

## 5
**Roots.** Cobbe and colleagues (2021) trained verifiers on grade-school maths. Zelikman and colleagues (2022) proposed STaR, where a model keeps its own reasoning that led to right answers and trains on it. Shao and colleagues (2024) introduced GRPO in DeepSeekMath, and DeepSeek-AI (2025) scaled it in DeepSeek-R1, whose R1-Zero version showed that long, self-checking reasoning can emerge from reward alone. Lambert and colleagues (2024) named the approach RLVR and applied it to instruction following with verifiable constraints as well as maths.

**Does it add new abilities?** Yue and colleagues (2025) compared models before and after this kind of training and found that after many samples, the base model could solve about as many problems as the trained one. Training mainly made correct answers more likely on a single try rather than extending what was possible at all. Others dispute the generality of this, noting that longer training and harder problems may reach beyond the base model. It remains unsettled.

**Beyond maths and code.** Checkable rewards exist in more places than expected: proofs in formal systems that a proof checker verifies, simulations with clear outcomes, and puzzles. For fuzzy tasks, researchers use rubrics scored by another model, or learned verifiers, and hope the checker is hard to fool ([[llm-judge]], [[rubrics]]). Agents can be rewarded by task completion in software environments ([[rl-agents]], [[environments]]).

**Risks.** A weak checker teaches the model to satisfy the checker, not the task. And long chains of reasoning may not reflect what the model actually did ([[cot-faithfulness]]).

Open: how to scale from checkable to unverifiable tasks, how to prevent reward hacking in code and agents, whether this teaches new skills or sharpens old ones, and how to keep reasoning honest.

?? What did Yue and colleagues (2025) find when comparing base and reinforcement-trained models over many samples?
- The trained model was always far more capable.
- *With many samples, the base model could solve about as many problems, so training mostly raised single-try reliability.
- The base model could not solve anything.
- Sampling is useless.
>> It suggested such training sharpens what the model could already sometimes do, rather than adding wholly new problem-solving.

@@ model-merging
say: Models fine-tuned from the same starting point can often be combined by averaging or adding their weights, giving one model with several skills and no extra training.
mixup: Merging is not an ensemble. An ensemble runs several models and combines their answers; a merge combines the weights into one model of the original size. It works only because the models started from the same base, so their weights still line up.
real: In 2022 Mitchell Wortsman and colleagues published "Model soups". Instead of choosing the single best of many fine-tuned image models, they simply averaged the weights of several, and the averaged model, a "soup", did better than any ingredient. Using a very large vision transformer, their best soup reached 90.94% top-1 accuracy on ImageNet, a record at the time, without any extra cost when the model is used.

## 1
Imagine two friends who each learned the same song from the same teacher, then went away and practised different things. One practised the fast, tricky bits. The other worked on singing softly with feeling. When they sing together and blend their voices, the result can be better than either alone, because they still share the same tune underneath.

**Model merging** does this with AI models. Start with one base model. Make two copies, and fine-tune each for a different skill: one for writing code, one for answering in French. Then, instead of running both, blend their settings, number by number, into a single model.

No new training is needed, and the merged model is no bigger than either one. It only works because both copies began as the same model, like two singers who learned the same tune. Two models trained from scratch separately would sing completely different songs, and blending them would give noise.

?? Why does merging work for two fine-tunes of the same base model?
- Because they are always identical.
- *They started from the same weights, so their settings still correspond to each other and can be blended sensibly.
- Because merging adds more layers.
- Because merging retrains the model.
>> A shared starting point keeps the models in the same region of weight space.

## 2
**Model merging** combines the weights of several trained models into one. The most common case: take a base model and several [[fine-tuning|fine-tuned]] versions of it, each good at something, and combine them.

**The main recipes.**

- **Averaging** ("model soups"): the new weights are the average of the models' weights.
- **Task arithmetic** (Ilharco and colleagues, 2022): for each fine-tune, compute the **task vector**, the difference between its weights and the base weights. Add task vectors to the base, or subtract one to remove a behaviour.
- **TIES and DARE**: before adding task vectors, trim small changes and resolve sign conflicts (TIES), or randomly drop many changes and rescale (DARE), so the vectors interfere less.
- **SLERP**: blend two models along a curved path rather than a straight line.

**Why it works at all.** Fine-tuning moves the weights only a short distance from the base. Fine-tunes of the same base tend to sit in a shared low-loss valley, so points between them are also good ([[loss-landscape]]). The space of [[parameters]] is huge, and these shifts are small and often almost independent.

**Where it is used.** Open-model makers blend many fine-tunes; hobbyists merge community models using tools like mergekit; and teams combine a model's chat, code and maths versions.

**What it is not.** It is not an ensemble, it does not add knowledge beyond what the ingredients had, and it does not always work: skills can clash.

**How to think about it.** Each fine-tune is a direction you moved from the base. Merging adds the directions. It needs [[fine-tuning]] to produce the ingredients and an understanding of [[parameters]] and the [[loss-landscape]] to see why a blend is safe. It is a cheap way to combine skills compared with training on all the data together.

?? What is a task vector?
- The prompt used for a task.
- *The difference between a fine-tuned model's weights and the base model's weights.
- A list of tasks.
- The model's output for a task.
>> Subtracting the base from the fine-tune isolates what was learned for the task.

## 3
**Averaging and task arithmetic with three numbers.** Pretend a model has just three weights. The base model has $\theta_0 = (1, 2, 3)$. Two fine-tunes give:

- Model A (code): $(2, 2, 4)$
- Model B (French): $(1, 4, 3)$

**Task vectors**: $\tau_A = A - \theta_0 = (1, 0, 1)$ and $\tau_B = B - \theta_0 = (0, 2, 0)$.

**Averaging the models**: $\tfrac12 (A + B) = (1.5, 3, 3.5)$. Each skill is diluted by half.

**Adding task vectors**: $\theta_0 + \tau_A + \tau_B = (2, 4, 4)$. Both changes are fully kept, since they touched different weights.

**With a scaling factor** $\lambda = 0.5$ on each: $\theta_0 + 0.5\tau_A + 0.5\tau_B = (1.5, 3, 3.5)$, the same as averaging. In general averaging is task arithmetic with $\lambda = 1/n$.

**Interference.** Now suppose a third model C has $\tau_C = (-0.5, 0, 0)$: it moved the first weight the other way from A. Adding $\tau_A + \tau_C$ gives only $+0.5$ on the first weight, so part of A's change is cancelled. TIES merging spots such sign conflicts, elects the sign with the larger total change (here $+$, since $1 > 0.5$) and drops the changes that disagree, so the first weight keeps A's full $+1$.

**Subtracting.** $\theta_0 - \tau_A = (0, 2, 2)$. If $\tau_A$ were a toxic-language task vector, subtracting it would reduce that behaviour. This is the "forgetting by negation" use from task arithmetic.

**Scale in real models.** A 7-billion-parameter model has 7 billion such numbers, and merging touches every one, which takes minutes on a laptop's memory rather than days on a cluster.

?? With base (1, 2, 3), A = (2, 2, 4) and B = (1, 4, 3), what is the plain average of A and B?
- (1, 2, 3)
- (2, 4, 4)
- *(1.5, 3, 3.5)
- (3, 6, 7)
>> Add the models and halve: (3 + 0, 6, 7) / 2 = (1.5, 3, 3.5).

## 4
```python
import torch

def merge(base_sd, tuned_sds, weights):
    """Task arithmetic: base + sum_i w_i * (tuned_i - base). All state dicts must match."""
    out = {}
    for k, v in base_sd.items():
        if not v.dtype.is_floating_point:
            out[k] = v.clone(); continue
        delta = sum(w * (sd[k].float() - v.float()) for sd, w in zip(tuned_sds, weights))
        out[k] = (v.float() + delta).to(v.dtype)
    return out
```

Plain averaging is `weights=[1/n]*n`. Libraries such as **mergekit** (Goddard and colleagues, 2024) implement linear, SLERP, TIES, DARE and others from a short configuration file.

**Methods compared.**

| Method | Idea | Use |
|---|---|---|
| Linear / soup | Average | Fine-tunes of one model on the same task with different settings |
| Task arithmetic | Add scaled task vectors | Combine different skills; remove one |
| TIES (Yadav and colleagues, 2023) | Trim small changes, elect a sign per weight | Many models at once |
| DARE (Yu and colleagues, 2023) | Randomly drop most changes, rescale the rest | Fine-tunes with sparse, redundant changes |
| SLERP | Spherical interpolation | Two models |
| Evolutionary merging (Akiba and colleagues, 2024) | Search over recipes automatically | Hard-to-hand-tune blends |

**Practical advice.**

- **Same architecture and base**: layers must match exactly, and the fine-tunes must share a starting point.
- **Tune the scaling**: try $\lambda$ values between 0.3 and 1.0 and measure on tasks from each ingredient.
- **Test for loss of skills**: a merge can look fine on one benchmark and break another, so check chat format, safety and long outputs ([[evals]]).
- **Safety**: merging a safety-tuned model with an unsafe fine-tune can dilute refusals. Re-test after merging ([[safety-training]]).
- **Merging adapters**: LoRA adapters can be merged into the base, or combined with each other ([[lora]], [[multi-lora]]).
- **Different bases** do not merge directly. Permutation alignment (Git Re-Basin, Ainsworth and colleagues, 2022) tries to match neurons first, but it is far less reliable at scale.

?? Why must the models being merged share a base model and architecture?
- Because licences say so.
- *Weights only correspond to each other if the layers match and the models started from the same point.
- Because merged models must be small.
- Because tokenisers are optional.
>> Averaging different layouts, or independently trained networks, mixes unrelated numbers.

## 5
**Foundations.** The idea of averaging weights is old: Polyak averaging of an optimiser's path, and stochastic weight averaging (Izmailov and colleagues, 2018). Frankle and colleagues (2020) found "linear mode connectivity": networks that share an early part of training can be joined by a straight line with no rise in loss. Neyshabur and colleagues (2020) showed that fine-tunes from one pretrained model land in a shared basin. That is the theory behind merging.

**The methods.** Wortsman and colleagues (2022) introduced model soups, with a greedy recipe that only adds models that help. Ilharco and colleagues (2022) showed task arithmetic. Yadav and colleagues (2023) and Yu and colleagues (2023) cut interference. Akiba and colleagues (2024) at Sakana AI used evolutionary search to find merging recipes, producing a Japanese maths model from a Japanese language model and an English maths model.

**Open model culture.** Because merging needs no GPUs for training, community-made merges often topped open-model leaderboards for a time, which also raised concerns that merged models may be tuned to the test sets, so leaderboards need care ([[contamination]]).

**Why it works so well, and when it does not.** Fine-tuning changes are low-rank and small compared with the base weights, so interference is limited ([[low-rank]]). When tasks need conflicting changes, or the base was trained very differently, merging degrades. Yadav and colleagues showed that interference grows with the number of models merged.

Open: a theory of when skills combine, merging models of different sizes or families, and whether training with merging in mind gives better modular models.

?? What did Wortsman and colleagues (2022) show with model soups?
- Averaging always hurts accuracy.
- *Averaging the weights of several fine-tuned models can beat the best single one, at no extra cost when the model is used.
- Only one model can be fine-tuned.
- Soups must be run as an ensemble.
>> The soup is a single model of the same size, yet it improved on its ingredients.

@@ pipeline-parallel
say: Pipeline parallelism cuts a model into stages of consecutive layers, puts each stage on its own GPU, and passes small batches of data through them like an assembly line.
mixup: Pipeline parallelism is not the same as splitting every layer across GPUs. It gives each GPU whole layers, so GPUs mostly talk only to their neighbours, but the first and last GPUs sit idle while the line fills and drains, a loss called the bubble.
real: In 2018 Yanping Huang and colleagues at Google described GPipe, a method for cutting a network into stages across accelerators and feeding it small micro-batches. They used it to train a 557-million-parameter image classifier that reached 84.4% top-1 accuracy on ImageNet, then the best result for that dataset, and a very large multilingual translation model, showing that a model too big for one device could be trained on several with a modest loss of efficiency.

## 1
Picture a car factory. One worker fits the engine, the next fits the doors, the next paints, the last checks the lights. If a single worker did everything, one car would take a day. On the assembly line, once it gets going, a car rolls out every hour, because every worker is busy on a different car at the same time.

**Pipeline parallelism** turns a huge AI model into an assembly line. The model is a long stack of layers. No single GPU can hold all of them, so you give the first few layers to GPU 1, the next few to GPU 2, and so on. Data flows through the line: GPU 1 does its layers and hands the result to GPU 2.

There is one catch. At the start, only the first worker has anything to do, and at the end only the last. The line is not full until enough cars are on it. Fixing that idle time is the main problem.

?? What does each GPU hold in pipeline parallelism?
- A copy of the whole model.
- *A group of consecutive layers, called a stage.
- A random subset of the words.
- Only the training data.
>> The model is cut by depth into stages, and data passes from stage to stage.

## 2
**Pipeline parallelism** is one way of splitting a model across GPUs ([[model-parallel]]). It divides the layers into $p$ **stages**, each placed on a different device. A batch of data goes through stage 1, then stage 2, and so on for the forward pass, and back through the stages for the backward pass ([[backprop]]).

**Why do it.** A model with hundreds of billions of parameters, plus its optimiser state and activations, does not fit in one GPU's memory. Splitting by layers means each GPU holds only about $1/p$ of the weights.

**Why it is cheap in communication.** Between stages, only the activations at the boundary are sent, a modest amount, and only to the neighbour. That suits slower links between servers, whereas splitting inside layers needs very fast links within a server ([[interconnects]]).

**The bubble.** If one whole batch is pushed through at once, stage 2 waits for stage 1, stage 3 for stage 2, and in the backward pass the same in reverse, so at any moment only one GPU is busy. The fix, from GPipe, is to cut the batch into small **micro-batches** and stream them in, so several GPUs work at once. Some idle time remains at the start and end: the bubble.

**What it is not.** It is not [[data-parallel|data parallelism]], where every GPU holds the whole model and sees different data. Real systems combine them.

**How to think about it.** Pipeline parallelism trades memory for scheduling complexity. It builds on [[model-parallel]], the general idea of splitting a model, and is usually combined with tensor splitting inside a server and data parallelism across copies, as used for the largest training runs. A close cousin for mixtures of experts is [[expert-parallel]].

?? What is the pipeline "bubble"?
- A memory leak.
- *The idle time at the start and end, when some stages have no data to work on.
- A type of activation function.
- A corrupted micro-batch.
>> Early stages finish first and later stages start late, leaving GPUs idle while the line fills and drains.

## 3
**Counting the bubble.** Take $p$ stages and $m$ micro-batches. If each stage takes one time unit per micro-batch, then a forward pass of all micro-batches takes $m + p - 1$ time units, while the useful work is $m$ units per stage. The fraction of time wasted is

$$\text{bubble} = \frac{p - 1}{m + p - 1}.$$

**Four stages.**

| Micro-batches $m$ | Bubble fraction |
|---|---|
| 1 | $3/4 = 75\%$ |
| 4 | $3/7 \approx 43\%$ |
| 8 | $3/11 \approx 27\%$ |
| 32 | $3/35 \approx 8.6\%$ |

More micro-batches shrink the bubble, but each micro-batch is smaller, which can leave GPUs less efficient.

**The schedule drawn out** (forward pass only, $p = 4$, $m = 4$; entries show which micro-batch each stage processes at each time step):

| Time | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Stage 1 | 1 | 2 | 3 | 4 | | | |
| Stage 2 | | 1 | 2 | 3 | 4 | | |
| Stage 3 | | | 1 | 2 | 3 | 4 | |
| Stage 4 | | | | 1 | 2 | 3 | 4 |

Seven time steps for 16 units of work. With four stages busy all the time, it would take 4 steps. So efficiency is $16 / (4 \times 7) = 57\%$, which matches $1 - 3/7$.

**Memory.** GPipe keeps activations for all in-flight micro-batches until the backward pass. Recomputing activations later rather than storing them ([[grad-checkpointing]]) saves memory at the cost of about a third more computation.

?? With 4 stages and 8 micro-batches, about what fraction of time is lost to the bubble?
- 8%
- *About 27%
- 50%
- 75%
>> (p − 1) / (m + p − 1) = 3 / 11 ≈ 0.27.

## 4
```python
# A toy schedule printer: forward pass only
def gpipe_schedule(p, m):
    for t in range(m + p - 1):
        row = []
        for stage in range(p):
            mb = t - stage                      # micro-batch this stage handles now
            row.append(str(mb + 1) if 0 <= mb < m else ".")
        print(f"t={t+1}: " + " ".join(row))

gpipe_schedule(4, 4)
```

**Schedules in practice.**

| Schedule | Idea |
|---|---|
| GPipe (Huang and colleagues, 2018) | All forwards, then all backwards; simple, but memory grows with micro-batches |
| 1F1B / PipeDream (Narayanan and colleagues, 2019) | After the line fills, each stage alternates one forward and one backward, so activations are freed sooner |
| Interleaved 1F1B (Narayanan and colleagues, 2021, Megatron-LM) | Each GPU holds several small chunks of layers, cutting the bubble by the number of chunks at the cost of more communication |
| Zero Bubble (Qi and colleagues, 2023) | Splits the backward pass into two parts so that one can fill idle slots |
| DualPipe (DeepSeek-V3, 2024) | Runs forward and backward from both ends, overlapping computation and communication |

**Design points.**

- **Balance the stages.** The slowest stage sets the pace. Put the embedding table and output layer in the count, since they are heavy. Profile each stage ([[profiling]]).
- **Combine with other splits.** Large runs use "3D parallelism": tensor splitting inside a server (fast links), pipeline across servers, and data parallel across groups. Megatron-Turing NLG, 530 billion parameters, was trained that way ([[data-parallel]], [[fsdp]]).
- **Micro-batches**: pick $m$ at least four times the number of stages as a rule of thumb.
- **Failure modes**: an unbalanced stage idling all the others, a deadlock from mismatched send and receive order, out-of-memory in the first stage under 1F1B (it holds the most activations), and mismatch between weights and activations in older asynchronous schemes ([[failures]], [[debugging-nets]]).
- **Frameworks**: Megatron-LM, DeepSpeed, PyTorch's pipeline APIs, and others.

?? Why does the slowest stage matter so much in a pipeline?
- It uses the most memory.
- *Every stage must wait for it, so it sets the speed of the whole line.
- It holds the training data.
- It changes the learning rate.
>> A pipeline moves at the speed of its slowest stage, so stages must be balanced.

## 5
**The lineage.** Huang and colleagues (2018) introduced GPipe with synchronous updates. Narayanan and colleagues (2019) in PipeDream tried asynchronous updates with several weight versions to remove the bubble, at some cost in statistical behaviour. Narayanan and colleagues (2021) combined tensor, pipeline and data parallelism in Megatron-LM, training models of up to a trillion parameters on thousands of GPUs and reporting efficiency around half of peak at that scale.

**Cutting the bubble.** Qi and colleagues (2023) showed that by separating the backward pass for activations from the backward pass for weights, schedules can reach close to zero bubble in the synchronous setting. DeepSeek-V3's report (2024) described DualPipe, which hides communication behind computation, important for mixture-of-experts models with heavy traffic.

**The debate.** Pipelines are complex to build and debug, and some teams avoid them with sharded data parallelism (ZeRO and FSDP), which splits weights and optimiser state instead of layers ([[fsdp]]). Where networks are fast, that can be simpler. Where the model is huge and links between servers are slow, pipelines still win. The best mix depends on hardware.

**Heterogeneous and decentralised settings.** Work on training over slow, unreliable networks, even over the internet, uses pipeline-style splits because they need little bandwidth, but handling failures and uneven devices is still hard.

Open: schedules that stay efficient with uneven layers (such as mixtures of experts and multimodal models), automatic partitioning, and pipelines that tolerate failures.

?? What did Qi and colleagues (2023) change about pipeline schedules?
- They removed the micro-batches.
- *They split the backward pass into two parts, so one part can fill otherwise idle slots, reaching close to zero bubble.
- They put all layers on one GPU.
- They made stages unbalanced on purpose.
>> Separating the weight-gradient work from the activation-gradient work gives the scheduler freedom to fill idle time.

@@ expert-parallel
say: In expert parallelism, the experts of a mixture-of-experts model live on different GPUs, and each token is sent to the GPUs holding its chosen experts and then returned.
mixup: Expert parallelism is not the same as having many models answer and voting. Each token is routed to only a few experts inside a single model, and the hard part is the traffic and balance: if too many tokens pick the same expert, one GPU is swamped while others sit idle.
real: Mixtral 8x7B, released by Mistral AI in December 2023 with a paper in January 2024, uses eight experts in each layer and sends each token to two of them. It has about 47 billion parameters in total but uses only about 13 billion for any one token. DeepSeek-V3, published in December 2024, goes further: 671 billion parameters in total with about 37 billion used per token, using 256 routed experts per layer, and its report described a custom communication design to keep the traffic between GPUs from becoming the limit.

## 1
Imagine a hospital with specialists: a heart surgeon, a bone doctor, an eye doctor, and so on. A patient arrives, a receptionist decides which two specialists are right, and the patient goes to them. Nobody needs to see every doctor, so the hospital can employ a huge number of specialists and still treat each patient quickly.

Now suppose each specialist works in a different building, in a different city. Each patient must travel to their specialists' buildings, be treated and come back. If everyone needs the same heart surgeon, there is a queue outside one building while the others stand empty.

That is **expert parallelism**. In a mixture-of-experts model, the "specialists" are many small networks, and a router picks a few for every word. The experts are spread across many GPUs, and words are sent to wherever their experts live. The skill is keeping the traffic flowing and every building busy.

?? What is the main difficulty of expert parallelism?
- Experts cannot be trained.
- *Tokens must travel between GPUs, and some experts can get far more tokens than others.
- GPUs cannot hold any experts.
- There is only one expert.
>> Communication and load imbalance are the two costs.

## 2
A **mixture-of-experts** (MoE) layer replaces the single feed-forward network of a transformer block with many smaller ones, the **experts**, plus a **router** that picks a few for each token ([[moe]], [[ffn]]). That lets a model have a very large number of parameters while each token only uses a small share of them.

**The problem.** All those experts do not fit on one GPU. **Expert parallelism** places different experts on different GPUs ([[model-parallel]]).

**What happens to a token.**

1. The router scores the experts and picks the top few for each token, say two.
2. An **all-to-all** exchange sends each token's vector to the GPUs that hold its experts.
3. Each GPU runs its experts on the tokens it received.
4. A second all-to-all sends the results back, and they are combined using the router's weights.

**What it is not.** It is not [[pipeline-parallel|pipeline parallelism]], which splits by layers, or [[data-parallel|data parallelism]], which copies the model. Large MoE training uses all three together.

**Why it matters.** MoE is how several of the largest recent models get high quality at a manageable cost per token ([[cost]], [[throughput]]). But the cost has moved from arithmetic to moving data and balancing load.

**How to think about it.** Expert parallelism is a logistics problem: routing parcels to depots. The model does the same arithmetic as a smaller dense model, but the trucks between depots can become the bottleneck. It builds on [[moe]] and [[model-parallel]]. Balancing load across experts is a hard serving problem: an unbalanced router can leave expensive GPUs idle.

?? Which communication pattern does expert parallelism rely on?
- A single broadcast of all weights.
- *All-to-all exchanges: tokens go to the GPUs holding their experts, and results come back.
- No communication at all.
- Only disk reads.
>> Every GPU sends tokens to every other GPU that holds a chosen expert, then receives results.

## 3
**A small example.** A layer has 8 experts, spread over 4 GPUs (2 experts each). A batch has 16 tokens, and each token chooses its top 2 experts. That is $16 \times 2 = 32$ token-to-expert assignments.

**Perfect balance.** Each of the 8 experts gets $32 / 8 = 4$ tokens, and each GPU gets 8 assignments.

**A skewed router.** Suppose experts 1 and 2, both on GPU 1, are very popular and receive 7 tokens each, while the others get a total of 18 spread across six experts, 3 each. GPU 1 handles 14 assignments while each other GPU handles 6. The layer takes as long as the busiest GPU, so the time is $14/8 = 1.75$ times that of the balanced case, and the other three GPUs are idle part of the time.

**Capacity limits.** To avoid overload, many systems set a **capacity** for each expert:

$$\text{capacity} = \text{capacity factor} \times \frac{\text{tokens} \times k}{\text{experts}}.$$

With capacity factor 1.25: $1.25 \times 32 / 8 = 5$ tokens per expert. An expert asked to take 7 handles 5, and the other 2 are **dropped**, so they skip that expert and pass through unchanged on the skip connection. Dropping loses a little quality.

**Communication volume.** Suppose each token's vector is 4,096 numbers in 16-bit form, so 8 KB. With top-2 routing, a token travels to up to 2 GPUs and returns: about $2 \times 2 \times 8 = 32$ KB per token per layer. For 100,000 tokens per step that is 3.2 GB per layer, per step, moving across the network.

**Balance loss.** To nudge the router to spread tokens evenly, training adds a small penalty that grows when a few experts get most tokens.

?? In the example, why does the skewed router make the layer slower?
- The experts are bigger.
- *The layer finishes when the busiest GPU finishes, and one GPU received more than twice the work of the others.
- The tokens are longer.
- The router uses more memory.
>> Time is set by the slowest participant: 14 assignments against a balanced 8.

## 4
```python
import torch, torch.distributed as dist

def moe_layer(x, router, local_experts, k=2, group=None):
    # x: (T, d) local tokens; experts are split across the ranks of `group`
    probs = router(x).softmax(-1)                          # (T, E)
    w, idx = probs.topk(k, dim=-1)                         # chosen experts per token
    # 1. sort tokens by destination rank and count how many go to each
    # 2. dist.all_to_all_single(...) to ship the token vectors to their experts' GPUs
    # 3. run each local expert on the tokens it received
    # 4. dist.all_to_all_single(...) again to return the outputs
    # 5. combine the k outputs per token with weights w
    ...
```

(Real implementations, in Megatron-LM, DeepSpeed-MoE, and DeepSeek's DeepEP library, fuse these steps into fast kernels.)

**Design choices.**

| Choice | Effect |
|---|---|
| Top-$k$ routing (GShard, Lepikhin and colleagues, 2020; Switch Transformer uses $k=1$, Fedus and colleagues, 2021) | More experts per token costs more traffic and compute |
| Capacity factor | Higher means fewer dropped tokens but more padding and idle time |
| Auxiliary balance loss | Spreads tokens, but too strong a penalty hurts quality |
| Auxiliary-loss-free balancing (DeepSeek-V3) | Adjusts a bias on each expert's routing score to steer load instead |
| Shared experts | A few experts that every token uses, plus many routed ones, as in DeepSeek models |
| Node-limited routing | Each token may go to experts on only a few nodes, capping slow cross-node traffic |

**Practical advice.**

- **Overlap communication with computation**: start sending the next micro-batch while experts compute on this one.
- **Keep expert groups within fast links where possible**: all-to-all over slow links can dominate step time ([[interconnects]]).
- **Serving is harder than training**: batch sizes are small, so each expert sees few tokens, and weights must still be read from memory. Place experts to balance load, replicate hot experts, and use large-batch or disaggregated setups ([[disaggregated]], [[load-balancing]]).
- **Monitor** tokens per expert, the dropped-token rate and time in all-to-all. A rising dropped rate means the router has collapsed onto a few experts.
- **Memory**: all experts' weights must be stored even though few are used for each token, so MoE models need more memory than dense models of the same speed.

?? Why is serving an MoE model harder than serving a dense model of the same compute cost?
- MoE models have fewer parameters.
- *All experts' weights must be held in memory, and small batches mean each expert sees few tokens, so load and communication are harder to balance.
- Routers cannot run at answer time.
- MoE models never use GPUs.
>> Memory and communication, not arithmetic, become the limit.

## 5
**Origins.** Shazeer and colleagues (2017) revived mixtures of experts for deep learning with a sparsely-gated layer in a large recurrent network. GShard (Lepikhin and colleagues, 2020) put thousands of experts across devices in a translation model, and Switch Transformer (Fedus and colleagues, 2021) simplified routing to one expert per token and scaled to a trillion parameters. DeepSpeed-MoE (Rajbhandari and colleagues, 2022) targeted efficient training and serving.

**Open models.** Mixtral (Jiang and colleagues, 2024) showed an eight-expert model could match much larger dense ones. DeepSeek-V3 (2024) used fine-grained experts, shared experts, a new balancing method and its own communication kernels to train a very large model at relatively low reported cost, according to its technical report.

**Do experts specialise?** Jiang and colleagues found that in Mixtral, routing depended more on position and syntax than on topic, so the "specialists" are less like subject experts than the metaphor suggests. Understanding what experts learn is an active question ([[interpretability]]).

**Balance versus quality.** Forcing even loads can hurt what experts learn, and unbalanced routing wastes hardware. Wang and colleagues (2024) proposed loss-free balancing, which DeepSeek-V3 adopted, as a way to avoid the trade-off. Expert-choice routing (Zhou and colleagues, 2022) flips the choice so that each expert picks its tokens, guaranteeing balance at some cost.

**Hardware.** Systems like rack-scale GPU links aim to make all-to-all fast across dozens of GPUs, which suits expert parallelism.

Open: routing that is both balanced and specialised, efficient serving at small batch sizes, and how to scale experts without the network limiting the gains.

?? What did Jiang and colleagues report about Mixtral's experts?
- Each expert handled exactly one subject.
- *Routing depended more on position and syntax than on topic, so experts are not neat subject specialists.
- Experts were never used.
- All tokens went to one expert.
>> The finding challenged the picture of experts as subject specialists.

@@ context-parallel
say: Context parallelism splits one very long sequence across several GPUs, so each holds a slice of the tokens and the GPUs pass keys and values around so that attention can still cover the whole sequence.
mixup: This is not the same as splitting the model or the batch. Every GPU holds the whole model and works on the same sequence, but only a slice of its tokens. The difficulty is that attention needs every token to see every other.
real: Meta's Llama 3.1, released in July 2024, was extended to a 128,000-token context window. Its technical report describes training with several kinds of parallelism at once, including context parallelism, which splits very long sequences across GPUs and is used when training on the longest sequences. The same family of ideas, ring attention, was described in 2023 by Hao Liu, Matei Zaharia and Pieter Abbeel as a way to train on sequences far longer than one device could hold.

## 1
Imagine a class of pupils who must all read one very long book, say a thousand pages, and then answer questions that need facts from anywhere in it. No pupil can carry the whole book, so each is given a hundred pages. When a pupil needs a fact from another part, they cannot just look it up. They need to see other pupils' pages.

A clever method: the pupils sit in a circle. Each turn, every pupil passes their pages to the person on their left. After ten turns, each pupil has seen every page, one block at a time, and has noted what they needed from each block without ever having to hold the whole book at once.

**Context parallelism** is this circle for GPUs. A sequence of a million tokens does not fit in one GPU's memory, so each GPU keeps a slice. The slices of information that attention needs are passed around the ring, so every token can still look at every other token.

?? Why can't one GPU simply handle a million-token sequence?
- GPUs cannot read text.
- *The memory for the stored keys, values and attention work grows with length, and a million tokens overflows one GPU.
- The words are too short.
- The GPU only has one core.
>> Both memory and computation grow rapidly with sequence length.

## 2
**Context parallelism** (also called sequence parallelism in a broad sense) splits the sequence dimension across GPUs. If the sequence has $n$ tokens and there are $P$ GPUs, each holds $n/P$ tokens, along with all the model's weights (or a share of them, if combined with other methods).

**Where it is easy and where it is hard.**

- **Easy**: most parts of a transformer treat each token on its own. The feed-forward network, layer normalisation and the projections for queries, keys and values work token by token, so each GPU can process its own slice with no communication ([[ffn]], [[normalisation]]).
- **Hard**: [[attention]], where each token must compare itself with all earlier tokens, including those on other GPUs.

**The solution**, for example ring attention: each GPU keeps its own queries and passes blocks of keys and values around a ring. At each step, a GPU computes attention between its queries and the key-value block it currently holds, and combines the results with a running softmax. After $P$ steps, every query has seen every key. Communication is overlapped with computation so the GPUs stay busy.

**What it is not.** It is not [[data-parallel|data parallelism]] (different sequences on different GPUs) or [[pipeline-parallel|pipeline parallelism]] (different layers on different GPUs). It splits within a sequence.

**Why it matters.** Training and serving [[long-context]] models: million-token windows need it. The memory per GPU falls with $P$. It is what makes million-token training possible.

**How to think about it.** Attention is all pairs of tokens. Context parallelism cuts the table of pairs into blocks and moves the data to the blocks, rather than building the whole table in one place. It builds on [[long-context]], which creates the need, and [[model-parallel]], the family of ways to split work across GPUs. The tiling it uses is the same idea as [[flash-attention]], spread over devices.

?? In ring attention, what is passed around the ring?
- The model's loss.
- *Blocks of keys and values, while each GPU keeps its own queries.
- The whole sequence.
- Random numbers.
>> Each GPU's queries stay put and meet every block of keys and values in turn.

## 3
**Memory for a million tokens.** Using the earlier estimate for a model with 32 layers and 4,096-wide keys and values in 16-bit form, the key-value data is about 0.5 MB per token ([[kv-cache]]):

- 1,000,000 tokens $\times$ 0.5 MB $\approx$ 500 GB. No single GPU has that.
- Split over $P = 8$ GPUs: about 62 GB each, still large but possible with memory to spare on a big GPU. With $P = 16$, about 31 GB each.

(Training stores activations, which are even larger, but the principle is the same.)

**The ring, step by step.** $P = 4$ GPUs, each with $n/4$ tokens. Call their key-value blocks $K_0, K_1, K_2, K_3$ (GPU $i$ starts with $K_i$ and its own queries $Q_i$).

| Step | GPU 0 uses | GPU 1 uses | GPU 2 uses | GPU 3 uses |
|---|---|---|---|---|
| 1 | $K_0$ | $K_1$ | $K_2$ | $K_3$ |
| 2 | $K_3$ | $K_0$ | $K_1$ | $K_2$ |
| 3 | $K_2$ | $K_3$ | $K_0$ | $K_1$ |
| 4 | $K_1$ | $K_2$ | $K_3$ | $K_0$ |

After 4 steps, every GPU has used every block exactly once. Each step, blocks move one place round the ring while compute happens, so transfer time hides behind computation if each block's attention takes longer than the transfer.

**Combining pieces of softmax.** A softmax over all keys cannot be computed from separate blocks by averaging. Instead each GPU keeps, for every query, a running maximum and a running sum of exponentials, and rescales them when a new block arrives, as FlashAttention does. The final result is exactly the same as normal attention.

**Causal imbalance.** With a causal mask, a query in a late slice must attend to many earlier blocks, while a query in the first slice attends only to its own block. GPU 0 would finish early and wait. A fix: give each GPU two pieces, one from the start and one from the end of the sequence, so work is even.

?? Why does the final result equal ordinary attention even though the keys are processed in blocks?
- Because blocks are averaged.
- *Each GPU keeps running softmax statistics (maximum and sum) and rescales them as new blocks arrive, so the combined result is exact.
- Because the keys are all identical.
- Because the softmax is skipped.
>> The online softmax update gives the same numbers as computing everything at once.

## 4
```python
import torch

def ring_attention_step(q, k_blk, v_blk, m, l, o, scale):
    # one block of keys/values arrives; update running max m, sum l, and output o
    s = (q @ k_blk.transpose(-1, -2)) * scale          # scores against this block
    m_new = torch.maximum(m, s.max(-1, keepdim=True).values)
    p = torch.exp(s - m_new)
    correction = torch.exp(m - m_new)                  # rescale what we had before
    l = l * correction + p.sum(-1, keepdim=True)
    o = o * correction + p @ v_blk
    return m_new, l, o                                 # after all blocks: output = o / l
```

Between steps, `torch.distributed` send and receive calls (or collective operations) pass the key-value blocks to the next GPU while the current block is being computed.

**Alternatives and combinations.**

| Approach | Idea | Trade-off |
|---|---|---|
| Ring attention (Liu and colleagues, 2023) | Pass key-value blocks around a ring, overlapped with compute | Scales to any length; needs fast point-to-point links |
| DeepSpeed Ulysses (Jacobs and colleagues, 2023) | All-to-all to switch from splitting by tokens to splitting by attention heads | Simple and fast, but limited by the number of heads |
| Megatron context parallelism | Ring-style exchange with load-balanced splits, combined with tensor and pipeline parallelism | Used for long-context stages of production training |
| Hybrids | Ulysses within a node and ring across nodes | Matches the hardware's links |

**Practical points.**

- **Combine with others**: long-context training uses data, tensor, pipeline and context parallelism together. Order the groups so that the most communication-heavy ones sit on the fastest links ([[interconnects]], [[data-parallel]]).
- **Use the efficient kernel**: ring attention needs per-block attention that returns the running statistics, as FlashAttention-style kernels do ([[flash-attention]]).
- **Grouped-query attention** shrinks keys and values, which cuts the traffic in the ring ([[gqa]]).
- **Staged training**: Llama 3 first trained on shorter sequences, then extended gradually to 128,000 tokens, because long sequences are costly and need only a small share of training ([[continued-pretraining]]).
- **Debugging**: check that results match a single-GPU run on a small sequence, to a tolerance; watch for idle time from uneven splits and for communication that is not hidden behind compute ([[profiling]]).

?? Why is a hybrid of Ulysses and ring attention sometimes used?
- Ulysses never works.
- *Ulysses suits fast links within a server, while the ring suits passing blocks between servers, so each is used where it fits the hardware.
- Rings cannot cross servers.
- Hybrids use no communication.
>> Matching each method to the speed of the links keeps communication from becoming the bottleneck.

## 5
**Origins.** Li and colleagues (2021) proposed sequence parallelism for transformers, an early method using ring-style exchange of keys and values. Korthikanti and colleagues (2022) used a different "sequence parallelism" in Megatron-LM, splitting the token dimension in the non-attention parts to save activation memory, which is easy to confuse with the context parallelism here. Liu, Zaharia and Abbeel (2023) described Ring Attention with blockwise transformers, and Liu and colleagues (2024) followed with work on very long video and language sequences.

**Efficiency.** Jacobs and colleagues (2023) introduced DeepSpeed Ulysses, using all-to-all communication. Later work compares the two, and Fang and Zhao (2024) and others designed hybrids that match the network's shape. Balancing work under a causal mask has led to striped and zigzag layouts of tokens.

**Beyond attention.** Methods that avoid the quadratic cost, such as state-space models, lessen the pressure for splitting, but hybrids still need it ([[ssm]]). Another line, sparse or approximate attention, reduces what must be shared, at some loss of exactness.

**Serving long contexts.** At answer time, the key-value cache for a long prompt may not fit in one GPU, so the same splitting is used to process very long prompts, with the cache spread over devices ([[kv-cache]], [[paged-attention]]).

**Open questions.** Which parallel layout is best for each hardware generation, how to keep communication hidden as models and sequences grow, and whether models trained on long sequences truly use them well ([[long-context]]).

Open: scaling to tens of millions of tokens, balancing irregular workloads such as many documents packed together, and reducing the memory that long sequences need in the first place.

?? What is easy to confuse with context parallelism in the literature?
- Data parallelism only.
- *Megatron's "sequence parallelism", which splits tokens in the non-attention parts to save activation memory.
- Pipeline parallelism only.
- Tokenisation.
>> Similar names are used for two different ways of splitting along the sequence.

@@ cluster-schedulers
say: A cluster scheduler, such as Slurm or Kubernetes, keeps the queue of jobs and decides which job gets which GPUs and when, so that expensive machines stay busy and teams share them fairly.
mixup: A scheduler does not run your code faster. It decides when and where your job starts. A job that asks for 64 GPUs may wait in the queue for days, and a badly configured scheduler can leave GPUs idle while jobs wait.
real: Meta's report on training Llama 3, published in July 2024, describes training its largest model on 16,384 H100 GPUs. During a 54-day stretch of that training the team counted 466 job interruptions, 419 of them unexpected, and faulty GPUs were the largest single cause. Keeping a job of that size running meant automatic detection, replacement of bad machines and quick restarts from saved checkpoints, all of which depend on what the cluster's software does when something fails.

## 1
Think of a busy restaurant with a host at the door. Tables are the scarce thing. Parties arrive: a couple, a family of six, a group of twenty who have booked. The host decides who sits where and when. A party of twenty cannot be seated at five separate tables across the room; they need tables together, so the host must clear a space and hold it. Sometimes a small party can sit in a gap that would otherwise sit empty, as long as they leave before the big group arrives.

A **cluster scheduler** is the host for a room full of GPUs. People submit jobs: "I need 64 GPUs for two days". The scheduler keeps a queue, tracks which GPUs are free, and decides which job starts next and where. Its goals pull against each other: keep the expensive machines busy, treat every team fairly, and let urgent work jump the queue.

The scheduler does none of the AI work. It makes sure the right GPUs are ready, together, at the right time.

?? What does a cluster scheduler decide?
- How accurate a model will be.
- *Which job runs on which GPUs, and when.
- What data a model learns from.
- How many words a model reads.
>> It allocates machines among waiting jobs.

## 2
A **cluster** is a group of machines with GPUs joined by fast networks ([[clusters]]). A **scheduler** is the software that manages who may use them. The two names you will meet most are:

- **Slurm**: the long-standing choice for research clusters and supercomputers. You write a batch script saying how many nodes and GPUs and for how long, and submit it. Slurm queues it and starts it when resources are free. It began at Lawrence Livermore National Laboratory in the early 2000s.
- **Kubernetes**: designed for running services in containers, now widely used for AI as well, often with add-ons for queueing and GPU handling ([[kubernetes]], [[gpus-on-k8s]]). Its design descends from Google's internal system Borg.

**What a scheduler does.**

1. **Queues** jobs and orders them by priority and fairness.
2. **Matches** each job's request (GPUs, memory, time, location on the network) to free machines.
3. **Starts, monitors and stops** jobs; restarts or reports failures.
4. **Enforces sharing**: quotas for teams, limits on job length, priorities.

**What it is not.** It is not the training framework: PyTorch or JAX decides how the model is split across GPUs ([[parallelism]]); the scheduler just supplies the machines.

**Why it matters.** GPUs are the costliest part of AI work. If a cluster of 1,000 GPUs runs at 60% use, 400 of them are idle on average. Better scheduling is often cheaper than buying more hardware ([[compute]], [[cost]]).

**How to think about it.** Scheduling is an old problem of packing and fairness, made harder by two features of AI work: jobs need many GPUs at once (all-or-nothing) and often need those GPUs close together on the network. It builds on [[clusters]] and, on the container side, on [[kubernetes]]. Sharing scarce GPUs fairly across teams is a constant struggle.

?? Which of these is NOT something the scheduler does?
- Queue jobs by priority.
- Match jobs to free GPUs.
- *Decide how the neural network is split into layers.
- Restart or report failed jobs.
>> How the model is split belongs to the training framework; the scheduler allocates machines.

## 3
**Why all-or-nothing matters (gang scheduling).** A cluster has 12 free GPUs. Two jobs, A and B, each need 8 GPUs at once to start training. A simple scheduler that places one worker at a time might give A six GPUs and B six GPUs. Now each holds half of what it needs, neither can start and neither lets go. Nothing runs and all 12 GPUs sit idle, a deadlock.

A **gang scheduler** starts a job only when all its workers can be placed together. Here it would start A on 8, leave 4 free, and keep B waiting.

**Backfilling.** A 16-GPU cluster. Job 1 is running on 8 GPUs and will finish in 2 hours. Job 2, next in the queue, needs 16 GPUs, so it must wait 2 hours. Job 3 needs 4 GPUs for 1 hour. Because Job 3 will finish before Job 2 could start, it can run now in the idle space without delaying Job 2. That is backfilling, and it only works if users give honest time limits.

**Fair share.** Suppose team X has a quota of 400 GPUs and team Y 600, in a 1,000-GPU cluster. If Y is idle, X may borrow beyond its 400. When Y submits work, a scheduler may **preempt**, stop, X's borrowed jobs to give Y its share. X's jobs should be able to save a checkpoint and resume ([[checkpoints]]).

**Placement matters.** Eight GPUs in one server talk over very fast links; GPUs in different servers talk over slower network links ([[interconnects]]). A 16-GPU job placed on two servers of 8 will run well; spread across 16 servers with 1 GPU each, it may be several times slower. Topology-aware scheduling places jobs where the links are fastest.

**Utilisation.** If a cluster delivers 800 useful GPU-hours out of 1,000 available in a day, utilisation is 80%.

?? Why can two jobs that each need 8 GPUs deadlock on a 12-GPU cluster without gang scheduling?
- Because 12 is an odd number.
- *Each can grab 6 GPUs, so neither has enough to start and neither releases what it holds.
- Because the jobs are too short.
- Because GPUs cannot be shared.
>> Holding partial resources while waiting for the rest blocks everyone.

## 4
**A Slurm job.**

```bash
#!/bin/bash
#SBATCH --job-name=pretrain
#SBATCH --partition=gpu
#SBATCH --nodes=4
#SBATCH --gpus-per-node=8
#SBATCH --ntasks-per-node=8
#SBATCH --time=48:00:00
#SBATCH --output=logs/%x-%j.out

srun python train.py --config configs/base.yaml
```

Useful commands: `sbatch job.sh` to submit, `squeue -u $USER` to see the queue, `scancel <id>` to cancel, `sinfo` to see node states.

**Kubernetes for AI jobs.** The default Kubernetes scheduler places pods one by one. For training you add:

- **Gang scheduling**: Volcano or the scheduler plugins' PodGroup, so all pods start together or not at all.
- **Queueing and quotas**: Kueue, a Kubernetes project, lets teams submit to queues with resource quotas, borrowing and preemption.
- **Operators**: Kubeflow Training Operators and Ray's KubeRay create and manage groups of worker pods.

| Concern | Slurm | Kubernetes with add-ons |
|---|---|---|
| Typical user | Researchers running big batch jobs | Platform teams running mixed training, serving and tools |
| Gang scheduling | Built in | Needs an add-on |
| Containers | Possible (Pyxis, Apptainer) | Native |
| Serving long-lived services | Awkward | Natural |
| Autoscaling | Limited | Strong |

Some organisations run both, or run Slurm on top of Kubernetes.

**Practical advice.**

- **Fail fast and resume**: save checkpoints often, make jobs restartable, and let the scheduler requeue them automatically ([[checkpoints]], [[failures]]).
- **Health checks** before and during jobs, such as a quick GPU and network test on each node, catch bad machines before they ruin a large run.
- **Backfill-friendly requests**: ask for a realistic time limit, not the maximum.
- **Measure**: track queue wait time, GPU utilisation and memory use per team; idle reserved GPUs are the commonest waste ([[monitoring]], [[mfu]]).
- **Right-size serving and notebooks**: a notebook holding 8 GPUs overnight is a typical culprit ([[gpu-sharing]]).

?? Why should you request a realistic time limit rather than the maximum?
- Because the scheduler charges per minute requested.
- *Accurate limits let the scheduler backfill small jobs into gaps without delaying large ones.
- Because longer jobs run slower.
- Because it changes the number of GPUs.
>> Backfilling depends on knowing when running jobs will finish.

## 5
**Origins.** Slurm (Yoo, Jette and Grondona, 2003) grew out of the need for a simple, scalable resource manager at a national laboratory. Verma and colleagues (2015) described Google's Borg, which ran its production jobs across clusters and was the ancestor of Kubernetes. Both were built for CPU workloads and have been bent towards GPUs and tightly coupled training.

**What AI changed.** Large training jobs need thousands of GPUs at once, at a fixed network distance from each other, and a single failure stops the whole job. Reports from large runs show failures are frequent: Meta's Llama 3 paper listed hundreds of interruptions in two months. So schedulers now do health checks, rapid replacement of nodes and automatic restarts. Jiang and colleagues (2024) described how ByteDance's MegaScale found and fixed faults in training on more than 10,000 GPUs.

**Fairness and efficiency.** Research systems such as Gandiva (Xiao and colleagues, 2018), Themis (Mahajan and colleagues, 2020) and others explored time-slicing GPUs among deep-learning jobs and fairness measures designed for them, while Gavel (Narayanan and colleagues, 2020) handled clusters mixing several GPU types. Production systems have taken parts of these ideas.

**Inference changes the mix.** Serving jobs need low latency and elastic scaling, while training wants big, steady blocks. Sharing a cluster between them raises new questions: when to preempt training for traffic spikes, and how to keep serving fast ([[autoscaling]], [[latency]]).

**Open problems.** Scarce GPUs make fair sharing a constant struggle between teams. Open questions include: how to schedule across several sites and clouds, how to predict job run time and failures, how to use cheap but interruptible capacity, and how to make large-scale jobs tolerate failures without restarting from scratch.

?? What did the Llama 3 report show about large training runs?
- Failures are very rare.
- *Interruptions are frequent at 16,000 GPUs, so automatic detection, replacement and restart are needed.
- Schedulers are not needed.
- Only CPUs fail.
>> Hundreds of interruptions in 54 days made fault handling a core scheduling concern.

@@ gpus-on-k8s
say: With a device plugin, the right drivers and some node labelling, Kubernetes can treat a GPU as a countable resource that a container asks for, in the same way it asks for CPU or memory.
mixup: Asking for a GPU in Kubernetes does not give you a slice of one. By default, the resource nvidia.com/gpu is counted in whole units: a pod gets one or more entire GPUs. Sharing a GPU between pods needs extra features such as time-slicing, MPS or MIG, each with its own trade-offs.
real: In 2021 OpenAI wrote about running a single Kubernetes cluster of 7,500 nodes, used for large machine-learning jobs including work on models like GPT-3. The team described the problems met at that size: networking, the cluster's database, and the scheduler's handling of jobs that must start together. It is an example of ordinary Kubernetes, with careful tuning, serving as the platform for some of the largest training runs of the time.

## 1
Imagine a shared workshop with a few very expensive machines, say a huge 3D printer. The workshop manager keeps a list: "3 printers, 2 free". When a craftsperson arrives, they say: "I need one printer", and the manager points them to a free one, ticks it off and later ticks it back on. Without such a system, craftspeople would wander in and fight over the printers.

**Kubernetes** is a manager like that for software containers. It already knows how to hand out ordinary things: "this container gets half a CPU and 2 GB of memory". For GPUs, it needs a little help to learn that the printers exist. A small helper program on each machine tells Kubernetes "this machine has 8 GPUs", and from then on a container can simply ask for "1 GPU" and Kubernetes finds a machine with one free.

The GPU is handled as an item to be counted, reserved and returned, just like CPU and memory.

?? What does the helper program on each machine tell Kubernetes?
- How to write code.
- *How many GPUs the machine has, so containers can ask for them.
- Which model to train.
- How much a GPU costs.
>> The device plugin advertises GPUs as a resource the scheduler can count.

## 2
[[kubernetes]] schedules containers using resources such as CPU and memory. GPUs are not built in, so three pieces make them work:

1. **Drivers and container toolkit** on each GPU node, so containers can see and use the GPU.
2. **A device plugin** that runs on each node and reports the GPUs to Kubernetes as a resource called `nvidia.com/gpu` (for NVIDIA cards; AMD and Intel have their own).
3. **Scheduling rules**: pods request GPUs, and the scheduler places them only on nodes with enough free.

In practice many teams use the **NVIDIA GPU Operator**, which installs and manages the drivers, toolkit, plugin and monitoring components as a package.

**What it looks like to the user.** A pod asks for `nvidia.com/gpu: 1` in its resource limits. Kubernetes finds a node with a free GPU, starts the container there and gives it that GPU.

**Keeping things tidy.**

- **Node pools** group GPU machines of the same type, kept separate from cheap CPU machines.
- **Taints and tolerations** keep ordinary pods off expensive GPU nodes, so only pods that ask for GPUs land there.
- **Labels** let pods choose a GPU type, such as a particular model.

**What it is not.** It is not automatic sharing. The default is whole GPUs.

**Why it matters.** GPUs are costly, and idle GPUs are expensive waste. Running GPU work on Kubernetes gives teams one platform for training, serving and tools ([[cluster-schedulers]]). Better GPU sharing on Kubernetes cuts idle capacity.

**How to think about it.** Kubernetes gives GPUs the same treatment as other resources: declare, request, schedule. The twist is that GPUs are scarce, large and indivisible by default, so waste is easy. It builds on [[kubernetes]] and on understanding [[gpu|GPUs]], and it leads to [[gpu-sharing]], the techniques for dividing a GPU among several workloads.

?? Why are taints used on GPU nodes?
- To make GPUs run faster.
- *To keep ordinary pods that do not need GPUs from occupying expensive GPU machines.
- To label GPUs by colour.
- To prevent training.
>> Only pods that tolerate the taint, typically those requesting GPUs, can be placed there.

## 3
**Whole-GPU counting.** A node has 8 GPUs. Pods ask for GPUs:

| Pod | Requests | Free after placing |
|---|---|---|
| A | 2 | 6 |
| B | 4 | 2 |
| C | 1 | 1 |

A pod asking for `nvidia.com/gpu: 0.5` is rejected: extended resources must be whole numbers.

**Fragmentation.** The cluster has two nodes with 8 GPUs each. After some jobs finish, node 1 has 3 free GPUs and node 2 has 3 free GPUs. A new training pod needs 4 GPUs on the same node, so that they can use the fast links between them. Six GPUs are free in total, yet the pod cannot start. This is fragmentation, a common source of idle capacity. Fixes include packing small jobs onto the same nodes, and moving jobs to make room.

**Sharing, three ways.**

| Method | How it shares | Isolation |
|---|---|---|
| Time-slicing | Pods take turns on the GPU; plugin advertises, say, 4 replicas per physical GPU | None: memory is shared, and one pod can crowd out another |
| MPS (Multi-Process Service) | Several processes run at the same time on one GPU | Limited: some resource limits, but faults can spread |
| MIG (Multi-Instance GPU) | Hardware divides some GPUs into separate instances | Strong: each has its own memory and compute |

**MIG counted.** An A100 40 GB can be divided into up to 7 instances of the smallest profile, called 1g.5gb: each has 5 GB of memory and one seventh of the compute slices. Seven small inference services that each need under 5 GB can share one card, instead of using 7 whole GPUs at one seventh load each.

**Utilisation check.** A small model uses 10% of a GPU's compute. On whole GPUs, 10 such services need 10 GPUs and waste 90% of each. Packed 10 to a card, they need one.

?? A pod asks for 0.5 of a GPU with the standard NVIDIA resource. What happens?
- It gets half a GPU.
- *It is rejected, because GPUs are counted in whole numbers unless sharing features are configured.
- It gets two GPUs.
- It runs on a CPU.
>> Extended resources like nvidia.com/gpu must be integers.

## 4
**A pod that uses a GPU.**

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: trainer
spec:
  restartPolicy: Never
  tolerations:
  - key: nvidia.com/gpu
    operator: Exists
    effect: NoSchedule
  nodeSelector:
    nvidia.com/gpu.product: NVIDIA-H100-80GB-HBM3     # label published by GPU feature discovery
  containers:
  - name: train
    image: myorg/trainer:1.4
    command: ["python", "train.py"]
    resources:
      limits:
        nvidia.com/gpu: 4
```

Extended resources are requested through `limits`; the request is taken to equal the limit.

**Time-slicing configuration** for the device plugin:

```yaml
version: v1
sharing:
  timeSlicing:
    resources:
    - name: nvidia.com/gpu
      replicas: 4
```

**The GPU Operator** deploys: the driver, the container toolkit, the device plugin, GPU Feature Discovery (which labels nodes with model and memory), DCGM Exporter (metrics) and a MIG manager.

**Choices and trade-offs.**

| Need | Approach |
|---|---|
| Big training, many GPUs per job | Whole GPUs, gang scheduling, topology-aware placement, fast network (RDMA) ([[interconnects]]) |
| Many small inference services | MIG for hard isolation, or time-slicing for simplicity ([[gpu-sharing]]) |
| Notebooks and experiments | Time-slicing or MIG, with limits on idle time |
| Mixed GPU types | Labels and node pools; request by product label |
| Better allocation model | Dynamic Resource Allocation (DRA), a newer Kubernetes API that lets pods describe the device they need in more detail and share it explicitly |

**Debugging checklist.**

- Pod stuck in `Pending`: `kubectl describe pod` and read the events. Usual causes: not enough free GPUs, a missing toleration, or a node selector no node matches.
- `nvidia-smi` inside the container fails: check the driver, the container toolkit and the runtime class.
- GPUs show as allocated but idle: look at utilisation metrics from DCGM; find pods holding GPUs without using them ([[monitoring]]).
- Training jobs that start only partly: use gang scheduling ([[cluster-schedulers]]).
- Version mismatch between driver and CUDA library in the image ([[cuda]]).
- **Cost control**: autoscale GPU node pools and scale to zero when no pods need them ([[autoscaling]], [[scale-to-zero]]).

?? Why does a Pending GPU pod often show "insufficient nvidia.com/gpu" in its events?
- The pod has the wrong colour.
- *No node has enough free GPUs of the requested kind, or taints and selectors rule out the nodes that do.
- The image is too large.
- Kubernetes has no GPU support.
>> The scheduler found no node that satisfied the GPU request and placement rules.

## 5
**What a large cluster needs.** OpenAI's account of a 7,500-node Kubernetes cluster (2021) describes limits that appear at scale: the cluster's key-value store, networking, and the scheduler's treatment of jobs whose pods must start together. Their solutions included custom scheduling and tuning, not a different system. Many large clouds report similar work to make GPU Kubernetes behave at scale.

**Better sharing.** Whole-GPU allocation is a blunt tool. Time-slicing has no isolation, and MIG has fixed shapes and is only on some cards. Research and products explore dynamic sharing: fractional GPUs through software layers, as in the open-source projects and commercial tools that intercept GPU calls, and Kubernetes's Dynamic Resource Allocation, which makes devices first-class objects that can be described, shared and claimed. Studies of GPU clusters, such as Weng and colleagues (2022) on Alibaba's, found large amounts of idle GPU capacity from small, spiky jobs, which motivates sharing.

**Beyond one vendor.** Kubernetes can schedule GPUs from several makers through device plugins, which helps teams using a mix of hardware, though software stacks differ ([[ai-chips]]).

**Training versus serving.** Kubernetes is natural for serving, where autoscaling and rolling updates matter. For giant training runs, many labs prefer Slurm or custom systems, or Kubernetes with heavy additions ([[cluster-schedulers]], [[model-servers]]).

**Open problems.** Fragmentation, sharing with strong isolation and low overhead, topology-aware placement, and faster recovery when a GPU fails mid-job. Better GPU sharing on Kubernetes cuts idle capacity, but it needs the scheduler to understand not just counts but memory, bandwidth and network position.

?? What did studies of production GPU clusters, such as Weng and colleagues (2022), find?
- GPUs are always fully used.
- *Large amounts of GPU capacity sat idle because of small, spiky jobs, which motivates sharing.
- GPU clusters never fail.
- Kubernetes cannot see GPUs.
>> Whole-GPU allocation wastes capacity when jobs use only a part of a GPU.

@@ datacentres
say: An AI data centre is a building of racks of GPUs, power supply and cooling, built around the chips, and the limit on how fast it can grow is now more often electricity and cooling than chips.
mixup: A data centre is not just a big room of computers. For AI, the building is designed around power density, cooling and network layout. A rack of AI servers can draw several times the electricity of an ordinary rack, so older buildings often cannot host them.
real: In April 2025 the International Energy Agency published a report on energy and AI. It estimated that data centres used about 415 terawatt-hours of electricity in 2024, roughly 1.5% of the world's total, and that this could rise to around 945 terawatt-hours by 2030, with AI a major driver. In the Gulf, a one-gigawatt AI cluster in Abu Dhabi, called Stargate UAE, was announced in May 2025 with a first phase of 200 megawatts planned for 2026.

## 1
Think of a power station that happens to be shaped like a warehouse, and turns electricity into thinking. Rows and rows of tall cabinets, called racks, stand in cool halls. Each holds computers with powerful chips. Huge cables bring in electricity, thick pipes carry cold water or air to take away the heat, and bundles of fibre link every machine to every other.

An **AI data centre** is that building. What matters most about it is not the floor space but how much electricity can be delivered and how much heat can be removed. A modern AI chip uses as much power as a small electric heater, and a hall of tens of thousands of them uses as much as a town.

That is why people now talk about AI in megawatts and gigawatts, not only in chips. Without enough power and cooling, the best chips cannot be switched on.

?? What limits how fast AI data centres can be built, increasingly?
- A shortage of floor paint.
- *The supply of electricity and the ability to remove heat, as well as chips.
- The number of words in English.
- The colour of the racks.
>> Power, cooling and grid connection are now often the binding limits.

## 2
A **data centre** is a facility housing computers, power systems, cooling and networks. An AI data centre is designed around GPU clusters ([[clusters]]).

**The main parts.**

- **Power**: grid connection, transformers, backup batteries and generators. Capacity is measured in megawatts (MW). One gigawatt (GW) is 1,000 MW.
- **Racks and servers**: GPU servers, often eight GPUs each, mounted in racks.
- **Network**: fast links inside racks, between racks and between buildings ([[interconnects]]).
- **Cooling**: air, or liquid pipes to the chips, to remove the heat that all that electricity becomes.
- **Site**: land, grid access, water, and permission to build.

**A key number: PUE.** Power usage effectiveness is total facility power divided by the power used by the computers themselves. A PUE of 1.2 means for every 100 units used by chips, 20 more go to cooling and losses. Good modern sites reach about 1.1 to 1.2.

**Why AI is different.** Ordinary racks draw around 5 to 15 kilowatts. A rack of the newest AI servers can draw well over 100 kilowatts and needs liquid cooling. Training clusters also need all their GPUs close together, so the network is short and fast.

**Why it matters.** Electricity supply, not only chip supply, decides how much AI a country or company can run. It ties AI to energy policy, water use and local communities, and gives rise to ideas such as [[sovereign-ai]]: countries wanting compute within their borders ([[compute-governance]], [[energy]]).

**What it is not.** It is not the same as "the cloud" in the abstract: a model's answer comes from a real building somewhere, using real power.

**How to think about it.** Think in a chain: electricity in, computation, heat out. Each step has a limit. It builds on [[clusters]], which define what must be housed, and it feeds [[sovereign-ai]], where nations plan data centres for their own compute.

?? What does a PUE of 1.2 mean?
- Cooling uses 120% of the computers' power.
- *For every 100 units used by the computers, about 20 more go to cooling and other overheads.
- The data centre is 1.2 km wide.
- It has 1.2 times as many GPUs.
>> PUE is total power divided by computer power.

## 3
**Power for 100,000 GPUs.** An NVIDIA DGX H100 server, with 8 GPUs, is rated at about 10.2 kW at full load.

- Servers: $100{,}000 / 8 = 12{,}500$.
- Computing load: $12{,}500 \times 10.2 \text{ kW} = 127{,}500 \text{ kW} = 127.5$ MW.
- With PUE 1.2: $127.5 \times 1.2 = 153$ MW from the grid.

That is a large industrial load, roughly the electricity use of over a hundred thousand homes (a home uses about 1 to 1.5 kW on average).

**Energy over a year.** 153 MW running all year: $153 \times 8{,}760 \text{ h} \approx 1{,}340{,}000$ MWh, about 1.34 TWh. The IEA's global figure of about 415 TWh for 2024 is some 300 times that.

**Heat.** Nearly all of that electricity ends up as heat. Removing 127.5 MW of heat is like cooling a hundred thousand ovens. Air can carry away limited heat; water carries far more per unit volume.

| Cooling | Typical rack power | How it works |
|---|---|---|
| Air cooling | Up to roughly 20 to 40 kW | Fans push cold air through racks |
| Rear-door heat exchangers | Up to about 50 to 70 kW | Water-cooled door at the back of the rack |
| Direct-to-chip liquid | 100 kW and beyond | Cold plates on the chips carry heat into a liquid loop |
| Immersion | Very high | Servers sit in non-conductive liquid |

**Water.** Some sites evaporate water to shed heat, which can use millions of litres a day at large scale. Others use closed loops with dry coolers, which use less water but more electricity.

**Rack arithmetic.** If a hall has a 20 MW supply and each liquid-cooled rack draws 120 kW, it holds about $20{,}000 / 120 \approx 166$ racks, but only if cooling can keep up and the floor can bear the weight.

?? About how much power do the servers need for 100,000 GPUs at 8 GPUs per 10.2 kW server?
- About 1.3 MW.
- About 12.8 MW.
- *About 127.5 MW.
- About 12,750 MW.
>> 12,500 servers times 10.2 kW is 127,500 kW, or 127.5 MW.

## 4
```python
def facility_power(n_gpus, gpus_per_server=8, server_kw=10.2, pue=1.2):
    servers = n_gpus / gpus_per_server
    it_mw = servers * server_kw / 1000
    return it_mw, it_mw * pue

for n in (1_000, 10_000, 100_000):
    it, total = facility_power(n)
    print(f"{n:>7} GPUs: IT {it:6.1f} MW, grid {total:6.1f} MW, {total * 8760 / 1000:6.2f} TWh/yr")
```

**Design decisions.**

| Decision | Considerations |
|---|---|
| Site | Cheap and clean power, grid capacity, cool climate, water, fibre, land, permits, nearness to users (for serving) |
| Rack power density | Higher density saves space and shortens cables, but needs liquid cooling and stronger floors and power feeds |
| Network | Training needs a fast, flat network among all GPUs; keep clusters within a few hundred metres of cable ([[interconnects]]) |
| Redundancy | More backup raises cost; training can restart from checkpoints, so it tolerates less redundancy than banking services ([[checkpoints]], [[disaster-recovery]]) |
| Power source | Grid, on-site generation (gas turbines), renewable contracts, nuclear agreements; batteries to smooth the large swings when training jobs pause and resume |
| Training versus serving | Training campuses can be remote; serving sites need to be near users for low latency ([[latency]]) |

**Practical numbers and habits.**

- **Waiting for the grid** can take years; many projects are limited by grid connection and transformer supply, not chips.
- **Power swings**: a training job that syncs and saves checkpoints makes power demand swing sharply, which grid operators and on-site equipment must handle.
- **Reliability**: at scale, parts fail daily (power supplies, optics, GPUs), so operations depend on monitoring and quick replacement ([[failures]], [[monitoring]]).
- **Efficiency**: raising GPU utilisation is the cheapest way to get more compute from a fixed building ([[mfu]], [[cluster-schedulers]]).
- **Reporting**: measure PUE, water usage effectiveness (WUE) and carbon per unit of compute.

?? Why do operators place batteries or similar equipment at large AI training sites?
- To make GPUs lighter.
- *Training causes sharp swings in power demand, which batteries can smooth for the grid and equipment.
- To cool the buildings.
- To store the training data.
>> Synchronised jobs start and stop together, creating large, fast changes in load.

## 5
**How much energy?** Strubell and colleagues (2019) drew attention to the energy cost of training language models. Luccioni and colleagues (2023) measured the energy of inference across tasks and found that generating images or text with large models costs far more per request than simple classification. The IEA (2025) projected strong growth in data-centre electricity demand, with the United States and China accounting for most of the rise, and noted wide uncertainty.

**Water.** Li and colleagues (2023) estimated the water used in training and serving large models, arguing for reporting on water as well as carbon, with the caveat that estimates depend heavily on location and cooling method.

**Supply constraints.** Grid connections, transformers, turbines and skilled workers limit how fast capacity can grow, and projects increasingly pair with dedicated energy: gas turbines on site, new renewables, and agreements to restart or add nuclear generation, such as Microsoft's 2024 agreement to buy power from a restarted reactor at Three Mile Island in Pennsylvania.

**Geopolitics.** Countries treat compute capacity as strategic: the Gulf states, the United States, Europe, India and others are funding national AI data centres and offering energy and capital, while export controls on chips limit who can fill them ([[sovereign-ai]], [[compute-governance]]).

**Technology.** Liquid cooling, higher-voltage power distribution, optical networking and more efficient chips all aim to raise performance per watt. Whether efficiency gains offset rising demand is debated: efficiency can lower the cost per task and thereby increase total use, a version of the Jevons paradox.

Open: how much AI demand will really grow, where the electricity will come from, how to cool dense racks with little water, and how to site and govern data centres fairly for nearby communities.

?? What does the Jevons paradox suggest about AI efficiency gains?
- Efficiency always cuts total energy use.
- *Cheaper computation can raise total use, so efficiency gains do not automatically reduce total energy demand.
- AI uses no energy.
- Efficiency has no effect on cost.
>> When something becomes cheaper per unit, people tend to use more of it.

@@ flash-attention
say: FlashAttention computes exactly the same attention as before, but in small tiles that stay in the GPU's fast on-chip memory, so it avoids writing the huge table of scores to slow memory and runs much faster.
mixup: FlashAttention is not an approximation. It gives the same numbers as standard attention, up to rounding. The speedup comes from moving less data between slow and fast memory, not from skipping any of the arithmetic.
real: In 2022 Tri Dao and colleagues at Stanford published FlashAttention. They reported a 15% faster end-to-end training of BERT-large than the record then set in the MLPerf benchmark, and about three times faster training of GPT-2 on sequences of 1,000 tokens. Because it was also easy to drop into existing models, it spread within about a year to nearly every major framework and training code base.

## 1
Imagine you must add up a long list of numbers that is stored in a warehouse on the far side of town. Walking there and back each time you need a number would take far longer than the adding itself. A clever worker brings a small trolley, loads a batch of numbers, does all the adding while standing at the desk, and walks back only with the final answer.

A GPU has the same problem. It has a huge but slow memory and a tiny, super-fast memory right next to the calculators. Ordinary attention writes an enormous table of intermediate numbers out to the slow memory, then reads it back, again and again. Most of the time is spent on the walk, not the adding.

**FlashAttention** is the trolley idea. It cuts the work into small blocks that fit in the fast memory, finishes everything for each block on the spot, and never writes the big table out at all. The answer is exactly the same; it just arrives much sooner.

?? What does FlashAttention avoid?
- Doing any arithmetic.
- *Writing and re-reading the huge table of attention scores in slow memory.
- Using GPUs.
- Computing exact answers.
>> The saving comes from reducing memory traffic, not from changing the maths.

## 2
[[attention]] compares every token with every other. For $n$ tokens that gives an $n \times n$ table of scores, which must be turned into weights by softmax, then used to average the value vectors ([[softmax]], [[qkv]]).

**The standard way** computes the full score table, writes it to the GPU's main memory (HBM), reads it back for the softmax, writes the weights, then reads them again to multiply by the values ([[hbm]]). The table grows with the square of the length, so it is big and slow to shuffle.

**The bottleneck is memory traffic, not arithmetic.** A GPU can do far more calculations per second than it can move numbers to and from its main memory. Attention does little arithmetic per number moved, so it waits for memory ([[memory-hierarchy]]).

**FlashAttention's idea.** Split the queries, keys and values into tiles small enough to fit in the on-chip fast memory (SRAM). For each tile of queries, loop over tiles of keys and values, computing scores, softmax and the weighted sum in the fast memory, keeping running totals so the softmax stays exact. Only the final output goes back to main memory.

**Results.**

- **Speed**: several times faster than the standard version for long sequences.
- **Memory**: the memory needed grows with $n$, not $n^2$, because the full table is never stored. That makes longer contexts possible ([[long-context]]).
- **Exactness**: same output as standard attention.

**What it is not.** It is not an approximation like sparse or low-rank attention. It still does all $n^2$ pair computations; it just does them efficiently.

**How to think about it.** FlashAttention is an example of designing for the memory hierarchy: arithmetic is cheap, data movement is expensive. It builds on [[attention]], knowledge of [[hbm|GPU memory]], and a hand-written GPU kernel ([[cuda]]). It is used almost everywhere, and new versions keep pace with each new GPU generation.

?? Why is standard attention slow on a GPU?
- It does too little arithmetic.
- *It moves a huge table of numbers to and from slow memory, and the GPU spends its time waiting for data.
- It runs only on CPUs.
- It uses too many colours.
>> Attention is limited by memory bandwidth rather than by arithmetic speed.

## 3
**How big is the table?** For a sequence of 8,192 tokens, one attention head makes $8192^2 = 67{,}108{,}864$ scores. In 16-bit form that is $67{,}108{,}864 \times 2 \text{ bytes} \approx 134$ MB. With 32 heads in one layer, about 4.3 GB, and the standard method writes and reads it more than once. FlashAttention never stores it.

**The trick that makes tiling exact: online softmax.** Softmax needs the sum over all scores, but with tiles you only see some scores at a time. Keep a running maximum $m$ and a running sum $\ell$, and fix them up as each tile arrives.

Scores for one query: $(2, 1, 3)$, processed in two tiles: $(2, 1)$ then $(3)$.

**Tile 1** $(2, 1)$:
- running maximum $m = 2$,
- running sum $\ell = e^{2-2} + e^{1-2} = 1 + 0.368 = 1.368$.

**Tile 2** $(3)$:
- new maximum $m' = 3$,
- rescale the old sum by $e^{m - m'} = e^{2-3} = 0.368$: $1.368 \times 0.368 = 0.503$,
- add the new term $e^{3-3} = 1$: $\ell' = 1.503$.

**Check** against computing it all at once: $e^2 + e^1 + e^3 = 7.389 + 2.718 + 20.086 = 30.19$. Divide by $e^3 = 20.086$: $1.503$. The same.

The weighted sum of values is rescaled in the same way, so at the end dividing by $\ell$ gives the exact output.

**Counting memory traffic.** Standard attention moves on the order of $n^2$ numbers to and from main memory. FlashAttention moves on the order of $n^2 d^2 / M$, where $d$ is the head size (often 64 or 128) and $M$ is the size of fast memory. Since $d^2$ is much smaller than $M$ (tens of thousands of numbers versus around a hundred thousand or more), traffic is many times lower.

?? Why is the running sum rescaled when a tile with a larger maximum arrives?
- To make it negative.
- *Earlier terms were computed relative to the old maximum, so they must be re-expressed relative to the new one to keep the softmax exact.
- To skip the tile.
- To reduce the tile size.
>> Multiplying by e^(old max − new max) changes the reference point without changing the result.

## 4
```python
import numpy as np

def flash_attention_one_query(q, K, V, block=2):
    d = q.shape[-1]
    m, l = -np.inf, 0.0
    o = np.zeros(V.shape[-1])
    for i in range(0, len(K), block):                     # loop over tiles of keys and values
        s = K[i:i+block] @ q / np.sqrt(d)                 # scores for this tile
        m_new = max(m, s.max())
        p = np.exp(s - m_new)
        scale = np.exp(m - m_new) if np.isfinite(m) else 0.0
        l = l * scale + p.sum()
        o = o * scale + p @ V[i:i+block]
        m = m_new
    return o / l                                          # equals softmax(Kq/sqrt(d)) @ V
```

The real kernel does this for tiles of many queries at once, in fast memory, in fused GPU code.

**Using it.**

```python
import torch.nn.functional as F
# Picks a FlashAttention kernel automatically when shapes, dtype and GPU allow it
out = F.scaled_dot_product_attention(q, k, v, is_causal=True)   # q, k, v: (batch, heads, seq, head_dim)
```

Or `pip install flash-attn` and call `flash_attn_func`; Hugging Face models accept `attn_implementation="flash_attention_2"`.

**The versions.**

| Version | Change |
|---|---|
| FlashAttention (Dao and colleagues, 2022) | Tiling plus online softmax; recompute attention in the backward pass instead of storing it |
| FlashAttention-2 (Dao, 2023) | Better work split across thread blocks and warps, fewer non-matrix operations; about twice as fast |
| FlashAttention-3 (Shah and colleagues, 2024) | Uses H100 features: asynchronous data movement and low-precision (FP8) arithmetic; reported around 75% of the H100's peak in 16-bit |

**Practical notes.**

- **The backward pass** recomputes the scores from the stored inputs and the saved softmax statistics, spending extra arithmetic to avoid storing the table. That is a good bargain when memory traffic is the limit ([[grad-checkpointing]]).
- **Requirements**: 16-bit floats (fp16 or bf16) and supported GPUs; head sizes within supported limits; padding handled by variable-length interfaces.
- **Variants** support causal masks, grouped-query attention, sliding windows and ALiBi ([[gqa]], [[causal-mask]]).
- **Serving**: decode steps use a variant tuned for one query against a long cache ([[kv-cache]], [[paged-attention]]).
- **Debugging**: compare outputs with a plain implementation on a small input; differences should be at rounding level, around $10^{-3}$ in 16-bit. Profile to confirm the fast kernel is actually used ([[profiling]], [[mixed-precision]]).

?? Why does FlashAttention's backward pass recompute the scores instead of storing them?
- Because scores cannot be stored.
- *Recomputing costs some arithmetic but avoids storing and re-reading the huge table, and memory traffic is the real limit.
- To change the answer.
- To use less accurate numbers.
>> Trading extra arithmetic for less memory traffic is a net win on a memory-bound operation.

## 5
**The founding result.** Dao and colleagues (2022) analysed attention as an input-output problem for memory and proved that their method needs fewer accesses to main memory than standard attention, and, for typical sizes, is close to the best possible for exact attention. Earlier, Milakov and Gimelshein (2018) had shown the online softmax, and Rabe and Staats (2021) had shown that attention could be computed in memory proportional to the sequence length rather than its square; FlashAttention added the careful, fast GPU implementation.

**Keeping pace with hardware.** Dao (2023) improved parallelism in FlashAttention-2. Shah and colleagues (2024) tuned FlashAttention-3 for the Hopper generation of GPUs, using the hardware's asynchronous copy units and 8-bit floating point. Each new GPU generation changes the balance of memory and compute, so the kernels must be reworked, which is why new versions keep appearing. Compilers and domain languages such as Triton and FlexAttention (PyTorch team, 2024) try to generate such kernels automatically ([[compilers]], [[kernels]]).

**The long-context effect.** Because memory fell from quadratic to linear in length, training on tens of thousands of tokens became practical on one GPU, which helped the rise of long-context models. Cost is still quadratic in compute, so for very long inputs, work is split across GPUs ([[context-parallel]], [[long-context]]).

**Alternatives.** Approximate attention (sparse, low-rank, linear) trades exactness for lower cost, and state-space models avoid the pairwise table altogether ([[ssm]]). Exact, fast attention has often beaten the approximations in practice, because of the hardware efficiency, which was an unexpected result for the field.

Open: kernels that are fast on every chip generation without hand tuning, efficient attention in low-precision arithmetic with no loss of quality, and how far exact attention can stretch before approximate or recurrent designs are needed.

?? What had Rabe and Staats (2021) shown before FlashAttention?
- That attention cannot be computed exactly.
- *That attention could be computed with memory proportional to the sequence length rather than its square.
- That GPUs have no memory.
- That softmax can be skipped.
>> They showed the memory saving in principle; FlashAttention made it fast in practice.
