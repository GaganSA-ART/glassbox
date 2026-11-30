@@ rule-testing
say: A set of rules can clash, leave gaps or combine in ways nobody planned, so it must be tested on purpose before customers meet it.
mixup: Testing each rule on its own is not testing the rule set. Every rule can be correct alone and the rules can still disagree, or miss a case, when they meet the same customer.
real: From 1980 Digital Equipment Corporation used XCON, an expert system written by John McDermott and colleagues, to check and configure orders for its VAX computers. Over the years it grew to thousands of rules, and keeping them consistent as products changed became a serious task of its own, one of the best-known lessons about maintaining large rule systems.

## 1
Imagine a school with these rules on the noticeboard. "Pupils under 12 must go home by 5 pm." "Anyone in the school play may stay until 7 pm." Now a ten-year-old is cast as a tree. Which rule wins? Nobody wrote an answer, and the caretaker is standing at the door.

Then there is the pupil who is 12 and not in the play. Neither rule mentions them at all.

Both problems hide inside rules that each look sensible. The first is a **conflict**: two rules give different answers. The second is a **gap**: no rule gives any answer. A third kind appears when rules interact: following each one separately gives a result nobody wanted.

**Testing a rule system** means hunting for these problems on purpose, before real children, or real customers, arrive at the door.

?? A ten-year-old is cast in the school play. One rule says "under 12s go home at 5" and another says "play members stay until 7". What is this?
- A gap, because no rule applies.
- *A conflict, because two rules give different answers for the same person.
- A typing mistake.
- Nothing, because the later rule always wins.
>> Two rules fire for the same case and disagree, and nothing says which should win.

## 2
**Rule testing** is the practice of checking a set of if-then rules for conflicts, gaps and unintended combinations, using known cases with agreed answers.

Three kinds of fault to look for:

- **Conflict**: two rules fire on the same case and give different outcomes.
- **Gap**: no rule fires, so the system has no answer, or falls to an accidental default.
- **Unintended combination**: rules that are fine alone produce a bad result together, such as two discounts that stack to a price below cost.

**Why it matters.** Banks and insurers change rules often: a new limit, a new regulation, a new product. Each change can break an old promise. Because rules decide real money, the check must happen before the change goes live, and it must be repeatable ([[rule-engines]]).

**What it is not.** It is not the same as testing a learned model. A rule system has no hidden weights. Every decision can in principle be traced to a rule, and the number of cases is often small enough to cover systematically ([[testing]]).

**How to think about it.** Think of the rules as a map of the space of all possible customers. Every customer should sit in exactly one region: not in two, and not in none. Testing is walking the borders. The same idea carries into AI: guardrail rules around a language model are rules too, and they clash and leave gaps in just the same way ([[guardrails]]).

?? Two discount rules are each fine alone, but together can price an item below cost. What kind of fault is this?
- A gap.
- A syntax error.
- *An unintended combination.
- A hardware failure.
>> Each rule is correct on its own; the harm comes only from them firing together.

## 3
**Finding faults by hand.** Three loan rules:

- R1: if age is under 18, reject.
- R2: if income is 30,000 or more, approve.
- R3: if income is under 20,000, refer to a person.

The useful trick is to test the **boundaries**. Pick the values just either side of each limit: ages 17 and 18; incomes 19,999, 20,000, 29,999 and 30,000. That gives 2 × 4 = 8 cases.

| Age | Income | Rules that fire | Verdict |
|---|---|---|---|
| 18 | 19,999 | R3 | refer, fine |
| 18 | 20,000 | none | **gap** |
| 18 | 29,999 | none | **gap** |
| 18 | 30,000 | R2 | approve, fine |
| 17 | 19,999 | R1, R3 | **conflict** (reject or refer?) |
| 17 | 20,000 | R1 | reject, fine |
| 17 | 29,999 | R1 | reject, fine |
| 17 | 30,000 | R1, R2 | **conflict** (reject or approve?) |

Eight cases found two gaps and two conflicts. The gap is the band from 20,000 to 29,999, which nobody covered. The conflicts both come from R1 clashing with R2 and R3: the author forgot to say that the age rule comes first.

**Fixes.** Add a rule for the middle income band, and give every rule a priority, so that R1 beats the others. Then rerun the eight cases and keep them as a permanent test: they now guard the rule set against later changes.

?? In the table, why is age 18 with income 25,000 a fault?
- Two rules say different things.
- *No rule fires, so the system has no answer.
- It is rejected wrongly.
- It is a duplicate case.
>> The incomes from 20,000 to 29,999 fall between R2 and R3, so nothing covers them.

## 4
A systematic checker enumerates cases around every threshold and reports what fires.

```python
from itertools import product

rules = [
    ("R1", lambda c: c["age"] < 18,        "reject"),
    ("R2", lambda c: c["income"] >= 30000, "approve"),
    ("R3", lambda c: c["income"] < 20000,  "refer"),
]
ages    = [17, 18]
incomes = [19999, 20000, 29999, 30000]

for age, income in product(ages, incomes):
    case = {"age": age, "income": income}
    fired = [(name, out) for name, test, out in rules if test(case)]
    outcomes = {out for _, out in fired}
    if not fired:
        print("GAP     ", case)
    elif len(outcomes) > 1:
        print("CONFLICT", case, fired)
```

**Beyond hand-picked cases.**

- **Property-based testing** (the `hypothesis` library in Python) generates thousands of random cases and checks properties such as "every case gets exactly one verdict".
- **Decision tables** list every combination of conditions, so a missing row is visible.
- **Solvers.** SMT solvers can prove that no input exists that triggers two clashing rules, instead of sampling. Amazon uses this idea to analyse cloud access policies automatically.
- **Regression suites.** Every fixed bug becomes a permanent test. Rules change weekly; the suite runs on every change, like any other code ([[ml-tests]]).
- **Shadow runs.** Replay last month's real cases through old and new rules and review every case whose answer changed.

**Debugging habits.** Test boundaries, not typical values. Check rule order and priority explicitly. Log which rule fired for each real decision, so an odd outcome can be traced. Beware default rules ("otherwise approve") that quietly fill gaps.

?? Why test values such as 19,999 and 20,000 rather than a typical income such as 25,000?
- Typical values are harder to compute.
- *Faults cluster at the edges of rules, where one rule stops and another starts.
- Boundaries are always correct.
- Only round numbers can be tested.
>> Gaps and conflicts show up where thresholds meet, so the cases either side of a threshold find the most.

## 5
**Proving instead of sampling.** Backes and colleagues (2018) described how Amazon Web Services checks customer access policies by translating them into logic and asking an SMT solver whether any request could be allowed or denied in an unwanted way. Merigoux, Chataing and Protzenko (2021) built Catala, a programming language designed so that legal text, such as tax rules, can be written close to its source and tested case by case. Both treat rules as objects that can be checked formally, not just run.

**The old warning.** XCON showed that rule systems become hard to maintain as they grow: each new rule interacts with hundreds of others. That experience helped push the field towards tested, modular rules, and later towards learned models that avoid hand-written rules altogether.

**Rules around AI.** Many AI products wrap a model in written rules: topics it must refuse, checks on its output, limits on tool use. Toolkits such as NeMo Guardrails (Rebedea and colleagues, 2023) let developers write such rails in a dedicated language. These rules need the same testing as a lending policy, with one extra difficulty: the inputs are free text, so you cannot list every case. Red-teaming, where one model generates many attack prompts to find failures (Perez and colleagues, 2022), is a way of sampling that space automatically.

Open: how to test rules whose inputs are open-ended language, how to prove properties about rules that call a model, and how to keep large rule sets consistent as laws and products keep changing.

?? What does an SMT solver add to rule testing?
- It writes the rules for you.
- *It can prove that no input exists that triggers two clashing rules, rather than only sampling cases.
- It makes rules run faster.
- It converts rules into a neural network.
>> A solver searches the whole space of inputs logically, so absence of a fault is shown, not just not seen.

@@ explanations-logic
say: A reasoning system can show the exact chain of rules that led to its answer, which a learned model usually cannot.
mixup: A model that gives a reason is not the same as a system whose reason is the real cause. A rule system's explanation is the actual computation; many learned models offer explanations written after the fact, which may not match what really drove the answer.
real: In the 1970s the MYCIN system at Stanford, built by Edward Shortliffe and colleagues, recommended antibiotics for blood infections using several hundred if-then rules. Doctors could type "WHY" to learn why it was asking a question and "HOW" to see the chain of rules behind a conclusion. In a blinded 1979 evaluation by Yu and colleagues, specialists rated its treatment advice acceptable at least as often as that of the Stanford infectious disease faculty it was compared with.

## 1
Imagine asking a friend why they chose that restaurant. One friend says: "You said you wanted vegetarian. This place has a vegetarian menu. It is open late, and it is near your hotel." You can check every step. If you changed your mind about vegetarian, you would see exactly what to change.

Another friend says: "I just had a feeling." Perhaps the feeling is good. You cannot check it, and you cannot tell what would change it.

Some computer systems are like the first friend. They work by rules, and each rule that fired is written down in order. The explanation is not a story added later. It is the actual path to the answer.

**Explaining a conclusion** with logic means showing that chain, step by step.

?? What makes a rule-based explanation different from "I had a feeling"?
- It is shorter.
- *It lists the actual steps and rules that led to the answer, so you can check each one.
- It is always correct.
- It uses simpler words.
>> The explanation is the computation itself, not a story told afterwards.

## 2
A rule-based reasoning system reaches a conclusion by firing rules: if these facts, then that fact ([[chaining]]). If it records which rules fired and which facts they used, it holds a **proof** of its answer, and showing that proof is the explanation.

Two questions it can answer exactly:

- **Why this answer?** Replay the rules from the facts to the conclusion.
- **Why are you asking me that?** When a system asks you for a fact, it can show which rule needs it and what it hopes to conclude.

**Why it matters.** Where a decision affects someone's money, health or rights, they and the regulator may be entitled to a reason. Lenders in many countries must tell a rejected applicant the main reasons. Tax and benefits systems, built from rules, show which clause applied.

**What it is not.** A clear explanation is not proof that the rules are right. A system can explain a wrong decision perfectly: it shows exactly which bad rule fired. The value is that errors become visible and fixable ([[rule-testing]]).

**How to think about it.** Ask what the explanation is made of. In a rule system it is made of the real computation, so it is faithful by construction. In a learned model the explanation is usually built from the outside, by probing the model ([[explain-predictions]], [[interpretability]]). That is useful, but it is an approximation and can mislead. Rules explain easily and learn badly; networks learn well and explain badly. Much current work tries to get both.

?? A rule system rejects a loan, with the correct chain of rules shown. Does that prove the decision was fair?
- Yes, because the reasons are visible.
- *No, it only shows what happened; the rules themselves could still be unfair or wrong.
- Yes, because rules cannot be biased.
- No, because rule systems cannot give reasons.
>> An explanation exposes the rules to inspection; it does not make them right.

## 3
**Tracing a decision by hand.** Facts about an applicant: income verified, debt ratio 0.35, two missed payments in the last year.

Rules:

- R1: if income is verified and debt ratio < 0.40, then **affordable**.
- R2: if missed payments ≤ 2, then **credit_ok**.
- R3: if affordable and credit_ok, then **approve**.
- R4: if missed payments > 2, then **decline**.

**Forward trace** (start with facts, fire what applies):

1. R1 fires: income verified, 0.35 < 0.40, so *affordable*.
2. R2 fires: 2 ≤ 2, so *credit_ok*.
3. R3 fires: affordable and credit_ok, so *approve*.
4. R4 does not fire: 2 is not more than 2.

The explanation is the list: "Approved because (affordable: R1, from verified income and a debt ratio of 0.35) and (credit_ok: R2, from two missed payments, within the limit of two)."

**A counterfactual answer for free.** Change missed payments to 3. R2 no longer fires, R4 fires, and the answer becomes *decline*. So "what would have to change?" has an exact reply: one fewer missed payment.

**Backward trace** (start from the goal). To show *approve*, the system needs *affordable* and *credit_ok*, then finds the rules and facts for each. This is also how a system decides which question to ask you next.

?? In the example, what would make the decision change to "decline"?
- A debt ratio of 0.35.
- *Three missed payments instead of two.
- Verified income.
- Applying on a different day.
>> R4 fires when missed payments are more than two, which blocks R2 and triggers decline.

## 4
An explanation facility records, for each derived fact, the rule that produced it and the facts it came from.

```python
rules = [
    ("R1", ["income_verified", "low_debt"], "affordable"),
    ("R2", ["few_missed"],                  "credit_ok"),
    ("R3", ["affordable", "credit_ok"],     "approve"),
]
facts = {"income_verified": "given", "low_debt": "given", "few_missed": "given"}

why = {f: ("fact", []) for f in facts}          # fact -> (rule, parents)
changed = True
while changed:
    changed = False
    for name, conds, concl in rules:
        if concl not in why and all(c in why for c in conds):
            why[concl] = (name, conds); changed = True

def explain(fact, depth=0):
    rule, parents = why[fact]
    print("  " * depth + f"{fact}  [{rule}]")
    for p in parents:
        explain(p, depth + 1)

explain("approve")
```

The output is an indented proof tree, the same shape that a rules engine or a Prolog system can print.

**Real tools.** Production rule engines (Drools, for example) log the rules fired for each decision. Prolog and Datalog systems can return proof trees. Business teams store this log with every decision as an audit record ([[lineage]]).

**Design points.**

- Store the rule version with each decision, since rules change.
- Translate rule names into plain language for customers, and keep the technical trace for auditors.
- Explanations show what fired, not what was left out. Show the near-misses too, such as a rule that failed by one point.
- If rules are learned from data (rule lists, decision trees), the explanation is as faithful as the rules, but long rule lists stop being readable ([[trees]]).

