@@ q-learning
say: Q-learning keeps a score for every action in every situation and corrects each score a little after every step, until the scores reveal the best way to act.
mixup: Q-learning does not need a map of how the world works, and it does not learn by copying a teacher. It learns from its own tries, and it can learn the best strategy even while it is mostly behaving differently, for example exploring at random.
real: In 2015 DeepMind researchers (Mnih and colleagues) published in Nature a single program that learned to play 49 different Atari 2600 games using only the screen pixels and the game score as input. It used Q-learning with a deep network, the same design and settings for every game, and on many of the games it reached the level of a professional human tester.

## 1
Imagine you have just moved to a new city and every morning you must choose a route to work. On day one you try the bus. It is slow, and you arrive late. On day two you try the tram: quick, and you get a seat. You keep a little notebook with a score for each route, and you change a score each time you learn something new.

After a few weeks your notebook says which route is best from home, which is best from the office, and which is best when it rains. You never needed a transport map or a teacher. You needed only tries, outcomes and a notebook.

**Q-learning** is that notebook. For every situation the learner can be in, and for every action it can take there, it keeps a score for "how good is this action here, counting everything that follows?" After each try it nudges one score towards what it just saw. Over many tries the best action in every situation stands out.

?? What does a Q-learning agent keep in its notebook?
- A copy of the rules of the game.
- *A score for every action in every situation, corrected after each try.
- A list of the moves a teacher recommended.
- Only the final result of each game.
>> It learns from its own experience by adjusting a score for each action in each situation.

## 2
**Q-learning** is a way to learn a good way of acting from experience alone. It keeps a table of numbers, $Q(s, a)$, called the **action value**: the total reward the learner expects to collect if it takes action $a$ in situation (state) $s$ and then plays well afterwards.

Why it matters: once the table is right, acting well is easy. In each state, take the action with the highest score. Nobody has to write the rules of good behaviour.

**How it fits the map.**

- It is [[reinforcement|reinforcement learning]]: trial, reward, and a learner that must discover what works.
- It learns from the very next step, a kind of [[td-learning|temporal-difference learning]]: it does not wait for the end of the game to learn.
- It is [[value-iteration]] done from experience. Value iteration needs the rules of the world in advance. Q-learning does not: it samples the world instead.

**What it is not.** It is not supervised learning: nobody gives it the right answer for each state, only a reward that may arrive much later. And it is not a plan made in advance. It is a habit built up by repetition.

**How to think about it.** Each score is a guess about the future, and each step gives a slightly better guess: "reward now, plus the best I think I can get from where I land." The guess is corrected using another guess one step later, and the real rewards in between slowly anchor everything. When the table gets too big to write down, you swap it for a [[network]], which is [[deep-rl]]. Stored experiences can be reused with [[experience-replay]], and the [[actor-critic|actor-critic]] family learns values and a policy together.

?? Why does Q-learning not need to know the rules of the world in advance?
- Because it ignores rewards.
- *Because it learns the scores from steps it actually takes.
- Because a human fills in the table first.
- Because the rules are always the same.
>> Experience of states, actions and rewards is all it uses to improve its scores.

## 3
**The update rule.** After taking action $a$ in state $s$, receiving reward $r$ and landing in state $s'$, change the score:

