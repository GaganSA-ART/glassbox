@@ foundation-models
say: A foundation model is one very large model pretrained on broad data, so that many different tasks can start from it instead of each needing a new model built from nothing.
mixup: "Foundation model" is not a synonym for ChatGPT or for any one chatbot. A chatbot is a product built on a foundation model, and language is only one kind of data: there are foundation models for images, tables, time series, proteins, weather and payments too.
real: In August 2021 a Stanford group of more than a hundred researchers, including members of its new Center for Research on Foundation Models, published a long report called "On the Opportunities and Risks of Foundation Models" (Bommasani and colleagues). It gave the name to a pattern already visible in models such as BERT (2018) and GPT-3 (2020): train one large model on broad data, then adapt it. The report also warned that flaws in a foundation model are inherited by everything built on it.

## 1
Imagine a huge, well-stocked kitchen that already has stock, dough, sauces and chopped onions ready. A restaurant that wants to open tomorrow does not grow its own wheat and raise its own cows. It starts from what the kitchen already has and adds a few touches: a different spice here, a new sauce there. A pizza place, a curry house and a bakery can all start from the same kitchen.

A **foundation model** is that kitchen. Someone with a great deal of money and computing power trains one very large model on a vast, mixed pile of data. That takes months and costs millions. After that, other people take the finished model and adapt it to their own job: answering customer emails, reading X-rays, writing code, predicting next week's electricity demand.

So the answer to "why not train our own from scratch?" is the same as the restaurant's. Starting from the ready-made thing is far cheaper, far faster, and usually gives a better result than starting empty-handed.

?? Why do most companies start from an existing large model instead of training their own from scratch?
- Because training a model from scratch is against the law.
- *Because the expensive learning has already been done once, and adapting the model to a new job is far cheaper.
- Because small models cannot learn anything.
- Because a foundation model never needs any adjusting.
>> The costly general learning is shared by everyone; each company only pays for the small adaptation.

## 2
A **foundation model** is a model trained once, at very large scale, on broad data, in a way that makes it useful for many different tasks afterwards. The word "foundation" is about the role it plays: other things get built on top of it. You will also hear **base model** (the raw result of [[pretraining]], before any tuning), **frontier model** (one of the most capable models available at a given time) and **general-purpose model**. They overlap, but they are not the same thing. A frontier model is almost always a foundation model; a small, ordinary foundation model is not at the frontier.

**Where you meet it.** Most new AI products today start from a large pretrained model and adapt it. The chatbots you know are built on foundation models. So are code assistants, image generators and many tools inside companies.

**How a foundation model gets used.** There are four common routes, from lightest to heaviest:

- **Just ask**: give it clear instructions and examples in the prompt ([[in-context|in-context learning]]).
- **Give it documents** to read at answer time ([[rag]]).
- **Fine-tune it** on your own examples ([[fine-tuning]], often with [[lora]]).
- **Continue its pretraining** on specialist text ([[continued-pretraining]]).

**What it is not.** It is not one particular company's product. It is not always a language model: [[language-model|language models]] are the best-known kind, but the same recipe is used for other data. It is not automatically good at your task, and it is not finished: a base model usually still needs [[instruction-tuning]] before it behaves like an assistant.

**How to think about it.** An expert sees a foundation model as a very large store of reusable patterns. Pretraining is where the patterns are learned, and [[transfer]] is how they get reused. Two things make this economic. First, learning from raw data costs a great deal but needs no human labels, so one team can pay for it once ([[self-supervised]]). Second, adapting needs only a little data and compute. The result is a split in the industry: a few organisations pay for pretraining, and a great many adapt. The same split brings a risk: a weakness in the foundation is inherited by everything built on it.

?? Which of these is a foundation model but not a language model?
- A spreadsheet.
- *A model pretrained on huge numbers of time series, which is then used to forecast many different kinds of data.
- A calculator.
- A search engine's list of links.
>> The recipe of broad pretraining then adaptation works for any data, not only text.

## 3
**The cost argument, worked by hand.** Training cost is roughly $6 \times N \times D$ arithmetic operations, for $N$ parameters and $D$ training tokens ([[pretraining]]). Take a 7-billion-parameter model.

**Pretraining from scratch** on 1.4 trillion tokens:

$$6 \times 7 \times 10^{9} \times 1.4 \times 10^{12} \approx 5.9 \times 10^{22} \text{ operations.}$$

**Adapting it.** A company has 2,000 example conversations of about 300 tokens each, and runs 3 passes. That is $2{,}000 \times 300 \times 3 = 1.8$ million tokens. Even if we count it as full training, which overstates the cost of LoRA:

$$6 \times 7 \times 10^{9} \times 1.8 \times 10^{6} \approx 7.6 \times 10^{16} \text{ operations.}$$

The ratio is $5.9 \times 10^{22} / 7.6 \times 10^{16} \approx 780{,}000$. Adapting costs less than one seven-hundred-thousandth of building. (The figures are illustrative, but the order of magnitude is the point.)

**Where the saving comes from.**

| Step | Who pays | Data needed | Typical result |
|---|---|---|---|
| Pretraining | One organisation, once | Trillions of tokens, no labels | General skills and knowledge |
| Adaptation | Each user | Hundreds to thousands of examples | Skill at one job |
| Prompting only | Each user | A few examples, or none | Often good enough |

**Why a shared model can beat your own.** A model trained only on your small dataset has only seen your small dataset. A foundation model has seen the grammar, the facts and the patterns of many fields, so your few examples only have to point it at the right job. That is [[transfer]]: the same idea as a chef who already knows how to cook learning a new cuisine in days.

**The warning.** A foundation model's mistakes and biases travel with it. If it has a blind spot, so does every product built on it. Evaluate your adapted model on your own cases ([[evals]]), not on the maker's headline scores.

?? In the worked example, roughly how many times cheaper is adapting the model than pretraining it?
- About 2 times.
- About 100 times.
- *About 780,000 times.
- It costs the same.
>> About 5.9 × 10²² operations to pretrain against about 7.6 × 10¹⁶ to adapt.

## 4
**Choosing a route in practice.** Start with the lightest approach that works, and move down the table only when you must.

| Option | Setup cost | Good for | Watch out for |
|---|---|---|---|
| Prompting | Minutes | New tasks, quick tests | Variation between runs, long prompts cost more per call |
| Retrieval ([[rag]]) | Days | Facts that change, private documents | Quality depends on search |
| LoRA fine-tune | Days, one GPU | Format, tone, narrow skills | Forgetting, overfitting a small set |
| Full fine-tune | Weeks, many GPUs | Large shifts in behaviour | Cost, one copy per task |
| Continued pretraining | Weeks | New domains and languages | Needs a lot of text |
| Pretraining from scratch | Months, a large budget | Unusual data, full control | Rarely worth it unless your data is unique |

```python
# Adapting a pretrained model: load it, add a small trainable adapter, train on your pairs
from transformers import AutoModelForCausalLM
from peft import LoraConfig, get_peft_model
base = AutoModelForCausalLM.from_pretrained("some-open-model", dtype="bfloat16")
model = get_peft_model(base, LoraConfig(r=8, lora_alpha=16,
                       target_modules=["q_proj", "v_proj"]))
# the base weights stay frozen; only the small adapter trains
```

**Not only text.** The same pattern is used elsewhere.

- **Tabular data**: TabPFN (Hollmann and colleagues) is a transformer pretrained on a very large number of synthetic tables, which then predicts for a new small table in a single forward pass, with no training on that table.
- **Time series**: models such as Chronos (Ansari and colleagues, 2024) and TimesFM (Das and colleagues, 2024) are pretrained on many series from different fields and forecast new ones with no task-specific training ([[time-series]]).
- **Proteins, weather, payments**: see [[protein-folding]] and [[transaction-models]].

**Practical concerns.**

- **Licences differ**: open-weights does not always mean free for any use. Read the terms.
- **Versions change**: a hosted model can be updated or retired. Pin the version and keep a test set so you notice behaviour changes.
- **Data**: check what you send to a hosted model, and where it goes ([[privacy]]).
- **Cost and lock-in**: price per token, the switching cost, and whether you can move to another model if you need to ([[cost]]).

?? A team has a small table of 500 rows and wants predictions. What does a tabular foundation model offer?
- It needs a trillion rows of your own data.
- *A model already pretrained on many tables, which can predict for yours with little or no training of its own.
- It deletes the table and starts again.
- It can only predict text.
>> Pretraining on a very large number of other tables supplies the prior knowledge a 500-row dataset cannot.

## 5
**Naming a pattern.** Bommasani and colleagues (2021) named foundation models and set out their opportunities and risks: the **homogenisation** that comes when many systems share one base, and the **emergence** of abilities nobody designed ([[emergence]]). Critics have said the term is vague and that it gives the impression of solid ground when the models are neither stable nor well understood. It remains the standard name.

