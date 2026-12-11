@@ temptation-bundling
say: Saving a treat for the moment you do something useful, such as an audiobook you only hear at the gym, can make the useful thing easier to start, though the one big trial found a modest gain that faded.
mixup: Temptation bundling is not a general habit-builder and is not proven to last. The best test found about half as many again gym visits for a few weeks, then a shrinking gap.
real: In 2014 Katherine Milkman, Julia Minson and Kevin Volpp reported a field experiment in Management Science. Just over two hundred gym members were given gripping audiobooks. One group could hear them only at the gym, because the player stayed there; one group was only encouraged to do so; controls got a bookshop voucher. In the early weeks the locked-in group went roughly half as often again as the controls, and the gaps narrowed after a Thanksgiving break.

## 1
You know you should go for a run. You also know you would rather watch the next episode of the series you are hooked on. Most days the series wins, because the series pays you now and the run pays you in a month.

Here is a trick. Make a rule: the series is only for the treadmill. No run, no episode. Suddenly the run comes with a reward attached, and the reward arrives in the first minute instead of next month.

That is **temptation bundling**: pairing something you should do with something you enjoy, and allowing the enjoyable thing only during the useful thing. The name comes from the psychologist Katy Milkman, who tested it with audiobooks and gym visits. It is a small, sensible nudge. It is not magic, and the best study found that its effect was real but modest and faded with time.

?? What is the core rule of temptation bundling?
- Do something you dislike for as long as possible.
- *Allow a favourite pleasure only while you are doing the useful task.
- Reward yourself after a week of good behaviour.
- Replace the useful task with the pleasure.
>> The pleasure is tied to the task, so starting the task brings the treat forward to the present.

## 2
**Temptation bundling** means linking an activity that is good for you in the long run (exercise, a chore, dull study) to a pleasure that tempts you now (a gripping story, a favourite podcast), and allowing the pleasure only during the activity.

**Why it should work.** Many good habits have a time problem: the cost is paid today and the benefit arrives later, and people weigh a near cost more heavily than a far gain ([[self-control]], [[risk-time-choice]]). Bundling does not shrink the cost. It brings a small reward forward to the same moment, which is the logic of [[operant-conditioning]]. It also echoes the Premack principle (Premack, 1959): a preferred activity can reinforce a less preferred one.

**What it is not.** It is not a bribe from someone else, and it is not a reward afterwards. If you can have the treat anywhere, nothing is bundled.

**How to think about it.** It is a tool for the first step. Habits form through repetition ([[habit-timeline]]), and the hard part is the first repetitions. Bundling lowers their cost; it does not show that the habit survives without the treat. It sits in the toolbox of [[behaviour-change]]. For learning, it suits tasks that need little attention, because a gripping story and a hard textbook compete for the same mind.

?? Why does bundling bring the reward "forward in time"?
- It makes the gym visit shorter.
- *The treat arrives during the task, so the pleasure no longer waits for a distant health benefit.
- It makes the benefits of exercise bigger.
- It removes the cost of the task.
>> The payoff you feel now is the treat, not the delayed fitness gain.

## 3
**A toy model of why a small treat can tip the balance.** Psychologists often describe the discounting of delayed rewards with a hyperbolic curve:

$$V = \frac{A}{1 + kD}$$

where $A$ is the amount, $D$ the delay in days and $k$ how impatient you are. Take $k = 0.1$ per day. These numbers are invented to show the logic.

- A workout's long-run benefit is worth 50 units, arriving about 30 days later. Felt today: $50 / (1 + 0.1 \times 30) = 12.5$.
- The effort costs 15 units now. Net: $12.5 - 15 = -2.5$. You stay home.
- Add an audiobook worth 6 units, available only during the workout: $12.5 + 6 = 18.5$. Net: $+3.5$. You go.

Let the audiobook be available at home too and the bundle adds 0, so the net is $-2.5$ again. That matches the real experiment: the gym-only group had the strongest effect and the merely encouraged group a weaker one.

**Reading the real result.** If controls averaged 1.0 visit a week (invented), "half as many again" is 1.5: half a visit more, or three or four extra visits over seven weeks. Worth having, not life-changing, and the gap then narrowed.

?? In the toy model, why does the effect disappear when the audiobook is available at home?
- Discounting stops at home.
- *Going to the gym no longer adds the treat, so the immediate gain from going is gone.
- The workout becomes more costly.
- People forget the audiobook.
>> The reward must depend on doing the task; otherwise it cannot tip the choice.

## 4
**The trial.** Milkman, Minson and Volpp (2014) randomly assigned gym members to a full treatment (audiobooks locked at the gym), an intermediate one (encouragement to save them for the gym) or a voucher control. Outcomes came from swipe-in records, not self-report, a real strength.

**Weak points.**

- **Sample.** People who already had a membership and some intention to go. Results may not carry to people who never exercise.
- **Novelty and decay.** Visits peaked early and fell after a break in routine; part of a gripping book's pull is novelty ([[habituation]]).
- **Not a pure test.** The full treatment also supplied audiobooks people might not have owned.
- **Overjustification.** If a task becomes something you do for the treat, removing the treat may lower motivation ([[extrinsic-intrinsic]]). Evidence in bundling is thin; it is a risk, not a finding.
- **Attention.** A gripping story during a hard task splits attention ([[divided-attention]]).

Read, Loewenstein and Kalyanaraman (1999) found that people choosing films for later picked more highbrow ones than when choosing for now, matching the idea that "should" options win in the future and "want" options in the moment. Bundling is plausible, cheap and unproven at scale.

**Where AI meets it.** In [[reinforcement]] an agent may take thousands of steps before any reward, so designers add small immediate rewards, called reward shaping. Ng, Harada and Russell (1999) showed how to add them without changing which behaviour is best. That is the same logic of bridging a delay with a small immediate payoff. The analogy is loose: here a person designs the pairing, the goal is a habit rather than a trained policy, and a person can quit or cheat. A poorly chosen reward can be gamed, as when someone goes to the gym only for the story ([[goodharts-law]]).

?? Why might a gym attendance gain from audiobooks shrink over several weeks?
- Gyms close in winter.
- *Novelty fades, routines are interrupted, and the treat may lose some of its pull.
- Audiobooks make exercise harder.
- The control group improves because they see the treatment group.
>> Treats lose their power with repetition ([[habituation]]), and a break in routine removes the cue.

## 5
**What is known.** One clean field trial found a real, moderate early boost that faded (Milkman, Minson and Volpp, 2014). The Premack principle (Premack, 1959) gives the idea a long history in learning research.

**Open problems.**

- **Durability.** Does bundling leave a habit behind once the treat goes, or does the habit depend on it?
- **Study.** Hardly any trials test bundling for study. The risk is attention: a treat that uses the same mind as the task is a poor partner, while a playlist during note-sorting may be better. That is a hypothesis.

**For learners.** Learning is repetition spread over time ([[spacing-testing]], [[skill-acquisition]]), and the hardest part is starting the next session. Bundling is one way to lower that barrier; spacing, self-testing and clear goals ([[goal-setting]]) have much stronger evidence for memory itself.

?? What is the main open question about temptation bundling?
- Whether pleasure exists.
- *Whether the habit lasts after the treat is taken away, and for whom it works.
- Whether gyms are useful.
- Whether audiobooks are enjoyable.
>> The main trial showed a modest early boost that faded, so durability and the reasons for it are unsettled.

@@ drawing-effect
say: Drawing a word or idea helps you remember it better than writing it out, probably because drawing makes you think about meaning, appearance and movement all at once.
mixup: The benefit does not come from being good at drawing, and it is not a promise that diagrams always beat words. It was shown most clearly for single words under tight timing; for complicated science diagrams, drawing helps only when the drawings are accurate.
real: In 2016 Jeffrey Wammes, Melissa Meade and Myra Fernandes at the University of Waterloo published experiments in which students studied lists of everyday words. For each word, they either wrote it out or drew it, with the same time allowed. In later free recall, the drawn words were remembered clearly better than the written ones, and the benefit held across several versions of the experiment, including different comparison tasks.

## 1
Try this. Read the word "pear" and write it down five times. Now think of "pear" again, but this time sketch one: a round bottom, a narrower top, a stalk, a leaf. A week from now, which will you remember better?

For most people it is the sketch. To draw a pear you have to bring to mind what it looks like, what it is, and what your hand must do to make it. Writing the letters needs very little of that.

