@@ examples-in-prompt
say: Putting a few worked examples in the prompt shows the model exactly what you want, often better than describing it.
mixup: Examples in a prompt do not retrain the model; nothing is saved and the next conversation starts fresh. And the examples teach format and style more than they teach new facts, so a wrong-looking example can still help while a badly chosen one can mislead.
real: In the 2020 GPT-3 paper, Brown and colleagues at OpenAI tested a 175-billion-parameter model on dozens of tasks in three ways: with only an instruction, with one example, and with a few examples placed in the prompt, typically between 10 and 100 depending on how many fitted. Performance on many tasks rose steadily as examples were added, with no change to the model's weights. The title of the paper, "Language Models are Few-Shot Learners", gave the technique its name: few-shot prompting.

## 1
Imagine starting a new job in a café. Your manager could explain the order slip for ten minutes: "write the drink first, then the size, then any changes, and use short forms." Or she could hand you three finished slips and say, "Like these."

Most people would learn faster from the slips. You spot the pattern straight away: drink, size, changes, short forms. You don't need the rules spelled out.

Language models behave the same way. If you want answers in a certain shape, tone or level of detail, **show a few examples inside your prompt**: here is an input, here is the output I wanted; here is another. Then give the new input and let the model carry on the pattern.

This is called giving **examples in the prompt**, or few-shot prompting. A "shot" is just one example.

?? Why might showing three finished examples beat describing the format in words?
- Examples make the model larger.
- *The model can copy the pattern directly, without having to interpret a description.
- Examples change the model's settings for good.
- Descriptions are not allowed in prompts.
>> Like the café slips, a pattern shown is often clearer than a pattern explained.

## 2
**Examples in the prompt** means including a few complete input and output pairs in a [[prompt]], before the real input. The model reads them as part of the text and continues in the same pattern.

Names you will meet:

- **Zero-shot**: instructions only, no examples.
- **One-shot**: one example.
- **Few-shot**: a handful, usually 2 to 10.
- **Many-shot**: dozens or hundreds, possible now that context windows are long ([[context]]).

**Why it matters.** It is the cheapest way to control format, tone and edge cases. You need no training data pipeline and no waiting: edit the prompt and try again. It is often the first thing a team tries before considering [[fine-tuning]].

**What it is not.** It is not training. No weights change, so the lesson lasts only as long as the examples stay in the prompt. It also costs tokens on every call, because the examples are sent every time ([[cost]]).

**How to think about it.** An example is a specification written as data. Where words are ambiguous ("keep it brief"), an example is exact. It joins [[prompt]], which supplies the instruction, to [[in-context|learning inside the prompt]], which asks the deeper question of why a model can learn from examples at all.

?? A teammate says few-shot prompting "teaches" the model permanently. What is wrong?
- Nothing; that is how it works.
- *The examples only affect the current prompt; no weights change, so the model forgets them afterwards.
- It only works for images.
- It permanently changes the vocabulary.
>> Examples live in the prompt text, so they must be sent again on every call.

## 3
**A worked example: sorting customer messages.** Task: label each message as `billing`, `bug` or `other`.

Zero-shot prompt: "Label the message as billing, bug or other." A model might reply "This looks like a billing question." That is correct, but your software wanted one word.

Few-shot prompt:

```
Message: I was charged twice this month.
Label: billing

Message: The app crashes when I tap Save.
Label: bug

Message: Do you have an office in Dubai?
Label: other

Message: My invoice shows the wrong company name.
Label:
```

The model continues with `billing`, in exactly the shape the examples set: one word, lower case, nothing else.

**What each part does.**

| Part | Job |
|---|---|
| Consistent layout | Shows where the answer starts and stops |
| One example per label | Shows every option is allowed |
| An "other" example | Shows what to do with the unexpected |
| Final unfinished line | Tells the model it is its turn |

**Cost check.** Three examples of about 20 tokens each add 60 tokens to every request. Across 1,000,000 requests that is 60 million extra input tokens. At an illustrative price of 0.15 US dollars per million tokens, about 9 dollars. Cheap here, but with 20 long examples it would be a real line in the budget.

?? In the sorting task, why include an example labelled "other"?
- To make the prompt longer.
- *To show the model what to do with messages that fit neither main label.
- Because models need exactly three examples.
- To change the model's weights.
>> Examples define the edges of the task as well as the middle.

## 4
```python
EXAMPLES = [
    ("I was charged twice this month.", "billing"),
    ("The app crashes when I tap Save.", "bug"),
    ("Do you have an office in Dubai?", "other"),
]

def build_messages(text):
    msgs = [{"role": "system", "content": "Label each message: billing, bug or other. Reply with one word."}]
    for q, a in EXAMPLES:                         # examples as earlier turns
        msgs += [{"role": "user", "content": q}, {"role": "assistant", "content": a}]
    msgs.append({"role": "user", "content": text})
    return msgs
```

Putting examples as earlier user and assistant turns, as above, is a common pattern with chat models. Another is to write them into one block inside the system prompt, tagged clearly as examples.

**What practitioners learn.**

- **Order matters.** Lu and colleagues (2022) showed that the same examples in a different order could move accuracy from near state of the art to near chance on some tasks. Test a few orders.
- **Balance the labels.** If four of five examples say `bug`, the model leans towards `bug`. The last example also gets extra weight.
- **Diversity beats repetition.** Cover different phrasings, lengths and edge cases.
- **Pick by similarity.** Liu and colleagues (2022) found that choosing, for each new input, the training examples nearest to it in embedding space beat random picks ([[embedding]], [[vector-search]]).
- **Format is the main lesson.** Min and colleagues (2022) found that randomly swapping the labels in the examples hurt classification surprisingly little on many tasks, which suggests that examples mostly show the format, the label set and the kind of input.
- **Do not leak.** If your examples are also in your test set, your scores will be too high ([[evals]]).

**Failure modes.** The model copies a quirk of an example, such as always starting with "Sure". Long examples crowd out room for the real input. Examples written by hand sometimes contradict each other.

?? Why pick examples by similarity to the new input rather than at random?
- Similar examples are shorter.
- *Close examples show the model how a nearly identical case should be handled.
- Random examples are not allowed.
- It makes the prompt cheaper.
>> The nearest examples are the most informative for this input.

## 5
**Few-shot arrives.** Brown and colleagues (2020) showed that a large enough language model could pick up many tasks from examples in the prompt alone, which changed how people used models: instead of fine-tuning one model per task, write a prompt.

**Is the model learning?** Min and colleagues (2022) suggested that much of the benefit comes from the format and label space, not from the correctness of each example. Later work found the picture depends on model size: larger models pay more attention to the actual input-label mapping, and can even override it when examples are flipped (Wei and colleagues, 2023).

**More is different.** With long contexts, Agarwal and colleagues (2024) studied "many-shot" prompting with hundreds or thousands of examples and found large gains on many tasks over few-shot. At that point, examples start to look like a small training set held in the prompt.

**Automating the choice.** Selecting, ordering and even writing examples by machine, from past cases or by search, is becoming standard ([[prompt-optimisation]]).

Open: which examples help most and why; how much a model truly "learns" versus recognises; and where prompting with examples stops being a substitute for training ([[in-context]]).

?? What did Agarwal and colleagues (2024) study?
- Models with no examples at all.
- *Prompts with hundreds or thousands of examples, made possible by long context windows.
- How to delete examples from weights.
- Why tokenisers differ.
>> Long contexts allow "many-shot" prompting, which often beats a few examples.

@@ structured-output
say: Asking for answers in a fixed format, like a form with named fields, lets other software use them reliably.
mixup: Asking nicely for JSON is not the same as guaranteeing JSON. A prompt only makes valid output likely; a guarantee comes from the system constraining which tokens the model may produce. And valid in shape does not mean true in content.
real: In August 2024 OpenAI introduced "Structured Outputs" in its API, letting developers supply a JSON Schema and have the model's reply conform to it. OpenAI reported that on its own test of complex schemas, a new model with the feature switched on followed the schema every time, while an earlier model prompted without it managed under 40%. The feature followed JSON mode (November 2023), which only promised syntactically valid JSON, not the right fields.

## 1
Think of the difference between writing a letter to a company and filling in their online form. A letter can say anything, in any order. A form has boxes: name, date of birth, a drop-down for country. The computer on the other end knows exactly where to look for each answer.

A language model naturally writes free text, like a letter. That is fine for people, but a program that wants the customer's name, the order number and a yes-or-no cannot easily dig these out of a paragraph.

**Structured output** means asking the model to reply like a filled-in form, with named fields in a fixed format, usually JSON. Then ordinary software can read the answer, check it and use it without guessing.

?? Why do programs prefer a form-like answer to free text?
- Forms are more polite.
- *Software can read named fields reliably, without guessing where facts are in a paragraph.
- Free text cannot contain numbers.
- Models cannot write sentences.
>> Fixed fields turn an answer into data that other code can use directly.

## 2
**Structured output** is a model reply that follows a defined shape, such as JSON with specific keys and types, so that software can parse and use it. You describe the shape in the [[prompt]], and increasingly the system also enforces it.

Three levels, from weakest to strongest:

1. **Ask politely.** "Reply in JSON with keys name and total." Works most of the time, and fails sometimes, for example by wrapping the JSON in chatty text.
2. **Valid-JSON mode.** The system ensures the output parses, but not that it has your fields.
3. **Schema-constrained.** You give a schema (names, types, allowed values) and the system only lets the model produce text that fits it.

**Why it matters.** Most real products are not chat windows. They extract invoice details, fill databases, route support tickets or call tools. A single missing bracket can crash the next step. This is the plumbing under [[tool-use]], where the model must write a call to a function in exactly the right form.

**What it is not.** It guarantees shape, not truth. A model can return perfectly formatted JSON with a made-up total ([[hallucination]]).

**How to think about it.** A model is a text writer; software is a form reader. Structured output is the adapter between them. It also makes answers easier to test, since you can check each field ([[evals]]).

?? A reply is perfectly valid JSON matching your schema. What can still be wrong?
- The brackets.
- *The values: a field may be well-formed but factually incorrect.
- The commas.
- Nothing, shape guarantees truth.
>> Format enforcement controls the shape of the answer, not whether its contents are correct.

## 3
**How enforcement works, by hand.** At each step, a model gives a score to every token in its vocabulary ([[next-token]]). To force a shape, the system blocks the tokens that would break it.

Suppose the schema says the reply is `{"sentiment": X}`, where X must be `"positive"` or `"negative"`. Walk through it:

| Text so far | Allowed next tokens | Why |
|---|---|---|
| (start) | `{` | The object must open |
| `{` | `"sentiment"` | The only key |
| `{"sentiment":` | `"positive"` or `"negative"` | The only legal values |
| after the value | `}` | The object must close |

At the value step, suppose the model's raw chances were positive 0.55, negative 0.30, "mixed" 0.10, other text 0.05. Block everything but the two legal values and share out the rest: positive 0.55 / 0.85 ≈ 0.65, negative 0.30 / 0.85 ≈ 0.35. The model still chooses between sensible options. It simply cannot choose "mixed".

**An example schema.**

```json
{"type": "object",
 "properties": {"name": {"type": "string"}, "total": {"type": "number"}, "paid": {"type": "boolean"}},
 "required": ["name", "total", "paid"]}
```

Without enforcement, a model might write `"total": "about 120"`, which is a string, not a number, and breaks your code.

?? In the example, how does enforcement stop the model writing "mixed" as the sentiment?
- It deletes the word from the dictionary.
- *It blocks every token that would break the schema, so only the two legal values can be picked.
- It asks the model politely.
- It rewrites the answer afterwards.
>> The legal tokens at each step are the only ones that can be sampled.

## 4
```python
from pydantic import BaseModel
from openai import OpenAI

class Invoice(BaseModel):
    vendor: str
    total: float
    currency: str
    paid: bool

client = OpenAI()
resp = client.beta.chat.completions.parse(
    model=MODEL_NAME,
    messages=[{"role": "user", "content": invoice_text}],
    response_format=Invoice,                 # schema enforced by the API
)
invoice = resp.choices[0].message.parsed     # an Invoice object, already typed
```

The same idea appears in other providers' APIs as tool or function schemas, and in libraries such as Instructor, which retries until the output validates.

**How enforcement is built.** The constraint becomes a grammar or a state machine. Outlines (Willard and Louf, 2023) turned schemas into finite-state machines that decide which tokens are legal at each step; llama.cpp supports GBNF grammars; Geng and colleagues (2023) studied grammar-constrained decoding more broadly.

**Trade-offs and failure modes.**

| Issue | What happens | What to do |
|---|---|---|
| Truncation | Output hits the length limit mid-object | Set a generous limit, check the finish reason |
| Refusals | The model declines, so the shape is not filled | Allow a refusal field |
| Hurt reasoning | Strict formats can reduce quality of free reasoning (Tam and colleagues, 2024) | Let it think first in a text field, then answer |
| Schema too big | Slow first call, or limits on features | Keep schemas small and flat |
| Right shape, wrong value | Hallucinated fields | Validate against sources ([[faithfulness]]) |

Put reasoning fields before the answer field, so the model writes its working first.

?? Why might you put a "reasoning" field before the "answer" field in a schema?
- JSON requires alphabetical order.
- *The model writes its working first, which can improve the answer that follows.
- It makes the schema shorter.
- Answers must always come last by law.
>> Models write left to right, so earlier fields can help the later ones.

## 5
**Constraints at generation time.** Willard and Louf (2023) showed how to compile a regular expression or schema into an index that cheaply tells the model which tokens may come next, making enforcement fast enough to use at scale. Geng and colleagues (2023) extended the approach to general grammars.

**Does format cost quality?** Tam and colleagues (2024) reported that tight format restrictions can lower performance on reasoning tasks, with free-form text scoring better than strict JSON in some settings. The size of the effect depends on the model and the prompt, and it is debated. Teams often separate "think" from "format": let the model reason in prose, then convert.

