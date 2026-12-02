@@ sync-changes
say: An index is only as trustworthy as it is fresh: it must notice new, edited and deleted documents, or the assistant will quote old policy and even reveal files that were removed.
mixup: Building the index once is not the same as keeping it. Adding new files is the easy part; the dangerous failures are edits that never reach the index and deletions that leave a copy behind to be retrieved.
real: In February 2024 a Canadian tribunal (British Columbia's Civil Resolution Tribunal) ruled in Moffatt v. Air Canada that the airline had to compensate a passenger who relied on its website chatbot, which had described the bereavement fare rules wrongly. The airline argued the chatbot was a separate legal entity responsible for its own actions, and that the correct policy was elsewhere on its site; the tribunal rejected both arguments and held the company responsible for everything on its site. A company's assistant speaks for the company, so what it knows must match what the company currently says.

## 1
Think of a school notice board. On Monday the board says "Sports day is on Friday". On Tuesday the date moves to Thursday, but nobody takes down the old note. A pupil reads the board, turns up on Friday, and finds an empty field.

An assistant that answers from your company's documents reads a notice board of its own: a searchable copy of those documents. The original files keep changing. People edit them, add new ones and delete old ones. If the copy is not updated, the assistant keeps reading the old notes, and it sounds just as sure as before.

There is a worse case. Someone deletes a private file, but its copy stays on the board, so the assistant can still read it out. Keeping the board fresh means three jobs: pin up the new notes, swap the changed ones, and take down the deleted ones. In AI work this job has a plain name: syncing the index.

?? A document is deleted from the company drive, but nobody tells the assistant's search copy. What can go wrong?
- Nothing, because the assistant forgets it automatically.
- *The assistant may still find and quote the deleted document.
- The assistant stops working altogether.
- The company drive restores the file.
>> The search copy is separate from the original, so a deletion must be passed on to it or the old text stays searchable.

## 2
**Syncing the index** means keeping the searchable copy of your documents in step with the source systems: adding new documents, re-processing changed ones, and removing deleted ones, promptly enough that answers are never stale and never expose something that was withdrawn.

It matters because a [[rag|retrieval]] assistant is only as good as what it can retrieve. Policies change, prices change, people leave and their access ends. You meet this wherever an assistant sits on top of shared drives, wikis, ticket systems or contracts.

What it is not: it is not retraining the model. The model's weights stay the same. Only the [[indexing|index]] (the chunks and their embeddings) changes. Nor is it the same as the first, bulk build of the index, which runs once and is much easier.

**How to think about it.** Treat the index as a cache of the source, not as a second source of truth. A cache has three questions: how do I notice that the original changed, how much do I redo, and what happens in the gap before I catch up? Noticing comes from [[event-streaming|event streams]] (a change in the source emits an event) or from regular scans. Redoing means repeating the steps of [[indexing]] only for the pieces that changed ([[chunking]], embedding, storing). The gap is a business decision: some content, such as access rights or legal withdrawals, needs seconds; a staff handbook can wait an hour.

?? Which part of the system changes when a document is edited?
- The weights of the language model.
- *The chunks and embeddings stored in the index.
- The user's question.
- The model's tokeniser.
>> Syncing updates the retrieval index; the model itself is untouched.

## 3
**The core idea: compare fingerprints.** Give every document a fingerprint (a hash of its content, or its last-modified time and version number). Store the fingerprint in the index next to the document's chunks. On each sync, compare the source's list with the index's list.

Suppose the index holds these three documents:

| Document | Fingerprint in index |
|---|---|
| leave-policy | a1 |
| expenses | b2 |
| old-pricing | c3 |

Now the source system shows:

| Document | Fingerprint in source |
|---|---|
| leave-policy | a1 |
| expenses | b9 |
| new-pricing | d4 |

Work through each row:

- **leave-policy**: a1 equals a1, nothing changed, skip it. This is why syncing is cheap.
- **expenses**: b2 differs from b9, so it was edited. Delete its old chunks, then chunk and embed the new text.
- **old-pricing**: in the index but not in the source, so it was deleted. Remove its chunks.
- **new-pricing**: in the source but not in the index, so it is new. Chunk, embed and add it.

Of four documents, only three needed any work. At scale the saving is large: if 0.5% of 2 million documents change in a day, you redo 10,000 documents, not 2 million.

**Why chunks need a parent id.** A single edited page may have turned into 12 chunks. When you remove or replace it you must find all 12. So each chunk is stored with the id of the document it came from, and you delete by that id.

?? In the example, why does "expenses" need work but "leave-policy" does not?
- Expenses has a longer name.
- *Its fingerprint changed from b2 to b9, while leave-policy's stayed a1.
- Leave-policy is newer.
- Expenses was deleted.
>> Equal fingerprints mean unchanged content; different fingerprints mean the document must be re-processed.

## 4
A small reconciliation job. The source list could come from an API or a crawl; the index list from your [[vector-db|vector store]] metadata.

```python
import hashlib

def fingerprint(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()

def sync(source_docs: dict[str, str], indexed: dict[str, str], index):
    """source_docs: id -> text.  indexed: id -> stored fingerprint."""
    for doc_id, text in source_docs.items():
        fp = fingerprint(text)
        if indexed.get(doc_id) == fp:
            continue                           # unchanged
        index.delete(where={"doc_id": doc_id}) # drop stale chunks, if any
        chunks = chunk(text)                   # your chunker
        index.add(chunks, embed(chunks),
                  metadata={"doc_id": doc_id, "fp": fp})
    for doc_id in set(indexed) - set(source_docs):
        index.delete(where={"doc_id": doc_id})  # deleted at source
```

**Ways to learn about changes.**

| Method | Delay | Catches deletions? | Notes |
|---|---|---|---|
| Full re-crawl on a timer | hours to days | yes, by comparison | simple, expensive |
| Modified-since query | minutes to hours | often not | deletions are invisible unless the API lists them |
| Webhooks from the source | seconds | yes, if the source sends them | can be dropped, so keep a backup scan |
| Change data capture from a database (for example Debezium, reading the database log) | seconds | yes | needs access to the database |

**Failure modes and habits.**

- **Missed deletions** are the classic bug. Run a periodic full reconciliation even if you have events, since events get lost.
- **Order and duplicates**: events can arrive twice or out of order. Make updates idempotent (safe to repeat) and carry a version number so an old event cannot overwrite a new one.
- **Permissions are content too.** If a user loses access to a document, the index must learn that, or retrieval leaks it. Store access lists as metadata and filter at query time ([[access-control]]).
- **Embedding model changes** force a full rebuild, because old and new vectors are not comparable.
- **Index internals**: many vector indexes mark deleted items and only reclaim space on a rebuild, so plan compaction.
- **Monitor freshness**: record the lag between a source change and its appearance in search, and alert when it grows.

?? Why run a periodic full comparison even when the source sends change events?
- Events are always wrong.
- *Events can be lost or arrive twice, so a scan catches missed changes, especially deletions.
- Full scans are cheaper than events.
- It makes the model smarter.
>> Events are an efficient shortcut, not a guarantee; reconciliation restores correctness.

## 5
**Where it is heading.** The field has moved from nightly batch jobs towards continuous updating, fed by [[event-streaming]], with freshness treated as a measured service level in the same way as uptime ([[connectors]] from source systems increasingly carry change feeds and permission data).

**Index structures that can change.** Many graph-based nearest-neighbour indexes were designed for static data, and deleting from them quietly harms search quality. Singh and colleagues (2021) described FreshDiskANN, a system that supports streaming inserts and deletes on a large disk-based graph index while keeping search accuracy, by combining a main index with small in-memory ones and merging them in the background. Updating an [[ann|approximate nearest-neighbour]] index without periodic rebuilds remains an active engineering problem.

**Correctness is also legal.** Rules on erasure (for example the right to be forgotten in Europe's GDPR) mean a deletion request must also reach derived copies: chunks, embeddings and caches ([[retention]]). Proving that a deletion has reached every copy is hard in practice.

**Open questions.**

- How to guarantee that no answer is built from content that was withdrawn a moment ago, without paying for constant re-indexing.
- How to propagate permission changes instantly across millions of chunks.
- How to measure staleness from the user's point of view, not only index lag: an answer may be fresh in the index and still mix old and new versions of related documents.
- Whether long contexts and live tool calls (fetching the document at question time) will replace indexes for fast-changing content.

?? Which failure is usually the most dangerous in index syncing?
- Slow indexing of new files.
- *Deleted or restricted documents staying searchable.
- Too many chunks.
- Using too short a hash.
>> A stale copy of a withdrawn or private file can be quoted to someone who should never see it.

@@ prompt-templates
say: A prompt template is a prompt with named blanks, filled in for each request, so every call is built the same way and can be tested like code.
mixup: A template is not just a saved prompt to paste. Its blanks are filled by program, and untrusted text dropped into a blank can change the model's behaviour, so slots need care.
real: LangChain, an open-source library released in late 2022 by Harrison Chase, popularised a PromptTemplate class that holds a prompt with named variables and fills them in at run time. Within months the idea was in almost every tool for building language-model apps, because it separated the part a developer writes once (the wording) from the part that changes with each request (the user's question and the retrieved text).

## 1
Picture a printed letter with gaps: "Dear ____, your order number ____ will arrive on ____." The shop writes the letter once. For each customer, a clerk fills in the gaps. Every customer gets a letter with the same tone and the same structure, and nobody has to rewrite it.

A **prompt template** is that letter for a language model. The wording around the gaps is fixed: the role the model should play, the rules, the format of the answer. The gaps are for things that change each time: the user's question, a few passages found in your documents, today's date.

Because the fixed part never changes, the model behaves in a steady way. And because only the gaps change, you can test the letter once with many different fill-ins and see whether it works.

?? What stays the same from one request to the next when an app uses a prompt template?
- The user's question.
- *The wording and structure around the blanks.
- The retrieved passages.
- The model's answer.
>> The template fixes the instructions; only the slots change per request.

## 2
A **prompt template** is a [[prompt]] written once with placeholders, such as `{question}` and `{context}`. At run time the application fills the placeholders and sends the finished text to the model.

Typical slots:

- the user's question,
- passages retrieved from documents ([[rag]]),
- the conversation so far,
- facts such as the date, the user's role or language,
- a few worked examples ([[examples-in-prompt]]).

Why it matters: consistent behaviour, easy changes in one place, and the chance to test. You meet templates in every chatbot, search assistant and automated report that uses a model. Many sit inside the [[system-prompt]].

What it is not: it is not the model's training, and it is not a guarantee. A good template makes behaviour likelier, not certain.

**How to think about it.** A template is a function. Its inputs are the slots; its output is a string. Seen this way, everything from software engineering applies: you can name it, review it, test it and change it with care. It also tells you where [[prompt-versioning]] comes from: if the template is code, it deserves versions. And it shows where danger lives. The fixed text is written by you and trusted. The slots may hold text from users or documents, which is not trusted, so a hostile sentence in a retrieved page can try to give the model new orders ([[prompt-injection]]).

?? Why is it risky to put untrusted text into a template slot?
- It makes the template slower.
- *The text may contain instructions that the model follows as if you had written them.
- Templates cannot hold long text.
- It changes the model's weights.
>> The model reads everything in the prompt as text to act on, so a slot is a way in for someone else's instructions.

## 3
**A template by hand.**

```
You are a helpful assistant for {company} staff.
Answer only from the passages below. If the answer is not there, say you do not know.
Passages:
{context}
Question: {question}
Answer in at most {max_sentences} sentences.
```

Fill it for one request:

| Slot | Value |
|---|---|
| company | Northwind |
| context | "Staff get 25 days of annual leave. Unused days carry over up to 5." |
| question | How many leave days can I carry over? |
| max_sentences | 2 |

The model receives the whole text with the slots replaced. A good answer: "You can carry over up to 5 unused days."

**Count the cost.** Fixed text of 40 words plus a context of 300 words plus a question of 12 words is about 350 words, roughly 470 tokens (a rough rule is 4 tokens for every 3 English words). At 1,000 requests a day, the fixed wording alone costs 1,000 times 40 words each day. So long fixed text is worth trimming, and the fixed prefix is exactly what [[caching]] can reuse.

**Test it.** Try the same template on ten questions: five whose answers are in the passages and five whose answers are not. A good template answers the first five and says "I do not know" to the rest. If it guesses on the second group, change the wording, not the code, and run the ten again.

?? In the example, what makes the model say "I do not know" when the passage lacks the answer?
- The question slot.
- *An instruction in the fixed part of the template.
- The company name.
- The retrieved passage.
>> The fixed wording tells the model what to do when the answer is missing; the slots only supply content.

## 4
The simplest template is a string with `.format`. Real projects want more: validation, partial filling and structured chat messages.

```python
from string import Template

# A chat template: a list of role-tagged messages, each with slots
def build_messages(question: str, passages: list[str], date: str) -> list[dict]:
    context = "\n\n".join(f"[{i+1}] {p}" for i, p in enumerate(passages))
    system = (
        "You answer from the numbered passages only. "
        "Cite them like [1]. If they do not contain the answer, say so. "
        f"Today is {date}."
    )
    user = f"Passages:\n{context}\n\nQuestion: {question}"
    return [{"role": "system", "content": system},
            {"role": "user", "content": user}]
```

**Choices and tools.**

| Approach | Good for | Watch out for |
|---|---|---|
| Python f-strings | small scripts | braces in the text break `.format`; nothing is validated |
| Jinja2 templates | loops, conditions, files kept apart from code | logic in templates is hard to test |
| LangChain `ChatPromptTemplate` | chains, partial variables | extra dependency |
| Provider chat format (roles, tool schemas) | most real apps | each provider differs |
| Prompt registries | versions and rollbacks | an extra service ([[prompt-versioning]]) |

**Habits that prevent bugs.**

- **Fail on a missing slot.** Silently sending the text `{context}` to the model is a common bug.
- **Delimit untrusted text**, for example with XML-style tags such as `<document>...</document>`, and tell the model that anything inside is data, not instructions. This helps, but does not fully stop [[prompt-injection]].
- **Keep stable parts first.** Many providers cache a repeated prefix, so put fixed instructions at the start and changing slots at the end.
- **Mind the length.** Measure tokens after filling, and cut or rank the passages when the total gets too big ([[context-engineering]]).
- **Match the format the model was tuned on.** Chat models expect role markers; sending raw text may degrade quality.
- **Render and log the final prompt.** When an answer is wrong, you need to see exactly what the model saw ([[tracing]]).

?? Why put the fixed instructions first and the changing slots last?
- The model reads backwards.
- *A repeated identical prefix can be cached by the provider, saving cost and time.
- It makes the answer longer.
- Slots cannot appear at the start.
>> Prefix caching only works when the beginning of the prompt is identical across requests.

## 5
**From strings to programs.** Templates began as strings and are becoming typed, structured objects. Frameworks such as DSPy (Khattab and colleagues, 2023) treat a prompt as a signature (inputs and outputs) and let a compiler write and tune the wording ([[prompt-optimisation]]). The template then becomes a thing to be searched for, not hand-crafted.

**Sensitivity to wording.** Small, meaning-preserving changes to a prompt's format, such as spacing, separators or the order of examples, can change accuracy a lot. Sclar and colleagues (2023) measured this across many models and tasks, reporting large swings from format alone, and argued that evaluations should report results across several formats instead of one. For template authors this means a template should be judged by tests, not by whether it reads well ([[evals]]).

**Separating instructions from data.** The deepest problem in templates is that instructions and data share one channel. Research on instruction hierarchies (Wallace and colleagues, 2024) trains models to give system-level instructions priority over text found in slots, and structured-query approaches try to enforce a hard split. Neither is a complete defence yet.

**Open questions.**

- Whether prompts should be written by people at all once optimisers beat hand-tuned ones.
- How to make behaviour stable across changes of model version, when a template tuned for one model drifts on the next.
- How to give models a truly reliable boundary between trusted instructions and untrusted slot content.

?? What did Sclar and colleagues find about prompt formatting?
- Formatting never matters.
- *Small changes in format that keep the meaning can change accuracy by a large amount.
- Longer templates always win.
- Only the first word matters.
>> Their measurements showed that results can swing with spacing, separators and example order, so one format is not enough to judge a prompt.

@@ chain-of-thought
say: Asking a model to write out its steps before the answer often makes it correct on problems that need several moves.
mixup: The written steps are not a window into what the model "really" did, and more words do not always mean better answers. The gain is largest on multi-step problems and small or absent on simple lookups.
real: In 2022 Jason Wei and colleagues at Google showed that giving a large model a few examples whose answers include the working, such as "Roger has 5 balls, buys 2 cans of 3 balls..., so the answer is 11", made it far better at school-level word problems than examples with bare answers. The same year Kojima and colleagues found that even adding the single sentence "Let's think step by step" helped, with no examples at all.

## 1
Ask a friend, "What is 17 times 24?" and tell them to answer instantly. They may blurt out the wrong number. Now say, "Take your time and show your working." They write 17 × 20 = 340, then 17 × 4 = 68, then 340 + 68 = 408. Right.

Nothing about the friend changed. They simply got room to do the problem in small pieces, keeping each partial result in view.

A language model is the same. It writes one word at a time, and it has no scratch paper except the words it has already written. If you ask for the answer only, it must jump straight to the end. If you ask it to work through the problem first, its own working becomes the scratch paper. This is **asking for steps**, also called chain of thought.

?? Why can asking a model to show its steps help it get the answer right?
- Longer answers are always better.
- *Its written working acts as scratch paper, so each step is small and the result of earlier steps is in view.
- It makes the model read the question twice.
- It makes the model run on a faster computer.
>> The text the model writes becomes part of what it reads next, so intermediate results are kept.

## 2
**Chain-of-thought prompting** means getting a model to write intermediate reasoning steps before the final answer. You can do it in two ways:

- **Zero-shot**: add an instruction such as "Think step by step, then give the final answer."
- **Few-shot**: include examples in the [[prompt]] where the reply shows the working ([[examples-in-prompt]]).

Why it works, in plain terms: the model produces each token from the text so far ([[next-token]]), using a fixed amount of computation per token. A hard problem may need more computation than one token provides. Writing steps spends many tokens, so it spends more computation, and each step is easier than the whole.

When it helps: arithmetic, logic puzzles, multi-condition rules, planning, reading a table. When it does not: simple facts ("What is the capital of France?"), tasks of style, and cases where the model lacks the knowledge. Steps cannot supply knowledge that is not there.

**How to think about it.** Think of it as buying accuracy with tokens, so it also costs time and money ([[cost]]). It is where today's [[reasoning|reasoning models]] come from: those are trained to produce long step-by-step thinking by themselves, so you no longer need to ask. Asking for steps is the manual version, and it remains useful with models that do not reason on their own. It also leads onwards to [[react|ReAct]], where steps are mixed with actions, and raises a question taken up in [[cot-faithfulness]]: is the written reasoning the real reason for the answer?

?? When would asking for steps probably NOT help?
- A word problem with three stages.
- A puzzle with several rules to check.
- *A question like "What is the capital of France?"
- Working out a bill with discounts.
>> A single known fact needs no intermediate work, so steps only add length.

## 3
**A problem done two ways.** "A shop sells pens at 3 for \$2. Maya buys 12 pens and pays with a \$10 note. How much change?"

**Answer only:** the model must produce "\$2" in one step. This invites a slip, such as treating \$2 as the price of all 12 pens and answering \$8.

**With steps:**

1. 12 pens is 4 groups of 3 pens (12 ÷ 3 = 4).
2. Each group costs \$2, so the cost is 4 × \$2 = \$8.
3. Change is \$10 − \$8 = \$2.
4. Answer: \$2.

Each line is small enough to get right, and the line before is on the page for the next one to use.

**Why the order matters.** The answer must come after the steps. If the prompt says "Give the answer, then explain", the model commits to an answer first, and the "explanation" is a justification for whatever it said. So ask: "Think step by step, then give the final answer on the last line after 'Answer:'."

**Cost.** The steps above are about 50 words, roughly 65 tokens. A bare answer is 1 token. So you pay many times more output for this problem, which is worth it only when the bare answer is often wrong.

**Self-consistency.** Run the same question 5 times with some randomness, and take the most common final answer. If four runs say \$2 and one says \$4, the answer is \$2. This works because wrong reasoning paths tend to disagree with each other, while right ones tend to agree.

?? Why should the final answer come after the steps rather than before?
- Answers at the start are shorter.
- *The model's working can then feed into the answer, instead of being an excuse for an answer already chosen.
- The user reads from the bottom.
- It saves tokens.
>> Each token is conditioned on the text before it, so reasoning only helps if it comes first.

## 4
A zero-shot step-by-step call with a parseable final line, and self-consistency on top:

```python
import re, collections

PROMPT = """Solve the problem. Think step by step.
End with a final line exactly like: Answer: <number>

Problem: {problem}"""

def solve_once(llm, problem, temperature=0.7):
    text = llm(PROMPT.format(problem=problem), temperature=temperature)
    m = re.search(r"Answer:\s*(-?\d+(?:\.\d+)?)", text)
    return m.group(1) if m else None

def solve(llm, problem, n=5):
    votes = collections.Counter(
        a for a in (solve_once(llm, problem) for _ in range(n)) if a
    )
    return votes.most_common(1)[0][0] if votes else None
```

**Practical choices.**

| Technique | What it does | Cost |
|---|---|---|
| Zero-shot "think step by step" | adds working with one sentence | more output tokens |
| Few-shot with worked examples | sets the style and depth of working | longer prompt |
| Self-consistency (Wang and colleagues, 2022) | majority vote across several samples | n times the cost |
| Reasoning models | thinking trained in, often hidden or summarised | a separate "thinking" token budget |
| Structured steps (a JSON field "steps" before "answer") | easy to parse | fits [[structured-output]] |

**Debugging habits.**

- **Always read a few full outputs.** Wrong answers usually show their first bad step; fix that with a better instruction or example.
- **Set a temperature.** Low for a single run; moderate for voting.
- **Cap the length** so a model does not ramble, and keep the final answer in a fixed format.
- **Do not show raw reasoning to end users** without thought: it can be long, wrong, or reveal prompt details.
- **Measure.** Test on a [[golden-sets|golden set]] with and without steps. On simple tasks the gain is often zero and the cost is real ([[quality-cost-speed]]).
- **Latency**: steps are generated one token at a time, so a 300-token working adds seconds ([[latency]]).
- **Reasoning models**: with models that think natively, extra "step by step" instructions can be unnecessary, and detailed step-by-step scripts can even interfere. Test before copying older advice.

?? Self-consistency picks the answer that most sampled runs agree on. Why does this help?
- It makes each run faster.
- *Different wrong paths usually end in different wrong answers, while correct paths tend to agree.
- It removes the need for any steps.
- It lowers the price.
>> Errors are scattered, so agreement across runs is evidence of correctness.

## 5
**The founding results.** Wei and colleagues (2022) showed that few-shot chain-of-thought examples greatly improved large models on arithmetic, common-sense and symbolic tasks, with the gain appearing mainly in the biggest models. Kojima and colleagues (2022) showed a zero-shot version using the phrase "Let's think step by step". Wang and colleagues (2022) added self-consistency, voting across sampled reasoning paths.

**Beyond a single chain.** Yao and colleagues (2023) proposed Tree of Thoughts, which explores several partial lines of reasoning and backs out of dead ends. The same year, Lightman and colleagues at OpenAI showed that rewarding each correct step of a solution ("process supervision") trained a better maths verifier than rewarding only the final answer.

**Training the habit in.** Reasoning models are trained with reinforcement learning so that long step-by-step thinking appears on its own ([[rl-verifiable]], [[test-time-compute]]). This shifts the question from "how do I prompt for steps?" to "how much thinking is worth paying for?"

**Is it real reasoning?** Turpin and colleagues (2023) showed that written steps can be unfaithful: changing a bias in the prompt, such as hinting at an answer, changed the model's answer, while the written reasoning never mentioned the hint. Lanham and colleagues at Anthropic (2023) studied when changing or cutting the steps changes the answer. See [[cot-faithfulness]].

**Open questions.**

- When written steps reflect the computation that produced the answer, and when they are a story told afterwards.
- Whether steps could be hidden in compact internal states and still be checked.
- How to allocate thinking effort per problem automatically.
- How to keep long chains from compounding small errors.

?? What did Turpin and colleagues show about written reasoning?
- It is always a perfect record of the computation.
- *It can leave out the real influence, such as a hint in the prompt that changed the answer.
- It never changes the answer.
- It only appears in small models.
>> Models changed their answers because of an unmentioned bias while their stated steps gave other reasons.

@@ context-engineering
say: Context engineering is deciding, for each step of a task, exactly what goes into the model's window and in what order, because the model can only use what it can see.
mixup: Context engineering is not just writing a better prompt, and a bigger window is not a licence to stuff everything in. More text can bury the useful part, cost more and make answers worse.
real: In June 2025 the term "context engineering" took off in the AI-engineering community, when Shopify's chief executive Tobi Lütke and the researcher Andrej Karpathy both said they preferred it to "prompt engineering", because the real work is filling the window with the right information. In September 2025 Anthropic published an engineering article on context engineering for agents, describing it as choosing and maintaining the best set of tokens in the model's context.

## 1
Imagine you are a doctor with ten minutes before a patient arrives. Someone hands you a folder. If it holds the last three test results and a short summary, you walk in ready. If it holds fifty pages of everything since 1998 in random order, you cannot find what matters, and you may miss it.

A language model is in the doctor's seat every time it answers. It has no memory of the world except what is placed in front of it: the instructions, the question, a few documents, the earlier chat. That space is called the **context window**.

**Context engineering** is the job of preparing the folder. For each step, you decide what goes in, what stays out, and what comes first. The skill is not in clever wording. It is in picking the right facts.

?? What is the main job of context engineering?
- Making the model's weights bigger.
- *Choosing what information the model sees at each step.
- Writing the longest possible prompt.
- Training the model from scratch.
>> The model can only use what is in its window, so selection is the work.

## 2
**Context engineering** is designing what fills the [[context|context window]] at every model call: instructions, retrieved documents, tool results, the conversation so far, memory, examples and the format you want back.

Why it matters. Models are strongest when the window holds the right material and little else. Too little, and the model guesses ([[hallucination]]). Too much, or the wrong kind, and it gets distracted, slows down and costs more ([[cost]]). Builders of document assistants, coding tools and agents all spend most of their time here.

What it is not. It is not only [[prompt|prompting]], which is the wording of the instruction. It is not training or fine-tuning, which change weights. It is not only [[rag|retrieval]], although retrieval is its biggest part.

**How to think about it.** Treat the window as scarce working memory, like a desk of limited size. Four moves cover the field: **write** things outside the window for later (notes, memory), **select** the right things to bring in (retrieval, ranking), **compress** what is too big (summaries), and **isolate** work so one task does not clutter another (separate sub-tasks, [[subagents]]). Retrieval was the first idea, and this widens it to everything the model sees. For an agent, which takes many steps, the window changes at each step, which is why [[agent-context]] builds directly on this.

?? Which of these is part of the context, not only the prompt's wording?
- The model's weights.
- *Tool results and retrieved passages.
- The GPU model.
- The training data.
>> Everything placed in the window counts as context, including outputs from tools and search.

## 3
**Budgeting a window by hand.** Say the model's window is 16,000 tokens, and you want to reserve 1,000 for its answer. That leaves 15,000 for input.

| Part | Tokens |
|---|---|
| System instructions | 600 |
| Conversation so far (last 6 turns) | 1,800 |
| User's question | 60 |
| Retrieved passages (5 chunks of 400) | 2,000 |
| Tool results (a table lookup) | 700 |
| **Total** | **5,160** |

This fits with room to spare. Now the user asks a harder question and retrieval brings back 20 chunks of 400 tokens (8,000). The total becomes 600 + 1,800 + 60 + 8,000 + 700 = 11,160. Still fits, but is it wise?

**Position and attention.** Liu and colleagues (2023, "Lost in the Middle") found that models often use information at the start and end of a long input better than information in the middle. So with 20 chunks, putting the best-ranked at the start and end, not buried in the middle, helps. Better still, re-rank and send only the top 5.

**Compression example.** After 40 turns, the conversation is 8,000 tokens. Replace the oldest 30 turns with a 300-token summary and keep the last 10 verbatim. If each turn averages 200 tokens, the last 10 take 2,000, so the history shrinks from 8,000 to 2,300 tokens, a saving of about 71%.

**Rule of thumb.** For each piece, ask: if I removed this, would the answer get worse? If not, take it out.

?? In the compression example, how many tokens does the history shrink to?
- 300
- *2,300
- 8,000
- 5,700
>> A 300-token summary plus the last 10 turns at 200 tokens each (2,000) gives 2,300.

## 4
A context builder that assembles the window under a token budget, in priority order:

```python
def build_context(question, history, retrieved, tools_out, budget, count):
    parts, used = [], 0
    def add(label, text, must=False):
        nonlocal used
        n = count(text)
        if used + n <= budget or must:
            parts.append(f"<{label}>\n{text}\n</{label}>")
            used += n
            return True
        return False

    add("instructions", SYSTEM_RULES, must=True)
    add("question", question, must=True)
    for t in tools_out:                       # fresh facts first
        add("tool_result", t)
    for p in retrieved:                       # already ranked best-first
        if not add("passage", p):
            break
    for turn in reversed(history[-10:]):      # recent turns, newest first
        if not add("history", turn):
            break
    return "\n".join(parts)
```

**What practitioners tune.**

| Lever | Typical setting | Trade-off |
|---|---|---|
| Passages retrieved | 3 to 10 after re-ranking | recall against noise and cost |
| History kept verbatim | last 5 to 10 turns plus a summary | continuity against tokens |
| Order | instructions first, question last, best evidence at the edges | helps against position effects |
| Tool result size | truncate or summarise long outputs | detail against clutter |
| Cached prefix | keep stable parts at the start | cost and speed ([[caching]]) |

**Failure modes (and the names people give them).**

- **Poisoning**: a wrong fact enters the context and is repeated and trusted later.
- **Distraction**: a long history makes the model repeat past actions rather than think freshly.
- **Confusion**: too many tools or loosely related documents lead to wrong choices.
- **Clash**: two passages disagree and the model blends them.
- **Injection**: a retrieved page contains instructions ([[prompt-injection]]).

**Debugging.** Log the exact assembled context for every call ([[tracing]]). When an answer is wrong, read what the model saw. Most "model errors" turn out to be context errors: the right passage was missing, truncated or buried. Measure retrieval separately from answering ([[retrieval-metrics]]), and test changes against a fixed set of questions ([[golden-sets]]).

**Long windows do not remove the need.** Even with windows of hundreds of thousands of tokens ([[long-context]]), cost grows with length, and accuracy tends to fall as irrelevant text is added.

?? Why log the full assembled context for each model call?
- To make the model faster.
- *Most wrong answers come from what was or was not in the window, and you can only see that if you record it.
- Because logs are required by the tokeniser.
- To reduce the number of tokens.
>> Debugging means reading exactly what the model saw.

## 5
**A new name for an old problem.** The shift of attention from prompt wording to window contents has been driven by agents, whose context grows with every tool call. Anthropic's 2025 engineering guidance describes the aim as the smallest set of high-signal tokens that makes the desired behaviour likely, and discusses techniques such as compacting long histories, keeping notes outside the window, and having sub-agents work in clean windows and return short summaries ([[agent-context]], [[memory]]).

**Evidence that more is not better.** Liu and colleagues (2023) showed accuracy falling when relevant information sat in the middle of long inputs. Later work on long-context benchmarks, such as RULER (Hsieh and colleagues, 2024), found that many models whose advertised windows are very long perform worse well before reaching their limit on tasks harder than simple lookup. Chroma's 2025 technical report on "context rot" described performance degrading as input length grows even on simple tasks, though results vary by model.

**Learned context management.** Instead of hand-written rules, researchers are training models to decide what to keep, compress or fetch, treating memory operations as actions to be learned ([[tool-learning]]). Related work on prompt compression (for example LLMLingua, Jiang and colleagues, 2023) trains small models to drop tokens that carry little information.

**Open questions.**

- How to measure the quality of a context directly, rather than only the final answer.
- When automatic summaries lose the one detail that mattered.
- Whether models can learn to manage their own windows better than designed pipelines.
- How to keep context clean against deliberate attack when it includes content from the open web.

?? What did Liu and colleagues' "Lost in the Middle" study find?
- Models read the middle of a long input best.
- *Models often use information at the start and end better than information in the middle.
- Long inputs always improve accuracy.
- Position makes no difference.
>> Accuracy dropped when the relevant passage was placed in the middle of a long context.

@@ query-rewriting
say: Before searching, an assistant can rewrite a user's question, or split it into several, so the search looks for what the user means rather than what they typed.
mixup: Rewriting is not changing the user's question for the answer. The original question still goes to the model that writes the reply; only the search query is changed, and a bad rewrite can drift from the user's intent.
real: Ma and colleagues (2023) published "Query Rewriting for Retrieval-Augmented Large Language Models", proposing a "rewrite, retrieve, read" pipeline in which a small model learned, by reinforcement learning, to rewrite questions so that the later reader model answered better. Shortly before, in late 2022, Gao and colleagues described HyDE, which has a model write a made-up answer first and searches with that instead of the question.

## 1
You walk into a library and say to the librarian, "That thing about the changes, from last year." A good librarian does not search for those words. They ask a question or two and then look for "2024 policy updates, staff handbook".

Search engines, including the ones inside AI assistants, are not as clever as that librarian. They take your words and look for text that is close. If your words are vague, short or lean on the chat that came before, the search comes back empty or wrong.

**Query rewriting** is giving the assistant a librarian's habit. Before it searches, it turns the question into a better one: it fills in what "that" refers to, spells things out, and sometimes asks several different questions at once to cover more ground.

?? Why might an assistant rewrite "What about for contractors?" before searching?
- To make it shorter than three words.
- *The question only makes sense with the earlier chat, so the search needs the missing context added.
- To change the user's mind.
- To skip the search.
>> "What about for contractors?" depends on the previous turns, so a search on those words alone would find nothing useful.

## 2
**Query rewriting** means transforming a user's message into one or more queries that suit the search system, before [[rag|retrieval]] runs.

Common moves:

- **Make it standalone**: replace pronouns and gaps using the conversation ("What about contractors?" becomes "What is the annual leave policy for contractors?").
- **Expand**: add synonyms, spell out abbreviations, add the document's own vocabulary ("WFH" to "work from home, remote working").
- **Split**: break a compound question into parts, one search each.
- **Step back**: ask a more general question first to fetch background.
- **Write a pretend answer**: search with the text of a made-up answer, since answers look more like documents than questions do (HyDE).

Why it matters: questions and documents are written differently, and people ask short, vague, context-dependent things. Retrieval is often the limit on answer quality ([[retrieval-metrics]]), so fixing the query is cheap and effective.

What it is not: it is not changing what the user asked in the final answer, and not a replacement for good [[chunking]] or a good [[embedding-models|embedding model]].

**How to think about it.** There is a gap between the words a person types and the words in the documents. Rewriting is a translator standing in that gap. It leans on [[vector-search]] and [[hybrid-search]]: meaning-based search forgives some wording gaps, keyword search does not, so rewriting helps keyword search most. And it points to [[research-agents]], which take the idea further by planning many searches, reading the results and searching again.

?? A user asks, "Compare the 2023 and 2024 travel limits." What rewriting move fits best?
- Expand with synonyms only.
- *Split into two searches, one for each year, then combine the results.
- Delete the question.
- Translate to French.
>> The question needs two sets of facts, so two focused searches beat one blurry one.

## 3
**Three rewrites by hand.**

**1. Make it standalone.** Chat so far:

- User: "How many days of paid leave do permanent staff get?"
- Assistant: "25 days a year."
- User: "And for contractors?"

Searching "And for contractors?" finds almost anything. Rewritten: "How many days of paid leave do contractors get per year?" Now the search has a topic.

**2. Expand.** The user types "WFH rules". The policy document says "remote working arrangements". A keyword search for "WFH" matches nothing. Rewrite to "work from home remote working policy rules" and the keyword match appears.

**3. Split.** "Compare travel limits for 2023 and 2024" becomes:

- Query A: "travel expense limits 2023"
- Query B: "travel expense limits 2024"

Suppose each query returns its top 3 passages: A gives [a1, a2, a3], B gives [b1, b2, b3]. A single blurry search for the original might have returned 6 passages all about 2024. Splitting gives a balanced set.

**Merging results from several queries.** If a passage appears in more than one result list, it is probably relevant. A standard way to merge is reciprocal rank fusion: each list gives a passage a score of $1/(60 + \text{rank})$, and the scores are added. A passage ranked 1st in one list and 3rd in another scores $1/61 + 1/63 \approx 0.0164 + 0.0159 = 0.0323$. A passage ranked 1st in one list only scores $0.0164$. So agreement wins.

?? Using reciprocal rank fusion with constant 60, what is the score of a passage ranked 1st in one list and 3rd in another?
- About 0.0164
- *About 0.0323
- About 0.5
- About 4
>> 1/61 + 1/63 is roughly 0.0164 + 0.0159, which is about 0.0323.

## 4
A rewrite step that produces several queries, then merges the results. Here `llm` returns text and `search` returns ranked passage ids.

```python
import json
from collections import defaultdict

REWRITE = """Given the conversation and the latest question, write up to {n}
search queries that together would find the evidence needed.
Each query must make sense on its own (no pronouns that need the chat).
Return JSON: {{"queries": ["...", "..."]}}

Conversation:
{history}

Question: {question}"""

def rewrite(llm, history, question, n=3):
    out = llm(REWRITE.format(n=n, history=history, question=question), temperature=0)
    try:
        qs = json.loads(out)["queries"][:n]
    except Exception:
        qs = []
    return qs or [question]          # fall back to the original

def retrieve(llm, search, history, question, k=5):
    scores = defaultdict(float)
    for q in rewrite(llm, history, question):
        for rank, doc_id in enumerate(search(q, top_k=20), start=1):
            scores[doc_id] += 1 / (60 + rank)      # reciprocal rank fusion
    return sorted(scores, key=scores.get, reverse=True)[:k]
```

**Options in practice.**

| Technique | Idea | Cost | Risk |
|---|---|---|---|
| Standalone rewrite | resolve references from the chat | one small model call | wrong reference |
| Multi-query | several paraphrases, merged | n searches | duplicated results |
| Decomposition | one sub-question per search | n searches, possibly in sequence | missing a part |
| Step-back | general question first | two searches | too broad |
| HyDE | embed a made-up answer | one generation | invented facts steer search |

**Habits.**

- **Always keep the original query** among the searches, as a safety net.
- **Use a small, fast model** for rewriting: it sits in the user's waiting time ([[latency]]). A rewrite adding 300 ms matters.
- **Use temperature 0** for stable behaviour, and cache repeated rewrites ([[semantic-cache]]).
- **Evaluate with and without.** Measure recall at k on a set of real questions ([[retrieval-metrics]], [[golden-sets]]). Rewriting usually helps vague and conversational queries and may hurt short, exact ones such as a product code, which a rewrite may "improve" into something worse.
- **Log both query and rewrite** ([[tracing]]) so a bad answer can be traced to a bad rewrite.
- **Domain vocabulary**: feed the rewriter a short glossary of the company's own terms and abbreviations.

?? Why keep the original query among the searches even after rewriting?
- It is always the best query.
- *A rewrite can drift or fail, and the original acts as a safety net.
- It makes search slower on purpose.
- The search engine requires it.
>> Rewrites come from a model that can misread intent, so the user's own words stay as a fallback.

## 5
**Landmarks.** Gao and colleagues (2022) proposed HyDE, Hypothetical Document Embeddings: a language model writes a plausible answer, which may contain errors, and the text is embedded and used to find real documents. It improved retrieval without any labelled data, because the made-up answer captures the style and vocabulary of real passages. Ma and colleagues (2023) trained a small rewriter with feedback from the final answer's quality, showing that the best rewrite is the one that helps the reader, not the one that looks best to a person. Zheng and colleagues (2023) proposed step-back prompting, in which the model first asks a more abstract question, and found gains on knowledge-heavy and reasoning tasks.

**Towards agents.** Query rewriting is turning into planning. Instead of one rewrite, an agent plans several searches, reads what came back, and decides what to ask next ([[research-agents]], [[planning]]). Self-RAG (Asai and colleagues, 2023) trained a model to decide when to retrieve at all and to critique what it found.

**Open questions.**

- How to know when a rewrite helps, since it can improve one question and harm another.
- How to stop rewriting from drifting away from a user's meaning, especially in ambiguous questions where asking the user is better ([[human-in-loop]]).
- Whether dedicated rewriters will survive as search and reading models are trained together.
- How to cut the delay: rewriting adds a model call before anything else can happen.

?? What did Ma and colleagues (2023) add to query rewriting?
- A rule that rewrites must be under five words.
- *Training the rewriter using feedback from how well the final answer turned out.
- A proof that rewriting is never needed.
- A new embedding model.
>> Their reinforcement-learning step rewarded rewrites that led to better answers from the reader model.

@@ graph-rag
say: Graph retrieval stores facts as linked things, such as people, projects and contracts, and follows the links to gather connected facts that searching passages by similarity would miss.
mixup: Graph retrieval does not replace text search. Building the graph costs work, and it earns its keep mainly on questions that join facts or summarise a whole collection; for a single-fact lookup, plain retrieval is usually simpler and as good.
real: In 2024 researchers at Microsoft (Darren Edge and colleagues) described GraphRAG: a language model reads a document collection, extracts the entities and relationships into a graph, groups the graph into communities of closely linked items, and writes a summary of each community. Questions about the whole collection, such as "what are the main themes?", are then answered from those summaries, which ordinary passage retrieval handles poorly. Microsoft released an open-source version the same year.

## 1
Imagine a detective's wall: photos of people and places, with strings pinned between them. "Mr Khan owns Company A." "Company A signed a contract with Company B." "Company B's director is Ms Lee." Nobody wrote one note saying "Mr Khan is connected to Ms Lee", but follow the strings and you see it.

Now imagine the same facts as a pile of separate paper notes. To find the link, you would have to read them all and join them in your head. A normal search finds notes that look like your question, and "How is Mr Khan connected to Ms Lee?" does not look like any one note.

**Graph retrieval** keeps the strings. It stores facts as things (nodes) and links (edges), and when you ask a question it walks along the strings to collect the connected facts, then hands them to the model to explain.

?? Why is "How is Mr Khan connected to Ms Lee?" hard for ordinary passage search?
- The names are too short.
- *No single passage contains the answer; it appears only by joining facts from several passages.
- Search engines cannot read names.
- The passages are too long.
>> The answer needs a chain of facts spread over several documents, and similarity search finds individual passages, not chains.

## 2
**Graph retrieval** (often called GraphRAG) finds information by following links in a [[knowledge-graphs|knowledge graph]]: a store of entities (people, firms, products, contracts) and the typed relationships between them ("owns", "signed", "reports to"). It is a variant of [[rag|retrieval-augmented generation]] in which the retrieved material is a connected set of facts rather than a list of similar passages.

Where you meet it: investigations and compliance (who is linked to whom), supply chains, research literature, large internal archives, and questions of the form "what are the main themes across all of these documents?"

What it is not: it is not a database of facts that someone typed in by hand (though a graph can be built that way), and it is not always better. Plain [[vector-search]] is good at "find the passage that says X".

**How to think about it.** Passage retrieval answers "which text is similar to my question?" Graph retrieval answers "what is connected to this thing, and how?" The first is a lookup; the second is a walk. Many questions need the walk: multi-hop questions (A relates to B, B relates to C), counting or listing across many documents, and big-picture summaries. In practice systems combine both: use meaning-based search to find the starting entities, then expand along the links. The graph itself is usually built with a language model reading text and extracting entities and relations ([[graph-data]], [[graph-db]]), which is where much of the cost lies.

?? Which question is best suited to graph retrieval?
- "What is the phone number of the helpdesk?"
- *"Which of our suppliers share a director with a company we have a dispute with?"
- "Translate this sentence."
- "What is 7 times 8?"
>> The question needs hops across linked facts, which a graph follows directly.

## 3
**A multi-hop question by hand.** Facts extracted from three separate documents, stored as triples (subject, relation, object):

| Document | Triple |
|---|---|
| Doc 1 | (Khan, owns, Company A) |
| Doc 2 | (Company A, signed contract with, Company B) |
| Doc 3 | (Ms Lee, directs, Company B) |

Question: "Is Mr Khan linked to Ms Lee?"

**Plain retrieval.** The question mentions Khan and Lee. The three passages each mention one of them or neither. A top-2 search might return Doc 1 and Doc 3. Doc 2, the bridge, mentions neither name, so it is left out. The model cannot connect the two.

**Graph retrieval.**

1. Find the starting nodes: Khan and Lee.
2. From Khan, follow edges: Khan, owns, Company A.
3. From Company A, follow: signed contract with, Company B.
4. From Company B, the edge "directs" comes from Ms Lee. We have reached Lee.

The path is Khan, Company A, Company B, Lee: three hops. The system gives the model those three triples (with the sentences they came from). The model replies: "Mr Khan owns Company A, which has a contract with Company B, directed by Ms Lee."

**Cost of the walk.** If every node has 10 links, one hop reaches 10 nodes, two hops 100, three hops 1,000. So systems limit hops (usually 2 to 3) and rank the paths, otherwise the context fills with noise.

**Global questions.** For "what are the main themes?", the graph is divided into communities (clusters densely linked inside). Each community gets a short summary written by a model. A question over the whole collection is answered by combining the community summaries, rather than by reading every passage.

?? With 10 links per node, about how many nodes could be reached in three hops?
- 30
- 100
- *1,000
- 10,000
>> Each hop multiplies the reach by 10: 10 × 10 × 10.

## 4
A small example using the `networkx` library for the graph and a model call for building and answering. Real systems use a graph database such as Neo4j ([[graph-db]]).

```python
import networkx as nx

G = nx.MultiDiGraph()
def add_triples(triples, source):
    for s, rel, o in triples:
        G.add_edge(s, o, relation=rel, source=source)

def neighbourhood(entities, hops=2):
    """Collect edges within `hops` of the starting entities."""
    seen, frontier, facts = set(entities), set(entities), []
    for _ in range(hops):
        nxt = set()
        for n in frontier:
            for u, v, d in list(G.out_edges(n, data=True)) + list(G.in_edges(n, data=True)):
                facts.append((u, d["relation"], v, d["source"]))
                nxt |= {u, v}
        frontier = nxt - seen
        seen |= nxt
    return facts

# extraction (build time): one model call per chunk
EXTRACT = "List (subject, relation, object) triples stated in the text. JSON only.\n\n{chunk}"
```

**The pipeline.**

1. **Extract**: for each chunk, ask a model for entities and relations. This is the expensive step: it can cost as much as reading the whole collection once with a language model.
2. **Resolve**: "J. Smith", "John Smith" and "Smith" may be one person. Merging them (entity resolution) matters a great deal; mistakes make false links.
3. **Store**: in a graph store, with a pointer from each edge back to its source passage, so answers can cite evidence.
4. **Query**: find entry nodes (by name match or [[vector-search]] over entity descriptions), expand 1 to 3 hops, rank, and pass facts plus source text to the model.
5. **Optional communities**: detect clusters with an algorithm such as Leiden and summarise each ([[clustering]]).

**Trade-offs.**

| Approach | Strong at | Weak at | Cost |
|---|---|---|---|
| Vector passages | one-fact lookup, fuzzy wording | joins, whole-collection questions | low |
| Graph walk | multi-hop, relationships, audit trails | messy text, missing links | build cost high |
| Community summaries | "main themes" questions | specific detail | high at build time, cheap per query |
| Hybrid | most mixed workloads | complexity | highest |

**Failure modes.** Missed extractions (the edge was never found), wrong merges of entities, stale graphs when documents change ([[sync-changes]]), and context blow-up when a very well-connected node (a "hub") drags in thousands of edges. Mitigate with relation types, hop limits, scoring by path relevance and caps per node. Evaluate on multi-hop questions with known answers ([[golden-sets]]), comparing against a plain-retrieval baseline, since the graph must earn its added cost.

?? Why is entity resolution (merging "J. Smith" and "John Smith") important when building the graph?
- It makes the graph look tidier.
- *If the same thing appears as two nodes, links are split or false links are created, so paths are missed or wrong.
- It reduces the number of tokens in the answer.
- It is required by the database.
>> The graph's value is in correct connections, and these depend on each real-world thing being a single node.

## 5
**Landmarks.** Edge and colleagues (2024) at Microsoft Research introduced GraphRAG for "query-focused summarisation": questions that need a view of an entire corpus, which standard retrieval cannot answer because no single passage holds the answer. Their method builds an entity graph with a language model, detects communities, pre-writes summaries at several levels and then combines them to answer. In their experiments, answers were judged more comprehensive and more diverse than those from plain retrieval on global questions. Before this, research on knowledge-graph question answering (for example the many "multi-hop" datasets such as HotpotQA, Yang and colleagues, 2018) had shown that questions needing two or more documents are where simple retrieval struggles.

**Lighter variants.** Since the cost of building a graph is high, later work looks for cheaper designs: indexing only the entities and relations that matter, building the graph lazily at query time, or using personalised PageRank to spread relevance from the starting nodes (HippoRAG, Gutiérrez and colleagues, 2024, which takes inspiration from how memory links ideas).

**Honest evaluation.** Comparisons are tricky: benchmarks favour one design or another, and the quality of the graph depends on the extraction model. Graph methods help most on relational and global questions, and may add little, or cost more, on simple ones. Teams increasingly route questions to the right method ([[model-routing]] style) instead of using a single approach.

**Open questions.**

- How to build and update graphs cheaply and accurately at company scale.
- How to evaluate answers to "global" questions, which have no single right answer.
- How to keep a graph current when its documents change.
- Whether long-context models, which can read large collections directly, make graph structure unnecessary for some uses, or whether structure remains better for audit and explanation.

?? What kind of question did Edge and colleagues (2024) design GraphRAG for?
- Single-fact lookups.
- *Questions about a whole collection, such as its main themes, which no single passage answers.
- Translation of documents.
- Arithmetic problems.
>> Community summaries over an entity graph let the system answer corpus-wide questions that passage retrieval handles poorly.

@@ golden-sets
say: A golden set is a fixed collection of real questions with answers that experts have agreed are good, used to judge every change you make to an AI system.
mixup: A golden set is not training data and it is not a one-off test. The system must never learn from it, and it must keep growing as new failures appear, or the scores stop meaning anything.
real: SQuAD, released by Rajpurkar and colleagues at Stanford in 2016, held over 100,000 questions about Wikipedia passages, with answers marked in the text by crowd workers. For its development and test sets, each question had several human answers, so a system's reply could be scored against more than one acceptable wording. It became a yardstick that made progress in reading comprehension measurable year after year.

## 1
A teacher is trying out a new way of teaching fractions. How will she know it works? She cannot just feel it. So she keeps one fixed quiz of twenty questions, with an answer key she has checked carefully. She gives the same quiz before and after the change, and compares the marks.

If she changed the quiz every time, she could not tell whether the class improved or the quiz got easier. So the quiz stays fixed, and the key is trusted.

A **golden set** is that quiz for an AI assistant. It holds real questions that users ask, each with an answer that people who know the subject have agreed is good. Every time you change the assistant, a new prompt, a different model, better search, you run the quiz and see whether the marks went up or down.

?? Why keep the same questions fixed from one test to the next?
- So the assistant memorises them.
- *So that a change in the score reflects a change in the assistant, not in the test.
- Because new questions are not allowed.
- To make the test shorter.
>> A stable yardstick is the only way to tell whether a change helped.

## 2
A **golden dataset** is a curated set of inputs (usually real user questions), each paired with a reference answer or a checklist of what a good answer contains, agreed by qualified people. It is the trusted core of an [[evals|evaluation]].

Where you meet it: every serious AI product. A bank's document assistant might have 300 questions on policy with answers checked by the policy owners. When someone proposes a new model or prompt, the team scores it on the golden set first.

What it is not:

- **Not training data.** If the system learns from the golden set, its score no longer measures anything ([[leakage]], [[contamination]]).
- **Not a random sample of the internet.** It is built to cover what users really need, including awkward cases.
- **Not finished.** It grows as new failures are found.

**How to think about it.** A golden set is the one place where your team's judgement is written down and frozen. Everything cheaper, such as a [[llm-judge|model grading answers]], is calibrated against it: you trust the model judge only to the extent that it agrees with golden labels. The answers come from careful [[annotation|labelling]], done by experts with guidelines, because wrong golden answers punish good systems and reward bad ones. And the golden set feeds the rest of the loop: [[retrieval-metrics]] use golden passages, [[rubrics]] describe what a good answer contains, and [[eval-ci]] runs the set automatically on every change.

?? Why should a golden set be kept out of the system's training data?
- Because it is too small to train on.
- *If the system has seen the answers, a high score measures memory, not ability.
- Because training data must be in another language.
- Because it would slow training.
>> Leaked test items make the score look better than the real-world quality.

## 3
**Building a small golden set by hand.**

1. **Collect real questions.** Take 200 questions from user logs, plus 20 deliberately tricky ones: vague wording, questions whose answer is "not in the documents", questions with two parts, out-of-date policy.
2. **Choose answers.** For each, write the reference answer, and note the source passage that supports it. For "not in the documents", the right answer is "I cannot find that".
3. **Have two experts check.** Where they disagree, discuss and fix the wording.
4. **Freeze it.** Give it a version number.

**Check the labels: agreement between experts.** Two reviewers each mark 100 answers as good or bad. They agree on 90. Chance agreement, if both say "good" 70% of the time, is $0.7 \times 0.7 + 0.3 \times 0.3 = 0.58$. Cohen's kappa corrects for chance:

$$\kappa = \frac{0.90 - 0.58}{1 - 0.58} = \frac{0.32}{0.42} \approx 0.76$$

A kappa around 0.76 is decent agreement; far lower means the guidelines need work.

**How many questions are enough?** Suppose the system gets 80 of 100 questions right, so accuracy is 0.8. The standard error is $\sqrt{0.8 \times 0.2 / 100} = 0.04$, so a rough 95% range is $0.8 \pm 0.08$, from 72% to 88%. A new version scoring 83% is inside that range: you cannot say it is better. With 400 questions the standard error halves to 0.02, giving $\pm 0.04$. So a small set only detects big changes.

**Coverage.** Tag each question by topic and difficulty and report scores per tag, so a gain in one area does not hide a loss in another.

?? A system scores 80 out of 100 on a golden set. A new version scores 83. What can you conclude?
- The new version is definitely better.
- *The difference is within the noise of a 100-question set, so you cannot be sure.
- The old version is broken.
- The set is too large.
>> The standard error is about 4 points, so a 3-point change is not clearly real.

## 4
A golden set is usually a versioned file in the repository, run by a small harness.

```python
import json, statistics

def load(path):
    return [json.loads(l) for l in open(path)]     # one JSON object per line

# example line:
# {"id": "q-0042", "question": "How many leave days carry over?",
#  "reference": "Up to 5 days.", "source": "hr-policy-v7#s3",
#  "tags": ["hr", "numeric"], "answerable": true}

def run(system, judge, items):
    results = []
    for it in items:
        answer = system(it["question"])
        score = judge(it["question"], it["reference"], answer)   # 0 or 1
        results.append({**it, "answer": answer, "score": score})
    return results

def report(results):
    by_tag = {}
    for r in results:
        for t in r["tags"]:
            by_tag.setdefault(t, []).append(r["score"])
    return {t: round(statistics.mean(v), 3) for t, v in by_tag.items()}
```

**Design choices.**

| Choice | Options | Advice |
|---|---|---|
| Size | 50 to 1,000+ | start with 50 to 100; grow with every bug found |
| Source of questions | user logs, experts, synthetic | real logs first; synthetic to fill gaps, checked by people ([[synthetic-data]]) |
| Reference form | exact answer, key facts, rubric | exact for numbers; a [[rubrics|rubric]] for open answers |
| Scoring | exact match, model judge, human | judge calibrated on a human-labelled slice ([[llm-judge]]) |
| Splits | dev set (tune on it), test set (rarely touched) | keep a hidden slice so you do not overfit the dev set |

**Failure modes.**

- **Overfitting to the set**: after many rounds of tuning on the same questions, gains stop carrying to real traffic. Refresh a share each quarter and hold out a private slice.
- **Stale answers**: policy changes make reference answers wrong. Link each item to a source and its version, and re-check on change ([[sync-changes]]).
- **Privacy**: real questions may contain personal data; scrub them first ([[redaction]]).
- **Unrepresentative sample**: if logs are mostly easy questions, the score will be flattering. Oversample hard cases and report them separately.
- **Label errors**: when the system "fails" an item, read it. Often the reference is wrong; fix it and bump the version ([[error-analysis]]).
- **Add every production failure.** Each bad answer a user reports becomes a new item, so the same bug cannot return unnoticed ([[online-evals]]).

?? Why link each golden item to a source document and version?
- To make the file bigger.
- *So you can find and fix reference answers that become wrong when the policy changes.
- Because the judge requires a link.
- To hide the question from the model.
>> References go stale when sources change, and the link shows which items to re-check.

## 5
**Benchmarks as golden sets.** Public benchmarks play the same role across the field: SQuAD (Rajpurkar and colleagues, 2016) for reading comprehension, and later collections for knowledge and reasoning. Their history shows the main danger. Once a benchmark is public and widely used, systems are tuned to it, and sometimes trained on it by accident, so scores rise faster than real ability ([[benchmarks]], [[contamination]]). Many groups now keep test sets private, rotate them, or build live benchmarks from new material.

**Noisy golds.** Studies of popular datasets have found that a noticeable share of labels are wrong or ambiguous. Northcutt and colleagues (2021) estimated label errors in the test sets of ten widely used benchmarks, finding an average of more than 3%, and showed that these errors can change which model looks best. For a company golden set, the lesson is to audit the golds as carefully as the system.

**Golden sets for regulated work.** In banking and healthcare, auditors ask for evidence that a change did not make the system worse. A versioned golden set with recorded scores per release is that evidence ([[model-risk]], [[governance]]).

**Beyond single answers.** Open-ended tasks have no single right answer, so golden items increasingly hold rubrics or preference rankings, and agent tasks hold whole expected trajectories ([[agent-evals]]).

**Open questions.**

- How to build golden sets for tasks where experts disagree.
- How to keep a set both fixed and relevant as users and documents change.
- How much of a golden set can safely be generated by models, given that model-written questions share the biases of the model.
- How to detect that a model has seen benchmark items, without access to its training data.

?? What did Northcutt and colleagues (2021) find about popular benchmark test sets?
- They are perfect.
- *They contain a small but meaningful share of wrong labels, enough to change model rankings.
- They contain no real data.
- They are always too easy.
>> They estimated label errors averaging more than 3% across ten datasets and showed this could affect which model appears best.

@@ retrieval-metrics
say: Retrieval is measured by asking whether the right passages came back, and how near the top: recall at k asks if they were in the top k, and reciprocal rank rewards putting the first right one high.
mixup: A fluent, correct-sounding answer does not mean retrieval worked, and a wrong answer does not mean the model is at fault. Measure the search on its own, because if the right passage is never retrieved, no model can use it.
real: The BEIR benchmark (Thakur and colleagues, 2021) gathered 18 retrieval datasets across different domains and tasks, and measured systems with a ranking score called nDCG@10. A striking finding was that the old keyword method BM25 stayed a strong baseline when tested on subjects the newer neural retrievers had not been trained on, which showed why retrieval has to be measured on your own kind of data.

## 1
You ask a librarian for the three best books on volcanoes, and she gives you a stack of ten. Is she doing well? That depends on two things. Did the good books make it into the stack? And did she put them on top, or bury them under books about gardening?

If the best book is first, you are happy. If it is ninth, you may have given up before you found it. If it is not in the stack at all, nobody can help you.

An AI assistant that answers from documents has a librarian inside it: the search step. Its stack is the handful of passages passed to the model. We score it by checking whether the right passages are in the stack and how high they are. Those scores have names: **recall at k** and **reciprocal rank**.

?? If the right passage is not among the ones the search returns, what happens?
- The model finds it anyway.
- *The model cannot use it and may guess or say it does not know.
- The model reads the whole library.
- The answer is always correct.
>> The model only sees what retrieval hands it, so a missing passage cannot support the answer.

## 2
**Retrieval metrics** score a search step against a list of passages that people have marked as relevant for each test question.

- **Recall at k** (recall@k): of the relevant passages, what fraction appear in the top k results?
- **Precision at k**: of the top k results, what fraction are relevant?
- **Reciprocal rank** (RR): one divided by the position of the first relevant result. **Mean reciprocal rank** (MRR) averages this over many questions.
- **nDCG**: a score that gives more credit for relevant results placed higher and handles degrees of relevance.

Why it matters: in a [[rag|retrieval-based assistant]], retrieval quality often limits answer quality more than the model does. If recall@5 is 60%, then 40% of the relevant passages never reach the model; when each question has one relevant passage, that means four questions in ten where it never sees the evidence. Measuring retrieval separately tells you whether to fix search or the prompt.

What it is not: it does not measure whether the answer is correct or well written; that is a different test ([[faithfulness]], [[evals]]).

**How to think about it.** Retrieval is a [[ranking]] problem, and these metrics come from search engines. They use the ideas of [[precision-recall|precision and recall]] but add position, since a list has an order. Pick the metric to match the use: if the model reads the top 5 passages whatever their order, recall@5 is the right number; if the user sees a ranked list and clicks the first, reciprocal rank matters. The metrics sit on top of a [[golden-sets|golden set]] that records which passages are relevant to each question.

?? An assistant passes the top 5 passages to the model, in any order. Which metric matters most?
- Reciprocal rank.
- *Recall at 5.
- Total number of passages in the library.
- The model's temperature.
>> If order inside the 5 does not matter, the question is whether the right passages are among them.

## 3
**Worked example.** One question. The golden set says passages A and B are relevant. The search returns, in order: X, A, Y, B, Z.

| Rank | Passage | Relevant? |
|---|---|---|
| 1 | X | no |
| 2 | A | yes |
| 3 | Y | no |
| 4 | B | yes |
| 5 | Z | no |

- **Recall@3**: relevant passages in the top 3 is 1 (A), out of 2. Recall@3 = 1/2 = 0.5.
- **Recall@5**: both A and B, so 2/2 = 1.0.
- **Precision@3**: 1 relevant out of 3 results = 1/3 ≈ 0.33.
- **Reciprocal rank**: the first relevant result is at rank 2, so RR = 1/2 = 0.5.

**Averaging over questions.** Three questions with first-relevant ranks of 1, 2 and 4:

$$\text{MRR} = \frac{1}{3}\left(1 + \frac{1}{2} + \frac{1}{4}\right) = \frac{1.75}{3} \approx 0.58$$

If a question's right passage is never returned, its RR is 0.

**nDCG for the same list.** Gain at rank $i$ is discounted by $\log_2(i+1)$:

$$\text{DCG} = \frac{1}{\log_2 3} + \frac{1}{\log_2 5} \approx 0.631 + 0.431 = 1.062$$

The best possible order puts A and B at ranks 1 and 2: $1 + 0.631 = 1.631$. So $\text{nDCG} = 1.062 / 1.631 \approx 0.65$.

**Which to trust?** Recall@k tells you if the evidence was available. MRR and nDCG tell you how well it was ordered. Report recall@k first for assistants, since the model can read all k passages.

?? In the example, why is reciprocal rank 0.5 and not 1?
- Because two passages are relevant.
- *The first relevant passage, A, sits at rank 2, and RR is 1 divided by that rank.
- Because X is wrong.
- Because the list has five items.
>> RR looks only at the position of the first relevant result: 1/2.

## 4
Metrics are a few lines of code. The hard part is the labelled data.

```python
import math

def recall_at_k(ranked, relevant, k):
    return len(set(ranked[:k]) & set(relevant)) / len(relevant)

def reciprocal_rank(ranked, relevant):
    for i, d in enumerate(ranked, start=1):
        if d in relevant:
            return 1 / i
    return 0.0

def ndcg_at_k(ranked, relevant, k):
    dcg = sum(1 / math.log2(i + 1)
              for i, d in enumerate(ranked[:k], start=1) if d in relevant)
    ideal = sum(1 / math.log2(i + 1)
                for i in range(1, min(len(relevant), k) + 1))
    return dcg / ideal if ideal else 0.0

def evaluate(search, golden, k=5):
    rows = [(search(q["question"], top_k=k), set(q["relevant"])) for q in golden]
    return {
        f"recall@{k}": sum(recall_at_k(r, rel, k) for r, rel in rows) / len(rows),
        "mrr": sum(reciprocal_rank(r, rel) for r, rel in rows) / len(rows),
        f"ndcg@{k}": sum(ndcg_at_k(r, rel, k) for r, rel in rows) / len(rows),
    }
```

Libraries: `ranx`, `pytrec_eval`, `ir_measures` and the BEIR toolkit compute these and many more; the MTEB benchmark uses the same family of scores for embedding models.

**Practical choices.**

| Choice | Typical value | Note |
|---|---|---|
| k | 5 to 10 | match how many passages you give the model |
| Candidates before re-ranking | 50 to 100 | measure recall@50 for the first stage, recall@5 after re-ranking ([[hybrid-search]]) |
| Relevance labels | from experts or model judge | cheap labels first, human spot-checks |
| Unit | chunk or document | a chunk-level label is stricter; document-level hides bad chunking ([[chunking]]) |

**Debugging by metric.**

- **Low recall@50**: the right passage is not even in the candidate pool. Look at [[chunking]], [[embedding-models]], missing documents, or the need for [[query-rewriting]].
- **High recall@50 but low recall@5**: ordering is the problem. Add or improve a re-ranker.
- **Good retrieval, bad answers**: the problem is the prompt or the model, not search.
- **Scores fall after a change**: compare per-question results and read the questions that dropped.

**Caveats.** Labels are incomplete: a passage the system finds may be relevant but unlabelled, so it counts as a miss. Metrics ignore duplicates (five near-copies of one passage fill the list), and recall does not say whether the passages together contain the full answer. For a question needing three facts, define recall over all three. Track metrics on slices (topic, question type), and keep a note of the date, index version and embedding model with each score ([[experiment-tracking]]).

?? Recall@50 is high but recall@5 is low. What does this suggest?
- The documents are missing from the index.
- *The right passages are found but ranked too low, so a re-ranker or better scoring is needed.
- The model is too small.
- The question is too short.
>> The candidates contain the evidence, but the order puts it outside the top 5.

## 5
**Landmarks.** Thakur and colleagues (2021) built BEIR to test retrieval on data unlike the training data. They found that BM25 was a hard baseline to beat out-of-domain, while models that did best in-domain could do worse elsewhere, and that re-ranking and late-interaction methods generalised better. Muennighoff and colleagues (2022) extended the idea with MTEB, a broad benchmark for embedding models across tasks and languages. Karpukhin and colleagues (2020) showed with Dense Passage Retrieval that learned embeddings could beat BM25 for open-domain question answering when trained on enough question-passage pairs.

**Retrieval is often the bottleneck.** Work on retrieval-augmented models has repeatedly found that giving the model the right passage helps much more than changing the model, and that adding irrelevant passages can harm answers (for example Shi and colleagues, 2023, on large language models being distracted by irrelevant context). This is why teams track retrieval metrics separately.

**Better measures.** Classic metrics assume a human reads the ranked list. When a model reads the list, what matters is whether the set contains what is needed, and whether extra passages mislead. Newer approaches score retrieval by its effect on the final answer, or use a model judge to rate whether the retrieved context is sufficient and free of distraction.

**Open questions.**

- How to build relevance labels at scale without missing relevant passages.
- How to measure "does this set of passages contain everything needed?" for multi-part questions ([[graph-rag]]).
- How to evaluate retrieval for agents that search repeatedly and adapt ([[research-agents]]).
- How to make retrieval scores predict end-to-end quality better than they do now.

?? What did BEIR show about the keyword method BM25?
- It is useless today.
- *It remained a strong baseline on out-of-domain data where many neural retrievers did worse.
- It always beats embeddings.
- It cannot be measured.
>> BEIR tested systems on varied datasets and found BM25 hard to beat when data differed from training data.

@@ rubrics
say: A rubric lists, in plain words, what a good answer must contain and how many points each part earns, so different graders, human or model, give the same score.
mixup: A rubric is not a vague "rate this answer from 1 to 10". Its power comes from specific, checkable criteria; loose criteria give you the same disagreement as having none.
real: HealthBench, published by OpenAI in 2025, tested language models on thousands of realistic health conversations. For each conversation, physicians wrote a custom rubric of criteria, some earning points (for example, advising urgent care for a warning sign) and some losing points (for example, an unsafe suggestion). A model then marked each answer against the criteria, and scores were totalled. The approach turned open-ended, high-stakes answers into something that could be scored the same way every time.

## 1
Two teachers mark the same essay. One gives it 7 out of 10, the other 4. Both are sensible people. They simply had different pictures in their heads of what a good essay is.

Now give both a marking sheet. "One point if it states a clear main argument. One point for each piece of evidence, up to three. One point if it answers the opposing view. One point for clear writing." Now the two scores come much closer, because each is checking the same list.

That marking sheet is a **rubric**. For AI answers, it does the same job. A rubric tells a person, or another model, exactly what to look for and how to score it, so that a good answer gets a good score whoever does the marking.

?? What does a rubric do?
- It makes answers longer.
- *It spells out what a good answer contains so different graders score alike.
- It trains the model's weights.
- It translates answers.
>> Shared, explicit criteria reduce differences between graders.

## 2
A **rubric** is a written set of criteria for judging an answer, each with a description and a score, used by human reviewers or by a [[llm-judge|model judge]].

Types:

- **Checklist rubric**: yes/no items ("Mentions the 5-day carry-over limit"). Easiest to score reliably.
- **Scale rubric**: levels from 1 to 4 with a description of each ("4: fully correct with source; 3: correct but no source; ...").
- **Weighted rubric**: items have different weights; negative weights penalise harm.
- **Reference-based**: criteria drawn from an expert answer in the [[golden-sets|golden set]].

Where you meet them: scoring assistants, grading essays and code, checking safety, and increasingly in training, where scores from a rubric serve as a reward ([[rlhf]], [[rl-verifiable]]).

What it is not: it is not a replacement for human judgement on hard cases; it is a way to write that judgement down.

**How to think about it.** A rubric turns "is this good?", which is a matter of taste, into a set of small questions, each of which has a more checkable answer. This is the same trick that made [[chain-of-thought|asking for steps]] work: break a hard judgement into easier ones. It supplies the missing piece for [[llm-judge|model judges]], which are only as good as their instructions, and for [[evals]] in general: a score is only worth as much as the criteria behind it. The path leads to [[trajectory-evals]], which apply rubrics to the whole path an agent took, not just its final answer.

?? Which criterion is best for a rubric?
- "The answer is good."
- *"States that unused leave carries over up to 5 days."
- "Sounds nice."
- "Is better than the last answer."
>> It is specific and can be checked yes or no against the answer.

## 3
**A rubric by hand.** Task: the assistant answers "Can I expense a taxi home after a late meeting?" The policy: taxis are covered after 9 pm when public transport has stopped, with a receipt, up to $60.

| Criterion | Points |
|---|---|
| States that late taxis can be expensed | +2 |
| Gives the condition: after 9 pm, when transport has stopped | +2 |
| Mentions that a receipt is needed | +1 |
| States the $60 limit | +1 |
| Invents a rule not in the policy (for example, "managers must approve") | −3 |

Maximum: 6 points.

**Marking two answers.**

Answer 1: "Yes, if you are working late. Keep your receipt and stay under $60." Scores: +2 (taxi allowed), +0 (no 9 pm condition), +1 (receipt), +1 (limit) = 4 out of 6.

Answer 2: "Yes, after 9 pm when no public transport runs. You need a receipt, the limit is $60, and your manager must approve it." Scores: +2, +2, +1, +1, −3 (invented approval rule) = 3 out of 6.

Answer 2 is more complete but invents a rule, and the negative item catches it. Without it, Answer 2 would win 6 to 4, rewarding a falsehood.

**Agreement test.** Have two people (or a person and a model judge) mark the same ten answers using this sheet. Count the items on which they differ. If they differ often on one item, the wording is unclear: rewrite it. For example, "mentions the condition" is vague; "states a time (after 9 pm) and that transport has stopped" is checkable.

?? Why does the rubric include a negative item for inventing a rule?
- To make the maximum score higher.
- *So that a fuller but partly false answer does not outscore a shorter, correct one.
- To punish short answers.
- Negative items are required.
>> Penalties let the score reflect harm or error, not only coverage.

## 4
A rubric-based model judge, returning one verdict per criterion so the total is computed in code, not by the model.

```python
import json

RUBRIC = [
    {"id": "allowed",   "points": 2,  "check": "States that late taxis can be expensed."},
    {"id": "condition", "points": 2,  "check": "Says after 9 pm and when public transport has stopped."},
    {"id": "receipt",   "points": 1,  "check": "Says a receipt is required."},
    {"id": "limit",     "points": 1,  "check": "States the $60 limit."},
    {"id": "invented",  "points": -3, "check": "Asserts a rule that is not in the policy text."},
]

JUDGE = """You are grading an answer against a policy.
Policy:
{policy}

Answer:
{answer}

For each criterion, reply true if the answer meets it, else false.
Criteria: {criteria}
Return JSON like {{"allowed": true, ...}} and nothing else."""

def grade(llm, policy, answer):
    crit = "; ".join(f'{r["id"]}: {r["check"]}' for r in RUBRIC)
    verdict = json.loads(llm(JUDGE.format(policy=policy, answer=answer, criteria=crit),
                             temperature=0))
    total = sum(r["points"] for r in RUBRIC if verdict.get(r["id"]))
    return total, verdict
```

**Design rules practitioners follow.**

- **One idea per criterion.** "Correct and well written" is two things. Split it.
- **Observable wording.** Write what a grader can find in the text, not how it feels.
- **Show the evidence.** Ask the judge to quote the part of the answer that meets each item, then check that quote exists; this cuts false passes.
- **Compute the total yourself.** Models add up badly and drift; keep arithmetic in code.
- **Calibrate.** Mark 50 to 100 answers by hand, compare with the judge, and measure agreement (Cohen's kappa or simple percent). Revise items where they diverge ([[annotation]]).
- **Guard against known judge biases**: preferring longer answers, preferring its own style, and being swayed by the order of two answers ([[llm-judge]]). Rubrics help because each item is narrow.
- **Version the rubric** with the golden set so scores stay comparable ([[prompt-versioning]]).

| Style | Reliability | Cost | Best for |
|---|---|---|---|
| Checklist | high | low | facts, policy, safety |
| 1-to-4 scale | medium | low | writing quality, tone |
| Pairwise preference | medium | medium | comparing two systems |
| Weighted with penalties | high | medium | high-stakes, mixed goals |

**Failure modes.** Criteria that miss what really matters (the rubric is satisfied but the answer is unhelpful); gaming, where a system learns to hit rubric items without being useful; and rubric rot, when policy changes and the criteria do not.

?? Why ask the judge for a verdict per criterion and add up the points in code?
- Code is faster than reading.
- *Models are unreliable at arithmetic and drift when asked for a single overall number.
- Rubrics cannot have totals.
- It saves tokens.
>> Separate yes/no verdicts are easier to get right, and code sums them exactly.

## 5
**Judges and rubrics.** Zheng and colleagues (2023) showed that strong language models, used as judges on open-ended questions, agreed with human preferences about as often as humans agree with each other (over 80% in their tests), while documenting biases such as favouring longer answers and the first of two options. Kim and colleagues (2023) introduced Prometheus, an open model trained to grade answers given a custom score rubric and a reference, which let people run rubric-based grading without relying on a closed model.

**Rubrics in expert domains.** HealthBench (OpenAI, 2025) used physician-written rubrics, with positive and negative criteria per conversation, to evaluate models on health dialogue, an area where a single "correct answer" does not exist.

**Rubrics as training signal.** Where answers cannot be checked automatically, such as writing or advice, rubrics can supply a reward. Work on "rubrics as rewards" in 2025 (for example Gunjal and colleagues) trained models with reinforcement learning using rubric scores in place of a learned preference model, reporting gains on medical and science questions. The appeal is that criteria are readable, so you can see what is being rewarded. The risk is the usual one: the model may learn to satisfy the checklist without the intent behind it ([[spec-gaming]]).

**Open questions.**

- How to write rubrics that capture what matters, without being gamed.
- Whether rubrics can be generated by models without importing the model's own blind spots.
- How to measure when a rubric score and real usefulness part ways.
- How to apply rubrics to long, multi-step work such as agent tasks ([[trajectory-evals]]).

?? What risk comes with using rubric scores as a training reward?
- Rubrics are too expensive to read.
- *The model may learn to satisfy the checklist items without achieving the real goal behind them.
- Models cannot read rubrics.
- Rubrics make the model smaller.
>> Optimising a proxy can drift from the intent, a form of specification gaming.

@@ quality-cost-speed
say: Quality, cost and speed pull against each other, so you usually get two of the three; choosing the model, prompt length and retrieval depth is choosing a point on that triangle.
mixup: The triangle is not a law of nature, and the best answer is not always the best product. Often a cheaper, faster model is good enough for most requests, and the skill is in knowing which requests are which.
real: When Anthropic released its Claude 3 family in March 2024, it offered three models of different size under the names Haiku, Sonnet and Opus, with the smallest being the fastest and cheapest and the largest the most capable and most expensive. Other providers sell similar tiers. The pricing pages themselves show the triangle: the same company sells different points on it, and customers choose per task.

## 1
When you need to get across town, you can take a taxi, a bus or a bicycle. The taxi is quick and comfortable but costs a lot. The bus is cheap and fairly comfortable but slow. The bicycle is free and healthy but takes effort and does not go far. There is no single best choice. It depends on how far you are going, how much time you have, and what you can spend.

Choosing an AI model is the same sort of choice. A large, clever model gives better answers but costs more and takes longer. A small model is cheap and quick but sometimes gets things wrong.

Three things pull against each other: **quality** (how good the answers are), **cost** (what each answer costs to produce) and **speed** (how long the user waits). You can usually have two of them. Part of building a good product is picking where on the triangle to stand.

?? You want fast and cheap. What are you most likely to give up?
- Speed.
- *Some quality on hard questions.
- Nothing, it is free.
- Privacy only.
>> Cheaper, faster models are smaller, so they are usually less capable on hard tasks.

## 2
**The quality, cost and speed triangle** says that improving one corner usually worsens another:

- Better quality: a bigger model, longer instructions, more retrieved passages, asking for steps ([[chain-of-thought]]), voting across several runs. All of these raise cost and delay.
- Lower cost: a smaller model, shorter prompts, fewer passages, [[caching]].
- Faster answers: a smaller model, shorter output, [[streaming]], close hardware.

Every product sits somewhere inside it. A customer chatbot wants speed and low cost, with good-enough quality. An overnight contract review wants quality and cost, and can wait ([[batch-api]]). A trading assistant may want speed and quality and pay for both.

What it is not: it is not a rule that the biggest model is always best, or that cheapness means poor. Many tasks, such as sorting emails or extracting dates, are done as well by a small model as by a large one.

**How to think about it.** Treat each request as having a quality target, a time budget and a price ceiling, then pick the cheapest setup that meets the target ([[multi-goal]] is the skill of weighing goals that conflict). Know your numbers: [[cost|cost per token]] and [[latency]] are both measurable, and quality is measurable with [[evals]]. When different requests need different points, do not pick one point for all: send each request where it belongs, which is [[model-routing]]. The sum over a whole job, not a single call, is the [[cost-per-task|cost per task]].

?? Which job is best suited to a slow, cheap, high-quality setup?
- A live voice assistant.
- *Reviewing thousands of contracts overnight.
- Autocomplete as you type.
- A search box with instant suggestions.
>> Work that can wait lets you trade speed away for quality and low cost.

## 3
**Comparing three setups by hand.** The prices below are made up for the exercise; real prices change often, so look up current ones.

| Setup | Quality (out of 100 on your golden set) | Price per 1M input tokens | Price per 1M output tokens | Speed (output tokens per second) |
|---|---|---|---|---|
| Small | 70 | \$0.25 | \$1.25 | 150 |
| Medium | 85 | \$3 | \$15 | 70 |
| Large | 92 | \$15 | \$75 | 40 |

**One request:** 2,000 input tokens (instructions plus passages) and 300 output tokens.

- **Small**: input \$0.25 × 0.002 = \$0.0005; output \$1.25 × 0.0003 = \$0.000375; total about \$0.00088. Time to write 300 tokens: 300 / 150 = 2 seconds.
- **Medium**: input \$0.006; output \$0.0045; total \$0.0105. Time: 300 / 70 ≈ 4.3 seconds.
- **Large**: input \$0.03; output \$0.0225; total \$0.0525. Time: 300 / 40 = 7.5 seconds.

**At scale.** A million requests a month: Small about \$880; Medium \$10,500; Large \$52,500.

**Reading the table.** Large is 22 points better than Small on quality, but about 60 times the cost and almost 4 times as slow. Medium gives 15 of those 22 points at 12 times the cost. If 80% of your requests are easy, and Small handles them at near-Medium quality, the best plan is to send easy ones to Small and only hard ones to a bigger model.

**Rough blend.** If 80% go to Small and 20% to Large: cost = 0.8 × \$0.00088 + 0.2 × \$0.0525 ≈ \$0.0007 + \$0.0105 = \$0.0112 per request, about one fifth of the all-Large cost, with Large quality on the hard 20%.

?? In the made-up table, why might sending 80% of requests to Small and 20% to Large be sensible?
- Large is always cheaper.
- *Easy requests can be answered well by the cheap model, so only the hard ones need the costly one.
- Small is more accurate.
- Speed does not matter.
>> Most of the saving comes from not paying for the largest model where it is not needed.

## 4
**Knobs and what they move.**

| Knob | Quality | Cost | Speed |
|---|---|---|---|
| Larger model | up | up | down |
| More retrieved passages | up, then down (noise) | up | down (longer input) |
| Asking for steps / thinking | up on hard tasks | up (output tokens) | down |
| Self-consistency (n runs) | up | n times | down unless parallel |
| Shorter prompt | flat or down | down | up |
| Prompt caching | flat | down | up |
| Smaller output limit | can cut off | down | up |
| Quantised model ([[quantisation]]) | slight down | down | up |
| Streaming | flat | flat | feels faster ([[streaming]]) |

**Measure all three together.** A harness runs each configuration on the golden set and records accuracy, tokens and timings.

```python
import time, statistics

def benchmark(config, golden, grade):
    scores, costs, times = [], [], []
    for item in golden:
        t0 = time.perf_counter()
        out = call_model(config, item["question"])         # returns text and token counts
        times.append(time.perf_counter() - t0)
        costs.append(out.in_tokens * config.price_in + out.out_tokens * config.price_out)
        scores.append(grade(item, out.text))
    return {
        "quality": statistics.mean(scores),
        "cost_per_req": statistics.mean(costs),
        "p50_s": statistics.median(times),
        "p95_s": sorted(times)[int(0.95 * len(times)) - 1],
    }
```

**Habits.**

- **Report tail latency (p95), not just the average.** Users remember the slow ones ([[latency]]).
- **Separate time to first token from total time.** Streaming helps the first, and thinking models hurt it.
- **Plot the frontier.** Put each configuration on a chart of quality against cost. Drop any option that another beats on both. What remains is your menu.
- **Set the target first.** Decide what quality is good enough, then find the cheapest configuration that reaches it ([[unit-economics]]).
- **Re-test often.** New models arrive monthly, and the frontier moves: last year's best-value choice may now be dominated.
- **Watch hidden costs**: retries, long outputs, failed requests, and hidden thinking tokens, which are billed.

?? Why plot quality against cost for every configuration you test?
- To make a nice chart.
- *To drop any option that another beats on both axes and choose from the rest.
- To raise the price.
- To remove the need for a golden set.
>> An option that is worse and dearer than another is never the right choice, so only the frontier remains.

## 5
**Cascades and routers.** Chen, Zaharia and Zou (2023) described FrugalGPT: try a cheap model first, check how reliable its answer looks, and only call a stronger one if needed. They reported cost reductions of up to about 98% while matching the best single model on some tasks, or accuracy gains at equal cost. Ong and colleagues (2024) built RouteLLM, which learns from human preference data to route between a strong and a weak model, reporting cost cuts of over 85% on one benchmark and 35% to 45% on two others while keeping about 95% of the strong model's quality ([[model-routing]]).

**Thinking as a dial.** Reasoning models make quality a function of how many tokens they spend thinking. Snell and colleagues (2024) argued that spending extra compute at answer time can be more effective than using a larger model, depending on the difficulty of the question ([[test-time-compute]]). So the triangle becomes a dial that can be turned per request.

**Smaller and faster.** Distillation, quantisation and speculative decoding move the whole frontier: they give the same quality for less cost or time ([[distillation]], [[quantisation]], [[speculative]]).

**Open questions.**

- How to tell, before answering, which requests are hard, without paying for the answer.
- How to measure quality for open-ended tasks well enough to trade it against money.
- How to set a fair price when thinking length is unpredictable.
- Whether falling prices will make the trade-off matter less, or whether new uses will grow to absorb every saving.

?? What did FrugalGPT propose?
- Always use the largest model.
- *Try cheaper models first and escalate to a stronger one only when the answer looks unreliable.
- Delete the golden set.
- Train models on less data.
>> A cascade saves money by calling expensive models only on the questions that need them.

@@ qlora
say: QLoRA fine-tunes a large model by freezing its weights in compressed 4-bit form and training only small LoRA add-ons on top, so a model that once needed a rack of GPUs fits on one.
mixup: QLoRA does not train the model in 4-bit. The frozen base is stored in 4 bits to save memory, but the small adapters being trained are kept in higher precision, and the maths is done in 16-bit after a quick decompression.
real: In 2023 Tim Dettmers and colleagues at the University of Washington published QLoRA, showing a 65-billion-parameter model could be fine-tuned on a single 48 GB GPU, where ordinary 16-bit fine-tuning would have needed more than 780 GB. They used the method to train a family of chat models called Guanaco, which in their tests came close to ChatGPT's quality on a popular benchmark, and they released the code, which spread quickly among hobbyists and small companies.

## 1
Imagine you want to add notes to a huge encyclopedia in your own handwriting. Rewriting the whole encyclopedia would take a warehouse and a year. A sensible plan: keep the encyclopedia as it is, and stick small notes in the margins.

That is the idea behind **LoRA**: the big model stays frozen, and you only train small add-on notes. Now add a second trick. To save more space, you print the encyclopedia in a compressed, smaller edition. It is a little less detailed, but it fits on a shelf, not a warehouse. You read from the compressed edition and write your notes in the margins.

**QLoRA** puts the two tricks together: a compressed, frozen model plus small trainable notes. The result is that people can teach large models new behaviour on one graphics card, such as the one in a gaming PC or a single cloud GPU.

?? What does QLoRA train?
- The whole compressed model.
- *Only small add-on layers, while the compressed big model stays frozen.
- Nothing at all.
- A new tokeniser.
>> The base weights are frozen in 4 bits; the small adapters are the only part that learns.

## 2
**QLoRA** (quantised LoRA) fine-tunes a large model by:

1. loading the base model's weights in 4-bit form ([[quantisation]]) and freezing them,
2. attaching small trainable [[lora|LoRA adapters]] in higher precision,
3. passing gradients through the frozen 4-bit weights into the adapters.

Why it matters. Memory is the barrier to training big models. Full fine-tuning a 7-billion-parameter model needs weights, gradients and optimiser state, which together are roughly 8 to 16 times the size of the weights in 16-bit. QLoRA cuts this to a small multiple of a 4-bit copy, so a 7B model trains in well under 16 GB, and a 70B model fits on one 80 GB GPU in many setups. It brought [[fine-tuning]] to individuals, universities and small firms.

What it is not: it is not a different model, nor a way to make training faster (it is often a little slower, because weights must be decompressed on the fly). It does not make a model learn from nothing; you still need good data ([[ft-data]]).

**How to think about it.** Memory in training has three big pieces: the weights, the gradients and optimiser states for whatever you train, and the activations from the forward pass. LoRA shrinks the second piece by training few parameters. Quantisation shrinks the first by storing the frozen weights in 4 bits. [[grad-checkpointing|Recomputing activations]] shrinks the third. QLoRA is the combination that trims all three. After training, you have a small adapter file that can sit on top of the original model ([[multi-lora]] shows how many adapters can share one base).

?? Which three memory costs does QLoRA with gradient checkpointing reduce?
- Disk, network and screen.
- *Frozen weights (by 4-bit storage), trainable state (by LoRA), and activations (by recomputing).
- Only the weights.
- Only the learning rate.
>> Each technique targets a different slice of training memory.

## 3
**Counting memory by hand for a 7B model.**

- **Full fine-tuning in 16-bit with Adam**: weights 2 bytes × 7B = 14 GB; gradients 14 GB; Adam keeps two extra values per weight, which at 32-bit is 8 bytes × 7B = 56 GB; and many setups also keep a 32-bit copy of weights (28 GB). Roughly 100 GB or more, before activations.
- **LoRA with 16-bit base**: the base is frozen, so no gradients or optimiser state for it. Weights 14 GB, plus a small adapter. About 15 to 16 GB plus activations.
- **QLoRA**: base in 4 bits is 0.5 bytes × 7B = 3.5 GB, plus adapters and their optimiser state (a few hundred MB), plus activations. Around 5 GB plus activations; with a short sequence it fits on an 8 GB card.

**How small are the adapters?** A weight matrix in the model has shape $d \times d$. With $d = 4096$, that is $4096^2 = 16.8$ million numbers. LoRA replaces its update with two thin matrices, $A$ of shape $d \times r$ and $B$ of shape $r \times d$. With rank $r = 16$:

$$2 \times 4096 \times 16 = 131{,}072 \text{ numbers}$$

That is about 0.8% of the original matrix. Adding adapters to all linear layers of a 7B model at $r = 16$ gives roughly 40 million trainable parameters, about 0.6% of the model.

**At 65B.** 4-bit weights: 0.5 bytes × 65B = 32.5 GB. Add adapters, optimiser state and activations, and it fits inside a 48 GB card, as the QLoRA paper reported. In 16 bits the weights alone would be 130 GB.

?? Why does a 4-bit 7B model take about 3.5 GB?
- Each weight takes 4 bytes.
- *Each weight takes half a byte (4 bits), and 7 billion × 0.5 bytes = 3.5 GB.
- Because it is compressed with zip.
- Because it has fewer layers.
>> Four bits is half a byte per weight.

## 4
The standard recipe uses Hugging Face `transformers`, `peft` and `bitsandbytes`.

```python
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training

bnb = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",            # NormalFloat4
    bnb_4bit_use_double_quant=True,       # quantise the scale factors too
    bnb_4bit_compute_dtype=torch.bfloat16 # decompress to bf16 for the maths
)
name = "meta-llama/Llama-3.1-8B"          # any causal LM you have access to
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForCausalLM.from_pretrained(name, quantization_config=bnb, device_map="auto")
model = prepare_model_for_kbit_training(model)   # also enables gradient checkpointing
model = get_peft_model(model, LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05, task_type="CAUSAL_LM",
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                    "gate_proj", "up_proj", "down_proj"],
))
model.print_trainable_parameters()
# then train with transformers.Trainer or trl's SFTTrainer, using paged_adamw_8bit
```

**What the paper added to LoRA.**

- **4-bit NormalFloat (NF4)**: a 4-bit number format whose levels suit weights that are roughly bell-shaped, giving better accuracy than plain 4-bit integers.
- **Double quantisation**: also compress the per-block scaling constants, saving about 0.37 bits per parameter.
- **Paged optimisers**: when GPU memory spikes, optimiser state moves to CPU memory automatically, avoiding out-of-memory crashes.

**Settings people use.**

| Setting | Typical | Note |
|---|---|---|
| Rank $r$ | 8 to 64 | higher = more capacity, more memory |
| `lora_alpha` | $r$ to $2r$ | scales the adapter's effect |
| Target layers | all linear layers | attention only is cheaper and often worse |
| Learning rate | 1e-4 to 2e-4 | higher than full fine-tuning |
| Epochs | 1 to 3 | small data overfits quickly |
| Sequence length | 512 to 4,096 | activations grow with it |

**Debugging.**

- **Out of memory**: cut sequence length or batch size, raise gradient accumulation, make sure gradient checkpointing is on.
- **Worse than expected**: check the data first ([[ft-data]]), then try higher rank and all target layers.
- **Slow**: dequantisation adds overhead; QLoRA trades time for memory.
- **After training**: either keep the adapter separate (small, swappable) or merge it into a 16-bit copy of the base for serving. Do not merge into the 4-bit weights without care, since rounding errors are added ([[multi-lora]], [[serving-engines]]).
- **Evaluate** on a golden set against the untouched base model ([[golden-sets]]).

?? What is the purpose of "paged optimisers" in QLoRA?
- To make the model read pages of text.
- *To move optimiser state to CPU memory when GPU memory runs short, avoiding crashes.
- To compress the data.
- To make adapters bigger.
>> Paging is like virtual memory: spikes spill to CPU memory instead of causing an out-of-memory error.

## 5
**The paper.** Dettmers, Pagnoni, Holtzman and Zettlemoyer (2023) combined 4-bit NormalFloat quantisation, double quantisation and paged optimisers with LoRA, and reported that fine-tuning in this way matched the quality of 16-bit full fine-tuning on the tasks they tried. Their Guanaco models, trained on the OASST1 dataset, reached a very high share of ChatGPT's score on the Vicuna benchmark. They also cautioned that benchmark scores for chat models are unreliable, and that data quality matters more than data quantity.

**Related lines.** LoRA itself (Hu and colleagues, 2021) showed that updates during fine-tuning have low rank. Dettmers and colleagues' earlier LLM.int8() (2022) showed how to run large models in 8 bits by handling rare large "outlier" values separately. Later methods such as LoftQ (Li and colleagues, 2023) choose the adapter's starting values to cancel the error from quantising, and QA-LoRA and others make the final merged model quantisation-aware.

**Open questions.**

- How much quality is lost, in subtle ways, when the base is 4-bit rather than 16-bit; small benchmark gaps may hide differences in rare skills.
- How low in precision frozen weights can go (2-bit and 3-bit variants are being studied) before fine-tuning stops recovering the loss.
- How to merge adapters back into compressed models without losing accuracy.
- Whether low-rank adapters are enough to teach genuinely new knowledge or mainly adjust style and behaviour ([[tune-or-retrieve]]).

?? What problem did QLoRA's authors say remains with judging chat models?
- Training is impossible.
- *Benchmark scores for chat models can be unreliable, so data quality and careful evaluation matter.
- They are too large.
- They use too many languages.
>> They cautioned that benchmark results do not fully reflect chat quality.

@@ ft-data
say: A fine-tuning set is a few hundred to a few thousand examples of exactly the behaviour you want, collected, cleaned and balanced with great care, because the model learns whatever the examples show.
mixup: More data is not better data. A thousand clean, varied, correct examples usually beat fifty thousand noisy ones, and the model will copy mistakes, odd styles and gaps in the set.
real: In 2023 Zhou and colleagues published LIMA ("Less Is More for Alignment"). They fine-tuned a 65-billion-parameter LLaMA model on just 1,000 carefully chosen prompts and responses, with no reinforcement learning from human feedback, and found its answers were judged competitive with those of much more heavily trained systems in many cases. They argued that most knowledge comes from pretraining and a small, high-quality set mostly teaches the style and format of a helpful reply.

## 1
Think of training a new waiter. You can hand them a thousand pages of rough notes, scribbled by different people, some of them wrong. Or you can show them fifty real orders, handled perfectly, in the way your restaurant likes: polite, brief, correct. The second approach works better. The waiter learns the way you do things by watching good examples.

A model learns the same way when fine-tuned. Each example shows a request and a good reply. After seeing enough of them, the model starts to reply in the same way: the same tone, the same format, the same care.

So the quality of the example set is the quality of the result. Building one means collecting real requests, writing or checking the good replies, removing mistakes and repeats, and making sure the set covers the different kinds of request the model will face.

?? Why do a few hundred excellent examples often beat thousands of poor ones?
- Because the model counts examples by weight.
- *The model copies what the examples show, including mistakes, so clean examples teach cleaner behaviour.
- Because small sets are faster to read.
- Because mistakes are ignored in training.
>> Fine-tuning imitates the examples, so quality matters more than quantity.

## 2
A **fine-tuning set** is a collection of input and output pairs, usually in the shape of [[instruction-data]]: a request, and the reply you want. It is what [[fine-tuning]] learns from.

Typical contents: questions with answers in the company's style; documents with the summaries you want; messages with the right category; or conversations ending in the ideal assistant turn.

Why it matters. The data decides whether fine-tuning helps. It is where most of the effort and most of the failures lie. You meet this whenever a firm wants a model to follow a house style, produce a strict format, handle a specialist task, or run a smaller, cheaper model on a narrow job.

What it is not: it is not the place to teach lots of new facts (retrieval is better for that: [[tune-or-retrieve]]), and it is not the same as a [[golden-sets|golden set]] used for testing. The two must never overlap.

**How to think about it.** Imagine each example as a vote on how the model should behave. Fifty examples that all open with "Certainly!" will make every reply start that way. A set with no examples of "I do not know" will produce a model that never says it. So the set is a specification written in examples: its coverage, balance and consistency become the model's behaviour. Often, much of it is partly written by a stronger model and then checked by people ([[synthetic-data]]), a route made practical by modern tools. After training, you test on held-out data, and the cycle repeats: errors in the output show what is missing from the set.

?? A fine-tuning set has no examples where the right answer is "I cannot find that in the documents". What is likely?
- The model will become more careful.
- *The model will rarely refuse, and will tend to guess when it does not know.
- The model will refuse everything.
- Nothing, the model knows what to do.
>> The model imitates the set, so behaviour absent from the examples will be absent from the model.

## 3
**Building a set by hand, step by step.**

1. **Define the behaviour in one paragraph.** For example: "Answer staff questions about expenses from the supplied policy text, in under 80 words, citing the section, and say 'I cannot find that in the policy' when it is absent."
2. **Gather real requests.** Take 600 questions from logs and from experts, sorted into types.
3. **Write or draft replies.** A person writes 100 by hand to set the standard; a stronger model drafts the rest, following those as examples.
4. **Review every reply.** A second person approves, edits or rejects.
5. **Clean.** Remove duplicates, broken records, personal data ([[pii-scrub]]), and replies that break the style.
6. **Balance.** Check the mix.
7. **Split.** Hold out 10 to 20% for testing, before any training.

**Balancing example.** Suppose 600 reviewed questions fall into these types:

| Type | Count | Share |
|---|---|---|
| Simple lookup | 420 | 70% |
| Two-part question | 90 | 15% |
| Not in the policy | 30 | 5% |
| Vague, needs a clarifying question | 60 | 10% |

The "not in the policy" type is only 5%. If real users hit it 15% of the time, the model will under-refuse. Fix: write 60 more of that type, bringing the count to 90 out of 660, about 14%. Cut some simple lookups (down to 300) so they do not dominate. New total: 300 + 90 + 90 + 60 = 540, with shares of 56%, 17%, 17%, 11%.

**Duplicates.** If 40 of the 420 lookups are near-copies of the same question, the model sees that pattern 40 times and overweights it. Remove near-duplicates (for example, with a similarity threshold).

**How many?** For style and format, 500 to 2,000 well-chosen examples are often enough. Check by training on 250, 500 and 1,000 and plotting held-out scores: if the curve flattens, more data will not help ([[learning-curves]]).

?? In the balancing example, why add more "not in the policy" examples?
- Because they are shorter.
- *They were only 5% of the set but make up a much larger share of real questions, so the model would under-learn to say "I cannot find that".
- To make the set larger.
- Because the model cannot read policies.
>> The mix in the set should reflect what the model must handle, including important rare cases.

## 4
**Data format.** Most trainers accept JSON lines in a chat layout.

```python
import json, hashlib, random

def to_chat(example):
    return {"messages": [
        {"role": "system", "content": "Answer from the policy. Cite the section."},
        {"role": "user", "content": f"Policy:\n{example['context']}\n\nQuestion: {example['question']}"},
        {"role": "assistant", "content": example["answer"]},
    ]}

def clean(examples):
    seen, out = set(), []
    for e in examples:
        key = hashlib.md5(e["question"].strip().lower().encode()).hexdigest()
        if key in seen or not e["answer"].strip():
            continue                        # drop exact duplicates and empty replies
        seen.add(key)
        out.append(e)
    return out

def split(examples, test_frac=0.15, seed=0):
    random.Random(seed).shuffle(examples)
    n = int(len(examples) * test_frac)
    return examples[n:], examples[:n]       # train, test
```

For near-duplicates use MinHash or embedding similarity (tools such as `datasketch`, or the dedupe steps described in [[dedup]]).

**Quality checks that pay off.**

| Check | Why |
|---|---|
| Read 100 random examples yourself | catches style and factual problems no tool will |
| Replies agree with the supplied context | stops the model learning to invent |
| Length distribution | very long replies teach rambling; look at the histogram |
| Consistent format and tone | mixed styles produce mixed behaviour |
| No test items in training | otherwise scores are meaningless ([[leakage]]) |
| Personal data removed | models memorise rare strings ([[memorisation]]) |
| Licences and consent | check you may train on the source text ([[copyright]]) |

**Using a stronger model to write examples.** Prompt it with the behaviour spec and a few human-written samples, generate candidates, then filter. Filters include a rubric-based judge ([[rubrics]]), a check that the answer is supported by the context ([[faithfulness]]), and human review of a sample. Terms of service for some models limit using their outputs to train competing models; read them.

**Common failure modes.**

- **Format drift**: the model copies the set's quirks (always "Certainly!", always three bullets).
- **Over-refusal or over-confidence**: from an unbalanced mix.
- **Forgetting**: narrow training can reduce general ability; mix in a little general data and test on general tasks.
- **Loss on the prompt**: compute loss on the assistant tokens only, or the model learns to mimic questions.
- **Label noise**: wrong replies lower quality quickly ([[label-noise]]). Look at the training examples with the highest loss, which are often mislabelled.

?? Why hold out a test split before training begins?
- To make training faster.
- *So that scores measure behaviour on examples the model has never seen.
- Because the trainer requires it.
- To reduce the number of tokens.
>> A test set that was never used in training gives an honest measure of generalisation.

## 5
**Less is more.** Zhou and colleagues (2023, LIMA) fine-tuned a 65B model on 1,000 curated examples and concluded that nearly all knowledge arrives in pretraining, with fine-tuning mainly teaching the format of replies, a view they called the superficial alignment hypothesis. Their data was chosen for variety and quality, and human raters often preferred its answers to those of systems trained on far more. The claim has limits: it does not hold for hard skills such as long reasoning or code, where more data keeps helping.

**Machine-written data.** Wang and colleagues (2022) introduced Self-Instruct, in which a model writes new instructions and replies starting from a small set of seed tasks. Stanford's Alpaca (2023) used it with 175 human-written seeds to make 52,000 examples from an OpenAI model and fine-tuned a smaller LLaMA model on them, showing that good behaviour could be had cheaply, but its data was noisy and its licence terms limiting. Gunasekar and colleagues (2023) trained small models on "textbook-quality" data, partly synthetic, and got surprisingly strong results at small sizes ([[synthetic-data]]).

**Selecting data.** Methods such as the one by Xia and colleagues (2024, LESS) pick the training examples whose gradients most resemble those of a target task, and report that a small selected subset can match or beat training on everything. Selection by model-judged quality scores is also common.

**Open questions.**

- How to know what a set is missing without running the full training.
- Whether synthetic data written by a model can teach more than that model already knows, or only repeat it.
- How to measure diversity of a set in a way that predicts results.
- How to keep a model trained on its own outputs from narrowing over generations (model collapse).

?? What was LIMA's main claim?
- Fine-tuning needs millions of examples.
- *Nearly all knowledge comes from pretraining, so a small, high-quality, varied set can teach a model how to respond.
- Pretraining is unnecessary.
- Examples should all be identical.
>> With 1,000 curated examples, they showed that quality and variety can matter more than volume for teaching reply style.

@@ prompt-optimisation
say: Instead of tuning a prompt by hand, you can let a program try many instructions and examples, score each on an evaluation set, and keep the best.
mixup: Automatic optimisation is not magic. It can only improve what your eval measures, so a weak or tiny eval gives a prompt that scores well and works badly, and the result should be tested on questions the optimiser never saw.
real: In 2023 Chengrun Yang and colleagues at Google DeepMind described OPRO, in which a language model is shown earlier prompts with their scores and asked to propose a better one. Among the prompts it found for grade-school maths problems was "Take a deep breath and work on this problem step-by-step", which scored better than the familiar "Let's think step by step" on the model they tested. The phrase surprised many readers and showed that wording a person would not think to try can win.

## 1
A baker is working on the perfect loaf. She does not guess. She bakes a batch, tastes it, changes a little (more salt, a longer rise), bakes again and tastes again. After twenty batches she has a better loaf than she could have designed on paper.

Writing a prompt is often like this. You try a wording, run some test questions, see how many come out right, then change the wording and try again. It works, but it is slow and boring, and you only try the ideas you think of.

**Prompt optimisation** gives the baking to a machine. A program tries many wordings, tastes each one by scoring it on a set of test questions, keeps the winners, and tries variations of them. It never gets tired, and it tries odd ideas you would not.

?? What does an automatic prompt optimiser need so that it knows which wording is better?
- A bigger model.
- *A set of test questions and a way to score the answers.
- A longer prompt.
- A person watching each step.
>> Without a score there is no way to tell one prompt from another, so an eval is required.

## 2
**Prompt optimisation** is searching automatically for better instructions, examples, or both, for a task, using a metric measured on an evaluation set ([[evals]]).

What can be searched:

- **Instruction wording**: the sentence that tells the model what to do.
- **Few-shot examples**: which worked examples to include, and how many ([[examples-in-prompt]]).
- **Structure**: how a pipeline of several prompts is split and joined.

How it searches: a model proposes candidates; each is run on the examples; scores are compared; the best are kept and varied. Variants include random search, hill-climbing, and [[genetic|evolutionary search]], where good prompts are mutated and combined.

Where you meet it: DSPy and similar toolkits, and prompt-tuning features in some model platforms. Teams use them when a pipeline has many prompts that interact, or when the model changes and every prompt must be redone.

What it is not: it does not change the model's weights ([[fine-tuning]] does), and it does not replace thinking about the task.

**How to think about it.** Treat a prompt as a set of settings, like [[hyperparameters]], and the eval as the score to climb. Whatever the optimiser finds is only as good as the score. That is why it follows [[evals]] and [[golden-sets]] in the course: first you learn to measure, then you can search. It also sits next to [[prompt-templates]] and [[prompt-versioning]]: the optimiser proposes, and the version history records which prompt scored what.

?? What does a prompt optimiser change?
- The model's weights.
- *The wording of instructions and the choice of examples in the prompt.
- The GPU.
- The tokeniser.
>> It searches over prompt text, leaving the model itself as it is.

## 3
**A hill-climb by hand.** Task: classify support emails as "billing", "technical" or "other". Eval set: 20 emails with known labels. Score = number correct.

| Round | Candidate prompt | Score /20 |
|---|---|---|
| 0 | "Classify this email." | 11 |
| 1 | "Classify this email as billing, technical or other." | 14 |
| 2 | Round 1 + "Billing means invoices, refunds, payments." | 16 |
| 3 | Round 2 + "Technical means errors, outages, login problems." | 17 |
| 3b | Round 2 + "Answer with one word only." | 15 |

Each round, you (or a model) propose a change, run all 20, and keep it only if the score improves. Round 3b is dropped. The best is round 3 at 17/20 = 85%.

**The trap: overfitting.** If you tuned using these 20 emails, the prompt may have learned their quirks. Now test on 20 new emails the optimiser never saw. Say it scores 14/20 = 70%. The gap from 85% to 70% is the cost of tuning on too small a set.

The fix: split your data. Use, for instance, 30 examples for the search (training), 30 for choosing between finalists (validation), and 40 held back for one final check (test). Only the final check gives an honest number.

**Why more candidates make it worse.** Suppose every candidate truly has 70% accuracy, and each is scored on 20 emails. Scores bounce around 70% by about ±10 points just by luck. If you try 100 candidates, the best of them will look like 85% or more, by chance alone. Selecting the best of many noisy scores gives an inflated number. This is why validation data is needed.

?? A prompt scores 85% on the questions used to tune it and 70% on fresh ones. What is the likely cause?
- The model got worse overnight.
- *Overfitting: the search picked up quirks of the small tuning set.
- The fresh questions are too easy.
- The prompt is too short.
>> Selecting from many candidates on a small set inflates the apparent score, and held-out data shows the truth.

## 4
**DSPy** expresses a pipeline as a program with typed inputs and outputs, then compiles it against a metric.

```python
import dspy

dspy.configure(lm=dspy.LM("openai/gpt-4o-mini"))   # any supported model

class Classify(dspy.Signature):
    """Classify a support email."""
    email: str = dspy.InputField()
    label: str = dspy.OutputField(desc="billing, technical or other")

program = dspy.ChainOfThought(Classify)

def metric(example, pred, trace=None):
    return example.label == pred.label.strip().lower()

trainset = [dspy.Example(email=e, label=l).with_inputs("email") for e, l in train_pairs]
optimiser = dspy.BootstrapFewShot(metric=metric, max_bootstrapped_demos=4)
compiled = optimiser.compile(program, trainset=trainset)

# honest check on held-out data
score = sum(metric(ex, compiled(email=ex.email)) for ex in test_examples) / len(test_examples)
```

**A hand-rolled loop** shows the idea without any library:

```python
def optimise(llm, base_prompt, evalset, rounds=10, k=4):
    best, best_score = base_prompt, score(llm, base_prompt, evalset)
    for _ in range(rounds):
        failures = [x for x in evalset if not correct(llm, best, x)][:5]
        proposals = [llm(f"Prompt:\n{best}\nIt failed on:\n{failures}\n"
                         "Write an improved prompt. Reply with the prompt only.")
                     for _ in range(k)]
        for p in proposals:
            s = score(llm, p, evalset)
            if s > best_score:
                best, best_score = p, s
    return best, best_score
```

**Methods compared.**

| Method | Idea | Strength | Weakness |
|---|---|---|---|
| Bootstrap few-shot | collect successful runs as examples | simple, cheap | limited to example choice |
| Instruction proposal (APE, OPRO style) | a model writes and scores instructions | finds new wordings | noisy; needs many evals |
| MIPRO | jointly search instructions and examples with a surrogate model | strong for multi-step pipelines | more setup |
| Evolutionary / reflective (EvoPrompt, GEPA) | mutate and combine; learn from written feedback on failures | sample-efficient | needs good feedback text |
| Gradient-like text edits | a model critiques the prompt, then edits it | easy to read | can wander |

**Practical rules.**

- **Budget**: each candidate costs one run over the whole eval set. 50 candidates × 100 examples = 5,000 calls. Use a cheap model for the search where possible, and a strong one to check.
- **Metric first**: a metric that rewards the wrong thing (such as length) gets optimised to the wrong thing. For open answers use a [[rubrics|rubric]] and a [[llm-judge|judge]], and validate the judge.
- **Hold out a test set** untouched until the end, and report that number.
- **Model-specific**: a prompt tuned for one model may not transfer. Re-run when you change models.
- **Read the result.** Odd prompts can hide fragile tricks. Keep the chosen prompt in version control with the score ([[prompt-versioning]]).
- **Beware of leaks**: do not let eval answers slip into the examples the optimiser puts in the prompt.

?? Why must the optimiser's metric be checked carefully?
- Metrics are always correct.
- *The search will push hard on whatever the metric rewards, even if that is not what you really want.
- Metrics slow the search down.
- The model ignores metrics.
>> Optimisation amplifies flaws in the score, so a flawed metric yields a prompt that games it.

## 5
**Landmarks.** Zhou and colleagues (2022) proposed APE, the Automatic Prompt Engineer: a model writes many candidate instructions from examples, scores them, and keeps the best, and in their tests found instructions matching or beating human-written ones on many tasks. Yang and colleagues (2023) introduced OPRO, using the model as an optimiser that sees past prompts and their scores. Khattab and colleagues (2023) presented DSPy, which treats a multi-step language-model pipeline as a program whose prompts and examples are compiled against a metric; Opsahl-Ong and colleagues (2024) added MIPRO, a stronger optimiser for such pipelines. Guo and colleagues (2023) used evolutionary operators in EvoPrompt. Agrawal and colleagues (2025) described GEPA, which has a model reflect in words on why a run failed and evolve prompts from that, and reported that it could match or beat reinforcement learning on several tasks with far fewer runs.

**Why wording matters so much.** Work such as Sclar and colleagues (2023) shows that small formatting changes can move accuracy a lot ([[prompt-templates]]). That sensitivity is both why optimisers find gains and why their gains can be fragile.

**Versus fine-tuning.** Prompt optimisation needs no GPU and changes no weights, and is readable. Fine-tuning can go further but costs more and is harder to inspect ([[tune-or-retrieve]]). The two are increasingly combined.

**Open questions.**

- How to make optimised prompts hold up when the model, data or user behaviour shifts.
- How to build a metric for open-ended work that cannot be gamed.
- Whether hand-written prompts will disappear, or remain as the starting point and the place where human intent is stated.
- How to stop prompts overfitting to a small eval, without the cost of a large one.

?? What does GEPA (Agrawal and colleagues, 2025) add to prompt optimisation?
- A new tokeniser.
- *A model reflects in words on failed runs and evolves prompts from that feedback, needing fewer runs than reinforcement learning.
- A way to avoid evals.
- A bigger context window.
>> It uses natural-language reflection on failures as the learning signal, which is more sample-efficient than scalar rewards alone.

@@ gpu-sizing
say: To size GPUs for a model, add up the weights, the KV cache for each user and some working space, then check the total fits and the tokens per second meet the demand at peak.
mixup: A model that fits in memory is not a model that serves well. The weights are only the entry fee; the KV cache grows with every user and every token, and speed depends on memory bandwidth and batch size as much as on how many GPUs you have.
real: When Meta released Llama 3.1 in July 2024, it noted that its largest model, with 405 billion parameters, was quantised from 16-bit to 8-bit numbers so that it could run on a single server node of eight GPUs. At 16 bits the weights alone would take about 810 GB, more than the 640 GB of memory on eight 80 GB GPUs. At 8 bits they take about 405 GB, which fits with room left for the KV cache. The sums decided the design.

## 1
You are hiring a lorry to move house. How big? You add up the furniture, the boxes and some space for packing blankets. If it all fits with room to spare, one lorry will do. If not, you need two lorries, or you must leave something behind.

Fitting a language model onto GPUs is the same sum. The big, fixed item is the model itself (its weights). Then each person using the model brings their own boxes: the memory the model needs to remember their conversation as it writes. Then you need a bit of space for working.

You also need to ask: can the lorry make enough trips? A model that fits, but answers one person every ten seconds, is no use to a thousand staff. So you size twice: for **memory** (does it fit?) and for **speed** (is it fast enough for everyone at the busiest time?).

?? Why is it not enough to check that the model's weights fit in GPU memory?
- Weights never fit.
- *Each user's conversation needs extra memory, and the system must also be fast enough for the number of users.
- GPUs have no memory.
- Weights change size at night.
>> Memory for the KV cache grows with users and length, and throughput must meet demand.

## 2
**GPU sizing** is working out how many GPUs of which kind a model needs, from its size, the length and number of conversations, and the speed required.

The main memory items ([[hbm|GPU memory]]):

1. **Weights**: number of parameters × bytes per parameter. 16-bit is 2 bytes; 8-bit is 1; 4-bit is 0.5 ([[quantisation]]).
2. **KV cache**: the stored keys and values for every token of every active conversation ([[kv-cache]]). It grows with every token.
3. **Working memory**: activations, buffers and the runtime itself; allow 10 to 20%.

Then the speed side ([[throughput]]): how many tokens per second the whole system must produce at its busiest, and how quickly each user must see words appear ([[latency]]).

Why it matters: GPUs are the dearest part of an AI system. Too few, and users wait or crash; too many, and money is wasted. You meet this when planning an internal assistant, picking a cloud instance, or buying hardware.

What it is not: it is not a precise forecast. It is a first estimate you then test by [[load-testing]].

**How to think about it.** Generation has two phases ([[prefill-decode]]). Reading the prompt is limited by compute. Writing each new token is limited by memory bandwidth, because the whole set of weights has to be read from memory to produce a token, shared across all users in the batch. So memory does two jobs: it must be big enough to hold things, and fast enough to feed the chip. Batching many users together shares the cost of reading the weights, which is why serving engines work hard to batch ([[batching]], [[serving-engines]]).

?? In the writing phase, what usually limits the speed of producing each token?
- The user's typing speed.
- *How fast the weights can be read from GPU memory.
- The size of the prompt.
- The number of GPUs in the building.
>> Each new token needs a pass over the weights, which makes memory bandwidth the bottleneck.

## 3
**A worked sizing.** Model: 70 billion parameters, with 80 layers, 8 key-value heads and a head size of 128 (the shape of Llama 3 70B). GPUs: 80 GB each. Demand: 40 users at once, each with up to 4,000 tokens of conversation.

**Step 1: weights.**

- 16-bit: 70B × 2 bytes = 140 GB. Does not fit on one 80 GB GPU. Two give 160 GB, which leaves almost nothing.
- 8-bit: 70B × 1 byte = 70 GB. Tight on one GPU.

**Step 2: KV cache per token.** Two tensors (keys and values) × layers × KV heads × head size × bytes:

$$2 \times 80 \times 8 \times 128 \times 2\ \text{bytes} = 327{,}680\ \text{bytes} \approx 0.33\ \text{MB per token}$$

The model uses grouped-query attention (8 KV heads, not 64), which cuts this by 8 ([[gqa]]).

**Step 3: KV cache for demand.** 40 users × 4,000 tokens = 160,000 tokens. At 0.33 MB each: about 52 GB.

**Step 4: add up.** 8-bit weights 70 GB + KV 52 GB = 122 GB. Add 15% working space: about 140 GB. Two 80 GB GPUs give 160 GB: fits. With 16-bit weights: 140 + 52 = 192 GB, plus 15% = 220 GB: needs three GPUs in memory terms, and in practice four, since tensor parallelism likes powers of two ([[model-parallel]]).

**Step 5: speed check.** Generating one token needs the weights read once for the whole batch. On two GPUs with, say, 3.3 TB/s each, total bandwidth is about 6.6 TB/s. Reading 70 GB takes $70 / 6600 \approx 0.011$ s, so at most about 90 steps per second. With 40 users in the batch, each step yields 40 tokens, so the theoretical ceiling is about 3,600 tokens per second, and each user sees up to 90 tokens per second. Real systems reach perhaps half of that. If users need 20 tokens per second each, the load of 40 users is 800 tokens per second: comfortable.

**Step 6: peak.** Plan for the busiest minute, not the average, and add spare capacity for failure ([[load-balancing]]).

?? In the example, why does the 8-bit version need fewer GPUs than the 16-bit version?
- 8-bit models are smarter.
- *Weights take half the memory at 1 byte per parameter instead of 2, leaving more room for the KV cache.
- 8-bit models use no KV cache.
- GPUs are faster at 8 bits.
>> Halving bytes per parameter halves the weight memory.

## 4
A small sizing calculator and what to watch in real deployments.

```python
import math

def size(params_b, bytes_per_param, layers, kv_heads, head_dim,
         users, ctx_tokens, gpu_gb=80, overhead=0.15, kv_bytes=2):
    weights_gb = params_b * bytes_per_param                  # params in billions
    kv_per_token = 2 * layers * kv_heads * head_dim * kv_bytes
    kv_gb = users * ctx_tokens * kv_per_token / 1e9
    total = (weights_gb + kv_gb) * (1 + overhead)
    gpus = math.ceil(total / gpu_gb)
    gpus = 2 ** math.ceil(math.log2(gpus))                   # tensor parallel sizes
    return dict(weights_gb=weights_gb, kv_gb=round(kv_gb, 1),
                total_gb=round(total, 1), gpus=gpus)

print(size(70, 1, 80, 8, 128, users=40, ctx_tokens=4000))     # 8-bit weights
```

**Hardware to compare.**

| GPU | Memory | Memory bandwidth (approx.) | Notes |
|---|---|---|---|
| NVIDIA A100 | 40 or 80 GB | about 2 TB/s | older, widely available |
| NVIDIA H100 | 80 GB | about 3.35 TB/s (SXM) | common for serving |
| NVIDIA H200 | 141 GB | about 4.8 TB/s | more memory per chip |
| NVIDIA B200 | up to 192 GB | about 8 TB/s | newer, supports lower-precision formats |

Check vendor sheets for current figures, since specifications differ by variant.

**Things that change the answer.**

- **Quantisation**: 8-bit and 4-bit weights shrink memory and speed up decoding, at some quality cost ([[quantisation]]). The KV cache can be quantised too.
- **Context length**: KV memory is linear in tokens, so a 32,000-token context uses 8 times that of a 4,000-token one ([[long-context]]).
- **Attention design**: grouped-query attention cuts KV size ([[gqa]]); mixture-of-experts models hold all experts in memory but read only some per token ([[moe]]).
- **Paged KV management**: engines such as vLLM avoid waste from reserved but unused cache space ([[paged-attention]]).
- **Prefix sharing**: users sharing the same long system prompt can share its KV cache.
- **Interconnect**: splitting across GPUs needs fast links; NVLink inside a server is far faster than a network between servers ([[interconnects]]).
- **Parallelism**: tensor parallel lowers latency; pipeline parallel adds capacity but also delay ([[model-parallel]]).

**Method.** Compute memory and bandwidth bounds first. Then run a [[load-testing|load test]] with your real prompts at the target concurrency, and measure time to first token, tokens per second and tail latency. Size for the p95 under peak load, with headroom for failure. Revisit when models, traffic or precision change.

?? In the calculator, why is the GPU count rounded up to a power of two?
- Because GPUs come in pairs of cards only.
- *Splitting a model across GPUs with tensor parallelism works best with counts like 1, 2, 4 or 8.
- To make the calculator slower.
- Because memory is measured in binary.
>> Tensor-parallel layouts usually need the GPU count to divide the model's attention heads evenly.

## 5
**Why sizing keeps changing.** Each year brings new chips with more memory and bandwidth, lower-precision number formats, and new serving tricks, and every one moves the answer. Kwon and colleagues (2023) showed in the vLLM paper that existing serving systems wasted a large share of KV cache memory through fragmentation, and that paging it like an operating system's virtual memory let many more requests share a GPU. That one idea changed how many users a given GPU could serve.

**Rules and scaling views.** Pope and colleagues (2022), in work on efficiently scaling transformer inference, analysed how to partition large models across chips for latency and throughput and showed the trade-offs between them. Work on KV cache compression, such as grouped-query attention (Ainslie and colleagues, 2023), quantised caches and eviction of less useful tokens, tries to cut the biggest memory item that grows with use.

**Splitting the work.** Disaggregated serving, which puts prompt reading and token writing on separate pools of GPUs, lets each be sized for its own bottleneck ([[disaggregated]]). Speculative decoding trades spare compute for fewer weight reads ([[speculative]]).

**Open questions.**

- How to size for unpredictable demand, where one long conversation or one burst can break an estimate.
- How to compare cost per token across chips with different precision and memory.
- How far low-precision weights and caches can go before quality losses show up in real tasks.
- Whether new architectures (state-space and hybrid models, [[ssm]]) will make the KV cache, and so sizing, much smaller.

?? What did the vLLM paper (Kwon and colleagues, 2023) show?
- GPUs have no memory limit.
- *Managing the KV cache in pages, like virtual memory, cut waste and let far more requests share a GPU.
- Weights can be deleted after loading.
- Batching makes models slower.
>> PagedAttention removed fragmentation in KV cache memory, raising serving throughput.