This is the **drawing effect**: items you draw are recalled better than items you write. The sketch does not have to be good. The act of drawing is what does the work, because it makes you work harder on the meaning of the thing and then leaves behind more traces to find it by later.

?? Why does drawing help you remember a word?
- Because drawings are always accurate.
- *It makes you think about its meaning and look, and adds a movement memory.
- Because writing is harmful to memory.
- Because drawing is faster.
>> Drawing forces richer processing and leaves several kinds of memory trace, not just the spelling.

## 2
The **drawing effect** is the finding that drawing a word or idea gives better later memory than writing it out, when time is matched. It acts at the first stage of memory, encoding ([[memory-stages]]).

**Why it should work.** Drawing does three things at once.

- **Meaning.** You must decide what the thing is and which features matter ([[levels-processing]]).
- **Picture.** You build a visual image, a second way back to the item.
- **Movement.** Your hand moves, adding a motor trace.

Several routes to one item mean more ways to retrieve it. Producing the picture yourself also makes it a cousin of the [[generation-effect]]. Many memory tricks use pictures ([[mnemonics-expertise]]); drawing makes your own.

**What it is not.** It is not a style of art, not a replacement for [[spacing-testing]], and not evidence for "visual learners" ([[learning-styles]]): the effect was found across people.

**How to think about it.** Memory is many paths to one place. Writing leaves one path; drawing leaves three or four. It is one of the [[study-methods-that-work]], a way to enrich the first meeting with material; review afterwards still has to be spaced and tested.

?? Does the drawing effect require good drawing skill?
- Yes, only good artists benefit.
- *No, the benefit seems to come from the act of drawing, not the quality of the picture.
- Yes, but only with coloured pens.
- No, but it only works for pictures of animals.
>> The extra processing and movement are what help, and they happen even with rough sketches.

## 3
**Walking through a classic design.** Wammes, Meade and Fernandes (2016) compared each participant with themselves.

1. Take simple nouns such as "pear", "kettle", "anchor".
2. Show each for a fixed time with a cue: "write" or "draw". Time is equal, so drawing cannot win just by taking longer.
3. After a short distractor task, ask for free recall, in any order.
4. Count the words recalled in each condition.

**An illustrative result** (invented to show the arithmetic): 30 words, 15 drawn and 15 written; a participant recalls 9 drawn and 4 written. Drawn: $9 / 15 = 60\%$. Written: $4 / 15 \approx 27\%$. A gap of 33 percentage points, about 2.2 times.

In the real experiments the advantage was consistent across many participants and several versions, including comparisons with listing features, picturing the item and looking at pictures, where drawing still came out ahead.

**What it shows.** For single words, a few seconds of drawing beats writing. **What it does not show.** That drawing a whole chapter beats other methods, that the gain lasts months without review, or that it beats testing yourself.

?? In the design, why is the time for drawing and writing matched?
- To make drawing look worse.
- *So that any drawing advantage cannot come from simply spending longer on the item.
- Because the participants are tired.
- Because the words are long.
>> Equal time removes "more time on task" as an explanation.

## 4
**Size and reliability.** Wammes, Meade and Fernandes (2016) reported a large free-recall benefit, repeated across several experiments in the same paper. Fernandes, Wammes and Meade (2018) reviewed the later work and concluded that the benefit is reliable for words, with early signs of a gain in older adults too. Free recall shows it most clearly.

**Three accounts that can all be true.**

- **Elaboration.** Drawing demands thinking about meaning ([[levels-processing]]).
- **Dual coding.** Verbal and visual traces give two routes to the item (Paivio, 1971); the picture superiority effect (Standing, 1973) fits.
- **Motor trace.** Hand movement adds a trace. Together these are called multimodal encoding.

Comparisons with writing, listing features and imagining left drawing ahead, so no single ingredient explains it.

**Limits.**

- **Complex material.** For science from texts and diagrams, drawing helps when learners are accurate enough or get feedback; a wrong drawing can fix a wrong idea in place. Fiorella and Zhang (2018) reviewed when learning by drawing works and fails, and Ainsworth, Prain and Tytler (2011) made the case for drawing in science teaching.
- **Cost.** Drawing takes longer per item; for long lists, draw only what matters.
- **Test type.** The effect is clearest in free recall, and most tests come within a day or so.

**Measurement note.** Free recall is strict: you cannot guess, so a rise means more was stored and retrievable. One short delay says little about weeks later.

?? Why might drawing fail for complex science diagrams?
- Drawing always lowers memory.
- *If the learner draws something inaccurate, it can fix a wrong idea in memory.
- Complex diagrams cannot be drawn.
- It only works for words.
>> Drawing helps only when what is drawn is correct enough, or when feedback corrects it.

## 5
**What is known.** Drawing beats writing for remembering words (Wammes, Meade and Fernandes, 2016; Fernandes, Wammes and Meade, 2018), in line with long-standing support for pictures and dual coding (Paivio, 1971).

**Open problems.**

- **Duration.** Does drawing still help after weeks, or once you also practise retrieval?
- **Mechanism.** Picture, meaning work or movement? A clean separation has not been achieved.
- **Scaling up.** Do the findings for single words extend to concepts and processes in real classes?
- **Combination.** Drawing from memory, not while looking at the answer, might combine drawing with testing, and is a natural thing to test ([[spacing-testing]]).

**For learners.** Use drawing at the first meeting with a term, process or structure. Keep it quick and from your own head. Check it against the source, because a confident wrong picture is worse than none. Then space and test your review ([[education-learning]], [[memory-consolidation]]).

?? Why is it sensible to check your drawings against the source material?
- Because drawings are always wrong.
- *A wrong drawing can strengthen a wrong idea, and the benefit depends on accuracy for complex material.
- Because teachers require it.
- Because drawings fade quickly.
>> The memory benefit is real, but it also strengthens whatever you drew, including errors.

@@ production-effect
say: Words you say aloud are remembered better than words you only read silently, probably because saying them makes them stand out in memory.
mixup: Reading aloud is not a magic study method. The effect is strongest when only some items are said aloud and others are silent, it is clearest for single words, and it shrinks when everything is read aloud.
real: In 2010 Colin MacLeod and colleagues at the University of Waterloo published a set of experiments in which people studied a mixed list of words, reading some aloud and others silently. On a later memory test, words read aloud were remembered better than words read silently. They named this the production effect, and it has since been found with other ways of producing words, such as whispering, mouthing, typing and writing.

## 1
Imagine a classroom of thirty children reading quietly. Then one child stands up and reads a line aloud. Which line do you remember afterwards? The one you heard, because it stood out from the silence.

Now flip that around: you are the reader. Among a page of words you read silently, a few you say out loud. Your voice, the shape of your mouth and the sound reaching your own ears make those words different from the rest. Different things are easier to remember.

This is the **production effect**: words you produce, by saying them aloud, are remembered better than words you only read. It helps most when it makes the item stand out from its neighbours, so saying one word in a list works better than saying every word.

?? Why would one word said aloud among silent ones be remembered?
- Because the voice is loud.
- *Because producing it makes it stand out from the others and adds a sound and a movement to the memory.
- Because silence harms memory.
- Because the word is longer.
>> Distinctiveness: the aloud words carry extra features that the silent ones lack.

## 2
The **production effect** is the memory benefit of making a response to an item at study, usually saying it aloud, over only reading it silently. MacLeod and colleagues named and mapped it in 2010.

**The usual explanation: distinctiveness.** Saying a word leaves a memory of having said it: the sound of your voice, the feel of your mouth. At test you can ask "did I say this one?", and a yes is evidence that you studied it. Silent words lack that feature. This links to the [[von-restorff-effect]], where an item that stands out is remembered, and to [[levels-processing]]. Saying also adds your own voice ([[hearing-speech-perception]]).

**Where you meet it.** Reading a number aloud, muttering a list, repeating a new name, sounding out a foreign word. It acts at encoding ([[memory-stages]]).

**What it is not.** It is not hearing someone else say the word; the benefit comes from producing it yourself. And if you say everything aloud, nothing stands out, and most of the advantage goes.

**How to think about it.** Anything that makes a study event different from its neighbours, if it can be recreated at test, adds a retrieval route. It is one of the cheap [[study-methods-that-work]]: say the key terms, not the whole page.