?? Why store the rule version alongside each logged decision?
- To make the log shorter.
- *Rules change over time, and you need to know which version produced a past decision.
- Rule versions are required for the program to run.
- So customers can edit the rules.
>> An explanation is only meaningful relative to the exact rules that were in force.

## 5
**Explanation after the fact.** For models that cannot show a chain, researchers explain from outside. LIME (Ribeiro, Singh and Guestrin, 2016) fits a simple model around one prediction to approximate the local behaviour of a complex one. Such methods are useful, but they describe an approximation of the model, not the model's own reasoning ([[explain-predictions]]).

**An argument for staying interpretable.** Rudin (2019) argued that for high-stakes decisions we should build models that are interpretable from the start, not explain black boxes afterwards, and that the supposed accuracy cost of doing so is often small on tabular data.

**Do language models explain themselves honestly?** Turpin and colleagues (2023) showed that the step-by-step reasoning a language model writes can be unfaithful: when they planted a biasing hint in the prompt, models changed their answers but wrote explanations that never mentioned the hint. A written reason is not automatically the real reason.

**Rules plus learning.** Neuro-symbolic systems combine learned perception with logical reasoning so that the final step can be explained. Regulators in several places now expect meaningful explanations for automated decisions, and the EU AI Act includes a right to an explanation for people affected by certain high-risk decisions ([[fairness]]).

Open: how to make learned models produce explanations that are guaranteed to match their computation, and how much explanation people actually need, and can use, in practice.

?? What did Turpin and colleagues (2023) show about step-by-step explanations from language models?
- They are always faithful.
- *They can leave out the real influence on the answer, such as a hint planted in the prompt.
- They are always too long.
- They only occur in small models.
>> The models changed their answers because of the hint but explained them with other reasons.

@@ labels
say: Labels are the right answers attached to examples; people make them, and their mistakes and judgement become the model's.
mixup: A label is not the truth. It is someone's decision about an example, made quickly and sometimes wrongly. Two careful people can disagree, and a model trained on their answers learns the disagreement as well as the pattern.
real: Northcutt, Athalye and Mueller (2021) used statistical methods to hunt for wrong labels in the test sets of ten widely used datasets, then had people check what they found. They estimated that, on average, at least about 3.3% of the labels in these test sets were wrong. They also showed that, once corrected, simpler models sometimes ranked above more complex ones, so the errors could change which model looked best.

## 1
Picture a pile of holiday photos and a friend asked to sort them. For each one, they write on the back: "beach", "mountain" or "city". Those words are labels.

Now suppose you want a computer to learn to sort photos. It has no idea what a beach is. All it can do is look at many photos, each with the word on its back, and slowly work out what beach photos have in common.

Everything the computer learns about "beach" comes from your friend's handwriting. If your friend was tired and wrote "mountain" on a rocky beach, the computer learns that rocky beaches are mountains. It cannot know your friend slipped.

**Labels** are those words on the back: the right answers that go with examples. Behind nearly every machine learning system, a person wrote them.

?? A tired person labels a rocky beach photo "mountain". What happens to the computer trained on it?
- It spots the mistake and corrects it.
- *It learns the mistake as if it were true.
- It ignores all beach photos.
- Nothing, because one photo never matters.
>> The computer only sees the label it is given and has no other source of truth.

## 2
A **label** is the answer attached to an example: spam or not spam, the tumour outline on a scan, the correct translation, the star rating a customer gave. Paired with the example's [[features]], labels are what supervised learning learns from ([[learning]]).

**Where labels come from.**

- **People labelling on purpose**: doctors outlining tumours, workers on crowd platforms tagging images.
- **Labels that appear as a side effect**: the "report spam" button, a purchase, a click, a thumbs-up on a chatbot reply.
- **Labels from the data itself**: the next word in a sentence ([[self-supervised]]).
- **Labels written by a model**, then checked by people.

**Why it matters.** A model can be no better than its labels. Labels set what the model is trying to copy, so the choice of label is a design decision: "will this customer repay?" is not the same as "was this customer approved by the old process?", and a model trained on the second inherits the old process's habits ([[data-bias]]).

**What it is not.** A label is not a feature, and it is not the truth. It is a recorded judgement.

**How to think about it.** Every model carries a trace of the people who labelled its data: who they were, what instructions they had, how hurried they were. Learning from examples ([[learning]]) asks "what pattern links features to labels?", and labels decide what counts as the right answer. Later ideas follow from this: noisy labels ([[label-noise]]), the work of labelling at scale ([[annotation]]), and the preference labels that train chatbots ([[preference-data]]).

?? Why is "was this customer approved by the old process?" a risky label for a credit model?
- Approval is not a number.
- *The model would learn to copy the old process, including its mistakes and unfair habits.
- It is too hard to collect.
- It would make the model too accurate.
>> The model copies whatever the label records, whether or not that matches what you really want.

## 3
**Labels can disagree, so measure it.** Two people label 10 emails as spam or not spam.

- Person A says spam for 5, not spam for 5.
- Person B says spam for 4 of A's spam emails and not spam for 1, and agrees on all 5 of A's not-spam emails.

They agree on 4 + 5 = 9 of 10 emails, so raw agreement is 0.9.

But agreement is easy by luck. A says spam half the time; B says spam 40% of the time. If each guessed independently at those rates, they would agree on spam with probability $0.5 \times 0.4 = 0.2$ and on not spam with $0.5 \times 0.6 = 0.3$: **0.5 by chance alone**.

Cohen's kappa removes the luck:

$$\kappa = \frac{p_o - p_e}{1 - p_e} = \frac{0.9 - 0.5}{1 - 0.5} = 0.8$$

A kappa of 1 means perfect agreement and 0 means no better than chance. Here 0.8 is good agreement.

**Combining labellers.** For each example, ask three people and take the majority. If each is right 80% of the time, independently, the majority of three is right with probability $0.8^3 + 3 \times 0.8^2 \times 0.2 = 0.512 + 0.384 = 0.896$. Asking more people costs more, but it beats one tired person.

**Hard cases.** Where labellers split two against one, the example is probably ambiguous, and that is itself worth knowing.

?? Two labellers agree on 90% of examples, but chance alone would give 50%. What is kappa?
- 0.9
- 0.4
- *0.8
- 0.5
>> (0.9 − 0.5) divided by (1 − 0.5) is 0.8.

## 4
**Measuring and improving label quality.**

```python
from sklearn.metrics import cohen_kappa_score
kappa = cohen_kappa_score(labeller_a, labeller_b)

# Find examples where a trained model strongly disagrees with the given label.
# (probs come from cross-validated predictions, so the model hasn't seen its own label)
import numpy as np
given_prob = probs[np.arange(len(y)), y]      # probability the model gives to the label
suspects = np.argsort(given_prob)[:100]       # 100 least-believed labels: send for review
```

The second idea, with careful thresholds, is what the `cleanlab` library implements (confident learning, Northcutt and colleagues).

**Practical habits.**

- **Write a labelling guide** with examples of hard cases. Most disagreement is vague instructions, not careless people.
- **Pilot first.** Label 100 examples with several people, compute agreement, fix the guide, then scale up ([[annotation]]).
- **Keep gold examples.** Hide items with known answers in the queue to spot low-quality work.
- **Combine noisy labellers** with a model of each person's reliability. Dawid and Skene (1979) proposed this for medical records, and it is still widely used on crowd labels.
- **Keep the raw labels** and who made each, not just the final answer, so you can re-aggregate later ([[data-versioning]]).
- **Keep test labels cleaner than training labels**, because the test set is your ruler ([[test-set]]).

**Pipelines.** Labels usually live in a different system from features: a support ticket tool, a labelling platform, a payments database. Pipelines carry them to training and they must be joined carefully, since a label that arrives weeks late can accidentally be attached to the wrong version of the features ([[etl]], [[leakage]]).

?? Why compute agreement between labellers early in a project?
- To pay them less.
- *Low agreement usually means the instructions are unclear, which is cheaper to fix before labelling thousands of examples.
- Agreement proves the labels are true.
- It is required for the model to train.
>> A small pilot reveals ambiguity in the task before it is multiplied across the whole dataset.

## 5
**Cheap labels from the crowd.** Snow and colleagues (2008) showed that combining several non-expert annotators on a crowd platform could match expert quality on several language tasks at a small fraction of the cost, which opened the door to large labelled datasets. ImageNet, with millions of images labelled through crowd work, grew out of the same approach.

**Errors in famous benchmarks.** Northcutt and colleagues (2021) found label errors in test sets that researchers had trusted for years, and showed that rankings of models can change once the errors are fixed. Benchmarks are themselves labelled by people.

**Who does the work?** Labelling is often done by low-paid workers, sometimes on distressing material. TIME reported in 2023 that workers in Kenya, employed through a contractor, were paid less than about two dollars an hour to label harmful text for a chatbot's safety training. The conditions and pay of the people who make labels are a growing ethical and policy question.

**Preference labels.** Training chatbots with human feedback rests on labels of a new kind: which of two answers is better ([[preference-data]], [[rlhf]]). These are more subjective than "cat or dog", and who the labellers are shapes what the model comes to prefer.

**Fewer labels.** Self-supervised learning, labelling with models and learning from a few examples all reduce the need for human labels ([[few-labels]], [[self-supervised]]), but the people who write the final test sets and the guidelines still decide what counts as correct.

Open: how to measure and report who labelled what and under which instructions, how to pay and protect labellers fairly, and how to stop one group's judgements from being treated as the truth.

?? What did Northcutt and colleagues (2021) find about popular benchmark test sets?
- They contain no mistakes.
- *They contain wrong labels, and fixing them can change which model looks best.
- They are too small to use.
- They were labelled by computers only.
>> Even trusted test sets had errors of a few per cent, enough to alter model rankings.

@@ data-bias
say: A model learns whatever patterns its data contains, including unfair ones, and can repeat them at large scale.
mixup: Bias in data is not only prejudiced people putting it there. Gaps in who is included, the choice of what is measured, and old decisions recorded as history can all produce a biased model, even when nobody involved meant any harm.
real: In 2018 Reuters reported that Amazon had built and then dropped an experimental tool for scoring job applicants. It had been trained on about ten years of résumés, most of them from men, and it learned to mark down résumés that included the word "women's", as in a women's chess club. Engineers edited out the specific terms they found, but could not be sure the tool would not find other ways to discriminate, and the project was ended.

## 1
Suppose you learn what a "typical doctor" looks like entirely from a stack of old magazines, and in all of them the doctors are men. Ask you to picture a doctor and you will picture a man. You are not being unkind. Your pictures are just all you have seen.

A computer model learns the same way. It studies a pile of past examples and finds patterns. If the pile left some people out, or recorded decisions that were unfair, the patterns it learns carry the same gaps and unfairness.

And a model can apply those patterns to thousands of people a day, without tiring, and without anyone noticing.

**Data bias** is when the examples a model learns from give an unfair or lopsided picture of the world, and the model learns that picture.

?? A hiring tool is trained on ten years of past hiring decisions. Why might it be unfair?
- Ten years is too short.
- *If past decisions were unfair, the tool learns to repeat them.
- Computers cannot read résumés.
- Past decisions are always fair.
>> The model learns to copy the data, including any unfairness inside it.

## 2
**Data bias** is a systematic gap between what the data shows and what is true or fair, which a model then learns and repeats. It comes in several forms:

- **Sampling bias**: some groups are missing or rare in the data ([[sampling-stats]]). A face-recognition set that is mostly light-skinned men teaches the model little about anyone else.
- **Historical bias**: the data is an accurate record of an unfair world. Past hiring or lending decisions reflect past prejudice.
- **Measurement bias**: the thing recorded stands in poorly for what you care about. Arrests stand in for crime, and healthcare spending stands in for health need.
- **Proxy features**: a feature that carries a protected trait indirectly, such as a postcode that signals race or income ([[features]]).
- **Label bias**: the people who made the labels brought their own judgement ([[labels]]).

**Why it matters.** Hiring tools, credit scoring, face recognition and medical triage all use data from the past to decide about people today. A biased model quietly turns old patterns into new decisions ([[feedback-loops]]).

**What it is not.** Removing a sensitive column such as race does not remove the bias, because other features can stand in for it.

**How to think about it.** A model generalises its data ([[generalisation]]), and "generalises" does not mean "generalises the good parts". The first question for any dataset is: who is in it, who is missing, and what decisions does it record? The ideas that follow are tools for answering it: measuring unfairness ([[fairness]]), documenting datasets ([[model-cards]]), and spotting biased selection ([[selection-bias]]).

?? Removing the "race" column from a lending dataset is not enough to remove racial bias. Why?
- Race is never in data.
- *Other features, such as postcode, can carry the same information.
- The model will ask for it back.
- Race has no effect on lending.
>> A proxy feature leaks the removed information indirectly.

## 3
**Why overall accuracy hides the problem.** A face-matching model is tested on a group that is 90% group A and 10% group B.

| Group | Share of the data | Accuracy |
|---|---|---|
| A | 90% | 98% |
| B | 10% | 68% |

Overall accuracy: $0.9 \times 0.98 + 0.1 \times 0.68 = 0.882 + 0.068 = 0.95$.

The headline says 95%. Group B is wrong for nearly a third of cases. The fix is to **report results per group**, always. The issue is not exotic: the Gender Shades study (Buolamwini and Gebru, 2018) found commercial face-analysis systems made far more errors on darker-skinned women than on lighter-skinned men.

**A proxy by hand.** Suppose a lender's past data says:

| Postcode | Applicants | Approved |
|---|---|---|
| North | 1,000 | 800 (80%) |
| South | 1,000 | 400 (40%) |