$$Q(s,a) \leftarrow Q(s,a) + \alpha \Big[ r + \gamma \max_{a'} Q(s',a') - Q(s,a) \Big]$$

- $\alpha$ is the learning rate: how far to move towards the new evidence.
- $\gamma$ is the discount between 0 and 1: how much a future reward is worth now.
- The bracket is the **error**: what the step suggests, minus what we believed.

**By hand.** Suppose $Q(s,a) = 0$, we get $r = 1$, and the best score in the new state is $\max_{a'} Q(s',a') = 2$. Take $\alpha = 0.5$ and $\gamma = 0.9$.

- Target: $1 + 0.9 \times 2 = 2.8$.
- Error: $2.8 - 0 = 2.8$.
- New score: $0 + 0.5 \times 2.8 = 1.4$.

Next time we are in that state, the score will move again, towards 2.8, at half the distance each time: 1.4, 2.1, 2.45 and so on.

**A tiny world.** A corridor of 3 squares: A, B, C. Reaching C gives reward 10 and ends the game; every other step gives 0. With $\gamma = 0.9$, the true values are $Q(B,\text{right}) = 10$ and $Q(A,\text{right}) = 0.9 \times 10 = 9$. The learner starts with all zeros. The first time it steps from B to C, it learns $Q(B,\text{right})$ rises. Only later, when it steps from A to B, does that news travel back to $Q(A,\text{right})$. Good news spreads backwards, one step per visit.

**Exploring.** If the agent always takes its current best action, it may never find better ones. The usual fix is $\varepsilon$-greedy: with a small probability $\varepsilon$, such as 0.1, pick a random action.

?? With $Q = 0$, $r = 1$, best next score 2, $\alpha = 0.5$ and $\gamma = 0.9$, what is the new $Q$?
- 1.0
- 2.8
- *1.4
- 0.5
>> The target is 1 + 0.9 × 2 = 2.8, and half of the way from 0 towards it is 1.4.

## 4
```python
import numpy as np, gymnasium as gym
env = gym.make("FrozenLake-v1", is_slippery=False)
Q = np.zeros((env.observation_space.n, env.action_space.n))
alpha, gamma, eps = 0.5, 0.95, 0.2
for episode in range(2000):
    s, _ = env.reset()
    done = False
    while not done:
        a = env.action_space.sample() if np.random.rand() < eps else Q[s].argmax()
        s2, r, terminated, truncated, _ = env.step(a)
        target = r + gamma * (0 if terminated else Q[s2].max())
        Q[s, a] += alpha * (target - Q[s, a])
        s, done = s2, terminated or truncated
```

**Details that matter.**

- **Off-policy.** The target uses the best next action, $\max_{a'}$, even if the agent actually took a random one. So it learns about the greedy strategy while behaving more loosely. SARSA uses the action actually taken, and is more cautious near danger.
- **Terminal states.** There is no future after the end of a game, so the target is just $r$. Forgetting this is a classic bug.
- **Overestimation.** Taking a maximum over noisy estimates is biased upwards. Double Q-learning (van Hasselt, 2010) keeps two tables, one to choose the action and one to value it.
- **Table size.** A table needs one row per state. An Atari screen has far too many possible pictures, so a network replaces the table.

**Debugging habits.** Plot the average reward per episode, not the loss. Check that exploration decays but never reaches zero too early. If scores explode, lower $\alpha$ or look for missing terminal handling.

?? Why does Q-learning use $\max_{a'} Q(s',a')$ in its target, even when the agent explored with a random move?
- To make exploration impossible.
- *So it learns the value of acting greedily afterwards, whatever it did while exploring.
- Because random moves always have the highest value.
- To make the table smaller.
>> That is what "off-policy" means: it evaluates the best strategy while following another.

## 5
**Origins.** Watkins introduced Q-learning in his 1989 PhD thesis, and Watkins and Dayan (1992) proved that, with a table, enough exploration and suitably shrinking learning rates, the scores converge to the true values. It sits within the temporal-difference approach of Sutton (1988).

**To pixels.** Mnih and colleagues (2015) replaced the table with a convolutional network that read raw frames, and stabilised it with a replay memory of past experience and a slowly updated copy of the network for computing targets. A single design learned 49 Atari games. Van Hasselt, Guez and Silver (2016) applied the double-estimate idea to fix overestimation in these networks, and Hessel and colleagues (2018) combined six improvements in "Rainbow".

**The deadly triad.** Sutton and Barto describe how bootstrapping, off-policy learning and function approximation together can make learning unstable. Deep Q-learning has all three, and works in practice mostly because of tricks, not guarantees.

**Offline and beyond.** Learning from a fixed log without exploring is hard because the max picks actions the data never tried. Conservative Q-learning (Kumar and colleagues, 2020) lowers the scores of unseen actions to stay safe ([[offline-rl]]). Value-learning ideas also appear in training language-model agents and reasoning systems.

Open: reliable learning when data is limited, rewards are rare, and function approximators are large.

?? What did DeepMind's replay memory and slowly updated target network do for deep Q-learning?
- They removed the need for rewards.
- *They made learning with a neural network stable enough to work on Atari games.
- They made the table larger.
- They replaced the learning rate.
>> Without them, correlated data and moving targets made the network's scores spiral.

@@ deep-rl
say: Deep reinforcement learning uses a neural network to judge situations or choose actions, so learning by trial and reward works in worlds far too big for a table.
mixup: Deep reinforcement learning is not just reinforcement learning with a bigger computer. A network brings instability: the learner's own changing guesses feed back into its training data, which is why it needs special care and often fails silently.
real: In March 2016 DeepMind's AlphaGo beat Lee Sedol, one of the world's best Go players, four games to one in Seoul. AlphaGo combined neural networks trained on human games and then improved by self-play reinforcement learning with tree search. Go has too many possible positions to ever list, so a network had to judge boards it had never seen.

## 1
A chess player cannot memorise every possible position. There are more possible games than atoms in the universe. Yet a good player glances at a board they have never seen before and says, "I'm doing well here", or "this is dangerous". They have a feel for it, built from thousands of games.

A table of scores, like the notebook in [[q-learning]], cannot hold a feel. It needs a row for every situation. A **neural network** can: it takes any situation and gives a score, even for situations it has never met, because similar situations get similar scores.

**Deep reinforcement learning** joins the two. The learner plays, gets rewards, and uses what happens to train a network to judge situations or to pick moves. It lets learning by trial and error reach video games, board games and robot arms.

?? Why can a network help when a table cannot?
- A network never makes mistakes.
- *A network gives sensible scores for new situations, because similar situations look alike to it.
- A network needs no rewards.
- A table is always faster.
>> A table holds only situations it has seen; a network generalises to ones it has not.

## 2
**Deep reinforcement learning** (deep RL) is [[reinforcement|reinforcement learning]] in which a [[network]] stands in for a table or a hand-written rule. There are two main styles.

- **Value-based**: the network estimates how good each action is, as in the deep Q-network (DQN), which takes a screen and outputs a score per action ([[q-learning]]).
- **Policy-based**: the network directly outputs the action, or the probability of each action, and is trained to make rewarded actions more likely ([[policy-gradient]]).
- **Actor-critic** methods use both: an "actor" chooses actions, and a "critic" judges them ([[actor-critic]]).

**Why it is harder than ordinary deep learning.**

- The data are not fixed. The learner's choices decide what it sees next.
- Targets move. A network's score for one situation depends on its own score for the next.
- Consecutive frames look almost the same, which breaks the assumption that examples are independent.
- Rewards may be rare or delayed.

**The fixes that made it work.** Replaying stored experience in random order ([[experience-replay]]) and computing targets from a slowly updated copy of the network.

**How to think about it.** A network is a way to share what was learned in one situation with all similar ones. That is also the danger: a change to fit one situation can quietly damage others. Deep RL is [[q-learning]] or policy learning with that trade-off managed.

?? What problem do replay memory and target networks solve?
- Too few rewards.
- *Consecutive data being nearly identical and targets that keep moving.
- Networks being too small.
- Games being too slow.
>> Mixing old and new experience and freezing the targets for a while steadies the learning.

## 3
**A DQN update by hand.** The network predicts $Q(s,a) = 2.0$ for the action that was taken. The agent got reward $r = 1$ and the target copy of the network says the best next score is 3.0. With $\gamma = 0.99$:

- Target: $1 + 0.99 \times 3 = 3.97$.
- Error: $3.97 - 2.0 = 1.97$.
- Loss (squared error): $1.97^2 \approx 3.88$.

A gradient step changes the network's weights to bring its prediction towards 3.97. Because the same weights compute the scores for similar situations, those scores move too.

**Replay in action.** Store each step as $(s, a, r, s')$. Suppose the memory holds 1,000,000 steps. To train, draw a random batch of 32. Those 32 steps come from many different moments of play, so they are far less alike than 32 steps in a row.

**Why the numbers are big.** One Atari frame is $210 \times 160$ pixels with 3 colours: 100,800 numbers, and the DQN stacks 4 frames to see motion. Go has about $2 \times 10^{170}$ legal positions. No table could hold them, but a network with a few million weights can.

**Policy version.** In policy gradient, if an action led to a better-than-usual result, nudge up its probability. If a move had probability 0.30 and the result was better than average, the update raises it, maybe to 0.33, and lowers the others.

?? In the DQN example, what is the learning signal for $Q(s,a)$?
- The reward alone, 1.
- *The gap between the target 3.97 and the current prediction 2.0.
- The size of the screen.
- The number of games played.
>> The network is trained to reduce the difference between its prediction and reward plus discounted best next value.

## 4
```python
import torch, torch.nn as nn, random
q = QNet();  q_target = QNet();  q_target.load_state_dict(q.state_dict())
opt = torch.optim.Adam(q.parameters(), lr=1e-4)

batch = random.sample(replay, 32)
s, a, r, s2, done = map(torch.stack, zip(*batch))
with torch.no_grad():
    target = r + gamma * (1 - done) * q_target(s2).max(1).values
pred = q(s).gather(1, a[:, None]).squeeze(1)
loss = nn.functional.smooth_l1_loss(pred, target)     # Huber loss tames big errors
opt.zero_grad(); loss.backward(); opt.step()
# every few thousand steps: q_target.load_state_dict(q.state_dict())
```

**Which algorithm when?**

| Family | Examples | Good for | Watch out |
|---|---|---|---|
| Value-based | DQN, Rainbow | Few discrete actions | Overestimation, instability |
| Policy gradient | PPO, TRPO | Continuous control, language-model tuning | Needs many samples |
| Actor-critic | A3C, SAC | Robots, continuous actions | Two networks to tune |
| Model-based | Dreamer, MuZero | Expensive real-world steps | A wrong model misleads |

**Practice.**

- Run several random seeds. Results vary a great deal, and a single lucky run proves little (Henderson and colleagues, 2018).
- Log episode reward, entropy of the policy and value-prediction error.
- Normalise observations and clip rewards if scales vary.
- Libraries such as Stable-Baselines3, CleanRL and RLlib give tested versions of the main algorithms.

**Common failures.** The agent finds a loophole in the reward ([[goals]]), the policy collapses to one action too early, or the learning rate is too high and the scores diverge.

?? Why should you run a deep RL experiment with several random seeds?
- To use up more GPU time.
- *Results vary a lot between runs, so one lucky run says little.
- Because seeds set the reward.
- Because the algorithm needs several seeds to start.
>> The variance between runs of the same algorithm can be as big as the gap between algorithms.

## 5
**Landmarks.** Mnih and colleagues (2015) showed a deep network could learn Atari games from pixels. Silver and colleagues (2016) joined policy and value networks with tree search in AlphaGo ([[mcts]]), and AlphaGo Zero (2017) learned from self-play alone, with no human games. Schulman and colleagues (2017) introduced PPO, a simple and stable policy-gradient method which became a standard tool, including for tuning language models from human feedback ([[rlhf]]).

**Reasoning with reinforcement learning.** Training language models with rewards that can be checked automatically, such as correct maths answers or passing tests, has driven recent gains in reasoning ([[rl-verifiable]]).

**Known weaknesses.** Deep RL is sample-hungry: Atari agents typically need millions of frames, far more than a person. Henderson and colleagues (2018) showed that results depend heavily on seeds and implementation details. Reward hacking is common ([[spec-gaming]]).

**Directions.** Learning from logged data instead of live trial and error ([[offline-rl]]), learning a model of the world to imagine ahead, and training on many tasks so skills carry over.

Open: how to learn efficiently from far fewer trials, how to be safe while exploring, and how to specify rewards that say what we mean.

?? What did AlphaGo Zero (2017) do differently from the original AlphaGo?
- It used human game records only.
- *It learned from self-play alone, without human games.
- It stopped using neural networks.
- It played only against Lee Sedol.
>> Starting from the rules and playing itself, it still surpassed the earlier versions.

@@ image-labels
say: Large labelled collections of pictures, with ImageNet the best known, taught a generation of networks to see, and they also carry the mistakes and blind spots of their makers.
mixup: A labelled image set is not a neutral mirror of the world. Someone chose which pictures to include, which categories to use and what to call things, so the set carries those choices and the errors of the labelling.
real: ImageNet was presented in 2009 by Jia Deng, Fei-Fei Li and colleagues. It grew to millions of pictures sorted into thousands of categories from the WordNet word hierarchy, with labels checked by crowd workers on Amazon Mechanical Turk. In 2012 the network AlexNet, trained on its 1,000-category competition subset, cut the top-5 error in the yearly challenge to about 15%, against about 26% for the next best entry, and sparked the deep-learning boom.

## 1
Imagine teaching a small child what a dog is. You do not hand over a definition. You point: "dog", "dog", "not a dog, that's a cat", "dog". After a few hundred pictures, the child gets it.

A computer needs the same, but many more times. A **labelled image set** is a giant picture book with captions: millions of photos, each with the name of what it shows. A network studies the pictures, guesses the name, and is told when it is wrong.

Making such a book takes people. Someone must collect the pictures and someone must write every label. So the book carries its makers' habits. If it has far more photos from some countries than others, or sorts people into odd boxes, a network trained on it picks those habits up.

Sets like ImageNet gave the field the fuel it had been missing, and a lesson in checking what goes in.

?? Why do picture sets like ImageNet need people?
- Computers cannot read pictures at all.
- *People choose the pictures and write the labels the network learns from.
- Networks need people to run them.
- Pictures cannot be stored without people.
>> Every label comes from a person's judgement, so the set carries that person's mistakes and assumptions.

## 2
A **labelled image set** pairs each picture with an answer: a class name, a box around an object, or a caption. It is the "supervision" in [[labels|supervised learning]] for vision. Images themselves are grids of numbers ([[images]]).

**Why it mattered.** For years, vision models were limited by small sets of thousands of pictures. ImageNet offered about 1.2 million training pictures in 1,000 classes for its yearly challenge. With enough data, deep [[convolution|convolutional]] networks beat hand-built methods by a wide margin ([[vision]], [[cnn-architectures]]).

**How the labels were made.** Pictures were gathered from the web by searching for each category's words. Crowd workers then voted on whether each picture really showed the category. Careful, but not perfect.

**What goes wrong.**

- **Label noise**: some pictures are simply labelled wrongly ([[label-noise]]).
- **Ambiguity**: a photo may show several objects, but have one label.
- **Skewed coverage**: whose homes, streets and faces are in the set decides who the model works for ([[data-bias]]).
- **Offensive categories**: the "person" categories of the original set included labels that were wrong or insulting, and were later removed.

**How to think about it.** A dataset is a decision about what the world looks like. Models inherit it. The leap from small to huge labelled sets taught the field that data can matter as much as the algorithm, and [[labels|who makes the labels]] decides what the model learns.

?? What was new about ImageNet compared with earlier picture sets?
- It was the first to use colour.
- *It was far bigger, with about a million training pictures in a thousand classes.
- It had no labels.
- It was made by a computer alone.
>> Scale of labelled data let deep networks show their strength.

## 3
**How noisy labels limit accuracy.** Suppose 6% of the labels in a test set are wrong. Even a perfect model that always names the true class will be marked wrong on those 6%, so its score tops out near 94%. When two models score 91.0% and 91.5%, a gap of 0.5 points might say more about the labels than about the models.

**Checking agreement.** To measure label quality, have several people label the same picture and count agreement.

| Picture | Worker 1 | Worker 2 | Worker 3 | Verdict |
|---|---|---|---|---|
| 1 | tabby cat | tabby cat | tabby cat | accept |
| 2 | lion | tabby cat | tabby cat | accept majority |
| 3 | wolf | husky | malamute | unclear: flag |

Picture 3 shows a deeper problem: for some fine categories, even experts disagree.

**Coverage.** Suppose a set of 1,000,000 pictures of "wedding" has 900,000 from Western-style ceremonies and 100,000 from everywhere else. A model scoring 95% on Western weddings and 70% on others reports an overall accuracy of $0.9 \times 95 + 0.1 \times 70 = 92.5\%$, which hides a 25-point gap. Always report accuracy per group.

**Competition metrics.** Top-5 error counts a prediction as right if the true class is among the model's five best guesses, useful because many pictures contain several objects.

?? A test set has 6% wrong labels. About how well can a perfect model score?
- 100%
- *About 94%
- 6%
- 50%
>> It is marked wrong wherever the label is wrong, so it loses about those 6 points.

## 4
```python
from torchvision import datasets, transforms
tf = transforms.Compose([transforms.Resize(256), transforms.CenterCrop(224),
                         transforms.ToTensor(),
                         transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])])
data = datasets.ImageFolder("train/", transform=tf)   # folder name = label
```

**Auditing a set before you trust it.**

- **Look at samples** from every class and from the lowest-scoring ones. Many "model errors" are label errors.
- **Find suspect labels automatically.** Confident learning (Northcutt and colleagues, 2021) uses a model's out-of-sample predictions to flag likely mislabelled items; the same group estimated that about 6% of ImageNet's validation labels were wrong, and about 3% on average across ten popular test sets.
- **Check duplicates and leakage** between train and test ([[leakage]], [[dedup]]).
- **Slice results** by group, region or image type.
- **Record where the data came from** and how it was labelled, in a datasheet.

**Trade-offs.**

| Source | Cost | Quality | Typical problem |
|---|---|---|---|
| Expert labels | High | High | Slow, small |
| Crowd labels | Medium | Medium | Noise, ambiguity |
| Web alt-text and captions | Almost none | Low per item | Biased, noisy, huge |
| Model-made labels | Low | Varies | Copies the model's errors |

**Fixes in training.** Noise-tolerant losses, label smoothing, and removing suspect items. For augmentation see [[augmentation]].

?? What does confident learning do?
- Writes new labels by hand.
- *Uses a model's predictions to flag items whose labels are probably wrong.
- Removes the test set.
- Doubles the number of classes.
>> A model that disagrees confidently with a label, on data it was not trained on, is a good clue the label is wrong.

## 5
**Bias is documented.** Torralba and Efros (2011) showed that datasets have such a distinct "style" that a classifier can tell which set a picture came from, and that models trained on one set drop in accuracy on another. Buolamwini and Gebru (2018) audited commercial face-analysis systems and found large gaps, with error rates for darker-skinned women far higher than for lighter-skinned men, tracing part of it to unrepresentative benchmark data. Yang and colleagues (2020) audited the "person" part of ImageNet and removed or rebalanced many categories.

**Is ImageNet "solved"?** Beyer and colleagues (2020) re-labelled ImageNet and argued that remaining model errors increasingly come from ambiguous or incorrect labels rather than model weakness.

**From labels to captions.** Radford and colleagues (2021) trained CLIP on 400 million image and text pairs collected from the web, with no hand-made class list, and it classified images in categories it was never trained on ([[clip]]). LAION-5B (Schuhmann and colleagues, 2022) assembled about 5.85 billion pairs openly. Web-scale sets are bigger and cheaper, but harder to audit, and they raise questions of consent and copyright ([[copyright]], [[data-governance]]).

Open: how to measure and fix bias in sets too large to inspect, and who has the right to be in or out of them.

?? Why have web-scale image and caption pairs replaced most hand-labelled sets for pretraining?
- They are more accurate per item.
- *They are far larger and cheaper to collect, though noisier and harder to audit.
- They need no images.
- They contain no biases.
>> Scale and low cost won out, at the price of messier and less accountable data.

@@ perceptron
say: The perceptron is the first learning neuron: it draws a line between two groups and nudges the line a little each time it gets an example wrong.
mixup: The perceptron is not a whole neural network, and it cannot learn everything. A single perceptron can only separate groups with a straight line, which is why it fails on a pattern like XOR, and why layers were added later.
real: In 1958 Frank Rosenblatt, a psychologist at the Cornell Aeronautical Laboratory, published his perceptron model, and a hardware version, the Mark I Perceptron, learned to classify simple images read by a 20 by 20 grid of light sensors. A 1969 book by Marvin Minsky and Seymour Papert proved what single-layer perceptrons cannot do, and enthusiasm for neural networks faded for years.

## 1
Imagine a bouncer at a club door who has to decide, from two things about each visitor, who gets in. He has a rule of thumb, but it is not very good. Every time he makes a mistake, he adjusts the rule a tiny bit: "that one should have been let in, so I'll be a bit more relaxed about people like that." When he is right, he changes nothing.

After many visitors, his rule settles into one that sorts nearly everyone correctly.

A **perceptron** is that bouncer. It looks at a few numbers about each example, such as a person's height and weight, adds them up with its own weights, and says yes or no. When it is wrong, it moves its weights a little in the direction that would have fixed the mistake. If the two groups can be separated by a straight line, it will keep correcting until it finds one.

It was the first machine that learned a rule from examples, instead of being told the rule.

?? When does a perceptron change its weights?
- After every example.
- *Only when it gets an example wrong.
- Only at the end of training.
- Never; they are fixed.
>> If it is right, nothing needs fixing; each mistake nudges the weights.

## 2
A **perceptron** is a single artificial [[neuron]] with a learning rule. It computes

$$\hat{y} = \begin{cases} 1 & \text{if } w_1 x_1 + w_2 x_2 + \dots + b > 0 \\ 0 & \text{otherwise.} \end{cases}$$

The weights $w$ and the bias $b$ define a **line** (in higher dimensions, a flat surface) that splits the space into a "yes" side and a "no" side ([[line]]).

**The learning rule.** For each training example with the true answer $y$:

$$w \leftarrow w + \eta\,(y - \hat{y})\,x, \qquad b \leftarrow b + \eta\,(y - \hat{y})$$

If the guess was right, $y - \hat{y} = 0$ and nothing changes. If it said no but should have said yes, the weights move towards the example; if it said yes but should have said no, they move away.

**What it is not.** It is not a probability model, and it is not a deep network. It is one neuron.

**The limit.** A perceptron can only learn patterns that a single straight line can separate. Such a pattern is called **linearly separable**. XOR (true when exactly one of two inputs is true) is not.

**How to think about it.** The perceptron is a [[classification|classifier]] reduced to its core: weigh the evidence, compare to a threshold, fix mistakes. Replace the hard threshold by a smooth curve and learn by [[gradient-descent]], and you get [[logistic|logistic regression]]. Stack many perceptron-like neurons in layers and train with [[backprop]], and you get the [[network]] that can learn XOR and much more.

?? What kind of pattern can a single perceptron learn?
- Any pattern at all.
- *Only patterns where one straight line can separate the groups.
- Only patterns with three groups.
- Only patterns involving text.
>> The decision boundary of a single neuron with a threshold is a straight line or flat plane.

## 3
**Learning AND by hand.** AND is true only when both inputs are 1. Start with $w = (0, 0)$, $b = 0$, learning rate $\eta = 1$, and the rule "say 1 if the sum is above 0".

Go through the four examples in order, repeating until nothing changes. The table lists only the mistakes.

| Pass | Example | Said | Should be | New $w$ | New $b$ |
|---|---|---|---|---|---|
| 1 | (1,1) | 0 | 1 | (1,1) | 1 |
| 2 | (0,0) | 1 | 0 | (1,1) | 0 |
| 2 | (0,1) | 1 | 0 | (1,0) | −1 |
| 2 | (1,1) | 0 | 1 | (2,1) | 0 |
| 3 | (0,1) | 1 | 0 | (2,0) | −1 |
| 3 | (1,0) | 1 | 0 | (1,0) | −2 |
| 3 | (1,1) | 0 | 1 | (2,1) | −1 |
| 4 | (1,0) | 1 | 0 | (1,1) | −2 |
| 4 | (1,1) | 0 | 1 | (2,2) | −1 |
| 5 | (0,1) | 1 | 0 | (2,1) | −2 |

On pass 6 every example is right, so learning stops with $w = (2, 1)$ and $b = -2$. Check: $(1,1) \to 2 + 1 - 2 = 1 > 0$, so yes. $(1,0) \to 2 - 2 = 0$, not above 0, so no. $(0,1) \to 1 - 2 = -1$, no. $(0,0) \to -2$, no. The line $2x_1 + x_2 = 2$ separates the one "yes" corner from the other three.

**Why XOR fails.** XOR wants (0,1) and (1,0) as "yes" and (0,0) and (1,1) as "no". The two "yes" points lie on opposite corners, and no straight line can separate them from the other two. The perceptron would keep making mistakes forever.

?? Why can a single perceptron never learn XOR?
- It runs out of memory.
- *No single straight line separates the two "yes" corners from the two "no" corners.
- XOR has too many inputs.
- The learning rate is always wrong.
>> XOR is not linearly separable.

## 4
```python
import numpy as np
def train_perceptron(X, y, eta=1.0, epochs=100):
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(epochs):
        mistakes = 0
        for xi, yi in zip(X, y):
            pred = 1 if xi @ w + b > 0 else 0
            if pred != yi:
                w += eta * (yi - pred) * xi
                b += eta * (yi - pred)
                mistakes += 1
        if mistakes == 0:
            break
    return w, b
```

**Facts worth knowing.**

- **Convergence.** If the data are linearly separable with some margin $\gamma$ and all points lie within a radius $R$, the perceptron makes at most $(R/\gamma)^2$ mistakes, however many examples there are (Novikoff, 1962). The bigger the margin, the faster it learns.
- **No convergence otherwise.** On data that no line separates, the weights wander forever. Use a maximum number of passes, or average the weights.
- **Scaling.** The mistake bound depends on $R$, so scale features ([[feature-scaling]]).
- **Not probabilistic.** It gives a hard yes or no, and no confidence.

**Relatives.**

| Method | Difference |
|---|---|
| [[logistic]] regression | Smooth output, learns from every example, gives probabilities |
| [[svm]] (support vector machine) | Picks the line with the widest margin |
| Multi-layer network | Stacks neurons to bend the boundary, trained by [[backprop]] |

Library versions: `sklearn.linear_model.Perceptron`. It is rarely the final model now, but it is a handy, very fast baseline for large sparse text data.

?? What is the main practical problem if you run the perceptron on data that are not linearly separable?
- It finishes too fast.
- *The weights never settle, so you must cap the passes or average the weights.
- It always gets 100% accuracy.
- It deletes the hard examples.
>> Each pass keeps finding mistakes and changing the weights, so it never stops by itself.

## 5
**History.** McCulloch and Pitts (1943) proposed a simple model of a neuron as a threshold device. Rosenblatt (1958) added learning, and built the Mark I Perceptron in hardware. Novikoff (1962) proved the convergence guarantee. Minsky and Papert (1969) analysed what single-layer perceptrons cannot compute, such as XOR and some forms of connectedness. The book is often blamed for a long slowdown in neural-network research, although historians debate how much it caused, and how much the lack of computing power and data did.

**What fixed it.** Multi-layer networks can represent XOR, and in 1986 Rumelhart, Hinton and Williams popularised backpropagation as a way to train them ([[backprop]]). Later results show that one hidden layer is enough to approximate any smooth function in principle ([[universal-approx]]).

**Still a research object.** Averaged and voted perceptrons (Freund and Schapire, 1999) gave strong, simple classifiers and links to margin theory. Structured perceptrons (Collins, 2002) were used for tagging and parsing text. Perceptron-style mistake-driven learning is also a clean setting for studying online learning and mistake bounds.

**Bridges to modern AI.** Every neuron in a modern [[transformer]] is a perceptron-like unit with a smooth activation. Questions about what such units can represent and how easily they can be learned, such as how data geometry affects learning, are still being studied.

Open: what simple learning rules like this one can explain about how much larger networks learn from data.

?? What did the Novikoff (1962) theorem show?
- That perceptrons can learn XOR.
- *That on linearly separable data with a margin, the perceptron makes only a bounded number of mistakes.
- That perceptrons always overfit.
- That perceptrons need a million examples.
>> The mistake count is at most (R/γ)², so training must end on separable data.

@@ universal-approx
say: A network with one hidden layer and enough neurons can match any smooth function as closely as you like, in principle; whether training can actually find it is another matter.
mixup: The theorem says a good network exists. It does not say how many neurons you need, that training will find it, or that it will work on data it has not seen. Being able to fit something is far weaker than being able to learn it.
real: George Cybenko proved in 1989 that a network with one hidden layer of sigmoid neurons can approximate any continuous function on a bounded region as closely as you want, given enough neurons. Hornik, Stinchcombe and White published a closely related result the same year, and Hornik showed in 1991 that the result does not depend on the particular activation function. Together they are known as the universal approximation theorems.

## 1
Imagine drawing any curve you like, such as a hill, a wave or a squiggle, using only short straight sticks laid end to end. With a few sticks, your drawing is rough. With a hundred, it looks smooth. With enough, you can match the curve so closely that nobody can see the difference.

A neural network works somewhat like that. Each neuron in a hidden layer contributes one simple piece, and the network adds the pieces together. The surprising result is that there is no curve it cannot copy, as long as you allow enough pieces.

That is the **universal approximation theorem**: a network with just one hidden layer and enough neurons can match any smooth function, as closely as you like.

But a drawer who could draw anything still needs to know where to put the sticks. The theorem says the sticks exist. It does not say how to find them, and learning is the hard part.

?? What does the universal approximation theorem promise?
- That every network trains successfully.
- *That a network with enough hidden neurons can match any smooth function, in principle.
- That more layers are never needed.
- That a network will work on new data.
>> It is a statement about what a network can represent, not about what training will find.

## 2
The **universal approximation theorem** says that for any continuous function on a bounded region, and any error you will tolerate, there is a [[network]] with a single hidden layer, and a suitable activation function such as a sigmoid or a ReLU, that stays within that error everywhere on the region. The catch is the number of hidden neurons, which may need to be very large.

**Why it matters.** It tells us a [[neuron|neuron-based]] model is not limited in what shapes it can express. If a pattern can be described by a reasonable function, there is a network that fits it. This is part of why neural networks became the general tool of AI.

**What it does not say.**

- **How many neurons.** For some functions, the number grows astronomically.
- **That training finds the weights.** [[gradient-descent|Gradient descent]] may get stuck, or never reach the best network ([[loss-landscape]]).
- **That it generalises.** A network can fit your training points perfectly and still fail on new ones ([[overfitting]], [[generalisation]]).
- **That one layer is the best design.** Deep networks often need far fewer neurons than a wide, shallow one.

**How to think about it.** Picture the network as a box of building blocks. The theorem says the box is big enough to build anything. The rest of deep learning is about [[parameters|finding the right arrangement]]: with [[backprop]] and [[sgd|mini-batches]] for training, and depth, structure and [[regularisation]] for finding arrangements that work on new data. The related [[perceptron]] showed a single neuron is limited; one hidden layer removes the limit in principle.

?? Why do practitioners still use many layers if one hidden layer can approximate anything?
- Because the theorem is false.
- *Because a single layer may need an enormous number of neurons, and deeper networks can be far more efficient and easier to train.
- Because layers add colour.
- Because one layer cannot use ReLU.
>> The theorem is about possibility, not efficiency or learnability.

## 3
**Building a curve from ReLU pieces.** A ReLU neuron outputs $\max(0, x - c)$: flat zero until $x$ passes $c$, then rising with slope 1. Adding several such "hinges", each bending the line at a new point, builds a piecewise-straight curve.

Approximate $f(x) = x^2$ on $[0, 1]$ using bends at $0.25$, $0.5$ and $0.75$. The curve passes through $f$ at the points $0, 0.25, 0.5, 0.75, 1$, which have values $0, 0.0625, 0.25, 0.5625, 1$.

The slopes of the straight stretches between those points are $0.25$, $0.75$, $1.25$ and $1.75$. Each bend raises the slope by $0.5$. So:

$$\hat f(x) = 0.25\,x + 0.5\,\mathrm{ReLU}(x - 0.25) + 0.5\,\mathrm{ReLU}(x - 0.5) + 0.5\,\mathrm{ReLU}(x - 0.75)$$

Check at $x = 0.5$: $0.125 + 0.5 \times 0.25 = 0.25$, which is exactly $0.5^2$. Check at $x = 1$: $0.25 + 0.375 + 0.25 + 0.125 = 1$. At $x = 0.375$, halfway between two bends, the true value is $0.1406$ and the approximation gives $0.09375 + 0.5\times 0.125 = 0.15625$ (more than the true value by $0.0156$).

**How accuracy improves.** With evenly spaced bends a distance $h$ apart, the biggest error for $x^2$ is $h^2/4$. With 4 pieces, $h = 0.25$ and the error is $1/64 \approx 0.0156$. Double the pieces to 8 and the error falls to $1/256$, four times smaller. More neurons, better fit.

**The same idea in two dimensions** needs bumps rather than bends, and the number of neurons needed grows quickly with the number of inputs. That is the practical limit hiding behind the theorem.

?? In the $x^2$ example, what happens to the biggest error when the number of straight pieces is doubled?
- It doubles.
- *It falls to a quarter.
- It stays the same.
- It becomes zero.
>> The error is $h^2/4$, so halving the spacing divides it by 4.

## 4
```python
import torch, torch.nn as nn
x = torch.linspace(-3, 3, 400)[:, None]
y = torch.sin(2 * x)
net = nn.Sequential(nn.Linear(1, 50), nn.ReLU(), nn.Linear(50, 1))   # one hidden layer
opt = torch.optim.Adam(net.parameters(), lr=1e-2)
for step in range(3000):
    loss = ((net(x) - y) ** 2).mean()
    opt.zero_grad(); loss.backward(); opt.step()
print(loss.item())                              # small: the shape is easy to fit
```

**What practice adds to the theorem.**

- **Activation.** Cybenko covered sigmoids. Leshno and colleagues (1993) showed that any continuous activation that is not a polynomial works; ReLU does.
- **Width and depth.** Lu and colleagues (2017) and Hanin and Sellke (2017) studied how narrow a deep ReLU network can be and still approximate any continuous function: roughly as wide as the number of inputs plus one.
- **Depth saves neurons.** Telgarsky (2016) and Eldan and Shamir (2016) built functions that a deeper network represents with a modest number of neurons, but a shallow one needs exponentially many.
- **Rates.** Barron (1993) showed that for a class of smooth functions the error with $n$ neurons falls as $1/\sqrt{n}$, regardless of the number of input dimensions.

**Debugging lessons.** If a network cannot fit even a tiny training set, the cause is rarely the theorem: check the learning rate, initialisation, scaling of inputs and bugs ([[debugging-nets]]). To test capacity, try to overfit 10 examples on purpose. If it cannot, something is broken.

**Fitting is not learning.** Zhang and colleagues (2017) showed that standard image networks can fit even completely random labels on training pictures. The capacity to fit anything is real, which is why test data, regularisation and good design matter.

?? What did Zhang and colleagues (2017) show about image networks?
- They can never memorise.
- *They can fit completely random labels, so the ability to fit does not show that anything useful was learned.
- They only work on photos.
- They need no training data.
>> Fitting random labels shows capacity is huge, so low training loss alone proves little.

## 5
**The classic results.** Cybenko (1989) and Hornik, Stinchcombe and White (1989) proved universality for sigmoid-type networks; Hornik (1991) and Leshno and colleagues (1993) widened it to almost any non-polynomial activation. Later work swapped width for depth: networks of bounded width but unlimited depth are also universal.

**Beyond existence.** The open questions are quantitative. How many neurons does a given kind of function need? Barron's rate gives a dimension-free bound for functions with a particular kind of smoothness, but real data, such as images, are not obviously in that class. Which functions are efficiently learnable by gradient descent, rather than merely representable? Some functions, such as parities, are representable but known to be hard to learn by gradient methods in certain settings.

**New settings.** Universality results now exist for transformers: Yun and colleagues (2020) showed they can approximate any continuous sequence-to-sequence function on bounded inputs ([[transformer]]). There are also results for networks acting on functions rather than vectors (neural operators), and on graphs ([[gnn]]).

**Generalisation.** Much of modern theory asks not what networks can fit but what they do fit when trained by [[sgd]], and why big networks that can memorise often generalise anyway ([[double-descent]]).

Open: a theory of which functions deep networks learn efficiently from realistic amounts of data.

?? What is the main unsolved question that the universal approximation theorem leaves open?
- Whether networks can represent smooth functions at all.
- *Which functions training can actually find, from realistic amounts of data, and with how many neurons.
- Whether ReLU is a valid activation.
- Whether networks have a hidden layer.
>> Representability is settled; learnability and efficiency are not.

@@ pooling
say: Pooling shrinks a feature map by replacing each small patch with one number, usually its largest value, so the network keeps what it found and drops the exact position.
mixup: Pooling does not blur or delete the picture at random. Max pooling keeps the strongest signal in each patch, so it remembers that a feature was present, but it deliberately forgets exactly where in the patch it was. That is useful for recognising things, but costly when precise position matters.
real: AlexNet, the network that won the 2012 ImageNet challenge, used max pooling with 3 by 3 windows moving 2 steps at a time, so neighbouring windows overlapped. The 1998 LeNet-5 digit reader used a similar shrinking step called subsampling, and Fukushima's 1980 Neocognitron had the same idea of pooling nearby detectors.

## 1
Imagine a huge wall map where every shop that sells umbrellas is marked with a red dot. You want a small version to carry in your pocket. You cut the map into squares of four, and for each square, if any shop in it sells umbrellas, you put a single red dot in the new, smaller square.

The pocket map is a quarter of the size. You lost the exact street, but you kept the answer to "is there an umbrella shop around here?" And if the wall map is moved a little, your pocket map barely changes.

**Pooling** does this to the maps of detected features inside an image network. It slides over the map in small patches, and replaces each patch with one number, often the largest. Later layers then have less to process and look at a wider area at once.

?? What does max pooling keep from each patch?
- The average colour.
- *The strongest value in it.
- The position of every pixel.
- A random value.
>> It reports that a feature appeared in the patch, and drops where exactly.

## 2
**Pooling** is a step in a [[convolution|convolutional]] network that reduces the size of a feature map by summarising small patches.

- **Max pooling**: take the largest number in each patch. The most common choice.
- **Average pooling**: take the mean.
- **Global average pooling**: average the whole map into one number per channel, often used just before the final classifier.

A typical setting is a $2 \times 2$ window that moves 2 steps at a time (the **stride**), which halves the width and height and so keeps a quarter of the numbers.

**Why do it?**

- **Less work and memory.** Fewer numbers flow to later layers.
- **A wider view.** After pooling, a $3 \times 3$ filter covers a larger part of the original picture ([[convolution]]).
- **A little shift tolerance.** If a feature moves by a pixel, the pooled result often stays the same.

**What it costs.** Exact position is thrown away, which hurts tasks that need fine detail, such as pointing out each pixel of an object ([[segmentation]]) or counting.

**How to think about it.** Convolution asks "is the pattern here?" at every place. Pooling answers "is it anywhere around here?" Alternating them builds a pyramid: small patterns first, then bigger patterns made from them. That is the plan of classic designs such as the ones in [[cnn-architectures]]. In recent models, [[attention]] often does the job of gathering information from a wider area, and pooling has become less central.

?? Why is pooling often used after a convolution?
- To make the image brighter.
- *To shrink the feature map and let later layers see a wider area, with some tolerance to small shifts.
- To add more channels.
- To undo the convolution.
>> Summarising patches reduces cost and builds up from small features to larger ones.

## 3
**Max pooling by hand.** Take this $4 \times 4$ feature map and a $2 \times 2$ window with stride 2.

| | | | |
|---|---|---|---|
| 1 | 3 | 2 | 1 |
| 4 | 6 | 5 | 2 |
| 7 | 2 | 9 | 8 |
| 3 | 1 | 4 | 6 |

Each of the four $2 \times 2$ blocks gives one number.

- Top left: 1, 3, 4, 6, so max = 6; average = 3.5.
- Top right: 2, 1, 5, 2, so max = 5; average = 2.5.
- Bottom left: 7, 2, 3, 1, so max = 7; average = 3.25.
- Bottom right: 9, 8, 4, 6, so max = 9; average = 6.75.

Max pooling gives $\begin{pmatrix} 6 & 5 \\ 7 & 9 \end{pmatrix}$. Average pooling gives $\begin{pmatrix} 3.5 & 2.5 \\ 3.25 & 6.75 \end{pmatrix}$. Sixteen numbers became four.

**Output size.** For input width $n$, window $k$ and stride $s$ (no padding): $\lfloor (n - k)/s \rfloor + 1$. For $n = 224$, $k = 2$, $s = 2$: $(224 - 2)/2 + 1 = 112$. For $n = 55$ with a $3 \times 3$ window and stride 2, as in AlexNet: $(55 - 3)/2 + 1 = 27$.

**Shift tolerance, and its limit.** One row, pooled with window 2: $[9, 0, 0, 0]$ gives $[9, 0]$. Shift the 9 one place right: $[0, 9, 0, 0]$ also gives $[9, 0]$, unchanged. But shift once more: $[0, 0, 9, 0]$ gives $[0, 9]$, so the output changed. Pooling only tolerates shifts that stay within a window.

?? What is the max pool of the patch 2, 1, 5, 2?
- 2
- 10
- 2.5
- *5
>> Max pooling keeps the largest number in the patch.

## 4
```python
import torch.nn as nn
block = nn.Sequential(
    nn.Conv2d(64, 128, kernel_size=3, padding=1), nn.ReLU(),
    nn.MaxPool2d(kernel_size=2, stride=2),         # 112x112 -> 56x56
)
head = nn.Sequential(nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(512, 1000))
```

**Design choices.**

| Choice | Effect |
|---|---|
| Max vs average | Max keeps strong detections; average keeps overall presence and gives smoother gradients |
| Overlapping windows (3x3, stride 2) | Slightly better accuracy in AlexNet, a bit more compute |
| Global average pooling | Removes huge fully connected layers and fixes the output size whatever the input size (Lin and colleagues, 2013, "Network in Network") |
| Strided convolution instead | The network learns its own downsampling (Springenberg and colleagues, 2014) |

**Gradient flow.** In backpropagation through max pooling, only the position that held the maximum receives gradient; the others get zero. Average pooling spreads it evenly.

**Known issue.** Strided pooling ignores the sampling rule from signal processing: small shifts of the input can change the output a lot. Zhang (2019) showed that blurring before downsampling ("anti-aliased" pooling) makes networks more consistent under shifts and often slightly more accurate.

**Debugging.** If a model for fine detail does badly, check whether pooling has shrunk the map too far: print each layer's shape. For segmentation or detection, keep skip connections that carry the high-resolution features around the pooling ([[detection]]).

?? What does global average pooling do just before the classifier?
- Doubles the size of the map.
- *Averages each whole feature map into a single number, so the classifier gets a fixed-size input.
- Adds noise.
- Removes the channels.
>> One average per channel gives a short vector regardless of picture size.

## 5
**Why it exists.** Fukushima's Neocognitron (1980) alternated feature-detecting and position-tolerant layers, inspired by Hubel and Wiesel's studies of the cat visual cortex. LeCun and colleagues (1998) turned this into a trainable system, and AlexNet (Krizhevsky, Sutskever and Hinton, 2012) made max pooling standard.

**Is pooling needed?** Springenberg and colleagues (2014) found that replacing pooling with strided convolutions matched pooled networks. Vision transformers drop it altogether, cutting images into patches and letting [[attention]] mix information across the whole picture ([[vit]]). Many modern convolutional networks, such as ConvNeXt (Liu and colleagues, 2022), downsample with strided convolutions, and pooling survives mainly as global average pooling at the end.

**What shift tolerance is really worth.** Azulay and Weiss (2019) showed that modern networks are often much less shift-invariant than assumed: moving an image by a pixel can change a prediction, because strided operations break the invariance. Zhang (2019) proposed blur-pooling as a partial remedy.

**Capsules.** Hinton and colleagues argued that pooling loses information about how parts relate to each other, and proposed capsule networks (Sabour and colleagues, 2017) as an alternative, though these did not displace standard designs.

Open: the best way to build position-aware and shift-consistent summaries of an image, and whether any fixed pooling operation is needed at all in very large models.

?? What did Springenberg and colleagues (2014) find about pooling layers?
- Pooling is required for any accuracy.
- *Replacing them with strided convolutions could match them.
- Pooling makes images larger.
- They only work on audio.
>> A convolution with a stride of 2 can learn its own way to shrink the map.

@@ cnn-architectures
say: LeNet, AlexNet, VGG, GoogLeNet and ResNet were the landmark image networks, and each taught the field a lesson about how to build deep vision models.
mixup: These are not just a list of older models to memorise. Each solved a particular problem: AlexNet showed that depth plus GPUs works, VGG that small repeated filters suffice, and ResNet that skip connections allow depth beyond a hundred layers. The lessons still shape new designs.
real: The yearly ImageNet challenge shows the progress. In 2012 AlexNet reached about 15.3% top-5 error. By 2015 ResNet, a network of 152 layers from Kaiming He and colleagues at Microsoft Research, reached about 3.6% (3.57% for an ensemble), below the roughly 5% that the challenge's organisers measured for a trained human on the same task.

## 1
Think of how houses got taller. Early builders could only go up a few floors, because the walls would crack. Then someone found a better frame, and houses went up ten floors. Then someone added lifts and strong steel and went to a hundred.

Image-recognising networks went through the same story. **LeNet** (1998) was a small network that read handwritten digits. **AlexNet** (2012) was a much bigger one that, run on graphics cards, won the ImageNet challenge by a wide margin. **VGG** showed that you can build very deep networks by stacking one simple block. **ResNet** (2015) added shortcuts that let information skip past layers, and suddenly networks of 150 layers trained well.

Each design taught builders something new. Together they are the history of how we learned to make networks that see.

?? What did ResNet add that let networks become much deeper?
- Bigger pictures.
- *Shortcuts that let information skip past layers.
- Fewer training examples.
- A new way to label images.
>> Skip connections keep the signal and gradient flowing through very deep stacks.

## 2
These are the landmark networks built from [[convolution|convolutions]] and [[pooling]]. Each came with an idea.

- **LeNet-5** (1998): convolution, subsampling, repeated, then a small classifier. It read bank-cheque digits.
- **AlexNet** (2012): the same pattern, much bigger, with ReLU activations, dropout, data augmentation and two GPUs for training ([[dropout]], [[augmentation]]). It started the deep-learning boom.
- **VGG** (2014): use only $3 \times 3$ convolutions, in repeated blocks, and go deeper (16 or 19 layers).
- **GoogLeNet / Inception** (2014): run several filter sizes in parallel in one block, and use cheap $1 \times 1$ convolutions to keep the size down.
- **ResNet** (2015): add the input of a block back to its output, so each block learns only a correction ([[residual]]). This allowed 50, 101, 152 or even 1,000 layers.

**What they share.** A **backbone**: a stack of convolution stages that shrink the map and grow the number of channels, ending in a classifier. The same backbones are reused for other tasks, such as [[detection|finding objects]], by adding a different head ([[transfer]]).

**What came later.** Efficient designs for phones (MobileNet, EfficientNet) and, since 2020, transformers for images ([[vit]]). But convolutional networks remain strong and cheap, and are still deployed widely ([[edge]]).

**How to think about it.** Each step answered "why can't we go deeper or cheaper?": more data and GPUs, then smaller filters, then shortcuts. The family tree helps you read any new vision paper.

?? What was VGG's main design idea?
- Parallel branches with different sizes.
- *Stack many small 3 by 3 convolutions in repeated blocks.
- Use only fully connected layers.
- Remove all pooling and convolutions.
>> A simple, uniform pattern of small filters repeated for depth.

## 3
**Why small filters win.** Two stacked $3 \times 3$ convolutions see a $5 \times 5$ area. With $C$ channels in and out, the weights are:

- one $5 \times 5$ layer: $25 C^2$,
- two $3 \times 3$ layers: $2 \times 9 C^2 = 18 C^2$.

For $C = 64$: $25 \times 4{,}096 = 102{,}400$ against $73{,}728$. Three $3 \times 3$ layers see $7 \times 7$ with $27 C^2 = 110{,}592$ weights, against $49 C^2 = 200{,}704$ for one $7 \times 7$ layer. You get fewer weights, and extra non-linearities between layers.

**The family at a glance.**

| Network | Year | Layers | Parameters | ImageNet top-5 error |
|---|---|---|---|---|
| LeNet-5 | 1998 | 5 | about 60 thousand | (digits, not ImageNet) |
| AlexNet | 2012 | 8 | about 60 million | 15.3% |
| VGG-16 | 2014 | 16 | about 138 million | 7.3% (runner-up in 2014) |
| GoogLeNet | 2014 | 22 | about 7 million | 6.7% (winner in 2014) |
| ResNet-152 | 2015 | 152 | about 60 million | 3.57% (ensemble) |

**Where VGG's weights are.** Its first fully connected layer takes $7 \times 7 \times 512$ numbers into 4,096 units: $25{,}088 \times 4{,}096 \approx 102.8$ million weights, three quarters of the whole network in one layer. Later designs replaced such layers with global average pooling.

**The ResNet idea.** A block computes $y = x + F(x)$. If the best thing for a block to do is nothing, it only has to learn $F = 0$, which is easy. Without the shortcut, learning "nothing" means learning the identity, which is hard. In the original paper, a plain 34-layer network had a higher training error than an 18-layer one; with shortcuts, the deeper one was better.

?? Compare one 5 by 5 convolution with two stacked 3 by 3 convolutions, with 64 channels in and out. Which has fewer weights?
- The 5 by 5, with 102,400.
- *The two 3 by 3, with 73,728.
- They have exactly the same number.
- Neither has any weights.
>> Two stacked 3 by 3 layers use 18 C² weights against 25 C² for one 5 by 5 layer.

## 4
```python
import torch, torchvision
model = torchvision.models.resnet50(weights="IMAGENET1K_V2").eval()
x = torch.randn(1, 3, 224, 224)
print(sum(p.numel() for p in model.parameters()) / 1e6)   # about 25.6 million parameters
logits = model(x)                                         # shape (1, 1000)
```

```python
class BasicBlock(torch.nn.Module):          # the ResNet-18/34 building block
    def __init__(self, c):
        super().__init__()
        self.f = torch.nn.Sequential(
            torch.nn.Conv2d(c, c, 3, padding=1, bias=False), torch.nn.BatchNorm2d(c), torch.nn.ReLU(),
            torch.nn.Conv2d(c, c, 3, padding=1, bias=False), torch.nn.BatchNorm2d(c))
    def forward(self, x):
        return torch.relu(x + self.f(x))     # the shortcut
```

**Choosing a backbone in practice.**

| Need | Typical choice |
|---|---|
| Strong, simple baseline | ResNet-50 |
| Phone or edge device | MobileNet, EfficientNet-Lite |
| Best accuracy per compute | EfficientNet, ConvNeXt |
| Very large data | Vision transformer ([[vit]]) |

**Habits.**

- Start from pretrained weights and fine-tune ([[transfer]], [[fine-tuning]]); training from scratch needs far more data.
- Match the preprocessing the weights were trained with, including size and normalisation.
- Use batch normalisation carefully when batches are tiny ([[normalisation]]).
- Profile before choosing: parameter count is not speed. Memory traffic and layer shapes often matter more ([[profiling]]).

**Failure modes.** Training stalls in very deep plain stacks without shortcuts, and fine-tuned models can fail under shifts in the data ([[drift]]).

?? Why is it usually better to start from pretrained backbone weights than to train from scratch?
- Pretrained weights are always smaller.
- *The backbone has already learned general visual features, so you need far less data and training time.
- Scratch training is not allowed.
- Pretrained weights ignore the input.
>> Early layers learn edges and textures that transfer to many tasks.

## 5
**Landmark papers.** LeCun and colleagues (1998) trained LeNet-5 with backpropagation. Krizhevsky, Sutskever and Hinton (2012) won ImageNet with AlexNet. Simonyan and Zisserman (2014) introduced VGG; Szegedy and colleagues (2014) introduced GoogLeNet. He and colleagues (2015) introduced ResNet, and the paper became among the most cited in all of AI. Huang and colleagues (2017) went further with DenseNet, connecting every layer to all later ones.

**Efficiency and scaling.** Howard and colleagues (2017) built MobileNet around depthwise-separable convolutions. Tan and Le (2019) showed in EfficientNet how to scale depth, width and resolution together. Liu and colleagues (2022) updated a ResNet with transformer-era training and design choices in ConvNeXt and matched vision transformers, suggesting that much of the gain came from training recipes, not from attention.

**Understanding them.** Veit and colleagues (2016) argued that ResNets behave like ensembles of many shallow paths. Li and colleagues (2018) visualised how shortcuts make the loss surface smoother ([[loss-landscape]]).

**The shift.** Dosovitskiy and colleagues (2020) showed that with enough data a transformer can beat convolutional networks ([[vit]]). Convolution's built-in bias towards locality helps with small data and low compute, which is why these designs persist ([[edge]]).

Open: how much of vision's progress belongs to architecture rather than data and training recipes, and what the best design will be as hardware and data change.

?? What did ConvNeXt (Liu and colleagues, 2022) suggest about vision transformers?
- That attention is impossible to train.
- *That a modernised convolutional network could match them, so much of their gain came from training methods and design details.
- That convolutions cannot see.
- That ImageNet is unusable.
>> Updating a ResNet with modern recipes closed the gap.

@@ lstm
say: LSTMs and GRUs are recurrent units with gates that learn what to remember, what to forget and what to show, so information can survive across hundreds of steps.
mixup: A gate is not a rule someone programmed. It is a learned number between 0 and 1 that multiplies a signal, letting a fraction of it through. The network learns when to open and close the gates from data.
real: Sepp Hochreiter and Jürgen Schmidhuber introduced the LSTM in 1997. By 2016, LSTMs were doing real work at scale: Google's neural machine translation system for Google Translate was built from stacks of eight LSTM layers each in its encoder and decoder, with attention between them.

## 1
Imagine reading a long detective novel and keeping a small notebook. As you read, you decide on each page: should I cross something out because it no longer matters? Should I write down this new clue? And when someone asks "who was in the garden?", which notes do I read out?

A plain recurrent network has no notebook. It has only a fading memory of the last few words, so by page 200 it has forgotten the first chapter.

An **LSTM** (long short-term memory) has the notebook, and three little decisions made at every step: what to **forget**, what to **write**, and what to **show**. The decisions are learned. A **GRU** is a leaner version of the same idea, with two decisions instead of three.

That is why LSTMs could follow sentences, speech and music over long stretches, long before transformers arrived.

?? What are the three decisions an LSTM makes at each step?
- Read, write, delete the file.
- *What to forget, what to write into memory, and what to show.
- Which word to translate.
- Which layer to run.
>> The forget, input and output gates control the memory cell.

## 2
An **LSTM** is a [[sequence-nets|recurrent network]] whose hidden state is split in two: a **cell state** $c_t$, the long-term memory, and a **hidden state** $h_t$, what is passed on and shown. Three **gates**, each a number between 0 and 1 per memory slot, control the flow:

- **Forget gate** $f_t$: how much of the old memory to keep.
- **Input gate** $i_t$: how much of the new candidate content to write.
- **Output gate** $o_t$: how much of the memory to reveal as $h_t$.

The key move: the cell state is updated by **adding**, not by multiplying through a squashing function each step. So information, and the gradient that trains it, can flow through hundreds of steps largely intact.

**Why it was built.** Plain recurrent networks lose their learning signal over long sequences, because gradients shrink step by step ([[vanishing]]), and they are slow to train through time ([[bptt]]). LSTMs were designed to fix exactly that.

**GRU** (gated recurrent unit; Cho and colleagues, 2014): merges the cell and hidden state and uses two gates, update and reset. Fewer parameters, often similar accuracy.

**What they are not.** They are not limited to words: audio, sensor data, music and time series ([[time-series]]) all fit. And they are not obsolete knowledge: the gate idea lives on in modern recurrent designs.

**How to think about it.** A gate is a learned volume knob on a stream of information. Memory is a stream that mostly passes through unchanged, with knobs deciding what to let in and out. LSTMs also feed [[memory-networks|networks with an explicit memory]].

?? Why can an LSTM remember information over many steps better than a plain recurrent network?
- It has more words in its vocabulary.
- *Its cell state is updated by addition, with gates, so signals and gradients can pass along without shrinking each step.
- It reads text backwards.
- It uses no weights.
>> The additive memory path avoids repeated squashing, which was the cause of vanishing gradients.

## 3
**One LSTM step, with numbers.** Take a single memory slot. The old memory is $c_{t-1} = 2.0$. Suppose the gates have computed:

- forget gate $f = 0.9$ (keep most),
- input gate $i = 0.5$ (write half),
- candidate content $g = 0.8$,
- output gate $o = 0.7$.

New memory: $c_t = f \cdot c_{t-1} + i \cdot g = 0.9 \times 2.0 + 0.5 \times 0.8 = 1.8 + 0.4 = 2.2$.

Shown value: $h_t = o \cdot \tanh(c_t) = 0.7 \times \tanh(2.2) = 0.7 \times 0.976 \approx 0.683$.

Notice the old memory was mostly kept (1.8 of the 2.2). That is the point.

**Why this fixes vanishing.** The learning signal travelling back along the memory path is multiplied by the forget gate at each step. If $f = 0.9$, after 50 steps the signal is $0.9^{50} \approx 0.005$, small. If the network learns $f = 0.99$, it is $0.99^{50} \approx 0.61$, still strong. A plain recurrent network multiplies by a weight and a squashing derivative that are often below 1, and the signal dies much faster. The network can learn to set the forget gate near 1 for facts that must be kept.

**Counting weights.** Input size 128, hidden size 256. Each gate and the candidate has weights for $[x_t, h_{t-1}]$: $256 \times (128 + 256) = 98{,}304$. An LSTM has four such blocks: $4 \times 98{,}304 = 393{,}216$ weights, plus biases. A GRU has three blocks: $294{,}912$.

?? In the worked step, why is the new memory 2.2 and not 0.4?
- The forget gate erased the old memory.
- *The forget gate of 0.9 kept most of the old memory (1.8) and the input gate added a little new content (0.4).
- The output gate added 1.8.
- The hidden state was ignored.
>> New memory is kept old memory plus gated new content: 1.8 + 0.4.

## 4
```python
import torch.nn as nn
lstm = nn.LSTM(input_size=128, hidden_size=256, num_layers=2,
               batch_first=True, dropout=0.2, bidirectional=False)
out, (h, c) = lstm(x)          # x: (batch, time, 128); out: (batch, time, 256)
```

**Practical points.**

- **Forget-gate bias.** Starting the forget-gate bias at 1 (Jozefowicz and colleagues, 2015) makes the cell remember by default, which helps early training.
- **Gradient clipping** is still needed, since gradients through time can explode ([[grad-clipping]]).
- **Truncated back-propagation through time** limits how many steps the training signal travels back ([[bptt]]).
- **Regularisation.** Apply dropout between layers; use "variational" dropout, with the same mask at every time step, inside recurrent connections.
- **Padding and packing.** Variable-length batches need packing so that padded steps do not affect the result.
- **Bidirectional** LSTMs read both ways, but cannot be used for live prediction of the next item.

**LSTM or GRU?** Experiments (Chung and colleagues, 2014; Greff and colleagues, 2017) found no consistent winner; GRUs are smaller and faster, LSTMs sometimes better on long dependencies. Greff's large study found no variant clearly better than the standard LSTM, and that the forget gate and the output activation mattered most.

**Speed.** Each step depends on the last, so LSTMs cannot be parallelised across time the way a [[transformer]] can. cuDNN has fused kernels that make them reasonably fast on GPUs.

?? Why are LSTMs slower to train on long sequences than transformers?
- They have more words in their vocabulary.
- *Each time step depends on the previous one, so the steps cannot run at the same time.
- They use no GPUs.
- They have no gradients.
>> Sequential dependence stops parallelism over time; transformers process all positions at once.

## 5
**History.** Hochreiter's 1991 diploma thesis analysed the vanishing-gradient problem, and Hochreiter and Schmidhuber (1997) answered it with the LSTM and its "constant error carousel". Gers, Schmidhuber and Cummins (2000) added the forget gate that most people now think of as part of the LSTM. Cho and colleagues (2014) introduced the GRU. Sutskever, Vinyals and Le (2014) used LSTMs to translate by encoding a sentence and decoding another, and Graves and colleagues used them for speech and handwriting.

**Replaced, but not erased.** Attention (Bahdanau and colleagues, 2014) and then the [[transformer]] (Vaswani and colleagues, 2017) took over most language tasks, because they train in parallel and link distant words directly.

**Back again?** Beck and colleagues (2024) proposed xLSTM, with exponential gating and a matrix-valued memory, and showed competitive language modelling at scale. State-space models such as Mamba ([[ssm]]) and simplified gated recurrences, such as "minLSTM" and "minGRU" (Feng and colleagues, 2024), are designed to train in parallel over time, while keeping the constant-size memory that makes inference cheap.

**Why this matters.** A transformer's cost grows with length because it keeps all past tokens. A recurrent model carries a fixed-size memory, which is attractive for very long inputs, on-device models and streaming.

Open: how well fixed-size memories can match attention on tasks that need exact recall from far back.

?? What advantage do recurrent models such as xLSTM and Mamba keep over standard transformers?
- They need no training.
- *A fixed-size memory, so the cost per new token does not grow with the length of the input.
- They can see future words.
- They never forget anything.
>> They compress the past into a constant-size state, while attention stores every past token.

@@ computation-graph
say: A computation graph writes a calculation as small steps joined by arrows, and walking those arrows backwards gives the gradient of every weight automatically.
mixup: A computation graph is not the same thing as the network's diagram of neurons. It is a finer record of every addition, multiplication and function the numbers went through, and frameworks build it behind the scenes as your code runs.
real: Google released TensorFlow as open-source software in November 2015. Its name describes the design: tensors, which are arrays of numbers, flow along the edges of a graph of operations. PyTorch, released in 2016 and widely adopted soon after, built the graph on the fly as each line of Python ran, which made it much easier to debug and led many researchers to move to it.

## 1
Think of a recipe written as a flowchart. Crack eggs, then whisk. Weigh flour, then sift. Combine the whisked eggs and the flour, then bake. Each box does one small job, and the arrows show which result goes where.

If the cake comes out too salty, you can walk the flowchart backwards and ask at every box: "how much did you contribute to the saltiness?" You find the culprit box and adjust only that.

A **computation graph** is such a flowchart for a calculation. Each box is a simple step, like add or multiply, and arrows carry numbers between them. When a network makes a wrong prediction, the computer walks the graph backwards and works out how much every weight contributed to the error. That tells it which way to nudge each weight, and it is how all deep learning is trained.

?? Why is a calculation drawn as a graph of simple steps?
- To make it look neat.
- *So the effect of every weight on the final error can be worked out by walking the steps backwards.
- To make it run slower.
- So that humans can do it by hand.
>> Simple steps each have an easy rule for how a change passes through them, and the rules chain together.

## 2
A **computation graph** represents a calculation as **nodes** (operations such as add, multiply, ReLU, matrix multiply) joined by **edges** that carry values, usually tensors ([[tensors]]).

**Two passes.**

1. **Forward**: values flow along the arrows from the inputs to the final answer, the [[loss]].
2. **Backward**: starting at the loss, the gradient flows against the arrows. At each node, the [[chain-rule|chain rule]] says: incoming gradient times this node's local slope. Where several paths meet, the gradients add up ([[autodiff]], [[backprop]]).

**Why it matters.** The graph lets a framework differentiate any model automatically, even one you invented this morning. You only write the forward calculation.

**Where you meet it.** Every [[network]] is a computation graph, and so is every training step. Frameworks such as PyTorch and JAX build it ([[frameworks]]). Compilers read the graph to fuse steps and run it faster on chips ([[compile-models]]).

**Static and dynamic.**

- **Static graph**: build the whole graph first, then run it many times (early TensorFlow). Easy to optimise.
- **Dynamic graph**: build the graph as the code runs, fresh each time (PyTorch default). Easy to debug, and the code can use ordinary `if` and `for`.

**What it is not.** It is not the picture of layers and neurons used in diagrams. One layer of a network may be dozens of nodes in the graph.

**How to think about it.** A graph turns "differentiate this program" into a mechanical rule, which is why deep learning scales to models with billions of weights.

?? What happens at each node during the backward pass?
- The node recomputes the whole network.
- *The incoming gradient is multiplied by the node's local slope and passed on, and gradients from several paths are added.
- The node deletes its inputs.
- The node chooses a new learning rate.
>> That is the chain rule applied one node at a time.

## 3
**A small graph by hand.** Compute $y = (x w + b)^2$ with $x = 2$, $w = 3$, $b = 1$.

Forward pass, one node at a time:

- $u = x \cdot w = 6$
- $v = u + b = 7$
- $y = v^2 = 49$

Backward pass, from the output. Start with $\partial y / \partial y = 1$.

- Square node: $\partial y / \partial v = 2v = 14$.
- Add node: it passes the gradient straight to both inputs, so $\partial y/\partial u = 14$ and $\partial y / \partial b = 14$.
- Multiply node: $\partial y / \partial w = x \cdot 14 = 28$ and $\partial y / \partial x = w \cdot 14 = 42$.

Check by expanding: $y = (xw + b)^2$, so $\partial y / \partial w = 2(xw + b)\,x = 2 \times 7 \times 2 = 28$. ✓

**Paths add.** If a value feeds two later nodes, such as $z = a \cdot a$ (the same $a$ used twice), the gradients from both uses are added: $\partial z/\partial a = a + a = 2a$.

**Memory.** The backward pass needs several values from the forward pass: $x$ and $w$ for the multiply, $v$ for the square. The graph keeps them until backward is done. In big models, these saved values fill much of the GPU's memory ([[activation-memory]]).

?? In the example, what is $\partial y / \partial w$?
- 14
- 42
- *28
- 49
>> The square node gives 14, and the multiply node multiplies by $x = 2$.

## 4
```python
import torch
x = torch.tensor(2.0); w = torch.tensor(3.0, requires_grad=True); b = torch.tensor(1.0, requires_grad=True)
y = (x * w + b) ** 2          # the graph is recorded as this line runs
y.backward()                  # walk it backwards
print(w.grad, b.grad)         # tensor(28.) tensor(14.)
print(y.grad_fn)              # the last node: a power operation
```

```python
import jax
f = lambda w, b: (2.0 * w + b) ** 2
print(jax.make_jaxpr(f)(3.0, 1.0))          # prints the graph as a list of primitive operations
print(jax.grad(f)(3.0, 1.0))                # 28.0
```

**Tools to look inside.**

| Tool | What it shows |
|---|---|
| `tensor.grad_fn` | The chain of backward nodes in PyTorch |
| `torch.fx.symbolic_trace` | The forward graph as editable Python objects |
| `torch.compile` | Captures graphs from your code and compiles them |
| `jax.make_jaxpr` | JAX's intermediate form |
| ONNX | A shared file format for graphs ([[model-formats]]) |

**Pitfalls.**

- **Breaking the graph.** Calling `.item()`, converting to NumPy, or `detach()` cuts the link, so gradients stop there.
- **Graph breaks when compiling.** Python control flow that depends on tensor values makes a compiler give up and run slowly.
- **In-place edits** of values the backward pass still needs give errors or wrong gradients.
- **Memory leaks.** Keeping a loss tensor across steps keeps the whole graph alive. Use `loss.item()` for logging.
- Remember `optimizer.zero_grad()`: gradients accumulate by addition.

?? Why does calling `.detach()` on a tensor stop gradients flowing through it?
- It deletes the tensor.
- *It cuts the tensor out of the recorded graph, so the backward pass has no path through it.
- It doubles the gradient.
- It moves the tensor to a CPU.
>> Gradients can only flow along edges that the graph recorded.

## 5
**Where it came from.** Reverse-mode differentiation was described by Linnainmaa (1970) and applied to networks by Werbos (1974) and by Rumelhart, Hinton and Williams (1986) ([[backprop]]). Early libraries such as Theano (Bergstra and colleagues, 2010) made graphs explicit, compiled them and differentiated them automatically. Baydin and colleagues (2018) wrote the standard survey of automatic differentiation in machine learning.

**The static versus dynamic debate.** TensorFlow 1 forced you to build a graph first and then run it; PyTorch recorded as it ran, and most researchers preferred it. TensorFlow 2 made eager execution the default, and the PyTorch 2 paper (Ansel and colleagues, 2024) added `torch.compile`, which captures graphs from ordinary Python code to get speed without losing the flexibility.

**Compilers for graphs.** A graph can be rewritten before it runs: fuse many small operations into one, choose memory layouts, skip work. XLA, TVM (Chen and colleagues, 2018) and MLIR (Lattner and colleagues, 2021) are projects in this space, and new chips depend on them ([[compile-models]], [[ai-chips]]). Techniques such as recomputing values rather than saving them also work at the graph level ([[grad-checkpointing]]).

**Hard cases.** Dynamic shapes, data-dependent control flow, and sparse or irregular models remain awkward to capture as clean graphs. Higher-order derivatives, needed for some optimisers and for meta-learning, multiply the cost.

Open: how to get the flexibility of ordinary programs and the speed of fully optimised graphs without the programmer thinking about the difference.

?? What did `torch.compile` in PyTorch 2 aim to give researchers?
- A way to avoid writing any code.
- *Speed from captured and optimised graphs, while still writing ordinary Python.
- A new loss function.
- A smaller dataset.
>> It captures graphs from normal PyTorch code and compiles them.

@@ energy-models
say: Hopfield networks and Boltzmann machines give every state of a network an energy, and let the network settle downhill into low-energy states that act as memories or as likely patterns.
mixup: These networks are not mainly about predicting an output from an input. They give every configuration an energy, a kind of height, and recalling or sampling means rolling into a valley. They are older cousins of modern networks, not just historical curiosities.
real: In October 2024 the Nobel Prize in Physics was awarded to John Hopfield and Geoffrey Hinton for foundational discoveries that made machine learning with artificial neural networks possible. Hopfield's 1982 network stores patterns as low-energy states, and Hinton, with Ackley and Sejnowski (1985), built the Boltzmann machine from the same energy idea using ideas from statistical physics.

## 1
Picture a marble in a bowl-shaped valley. Wherever you drop it, it rolls down and settles at the bottom. Now imagine a surface with several valleys, each a different memory: your grandmother's face, the smell of rain, a song.

If you drop the marble somewhere on a slope, say you are shown half of the face, it rolls into the nearest valley and you recall the whole face. The marble's height is called **energy**. Low energy means "this fits a memory".

A **Hopfield network** is that surface made from connected neurons. Show it a damaged pattern, and it repairs itself by rolling downhill. A **Boltzmann machine** adds a twist: the marble gets shaken, so it hops around, and we say how likely it is to be in each place. Low-energy places are the most likely.

They were among the first networks that remembered and imagined, and the ideas are returning.

?? In a Hopfield network, what does the network do when you show it a damaged pattern?
- It deletes it.
- *It changes step by step, downhill in energy, until it settles on the nearest stored pattern.
- It multiplies it.
- It guesses randomly forever.
>> Stored patterns are valleys, and the damaged pattern rolls into the closest one.

## 2
**Hopfield network** (1982): $N$ neurons, each on or off ($+1$ or $-1$), joined to each other by symmetric weights. Every state of the network has an **energy**:

$$E(s) = -\tfrac{1}{2} \sum_{i \ne j} w_{ij}\, s_i s_j$$

Each neuron in turn looks at the weighted votes from the others and flips to agree with them. Each flip can only lower the energy, or leave it unchanged, so the network always settles. The stored patterns are set up (by a simple rule) to be low-energy points. This is **associative memory**: you recall a whole pattern from a part of it.

**Boltzmann machine** (1985): the same kind of energy, but neurons switch on at random, with probabilities that make low-energy states likely:

$$P(s) \propto e^{-E(s)/T}$$

This turns the network into a [[probability]] model that can **generate** examples as well as recognise them. Some neurons are hidden, and they learn features the data use. The **restricted** version (RBM) has two layers, with no links inside a layer, and is far easier to train.

**What they are not.** They are not trained by [[backprop]] on input-output pairs, and they are not the ancestors of the [[transformer]] in the sense of design. They are a different family: energy-based models.

**How to think about it.** Instead of asking "what output goes with this input?", an energy model asks "how plausible is this whole configuration?" Memory, generation and inference are all rolling downhill, or sampling near the bottom. That connects to modern [[hopfield-attention|attention seen as associative memory]], to [[generative|generative]] models, and to physics.

?? In a Boltzmann machine, which states are most likely?
- The highest-energy states.
- *The lowest-energy states.
- All states equally.
- Only the stored memory.
>> Probability falls as energy rises: $P \propto e^{-E/T}$.

## 3
**A four-neuron Hopfield memory.** Store the pattern $\xi = (+1, -1, +1, -1)$ with weights $w_{ij} = \xi_i \xi_j$ for $i \ne j$ (so $w_{12} = -1$, $w_{13} = +1$, $w_{14} = -1$, and so on).

**Energy of the stored pattern.** Each of the 12 ordered pairs gives $w_{ij}\,\xi_i\xi_j = (\xi_i\xi_j)^2 = 1$. So $E = -\tfrac12 \times 12 = -6$, the lowest possible.

**A damaged copy.** Flip neuron 2: $s = (+1, +1, +1, -1)$. Now the three pairs involving neuron 2 each give $-1$ (6 ordered pairs, total $-6$) and the other three pairs give $+1$ each (total $+6$). So the sum is 0 and $E = 0$. Higher, so not a valley.

**Repair.** Let neuron 2 look at the others' votes. Its weights are $w_{21} = -1$, $w_{23} = -1$ and $w_{24} = +1$, and the other neurons are $s_1 = +1$, $s_3 = +1$, $s_4 = -1$. So $h_2 = \sum_j w_{2j} s_j = (-1)(1) + (-1)(1) + (1)(-1) = -3$. Negative, so neuron 2 flips to $-1$. The state is $(+1,-1,+1,-1)$ again and the energy drops to $-6$.

**Boltzmann probabilities.** At $T = 1$ compare these two states: $e^{6} \approx 403$ against $e^{0} = 1$. The stored state is about 403 times as likely, a probability of about 99.75% out of the two.

**How many memories?** A Hopfield network of $N$ neurons can reliably store only about $0.14\,N$ random patterns. Beyond that the valleys merge and recall fails. With $N = 100$, that is about 14 patterns.

?? In the example, why does neuron 2 flip back to $-1$?
- It is chosen at random.
- *The weighted votes of the other neurons add up to $-3$, which points to $-1$.
- Its energy was already the lowest.
- All neurons always flip.
>> Each neuron takes the sign of the weighted input from the others, and here that input is negative.

## 4
```python
import numpy as np
def store(patterns):                       # patterns: array of +1/-1, shape (k, N)
    W = patterns.T @ patterns / patterns.shape[1]
    np.fill_diagonal(W, 0)
    return W
def energy(W, s): return -0.5 * s @ W @ s
def recall(W, s, steps=10):
    s = s.copy()
    for _ in range(steps):
        for i in np.random.permutation(len(s)):      # asynchronous updates
            s[i] = 1 if W[i] @ s >= 0 else -1
    return s
```

**Facts that matter.**

- Symmetric weights and no self-connections guarantee that each asynchronous update does not raise the energy, so recall ends.
- Capacity is about $0.14\,N$ for random patterns (Amit, Gutfreund and Sompolinsky, 1985). Similar patterns interfere, and the network can settle into **spurious** mixtures.
- **Training a Boltzmann machine** needs averages over the model's own samples, which is slow. For restricted machines, Hinton (2002) introduced **contrastive divergence**, a quick approximation that made them practical.
- **Sampling** uses Gibbs sampling: update one layer given the other, again and again ([[mcmc]]).

**Where RBMs worked.** Stacking RBMs layer by layer to pre-train deep networks (Hinton and Salakhutdinov, 2006) was one of the results that revived deep learning, and an RBM was part of the winning approach in the Netflix Prize for predicting film ratings (Salakhutdinov, Mnih and Hinton, 2007) ([[recommenders]]).

**Why they faded.** Training was fiddly and slow; backprop with ReLUs, [[gan|GANs]] and [[diffusion|diffusion models]] gave better results more easily.

**Debugging.** Watch the energy of data against the energy of samples: if they drift apart, the model is not learning the right shape. For modern energy-based models, also watch for samples that never leave one valley.

?? What problem did contrastive divergence solve?
- Making networks bigger.
- *Training restricted Boltzmann machines quickly, without running long sampling chains.
- Choosing a learning rate.
- Labelling images.
>> It approximates the learning gradient with a few quick sampling steps.

## 5
**Origins.** Hopfield (1982) showed a physical analogy: a network of simple units has an energy function and settles into stable states, borrowed from magnetic systems called spin glasses. Ackley, Hinton and Sejnowski (1985) added hidden units and a probabilistic rule from statistical physics. Smolensky (1986) described the restricted form, and Hinton (2002) made it trainable at scale. The 2024 Nobel Prize in Physics recognised Hopfield and Hinton for this line of work.

**A comeback.** Krotov and Hopfield (2016) proposed dense associative memories whose capacity can be far greater than $0.14\,N$, and Ramsauer and colleagues (2020) showed that a modern Hopfield network's update rule is mathematically close to transformer attention ([[hopfield-attention]], [[attention]]). That puts memory retrieval at the centre of today's models.

**Energy-based generation.** LeCun and colleagues (2006) wrote a tutorial on energy-based learning, a broad framework in which any scoring function over configurations can be a model. Du and Mordatch (2019) trained large energy-based image models with sampling. Diffusion models can be viewed as learning the slope of an energy-like surface ([[diffusion]]).

**Open problems.** Training energy models is hard because the normalising constant, which sums over all states, cannot be computed; sampling is slow; and it is unclear how best to combine them with large pretrained models.

Open: whether energy-based ideas give more reliable memory, reasoning or inference than today's networks.

?? What did Ramsauer and colleagues (2020) show?
- That Hopfield networks cannot store any memories.
- *That the update rule of a modern Hopfield network is closely related to attention in transformers.
- That Boltzmann machines are faster than GPUs.
- That energy cannot be negative.
>> Retrieving a stored pattern with a modern Hopfield network resembles the weighted lookup done by attention.

@@ loss-landscape
say: If you picture the loss as a surface over every possible setting of the weights, training is a walk downhill across valleys, ridges, plateaus and saddle points.
mixup: The landscape is not a simple bowl with one bottom. In very high dimensions most flat spots are saddles rather than traps, and many different valleys can be nearly as good as each other. Fear of getting stuck in bad local minima has been overstated for large networks.
real: In 2018 Hao Li, Zheng Xu, Gavin Taylor, Christoph Studer and Tom Goldstein published a method for drawing the loss surface of a trained network along two chosen directions. Their pictures showed that adding skip connections, as in ResNet, turns a tangled, spiky surface into a smooth valley, which fits the observation that deep networks with skips are much easier to train.

## 1
Imagine walking in thick fog on hills, trying to reach the lowest point. You cannot see far. You only feel the slope under your feet, so you step downhill. Sometimes the ground is steep, sometimes flat. Sometimes you reach a saddle, flat in one direction, but with a drop on either side, where you can go on if you pick the right way.

Training a network is exactly this walk. Every combination of weights is a place on the map, and the height at each place is the loss: how wrong the network is with those weights. A network with a billion weights lives on a map with a billion directions.

The **loss landscape** is the shape of that map. Its shape explains a lot: why some networks train easily and others get stuck, why a small step can be fine but a big one can wreck everything, and why the answer you find is not the only good one.

?? In the loss landscape picture, what does a position stand for, and what does the height stand for?
- Position is the data, height is the weights.
- *Position is one choice of weights, and height is the loss with those weights.
- Position is time, height is accuracy.
- Position is the learning rate, height is the batch size.
>> Every point is a setting of the weights, and training moves from point to point to lower the loss.

## 2
The **loss landscape** is the graph of the [[loss]] as a function of all the [[parameters]]. Training with [[gradient-descent]] walks downhill on it.

**Features of the terrain.**

- **Minima**: places where all directions go uphill. A **global** minimum is the lowest; a **local** one is a dip with lower ground elsewhere.
- **Plateaus**: broad flat regions where the slope is nearly zero and progress slows.
- **Saddle points**: flat in the slope, but uphill in some directions and downhill in others.
- **Valleys and ridges**: long narrow channels where the surface curves a lot in one direction and little in another. Steps bounce from wall to wall while creeping along the floor.
- **Sharp vs flat minima**: a flat valley floor tolerates small changes in the weights; a sharp one does not.

**Curvature** describes this shape. It is measured by second derivatives, the same idea [[newton|second-order methods]] use ([[hessian]]).

**What we know.** In very large networks, true bad local minima seem rare; most stalls are saddles and plateaus. Many separate minima have a similar loss. And [[overfitting|flatter minima]] tend to generalise a little better.

**How to think about it.** You cannot see the landscape, only walk it. Choices that look like tuning details, such as the [[learning-rate]], the [[optimisers|optimiser]], [[normalisation]] and [[residual|skip connections]], are really ways of reshaping or navigating it. Averaging weights from different valleys, if they lie in one basin, gives [[model-merging]].

**What it is not.** It is not the data's shape. It is the shape of the loss in weight space, and it changes with every dataset and loss function.

?? What is a saddle point?
- The lowest point of the landscape.
- *A point where the slope is zero but the surface goes up in some directions and down in others.
- A point where the loss is infinite.
- A place the optimiser can never leave.
>> It looks like a minimum from the slope alone, but there is a way down.

## 3
**A saddle by hand.** Take $L(x, y) = x^2 - y^2$. At the origin the slope is zero in both directions. But along $x$ the surface curves up (curvature $+2$), and along $y$ it curves down ($-2$). Gradient descent with learning rate 0.1 from the point $(0.1, 0.1)$:

- $x \leftarrow x - 0.1 \times 2x = 0.8x$, so $x$ shrinks: 0.1, 0.08, 0.064, …
- $y \leftarrow y + 0.1 \times 2y = 1.2y$, so $y$ grows: 0.1, 0.12, 0.144, …

After 10 steps, $x \approx 0.011$ and $y \approx 0.62$. The walker lingers near the saddle for a while, then slides away along $y$. A tiny nudge off exact balance is enough to escape.

**How common are saddles?** In $n$ dimensions at a random flat point, each direction is up or down with roughly equal chance. The chance that all $n$ go up (a true minimum) is about $2^{-n}$. For $n = 10$ that is $1/1024$. For $n = 1{,}000$ it is vanishingly small. So most flat points in high dimensions are saddles. (This is a heuristic picture, not a proof for any particular network.)

**Curvature and step size.** On a bowl with curvature $\lambda$, gradient descent with step $\eta$ behaves like this:

| Step size $\eta$ (with $\lambda = 10$) | Each step multiplies $x$ by $1 - \eta\lambda$ | Result |
|---|---|---|
| 0.05 | 0.5 | steady convergence |
| 0.1 | 0 | lands on the minimum |
| 0.2 | −1 | bounces forever |
| 0.25 | −1.5 | diverges |

So training is stable only if $\eta < 2/\lambda_{\max}$, where $\lambda_{\max}$ is the sharpest curvature.

?? With curvature 10, why does a step size of 0.25 make training diverge?
- The curvature is too small.
- *Each step multiplies the distance from the minimum by −1.5, so it grows and overshoots further each time.
- It always converges at 0.25.
- The gradient is zero.
>> The factor $1 - \eta\lambda = -1.5$ has size greater than 1, so errors grow.

## 4
**Measuring curvature.** You rarely build the full Hessian (it has as many rows as parameters squared). Instead:

```python
import torch
def top_curvature(loss, params, iters=20):
    g = torch.autograd.grad(loss, params, create_graph=True)
    v = [torch.randn_like(p) for p in params]
    for _ in range(iters):                                  # power iteration
        Hv = torch.autograd.grad(g, params, grad_outputs=v, retain_graph=True)
        norm = torch.sqrt(sum((h ** 2).sum() for h in Hv))
        v = [h / norm for h in Hv]
    return norm                                             # approx. largest eigenvalue
```

**Slicing the landscape.** Pick two random directions in weight space, normalise them to match the scale of each layer's weights (the "filter normalisation" of Li and colleagues, 2018), and plot the loss on a grid around the trained weights. Cheap, and good for comparing designs.

**What practitioners use this for.**

- **Learning-rate choice.** The largest stable learning rate is tied to the sharpest curvature, so warm-up slowly raises it while the surface is rough ([[lr-schedules]]).
- **Sharpness-aware training.** Foret and colleagues (2021) train for weights whose neighbours also have low loss (SAM), which often improves generalisation.
- **Checking connections.** Interpolating loss along a straight line between two solutions shows whether they share one valley, which matters for [[model-merging]].
- **Debugging.** A flat loss from the first step suggests a plateau, dead activations or bad scaling; sudden spikes suggest a step size too large for local curvature ([[loss-spikes]]).

?? Why is the full Hessian rarely computed for a large network?
- Because it is always zero.
- *It has as many rows and columns as there are parameters, which is far too large to store.
- Because nobody needs curvature.
- Because it only exists for small networks.
>> Methods like power iteration need only products of the Hessian with a vector.

## 5
**Saddles, not traps.** Dauphin and colleagues (2014) argued that the main obstacle in high dimensions is saddle points and plateaus, not bad local minima. Choromanska and colleagues (2015) used a link with spin-glass models to suggest that the local minima of large networks have similar loss. Goodfellow, Vinyals and Saxe (2015) found that along a straight line from the starting weights to the final ones, loss often falls steadily, with no big barriers.

**Valleys connect.** Garipov and colleagues (2018) and Draxler and colleagues (2018) found that independently trained solutions are often joined by simple curved paths along which the loss stays low. Frankle and colleagues (2020) showed that networks fine-tuned from the same early checkpoint often lie in a single flat basin, and Entezari and colleagues (2022) conjectured that most solutions could be linked by straight, low-loss paths once the neurons are reordered ([[model-merging]]).

**Edge of stability.** Cohen and colleagues (2021) observed that with full-batch gradient descent, the sharpest curvature rises until it hovers near the stability limit $2/\eta$, and training keeps working there, contrary to the standard theory.

**Sharpness and generalisation.** Keskar and colleagues (2017) linked large-batch training to sharper minima and weaker generalisation; later work showed sharpness can be changed without changing the function, so the link is subtler than first thought.

Open: which properties of the landscape explain why simple methods find solutions that generalise, and how to design landscapes that make training reliable at large scale.

?? What did Garipov and colleagues (2018) find about solutions from separate training runs?
- They are always identical.
- *Many are connected by simple curved paths along which the loss stays low.
- They are separated by infinitely high walls.
- They all have zero loss.
>> Different solutions often sit in one connected low-loss region.

@@ early-stopping
say: Early stopping watches the loss on held-out data and ends training when it stops improving, keeping the best version of the model seen so far.
mixup: Early stopping is not giving up because training is slow, and it is not judged on the training loss. The training loss usually keeps falling; it is the held-out loss that turns upwards when the model starts to memorise.
real: Lutz Prechelt's 1998 paper "Early stopping, but when?" compared several stopping rules on neural-network training problems and showed that the choice of rule trades training time against final error. It became a standard reference for what to monitor and how long to wait.

## 1
Imagine revising for an exam with practice papers. At first, each practice paper you try gets better marks as you study. After a while you start to learn the particular practice questions by heart. Your score on those same questions keeps going up, but on a fresh paper you start doing slightly worse, because you are memorising instead of understanding.

The smart move is to keep a few fresh papers aside, check yourself on them every so often, and stop studying when the fresh-paper marks stop improving.

**Early stopping** is exactly that for a network. Keep a slice of data the network never trains on, and check the loss on it after every round of training. When that loss stops going down, stop, and go back to the best version.

?? What does early stopping watch?
- The training loss only.
- *The loss on held-out data the model is not trained on.
- The speed of the computer.
- The size of the dataset.
>> Held-out loss shows when the model starts to memorise rather than learn.

## 2
**Early stopping** ends training when the [[validation-set|validation]] loss has stopped improving, and returns the weights from the best point.

**Why it works.** A network first learns broad patterns that apply to new data. Later it starts fitting the noise and quirks of the training set ([[overfitting]]). The training loss still falls, but the validation loss rises. The best model is at the turning point.

**The usual recipe.**

1. Train in rounds (epochs, or every so many steps) ([[epochs]]).
2. After each round, measure the validation loss.
3. Remember the best loss and save the model at that point.
4. If there has been no improvement for a number of rounds, called the **patience**, stop.
5. Load the saved best model.

**Why it counts as regularisation.** A network that has had less time to learn has had less time to memorise. Stopping early limits how far the weights travel from their small starting values, so it plays a similar role to penalties on large weights ([[regularisation]], [[weight-decay]]).

**What it is not.** It is not a way to make the training loss good, and it does not replace gathering more data. And the validation data must be kept apart from the test data used for the final score, or the stopping choice leaks into it ([[test-set]], [[leakage]]).

**How to think about it.** Early stopping turns "how long to train" into something you measure, not guess. It is the simplest reading of a [[learning-curves|learning curve]]: look for the point where the validation line turns up.

?? Why must you keep the validation set separate from the final test set when using early stopping?
- Because the test set is smaller.
- *Because the stopping choice uses the validation data, so scores on it are slightly optimistic, and the test must stay untouched.
- Because test sets cannot be used for validation under any law.
- Because early stopping uses no data.
>> Anything used to make a choice is no longer a fair judge of that choice.

## 3
**A worked example.** Validation loss after each epoch, with patience 3:

| Epoch | Validation loss | Best so far | Epochs without improvement |
|---|---|---|---|
| 1 | 0.90 | 0.90 | 0 |
| 2 | 0.70 | 0.70 | 0 |
| 3 | 0.58 | 0.58 | 0 |
| 4 | 0.52 | 0.52 | 0 |
| 5 | 0.50 | 0.50 | 0 |
| 6 | 0.51 | 0.50 | 1 |
| 7 | 0.53 | 0.50 | 2 |
| 8 | 0.52 | 0.50 | 3 |

At epoch 8 the patience of 3 has run out, so training stops. We load the weights saved at epoch 5, where the validation loss was lowest, 0.50. We saved 3 epochs of wasted work and got the better model.

**Choosing the patience.** Validation loss is noisy. With patience 1, a single unlucky epoch stops training too soon. With patience 20, you waste time. Typical values are 3 to 10 epochs for small tasks. A **minimum improvement** (for example, 0.001) stops tiny wiggles counting as progress.

**The cost.** Evaluating on 10,000 validation examples after every epoch adds time. If an epoch takes 60 seconds and validation takes 3 seconds, it adds 5%.

?? In the table, which epoch's weights should you keep?
- Epoch 8, the last one.
- *Epoch 5, where the validation loss was lowest.
- Epoch 1.
- Epoch 3.
>> Early stopping restores the best checkpoint, not the final one.

## 4
```python
best, bad_epochs, patience = float("inf"), 0, 5
for epoch in range(max_epochs):
    train_one_epoch(model, train_loader, opt)
    val_loss = evaluate(model, val_loader)
    if val_loss < best - 1e-3:                       # improved by a minimum amount
        best, bad_epochs = val_loss, 0
        torch.save(model.state_dict(), "best.pt")
    else:
        bad_epochs += 1
        if bad_epochs >= patience:
            break
model.load_state_dict(torch.load("best.pt"))
```

Library versions: Keras `EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True)`, and callbacks in PyTorch Lightning and Hugging Face Trainer.

**Choices and traps.**

- **Monitor what you care about.** Validation loss is smooth; accuracy or F1 may be noisy but closer to the goal ([[metrics]]).
- **Small validation sets** make the curve jumpy. Use a bigger set, or smooth the curve.
- **Interactions with schedules.** A learning-rate decay can improve the loss late; stopping before it can lose that gain ([[lr-schedules]]).
- **Many runs.** If you compare many configurations by their best validation score, that score becomes optimistic ([[sweeps]], [[cross-validation]]).
- **Reproducibility.** Log the stopping epoch; a different seed may stop elsewhere ([[experiment-tracking]]).

**When it does not apply.** Large language models usually see each text only once, so there is no repeated pass to overfit and no early stopping, only a planned length ([[pretraining]]). Fine-tuning on small data is where it matters most ([[fine-tuning]]).

?? Why do large language models trained on data seen once usually not use early stopping?
- They have no loss.
- *Each example is seen about once, so the model cannot memorise by repeated passes, and training length is planned instead.
- They are always underfit.
- They train without data.
>> Overfitting from repeated passes is the problem early stopping solves, and it barely arises there.

## 5
**Theory.** Yao, Rosasco and Caponnetto (2007) analysed early stopping in gradient descent and showed it can reach the best possible error rates in certain settings, with the number of steps acting like a regularisation strength. For a simple quadratic problem, Goodfellow, Bengio and Courville (2016) show that stopping early gives a solution that closely matches the one from an L2 penalty, with training time playing the role of the penalty strength. Prechelt (1998) gave the practical rules.

**Complications in deep networks.** Nakkiran and colleagues (2020) described "epoch-wise double descent": in some settings the test error rises, then falls again with more training, so stopping at the first rise would be a mistake ([[double-descent]]). Power and colleagues (2022) found "grokking": on small algorithmic tasks, a network can memorise the training set, show poor validation performance for a long time, and then suddenly generalise much later. Early stopping would have cut this off.

**Noisy labels.** Li, Soltanolkotabi and Oymak (2020) showed that networks first fit the correct labels and only later memorise the wrong ones, which gives early stopping a rigorous reason to work on noisy data ([[label-noise]]).

**Today.** In practice, early stopping remains a cheap guard on small and medium datasets, and checkpoint selection is common even where full early stopping is not.

Open: how to tell a harmless plateau from the start of grokking or a second descent, and when more training is worth the wait.

?? What did Power and colleagues (2022) observe, which complicates early stopping?
- Validation loss never changes.
- *Networks that had memorised the training set sometimes generalised suddenly after very long training.
- Early stopping always helps.
- Networks forget everything after one epoch.
>> Stopping when validation performance stalls would have missed the later improvement.

@@ weight-decay
say: Weight decay shrinks every weight a little at each training step, which keeps the network from leaning on a few huge weights and usually helps it work on new data.
mixup: Weight decay is not the same thing as an L2 penalty in every optimiser. With plain gradient descent the two are identical, but with Adam they are not, which is why AdamW applies the shrinking separately from the gradient update.
real: In 2017 Ilya Loshchilov and Frank Hutter pointed out that in Adam, the usual way of adding an L2 penalty does not shrink weights evenly, because the penalty's gradient gets rescaled along with everything else. Their fix, decoupling the decay from the gradient update, is called AdamW (published at ICLR 2019) and is now the default optimiser for training most large language models.

## 1
Imagine a shelf where every book is slowly pulled a tiny bit towards the floor by a spring, a little each day. A book stays up only if someone keeps pushing it up. Books that nobody needs drift down; books that matter are pushed back up every day.

**Weight decay** is that spring on every number in a network. At each training step, every weight is shrunk by a small fraction, say one part in a thousand. A weight survives at a large size only if the training keeps finding it useful. Weights that were large just because of a lucky accident in the training data wither away.

The result is a network that spreads the work over many modest weights instead of a few enormous ones, which usually makes it better on examples it has never seen.

?? What does weight decay do at every training step?
- Adds random noise to every weight.
- *Shrinks every weight slightly towards zero.
- Deletes the smallest weights.
- Doubles the learning rate.
>> The shrink is small, and only weights that keep earning their size stay large.

## 2
**Weight decay** multiplies each weight by a number just below 1 at every step, in addition to the usual update from the gradient:

$$w \leftarrow (1 - \eta\lambda)\,w - \eta\,\nabla L$$

Here $\eta$ is the [[learning-rate]] and $\lambda$ is the decay strength.

**The link to an L2 penalty.** Adding $\tfrac{\lambda}{2}\lVert w \rVert^2$ to the loss ([[l1-l2]]) adds $\lambda w$ to the gradient, and with plain gradient descent that is exactly the update above. So weight decay is the deep-learning form of an L2 penalty, and the pull towards zero is a form of [[regularisation]].

**Why it helps.**

- It discourages large weights, which tend to make the output swing wildly with small changes in the input ([[overfitting]]).
- It keeps training numbers in a sensible range.
- With normalisation layers, it sets how fast the effective learning rate changes ([[normalisation]]).

**The Adam catch.** With adaptive optimisers ([[optimisers]]), an L2 term added to the loss gets divided by the optimiser's running scale, so weights with large gradients are shrunk less, which is not what we want. **AdamW** applies the shrink straight to the weights, outside the adaptive step.

**What it is not.** It is not dropout, and not pruning: weights shrink gradually and none are deleted. It is also usually not applied to biases or normalisation scales.

**How to think about it.** Training pulls weights towards whatever fits the data, and decay pulls them back towards zero. Where they settle is a balance. Widely used values are around 0.01 to 0.1, with the larger values common in large-model training.

?? Why was AdamW introduced?
- To make Adam faster at reading data.
- *To apply weight decay directly to the weights, so it is not distorted by Adam's adaptive scaling.
- To remove the learning rate.
- To use fewer layers.
>> In AdamW the shrinking is decoupled from the gradient step.

## 3
**Shrinking by hand.** Let a weight be $w = 2.0$, with learning rate $\eta = 0.1$ and decay $\lambda = 0.01$. Each step multiplies the weight by $1 - 0.1 \times 0.01 = 0.999$. If the gradient from the data were zero:

- After 1 step: $1.998$.
- After 1,000 steps: $2 \times 0.999^{1000} \approx 2 \times 0.368 = 0.735$.

So decay alone cuts the weight by about two thirds over a thousand steps. Real training adds gradient pushes that hold the weight up if it is needed.

**Where the balance falls.** Consider one weight with loss $L(w) = \tfrac12 (w - 3)^2$, so the data alone want $w = 3$. Add an L2 penalty $\tfrac12 \lambda w^2$ with $\lambda = 0.5$. At the balance point, the total slope is zero:

$$(w - 3) + 0.5\,w = 0 \;\Rightarrow\; w = \frac{3}{1.5} = 2.$$

The penalty pulled the weight from 3 down to 2. Bigger $\lambda$ gives a bigger pull: with $\lambda = 2$, $w = 3/3 = 1$.

**Effect on a tiny model.** Suppose a model has two features that carry nearly the same information. Without decay, it might give them weights $(+50, -48)$, which cancel except for noise. With decay, the cheapest way to fit is about $(1, 1)$, because the sum of squares is much smaller. That is more stable and generalises better.

?? A weight is 2.0, the learning rate is 0.1 and the decay is 0.01. What is it after one step with zero gradient?
- 2.0
- *1.998
- 1.8
- 0.02
>> The weight is multiplied by $1 - 0.001 = 0.999$.

## 4
```python
import torch
decay, no_decay = [], []
for name, p in model.named_parameters():
    (no_decay if p.ndim < 2 or "norm" in name else decay).append(p)     # skip biases and norm scales
opt = torch.optim.AdamW(
    [{"params": decay, "weight_decay": 0.1}, {"params": no_decay, "weight_decay": 0.0}],
    lr=3e-4, betas=(0.9, 0.95))
```

**Typical settings.**

| Setting | Typical weight decay |
|---|---|
| PyTorch `AdamW` default | 0.01 |
| Large language models | 0.1 (GPT-3 and the Llama 2 models used 0.1) |
| Image classifiers with SGD | 1e-4 to 5e-4 |
| Fine-tuning a pretrained model | 0 to 0.01 |

**Practical points.**

- **Do not decay everything.** Biases and normalisation parameters are usually left out, since shrinking them hurts without helping.
- **It interacts with the learning rate.** The shrink per step is $\eta\lambda$, so when a schedule lowers $\eta$ the decay also weakens ([[lr-schedules]]). Some libraries tie them, others do not; check which yours does.
- **With normalisation layers,** the scale of a weight matrix often does not change the output at all, so decay acts mostly on the effective learning rate (van Laarhoven, 2017).
- **Tune it in sweeps** together with learning rate and batch size ([[sweeps]]).

**Debugging.** If training loss stalls high, decay may be too strong. If the gap between training and validation loss is large, it may be too weak. Watch the norms of the weights during training; they should settle, not grow without bound.

?? Why is weight decay usually not applied to bias and normalisation parameters?
- They have no gradients.
- *Shrinking them offers little regularisation and can hurt the model's output scale.
- They are too large.
- They are stored on a different chip.
>> Those parameters are few, and pulling them to zero does not help generalisation.

## 5
**Origins.** Hanson and Pratt (1988) and Krogh and Hertz (1991) studied penalties that pull weights towards zero, and showed that a simple weight decay can improve generalisation. Loshchilov and Hutter (2019) separated it from the gradient in Adam.

**Why does it help in huge networks?** The textbook story, that it limits capacity, fits poorly when models are far larger than their data. Zhang and colleagues (2019) described three mechanisms in different settings, and van Laarhoven (2017) showed that with batch normalisation it mainly changes the effective learning rate. D'Angelo, Andriushchenko, Varre and Flammarion (2024) argued that in modern training, including language models trained for a single pass, weight decay is mostly about the training dynamics: it balances with the learning rate to improve how fast and how stably the loss falls, and it helps keep low-precision training stable, not so much about fitting limits.

**Strength by scale.** The best decay value depends on model size, data and the learning-rate schedule. Recent work suggests setting it using the total length of training measured in units of how many steps the decay takes to forget, which gives a way to carry settings between sizes ([[compute-optimal]]).

**Grokking.** Power and colleagues (2022) found that on small algorithmic tasks, strong weight decay helps a network move from memorising to a general rule after very long training.

Open: a full account of why weight decay helps in the largest models, and how to set it without a search.

?? What did D'Angelo and colleagues (2024) argue about weight decay in modern training?
- It does nothing.
- *It mostly shapes training dynamics, balancing with the learning rate, rather than just limiting how much the model can fit.
- It only works for images.
- It makes models larger.
>> Even when overfitting is not the problem, decay changes how the optimisation proceeds.

@@ epochs
say: An epoch is one full pass through the training data, a batch is the small slice used for one update, and a step is that one update.
mixup: An epoch is not an update. One epoch contains many steps, and the number of steps per epoch depends on the batch size. Two people who both say "10 epochs" may have done very different numbers of updates.
real: The GPT-3 paper (Brown and colleagues, 2020) reported how many times each part of its training mix was seen during training on 300 billion tokens. Wikipedia was seen about 3.4 times, while the huge filtered web crawl, Common Crawl, was seen only about 0.44 times, less than once. The authors deliberately sampled the higher-quality sources more than once and the larger, noisier one less than once.

## 1
Suppose you have a stack of 1,000 flash cards to learn. You do not read all of them at once. You take a handful of 10 cards, think about them, and adjust what you remember. Then the next 10. After 100 handfuls you have been through the whole stack.

- One **batch** is a handful: the 10 cards used for one round of learning.
- One **step** is one round: look at a handful, adjust.
- One **epoch** is going through the whole stack once. Here that takes 100 steps.

You would normally go through the stack many times. Each pass is another epoch, and learning improves with each, up to a point.

Those three words describe how nearly all networks are trained.

?? In the flash-card story, what is one epoch?
- One card.
- *One full pass through the whole stack of cards.
- One handful of ten.
- One hour of study.
>> An epoch is the whole data once; a batch is a part of it; a step is one update.

## 2
Training a network uses three nested words.

- **Batch** (or mini-batch): a small group of examples processed together to compute one update ([[sgd]]). The **batch size** is how many.
- **Step** (or iteration): one update of the weights, using one batch.
- **Epoch**: one pass over every example in the training set.

$$\text{steps per epoch} = \frac{\text{number of examples}}{\text{batch size}}$$

(rounded up, unless the last small batch is dropped).

**Why use batches at all?** Using one example per update is noisy and cannot use a GPU well. Using the whole dataset per update is slow, and needs far too much memory. A mini-batch is the compromise: a reasonable estimate of the gradient, and a size that keeps chips busy.

**What to report.** Epochs are easy to say, but steps and the total number of examples seen are what compute depends on ([[flops]]). Learning-rate schedules are often written in steps ([[lr-schedules]]), and the loop that runs it all is the [[training-loop]].

**Many epochs or few?** Small datasets need many passes, because each example teaches only a little. Too many passes lead to memorising ([[overfitting]], [[early-stopping]]). Large language models are trained on so much text that they often see each part once or a few times ([[pretraining]]).

**How to think about it.** An epoch is a count of how much *data* has been used up. A step is a count of how much *learning* has happened. The batch size converts between them.

?? A dataset has 50,000 examples and the batch size is 100. How many steps make up one epoch?
- 100
- *500
- 5,000
- 50,000
>> 50,000 divided by 100 is 500.

## 3
**Counting by hand.** 50,000 images, batch size 100, trained for 30 epochs.

- Steps per epoch: $50{,}000 / 100 = 500$.
- Total steps: $30 \times 500 = 15{,}000$.
- Examples seen: $30 \times 50{,}000 = 1{,}500{,}000$.

**When it does not divide.** 10,000 examples with batch size 64: $10{,}000 / 64 = 156.25$. There are 156 full batches (9,984 examples) and a last batch of 16. Either keep it (157 steps) or drop it (156 steps). Libraries call this `drop_last`.

**Changing the batch size.** With the same 50,000 examples and 30 epochs:

| Batch size | Steps per epoch | Total steps |
|---|---|---|
| 50 | 1,000 | 30,000 |
| 100 | 500 | 15,000 |
| 500 | 100 | 3,000 |

A larger batch gives a smoother gradient estimate and uses a GPU better, but takes fewer steps in the same number of epochs. A common rule of thumb, when you multiply the batch size by $k$, is to multiply the learning rate by about $k$ too, and warm up first (Goyal and colleagues, 2017). It works up to a limit.

**Language models.** They are counted in tokens. If each batch holds 4 million tokens and the training text is 300 billion tokens, one pass takes $300 \times 10^9 / (4 \times 10^6) = 75{,}000$ steps. If the model trains for one pass, that is a single epoch.

?? With 10,000 examples and batch size 64, why might there be 157 steps in an epoch?
- The batch size changes in the middle.
- *There are 156 full batches and a last, smaller batch of 16 left over.
- Each example is used twice.
- The computer adds one for luck.
>> 156 times 64 is 9,984, so 16 examples remain for the last step.

## 4
```python
from torch.utils.data import DataLoader
loader = DataLoader(train_set, batch_size=100, shuffle=True, drop_last=True, num_workers=4)
step = 0
for epoch in range(30):
    for xb, yb in loader:                 # each iteration is one batch
        loss = loss_fn(model(xb), yb)
        opt.zero_grad(); loss.backward(); opt.step()
        step += 1                         # one update
    evaluate(model, val_loader)           # often once per epoch
```

**Details that matter.**

- **Shuffle every epoch**, or the model sees examples in the same order each time and may learn the order.
- **Gradient accumulation** gives a bigger effective batch than memory allows: run several small batches, add their gradients, and update once ([[activation-memory]]). Count the step after the update, not after each small batch.
- **Per-device and global batch size.** With 8 GPUs and 32 examples each, the global batch is 256 ([[data-parallel]]).
- **Batch size and noise.** Small batches give noisier gradients, which can help generalisation a little; McCandlish and colleagues (2018) showed that a "critical batch size" exists, above which a larger batch gives rapidly diminishing returns.
- **Log against steps, tokens and epochs.** Comparing runs only by epoch is misleading when batch sizes differ ([[experiment-tracking]]).
- **Batch normalisation** depends on batch statistics, so very small batches hurt it ([[normalisation]]).

**Resuming.** Save the step and the data position in the checkpoint, not only the weights, so a restart continues where it stopped ([[checkpoints]]).

?? Why shuffle the training data at the start of every epoch?
- To slow training down.
- *So the model does not see examples in the same order each pass and cannot exploit the order.
- To remove duplicates.
- To reduce the number of steps.
>> A fresh random order gives different batches each epoch and better gradient estimates.

## 5
**How much repetition is too much?** Komatsuzaki (2019) argued that for large models, one epoch over a very large dataset is better than many epochs over a smaller one. Hernandez and colleagues (2022) found that repeating even a small part of the training data many times can hurt a model out of proportion to the share repeated. Muennighoff and colleagues (2023) trained many models with repeated data and found that up to about four epochs gave results very close to fresh data, after which extra repeats lost value quickly; they proposed scaling laws for data-limited settings ([[scaling]]).

**Running out of text.** As the supply of high-quality public text becomes a limit, labs use careful repetition, more kinds of data, and synthetic data ([[synthetic-data]], [[data-mix]]).

**Strange effects of training long.** Nakkiran and colleagues (2020) described epoch-wise double descent, and Power and colleagues (2022) described grokking, where generalisation arrives long after the training loss is minimal ([[double-descent]]). These cases show that "epochs until the loss stops falling" is not always the right stopping rule.

**Batch size at scale.** Goyal and colleagues (2017) trained an ImageNet network in about an hour with batches of 8,192 images, using warm-up and a rule that scales the learning rate; researchers continue to study how large batches can go without losing quality.

Open: how to get the most from limited data, and how many passes help rather than harm at very large scale.

?? What did Muennighoff and colleagues (2023) find about repeating training data?
- Repeating never helps.
- *Up to about four passes behaved almost like fresh data, with value falling quickly after that.
- Repeating is always as good as new data.
- Models should never see data twice.
>> A few repeats are cheap; many repeats waste compute.