**Why it matters for the future.** Reliable structured output lets models act as components in larger systems: calling APIs, filling databases, passing results between agents ([[tool-use]]). Standards such as JSON Schema for tool definitions are what let different systems talk.

Open problems include enforcing richer rules than a grammar can express (for instance, that a date must be in the future), keeping quality high under constraints, and making enforced decoding fast for very large schemas.

?? What did Tam and colleagues (2024) report about strict output formats?
- They always improve reasoning.
- *Tight format restrictions can lower performance on some reasoning tasks.
- They make models smaller.
- They remove the need for schemas.
>> Forcing a rigid shape can interfere with free-form thinking, so many teams separate reasoning from formatting.

@@ evals
say: An evaluation is a fixed set of test questions with a way to score the answers, so you can tell if a change made things better.
mixup: An eval is not just a metric and not a one-off benchmark run. A metric is a single number; an eval is the whole test, the cases, the scoring and the habit of re-running it, and it only means something if the cases look like your real traffic.
real: In March 2023, when it launched GPT-4, OpenAI released Evals, an open-source framework for writing tests for language models, and invited the public to contribute their own. The idea was that anyone building on a model could write down what "good" looks like for their task as a set of examples, then re-run it whenever the model or prompt changed. The practice has since become routine for teams shipping AI products.

## 1
Imagine you run a bakery and you tweak the bread recipe. Is the new loaf better? If you only taste it once, on a good day, you can fool yourself. A better way: keep a fixed tasting panel, bake both versions, give each taster the same slices, and score them on the same sheet. Next time you change the recipe, you run the same panel again.

An **evaluation**, or eval, is that panel for an AI system. It has a fixed set of test questions, and a clear way to score each answer. Run it before a change and after, and you can see whether things got better, worse or stayed the same, rather than relying on a feeling after trying three examples.

AI answers are slippery: they change with small edits to the prompt, and a fix for one question can break another. Evals are how teams keep their footing.

?? Why keep the test questions fixed between runs?
- So the model memorises them.
- *So that a change in score reflects a change in the system, not a change in the questions.
- Because questions are expensive.
- So users can see them.
>> The same panel, run before and after, is what makes a comparison fair.

## 2
An **evaluation** is a set of test cases plus a scoring method, run to measure how well an AI system does its job.

**The parts.**

- **Cases**: inputs, often with a reference answer or a note on what good looks like.
- **A run**: send each case through the system under test (the model, [[prompt]] and any tools).
- **Scoring**: an exact match, a rule, a person's judgement or another model's ([[llm-judge]], [[rubrics]]).
- **A report**: the overall score and the failures.

**Where cases come from.** The best cases come from reading real failures and turning each into a test ([[error-analysis]]). Start with 30 to 100 real examples, including hard ones. Good evals grow as the product meets new problems ([[golden-sets]]).

**Why it matters.** AI products change constantly: new model versions, edited prompts, new documents. Without evals, you ship changes on a hunch. With evals, you can compare options, catch regressions, and say with evidence how often the system makes things up ([[hallucination]]).

**What it is not.** It is not the same as [[metrics|measuring a model]]: a metric is one number, such as accuracy; an eval is the whole test that produces numbers. It is also not a public [[benchmarks|benchmark]], which tells you about models in general, not about your task.

**How to think about it.** An eval is a unit test for fuzzy behaviour. Because answers vary, scores need error bars ([[confidence-intervals]]).

?? Where do the best eval cases usually come from?
- Random internet text.
- *Real failures and real user requests, turned into test cases.
- The model's own training set.
- Whatever is easiest to score.
>> Cases drawn from your actual use catch the problems your users will meet.

## 3
**Worked example: is the new prompt better?** You have 50 test questions for a document assistant. Each answer is marked pass or fail.

| Version | Passes | Pass rate |
|---|---|---|
| Prompt A (current) | 41 | 82% |
| Prompt B (new) | 44 | 88% |

B looks 6 points better. Is it? Estimate the uncertainty. For a pass rate $p$ over $n$ cases, the standard error is $\sqrt{p(1-p)/n}$.

- A: $\sqrt{0.82 \times 0.18 / 50} \approx 0.054$
- B: $\sqrt{0.88 \times 0.12 / 50} \approx 0.046$

The difference between two independent rates has standard error about $\sqrt{0.054^2 + 0.046^2} \approx 0.071$. The gap of 0.06 is less than one standard error. This is well within noise. A rough 95% range for the difference runs from about $-8$ to $+20$ points.

**Lessons.**

1. With 50 cases you can only see big differences. To detect a 6-point gain reliably you need hundreds of cases.
2. Because both prompts ran on the same 50 questions, a paired comparison is sharper: look at the questions where one passed and the other failed. If B fixed 5 and broke 2, that is 7 changed questions to read, and reading them teaches you more than the score ([[error-analysis]]).
3. Run stochastic systems more than once, or fix the sampling settings.

?? A score moves from 82% to 88% on 50 test questions. What should you conclude?
- B is definitely better.
- *The gap is within normal noise for so few cases; collect more cases or compare question by question.
- A is definitely better.
- Pass rates cannot be compared.
>> The standard error of the difference is about 7 points, bigger than the 6-point gap.

## 4
```python
import json, statistics as st

cases = [json.loads(l) for l in open("cases.jsonl")]   # {"input":..., "expect":...}

def run(system, cases):
    out = []
    for c in cases:
        answer = system(c["input"])
        out.append({"id": c.get("id"), "ok": grade(answer, c), "answer": answer})
    return out

def report(results):
    p = st.mean(r["ok"] for r in results)
    se = (p * (1 - p) / len(results)) ** 0.5
    return {"pass_rate": p, "ci95": (p - 1.96 * se, p + 1.96 * se)}
```

`grade` is the interesting part. Choose the cheapest scorer that is trustworthy:

| Scorer | Good for | Watch out for |
|---|---|---|
| Exact match or regex | Classification, extraction, short answers | Correct answers phrased differently |
| Code execution or unit tests | Code generation, structured output | Test coverage |
| Reference-based similarity | Summaries with known gold | Weak correlation with quality |
| Model judge with a rubric | Open-ended answers | Judge bias ([[llm-judge]]) |
| Human review | Final say, calibrating judges | Slow, costly, inconsistent |

**Practices that pay off.**

- **Separate sets**: a development set you tune against and a held-out set you rarely touch, or you will overfit your prompts to it ([[overfitting]]).
- **Slice results**: by topic, language or document type, because an average hides a failing corner.
- **Track cost and speed** next to quality ([[quality-cost-speed]]).
- **Check for contamination** if cases came from public data the model may have seen ([[contamination]]).
- **Automate**: run the suite on every change ([[eval-ci]]). Tools include Promptfoo, LangSmith, Braintrust, DeepEval and the OpenAI Evals library.

?? Why keep a held-out set that you rarely look at?
- It is cheaper to store.
- *If you tune prompts against the same cases again and again, the score stops reflecting real performance.
- To make the report longer.
- Models refuse to be tested on the same set twice.
>> Repeated tuning overfits to the development cases, so a fresh set gives an honest check.

## 5
**Error bars.** Miller (2024) argued that evaluation reports should come with statistical error bars, as in other sciences, and set out how to compute them for model evaluations, including for questions asked several times. Many leaderboard differences are smaller than the noise.

**Contamination and freshness.** Zhang and colleagues (2024) built a new set of grade-school maths problems in the style of a popular benchmark, designed so models could not have seen them, and found that several models scored noticeably worse than on the original, up to about eight percentage points, which suggests some had partly memorised the old test. This pushes teams towards private, regularly refreshed test sets and live evaluation ([[online-evals]]).

**Beyond single answers.** Holistic evaluation (HELM; Liang and colleagues, 2022) measures many scenarios and many properties at once, not just accuracy. Agents, which take many steps with tools, need evaluations of whole trajectories, not only the final answer ([[agent-evals]]). Dangerous capability and safety evaluations test for what a model should not be able to do ([[dangerous-capabilities]], [[red-teaming]]).

**Goodhart's law.** When a measure becomes a target, it stops being a good measure. Optimising hard against an eval, by people or by [[prompt-optimisation|automatic prompt search]], can exploit its gaps.

Open: how to evaluate open-ended, long-running or creative work; how to know when an eval no longer measures what you care about; and how to build evals that stay trustworthy as models improve.

?? What did Zhang and colleagues (2024) find with their fresh set of maths problems?
- All models scored higher on the new set.
- *Several models scored lower than on the original benchmark, hinting they had partly memorised it.
- Models could not solve any of them.
- The original benchmark was too hard.
>> A matching but unseen test exposes how much of a score came from memory.

@@ llm-judge
say: Using a language model to score answers against a rubric: fast and scalable, with biases to check.
mixup: A model judge is not an objective referee. It prefers some things, such as longer answers and its own style, and it can be fooled, so it needs checking against human judgements before you trust its scores.
real: In 2023 Zheng and colleagues, from the team behind the Chatbot Arena, tested strong language models as judges of chatbot answers. They found that GPT-4 agreed with human preferences more than 80% of the time, about as often as two humans agreed with each other. They also documented biases: judges favoured the answer in a certain position, favoured longer answers, and favoured answers written by themselves.

## 1
Suppose a teacher has 500 essays to mark by Friday. She cannot read them all carefully, so she writes a clear marking guide, trains a trusted assistant to use it, and then spot-checks a sample of the assistant's marks against her own.

A **model judge** works the same way. You write a marking guide, called a rubric: "Is the answer correct? Does it use only the given documents? Is it polite?" You give a language model the question, the answer and the rubric, and ask it to score. It can mark thousands of answers in minutes, at a cost no human team could match.

But like any assistant, it has habits and blind spots. So you spot-check it against real people.

?? Why does the teacher spot-check the assistant's marks?
- Assistants always cheat.
- *To find out whether the assistant's judgement agrees with her own before relying on it.
- To make marking slower.
- Because rubrics are not allowed.
>> Trust in a judge, human or model, comes from checking it against a standard.

## 2
An **LLM judge** is a language model prompted to score or compare the outputs of an AI system. It is the main way to evaluate open-ended answers, where there is no single right string to match ([[evals]]).

**Common styles.**

- **Pointwise**: score one answer against a [[rubrics|rubric]], say 1 to 5 or pass/fail.
- **Pairwise**: show two answers, pick the better. Easier for models and people.
- **Reference-based**: compare the answer to a gold answer or to source documents ([[faithfulness]]).

**Why it matters.** Human review is slow and costly, and automatic metrics such as word overlap match human taste poorly on free text. A judge scales: it can run on every change ([[eval-ci]]) or on a sample of live traffic ([[online-evals]]) and help catch unsupported claims ([[hallucination-checks]]).

**Known biases.**

- **Position**: a preference for the first (or second) answer.
- **Length**: longer sounds better.
- **Self-preference**: favouring text in its own style.
- **Sycophancy** to confident wording ([[sycophancy]]).

**What it is not.** It is not ground truth. It is a cheaper, noisier stand-in for human judgement, useful only as far as it has been shown to agree with people on your task.

**How to think about it.** Treat the judge as a measuring instrument that must be calibrated. The calibration is a small set of human labels ([[golden-sets]]).

?? What makes an LLM judge worth trusting on your task?
- That it is the biggest model available.
- *Evidence that its scores agree with human judgements on a sample of your own cases.
- That it always replies confidently.
- That it is made by the same company as the model being tested.
>> Agreement with humans on your own data is the only proof a judge is measuring what you care about.

## 3
**Checking a judge by hand.** Take 100 answers. A person and the judge each mark pass or fail.

| | Judge pass | Judge fail |
|---|---|---|
| Human pass | 66 | 4 |
| Human fail | 9 | 21 |

- Agreement: $(66 + 21)/100 = 87\%$.
- Humans pass 70 of 100; the judge passes 75.

Raw agreement flatters, because two markers who pass most answers will often agree by chance. **Cohen's kappa** corrects for this. Chance agreement is $0.70 \times 0.75 + 0.30 \times 0.25 = 0.525 + 0.075 = 0.60$. Then

$$\kappa = \frac{0.87 - 0.60}{1 - 0.60} \approx 0.68$$

That is decent, not perfect. Look at the disagreements: the judge was too lenient on 9 answers (judge pass, human fail) and too harsh on 4. A lenient judge will overstate quality, so read those 9 and tighten the rubric.

**Testing for position bias.** Show pairs both ways round. If the judge picks "first" in 70% of cases when the answers are identical in quality, its pairwise scores cannot be trusted without swapping and averaging.

?? In the table, what does the number 9 represent?
- Answers both marked as failing.
- *Answers the judge passed but the human failed: the judge was too lenient.
- Answers the human passed but the judge failed.
- Answers neither marked.
>> The judge-pass, human-fail cell is where the judge overstates quality.

## 4
```python
JUDGE = """You are grading an answer to a question using only the context.
Rubric:
1. Every claim in the answer is supported by the context.
2. The answer addresses the question.
Think step by step in "reasoning", then give "verdict": "pass" or "fail".
Reply as JSON: {"reasoning": "...", "verdict": "pass|fail"}"""

def judge(question, context, answer):
    msg = f"Question: {question}\nContext: {context}\nAnswer: {answer}"
    return call_model(system=JUDGE, user=msg, temperature=0, schema=VerdictSchema)

def pairwise(q, a, b):
    ab = judge_pair(q, a, b)          # a shown first
    ba = judge_pair(q, b, a)          # swapped
    return "tie" if ab != swap(ba) else ab
```

The second function shows a standard defence against position bias: run both orders and call it a tie if the judge changes its mind ([[structured-output]] keeps the verdict parseable).

**Good practice.**