Race is not a column. But if the South is mostly one group, and the model has postcode, it will learn "South: lower approval", and apply it. Checking is simple in principle: compare approval rates by group, and ask whether the gap is explained by anything legitimate.

?? Overall accuracy is 95%, but the 10% minority group has 68% accuracy. What should you do?
- Nothing, 95% is high.
- *Report and improve accuracy for each group separately.
- Remove the minority group.
- Report only the overall number.
>> Averages are dominated by the majority group and conceal large errors for a smaller one.

## 4
**Auditing a model by group.**

```python
import pandas as pd
from sklearn.metrics import recall_score, precision_score

df["pred"] = model.predict(X_test)
for g, part in df.groupby("group"):
    print(g, len(part),
          "approval rate", round(part.pred.mean(), 3),
          "recall", round(recall_score(part.y, part.pred), 3),
          "precision", round(precision_score(part.y, part.pred), 3))
```

The `fairlearn` and `aif360` libraries add ready-made group metrics and mitigation methods.

**Different fairness tests, which can conflict.**

| Test | Asks |
|---|---|
| Demographic parity | Are approval rates equal across groups? |
| Equal opportunity | Are qualified people approved at equal rates (equal recall)? |
| Equalised odds | Are both error rates equal across groups? (Hardt, Price and Srebro, 2016) |
| Calibration by group | Does a score of 0.7 mean the same thing for each group? |

Kleinberg, Mullainathan and Raghavan (2016) and Chouldechova (2017) showed that, when groups have different base rates, you generally cannot satisfy calibration and equal error rates at once. Choosing which to prioritise is a values decision, not only a technical one ([[fairness]]).

**Fixes, at different stages.**

- **Data**: collect more from under-represented groups; reweight; fix labels.
- **Training**: add fairness constraints or group-aware weights.
- **After training**: set different thresholds per group, where the law allows it.
- **Documentation**: write down what the data covers and does not, as in datasheets for datasets (Gebru and colleagues, 2018).

**Failure modes.** Fixing the training data but not the labels; auditing on a test set that has the same gaps as the training set; testing only one trait when people belong to several groups at once.

?? Why can't a model always satisfy every fairness definition at the same time?
- Because computers are too slow.
- *When groups have different base rates, some definitions mathematically conflict, so a choice has to be made.
- Because fairness has no definition.
- Because small models cannot be fair.
>> Impossibility results show that calibration and equal error rates cannot both hold in general when base rates differ.

## 5
**Measurement choices matter.** Obermeyer and colleagues (2019) studied a widely used US healthcare algorithm that ranked patients for extra care using their past healthcare costs as a stand-in for need. Black patients had lower costs than equally sick white patients, because less money was spent on them, so the algorithm ranked them as healthier. When the authors changed the target away from cost, the share of Black patients selected for extra help rose sharply.

**Data at internet scale.** Language models learn from web text, which over-represents some languages, regions and views. Bender and colleagues (2021) argued that a huge dataset is not automatically a diverse or fair one, and that documenting it carefully matters ([[data-filtering]]).

**Law and practice.** The EU AI Act asks providers of high-risk systems to examine their training data for possible biases and to take steps to deal with them. Documentation habits such as datasheets for datasets (Gebru and colleagues, 2018) and model cards (Mitchell and colleagues, 2019) spread through industry for the same reason ([[model-cards]]).

**Feedback.** A biased model that decides who is watched, hired or lent to creates the data of tomorrow, which then looks like confirmation of the model ([[feedback-loops]]).

Open: how to measure fairness for models that generate open-ended text or images, how to choose between fairness definitions that cannot all hold, and how to correct for groups that are missing from the data with no way to observe them.

?? What went wrong in the healthcare algorithm studied by Obermeyer and colleagues (2019)?
- It used no data.
- *It used past healthcare cost as a stand-in for health need, and less had been spent on Black patients who were equally sick.
- It was only tested on children.
- It could not read medical records.
>> A convenient label that measured spending rather than sickness carried an unfair pattern into the model.

@@ imbalance
say: When one answer is very rare, as fraud is, a model can look accurate by never predicting it.
mixup: High accuracy does not mean the model finds the rare cases. If 998 of every 1,000 transactions are honest, a model that approves everything scores 99.8% and catches no fraud at all.
real: A widely used public fraud dataset holds 284,807 credit card transactions made by European cardholders over two days in September 2013. Only 492 of them, about 0.17%, are frauds. It was collected by researchers at the Université Libre de Bruxelles with Worldline, and has become a standard test of how methods cope when the interesting class is tiny.

## 1
A security guard watches a shop where, on a typical day, 1,000 people walk in and 2 are thieves. The guard could sit in the corner, never stop anyone, and still be "right" about 998 visitors out of 1,000. That is 99.8% correct, and completely useless.

A computer model learning to spot fraud faces the same temptation. If almost every example it sees is honest, the easiest way to score well is to say "honest" every time. The few frauds are just a handful of voices in a very large crowd.

**Rare events** are cases like fraud, rare diseases or machine failures, where the answer you care about is almost never the answer. They need special care, because the usual score, the share of answers that are right, rewards the lazy guard.

?? A model says "no fraud" for every transaction, and 998 of every 1,000 are honest. What is its accuracy, and is it useful?
- 2%, and it is useful.
- *99.8%, and it is useless because it catches no fraud.
- 50%, and it is useful.
- 99.8%, and it is useful.
>> It is right about every honest transaction and wrong about every fraud, so the score hides total failure.

## 2
**Class imbalance** means one category is far rarer than the other. In fraud, about 1 in 500 transactions; in rare-disease screening, perhaps 1 in 10,000; in factory failures, one hour in a thousand.

**Why it breaks models.**

- **Accuracy misleads**: predicting the common class every time scores very high.
- **Training sees too little**: the loss is dominated by the many easy honest cases, so the model has little reason to work hard on the few frauds ([[loss]]).
- **Tests are shaky**: with 20 frauds in a test set, one more or fewer changes the result a lot.

**Why it matters.** The rare class is usually the one that carries the cost: missed fraud loses money, a missed disease loses a life. A model must be judged on how well it finds the rare cases and how many false alarms it makes along the way ([[precision-recall]]).

**What it is not.** Imbalance is not the same as unfairness, although a rare group in the data can suffer the same neglect ([[data-bias]]). And "rare" does not mean "unimportant": it often means the opposite.

**How to think about it.** Rare-event problems are classification problems ([[classification]]) in which the base rate is tiny, so the right question changes. Not "how often is the model right?", but "of the real frauds, how many did it catch, and of the cases it flagged, how many were real?". Finding the unusual without labels is a related task ([[anomaly]]).

?? Why does a test set with only 20 frauds give shaky results?
- Twenty is above the usual limit.
- *Changing the outcome on one or two cases moves the measured catch rate a lot.
- Frauds cannot be tested.
- Small test sets are always accurate.
>> With so few rare cases, one extra miss changes the catch rate by 5 percentage points.

## 3
**Accuracy against what matters.** A bank has 10,000 transactions, of which 20 are fraud (0.2%) and 9,980 are honest.

**Model A**: says "honest" every time. It gets 9,980 right: accuracy 99.8%. It catches 0 of 20 frauds: recall 0.

**Model B**: flags 50 transactions. Of these, 15 are real frauds and 35 are false alarms.

| | Fraud | Honest |
|---|---|---|
| Flagged | 15 (true positives) | 35 (false positives) |
| Not flagged | 5 (false negatives) | 9,945 (true negatives) |

- Accuracy: $(15 + 9{,}945) / 10{,}000 = 99.6\%$, *lower* than Model A.
- **Recall**: $15 / 20 = 0.75$. Three quarters of the frauds were caught.
- **Precision**: $15 / 50 = 0.30$. Three in ten flags are real.

Model B is far better, and its accuracy is lower. This is why for rare events we look at precision and recall, not accuracy ([[precision-recall]], [[metrics]]).

**Ways to help the model learn.**

- **Weight the rare class** more in the loss: if frauds are 1 in 500, count each fraud 500 times as much.
- **Resample**: show the rare class more often, or the common class less often.
- **Make synthetic rare examples** by blending real ones.
- **Move the decision threshold**: flag anything above a probability of, say, 0.05 instead of 0.5.

?? Model B has lower accuracy than "always honest" but catches 15 of 20 frauds. Which statement is right?
- Model A is better because its accuracy is higher.
- *Model B is more useful, because accuracy ignores the cost of missed frauds.
- They are equally good.
- Neither can be compared.
>> The rare class carries the cost, and only Model B finds any of it.

## 4
```python
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, precision_recall_curve

# Option 1: weight the loss
clf = LogisticRegression(class_weight="balanced", max_iter=1000).fit(X_tr, y_tr)

# Option 2: resample (imbalanced-learn)
from imblearn.over_sampling import SMOTE
X_res, y_res = SMOTE(random_state=0).fit_resample(X_tr, y_tr)   # training data only!

# Judge with precision-recall, not accuracy
p = clf.predict_proba(X_val)[:, 1]
print("average precision:", average_precision_score(y_val, p))
prec, rec, thr = precision_recall_curve(y_val, p)   # pick a threshold from this curve
```

**Choices and trade-offs.**

| Approach | Good for | Watch out for |
|---|---|---|
| Class weights | Simple, no data changes | Probabilities become inflated |
| Random undersampling | Huge data | Throws information away |
| SMOTE (Chawla and colleagues, 2002) | Small data | Can create unrealistic points |
| Threshold moving | Any trained model | Needs a validation set |
| PR-AUC, recall at fixed precision | Evaluation | Values depend on the base rate |

**Probabilities after resampling are wrong.** If you keep only a fraction $\beta$ of the honest cases, the model's probabilities are too high. A correction by Dal Pozzolo and colleagues (2015) converts them back: $p = \dfrac{\beta p_s}{\beta p_s - p_s + 1}$, where $p_s$ is the probability from the model trained on the undersampled data.

**Rules of practice.**

- Split into train and test first. Resample only the training part, or duplicates leak into the test ([[leakage]]).
- Use stratified splits so every fold has some frauds ([[cross-validation]]).
- Choose the threshold from business cost: what does a missed fraud cost, and what does a false alarm cost an analyst's hour?
- Report the base rate next to every metric.

?? Why must resampling be applied only to the training set?
- The test set is too small.
- *Otherwise copies of training examples appear in the test set and flatter the score.
- Resampling is slow on tests.
- Test data cannot be changed by law.
>> Evaluation must reflect real data with the real base rate and no duplicates from training.

## 5
**Which curve to trust.** Saito and Rehmsmeier (2015) showed that the common ROC curve can look excellent on imbalanced data while the precision-recall curve reveals poor performance, because ROC ignores how many false alarms swamp the few true cases when negatives are huge. Davis and Goadrich (2006) described how the two curves relate.

**Does resampling help?** Chawla and colleagues (2002) introduced SMOTE, which creates synthetic rare examples between real ones. More recent work, such as van den Goorbergh and colleagues (2022), found that such corrections often spoil the calibration of risk predictions without improving the ability to rank cases, so they must be used with care ([[calibration]]).

**Loss design.** Focal loss (Lin and colleagues, 2017), introduced for object detection where almost every image region is background, down-weights easy examples so that training focuses on the hard, rare ones.

**Extremely rare events.** Where positives are fewer than any test could measure, such as rare catastrophic failures, models trained on synthetic simulations, anomaly detection and expert rules are combined, and the honest answer is often a wide uncertainty ([[anomaly]]). Language models face the same problem with rare facts and rare languages.

Open: how to evaluate a system on events too rare to see in any dataset, and how to tell whether synthetic examples really resemble the rare reality.

?? Why can ROC curves look good on imbalanced data while performance is poor?
- ROC curves only use rare examples.
- *They ignore how many false alarms accumulate when honest cases vastly outnumber rare ones; precision-recall shows it.
- ROC is always wrong.
- Imbalanced data cannot be plotted.
>> A tiny false-positive rate on millions of honest cases can still be a mountain of false alarms.

@@ leakage
say: Information that would not exist at prediction time slips into training and makes a model look far better than it is.
mixup: Leakage is not a bug in the model. The model works as designed; the data or the test is faulty. It shows up as results that seem too good, and it only appears once the model meets real data.
real: Kapoor and Narayanan (2023) surveyed published studies that used machine learning across 17 research fields and found that data leakage had affected 294 papers. In several fields, they found, fixing the leak made the claimed advantage of complex machine learning over simple methods shrink or disappear. They called leakage one cause of a reproducibility crisis in machine-learning-based science.

## 1
A teacher gives a class a test and, by accident, leaves the answer sheet on a desk. One pupil reads it, then sits the test and scores 100%. Does that pupil know the subject? You cannot tell from the score.

That is **leakage**. When a computer model learns, it may be handed, by accident, information that will not exist in real life when it has to make a prediction. It uses that information, scores brilliantly in testing, and then fails when it faces the real world, where there is no answer sheet.

Examples: a model that predicts whether a customer will leave, but is given a column recording "cancelled their account last week". Or a model that is tested on photos it has already studied.

Leakage is dangerous because the results look wonderful. A great score on a hard problem should make you suspicious first, and happy second.

?? A model to predict hospital readmission uses a column "discharged to hospice". Why is that a leak?
- Hospices are not hospitals.
- *That fact is only known after the outcome is largely decided, and would not be useful as a prediction in time.
- It makes the model too small.
- It is a number, not a word.
>> It is information that arrives too late, or is itself a consequence of the outcome.

## 2
**Leakage** is when information that would not be available at prediction time, or information from the test data, gets into the training process. The model then appears more accurate than it will ever be in use.

**Main kinds.**

