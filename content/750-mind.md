@@ social-cognition
say: Social cognition is how the mind makes sense of other people, and it works fast by using shortcuts that are often useful and sometimes wrong.
mixup: A confident first impression is not the same as an accurate one. People agree with each other about what a face "looks like", but that agreement does not show the judgement is right about the person.
real: Todorov and colleagues (2005) showed people pairs of black-and-white photos of the two main candidates in US congressional elections, for about a second each, and asked which looked more competent. The face judged more competent was the actual winner in roughly 70% of the races. The result is real, but it shows how voters may be nudged, not that faces reveal who would govern better.

## 1
You walk into a waiting room and there are two strangers. Within a moment you have a feeling about each. One seems friendly. One seems cold. You could not say why.

Nobody taught you to do this. Your mind is built to size people up quickly, because for most of human history it paid to know fast whether a stranger was a friend or a threat. You pick up on a face, a tone of voice, the way someone stands, and you fill in a story about who they are and what they want.

The trouble is that the story feels like seeing, not guessing. A person with a kind face may be unkind, and a stern face may belong to the gentlest person in the room.

This everyday skill of working out other people is called **social cognition**. It is quick, it is mostly automatic, and it is right often enough that we trust it, and wrong often enough that we should not trust it blindly.

?? Why do first impressions of a stranger feel so certain?
- Because they are almost always correct.
- *Because the mind builds them quickly and automatically, so they feel like plain seeing rather than guessing.
- Because strangers all look the same.
- Because we only judge people we already know.
>> Speed and automatic processing give an impression the feel of fact, whether or not it is accurate.

## 2
**Social cognition** is the set of mental processes we use to notice, interpret, remember and predict what other people are like and what they will do. It covers reading faces and voices, guessing what others think and want ([[theory-of-mind]]), forming impressions, and explaining behaviour ([[attribution]]).

It matters because almost everything we do involves other people: hiring, voting, friendship, dating, trust. You meet it in interviews, in the way a teacher forms a view of a new class, and in the swipe you make on a profile photo. First impressions influence hiring, voting and online dating, although studies find that judgements of traits from faces are often not accurate.

It is not a gift for reading minds, and it is not the same as being judgemental. It is the ordinary machinery, and it works well for some things (is this person angry right now?) and badly for others (is this person honest?).

**How to think about it.** Think of two speeds. A fast, automatic first pass produces a gut feeling from very little information. A slower pass, if you bother to run it, checks the feeling against evidence. Quick judgements of people use the same mental shortcuts as other quick judgements ([[heuristics-biases]], [[dual-process]]), with the same slants. The ideas that build on this include [[stereotypes-prejudice]], [[attitudes]] and the way feeds shape what we see ([[social-networks-media]]).

?? Which kind of judgement does a quick look at a face do best?
- Whether a person is honest.
- Whether a person would be a good leader.
- *Reading a momentary state such as anger or fear.
- Predicting a person's exam results.
>> Expressions signal what a person feels right now, which is far easier to read than lasting traits.

## 3
**A classic experiment, step by step: judging faces in a tenth of a second.** Willis and Todorov (2006) wanted to know how little time people need to form an impression.

1. They took photographs of faces with neutral expressions.
2. One group of people saw each face for 100 milliseconds, a blink. Other groups saw it for 500 ms, or for 1,000 ms, or for as long as they liked.
3. Everybody rated the faces for traits such as trustworthiness and competence.
4. The researchers compared the ratings across groups.

The finding: ratings made after 100 ms were strongly related to ratings made with unlimited time. Extra time made people more confident, not different. So the impression is formed almost at once and later looking mostly confirms it.

**Is the impression accurate? A tiny check by hand.** Suppose 5 people are rated "trustworthy-looking" on a 1 to 7 scale, and later you measure how often each returned a lost wallet they found, in a test with the same chances for everyone.

| Person | Looks (1-7) | Returned wallet (1 = yes) |
|---|---|---|
| A | 6 | 1 |
| B | 2 | 1 |
| C | 5 | 0 |
| D | 3 | 1 |
| E | 7 | 0 |

If looks predicted honesty, high scores would go with 1s. Here the two highest scores, 7 and 6, give one 0 and one 1, and the two lowest, 2 and 3, both give 1s. The pattern is weak. Studies that have done the real version, with many more people, find that facial impressions of traits like trustworthiness predict behaviour only weakly if at all. A review by Olivola and Todorov (2010) argued that people lean too heavily on appearance when judging others.

The agreement among raters is what fools us. If everyone sees the same face as "trustworthy", it seems like a fact about the face. It is a fact about the raters.

?? In the experiment, what happened when people saw a face for only 100 milliseconds?
- They could not rate it at all.
- *Their ratings matched those made with unlimited time, though they were more confident with more time.
- Their ratings were random.
- They always rated the face as untrustworthy.
>> The impression forms almost instantly; extra time mostly adds confidence.

## 4
**Under the hood (specialist).**

**The structure found in face impressions.** Oosterhof and Todorov (2008) asked people to describe faces freely, then reduced the many trait ratings to two main dimensions, roughly *valence* (does this person mean me well?) and *dominance* (can this person act on that?). They then built computer models of faces that varied along those two dimensions and showed that people read the same two things from entirely artificial faces. A face that resembles a happy expression looks trustworthy; one that resembles an angry expression does not. Their account is that we over-apply a general-purpose reading of emotional expressions to faces that are merely at rest.

**A second model, from social psychology: warmth and competence.** Fiske, Cuddy and Glick (2007) argued that judgements of groups and individuals tend to fall on two axes: warmth (intent) and competence (ability). The pairings of high and low give different emotions, such as admiration or pity.

**Methods and limits.**

- **Thin slices.** Ambady and Rosenthal (1993) found that ratings made from very short silent clips of teachers (seconds long) predicted end-of-term student ratings. This is a real result, but it concerns *behaviour* in context, such as warmth and enthusiasm, not fixed faces.
- **Accuracy is hard to measure.** You need a trustworthy measure of the true trait, and traits depend on situation. Many studies of "accuracy" use weak ones.
- **Rater agreement is not validity.** High inter-rater agreement shows reliability, a separate matter from truth ([[reliability-validity]]).
- **Replication.** Some well-known claims, such as links between face shape and aggression, have been disputed or found small in larger samples.

**Where AI meets it.** The link is real but partly cautionary.

- Computers can predict the *human impression* of a face with good accuracy, because that is a learnable pattern in labelled data. That does not mean they can predict the person's real character. A system trained on human ratings learns human slants ([[data-bias]]).
- Claims that software can read criminality, sexuality or honesty from a photo repeat the old error: they find a statistical pattern in who was photographed and how, then present it as a fact about faces.
- Social cognition also gives a vocabulary for judging language models, since some tests of "theory of mind" ([[theory-of-mind]]) have been run on them. How to read those results is disputed.
- The analogy is loose in one respect: a model has no body and no stake in the outcome, so "gut feeling" is only a figure of speech.

?? Why is high agreement among raters about how trustworthy a face looks not evidence that the face tells you about trustworthiness?
- Because raters usually lie.
- *Agreement shows people share the same impression, not that the impression matches the person's real behaviour.
- Because trustworthy people have no faces.
- Because faces change with age.
>> Reliability of the judgement (everyone agrees) is separate from validity (the judgement is right).

## 5
**Open problems in the field.**

- **How accurate is any of it?** Evidence suggests accuracy is higher for current states and for group membership cues such as age than for lasting traits, but the picture is mixed, and the effect of context (clothes, setting, voice) is hard to separate from the face itself.
- **Can the shortcut be turned off?** Knowing impressions are unreliable seems to do little to remove them. Blind hiring (removing names and photos) is used for this reason, though results on how well it improves fairness are mixed.
- **Culture.** Much work uses faces and raters from a few countries. Whether the two-dimension structure appears the same everywhere is still tested.

**Works to know.**

- Todorov and colleagues (2005) found that quick competence judgements of unknown faces matched real US election results in about 70% of cases, and argued that this is an effect of appearance on voters rather than a sign of insight.
- Olivola and Todorov (2010) reviewed studies in which a trait could be checked, and argued that observers often did worse than they would have by ignoring appearance and relying on base rates.
- Oosterhof and Todorov (2008) showed that two dimensions summarise much of how we read neutral faces.

**Where it meets AI.** Models trained on photos and human labels can reproduce biased impressions at scale, and they can do so with a veneer of objectivity. Whether language models have anything like a model of other people's minds, or only copy how people write about minds, is an open question ([[theory-of-mind]]). Auditing what a system has really learned is a live area of work ([[fairness]]).

Open: how much of a person can really be told at a glance, and how to build systems that do not pass off human slants as measurement.

?? What did Todorov and colleagues (2005) find about faces of election candidates?
- Candidates with kinder faces always lost.
- *Faces judged more competent after about a second matched the real winner in roughly 70% of races.
- Voters were never influenced by looks.
- Competent faces were never chosen.
>> The finding shows that looks can influence voting, not that they reveal real competence.

@@ social-networks-media
say: How people are connected and how a feed is designed together shape what spreads, what people see and what they come to believe.
mixup: A social network does not simply show you "what your friends think". What you see is selected from your friends' posts and from strangers' by software that guesses what will keep you looking, so the picture is not a fair sample of anyone's views.
real: Vosoughi, Roy and Aral (2018) studied about 126,000 stories shared on Twitter by about three million people between 2006 and 2017. They found that false stories reached more people, and spread faster, than true ones, and that people, not bots, were the main reason, since false stories seemed new and surprising. The study is about one platform in one period, so it describes a pattern, not a law of all media.

## 1
Imagine a big school where news travels by whispers. If you whisper to your three closest friends, and each tells three of theirs, a story can cross the whole school by lunch.

Now imagine a hallway monitor who hears every whisper and decides which ones to repeat loudly. The monitor does not care whether a story is true. It cares which whispers make people stop and listen. Soon the loudest stories in the school are the ones that provoke the strongest reactions.

A social network is that school, and the feed is that monitor. Two things shape what you end up believing: **who is connected to whom**, and **how the feed picks what to show you**.

Neither is neutral. The shape of the connections decides how far a story can travel. The design of the feed decides which stories get a push.

?? Which two things together shape what spreads on a social network?
- The age of the users and the time of day.
- *Who is connected to whom, and how the feed chooses what to show.
- The colour of the app and its logo.
- The length of the posts only.
>> The network sets the paths, and the feed design sets which stories are pushed along them.

## 2
A **social network** is a set of people (nodes) and the relationships between them (links). **Social media** are the platforms where those links carry posts, reactions and sharing. What you see in a feed is chosen by software that ranks posts to hold your attention.

It matters because large parts of news, rumour, shopping and friendship now run through such platforms, which is why they are studied and regulated.

Two points to keep apart:

- **Structure**: online networks have short paths between almost any two people and tight clusters of close contacts ([[small-world]]). They grow more useful as more people join, which is why a few platforms dominate ([[network-effects]]).
- **Selection**: the feed filters. Ranking by past clicks and likes tends to show more of what you already react to ([[feedback-loops]], [[recommenders]]).

It is not "the internet" as a whole, and it is not proof that people are easily fooled. The same tools carry rescue appeals and rumours alike.

**How to think about it.** Picture a map with roads (the network) and traffic lights (the feed). People bring their own habits of judging what they see ([[social-cognition]]), but the map and the lights decide what they get to meet. You can change the traffic with the lights as well as with the drivers.

?? What does a feed ranked by "what keeps you looking" tend to do?
- Show every post equally.
- *Show more of what you have reacted to before, since that is what holds attention.
- Delete everything you disagree with.
- Show posts in random order.
>> Ranking by predicted engagement favours content that resembles what drew your reactions in the past.

## 3
**A tiny network by hand: the friendship paradox.** Take five people. A is friends with B, C, D and E. The other four have only A as a friend.

| Person | Number of friends |
|---|---|
| A | 4 |
| B | 1 |
| C | 1 |
| D | 1 |
| E | 1 |

The average person has $(4+1+1+1+1)/5 = 1.6$ friends.

Now ask each person how many friends their friends have, on average. For A, the friends are B to E, each with 1 friend: average 1. For B, the one friend is A, who has 4. The same holds for C, D and E. Averaging over the five people: $(1 + 4 + 4 + 4 + 4)/5 = 3.4$.

So **on average, your friends have more friends than you do**. It is not a trick. Well-connected people appear in many people's friend lists, so you are more likely to meet them. For feeds, it means the view from inside a network is tilted towards the busiest people.

**Spreading by hand.** Suppose each person who sees a story shares it with their 3 friends with probability 0.4. The expected number of new people reached from each sharer is $3 \times 0.4 = 1.2$. Above 1, the story grows; below 1, it dies out. Raising the share chance from 0.4 to 0.5 changes 1.2 to 1.5, so each round reaches a quarter more people than before. Small changes in how easy sharing is, or how much a feed boosts a post, can decide whether a story fades or goes wide.

?? In the five-person example, why do people's friends have more friends than they do on average?
- Because the network was built wrongly.
- *Because well-connected people appear in many friend lists, so any person is likely to have a friend like that.
- Because friends always lie about their number of friends.
- Because A has no friends.
>> Popular people are counted many times, once for each person who knows them.

## 4
**Under the hood (specialist).**

**Network structure.** Milgram (1967) asked people, mostly in the US Midwest, to forward a letter to a target in Massachusetts through acquaintances. Of the letters that arrived, chains averaged around six links. That is the origin of "six degrees". Watts and Strogatz (1998) showed that a network with mostly local ties plus a few random long ties has both tight clusters and short paths ([[small-world]]). Granovetter (1973) argued that weak ties (acquaintances) are often what bring new information, because close friends know the same things as you.