- **Binary or small scales** are more reliable than 1 to 10.
- **One criterion per judge call**, instead of one prompt with six jobs.
- **Reasoning before verdict**, with temperature near zero.
- **Show examples** of passes and fails ([[examples-in-prompt]]).
- **Use a judge from a different family** than the system under test where possible, to reduce self-preference.
- **Re-calibrate** whenever you change the judge model or rubric.

**Alternatives.** Programmatic checks where possible, small fine-tuned judge models for cost, and ensembles of several judges. Some teams also use judges on a sample of production traces with human review of the disagreements ([[tracing]]).

?? Why run a pairwise comparison in both orders?
- To double the cost.
- *To cancel out the judge's habit of favouring one position.
- Because judges only read left to right.
- To make answers longer.
>> If the verdict flips when the order flips, the preference came from position, not quality.

## 5
**The idea takes hold.** Zheng and colleagues (2023) introduced MT-Bench and Chatbot Arena and showed that a strong model judge could match human preferences about as well as humans match each other, while documenting position, length and self-preference biases. Wang and colleagues (2023) showed that simply swapping the order of two answers could flip a judge's verdict, and proposed ways to calibrate. Liu and colleagues (2023) proposed G-Eval, which has the judge write evaluation steps first and weights its score by the probability of each rating.

**Self-preference.** Panickssery and colleagues (2024) found that models rate their own outputs higher than those of others, and that this is linked to their ability to recognise their own text, which complicates using a model to improve itself ([[self-correction]]).

**Controlling for style.** Dubois and colleagues (2024) adjusted a popular automatic leaderboard to control for answer length, because longer answers were being rewarded, which made the ranking harder to game.

**Beyond humans.** As models get stronger, judging gets harder for people too. Using weaker judges or checkers to supervise stronger systems is a central problem of [[oversight]].

Open: judges that are reliable on subtle reasoning, hard to game by the system they grade, and checkable without large human effort.

?? What did Panickssery and colleagues (2024) find?
- Models always judge others more highly.
- *Models rate their own outputs higher than others' outputs, which makes self-judging risky.
- Judges ignore content entirely.
- Self-preference disappears in large models.
>> A judge favouring its own style can inflate scores when a model grades itself.

@@ faithfulness
say: Whether an answer says only what its retrieved sources support.
mixup: Faithful is not the same as true. An answer can be faithful to a source that is wrong, or true but unsupported by the sources it was given. Faithfulness only asks: did the answer stay within what the documents say?
real: In 2024 researchers at Stanford tested the AI research tools sold to lawyers by two major legal publishers, which use retrieval to answer from legal databases and are marketed as reducing errors. They found the tools still produced false or unsupported statements in roughly one in six to one in three test queries, even though they had the real law sitting in front of them. The paper, by Magesh and colleagues, was titled "Hallucination-Free?".

## 1
You ask a friend to answer a question using only the page in front of you, like an open-book exam where the book is the only source allowed. A good answer says what the page says. A bad answer sounds right but adds a detail that is not on the page: perhaps something the friend half-remembers, or just guesses.

**Faithfulness** is the measure of exactly this, for AI assistants that answer from your documents. It asks one question: does everything in the answer come from the sources the assistant was given?

It matters most where a made-up detail has a cost: a bank policy, a legal clause, a medical note. In those places, "sounds plausible" is not good enough. Every claim should trace back to a line you can point at.

?? What does faithfulness check?
- Whether the answer is polite.
- *Whether every claim in the answer is supported by the provided sources.
- Whether the answer is short.
- Whether the sources are written in English.
>> It is about staying inside what the documents actually say.

## 2
**Faithfulness** (also called groundedness) is the degree to which an answer's claims are supported by the retrieved passages it was given ([[rag]]). An unfaithful answer adds, changes or contradicts something the sources say.

It is a [[hallucination]] with the right source sitting right there: the model had the facts and still made something up, or blended in what it remembered from training.

**Why unfaithful answers happen.**

- The model mixes its own memory with the passage.
- The retrieved passage does not actually contain the answer, and the model fills the gap rather than saying so.
- Passages disagree, or the model merges two of them wrongly.
- Long contexts hide the key sentence.

**Related ideas, not to be confused.**

- **Factuality**: is the answer true in the world? A faithful answer to an out-of-date document is false but faithful.
- **Relevance**: does it answer the question?
- **Citation quality**: do the cited passages really support the cited claims?
- **Faithfulness of reasoning** is a different matter: whether a model's written reasoning reflects what drove its answer ([[cot-faithfulness]]).

**How to think about it.** Retrieval moves the risk. It reduces made-up facts, but creates a new test: did the model use what it found? Checking this is part of every serious retrieval system ([[hallucination-checks]], [[evals]]).

?? A faithful answer is based on an outdated policy document. Is the answer true?
- Yes, faithful always means true.
- *Not necessarily: it matches the source, but the source itself may be wrong or out of date.
- No, faithful answers are always false.
- It depends on the font.
>> Faithfulness compares the answer to the sources, not to reality.

## 3
**Scoring faithfulness by hand: break the answer into claims.**

Question: "What is the notice period for closing an account?" Retrieved passage: "Customers must give 30 days' written notice to close a current account. Fees for early closure of fixed deposits are set out in section 4."

Answer: "You need to give 30 days' written notice. There is no fee for closing a current account. Fixed deposits have early closure fees."

| Claim | Supported by the passage? |
|---|---|
| 30 days' written notice is needed | Yes |
| There is no fee for closing a current account | No: the passage says nothing about this |
| Fixed deposits have early closure fees | Yes |

Faithfulness score = supported claims / total claims $= 2/3 \approx 0.67$.

The unsupported claim is the dangerous one: it is plausible, stated confidently, and could cost a customer money. A good assistant would have said "the passage does not mention fees for closing current accounts".

**A tip for readers.** Highlight each claim and find its sentence. If you cannot find one, the claim does not belong. This is exactly what the automatic checkers try to do.

?? In the example, why is the fee claim a problem?
- It is too long.
- *It is stated confidently but the passage does not support it.
- It repeats an earlier claim.
- It is grammatically wrong.
>> Unsupported but plausible claims are the hardest to spot and the most harmful.

## 4
**Automatic checks.** The usual method splits the answer into claims, then checks each against the passages ([[llm-judge]]).

```python
def faithfulness(answer, passages):
    claims = split_into_claims(answer)            # an LLM call, or sentence splitting
    ctx = "\n\n".join(passages)
    verdicts = [entails(ctx, c) for c in claims]  # NLI model or LLM judge: supported / not
    return sum(verdicts) / max(len(verdicts), 1), [c for c, v in zip(claims, verdicts) if not v]
```

Options for `entails`:

| Method | Strength | Weakness |
|---|---|---|
| Natural-language-inference model | Fast, cheap | Struggles with long contexts and multi-step support |
| LLM judge with a rubric | Flexible, handles reasoning | Cost, bias, needs calibration |
| Embedding similarity | Very cheap | Poor: related is not supported |

The RAGAS toolkit (Es and colleagues, 2023) defines faithfulness as the share of claims in the answer that can be inferred from the retrieved context, which is the calculation above.

**Reducing unfaithfulness.**

- **Prompt**: "Answer only from the context. If it is not there, say you do not know."
- **Cite**: require a quote or passage id for each claim, and verify the cited text really contains it.
- **Better retrieval**: unsupported answers often start with missing passages ([[ranking]], [[hybrid-search]]).
- **Abstain**: reward "not found" in your evals.
- **Check, then repair**: a second pass flags and removes unsupported sentences.

**Failure modes.** Checkers share the biases of judges. Claims that need arithmetic or combining several passages are hard to verify. And a test set made only of questions that have answers will never test whether the system refuses properly, so include unanswerable questions.

?? Why include unanswerable questions in a faithfulness test set?
- To lower the scores.
- *To test whether the system admits the sources do not contain the answer instead of inventing one.
- Because they are easier.
- To test the tokeniser.
>> A faithful system must be willing to say "the documents do not say".

## 5
**Summaries first.** Maynez and colleagues (2020) studied neural summarisation and found that a large share of generated summaries contained content not supported by the source document, and that standard overlap metrics did not capture this. That work separated being faithful from being fluent or similar to a reference.

**Attribution.** Rashkin and colleagues (2021) proposed "attributable to identified sources" (AIS) as a standard: a human should be able to confirm that a statement is supported by a named source. Gao and colleagues (2023) built ALCE, a benchmark that scores both the fluency of answers with citations and whether the citations actually support the claims, and found that even strong models often failed to cite well.

**In real products.** The legal-research study by Magesh and colleagues (2024) showed that retrieval does not remove the problem: tools built to answer from legal databases still produced false or unsupported claims in a meaningful fraction of cases. This is why a retrieval step is not a substitute for checking.

**Training for it.** Some work trains models to cite as they write or to abstain when evidence is thin, for example by self-reflection during retrieval (Asai and colleagues, 2023, Self-RAG).

Open: reliable automatic detection of subtle unsupported claims, especially those that need reasoning across many documents; faithfulness over very long contexts; and how to measure it without a human reading every answer.

?? What did the 2024 study of legal research tools show?
- Retrieval removes all errors.
- *Tools that answer from legal databases still produced false or unsupported claims in a meaningful share of queries.
- Lawyers cannot use AI.
- The tools never cite sources.
>> Having the right documents available does not guarantee the answer stays within them.

@@ cost
say: Every token in and out costs time and money, so choosing the model, the prompt length and the format is an engineering trade-off.
mixup: Cost is not just the price on the pricing page. Output tokens usually cost several times more than input tokens, long prompts are paid for on every call, and the cheapest model per token can be the dearest per correct answer if you need retries.
real: When OpenAI released the GPT-3.5 Turbo model in its API in March 2023, it priced it at 0.002 US dollars per thousand tokens, which it said was ten times cheaper than its earlier GPT-3.5 models. Sixteen months later, in July 2024, its small model GPT-4o mini was listed at 0.15 US dollars per million input tokens and 0.60 per million output tokens, against the 30 and 60 US dollars per million that GPT-4 had cost at its launch in 2023. Prices per token have fallen quickly, while usage per product has grown.

## 1
Think of a taxi with the meter running. You pay for each kilometre, and for waiting time too. A short trip is cheap; a long one with many stops is dear. The meter does not care how important the trip felt.

Using an AI model through a service is the same. The meter counts **tokens**, the small pieces of text the model reads and writes. You pay for the tokens you send in, including any long instructions and documents, and for the tokens it writes back. A reply that takes longer to write also takes longer for the user to wait for.

So the choices you make, such as which model to use, how long the prompt is and how long the answer should be, change both the bill and the wait. **Cost and speed** is the habit of thinking about those choices on purpose, not after the invoice arrives.

?? Why does a very long prompt cost more?
- Longer prompts make the model cleverer.
- *You are charged per token sent in, so more text means a bigger bill on every call.
- The model is paid by the hour.
- Long prompts are taxed.
>> The meter counts every token, and a repeated long prompt is paid for each time.

## 2
**Cost and speed** describes what it takes, in money and waiting time, to get an answer from a model. Both are driven by [[tokens]] and by [[compute]].

**Where the money goes.**

- **Input tokens**: your instructions, examples, retrieved passages and chat history. Cheaper per token.
- **Output tokens**: the answer. Often three to five times pricier, because each is written one at a time.
- **The model you pick**: bigger models cost more per token and are slower.
- **Hosting**: if you run a model yourself, you pay for the [[gpu|GPUs]] whatever the traffic ([[self-hosting]]).

**Where the time goes.** First the wait for the first token, then roughly a fixed time per token after that, so long answers take longer ([[latency]]).

**The trade-off.** Quality, cost and speed pull against each other ([[quality-cost-speed]]). A big model might answer well but slowly and expensively. A small one is fast and cheap but errs more. Good engineering finds the cheapest setup that is good enough, which you can only tell with measurements ([[evals]]).

**Levers you control.** Shorter prompts; fewer retrieved passages; a smaller model for easy questions and a larger one for hard ones ([[model-routing]]); reusing repeated prompt parts ([[caching]]); asking for brief or [[structured-output|structured]] replies; sending non-urgent work in bulk ([[batch-api]]).

**How to think about it.** Cost per answer is the number that decides whether a product can survive ([[unit-economics]]).

?? Why can output tokens cost more than input tokens?
- Output is printed on better paper.
- *The model produces them one at a time, which uses more computing time per token than reading the prompt in one go.
- Input tokens are free.
- Because users read them.
>> Writing is sequential and memory-hungry, so output tokens carry a higher price.

## 3
**A worked cost.** An assistant answers staff questions. Each request sends 3,000 input tokens (instructions plus retrieved passages) and gets 300 output tokens. Use illustrative prices of 3 dollars per million input tokens and 15 dollars per million output tokens.

- Input: $3{,}000 \times 3 / 10^6 = 0.009$ dollars
- Output: $300 \times 15 / 10^6 = 0.0045$ dollars
- **Per answer: 0.0135 dollars**

At 100,000 answers a day that is 1,350 dollars a day, about 40,000 dollars a month.

**Now apply a lever.** Suppose 2,000 of the 3,000 input tokens are the same instructions every time, and a provider lets you cache them at a tenth of the usual input price (0.30 dollars per million).

- Fresh input: $1{,}000 \times 3 / 10^6 = 0.0030$ dollars
- Cached input: $2{,}000 \times 0.30 / 10^6 = 0.0006$ dollars
- Output unchanged: 0.0045 dollars
- **New total: 0.0081 dollars**, a 40% saving, with no change in quality.

**Speed.** If the model writes 50 tokens a second, a 300-token answer takes 6 seconds to finish. Streaming the words as they come makes it feel immediate ([[streaming]]).

**Watch for hidden costs:** retries, long chat histories resent on every turn, and agents that make many model calls per task ([[cost-per-task]]).

?? In the example, why did caching cut the cost by 40% and not 90%?
- The cache is broken.
- *Only the repeated input is discounted; the fresh input and the output still cost full price.
- Caching only works on output.
- Caches are always capped at 40%.
>> The discount applies to 2,000 of 3,300 tokens, and output is the biggest remaining cost.