**Scale and adaptation.** Kaplan and colleagues (2020) and Hoffmann and colleagues (2022) showed that loss improves smoothly with model size, data and compute, which is why one big run became attractive ([[scaling]]). Brown and colleagues (2020) showed with GPT-3 that a single large model could do new tasks from examples placed in the prompt, with no weight updates.

**Beyond language.** Pretrained forecasting models (Chronos, TimesFM) and tabular models (TabPFN) are being tested against well-tuned specialist models. Results so far are mixed: they are often competitive with no tuning at all, but a carefully tuned specialist model can still win on a given dataset. Whether one model can serve very different fields, such as finance, medicine and weather, is open.

**Concentration and control.** Only a few organisations can afford the largest pretraining runs. That raises questions about who decides what these models are trained on, how their safety is checked, and how many products fail together if one foundation has a flaw. Open-weights releases spread access, and also spread risks ([[governance]]).

**Still unknown.**

- Whether bigger and broader keeps paying off, or whether specialised models trained on well-chosen data catch up.
- How to keep adapted models from losing what they knew ([[catastrophic-forgetting]]).
- How to tell what a foundation model can really do, as benchmarks saturate and leak ([[benchmarks]]).

?? What risk did Bommasani and colleagues (2021) stress about building many systems on one foundation model?
- That foundation models are always too small.
- *Homogenisation: a flaw in the shared base is inherited by every system built on it.
- That nobody can adapt them.
- That they cannot be trained on text.
>> Sharing one base spreads its strengths and its mistakes to everything downstream.

@@ transaction-models
say: A transaction foundation model is pretrained on huge histories of card, payment and account events, so that each transaction or customer becomes an embedding that fraud, credit, churn and next-best-action models can all reuse.
mixup: A transaction model is not a language model that reads receipts, and it does not simply replace a bank's fraud rules. It is a model of event sequences whose output is a reusable representation, which smaller task models then use. Whether one shared model really beats separate specialist models is still debated.
real: In 2021 an IBM team (Padhi and colleagues) published "Tabular transformers for modeling multivariate time series". They adapted the BERT approach to sequences of card transactions, each of which has several fields such as amount, merchant type and time. They trained it by hiding fields and asking it to fill them in, and showed the same pretrained representations could be used for fraud detection on a synthetic card-transaction dataset, and for a separate task on a real air-pollution dataset.

## 1
Think of a shopkeeper who has served the same street for thirty years. She does not have a rulebook. She just knows. She knows that Mrs Patel buys bread on Tuesdays, that the student from number 9 pays in coins at the end of the month, and that something is wrong when a stranger buys ten gift cards on a Sunday evening. Because she has watched so many ordinary days, odd days stand out.

A **transaction foundation model** tries to give a computer that kind of long familiarity. Instead of reading words, it reads the history of card payments and account events: a coffee, a train ticket, a rent payment, a transfer. It practises guessing hidden or upcoming events, again and again, across a bank's whole history. Nobody has to label anything.

What comes out is a compact summary of each payment, or each customer, in numbers. The same summary can then help spot fraud, judge a loan, or notice a customer drifting away. One model of how money moves, many uses.

?? Why can a model learn from billions of payments without people labelling each one?
- A person checks every payment by hand.
- *It practises predicting hidden or next events from the history itself, so the data supplies its own answers.
- It only learns from fraud cases.
- It copies another bank's labels.
>> The next payment in a history is the answer to "what comes next?", so no labelling is needed.

## 2
A **transaction foundation model** (also called a transaction model, or a payments foundation model) is a [[foundation-models|foundation model]] whose training data is sequences of payment and account events rather than text. The aim is **transaction representation learning**: turning each event, or a whole customer history, into an [[embedding]] that captures useful patterns.

**The idea in three steps.**

1. **Pretrain** on huge numbers of event histories by predicting hidden or next events ([[self-supervised]]).
2. **Extract** embeddings for transactions, cards, merchants or customers.
3. **Reuse** those embeddings as inputs to smaller models for fraud, credit, churn, marketing and anti-money-laundering alerts.

**Why bother.** Without it, each task team builds its own features by hand and trains its own model, often on a few thousand labelled examples. Labels are scarce: confirmed fraud is rare, and loan defaults take months or years to appear. A shared pretrained model carries what was learned from all the unlabelled history to every task ([[transfer]], [[few-labels]]).

**Where you meet it.** Large card networks and payment firms have described models pretrained on their transaction histories, and banks run research on the same idea. Details of production systems are mostly kept private, so published knowledge comes largely from papers and company announcements.

**What it is not.**

- It is not a chatbot, though some systems may have a language part for descriptions.
- It is not a single decision. A fraud score still comes from a task model, and a person or policy decides what to do with it.
- It is not a guarantee of accuracy, fairness or privacy. Those need separate work.

**How to think about it.** An expert treats a payment history like a sentence: events are tokens, a card's life is a document, and the model learns what normally follows what. It uses the ideas of [[pretraining]] and [[embedding]], applied to money. The main difference from text is that each event has several fields (amount, time, merchant, place, channel) and time gaps matter, so the model must handle numbers and timing, not only categories.

?? What is the main output that other models reuse?
- A written report for each customer.
- *An embedding of each transaction or customer that captures useful patterns.
- A list of fraud rules.
- A copy of the raw data.
>> The embedding is the shared product; fraud, credit and marketing models take it as input.

## 3
**One card's history, read like a sentence.** Suppose a card has these events:

| Time | Amount | Merchant type | Channel |
|---|---|---|---|
| Mon 08:10 | 2.80 | cafe | tap |
| Mon 17:45 | 41.20 | grocery | chip |
| Tue 08:12 | 2.80 | cafe | tap |
| Tue 23:50 | 949.00 | electronics | online |

**Making training questions with no labels.** Hide one field in one event, then ask the model to fill it in, as BERT does with words ([[tokens]]).

- Hide the merchant type of Tuesday morning's event: "?, 2.80, tap, 08:12". A good guess is "cafe", because Monday looked the same.
- Or predict the next event: after Tuesday morning at the cafe, what is likely? Probably the grocery shop in the evening, not a 949.00 online purchase at midnight.

**Using the answer.** Here is how a simple surprise score works. If the model gave the real merchant type a probability of 0.01, the loss at that position is $-\ln 0.01 \approx 4.6$. If it gave 0.6, the loss is $-\ln 0.6 \approx 0.51$. A very surprising event gets a high loss. That is a signal, not proof: someone may simply be buying a laptop. A fraud model sees the surprise score, the embedding and other signals together.

**Turning events into model inputs.** Amounts vary over orders of magnitude, so a common choice is to use the logarithm or put amounts into bins. Using $\ln$: $\ln 2.80 \approx 1.03$, $\ln 41.20 \approx 3.72$ and $\ln 949 \approx 6.86$. Times become the hour of day, the day of week and the gap since the last event.

**A customer embedding.** Average, or pool, the event embeddings into one vector for the card. Two customers with similar habits end up close together ([[similarity]]). A churn model then learns from, say, 5,000 labelled customers using that vector, instead of from raw rows.

?? Why is a 949.00 online purchase at 23:50 after two small cafe visits likely to get a high loss from the model?
- Because large numbers always cause errors.
- *Because the model, having learned the usual pattern, gave that event a low probability, and low probability means high loss.
- Because online purchases are always fraud.
- Because the loss only measures the amount.
>> Loss is minus the log of the probability given to what really happened, so unexpected events score high.

## 4
**Design choices.**

| Choice | Options | Trade-off |
|---|---|---|
| Unit of sequence | One card, one account, one customer across products | Longer, richer sequences cost more compute |
| Architecture | Transformer, recurrent network, state-space model ([[ssm]]) | Transformers are flexible; others handle very long histories more cheaply |
| Field handling | Discretise (bin) amounts into tokens, or embed numbers directly | Binning is simple and reuses language-model tools; direct numbers keep precision |
| Pretext task | Masked field prediction, next-event prediction, contrastive learning | Different tasks emphasise different structure |
| Reuse | Freeze embeddings, or fine-tune per task | Frozen is cheaper and safer; fine-tuning often scores higher |

```python
# Sketch: masked-event pretraining over transaction sequences
# each event -> tokens: amount_bin, merchant_cat, channel, hour, gap_bin
ids = encode(events)                      # (batch, length, n_fields)
x = embed_fields(ids).sum(dim=2)          # one vector per event
masked_x, targets, mask = random_mask(x, ids, p=0.15)
h = transformer(masked_x)                 # (batch, length, d)
loss = sum(cross_entropy(head[f](h[mask]), targets[f][mask]) for f in fields)
# later: z = h.mean(dim=1) is the card embedding, fed to a fraud or credit model
```