**Models of spreading.** Simple cascade and threshold models give a tipping point at 1, like the 1.2 and 1.5 above. Complex contagion (behaviours that need several exposures, such as joining a risky movement) behaves differently from simple contagion and benefits from clustered ties.

**What the evidence shows about feeds.**

- Vosoughi, Roy and Aral (2018): false stories travelled further and faster than true ones on Twitter.
- Bakshy, Messing and Adamic (2015): on Facebook, users' own choices about what to click limited their exposure to opposing views, and the ranking added a smaller effect.
- A set of large studies of US Facebook and Instagram users around the 2020 election (published in 2023) changed some feeds experimentally, for example to chronological order. Exposure to some kinds of content shifted, but measured political attitudes did not change much over the study period. Researchers disagree about what this does and does not show, and about effects over longer times.
- Kramer, Guillory and Hancock (2014) altered the share of positive or negative posts in feeds and found small shifts in the tone of people's own posts. The study was criticised on ethical grounds, since users had not given specific consent.

**Where AI meets it.** The connection is direct.

- Feeds are run by [[recommenders]], models trained to predict clicks, watch time and shares. Training on those signals produces a [[feedback-loops|feedback loop]]: the system learns from what people did, which was shaped by what it showed.
- Optimising a measurable proxy (engagement) is not the same as optimising what people would say they want, a gap seen throughout AI ([[user-feedback]]).
- Generative models lower the cost of producing persuasive text and images, so the supply of posts, real or fake, can grow while the human attention to read them stays fixed.
- Graph methods ([[graph-data]]) are used to detect coordinated networks of accounts.
- The analogy with a "monitor" in Depth 1 is loose: no single rule or person decides, only a ranking score learned from data.

?? What does a spreading number above 1 (such as 3 friends times a 0.5 chance of sharing, giving 1.5) mean?
- The story is true.
- *Each sharer reaches more than one new person on average, so the story tends to grow.
- The story will die out soon.
- The story reaches exactly one person.
>> Above 1, each round of sharing produces more new sharers than before.

## 5
**Open problems in the field.**

- **Cause and effect.** Platforms hold the data, and random experiments on feeds are hard to run at scale and over years. Results from 2020 may not carry over to other times, countries or platforms.
- **Does it polarise?** Studies disagree on whether social media increases political polarisation, and whether effects come from algorithms, from choice of friends or from the offline world.
- **Measuring misinformation.** Deciding what counts as false or misleading is itself contested.
- **Wellbeing.** The link between heavy use and poorer mental health in teenagers is debated, with many studies finding small associations and arguments about causes.

**Works to know.**

- Vosoughi, Roy and Aral (2018) found false news spreading further than true news on Twitter, driven by people rather than bots.
- Bakshy, Messing and Adamic (2015) estimated how much exposure to opposing views on Facebook was reduced by algorithm versus user choice.
- The 2023 studies of the 2020 US election (with authors including Guess, González-Bailón and Nyhan across several papers) tested changes to feeds in the field. I am describing their general finding, not specific numbers.

**Where it meets AI.** Regulators in several places now require some access for researchers, and ask platforms to explain how ranking works. Auditing a recommender from outside, or measuring harm from its objective, is an open technical and legal question ([[feedback-loops]], [[fairness]]). Another is how to rank for what people value on reflection, not what they click in the moment.

Open: how large, how lasting, and how reversible the effects of feeds on belief and mood really are.

?? What did the 2023 studies that switched Facebook feeds to chronological order find about political attitudes?
- Attitudes changed enormously within days.
- *Exposure to some content shifted, but measured attitudes changed little over the study period, though scholars debate what that implies.
- Attitudes became more extreme in every group.
- No one used the feeds.
>> The experiments changed what people saw, but they did not clearly change political views within the time studied.

@@ spacing-testing
say: Practice spread over time, and trying to recall something instead of rereading it, build memories that last far better than cramming.
mixup: Studying that feels smooth and quick is not studying that works. Cramming and rereading make material feel familiar, and familiarity is easily mistaken for knowing it. Effortful recall feels worse and works better.
real: Roediger and Karpicke (2006) had students read short prose passages and then either reread them or take recall tests on them. Five minutes later the rereaders did better. A week later the tested students remembered much more: in one experiment, roughly 60% of the ideas for those who read once and recalled three times, against 40% for those who read the passage four times. The rereaders had also expected to remember the most, which is the trap.

## 1
Think about a path across a field of grass. Walk it once and you can hardly see where you went. Walk it every day for a week, and a track appears. Walk it ten times in one hour, then never again, and the grass springs back.

Memory is like that path. What makes it last is not how many times you go over it, but that you come back to it again and again after some time has passed, just when it is beginning to fade.

There is a second trick. If you only reread your notes, the words look familiar and you feel you know them. If you close the book and try to say what was in it, you often find gaps. That small struggle is what makes the memory stronger.

Spacing your practice and testing yourself are the two best-supported ways to study. Cramming and rereading feel good, and work badly.

?? Why does cramming feel so good and work so badly?
- Because the brain cannot learn at night.
- *Everything looks familiar straight away, which feels like knowing it, but the memory fades fast.
- Because crammed facts are harder.
- Because it uses too much memory.
>> Familiarity right after reading is easy to mistake for lasting learning.

## 2
**The spacing effect** is that the same amount of practice, split into sessions with gaps between, gives better long-term memory than the same practice in one block. **The testing effect** (also called retrieval practice) is that trying to recall something strengthens the memory more than studying it again.

Why it matters: students, language learners, doctors and pilots all need things to last for months. Flashcard apps and language courses space reviews on purpose, and many teachers use short quizzes because retrieving a fact strengthens it.

What they are not: it is not about studying for longer, and it is not about being tested to be graded. Even a test with no marks helps. It is not "learn it once, perfectly".

The reason is partly about forgetting. A memory fades with time ([[forgetting-interference]]), and the moment you struggle to retrieve it is the moment retrieval does the most good. A review that comes too soon is too easy and adds little; one that comes too late has to start again from nothing.

**How to think about it.** Each recall is not a read-out but a rewrite. Retrieving a memory makes it easier to retrieve next time ([[memory-stages]]). So a good study plan is a series of tests, with gaps that get longer, aimed at the edge of forgetting. The same pattern shapes how courses are built ([[education-learning]]) and how skills are kept ([[skill-acquisition]]).

?? What does the testing effect say?
- Tests are only good if they are graded.
- *Trying to recall something strengthens memory more than studying it again.
- Memory improves only when you read slowly.
- Testing wastes study time.
>> The act of retrieval is itself a powerful learning event.

## 3
**A toy forgetting model, worked by hand.** Ebbinghaus (1885), memorising nonsense syllables, found that memory drops fast at first and then more slowly. A simple way to draw this is

$$R = e^{-t/S}$$

where $R$ is the chance you can recall, $t$ is days since you last practised, and $S$ is how "stable" the memory is. At $t = S$ the chance is $e^{-1} \approx 0.37$. This is a toy, not a law; real curves vary. Suppose each successful recall at the point of $R \approx 0.37$ triples the stability.

**Spaced plan.** Start with $S = 1$ day.

| Session | Days since last | Recall chance before it | Stability after |
|---|---|---|---|
| Day 0, learn | - | - | 1 |
| Day 1 | 1 | $e^{-1/1} = 0.37$ | 3 |
| Day 4 | 3 | $e^{-3/3} = 0.37$ | 9 |
| Day 13 | 9 | $e^{-9/9} = 0.37$ | 27 |

Four sessions across 13 days. After that, memory fades to 0.37 only after another 27 days.

**Crammed plan.** The same four sessions in one evening. Each session comes minutes after the last, when recall is nearly certain ($R \approx 1$), so there is no struggle and in this toy no gain in stability: $S$ stays near 1. Thirteen days later, $R = e^{-13/1} \approx 0.000002$. Almost nothing is left.

The numbers are invented to show the shape. The lesson is real: the benefit of a review depends on how much was nearly forgotten.

**Testing versus rereading.** In one experiment, Roediger and Karpicke (2006) used three conditions: read the passage four times; read three times and recall once; read once and recall three times. After five minutes, more rereading was best. After a week, more recall was best. Immediate test results and long-term results can point opposite ways.

?? In the toy model, why does the crammed plan leave almost nothing after 13 days?
- Because four sessions are too few.
- *The sessions came when recall was almost certain, so no struggle occurred and the memory stayed fragile.
- Because evenings are bad for learning.
- Because the maths is wrong.
>> A review only strengthens a memory a lot if it comes when the memory is partly faded.

## 4
**Under the hood (specialist).**

**The evidence base.**

- Cepeda and colleagues (2006) reviewed hundreds of comparisons and found that spacing generally helped. Their later experiment (Cepeda and colleagues, 2008) found that the best gap depends on how long you need to remember: a longer wait before the test calls for a longer gap between study sessions.
- Dunlosky and colleagues (2013) reviewed ten common study methods and rated practice testing and distributed practice as the most useful, and highlighting and rereading as the least.
- Bjork's idea of **desirable difficulties** says that conditions that slow initial learning (spacing, testing, mixing topics) can improve long-term retention. It also explains why learners misjudge what works: they judge by how easy it felt.

**Possible mechanisms.** Competing accounts include study-phase retrieval (a spaced review needs you to retrieve the earlier trace, strengthening it), encoding variability (a gap changes the context, so the memory gets more cues) and deficient processing (a quick repeat gets less attention). They are not mutually exclusive.

**Limits.** Effects are bigger for facts and vocabulary than for complex understanding, though retrieval practice helps there too. Very hard material may need some study before testing. Feedback after errors matters. Anxiety about tests can reduce benefits for some learners.

**Where AI meets it.** Real and practical.

- **Scheduling algorithms.** SuperMemo's SM-2 method (Wozniak, 1980s) and Anki's descendants set the next review date from how easy your last answer was. Settles and Meeder (2016), at Duolingo, proposed "half-life regression": a model that predicts how long a learner's memory of each word lasts, and schedules review near the point of forgetting. Ye, Su and Cao (2022) described a stochastic shortest-path method for choosing review schedules. These fit the forgetting curve to data per learner and item.
- **Language models.** Models do not study by spacing, so the analogy stops there. A loose parallel is replay of old examples while training on new ones, to avoid forgetting what was learned before. That echoes why humans review. It is an analogy, not a copy.
- **Tutors.** An AI tutor can quiz instead of explain, which makes use of retrieval practice, but a chatbot that just gives answers can encourage the easy, low-effort path ([[sycophancy]] is a related risk: pleasing instead of challenging).

?? What does a spaced-repetition scheduler such as the ones used in flashcard apps try to do?
- Show every card as often as possible.
- *Estimate when you are about to forget each item and show it then.
- Delete cards you get wrong.
- Show cards in alphabetical order.
>> Reviews near the point of forgetting give the biggest memory gain per minute.

## 5
**Open problems in the field.**

- **Optimal schedules.** There is no single best gap. It depends on the material, the learner and the goal, and models of it are still being compared.
- **Complex learning.** How much the effects carry from word lists to understanding concepts and solving problems is still studied.
- **Everyday use.** Even though the evidence is strong, many students do not use these methods, partly because of the feeling that cramming works. How to change study habits is as much a problem of motivation as of knowledge.
- **Classroom evidence.** Lab results are strong. Large, long classroom trials are fewer, though many positive ones exist.

**Works to know.**

- Ebbinghaus (1885) described the forgetting curve in careful self-experiments.
- Roediger and Karpicke (2006) showed that testing beat rereading on a delayed test, even though rereading looked better at five minutes.
- Cepeda and colleagues (2006) combined the spacing literature, and their 2008 experiment showed that the best gap grows with the time you need to remember.

**Where it meets AI.** Learner models in apps estimate forgetting from millions of reviews. Open questions include how to model memory of related items (learning one word can help or hurt another), how to personalise without a long history, and how to tell whether a system helps people learn or only helps them get through the app's exercises.

Open: the exact mechanisms behind the effects, and how to turn them into dependable habits for most learners.

?? In Roediger and Karpicke (2006), what happened on the delayed test a week later?
- Rereading was far better.
- *Students who had recalled the passage remembered more than those who had only reread it.
- There was no difference at all.
- Nobody remembered anything.
>> Recall practice beat rereading for long-term memory, even though rereading looked better at first.

@@ stereotypes-prejudice
say: A stereotype is a mental shortcut about a group, and when that shortcut brings unfair feelings or actions towards its members, it has become prejudice or discrimination.
mixup: Stereotype, prejudice and discrimination are three different things: a belief about a group, a feeling towards it, and unfair treatment. A person can hold the belief without the feeling, or treat people unfairly without being aware of any dislike.
real: Bertrand and Mullainathan (2004) sent about 5,000 made-up résumés in reply to real job adverts in Boston and Chicago. Names were assigned at random, some typically white (such as Emily or Greg) and some typically Black (such as Lakisha or Jamal). The white-sounding names got about 10% callbacks and the Black-sounding names about 6.5%. Since the résumés were otherwise matched, the gap came from the name.

## 1
You meet a group of people and, before anyone speaks, your mind has already sorted them: age, clothes, accent, where they might be from. This sorting is not a flaw. A mind that had to start from nothing with every new person would be swamped.