- **Target leakage**: a feature contains the answer or a consequence of it, such as "refund issued" in a model predicting fraud ([[features]]).
- **Train-test contamination**: test examples, or near-copies of them, are in the training data, or test information shaped training, as when you normalise using the whole dataset before splitting ([[test-set]]).
- **Time leakage**: the model learns from the future to predict the past, for instance by shuffling time-ordered data.
- **Group leakage**: several rows from one patient or customer land on both sides of the split, so the model recognises the person, not the pattern.

**Why it matters.** Teams ship models on the strength of their test scores. A leak means a decision based on a score that was never real, in medicine, lending or fraud, where the cost is highest.

**What it is not.** It is not overfitting, though both give good scores that fail in use. Overfitting means the model memorised noise from legitimate training data; leakage means the test itself is rigged.

**How to think about it.** Ask one question of every feature and every step: "At the moment the real prediction is made, will I know this?" The same disease appears at internet scale: benchmark questions that leak into web training data make language models look better than they are ([[contamination]]). A [[feature-store]] that serves each feature as it was known at the time is one practical defence.

?? What is the question to ask of every feature to spot target leakage?
- Is it a number?
- *Will I know this at the moment the real prediction has to be made?
- Is it correlated with the answer?
- Is it expensive to compute?
>> A feature that is only known after the outcome is not available for real predictions.

## 3
**Target leakage by hand.** Predicting which loans will default. Six past loans:

| Loan | Days overdue at 90 days | Defaulted |
|---|---|---|
| 1 | 0 | no |
| 2 | 0 | no |
| 3 | 45 | yes |
| 4 | 0 | no |
| 5 | 60 | yes |
| 6 | 30 | yes |

The rule "predict default if days overdue > 0" gets all six right: 100%. But "days overdue at 90 days" is only known 90 days after the loan, when the default is already happening. At the time of the decision, the feature does not exist. In use, the model would have nothing to look at.

**Preprocessing leak.** Four training values 2, 4, 6, 8 and one test value 100. Scaling each value by $(x - \text{mean}) / \text{range}$ using all five numbers gives a mean of 24 and a range of 98. Scaling with the training data alone gives a mean of 5 and a range of 6. In the first case the test value influenced how the training data was scaled: a small leak, which is large when the preprocessing step is more powerful, such as selecting features or fitting a model.

**Rule.** Split first. Learn every statistic, every selection and every encoding from the training part only, and apply it to the rest.

?? Why is "days overdue at 90 days" a leak in a model that decides on loans on day 0?
- It is too large a number.
- *It is only known 90 days later, so it is not available when the decision is made.
- It has missing values.
- It is a category.
>> The feature records the outcome as it unfolds; real predictions are made before then.

## 4
**Build the guard rails into the code.**

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GroupKFold, TimeSeriesSplit, cross_val_score

# Wrong: scaler and selector fitted on everything, then cross-validated
# Right: put every learned step inside the pipeline so each fold refits it
pipe = make_pipeline(StandardScaler(), SelectKBest(k=20), LogisticRegression(max_iter=1000))

# Several rows per patient: keep each patient entirely on one side
cross_val_score(pipe, X, y, cv=GroupKFold(n_splits=5), groups=patient_id)

# Time-ordered data: always train on the past, test on the future
cross_val_score(pipe, X, y, cv=TimeSeriesSplit(n_splits=5))
```

**How practitioners detect leakage.**

- **Too good to be true**: a score far above published or simple baselines ([[baseline]]).
- **One feature dominates** the importance ranking, or a single-feature model is nearly perfect.
- **Look at the data columns' meaning and timestamp**, with the people who run the process, and ask when each is filled in.
- **Check duplicates** between train and test: exact copies and near copies, such as the same image with a different crop.
- **Run an adversarial check**: train a model to tell train rows from test rows. If it can, the splits differ in a way that deserves explanation.
- **Hold back a final test** that is touched once, ideally from a later time period.
- **Compare with live results** after deployment: a large gap between test and live scores is the classic symptom ([[monitoring]]).

**Point-in-time correctness.** For features computed from history, such as "transactions in the last 7 days", compute each training row's value using only data before that row's timestamp. Feature stores automate this ([[feature-store]]).

?? Why put the scaler inside the cross-validation pipeline instead of scaling everything first?
- It makes the code shorter.
- *Each fold then fits the scaler on its own training part only, so test folds do not influence it.
- Scalers cannot be used outside pipelines.
- It makes training faster.
>> Learned preprocessing is a part of the model, and must not see the held-out data.

## 5
**A named problem.** Kaufman, Rosset and Perlich (2011) gave leakage a formal treatment and described cases from data-mining competitions in which the answer was hidden in a feature such as an identifier or a field filled in after the event. Such "leaks" have repeatedly decided competition rankings.

**Science at large.** Kapoor and Narayanan (2023) proposed a taxonomy of eight types of leakage and a checklist for researchers, called model info sheets, so that papers state exactly how data was split and what each feature means. They found that in civil-war prediction, for example, complex models lost their edge over older statistical methods once the leaks were fixed.

**Language models.** When test questions appear in the web text a model trained on, benchmark scores overstate ability. Oren and colleagues (2023) proposed a way to detect this even without access to the training data, by checking whether a model prefers the original order of a benchmark's examples over shuffled versions, which would suggest it has seen the benchmark in that order. Sainz and colleagues (2023) argued that contamination should be measured and reported for each benchmark, which is rarely done ([[contamination]], [[benchmarks]]).

Open: how to guarantee that a benchmark stays clean once it is public, and how to detect leakage automatically in the long, messy pipelines of real organisations.

?? What did Kapoor and Narayanan (2023) find?
- Leakage is very rare in science.
- *Leakage affected hundreds of papers across many fields, and fixing it sometimes removed the claimed advantage of complex models.
- Leakage only affects images.
- Leakage always improves reproducibility.
>> Their survey covered 17 fields and 294 affected papers, showing how widespread the problem was.

@@ etl
say: Data pipelines are automated steps that extract data from its sources, transform it and load it where models can use it, on a schedule.
mixup: A pipeline is not a one-off script that cleans a spreadsheet. It runs again and again without a person watching, so it must cope with late files, bad rows and half-finished runs.
real: Sculley and colleagues at Google (2015) described how, in real machine-learning systems, the code for the model itself is a small part of the whole. Much larger parts are data collection, verification, feature extraction and serving infrastructure, and the connections between them are where hidden costs build up. Their paper on "hidden technical debt" became a standard reference for why data pipelines deserve engineering attention.

## 1
Think of a restaurant kitchen. Food arrives from farms and suppliers in boxes of all shapes. Someone unpacks it, washes it, chops it, and puts it where the chefs can reach it. This happens every morning, before the cooking starts, whether or not anyone is watching.

A **data pipeline** is that morning routine, for data. Data arrives from many places: shop tills, apps, sensors, other companies' files. The pipeline fetches it (**extract**), cleans and reshapes it (**transform**), and puts it in the place where people and models use it (**load**).

Often called **ETL**, from those three words. If the pipeline stops, the chefs, who are the analysts and models, work with yesterday's food or none at all.

?? What are the three steps in ETL?
- Estimate, train, launch.
- *Extract, transform, load.
- Edit, test, learn.
- Encode, tokenise, link.
>> Take data from sources, reshape it, and put it where it is used.

## 2
A **data pipeline** is an automated sequence of steps that moves data from where it is made to where it is used, usually on a schedule.

- **Extract**: read from sources such as databases, files, APIs and event streams ([[databases]], [[apis]]).
- **Transform**: clean, join and reshape: fix types, remove duplicates, compute totals, turn raw events into [[features]].
- **Load**: write the result into a [[warehouse]], a feature store or files for training.

A variant, **ELT**, loads raw data first and transforms it inside the warehouse, which became popular as warehouses grew powerful and cheap.

**Why it matters.** Models are only as current and correct as the data fed to them ([[data-quality]]). Companies that train models run dozens or hundreds of pipelines. When one silently breaks, models degrade, dashboards go wrong and nobody notices for days.

**What it is not.** It is not machine learning, and it is not storage. It is the plumbing between them. It is also not a one-off clean-up: the same steps must run reliably tomorrow and next month.

**How to think about it.** A pipeline is a chain of promises: each step promises a shape of data to the next. Tables and CSV files are what flows through ([[tables]]); a [[scheduling|scheduler]] makes it run in order and on time; a [[feature-store]] is a pipeline's best-known product; versioning records what each run produced ([[data-versioning]]). When pipelines are neglected they become the main source of [[tech-debt]].

?? What does the "transform" step do?
- Moves data between countries.
- *Cleans, joins and reshapes data so it is ready to use.
- Deletes the original data.
- Trains the model.
>> Raw data is rarely usable as it arrives; transformation makes it consistent and useful.

## 3
**A pipeline by hand.** Yesterday's till records arrive as a file.

Extracted rows (`date, shop, amount`):

| Row | Date | Shop | Amount |
|---|---|---|---|
| 1 | 2025-03-01 | A | 20.0 |
| 2 | 2025-03-01 | A | 35.5 |
| 3 | 2025-03-01 | B | 10.0 |
| 4 | 2025-03-01 | B | (blank) |
| 5 | 2025-03-01 | A | 35.5 |

**Transform.** Row 4 has no amount: set it aside as an error. Row 5 is an exact copy of row 2: remove it. Total per shop: A = 20.0 + 35.5 = 55.5; B = 10.0.

**Load.** Write two rows to the sales table:

| Date | Shop | Total |
|---|---|---|
| 2025-03-01 | A | 55.5 |
| 2025-03-01 | B | 10.0 |

**The rule that makes it safe: idempotence.** Run the pipeline twice for the same day and the table should be the same. If the load step *adds* totals, a re-run after a crash would double them (A becomes 111.0). If instead it *replaces* the row for that date and shop, a re-run changes nothing. Pipelines fail often, so you must be able to re-run them without harm.

**Failure count.** If a step fails on 2% of nights, a pipeline of 10 independent steps fails somewhere about $1 - 0.98^{10} \approx 18\%$ of nights. Retries and alerts are not optional.

?? Why should a pipeline's load step replace a day's rows rather than add to them?
- Adding is slower.
- *A re-run after a failure would otherwise double-count the data.
- Replacing uses less storage.
- Databases cannot add.
>> An idempotent load gives the same result however many times the step runs.

## 4
```python
import pandas as pd, sqlite3

def extract(path):
    return pd.read_csv(path, parse_dates=["date"])

def transform(df):
    df = df.dropna(subset=["amount"]).drop_duplicates()
    return df.groupby(["date", "shop"], as_index=False)["amount"].sum()

def load(df, con, day):
    con.execute("CREATE TABLE IF NOT EXISTS sales (date TEXT, shop TEXT, amount REAL)")
    con.execute("DELETE FROM sales WHERE date = ?", (day,))     # idempotent: replace the day
    df.to_sql("sales", con, if_exists="append", index=False)