?? When is the production effect biggest?
- When every word is said aloud.
- *When some words are said aloud and others are read silently within the same list.
- When no word is said aloud.
- When someone else reads the words to you.
>> The aloud items must stand out against silent ones for distinctiveness to help.

## 3
**The classic design.** In a mixed-list experiment each person is their own comparison.

1. Show 40 words one at a time. A cue such as colour says "read aloud" or "read silently", half each.
2. After a delay, mix the old words with 40 new ones and ask "old or new?" (recognition).
3. Count hits (old called old) and false alarms (new called old).

Hits alone mislead, since someone who says "old" to everything has a perfect hit rate. Signal detection theory ([[thresholds-signal-detection]]) uses $d' = z(\text{hit rate}) - z(\text{false-alarm rate})$.

An illustration with invented numbers: false-alarm rate 0.20; hit rate 0.80 for aloud words and 0.65 for silent ones. Then $z(0.80) = 0.84$, $z(0.65) = 0.39$, $z(0.20) = -0.84$. Aloud: $d' = 0.84 + 0.84 = 1.68$. Silent: $d' = 0.39 + 0.84 = 1.23$. A difference of 0.45, a clear gain in sensitivity.

**What it shows.** Aloud words are easier to tell from new ones in this design. **What it does not show.** That reading a whole page aloud gives the same gain, because the contrast between aloud and silent is part of the cause.

?? Why use d' rather than just the hit rate?
- Because hit rate cannot be calculated.
- *Because hit rate alone rewards someone who says "old" to everything; d' accounts for false alarms too.
- Because d' is easier to explain.
- Because false alarms do not matter.
>> d' separates real memory sensitivity from a general willingness to say yes.

## 4
**Size and designs.** In MacLeod, Gopie, Hourihan, Neary and Ozubko (2010), production improved memory across many experiments. MacLeod and Bodner (2017) review the work since. Fawcett (2013) pooled experiments and found the effect in both mixed-list (within-person) and pure-list (between-group) designs, but larger in mixed lists. In pure lists, where everyone reads aloud and is compared with a silent group, it is smaller and sometimes hard to see.

**Why that matters.** If saying words helped only by deepening processing, pure lists would show the same benefit. They do not, which favours distinctiveness: the "I said this" feature is informative only when some items lack it.

**Competing accounts.**

- **Distinctiveness heuristic.** At test, a "produced" memory counts for an item and its absence counts against.
- **Strength.** Production simply strengthens the trace. This predicts benefit in pure lists too.

**Forms and limits.** Reading aloud works well, and other forms such as mouthing, typing and writing also help, so it is not clear how much hearing your own voice matters. Findings for connected prose are less clear than for word lists, most tests come minutes to days later, and a quiet library does not allow it. The [[generation-effect]] is a cousin: both involve doing something with the item, though production needs no thinking up of the answer.

?? What does a smaller effect in pure lists suggest?
- The effect is imaginary.
- *The benefit depends on aloud items standing out against silent ones, which favours a distinctiveness account.
- Silent reading is better.
- Production harms memory.
>> If everything is distinctive, nothing is; the contrast creates the advantage.

## 5
**What is known.** Production reliably improves memory for single items, especially in mixed lists, across modes of production (MacLeod and colleagues, 2010; Fawcett, 2013; MacLeod and Bodner, 2017).

**Open problems.**

- **What is stored?** Distinctiveness leads, but strength-based and judgement-based accounts compete.
- **Education.** Does it help with definitions, formulas and foreign vocabulary in real classes? Classroom trials are fewer than lab studies.
- **Optimum use.** If it works by contrast, how many items should be produced, and which? Saying aloud only the key or hardest items is a plausible hypothesis.
- **Durability.** Does it last weeks, and does it add to spaced retrieval ([[spacing-testing]])?

**For learners.** Say aloud the items that matter: a definition, a name, a rule. Do not turn the session into a reading performance. Then test yourself later without looking ([[study-methods-that-work]]). A distinctive first meeting followed by spaced retrieval uses the effect where it is strong and leaves the long-term work to the better-supported methods. See [[memory-consolidation]] and [[education-learning]].

?? What kind of experiment shows the production effect most clearly?
- A test where everyone reads everything aloud.
- *A mixed list where some items are aloud and others silent, tested with recognition or recall.
- A test with no memory task.
- A test where a teacher reads the words.
>> Mixed lists keep both kinds of item in the same learner, so distinctiveness is easiest to see.

@@ explanatory-depth-illusion
say: We feel we understand how everyday things work until we try to explain them step by step, and the attempt reveals how little we knew.
mixup: The illusion is not stupidity and not a claim that people know nothing. It is a specific mismatch: for how things work, our feeling of understanding runs ahead of our ability to explain, and the gap shows up most for causal mechanisms, less for facts or recipes.
real: In 2002 Leonid Rozenblit and Frank Keil at Yale published studies in which students rated how well they understood familiar devices such as a zip, a flush toilet and a cylinder lock. They were then asked to write out a step-by-step explanation, and rated their understanding again. The ratings fell, often sharply, and students said they were surprised by how little they knew. They called it the illusion of explanatory depth.

## 1
How does a zip work? Most people feel they know. You use one every day, you can see the teeth, and you could probably fix a stuck one.

Now explain it, properly, to someone who has never seen one. What exactly makes the two rows of teeth lock together as the slider goes up, and come apart when it goes down? Many people stall after a sentence or two. The feeling of knowing was real. The knowing was not.

That is the **illusion of explanatory depth**. We confuse being familiar with a thing, and being able to use it, with understanding how it works. The illusion shows up when you try to explain, and it is one of the most useful things to know about your own mind when you are trying to learn.

?? When does the illusion of explanatory depth usually become visible?
- When you use the object.
- *When you try to explain, step by step, how the object works.
- When you buy a new one.
- When someone else says they understand it.
>> Explaining forces you to supply the missing steps that familiarity lets you skip.

## 2
The **illusion of explanatory depth (IOED)** is the finding that people rate their understanding of how things work above what a test shows, and lower the rating once they try to explain. Rozenblit and Keil (2002) showed it for everyday devices such as zips, flush toilets and cylinder locks.

**Why it happens.**

- **Using is not explaining.** You can ride a bicycle without being able to say how it stays upright.
- **The world holds the knowledge.** You can see the parts, so the knowledge feels like yours; part of it lives in the object and in other people ([[mental-models]]).
- **Levels get confused.** Knowing what a thing does and its main parts feels like knowing how it works.
- **Fluency.** Familiar things feel easy to think about, and ease reads as understanding.

**What it is not.** It is not the [[dunning-kruger]] effect, which is about people with low skill overrating it; everyone shows the illusion outside their own area. It is a kind of [[overconfidence-hindsight|overconfidence]] and depends on [[metacognition]], your sense of how well you know something, which is unreliable here.

**How to think about it.** Treat the feeling of understanding as a guess, not a measurement. The cure is to try the explanation. That is why teaching someone ([[protege-effect]]) and testing yourself ([[spacing-testing]]) expose gaps that rereading hides.

?? Which study habit is most likely to feed the illusion of explanatory depth?
- Explaining an idea out loud with no notes.
- Testing yourself on a topic.
- *Rereading a chapter until it feels familiar.
- Teaching the topic to a friend.
>> Rereading makes material feel fluent and known, without checking whether you can produce the explanation.

## 3
**The classic procedure.**

1. **Train the scale.** Show what 1 and 7 mean, so a "5" means the same to everyone.
2. **Rate.** How well do you understand a zip, a flush toilet, a cylinder lock, on the 7-point scale?
3. **Explain.** Write a detailed step-by-step explanation of one item.
4. **Re-rate.**
5. **Check.** Ask a pointed question, show an expert's explanation, and rate again.

**An illustrative result** (invented): a student rates a zip 6, a toilet 6 and a lock 5, a mean of $17/3 \approx 5.67$. After explaining, the ratings are 3, 4 and 2, a mean of 3.0. The drop is $5.67 - 3.0 = 2.67$ points, about 47% of the first rating.

**The control that matters.** If ratings fell simply because people were asked twice, nothing would be shown. So the researchers also asked about facts (a country's capital), procedures (baking something) and narratives (a film's plot). There the drop was small or absent; it was biggest for how mechanisms work. That pattern is the evidence that the drop is about explanatory depth.

**What it does not show.** How much people truly know, or that explaining is always the best test.