But the sorting comes with a package of guesses. "People like that are usually..." The guess might be a little true, or wrong, or true of some and unfair to the rest. Either way it is a **stereotype**: a picture of a group that you carry in your head.

The harm starts when the picture hides the person. A teacher who expects less from a child because of where she comes from, or an employer who skips a name on a list, is letting the group picture decide for the person.

Mental shortcuts are ordinary. What they can do to people is not. Understanding how the first leads to the second is the first step towards stopping it.

?? Why do stereotypes form at all?
- Because people are naturally cruel.
- *Because the mind sorts people and things into groups to save effort, and attaches guesses to the groups.
- Because stereotypes are always true.
- Because only some people have them.
>> Categories save effort, and the guesses attached to a category are what we call stereotypes.

## 2
Psychologists separate three things:

- **Stereotype**: a belief about the traits of a group ("they are good at maths").
- **Prejudice**: an attitude or feeling towards a group, often negative ([[attitudes]]).
- **Discrimination**: unfair behaviour towards someone because of their group.

A stereotype is a [[concepts-categories|category]] of people with traits assigned to it, and it works as a quick shortcut for judging people ([[social-cognition]], [[heuristics-biases]]). It is not always negative ("good at maths" is a stereotype too), it is not always false, and holding one does not make a person a bigot. But applied to an individual it is unreliable, and applied to decisions it can be unfair.

Why it matters: hiring, schooling, policing, healthcare and lending all depend on judgements about people. Employers and schools run training and redesign hiring. Tests of hidden bias such as the Implicit Association Test are widely used, though how well they predict behaviour is contested.

**How to think about it.** A stereotype is a prediction made from group membership, used when you have no better information. The remedy is not to stop sorting, since you cannot, but to **replace the guess with real information about the person**, and to design decisions so that the group guess cannot enter. Structured interviews, anonymised applications and shared criteria all do that.

?? Which is an example of discrimination, as psychologists use the word?
- Believing that tall people are good at basketball.
- Feeling uneasy around a group.
- *Rejecting a job application because of the applicant's group.
- Noticing that people differ.
>> Discrimination is behaviour: unfair treatment based on group membership.

## 3
**A classic experiment, walked through: the résumé audit.** Bertrand and Mullainathan (2004) tested for discrimination without asking anyone to admit it.

1. They sent four résumés to each real job advert, two of higher quality and two of lower quality, so quality could be varied.
2. They assigned each résumé a first name at random from lists of names that were common and strongly linked to being white or Black.
3. They sent them out and counted the replies that invited an interview.

The rates were roughly 9.65% for white-sounding names and 6.45% for Black-sounding names.

**What the numbers mean, by hand.**

- Difference: $9.65 - 6.45 = 3.2$ percentage points.
- Ratio: $9.65 / 6.45 \approx 1.5$, so white-sounding names got about 50% more callbacks.
- Applications per callback: $100/9.65 \approx 10.4$ for white-sounding names, and $100/6.45 \approx 15.5$ for Black-sounding names. In effect a Black-sounding name needed about five more applications for each callback.

Since everything else was the same on average, chance cannot explain a gap that size over thousands of résumés. The experiment did not show *why* employers behaved this way, whether through conscious dislike, unexamined stereotypes or guesses about co-workers or customers.

**Another by-hand idea: minimal groups.** Tajfel and colleagues (1971) divided schoolboys into groups on a trivial basis, such as which painting they preferred, and then asked them to share points between others. They tended to give more to their own group, even though the groups meant nothing. Favouring "us" can start from almost nothing.

?? In the résumé audit, why was it informative that names were assigned at random?
- It made the study cheaper.
- *Because quality was otherwise matched, any difference in callbacks could be traced to the name.
- Because names do not matter.
- Because it proved employers were angry.
>> Random assignment removes other explanations, so the gap is attributed to the name.

## 4
**Under the hood (specialist).**

**Accounts of how stereotypes work.**

- **Allport (1954)** described prejudice as a normal result of categorising, with the added step of rigid, over-generalised beliefs.
- **Social identity theory** (Tajfel and Turner, 1979) holds that part of our self-worth comes from the groups we belong to, so we favour our own group.
- **Automatic activation.** Devine (1989) argued that stereotypes become active automatically for people who know them, whether or not they endorse them, and that low-prejudice people differ in what they do next: they can inhibit the stereotype.
- **Content.** Fiske and colleagues (2002) found that stereotypes of groups tend to vary along two axes, warmth and competence, with groups often mixed (for example, older people tend to be seen as warm but less competent, and wealthy people as competent but less warm).

**Measuring hidden bias.** The Implicit Association Test (Greenwald, McGhee and Schwartz, 1998) measures how quickly people sort words and faces when two categories share a response key. Faster sorting for "white + good" than "Black + good" is read as an implicit preference. This is where the dispute lies:

- Scores are only moderately stable over time when the same person retakes the test.
- Meta-analyses (such as Oswald and colleagues, 2013) found that the test predicted behaviour weakly, sometimes no better than explicit questions. Defenders (Greenwald and colleagues, 2009) found somewhat larger links in their own analysis.
- Many researchers therefore treat the IAT as a rough research tool for groups, not a trustworthy label for an individual.

**What reduces prejudice?** Pettigrew and Tropp (2006) combined hundreds of studies and found that contact between groups tends to reduce prejudice, and does so more under good conditions (equal status, shared goals, support from authorities). Effects of one-off diversity training on behaviour are weaker and often fade.

**Where AI meets it.** Real and well documented.

- **Word embeddings** ([[embedding]]) trained on large text collections absorb the associations in that text. Bolukbasi and colleagues (2016) showed gendered associations, such as occupations, in embeddings. Caliskan, Bryson and Narayanan (2017) built a test modelled on the IAT and found that embeddings reproduced many human-like associations.
- **Decision systems** trained on past decisions can copy past discrimination ([[data-bias]], [[fairness]]). Removing a protected feature does not remove it if other features act as proxies.
- The analogy is loose in one respect: a model has no feelings about a group, so "prejudice" describes an outcome, not an attitude.

?? What do the Caliskan, Bryson and Narayanan (2017) results show?
- That software hates people.
- *That word embeddings trained on text reproduce human-like associations, such as those the IAT picks up.
- That the IAT is perfectly accurate.
- That stereotypes are not found in text.
>> Associations in the training text end up in the vectors learned from it.

## 5
**Open problems in the field.**

- **Prediction.** How well implicit measures predict real behaviour is unresolved, as is whether changing them changes behaviour. Interventions that shift scores in the lab often fade quickly.
- **What works.** Evidence supports some structural changes (structured interviews, blind review of work) better than awareness training.
- **Accuracy.** Some researchers (Jussim, for example) argue that many stereotypes about group averages are fairly accurate, while others stress that this does not justify judging individuals by them and that self-fulfilling effects complicate the picture. This is an active disagreement, not a settled question.
- **Intersections.** How stereotypes combine for people in more than one group is studied, but harder to measure.

**Works to know.**

- Bertrand and Mullainathan (2004) used matched résumés to show differences in callbacks by name.
- Pettigrew and Tropp (2006) combined many studies to find that intergroup contact usually reduces prejudice.
- Bolukbasi and colleagues (2016) showed embeddings carrying gender stereotypes and proposed reducing them.

**Where it meets AI.** Debiasing embeddings and models can hide visible associations without removing all of them (a point made by later work). Whether a model should treat groups identically, equalise outcomes, or something else depends on a choice of fairness definition ([[fairness-definitions]]), and this is a question for people, not only for engineers. Language models also reflect stereotypes when asked to write about people, and auditing them is an active area.

Open: how shortcuts about groups can be reduced in people and in machines, and how to measure success.

?? According to the research on the IAT, what is the best-supported statement?
- It predicts individual behaviour almost perfectly.
- *Its ability to predict behaviour is contested, and many researchers see it as better for groups than for labelling individuals.
- It has been proven to be useless by everyone.
- It measures intelligence.
>> The test is widely used, but its predictive power is debated.

@@ stress-coping
say: Stress is the body and mind responding to demands, and how a person judges those demands and their own resources shapes the response and its effect on health.
mixup: Stress is not simply the pressure outside you. The same task can be a threat to one person and a challenge to another, because the response depends on how you judge the demand and your ability to meet it. Also, short bursts of stress are normal, and it is long-lasting stress that is linked to harm.
real: Cohen, Tyrrell and Smith (1991) measured the stress levels of about 400 healthy volunteers, then dripped common-cold viruses into their noses and kept them in quarantine to see who got ill. People who had reported more stress in the previous months were more likely to develop a cold, in a way that rose with the stress score. The study shows a link between stress and infection under controlled conditions, though it cannot say which part of stress mattered.

## 1
Two students get the same exam timetable. One feels sick with dread. The other feels sharp, almost excited. Same exam, same room, same hours of revision. The difference is not the exam.

Your body has an alarm system for dangerous or demanding moments. The heart beats faster, breathing quickens, muscles tense, and attention narrows. That is useful when you need to run from a car or give a speech.

The problem comes when the alarm stays on for weeks, or when you decide that the demand is bigger than you can handle. Then the same system that helps in a short burst starts to wear you down.

**Stress** is this whole process: a demand arrives, you judge it and judge yourself, your body responds, and you cope in some way. How you judge and cope turns out to matter as much as the demand itself.

?? Why can the same workload crush one person and energise another?
- Because only some people have stress hormones.
- *Because the response depends on how each person judges the demand and their own ability to meet it.
- Because workloads are not real.
- Because energised people have less work.
>> Appraisal of the demand and of one's resources shapes whether it feels like a threat or a challenge.

## 2
**Stress** is the response of body and mind to demands (stressors) that seem to call for effort or adjustment. **Coping** is what a person does to manage those demands or the feelings they cause.

Two ideas join here:

- **The body's side.** The body works to keep conditions steady ([[homeostasis]]), and stressors push it off balance. The stress response is the body working to restore balance, mainly through the fast nervous system response and the slower release of hormones such as cortisol.
- **The mind's side.** Whether a demand is stressful depends on whether we judge we can meet it ([[appraisal]]).

It matters because long-lasting stress is linked to poorer health and to mental health problems ([[fear-anxiety]], [[mental-health-basics]]). Workplaces, schools and health services run stress programmes, and wearable devices now claim to track stress.

It is not always bad. Short, manageable stress can sharpen performance and help growth. And it is not "all in the mind": there are measurable body changes. Nor is it the same as anxiety, though they overlap.

**How to think about it.** Stress is a gap between demands and resources *as you see them*. Coping closes the gap either by reducing the demand, boosting resources, or changing how you see it. Different strategies suit different situations.

?? Which statement fits the modern view of stress?
- Any stress at all damages health.
- Stress only comes from work.
- *Whether a demand is stressful depends partly on how a person judges it and their ability to cope.
- Stress is entirely a matter of attitude.
>> Appraisal matters, but the body response and real circumstances matter too.

## 3
**Selye's three stages.** Hans Selye (1936) described a general adaptation syndrome after exposing animals to harmful conditions:

1. **Alarm**: the body mobilises (fast heart, hormones released).
2. **Resistance**: the body holds up against the stressor, using energy to keep going.
3. **Exhaustion**: if the stressor continues, resources run low and illness becomes more likely.

Selye's account is a useful picture, but later work stresses that the response differs by stressor and by person.

**Lazarus and Folkman's appraisal, by hand.** Lazarus and Folkman (1984) proposed two judgements:

- **Primary appraisal**: is this a threat, a challenge, or irrelevant?
- **Secondary appraisal**: what can I do about it, and do I have what it takes?

Here is a simple table of the *perceived* demand against perceived resources, using made-up numbers on a 0 to 100 scale. Both people face the same 50 tasks this week.

| | Perceived demand | Perceived resources | Demand / resources | Likely reading |
|---|---|---|---|---|
| Asha | 60 | 75 | 0.8 | Challenge: I can do this |
| Ben | 60 | 35 | 1.7 | Threat: this is too much |

Asha's ratio is below 1, and her body shows a more "challenge-like" pattern. Ben's ratio is above 1, so the same load feels like a threat. The numbers are an illustration of the model's logic. Real research measures appraisals by questionnaire, and the ratio is not a precise quantity.

**Two kinds of coping.** Problem-focused coping acts on the demand (making a revision plan). Emotion-focused coping manages the feelings (talking to a friend, taking a walk). Both can help, depending on whether the situation can be changed.

?? In the table, why does Ben experience the same load as a threat?
- Because his workload is heavier.
- *Because he judges his resources to be small compared with the demand.
- Because he is weaker.
- Because stress is random.
>> In the model, a demand-to-resources ratio above 1 as judged by the person gives a threat reading.

## 4
**Under the hood (specialist).**

**Two body systems.** A fast route, the sympathetic nervous system, releases adrenaline within seconds (Cannon described "fight or flight" in the early twentieth century). A slower route, the hypothalamic-pituitary-adrenal (HPA) axis, releases cortisol over minutes. **Allostasis** (Sterling and Eyer, 1988) is the idea that the body achieves stability by changing; **allostatic load** (McEwen) is the cost of repeated or prolonged activation.

**Evidence on health.**

- Cohen and colleagues (1991) linked stress with colds, as above.
- The Whitehall II study of British civil servants (Marmot and colleagues) found that those in lower-control jobs had more heart disease, which is evidence for the importance of control, though other factors and reverse causation are hard to rule out.
- Observational studies cannot tell whether stress causes illness or whether people who are ill report more stress. Many results are correlations.