## 4
**Counting before you pay.**

```python
import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
def cost(prompt, max_out, p_in=3.0, p_out=15.0):      # prices per million tokens
    n_in = len(enc.encode(prompt))
    return (n_in * p_in + max_out * p_out) / 1e6
```

Real responses report usage: most APIs return the input and output token counts, which you should log with every call ([[tracing]]).

**Levers, with typical effects.**

| Lever | What it does | Trade-off |
|---|---|---|
| Smaller or cheaper model | Large cut in cost and delay | Lower quality on hard cases |
| Model routing | Easy queries go to a small model | Needs a router that is itself accurate |
| Prompt caching | Large discount on repeated prefixes; providers have advertised cuts of up to about 90% on cached input | Prefix must be identical; short lifetime |
| Shorter context | Fewer retrieved chunks, summarised history | May drop needed facts |
| Output limits | Bounds worst-case cost | Truncated answers |
| Batch processing | Lower price for work that can wait | Not interactive |
| Self-hosting | Predictable cost at high load | You run the operations; idle GPUs still cost |

**Cascades.** Chen, Zaharia and Zou (2023), in FrugalGPT, showed that sending each question first to cheaper models and escalating only when a scorer was unsure could match a top model's accuracy on some tasks at a small fraction of the cost; they reported savings of up to 98% in their experiments.

**Failure modes.** Optimising price while ignoring quality; ignoring the cost of reasoning models, which write long hidden thoughts you pay for; unlimited agent loops; and prices changing under you, so keep model names and prices in config.

?? What did FrugalGPT show?
- Cheap models are always as good as expensive ones.
- *Sending questions to cheaper models first, and escalating only when needed, could cut cost a great deal at similar accuracy on some tasks.
- Caching removes the need for models.
- Models cannot be combined.
>> A cascade spends the big model's price only on the questions that need it.

## 5
**Cost curves.** Prices per token for a given quality level have fallen steeply, driven by better chips ([[ai-chips]]), smarter serving ([[paged-attention]], [[batching]], [[speculative]]), smaller models trained on more data ([[compute-optimal]]) and competition. The effect is that things that were too expensive become routine within a year or two.

**Pulling the other way.** Reasoning models spend many extra tokens thinking before they answer ([[test-time-compute]]), agents make many calls per task, and contexts keep growing. Cheaper tokens do not always mean cheaper tasks.

**Research on efficient inference.** Pope and colleagues (2022) analysed how to serve very large transformers efficiently, showing that memory traffic and batch size dominate cost in generation. Leviathan, Kalman and Matias (2023) and Chen and colleagues (2023) introduced speculative decoding, where a small model drafts tokens that a large model verifies in parallel, speeding generation without changing the output distribution. Kwon and colleagues (2023) introduced PagedAttention in vLLM, which manages cache memory like an operating system, raising throughput several times over earlier systems.

**Energy and the wider bill.** Tokens cost electricity, too ([[energy]]). Whole-system cost includes engineering time, evaluation, monitoring and the cost of mistakes.

Open: how to route work to the cheapest adequate model automatically and reliably; how to price reasoning; and how falling per-token prices will change what is worth building.

?? What does speculative decoding do?
- Makes the model guess answers without checking.
- *A small model drafts tokens and a large model checks them in parallel, speeding up writing without changing the result.
- Removes the need for GPUs.
- Cuts the prompt in half.
>> Verifying several drafted tokens at once costs about the same as writing one, so fast drafts save time.

@@ rag
say: Retrieval finds the most relevant passages from your own documents and puts them in the prompt, so the model answers from them.
mixup: Retrieval does not teach the model your documents; nothing in the model changes. It looks things up at question time and pastes them into the prompt, so the answer is only as good as what was found, and a model can still ignore or misread what it was given.
real: The name comes from a 2020 paper by Lewis and colleagues at Facebook AI Research, University College London and New York University, "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks". They paired a text-generating model with a searchable index of Wikipedia, so that for each question the system fetched passages first and wrote its answer from them. It set new state-of-the-art results on several open-domain question-answering tests, and the approach became the standard way to make assistants answer from private or fast-changing documents.

## 1
Picture an open-book exam, but with a very large library and a helpful librarian. You are asked a question. Before you write anything, the librarian runs off, finds the five pages most likely to hold the answer, and puts them on your desk. Now you write your answer from those pages.

**Retrieval** does this for an AI model. Your company's documents, thousands of them, sit in a searchable store. When someone asks a question, the system finds the few passages most relevant to it and pastes them into the prompt along with the question. The model then answers from what it has just been handed, rather than from memory alone.

That is why it works so well for things the model could never have learned: your policies, last week's report, a customer's file. If the documents change tomorrow, the answers change tomorrow, with no retraining.

?? Why can a retrieval assistant answer questions about a document written yesterday?
- The model was trained on tomorrow's news.
- *The system fetches the relevant passages at question time and puts them in the prompt.
- It guesses.
- It retrains every night on every document.
>> The knowledge arrives through the prompt, not through the model's weights.

## 2
**Retrieval-augmented generation (RAG)** is a pattern: search a collection of documents for passages relevant to the question, add them to the [[prompt]], and have the model answer using them.

**The pipeline.**

1. **Prepare (offline).** Read the documents ([[doc-parsing]]), cut them into chunks ([[chunking]]), turn each chunk into a vector ([[embedding]]), and store them with details such as date and owner ([[metadata]]) in an index ([[vector-db]]).
2. **Retrieve (per question).** Turn the question into a vector and find the nearest chunks ([[vector-search]]), often together with keyword search ([[hybrid-search]]).
3. **Rank.** Re-order the candidates and keep the best few ([[ranking]]).
4. **Generate.** Put the chosen passages in the prompt and ask the model to answer only from them, citing where.

**Why it matters.** It gives a model facts it never saw, keeps answers current, lets you show sources, and reduces made-up answers ([[hallucination]]). Most company assistants are built this way. Compared with [[fine-tuning]], it is easier to update and to audit ([[tune-or-retrieve]]).

**What it is not.** It is not a guarantee. Retrieval can miss the right passage, rank it low, or the model can ignore it ([[faithfulness]]).

**How to think about it.** Retrieval is a search engine whose reader is a language model. Its quality is mostly the quality of the search, and the best prompt cannot answer from passages that were never found. This is why the work is split across so many ideas, from [[query-rewriting]] to [[retrieval-metrics]] to [[context-engineering]].

?? A RAG assistant gives a wrong answer. The right passage exists in the store but was not retrieved. Where is the fault?
- The model's vocabulary.
- *The search step: the system never showed the model the passage it needed.
- The font of the document.
- The temperature.
>> The model can only answer from what it is shown, so a retrieval miss is a failure of search.

## 3
**Retrieval by hand.** Imagine each chunk and the question reduced to two numbers (real systems use hundreds or thousands), with length 1 so that the dot product is the cosine similarity ([[similarity]]).

Question vector $q = (0.8,\ 0.6)$.

| Chunk | Content | Vector | $q \cdot v$ |
|---|---|---|---|
| A | Notice period for closing an account | (0.6, 0.8) | $0.48 + 0.48 = 0.96$ |
| B | Opening hours | (1.0, 0.0) | 0.80 |
| C | Complaints procedure | (0.0, 1.0) | 0.60 |
| D | Dress code | (-0.6, 0.8) | $-0.48 + 0.48 = 0.00$ |

Take the top two: A and B. B is only loosely relevant, which is why a second stage, a reranker that reads the question and passage together, often re-orders results before the final cut ([[ranking]]).

**The prompt that results.**

```
Answer using only the passages below. If they do not contain the answer, say so.
[1] Customers must give 30 days' written notice to close a current account...
[2] Branches are open 9 to 5 on weekdays...
Question: How long is the notice period for closing an account?
```

**Budget.** Five chunks of about 300 tokens each add 1,500 tokens to every call, which affects cost and speed ([[cost]]). More passages is not always better: irrelevant ones distract the model.

?? In the example, why might a reranker still be useful after the first search?
- It makes vectors longer.
- *It reads question and passage together and can fix the order, pushing loosely related passages down.
- It deletes the documents.
- It trains the model.
>> The first search is fast and rough; the reranker is slower but more accurate on a short list.

## 4
```python
def answer(question, k_search=30, k_keep=5):
    qv = embed(question)
    cands = vector_index.search(qv, k=k_search, filter={"team": user.team})   # permissions
    cands += keyword_index.search(question, k=k_search)                       # hybrid
    top = rerank(question, dedupe(cands))[:k_keep]
    prompt = build_prompt(question, top)
    return llm(prompt)
```

**What settings and choices matter.**

| Stage | Typical choices | Common failure |
|---|---|---|
| Chunking | 200 to 800 tokens, some overlap, split on headings | Answers cut across chunks |
| Embedding model | A search-tuned model ([[embedding-models]]) | Wrong domain or language |
| Index | Approximate nearest neighbours ([[ann]]) | Low recall to gain speed |
| Retrieval | Hybrid of vectors and keywords | Exact codes and names missed by vectors |
| Rerank | Cross-encoder, 20 to 100 candidates in, 3 to 10 out | Added delay |
| Prompt | Order, citations, "say if not found" | Model ignores or misquotes passages |

**Evaluate each stage separately.** Retrieval: is the right passage in the top k? ([[retrieval-metrics]]). Generation: is the answer faithful and complete? ([[faithfulness]], [[evals]]). Without this split you cannot tell whether to fix the search or the prompt.

**Security.** Retrieved text enters the prompt, so a malicious document can try to give the model instructions ([[prompt-injection]], [[poisoning]]). Filter by the user's permissions before retrieval, not after ([[metadata]]).

**Variants.** Rewriting the question first ([[query-rewriting]]); retrieving over linked facts ([[graph-rag]]); letting an agent decide when and what to search ([[agent]]).

?? Why evaluate retrieval and generation separately?
- It is required by law.
- *If the answer is wrong, you need to know whether the search missed the passage or the model misused it.
- Generation has no failure modes.
- Retrieval cannot be measured.
>> Different faults need different fixes, and one score hides which is to blame.

## 5
**Origins.** Dense retrieval for question answering (Karpukhin and colleagues, 2020) showed that learned vectors could beat keyword search on open-domain questions; Lewis and colleagues (2020) joined retrieval to a generator. Retrieval-based models were scaled in Atlas (Izacard and colleagues, 2022) and RETRO (Borgeaud and colleagues, 2022), which retrieved from a database of trillions of tokens to help a smaller model match much bigger ones.

**Long contexts do not make retrieval obsolete.** Liu and colleagues (2023), in "Lost in the Middle", found that models use information at the start and end of a long prompt better than information buried in the middle, so more text can make answers worse. Context windows are growing ([[long-context]]), but cost and accuracy still favour sending only what is needed.

**Better pipelines.** Anthropic (2024) reported that adding a short, generated description of each chunk's place in its document before indexing, combined with keyword search and reranking, cut failed retrievals by about two-thirds in their tests. Self-RAG (Asai and colleagues, 2023) trains a model to decide when to retrieve and to critique its own use of passages. Graph-based retrieval (Edge and colleagues, 2024) builds a knowledge graph to answer questions about a whole corpus ([[graph-rag]]).

**Merging with agents.** Retrieval is becoming a tool that an agent calls repeatedly: search, read, check, search again ([[research-agents]]).

Open: how to measure end-to-end quality cheaply; how to retrieve for questions that need many documents combined; and how to give models memory without copying everything into the prompt ([[memory]]).

?? What did "Lost in the Middle" (Liu and colleagues, 2023) find?
- Models read the middle of a prompt best.
- *Models use information at the start and end of a long prompt better than information in the middle.
- Long prompts always improve accuracy.
- Models ignore the question.
>> Position in the prompt affects how well information is used, so more context is not always better.

@@ in-context
say: Models pick up a new task from examples in the prompt, with no change to their parameters.
mixup: In-context learning is not learning in the usual sense: the weights never change and nothing carries over to the next conversation. It is also not guaranteed to be real task learning; sometimes the model just recognises a familiar task, and sometimes it is copying patterns.
real: The Kalamang language is spoken by fewer than 200 people in Indonesia and has almost no text online. Researchers built a test (Tanzer and colleagues, 2023) in which a model is given a grammar book and a short word list for Kalamang in its prompt and then asked to translate. In Google's 2024 report on Gemini 1.5 Pro, with its very long context, the model translated English into Kalamang at a level the report described as similar, on average, to a person who had learned from the same materials. It had never been trained on the language; it learned from the prompt.

## 1
Hand a new colleague a crumpled note that says: "Customer A → Gold. Customer B → Silver. Customer C → Gold." Then ask: "What about Customer D?" and give a few facts about D. Your colleague studies the note, spots the rule, and answers. Nobody trained them. They just looked at what was in front of them and figured out the pattern.

A language model can do the same thing. Put a handful of examples in its prompt, and it will often work out the task and apply it to a new case, even a task it was never specifically trained for. This is **in-context learning**: learning that happens inside the prompt, while the model is reading it.

The strange part is that nothing in the model is changed. When the conversation ends, the "lesson" is gone. The model reads the examples and uses them in the moment, like reading a recipe while you cook.

?? After in-context learning, what has changed inside the model?
- Its weights, permanently.
- *Nothing: the learning exists only while the examples are in the prompt.
- Its vocabulary.
- Its name.
>> The model's parameters are untouched; the examples work through the text it reads.

## 2
**In-context learning (ICL)** is a model's ability to perform a task from a description or examples given in the prompt, without any update to its parameters ([[examples-in-prompt]]).

**What it looks like.**

- Show a few labelled examples and get the next one labelled.
- Include a new word with its definition and have the model use it.
- Paste a manual or a table and ask questions about it.
- Show a format and have the model follow it.