?? Why did the researchers also test facts, procedures and plots?
- To make the experiment longer.
- *To show the rating drop is specific to explaining mechanisms and not just an effect of being asked twice.
- To compare ages.
- To find the hardest item.
>> A drop that appears only for mechanisms points to the explanation, not a generic re-rating effect.

## 4
**Reliability.** The core finding, a rating drop for mechanisms after attempted explanation, has been found with many different items, and Mills and Keil (2004) studied how awareness of the illusion develops in children. The size varies with items and task.

**Accounts.**

- **Levels of analysis.** Alter, Oppenheimer and Zemla (2010) argued that people think abstractly (what it is for) before explaining and concretely (how the parts work) afterwards, and the abstract view feels like depth.
- **Fluency.** Familiar feels easy and easy feels understood (Koriat and Bjork, 2005, on illusions of competence).
- **Distributed knowledge.** Sloman and Fernbach (2017) argue that people lean on other minds and the world.
- **Search.** Fisher, Goddu and Keil (2015) found that searching the internet for explanations makes people feel more knowledgeable in unrelated areas.

**The contested part: politics.** Fernbach, Rogers, Fox and Sloman (2013) found that explaining how a policy works lowered confidence and made attitudes less extreme, while giving reasons did not. It was influential, but later attempts to reproduce the attitude effect had mixed results, so it is a promising and disputed finding. The core IOED result is better supported.

**Where AI meets it.** [[calibration]] asks whether a model's confidence matches how often it is right, a machine counterpart of knowing how well you know. Guo and colleagues (2017) found that modern networks were often overconfident, and Kadavath and colleagues (2022) studied whether language models can tell when they are likely to be right ([[uncertainty]]). The analogy is loose: a model does not hold an inner picture that feels complete and then collapses. The more direct link is for the reader: a fluent chatbot explanation may give a feeling of understanding you cannot back up, a risk to test, not assume.

?? What did Fernbach and colleagues (2013) report, and what is its status?
- Asking for reasons always makes views extreme; settled.
- *Explaining how a policy works lowered confidence and moderated attitudes; later replications have been mixed.
- Explaining policies has no effect; settled.
- The finding was about children.
>> It is an influential and plausible result, but its reproducibility is disputed.

## 5
**What is known.** People overestimate their grasp of mechanisms and explaining shrinks the estimate (Rozenblit and Keil, 2002); Mills and Keil (2004) followed it in children. Sloman and Fernbach (2017) give a book-length account of knowledge as spread across people and tools.

**Open problems.**

- **Generality.** Does it apply to scientific concepts in a course and to professional expertise?
- **Behaviour.** The political attitude result is disputed; lasting change after one explanation attempt is not shown.
- **Cure.** Explaining reveals the gap; whether it improves later understanding is less clear.
- **Search and AI.** Fisher and colleagues (2015) suggest search inflates a sense of knowing; how conversational AI changes this needs real tests.

**For learners.** Replace "does this feel familiar?" with "can I explain it from a blank page?" Close the book, explain the mechanism, check, and mark what you missed. This is [[spacing-testing]] with an explanation as the test, and it restores the accuracy of [[metacognition]]. See [[study-methods-that-work]] and [[education-learning]].

?? What is the best practical response to the illusion for a student?
- Trust the feeling of familiarity.
- *Test yourself by trying to explain from memory, then check what you missed.
- Reread more often.
- Avoid explaining to other people.
>> Explaining from a blank page exposes the gaps that familiarity hides.

@@ generation-effect
say: Information you work out or fill in yourself is remembered better than the same information when you just read it.
mixup: Generating is not the same as struggling for nothing. The benefit appears when you can succeed, or get feedback after failing, and when you are generating items of the kind you will later be tested on. Failing to generate and never finding the answer does not help much.
real: In 1978 Norman Slamecka and Peter Graf published experiments in which people saw word pairs. Some pairs were simply read, such as "rapid, fast". For others, people had to produce the second word from a rule and its first letter, such as a word that means the same as "rapid" and starts with "f". On a later memory test, the words people had generated themselves were remembered better than the words they had read.

## 1
Two students meet a new fact. The first reads: "Rapid means fast." The second reads: "Rapid means f___" and has to fill the blank. For a second they search their head, find "fast", and move on.

A week later, who remembers better? The second student, even though both saw the same word. Working it out, even a little, left a stronger trace than being told.

That is the **generation effect**: information you produce yourself is remembered better than the same information you only read. It is one reason why doing practice questions beats reading the answers, and why a half-finished sentence you complete beats a finished one you skim.

?? In the example, why does the second student remember "fast" better?
- Because the word was longer.
- *Because producing the answer needed a little mental work, and that work strengthens memory.
- Because they read it twice.
- Because the first student was inattentive.
>> The effort of generating the item gives a better trace than receiving it.

## 2
The **generation effect** is the memory advantage for items you produce from your own knowledge, using a cue or a rule, over items you are simply given to read. Slamecka and Graf (1978) named and mapped it.

**Why it should work.** Generating means searching memory, relating the cue to what you know and settling on a response. That is deeper processing of meaning ([[levels-processing]]) and it ties the answer to the cue, giving a way back at test ([[memory-stages]]).

**Where you meet it.** Filling a blank in your notes, trying a problem before the worked solution, predicting what happens next, writing your own flashcard answer before flipping. Drawing ([[drawing-effect]]) and explaining ([[protege-effect]]) also ask you to produce, not receive.

**What it is not.** It is not the testing effect, though they are close: practice testing makes you produce an answer from memory after a delay, and its effect is among the strongest in learning research ([[spacing-testing]]). It is not "pure discovery", where learners get no guidance, which research does not support.

**How to think about it.** Reading is easy and leaves little; producing is harder and leaves more. Generation, testing and spacing form a family among the [[study-methods-that-work]]: all make the learner do the retrieving and producing.

?? Which activity best matches the generation effect?
- Highlighting a textbook paragraph.
- *Trying to answer a question before seeing the solution.
- Listening to a lecture twice.
- Copying notes neatly.
>> Producing an answer yourself is generation; highlighting and copying are passive.

## 3
**The classic design.** Slamecka and Graf (1978) compared two ways of meeting word pairs.

1. **Read.** See "rapid - fast".
2. **Generate.** See "rapid - f___" with a rule ("a synonym") and produce "fast".
3. Same kinds of pairs, same number, same time. Test later with recognition and cued recall.
4. Compare read items with generated items.

Generated items were remembered better, across several kinds of rule (synonyms, opposites, categories and others). The rule was solvable, so nearly every attempt succeeded.

**How big?** A meta-analysis by Bertsch, Pesta, Wiscott and McDaniel (2007) found a reliable benefit of small-to-medium size on average. To see what such a size means, take invented figures: read items average 54 out of 100 with a standard deviation of 17, generated items 61.

$$d = \frac{61 - 54}{17} \approx 0.41$$

Seven points on a 100-point test, about 3.5 items on a 50-item exam: noticeable, not huge, and applying to every item studied this way.

**What it does not show.** That generating always beats being taught, or that struggling without success helps.

?? What does a d of about 0.4 mean in plain terms?
- A huge effect that nobody can miss.
- *A medium-small advantage: about four-tenths of a standard deviation in favour of generated items.
- No effect.
- A 40% improvement in every test.
>> d expresses the gap in standard deviations, here a modest but real gain.

## 4
**Reliability.** It is one of the better-replicated findings in memory research. Bertsch and colleagues (2007) found a reliable benefit varying with design and test; McCurdy, Viechtbauer, Sklenar, Frankenberger and Leynes (2020) reviewed theories and how the constraint on generation changes the effect.

**Accounts.**

- **Elaboration.** Generating needs semantic processing ([[levels-processing]]).
- **Cue-target link.** It builds a strong link between cue and answer.
- **Transfer-appropriate processing.** The benefit is biggest when the test uses the same kind of processing; Jacoby (1978) showed early that solving a problem differs from reading its solution, and de Winstanley and Bjork (2004) showed that the effect depends on the strategies used.

**Boundary conditions.**

- **Success and feedback.** If generation fails and the answer never appears, most of the gain goes. Kornell, Hays and Bjork (2009) showed that unsuccessful attempts can help if the answer is shown afterwards, and Richland, Kornell and Kao (2009) found a similar pretesting effect.
- **Context.** Generated items may be remembered better as items while their source or context is remembered worse.
- **Difficulty.** Too easy adds nothing, too hard finds nothing; Bjork's desirable difficulties are ones you can overcome.
- **Materials.** Most evidence uses words and short facts. For complex skills, unguided generation is less supported than guided practice ([[skill-acquisition]]).