**Mindset and reappraisal.** Jamieson and colleagues (2010) found that students told to see the body's arousal as helpful did better on a test. Crum and colleagues (2013) argued that believing stress is helpful changes responses. These ideas are popular, but results vary and some have been hard to reproduce, so treat them as promising rather than established.

**How stress is measured.**

| Method | What it captures | Limits |
|---|---|---|
| Questionnaires (e.g. the Perceived Stress Scale) | How overloaded people feel | Depends on self-report |
| Cortisol in saliva | Hormone response | Varies with time of day, caffeine, sleep |
| Heart rate variability | Balance of body systems | Changes with exercise, breathing, illness |

**Where AI meets it.** The connection is real but limited.

- **Wearables.** Devices estimate "stress" from heart rate variability, skin conductance and movement. A model can learn to predict a questionnaire score or a lab stressor from these signals, often in controlled settings. In daily life the same signals change with exercise, caffeine and illness, so a "stress score" is a guess, and its validity needs checking ([[reliability-validity]]).
- **Chatbots.** Apps use conversational agents to teach coping skills, and some have been tested (see [[therapy-basics]]).
- The analogy of a "gauge" is loose: stress is a process involving judgement, not a single quantity that a sensor can read like temperature.

?? Why is a wearable's stress score only an estimate?
- Because stress does not exist.
- *The signals it reads (such as heart rate variability) also change with exercise, caffeine and illness, so they do not map cleanly to stress.
- Because wearables are always wrong.
- Because stress is measured in kilograms.
>> The same body signals have many causes, so a score needs validating against a trusted measure.

## 5
**Open problems in the field.**

- **Causes.** It is hard to run experiments on long-term stress in people, so much evidence is observational. Separating stress from the circumstances that cause it, such as poverty or poor sleep, is difficult.
- **Individual differences.** Why people differ in response (genes, early life, support) is an active topic. Social support is among the best-supported protective factors.
- **Mindset findings.** Whether telling people to rethink stress works, and for whom, is still being tested, and some earlier findings have been hard to repeat.
- **Programmes.** Reviews of workplace stress programmes tend to find modest benefits, and many researchers argue that changing the job (workload, control) matters as much as teaching individuals to cope, though the evidence is mixed.

**Works to know.**

- Selye (1936) described alarm, resistance and exhaustion in animals.
- Lazarus and Folkman (1984) set out the appraisal and coping approach in *Stress, Appraisal, and Coping*.
- Cohen, Tyrrell and Smith (1991) linked psychological stress to the chance of catching a cold after controlled exposure.

**Where it meets AI.** A hard problem is how to validate a stress measure that is not just a proxy for exercise or sleep, and how to protect people's privacy when employers or insurers could be interested in such data. Personalised models, trained on one person's own data, may do better than general ones, but studies are small. Whether chatbots can safely support people under stress, and how they handle crises, is being tested.

Open: how to measure stress well, and which kinds of help work for which people.

?? Why is the evidence linking stress to illness hard to read as proof of cause?
- Because illness is not real.
- *Many studies are observational, and illness can raise reported stress or share causes with it.
- Because stress only occurs in animals.
- Because cortisol cannot be measured.
>> Association does not show direction, and other factors can drive both.

@@ surveys-sampling
say: A survey can describe millions of people from a few thousand answers, but only if those people were chosen fairly and the questions were clear and neutral.
mixup: A bigger sample is not always a better one. How people are chosen matters more than how many there are: a huge, self-selected sample can be badly wrong, while a small, fairly drawn one can be accurate.
real: Before the 1936 US presidential election, the Literary Digest magazine mailed out millions of ballots and got about 2.4 million back. It predicted that Alf Landon would beat Franklin Roosevelt easily. Roosevelt won by a landslide. George Gallup, using a much smaller sample chosen to mirror the electorate, predicted the result correctly. The Digest had drawn its names from lists such as telephone and car owners, in a Depression that left many poorer voters off them, and only a minority of those sent a ballot replied.

## 1
Imagine a huge pot of soup. To taste it, you do not drink the whole pot. You stir well and take one spoonful. If the pot is well mixed, the spoonful tells you about the lot.

A survey works the same way. Asking everyone is impossible, so you ask a few and let their answers stand for the many. The big idea is the stirring. If you only dip into the top, where the cream floats, you will get a wrong picture of the soup however big the spoon.

A survey can go wrong in two ways. You can pick the wrong people (a spoonful from the top only). Or you can ask in a way that nudges the answer ("Don't you agree that...?"). Good surveys fix both: they choose people by chance, so everyone has a fair shot, and they use clear, neutral questions.

So yes, a thousand well-chosen people can tell you about millions. A million badly chosen ones cannot.

?? What matters most for a survey to speak for a large population?
- That it has as many questions as possible.
- *That the people were chosen fairly, so they resemble the population.
- That the people are all friends.
- That it is done online.
>> A fair sample, not a large one, is what lets a few stand for many.

## 2
A **survey** asks a set of people questions to learn about a larger group, the **population**. The people actually asked are the **sample**. Results are only as good as two things: how fairly the sample was chosen ([[sampling-stats]]) and how clear the questions were ([[variables-operationalising]]).

**Key terms.**

- **Random sampling**: everyone in the population has a known chance of being picked.
- **Sampling frame**: the list you pick from. If it misses people, you miss them too.
- **Non-response**: people who are chosen but do not answer. If they differ from those who do, results are skewed.
- **Margin of error**: how far the sample result could plausibly sit from the true value because of chance alone.

You meet surveys everywhere: polls, school wellbeing surveys ([[wellbeing]]), market research and government statistics. They all depend on picking people fairly and on wording that does not push the answer.

**How to think about it.** Two separate kinds of error: *random error* (luck of the draw, which shrinks with sample size, and which a margin of error reports) and *bias* (a systematic tilt from who was reached and how it was asked, which does not shrink with size and which the margin of error does not cover). Most bad surveys fail on bias ([[bias-in-samples]], [[selection-bias]]).

?? Which kind of error does a larger sample reduce?
- Bias from leaving out groups.
- *Random error, the chance variation of who happened to be picked.
- Bias from leading questions.
- All errors equally.
>> More people shrink luck-of-the-draw error, but they cannot fix a tilted way of choosing or asking.

## 3
**Margin of error by hand.** Suppose you ask a random sample of $n = 1{,}000$ people and 52% say yes. The usual 95% margin for a proportion is

$$\text{margin} \approx 1.96\sqrt{\frac{p(1-p)}{n}}$$

With $p = 0.52$: $p(1-p) = 0.2496$, divided by 1,000 is $0.0002496$, square root is $0.0158$, times 1.96 is $0.031$. So the margin is about **plus or minus 3 percentage points**: the true value is plausibly between 49% and 55%. That includes 50%, so you cannot say "yes" really leads.

How the margin changes with $n$ (taking $p = 0.5$, worst case):

| Sample size | Margin (95%) |
|---|---|
| 100 | about 9.8 points |
| 400 | about 4.9 |
| 1,000 | about 3.1 |
| 4,000 | about 1.5 |
| 1,000,000 | about 0.1 |

Four times the people halves the margin. Going from 1,000 to a million people barely helps, which is why polls stop at around a thousand or a few thousand. It also explains why the population's size hardly matters: 1,000 people describe a town of 100,000 or a country of 100 million about equally well, as long as the sample is random.

**The Literary Digest, by hand.** Its 2.4 million replies would give a tiny margin of error, about $\pm 0.06$ points, and yet it missed the result by a huge amount, because bias, not luck, was the problem. A precise wrong answer is still wrong.

**Wording.** In an early experiment, Rugg (1941) asked whether the US should "forbid" or "not allow" public speeches against democracy. Many more people were willing to "not allow" than to "forbid", though the two mean nearly the same.

?? What happens to the margin of error if you quadruple the sample size?
- It quadruples.
- It stays the same.
- *It halves.
- It drops to zero.
>> The margin depends on one over the square root of n, and the square root of 4 is 2.

## 4
**Under the hood (specialist).**

**Designs.**

- **Simple random sample**: the clean ideal.
- **Stratified**: split the population into groups (such as regions) and sample within each, to guarantee coverage.
- **Cluster**: sample schools or neighbourhoods, then people within them. Cheaper, but clustering raises the margin of error (the design effect).
- **Quota and online panels**: pick people to match known proportions (age, sex, region). These are not random samples, so results rely on assumptions.

**Fixing imbalance after the fact: weighting.** If your sample has 30% young people but the population has 20%, give each young respondent a weight of $20/30 \approx 0.67$ and others more. Weighting helps only if the variables used explain who answers and how they differ. Methods such as raking and MRP (multilevel regression with post-stratification) extend this.

**Question design.** Order effects (an earlier question primes a later one), leading wording, double-barrelled questions ("Is the food cheap and tasty?"), social desirability (people under-report behaviours seen as bad), and acquiescence (a tendency to agree) all bend answers. Pretesting with cognitive interviews and trying alternative wordings in split halves are standard checks.

**When the polls missed.** The 2015 UK general election polls and the 2016 US presidential polls both missed in ways inquiry panels attributed in part to who responded and how they were weighted, not to the margin of error. Specifics differ by case.

**Where AI meets it.** Real, but with care.

- **Training data as a sample.** A model trained on web text is trained on a convenience sample: who writes online, in which languages and about what. The same questions of coverage and selection apply ([[data-bias]], [[selection-bias]]).
- **Simulated respondents.** Argyle and colleagues (2023) showed that a language model conditioned on a demographic description can give answers that resemble the survey answers of that group on some questions. This is tempting for pilot work, but the model is not a sample of real people. It can miss the views of small groups and give too little variety, and it should not replace real respondents.
- **Survey analysis.** Models are used to classify open-ended answers and to run online interviews. Validity checks are needed ([[reliability-validity]]).
- The soup analogy is loose here: a model is not a spoonful but a record of what many people wrote.

?? Why can weighting not fully repair a badly chosen sample?
- Because weights are illegal.
- *Weighting only fixes the differences it is told about; hidden differences between responders and non-responders remain.
- Because weights make the sample smaller.
- Because sample size is irrelevant.
>> If the people who answered differ in ways the weights do not capture, the bias stays.

## 5
**Open problems in the field.**

- **Falling response rates.** Fewer people answer calls and mail, and online panels are not random, so pollsters rely on models to correct. How reliable these are in new elections is tested each time.
- **Measurement.** People understand questions differently across cultures and languages, which makes comparisons across countries hard.
- **Hard-to-reach groups.** Small or marginal groups are often missing or too few to analyse.
- **Combining sources.** Mixing surveys with administrative data or digital traces can fill gaps, but it brings privacy and bias questions.

**Works to know.**

- The Literary Digest failure in 1936, set against Gallup's success, is the standard lesson on selection.
- Rugg (1941) and later Schuman and Presser (1981, *Questions and Answers in Attitude Surveys*) documented how wording and order change answers.
- Argyle and colleagues (2023) tested language models as stand-ins for survey respondents, finding useful resemblance on some measures and clear limits.

**Where it meets AI.** Whether "silicon samples" can ever be trusted, and for what, is open: how well they cover groups that are rare in training text, how they react to wording, and whether their agreement with real data holds up when the question changes. A related question is how to weight or adjust model outputs for who is missing from the data.

Open: how to get fair, honest answers from a world where fewer people respond, and how far a model can stand in for people.

?? What went wrong with the Literary Digest poll in 1936?
- Its sample was too small.
- *Its large sample came from lists that left out many voters, and responders differed from non-responders, so bias outweighed size.
- It asked leading questions about taxes.
- It was never published.
>> A huge sample cannot fix a biased way of choosing people.

@@ test-bias-fairness
say: A test is fair when it measures the same thing equally well for everyone who takes it, so designers check whether each question works the same way for different groups.
mixup: A gap in average scores between groups does not by itself prove a test is biased, and an absence of a gap does not prove it is fair. Bias is about whether the test measures the same thing for each group, which has to be checked question by question.
real: In Griggs v. Duke Power Co. (1971), the US Supreme Court ruled that an employer could not require a high school diploma or a general ability test for jobs where these were not shown to relate to the work, because they screened out Black applicants at much higher rates. The case set the principle that a test used for selection must be shown to be job-related. US employment guidance later adopted a "four-fifths" rule of thumb to flag large gaps in pass rates.

## 1
Imagine a running race where one runner has to wear heavy boots. At the end, the boots-runner finishes last. Does the race show who is the fastest? Not really. It shows who is fastest *in those conditions*.

A test can be like that. Suppose a maths test is written as word problems about sailing boats. A student who has never seen a boat has to work out the story as well as the maths. Two students with the same maths skill could score differently, because the test is also measuring something else: familiarity with boats.

A fair test measures what it is meant to measure, and nothing else, for everybody. Tests can fail that in quiet ways: through the language used, through culture, through access to practice, or through how the test is taken.

So test designers do not just look at the scores. They look at *each question*, and ask whether people with the same ability get it right equally often, whichever group they come from.

?? In the sailing-boats example, what is the test accidentally measuring?
- Speed.
- *Familiarity with boats as well as maths.
- Reading ability only.
- Nothing at all.
>> The story sets an extra hurdle that has nothing to do with the skill being tested.

## 2
**Test bias** means a test measures differently for different groups, so that equal ability does not lead to equal scores. **Fairness** is the wider aim: that everyone has an equal chance to show what they know, through the content, the conditions and the use made of results.

It rests on two older ideas, **reliability** (consistent scores) and **validity** (measuring what you mean to measure) ([[reliability-validity]]). A fair test must measure the same thing equally well for each group, which is a question of validity. Norms built on unrepresentative groups can also make a test less fair ([[bias-in-samples]]).