**Why it matters.** It makes models flexible: one model can do thousands of tasks, switched by the prompt. It is why [[prompt|prompting]] works at all, why you can teach a model about your documents by pasting them in ([[rag]]), and why long context windows matter ([[long-context]]).

**What it is not.** It is not [[fine-tuning]], which changes the weights. In-context learning is temporary, costs tokens each time, and is limited by the length of the prompt. It is also not memory: it vanishes at the end of the conversation ([[memory]]).

**How to think about it.** Training is learning to learn; in-context learning is the result of that: a model that has seen so many patterns during [[pretraining]] that it can pick up a new one on the fly from a few clues. It comes from showing examples ([[examples-in-prompt]]), but how and why it works inside a [[transformer]] is still an open research question.

?? Which statement is true of in-context learning?
- It permanently teaches the model new skills.
- *It lets a model use new information in the prompt, but only for as long as it stays in the prompt.
- It only works for images.
- It needs a special training run each time.
>> It is learning without changing weights, so it lasts only as long as the text does.

## 3
**A tiny in-context task: learning a line.** The prompt shows examples of an unknown rule:

```
x = 1 → y = 2
x = 2 → y = 4
x = 3 → y = 6
x = 5 → y = ?
```

You see the rule $y = 2x$ and answer 10. A model trained on lots of text, including many number patterns, does the same.

**What "learning" could mean here, by hand.** Fit a slope $w$ so that $y \approx wx$ using the examples. The best least-squares slope is

$$w = \frac{\sum x_i y_i}{\sum x_i^2} = \frac{1\cdot 2 + 2 \cdot 4 + 3 \cdot 6}{1 + 4 + 9} = \frac{28}{14} = 2$$

so the prediction for $x = 5$ is $2 \times 5 = 10$.

Remarkably, researchers have shown that transformers trained on many such small problems end up behaving as if they ran this fit inside a single forward pass: read the examples, compute a slope, apply it. Nobody coded a fitting routine; it emerged from training.

**What gets learned from examples.** Three things mix together:

1. **The task**: what to do (label sentiment, translate).
2. **The format**: how to present the answer.
3. **The mapping**: which input leads to which output.

Examples usually carry all three, but experiments suggest large models rely on each to different extents.

?? In the line-fitting example, what slope do the three examples give, and what is y when x = 5?
- Slope 1, y = 5.
- Slope 3, y = 15.
- *Slope 2, y = 10.
- Slope 28, y = 140.
>> The least-squares slope is 28/14 = 2, so y = 2 × 5 = 10.

## 4
**Experiment: does a model learn the mapping or just the format?** Run the same prompt with correct labels, then with deliberately shuffled labels, and compare accuracy.

```python
import random
def make_prompt(train, test_x, shuffle_labels=False):
    labels = [y for _, y in train]
    if shuffle_labels:
        random.shuffle(labels)
    shots = "\n".join(f"Input: {x}\nLabel: {y}" for (x, _), y in zip(train, labels))
    return f"{shots}\nInput: {test_x}\nLabel:"

# acc_true = accuracy(model, make_prompt(train, x) for x in test)
# acc_shuf = accuracy(model, make_prompt(train, x, True) for x in test)
```

Results depend on the model and task. Min and colleagues (2022) saw small drops for many classification tasks with shuffled labels, which suggests the model was using the examples for format and label set. Larger models, however, follow flipped labels more faithfully, using the mapping (Wei and colleagues, 2023).

**Practical points.**

- **Examples count, order counts**, and the number of examples has diminishing returns.
- **Context length** limits how many examples fit, and each costs tokens ([[cost]]).
- **Many-shot** prompts with hundreds of examples can approach the quality of fine-tuning on some tasks, at higher cost per call.
- **Induction heads**: attention heads that find an earlier copy of the current token and predict what followed it (Olsson and colleagues, 2022). They are strongly linked to in-context learning in small transformers ([[attention]]).
- **Failure modes**: the model copies surface patterns, over-weights the last example, or is thrown by a misleading one ([[hallucination]]).

If you need reliability at scale, test it ([[evals]]) and consider [[fine-tuning]] or a [[lora|LoRA adapter]] once you have enough good examples.

?? What did Min and colleagues (2022) observe when they shuffled the labels in the examples?
- Accuracy always fell to zero.
- *On many classification tasks accuracy dropped only slightly, suggesting examples mostly teach format and label set.
- The model refused to answer.
- The model's weights changed.
>> Models can pick up the format and the options from examples even when the labels are wrong.

## 5
**What is going on inside?** Several explanations compete, and they may all be partly right.

- **Pattern copying.** Olsson and colleagues (2022) identified induction heads in attention, which match the current context to an earlier part of the prompt and copy what came next. Their appearance during training coincides with a sudden jump in in-context ability.
- **Learning algorithms in the forward pass.** Garg and colleagues (2022) trained transformers from scratch to do in-context regression on random functions and found they matched the performance of classic algorithms such as least squares. von Oswald and colleagues (2023) showed that a simplified attention layer can implement a step of gradient descent on the examples, and that trained models can resemble this ([[gradient-descent]]).
- **Bayesian inference.** Xie and colleagues (2022) argued that a model trained on documents with hidden shared topics learns to infer which "task" the prompt belongs to ([[bayes]]).
- **Task recognition versus task learning.** Pan and colleagues (2023) separated using examples to recognise a task the model already knows from genuinely learning a new input-output mapping, finding both occur, with learning more common in larger models.

**Scale of context.** With very long contexts, models can learn from whole manuals, as in the Kalamang translation test, and from many-shot examples (Agarwal and colleagues, 2024).

Open: what the real mechanism is in large models; why in-context learning fails in brittle ways, such as sensitivity to order; and whether in-context learning can be made as reliable and as sample-efficient as training.

?? What did Garg and colleagues (2022) show?
- Transformers cannot learn anything in context.
- *Transformers trained for the purpose can learn simple function classes, such as linear regression, from examples in the prompt, matching classic algorithms.
- Fine-tuning is impossible.
- Attention has no effect on in-context learning.
>> It demonstrates that in-context learning can implement real learning procedures, not just copying.

@@ lora
say: Freezing the model and training small add-on matrices instead: a fraction of the cost and memory.
mixup: LoRA is not a smaller model and not a compression of the model. The full model is still there, unchanged; the adapter is a small set of extra numbers that nudges it. LoRA also does not always match full fine-tuning, especially when the job is to learn a lot of new knowledge.
real: In 2021 Hu and colleagues at Microsoft introduced LoRA (low-rank adaptation). Applied to the 175-billion-parameter GPT-3, they reported that it cut the number of trainable parameters by about 10,000 times and the graphics-card memory needed by about three times compared with full fine-tuning, while matching or beating its quality on the tasks they tried. Because the adapter is tiny, one copy of the base model can serve many customised versions.

## 1
Imagine a huge, finely made instrument, say a grand organ with thousands of pipes. To make it suit a new concert hall, you could rebuild every pipe. Or you could leave the organ alone and fit a small set of dials that nudges the sound a little: slightly brighter here, slightly softer there. The dials are cheap, fit in a suitcase, and can be swapped for a different hall tomorrow.

**LoRA** does this to an AI model. The model's billions of numbers stay frozen. Next to each big block of numbers, LoRA attaches a pair of very thin blocks of numbers, the dials, and only those are trained. When the model runs, the dials add a small adjustment to what the big blocks would have done.

Because only the dials are trained, you need far less memory and time, and the result is a small file that you can keep, share or swap.

?? What does LoRA actually train?
- Every number in the model.
- *Only a small set of extra numbers added beside the frozen model.
- A brand-new model from scratch.
- The tokeniser.
>> The original weights are frozen; the adapter holds all the learning.

## 2
**LoRA (low-rank adaptation)** is a method of [[fine-tuning]] in which the pretrained weights are frozen and, for chosen weight [[matrix|matrices]], a small update is learned as the product of two thin matrices.

**The key idea.** A weight matrix $W$ of size $d \times d$ is big. The change needed to adapt it to a new task is often simple, which means it can be approximated by a [[low-rank]] matrix: one built from just a few directions. Instead of learning $d \times d$ changes, learn $\Delta W = BA$, where $B$ is $d \times r$ and $A$ is $r \times d$, with a small rank $r$ such as 8 or 16.

**What you get.**

- **Far fewer trainable numbers**, often well under 1% of the model.
- **Much less memory**, since optimiser state is kept only for the adapter.
- **Small files**: an adapter is megabytes, not gigabytes.
- **Swappable**: many adapters can sit beside one base model ([[multi-lora]]).
- **No extra delay** if you merge the adapter into the weights for serving.

**What it is not.** It is not a way to run models more cheaply; it makes training cheaper. It is also not a different model family. The same idea with a [[quantisation|compressed]] base model is QLoRA ([[qlora]]).

**How to think about it.** Pretraining stores broad knowledge; adapting to a task asks only for a small correction, and LoRA is a bet that the correction is low-rank. This connects linear algebra ([[matrix]], [[low-rank]], [[svd]]) to a practical tool for [[tune-or-retrieve|shaping behaviour]]. It is the standard way to make [[instruction-tuning]] and style changes affordable.

?? Why is a LoRA adapter so small compared with the full weight matrix?
- It deletes most of the model.
- *It stores two thin matrices whose product approximates the change, rather than a full-size update.
- It uses smaller numbers.
- It stores only the biases.
>> A d × d update is replaced by d × r and r × d pieces, with r far smaller than d.

## 3
**Counting the savings.** One weight matrix with $d = 4{,}096$ and rank $r = 8$:

- Full update: $4{,}096 \times 4{,}096 = 16{,}777{,}216$ numbers.
- LoRA: $B$ has $4{,}096 \times 8 = 32{,}768$ and $A$ has $8 \times 4{,}096 = 32{,}768$, so $65{,}536$ in total.
- Ratio: $65{,}536 / 16{,}777{,}216 \approx 0.39\%$.

For a 7-billion-parameter model with 32 layers, adapting the four attention matrices (query, key, value, output) in each layer: $32 \times 4 \times 65{,}536 \approx 8.4$ million trainable numbers. That is about 0.12% of 7 billion.

**Why memory falls so much.** Training with the Adam optimiser in mixed precision needs about 16 bytes per trainable number (weights, gradients and two optimiser values, a common estimate). Full fine-tuning of 7 billion numbers: about 112 GB. With LoRA, the frozen weights need just 14 GB at 16-bit precision, and the adapter's training state is a rounding error: about 8.4 million × 16 bytes ≈ 134 MB. The rest is the memory for activations, so one large graphics card is enough.

**How the update is applied.** The layer computes

$$h = Wx + \frac{\alpha}{r} B A x$$

where $\alpha$ is a scale factor. $B$ starts at zero, so at the start of training the adapter changes nothing and the model behaves exactly as before.

**Try it by hand.** With $d = 3$, $r = 1$, $B = (1, 0, 2)^{\top}$ and $A = (0, 1, 0)$, $BA$ has a single non-zero column. The rank of $BA$ is 1, however large $d$ is.

?? How many numbers does a LoRA adapter have for one 4,096 × 4,096 matrix at rank 8?
- 8
- 32,768
- *65,536
- 16,777,216
>> B and A each hold 4,096 × 8 = 32,768 numbers, so 65,536 together.

## 4
```python
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM
base = AutoModelForCausalLM.from_pretrained(MODEL_NAME, torch_dtype="bfloat16")
cfg = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                    "gate_proj", "up_proj", "down_proj"],     # attention and MLP
    task_type="CAUSAL_LM",
)
model = get_peft_model(base, cfg)
model.print_trainable_parameters()
# train as usual, then:
model.save_pretrained("my-adapter")              # megabytes
merged = model.merge_and_unload()                # fold the adapter into the weights
```

**Settings and what they do.**

| Setting | Typical values | Effect |
|---|---|---|
| Rank $r$ | 8 to 64 | Capacity of the update; higher learns more, costs more |
| Alpha | often $r$ or $2r$ | Scales the update strength |
| Target modules | attention only, or attention plus MLP | More targets, more capacity |
| Learning rate | around $10^{-4}$ to $3 \times 10^{-4}$ | Higher than for full fine-tuning |
| Dropout | 0 to 0.1 | Regularisation on small data |

**Trade-offs.**

- Applying LoRA to all layers, including the feed-forward ones, usually works better than attention only.
- **Capacity**: for large new bodies of knowledge, or very different tasks, a low rank can underfit.
- **Merging** removes serving overhead; keeping adapters separate lets you swap them per request ([[multi-lora]]).
- Quantising the frozen base to 4 bits, as QLoRA does, lets large models be tuned on one GPU ([[qlora]]).
- **Debugging**: check that loss falls, compare with the base model on a held-out set ([[evals]]), and check for forgetting of general skills. Watch for data errors first; most failed fine-tunes are data problems ([[ft-data]]).

?? Why does merging an adapter into the weights remove serving overhead?
- Merged models are smaller.
- *The update BA is added into W once, so running the model needs no extra matrix products.
- Merging deletes the base model.
- It makes the learning rate smaller.
>> After merging, W + BA is just a normal weight matrix.

## 5
**Why low rank?** Aghajanyan and colleagues (2020) showed that fine-tuning large pretrained models can be done in a surprisingly small random subspace, which gave the intuition that the useful changes have low "intrinsic dimension". Hu and colleagues (2021) turned that into LoRA.

**What it gives up.** Biderman and colleagues (2024), in "LoRA Learns Less and Forgets Less", compared LoRA with full fine-tuning on code and maths and found that LoRA usually learned less on the new domain, but also forgot less of the base model's general abilities, and that full fine-tuning learned weight changes of much higher rank than typical LoRA settings. A 2025 report from Thinking Machines (Schulman and colleagues) found that when applied to all layers with enough capacity, LoRA can match full fine-tuning on many post-training tasks, especially smaller datasets and reinforcement learning, but falls behind when the data is large compared with the adapter's capacity.