Babaev and colleagues (2022) took a different route with **CoLES**, a contrastive method: two sub-sequences taken from the same customer's history are pulled together in embedding space, and sub-sequences from different customers are pushed apart. They applied it to bank transaction data and showed gains over training task models from scratch.

**Real-world constraints.**

- **Latency**: card authorisation decisions must come back in milliseconds, so the heavy model often runs in the background, updating embeddings, while a light model scores live ([[feature-store]]).
- **Time leakage**: split train and test by time, never at random. Otherwise the model sees the future.
- **Imbalance**: fraud may be a tiny share of events, so use precision at a fixed alert volume rather than accuracy.
- **Drift**: spending changes with seasons, scams and new products ([[drift]]).
- **Privacy**: payment data is highly sensitive. Pretraining usually stays inside the organisation, with strict access controls, minimisation and retention rules ([[privacy]]).
- **Fairness**: embeddings can encode proxies for protected traits such as postcode or ethnicity, and credit decisions are regulated. Test outcomes across groups ([[fairness]]).
- **Explanations**: lenders in many places must give reasons for refusals, so a model that feeds credit decisions needs a route to explanations.

?? Why must a fraud model's test set be split by time instead of at random?
- Random splits are slower to compute.
- *A random split lets the model train on events that happened after some test events, which leaks the future and inflates scores.
- Time splits make the dataset larger.
- Random splits cannot be balanced.
>> In real use the model only ever sees the past, so evaluation must do the same.

## 5
**Origins.** Applying BERT-style pretraining to structured event data came quickly after BERT (2018). Padhi and colleagues (2021) built a hierarchical tabular transformer for card transactions that was pretrained by masking fields and evaluated on fraud detection using a synthetic card-transaction dataset, and on predicting pollutant levels using a real pollution dataset. Babaev and colleagues (2022) showed that self-supervised contrastive learning on bank transaction sequences gave embeddings that helped several downstream tasks.

**Industry.** Payment firms have publicly described pretraining large models on their own transaction histories. Stripe, for example, announced a payments foundation model in 2025, said to improve detection of some kinds of attack. Other card networks and banks describe similar work. These accounts are announcements rather than peer-reviewed results, so the numbers are hard to check from outside, and you should read them with that in mind.

**Open questions.**

- **One model or many?** A shared model saves effort and carries knowledge across tasks. A specialist model trained for one job may still win on that job, particularly when the task has its own data. The evidence in the public record is thin.
- **Scaling.** Do transaction models obey scaling laws like language models ([[scaling]])? Transaction data is large but repetitive and less rich than text, so returns may flatten earlier.
- **Fairness and privacy.** Can embeddings be made to carry useful signals but not protected traits, and can models be trained across institutions without sharing raw data, for example with federated learning ([[federated]])? Memorising individual customers' rare events is a real concern ([[memorisation]]).
- **Adversaries.** Fraudsters adapt. A model trained on yesterday's attacks is tested by tomorrow's, and deployed scores can be probed.
- **Evaluation.** Public datasets are scarce, so papers often use private or synthetic data, which makes comparison hard ([[benchmarks]]).
- **Mixing modalities.** Combining event embeddings with text, such as merchant descriptions or support chats, is an open design problem.

?? What is the main reason a shared transaction model may help with credit risk, where labelled defaults are slow and rare?
- It removes the need to test the model.
- *It learns from the large unlabelled history first, so the credit model needs fewer labelled examples.
- It guarantees fair lending.
- It makes every customer identical.
>> Self-supervised pretraining turns abundant unlabelled events into a representation that small labelled sets can build on.

@@ ai-platforms
say: An AI platform is the shared layer of data, compute, model access, serving, evaluation, monitoring and governance that lets many teams ship AI products without each rebuilding it.
mixup: An AI platform is not a model, and it is not one vendor's product. It is the common infrastructure and rules around models, whether bought, built or both. Having one does not mean your AI is good; it means every team starts from the same tested foundations instead of reinventing them.
real: In 2017 Uber described Michelangelo, an internal machine learning platform built so that its teams could build, deploy and operate models without each writing their own plumbing. It covered managing data, training, evaluating, deploying and monitoring models, and it served uses such as estimating how long a meal delivery would take. It became a well-known example of why large companies build a shared platform.

## 1
Imagine a big school with forty teachers. Each teacher could build their own classroom from scratch: lay the floor, wire the lights, make the desks, fit a fire alarm. It would be slow, the rooms would be uneven, and some would forget the fire alarm. Instead, the school builds a shared set of classrooms with the basics already in place, and a teacher walks in on Monday and starts teaching.

An **AI platform** is that for a company's AI work. It is the shared part: where data comes from, where models run, how they are tested, how they are watched, and who is allowed to use what. The teams building a chat helper, a fraud alert, or a demand forecast do not each rebuild those basics. They plug into one set.

That is why every team in a big company does not build its own AI from scratch: it would be slower, more costly, riskier and inconsistent. A shared platform lets people spend their time on what makes their product special.

?? Why does a large company build a shared AI platform?
- So only one team is allowed to use AI.
- *So teams reuse tested basics such as data access, testing and monitoring instead of each rebuilding them.
- To avoid ever training a model.
- Because AI cannot run without a company logo.
>> Sharing the common parts saves effort, improves consistency and makes safety checks easier.

## 2
An **AI platform** (also called an ML platform, AI infrastructure or AI stack) is a set of shared services that supports the whole life of AI systems inside an organisation. The usual parts are:

- **Data**: access to cleaned, approved data, and a [[feature-store]] of ready-made inputs shared between teams.
- **Compute**: training and serving capacity, shared and scheduled so costly chips are not idle.
- **Model access**: a [[gateway]], one front door to every approved model, whether hosted by the company or by a vendor.
- **Registry**: a [[model-registry]] that records which versions exist and which are live.
- **Serving**: ways to run a model as a service with the speed and reliability a product needs.
- **Evaluation**: tests that a new model or prompt must pass before release ([[evals]]).
- **Monitoring**: watching quality, cost, speed and drift after launch ([[monitoring]], [[drift]]).
- **Governance**: who may use what data and models, audit trails, and approval steps ([[governance]]).

**Where you meet it.** Large companies run internal platforms that give every team approved models, data, evaluation and monitoring in one place. Cloud providers also sell platforms, and open-source projects supply many of the pieces.

**What it is not.** It is not one model, not a replacement for good engineering in each team, and not only a tool for data scientists. Product teams, security, legal and finance all use parts of it.

**How to think about it.** An expert sees a platform as **good habits turned into shared services**. Everything on this list is something a careful team would do anyway, such as versioning models and testing before release, covered under [[mlops-maturity]]. A platform makes the careful path the easy path. It pays off when many teams have the same needs, and is overkill for one team with one model. Its value shows when something goes wrong: a platform answers "which model version was live, what data did it use, and who approved it?" in minutes, not days.

?? Which part of a platform records which model versions exist and which are live?
- The gateway.
- *The model registry.
- The feature store.
- The monitoring dashboard.
>> The registry is the platform's record of model versions and what is deployed.

## 3
**Why sharing wins, by hand.** Suppose a company has 20 teams, each of which needs a basic set of capabilities: model access with logging, an evaluation harness, monitoring, access controls and cost tracking. (All figures here are illustrative.)

**Without a platform.** Each team spends about 4 engineer-months building a basic version.

$$20 \times 4 = 80 \text{ engineer-months.}$$

Each version is different, so each needs its own security review and its own fixes.

**With a platform.** A central team of 5 engineers builds and runs the shared version for a year.

$$5 \times 12 = 60 \text{ engineer-months.}$$

Each product team then spends about half a month connecting to it:

$$20 \times 0.5 = 10 \text{ engineer-months.}$$

Total: $60 + 10 = 70$, compared with 80, and the 70 buys one reviewed, consistent system that improves for everyone. The gap widens with each new team: the next team costs 0.5 months, not 4.

**But platforms have costs too.** If the platform team is slow or the tools do not fit, teams route around it with their own tools, and the saving is lost. A good platform is treated as a product, with users, a roadmap and feedback.

**A request through the platform.** Watch one request travel:

1. An app sends a prompt to the **gateway**, which checks the caller's permission.
2. The gateway picks an approved model, perhaps by price or task.
3. The call is **logged**, with tokens used and cost.
4. The answer comes back, and a **monitor** samples it against quality checks.
5. If the model is later replaced, the **registry** and the **evaluation gate** decide when the new one goes live.

?? In the worked example, what makes the platform route cheaper as more teams join?
- Each new team pays the full building cost again.
- *The shared parts are built once, so each new team only pays a small connection cost.
- The platform removes all testing.
- Each team uses a different tool.
>> Shared capabilities are paid for once, so the marginal cost of a team falls to the connection work.

## 4
**Layers of a typical stack.**