con = sqlite3.connect("warehouse.db")
load(transform(extract("tills_2025-03-01.csv")), con, "2025-03-01 00:00:00")
```

(The SQLite date is stored as text; in a real warehouse you would use a date type and a transaction around the delete and insert.)

**The tool choices.**

| Need | Common tools |
|---|---|
| Run steps in order, on a schedule | Airflow, Dagster, Prefect ([[scheduling]]) |
| Transform inside a warehouse | dbt, SQL |
| Big data transforms | Spark |
| Continuous event streams | Kafka, Flink |
| Check data quality | Great Expectations, dbt tests |

**Habits of reliable pipelines.**

- **Idempotent and re-runnable** for any past date (backfills).
- **Validate at the edges**: check row counts, null rates, value ranges and schema before loading, and stop the pipeline when checks fail ([[data-quality]]). Breck and colleagues (2019) described such validation at Google.
- **Keep raw data untouched**, and write transformed data separately.
- **Record lineage**: which source and code version made each output ([[lineage]], [[data-versioning]]).
- **Alert on freshness**, not just failure: a pipeline that quietly ran on empty input is the worst kind.
- **Use the same code for training and serving** where possible, to avoid training-serving skew ([[feature-store]]).

**Failure modes.** A source changes a column name; a time zone shifts the date boundary; a late file is missed; a join duplicates rows because the key is not unique.

?? Why alert on data freshness and not only on job failure?
- Fresh data is cheaper.
- *A job can succeed while loading nothing or old data, and nobody would know.
- Failures never occur.
- Freshness slows the job.
>> Success of the job is not the same as correctness or timeliness of the data.

## 5
**Debt in the plumbing.** Sculley and colleagues (2015) listed pipeline-related risks: tangled dependencies where one change shifts many models, unstable data sources, and undeclared consumers who rely on a table nobody knew was used. Polyzotis and colleagues (2018) surveyed data-management challenges across the life cycle of production machine learning, from collection to deployment.

**Validation as a discipline.** Breck and colleagues (2019) described the system used for data validation in Google's TensorFlow Extended: it infers expectations about a dataset's schema and statistics and flags new batches that deviate, catching errors before they reach training. The idea of explicit contracts between data producers and consumers has since spread widely.

**Streaming and real time.** Batch pipelines run nightly; stream pipelines process events as they arrive, so features and alerts are minutes or seconds old. Keeping batch and stream results consistent is a long-standing engineering problem.

**Pipelines for AI assistants.** Feeding documents, emails and events to retrieval systems and agents adds new steps: extracting text from messy files, splitting it into passages, embedding it, and keeping indexes fresh and permissioned ([[ingestion]], [[indexing]]). Documents have access rights that the pipeline must carry forward.

Open: how to test pipelines as thoroughly as code, how to make data producers responsible for the quality of what they publish, and how to keep unstructured data pipelines accurate and secure.

?? What did Breck and colleagues (2019) describe?
- A new model type.
- *A system that checks new data batches against expected schema and statistics before they reach training.
- A way to avoid pipelines.
- A tokenisation method.
>> Automated data validation catches silent errors early.

@@ warehouse
say: A warehouse is a central store of tidy tables for analysis; a lake holds raw files of every kind, and many organisations now blend the two.
mixup: A data lake is not just a bigger warehouse. A warehouse insists on structure before data goes in, so it is easy to query. A lake accepts anything, so it is cheap and flexible, but it can turn into a swamp where nobody knows what anything means.
real: In 2010 Google engineers described Dremel, a system that could run SQL-like queries over enormous tables stored across thousands of machines, quickly enough for analysts to explore interactively instead of waiting for long batch jobs. It became the basis of Google's BigQuery, one of the main cloud warehouses on which companies now train and analyse with their data.

## 1
Picture two storerooms. In the first, everything is on labelled shelves: tins in rows, boxes sorted by size, a list on the door. You can find anything in a minute, but you can only store what fits the shelves.

In the second, you throw everything into a big barn: boxes, loose tools, photographs, old letters. It holds anything and costs little. But finding a particular thing means digging, and nobody remembers what half of it is.

A **data warehouse** is the first storeroom: neat tables that anyone can question. A **data lake** is the barn: raw files, in any format, kept in case they are useful.

Most organisations that use AI keep both, and move data from the barn to the shelves when they know what it is for.

?? Which one stores raw files of any type, without first fitting them into tables?
- A warehouse.
- *A lake.
- A spreadsheet.
- A search engine.
>> A lake keeps data as it arrives and decides on structure later.

## 2
A **data warehouse** is a central database designed for analysis: large, structured tables with a defined schema, queried with [[sql]] by many people at once. It holds clean, agreed-upon data such as sales, customers and transactions, and holds history, so you can ask how things changed.

A **data lake** is cheap file storage for raw data: logs, documents, images, exports. Structure is applied when you read it ("schema on read"), not when you write it.

|  | Warehouse | Lake |
|---|---|---|
| Data | Tables, cleaned | Files of any kind, raw |
| Structure | Imposed on the way in | Applied on the way out |
| Strength | Fast, trusted answers | Cheap, flexible, any format |
| Risk | Rigid, slower to add new sources | Becomes a swamp |

**Lakehouse** designs add table features to lake storage so that one copy of the data serves both purposes.

**Why it matters.** Models and dashboards need a shared source of truth. Without one, each team builds its own extract, numbers disagree, and nobody trusts any of them. Most business AI is trained on data that lives in a warehouse or lake in the [[cloud]].

**What it is not.** It is not the operational [[databases]] that run an app moment by moment. Those are built to handle many small updates quickly; a warehouse is built to scan huge amounts of history.

**How to think about it.** [[etl|Pipelines]] fill the warehouse; [[sql]] asks it questions; a [[catalog|data catalogue]] describes what is in it; a [[feature-store]] and training jobs draw from it. Warehouses now also embed AI, so people can ask questions in plain language and get SQL back.

?? Why not simply run analysis on the app's live database?
- Live databases cannot be read.
- *Heavy scans of history would slow down the app, and its tables are built for small fast updates, not analysis.
- Warehouses are always cheaper.
- Apps have no data.
>> A warehouse separates the heavy analytical work from the live service.

## 3
**Questions answered by hand.** A warehouse often arranges data as a **star**: one big table of events (the *fact* table) with small descriptive tables around it (the *dimension* tables).

Fact table `sales`:

| sale_id | shop_id | amount |
|---|---|---|
| 1 | 10 | 20 |
| 2 | 10 | 35 |
| 3 | 20 | 10 |
| 4 | 30 | 50 |

Dimension table `shops`:

| shop_id | region |
|---|---|
| 10 | North |
| 20 | South |
| 30 | North |

**Question**: total sales by region. Join `sales` to `shops` on `shop_id`, then add up per region.

- North: shops 10 and 30: 20 + 35 + 50 = 105
- South: shop 20: 10

In SQL:

```sql
SELECT s.region, SUM(f.amount) AS total
FROM sales f JOIN shops s ON f.shop_id = s.shop_id
GROUP BY s.region;
```

**Why store by column.** A warehouse reads only the columns a query needs. Summing `amount` over a billion rows reads one column, not all of them. Stored by column, similar values sit together and compress well.

**Lake side.** The same sales might sit as a folder of files: `sales/2025/03/01/part-0001.parquet`. The folder path is a crude index: a query for March only opens March's files.

?? To find total sales by region, what does the join do?
- Deletes shops.
- *Attaches each sale's region by matching shop_id, so sales can be grouped by region.
- Sorts the table alphabetically.
- Copies the table.
>> The fact table has shop numbers; the dimension table says which region each shop belongs to.

## 4
```python
import duckdb
# DuckDB queries Parquet files in place, like a small lakehouse on a laptop
con = duckdb.connect()
df = con.sql("""
    SELECT region, SUM(amount) AS total
    FROM 'sales/2025/03/*.parquet' f
    JOIN 'shops.parquet' s USING (shop_id)
    GROUP BY region
""").df()
```

**What makes warehouses fast and cheap enough.**

- **Columnar storage** (Parquet, ORC): read only needed columns; strong compression.
- **Partitioning and clustering**: split by date or key so queries skip irrelevant files.
- **Separate storage and compute**: store once, spin up as many query engines as you need. Snowflake, BigQuery and Databricks all work this way.
- **Open table formats**: Apache Iceberg, Delta Lake and Apache Hudi add transactions, schema change and "time travel" (query the table as it was last week) to files in a lake. Armbrust and colleagues (2021) argued for this "lakehouse" design.

**Costs.** Some warehouses charge by data scanned or compute time, so `SELECT *` on a huge table is a mistake. Partition filters and selecting only needed columns reduce bills.

**Practices.**

- Name and document tables; register them in a [[catalog]].
- Keep raw, cleaned and curated layers separate, so mistakes can be traced back.
- Control access by column and row: personal data should not be open to everyone ([[residency]]).
- Test data quality on arrival ([[data-quality]]).

**Failure modes.** The swamp (no one knows what a table means); two teams computing "revenue" differently; stale tables; runaway query bills.

?? Why do columnar formats such as Parquet suit analytics?
- They store data as images.
- *A query reads only the columns it needs, and similar values compress well together.
- They are editable in a spreadsheet.
- They prevent all duplicates.
>> Analytical queries touch a few columns across many rows, which column storage serves best.

## 5
**From warehouse to lakehouse.** Inmon described the data warehouse in the late 1980s and early 1990s as an integrated, historical store for decision-making. Melnik and colleagues (2010) described Dremel, which combined columnar storage with a tree of servers to answer queries on huge tables interactively. Armbrust and colleagues (2021) proposed the lakehouse as a unification: open file formats on cheap storage with warehouse-quality management on top, which removes the need to copy data between lake and warehouse.

**Meshes and products.** Dehghani proposed "data mesh", in which each business area owns its data as a product, in reaction to central teams becoming bottlenecks. It is an organisational idea as much as a technical one.

**Plain-language questions.** Text-to-SQL, where a model turns a question into a query, has been measured on benchmarks such as Spider (Yu and colleagues, 2018) and BIRD (Li and colleagues, 2023), the latter built on larger and messier databases with value-matching problems closer to real life. Models do much better on tidy benchmark schemas than on real warehouses with hundreds of badly named tables, so the metadata in a catalogue matters more than before ([[catalog]]).

**Data for AI.** Warehouses increasingly store embeddings and documents beside tables, and serve them to retrieval and agents.

Open: how to give AI assistants safe, accurate access to company data without exposing what each person should not see, and how to keep meaning consistent across thousands of tables.

?? What did the lakehouse idea propose?
- Replacing SQL.
- *Open formats on cheap lake storage with warehouse-style management, so one copy of the data serves both uses.
- Deleting old data.
- Using only spreadsheets.
>> It avoids copying data between a lake and a warehouse by giving the lake the features of a warehouse.

@@ feature-store
say: A feature store is one shared place that computes each feature once and serves the same value for training and for live predictions.
mixup: A feature store is not just a database of feature values. Its main job is consistency in time: giving training the value a feature had when each past event happened, and giving live predictions the same calculation, fresh.
real: In 2017 Uber described Michelangelo, its internal machine-learning platform, which included a shared store of features so that teams could reuse features instead of rebuilding them, and so that the same feature definition served training and live predictions. Open-source feature stores followed, notably Feast, released by the Indonesian company Gojek together with Google Cloud.

## 1
A restaurant chain has a famous soup. If every kitchen follows its own idea of the recipe, the soup tastes different in every town, and a customer who learns what to expect in one town is surprised in the next.

Now think of a model that decides whether a card payment is fraud. It learns from a number such as "how many payments did this card make in the last hour?". The training team works that number out from old records using one method. The live system works it out from the payment stream using another. The two numbers drift apart. The model that looked clever in training is quietly confused in real life.

A **feature store** is the single recipe book. Each number the model uses is defined once, computed one way, and served the same way to training and to the live system.

?? What problem does a feature store solve?
- Making models smaller.
- *Training and live predictions calculating the same input in different ways.
- Storing model weights.
- Translating text.
>> One definition of each feature, served to both, keeps the model's inputs consistent.

## 2
A **feature store** is a system that stores and serves features, the inputs to a model ([[features]]), with two faces:

- an **offline store**: large history, used to build training sets;
- an **online store**: the latest value of each feature, ready in milliseconds for live predictions.

A pipeline ([[etl]]) computes each feature once and writes it to both. A registry records what each feature means, who owns it and how it is calculated.

**Why it matters.**

- **Consistency.** The training and serving values match, which avoids the quiet failure called [[train-serve-skew]].
- **Correct history.** To train on a past event, you need each feature as it was *at that time*, not as it is now. A feature store keeps timestamps so that the training set never sees the future ([[leakage]]).
- **Reuse.** Teams share features such as "average spend over 30 days", instead of each rebuilding them.
- **Speed.** Live scoring cannot scan a warehouse; it needs a fast lookup.

**What it is not.** It is not a [[warehouse]], which holds raw and cleaned data for analysis, and not a model registry. It is the layer between the data and the model that serves ready-made inputs.

**How to think about it.** Imagine every feature has a clock. The store answers "what was this feature for this customer at 13:00 yesterday?" for training, and "what is it now?" for serving, and promises that both answers use the same logic. That consistency over time is its whole value.

?? What are the two faces of a feature store?
- Fast and slow models.
- *An offline store for history and training, and an online store for live lookups.
- A text store and an image store.
- A public one and a private one.
>> Training needs large history; live predictions need the latest values in milliseconds.

## 3
**Point-in-time correctness by hand.** A customer's feature "payments in the last 24 hours" is recomputed through the day:

| Time | Value of the feature |
|---|---|
| 09:00 | 2 |
| 12:00 | 3 |
| 15:00 | 7 |

A payment was later confirmed as fraud, and happened at **13:00**. For training, what value should the model see for that payment?

- At 13:00 the most recent value known was the one from **12:00**: 3. That is what a live system would have had.
- The latest value, 7, was only known at 15:00. Using it lets the model peek at the burst of payments that followed the fraud. That is leakage, and it makes the model look better in training than it can be in life.

This lookup, "the latest value at or before the event time", is called a **point-in-time join** (or an as-of join).

**Why it matters in numbers.** Suppose in training the feature value 7 is strongly linked to fraud because it was recorded after the fraud. The model learns "7 or more means fraud". In production, the feature at decision time is 3, so the model sees nothing unusual and misses the case.

**Training-serving skew.** If training counted "24 hours" as calendar day boundaries (since midnight) and serving used a sliding 24-hour window, the same payment would give different values, even with perfect data. Defining the feature once avoids this.

?? A fraud happened at 13:00. Feature snapshots are 3 at 12:00 and 7 at 15:00. Which value belongs in the training row?
- 7, the latest.
- *3, the last value known at or before 13:00.
- 10, the sum.
- Either, they are the same.
>> Training must use what would have been known at the time of the event.

## 4
Using Feast, an open-source feature store:

```python
from feast import FeatureStore

store = FeatureStore(repo_path=".")

# Offline: point-in-time-correct training data
training_df = store.get_historical_features(
    entity_df=events_df,                    # columns: card_id, event_timestamp, label
    features=["card_stats:payments_24h", "card_stats:avg_amount_30d"],
).to_df()