**Variants.** QLoRA (Dettmers and colleagues, 2023) tuned a 65-billion-parameter model on one 48 GB card by using a 4-bit base. DoRA (Liu and colleagues, 2024) splits each weight into a size and a direction and applies LoRA to the direction. S-LoRA (Sheng and colleagues, 2023) showed how to serve thousands of adapters on one GPU by paging them in and out of memory ([[multi-lora]]).

**Beyond fine-tuning.** Adapters can be merged, averaged or added to move between skills ([[model-merging]]).

Open: how to choose rank and layers without trial and error; how to add real new knowledge with low-rank updates; and how adapters interact when combined.

?? What did Biderman and colleagues (2024) conclude about LoRA compared with full fine-tuning?
- LoRA learns more and forgets more.
- *LoRA usually learned less on the new domain but also forgot less of the original abilities.
- They are identical in all cases.
- LoRA cannot be used for code.
>> The low-rank limit restricts both how much is learned and how far the model drifts.

@@ tune-or-retrieve
say: Retrieval adds knowledge; fine-tuning shapes behaviour. Most problems need the first, some need both.
mixup: Fine-tuning is not a way to "upload" your documents into a model, and retrieval is not a way to change how a model writes. The two solve different problems, which is why the choice is not either-or.
real: In 2024 Gekhman and colleagues studied what happens when you fine-tune a model on facts it did not already know. They found that the model learned those new facts much more slowly than facts it already knew, and that as it did learn them, its tendency to produce wrong answers on other questions rose steadily. Fine-tuning on new knowledge, in other words, did not just add facts: it nudged the model towards making things up.

## 1
You are setting up a new hire at a law firm. Two things could be missing.

- **Knowledge**: she doesn't know today's client details, this month's rules, or where last year's contract is filed.
- **Habits**: she writes in a chatty style, but the firm's letters must be formal, short and laid out in a fixed way.

For knowledge, you don't make her memorise the filing cabinet. You teach her to look things up, and let her check the cabinet every time. For habits, looking things up won't help; she needs practice writing letters in the firm's style, until it becomes natural.

AI models are the same. **Retrieval** is the filing cabinet: it brings the right facts into the prompt when needed. **Fine-tuning** is practice: it changes how the model behaves. When a problem is "the model doesn't know our facts", retrieve. When it is "the model doesn't act the way we need", fine-tune. Many projects need both.

?? A model writes in the wrong tone for your company, but knows the facts. What fits best?
- Retrieval, to add documents.
- *Fine-tuning (or a better prompt), to change style and behaviour.
- Neither; tone cannot change.
- Making the model larger.
>> Style and habits are behaviour, which fine-tuning shapes.

## 2
**Fine-tune or retrieve?** is the decision about how to adapt a model to your needs. The short rule: **retrieval adds knowledge; fine-tuning shapes behaviour**.

**Retrieval ([[rag]])** is the right tool when:

- facts change often (prices, policies, news),
- answers must be traceable to a source,
- different users may see different documents (permissions),
- you need to correct or remove information quickly.

**Fine-tuning ([[fine-tuning]])** is the right tool when:

- you need a consistent style, tone or output format,
- you have a narrow task that you want a small, cheap model to do well,
- the same long instructions are costing you tokens on every call,
- you want a skill the model lacks, such as a specialised notation.

**Before either, try the prompt.** A clear prompt with a few examples ([[examples-in-prompt]]) solves many problems at no training cost.

**Both together.** A common design fine-tunes a model to follow your format and to use retrieved passages well, then retrieves the facts at answer time.

**Why the confusion arises.** Both seem to "teach the model about your data", but they work differently. Retrieval puts facts in front of the model for this answer only. Fine-tuning changes the weights, which makes the knowledge hard to update, hard to attribute and unreliable for exact details.

**How to think about it.** Ask what is wrong. If the answer is "it doesn't know X", you have a knowledge problem. If "it knows but does it wrongly", you have a behaviour problem. Most real projects begin with retrieval, as the first step towards [[context-engineering]], and add fine-tuning only for style or format.

?? A company's product prices change weekly and must be quoted exactly. What is the better approach?
- Fine-tune weekly.
- *Retrieve the current price list at answer time.
- Never answer price questions.
- Train a new model from scratch.
>> Retrieval always reads the latest version and can cite it; fine-tuning would go stale.

## 3
**A decision walk-through with three real-style cases.**

| Case | What is missing? | Choice |
|---|---|---|
| A. Staff ask questions about a 400-page HR policy that is updated each quarter | Knowledge that changes | Retrieval |
| B. A support bot must always reply in 3 lines, in the brand's voice, as JSON | Behaviour and format | Prompt first, then fine-tune if needed |
| C. A legal assistant must follow house style and answer from the latest case files | Both | Fine-tune for style, retrieve for facts |

**Cost reasoning for case B.** Suppose the long instructions plus examples take 1,500 tokens on every call, and you make 1,000,000 calls a month. That is 1.5 billion input tokens a month. If fine-tuning lets you cut the prompt to 200 tokens, you save 1.3 billion tokens a month. At an illustrative price of 3 dollars per million input tokens, that is about 3,900 dollars a month, which may justify a one-off tuning cost ([[cost]]). Prompt caching could save much of the same money without any training ([[caching]]), so check that first.

**Cost reasoning for case A.** Fine-tuning on the policy means retraining each quarter, a risk of wrong details, and no way to show which clause an answer came from. Retrieval costs a few hundred extra tokens per question and updates the moment a document does.

?? Which situation most clearly calls for fine-tuning rather than retrieval?
- Answering questions about this morning's news.
- *Making a small model always reply in a fixed format and house style.
- Quoting a changing price list.
- Citing clauses of a contract.
>> Format and style are behaviours; changing facts and citations call for retrieval.

## 4
**A practical sequence.**

1. **Write evals first** ([[evals]]): 50 to 200 real questions with checks for facts, style and format.
2. **Prompt baseline**: best instructions plus a few examples.
3. **Add retrieval** if failures are "it didn't know" or "it made up a detail" ([[faithfulness]], [[hallucination]]).
4. **Fix the retrieval itself** before reaching for training ([[retrieval-metrics]]).
5. **Fine-tune** if failures are about format, tone or a narrow skill that prompts cannot fix ([[lora]]). Use a few hundred to a few thousand clean examples ([[ft-data]]).
6. **Re-run the evals** after each step. Keep what moves the score.

```python
# Pseudo-code: choosing by the failure type found in error analysis
from collections import Counter
# label each failure: "missing fact", "wrong format", "wrong tone" or "bad reasoning"
counts = Counter(label(case) for case in failures)
# Mostly missing facts -> retrieval; mostly format or tone -> fine-tuning; reasoning -> bigger model
```

Decide by counting, not by instinct ([[error-analysis]]).

**Comparison.**

| | Retrieval | Fine-tuning |
|---|---|---|
| Updates | Instant: edit a document | Retrain |
| Sources | Can cite | Cannot |
| Per-user permissions | Possible ([[metadata]]) | Not possible: the weights are shared |
| Exact facts | Strong | Weak and unreliable |
| Style and format | Weak | Strong |
| Delay and cost per call | Longer prompts | Shorter prompts |
| Upfront work | Index and search pipeline | Data and training |

**Failure modes.** Fine-tuning on facts, then discovering that the model confidently misquotes them. Retrieval of the wrong passage. Fine-tuning and weakening safety behaviour ([[safety-training]]). Skipping evals, so you can't tell if you helped.

?? Why can a fine-tuned model not respect each user's document permissions?
- It forgets users.
- *Its weights are shared by everyone, so knowledge baked in cannot be shown to some users and hidden from others.
- Permissions are only for databases.
- It is too small.
>> Retrieval can filter documents per user at question time; weights cannot.

## 5
**Evidence on adding knowledge.** Ovadia and colleagues (2023) compared fine-tuning with retrieval for adding knowledge to models and found retrieval consistently better, including for facts that were new to the model; fine-tuning on unfamiliar facts helped little. Kandpal and colleagues (2023) showed that models struggle to learn facts that appear rarely in their training data, which is the situation a fine-tune on a small corpus puts them in. Gekhman and colleagues (2024) found that new facts are learned slowly and push the model towards hallucination.

**Hybrid designs.** RAFT (Zhang and colleagues, 2024) fine-tunes a model to answer from retrieved documents while ignoring irrelevant ones, so the two methods help each other.

**A moving boundary.** Long context windows ([[long-context]]) let you paste whole document sets into the prompt; cached prompts make that cheaper ([[caching]]). Better retrieval, including agents that search repeatedly, keeps shifting the balance towards retrieval for knowledge ([[agent]]). Meanwhile, cheaper tuning ([[lora]]) makes style adaptation easy.

**Other ways to put knowledge in weights.** [[continued-pretraining]] on large domain corpora works better than small-scale fine-tuning for deep domain knowledge, at much higher cost, and model editing methods try to change single facts.

Open: how to inject new knowledge into weights reliably; how to combine memory in weights, retrieved context and long context; and how to decide automatically which is best for each question.

?? What did Gekhman and colleagues (2024) find about fine-tuning on facts new to the model?
- The model learned them faster than known facts.
- *The model learned them slowly, and as it did, its tendency to hallucinate rose.
- Nothing changed.
- It forgot every old fact.
>> Teaching unfamiliar facts by fine-tuning can encourage making things up.

@@ self-hosting
say: Running an open model on your own GPUs: control and privacy, in exchange for doing the operations yourself.
mixup: Self-hosting is not automatically cheaper or more private-by-magic. You get control over where data goes, but you also take on the work of keeping GPUs busy, models updated and the service running, and an idle GPU costs as much as a busy one.
real: On 18 July 2023 Meta released Llama 2, a family of language models with sizes from 7 billion to 70 billion parameters, with the weights free to download for research and for most commercial uses under a community licence. Within days companies and universities were running it on their own servers. In July 2024 Meta released Llama 3.1, including a 405-billion-parameter version, and other labs, such as DeepSeek in China, have since released large open-weight models too. This is what made self-hosting a realistic option for organisations that could not send data to an outside provider.

## 1
There are two ways to get hot meals at the office. You can order from a restaurant: no kitchen to run, but your orders leave the building, you pay per dish, and the menu is theirs. Or you can build your own canteen: you choose the menu, and everything stays in house, but you must buy the stoves, hire the cooks, and pay them even on quiet days.

**Self-hosting** a model is the canteen. Instead of sending questions to someone else's AI service, you download a model whose weights are openly shared, put it on computers you control, and run it yourself.

People do it for control: sensitive data never leaves their walls, they decide when the model changes, and the service works with no internet. The price is work. Someone has to keep the machines running, the model fast, and the lights on.

?? What is the main trade you make when you host a model yourself?
- You get a smarter model for free.
- *You gain control and privacy, and take on the work of running everything.
- You avoid needing GPUs.
- You give up the ability to change anything.
>> Self-hosting moves both the control and the operational burden to you.

## 2
**Self-hosting** means running a language model on infrastructure you control, such as your own servers or rented cloud GPUs, rather than calling a provider's [[llm-api|API]]. It needs a model whose weights you are allowed to download ([[open-weights]]).

**What you run.**

- **The model weights**: files of billions of numbers.
- **A serving engine**: software that loads them onto [[gpu|GPUs]] and answers requests quickly ([[serving-engines]]), such as vLLM.
- **Everything around it**: a gateway ([[gateway]]), monitoring, [[autoscaling]], security, logging.

**Why do it.**

- **Data control**: prompts and documents stay inside your boundary ([[residency]], [[personal-data]]).
- **Regulation and sovereignty**: some sectors and governments require it ([[sovereign-ai]], [[on-prem]]).
- **Customisation**: you can [[fine-tuning|fine-tune]] and quantise the model.
- **Predictable cost at scale**: steady, heavy use can be cheaper per token.
- **Independence**: no price changes or retirements of a model you rely on.

**Why not.**

- Best open models are strong but may trail the very best closed ones on some tasks.
- GPUs are expensive and costly when idle.
- You need skilled operations people, and you carry security and uptime yourself.

**How to think about it.** Self-hosting is [[local-models|running a model locally]] scaled up to a service: the same weights, with serving, scheduling and reliability added. It sits beside other options in [[quality-cost-speed]].

?? Which is a good reason to self-host a model?
- It is always cheaper at low traffic.
- *Prompts containing sensitive data must not leave your own infrastructure.
- It needs no engineering effort.
- Open models are always better than closed ones.
>> Control over where data goes is the most common reason, especially in regulated industries.

## 3
**Sizing a deployment by hand.** Take a 70-billion-parameter model.

**Weights.** At 16-bit precision each parameter takes 2 bytes: $70 \times 10^9 \times 2 = 140$ GB. At 8-bit, 70 GB. At 4-bit, about 35 GB ([[quantisation]]).

**The conversation memory.** Each token a model has already seen leaves a cache of keys and values ([[kv-cache]]). For a Llama-3-70B-style design with 80 layers, 8 key-value heads and a head size of 128, at 16-bit:

$$2 \times 80 \times 8 \times 128 \times 2 \text{ bytes} = 327{,}680 \text{ bytes} \approx 0.33 \text{ MB per token.}$$

A 4,096-token conversation holds about 1.34 GB. If 50 conversations run at once: about 67 GB.

**Total.** About $140 + 67 = 207$ GB, before working space. One 80 GB GPU is far too small; four give 320 GB and leave room for longer contexts. So the model is split across four cards ([[model-parallel]], [[gpu-sizing]]).

**Is it cheaper?** Suppose, illustratively, the 4 GPUs cost 12 dollars an hour in total and the service handles 6,000 answers an hour when busy. At full use that is 12 / 6,000 = 0.002 dollars per answer, or 0.2 cents. If the service is busy only 20% of the time, the cost per answer is five times higher, 1 cent, because the GPUs are paid for every hour. Utilisation decides whether self-hosting wins ([[unit-economics]]).