**Where AI meets it.** [[self-supervised]] learning hides part of the data and trains a model to predict it; the best-known language version is the masked model ([[masked-lm]]). It echoes filling in a blank, but loosely: a model does not remember better because it generated an answer, and it has no study phase and test phase. The prediction task is a way to get a learning signal without labels. The shared idea is only that guessing against hidden information is a useful way to learn.

?? What did Kornell, Hays and Bjork (2009) add to the story of generation?
- Failed guesses always harm learning.
- *Unsuccessful attempts can help later learning when the right answer is shown afterwards.
- Only successful generation helps.
- Feedback is unhelpful.
>> Feedback after a failed guess turns the effort into learning.

## 5
**What is known.** Producing beats reading, with a medium-small average effect (Slamecka and Graf, 1978; Bertsch and colleagues, 2007), and it is closely related to the testing effect and to attempting before being shown (Kornell, Hays and Bjork, 2009).

**Open problems.**

- **Which theory?** Elaboration, cue-target association and effort all predict a benefit, and experiments have not produced one winner.
- **Real learning.** Most studies use words and short facts; reach into mathematics, science and writing, and the best timing of feedback, are still being worked out.
- **Cost.** Generating takes longer than reading, so a fair comparison counts memory per minute.
- **Who gains.** Learners need enough prior knowledge to generate anything.

**For learners.** Cover the answer and produce it first. Write your own summary before the textbook's. Attempt the problem before the worked solution, then compare and correct. Repeat after a gap ([[spacing-testing]]). See [[study-methods-that-work]], [[education-learning]] and [[memory-consolidation]].

?? Why does feedback matter for generation?
- It makes the task harder.
- *Without the correct answer, failed generation may leave errors in place and little gain.
- It replaces the need to generate.
- It is only for teachers.
>> Feedback lets a failed attempt still teach the right answer.

@@ hicks-law
say: The more equally likely options you face, the longer it takes to choose, and the time grows with the logarithm of the number of options, though practice and familiar layouts weaken the pattern.
mixup: Hick's law does not say that fewer menu items is always better. It describes simple reactions to equally likely, unfamiliar choices, and it weakens with practice; it is not the same as "choice overload", which is a separate and disputed idea.
real: In 1952 the British psychologist William Hick published an experiment in which people faced an array of lamps and had to press the matching key as fast as they could, with the number of possible lamps varied. Their reaction time rose with the number of choices, and it rose by about the same amount each time the number of choices doubled. The American psychologist Ray Hyman reached a related result in 1953 by changing how likely each choice was.

## 1
A friend hands you a menu with two dishes. You choose in a moment. Another hands you a menu with sixty. You frown, look up and down, and take much longer.

Hick's law puts numbers on that. When you must pick one response from several equally likely ones, your reaction time goes up as the options go up, but not in a straight line. Going from two options to four slows you by a certain amount. Going from four to eight slows you by about the same amount again. Each doubling adds roughly one step.

So the time grows with the number of times you could halve the options, which is what a logarithm counts. That is **Hick's law**. It is true for quick, simple choices in a lab, and it is easy to misuse for design, so the details matter.

?? In Hick's law, what happens to the time if the number of choices doubles?
- It doubles.
- *It increases by a roughly fixed extra amount.
- It stays the same.
- It halves.
>> Time grows with the logarithm, so each doubling adds about the same step.

## 2
**Hick's law** (also the Hick-Hyman law) says that choice reaction time rises in proportion to the information, in bits, carried by the choice ([[information]], [[bits]]). For $n$ equally likely options:

$$T = a + b \log_2 n$$

where $a$ is the time for everything else (seeing, moving) and $b$ is the extra time per bit. Hick's own version used $\log_2(n+1)$, allowing for the chance of not responding.

**Why it should happen.** Choosing among equal options is like narrowing down with yes-or-no questions: eight options need three, sixteen need four. Each added bit costs a roughly fixed slice of time. It is a task for [[cognitive-control]]: hold the options in mind and select one.

**Where you meet it.** A panel of identical-looking buttons, a phone menu, matching keys to lights for the first time.

**What it is not.** It is not a law that bigger menus are always slower, and it does not describe leisurely decisions such as choosing a holiday. It is not "choice overload", the claim that too many options makes people choose nothing, which has mixed evidence of its own.

**How to think about it.** The law is really about uncertainty. If one option is much more likely, the information is smaller, and so is the time. Practice does the same: a once-uncertain choice becomes automatic and the slope flattens ([[skill-acquisition]]).

?? Hick's law is best seen as being about what?
- The number of letters on a menu.
- *The uncertainty in a choice, measured in bits.
- The loudness of the stimulus.
- The size of the buttons.
>> Reaction time follows the information in the choice, not the number of options alone.

## 3
**A prediction by hand.** Suppose, in a simple lab task, $a = 200$ ms and $b = 150$ ms per bit (invented, but typical in order of magnitude).

| Equal options $n$ | $\log_2 n$ | Predicted time |
|---|---|---|
| 1 | 0 | 200 ms |
| 2 | 1 | 350 ms |
| 4 | 2 | 500 ms |
| 8 | 3 | 650 ms |
| 16 | 4 | 800 ms |

Each doubling adds 150 ms. Going from 8 options to 64 adds three bits, $3 \times 150 = 450$ ms. Doubling does not double the time: from 8 options to 16 the prediction goes from 650 ms to 800 ms, not 1,300 ms.

**Unequal chances.** Replace $\log_2 n$ with the entropy $H = -\sum p_i \log_2 p_i$. For four options with probabilities 0.5, 0.25, 0.125 and 0.125:

$$H = 0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 1.75 \text{ bits}$$

against 2 bits for four equal options. Predicted time: $200 + 150 \times 1.75 = 462.5$ ms, against 500 ms. Hyman (1953) varied probabilities and found that reaction time followed the information this way.

**What it does not show.** That reading a menu works the same way.

?? With probabilities 0.5, 0.25, 0.125 and 0.125, why is the predicted time lower than for four equal options?
- The options are easier to see.
- *The choice is less uncertain, carrying 1.75 bits instead of 2.
- There are fewer options.
- The numbers are smaller.
>> A predictable choice carries less information, so the law predicts a faster response.

## 4
**Measurement.** People respond to one of $n$ stimuli with a matching key press; reaction time and errors are recorded while $n$ or the probabilities vary, and the slope $b$ comes from regressing mean reaction time on $\log_2 n$ or on $H$. In simple tasks the slope is of the order of a tenth to a few tenths of a second per bit, depending heavily on the task.

**Where it bends.**

- **Compatible mappings.** Leonard (1959) used vibrations on the fingers with finger responses, a direct match. Reaction time barely rose with the number of choices (see also Fitts and Seeger, 1953, on stimulus-response compatibility).
- **Practice.** Mowbray and Rhoades (1959) showed that after much practice the extra time for more options almost vanished.
- **Not universal.** Teichner and Krebs (1974) argued that a log law holds in some visual conditions and not others.

**Explanations.** The original reading treats the brain as a limited channel carrying bits. Usher, Olami and McClelland (2002) showed that a race between accumulating evidence for each option, with a speed-accuracy trade-off, can give a log-like rise. Schneider and Anderson (2011) proposed it arises from retrieving the right response from memory. Proctor and Schneider (2018) review the history and conclude that it is a good description in many tasks, not a universal law.

**Design cautions.** Menus are read, not reacted to, and familiar items are scanned ([[visual-search]]). A meta-analysis of choice overload by Scheibehenne, Greifeneder and Todd (2010) found an average effect near zero with large differences between studies.

**Where AI meets it.** The time follows $\log_2$ of the number of options, the same bits that measure information ([[information]], [[bits]]); Shannon's information theory inspired Hick and Hyman. The link is the shared mathematics. It does not mean machines choose in this way: a program's time to pick depends on how it is built, not on a human-like channel.

?? Why does the slope shrink when stimulus and response are naturally matched?
- Because bits stop existing.
- *The mapping needs little deliberate selection, so extra options add little extra time.
- Because people become slower.
- Because errors increase.
>> A natural mapping turns choice into direct response, which Leonard (1959) demonstrated.