Why it matters: exam results, school placement, jobs and clinical diagnosis all rest on tests. Exam boards and employers review questions for bias and offer adjustments such as extra time, and automated scoring and hiring tools face the same questions ([[fairness]]).

What it is not: a test can be fair even if group averages differ, if those differences reflect real differences in what was learned (which may in turn reflect unequal schooling, a matter of society rather than of the test). And treating everybody the same way is not always fair: a student with dyslexia may need extra time to show the same reading comprehension.

**How to think about it.** Ask two separate questions. (1) *Is the test itself fair?* Does each question work the same way for people of equal ability? (2) *Is the use of the test fair?* Does the decision based on it make sense, and are the consequences fair? Both matter, and the first can be checked with data.

?? A group scores lower on average on a test. What does that show?
- That the test is certainly biased.
- That the test is certainly fair.
- *Nothing about bias on its own; you need to check whether items work the same way for people of equal ability.
- That the group is less able.
>> A score gap can come from real differences, from unequal opportunity or from test bias, and only item-level checks can tell the last from the rest.

## 3
**A worked check for an unfair question: differential item functioning (DIF).** The idea is to compare people *matched on overall ability*.

Suppose 200 students from group A and 200 from group B take a 40-question test. We split them into bands by total score and look at one question, Q17.

| Total score band | Group A: % correct on Q17 | Group B: % correct on Q17 |
|---|---|---|
| Low (0-13) | 30% | 22% |
| Middle (14-26) | 62% | 48% |
| High (27-40) | 91% | 77% |

Within each band, students have about the same overall ability, yet Group B gets Q17 right less often every time, by 8 to 14 points. If the question were fair, equal-ability students would answer equally. Q17 shows **DIF**. A review panel then reads the question: perhaps it uses a word or setting that Group B meets less often. If so, it is rewritten or removed.

A caution: DIF is a *flag*, not a verdict. It could also be that Q17 measures something real that is part of the skill, so people review the content before judging.

**Pass-rate check (the four-fifths rule).** If 60% of group A and 42% of group B pass a hiring test, the ratio is $42/60 = 0.70$. That is below 0.80, so the test is flagged for review of whether it is job-related. It is a rule of thumb used in US employment guidance, not a law of nature.

**Adjustments.** Extra time for a candidate with a reading difficulty tries to remove an obstacle that is not part of what is measured, such as reading speed in a maths test.

?? In the DIF table, why compare students within the same total score band?
- To make the table shorter.
- *To compare people of about equal ability, so that a difference on Q17 is not just a difference in ability.
- Because bands are the law.
- To hide the group names.
>> Matching on ability separates a biased question from a real difference in skill.

## 4
**Under the hood (specialist).**

**Methods for finding biased items.**

- **Mantel-Haenszel**: matches people on total score, then combines the odds of a correct answer across bands. A common odds ratio far from 1 flags DIF.
- **Item response theory (IRT)**: models the chance of a correct answer as a function of ability and item properties. DIF means the item curve differs between groups.
- **Logistic regression**: predicts the item score from total score, group, and their interaction.
- **Measurement invariance** (factor analysis): checks that a test's structure is the same across groups, a requirement for comparing groups.

**Known limits.** Matching on total score assumes the total is itself unbiased. If many items are biased in the same direction, DIF methods can miss it. Flags depend on sample size: with large samples, tiny and unimportant differences are "significant".

**Contested topics.**

- **Stereotype threat.** Steele and Aronson (1995) reported that when a test was presented as measuring a skill that a stereotype said their group was poor at, performance dropped. Later attempts to repeat the effect have found it smaller or absent in some settings, so the size and breadth of the effect are disputed.
- **Cultural bias in ability tests.** Critics have long pointed out that some questions rely on culture-specific knowledge. Williams (1972) built a vocabulary test drawn from words used in Black American communities, to show that familiarity with a culture's language can shape scores. Modern designers try to reduce reliance on such knowledge, and it is debated how far this is possible.
- **Prediction.** A test can predict later results equally for different groups (predictive fairness) and still show group score gaps.

**Where AI meets it.** Real and specific.

- **Automated scoring and hiring tools** need the same checks: do they score the same text differently when written by different groups? Comparing scores for matched applicants is a DIF-style audit ([[data-bias]]).
- **Fairness definitions.** Kleinberg, Mullainathan and Raghavan (2016) and Chouldechova (2017) showed that, when two groups have different base rates, a risk score cannot satisfy several natural fairness conditions at once, such as equal error rates and equally calibrated scores. This came out of the debate over a recidivism tool called COMPAS. It means that fairness needs a choice among definitions ([[fairness-definitions]]).
- **Benchmarks for AI** are tests too. Questions can favour certain languages or cultures, and checking [[evals]] for coverage and contamination borrows ideas from test design.
- The analogy is loose in one place: with people, you can offer a different condition (extra time); a trained model has no such adjustment, so fairness work happens in data, objective and thresholds.

?? What did the impossibility results about fairness (Kleinberg and colleagues, 2016; Chouldechova, 2017) show?
- That fair algorithms cannot exist at all.
- *That when base rates differ between groups, several natural fairness conditions cannot all hold at once.
- That fairness is always achievable by removing group labels.
- That scores should never be used.
>> The conditions conflict mathematically, so a choice of which to prioritise has to be made.

## 5
**Open problems in the field.**

- **Defining fairness.** There are several reasonable definitions (equal access, equal measurement, equal outcomes, equal prediction), and they conflict. Which to use is partly a question of values, not only of statistics.
- **Beyond averages.** Intersections of group characteristics, small groups and people with disabilities are hard to analyse with enough data.
- **Digital testing.** Computer-based tests add new sources of difference: devices, connection quality and familiarity with the interface.
- **Opportunity.** Even a perfectly fair test cannot remove differences in schooling that came before.

**Works to know.**

- The standards published jointly by the American Educational Research Association, the American Psychological Association and the National Council on Measurement in Education set out principles for fair testing.
- Steele and Aronson (1995) introduced stereotype threat, whose strength is now debated after mixed attempts to replicate.
- Kleinberg, Mullainathan and Raghavan (2016) and Chouldechova (2017) gave the formal conflict among fairness measures for risk scores.

**Where it meets AI.** Testing for bias in hiring and grading models, and in language models used to mark essays, is active. Researchers adapt DIF to audit model scores and to test whether a benchmark disadvantages some languages. An open question is how to set a standard that applies across cultures when the models themselves are trained mostly on a limited slice of human writing.

Open: how to combine statistical fairness with a decision about what is just, and how to audit systems that are not transparent.

?? What is the role of a DIF flag?
- It proves a question is biased.
- *It signals a question that needs review, since equally able people from different groups score differently on it.
- It removes the question automatically.
- It measures overall ability.
>> DIF shows a pattern in the data, and people then judge the content and decide.

@@ therapy-basics
say: Talking therapies and medicines are the two main kinds of treatment for mental health conditions, and controlled trials compare how well each works, and for whom.
mixup: "Therapy works" is not one claim. Different treatments help different conditions to different degrees, many people also improve without any treatment, and a treatment that feels helpful may not do better than a fair comparison.
real: In 1977 Smith and Glass pooled the results of 375 studies of psychotherapy into one of the first large meta-analyses. They found that the average person who had therapy ended up better off than about three-quarters of the people who did not. The work answered an earlier claim by Hans Eysenck (1952) that therapy did no more than time. Both the method and its findings have been argued over since, but it changed how treatments are compared.

## 1
Imagine a group of friends who all have a bad cough. One takes a spoonful of honey, one takes a pill, and one does nothing. A week later, all three are better. Which one did the work?

You cannot tell. Coughs often get better by themselves, and people who expect help sometimes feel better just because of the expectation. To know whether the honey or the pill really worked, you would need many people, a fair way of choosing who gets what, and a comparison group that got nothing, or something that only looked like a treatment.

Mental health treatment has the same puzzle. Many low moods and worries ease with time. So when someone tries a talking therapy or a medicine and feels better, the question is how much of the change is due to the treatment.

That is why treatments for mental health are tested in **trials**: groups of people, chosen by chance, given different things and followed over time.

?? Why do we need a comparison group when testing a therapy?
- To make the study look more serious.
- *Because many people improve anyway, so we need to see how much better the treated group did than the untreated.
- Because therapy never works.
- Because it makes the group bigger.
>> The comparison shows what would have happened without the treatment.

## 2
**Treatments for mental health conditions** fall into two main kinds, often used together:

- **Talking therapies (psychotherapy).** Structured conversations with a trained therapist. Examples: cognitive behavioural therapy (CBT), which works on unhelpful thoughts and avoidance and draws partly on ideas about how behaviour changes with its consequences ([[operant-conditioning]]); interpersonal therapy; and others.
- **Medicines.** Such as antidepressants and anti-anxiety medicines, which act on brain chemistry. They are prescribed by doctors.

There are also other approaches (exercise programmes, support groups, brain stimulation for some conditions). Treatments are aimed at conditions, so you need to know how conditions are described first ([[mental-health-basics]]). Comparing treatments fairly needs controlled trials with comparison groups ([[clinical-trial]]).

Health services offer several kinds of therapy and medicine, and trial results shape which ones are recommended for which conditions.

What it is not: therapy is not just "talking to a friend", and medicine is not a "quick fix". Neither is a cure for everything. Many treatments work for a fair share of people but not all, which is why finding the right match matters.

**How to think about it.** "Does it work?" splits into: *better than nothing?* *better than a placebo or a basic alternative?* *for whom, and for how long?* Each needs a different comparison group. This note is general information, not advice: anyone struggling should speak to a doctor or qualified professional.

?? What is a good reason a trial uses random assignment?
- It guarantees every person improves.
- *It makes the groups alike on average, so differences in outcome are more likely due to the treatment.
- It saves money.
- It keeps the study secret.
>> Chance makes the groups comparable, so the treatment is the main difference.

## 3
**How to test a talking therapy, by hand.** Suppose 100 adults with moderate low mood agree to take part.

1. **Measure**: everyone fills in a depression questionnaire (higher score is worse). Average: 20.
2. **Randomise**: by chance, 50 begin therapy now, and 50 go on a waiting list.
3. **Wait**: 12 weeks later, everyone is measured again.

Results (made-up, to show the arithmetic):

| Group | Before | After 12 weeks | Change |
|---|---|---|---|
| Therapy (50) | 20 | 12 | -8 |
| Waiting list (50) | 20 | 17 | -3 |

The waiting-list group improved by 3 points with no treatment, so time, support from being in a study and ordinary recovery matter. The *extra* benefit of therapy is $8 - 3 = 5$ points.

**Effect size.** If the scores vary with a standard deviation of 6, the effect size is $d = 5/6 \approx 0.83$, usually called large. (Rough guide: 0.2 small, 0.5 medium, 0.8 large.) Smith and Glass (1977) averaged about 0.68 for therapy against no treatment across their studies.

**Response rates.** Suppose 50% of the therapy group and 25% of the waiting list "responded" (their score halved). The difference is 25 percentage points, so the **number needed to treat** is $1/0.25 = 4$: treat 4 people for 1 extra to respond.

**A harder question.** A waiting-list comparison is easy to beat. A fairer test compares therapy with another treatment, such as a medicine or a basic supportive therapy. Gaps shrink, and the trial needs more people to see them. Blinding is possible for some medicine trials (pills look alike), but not for therapy, where everyone knows what they are getting. That makes expectations harder to control.

?? In the made-up trial, what is the extra benefit of therapy over the waiting list?
- 8 points.
- 3 points.
- *5 points.
- 11 points.
>> Subtract the waiting-list change (3) from the therapy change (8).

## 4
**Under the hood (specialist).**

**Trial designs.**

| Comparison | What it tells you | Weakness |
|---|---|---|
| Waiting list | Better than nothing? | Waiting may worsen outcomes; big effects likely |
| Treatment as usual | Better than ordinary care? | Usual care varies |
| Attention or supportive control | More than warmth and attention? | Hard to match the effect of time and care |
| Active comparison (two treatments) | Which is better? | Small differences need large trials |
| Placebo pill (medicine trials) | More than expectation? | Side effects may unblind participants |

**Evidence and disputes.**

- **Common factors.** Rosenzweig (1936) and later Luborsky and colleagues (1975) suggested that different therapies do about equally well, a claim known as the "Dodo bird verdict" (everyone has won, and all must have prizes). It is disputed: some therapies do better for specific conditions, such as exposure-based treatments for phobias and some anxiety disorders. How much of the benefit comes from the relationship with the therapist (the therapeutic alliance) is itself an active research topic.
- **Antidepressants.** Kirsch and colleagues (2008) analysed trials submitted to the US regulator and concluded that the average difference between drug and placebo was small for mild and moderate depression and larger for severe. Others argue that averages hide big benefits for some people and that the placebo response is itself partly real. The result is still debated, and people should not stop medicines without medical advice.
- **Publication bias.** Positive trials were more often published. Turner and colleagues (2008) showed this for antidepressant trials, which inflated the apparent benefit.
- **Outcome measures.** Scales such as the PHQ-9 and Hamilton scale count symptoms, but people may care more about functioning and quality of life.

**Where AI meets it.** Real, with tested examples and many open questions.