| Layer | Examples of what it does | Common building blocks |
|---|---|---|
| Data | Ingest, clean, version, serve features | Warehouses, lakehouses, feature stores such as Feast |
| Training | Schedule jobs, track experiments | Kubernetes, Slurm, MLflow, Kubeflow |
| Registry and CI | Version models, run tests on change | Model registries, CI/CD pipelines |
| Serving | Run models as low-latency services | Inference servers such as vLLM or Triton |
| Gateway | Single API to many models, keys, limits, logs | An in-house proxy or an open-source gateway |
| Evaluation | Test sets, regression suites, model judges | Offline evals, shadow runs, A/B tests |
| Observability | Latency, cost, quality, drift, traces | Metrics and tracing tools |
| Governance | Approvals, audit, policy | Access control, model cards, risk review |

```python
# What a gateway adds on every call, in outline
def call_model(request, user):
    check_permission(user, request.model)         # who may use what
    request = redact_sensitive(request)           # policy on data
    started = now()
    response = route(request)                     # pick the approved model or vendor
    log(user, request.model, tokens(response), cost(response), now() - started)
    return response
```

**Build, buy or mix.** Teams often buy cloud services for compute and standard tooling and build the glue: the gateway, evaluation gates and company-specific rules. A vendor lock-in check is worth doing early: can you switch the model behind the gateway without changing every app?

**Evaluation gates.** A release is blocked if a regression suite shows a drop on key cases. Keep a golden test set per product, and run it on every model, prompt or retrieval change ([[evals]]).

**Cost controls.** Per-team budgets and alerts, caching of repeated calls, routing easy requests to smaller models, and tracking cost per task rather than per token ([[cost]]).

**Failure modes.**

- **Platform as bottleneck**: central approval queues that take weeks.
- **Shadow AI**: teams use unapproved tools because the platform is harder.
- **Silent upgrades**: a hosted model changes under you. Pin versions.
- **Metrics without owners**: dashboards nobody reads.

?? What does an evaluation gate do?
- Speeds up training.
- *Blocks a release if the new model or prompt does worse than set standards on a test suite.
- Deletes old models.
- Chooses the cheapest cloud provider.
>> It makes testing a required step before anything goes live, not an optional extra.

## 5
**Why the problem is hard.** Sculley and colleagues (2015), in "Hidden technical debt in machine learning systems", pointed out that the model code is a small part of a real machine learning system. Most of the work is the surrounding data pipelines, configuration, serving and monitoring, which is the ground that a platform covers. Early industrial platforms followed: Uber's Michelangelo (2017), Google's TFX (Baylor and colleagues, 2017) and others, each of which grew from the same pain of many teams repeating work.

**What is changing.** The arrival of foundation models shifted the centre of platforms. A decade ago the heavy part was training many small models. Now much of it is access to a few large models through a gateway, prompt and retrieval management, evaluation of open-ended text, and cost. Platforms are adding **agent** support, with tool permissions and traces of what an agent did, **evaluation gates** that must pass before release, and **cost controls** as standard parts ([[governance]]).

**Open problems.**

- **Evaluating open-ended outputs.** Automated checks, including models judging models, are cheap but imperfect, and a platform must say how far to trust them ([[evals]]).
- **Reproducibility.** A prompt, a retrieval index and a hosted model together define behaviour. Recording all three, and replaying them later for audit, is still awkward.
- **Standards and regulation.** Rules such as the EU AI Act ask organisations to document and monitor higher-risk systems. Platforms are where those records are most naturally kept, but best practice is still forming.
- **Build versus buy.** Whether platforms will converge on shared open standards or stay tied to vendors is unclear.
- **Organisation.** How much a central team should decide, and how much should stay with product teams, differs between companies and is mostly learned by trial.

?? What did Sculley and colleagues (2015) point out about real machine learning systems?
- Only the modelling code matters.
- *The model code is a small part; most of the effort lies in surrounding data, serving and monitoring.
- Platforms make models more accurate by themselves.
- Monitoring is unnecessary after launch.
>> Most of the technical debt sits in the supporting systems, which is what a platform standardises.

@@ agi
say: Artificial general intelligence is the idea of a system that can learn and do almost any intellectual task a person can, and experts disagree about what exactly that means, how far away it is, and whether it will happen.
mixup: AGI is not the same as a conscious machine, and it is not the same as AI that is merely good at many things. People also use the term for very different bars, from "as good as a typical adult at most tasks" to "able to do almost any job". Always ask which definition someone is using before comparing their predictions.
real: In 1965 the economist and AI pioneer Herbert Simon predicted that within twenty years machines would be able to do any work a person can do. Twenty years later they could not. The episode is often cited as a reason to treat confident forecasts about general intelligence with care, in either direction.

## 1
Think of a calculator, a chess program and a satnav. Each one is brilliant at one thing and useless at everything else. Your chess program cannot give directions. Your satnav cannot add up your shopping.

A person is different. The same person can cook an omelette, fix a bike, learn a card game from a friend's explanation, comfort a crying child and write a letter. When something new turns up, they work it out.

**Artificial general intelligence**, or **AGI**, is the idea of a computer system with that kind of breadth: able to learn and do almost any thinking task a person can, not just one narrow job. People also talk about **superintelligence**, a system that would go well beyond the best humans at nearly everything.

Nobody has built such a system that everyone agrees on. Today's chatbots can do a startling number of things, but they also make odd mistakes. People disagree about how close we are, and even about how to tell. That is the question to keep in mind: how would we know?

?? What makes AGI different from a chess program?
- It plays chess faster.
- *It would be able to learn and do almost any thinking task, not just one narrow job.
- It has feelings.
- It is made of a different material.
>> Breadth and the ability to handle new tasks is the point of "general".

## 2
**AGI** (also called human-level AI, general AI or, in older writing, strong AI) is a system that can learn and perform almost any intellectual task that a person can. The term is not a technical standard. It is a goal and a debate.

**Where you meet it.** Several AI labs say that building general intelligence is their goal. One lab's charter defines it in economic terms: systems, acting largely on their own, that can do better than people at most of the work that has market value. That is one definition among several. Experts disagree sharply about when, or whether, it will happen.

**Related terms.**

- **Superintelligence** or **artificial superintelligence (ASI)**: a system far beyond human ability in nearly every domain.
- **Technological singularity**, or **the singularity**: the idea that once machines can improve themselves, progress could speed up so fast that the future becomes hard to predict. It is a hypothesis, not an observed event.
- **Narrow AI**: systems built for specific tasks. Almost all deployed AI before about 2020 fit this description, and many still do.

**What it is not.**

- Not **consciousness**. A system could in principle do almost any task without having a mind or feelings, and a mind need not be general. The two questions are often mixed up ([[machine-minds]]).
- Not a single moment. Abilities arrive unevenly, so "has AGI arrived?" may have no clean yes or no.
- Not the same as being safe or being dangerous. Capability and values are different matters ([[alignment]]).

**How to think about it.** An expert keeps three questions apart. First, **definition**: what exactly counts as general? Psychologists have long noted that people who do well on one kind of mental test tend to do well on others, and described this with a general factor ([[intelligence-g]]); definitions of AGI borrow that idea. Second, **evidence**: what test would convince you? Third, **forecast**: when might it happen? The third question is useless until the first two are settled. Arguments about timing also lean on whether new abilities keep appearing as models grow ([[emergence]]). The word "AI" itself is used loosely, so it helps to be clear what is meant ([[ai]]).

?? Why is "when will AGI arrive?" hard to answer?
- Because computers are slow.
- *Because people use different definitions of AGI, so predictions are about different things.
- Because nobody is working on it.
- Because AGI has already been agreed to exist.
>> A forecast only means something once you have fixed what counts as general intelligence.

## 3
**One system, two verdicts.** Suppose we score an AI system on six abilities, from 0 to 100, where 100 means as good as a skilled adult person. (These numbers are made up to show how definitions matter.)

| Ability | Score |
|---|---|
| Language tasks | 95 |
| Maths problems | 90 |
| Writing code | 90 |
| Learning a new skill from a few examples | 40 |
| Long plans that take weeks | 30 |
| Physical tasks in the real world | 5 |

**Average**: $(95 + 90 + 90 + 40 + 30 + 5) / 6 = 350 / 6 \approx 58$. Many people would call that "well on its way".

**Weakest link**: the minimum is 5. By that test it is nowhere near human-level.

**Which is right?** Neither. It depends on what you mean. If AGI means "can do most desk-based knowledge work", the first four rows matter most. If it means "can do almost anything a person can do", the physical row matters too. If it means "can learn a new job on its own", the fourth and fifth rows matter most. Different definitions give different dates for the same facts.

**A leaderboard of levels.** Morris and colleagues (2023), at Google DeepMind, proposed describing progress in levels rather than one finish line: from emerging, through competent (at least the median skilled adult), expert, and virtuoso, up to superhuman, with a separate label for how broad the abilities are. Under that scheme a system can be superhuman at a narrow task and only emerging at a general one.