?? Why does the cost per answer rise if your GPUs sit idle much of the time?
- Idle GPUs run hotter.
- *You pay for the hardware every hour, so fewer answers share the same bill.
- Models get slower when idle.
- Idle GPUs are charged double.
>> Cost per answer is hardware cost divided by answers served, so low use raises it.

## 4
```bash
# Serve a model with vLLM, split over 4 GPUs, with an OpenAI-compatible API
vllm serve MODEL_NAME \
  --tensor-parallel-size 4 \
  --max-model-len 8192 \
  --gpu-memory-utilization 0.90
```

```python
from openai import OpenAI
client = OpenAI(base_url="http://llm.internal:8000/v1", api_key="not-needed-here")
r = client.chat.completions.create(model="MODEL_NAME",
        messages=[{"role": "user", "content": "Summarise this policy..."}])
```

Because the server speaks the same protocol as hosted APIs, applications can switch between your model and a provider's by changing a URL ([[gateway]]).

**Choices.**

| Decision | Options | Notes |
|---|---|---|
| Serving engine | vLLM, SGLang, TensorRT-LLM, llama.cpp | vLLM and SGLang popular for throughput ([[serving-engines]]) |
| Precision | 16-bit, 8-bit, 4-bit | Lower saves memory; test quality ([[quantisation]]) |
| Parallelism | Tensor, pipeline, expert | Needs fast links between GPUs ([[interconnects]]) |
| Platform | Bare metal, Kubernetes | Kubernetes adds scheduling and scaling ([[gpus-on-k8s]]) |
| Batching | Continuous batching, paged cache | Biggest effect on throughput ([[paged-attention]], [[batching]]) |

**What operations involve.** Loading a large model takes minutes. You need health checks, monitoring of delay, GPU use and queue length ([[monitoring]], [[latency]]), a plan for model upgrades, evaluations on your own tasks before you switch ([[evals]]), access control and audit logs ([[audit-logs]]), and capacity for bursts ([[autoscaling]]).

**Failure modes.** Out-of-memory errors when contexts are longer than planned; one slow request blocking others; drivers and library versions that do not match; and security gaps, since you now own the whole stack ([[model-signing]], [[supply-chain]]).

?? Why can applications easily switch between a self-hosted model and a hosted API?
- They share the same weights.
- *Many serving engines expose the same API format as hosted providers, so changing the base URL is often enough.
- Self-hosted models are the same company.
- Switching is impossible.
>> A common protocol hides which model is behind the endpoint.

## 5
**Making serving efficient.** Kwon and colleagues (2023) introduced PagedAttention in vLLM, which manages the key-value cache in blocks like virtual memory pages and raised throughput by several times over earlier systems. Zhong and colleagues (2024) argued in DistServe for running the reading of the prompt and the writing of the answer on separate GPUs, because they stress hardware differently ([[prefill-decode]], [[disaggregated]]).

**Open models close the gap.** Releases such as Llama 3.1 (2024) and large mixture-of-experts models such as DeepSeek-V3 (2024) made open weights competitive with many closed models on public tests, and a mixture-of-experts design means only part of the model runs for each token ([[moe]]). That keeps serving costs lower than the total size suggests, though memory must still hold all the experts.

**Open versus closed.** The word "open" varies: some releases share only weights, with usage restrictions; fewer share the data and code ([[open-weights]]). Questions about misuse, safety and the ability to remove safeguards from open weights are debated ([[safety-training]], [[compute-governance]]).

**Where it is heading.** Governments and large firms want AI under their own control ([[sovereign-ai]]); confidential computing aims to let you run models on rented hardware without trusting the host ([[confidential-computing]]).

Open: how to keep self-hosted models up to date cheaply; how to share GPUs well among many models and teams ([[gpu-sharing]]); and how to secure open weights.

?? What did PagedAttention change about model serving?
- It removed the need for GPUs.
- *It managed the key-value cache in blocks, like virtual memory, wasting less memory and serving more requests at once.
- It made models smaller.
- It trained models faster.
>> Less wasted cache memory means more simultaneous requests per GPU.

@@ autoscaling
say: Adding and removing servers automatically as traffic rises and falls.
mixup: Autoscaling AI services is not as quick or as smooth as scaling an ordinary website. A new model server may need minutes to load tens of gigabytes of weights, and GPUs are scarce and dear, so the usual "just add more copies" is slower and costs more.
real: ChatGPT launched on 30 November 2022, and within days demand was so high that the service often showed visitors a message saying it was at capacity and asking them to try again later. OpenAI had to add computing capacity quickly, and in early 2023 introduced a paid plan alongside the free service. It is the best-known example of AI demand arriving faster than servers could be added.

## 1
Think of a restaurant on a quiet Tuesday and then a packed Saturday. A smart manager doesn't staff for Saturday all week, and doesn't leave Saturday's crowd waiting at the door either. She calls in extra waiters when the queue grows and sends them home when it shrinks.

**Autoscaling** does this for computers. A service might need two servers at 3 a.m. and twenty at lunchtime. Instead of a person watching and adjusting, the system watches the demand and adds or removes servers on its own.

For AI the stakes are higher, because the "waiters" are graphics processors (GPUs), which are expensive, and a new one takes minutes to get ready, since it must load a very large model first. So the manager has to plan ahead and cannot only react.

?? What does autoscaling do?
- It makes each server faster.
- *It adds and removes servers automatically as demand changes.
- It writes the model's answers.
- It keeps all servers the same size.
>> The number of servers follows the traffic, so you do not pay for a crowd that is not there.

## 2
**Autoscaling** is an automatic control loop that changes the number of running copies of a service to match demand.

**The loop.**

1. **Measure** a signal ([[monitoring]]): CPU, requests per second, queue length, GPU use.
2. **Compare** it with a target.
3. **Act**: start or stop copies (replicas).
4. **Wait**, then repeat.

**Pieces it needs.**

- A platform that can start and stop copies ([[kubernetes]]).
- A **load balancer** to spread traffic to new copies, so they get used ([[load-balancing]]).
- Good signals from monitoring ([[alerting]] uses the same ones).

**Why AI makes it harder.**

- **Slow start**: loading tens of gigabytes of weights, starting the engine and warming up can take minutes ([[serving-engines]]).
- **GPU scarcity**: the next GPU may not be available, or may need a new machine.
- **Wrong signal**: GPU use can read "busy" at low load, because a GPU doing a little work still looks active. Queue length or waiting requests tell you more.
- **Long, uneven requests**: one request may take 1 second, another 60.

**Related ideas.** Scaling down to zero when idle saves the most money and hurts the most on the first request ([[scale-to-zero]]). Running many AI agents at once multiplies the problem ([[agent-scale]]).

**How to think about it.** Autoscaling is a trade between cost (idle servers) and quality of service (waiting users). Because starting is slow, the system must scale on early signals, with a margin.

?? Why is the GPU's "utilisation" a poor signal for autoscaling an AI service?
- It is always zero.
- *A GPU can look busy even when it could take more requests, so it does not show how long users are waiting.
- GPUs have no signals.
- It only works for CPUs.
>> Queue length and waiting time reflect user experience better than raw utilisation.

## 3
**The basic rule, by hand.** Kubernetes's horizontal autoscaler computes

$$\text{desired} = \left\lceil \text{current} \times \frac{\text{observed metric}}{\text{target metric}} \right\rceil$$

Example: you run 4 model servers and your target is 5 waiting requests per server. You observe 12 waiting per server.

$$\left\lceil 4 \times \frac{12}{5} \right\rceil = \lceil 9.6 \rceil = 10$$

so it asks for 10 servers. If traffic later drops to 2 waiting per server with 10 running: $\lceil 10 \times 2/5 \rceil = 4$.

**The start-up delay problem.** Suppose a server must load 140 GB of weights at about 2 GB per second. That is 70 seconds, plus time to pull the container, start the engine and warm up. Say 3 minutes in total. If traffic doubles in 1 minute, users wait at least two more minutes for relief, on top of the lag in noticing.

**What to do about it.**

- Keep spare capacity (a "warm pool") ready.
- Scale up on early signals, scale down slowly. Kubernetes waits, by default, 5 minutes of lower demand before scaling down, to avoid flapping.
- Use lighter-weight starts: cached weights on local disk, smaller or quantised models.
- Limit the queue and reject politely, rather than letting everything slow down.

?? Why does a 3-minute start-up time matter for autoscaling?
- It makes servers cheaper.
- *Extra servers arrive late, so users wait or fail while the system catches up; you need spare capacity or early signals.
- It changes the model's answers.
- It makes scaling down impossible.
>> Slow starts mean the system must act before the queue becomes a problem.

## 4
```yaml
# KEDA: scale a vLLM deployment on its own queue length
apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata: {name: llm-scaler}
spec:
  scaleTargetRef: {name: llm-server}
  minReplicaCount: 2            # a warm floor
  maxReplicaCount: 12
  cooldownPeriod: 600
  triggers:
  - type: prometheus
    metadata:
      serverAddress: http://prometheus:9090
      query: avg(vllm:num_requests_waiting)
      threshold: "5"
```

**Signals worth scaling on.**

| Signal | Good | Poor |
|---|---|---|
| Waiting requests (queue length) | Direct measure of overload | Needs the engine to export it |
| Time to first token | What users feel | Lags, noisy |
| Tokens per second per replica | Shows capacity limit | Depends on request mix |
| GPU utilisation | Easy to get | Misleading as above |
| Requests per second | Simple | Ignores request size |

**Tools.** Kubernetes Horizontal Pod Autoscaler, KEDA (event-driven), Knative (scale to zero), cluster autoscalers or Karpenter to add GPU nodes ([[gpus-on-k8s]], [[cluster-schedulers]]). Managed serverless GPU platforms hide this.

**Failure modes.**

- **Flapping**: scaling up and down repeatedly. Use stabilisation windows.
- **Thundering herd**: many new servers pull the same large image at once. Use local caches.
- **Queues grow while scaling**: set a limit and return clear errors or fall back to another provider ([[fallbacks]]).
- **Cost blow-ups**: always set a maximum, and alerts.
- **Uneven load**: round-robin balancing sends long requests to busy servers, so use load-aware routing ([[load-balancing]]).

Test with realistic bursts before launch ([[load-testing]]).

?? Why set a minimum replica count of 2 in the example instead of 0?
- To use more GPUs.
- *To keep warm servers ready, so users do not wait for a slow model start-up when traffic arrives.
- Zero is not allowed in Kubernetes.
- To lower cost.
>> A warm floor trades some idle cost for fast response at the start of a burst.

## 5
**Fast start-up as research.** Fu and colleagues (2024), in ServerlessLLM, designed ways to load model checkpoints from fast local storage and to place new replicas where weights are already cached, which cut start-up times a great deal compared with loading from remote storage, making scale-to-zero more practical ([[scale-to-zero]], [[serverless]]).

**Scaling by phase.** Zhong and colleagues (2024) in DistServe argued that the reading phase of a request and the writing phase should be scaled separately, because they have different bottlenecks ([[prefill-decode]], [[disaggregated]]). Kwon and colleagues (2023) showed with PagedAttention that memory management decides how many requests one GPU can serve at once, which is the unit that autoscaling adds.

**Scheduling.** Beyond scaling replica counts, systems move running requests between GPUs, share one GPU between models and pack workloads together ([[gpu-sharing]], [[scheduling]]). Predicting load, from time of day or from upcoming events, lets systems start early.

**Agents.** Agent workloads are bursty and long-lived: one user request may fan out into dozens of model calls and tool calls ([[agent-scale]]), which makes queue-based signals and per-tenant limits more important ([[rate-limits]]).

Open: autoscaling that understands model start-up and memory, not just CPU; fair sharing under bursts; and keeping GPU use high without hurting delay.

?? What problem does work like ServerlessLLM address?
- Making answers more accurate.
- *Cutting the time it takes to load a large model onto a new GPU, so scaling up and down is more practical.
- Writing better prompts.
- Removing the need for load balancers.
>> Fast checkpoint loading shortens the slow start that makes AI autoscaling hard.

@@ unit-economics
say: Adding up tokens, GPU time and engineering to know what each answer really costs.
mixup: Unit economics is not just the price of the model's tokens. The real cost of an answer also includes retrieval, retries, monitoring, human review and the engineers who keep it working, and it must be set against what each answer earns.
real: In January 2025 OpenAI's chief executive Sam Altman said publicly that the company was losing money on its 200-dollar-a-month ChatGPT Pro plan, because subscribers used it far more than the company had expected. The plan gave heavy access to its most compute-hungry models. It showed that a flat price can fail when the cost of each answer is high and some users ask for a great many.

## 1
A lemonade stand sells a cup for 2 dollars. Lemons, sugar, cup and ice cost 70 cents. Does the stand make money? You can only tell once you know the cost of one cup: the **unit** cost. Count the lemons, but also the cups, your time, and the table you rent. If everything adds up to 1.50 dollars, the stand earns 50 cents a cup. If it adds up to 2.20, every cup sold loses money, and selling more makes things worse.

AI services work the same way, where the "cup" is an answer. Each answer costs tokens, GPU time, searching your documents, checking, logging, and the people who build and maintain the system. Add them up per answer, then compare with what each answer earns or saves.

This sounds obvious. But many AI demos run for free and look wonderful, and only later does someone ask what a thousand customers using it every day would cost.

?? Why compute the cost of a single answer rather than the monthly bill?
- Bills are never accurate.
- *It shows whether the product makes or loses money as usage grows.
- It makes the bill smaller.
- It is required by law.
>> A per-answer figure scales with use, so you can see whether growth helps or hurts.

## 2
**Unit economics** for an AI product means working out the full cost and the value of one unit of use, such as one answer, one conversation, one document processed or one task completed ([[cost-per-task]]).