- **Chatbots.** Fitzpatrick, Darcy and Vierhile (2017) ran a small trial of a CBT-style chatbot, Woebot, with 70 university students. Over two weeks, those who used it reported larger drops in depressive symptoms than those given an e-book about depression. The study was short, small and run by the developers, so it is a first step, not proof. Later trials of other chatbots continue.
- **Matching people to treatments.** Machine learning is used to predict who will respond to which therapy from baseline data. So far, prediction has been modest and often does not hold when tried on new groups ([[generalisation]]).
- **Risks.** General-purpose chatbots may give unsafe or flattering replies to a person in distress ([[sycophancy]]), and the evidence about harm and benefit is still forming. Testing such tools needs trials like those for other treatments ([[clinical-trial]], [[evals]]).
- The analogy of "a therapist" is loose: a chatbot has no training, accountability or duty of care in the way a clinician does.

?? Why is blinding hard in a talking-therapy trial?
- Because therapists are not allowed to speak.
- *Participants and therapists know what treatment is being given, unlike a pill that can look the same as a dummy.
- Because blinding is illegal.
- Because therapy has no outcomes.
>> Knowing you are in therapy makes expectation harder to control than with a look-alike pill.

## 5
**Open problems in the field.**

- **What works for whom.** Averages hide big differences. Finding which person will gain most from which treatment is still largely trial and error.
- **How therapy works.** Whether benefit comes from specific techniques, the relationship, expectation or the passage of time is debated.
- **Long-term outcomes.** Many trials follow people for weeks or months. Relapse and long-run effects are less well known.
- **Trial quality.** Reviews have found that many psychotherapy trials are small, have unclear methods or were not registered in advance, which raises the risk of overstated benefits.
- **Access.** Evidence-based therapy is not available to everyone, which is why digital tools are being tried.

**Works to know.**

- Smith and Glass (1977) pooled 375 studies and found a moderate-to-large average benefit for psychotherapy.
- Kirsch and colleagues (2008) re-examined antidepressant trials and began a long debate about the size of drug effects.
- Fitzpatrick, Darcy and Vierhile (2017) tested a conversational agent in a small randomised trial.

**Where it meets AI.** Studies of language-model-based support are growing, and key questions include safety in a crisis, whether benefits last, and whether people who most need help are those who use these tools. Regulators are deciding when a mental health app counts as a medical device. Separately, models may help analyse recordings of therapy sessions to study what therapists do that works, if privacy is protected.

Open: which ingredients of treatment matter, and how to bring good care to more people safely.

?? What was Eysenck's (1952) claim, which Smith and Glass (1977) later tested?
- That therapy is always harmful.
- *That therapy did no more than the passage of time.
- That medicine is better than therapy.
- That placebos do not exist.
>> Smith and Glass pooled hundreds of studies and found that treated people did better on average than untreated ones.

@@ thresholds-signal-detection
say: Whether you report hearing a faint sound depends both on how strong the signal is and on how willing you are to say yes, and signal detection theory separates the two.
mixup: A threshold is not a fixed line where a stimulus suddenly becomes noticeable. Your "yes" depends on your sensitivity and also on your criterion, which moves with what you expect and what mistakes cost, so two people with equal senses can answer differently.
real: During and after the Second World War, radar operators had to decide whether a blip on a noisy screen was an aircraft or random clutter. Psychologists and engineers at the University of Michigan (Tanner and Swets, 1954, building on work by Peterson, Birdsall and Fox) used this problem to build signal detection theory, and it later spread to medical imaging, memory research and fault monitoring. Green and Swets (1966) gave the classic textbook account.

## 1
You are in a quiet room and a friend asks, "Did you hear that?" Maybe there was a very faint tick. Maybe it was the fridge. You have to decide.

Two things go into your answer. One is how good your hearing is. The other is how you feel about being wrong. If you are a night guard, you would rather say "yes" and check than say "no" and miss a burglar. If you are trying to sleep, you might say "no" to avoid getting up.

So the same hearing can give different answers, depending on how ready you are to say yes. A person who says yes at the slightest hint will catch almost every real sound but will also say yes to many that were not there. A cautious person will rarely be fooled, but will miss faint sounds.

Signal detection theory is the way scientists pull these two things apart: how well you can *tell* signal from noise, and how *willing* you are to say yes.

?? Why do two people with equally good ears give different answers about a faint sound?
- One of them is lying.
- *They may differ in how ready they are to say yes, even if their sensitivity is the same.
- Their ears are identical, so they cannot differ.
- Sounds are never faint.
>> The answer depends on sensitivity and on the personal criterion for saying yes.

## 2
**Signal detection theory** treats detection as a decision made under uncertainty. The nervous system always carries some random background activity, called **noise** ([[noise-signal]]). A faint stimulus adds a bit to this ([[senses-transduction]]). You must decide, from a single noisy feeling, whether there was a signal.

Four outcomes follow:

| | Signal present | Signal absent |
|---|---|---|
| Say "yes" | **Hit** | **False alarm** |
| Say "no" | **Miss** | **Correct rejection** |

Two quantities describe the person:

- **Sensitivity ($d'$)**: how well the signal can be told from noise. It depends on the senses and the task.
- **Criterion ($c$)**: how much evidence you need before saying yes. It depends on expectations and costs.

Hearing tests, airport scanners and radiologists reading images all trade missed signals against false alarms, and the same trade-off appears in any alarm. A smoke alarm that never misses fires at toast. One that never gives false alarms will sometimes miss a fire.

It is not about whether people are "honest" in a hearing test, and it is not a fixed threshold. **How to think about it.** Imagine two overlapping hills: the noise-only feelings and the signal-plus-noise feelings. The further apart the hills, the more sensitive you are. The point where you draw your line is a separate choice. Moving the line trades misses for false alarms, without changing sensitivity.

?? In a hearing test, saying "yes" when no sound was played is called:
- A miss.
- A hit.
- *A false alarm.
- A correct rejection.
>> A "yes" with no signal present is a false alarm.

## 3
**Working out $d'$ by hand.** Two listeners each do 100 trials with a faint tone and 100 trials with none.

| | Hits | False alarms |
|---|---|---|
| Listener A | 84 of 100 (0.84) | 16 of 100 (0.16) |
| Listener B | 93 of 100 (0.93) | 31 of 100 (0.31) |

B says "yes" more often, so B looks better at detecting tones, with more hits. But B also has more false alarms. Convert each rate to a z-score (how many standard deviations from the middle, from a table of the normal curve):

| | z(hit rate) | z(false alarm rate) |
|---|---|---|
| A | $z(0.84) \approx +0.99$ | $z(0.16) \approx -0.99$ |
| B | $z(0.93) \approx +1.48$ | $z(0.31) \approx -0.50$ |

Sensitivity: $d' = z(H) - z(F)$.

- A: $0.99 - (-0.99) \approx 1.98$
- B: $1.48 - (-0.50) \approx 1.98$

**Same sensitivity.** The listeners hear equally well. They differ in the criterion:

$$c = -\tfrac{1}{2}\left[z(H) + z(F)\right]$$

- A: $-\tfrac12(0.99 - 0.99) = 0$ (neutral)
- B: $-\tfrac12(1.48 - 0.50) = -0.49$ (negative means ready to say yes: "liberal")

So B is simply more willing to say yes. Just counting hits would have made B look like the better hearer. That is the mistake the theory prevents.

**Shifting the criterion.** If most trials contained a tone, or a missed tone were costly, a sensible listener would move the criterion towards "yes". If false alarms are costly, the other way. The best position depends on how likely signals are and on the costs and rewards of each outcome.

?? Listener B had more hits than Listener A. Why does that not mean B has better hearing?
- Because B guessed randomly.
- *B also had more false alarms, so B is simply more willing to say yes, and the sensitivities came out equal.
- Because hits do not count.
- Because B cheated.
>> d' uses hits and false alarms together, and here both listeners get about 1.98.

## 4
**Under the hood (specialist).**

**The model.** Assume the internal evidence is a random variable $X$. With no signal, $X \sim N(0,1)$. With a signal, $X \sim N(d', 1)$. The observer says yes when $X > k$ (the criterion). Then

$$H = 1 - \Phi(k - d'), \qquad F = 1 - \Phi(k)$$

so $d' = \Phi^{-1}(H) - \Phi^{-1}(F)$ and $c = -\tfrac12[\Phi^{-1}(H) + \Phi^{-1}(F)]$, with $\Phi$ the standard normal cumulative function.

```python
from scipy.stats import norm
def dprime(h, f):
    return norm.ppf(h) - norm.ppf(f)
def criterion(h, f):
    return -0.5 * (norm.ppf(h) + norm.ppf(f))
print(dprime(0.93, 0.31), criterion(0.93, 0.31))   # about 1.97, -0.49
```

**The ROC curve.** Plot hit rate against false alarm rate as the criterion moves. A task with higher $d'$ bows further towards the top left. The area under the curve measures sensitivity without a criterion. For equal-variance normal curves, area $= \Phi(d'/\sqrt{2})$.

**Optimal criterion.** With prior odds of signal $P(S)/P(N)$ and payoffs for each outcome, the best rule says yes when the likelihood ratio exceeds

$$\beta^* = \frac{P(N)}{P(S)} \cdot \frac{V_{CR} + C_{FA}}{V_H + C_{M}}$$

(value of correct rejection plus cost of false alarm, over value of hit plus cost of a miss). Rare signals push the best criterion towards "no".

**Limits and corrections.**

- **Rates of 0 or 1** give infinite z-scores. Practitioners adjust, for example by adding half a count.
- **Unequal variances** are common (especially in memory research). Then ROC slopes differ from 1 and $d'$ depends on the criterion, so people fit full ROC curves.
- **Threshold models** (the older view: a signal is detected only above a fixed threshold) still compete in some tasks, such as recognition memory, where the debate continues.
- **Human behaviour** departs from the optimum: observers often shift the criterion less than they should.

**Where AI meets it.** Direct and specific.

- **ROC and AUC.** The ROC curve used to judge classifiers was borrowed from signal detection theory ([[roc-auc]]). The AUC equals the probability that a randomly chosen positive example scores higher than a randomly chosen negative one. That is the same quantity as the area in the equal-variance model.
- **Thresholds.** Choosing a threshold for a classifier is the same trade-off between misses and false alarms ([[thresholds]], [[cost-sensitive]], [[precision-recall]], [[confusion-matrix]]). The model gives a score, the *sensitivity* is in the model, and the *criterion* is a decision you set from costs and base rates.
- **Alarm fatigue.** Clinical alarms that sound too often are ignored, a real instance of criterion shifting in operators.
- The analogy is loose in one respect: a classifier has no mood or fatigue, but its threshold must still be set, and base rates change between training and use.

?? In the model, what does moving the criterion (without changing the signal) do?
- It changes d'.
- *It trades hits against false alarms, leaving sensitivity the same.
- It makes the signal stronger.
- It removes noise.
>> The criterion decides how readily you say yes, so both hits and false alarms rise or fall together.

## 5
**Open problems in the field.**

- **Threshold or continuous?** Whether detection reflects a graded internal strength, a fixed threshold, or a mixture is still argued for memory and for near-threshold perception.
- **Where does the criterion come from?** How the brain sets and updates it from experience and costs is studied with neuroscience and decision models.
- **Confidence.** How people judge confidence in their own decisions, and why it sometimes does not match accuracy, extends the framework (second-order signal detection, "metacognition").
- **Real settings.** Operators make decisions under fatigue, rare signals and alarms with many false alarms.

**Works to know.**

- Green and Swets (1966) wrote *Signal Detection Theory and Psychophysics*, the standard account.
- Tanner and Swets (1954) argued that detection should be modelled as decision-making with a criterion, not a fixed sensory threshold.
- Macmillan and Creelman's *Detection Theory: A User's Guide* is a standard text for practical use.

**Where it meets AI.** Evaluation of models still often reports accuracy at a single threshold. A signal detection view asks for the whole ROC and then asks which point to use, given costs and base rates. Open questions include how to keep a threshold well set when the world's base rates change, and how to design alarms and model-assisted screening so that human experts neither over-trust nor ignore them.

Open: how the criterion is set and shifted in the brain and in organisations, and how to design alarms people will use well.

?? A disease is rare, and a screening test has a fixed sensitivity. What does signal detection theory suggest about the best criterion?
- Say yes to everyone.
- *Because signals are rare, the best criterion shifts toward saying no unless the evidence is strong, balanced against the costs of misses.
- Never use a criterion.
- Ignore the base rate.
>> Prior odds and payoffs together set where the best line is.

@@ top-down-bottom-up
say: Perception combines what arrives from the senses (bottom-up) with what we expect from experience (top-down), and what we experience is the result of both.
mixup: Seeing is not like a camera recording the world, and it is not pure imagination either. The senses supply evidence, and the brain interprets it using expectations, so the same input can be seen differently with different expectations, and expectations can also mislead.
real: Warren (1970) played people a recording of the sentence "The state governors met with their respective legislatures convening in the capital city", with the first "s" of "legislatures" cut out and replaced by a cough. Listeners reported hearing the complete word, with the cough sounding as if it came from somewhere else, and most could not say where the cough had been. The brain had filled in the missing sound from context, and the effect is called phonemic restoration.

## 1
Read this: "Pls cll me bck sn." You had no trouble. Half the letters were missing, but your mind filled them in without asking.

Now think about a noisy cafe. The words that reach your ears are muddy, but you follow your friend, because you know what is likely to be said next.

This is how perception works. Two streams meet. One comes **from the world up**: light, sound and touch reaching your senses. The other comes **from your head down**: what you know, what you expect, what usually happens. Your experience is what the two agree on.

Most of the time this is a gift. It lets you read bad handwriting and follow speech in noise. Sometimes it is a trap. If you expect to see something, you may see it when it is not there, or miss what you did not expect.

?? How can you read "Pls cll me bck sn"?
- The letters are all there, just small.
- *You combine the letters you see with your knowledge of words, and fill in the gaps.
- You are guessing completely at random.
- Your eyes can see letters that are not on the page.
>> Expectations from experience complete what the senses supply.

## 2
**Bottom-up processing** starts with the raw input (edges, brightness, sound waves) and builds up to recognition. **Top-down processing** starts with knowledge, context and expectation, and shapes how the input is read. Perception uses both at once.

It is easiest to see in vision ([[vision-basics]]), where the same image can be read differently with different expectations. Bottom-up processing is the signal coming from the senses ([[senses-transduction]]), which expectation then shapes.

Where you meet it: reading messy handwriting, hearing speech in a noisy room, spotting a friend in a crowd. The same filling-in explains why expectations can also mislead us: proofreaders miss typos because they see the word they expect, and witnesses may "see" what they expected.

What it is not: it is not a choice, and it is not the same as imagination. You do not decide to fill in the missing letters. It also is not a battle where one side wins. Both are always at work, and the balance shifts: when the input is clear, bottom-up dominates; when it is noisy or ambiguous, expectation counts for more.

**How to think about it.** Perception is a best guess about what is out there, reached by combining evidence with prior knowledge. Helmholtz called this "unconscious inference" in the nineteenth century, and Gregory (1970s) described perceptions as hypotheses. Today's Bayesian versions put numbers on it ([[bayes]], [[predictive-processing]]).

?? When is top-down processing most influential?
- When the input is very clear.
- *When the input is noisy or ambiguous.
- Never.
- Only in children.
>> Expectations count for more when the senses supply weak or unclear evidence.

## 3
**A thought experiment with numbers: combining evidence and expectation.** You glimpse a blurred shape on a kitchen table. It could be a lemon or a shoe.

- **Bottom-up evidence (likelihood).** The blur looks like the shape of a shoe slightly more than a lemon: the chance of this blur is 0.6 if it were a shoe and 0.4 if it were a lemon.
- **Top-down expectation (prior).** In a kitchen, a lemon is far more likely than a shoe: 0.95 versus 0.05.

Bayes' rule multiplies the two and rescales:

| | Prior | Likelihood | Product |
|---|---|---|---|
| Lemon | 0.95 | 0.40 | 0.380 |
| Shoe | 0.05 | 0.60 | 0.030 |

Total $= 0.410$. So

- $P(\text{lemon}) = 0.380 / 0.410 \approx 0.93$
- $P(\text{shoe}) = 0.030 / 0.410 \approx 0.07$

The context wins, even though the image on its own slightly favoured a shoe. Move the same blur to a hallway where a shoe has prior 0.95 and the answer flips. The input did not change, but the experience would. This is a model of the logic, not a claim that the brain does exactly this sum.

**Real experiments that show it.**

- **Playing cards** (Bruner and Postman, 1949): people shown very briefly cards with the wrong colour, such as a red spade, often reported seeing a normal card, and needed longer to notice anything was odd. Expectation shaped what they saw.
- **Context** (Palmer, 1975): after a picture of a kitchen scene, people recognised a loaf of bread more readily than a mailbox of similar shape.
- **The hollow mask**: a hollow face mould, seen from the back, looks like a normal bulging face, because the strong expectation that faces stick out beats the shading evidence.

?? In the lemon-or-shoe example, why does the answer change between kitchen and hallway?
- The blur changes.
- *The prior expectation changes, and it is combined with the same evidence.
- Lemons move.
- The brain stops working.
>> The result depends on both the evidence and the prior, and only the prior changed.

## 4
**Under the hood (specialist).**

**Competing accounts.**

- **Constructivist** (Helmholtz, Gregory): perception is inference from incomplete data using knowledge.
- **Ecological** (Gibson, 1979): the senses pick up rich information directly from the environment as we move, so little inference is needed. This view stresses the bottom-up stream.
- **Bayesian and predictive** (e.g. Rao and Ballard, 1999; Friston): the brain holds a model that predicts input; higher levels send predictions down, and lower levels send up the *error* between prediction and input. Perception is the model settling on the best-fitting explanation.

**How it is measured.**

- Behaviour: accuracy and reaction times in ambiguous or primed displays.
- Illusions and ambiguous figures (the Necker cube, the duck-rabbit), where the input stays fixed and the experience flips.
- Brain imaging and recordings that show activity in early sensory areas changing with expectation, which is evidence for feedback connections.
- **Combining cues**: when two cues differ in reliability, people weight them roughly in proportion to their reliability, as in the formula

$$\hat{s} = \frac{w_1 s_1 + w_2 s_2}{w_1 + w_2}, \qquad w_i = \frac{1}{\sigma_i^2}$$

Ernst and Banks (2002) found that vision and touch were combined this way when judging the size of an object, and that blurring the image shifted the weight towards touch.

**Limits and debates.**

- Whether expectation changes *perception itself* or only judgement and memory after perception is argued (Firestone and Scholl, 2016, argued that many claimed top-down effects have other explanations).
- Priors may be innate, learned or both, and how precisely the brain represents them is unknown.
- Strong claims that "the brain is a prediction machine" are hard to test, since nearly any result can be fitted afterwards.

**Where AI meets it.** The links are real, and some are loose.

- **Speech recognition.** Systems have long combined an acoustic model (bottom-up evidence) with a language model (prior over word sequences), and picked the word sequence with the highest combined score. This is the lemon-or-shoe arithmetic, and the noisy cafe is the case where it helps most ([[language-model]]).
- **Predictive processing** models of the brain are borrowed in part by AI work on prediction ([[predictive-processing]]), and language models trained to predict the next word are sometimes used as models of how people use context to predict upcoming words. How close the match is remains debated.
- **Hallucination.** A language model that fills a gap with something plausible but invented ([[hallucination]]) resembles a mind filling in what it expects. The analogy is loose, since a model has no senses to ground its guess.
- **Adversarial images.** Small changes to an image that do not bother a person can fool an image model, showing that machine perception does not use priors the way human perception does.

?? In speech recognition, what plays the role of the "top-down" stream?
- The microphone.
- *The language model, which supplies how likely different word sequences are.
- The loudspeaker.
- The sound wave itself.
>> The acoustic evidence is bottom-up, and knowledge of likely words is the prior that completes it.

## 5
**Open problems in the field.**

- **Does expectation change what we see?** Or only what we judge and remember? Firestone and Scholl (2016) challenged many "top-down" findings, and others have answered with new experiments.
- **Where are the priors?** How the brain stores and uses probability-like expectations, and whether it truly computes anything like Bayes' rule, is still unknown.
- **Individual differences.** Some researchers suggest that conditions such as autism or psychosis involve differences in how strongly priors are weighted. Evidence is mixed and the idea is contested.
- **Development.** How babies build priors from experience, and which ones are inborn.

**Works to know.**

- Warren (1970) demonstrated phonemic restoration, where a missing sound is perceived as present.
- Rao and Ballard (1999) proposed a predictive-coding model of vision, with prediction signals going down and errors going up.
- Ernst and Banks (2002) showed that people combine vision and touch in proportion to reliability.
- Firestone and Scholl (2016) argued that many claimed effects of beliefs on perception might be explained by other factors.

**Where it meets AI.** AI systems built to see or hear differ from people in what they expect: they depend heavily on training data, and fail in surprising ways when conditions change. Whether building in human-like priors and top-down feedback would make machine perception more reliable is an active question. Another is whether the "prediction machine" account of the brain is a real theory with testable claims or a flexible metaphor.

Open: how much perception is guess, how the guesses are stored, and how to build machines that use context as sensibly as people do.

?? What did Firestone and Scholl (2016) argue?
- That perception is never influenced by expectation.
- *That many claimed effects of beliefs on what we see may be explained by factors other than a change in perception itself.
- That expectation is the only thing that matters.
- That illusions do not exist.
>> They questioned whether top-down effects reach perception, as opposed to judgement or memory.

@@ touch-pain-body
say: Sensors in the skin, muscles and joints tell us about contact, temperature, damage and the position of our limbs, and pain is shaped by the brain as well as by the injury.
mixup: Pain is not a direct meter of tissue damage. Damage signals (nociception) are one input, and the brain's judgement, expectation and context decide how much pain is felt. Pain can be strong with little damage and weak with serious damage, and it is real in both cases.
real: In 1946 the American anaesthetist Henry Beecher reported that in a military hospital near Anzio, many badly wounded soldiers asked for little or no morphine, far fewer than civilian patients with comparable surgical wounds. He suggested that for the soldiers, a wound meant survival and release from the front, so it carried a different meaning. Later writers have debated how to read his figures, but the example remains a classic illustration that context shapes pain.

## 1
Close your eyes and touch your nose with a finger. You can do it. Nobody told you where your finger was. Your body told you, through sensors in your muscles and joints that you never think about.

Your skin does a different job. It tells you whether something is rough or smooth, warm or cold, a light brush or a hard press. And some sensors in the skin do nothing but warn you about damage.

Pain is the strangest of these. You might think a burn sends a "pain signal" straight to the brain, like pulling a bell rope. It does not. A signal about damage travels up, but the brain decides how much it hurts, using what is happening, what you expect and how you feel. A footballer can finish a match on a broken toe and only feel it afterwards.

So the body senses work as a team: touch, temperature, position, and a warning system for damage, all interpreted by the brain.

?? How do you know where your hand is with your eyes closed?
- By a tiny camera behind your eyes.
- *By sensors in muscles, tendons and joints that report stretch and position to the brain.
- By guessing.
- By your skin only.
>> This body sense, called proprioception, works without vision.

## 2
The **somatosensory system** is the set of senses in the skin and body. It includes:

- **Touch**: pressure, vibration and texture, from mechanoreceptors in the skin.
- **Temperature**: warm and cool receptors.
- **Nociception**: receptors (nociceptors) that respond to strong or damaging stimuli.
- **Proprioception**: sensors in muscles, tendons and joints that report limb position and movement.

Like other senses, these are sensors that turn pressure, heat and damage into nerve signals ([[senses-transduction]]). Signals travel up the spinal cord to the brain, where a strip of cortex maps the body.

Why it matters: touch screens, prosthetic limbs and pain treatments all depend on how skin and body sensors work, and on the fact that pain is shaped by the brain as well as the injury.

**Pain versus nociception.** Nociception is the nerve signalling about harm. **Pain** is the unpleasant experience, which can be altered by attention, fear, expectation and mood. People who are born unable to feel pain are in danger, since they do not get the warning. The reverse also happens: chronic pain can continue after the tissue has healed.

**How to think about it.** Touch and body sense are the brain's picture of the body and its contacts with the world, constructed from many signals and cross-checked with vision and hearing ([[multisensory]], [[top-down-bottom-up]]). Pain is that picture's alarm, and the brain sets how loud it rings.

?? What is the difference between nociception and pain?
- They are the same thing.
- *Nociception is the nerve signalling of possible damage; pain is the experience the brain builds, which context can change.
- Pain is only in the skin.
- Nociception is only felt by animals.
>> The signal and the felt experience are linked but not identical.

## 3
**Weber's law, by hand.** In the 1830s, Ernst Weber found that the smallest change you can notice (the just noticeable difference, JND) is roughly a constant fraction of the starting amount:

$$\frac{\Delta I}{I} = k$$

For lifted weights, $k \approx 0.02$ to $0.03$ (about 2 to 3%). Take $k = 0.02$.

| Weight in hand | Smallest noticeable change |
|---|---|
| 100 g | 2 g |
| 500 g | 10 g |
| 1,000 g | 20 g |

Add 5 g to a 100 g weight and you notice. Add 5 g to a 1 kg bag and you do not. The same law holds approximately for many senses, though with very different values of $k$.

**Two-point discrimination.** Weber also pressed two blunt points on the skin and found how far apart they must be to feel as two.

| Body region | Approximate smallest separation felt as two points |
|---|---|
| Fingertip | 2 to 3 mm |
| Lips | about 5 mm |
| Palm | 8 to 12 mm |
| Back | 40 mm or more |

The fingertip is more than ten times finer than the back, because it has many more receptors per square centimetre. This matches the brain's map of the body (the "homunculus" drawn from Penfield's 1930s and 40s brain-stimulation work): hands and lips take up much more cortex than the back.

**Pain, gate control.** Rub a bumped knee and it hurts less. Melzack and Wall (1965) proposed a "gate" in the spinal cord: touch signals along thick fibres can reduce the pain signals along thin fibres, and signals from the brain can open or close the gate too. The details of the original model have been revised, but the idea that touch and the brain can turn pain down has held up.

?? Why can you feel a 5 g change in a 100 g weight but not in a 1 kg weight (with k = 0.02)?
- The heavier weight is harder to hold.
- *The smallest noticeable change is a fixed fraction of the weight: 2 g for 100 g, but 20 g for 1 kg.
- Weights over 500 g cannot be felt.
- Because 5 g is not real.
>> Weber's law ties the noticeable change to the size of what you are already feeling.

## 4
**Under the hood (specialist).**

**Receptors and fibres.**

- **Mechanoreceptors** in hairless skin: Meissner corpuscles (light touch, flutter), Merkel cells (pressure and fine detail), Pacinian corpuscles (high-frequency vibration), Ruffini endings (stretch). They differ in how fast they adapt and how big a patch of skin they cover.
- **Fibres.** Large, fast A-beta fibres carry touch. Thin A-delta fibres carry fast, sharp pain, and unmyelinated C fibres carry slower, dull pain. This is why a stubbed toe gives a sharp pang and then an ache.
- **Proprioception**: muscle spindles (length and its rate of change) and Golgi tendon organs (tension), plus joint and skin stretch.

**Evidence that the brain builds the body picture.**

- **Rubber hand illusion** (Botvinick and Cohen, 1998): if your hidden hand and a visible fake hand are stroked together, you start to feel the fake as yours.
- **Phantom limbs.** After amputation, many people feel the missing limb, and some feel pain in it. Ramachandran proposed the mirror box, where seeing a reflection of the intact limb can relieve phantom pain in some people. Trial evidence is mixed but promising for some.
- **Loss of proprioception.** A man known as Ian Waterman lost touch and body-position sense below the neck after an illness, and had to learn to move using sight and conscious effort (described by Cole). It shows how much we rely on a sense we never notice.
- **Congenital insensitivity to pain.** Cox and colleagues (2006) linked it to mutations in the gene SCN9A, which codes a sodium channel in pain nerves. This showed that a single gene can switch off the sensation, and it has made that channel a target for drug research.
- **Placebo and context.** Expectation changes pain and brain activity in pain areas, as with Beecher's soldiers. Interpreting his data is contested.

**Where AI meets it.** Real, with several different threads.

- **Robotic touch.** Sensors such as GelSight (a soft gel filmed by a camera, developed at MIT) give robots a fine-grained sense of contact, and models learn to judge texture, slip and grip from the images. Robots lack the density of receptors and speed of human skin ([[robotics]]).
- **Prosthetics and brain interfaces.** Flesher and colleagues (2016) showed that electrical stimulation of the touch area of cortex in a person with paralysis could produce sensations of touch at identifiable places on the hand, which helps give feedback to a prosthetic hand. Machine learning is also used to decode movement intentions.
- **Pain estimation.** Systems that try to rate pain from faces or behaviour exist, but because pain is private and context-dependent, they are hard to validate and carry risks of bias, especially for groups whose pain has been under-treated ([[data-bias]]).
- The analogy of "sensors in a robot" is loose in one respect: the brain's touch map is plastic and combined with expectation, while a robot sensor is only a reading.

?? What was the finding about the gene SCN9A (Cox and colleagues, 2006)?
- It makes people feel more pain.
- *Mutations that disable it were linked to being born unable to feel pain.
- It controls hair colour.
- It is only found in the brain.
>> This linked a specific sodium channel to the ability to feel pain at all.

## 5
**Open problems in the field.**

- **Chronic pain.** Why pain persists after healing, and how to treat it safely without relying on drugs with serious risks, is a large unsolved problem.
- **Measuring pain.** There is no objective measure of pain, only reports and indirect signs. Brain-scan signatures have been proposed (such as work by Wager and colleagues, 2013) but are not ready to replace self-report.
- **Placebo and expectation.** How strongly expectation alters pain, and how to use it ethically, are debated.
- **Touch.** Affective touch (gentle stroking that feels pleasant, carried by C-tactile fibres) is a young area, and how touch shapes development and wellbeing is still studied.
- **Restoring touch.** Giving natural-feeling sensation through prostheses lasts only for short periods in most studies.

**Works to know.**

- Melzack and Wall (1965) proposed the gate control theory of pain.
- Botvinick and Cohen (1998) described the rubber hand illusion.
- Cox and colleagues (2006) linked loss of pain sense to mutations in SCN9A.

**Where it meets AI.** Giving robots and prostheses a useful sense of touch, and building tools that help doctors judge pain fairly, are the main points of contact. Open questions include whether artificial skin can match human sensitivity, whether brain stimulation can give stable, natural sensations over years, and how to test pain-assessment tools without baking in old biases.

Open: how the brain turns signals into a felt body, and how to treat pain that has lost its warning purpose.

?? According to the gate control idea, why might rubbing a bumped knee reduce pain?
- It heals the tissue at once.
- *Touch signals can reduce the transmission of pain signals in the spinal cord.
- It makes the nerves fall asleep.
- It removes the brain's role.
>> Touch input can partly close the "gate" for pain signals, an idea which later work has revised but not abandoned.

@@ transfer-of-learning
say: What is learned in one setting helps in another only when the two settings share enough, which is often less than people hope.
mixup: Transfer of learning (a person's skill carrying over to a new setting) is not the same as "transfer learning" in AI (reusing a trained model for a new task). The first is a question about people; the second is a technique. They share a name and an idea, but the evidence and methods differ.
real: In Gick and Holyoak's (1980) experiments, people were given Duncker's radiation problem (how to destroy a tumour with rays without harming healthy tissue). Few people found the answer unaided. Others first read a story about an army that split into small groups to attack a fortress from different sides. Without a hint, many of them still did not use the story, but when told that the story was relevant, most did. The same idea was available to everyone, and many did not apply it unless prompted.

## 1
Suppose you spend a year learning to play chess very well. Are you now better at planning your week, or at maths, or at arguing?

Many people hope so. Chess feels like "thinking". But a year of chess teaches you to read chess positions, and that does not obviously help with a timetable.

Learning does carry over, but mainly to tasks that look like the original. Learn to ride a bicycle and a motorbike is easier. Learn to play the piano and the keyboard on a computer is not. Learn to add numbers in a maths class, and you might still freeze when a shop till needs the same sum.

This carrying over is called **transfer**. The hard truth about it is that it is often smaller than we hope. What helps is practice in several different settings, and being taught to notice what the old problem and the new one have in common.

?? If you learn chess, do you become better at thinking in general?
- Yes, chess trains all thinking.
- *Mostly you get better at chess and near relatives; wide gains to other areas are small or missing.
- No, chess makes you worse at everything else.
- Only if you play for an hour a day.
>> Transfer is strongest to similar tasks and weakest to different ones.

## 2
**Transfer of learning** is the effect of learning in one situation on performance in another. It can be **positive** (it helps), **negative** (it gets in the way, such as driving on the other side of the road) or zero. It is called **near** when the tasks are similar and **far** when they are quite different.

Transfer asks what a practised skill is good for beyond the practice task ([[skill-acquisition]]). Teachers hope that what is learned will carry to new problems ([[education-learning]]). Schools and employers ask whether training in one thing helps with another, and brain-training games have mostly shown gains only on tasks close to the training.

What it is not: it is not the same as "transfer learning" in AI ([[transfer]]), where a trained model is reused on a new task. It is also not the same as memory: you can remember a fact and still fail to use it on a new problem.

**How to think about it.** Transfer happens when a learner spots the shared structure between an old problem and a new one ([[analogy]]). So it depends on two things: how much the tasks really share, and whether the learner *notices* the sharing. Experts transfer better because they see deep structure (the principle), and novices attend to surface features (the story). Teaching for transfer therefore means varying the surface, naming the principle, and asking learners to compare examples.

?? Which is the best description of "far transfer"?
- Using the same skill on an identical task.
- *Using what was learned in a very different kind of task or setting.
- Forgetting what you learned.
- Learning something from a distance.
>> Near transfer is to similar tasks; far transfer is to quite different ones, and it is harder to get.

## 3
**Thorndike's identical elements, by hand.** Thorndike and Woodworth (1901) found that practice at estimating the size of one kind of shape did little for other shapes, and proposed that transfer depends on the number of *shared elements* between tasks.

A toy version: list the skills each task uses.

- Task A (supermarket sum): add, carry, compare prices.
- Task B (paper sum): add, carry, compare numbers.
- Task C (chess endgame): look ahead, compare positions, recall patterns.

Overlap measured as shared elements divided by all elements in either task:

- A and B share "add" and "carry", and "compare" in a loosely similar way. If we count compare as shared: shared = 3, total = 3, overlap = 1.0. If we count the two compares as different, shared = 2, total = 4, overlap = 0.5.
- A and C share nothing exact (counting compare as different): shared = 0, overlap = 0.

So the model predicts good transfer between A and B, and none between A and C. Whether the two "compare" skills count as the same is exactly the real problem: it depends on how the learner sees them.

**The convergence on chess.** De Groot (1946) and Chase and Simon (1973) found that chess masters remember real positions after a few seconds far better than novices, but for random piece placements the difference nearly vanishes. Their skill is built from chess-specific patterns, which do not carry to other fields.

**Gick and Holyoak (1980), as a table.**

| Condition | Share solving the tumour problem |
|---|---|
| No story first | few |
| Read the army story, no hint | some, but many did not use it |
| Read the story and told it is relevant | most |

The jump once people were told the story was relevant means that knowing the answer was not the barrier; **noticing that it applies** was. A familiar real case: Carraher, Carraher and Schliemann (1985) found Brazilian child street vendors who could work out prices and change quickly at the market but did worse on school-style versions of the same sums.

?? In the Gick and Holyoak study, what raised success sharply among people who had read the army story?
- Giving more time.
- *Telling people that the story they had read was relevant to the problem.
- Removing the army story.
- Making the problem easier.
>> The barrier was noticing the connection, not knowing the solution.

## 4
**Under the hood (specialist).**

**Frameworks.**

- **Identical elements** (Thorndike): transfer follows shared specifics.
- **Principles and schemas** (Judd, 1908, and later work on analogy): knowing the principle helps apply it widely. Gick and Holyoak (1983) showed that comparing two different stories with the same structure gave better schema and better transfer than one story.
- **Barnett and Ceci (2002)** proposed a taxonomy of transfer by content (what is transferred) and context (knowledge domain, physical setting, time gap, social setting, and so on), to make claims about "near" and "far" precise.
- **Situated learning**: some argue that skills belong to the setting where they are used, so transfer needs learning in the target setting.

**Evidence on training programmes.**

- **Chess.** Sala and Gobet (2016) pooled 24 studies of chess lessons and school skills and found a moderate average benefit, larger for maths than for reading. How far this reflects chess itself, given the varied quality and controls of the studies, is debated.
- **Brain training.** Simons and colleagues (2016) reviewed the field and found that the evidence did not support claims that commercial brain-training games improve everyday cognition. Melby-Lervåg and Hulme (2013), and later meta-analyses, found that training working memory improves the trained tasks and similar ones but not wide skills. Some studies reported larger gains (Jaeggi and colleagues, 2008, with a task called dual n-back), but attempts to repeat them have had mixed results.
- **Teaching for transfer.** Practice spread over time, varied examples, comparison of cases, and explanation of principles help ([[spacing-testing]]).

**Why transfer is hard to measure.** Choose the test too close and you find transfer that is just the same task; too far and you find none. Control groups must also get a plausible activity, or expectation and effort may produce gains.

**Where AI meets it.** The connection is real but easy to overstate.

- **The shared word.** In machine learning, [[transfer]] means starting from a model trained on one task and adapting it ([[fine-tuning]]), often with large gains. This is a technique with a clear measurement: compare with training from scratch. It is a loose cousin of human transfer, not the same phenomenon.
- **Same question, different setting.** AI faces the human questions: does improvement on one measure carry to others, and do models fail when conditions change ([[generalisation]])? Near transfer (similar data) works well, and far transfer (new settings) is the hard part. The same near-versus-far framing is used by researchers.
- **Analogy.** Models solving problems by noticing structure resemble human analogy in outcomes, but whether they do so by the same means is debated ([[analogy]]).
- **Teaching.** Designers of AI tutors can apply the human findings: varied examples, comparison, spacing.

?? Why is "transfer learning" in AI not simply the same as transfer of learning in people?
- Because AI never learns.
- *It is a technique of reusing a trained model with a clear test against training from scratch, while human transfer is a question about whether skills carry across settings.
- Because people never transfer anything.
- Because both are the same thing.
>> They share the idea of carrying knowledge across tasks, but they are studied differently and are not interchangeable.

## 5
**Open problems in the field.**

- **Can far transfer be taught?** Evidence for broad gains from training general thinking skills is weak, but critical-thinking courses and some mathematics teaching show moderate effects on related tasks. Which methods produce the widest carryover is unsettled.
- **Measurement.** Researchers disagree about what counts as transfer and how to test it fairly. Some argue that transfer is real but needs to be measured at the level of the learner's *noticing*, not just outcomes.
- **Expertise.** How experts build flexible knowledge that carries across problems, and how to speed this up.
- **Individual differences.** People differ in how much they transfer, and what predicts it is not fully known.

**Works to know.**

- Thorndike and Woodworth (1901) argued that transfer depends on shared elements, challenging the older idea that mental faculties are trained like muscles.
- Gick and Holyoak (1980, 1983) showed that people fail to use a known analogy unless it is pointed out, and that comparing cases helps.
- Simons and colleagues (2016) reviewed the evidence on brain training and found it did not support wide claims.
- Barnett and Ceci (2002) offered a framework for describing how far a transfer reaches.

**Where it meets AI.** Whether large models trained on huge, varied text transfer to new tasks in ways that resemble human flexible thinking, or by memorising near-matches, is argued. Testing needs problems that are far from the training data, which is hard to guarantee when the training data is huge and unseen. Another question is whether training a model on one skill (such as code) improves unrelated skills, and how to measure it fairly ([[evals]], [[generalisation]]).

Open: what makes learning carry from one setting to another, in people and in machines, and how to teach so that it does.

?? What did Simons and colleagues (2016) conclude about commercial brain-training games?
- They improve all thinking.
- *The evidence did not support the claim that they improve everyday thinking beyond the trained tasks.
- They harm memory.
- They are the best method of study.
>> Gains were mostly on trained and similar tasks, not wide skills.