**How could we tell?** Typical approaches:

- **Wide test suites** covering many fields ([[benchmarks]]).
- **Learning speed on new tasks**: Chollet (2019) argued that intelligence is about efficiently acquiring new skills, not owning many, and built the ARC puzzles to test it.
- **Real work**: can it hold a job for a month, with checks by people?
- **Expert red-teaming**: specialists try to find where it fails ([[evals]]).

?? In the table, why do the "average" and "weakest link" verdicts differ?
- One of them is miscalculated.
- *They answer different definitions: how good it is on average, versus whether it can do everything a person can.
- The weakest link is always the most important.
- Averages are not allowed in testing.
>> The same scores give different verdicts depending on what you count as general intelligence.

## 4
**Where definitions come from.**

| Source | How it frames intelligence |
|---|---|
| Turing (1950) | Behaviour: can a machine hold a conversation indistinguishable from a person's? |
| Legg and Hutter (2007) | Performance across a very wide range of environments, weighted towards simpler ones |
| Chollet (2019) | Skill-acquisition efficiency: how much a system learns from how little experience |
| An AI lab charter | Economic: outperforming people at most valuable work |
| Morris and colleagues (2023) | Levels of performance and generality, so that progress can be reported in steps |

**Measuring in practice.** Teams run broad evaluations and watch how scores move with model size, then ask whether the tests are still informative. Several issues recur.

- **Saturation**: benchmarks stop discriminating once models score near the top.
- **Contamination**: test items leak into training data, so the score reflects memory.
- **Jagged ability**: a model can solve hard problems and fail an easy variation. Averages hide this.
- **Scaffolding matters**: the same model scores differently with tools, long reasoning, or more attempts ([[reasoning]]).

```python
# Reporting both views of the same results, so a single average cannot mislead
import numpy as np
scores = {"language": .95, "maths": .90, "code": .90, "new-skill": .40, "planning": .30, "physical": .05}
vals = np.array(list(scores.values()))
print("mean:", vals.mean().round(2), "min:", vals.min(), "share above 0.8:", (vals > .8).mean().round(2))
```

**The scale argument, briefly.** Some argue that continued scaling of data and compute ([[scaling]]), plus better training for reasoning, will keep adding abilities until the bar is met. Others argue that something qualitatively new is needed, such as better ways to learn from little data, to plan, to build models of the world, or to keep learning after deployment ([[catastrophic-forgetting]], [[meta-learning]]).

**Safety planning.** Whatever the timeline, labs and governments plan for the possibility of more capable systems: capability evaluations before release, security of model weights, and agreements about what to test for ([[alignment]], [[governance]]).

?? Why is a single "average score" a risky way to decide whether a system is general?
- Averages are always wrong.
- *It can hide large gaps: a system can be superb at some tasks and fail at easy ones.
- Averages are too hard to calculate.
- A single score is always too low.
>> Jagged ability means strengths can mask weaknesses that matter for what you want the system to do.

## 5
**A long-running idea.** The 1956 Dartmouth proposal that named the field of AI assumed that every aspect of learning or intelligence could in principle be described precisely enough for a machine to simulate it. I. J. Good (1965) imagined an "ultraintelligent machine" that could design better machines, raising the idea of an intelligence explosion. Vinge (1993) used the word singularity for the point beyond which forecasting breaks down. Kurzweil (2005) argued for a date based on trends in computing, and Bostrom (2014) set out the risks of superintelligence.

**The current debate, as positions.** These are held by serious people, and none is settled.

- **Scaling and refinement are enough, or nearly.** The argument: abilities have kept improving with scale, and new training methods for reasoning have added more. Bubeck and colleagues (2023) argued that an early GPT-4 showed "sparks" of general intelligence across varied tasks, a claim others dispute.
- **New ingredients are needed.** The argument: current systems learn from far more data than people do, struggle with novel problems, and are unreliable at long planning. Chollet's ARC tests were designed to show this gap, and progress on them has been a focus of the field.
- **The question is badly posed.** The argument: "general intelligence" bundles many abilities, and progress will be uneven, so it is better to measure particular capabilities and risks than to wait for a moment called AGI.
- **Understanding matters.** Searle (1980) argued that symbol manipulation alone is not understanding. Others reply that behaviour and function are what count. This overlaps with the question of minds, but is separate from the question of capability ([[machine-minds]]).

**Forecasts.** Surveys of published AI researchers, such as the large AI Impacts survey reported by Grace and colleagues (2024), found wide disagreement and answers that shifted with how the question was worded. In surveys up to 2023, experts' aggregate predictions moved earlier, but the spread among individuals is very large, so treat any single date as a view rather than a fact.

**Safety.** If systems become much more capable, researchers ask whether they can be made to do what we intend ([[alignment]]), whether we can see what they are doing ([[interpretability]]), and how to supervise a system on tasks too hard for us to check. Others focus on nearer harms, such as misuse, concentration of power, and effects on work, and argue that a focus on AGI distracts from them.

**Still unknown.**

- A definition and a test that most researchers accept.
- Whether present methods can reach general ability, or hit a ceiling.
- What the effects on work and society would be, and when.
- How to verify safety for systems that outperform their evaluators.

?? What does the history of forecasts such as Simon's in 1965 suggest?
- That AGI is impossible.
- *That confident predictions about general intelligence have been wrong before, so claims should be weighed carefully.
- That AGI arrived in 1985.
- That forecasting is easy.
>> A bold early prediction failed, which is a reason for care with any confident timeline.

@@ catastrophic-forgetting
say: Training a network on a new task can overwrite what it learned before, which is why continual learning needs replay, regularisation or separate adapters.
mixup: Catastrophic forgetting is not overfitting. Overfitting is learning the training set too closely and failing on new data. Forgetting is losing an old task because the same weights were pushed to serve a new one. It is also not the same as a model "running out of memory": the knowledge is overwritten, not crowded out.
real: In 1989 McCloskey and Cohen trained a simple network to add small numbers, first learning the "ones" facts such as 1 + 4, then the "twos" facts such as 2 + 3. After the second set was learned, its answers to the first set collapsed, far worse than a person would be. Their result is a standard early demonstration of what became known as catastrophic interference, or catastrophic forgetting.

## 1
Imagine a wall covered in chalk drawings of the times tables. You want to add a map of your town, so you rub out a patch of the wall and draw it. The map looks great. But the patch you rubbed out had part of the seven times table on it, and now it is gone.

A neural network has no separate shelves for separate memories. What it knows is spread across one big set of numbers, its weights. When you train it on something new, the training changes those same numbers. If the new job pulls them in a direction that suits it but not the old job, the old skill gets rubbed out.

That is **catastrophic forgetting**. The word catastrophic is there because the loss can be sudden and large, not a gentle fading. People learn new things without forgetting old ones nearly as badly. Machines have to be helped to do the same.

?? Why does a network forget an old task when it learns a new one?
- It runs out of storage space.
- *The same weights hold both skills, so changing them for the new task can overwrite the old one.
- It gets bored.
- It deletes files on purpose.
>> Knowledge is stored across shared weights, and training changes those weights.

## 2
**Catastrophic forgetting** (also called catastrophic interference) happens when a network trained on one task is then trained on another, and its performance on the first falls sharply. It is the central problem of **continual learning**, also called lifelong learning: learning a sequence of tasks without losing the earlier ones.

**Where you meet it.** Teams that [[fine-tuning|fine-tune]] models check that old skills have not slipped, and mix old data back in to keep them. For example, a model fine-tuned heavily on legal text may become worse at general conversation, or at coding, or lose some of its safety behaviour.

**Why it happens.** In a network trained by [[gradient-descent]], each update moves all the weights to reduce the loss on the current data only. Nothing in the loss on the new task says "and keep doing well on the old one". If the data for the old task is absent, the weights are free to drift.

**Ways to reduce it.**

- **Replay**: keep or regenerate some old examples and mix them in ([[experience-replay]]).
- **Regularisation**: penalise changes to weights that mattered for earlier tasks.
- **Separate parameters**: freeze the main model and train a small adapter for each task ([[lora]]).
- **Lower learning rates and fewer steps**: smaller changes forget less.
- **Model merging**: combine weights of the old and new models ([[model-merging]]).

**What it is not.** It is not [[overfitting]]. An overfit model does badly on new data from the same task. A forgetful model does badly on an old task after learning a new one. Both can happen together, but they are different failures.

**How to think about it.** An expert sees a tension between **plasticity** (the ability to learn new things) and **stability** (the ability to keep old things). A network that never changes cannot learn; one that changes freely forgets. Every method above is a way to bargain between the two. It also connects to why the order and mix of data matter ([[data-mix]]).