# Online: the latest values, for one live request
feats = store.get_online_features(
    features=["card_stats:payments_24h", "card_stats:avg_amount_30d"],
    entity_rows=[{"card_id": 1234}],
).to_dict()
```

**Architecture in practice.**

- **Offline store**: a warehouse or Parquet files (BigQuery, Snowflake, S3).
- **Online store**: a low-latency key-value store such as Redis or DynamoDB, with lookups in a few milliseconds.
- **Materialisation**: a scheduled job copies recent values from offline to online ([[scheduling]]).
- **Streaming features**: values such as "payments in the last 5 minutes" are updated from an event stream.
- **TTL**: each feature value has a time-to-live, after which it is treated as missing, so stale values are not served as fresh.

**Do you need one?** For one model and one team, no: a single well-tested pipeline is enough. The case grows with the number of models sharing features, the strictness of latency, and the cost of skew. Teams without a feature store often reach for a shared library or a shared SQL definition used by both paths.

**Failure modes.** Online and offline logic that drift apart anyway; features with unclear owners; stale online values after a pipeline failure; slow joins on big historical tables; forgetting that a feature may be unavailable at serving time (missing values need the same handling in both paths).

**Checks.** Compare, for sampled live requests, the online feature values with a recomputed offline value. Monitor feature freshness and distribution ([[monitoring]]). Breck and colleagues (2017) listed such feature checks in their "ML test score" rubric for production readiness ([[ml-tests]]).

?? What does a time-to-live (TTL) on a feature value protect against?
- Training too long.
- *Serving a stale value as if it were fresh.
- Storing too many features.
- Translating values.
>> After the TTL the value is treated as missing, so old data is not silently used.

## 5
**Why the problem exists.** Sculley and colleagues (2015) described hidden technical debt in machine-learning systems, including pipelines whose training-time and serving-time logic diverge. Large technology companies built internal feature platforms during the 2010s, and Uber's Michelangelo (2017) and open-source Feast helped spread the pattern.

**Beyond tables.** Feature stores are being extended to embeddings, to data from events arriving in real time, and to the context needed by AI assistants and agents: recent user actions, retrieved documents, and the permissions that apply. In this view, a feature store becomes a context store that serves whatever the model needs to know at the moment of a request.

**Merging into platforms.** Major warehouse and data platforms now offer feature-store functions of their own, so feature stores may turn out to be a capability of the data platform rather than a separate product. Teams still debate whether one shared layer is worth the added system.

**Streaming consistency.** Keeping a feature computed in batch and the same feature computed from a live stream identical is hard, and approaches that define the feature once and compile it for both paths remain an area of engineering work.

Open: how to give models fresh, permission-aware context at low latency, how to test that a feature means the same thing in training and in use, and whether the separate feature-store product survives as platforms absorb it.

?? Why might a feature store become "a context store" for AI assistants?
- Because assistants cannot read tables.
- *Assistants also need fresh, permission-aware information at the moment of a request, which is the same kind of serving problem.
- Because feature stores are cheaper than prompts.
- Because it stores model weights.
>> The core job, serving the right information at the right time, extends from features to context.

@@ data-versioning
say: Data versioning records exactly which data trained which model, so results can be traced, compared and repeated.
mixup: Versioning data is not the same as backing it up. A backup keeps one copy safe. Versioning keeps every state you have used, named and linked to the model it produced, so you can say which was which.
real: In December 2023 a Stanford researcher reported finding links to suspected illegal images of child abuse in LAION-5B, a public dataset of image links and captions used to train image models such as Stable Diffusion. LAION withdrew the dataset, and in August 2024 released a cleaned version, Re-LAION-5B. Anyone who had trained on the earlier release needed to know exactly which version they had used, which is the problem data versioning exists to solve.

## 1
Imagine a baker whose bread was loved last month and is disliked this month. Same oven, same hands. What changed? If the baker keeps no record of the flour, the water and the recipe used on each day, there is no way to find out.

A model is the same. Train it on Monday's data and it works well. Retrain it on Friday's, and it behaves differently. If you have not kept Monday's data, or even a note of what it was, you cannot learn why.

**Data versioning** is the baker's record book. It keeps each version of a dataset, gives it a name or a number, and links it to the model trained on it. Then "which data was this?" always has an answer.

?? Why is it hard to explain a model's change in behaviour without data versioning?
- Models do not use data.
- *You cannot tell which data the old and new versions were trained on, so you cannot compare them.
- Models never change.
- Versioning makes models smaller.
>> Without a record of the exact data, the cause of a change cannot be pinned down.

## 2
**Data versioning** means storing and labelling each state of a dataset, so any past version can be recovered and every model can be traced to the data it used.

**Why it matters.**

- **Reproducibility**: rerun an old experiment and get the same result.
- **Debugging**: when a model gets worse, compare the data it was trained on before and after.
- **Audit and law**: regulated teams must show what data trained a model that decides about people ([[lineage]]).
- **Removal**: if some data must be withdrawn, such as illegal content or personal data someone asked you to delete, you can find every model that used it.
- **Safe experiments**: try a cleaning idea without destroying the original.

**What it is not.** It is not [[git|Git]] for code, though it borrows the idea: commits, branches and history. Data is usually too big for Git, so versioning tools store the data elsewhere and keep a small record of it in Git. It is also not a backup, and not a model registry, although the two are linked ([[model-registry]]).

**How to think about it.** Every training run is a function of three things: code, settings and data. Git covers the first, config files cover the second, and data versioning covers the third. Each run of a data pipeline ([[etl]]) produces a new version; the registry then records "model 7 was trained on data version 12". When laws such as those on AI ask for the provenance of training data, this record is what answers.

?? A model must be retrained after some training data is found to be unlawful. What does versioning let you do?
- Delete the model.
- *Find which models used that data version, and retrain on a cleaned version.
- Hide the problem.
- Skip testing.
>> A record linking models to data versions shows exactly which ones are affected.

## 3
**A fingerprint for data.** Give each version of a dataset a fingerprint made by a hash function: any change to the content, however small, changes it completely.

Three tiny files, with the first eight characters of their SHA-256 hash:

| File | Content | Hash (start) |
|---|---|---|
| `a.csv` | header `id,amount`, then rows 1,10 and 2,25 and 3,40 | f9dd22d6 |
| `b.csv` | the same plus a fourth row (id 4, amount 15) | 05757fbf |
| `c.csv` | like `a.csv`, but the last amount is 45, not 40 | c5fc97bb |

A one-character change, 40 to 45, gives a completely different fingerprint. So the hash tells you the data differs, and it also tells you that two files with the same hash are identical.

**A manifest** lists all files in a dataset version with their hashes. Hash the manifest and you have one fingerprint for the whole dataset.

**A model record** then says: "fraud model 7 was trained on dataset manifest `9ac4...`, with code at commit `e51f...` and these settings".

**Storage trick.** Do not copy a 100 GB dataset for each small change. Store each unique file or chunk once, keyed by its hash, and let each version be a list of pointers. Version 2 that changes 1% of the files costs about 1% more space.

?? Why does a hash change completely when one amount in a file changes from 40 to 45?
- Because hashes are random.
- *A hash function is designed so that any change in the input produces a completely different output.
- Because the file got larger.
- Because 45 is bigger than 40.
>> This is what makes a hash a reliable fingerprint of exact content.

## 4
**Hashing and recording by hand, then with tools.**

```python
import hashlib, json, pathlib

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

files = sorted(pathlib.Path("data/train").glob("*.csv"))
manifest = {str(p): sha256(p) for p in files}
version = hashlib.sha256(json.dumps(manifest, sort_keys=True).encode()).hexdigest()[:12]
print("dataset version:", version)       # log this with the model run
```

**Tools.**

| Tool | How it works |
|---|---|
| DVC | Keeps small pointer files in Git; data sits in cloud storage |
| lakeFS | Git-like branches and commits over an object store |
| Delta Lake, Iceberg | Table snapshots with "time travel" queries, such as `VERSION AS OF 12` in Delta |
| MLflow, Weights & Biases | Log a dataset version with each run |
| Hugging Face Hub | Dataset repositories with revisions |

**Habits.**

- **Never edit in place.** Write a new version, and keep raw data untouched.
- **Log the version on every training run**, with the code commit and the settings.
- **Pin versions** in training code, instead of "latest".
- **Record the data's origin and licence**, not just its content hash.
- **Version labels too**, not only features, since relabelling changes the data ([[labels]]).
- **Keep test sets frozen** so scores are comparable over time ([[test-set]]).

**Failure modes.** Versioning only the files and not the query or code that created them; a "latest" pointer that moves under a running experiment; versions that cannot be deleted when a legal request requires it, so plan how a withdrawn record can be removed and the models retrained.

?? Why "pin" a dataset version in training code rather than use "latest"?
- Latest is slower.
- *"Latest" can change between runs, so results can no longer be compared or reproduced.
- Pinning makes data smaller.
- Latest is not allowed.
>> A fixed reference ensures that the same code gives the same result.

## 5
**Provenance at scale.** Gebru and colleagues (2018) proposed datasheets for datasets, short documents recording how a dataset was made, what it contains, and how it should and should not be used. Longpre and colleagues (2023) audited about 1,800 text datasets in the Data Provenance Initiative and found that licence and source information was often missing or wrong in the popular collections that package them, which makes lawful and ethical use hard to check.

**Law.** The EU AI Act asks providers of general-purpose models to publish a summary of the content used to train them, and requires documentation of training data for high-risk systems. Copyright disputes over training data add more pressure to know exactly what went in.

**Cases like LAION.** The 2023 discovery in LAION-5B showed that public datasets can contain harmful material that persists in the models trained on them. Versioning lets a team identify affected models; it does not by itself remove what a model has already learned.

**Machine unlearning.** Research on removing the influence of specific data from a trained model, without retraining from scratch, is active, but exact methods remain expensive and approximate ones are hard to verify ([[memorisation]]).

Open: how to track provenance for web-scale data where the sources are billions of links that change; how to prove a model did not use some data; and how to make versioning practical for datasets of petabytes.

?? What did the LAION-5B case illustrate?
- That versioning removes harmful content from models.
- *That a dataset release can contain harmful material, and teams need records of which version they used to find affected models.
- That datasets never change.
- That Git is enough for any data.
>> Knowing the exact data version is the first step to responding when a problem is found.

@@ regression
say: Regression is learning to predict a quantity, such as a price or a temperature, by finding how it changes with other things.
mixup: "Regression" does not mean going backwards, and it does not only mean drawing a straight line. It means predicting a number. The straight line is the simplest case; trees and neural networks do regression too. (Logistic regression, despite the name, predicts categories.)
real: In 1886 Francis Galton published measurements of the heights of nearly a thousand adult children and their parents. He noticed that very tall parents tended to have children who were tall, but on average less tall than the parents, and that very short parents had children who were short, but taller on average. He called this "regression towards mediocrity", and the name, and the method of fitting a line to such data, stuck.

## 1
You want to guess how long a taxi ride will take. You know a few things from past rides: the distance, the time of day, the weather. You notice that longer rides take more time, and rush hour adds some minutes.

Gradually you build a feel: "about 3 minutes per kilometre, plus 5 extra in rush hour". That is a rule you could use to guess the time of a ride you have not taken yet.

**Regression** is teaching a computer to build that kind of rule from many past examples. The thing it guesses is a number, such as a time, a price or a temperature, not a category such as "spam" or "not spam".

It does not promise the right answer. It gives a good guess, and a good model also tells you roughly how wrong the guess could be.

?? Which of these is a regression task?
- Deciding whether an email is spam.
- *Predicting tomorrow's temperature.
- Naming the animal in a photo.
- Choosing the language of a sentence.
>> Regression predicts a number; the other tasks choose a category.

## 2
**Regression** learns a function from features to a number ([[features]]) using examples with known answers. It is the numeric half of supervised learning ([[learning]]); choosing a category is the other half ([[classification]]).

**The simplest model** is a straight line, found by [[fitting|fitting a line]]: the prediction is a weighted sum of the inputs plus a constant. With several inputs, the same idea fits a flat surface.

**Going beyond lines.** Add curved terms ([[polynomial]]), use trees and boosted trees, or neural networks. Which to choose depends on how complex the relationship is and how much data you have.

**What counts as a good model.** It must beat the simplest guess, the average ([[average]], [[baseline]]). If predicting the same typical value every time gives about the same error, the model has learned nothing. The measure is usually how far predictions are from the truth, such as the average squared or absolute error.

**Where you meet it.** Estimating house prices, forecasting demand ([[time-series]]), pricing insurance, predicting delivery times, and tuning engineering systems.

**What it is not.** It is not proof of cause: regression says that two things move together, not that one makes the other happen.

**How to think about it.** Regression draws the best compromise through scattered points. The "regression to the mean" that Galton noticed is no mystery: an extreme value is partly luck, and luck does not repeat, so the next value is usually closer to average. Many model families are regression underneath, including [[glm|generalised linear models]], which adapt it to counts and probabilities.

?? A model's prediction error is the same as just guessing the average every time. What does that tell you?
- The model is excellent.
- *The model has learned nothing useful beyond the average.
- The data is perfect.
- The answer is a category.
>> A model must do better than the simplest baseline to be worth using.

## 3
**Fitting a line by hand.** Taxi fares (in dirhams) for four rides:

| Distance x (km) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Fare y | 3 | 5 | 7 | 10 |

Means: $\bar{x} = 2.5$, $\bar{y} = 6.25$.

Slope: $b = \dfrac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2}$.

- Top: $(-1.5)(-3.25) + (-0.5)(-1.25) + (0.5)(0.75) + (1.5)(3.75) = 4.875 + 0.625 + 0.375 + 5.625 = 11.5$.
- Bottom: $2.25 + 0.25 + 0.25 + 2.25 = 5$.
- So $b = 11.5 / 5 = 2.3$, and intercept $a = 6.25 - 2.3 \times 2.5 = 0.5$.

The model: **fare = 0.5 + 2.3 × distance**.

| x | Actual | Predicted | Error |
|---|---|---|---|
| 1 | 3 | 2.8 | 0.2 |
| 2 | 5 | 5.1 | −0.1 |
| 3 | 7 | 7.4 | −0.4 |
| 4 | 10 | 9.7 | 0.3 |

Sum of squared errors: $0.04 + 0.01 + 0.16 + 0.09 = 0.30$.

**Against the average.** Always guessing 6.25 gives a sum of squared errors of $10.5625 + 1.5625 + 0.5625 + 14.0625 = 26.75$. The line reduces it from 26.75 to 0.30. The share of variation explained is $R^2 = 1 - 0.30/26.75 \approx 0.99$.

**A prediction.** A 5 km ride: $0.5 + 2.3 \times 5 = 12$ dirhams. But 5 km is outside the data we saw (1 to 4), so trust it less.

?? Using fare = 0.5 + 2.3 × distance, what is the prediction for a 2.5 km ride?
- 5.0
- *6.25
- 8.5
- 2.3
>> 0.5 + 2.3 × 2.5 = 6.25, which is the average fare, since the line passes through the means.

## 4
```python
import numpy as np
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import Ridge
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, root_mean_squared_error