**What goes into the cost of an answer.**

- **Model tokens**: input and output, at the provider's price ([[cost]]).
- **Hosting**: if you run models yourself, GPU hours divided by answers served; idle time counts ([[gpu]], [[self-hosting]]).
- **Retrieval**: embedding queries, the vector search, reranking ([[rag]]).
- **Extra model calls**: judges, guards, rewrites and retries ([[llm-judge]], [[guardrails]]).
- **Storage and logging** ([[tracing]]).
- **People**: human review, support, and the engineering team.

**What goes into the value.** Revenue per answer, or savings: minutes of staff time, a call avoided, a loan processed faster.

**Why it matters.** AI differs from classic software: serving one more user costs real money each time, not almost nothing. That means pricing, limits and design choices (shorter prompts, cheaper models, [[caching]]) change profit.

**What it is not.** It is not [[quality-cost-speed|quality, cost and speed]], which is the engineering trade-off; unit economics is the accounting that tells you which side of the trade to favour. It is also not the price list of a provider.

**How to think about it.** Cost per answer times answers per user per month equals cost per user. Compare that with revenue per user, and decide whether to change the model, the prompt, the limits or the price.

?? Which of these belongs in the cost of an answer but is often forgotten?
- The font used on the page.
- *Retries, retrieval, monitoring and human review.
- The colour of the interface.
- The user's age.
>> Real systems pay for much more than the single model call.

## 3
**A worked example.** An internal assistant answers staff questions. Illustrative numbers:

| Item | Cost per answer (dollars) |
|---|---|
| Model tokens (3,000 in, 300 out) | 0.0135 |
| Retrieval (embedding, search, rerank) | 0.0010 |
| Safety and quality checks (a small judge) | 0.0020 |
| Logging and storage | 0.0003 |
| **Subtotal** | **0.0168** |
| Human review of 2% of answers at 1.50 each | 0.0300 |
| **Total** | **0.0468** |

The surprise: the human review of a small fraction costs more than the model.

**Per user.** At 400 answers per user per month: $400 \times 0.0468 \approx 18.7$ dollars. If each seat is sold at 20 dollars a month, the margin is gone, before engineers' salaries.

**Levers and their effect.**

- Caching 2,000 shared prompt tokens cuts tokens from 0.0135 to about 0.0081 (see [[cost]]): saves 0.0054, about 11% of the total.
- Reviewing 1% instead of 2%, with a better checker: saves 0.015, about 32%.
- Routing easy questions to a model that costs a fifth as much: could cut token cost by half or more, at some quality risk ([[model-routing]]).

**The lesson.** Find the biggest line first, then improve it, and measure quality at each step ([[evals]]).

?? In the table, which single change would save the most?
- Switching off logging.
- *Halving the share of answers sent for human review.
- Shortening the font.
- Removing retrieval.
>> Human review is the largest line, so reducing it, safely, saves most.

## 4
```python
def cost_per_answer(u):
    tokens = (u.in_tok * u.p_in + u.out_tok * u.p_out) / 1e6
    hosting = u.gpu_hour_cost / (u.answers_per_gpu_hour * u.utilisation)
    extras = u.retrieval + u.checks + u.logging
    review = u.review_rate * u.review_cost
    return tokens + hosting + extras + review
```

The `hosting` line is the important one for self-hosted models. With a GPU at 3 dollars an hour that can serve 2,400 answers an hour at full load, the cost is $3 / 2400 = 0.00125$ dollars per answer at 100% use but 0.00625 at 20% use. Break-even against an API charging 0.0135 per answer comes at utilisation $u = 3 / (2400 \times 0.0135) \approx 9\%$. This holds only if your model matches the API model's quality for the task, which has to be tested.

**Practical habits.**

- **Log tokens and cost with every request** and attribute to team, feature and customer ([[tracing]]).
- **Track percentiles**, not averages: a few very long conversations or agent runs dominate the bill.
- **Set budgets and limits per user and per key** ([[gateway]], [[rate-limits]]).
- **Cost-quality curves**: plot quality against cost for each option, and pick the knee.
- **Include tail costs**: retries, timeouts and loops.
- **Forecast with growth**: usage tends to rise as a product gets better.

**Failure modes.** Averages hiding heavy users; reasoning models that spend thousands of hidden tokens per answer; agents that loop; prices changing; and optimising cost until quality, and then revenue, falls.

?? Why track percentiles of cost per request rather than the average?
- Percentiles are cheaper to compute.
- *A small number of very expensive requests can dominate the bill while the average looks fine.
- Averages are illegal.
- Percentiles are always lower.
>> Heavy tails, such as long agent runs, hide in the average.

## 5
**Prices fall, yet bills may not.** The cost of a fixed level of capability has dropped sharply; Appenzeller (2024) of Andreessen Horowitz described this as "LLMflation", estimating roughly a tenfold fall a year for a given quality. But reasoning models and agents use many more tokens per task, so cost per task can rise even as cost per token falls ([[test-time-compute]], [[reasoning]]).

**Spending compute where it helps.** Snell and colleagues (2024) showed that, for some problems, spending extra computing at answer time can be more effective than using a larger model, which turns cost per answer into a dial you can set per question rather than a constant. Cascades and routers that send easy queries to cheap models and hard ones to expensive models try to turn that into savings (Chen and colleagues, 2023; Ong and colleagues, 2024, RouteLLM) ([[model-routing]]).

**Pricing models.** Flat subscriptions can lose money with heavy users, as the ChatGPT Pro episode showed; usage-based pricing tracks cost but frightens buyers; outcome-based pricing charges per resolved task ([[cost-per-task]]).

**What the numbers leave out.** Quality, risk and trust. A cheap answer that is wrong can cost far more than an expensive correct one.

Open: how to measure the value of an answer, not just its cost; how to price work done by agents; and where costs settle as chips, models and software keep improving ([[ai-chips]]).

?? According to the ChatGPT Pro episode, what is a danger of flat-price AI subscriptions?
- Nobody buys them.
- *Heavy users can cost more than they pay, so the product loses money.
- Prices always rise.
- Tokens become free.
>> A flat price breaks when the cost per answer is high and some users ask for far more than others.

@@ llm-api
say: Using a hosted model through an API: send messages, get text, pay by the token.
mixup: A model API is stateless: it does not remember your last call. Any "memory" of a conversation is the app sending the whole history again each time, and paying for it again each time.
real: On 1 March 2023 OpenAI opened its chat API, called Chat Completions, along with the gpt-3.5-turbo model that powered ChatGPT, priced at 0.002 US dollars per thousand tokens. The key design choice was the input: not a single block of text but a list of messages, each marked with a role such as system, user or assistant. Other providers, including Anthropic and Google, offer similar message-based APIs, and many open-model servers copy the OpenAI format so that apps can switch between them.

## 1
Think of a very well-read assistant who works in another building and answers only by letter. You write your question on a sheet, post it through the slot, and a reply comes back. You pay a small fee for the length of what you sent and what you got back. The assistant never remembers you from one letter to the next, so if you want to continue a conversation, you must enclose your earlier letters with each new one.

A **model API** works like this. Your app sends a request over the internet: some instructions, the conversation so far and the new question. The provider's computers run the model and send back the reply. You don't own the model or the GPUs; you rent a little of them for each call, and the meter counts words, or rather **tokens**, in and out.

This is how most AI apps are built. Behind a polished chat screen there is usually an ordinary request that goes to a model company and comes back.

?? Why must an app resend the earlier conversation with each new question?
- The internet forgets things.
- *The model does not remember between calls, so the app includes the history each time.
- The provider charges for storage.
- The model can only read one word.
>> Each API call stands alone, so context has to travel with it.

## 2
A **model API** is a web service ([[apis]]) that lets software send input to a hosted [[language-model]] and receive its output. You pay by the [[tokens|token]].

**What a request holds.**

- **Model name**: which model to use.
- **Messages**: a list with roles: `system` (standing instructions), `user`, `assistant` (earlier replies).
- **Settings**: maximum output length, temperature ([[sampling]]), whether to [[streaming|stream]], optional tools ([[tool-use]]) and an output format ([[structured-output]]).

**What comes back.** The reply text (or a tool call), why it stopped (finished, hit the length limit), and a **usage** count of input and output tokens, which is what you are billed on.

**Why it matters.** It is the fastest route to a working AI product: no GPUs to run, always the latest models, pay for what you use. It is the base on which [[gateway|gateways]], [[caching]], [[latency|latency work]], [[tracing]] and [[rate-limits]] sit.

**What it is not.** It is not a chat product: the "conversation" is something your code builds. And it is not free of risk: your prompts leave your systems, so check the provider's data terms ([[personal-data]]). That concern is a main reason some firms turn to [[self-hosting]].

**How to think about it.** A model API is a function: text in, text out, with a price and a delay. Everything else in AI engineering is how you wrap that function with data, checks, memory and tools.

?? Which part of an API response tells you what you will be billed for?
- The model name.
- *The usage counts of input and output tokens.
- The stop reason.
- The temperature.
>> Billing follows tokens, and the response reports how many were used.

## 3
**A request and response, by hand.**

```json
{"model": "MODEL_NAME",
 "max_tokens": 200,
 "messages": [
   {"role": "system", "content": "You are a concise banking assistant."},
   {"role": "user", "content": "What is a standing order?"}]}
```

A reply might be:

```json
{"content": "A standing order is a fixed payment you set up once...",
 "stop_reason": "end_turn",
 "usage": {"input_tokens": 24, "output_tokens": 61}}
```

**The bill.** At illustrative prices of 3 dollars per million input tokens and 15 per million output tokens: $24 \times 3 / 10^6 + 61 \times 15 / 10^6 = 0.000072 + 0.000915 \approx 0.00099$ dollars: about a tenth of a cent.

**Why conversations get dearer.** Say each turn adds 100 tokens from the user and 100 from the assistant. Each call resends all earlier turns. Input tokens per call: 100, 300, 500, ... up to 1,900 on the tenth turn. Total input over ten turns: $100 + 300 + \dots + 1900 = 10{,}000$ tokens, though the actual new text typed was only 2,000. Cost grows with the square of conversation length, which is why long chats are summarised or trimmed ([[context-engineering]]), and why [[caching]] of the repeated start helps.

?? A chat runs for ten turns of 200 new tokens each, resending history every time. Why is total input about 10,000 tokens rather than 2,000?
- The model inflates the count.
- *Each call includes all earlier turns, so early text is paid for again and again.
- Roles add tokens.
- The API doubles everything.
>> Resending history makes the total grow roughly with the square of the number of turns.

## 4
```python
import anthropic
client = anthropic.Anthropic()                       # key read from the environment
resp = client.messages.create(
    model=MODEL_NAME, max_tokens=300,
    system="You are a concise banking assistant.",
    messages=[{"role": "user", "content": "What is a standing order?"}],
)
print(resp.content[0].text, resp.usage.input_tokens, resp.usage.output_tokens)
```

Other providers' libraries look much alike: a model name, a list of messages, a settings block.

**Making calls reliable.**

| Issue | Typical cause | Handling |
|---|---|---|
| 429 Too Many Requests | Rate limit or quota ([[rate-limits]]) | Exponential backoff with jitter |
| 5xx errors, timeouts | Provider overload or outage | Retry a few times, then fall back ([[fallbacks]]) |
| Truncated reply | `max_tokens` too small | Check the stop reason |
| Slow start | Long prompt, busy servers | Stream, cache, shorten ([[latency]]) |
| Cost surprises | Loops, long contexts | Per-key budgets ([[gateway]]) |

**Good habits.**

- Keep keys in a secrets store, never in code ([[secrets]]).
- Log model, tokens, cost and delay for each call ([[tracing]]).
- Pin a model version, and re-run your evals before upgrading ([[evals]]).
- Set timeouts and limits on output.
- Use a batch endpoint for non-urgent bulk work at a lower price ([[batch-api]]).
- Wrap the call in your own function so you can change provider later ([[integration]]).

**Modes beyond plain text.** Streaming ([[streaming]]), structured replies ([[structured-output]]), tool calls ([[tool-use]]), images and audio input ([[multimodal]]), and prompt caching ([[caching]]).

?? Why retry with exponential backoff and jitter after a rate-limit error?
- To make requests faster.
- *Waiting longer each time, by a random amount, avoids many clients retrying together and overloading the service again.
- To use more tokens.
- Because the model needs rest.
>> Spacing out retries randomly stops a stampede of clients hitting the server at the same moment.

## 5
**From text boxes to platforms.** Early APIs, such as the original GPT-3 API of 2020, took a single text prompt and returned a continuation. Chat-style message lists became standard in 2023. Since then, APIs have grown to include tools, structured outputs, images, audio, long-lived "agent" runs and server-side memory. OpenAI's Responses API (2025) was designed to combine chat and tool use into one interface for agent-like work, and Anthropic's Model Context Protocol (2024) standardised how models connect to tools and data ([[mcp]]).

**Compatibility as a standard.** Many open-model servers, aggregators and gateways copy the OpenAI request format, so it works as a de facto standard even though it was never formally standardised. The cost is that provider-specific features, such as how caching or reasoning is exposed, differ underneath.

**Statelessness is changing.** Some APIs now keep conversation state on the server, which saves resending history but ties you to the provider and raises questions of data retention ([[memory]], [[residency]]).

**Reasoning models** spend hidden "thinking" tokens that are billed, which breaks the old link between visible length and cost ([[test-time-compute]], [[cost]]).

Open: portable standards for tools, state and caching across providers; predictable pricing for variable-effort reasoning; and how apps should handle models being retired every year or two ([[release-versioning]]).

?? What was the main design change in 2023 chat-style APIs compared with early text-completion APIs?
- They stopped using tokens.
- *Input became a list of messages with roles instead of one block of text.
- They became free.
- They no longer needed the internet.
>> Role-marked messages made conversations, system instructions and tool calls easier to express.