?? What is the difference between forgetting and overfitting?
- They are two names for the same thing.
- *Overfitting is learning the training set too closely; forgetting is losing an old task while learning a new one.
- Forgetting only happens in small networks.
- Overfitting only happens after fine-tuning.
>> One is poor generalisation to new data of the same task; the other is loss of a previous task.

## 3
**A one-weight model that forgets.** Take the simplest "network": $y = w x$ with one weight $w$, and always use $x = 1$. The loss for a target $t$ is $(w - t)^2$. Its gradient is $2(w - t)$, and with learning rate 0.1 each step does

$$w \leftarrow w - 0.1 \times 2(w - t) = 0.8\,w + 0.2\,t.$$

**Task A** has target $t = 2$. Starting from $w = 0$, after 20 steps:

$$w = 2\,(1 - 0.8^{20}) \approx 2 \times 0.9885 \approx 1.977.$$

Loss on A: $(1.977 - 2)^2 \approx 0.0005$. Excellent.

**Task B** has target $t = -1$. Continue from $w = 1.977$ for 20 steps:

$$w = -1 + (1.977 + 1) \times 0.8^{20} \approx -1 + 2.977 \times 0.0115 \approx -0.966.$$

Loss on B: $(-0.966 + 1)^2 \approx 0.001$. Task B is learned.

**Loss on A now**: $(-0.966 - 2)^2 \approx 8.8$. From 0.0005 to 8.8: the old task has been wiped out.

**Replay.** Alternate: one step on A, one step on B, and so on. The weight hovers around the point where the two pulls balance, which is the point that minimises the combined loss. The average of the targets is $(2 + (-1))/2 = 0.5$, so $w$ stays near 0.5. The loss on each task is $(0.5 - 2)^2 = (0.5 + 1)^2 = 2.25$. Not perfect, but neither task is wiped out. With a single weight the two tasks truly conflict. A real network has billions of weights, so there is usually room to satisfy both if training keeps both in view.

**A regularisation sketch.** Add a penalty $\lambda (w - w_A)^2$, which pulls the weight back towards its task A value $w_A$. With $\lambda = 1$ and the loss $(w+1)^2 + (w - 1.977)^2$, the minimum is the average, $w \approx 0.49$. A larger $\lambda$ keeps $w$ nearer 1.977 and protects A more. This is the idea of elastic weight consolidation, which weights the penalty by how much each weight mattered.

?? In the worked example, what is the loss on Task A after learning only Task B?
- About 0.0005.
- About 0.001.
- *About 8.8.
- About 2.25.
>> The weight ends near -0.966, and (−0.966 − 2)² is about 8.8.

## 4
**In a fine-tuning project.**

```python
# Guard against forgetting: mix old-style data into new training, then re-test old skills
new = load("legal_examples")          # the job you want
old = load("general_chat_sample")     # a sample that stands for what you want to keep
mix = interleave(new, old, probabilities=[0.8, 0.2])   # replay 20% old data
train(model, mix, lr=1e-5, epochs=2)

for name, suite in {"general": general_eval, "code": code_eval, "safety": safety_eval}.items():
    print(name, evaluate(model, suite), "before:", baseline[name])
```

**Method comparison.**

| Method | Idea | Cost | Notes |
|---|---|---|---|
| Replay | Mix in old data | Needs stored data or a generator | Simple and strong; often the first thing to try |
| EWC (Kirkpatrick and colleagues, 2017) | Penalise change to important weights | Extra memory per task | Works on small benchmarks; hard to scale |
| Learning without Forgetting (Li and Hoiem, 2016) | Keep the new model's answers on new data close to the old model's | Needs the old model | No old data needed |
| Adapters, LoRA | Freeze base, train a small add-on | Small per task | Little overwritten, and tasks can be swapped ([[lora]]) |
| Model merging | Average or combine weights | Cheap | Can blur skills |
| Small learning rate | Take small steps | None | First line of defence |

**Practical advice.**

- **Always measure the old skills** before and after, on a fixed test set, not only on the new job ([[evals]]).
- **Prefer LoRA and a small learning rate** for narrow adaptation. Biderman and colleagues (2024) found LoRA learns less than full fine-tuning on the new domain but also forgets less.
- **Keep a replay sample** of your previous data mixture, including safety and instruction data.
- **Watch the format**: a model fine-tuned on one answer style may stop following others.

**Failure modes.** Forgetting can be silent: the new task scores well while a rarely tested skill collapses. It is also uneven, hitting rare, specialised abilities first. And larger models do not escape it: studies of fine-tuned language models have found forgetting at every size tested, and the effect of scale is mixed.

?? Which approach to avoiding forgetting needs no stored old data but does need a copy of the old model?
- Replay.
- *Learning without Forgetting, where the new model's outputs are kept close to the old model's.
- Increasing the learning rate.
- Deleting the old task.
>> It uses the old model's own answers on new inputs as a stand-in for the old data.

## 5
**History.** McCloskey and Cohen (1989) and Ratcliff (1990) showed that standard networks forget abruptly when trained in sequence, unlike people. French (1999) reviewed causes and cures, including the idea that brains solve it with two systems: a fast one for new events and a slow one for stable knowledge, a line of thought connected to replay in memory consolidation. Kirkpatrick and colleagues (2017) introduced elastic weight consolidation, which slows learning on weights important to earlier tasks.

**Language models.** Studies of continual fine-tuning of large language models have reported forgetting in general knowledge, reasoning and safety behaviour, and found it can worsen with more fine-tuning. Biderman and colleagues (2024) compared LoRA with full fine-tuning and found a trade-off: less learning and less forgetting. Qi and colleagues (2023) showed that fine-tuning can weaken safety training, a related form of loss.

**Continual pretraining.** Updating a large model with new knowledge, such as events after its cutoff, without retraining from scratch is a live problem ([[continued-pretraining]]). Methods include re-warming the learning rate, mixing in old data, and adding parameters. Reports suggest mixing in a modest share of old data helps a lot, yet no recipe is settled.

**Open problems.**

- **Learning after deployment.** Letting a deployed model keep learning from use, without forgetting and without learning from bad or hostile inputs, remains unsolved.
- **Why it varies.** Large pretrained models appear more resistant than small ones, but the reasons are not clear.
- **Editing facts.** Updating one fact without disturbing others is the same problem at small scale.
- **Evaluation.** There is no standard way to find which skills a model has lost without testing everything.

?? What trade-off did Biderman and colleagues (2024) report for LoRA compared with full fine-tuning?
- LoRA learns more and forgets more.
- *LoRA learns less on the new domain but forgets less of the original skills.
- LoRA never forgets.
- LoRA always learns the new task better.
>> Constraining the update limits both how much is learned and how much is overwritten.

@@ meta-learning
say: Meta-learning is learning how to learn: training across many small tasks so that a model can adapt to a new task from a handful of examples.
mixup: Meta-learning is not the same as transfer learning. Transfer reuses what one task taught. Meta-learning trains on many tasks so that the act of learning itself becomes faster. It is also not just "a model that learns a lot": the target is quick adaptation, measured on tasks the model has not seen.
real: Brenden Lake and colleagues built Omniglot, a set of 1,623 handwritten characters from 50 alphabets, with only 20 examples of each, drawn by different people. They first described it in 2011, and their 2015 paper in Science made it widely known. It is sometimes called the "transpose" of the digit data set MNIST: lots of classes and few examples of each. People can learn a new character from a single example, so Omniglot became a standard test for whether a machine can do the same, and a testing ground for meta-learning methods.

## 1
A child who has learned to ride a bicycle, then a scooter, then a skateboard picks up roller skates much faster than someone who never rode anything. They have not just learned each thing. They have learned *how to learn balance*: lean, look ahead, make small corrections. Their next sport starts from a better place.

**Meta-learning** tries to give a machine that. Instead of training a model on one big task, you train it on thousands of small tasks. Each time, it gets a few examples, tries to learn from them, and is scored on how well it did. Over thousands of practice rounds, the model gets better at the act of picking things up from just a few examples.

Then, when it meets something new, such as a new kind of animal it has seen twice, it can adapt quickly. That is why it is sometimes called "learning to learn".

?? What does a meta-learning system practise on?
- One huge task, many times.
- *Many small tasks, each with only a few examples, so that it gets better at learning quickly.
- Only tasks it has already mastered.
- Tasks with no examples at all.
>> The skill being trained is fast adaptation, so it needs many different small tasks.

## 2
**Meta-learning** trains a model across a large collection of tasks so that it can adapt to a new task from very few examples. It has two levels:

- **Inner loop**: on one task, learn from a small **support set** (say 5 labelled examples).
- **Outer loop**: judge the result on a **query set** from the same task, and adjust the starting point or the learning rule so that the inner loop works better next time.

So an [[training-loop|training loop]] is wrapped inside another training loop. That is exactly what the idea of "learning to learn" means in practice.