## 5
**What is known.** In simple, equal-probability tasks, reaction time rises roughly as the logarithm of the number of options (Hick, 1952; Hyman, 1953), with exceptions for compatible mappings (Leonard, 1959) and heavy practice (Mowbray and Rhoades, 1959). Proctor and Schneider (2018) summarise decades of work.

**Open problems.**

- **Mechanism.** Several models give a log law; which is right, and whether it averages other processes, is unsettled.
- **Boundaries.** Which tasks, stimuli and people follow it?
- **Real interfaces.** Familiarity, grouping and search strategy often matter more than the raw count.

**Connection to learning.** Practice changes the law, a small window on skill ([[skill-acquisition]], [[learning-curves]]). A learner meeting new symbols, keys or commands is slow and sensitive to the number of options; after practice choices become automatic. That is one reason to introduce a few items at a time, though Hick's law is a hint, not a prescription. It also connects to [[working-memory]], which holds the options while you choose.

?? What does practice do to the slope of Hick's law?
- Makes it steeper.
- *Makes it shallower, sometimes almost flat.
- Has no effect.
- Reverses it.
>> Mowbray and Rhoades (1959) found that extra options cost almost nothing after much practice.

@@ expressive-writing
say: Expressive writing means writing freely about a stressful experience for fifteen to twenty minutes on a few days, and studies find small average benefits that vary between people and between studies.
mixup: Expressive writing is not therapy and not a proven cure for stress. The first studies in the 1980s reported striking health benefits, but reviews of many later studies find small average effects, with a lot of variation and some risk of short-term upset.
real: In 1986 James Pennebaker and Sandra Beall asked 46 college students to write for fifteen minutes on each of four days. Some wrote about an upsetting experience, either its facts, its feelings or both; a control group wrote about trivial topics. In the following six months the students who wrote about both the facts and the feelings did not show the rise in visits to the student health centre seen in the other groups, although the result was only borderline in statistical terms and many writers felt worse straight after writing.

## 1
Think of a worry you keep turning over. It runs round your head in pieces: a worry here, a picture there, a feeling you cannot name. Now suppose you shut the door and wrote about it for fifteen minutes, privately, not caring about spelling, telling the whole thing as it comes.

For many people, that changes something. The jumble becomes sentences, with a beginning and a middle. It becomes something you have said, rather than something that happens to you.

That is **expressive writing**, developed by the psychologist James Pennebaker. The standard recipe is fifteen to twenty minutes on about three or four days, writing freely about a stressful experience and how you feel about it. It has been tested in hundreds of studies. The honest summary: it helps some people a little on average, not everyone, and not as much as the first reports suggested.

?? What is the standard expressive writing task?
- Writing a polished essay for a teacher.
- *Writing freely and privately about a stressful experience for fifteen to twenty minutes on a few days.
- Writing a list of goals.
- Copying a poem.
>> The method is private, free-flowing writing about an upsetting experience and its feelings, repeated over a few sessions.

## 2
**Expressive writing** (writing disclosure) is a research procedure: people write continuously about a stressful or emotional experience, usually for fifteen to twenty minutes on three to five occasions, told that nobody will mark the writing. Controls write about something neutral, such as their daily schedule. The research asked whether this changes later health, mood or functioning. It links to managing feelings ([[emotion-regulation]]) and coping ([[stress-coping]]).

**Why it might work.**

- **Inhibition.** Pennebaker's early idea: holding back thoughts about an event strains you, and expressing them relieves it.
- **Making a story.** Writing orders a mess into an account that fits into your life ([[self-narrative]], [[autobiographical]]).
- **Facing it.** Repeatedly revisiting a memory in a controlled way may make it hurt less.
- **Naming feelings.** Lieberman and colleagues (2007) found less amygdala response when people named an emotion.

**What it is not.** It is not psychotherapy ([[therapy-basics]]), and it is not a substitute for care. Nothing here is advice about a particular difficulty.

**How to think about it.** Believe the size of the average effect in the reviews, not the headlines from the first studies: real enough to study, small enough not to oversell. For learning, writing about test worries before an exam has been studied; see depth 4.

?? Which statement fits best with current evidence?
- Expressive writing cures stress for everyone.
- *It gives small average benefits that vary between people and studies.
- It does nothing.
- It replaces therapy.
>> Reviews of many studies find small average effects with a lot of variation.

## 3
**The classic experiment.** Pennebaker and Beall (1986):

1. Students were assigned at random to write about the facts of an upsetting experience, its feelings, both, or a trivial topic such as a room.
2. They wrote for fifteen minutes on each of four days, in private.
3. Later outcomes were measured, most famously visits to the student health centre in the following months, from records.

The group that wrote about both facts and feelings showed no rise in illness visits, unlike the others, though the result was borderline and many writers felt worse straight after writing. It set off a large research programme.

**How the claim shrank.** Smyth (1998), an early review of 13 studies, reported an average $d = 0.47$. Frattaroli (2006), a review of 146 studies, reported an average $r = 0.075$. To compare, $d = 2r / \sqrt{1 - r^2} = 0.15 / 0.997 \approx 0.15$. A way to feel the size is the chance that a random writer beats a random control: about 54% for $d = 0.15$ and about 63% for $d = 0.47$, against 50% for no effect.

So the broadest average is a nudge from 50% towards 54%. A tiny average can hide a few people who gain a lot and many who gain nothing.

**What it does not show.** How the change happens, that it works for everyone, or that fewer clinic visits mean better health.

?? Why is "an average r of 0.075" not the same as "it helps everyone a bit"?
- Because r is a probability of success.
- *An average can hide a small number who gain more and many who gain little or nothing.
- Because r is always wrong.
- Because the sample was too big.
>> Average effects do not describe each person; variation is part of the finding.

## 4
**Reviews.** Smyth (1998) found an average benefit of about half a standard deviation. Frattaroli (2006) analysed 146 studies and found around $r = 0.075$, varying with design. Frisina, Borod and Lepore (2004) found modest benefits for physical health measures, but not psychological ones, in clinical groups, and Reinhold, Bürkner and Holling (2018) found no lasting effect of brief self-directed writing on depressive symptoms in healthy adults. Larger, later reviews gave smaller averages, typical of a striking early result that was tested more widely.

**Mechanism: competing positions.**