models = {
    "average": DummyRegressor(strategy="mean"),
    "ridge": Ridge(alpha=1.0),
    "boosted trees": HistGradientBoostingRegressor(),
}
for name, m in models.items():
    m.fit(X_train, y_train)
    pred = m.predict(X_test)
    print(name, "MAE", mean_absolute_error(y_test, pred),
          "RMSE", root_mean_squared_error(y_test, pred))
```

(`root_mean_squared_error` exists in scikit-learn 1.4 and later.)

**Choices that matter.**

| Choice | Effect |
|---|---|
| Squared error (MSE) | Punishes large errors heavily; sensitive to outliers |
| Absolute error (MAE) | Treats all errors evenly; predicts the median |
| Huber loss | Squared for small errors, absolute for large ones |
| Log of the target | Helps with prices and counts, where errors scale with the value |
| Quantile loss | Predicts a chosen quantile, such as the 90th percentile, for ranges |

**Practical points.**

- **Look at residuals** (errors) against predictions: curved patterns mean missing structure; widening spread means errors that grow with size.
- **Always include the baseline** ([[baseline]]).
- **Scale inputs** for penalised and distance-based methods ([[feature-scaling]]).
- **Prediction intervals**: report a range as well as a number. Quantile regression (Koenker and Bassett, 1978) and conformal prediction give ranges.
- **Beware leakage and extrapolation**: a model predicts poorly outside the range it was trained on ([[leakage]]).
- **Time order**: for forecasts, test on later data than you trained on.

**On messy tables**, boosted trees are the usual strongest choice ([[boosting]]); neural networks win when inputs are images, text or sound.

?? Why report a prediction interval and not only a single predicted number?
- Intervals are shorter.
- *A single number hides how uncertain the prediction is, which matters for decisions.
- Intervals are always exact.
- Regression cannot give a single number.
>> Users can act differently on "12, give or take 1" than on "12, give or take 8".

## 5
**Old roots.** Legendre (1805) and Gauss published the method of least squares; Galton (1886) named regression and its pull towards the average. Regression remains the workhorse of statistics and economics, where the question is as often "which factors matter?" as "what will the number be?".

**Trees against networks on tables.** Grinsztajn, Oyallon and Varoquaux (2022) compared tree-based and deep models on many medium-sized tabular datasets and found that tree-based models still generally came out ahead, for reasons including their resistance to uninformative features. Shwartz-Ziv and Armon (2022) reached a similar conclusion, and found that ensembling both kinds could do best. Hollmann and colleagues (2025) described TabPFN, a transformer pre-trained on huge numbers of synthetic datasets that predicts for a new small table in a single pass, and reported that it outperformed tuned tree ensembles on small datasets.

**Uncertainty.** Conformal prediction, developed by Vovk and colleagues, gives intervals that are valid with a stated probability under mild assumptions, for any regression model. It is increasingly used with learned models ([[uncertainty]]).

**Regression in language models.** A language model can output numbers as text, but it is not designed to predict them well, and training a model to regress directly on numeric targets from text is an active topic.

Open: when neural networks will beat trees on typical business tables, how to get reliable error bars from large models, and how to separate prediction from cause.

?? What did Grinsztajn and colleagues (2022) find?
- Neural networks always beat trees on tables.
- *Tree-based models still tended to beat deep models on typical medium-sized tabular datasets.
- Regression cannot be used on tables.
- Trees cannot handle numbers.
>> Despite progress in deep learning, trees remained hard to beat on this kind of data.

@@ classification
say: Classification is learning to pick a category, such as spam or not spam, and to say how sure it is.
mixup: A classifier does not give a bare yes or no. Most give a probability for each category and the decision is made by a threshold, which you can move. A wrong threshold can ruin a good model.
real: In 2017 Esteva and colleagues at Stanford trained a neural network on 129,450 clinical images covering over 2,000 skin conditions. They tested it against 21 board-certified dermatologists on photographs of skin lesions, asking whether each was cancerous, and found that it matched their performance on those tasks. The result, in Nature, was an early sign that image classifiers could reach expert level on narrow medical questions.

## 1
A post office sorts letters into bins: local, national, international. A sorter looks at each letter, glances at the address, and drops it in a bin. After a while, they do it without thinking, and are right nearly every time.

If a letter is smudged, a good sorter hesitates: "probably national, but I'm not sure." A wise one puts those letters in a special tray for a closer look.

**Classification** is teaching a computer to do the sorter's job. You show it many examples where the right bin is known. It learns what makes a letter local or international. Then, for a new letter, it picks a bin and says how sure it is.

Spam or not spam, fraud or honest, cat or dog, healthy or not: all are classification.

?? A classifier looks at a smudged address and says "national, 55% sure". What is useful about the 55%?
- Nothing, only the bin matters.
- *It shows low confidence, so the letter could be sent for a closer look.
- It means the answer is wrong.
- It proves the data is bad.
>> A probability tells you how much to trust each decision.

## 2
**Classification** is learning to assign an example to one of a fixed set of categories, using examples with known answers ([[labels]]). It is one of the two main kinds of supervised learning, beside predicting a number ([[regression]]).

**Kinds.**

- **Binary**: two categories, such as spam or not.
- **Multi-class**: several, exactly one of which is right: which digit, which language.
- **Multi-label**: several can be true at once: a photo can contain both a dog and a bicycle.

**How it works in outline.** The model reads the [[features]] and produces a score for each category. The scores become probabilities ([[probability]]), and the category with the highest probability is the answer, or a flag is raised when the probability is above a chosen threshold.

**Why it matters.** Spam filters, fraud detectors, medical image tools, content moderation and routing of customer messages are classifiers. Many other AI tasks reduce to classification, including choosing the next word out of a vocabulary.

**What it is not.** It does not find categories on its own. If nobody has defined the categories, that is [[clustering]]. And it is different from regression, although logistic regression is a classifier despite its name ([[logistic]]).

**How to think about it.** Classification draws boundaries in the space of features, and the model's probability says how far a point is from a boundary. The threshold turns probability into action, and where you set it depends on the cost of each kind of mistake ([[metrics]]). Rare categories need extra care ([[imbalance]]). Methods such as [[trees]], [[neighbours]], [[naive-bayes]] and [[svm]] are different ways to draw the boundary.

?? A photo can show both a dog and a bicycle. Which kind of classification is it?
- Binary.
- Multi-class.
- *Multi-label.
- Regression.
>> More than one category can be true at once, so each is its own yes-or-no question.

## 3
**From score to decision.** A spam filter gives each email a score $z$, and turns it into a probability with the logistic (sigmoid) function:

$$p = \frac{1}{1 + e^{-z}}$$

| Email | Score z | Probability of spam |
|---|---|---|
| 1 | 2.2 | 0.90 |
| 2 | 0.4 | 0.60 |
| 3 | −1.4 | 0.20 |

**Threshold 0.5**: emails 1 and 2 are spam, email 3 is not.
**Threshold 0.8**: only email 1 is spam.

The choice is yours. A high threshold lets more spam into the inbox but rarely loses a real message. A low threshold catches more spam but sometimes hides something important.

**Counting the mistakes.** Suppose the true answers are: email 1 spam, email 2 not spam, email 3 not spam. At threshold 0.5, the filter has 1 correct spam catch, 1 false alarm (email 2) and 1 correct pass. At threshold 0.8 it has 1 correct catch and 2 correct passes, and no false alarm.

**Several categories.** With more than two, the model gives a score per category and softmax makes them add up to 1. For scores 2.0, 1.0, 0.1 the probabilities are $e^{2.0}, e^{1.0}, e^{0.1}$, that is 7.39, 2.72, 1.11, over their sum of about 11.2: about 0.66, 0.24, 0.10.

?? In the table, raising the threshold from 0.5 to 0.8 changes email 2 from spam to not spam. What does that cost, if email 2 really was spam?
- Nothing.
- *One spam email gets into the inbox, which is a missed detection.
- A real email is lost.
- The model needs retraining.
>> A higher threshold avoids false alarms but misses more real spam.

## 4
```python
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report

clf = LogisticRegression(max_iter=1000).fit(X_train, y_train)
proba = clf.predict_proba(X_test)[:, 1]          # probability of the positive class
pred = proba >= 0.7                              # choose the threshold on a validation set
print(classification_report(y_test, pred))
```

**Common model families.**

| Family | Notes |
|---|---|
| Logistic regression | Quick, readable, a strong baseline ([[logistic]]) |
| Decision trees and forests | Handle mixed features; boosted trees often best on tables ([[trees]], [[boosting]]) |
| k-nearest neighbours | No training; slow at prediction ([[neighbours]]) |
| Naive Bayes | Very fast; good for text with few examples ([[naive-bayes]]) |
| Support vector machines | Strong on medium data ([[svm]]) |
| Neural networks | Best for images, text, audio |

**Practical points.**

- **Pick metrics that match the cost**: precision, recall, or cost-weighted error, not just accuracy ([[metrics]]).
- **Choose the threshold on validation data** and not by the default 0.5 ([[validation-set]]).
- **Check calibration** if you need to use the probabilities as probabilities ([[calibration]]). Guo and colleagues (2017) showed that modern neural classifiers are often over-confident.
- **Allow abstention**: send low-confidence cases to a person. Chow (1970) analysed the trade-off between error rate and the fraction of cases rejected.
- **Imbalanced classes** need weights or resampling ([[imbalance]]).
- **Zero-shot classification**: a large model can classify from a description of the categories alone, with no training set, as CLIP does for images (Radford and colleagues, 2021) and language models do for text. Check it against a labelled sample before trusting it.

**Failure modes.** Training on one population and deploying on another; labels that were noisy ([[label-noise]]); a drifting world in which the categories change meaning, such as new kinds of spam ([[drift]]).

?? Why choose the threshold on a validation set instead of using 0.5?
- 0.5 is not allowed.
- *The best threshold depends on the costs of each type of error and the data, so it should be tuned on held-out data.
- Validation sets are larger.
- Thresholds do not matter.
>> A default threshold is rarely the one that fits your costs.

## 5
**Classic ideas.** Fisher (1936) introduced linear discriminant analysis, using iris flower measurements as the example, a dataset still used to teach classification. Cover and Hart (1967) analysed nearest-neighbour classification. Logistic regression, trees, SVMs and boosting followed over the next decades.

**Deep learning.** Krizhevsky, Sutskever and Hinton (2012) cut the error of image classification on ImageNet sharply with a deep convolutional network. Classification is now often done by fine-tuning a large pre-trained model, and for many tasks a language model needs only a prompt describing the categories ([[fine-tuning]]).

**Beyond a fixed set of categories.** Radford and colleagues (2021) trained CLIP on image-caption pairs so that the categories can be given at test time as words, and reported strong zero-shot results on many image datasets. This turns classification into matching an example against descriptions.

**Where classifiers fail.** Models can be confidently wrong on inputs unlike their training data, and can depend on shortcuts, such as a hospital's marker on an X-ray, that do not carry over to new settings. Knowing when not to answer is as important as answering ([[uncertainty]]).

Open: reliable confidence under changing conditions, classifiers whose reasons can be inspected, and how well zero-shot classification really holds up on specialised or rare categories.

?? What does zero-shot classification mean?
- Classifying with zero accuracy.
- *Classifying into categories from a description alone, with no labelled training examples for them.
- Training with no data.
- Using only one category.
>> The model matches the input to named categories using what it already learned.

@@ trees
say: A decision tree is a set of yes-or-no questions, each splitting the data, ending in an answer, so it is quick to train and easy to read.
mixup: A single tree is easy to read but not always accurate: it can memorise its training data and change a lot if the data changes a little. Trees become very strong when many are combined, and then they are no longer easy to read.
real: In their 1984 book on classification and regression trees, Breiman, Friedman, Olshen and Stone described a tree built from records of heart attack patients at the University of California, San Diego Medical Center. From measurements taken in the first day, it could pick out high-risk patients with just three yes-or-no questions, about blood pressure, age and a fast heartbeat. It showed that a short tree, which a doctor could remember, could do real clinical work.

## 1
Have you played "twenty questions"? Someone thinks of an animal, and you ask: "Does it live in water?" "No." "Does it have four legs?" "Yes." "Does it purr?" "Yes." Cat.

Each answer narrows down the possibilities, and a good player asks the questions that cut the list down the most.

A **decision tree** is that game, played by a computer. It looks at many examples where the answer is known, and works out which question to ask first, which second, and so on, so that the examples split into groups that are as pure as possible. At the end of each path, it gives an answer.

You can read the finished tree like a flow chart, and see exactly why it gave any answer.

?? What makes a good first question in a decision tree?
- One that is easy to ask.
- *One that splits the examples into groups that are as pure as possible.
- One with a long answer.
- One that every example answers the same.
>> Good questions separate the answers cleanly, so fewer further questions are needed.

## 2
A **decision tree** predicts by asking a series of questions about the features, each with a yes-or-no answer (for example "is the amount over 1,000?"), following the branches until it reaches a leaf that holds the answer ([[classification]]). The same idea can predict numbers by storing an average at each leaf ([[regression]]).

**How it is built.** Start with all the examples. Try every possible question and choose the one that best separates the answers, using a measure such as information gain or Gini impurity ([[information-gain]], [[split-criteria]]). Split the data by that question, then repeat in each part, until the groups are pure or too small to split.

**Why it matters.**

- **Readable**: a person can follow the path and see the reason, which makes trees popular for credit decisions and medical triage rules ([[explanations-logic]]).
- **Quick**: training and prediction are fast.
- **Little preparation**: they handle mixed number and category features, and do not need features on one scale.

**What it is not.** A tree is not a rule set someone wrote: it is learned from data. And it is not smooth: it makes stepwise, box-shaped decisions.

**The catch.** A tree left to grow will memorise the training data ([[overfitting]]). Small changes to the data can change the whole tree. So trees are usually limited in depth, or combined in large numbers: [[ensembles]], [[random-forests]] and [[boosting]] make the strongest methods on tables.

**How to think about it.** A tree cuts the space of features into boxes and gives each box one answer.

?? Why is a single, fully grown decision tree risky?
- It cannot handle numbers.
- *It can memorise the training data, including noise, and then generalise poorly.
- It always gives the same answer.
- It needs a lot of memory to read.
>> A deep tree can carve out a box for every training example.

## 3
**Choosing a question by hand.** Ten transactions: 4 are fraud, 6 are honest.

**Measure of mixing.** Gini impurity of a group is $1 - \sum p^2$ over the categories. For the whole set: $p_{\text{fraud}} = 0.4$, $p_{\text{honest}} = 0.6$, so $1 - (0.16 + 0.36) = 0.48$.

**Question A: "amount over 1,000?"**

- Yes: 5 transactions, 4 fraud and 1 honest. Gini $= 1 - (0.8^2 + 0.2^2) = 0.32$.
- No: 5 transactions, 0 fraud and 5 honest. Gini $= 0$.
- Weighted: $0.5 \times 0.32 + 0.5 \times 0 = 0.16$. Improvement: $0.48 - 0.16 = 0.32$.

**Question B: "foreign card?"**

- Yes: 4 transactions, 3 fraud and 1 honest. Gini $= 1 - (0.75^2 + 0.25^2) = 0.375$.
- No: 6 transactions, 1 fraud and 5 honest. Gini $= 1 - ((1/6)^2 + (5/6)^2) \approx 0.278$.
- Weighted: $0.4 \times 0.375 + 0.6 \times 0.278 \approx 0.317$. Improvement: $0.48 - 0.317 \approx 0.163$.

**Question A wins**, so it becomes the root. The "no" branch is already pure: predict honest. The "yes" branch is still 4 to 1, so the tree asks another question there, perhaps "foreign card?" again, until the leaves are pure.

**Reading the tree.** "If the amount is over 1,000, and the card is foreign, predict fraud." A person can check whether that makes sense.

?? Why does Question A beat Question B in the example?
- It has more words.
- *It reduces the mixing of fraud and honest cases more: 0.32 against about 0.16.
- It was asked first.
- It uses a larger number.
>> The best question is the one with the largest drop in impurity.

## 4
```python
from sklearn.tree import DecisionTreeClassifier, export_text