**Where you meet it.** Ideas from meta-learning sit behind few-shot image classifiers and fast adaptation in robotics, where a robot must adjust to a new object or surface after a few tries. It is a close relative of [[few-labels|learning with few labels]].

**Three families.**

- **Optimisation-based**: learn a starting point from which a few gradient steps work well (MAML).
- **Metric-based**: learn an embedding in which new examples are classified by their nearest labelled neighbours ([[embedding]], [[similarity]]).
- **Model-based**: a network, often with memory, reads the support examples and produces predictions directly, with no weight updates.

**What it is not.**

- Not [[transfer|transfer learning]]. Transfer takes a model trained on one task and reuses it for another. Meta-learning trains explicitly for the speed of adaptation, using many tasks. They are often used together.
- Not [[fine-tuning]], though a meta-learned model is often fine-tuned in its inner loop.

**How to think about it.** An expert thinks in terms of a **distribution over tasks**. Ordinary learning fits one dataset. Meta-learning fits a *family* of datasets, and what it learns is the shared structure of the family: a good starting point, a good notion of similarity, or a good way to read examples. If new tasks resemble the training tasks, adaptation is fast. If they do not, there is nothing to learn from, which is its main limit.

?? What are the two loops in meta-learning?
- Training and deleting.
- *An inner loop that adapts to one task, and an outer loop that improves how well the inner loop adapts.
- Reading and writing.
- A fast loop and a slow computer.
>> The outer loop learns a starting point or rule that makes the inner loop effective.

## 3
**A tiny meta-learning problem by hand.** Each task is: find $a$ in $y = a x$ from a single example at $x = 1$, so the example is $(1, a)$. Tasks come with $a$ equal to 1, 2 or 3 with equal chance. The model has one weight $w$. The inner loop does one gradient step on the squared error $(w - a)^2$ with step size 0.25. The gradient is $2(w - a)$, so

$$w' = w - 0.25 \times 2(w - a) = 0.5\,w + 0.5\,a.$$

**Start from $w_0 = 0$** (an ordinary untrained start):

| True $a$ | Adapted $w'$ | Error $w' - a$ | Squared error |
|---|---|---|---|
| 1 | 0.5 | -0.5 | 0.25 |
| 2 | 1.0 | -1.0 | 1.00 |
| 3 | 1.5 | -1.5 | 2.25 |

Average squared error: $(0.25 + 1 + 2.25)/3 \approx 1.17$.

**Start from $w_0 = 2$** (a meta-learned start):

| True $a$ | Adapted $w'$ | Error | Squared error |
|---|---|---|---|
| 1 | 1.5 | 0.5 | 0.25 |
| 2 | 2.0 | 0.0 | 0.00 |
| 3 | 2.5 | -0.5 | 0.25 |

Average squared error: $(0.25 + 0 + 0.25)/3 \approx 0.17$.

**The outer loop found the better start.** After one step the error is $0.5\,(w_0 - a)$, so the average squared error is smallest when $w_0$ equals the average of the possible $a$ values, which is 2. The meta-learner discovers "start in the middle of where tasks live", which cut the average error from 1.17 to 0.17, about seven times lower. Real systems do the same with millions of weights, learning a starting point that is a few steps from a good answer for almost any task in the family.

**Few-shot vocabulary.** A "5-way 1-shot" task has 5 classes and 1 labelled example each. A random guess is right 20% of the time. A good meta-learned classifier does far better.

?? In the worked example, why does starting from $w_0 = 2$ beat starting from $w_0 = 0$?
- Because 2 is a lucky number.
- *Because 2 is the average of the task values, so one step lands closer to any task's answer.
- Because the inner loop is switched off.
- Because it removes the need for examples.
>> The outer loop learns a starting point close to all the tasks in the family.

## 4
**MAML** (Model-Agnostic Meta-Learning; Finn, Abbeel and Levine, 2017) is the standard optimisation-based method. For each task $i$, the inner loop takes a gradient step from the shared initial weights $\theta$:

$$\theta_i' = \theta - \alpha \nabla_\theta L_i^{\text{support}}(\theta)$$

The outer loop updates $\theta$ to reduce the query loss *after* adaptation:

$$\theta \leftarrow \theta - \beta \nabla_\theta \sum_i L_i^{\text{query}}(\theta_i')$$

The outer gradient passes through the inner step, so it needs second derivatives, which is costly.

```python
# MAML sketch for one meta-batch (PyTorch-style)
meta_loss = 0
for task in sample_tasks(batch=8):
    loss_s = loss_fn(model(task.x_support, params), task.y_support)
    grads = torch.autograd.grad(loss_s, params, create_graph=True)       # keep graph for 2nd order
    adapted = [p - alpha * g for p, g in zip(params, grads)]             # inner step
    meta_loss += loss_fn(model(task.x_query, adapted), task.y_query)     # score after adapting
meta_loss.backward()                                                      # outer gradient
outer_optimiser.step()
```

**Variants and rivals.**

| Method | Idea | Trade-off |
|---|---|---|
| First-order MAML | Ignore second derivatives | Cheaper, usually close |
| Reptile (Nichol, Achiam and Schulman, 2018) | Move the start towards the weights after several inner steps | Very simple, no second derivatives |
| Matching networks (Vinyals and colleagues, 2016) and prototypical networks (Snell and colleagues, 2017) | Classify by distance to embedded labelled examples; prototypes are class averages | No inner-loop training; a fixed embedding |
| Memory-based and in-context models | A network reads examples and answers with no weight updates | Needs diverse training tasks |

**Practical points.**

- **Task design matters most.** Training tasks must resemble the tasks you will meet. Poorly matched tasks give little benefit.
- **Meta-overfitting.** The model can memorise the training tasks. Hold out whole tasks, not only examples, for validation ([[validation-set]]).
- **Cost.** Each outer step runs many inner steps, so it is slower than ordinary training.
- **Strong baselines.** Careful pretraining followed by fine-tuning often matches or beats meta-learning on standard few-shot benchmarks, and is simpler. Many teams now start there ([[fine-tuning]]).

?? In a prototypical network, what is a "prototype"?
- A random guess for each class.
- *The average embedding of a class's few labelled examples, used as the class's centre.
- A copy of the training set.
- A rule written by hand.
>> New examples are assigned to the class whose prototype is nearest in embedding space.

## 5
**Origins.** Schmidhuber (1987) described systems that learn to modify their own learning, and Hochreiter, Younger and Conwell (2001) trained recurrent networks to learn new tasks by running through examples. Lake and colleagues (2015) made the case with Omniglot that people learn concepts from one example, and that machines should too. Matching networks (2016), prototypical networks (2017) and MAML (2017) turned the idea into a research programme.

**In-context learning as meta-learning.** Brown and colleagues (2020) showed that GPT-3 could do new tasks from examples in the prompt, and described this as a form of meta-learning that happens inside a single forward pass, learned during pretraining ([[in-context]]). Researchers debate how far this is true. Garg and colleagues (2022) trained transformers from scratch to learn simple function families in context and found they matched classic algorithms such as least squares. Von Oswald and colleagues (2023) showed that, in constructed settings, a transformer's attention layers can carry out steps resembling gradient descent on the examples in the prompt. Whether large language models do something like this on real tasks is not settled.

**Where meta-learning stands.** Its direct use for few-shot classification has been eclipsed by large pretrained models, which are good few-shot learners without any explicit meta-training ([[foundation-models]]). It remains active in robotics, in learning optimisers and in reinforcement learning, where adapting fast to a new environment matters.

**Open questions.**

- How far in-context learning in large models is meta-learning that emerged by itself during pretraining, and how far it is just pattern matching ([[emergence]]).
- How to build task distributions rich enough that learned adaptation transfers to truly new problems.
- How to make meta-learning stable and cheap at the scale of modern models.
- Whether a model can meta-learn how to keep learning safely after deployment, without forgetting ([[catastrophic-forgetting]]).

?? What did Brown and colleagues (2020) suggest about large language models and meta-learning?
- That they cannot learn from examples.
- *That learning new tasks from examples in the prompt can be seen as a kind of meta-learning acquired during pretraining.
- That meta-learning needs second derivatives.
- That Omniglot is solved.
>> The pretrained model adapts within a single pass, which resembles an inner loop learned by an outer one.

@@ curriculum-learning
say: Curriculum learning shows a model easy examples first and harder ones later, the way a teacher orders lessons, which can speed up and steady training.
mixup: A curriculum is about the order of the data, not the mix. A data mixture decides how much of each source the model sees; a curriculum decides what comes early and what comes late, usually easy before hard. Also, the evidence that it helps is mixed: it is a useful idea, not a guaranteed speed-up.
real: In 1993 Jeffrey Elman reported a small recurrent network trained to predict words in sentences with grammatical structure. When he gave it the full range of complex sentences from the start, it failed to learn. When he began with simple sentences, or limited its memory at first and let that grow, it succeeded. Later attempts to repeat this, by Rohde and Plaut (1999), found that starting small was not needed and could even hurt, so the result is an influential idea rather than a settled finding. Bengio, Louradour, Collobert and Weston (2009) later gave the idea its name in machine learning, showing gains on some toy and language tasks.

## 1
Nobody teaches a child to read by starting with a legal contract. They begin with the alphabet, then short words, then simple sentences, then stories, then novels. Each step is made possible by the one before. If you skipped to the contract on day one, the child would be lost, and might give up.

**Curriculum learning** applies the same idea to machines. Instead of showing a model all its training examples in random order, you start with the easy ones and bring in harder ones later. The model gets a foothold early, then builds on it.

The hope is that it learns faster, gets stuck less often, or ends up better. Sometimes that works well. Sometimes random order is just as good, which is why researchers are still working out when ordering really helps.

?? What does curriculum learning change about training?
- The size of the model.
- *The order in which examples are shown, usually easy before hard.
- The number of layers.
- Which computer is used.
>> The data is the same; what changes is when the model sees each part of it.

## 2
**Curriculum learning** is a training strategy that presents examples in a meaningful order, typically from easier to harder, instead of uniformly at random. It needs two things:

- A way to judge **difficulty**: how hard is each example, or each stage?
- A **schedule** (also called a pacing function): how quickly harder material is added.

**Where you meet it.** Training runs often change the data mix over time, ending on the cleanest or hardest material. Large language model training commonly finishes with a short stage on higher-quality data, with the learning rate falling towards zero. That is a simple, practical curriculum. Short-to-long schedules also appear: some training runs begin with short sequences and move to long ones, because short sequences are cheaper and steadier early on.

**Related ideas.**

- **Self-paced learning**: the model itself decides which examples are easy, by how well it currently does on them, rather than a human setting the order (Kumar, Packer and Koller, 2010).
- **Anti-curriculum**: hard first. Sometimes it works.
- **Data selection and weighting**: choosing which examples to use and how much to count each ([[data-mix]]).

**What it is not.** A curriculum is not the same as a **data mixture**, which says how much of each source the model sees. It is also not a way of adding new data. You can combine both: mixture proportions that change over the run form a curriculum of mixtures.

**How to think about it.** An expert thinks of the [[training-loop]] as walking downhill on a bumpy surface ([[gradient-descent]]). Easy examples give a smoother surface with a clearer direction, so early steps point the right way. Harder examples add detail once the model is already in a good region. In that picture, a curriculum acts a little like smoothing, then sharpening. The picture is useful but not a proof: for many tasks the surface is already friendly enough, and ordering adds nothing.

?? Which of these is a curriculum rather than a data mixture?
- Using 60% web text and 40% code throughout training.
- *Starting with short, simple examples and adding longer, harder ones as training goes on.
- Using a bigger model.
- Removing duplicates.
>> A curriculum sets the order over time; a mixture sets the proportions.

## 3
**A schedule by hand.** You have 1,000 training examples. Sort them by difficulty, for example by sentence length, shortest first. Let the model see only the easiest fraction at first, and let that fraction grow in a straight line until it covers everything at step $T$:

$$\text{fraction}(t) = 0.25 + 0.75 \times \frac{t}{T}$$

| Point in training | $t / T$ | Fraction available | Examples available |
|---|---|---|---|
| Start | 0 | 0.25 | 250 easiest |
| One third | 1/3 | 0.50 | 500 |
| Two thirds | 2/3 | 0.75 | 750 |
| End | 1 | 1.00 | all 1,000 |

At each step, sample a batch at random from the available examples. Early on, the model sees a narrow, easy slice. By the end it sees the full range.

**A difficulty score.** Four options for judging difficulty:

- **By hand**: sentence length, number of objects in an image, size of a number in arithmetic.
- **By a reference model**: examples where a model's loss is high are hard.
- **By the learner**: self-paced learning uses the current model's loss, so difficulty changes during training.
- **By a teacher model**: a stronger model scores each example.

**Checking whether it helped.** Run the same training with random order and with the curriculum, using the same seeds and settings, and compare final validation loss and the number of steps to reach a target loss. Because training is noisy, repeat with several random seeds before concluding anything. A gain of a few per cent in one run can be luck.

**A small example of why order can matter.** Training a network to add multi-digit numbers directly can stall. Practising one-digit sums first, then two-digit, gives the network a simpler pattern to copy and extend. The same trick is used when teaching models long arithmetic.

?? In the schedule above, how many examples are available when training is two thirds done?
- 250
- 500
- *750
- 1,000
>> 0.25 + 0.75 × (2/3) = 0.75, and 0.75 of 1,000 is 750.

## 4
**Pacing functions.** The schedule shapes the curriculum. Common choices:

| Pacing function | Shape | Notes |
|---|---|---|
| Linear | Steady growth | The simplest; the table above |
| Step | Jumps at set points | Easy to reason about |
| Exponential or root | Fast early, slow later (or the reverse) | Tunes how long to stay easy |
| Competence-based | Grows only as the model's measured skill rises | Adapts to the learner |

```python
import numpy as np
def curriculum_sampler(difficulty, total_steps, start=0.25, batch=32, rng=np.random.default_rng(0)):
    order = np.argsort(difficulty)                 # easiest first
    for t in range(total_steps):
        frac = start + (1 - start) * t / total_steps
        pool = order[: max(batch, int(frac * len(order)))]
        yield rng.choice(pool, size=batch, replace=False)
```

**Where curricula are used in practice.**

- **Language model pretraining**: a final "annealing" stage on higher-quality data, with decaying learning rate. Meta reported using this for the Llama 3 models. Warm-up and decay learning-rate schedules, such as warmup-stable-decay, are often paired with a change in data.
- **Sequence length warm-up**: start with shorter sequences, grow later. It can reduce instabilities in large training runs.
- **Reinforcement learning**: start with easy environments or goals, and raise the difficulty automatically as the agent improves. This is often needed when rewards are rare.
- **Reasoning training**: choose problems the model sometimes solves, not those it always or never solves, since those carry the most signal.
- **Synthetic data**: generate easy-to-hard problems on purpose ([[synthetic-data]]).

**Pitfalls.**

- **Bias**: if "easy" means short or common, a model can learn that and underperform on long or rare cases. Always include the full range by the end.
- **Overspending on easy data**: staying on easy material too long wastes compute.
- **Hard to measure difficulty**: a poor difficulty score gives a poor curriculum, sometimes worse than random.
- **Interaction with the mixture**: changing order and proportions at the same time makes it hard to see which helped ([[data-mix]]).

?? Why is a competence-based pacing function useful?
- It makes the data bigger.
- *It only adds harder examples as the model's measured skill rises, so the pace follows the learner.
- It removes the easy examples.
- It sets the learning rate to zero.
>> The schedule adapts to how well the model is doing, instead of following a fixed clock.

## 5
**Origins.** Elman (1993) argued, in "Learning and development in neural networks: the importance of starting small", that early limits can help a learner discover structure; Rohde and Plaut (1999) later contested this. Bengio and colleagues (2009) named curriculum learning and gave experiments on shape recognition and language modelling in which ordered training did better than random order. Kumar and colleagues (2010) proposed self-paced learning, where the learner chooses its own pace. Surveys of the area, such as Soviany and colleagues (2022), catalogue many methods across vision, language and reinforcement learning.

**Mixed evidence.** Some studies of language model pretraining found little or no benefit from ordering by difficulty, and larger models trained on enormous data may be less sensitive to order. Other work reports gains from shorter-sequence warm-up and from ending training on higher-quality data. A fair summary is that curricula often help in settings with sparse rewards or tiny data, and give modest or unclear gains when data is abundant and plain.

**Order and memory.** Data seen late may have more influence on what the model does at the end, which is a reason why a clean final stage is popular. It also means that forgetting early material is possible ([[catastrophic-forgetting]]), and that order can change what a model memorises ([[memorisation]]).

**Open questions.**

- What makes an example "hard" *for a particular model*? A human-judged difficulty need not match the model's.
- Can curricula be discovered automatically, rather than designed, and do they transfer between models?
- How much of the benefit of a well-chosen late-stage data mix is true curriculum, and how much is simply better data?
- Does the order of data interact with scale in predictable ways, such as in scaling laws ([[scaling]])?
- For reasoning and agents, how should difficulty be raised as the model improves, to keep learning signals strong?

?? What did Elman (1993) find when training a small network on grammatical sentences?
- Complex sentences first always worked best.
- *The network failed on the full range from the start but succeeded when it began with simple input or limited memory.
- Order had no effect.
- The network learned grammar from no data.
>> Starting small gave the learner a foothold that the full complexity denied it.