- **Inhibition** (Pennebaker's original) has not been clearly supported.
- **Cognitive processing.** Pennebaker, Mayne and Francis (1997) found that people whose writing showed more use of insight and cause words had better physical health later, suggesting that building an account matters more than venting.
- **Exposure and labelling** (Lieberman and colleagues, 2007).
- **Working memory.** Klein and Boals (2001) reported better working memory after expressive writing, perhaps from fewer intrusive thoughts.

None has won, and the evidence for mechanism is weaker than for a small average effect.

**Measurement problems.** Outcomes are mostly self-reported and nobody is truly blinded ([[placebo-blinding]]); control writing is not always neutral; publication bias may inflate early results ([[replication-crisis]], [[inference-significance]]); short-term distress after writing makes timing matter.

**The learning link, also contested.** Ramirez and Beilock (2011) reported in *Science* that writing about worries for ten minutes before an exam helped students, especially highly test-anxious ones. Anxiety uses up working memory ([[working-memory]], [[fear-anxiety]]), so unloading worries may free it. It was influential, but a 2021 test in a real college class (Myers, Davis and Chan) found no benefit for anxiety or exam scores, so the finding is contested, and it differs from ordinary writing to learn, such as summarising a chapter.

?? What does the trend from Smyth (1998) to Frattaroli (2006) illustrate?
- Early findings always get bigger.
- *A striking early effect often shrinks when more studies accumulate.
- Reviews are not useful.
- The writing task changed.
>> Larger and later reviews gave a much smaller average, a common pattern when early results are tested more widely.

## 5
**What is known.** Writing freely about stress on a few occasions gives small average benefits on some outcomes (Smyth, 1998; Frattaroli, 2006), after striking first findings (Pennebaker and Beall, 1986). Mechanism is mixed, with language work suggesting that a coherent account matters (Pennebaker, Mayne and Francis, 1997).

**Open problems.**

- **Who benefits?** Predictors have been hard to find.
- **Active ingredient.** Venting, story-making, exposure or naming feelings have not been separated.
- **Safety.** Writing can raise distress for a time; who is made worse off is not settled, and what to say about particular conditions belongs with clinicians.
- **Durability.** Do effects last, or are they mostly self-reported mood?
- **Learning.** The test-anxiety result is contested and needs larger replications across ages and subjects.

**For learners.** If worry gets in the way of work, some kinds of writing may help some people; it is no substitute for [[spacing-testing]] or sleep. Persistent distress is a matter for a doctor or counsellor. See [[metacognition]] and [[education-learning]].

?? What is the main open question about the active ingredient of expressive writing?
- Whether people can write.
- *Which part (venting, story-making, exposure or naming feelings) does the work.
- Whether paper beats screens.
- Whether it takes fifteen minutes.
>> The studies suggest several plausible mechanisms and have not separated them.

@@ physiological-sigh
say: A physiological sigh is a double breath in through the nose followed by a long breath out; in one small trial, five minutes a day of doing it on purpose raised mood a little more than mindfulness did.
mixup: The physiological sigh is not a proven treatment for anxiety or a shortcut to calm. The best evidence is one modest trial against a mindfulness comparison, plus broader but mixed evidence on slow breathing, and this is not medical advice.
real: In 2023 Melis Yilmaz Balban, David Spiegel, Andrew Huberman and colleagues at Stanford published a randomised trial in Cell Reports Medicine. About a hundred adults practised one of three breathing exercises, or mindfulness meditation, for five minutes a day over a month. Mood improved in every group, and most in the group that did "cyclic sighing", the deliberate version of the physiological sigh; that group also lowered its resting breathing rate most.

## 1
Have you ever cried hard, and once it settled taken a shuddering double breath in, with a second small sniff on top, then a long sigh out? Babies do it. So do adults after a fright, and people in their sleep.

That is a **physiological sigh**: two breaths in through the nose, the second shorter and sharper, then a long, slow breath out. Your body does it by itself every few minutes. Research on mouse breathing circuits suggests it helps reopen tiny air sacs in the lungs and may be tied to relief.

Recently people have asked whether doing the pattern on purpose can calm you. One small trial found it lifted mood a little. The question is open, and this is not medical advice.

?? What does a physiological sigh look like?
- One slow breath in and a quick breath out.
- *Two breaths in through the nose, then a long breath out.
- Holding your breath for a minute.
- Breathing only through the mouth.
>> It is a double inhale followed by a long exhale.

## 2
The **physiological sigh** is a breathing reflex: a normal breath in, a second shorter top-up breath, then a long exhale ([[breathing-circulation]]). It happens spontaneously every few minutes, more after stress or crying, and in sleep.

**The body science.** Li and colleagues (2016) in *Nature* found in mice a small group of brainstem cells that produce sighs, controlled by two signalling molecules ([[neural-circuits]]). One proposal is that sighs reopen collapsed air sacs. How far mouse findings carry over to people is uncertain.

**The deliberate version.** In 2023 Balban and colleagues tested "cyclic sighing", the sigh pattern repeated on purpose, against other breathing exercises and mindfulness meditation ([[mindfulness]]), five minutes a day for a month. Mood improved in all groups; the sighing group improved most and had the biggest fall in resting breathing rate.

**What it is not.** It is not a treatment, and nobody should read this as a reason to start, stop or change anything about health care. It is not shown to improve learning. And the comparison, mindfulness, is an active practice, not a neutral baseline.

**How to think about it.** Breathing runs automatically but you can also control it, so it is a handle between body and mind. Slowing breathing is one way people regulate feelings ([[emotion-regulation]], [[stress-coping]]). The sigh is one specific form with interesting biology and one promising trial: a hypothesis worth testing, not a finding to build on.

?? What did the 2023 trial compare cyclic sighing against?
- No treatment.
- *Other breathing exercises and mindfulness meditation.
- A drug.
- Sleep.
>> Mindfulness meditation served as the comparison, so all groups did something active.

## 3
**Walking through the 2023 trial.**

1. **Recruit** about a hundred adults.
2. **Randomise** them to four conditions: cyclic sighing, two other breathing exercises (box breathing, and cyclic hyperventilation with retention) and mindfulness meditation.
3. **Practise** five minutes a day for a month at home, guided by video.
4. **Measure** a short daily mood report, plus resting breathing rate and heart rate.
5. **Compare** groups.

Total practice was $5 \times 28 = 140$ minutes. Mood improved in all groups; sighing improved most and lowered resting breathing rate most.

**What a trial this size can detect.** Groups here ran from about 20 to 33 people. Suppose 27 per group. For a two-group comparison with 27 each, a two-sided 5% test with 80% power detects reliably only $d \approx 0.76$, a large difference; with 100 per group, $d \approx 0.40$ ([[power]]). So a small trial spots big differences and cannot settle small ones: the result is a signal to follow up, not proof of a gap between methods.

**What it does not show.** That the sigh is special (groups were unblinded and mood reports subjective), that it helps people with anxiety disorders, or how long gains last.

?? Why can a trial of about a hundred people in four groups not settle small differences between methods?
- Because breathing cannot be measured.
- *Each group is small, so only fairly large differences can be reliably detected.
- Because volunteers cannot be randomised.
- Because mood is not real.
>> Statistical power depends on group size; small groups detect only large effects.

## 4
**Design and limits.** Balban and colleagues (2023) used random assignment, a daily self-reported affect measure and an objective one (resting breathing rate), with an active comparison. Limits:

- **No blinding.** Expectations can move self-reported mood ([[placebo-effect]]).
- **Volunteers** who sign up for a breathing study may expect benefit.
- **Home practice** relied on self-report.
- **Small differences.** All groups improved, so some change may be time, attention or expectation.
- **Exploratory and short.** The trial was registered after it ran, followed people for only a month and used a non-clinical sample.
- **Origins.** The practice was popularised through public talks and podcasts by one of the trial's authors; that is no reason to doubt the data, but it is a reason to wait for independent replication.

**Wider slow-breathing evidence.** Zaccaro and colleagues (2018) reviewed studies and found links between slow breathing and more relaxation and less anxiety and anger, with changes in heart rate variability, though quality varied. Fincham and colleagues (2023) pooled randomised trials of breathwork and found reductions in stress, with caveats on quality and variety. A sigh differs from slow breathing, so those findings do not automatically carry over.

**Proposed mechanisms, none settled.** Lung mechanics; a long exhale slowing the heart through the vagus; changes in blood carbon dioxide; and attention and expectation. Li and colleagues (2016) found a sigh circuit in mice, but a calming role in people has not been shown.

**Learning.** Anxiety can take up working memory and attention ([[working-memory]], [[fear-anxiety]]; Eysenck, Derakshan, Santos and Calvo, 2007), so it is reasonable to ask whether calming breathing helps people work under pressure. I know of no trial showing a physiological sigh improves learning or exam performance. Nothing here is medical advice.

?? Why is "all groups improved" an important caution about the 2023 trial?
- Because the trial failed.
- *Some of the improvement may come from time, attention or expectation, not from the specific breathing pattern.
- Because mood cannot be measured.
- Because the groups were too large.
>> Without an inactive control, you cannot tell how much of the gain is specific to the exercise.

## 5
**What is known.** Sighing is a distinct reflex with a brainstem circuit in mice (Li and colleagues, 2016). Slow breathing is linked with relaxation in many small studies (Zaccaro and colleagues, 2018; Fincham and colleagues, 2023). One randomised trial found five minutes a day of cyclic sighing for a month raised mood a little more than mindfulness (Balban and colleagues, 2023).

**Open problems.**

- **Replication.** Larger, independent, preregistered trials with attention-matched or inactive controls ([[replication-crisis]]).
- **Mechanism.** Lung mechanics, the heart's response, carbon dioxide, attention or expectation?
- **Who and how long.** Which people gain, and beyond a month? People with breathing or heart conditions differ from volunteers; guidance belongs with clinicians.
- **Mice and people.** Whether the mouse circuit matters for calming in people is unknown.
- **Learning.** "Feels calmer" is not "learns more", and this practice has not been tested for study.

**For learners.** Breathing is a real body-mind link and sighs are a real reflex, but a single trial is a prompt for curiosity, not for changing how you manage stress or health. For learning, the best-supported tools remain [[spacing-testing]], sleep and good [[study-methods-that-work]]. See also [[emotion-regulation]].

?? What is the most useful next step in the research on the physiological sigh?
- More podcasts.
- *Larger, independent, preregistered trials with better controls.
- Banning breathing studies.
- Treating the current result as settled.
>> One modest trial needs replication with stronger designs before firm claims are made.

@@ eliza-effect
say: People read understanding and care into simple computer text, as they did with the 1966 ELIZA program, which only matched patterns, and the same pull applies to chatbots today.
mixup: The ELIZA effect is not people being foolish. It is a natural habit of treating anything that talks as having a mind. A fluent reply is not evidence of understanding, in an old pattern-matching program or in a modern language model.
real: In 1966 Joseph Weizenbaum at MIT published ELIZA, a program that talked in typed text. Its best-known script, DOCTOR, imitated a therapist who reflects what you say back to you. It worked by spotting keywords and filling in templates, and had no grasp of meaning. Weizenbaum was disturbed to find that people, including his own secretary, treated it as if it understood them, and he wrote a book in 1976 warning about it.

## 1
You type: "I am worried about my exams." The reply comes: "How long have you been worried about your exams?" It feels as if someone listened.

Nobody did. The program found the pattern "I am ___", swapped "my" for "your", and dropped your own words into a ready-made question. It would do the same with "I am a teapot".

The first program to do this, ELIZA, was written in the 1960s. Its author was shocked at how readily people confided in it.

That pull, our habit of reading a mind into anything that talks back, is the **ELIZA effect**. It matters more now, because today's chatbots are far more fluent and can sound warm and certain.

?? How did ELIZA produce a reply like "How long have you been worried about your exams?"
- It understood your feelings.
- *It matched a pattern, swapped pronouns and filled in a template.
- It searched the internet.
- It looked up your history.
>> The reply came from a simple rule on the words, with no understanding of meaning.

## 2
The **ELIZA effect** is the tendency to attribute understanding, intention or feeling to a program because its text seems human, even when it follows simple rules. It is named after ELIZA, written by Joseph Weizenbaum and described in 1966.

**Why ELIZA worked.** Weizenbaum imitated a Rogerian therapist, who mostly reflects back what you say, because that needs no knowledge of the world. The user supplies the meaning.

**Why we fall for it.** Humans see minds quickly. We see intentions in moving shapes (Heider and Simmel, 1944) and treat computers as social partners (Nass, Steuer and Tauber, 1994; Reeves and Nass, 1996). Epley, Waytz and Cacioppo (2007) suggested we do so more when something is humanlike, when we want to make sense of it and when we want company. It is [[theory-of-mind]] applied too widely, and today's [[language-model|language models]] are far more fluent than ELIZA.

**What it is not.** It does not prove that modern models understand nothing, or that they understand. It shows that feeling understood is a poor test, since a trivial program can trigger it ([[machine-minds]]). The [[turing-test]] depends on the same pull.

**How to think about it.** Keep two questions apart: "does this feel like it understands me?" is about us; "what is it doing, and how reliable is it?" needs evidence.

?? Why did Weizenbaum choose to imitate a Rogerian therapist?
- Therapists are easy to find.
- *Reflecting your words back needs no real-world knowledge, so a simple program could seem to listen.
- He wanted to treat patients.
- Because it was a rule of MIT.
>> The user fills in the meaning, so a few rules were enough to seem attentive.

## 3
**Tracing ELIZA by hand.** The core method has four steps.

1. **Scan** the input for a keyword, each with a rank. If several appear, take the highest.
2. **Decompose**: match the sentence to a pattern for that keyword, such as "I am (anything)".
3. **Reassemble**: pick a template that uses the captured part: "How long have you been (anything)?" Swap pronouns first: I becomes you, my becomes your.
4. **Fall back** if nothing matches: "Please go on."

| Input | Matching rule | Reply |
|---|---|---|
| I am unhappy about my exams. | I am (X) | How long have you been unhappy about your exams? |
| My mother never listens. | keyword "mother" | Tell me more about your family. |
| It rained. | none | Please go on. |

The third row shows the trick: when the program is lost, it hands the turn back to you, and you supply the sense.

**What this shows.** A few rules and a fallback produced replies that read as caring, so fluent replies cannot prove understanding. It does not show that every fluent reply is as empty: modern models do far more than match templates.

?? Why is the fallback "Please go on" so useful to the program?
- It teaches the user grammar.
- *It keeps the conversation going and leaves the user to fill in the meaning.
- It shows the program is lost.
- It prevents errors in the pattern.
>> A neutral prompt invites more input and lets the user supply understanding.

## 4
A tiny ELIZA, to see how little is needed:

```python
import re, random
SWAP = {"i": "you", "my": "your", "me": "you", "am": "are", "you": "I", "your": "my"}
RULES = [
    (r"i am (.*)",      ["How long have you been {0}?", "Why do you tell me you are {0}?"]),
    (r".*\bmother\b.*", ["Tell me more about your family."]),
    (r"i feel (.*)",    ["Do you often feel {0}?"]),
    (r".*",             ["Please go on.", "I see."]),
]
def reflect(s): return " ".join(SWAP.get(w, w) for w in s.split())
def reply(text):
    text = text.lower().strip(" .!?")
    for pattern, answers in RULES:
        m = re.fullmatch(pattern, text)
        if m:
            return random.choice(answers).format(*[reflect(g) for g in m.groups()])
```

The real ELIZA (in MAD-SLIP on an IBM 7094) added ranked keywords, a memory of earlier statements and more templates, but the principle was the same.

**What the research says.**

- **Still sometimes judged human.** Jones and Bergen (2024) ran an online Turing-test study with several systems. ELIZA was judged human in about a fifth of games, slightly more often than the best GPT-3.5 prompt and more often than several GPT-4 prompts, though far less often than the best GPT-4 prompt (about half) and real people (about two thirds). The authors suggested that ELIZA lacked the chatty, helpful style people expected from an AI, and some judges thought it too poor to be one, so the test partly measures expectations.

**Failure modes in use.**

- **Over-trust** in a confident answer ([[automation-bias]]).
- **Disclosure and attachment.** Private details shared with a system with no duty of care; effects of companion chatbots on wellbeing are still being studied.
- **Sycophancy.** Sharma and colleagues (2023) showed that language models trained on human feedback often agree with a user's stated views, and that people and preference models sometimes prefer agreeable answers.

**Where AI meets it.** The link is direct. ELIZA is the pattern-matching ancestor of chat interfaces ([[rules]]); today's [[language-model]] systems add real fluency and a trained habit of pleasing the user ([[sycophancy]]), so the pull is stronger. But the effect is about people: it does not tell you whether a given model understands ([[sentience]], [[consciousness]], [[other-minds]]).

?? What did Jones and Bergen (2024) suggest about ELIZA's performance in a Turing-test study?
- That ELIZA understood language.
- *That the test partly measures people's expectations, since ELIZA's unhelpful style was sometimes taken as human.
- That ELIZA beat all modern models.
- That the test is unrelated to people.
>> A simple old program was judged human by some people, which tells us about the judges as well as the machine.

## 5
**What is known.** Weizenbaum (1966) built ELIZA from keyword rules and found users attributed understanding to it; he described his alarm in *Computer Power and Human Reason* (1976). Psychology has since shown that people readily treat computers and humanlike machines as social partners (Reeves and Nass, 1996; Epley, Waytz and Cacioppo, 2007).

**Open problems.**

- **Measuring it.** Separating a harmless feeling from a mistaken belief that shapes decisions.
- **Fluent systems.** With modern models the reasons to attribute a mind are stronger and the evidence about the inside weaker; whether the feeling is an error or partial evidence is argued ([[machine-minds]]).
- **Learning.** Bastani and colleagues (2024) studied high school students using a language-model assistant for maths practice. Those with unrestricted access did better in practice but worse on a later exam without it, while a version built to give hints largely avoided the drop. Fluent help can give a feeling of understanding that learning does not back, the trap of the [[explanatory-depth-illusion]].

**For learners.** Treat a chatbot's confident reply as a claim to check, and judge it by what you can do afterwards without it ([[spacing-testing]], [[study-methods-that-work]], [[protege-effect]]).

?? What is the main lesson of the ELIZA effect for judging chatbots?
- Fluent replies prove understanding.
- *The feeling of being understood is a poor test, so judge by evidence about behaviour and reliability.
- Chatbots never help.
- Only old programs cause it.
>> A trivial program triggers the same feeling, so the feeling alone cannot settle the question.