tree = DecisionTreeClassifier(max_depth=4, min_samples_leaf=20, ccp_alpha=0.001,
                              class_weight="balanced", random_state=0)
tree.fit(X_train, y_train)
print(export_text(tree, feature_names=list(X_train.columns)))   # the rules, as text
print("depth:", tree.get_depth(), "leaves:", tree.get_n_leaves())
```

**Settings that control growth.**

| Setting | Effect |
|---|---|
| `max_depth` | Limits how many questions in a row |
| `min_samples_leaf` | Stops tiny groups from forming a leaf |
| `ccp_alpha` | Prunes branches that do not improve the score enough |
| `criterion` | Gini or entropy; rarely matters much |
| `class_weight` | Counts rare classes more ([[imbalance]]) |

**Algorithms.** ID3 (Quinlan, 1986) and C4.5 (1993) use information gain; CART (Breiman and colleagues, 1984) uses Gini and binary splits, and is the basis of scikit-learn's trees.

**Weaknesses to expect.**

- **Instability**: remove a few examples and the tree can look entirely different.
- **Box-shaped boundaries**: a diagonal boundary needs many steps.
- **No extrapolation**: outside the training range, a leaf's value just repeats.
- **Bias towards features with many values**, if not handled carefully.

**Practice.**

- Tune depth with [[cross-validation]], not by eye.
- Plot the tree (`sklearn.tree.plot_tree`) and have a domain expert read it. Sensible questions raise trust; strange ones expose leakage ([[leakage]]).
- A single tree is a good baseline and teaching tool; for accuracy move to forests or boosted trees (`LightGBM`, `XGBoost`).
- Where explanation is legally needed, a small tree with reasons a customer can understand may be better than a more accurate black box.

?? What does `min_samples_leaf=20` do?
- Makes the tree at least 20 questions deep.
- *Prevents leaves holding fewer than 20 training examples, which reduces memorising noise.
- Removes 20 features.
- Trains 20 trees.
>> Larger leaves average over more examples, so the tree is less swayed by individual ones.

## 5
**Roots.** Morgan and Sonquist (1963) built an early tree method for survey data, and Breiman and colleagues (1984) and Quinlan (1986, 1993) turned it into a standard tool. For decades, trees were the model people turned to when decisions had to be explained.

**Optimal, not greedy.** Normal tree building is greedy: it picks the best question at each step and never reconsiders. Researchers have developed methods that search for the best small tree overall. Lin and colleagues (2020) proposed GOSDT, a way to find provably optimal sparse trees much faster than earlier approaches, supporting the argument that for high-stakes tabular decisions, a small, optimal, readable tree can be as accurate as a black box ([[explanations-logic]]).

**Trees still win on tables.** Grinsztajn, Oyallon and Varoquaux (2022) found that tree-based methods generally outperformed deep networks on typical medium-sized tabular data, and gave reasons such as trees not being thrown by uninformative features. McElfresh and colleagues (2023) compared many methods across 176 datasets and found that boosted trees were often competitive with or better than neural networks, with the best choice depending on dataset features.

**Fairness and explanation.** A readable tree can reveal that a proxy such as a postcode drives decisions, and can also be audited by a regulator ([[data-bias]]).

Open: how to get the accuracy of large tree ensembles in a form a human can read, and how to explain an ensemble faithfully ([[explain-predictions]]).

?? What is the argument for "optimal sparse trees" such as GOSDT?
- Large trees are always better.
- *For many high-stakes tabular problems, a small, provably optimal tree can match the accuracy of a black box while staying readable.
- Trees should never be used.
- Optimal trees are quicker to train than greedy ones.
>> It combines accuracy and explainability when decisions affect people.

@@ ensembles
say: Combining many imperfect models, such as hundreds of trees, usually beats any single one, provided they make different mistakes.
mixup: Combining models does not help if they all make the same mistakes. Fifty copies of one model add nothing. The gain comes from diversity: models whose errors are partly independent, so that the mistakes cancel out when they vote.
real: The Netflix Prize, which ran from 2006 and was won in September 2009, offered one million dollars to any team that could improve the accuracy of Netflix's film rating predictions by 10%. The winning team, BellKor's Pragmatic Chaos, got there by blending a large number of different models, and beat the runner-up by submitting just minutes earlier. Netflix later said that it did not put the full winning blend into production, because the extra accuracy did not justify the engineering effort.

## 1
Imagine guessing how many sweets are in a big jar. Ask one person, and they might be far off. Ask a hundred people, average their guesses, and the answer is often startlingly close. Some people guessed too high, some too low, and the errors cancelled out.

An **ensemble** does this with computer models. Instead of one model, you train many, each a little different, and let them vote or average. Each model alone is only so-so. Together they are steadier and more accurate.

There is one condition. If everyone in the crowd copies the same neighbour, they all make the same mistake, and the crowd is no wiser than one person. The models need to be different enough to make different mistakes.

?? When does a crowd of models help most?
- When they are all identical.
- *When each is reasonably good and they make different mistakes.
- When there are exactly two.
- When they all use the same data and settings.
>> Independent errors cancel when the models vote.

## 2
An **ensemble** combines the predictions of several models into one: by voting for categories, or averaging for numbers.

**Why it works.** Individual models make errors partly by chance. Averaging many reduces the chance part. This is most effective for models that are individually flexible but unstable, such as [[trees]].

**Main recipes.**

- **Bagging**: train each model on a different random resample of the data ([[bootstrap]]), then average. Random forests add random feature choices ([[bagging]], [[random-forests]]).
- **Boosting**: train models one after another, each focusing on what the earlier ones got wrong ([[boosting]]).
- **Stacking**: train a final model to combine the other models' outputs ([[stacking]]).
- **Simple blending**: average the predictions of quite different model types.

**Why it matters.** Ensembles of trees are among the most accurate methods on tables, and win many competitions. Many production fraud and credit systems are ensembles.

**What it is not.** It is not just "use a bigger model", and not cross-validation, which is a way to test one model.

**The costs.** More models mean more memory, slower predictions and a harder-to-explain result ([[explain-predictions]]). Netflix famously did not deploy its prize-winning blend for such reasons.

**How to think about it.** Bagging-style ensembles mainly cut variance and leave bias about the same; boosting mainly cuts bias ([[bias-variance]]). Either way the value depends on diversity: it comes from the models disagreeing sometimes. The same logic reappears in AI: sampling several answers from a language model and taking the most common one, or having models check each other, is an ensemble in spirit.

?? Why do ensembles of trees work better than a single tree?
- Trees are bad on their own, and good in large numbers by default.
- *Averaging many unstable trees cancels out their individual random errors.
- Ensembles use less memory.
- A single tree cannot predict.
>> A single tree swings with its sample; the average of many swings much less.

## 3
**Majority vote by hand.** Five independent models, each correct 70% of the time on a yes-or-no question. The majority is right if at least 3 of 5 are right:

$$P(\text{3 correct}) = \binom{5}{3} 0.7^3 \, 0.3^2 = 10 \times 0.343 \times 0.09 = 0.3087$$
$$P(\text{4 correct}) = \binom{5}{4} 0.7^4 \, 0.3 = 5 \times 0.2401 \times 0.3 = 0.3602$$
$$P(\text{5 correct}) = 0.7^5 = 0.1681$$

Total: $0.3087 + 0.3602 + 0.1681 \approx 0.837$.

Five 70% models give an ensemble that is right about **84%** of the time.

**It needs independence.** If all five make exactly the same mistakes, the vote is only as good as one model: 70%. Real models are in between: more diverse means more gain.

**It needs better than chance.** If each model were right only 40% of the time, the majority would be right less often than any single one.

**Averaging numbers.** If each of 10 models has an independent error with standard deviation 4, the average has error about $4/\sqrt{10} \approx 1.26$. With correlated errors, the gain is smaller.

?? What happens to the vote if the five models always make exactly the same mistakes?
- Accuracy rises to 100%.
- *The ensemble is no better than one model.
- Accuracy falls to zero.
- Accuracy doubles.
>> Identical errors do not cancel, so voting changes nothing.

## 4
```python
from sklearn.ensemble import RandomForestClassifier, StackingClassifier, VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier

forest = RandomForestClassifier(n_estimators=300, max_features="sqrt", n_jobs=-1, random_state=0)
gbm    = HistGradientBoostingClassifier(learning_rate=0.05, max_iter=300)
logit  = LogisticRegression(max_iter=1000)

vote  = VotingClassifier([("rf", forest), ("gbm", gbm), ("lr", logit)], voting="soft")
stack = StackingClassifier([("rf", forest), ("gbm", gbm)], final_estimator=logit, cv=5)
```

**The variance formula.** If $n$ models each have prediction variance $\sigma^2$ and pairwise correlation $\rho$, the variance of their average is

$$\rho \sigma^2 + \frac{1 - \rho}{n} \sigma^2$$

As $n$ grows, the second term vanishes and what is left is $\rho \sigma^2$. **Diversity (low $\rho$) limits the gain, not the number of models.** This is why random forests deliberately decorrelate their trees by random feature selection.

**Practical advice.**

- **Soft voting** (average probabilities) usually beats hard voting.
- **Stack with cross-validated predictions**, so the final model does not learn from outputs on data the base models were trained on ([[leakage]], [[cross-validation]]).
- **Combine different families** (tree, linear, neural) for diversity.
- **Watch cost**: 300 trees at prediction time may be fine; five large neural networks may not. Distillation can squeeze an ensemble into a single model ([[distillation]]).
- **Calibrate** the final probabilities if you use them as probabilities ([[calibration]]).
- **Measure the gain** against the best single model with a fair test; if it is under half a point, the complexity may not pay.

**Failure modes.** Base models trained on the same features with the same errors; stacking on leaked data; a blend that fits a validation set by luck after too many tuning rounds.

?? In the variance formula, what limits the benefit of adding ever more models?
- The number of features.
- *The correlation between models' errors.
- The learning rate.
- The depth of the trees.
>> Even infinitely many models leave the correlated part of the error, ρσ², untouched.

## 5
**Early ideas.** The Marquis de Condorcet argued in 1785 that a group of independent voters who are each more likely than not to be right would, as a group, be right ever more often as it grows. Breiman (1996) introduced bagging, and in 2001 random forests; Freund and Schapire (1997) introduced boosting; Wolpert (1992) introduced stacking. Dietterich (2000) surveyed why ensembles work: statistical, computational and representational reasons.

**Neural ensembles.** Lakshminarayanan, Pritzel and Blundell (2017) showed that a handful of neural networks, trained from different random starts, give good uncertainty estimates: where they disagree, the answer is uncertain. This "deep ensemble" is a simple strong baseline for knowing what a model does not know ([[uncertainty]]).

**Ensembles of language-model answers.** Wang and colleagues (2022) proposed self-consistency: sample many reasoning chains from a language model and take the most common final answer, which improved results on maths and reasoning tests. Several systems also combine different models, or use some to check others, for reliability.

**Do big models make them redundant?** Large single models often match small ensembles, but ensembles remain the practical choice on tables, and they are used wherever uncertainty is as important as accuracy.

Open: how to get diversity on purpose rather than by chance, how to ensemble models too big to run many times, and why averaging a few neural networks helps as much as it does.

?? What did Wang and colleagues (2022) propose with self-consistency?
- Using one answer from a language model.
- *Sampling many reasoning paths and taking the most common final answer.
- Removing reasoning altogether.
- Training with no data.
>> It uses the ensemble idea on a language model's own answers.

