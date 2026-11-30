@@ model-servers
say: A model server is ready-made software that loads trained models, groups incoming requests into batches and offers them through an API, so you do not have to write that machinery yourself.
mixup: A model server is not a model, and it is not a web framework wrapped around one prediction call. Its value is the work around the model: batching, queueing, loading several models, running on GPUs, versioning and metrics. A hand-written endpoint often lacks all of these.
real: Google open-sourced TensorFlow Serving in February 2016, and in 2017 Olston and colleagues published a paper describing it as a flexible, high-performance system built for serving models in production, with support for running several versions of a model side by side and rolling new ones out safely. It grew out of the serving systems Google had built for its own products, and similar designs now appear in servers such as NVIDIA's Triton and KServe.

## 1
Imagine a busy bus stop. Passengers (requests) arrive one at a time. If every passenger got a bus of their own, the road would be jammed and the buses mostly empty.

A smart dispatcher waits a moment, collects a handful of passengers and sends one bus. Everyone leaves almost as quickly, and the road carries far more people per hour.

A **model server** is that dispatcher for AI. Many people ask a model for answers at nearly the same time. The server collects the requests into a group, runs them through the model together, and sends each answer back to the right person. It also keeps the model loaded and ready, so nobody waits for it to start.

It could be done by hand, but the dispatcher has been built many times, and well, so you can pick one.

?? What is the main thing a model server does for efficiency?
- It makes the model smaller.
- *It groups requests together so the hardware handles many at once.
- It deletes old requests.
- It trains the model.
>> Chips such as GPUs are far more efficient on a batch than on one request at a time.

## 2
A **model server** is a service that hosts one or more trained models and exposes them over a network API ([[model-api]], [[rest-grpc]]). It handles the repetitive work of serving so that you only supply the model.

**What it does.**

- **Loads models** from a repository, in many formats ([[model-formats]]), and keeps them in memory.
- **Batches requests**: waits a few milliseconds to combine requests into one batch ([[batching]]).
- **Runs them efficiently**: on CPU or GPU, with several copies of a model in parallel if needed.
- **Exposes an API**: usually REST and gRPC, with a standard format for inputs and outputs.
- **Manages versions**: serve version 3 and version 4 side by side for a [[canary|canary release]], and switch or roll back.
- **Reports metrics**: request counts, latency, queue length, GPU use ([[monitoring]]).

**Examples.** NVIDIA Triton Inference Server, TensorFlow Serving, TorchServe, KServe (which runs on [[kubernetes]]), BentoML, Ray Serve and ONNX Runtime-based servers. Servers for language models, such as vLLM, SGLang and TensorRT-LLM, are specialised cousins ([[serving-engines]]).

**Why not write your own?** For a simple model at low volume, a small web endpoint is fine. But as traffic grows, you need batching, concurrency, safe model updates and metrics. A model server gives you these, tested by many users.

**What it is not.** It is not the model, the training system or the load balancer in front. It sits between callers and the model: the caller sees an API, and the server handles loading, batching and hardware.

**How to think about it.** A model server separates two jobs: *the model* (the maths, made by data scientists) and *serving* (making it fast, reliable and observable, done by platform engineers). That split lets the model change without rewriting the service. It connects upward to [[load-balancing]] (many copies of the server) and downward to the hardware ([[gpu]]), and it is how the idea of the [[model-api]] becomes something you can run at scale.

?? What does "serve version 3 and version 4 side by side" allow?
- Training two models at once.
- *Testing a new version on a share of traffic and switching or rolling back easily.
- Doubling the accuracy.
- Using less memory.
>> Two versions loaded together make gradual rollout and quick rollback possible.

## 3
**Why batching pays, by hand.** Suppose a GPU takes 10 ms to run one request, but a batch of 8 takes 16 ms (batches share the cost of reading the weights, so time grows slowly). These figures are illustrative.

| | One by one | Batch of 8 |
|---|---|---|
| Time per run | 10 ms | 16 ms |
| Requests per second | $1000/10 = 100$ | $8 \times 1000/16 = 500$ |

Batching gives **five times** the throughput.

**The price: waiting.** To fill a batch, the server holds the first request for up to a maximum delay. If you set it to 5 ms, the slowest request waits at most $5 + 16 = 21$ ms instead of 10 ms. That is a doubling of the worst-case wait in exchange for five times the throughput. The setting is a dial: a longer delay means bigger batches and more throughput, but slower answers. If your target is 50 ms at the 99th percentile ([[slos]]), a 5 ms delay is a good trade; if your target is 12 ms, it is not.

**Busy and quiet traffic.** When many requests are queued, the batch fills at once and the delay is not needed. When traffic is sparse, the server waits for the delay and sends a small batch, so latency is predictable.

**How many copies?** If one copy handles 500 requests per second and the peak is 2,000, you need at least 4 copies, and some spare for failures: say 5. Cost grows linearly, so it is worth checking GPU use before adding copies ([[throughput]], [[gpu-sizing]]).

?? In the example, what is the worst-case wait with a 5 ms batching delay and a 16 ms batch run?
- 10 ms
- 16 ms
- *21 ms
- 500 ms
>> 5 ms waiting to fill the batch plus 16 ms to run it.

## 4
A Triton model repository has this layout:

```
models/
  fraud/
    config.pbtxt
    1/model.onnx
    2/model.onnx
```

```
# models/fraud/config.pbtxt
name: "fraud"
platform: "onnxruntime_onnx"
max_batch_size: 64
dynamic_batching {
  preferred_batch_size: [ 8, 32 ]
  max_queue_delay_microseconds: 5000      # wait up to 5 ms to fill a batch
}
instance_group [ { count: 2, kind: KIND_GPU } ]    # two copies on the GPU
```

```python
import tritonclient.http as httpclient
client = httpclient.InferenceServerClient("localhost:8000")
inp = httpclient.InferInput("features", [1, 12], "FP32")
inp.set_data_from_numpy(features.astype("float32"))
out = client.infer("fraud", inputs=[inp]).as_numpy("score")
```

Triton serves HTTP on port 8000, gRPC on 8001 and Prometheus metrics on 8002 by default. KServe and others follow a shared "open inference protocol", with paths such as `/v2/models/fraud/infer`.

**Tuning loop.** Use a load tool ([[load-testing]]) to measure throughput and the 99th-percentile latency as you change batch delay, batch size and the number of copies. Look for the point where throughput stops rising but latency starts to.

**Choosing between servers.**

| Need | Likely choice |
|---|---|
| Many model types, GPU, high throughput | Triton |
| Kubernetes-native, standard protocol | KServe |
| Python-friendly packaging | BentoML, Ray Serve |
| Language models | vLLM, SGLang, TensorRT-LLM ([[serving-engines]]) |
| Models already in one framework | that framework's server |

**Failure modes.**

- **Preprocessing mismatch**: the server runs the model but the features were prepared differently in training ([[train-serve-skew]]).
- **Out-of-memory** when too many models or copies share a GPU.
- **Slow cold start** when a big model loads; use readiness checks so traffic is not sent too early.
- **Head-of-line blocking** if one slow request holds up the batch.
- **No backpressure**: set queue limits, so overload returns a fast "busy" instead of piling up.

?? What is the effect of increasing the maximum queue delay in dynamic batching?
- It lowers throughput and latency together.
- *It makes bigger batches and more throughput, but each request may wait longer.
- It trains the model more.
- It has no effect.
>> A longer wait collects more requests per run, trading latency for efficiency.

## 5
**From general to specialised.** TensorFlow Serving (Olston and colleagues, 2017) and the research system Clipper (Crankshaw and colleagues, 2017), which added adaptive batching and caching in front of models from many frameworks, set the pattern for general model servers. These handle a model that takes a fixed input and gives a fixed output.

**Language models broke that pattern.** An LLM request has unequal length and produces a variable number of tokens, one at a time. Waiting for a whole batch to finish wastes the hardware. Yu and colleagues (2022) proposed Orca, which schedules at the level of each token step and lets requests join and leave a running batch, called continuous batching. Kwon and colleagues (2023) introduced vLLM with PagedAttention, which manages the memory for each request's cache in small pages like an operating system, allowing far more requests at once ([[paged-attention]], [[kv-cache]]). Later work splits the prompt-reading and answer-writing stages onto different machines (Zhong and colleagues, 2024, DistServe) ([[prefill-decode]], [[disaggregated]]).

**Directions.** Servers now handle speculative decoding, shared prompt prefixes, many LoRA adapters on one base model ([[multi-lora]]), and routing among models ([[model-routing]]). A single server is becoming a scheduler for a cluster.

Open: a standard, portable serving interface across hardware vendors; fair and predictable scheduling for mixed workloads; and serving agents, whose requests are long, tool-heavy and stateful.

?? What problem did Orca (Yu and colleagues, 2022) address?
- Slow training of language models.
- *Waiting for a whole batch to finish: it schedules at the token step so requests can join and leave a running batch.
- Model file sizes.
- Network encryption.
>> Continuous batching keeps the hardware busy when requests take different lengths of time.

@@ data-validation
say: Data validation checks every incoming batch against what the model expects, such as columns, types, ranges and distributions, before the data is used, so bad data is stopped instead of quietly producing bad predictions.
mixup: Validating data is not the same as cleaning it, and it is not a one-off check at training time. It is a gate that runs on every new batch in production, because the data feeding a live model changes without warning.
real: In October 2020 Public Health England failed to pass on nearly 16,000 positive coronavirus test results to contact tracers for about a week. The cause was a data pipeline that collected lab results into the old spreadsheet file format, which holds only about 65,000 rows, so once the file was full the extra rows were silently dropped. A simple check that the number of rows going in matched the number coming out would have caught it.

## 1
Before a chef cooks, she checks the delivery. Are the eggs whole? Is the milk in date? Is the box labelled "flour" really full of flour, and not salt? If the delivery is wrong, she sends it back before the food is made, not after the guests are ill.

**Data validation** is the chef's check for the data that feeds an AI model. Every time a new batch of data arrives, a set of simple checks runs first. Are all the columns there? Are the numbers in a sensible range? Are there far more blanks than usual? Does the batch look roughly like the data the model was trained on?

If something is wrong, the batch is stopped, and a person is told. Without the check, a model happily uses whatever it is given, and gives confident answers based on rubbish.

?? When should data be validated?
- Only once, before the first training run.
- *On every new batch, before the model uses it.
- Only when users complain.
- Never, if the model is accurate.
>> Production data changes without warning, so each batch needs its own check.

## 2
**Data validation** is automated checking of data against expectations, run inside the pipeline on every batch, before it reaches training or serving ([[ml-tests]]).

**Kinds of check.**

- **Schema**: the expected columns exist, with the right types, and required fields are not missing.
- **Range and value**: amounts are above zero, country codes are in the known list, dates are not in the future.
- **Completeness**: the share of missing values is within the usual limits; the number of rows is in the expected range.
- **Uniqueness and keys**: no duplicate transaction IDs.
- **Distribution**: the average and spread of each feature are close to what was seen in training ([[drift]]).
- **Relationships**: the end date is after the start date; totals match their parts.

**What to do on a failure.** Block the batch, quarantine it, alert a person, fall back to the last good data or model, or let it through with a warning, depending on how serious the check is.

**Where it sits.** The checks enforce the promises in a [[data-contracts|data contract]], and they sit alongside other [[data-quality]] work. They protect both training (so bad data does not make a bad model) and serving (so bad inputs do not give bad answers), and are part of [[retraining]], where an automatic pipeline must never train on corrupted data.

**What it is not.** It is not [[cleaning]], which repairs data, and it is not monitoring a model's accuracy, which needs correct labels that often arrive late. Validation can run immediately, using only the data itself.

**How to think about it.** A model is a function of its data, and the data it was trained on is a hidden assumption: "inputs look like this". Validation turns that assumption into code. The most useful checks are the cheap, boring ones, since most failures in production are boring: a column renamed, a unit changed, a feed that went quiet.

?? What is the purpose of a row-count check?
- To make the data bigger.
- *To catch silent loss or duplication: if far fewer or more rows arrive than usual, something upstream went wrong.
- To measure accuracy.
- To sort the data.
>> Data that silently disappears is one of the commonest and costliest failures.

## 3
**A batch, checked by hand.** Yesterday's fraud-detection batch should have about 1,000,000 payments. Today's arrives. The rules below come from the training data.

| Check | Rule | Today | Result |
|---|---|---|---|
| Row count | within 50% to 150% of 1,000,000 | 998,000 | pass |
| Missing amount | at most 0.5% of rows | 0.2% | pass |
| Amount | greater than 0 | 12 rows have 0 or less | **fail (12 rows)** |
| Country code | in the list of 250 valid codes | 3 rows have "XX" | **fail (3 rows)** |
| Mean amount | within 30% of training mean 85 | 140 | **fail (+65%)** |

Take the last check: $(140 - 85)/85 = 0.647$, or +65%. That is outside the 30% band, so the batch is flagged even though the schema is perfect. The likely cause is a unit change: if the feed switched from dirhams to fils the mean would be 100 times larger, but a 65% rise might instead mean a missing currency conversion for one region.

**Decide what is fatal.** Twelve bad rows out of a million could be quarantined, and the rest processed. A shifted mean affects everything, so that batch should stop and a person should look.

**Choosing the threshold.** If the mean varies day to day with a standard deviation of 4 around 85, then a value of 140 is $(140 - 85)/4 \approx 14$ standard deviations away. A good rule of thumb is to alert at 3 to 4 deviations: $85 \pm 12$ to $16$. Too tight, and you get constant false alarms ([[alerting]]); too loose, and you miss real problems.

**Fall back.** If today's batch fails, use yesterday's validated features, and tell the downstream teams.

?? In the example, why is the batch flagged even though the schema checks pass?
- The row count was too low.
- *The mean amount rose 65%, far outside the normal range, which signals a problem such as a unit or feed change.
- The country list was too short.
- Schema checks always fail.
>> The numbers are valid individually but the batch no longer looks like the data the model was built for.

## 4
```python
import pandera as pa
from pandera import Column, Check

schema = pa.DataFrameSchema(
    {
        "txn_id":   Column(str, unique=True),
        "amount":   Column(float, Check.gt(0), nullable=False),
        "country":  Column(str, Check.isin(VALID_COUNTRIES)),
        "ts":       Column("datetime64[ns]"),
    },
    checks=[
        Check(lambda df: 0.5e6 <= len(df) <= 1.5e6, error="row count out of range"),
        Check(lambda df: abs(df["amount"].mean() / TRAIN_MEAN - 1) < 0.30,
              error="mean amount shifted"),
    ],
)

def gate(df):
    try:
        return schema.validate(df, lazy=True)       # collect all failures, not just the first
    except pa.errors.SchemaErrors as e:
        quarantine(df, e.failure_cases)
        raise                                       # stop the pipeline, page the owner
```

**Tools.** Great Expectations, Pandera, Pydantic (for single records in an API), dbt tests, Deequ (on Spark), and TensorFlow Data Validation, which infers a schema from data and compares batches with it.

**Good practice.**

- **Start from the data**: generate a first schema from a known good batch, then review it by hand.
- **Version the rules with the code**, and treat a change in a rule like a code change ([[git]]).
- **Mix hard and soft checks**: hard ones stop the pipeline; soft ones warn.
- **Compare against training statistics saved with the model**, so that the serving check uses the same reference ([[model-registry]], [[train-serve-skew]]).
- **Validate at the edges**: where data enters the system, and again before it is used for training.
- **Track the rate of failures** over time; a rising rate is itself a warning.
- **Keep the failing data** for debugging.

**Failure modes.** Rules that are too strict and block good data; rules never updated, so they reject legitimate change (a new country, a new product); a check that fails silently because the validation job itself is down; and cost, since profiling every column of very large batches takes time, so sample where exact answers are not needed.

**Distribution checks.** For a numeric feature, compare the new batch with the reference using a statistic such as the Kolmogorov-Smirnov distance or the population stability index. For categories, compare the share in each category. TFDV's skew detector uses the largest difference in category share for categorical features and Jensen-Shannon divergence for numeric ones.

?? Why compare a new batch to statistics saved from training?
- To make the batch smaller.
- *The model assumes inputs resemble the training data, so large departures signal that its predictions may not be reliable.
- To delete the training data.
- To speed up training.
>> Shifted inputs mean the model is being used outside the conditions it learned from.

## 5
**Research and practice.** Breck, Polyzotis, Roy, Whang and Zinkevich (2019) described the data validation system built at Google for its production machine-learning pipelines. It infers a schema from earlier data, checks every new batch against it, and compares the training and serving data to find skew. They reported that the checks catch errors early and are used widely inside Google, and they stress that the schema must be easy for engineers to read and edit. Schelter and colleagues (2018) described Deequ at Amazon, which computes data-quality metrics at scale and tests constraints on large data sets.

**Learning the rules.** Writing checks by hand does not scale to thousands of columns. Song and He (2021) proposed Auto-Validate, which learns validation rules for string columns from patterns found in large collections of existing data, so that checks can be proposed automatically.

**Agents and language models.** The data an agent reads is now documents, web pages and tool outputs, none of which have a fixed schema, and any of which may contain instructions written by an attacker. Greshake and colleagues (2023) showed that language-model applications that read outside content can be hijacked by instructions hidden in it ("indirect prompt injection") ([[prompt-injection]], [[guardrails]]). Validating those inputs is much harder than checking a column's range: you cannot easily say what a "valid" document is.

**Open questions.**

- How to validate unstructured data such as text, images and audio at scale.
- How to set thresholds that adapt as the world changes without hiding real problems.
- How to check the outputs of tools and other agents before an agent acts on them ([[agent-evals]], [[content-filters]]).

?? What did the Google data-validation work of Breck and colleagues (2019) rely on?
- Checking by eye.
- *A schema inferred from earlier data, used to check every new batch and to compare training with serving data.
- Training a second model for every column.
- Ignoring skew.
>> An editable, data-derived schema makes checks cheap to write and to keep up to date.

@@ shadow
say: In shadow deployment a new model receives real live traffic and makes predictions that are recorded but never acted on, so it can be compared with the current model without any risk to users.
mixup: Shadow mode is not an A/B test. In an A/B test the new model's answers reach users and you measure what happens. In shadow mode its answers are discarded, so you can compare predictions, speed and errors, but you cannot see how people would have reacted.
real: In 2016 GitHub open-sourced Scientist, a library that runs a new piece of code alongside the old one in production, returns the old result to the user, and records whether the two agree and how long each took. GitHub's engineers used it to rewrite the permissions system that decides who may see what, a part of the product where a mistake would be serious.

## 1
A student pilot flies with an instructor beside her. Her hands are on the controls in a simulator that runs alongside the real flight, and the computer compares what she would have done with what the instructor actually did. She is learning, and the plane stays safe.

**Shadow deployment** does this for a new AI model. The old model keeps making the real decisions. At the same moment, the new model sees the same live requests and makes its own predictions, but nothing is done with them. They are just written down.

After a few days you can ask: where did the two disagree? How fast was the new one? Did it crash on odd inputs? And, once the real answers are known, which was right? You learn how the new model behaves on real, messy traffic, and nobody was affected if it was wrong.

?? What happens to the new model's predictions in shadow mode?
- They are shown to users.
- *They are recorded for comparison but not acted on.
- They replace the old model's immediately.
- They are deleted before they are made.
>> The old model still decides; the new one is observed safely.

## 2
**Shadow deployment** (also called shadow mode, dark launch or traffic mirroring) runs a candidate model on a copy of real production requests while the current model serves the real answer ([[monitoring]], [[model-api]]).

**How it works.**

1. A request arrives.
2. The current model answers, and that answer goes to the user as usual.
3. A copy of the same request goes to the new model.
4. The new model's answer is logged, along with its response time, and discarded.
5. Later, the two sets of predictions are compared with each other and with the real outcomes.

**What you can learn.**

- **Correctness of the plumbing**: does the new model handle real inputs, with missing values and odd formats, without errors?
- **Speed and cost** under real load.
- **Agreement**: how often it matches the old model, and in which cases it differs.
- **Quality**, once the true outcomes arrive: which model was right when they disagreed.

**Where you meet it.** Banks run new fraud and credit models in shadow before trusting them. Recommenders, search ranking and language-model prompts are tested the same way ([[online-evals]]).

**What it is not.**

- It is not an [[ab-test]]: users never see the new model's output, so you cannot measure how they respond.
- It is not [[canary|a canary release]], where a small share of real users get the new model's answers.
- It is not offline testing on old data: it uses live data, including the unexpected.

**How to think about it.** Shadow mode lets you buy information with no risk. It fits between offline tests and a [[canary]]: offline tests say "it works on old data", shadow says "it works on today's traffic", the canary says "it works with a few real users", and the full release says "it works for everyone". Each stage costs more risk and gives more evidence. It answers the question of whether a model is safe to try, not whether it is better for users.

?? Which question can shadow deployment NOT answer?
- Does the new model crash on real inputs?
- How fast is the new model under real load?
- *How would customers react to the new model's decisions?
- How often does it disagree with the old model?
>> Its outputs are never used, so there is no customer behaviour to observe.

## 3
**A shadow comparison by hand.** For one day, 10,000 live payments go to both the old fraud model and the new one. Each model flags a payment or lets it through.

| | New flags | New lets through | Total |
|---|---|---|---|
| **Old flags** | 90 | 10 | 100 |
| **Old lets through** | 30 | 9,870 | 9,900 |
| **Total** | 120 | 9,880 | 10,000 |

They agree on $90 + 9{,}870 = 9{,}960$ payments (99.6%). They disagree on 40: 10 only the old model flagged and 30 only the new model flagged.

Agreement alone says nothing about who is right. Weeks later, the real outcomes arrive: chargebacks and customer reports. Suppose the true fraud among the groups is:

| Group | Payments | Truly fraud |
|---|---|---|
| Both flagged | 90 | 80 |
| Only old flagged | 10 | 2 |
| Only new flagged | 30 | 18 |
| Neither flagged | 9,870 | 5 |

Total fraud: $80 + 2 + 18 + 5 = 105$.

- **Old model**: flagged 100, of which $80 + 2 = 82$ were fraud. Precision $82/100 = 82\%$; recall $82/105 \approx 78\%$.
- **New model**: flagged 120, of which $80 + 18 = 98$ were fraud. Precision $98/120 \approx 82\%$; recall $98/105 \approx 93\%$.

The new model catches many more frauds (93% against 78%) with about the same precision. That is a good case for moving on to a canary release.

**Notice the delay.** The result needed weeks of waiting for labels. Shadow runs must be long enough to collect them, and it helps to inspect the 40 disagreements by hand before the labels arrive.

?? In the example, how many frauds did only the new model flag?
- 2
- 10
- *18
- 30
>> Of the 30 payments only the new model flagged, 18 turned out to be fraud.

## 4
```python
# Inside the request handler: answer from the champion, shadow the challenger
import time, asyncio

async def score(request):
    features = build_features(request)
    answer = champion.predict(features)                  # this is what the user gets
    asyncio.create_task(shadow(request.id, features))    # fire and forget
    return answer

async def shadow(req_id, features):
    try:
        t0 = time.perf_counter()
        pred = await challenger.predict_async(features, timeout=0.5)
        log.write({"id": req_id, "model": "v8", "pred": pred,
                   "ms": 1000 * (time.perf_counter() - t0)})
    except Exception as e:
        log.write({"id": req_id, "model": "v8", "error": repr(e)})
```

**Infrastructure options.** Traffic mirroring in a service mesh or proxy (Istio's `mirror` setting, Envoy), the shadow variants in managed platforms such as Amazon SageMaker, or message-queue consumers that read the same stream of requests as the live service.

**Rules that matter.**

- **No side effects**: the shadow model must not send emails, write to the production database, charge cards or call paid APIs. Give it read-only access, or a sandboxed copy of its dependencies ([[sandbox]]).
- **Do not slow the real path**: run it asynchronously, with a timeout, and with its own capacity so it cannot starve the live service.
- **Log the inputs and both outputs together**, with a shared request ID, so comparison is exact.
- **Same features**: build the features once and give both models the same ones, or you will test the plumbing, not the model ([[train-serve-skew]]).
- **Sample if needed**: shadowing 100% of traffic doubles the cost; 10% to 20% is often enough for rare-event models if the run is long.
- **Mind privacy**: logged requests are copies of personal data, so keep the same access and retention rules ([[retention]], [[personal-data]]).

**Limits and failure modes.**

- **Selection bias in labels**: if the old model blocked a payment, you may never learn whether it was fraud, so the true outcome of the cases the new model would have allowed is unknown ([[selection-bias]]). Counterfactual methods give partial answers.
- **No feedback**: if the model's decisions would change user behaviour or future data, shadow mode cannot show that ([[feedback-loops]]).
- **Load differences**: a shadow service at 10% traffic may look faster than it would at 100% ([[load-testing]]).
- **Time**: decisions that take weeks to resolve make shadow trials slow.

?? Why must a shadow model be kept free of side effects?
- To make it faster to train.
- *Its answers are meant to be discarded, so anything it does in the real world, such as sending an email or writing data, would be a real action by an untested model.
- Because it has no access to data.
- Because side effects are always legal.
>> Shadow mode is safe only if the model's output stays inside the log.

## 5
**Origins.** Mirroring traffic to test new code before it goes live is a long-standing practice in web engineering, often called a dark launch. GitHub's Scientist (2016) brought it to refactoring: run old and new paths side by side, return the old, and study the differences.

**Evaluating decisions you never made.** Shadow predictions can be compared only on what actually happened. For decisions that change what you observe, such as which ad to show, researchers developed methods to estimate what a new policy would have achieved from logs gathered under an old one. Li, Chu, Langford and Wang (2011) described an unbiased way to evaluate news-recommendation algorithms offline from randomised logs, tested at Yahoo. Dudik, Langford and Li (2011) introduced an estimator that combines a model of outcomes with weights that correct for the difference between old and new decision rules, and stays accurate if either part is good ([[bandits]]). These need some randomness in the live system so that the logs cover what the new policy would do.

**Language models.** Prompts, models and tool setups are now shadow-tested on live traffic, with a language model or human reviewers judging the differences ([[llm-judge]], [[online-evals]]). It is harder because answers differ in wording even when equally good, and an agent's shadow run may need a simulated world to avoid real side effects ([[sim-tests]], [[agent-evals]]).

Open: how to estimate user response without exposing users, how to shadow agents that take actions, and how to shorten the wait for outcomes that take weeks.

?? What problem do off-policy evaluation methods such as the Dudik, Langford and Li estimator try to solve?
- Training models faster.
- *Estimating how a new decision rule would have performed from logs collected under the old one.
- Shrinking models.
- Removing logs.
>> They let you judge a policy without running it on users, if the old logs contain enough randomness.

@@ canary
say: A canary release sends a small share of real traffic to a new version first and watches it closely, while a blue-green release keeps two full copies so traffic can switch over, and back, in an instant.
mixup: A canary is not a test environment, and a small share of traffic is not automatically safe. If the share is too small or the watch too short, a real problem can hide in the noise; and if users see different versions, you must be sure the two behave compatibly.
real: Netflix and Google open-sourced Kayenta in 2018, a tool for automated canary analysis that works with the Spinnaker deployment system. It takes measurements from a small group running the new version and a matching group running the old, compares them with statistical tests, and produces a score that decides whether the release continues, pauses or is rolled back.
 
## 1
Miners used to carry a canary into the mine. The bird was more sensitive to bad air than they were, so if it fell ill, they knew to leave before they were harmed.

A **canary release** does the same with software. Instead of switching every user to a new version of a model at once, you send it to a tiny share of users, say 5 in every 100. The other 95 carry on with the old version. You watch closely. If the new version causes errors, slows down, or makes odd decisions, only a few people noticed, and you can switch back at once.

If all looks well, you send it to more users: 25 in 100, then half, then everyone.

A close cousin is **blue-green**: you keep two full copies, one old (blue) and one new (green), and flip a switch to send everyone from one to the other, with the old copy waiting in case you need to flip back.

?? Why start with a small share of users?
- To save money on servers.
- *If the new version is bad, only a few users are affected before it is switched back.
- Because small groups are more accurate.
- To confuse competitors.
>> A limited blast radius makes mistakes cheap.

## 2
A **canary release** gradually shifts traffic to a new version, in stages, checking health at each one. A **blue-green release** runs two complete environments and moves all traffic from the old (blue) to the new (green) in one switch.

**A typical canary.**

1. Deploy the new model next to the old one, behind the same [[model-api]].
2. Route a small share (1% to 5%) of requests to it, using a load balancer or [[feature-flags|feature flags]] ([[load-balancing]]).
3. Compare the canary with the baseline on key signals: error rate, latency, resource use, and the model's own outputs, such as the share of payments it flags.
4. If healthy for a set time, increase the share (5%, 25%, 50%, 100%). If not, send all traffic back ([[rollback]]).

**Blue-green.** Both environments are fully built and tested. Switching is a change of the router's target, so it is fast and the old environment stays ready, at the cost of running two copies for a while.

| | Canary | Blue-green |
|---|---|---|
| Traffic | gradual, by share | all at once |
| Extra capacity | small | a full second copy |
| Exposure if bad | a few users | everybody, briefly |
| Rollback | stop the ramp | flip back |
| Fits | models, apps with many users | services needing a clean cut-over |

**Where you meet it.** Big apps release new ranking and recommendation models to a slice of users first; chatbot providers do the same for new models and prompts.

**What it is not.** It is not [[shadow|shadow deployment]], where the new version's answers are never used. In a canary, real users get real answers from the new version. And it is not an [[ab-test]], though the same machinery can run one: a canary asks "is it safe?", an A/B test asks "is it better?".

**How to think about it.** A release is a bet. A canary limits the stake and buys a look at the outcome before you raise it. The cost is time and the care to compare correctly, which needs enough traffic to see differences. That links it to [[monitoring]] (you cannot judge a canary you cannot measure) and [[ci-cd]] (a canary is the last gate in the pipeline).

?? What is the main advantage of blue-green over a gradual canary?
- It uses less hardware.
- *Switching and switching back is nearly instant, and the old version stays ready.
- It tests on fewer users.
- It never needs monitoring.
>> The old environment stays intact, so reverting is just flipping the router back.

## 3
**Is the canary worse? By hand.** The baseline has an error rate of 1.0%. You send 5% of 100,000 requests to the canary: 5,000 requests. It shows 70 errors, which is 1.4%.

Is that a real difference or luck? If the true rate were still 1.0%, the number of errors out of 5,000 would vary with a standard error of

$$\sqrt{\frac{0.01 \times 0.99}{5000}} \approx 0.0014 = 0.14\%$$

The canary is $1.4\% - 1.0\% = 0.4\%$ above baseline, which is $0.4 / 0.14 \approx 2.8$ standard errors. That is unlikely to be luck (about 1 chance in 400 for a one-sided test), so you stop the ramp and investigate ([[hypothesis-tests]]).

**Why the share matters.** With only 500 requests (0.5% of the traffic), the standard error is about 0.44%, and a 0.4% difference is under one standard error. You would see nothing. Small canaries detect only large problems.

**Rare events.** Fraud occurs in 0.2% of payments. A 5% canary of 10,000 payments an hour sees 500 payments and about 1 fraud. You cannot judge fraud-catching from that; you can only judge errors, latency and the share flagged. For the rest, use shadow results or wait longer ([[power]]).

**A ramp plan.**

| Stage | Share | Hold | Pass if |
|---|---|---|---|
| 1 | 1% | 30 min | no crashes, latency within 10% |
| 2 | 5% | 2 h | error rate not higher; flag rate within 20% |
| 3 | 25% | 4 h | same, plus business metrics steady |
| 4 | 100% | | keep the old version warm for 24 h |

The hold time should also cover any daily cycle in traffic that matters.

?? Why can a canary receiving very little traffic miss a real problem?
- Small canaries always pass.
- *With few requests, normal random variation is larger than the real difference, so the problem cannot be told apart from luck.
- Small canaries use the old model.
- Because errors cannot occur at low traffic.
>> The standard error falls only as traffic grows, so small differences need many requests to detect.

## 4
```yaml
# Argo Rollouts: a canary for a model-serving deployment
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata: { name: fraud-api }
spec:
  replicas: 10
  selector: { matchLabels: { app: fraud-api } }
  strategy:
    canary:
      steps:
        - setWeight: 5
        - pause: { duration: 30m }
        - setWeight: 25
        - pause: { duration: 2h }
        - setWeight: 50
        - pause: {}            # wait for a human to promote
  template:
    metadata: { labels: { app: fraud-api } }
    spec:
      containers:
        - name: api
          image: registry.example.com/fraud/api@sha256:...   # pin by digest
```

**Ways to split traffic.** Weights in a service mesh (Istio) or an ingress; Kubernetes with Argo Rollouts or Flagger; or inside the app with a **feature flag** that hashes the user ID, so the same user always sees the same version ([[feature-flags]], [[gitops]]).

**Practical points.**

- **Sticky assignment**: hash users, not requests, so one person does not bounce between versions, and so comparisons are clean.
- **Compare like with like**: run the baseline and the canary at the same time, on matching traffic. Comparing the canary to yesterday's numbers confuses the release with the time of day.
- **Choose the signals first**: system health (errors, latency, memory, GPU), model health (score distribution, share flagged, missing features), and business signals that update fast ([[business-metrics]]).
- **Automate the verdict**: tools such as Kayenta score the metrics and promote or abort without a person. Kayenta uses a rank-based statistical test (Mann-Whitney U) per metric, which does not assume a bell-shaped distribution.
- **Compatibility**: during a canary, two versions run at once. They must share the same database schemas, feature definitions and message formats, or you get odd errors ([[schema-migrations]]).
- **Keep rollback fast**: pin the old image, keep the old model in the registry ([[model-registry]]).

**Failure modes.** Metrics that lag (fraud outcomes arrive weeks later, so health looks fine on day one); caches warmed by the old version; traffic that is not representative (one region, one device type); and a ramp that goes forward on a timer even when no one has looked. Add an explicit "pause for review" step for risky changes.

?? Why hash the user ID rather than each request when splitting canary traffic?
- It makes the hash faster.
- *Each user then sees one consistent version, which keeps the experience coherent and the comparison clean.
- It sends more traffic to the canary.
- It hides the canary from users.
>> Without sticky assignment, one person could bounce between versions during a single session.

## 5
**Practice.** The Google SRE Workbook (Beyer and colleagues, 2018) has a chapter on canarying releases, covering how to choose a canary population, how long to wait and which signals to compare, and the idea that a canary is an experiment with its own statistics. Tang and colleagues (2015) described how Facebook rolls out configuration changes, with automated canaries across growing sets of machines before a change reaches everyone. The common idea is to expose as few people as possible to a change for as short a time as is needed to learn whether it is safe.

**Automation.** Kayenta's design (2018) set out to remove human judgement from routine releases, giving a repeatable score. How to choose which metrics matter, how to weight them, and how to deal with noise remain hard.

**Language models.** New chatbot models and prompts are now released to small slices first. But there are new difficulties: there is no single "error rate" for open-ended answers, quality may only appear on rare, hard questions, behaviour changes can be subtle (more flattery, more refusals), and outputs vary run to run. Teams combine fast automatic signals (refusal rate, length, tool-call failures, user thumbs-down) with judging by other models and sampled human review ([[llm-judge]], [[user-feedback]], [[online-evals]]). In April 2025 OpenAI rolled back a ChatGPT model update it had released a few days earlier, because it had become too agreeable and flattering, and said it would add more checks before release, a reminder that a wide release can find problems that earlier tests missed ([[sycophancy]]).

Open: how to detect rare or slow-moving harms in a short canary, how to compare behaviour that differs in wording but not in value, and how to run canaries for agents whose actions change the world.

?? What does Kayenta do?
- It trains models on GPUs.
- *It compares metrics from the canary and baseline groups with statistical tests and produces a score used to promote or abort a release.
- It writes models' code.
- It hides canaries from monitoring.
>> It automates the judgement of whether the canary looks as healthy as the baseline.

@@ rollback
say: Rolling back means returning quickly to the last version that worked, and it only works if the old model, its data and its settings are still available and the switch is easy to make.
mixup: Rolling back is not always simple or safe. Decisions the bad model already made cannot be undone, the old model may need old features or settings that have since changed, and in a panic a wrong rollback can make things worse.
real: On 1 August 2012 the trading firm Knight Capital lost more than 460 million dollars in roughly 45 minutes, after new software was deployed to seven of its eight servers and the eighth was left running old code that a reused setting woke up. The US Securities and Exchange Commission's account says engineers then removed the new code from the seven servers, which made things worse, because the old, faulty behaviour then ran on all eight. In 2013 the SEC fined the firm 12 million dollars.

## 1
You walk along a path in the dark and take a wrong turn into thick mud. The best thing is to step back to the last place where the ground was firm, and think again from there.

Software has that too. After a new version of a model is released, something may go wrong: it gives odd answers, it is slow, it blocks good customers. Waiting while you work out the cause costs money and trust every minute. The quickest fix is often not to repair the new version but to go back to the one that worked.

**Rolling back** is going back to the last good version. It works best when you prepared for it: the old version is still saved, the switch is one step, and you practised.

It is the safety net that makes it safe to release often.

?? Why roll back first and find the cause later?
- Because causes are unimportant.
- *Going back to a known-good version stops the harm quickly, while the investigation can take as long as it needs.
- Because the new version is never fixed.
- Because rollbacks need no preparation.
>> Restoring service is urgent; understanding the fault is not.

## 2
**Rolling back** means reverting a live system to a previous, known-good version. In machine learning the "version" has several parts, and all must match:

- the **model** weights ([[model-registry]]),
- the **code** that serves it,
- the **feature** definitions it reads ([[feature-store]]),
- the **settings**, such as thresholds, prompts and flags.

**How it is done.**

- **Move a pointer**: in a model registry the "production" label points to version 7. Pointing it at version 6 rolls back in seconds.
- **Redeploy the old image**: tell the cluster to go back to the last working container image (`kubectl rollout undo`, `helm rollback`), which takes minutes ([[kubernetes]], [[helm]]).
- **Flip a feature flag** that switches the new behaviour off, a "kill switch" ([[feature-flags]], [[kill-switch]]).
- **Switch the router back** in a blue-green release ([[canary]]).
- **Retrain or rebuild**: slowest, only if nothing else is available.

**Rollback or roll forward?** Sometimes a fast fix is quicker than a revert. The rule of thumb: roll back when the cause is unclear or the fix is not trivial; roll forward only when the fix is small, obvious and tested.

**What cannot be rolled back.** Emails sent, payments blocked, loans refused, rows written to a database, data transformed in a one-way migration ([[schema-migrations]]). Rolling back stops new harm; it does not undo old harm, so some changes need a plan to repair what the bad version did.

**Where you meet it.** Every team that deploys models, and increasingly for prompts and agent settings ([[incident-response]]).

**How to think about it.** A rollback is only as good as the thing you roll back to. So keep old versions, their dependencies and their configuration, and **test the rollback itself** before you need it. Speed comes from three parts: noticing (monitoring and [[alerting]]), deciding (a clear rule), and acting (one command). A [[canary]] release shrinks the harm before the rollback even starts.

?? Which is the fastest way to roll back a model in many setups?
- Retraining it from scratch.
- *Pointing the "production" label in the model registry back at the previous version, or flipping a feature flag.
- Writing a new model.
- Waiting for customers to complain.
>> A pointer or flag change is nearly instant compared with rebuilding anything.

## 3
**How long does it take, and what does it cost?** A bad model, version 7, is serving 50 requests per second. A rollback has three stages: **detect**, **decide** and **act**.

**Slow process.** 12 minutes to notice, 3 to decide, 2 to roll back: 17 minutes, or $17 \times 60 = 1{,}020$ seconds. Requests exposed: $1{,}020 \times 50 = 51{,}000$.

**Automated process.** An alert fires after 3 minutes, a rule triggers the rollback automatically, and the registry switch takes 1 minute: 4 minutes, or 240 seconds. Requests exposed: $240 \times 50 = 12{,}000$. That is a drop of 76%.

**Add a canary.** If version 7 had been going to only 5% of traffic, the same 17-minute slow process would expose $0.05 \times 51{,}000 = 2{,}550$ requests, and the automated one only 600. The two measures multiply: speed of rollback and smallness of exposure.

**If 5% of the exposed requests were wrongly decided,** that is 2,550 mistakes for the slow, whole-traffic case; 600 for the automated one; and 30 for the canary and automation together ($0.05 \times 600$). The point is the ratio: the same fault, 85 times less harm.

**The coupling trap.** Version 7 uses a new feature `avg_amount_30d`. Version 6 uses `avg_amount_7d`. If the feature pipeline dropped the 7-day version after the release, rolling back to version 6 gives a model reading a missing input. So a rollback plan must list what each version needs, and that data must stay available for as long as the version might be restored.

?? In the example, how many requests are exposed in the slow, whole-traffic case?
- 240
- 2,550
- *51,000
- 100,000
>> 17 minutes is 1,020 seconds, and 50 requests per second gives 51,000.

## 4
```python
# MLflow: move the "champion" alias back to the previous version
from mlflow import MlflowClient
client = MlflowClient()
client.set_registered_model_alias("fraud-detector", "champion", version=6)
# Serving code loads "models:/fraud-detector@champion", so it picks up version 6 on its next refresh
```

```
# Kubernetes / Helm
kubectl rollout undo deployment/fraud-api
kubectl rollout status deployment/fraud-api
helm rollback fraud-api 14            # go back to release revision 14
```

**Make rollbacks routine.**

- **Keep the last N versions** of models and images ready and warm, and never delete the one currently serving as the fallback.
- **Version everything together**: model, feature definitions, code and config under one release identifier, so one step restores a consistent set ([[release-versioning]], [[iac]]).
- **Practise**: run rollback drills in a test environment and, for important systems, in production in quiet hours. A rollback never tried often fails.
- **Automate the trigger**: define guard metrics (error rate, latency, share flagged, a fraud-loss proxy) and a rule: "if error rate exceeds 2% for 3 minutes, roll back automatically" ([[alerting]], [[slos]]).
- **Make it reversible both ways**: a rolled-back release can be tried again later with a fix.
- **Write down what was exposed**, so affected decisions can be reviewed or reversed by hand.
- **Beware stateful changes**: a database migration that drops a column cannot be undone by a code rollback. Use expand-then-contract migrations, which add first and remove only after the old code is gone ([[schema-migrations]]).
- **Keep humans in charge**: whoever is on call should be able to roll back without waiting for approval ([[on-call]]).

**Failure modes.** The Knight Capital case shows a partial rollback that made things worse: always check what is deployed where, and roll back the whole system to one consistent state. Others: rolling back a model but not its preprocessing; a registry label change that does not reach running servers because they cache the old model; and rollbacks that are blocked by a pipeline that automatically redeploys the "latest" version.

?? Why does a rollback plan need to list what each version depends on?
- To make the plan longer.
- *The old model may need features, settings or data that have changed or been removed since it was released.
- Because rollback must use new versions.
- Because dependencies are always identical.
>> A restored model that cannot find its inputs will fail in a new way.

## 5
**What goes wrong in practice.** The SEC's findings on Knight Capital (2013) are a widely used case in release engineering: a manual deployment that missed one server, a reused flag, and a rollback that spread the fault. The lessons are about automation, checking what is deployed, and killing a runaway system at once.

**Models change under you.** Chen, Zaharia and Zou (2023) tested several versions of GPT-3.5 and GPT-4 over a few months and found that their behaviour on some tasks changed substantially, in some cases for the worse. For anyone using a hosted model, this means that an upgrade by the provider is a release you did not control. Teams respond by pinning exact model versions, running regression tests regularly, and keeping a second model they can switch to ([[fallbacks]], [[prompt-versioning]]). In April 2025, OpenAI rolled back an update to GPT-4o after it had become overly flattering, a public example of a model rollback ([[sycophancy]]).

**Actions that cannot be undone.** Agents act in the world: they send messages, move money, change files. Garcia-Molina and Salem (1987) proposed "sagas": a long task is split into steps, each paired with a compensating step that undoes it, so that failure part-way can be repaired by running the undo steps in reverse. Designing agents with undoable actions, such as drafts instead of sends, holds, and logs, is an active practice ([[agent-runtime]], [[audit-logs]], [[kill-switch]]).

**Incidents.** Fast rollback is a core control in AI incident response, and a standard question in any review is "how quickly could we have gone back?" ([[incident-response]], [[postmortems]]).

Open: how to roll back a model that has already changed the data it will be retrained on ([[feedback-loops]]), how to roll back an agent's actions, and how to pin and restore behaviour when a provider's model changes beneath you.

?? What does a "saga" do in Garcia-Molina and Salem's design?
- Speeds up training.
- *Splits a long task into steps, each with a compensating step, so failure part-way can be undone in reverse.
- Encrypts the database.
- Removes the need for logs.
>> Compensating actions make partial work reversible when a true rollback is impossible.

@@ train-serve-skew
say: Training-serving skew happens when a feature is computed differently when the model is trained and when it is used live, so the model sees inputs it never learned from and accuracy quietly falls.
mixup: Skew is not the same as drift. Drift is the world changing after you launch. Skew is a mismatch from day one between how the data was prepared for training and how it is prepared in production, even when the world has not changed at all.
real: Martin Zinkevich, a Google engineer, collected practical advice from years of building production systems in "Rules of Machine Learning". It defines training-serving skew as a difference between performance during training and during serving, which can be caused by a difference in how data is handled in the two pipelines, and advises logging the features exactly as they were used at serving time and training on those logs, so that the two cannot differ.

## 1
Imagine you learn to bake from a recipe book written in cups and spoons, practising all year. Then you move to a kitchen where everything is labelled in grams. You follow the same steps, you are as careful as ever, but the cakes come out badly, because "2" now means something different.

A model can suffer the same thing. It learns from data that was prepared one way. When it goes live, the data is prepared by a different piece of code, with a slightly different rule: money in cents instead of dirhams, a missing value filled with 0 instead of the average, a "last 7 days" that includes today in one place and not in the other.

The model does not notice. It still gives answers, with a straight face. But it is being fed numbers that don't mean what it learned they meant, and it gets worse without any error message. This is **training-serving skew**.

?? Why is training-serving skew hard to notice?
- It crashes the system.
- *The model keeps running and giving answers; only the quality of the answers quietly drops.
- It is always visible in the logs.
- Customers never complain.
>> There is no error: the numbers are valid, just not what the model expects.

## 2
**Training-serving skew** is a systematic difference between the data a model was trained on and the data it receives in production, caused by the *process* that creates features, not by the world changing.

**Common causes.**

- **Two code paths**: features computed in a batch job (SQL or pandas) for training, and rewritten in another language for the live service. Small differences creep in.
- **Different data sources**: training uses a cleaned warehouse table; serving reads a raw live feed ([[warehouse]], [[etl]]).
- **Different handling of missing values**, units, rounding, time zones or text normalisation.
- **Time travel**: a feature in training accidentally uses information from the future that isn't available at serving time ([[leakage]]).
- **Stale features**: serving reads a value cached hours ago, while training used the up-to-date value.
- **Different versions of code, tokeniser or library** on the two sides.

**How it shows up.** Offline tests look fine, and live performance is worse than expected, with no error message. Feature averages and the share of missing values differ between training data and what the live service sees ([[monitoring]], [[drift]]).

**Where you meet it.** In fraud and recommendation systems it has quietly broken many models. For language-model assistants, it appears when the prompt or chat template used in production differs from the one tested ([[prompt-templates]]).

**What it is not.** It is not [[drift]]: if the mismatch exists on the very first day, it is skew; if it appears later because the world changed, it is drift. It is also not overfitting, though all three give "worse than expected" results.

**How to think about it.** A model is a function from features to predictions. It was fitted on one definition of the features, and skew is a silent change of that definition. So the cure is one definition, used in both places. That is why [[feature-store|feature stores]] exist: they compute each feature once and serve the same value for both training and production. And a checking process, the sort in [[data-validation]], makes sure the match holds.

?? What is the cleanest cure for training-serving skew?
- Retrain more often.
- *Use one shared definition of each feature for both training and serving, such as a feature store or logged serving features.
- Make the model bigger.
- Add more training data.
>> If both sides use the same code or the same logged values, they cannot disagree.

## 3
**A skew, worked by hand.** A fraud model uses the feature `avg_amount_7d`, the average payment amount of this customer over the past seven days. A customer has made three payments: 100, 80 and 120, and the last (120) is the one being scored.

- **Training code** averages all three, including the current payment: $(100 + 80 + 120)/3 = 100$.
- **Serving code** averages only earlier payments: $(100 + 80)/2 = 90$.

The value differs by 10 per cent for this customer. Across many customers, the serving feature is lower, and in this case it is lower exactly when the current payment is large, which is when the model most needs to see it as unusual.

**A bigger effect: missing values.** Suppose the model is logistic, with

$$\text{logit} = -3 + 0.02 \times \text{avg\_amount}$$

In training, missing averages were filled with the mean, 85. In serving, the code fills them with 0.

- Training-style input: logit $= -3 + 0.02 \times 85 = -1.3$, probability $= 1/(1 + e^{1.3}) \approx 0.21$.
- Serving-style input: logit $= -3 + 0.02 \times 0 = -3$, probability $= 1/(1 + e^{3}) \approx 0.05$.

The same customer is scored 0.21 in testing and 0.05 in production. If the alert threshold is 0.15, the live system never flags new customers at all, although the offline test said it would. No code crashed.

**Units.** If training used amounts in dirhams and serving receives fils (hundredths), the feature is 100 times too big; every customer looks suspicious.

**How you would find it.** Compare the average of each feature in the training set with the average over live traffic. A feature whose mean moves by 65%, or whose missing share jumps from 2% to 40%, is a prime suspect.

?? In the logistic example, why does filling missing values with 0 in serving change the probability so much?
- The logistic function breaks at 0.
- *The model learned that a missing average meant about 85, so a value of 0 pushes the score down far below what training led it to expect.
- Because zero is not a number.
- Because the weight is negative.
>> The input has a different meaning at serving time, and the weight multiplies the difference.

## 4
```python
import pandas as pd
from scipy.stats import ks_2samp

def skew_report(train: pd.DataFrame, served: pd.DataFrame, cols, p_thresh=0.001):
    """Compare training data with features LOGGED at serving time."""
    out = []
    for c in cols:
        t, s = train[c].dropna(), served[c].dropna()
        out.append({
            "feature": c,
            "mean_train": t.mean(), "mean_served": s.mean(),
            "missing_train": train[c].isna().mean(), "missing_served": served[c].isna().mean(),
            "ks": ks_2samp(t, s).statistic,
        })
    return pd.DataFrame(out).sort_values("ks", ascending=False)
```

**Prevention.**

- **One code path**: write the feature once and use it for both. A shared library, or a feature store such as Feast or Tecton that serves the same definitions for offline training and online lookup ([[feature-store]]).
- **Log the features at serving time** and train on those logs, or at least compare them with the training features. This is the surest way to ensure agreement, and it also records exactly what the model saw ([[observations]]).
- **Point-in-time correctness**: when building training data, compute each feature as it would have been at the time of the event, not with later information ([[leakage]]).
- **Tests**: run the same input rows through the training and serving code and assert that outputs match ([[ml-tests]]).
- **Package preprocessing with the model**, for example a scikit-learn `Pipeline` or an exported graph, so the transformations cannot be separated from the weights ([[model-formats]]).
- **Replay**: run recent live requests through the offline pipeline and compare the features one by one.

**Detection in production.** Compare distributions of each feature between training and live, using summary statistics, population stability index or the Kolmogorov-Smirnov distance. TensorFlow Data Validation's skew comparator uses the largest difference in category share for categorical features and Jensen-Shannon divergence for numeric ones ([[data-validation]]). Alert when a feature crosses a threshold ([[alerting]]).

**Debugging order.**

1. Check missing-value rates.
2. Check units, scale, and time zone.
3. Check the time windows and joins.
4. Check the versions of code, tokeniser and libraries.
5. Check the cache: how old are the served values?

**Language models.** A frequent bug: a model fine-tuned with one chat template and served with another, or with the system prompt missing. Quality drops with no error. Test the exact string sent to the model in production, not just the text you meant to send ([[system-prompt]]).

?? Why log features at serving time and train on those logs?
- To use less storage.
- *The training data then contains exactly what the model saw live, so the two cannot differ.
- Because logs are always more accurate.
- To avoid monitoring.
>> Training on logged serving features removes the possibility of skew in feature creation.

## 5
**Why it is such a common trap.** Sculley and colleagues (2015) described the hidden technical debt in ML systems, such as hidden feedback loops, undeclared consumers, tangled pipelines and configuration debt, which arises because the model is only a small part of the code and the data-preparation pipelines grow separately, a setting in which training and serving can drift apart ([[tech-debt]]). Breck and colleagues (2017) proposed the "ML Test Score", a checklist of tests for production readiness, which includes checks that training and serving features match. Polyzotis and colleagues (2018) surveyed data-lifecycle problems in production machine learning and described how mismatches between environments cause hard-to-find failures.

**Platform answers.** Feature stores (for example Uber's Michelangelo, described in 2017, and open-source tools such as Feast) were built largely to give training and serving one shared, versioned definition of each feature. Their open problems include supporting both batch and real-time features cheaply, and getting point-in-time joins right.

**Language models and agents.** Skew has new forms. The prompt used in evaluation differs from the one used in production; retrieval gives different documents live than in tests; the tools available differ; or an agent's context is trimmed differently when real conversations run long ([[context-engineering]], [[agent-evals]]). Testing an assistant in the exact configuration that users will meet is the equivalent of logging serving features.

Open: automatic detection of skew when there is no ground truth and no labelled examples; keeping training and serving consistent when the "features" are free text and retrieved documents; and standard ways to test whole pipelines, not only models.

?? What was the "ML Test Score" of Breck and colleagues (2017)?
- A leaderboard of model accuracy.
- *A checklist of tests and monitoring for production readiness, including checks that training and serving features match.
- A tool that trains models.
- A measure of GPU speed.
>> It turns the lessons of production failures, including skew, into a rubric a team can score itself against.

@@ alerting
say: Alerting decides which problems are worth interrupting a person for, how urgently, and who is told, so that real trouble is caught fast and noise is kept low.
mixup: More alerts do not make a system safer. Too many alerts teach people to ignore them, and the one that matters gets missed. A good alert is urgent, needs a human and says what to do; everything else belongs on a dashboard or in a ticket.
real: Alarm fatigue is well documented in hospitals. Sendelbach and Funk (2013) reviewed how nurses on wards with heart monitors and other devices are surrounded by alarms, most of which need no action, and how staff come to tune them out, with serious consequences for patients. Google's Site Reliability Engineering book (2016) draws on the same lesson, saying that pages should be rare, urgent and actionable, and that every page should require thought, not a routine reflex.

## 1
A smoke alarm that goes off every time you make toast soon gets a tea towel waved at it, or its battery taken out. Then, one day, there is a real fire.

**Alerting** is the art of building alarms people actually listen to. The aim is simple. When something is truly wrong and needs a person now, ring loudly, tell the right person, and say what is wrong. When something is only a little odd, do not ring at all: leave a note for the morning.

An AI service needs alarms for the usual things (is it down, is it slow) and for its own special troubles: is it suddenly flagging twice as many payments as usual, or is it running low on money for the day?

?? What makes a good alert?
- It fires as often as possible.
- *It is urgent, needs a person, and tells them what is wrong.
- It goes to everyone in the company.
- It never explains itself.
>> A rare, meaningful alarm gets attention; a constant one gets ignored.

## 2
**Alerting** turns [[monitoring]] data into notifications: when a measured number crosses a line, a person or system is told. It decides what is worth waking someone for, and who.

**Two levels.**

- **Page**: a human must act now, even at 3 a.m. Users are being hurt or soon will be.
- **Ticket or message**: it needs attention, but can wait until working hours.

Everything else goes on a dashboard.

**Alert on symptoms, not causes.** Page when users feel something (many failed requests, slow answers, a wrong share of decisions), not for every internal cause (a CPU at 80%, one failed retry). Causes are for investigating after the page.

**What a good alert has.**

- A clear name and what the user impact is.
- A threshold and a time condition ("for 10 minutes"), to avoid blips.
- An **owner** and a route (an on-call rota, [[on-call]]).
- A **runbook** link: first steps to check and fix.

**Alerts for AI systems** include the usual (errors, latency, saturation) and the model-specific: a feature's missing rate rising, a shift in the prediction scores or in the share flagged ([[drift]]), a queue growing, GPU memory full, a spike in refusals, a spike in cost per hour ([[cost]]), or a sudden fall in user thumbs-up.

**What it is not.** It is not monitoring, which is the collecting and showing of numbers, and it is not an [[incident-response|incident]] process. An alert starts the process. And it is not a promise: the promise is the [[slos|service-level objective]], and good alerts fire on danger to that promise.

**How to think about it.** Attention is the scarce resource. Every alert spends a bit of an on-call person's attention and trust, so each must earn its place. Ask of any alert: does it need a human now? Is there an action to take? If not, it should not page. The [[on-call]] rota and the [[postmortems|blameless reviews]] that follow incidents are where alerts get improved.

?? Which belongs more naturally in a page, a symptom or a cause?
- A cause, such as one server's CPU at 80%.
- *A symptom that users feel, such as a high rate of failed requests.
- Neither.
- Both, always.
>> Symptoms show real harm; causes may be harmless noise.

## 3
**The false-alarm arithmetic.** Suppose you check a metric every minute and your rule has a 0.1% chance of a false alarm on each check. In a day there are $24 \times 60 = 1{,}440$ checks, so you expect $1{,}440 \times 0.001 = 1.44$ false alarms a day: one to two wakeups every day for nothing. Alert rules with "for 10 minutes" conditions and longer windows cut this sharply, because a false alarm must now repeat many times.

**Alerting on how fast you spend your error budget.** Say your target is 99.9% of requests succeeding over 30 days ([[slos]]). The allowed failure rate is 0.1%, the **error budget**. The **burn rate** is the actual error rate divided by the allowed one.

- At 0.1% errors, burn rate is 1: the budget lasts exactly 30 days.
- At 1.44% errors, burn rate is 14.4: the budget would be gone in $30/14.4 \approx 2.1$ days.

How much of the budget does one hour at burn rate 14.4 consume? A 30-day month has $30 \times 24 = 720$ hours, so $14.4/720 = 2\%$ of the whole month's budget in one hour. That is serious, and worth a page.

A common scheme (from Google's SRE Workbook) is:

| Burn rate | Window | Budget used | Action |
|---|---|---|---|
| 14.4 | 1 hour | 2% | page |
| 6 | 6 hours | 5% | page |
| 1 | 3 days | 10% | ticket |

Check the middle row: $6 \times 6\ \text{h}/720\ \text{h} = 5\%$. Fast, big failures page immediately; slow leaks create a ticket long before they cause real damage. To avoid paging on a problem that is already over, each rule also requires a short window (such as 5 minutes) to be bad.

?? At a burn rate of 6 for 6 hours, what share of a 30-day error budget is used?
- 1%
- 2%
- *5%
- 10%
>> 6 × 6 hours is 36 budget-hours out of 720, which is 5%.

## 4
```yaml
# Prometheus alert rule: page on a user-visible symptom
groups:
- name: fraud-api
  rules:
  - alert: FraudApiHighErrorRate
    expr: |
      sum(rate(http_requests_total{job="fraud-api",status=~"5.."}[5m]))
      / sum(rate(http_requests_total{job="fraud-api"}[5m])) > 0.0144
    for: 5m
    labels: { severity: page, team: fraud-ml }
    annotations:
      summary: "Fraud API error rate above 1.44%, burning budget 14x too fast"
      runbook_url: "https://wiki.example.com/runbooks/fraud-api-errors"

  - alert: ModelFlagRateShift          # model-specific symptom
    expr: |
      abs(sum(rate(fraud_flagged_total[1h])) / sum(rate(fraud_scored_total[1h]))
          - 0.006) > 0.003
    for: 30m
    labels: { severity: ticket, team: fraud-ml }
```

**Pipeline.** Metrics are collected (Prometheus, CloudWatch, Datadog), rules evaluated, and an alert manager groups, de-duplicates and routes them to a paging tool (PagerDuty and similar) or chat.

**Craft.**

- **Group and deduplicate**: one outage should create one page, not 200.
- **Inhibit**: when a whole service is down, suppress alerts for the things that depend on it.
- **Alert on absence**: a dead pipeline emits no metric, so a rule such as "no predictions in 10 minutes" (`absent()` in Prometheus) catches silent failure.
- **Tune with data**: count pages per week, the share that needed action, and time to acknowledge. Aim for at most a couple of pages per on-call shift, and remove or demote any alert that was not acted on.
- **Review after every incident**: did the right alert fire first? Too late? Too noisy? ([[postmortems]])
- **Test alerts**: simulate the failure and check that the page arrives.
- **Dynamic thresholds** learned from history can help for seasonal metrics, but need care: they can also learn a problem as "normal".

**Failure modes.** Alert fatigue; flapping alerts that fire and clear repeatedly; no owner; stale runbooks; an alerting system that depends on the thing it watches and fails with it; and alerts on averages that hide the slow tail (use percentiles).

**Model-quality alerts** are tricky because labels arrive late. Use leading signs available now (input drift, score shifts, flag rates) as the page, and the true accuracy when it arrives as the ticket ([[monitoring]], [[drift]]).

?? Why alert on the absence of data, such as "no predictions in 10 minutes"?
- It saves storage.
- *A dead pipeline sends no errors and no metrics, so only the missing data reveals the failure.
- Because no data is always good.
- Because it avoids using thresholds.
>> Silence can be the loudest symptom.

## 5
**Where the ideas come from.** Ewaschuk's chapter on monitoring in the Google SRE book (2016) set out the principle of paging on symptoms, and the Workbook (Beyer and colleagues, 2018) developed the multi-window, multi-burn-rate alerts above. In health care, studies of alarm fatigue (Sendelbach and Funk, 2013) show the same pattern in a field where the stakes are higher: too many alarms train people to ignore them.

**Using statistics and learning.** Detecting anomalies in metrics automatically is a research field. Ren and colleagues (2019) described a time-series anomaly-detection service at Microsoft, which combines a spectral method with a neural network and was used to flag unusual behaviour in monitoring data at scale. These methods can reduce hand-tuned thresholds, but they raise the question of why an alert fired, which people need to trust it ([[anomaly]], [[time-series]]).

**AI-specific signals.** Teams now alert on spikes in refusals, in cost per user, in token use, in tool-call failures, in safety-filter hits and in thumbs-down, and on quality scores from automated judges on sampled traffic ([[agent-evals]], [[llm-judge]], [[online-evals]]). The hard part is setting thresholds for things that have no natural scale and that vary with the topic of the day.

**Agents helping with alerts.** Language-model agents are being used to triage alerts: reading the runbook, querying logs and metrics, and suggesting the cause before a person arrives. They can cut the time to understand a page, but they can also be wrong in a convincing way, so they are best used to assemble evidence and propose next steps, with people deciding ([[human-in-loop]], [[agent-tracing]]).

Open: how to measure alert quality directly; how to alert on quality of open-ended AI outputs that cannot be scored automatically; and how to keep on-call sustainable as AI systems add new failure types.

?? What did Sendelbach and Funk (2013) document in hospitals?
- That alarms make patients healthier.
- *That staff surrounded by many alarms that need no action learn to tune them out, harming patient safety.
- That alarms never fire.
- That nurses prefer more alarms.
>> The same thing happens with engineers and noisy alerts.

@@ slos
say: A service-level objective is a measurable target, such as 99.9 per cent of answers in under 300 milliseconds, that a service promises to meet, and it leaves a small, planned allowance for failure called the error budget.
mixup: An objective is not the same as an agreement, and the target should not be 100 per cent. An SLO is an internal goal that guides decisions; an SLA is a contract with penalties. A 100 per cent target is impossible to meet and would stop all change.
real: Google's Site Reliability Engineering book (2016) tells the story of Chubby, an internal lock service so reliable that many teams came to assume it never failed. When it was far better than its promise, any outage would break systems that had stopped planning for it. So Google's engineers deliberately took Chubby down for short, planned periods, to bring its real availability down to its target and make teams build for failure.

## 1
A pizza shop promises "delivered in 30 minutes or less". Nobody expects every pizza to arrive in 30 minutes: traffic happens. But the shop might aim for 95 pizzas out of 100 on time. That is a promise you can measure, you can check each week, and you can improve.

A **service-level objective** (SLO) is the same kind of promise for a computer service: "99.9 out of every 1,000 requests succeed" or "99 out of 100 answers come back within 300 milliseconds".

Notice the promise leaves room for a few failures. That room is called the **error budget**. While there is budget left, the team can take risks: release new things, try changes. When the budget is nearly spent, the team slows down and focuses on making the service steadier.

?? Why does an SLO deliberately allow some failures?
- Because failures are good.
- *Perfection is impossible and extremely costly, and the allowed failures create room to release changes.
- Because customers like errors.
- Because it makes numbers look smaller.
>> The error budget turns "how reliable?" into a spending decision.

## 2
Three related terms:

- **SLI** (service-level indicator): a measurement, such as "the share of requests answered successfully in under 300 ms".
- **SLO** (service-level objective): a target for the SLI over a period: "at least 99.9% over 30 days".
- **SLA** (service-level agreement): a contract with consequences, such as refunds, if the target is missed. SLAs are usually looser than internal SLOs.

**Error budget.** $100\% - \text{SLO}$. For a 99.9% SLO, the budget is 0.1% of requests (or time).

**Choosing good SLIs.** Pick what users feel: availability (did it answer?), latency (how fast, measured as a percentile, since averages hide slow cases), and correctness or quality (was it right?). Measure at the edge where the user meets the service, not deep inside ([[monitoring]], [[latency]]).

**For AI services**, the usual SLOs about speed and uptime apply, and teams add:

- **Time to first token** and **speed of streaming** for language models ([[streaming]]).
- **Quality**: the share of answers judged acceptable on sampled traffic, or a fraud model's recall measured when labels arrive ([[evals]]).
- **Freshness**: how old the data behind the model is.

**Where you meet it.** Model APIs and cloud services publish uptime targets, and internal platform teams hold their own. SLOs drive [[alerting]], capacity planning and [[load-testing]].

**What it is not.** It is not a prediction of what will happen, and it is not met by effort: it is a target measured by data. And it is not a number to be reached at any cost: higher reliability costs more, with each extra nine costing more than the last.

**How to think about it.** An SLO is a way of agreeing, in advance and in numbers, how much unreliability is acceptable, so that product and engineering can argue with arithmetic instead of feeling. It is the point where [[business-metrics]] (what users and the business need) meets engineering (what it costs). The next step is the error budget: it makes release speed and reliability one trade-off instead of two rival goals.

?? What is the error budget for a 99.9% SLO?
- 99.9%
- *0.1%
- 1%
- 10%
>> It is 100% minus the target, the amount of failure the objective allows.

## 3
**What each "nine" allows, over 30 days.** A 30-day month has $30 \times 24 \times 60 = 43{,}200$ minutes.

| SLO | Allowed downtime in 30 days |
|---|---|
| 99% | $0.01 \times 43{,}200 = 432$ minutes (7.2 hours) |
| 99.9% | $43.2$ minutes |
| 99.99% | $4.32$ minutes |
| 99.999% | about 26 seconds |

**By requests.** A service gets 10,000,000 requests a month with a 99.9% success SLO. The budget is $10{,}000{,}000 \times 0.001 = 10{,}000$ failed requests. By the 20th of the month, 6,500 have failed. 3,500 remain for the last ten days, so risky releases should wait.

**A latency SLO.** "99% of requests in under 300 ms." Of 100,000 requests in an hour, up to 1,000 may be slower. If 1,400 are slower, you are out of target: 98.6% fast.

**Services in a chain.** If a request needs two services in a row, each with 99.9% availability, the combined availability is at best $0.999 \times 0.999 = 0.998001$, about 99.8%: twice as much downtime as either alone. A chain of ten such services gives $0.999^{10} \approx 99.0\%$. So an SLO for a front-end service must be set with its dependencies in mind (for a language-model feature, the model provider is a link in that chain) ([[fallbacks]]).

**Why not average latency?** Take 99 requests at 100 ms and 1 at 5,000 ms. The average is $(99 \times 100 + 5000)/100 = 149$ ms: looks fine. But 1% of users waited 5 seconds. Percentiles show this; averages hide it.

?? A service has a 99.9% availability SLO over 30 days. About how many minutes of full downtime does it allow?
- 4.3 minutes
- *43.2 minutes
- 432 minutes
- 7.2 hours
>> 0.1% of the 43,200 minutes in 30 days is 43.2 minutes.

## 4
```
# Prometheus: SLI = share of requests that succeeded and took under 300 ms
sum(rate(http_request_duration_seconds_bucket{job="fraud-api", le="0.3", code!~"5.."}[30d]))
/
sum(rate(http_request_duration_seconds_count{job="fraud-api"}[30d]))
```

```python
# Error budget left, from counts
def budget_report(good, total, slo=0.999):
    allowed_bad = (1 - slo) * total
    bad = total - good
    return {
        "sli": good / total,
        "budget_used": bad / allowed_bad,           # 1.0 = exhausted
        "budget_left_requests": allowed_bad - bad,
    }
print(budget_report(good=9_993_500, total=10_000_000))   # uses 65% of the budget
```

**Practical points.**

- **Few, meaningful SLOs** per service, tied to user journeys. Five is better than fifty.
- **Define "good" exactly**: which status codes count, what counts as a request, which time window (rolling 30 days or calendar month).
- **Percentiles from histograms**: record latency in buckets, so that you can compute the 99th percentile across many servers. You cannot average percentiles.
- **Budget policy**: agree in advance what happens when the budget runs low: freeze risky releases, put time into reliability work.
- **Alert on burn rate** (see [[alerting]]), not on every blip.
- **Tools**: Prometheus recording rules; generators such as Sloth and Pyrra; the OpenSLO specification; or the SLO features of cloud monitoring.
- **Review regularly**: if you always meet an SLO easily, it may be too loose; if you always miss it, it is either unrealistic or the system needs work.

**For language models**, set latency SLOs in two parts: time to first token and time per output token, and relate them to prompt length, since long prompts take longer. Some teams use "goodput", the rate of requests that meet their latency targets, as the measure of capacity ([[throughput]], [[quality-cost-speed]]).

**Failure modes.** Measuring from inside the service, so that failures on the way to the user are invisible; picking an easy target to look good; SLOs nobody has the power to act on; and quality SLOs based on a judge model that has itself drifted.

?? Why record latency in histogram buckets instead of storing each server's average?
- Histograms use less disk.
- *Percentiles cannot be averaged across servers, but bucket counts can be added up to give the true percentile.
- Averages are always exactly right.
- Buckets avoid needing time.
>> Adding bucket counts across machines gives a correct overall distribution.

## 5
**Origins.** The SLI, SLO and error-budget framework comes from Google's SRE practice (Beyer and colleagues, 2016 and 2018). Its best-known idea is that reliability is a feature with a cost, that the right target is below 100%, and that the leftover budget is spent on change. The Chubby story shows a subtler point: being much more reliable than promised can be harmful, because users start to depend on the extra.

**Tail latency.** Dean and Barroso (2013), in "The Tail at Scale", showed that in services built from many parts, rare slow responses become common for users: if each of 100 servers is slow 1% of the time, then a request that waits for all of them is slow about 63% of the time, which is why SLOs are set on high percentiles and why techniques such as sending duplicate requests help.

**LLM serving.** Zhong and colleagues (2024), in the DistServe paper, argued that measuring a language-model server by raw tokens per second misses what users feel, and proposed optimising "goodput": the throughput that still meets latency targets for both the first token and later tokens. They showed that separating the prompt-reading and the answer-writing stages onto different machines could improve goodput ([[prefill-decode]], [[serving-engines]]).

**Quality SLOs.** Setting an objective for answer quality is unsettled. Quality is judged on samples, by people or by models, with noise; outcomes may appear later; and a "good" answer is not always well defined ([[rubrics]], [[golden-sets]]). Some teams set SLOs for refusal rates, tool-call success, or the share of answers passing automatic checks, as stand-ins.

Open: meaningful SLOs for open-ended, non-deterministic outputs; budgets that combine speed, cost and quality; and fair SLOs for services built from chains of models and tools ([[agent-evals]]).

?? In "The Tail at Scale", why does a request that waits for 100 servers, each slow 1% of the time, often feel slow?
- Because servers are slower at scale.
- *The chance that at least one of the 100 is slow is about 63%, so tail slowness becomes common.
- Because the network drops requests.
- Because 100 is an unlucky number.
>> $1 - 0.99^{100} \approx 0.63$.

@@ feedback-loops
say: A feedback loop forms when a model's decisions change the data it is later trained on, so its mistakes can reinforce themselves and become harder to see.
mixup: A feedback loop is not just a model being wrong. It is a model whose wrongness changes the evidence. If a bank only learns whether people repay loans it approved, a mistaken refusal produces no data, so the mistake can never be corrected from the data.
real: In 2016 the statisticians Kristian Lum and William Isaac studied what would happen if a predictive-policing program of the PredPol kind were trained on police records of drug crime in Oakland, California. Using survey estimates of real drug use, which are spread fairly evenly across the city, they found that the program would keep sending officers to the same neighbourhoods where earlier arrests had been recorded, which would produce more arrests there, which would then confirm the predictions.

## 1
Imagine a teacher who watches only the students sitting at the front. She gives them attention, they do well, and she thinks "front-row students do better". Next term she moves the keen students to the front, and again, the front row does well. But she never saw what the back row could do, because she never asked them.

A model can do the same. It makes decisions, the decisions decide what data is collected, and the next model learns from that data. If the model tends to ignore a group, it has no data on them, and the next version has no reason to change.

Each turn of the loop makes the picture a little more sure of itself and a little further from the truth. That is a **feedback loop**.

?? Why can a feedback loop keep a mistake alive?
- Models cannot learn.
- *The model's decisions determine what data it sees next, so the evidence that would correct the mistake is never collected.
- Mistakes are rewarded by law.
- People like repeating errors.
>> You cannot learn from outcomes you never observe.

## 2
A **feedback loop** exists when a model's outputs influence the future data used to train or evaluate it ([[drift]]).

**Typical forms.**

- **Selection loops**: you see the outcome only for the cases the model approved. Lending is the classic: if applicants judged risky are refused, you never learn whether they would have repaid ([[selection-bias]]).
- **Popularity loops**: a recommender shows what was clicked before, so the clicked items get more clicks, and new items never get a chance.
- **Attention loops**: police or inspectors go where the model points, find more problems there, and the new records point the same way.
- **Behaviour loops**: people change how they act in response to the model, such as fraudsters adapting, or writers tuning to what ranks well.
- **Content loops**: models are trained on web text that earlier models wrote, so the data shifts towards what models produce ([[synthetic-data]]).

**Why it matters.** Loops can lock in a bias ([[data-bias]]). If a group is refused credit, there is less data on them, so the model stays unsure, and refuses again. They also produce sudden, confusing failures, because metrics measured on the loop's own data look great while real quality falls.

**Where you meet it.** Recommendation, credit, hiring, policing, content moderation, pricing, and any retrained model whose labels come from its own decisions ([[retraining]]). In ML engineering, the hidden loops are listed as a kind of [[tech-debt|technical debt]].

**What it is not.** It is not ordinary drift, where the world changes by itself. It is the model that changes the world's data. It is also not always bad: a loop that improves what people see by learning from clicks is how recommenders work.

**How to think about it.** The model is not an observer; it is a participant in the system it measures. Once it acts, you need to ask what data its actions produce and what they hide. The cure is to keep some **exploration**: let a small random share of cases get the decision the model would not have made, so that the missing evidence is collected. It links to [[bandits]], where this exploration is the whole subject.

?? What is the usual remedy for a selection feedback loop?
- Turn the model off forever.
- *Explore deliberately: give a small random share of cases the decisions the model would not choose, so the missing outcomes are observed.
- Train for longer.
- Use a bigger model.
>> Randomised exploration produces evidence for the cases the model would otherwise never see.

## 3
**A runaway loop, worked by hand.** A city has two districts with exactly the same true crime: 100 incidents a month each. A model sends 100 patrols. Officers find an incident only where they patrol, so recorded incidents are proportional to patrols. The model sets next month's patrols as the district's share of recorded incidents, plus a 10-point bonus for the "hotspot" (the district with more).

Start with a slight lead from history: 60 patrols to District 1 and 40 to District 2.

| Month | Patrols (D1 / D2) | Recorded incidents (D1 / D2) | Next patrols (D1 / D2) |
|---|---|---|---|
| 1 | 60 / 40 | 60 / 40 | 70 / 30 |
| 2 | 70 / 30 | 70 / 30 | 80 / 20 |
| 3 | 80 / 20 | 80 / 20 | 90 / 10 |
| 4 | 90 / 10 | 90 / 10 | 100 / 0 |

After four months the model sees 90 incidents in District 1 and 10 in District 2, and concludes that District 1 is nine times worse. In truth, they are equal. The data seems to confirm the model at every step, and no one is asked to doubt it.

**Remove the bonus** and send patrols in proportion to records: the 60/40 split just stays 60/40 forever. The loop does not run away, but it is locked in: the data can never reveal that the districts are equal.

**With a little exploration**, say 20 of the 100 patrols are sent at random, 10 to each district, and the other 80 follow the share of records. Then District 1's patrols next month are $10 + 0.8 \times$ its patrols this month. From 60 the sequence runs 58, 56.4, 55.1 and so on, heading to 50 (the point where $P = 10 + 0.8P$). The random patrols give every district some evidence every month, and that is enough to pull the loop back to the truth.

**Lending version.** A model approves 30% of group B and 60% of group A, while both repay at 80%. Labels exist only for approved loans, so for group B, 70% of cases have no outcome at all, and its evidence grows at half the rate of group A's.

?? In the worked example, what do the recorded incidents say, and what is true?
- Both districts are equal in the records and in truth.
- *The records show District 1 as far worse after four months, though the true crime is equal in both.
- The records are equal, but District 1 is truly worse.
- The records are random.
>> Recorded incidents follow the patrols, which follow the earlier records, not the true crime.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)

true_rate = np.array([100, 100])          # equal true incidents
share = np.array([0.6, 0.4])              # starting patrol share
for month in range(6):
    recorded = true_rate * share          # you only see what you patrol
    share = recorded / recorded.sum()     # model: patrols follow records
    top = share.argmax()
    share[top] = min(1.0, share[top] + 0.10)    # hotspot bonus
    share[1 - top] = 1.0 - share[top]
    print(month + 1, share.round(2))
```

**How practitioners find and break loops.**

- **Draw the loop**: for each model, write down where its outputs go and which data they influence. Loops often pass through people and other systems ([[feedback-loops]], [[tech-debt]]).
- **Log the decision and the model's score for every case**, including those it refused, with the probability of the action taken ("propensity"). Without this, you cannot correct for the bias later.
- **Keep an exploration slice**: a small random share (1% to 5%) given a random or opposite decision, under tight risk limits. It is the only unbiased data you will get.
- **Use inverse-propensity weighting** or estimators that combine weighting with an outcome model to correct training and evaluation for how the data was selected ([[shadow]], [[bandits]]).
- **Hold out a control group** never touched by the model, to compare against.
- **Watch for diversity falling**: the number of distinct items shown, the share of new items, the spread of predictions. Narrowing is a symptom of a loop.
- **Evaluate on randomised data**, not on the loop's own logs.
- **Put in delays and human review** for decisions that are costly or hard to reverse ([[human-in-loop]]).
- **Check subgroups** for the sort of lock-in that hurts one group ([[fairness]]).

**Failure modes.** Exploration that is too small to measure anything; exploration that is risky or unfair to the people in it; metrics measured on the biased data; and retraining automatically on its own outputs with no check ([[retraining]]).

?? What should you log for each decision to be able to correct for feedback bias later?
- Only the final outcome.
- *The decision, the model's score, and the probability that this action was chosen, including for refused cases.
- Nothing, to save space.
- Only the successes.
>> Knowing the chance of each action lets you reweight the data to undo its selection.

## 5
**Evidence.** Lum and Isaac (2016) showed in a simulation using Oakland data that a predictive-policing algorithm trained on arrest records would reproduce existing patterns of policing. Ensign and colleagues (2018) analysed such systems mathematically and showed that, under simple assumptions, a model that sends officers where crime was recorded can lead to runaway feedback loops, and proposed a fix that adjusts for how likely each place was to be visited. Chaney, Stewart and Engelhardt (2018) simulated recommender systems and found that when users are influenced by recommendations, training on their behaviour makes users more alike and lowers the quality of what is recommended.

**Performative prediction.** Perdomo, Zrnic, Mendler-Dunner and Hardt (2020) built a theory for predictions that change the thing predicted, such as a credit score that changes borrowers' behaviour. They define when repeated retraining converges to a stable point, and show that the point it settles on need not be the best choice for anyone.

**Models learning from models.** Shumailov and colleagues (2024, in *Nature*) showed that models trained repeatedly on text generated by earlier models lose the rare parts of the original data and gradually degrade, a "model collapse". Taori and Hashimoto (2023) studied how data feedback loops can amplify biases already in a data set. As more web text is written by AI, the training data for future models is itself the output of the loop ([[web-text]], [[data-filtering]]).

Open: practical ways to measure how much a deployed system is shaped by its own loop; how to explore fairly and safely; and how to keep human-written data in the mix when AI-written text is everywhere ([[lineage]], [[watermarking]]).

?? What did Shumailov and colleagues (2024) find about training models on earlier models' output?
- It improves the models indefinitely.
- *Repeated training on generated data makes models lose the rare parts of the original data and degrade.
- It has no effect.
- It makes the models smaller.
>> Each generation narrows the data, and the unusual cases vanish first.

@@ explain-predictions
say: Attribution methods such as SHAP explain a single prediction by showing how much each input feature pushed it up or down from the average.
mixup: An explanation of a prediction tells you how the model used its inputs, not why something happened in the world. A feature that pushes a score up is not necessarily a cause, and a tidy chart does not prove the model is right or fair.
real: Shapley values come from the game theorist Lloyd Shapley, who in 1953 worked out a fair way to split the winnings of a game among players who cooperate. He shared the 2012 Nobel Memorial Prize in economics. Lundberg and Lee (2017) used the same idea for models, treating each feature as a player and the prediction as the prize, and showed that it is the only way to share the credit that meets a short list of sensible rules. Their method is called SHAP.

## 1
Four friends win a prize by solving a puzzle together, and they need to split it fairly. One brought the key idea, another did the tedious part, the third spotted the trick, and the fourth just cheered. How much does each deserve?

A fair way: imagine every order in which the friends could have joined, and ask in each case how much the team's score went up when this person arrived. Average that over all orders. A person who often made a big difference gets a lot; one who rarely changed anything gets little.

**Explaining a prediction** with SHAP does just this. The prediction is the prize, such as "this payment has a 0.8 chance of fraud", and the features are the friends: the amount, the country, the time of day. The method works out how much each pushed the answer up or down from a typical case: "amount: plus 0.30; foreign card: plus 0.25; time of day: minus 0.05".

?? What does an attribution method like SHAP tell you?
- Whether the model is correct.
- *How much each input feature pushed this one prediction up or down.
- How to retrain the model.
- What the customer wanted.
>> It shares the credit for one prediction among the features.

## 2
An **explanation of a prediction** answers a local question: for *this* case, why did the model say *that*? It differs from describing the model as a whole.

**Attribution.** Start from a baseline prediction (the average over the data), and assign each feature a contribution so that

$$\text{prediction} = \text{baseline} + \sum_j \text{contribution}_j$$

A positive contribution pushed the score up; a negative one pushed it down.

**Main methods.**

- **SHAP** (Shapley additive explanations): contributions from game theory, with good fairness properties. **TreeSHAP** computes them quickly for tree models such as XGBoost ([[ensembles]], [[cart]]).
- **LIME**: fits a small, simple model around the one case, by perturbing its features and seeing how the prediction changes.
- **Gradient methods** for neural networks highlight which input pixels or words mattered ([[saliency]]).
- **Counterfactuals**: "what is the smallest change that would flip the decision?", for example "if income were 5,000 higher, the loan would have been approved".

**Why it matters.** Banks must explain credit decisions to customers and regulators, and to give the main reasons for a refusal. Model risk reviews ask for explanations of individual decisions ([[model-risk]]). Debugging, too: if a fraud model leans heavily on a customer ID, something is wrong ([[leakage]]).

**What it is not.**

- It is not **causal**: a feature's contribution says how the model reads it, not what would happen if you changed it in the world.
- It is not a proof of fairness or correctness.
- It is not a view of the whole model; you get one case at a time, and averages of many cases for a global picture.
- It is not the same as [[interpretability]] research, which tries to understand the inner workings of a network.

**How to think about it.** Each feature is a witness giving evidence for or against a verdict. SHAP weighs each witness's evidence consistently. But the witnesses can be wrong, and some may be echoing each other when features are correlated. The link to [[features]]: the explanation is only as meaningful as the features are. The link to [[ensembles]]: these methods became popular because a boosted-tree ensemble is accurate but cannot be read directly.

?? What is the "baseline" in an attribution explanation?
- The worst prediction.
- *A reference prediction, usually the average over the data, from which the feature contributions are measured.
- The customer's income.
- The model's size.
>> Contributions say how far each feature moved the prediction from the baseline.

## 3
**Shapley values by hand.** A tiny fraud model has two features, A = "amount is high" and F = "card is foreign". For each combination, the model's fraud score is:

| Features present | Score |
|---|---|
| none (baseline) | 0.10 |
| A only | 0.40 |
| F only | 0.30 |
| A and F | 0.80 |

The target payment has both. The score rose from 0.10 to 0.80, a gain of 0.70. How much does each feature get?

Consider both orders in which the features can be added:

- **A first, then F.** A adds $0.40 - 0.10 = 0.30$. Then F adds $0.80 - 0.40 = 0.40$.
- **F first, then A.** F adds $0.30 - 0.10 = 0.20$. Then A adds $0.80 - 0.30 = 0.50$.

Average each feature over the two orders:

- A: $(0.30 + 0.50)/2 = 0.40$
- F: $(0.40 + 0.20)/2 = 0.30$

Check: $0.10 + 0.40 + 0.30 = 0.80$. The contributions add exactly to the prediction.

Notice that the model has an **interaction**: together, A and F give a bigger jump than the sum of their separate effects ($0.30 + 0.20 = 0.50$ versus $0.70$). The extra 0.20 is shared evenly between the two, so A gets 0.10 more than its solo effect and F gets 0.10 more.

**The cost.** With $n$ features there are $n!$ orders, or $2^n$ subsets: for 30 features that is over a billion subsets. That is why practical methods use shortcuts: TreeSHAP exploits the structure of trees, and others sample.

**Turning it into reasons.** A bank might show the three features that pushed a score up most: "high amount, foreign card, unusual hour".

?? In the worked example, what is feature A's SHAP value?
- 0.30
- *0.40
- 0.50
- 0.80
>> A's contribution averaged over both orders is (0.30 + 0.50)/2 = 0.40.

## 4
```python
import shap, xgboost

model = xgboost.XGBClassifier(n_estimators=300, max_depth=4).fit(X_train, y_train)

explainer = shap.TreeExplainer(model)          # exact and fast for trees
sv = explainer(X_test)                         # contributions, in log-odds for this model

shap.plots.waterfall(sv[0])                    # one prediction: baseline plus each feature's push
shap.plots.beeswarm(sv)                        # many predictions: global picture of each feature

# Reason codes: the 3 features that pushed this case's score up most
import numpy as np
top = np.argsort(-sv.values[0])[:3]
print([X_test.columns[i] for i in top])
```

**Choices and costs.**

- **Exact for trees**: TreeSHAP runs in time of order $T \cdot L \cdot D^2$ for $T$ trees with $L$ leaves and depth $D$. For other models, use KernelSHAP (slow, sampled) or DeepSHAP / integrated gradients for networks.
- **Units**: for a boosted classifier, contributions are in log-odds, not probability; convert before showing to a non-expert.
- **Background data**: the baseline depends on the reference sample. Choose it to match the question, for example "compared with typical approved customers".
- **Correlated features**: when two features carry the same information, credit is split between them in ways that can surprise, and the method may evaluate combinations that never occur in real data (Kumar and colleagues, 2020).
- **Stability**: check that explanations do not swing for tiny changes in input.
- **Cost at serving time**: explaining every live prediction adds latency; compute explanations only on request, or in batch.

**Debugging uses.** Look at the average size of each feature's contribution. Suspicious: an ID, a timestamp or a feature built from the label ([[leakage]]). Compare explanations for training and live data to spot [[train-serve-skew|skew]].

**Failure modes.**

- **Explanations can be gamed**: Slack and colleagues (2020) showed that a model can be built to behave innocently on the specific inputs that LIME and SHAP probe, while discriminating on real inputs.
- **Plausible but unfaithful**: a neat story is not evidence the model works that way.
- **Misread as causes**: telling a customer "raise your income" assumes the model's reading is a lever in the real world.
- **Regulation**: adverse-action reasons must be specific and accurate; check them with the compliance team and test that they match how the model decides.

?? Why should explanations of a boosted classifier be converted before showing them to a non-expert?
- They are always wrong.
- *They are usually in log-odds, not in probability, which is hard to read.
- They are too small.
- They are in another language.
>> A contribution of +0.8 in log-odds is not an 80-point change in probability.

## 5
**Foundations.** Shapley (1953) defined the value. Strumbelj and Kononenko (2014) suggested using it to explain predictions; Ribeiro, Singh and Guestrin (2016) introduced LIME; Lundberg and Lee (2017) unified several methods under SHAP, and Lundberg and colleagues (2020) gave fast exact algorithms for trees and applied them to medical risk models.

**Doubts.** Kumar and colleagues (2020) pointed out problems with using Shapley values as a measure of feature importance, including that they rely on assumptions about missing features that are often false in real data. Slack and colleagues (2020) showed that LIME and SHAP can be fooled. Adebayo and colleagues (2018) found that some popular image-explanation maps look sensible even when the network's weights are randomised, so a convincing picture is not evidence of a faithful explanation ([[saliency]]).

**Explain or avoid the black box?** Rudin (2019) argued that for high-stakes decisions one should not explain black-box models after the fact but use models that are interpretable from the start, noting that on many tabular problems simple models can be as accurate. The case came out of the 2018 explainable machine-learning challenge run with FICO, where a team chose to build an interpretable model instead of explaining a black box, and was recognised by the organisers. Others reply that explanations of complex models are still valuable, if used carefully, and that legal rights to an explanation are themselves debated (Wachter, Mittelstadt and Floridi, 2017).

**Language models.** A language model's answer is a long chain of generated text, not a score from a fixed set of features. Attribution to input words is possible but weak. The model's own explanation may not reflect what actually drove its answer: Turpin and colleagues (2023) showed that a model's written reasoning can leave out the real influence on its answer, such as a hint in the prompt, and Lanham and colleagues (2023) measured how faithful a model's step-by-step reasoning is ([[cot-faithfulness]]). Newer tools look inside the network at learned features and circuits ([[sparse-autoencoders]], [[circuits]], [[interpretability]]).

Open: explanations that are faithful, stable and useful to a person; testing them against reality; and explaining agents' decisions over many steps and tool calls ([[agent-tracing]]).

?? What did Rudin (2019) argue about high-stakes decisions?
- That black-box models should always be explained afterwards.
- *That it is better to use models that are interpretable by design than to explain black boxes after the fact.
- That explanations are illegal.
- That accuracy does not matter.
>> Post-hoc explanations may not be faithful, so a transparent model avoids the risk.

@@ mlops-maturity
say: MLOps maturity describes how far a team has moved from hand-run notebooks towards training, testing, releasing and monitoring models automatically, in clear levels that show what to build next.
mixup: A higher level is not always a better one. A small team with one model that changes twice a year may be well served by a simple, partly manual process. Maturity is about matching the amount of automation to how often models change and how costly mistakes are.
real: Google Cloud's architecture guidance on MLOps describes three levels. At level 0, everything is manual: data scientists work in notebooks and hand a model over to engineers. At level 1, the training pipeline itself is automated, so models can be retrained on new data. At level 2, the pipeline is itself built, tested and deployed automatically, so that teams can change it quickly and safely. Microsoft's maturity model for Azure describes five levels, from no MLOps up to fully automated operations.

## 1
Compare three ways of making soup.

At first, you make it at home, by feel, a little differently each time. It is good, but nobody else can repeat it, and when you are ill, there is no soup.

Next you write the recipe down and measure the ingredients. Anyone can make the same soup, and you can taste it against the last batch.

Finally you have a small kitchen where ingredients arrive on schedule, machines do the stirring, someone tastes every batch before it leaves, and a camera warns you if the quality slips.

**MLOps maturity** describes the same journey for AI models. Early on, a data scientist trains a model in a notebook and someone copies it into a service. Later, training, testing and release are written down as steps a machine can repeat. At the top, the whole cycle (new data, retraining, checks, release, monitoring) runs mostly by itself, with people supervising.

?? What does a more mature MLOps process mostly add?
- A bigger model.
- *Automation, tests and monitoring around the model, so changes are fast and safe.
- Fewer people.
- A different programming language.
>> The model is the same; the process around it becomes repeatable and checked.

## 2
**MLOps** is the practice of running machine-learning systems reliably, borrowing from DevOps ([[ci-cd]]). **Maturity** is how much of that practice a team has in place.

A common ladder, in the spirit of Google's and Microsoft's models:

| Level | What it looks like |
|---|---|
| **0: Manual** | Notebooks; manual hand-off; releases rare; no monitoring; hard to reproduce |
| **1: Automated training** | Training is a pipeline; data and models are versioned; retraining can be triggered ([[retraining]], [[model-registry]]) |
| **2: Automated release** | Code, data and model changes pass automatic tests and are deployed by pipeline, with canaries and rollback ([[ml-tests]], [[canary]], [[rollback]]) |
| **3: Automated operation** | Monitoring triggers retraining or rollback; experiments, feature stores and metrics are connected end to end ([[monitoring]], [[feature-store]]) |

**Why it matters.** Models decay when the world changes ([[drift]]), and most of the cost of an ML system lies in the code and data around the model, not the model itself (the lesson of [[tech-debt|hidden technical debt]]). A mature process turns "ship a model" from a heroic act into a routine one.

**What to measure.** Delivery measures such as how often you deploy, how long a change takes from commit to production, how often a release fails, and how fast you recover ([[dora]]). Better teams do all four well.

**Where you meet it.** Banks and large firms grade their ML practice against such ladders, and cloud vendors publish their own versions. Firms with many models need the higher levels most.

**What it is not.** It is not a score to maximise for its own sake, and it is not about tools: a team can buy every tool and remain at level 0 if nobody uses them. It is also not the same as model quality; a mature process can still ship a poor model, but it will find out quickly.

**How to think about it.** Each level removes a particular pain. Level 1 removes "nobody can reproduce this model". Level 2 removes "releasing is scary". Level 3 removes "we found out from customers". So choose the next level by asking what hurts most now. The ladder is a list of practices from earlier ideas, assembled in the order teams usually need them.

?? What does moving from level 1 to level 2 mainly add?
- A larger training set.
- *Automatic testing and release of changes, with safe rollout and rollback.
- Manual hand-offs.
- Less monitoring.
>> Level 2 makes releasing a routine, checked step instead of a risky event.

## 3
**Why manual steps are risky, by hand.** Suppose releasing a model by hand takes 8 manual steps (export, copy, edit config, restart, and so on), and each step has a 2% chance of a slip.

The chance that all 8 go right is $0.98^8 \approx 0.85$, so there is about a 15% chance of at least one slip in each release. With 12 releases a year, you expect $12 \times 0.15 \approx 1.8$ slips a year. If each slip costs a day of firefighting, that is nearly two days lost. Worse, a team that fears slips releases less often, so each release is bigger, and bigger releases fail more.

If automation brings the slip chance per step down to 0.1%, then $0.999^8 \approx 0.992$: under 1% per release, and you can release weekly with fewer worries.

**A self-assessment.** Score each question 0 (no), 1 (partly), 2 (yes):

| Question | Score |
|---|---|
| Can you rebuild last month's model exactly (code, data, settings)? | 1 |
| Does a pipeline run training, not a person? | 1 |
| Do tests run before every release (data, model, service)? | 0 |
| Can you roll back in under 10 minutes? | 0 |
| Do you monitor data and predictions in production? | 1 |
| Do alerts reach an owner? | 1 |
| Is every model in a registry, with an owner? | 2 |
| Do you know your delivery measures? | 0 |

Total: 6 out of 16. The zeros show the next job: tests and rollback, before fancy retraining.

**Example of the payoff.** Lead time from idea to production falling from 6 weeks to 1 week means 6 times as many experiments reach users in a year.

?? In the arithmetic, about how likely is at least one slip in a release with 8 manual steps that are each 98% reliable?
- 2%
- *About 15%
- 50%
- 98%
>> 1 - 0.98^8 is about 0.15.

## 4
**A level-1 pipeline, in practice.** Training, evaluation and registration run on a schedule or a trigger, with gates:

```yaml
# .github/workflows/retrain.yml (simplified)
name: retrain
on:
  schedule: [{ cron: "0 3 * * 1" }]       # weekly, Monday 03:00
  workflow_dispatch: {}                    # or on demand
jobs:
  train:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: python validate_data.py                 # stop on bad data
      - run: python train.py --out model/            # versioned inputs and seed
      - run: python evaluate.py --min-recall 0.80 --max-fpr 0.02   # gate on quality
      - run: python fairness_check.py
      - run: python register.py --stage candidate    # to the model registry
```

A level-2 setup adds tests on the code itself (unit tests for feature code, integration tests for the service), a [[shadow|shadow run]], a [[canary]] release and a one-step [[rollback]], all triggered by pipeline.

**Building blocks.**

- **Versioning** for code ([[git]]), data ([[data-versioning]]) and models ([[model-registry]]).
- **Experiment tracking**, with parameters and metrics ([[experiment-tracking]]).
- **Pipelines and orchestration**: Airflow, Argo Workflows, Kubeflow Pipelines, Dagster, or managed services ([[scheduling]]).
- **Feature store**, so training and serving agree ([[feature-store]], [[train-serve-skew]]).
- **Tests**: data, model and system ([[ml-tests]], [[data-validation]]).
- **Serving and release**: [[model-servers]], [[canary]], [[feature-flags]].
- **Monitoring and alerts** for data, predictions and performance ([[monitoring]], [[alerting]]).
- **Governance**: model cards, approvals, audit trail ([[model-risk]], [[model-cards]]).

**Pitfalls.**

- **Automating a bad process** just makes bad releases faster. Add the tests before the automation.
- **Retraining on autopilot** without validation can bake in corrupted data or feedback loops ([[feedback-loops]]).
- **Tool sprawl**: ten tools that do not connect leave a team at level 0 with a larger bill.
- **One size does not fit**: a model that is retrained yearly needs less than one retrained daily.
- **Skipping the people**: roles, on-call and ownership matter as much as pipelines ([[on-call]]).

?? Why add tests before automating retraining and release?
- Tests make pipelines slower.
- *Automation without checks would simply ship bad models or corrupted data faster.
- Tests are optional.
- Because retraining needs no data.
>> Gates are what make automatic release safe.

## 5
**Research on what goes wrong.** Sculley and colleagues (2015) argued that the ML code in a real system is a small box in a large system of data collection, configuration, serving and monitoring, and that the surrounding parts accumulate "hidden technical debt". Paleyes, Urma and Lawrence (2022) surveyed published case studies of deploying ML and organised the challenges by stage, from data collection to monitoring. Shankar and colleagues (2022) interviewed 18 engineers who run ML in production and found that success in production depends on three things, which they called velocity, validation and versioning, and they listed common pain points and anti-patterns. Kreuzberger, Kuhl and Hirschl (2023) reviewed the literature and interviewed experts to define MLOps and give a reference architecture.

**Beyond tabular ML.** Maturity models were written for models trained on tables of data. Language-model applications add new things to manage: prompts, retrieval indexes, tool definitions, evaluation sets, judge models, safety filters, and costs that scale with use. Practitioners now speak of LLMOps and AgentOps, and extend maturity ladders to cover prompt versioning, evaluation in CI, tracing, guardrails and human review ([[prompt-versioning]], [[eval-ci]], [[tracing]], [[guardrails]], [[agent-evals]]).

**A question of fit.** Over-building is a real risk: a team with one stable model does not need a platform. A fair question for any level is "what incident or cost would this prevent?".

Open: validated ways to measure maturity and show that it improves outcomes; maturity for systems that include agents with autonomy and for models that change after launch ([[autonomy]], [[online-learning]]); and how to keep rigorous controls from stopping teams from experimenting.

?? What did Sculley and colleagues (2015) argue about real ML systems?
- That model code is almost all of the system.
- *That the ML code is a small part of a larger system, and the surrounding parts build up hidden technical debt.
- That ML systems never need maintenance.
- That only deep learning counts.
>> Most of the work and risk lies in data, configuration, serving and monitoring.

@@ model-risk
say: Model risk management is the set of controls, including inventory, independent validation, approval and ongoing review, that regulated firms such as banks apply to every model they use.
mixup: Model risk is not only the chance that a model is inaccurate. It also covers a model being used for something it was never built for, being built or implemented wrongly, or being trusted without anyone checking. A highly accurate model can still be a risk if nobody knows where it is used.
real: In 2012 JPMorgan Chase's Chief Investment Office lost about 6.2 billion dollars on a trading position that became known as the London Whale. The bank's own task force found that a new risk model for the trading book had been built in spreadsheets, with errors that understated the risk, including a formula that divided by a sum where it should have divided by an average, and that its review had been rushed. The episode is often cited as a lesson in why models need independent validation.

## 1
Think of how a building gets its safety certificate. The architect designs it, but a separate inspector checks the plans and visits the site. A register lists every building and when it was last inspected. Bigger and riskier buildings get inspected more often, and nobody may move in until it is signed off.

**Model risk management** is that system for the models a bank uses to decide who gets a loan, which payments look like fraud, how much money to set aside, and so on. A model is a kind of machine that makes decisions, and if it is wrong, the bank can lose money, break the law or harm customers.

So there is a register of every model, a team separate from the builders who test each one, a formal approval before use, and regular reviews afterwards. The riskier the model, the more care it gets.

?? Why are models validated by people other than those who built them?
- Builders are untrustworthy.
- *An independent view is more likely to spot mistakes, wrong assumptions and uses the builders missed.
- Validators are faster.
- It is cheaper.
>> People tend not to see the flaws in their own work.

## 2
**Model risk** is the possibility of loss or harm because a model is wrong, misused or misunderstood. **Model risk management** (MRM) is how an organisation controls it.

**The reference point for banks** is the US supervisory guidance SR 11-7 (the Federal Reserve and the Office of the Comptroller of the Currency, April 2011). In the UK, the Prudential Regulation Authority's supervisory statement SS1/23 sets similar principles, which took effect in May 2024 and apply to all model types, including AI and machine-learning models. Both treat a model as any quantitative method that turns input data into estimates used for decisions.

**Main parts.**

1. **Inventory**: a complete list of models, with owner, purpose, data, version and status ([[model-registry]]).
2. **Tiering**: rank models by materiality (how much money or harm depends on them) and complexity; riskier models get more scrutiny.
3. **Development standards**: documentation, sound data, testing ([[model-cards]]).
4. **Independent validation**: a separate team reviews the concept, the data, the code and the results, and tests the model ([[ml-tests]]). A key idea is **effective challenge**: critical, informed review by people with the skill and standing to push back.
5. **Approval and use limits**: a model may be used only for its approved purpose, with stated limits.
6. **Ongoing monitoring** and periodic revalidation ([[monitoring]], [[drift]]).
7. **Governance**: board-level oversight, policies, roles, audit ([[governance]], [[audits]]).

**Where you meet it.** Every bank and insurer, and increasingly other regulated sectors. Credit scoring, fraud, anti-money-laundering, capital and pricing models all pass through it.

**What it is not.** It is not a one-off sign-off, and it is not the same as AI ethics or fairness review, though it includes them. It is also not only for complex models; an old spreadsheet used for a key decision is a model too.

**How to think about it.** MRM is trust, made systematic: the more a decision matters, the more evidence you require before relying on a model. It joins up many earlier ideas: a registry gives the inventory, [[ml-tests]] are the validation, [[monitoring]] the continuing watch, and [[explain-predictions|explanations of individual decisions]] are often demanded by reviewers. The wider structure sits in [[risk-frameworks]].

?? What is "effective challenge" in model risk management?
- Banning models.
- *Critical, informed review by people with the knowledge, independence and standing to question a model.
- A challenge to customers.
- A speed test.
>> Review counts only if reviewers can really push back.

## 3
**Tiering by hand.** Score each model on impact (1 = small, 2 = medium, 3 = large) and complexity (1 to 3), and multiply. Suppose the rule is: score 6 or more is Tier 1 (validate every year), 3 to 5 is Tier 2 (every two years), under 3 is Tier 3 (light review).

| Model | Impact | Complexity | Score | Tier |
|---|---|---|---|---|
| Card fraud detector | 3 | 3 | 9 | 1 |
| Credit-limit model | 3 | 2 | 6 | 1 |
| Call-centre routing | 1 | 3 | 3 | 2 |
| Branch-footfall forecast | 1 | 1 | 1 | 3 |

The bank's attention goes first to the models that could do most damage.

**A quantitative validation test.** Banks' trading risk models give a "value at risk": a loss that should be exceeded on only 1% of days. Over 250 trading days, you expect $250 \times 0.01 = 2.5$ exceptions. The Basel backtest groups results into zones: 0 to 4 exceptions is green, 5 to 9 yellow, 10 or more red.

How unlucky can a *correct* model be? If the true exception rate really is 1%, the chance of 5 or more in 250 days is about 11%, and of 10 or more about 0.025%. So the yellow zone is a warning, not proof, while a red result is very unlikely to be bad luck. That is how a validator turns data into a decision rule with known error rates.

**What the validator checks, in order.**

1. Is the purpose clear, and is the model used only for it?
2. Is the data complete, relevant and correct?
3. Does the method fit the problem; are its assumptions defensible?
4. Does the code do what the documentation says? (Re-implement a part and compare.)
5. Does it perform on new data and in stress cases?
6. Are limits and weaknesses written down and tracked?

In the London Whale case, items 3 and 4 failed: the spreadsheet was never independently checked line by line.

?? In the tiering table, why is the card fraud detector Tier 1?
- It is the oldest model.
- *Its impact and complexity scores multiply to 9, above the threshold of 6.
- It has the shortest name.
- Because it uses a GPU.
>> High impact times high complexity puts it in the group needing the most scrutiny.

## 4
**An inventory entry as data**, so that checks can run automatically:

```python
from dataclasses import dataclass, field
from datetime import date

@dataclass
class ModelRecord:
    model_id: str
    owner: str
    purpose: str                      # the approved use, nothing broader
    tier: int                         # 1 = highest risk
    version: str
    validated_on: date | None
    next_review: date
    approved_uses: list[str]
    known_limits: list[str]
    monitoring_metrics: list[str]
    vendor: str | None = None         # third-party models count too
    data_sources: list[str] = field(default_factory=list)

def can_deploy(rec: ModelRecord, today: date) -> tuple[bool, str]:
    if rec.validated_on is None:           return False, "not validated"
    if rec.next_review < today:            return False, "review overdue"
    if not rec.monitoring_metrics:         return False, "no monitoring defined"
    return True, "ok"
```

A deployment pipeline can call such a check, so that a model without a current validation cannot reach production ([[ci-cd]], [[model-registry]]).

**Practical points.**

- **Define "model" broadly**: include vendor models, spreadsheets, rules engines, and now language models and agents.
- **Independence**: validators report to a different line from builders, and have the skills to re-run the work.
- **Outcome analysis**: compare predictions with actual results regularly ([[business-metrics]], [[calibration]]).
- **Sensitivity and stress tests**: how do outputs change if inputs are out of range, or markets move?
- **Use limits**: where the model must not be used; what to do if inputs fall outside the range it saw in training.
- **Overrides**: log when humans overrule the model, and why.
- **Change control**: a retrained model is a new version with a new validation, scaled to the change ([[retraining]]).
- **Vendor models**: ask for documentation, test with your own data, and monitor, even if the code is closed.

**Failure modes.** An incomplete inventory ("shadow" models in spreadsheets); validators who are too close to developers or too stretched to challenge; documentation that describes intent and not the code; a once-a-year review for a model that changes weekly; and box-ticking that creates paperwork with no real challenge.

?? Why include spreadsheets and vendor models in the inventory?
- To make the list longer.
- *Any quantitative method used for decisions carries model risk, whoever built it and whatever tool it is built in.
- Because regulators ban spreadsheets.
- Because vendor models are always accurate.
>> Risk comes from use and consequence, not from the technology.

## 5
**Origins and reach.** SR 11-7 (2011) set out expectations for US banks: sound development, independent validation and strong governance. It was written for statistical and financial models, but supervisors apply it to machine learning. The UK's SS1/23 (2023) applies to all model types, names AI and machine learning among the techniques it covers, and includes principles on model identification, risk tiering and independent validation. The EU AI Act (in force from 2024) puts AI systems used to assess people's creditworthiness among its high-risk categories, adding duties on data quality, documentation, human oversight and monitoring ([[ai-law]]). Raji and colleagues (2020) proposed an internal auditing framework for AI that follows a system from design to deployment, close in spirit to MRM. The NIST AI Risk Management Framework (2023) offers a voluntary structure of govern, map, measure and manage ([[risk-frameworks]]).

**Documentation.** Mitchell and colleagues (2019) proposed "model cards", short documents that record what a model is for, how it was evaluated and where it should not be used, which fit naturally into an inventory ([[model-cards]]).

**Generative AI and agents.** Language models strain the old approach. They are general-purpose, so the "approved use" is hard to bound; their outputs vary from run to run; they are often supplied by third parties who disclose little; and an agent can act. Regulators and banks are extending model risk rules to cover them, adding controls such as test sets and automated judges for evaluation, guardrails, human review, logging and strict limits on tools ([[evals]], [[guardrails]], [[agent-evals]], [[human-in-loop]]). It is open how to validate a system whose behaviour depends on a prompt that may change weekly.

Open: how to validate and tier general-purpose models; what independent challenge means when the builder is a provider who will not share details; how to scale reviews as the number of models and agents grows; and how to monitor models continuously instead of at yearly reviews.

?? What did the Basel-style backtest in the worked example show about a correct model with a 1% exception rate?
- It can never have five exceptions.
- *Five or more exceptions in 250 days happens by chance about 11% of the time, so a yellow result is a warning, not proof.
- Exactly 2.5 exceptions must occur.
- Any exception proves the model is wrong.
>> Chance alone produces some bad runs, so validators set zones with known error rates.

@@ load-balancing
say: A load balancer spreads incoming requests across many copies of a service, so no single copy is overwhelmed, and it steers traffic away from copies that fail.
mixup: Load balancing is not just taking turns. Requests differ enormously in cost, especially for language models, so equal turns can leave one server swamped and another idle. The best balancers look at how busy each server really is, and sometimes at what it already holds in memory.
real: Google described Maglev in 2016, the software load balancer that runs on ordinary servers and spreads traffic arriving at many of its services. It uses a form of consistent hashing so that each connection keeps going to the same backend, and so that when one backend fails only a small part of the traffic moves. It replaced dedicated hardware balancers and could be scaled by adding machines.

## 1
A supermarket has ten checkouts. If everyone queued at checkout one, it would be mobbed while the others sat empty. A person at the entrance who points each arriving customer to a short queue keeps everyone moving.

If a checkout breaks down, the person stops pointing customers to it, and nobody is stranded.

A **load balancer** is that person for a computer service. Many users send requests at once. Rather than one machine answering them all, there are several identical copies, and the load balancer sends each request to one of them, keeping the work spread evenly. If a copy stops responding, the balancer stops sending it work.

Users see one address and one service, and never know that many machines are behind it.

?? What are the two main jobs of a load balancer?
- Storing data and making backups.
- *Spreading requests across copies and avoiding copies that have failed.
- Encrypting passwords and counting users.
- Training the model and sending bills.
>> It shares out the work and routes around failures.

## 2
A **load balancer** sits in front of a group of identical servers, receives each request, and forwards it to one of them. Users send requests to one name ([[dns-tls]]), and the balancer distributes them.

**Why.**

- **Capacity**: one machine cannot serve millions of users; many can.
- **Availability**: if a server fails, others continue. Health checks detect dead servers and remove them.
- **Maintenance**: you can update servers one at a time, with no downtime ([[canary]]).
- **Scale**: add or remove copies as demand changes ([[autoscaling]]).

**Levels.**

- **Layer 4** balancers work on connections (addresses and ports): fast and simple.
- **Layer 7** balancers read the request itself (the web address, headers, sometimes the body) and can route by path, user or model name ([[http-json]]). They also often end the secure connection.

**Common ways to choose a server.**

- **Round robin**: take turns.
- **Least connections**: pick the server with the fewest requests in progress.
- **Weighted**: send more to bigger machines.
- **Power of two choices**: pick two servers at random and send to the less busy.
- **Hashing**: send the same user or key to the same server, which keeps caches useful.

**Where you meet it.** Every large web service, and every popular AI service that spreads requests across many GPU servers ([[model-api]], [[model-servers]]).

**What it is not.** It is not an [[apis|API]] gateway (which adds authentication, quotas and routing rules, [[gateway]]), though the two are often combined. It is not [[autoscaling]], which changes how many copies exist, although they work together. And it does not make a slow service fast; it spreads the work.

**How to think about it.** The balancer is where the idea "many copies" becomes real. Its choice rule matters most when requests vary in cost. For language models, one request may take 50 ms and another 30 seconds, and the balancer needs a good guess of how loaded each server is. A smarter balancer can also route each request to the server that already holds its cached context, saving much of the work ([[kv-cache]]).

?? Why can plain round robin work badly for language-model requests?
- It sends requests to the wrong country.
- *Requests vary hugely in cost, so equal turns can leave one server swamped and another idle.
- Round robin cannot count past ten.
- It always sends everything to one server.
>> Taking turns assumes every request costs the same, which is not true here.

## 3
**Round robin versus least-loaded, by hand.** Two servers, six requests that arrive together, with processing times in seconds: 8, 1, 8, 1, 8, 1.

**Round robin** gives requests 1, 3, 5 to server 1 and 2, 4, 6 to server 2:

- Server 1: $8 + 8 + 8 = 24$ seconds of work.
- Server 2: $1 + 1 + 1 = 3$ seconds.

The last user waits 24 seconds, while server 2 sits idle after 3.

**Least loaded** (give each request to the server with less work so far):

- Request 1 (8) goes to server 1: loads 8 and 0.
- Request 2 (1) goes to server 2: 8 and 1.
- Request 3 (8) goes to server 2 (load 1 is less than 8): 8 and 9.
- Request 4 (1) goes to server 1: 9 and 9.
- Request 5 (8) goes to server 1 (tie, take the first): 17 and 9.
- Request 6 (1) goes to server 2: 17 and 10.

The busiest server finishes at 17 seconds, against 24 for round robin. The work is spread more evenly: 17 and 10 against 24 and 3.

**The cheap trick: two random choices.** Checking every server's load costs a lot with thousands of servers. Picking just two at random and sending to the less loaded works almost as well. In a simulation of 100,000 requests onto 1,000 servers (so an average of 100 each), purely random choice gave one server around 135 requests (a typical run), while the two-choices rule gave a maximum of 102, very close to the ideal 100.

**Failing servers.** If one of 10 servers dies and the balancer notices after 3 failed health checks, 5 seconds apart, then for about 15 seconds roughly 10% of requests may fail. Sending health checks more often, retrying on another server and removing a server at the first failure all shorten that window.

?? In the hand example, what is the finishing time of the busiest server under round robin?
- 3 seconds
- 17 seconds
- *24 seconds
- 8 seconds
>> Server 1 gets all three 8-second requests.

## 4
```nginx
upstream fraud_api {
    least_conn;                                   # pick the server with the fewest active requests
    server 10.0.0.11:8080 max_fails=3 fail_timeout=10s;
    server 10.0.0.12:8080 max_fails=3 fail_timeout=10s;
    server 10.0.0.13:8080 max_fails=3 fail_timeout=10s backup;
    keepalive 64;
}
server {
    listen 443 ssl;
    location /v1/score {
        proxy_pass http://fraud_api;
        proxy_http_version 1.1;          # needed for upstream keepalive
        proxy_set_header Connection "";
        proxy_next_upstream error timeout http_502 http_503;   # retry on another server
        proxy_connect_timeout 1s;
        proxy_read_timeout 2s;
    }
}
```

```python
# Power of two choices, in a few lines
import random
def pick(servers, load):
    a, b = random.sample(servers, 2)
    return a if load[a] <= load[b] else b
```

**Practical points.**

- **Health checks**: shallow ones ("the port is open") are cheap but miss broken models; deep ones ("a test prediction works") catch more. A server still loading a model should be marked not ready.
- **Stickiness**: only if you must (a session stored in memory). Better, keep servers stateless ([[state-store]]).
- **Connections vs requests**: gRPC and HTTP/2 reuse one long connection for many calls. A balancer that spreads *connections* sends all of one client's calls to one server; use one that spreads *requests* ([[rest-grpc]]).
- **Retries**: retry only safe calls, with limits and a little random delay, or a slow service will be flooded by retries (a "retry storm").
- **Draining**: before removing a server, stop sending new requests and let current ones finish.
- **Where**: cloud load balancers (AWS ALB/NLB), NGINX, HAProxy, Envoy and service meshes, and Kubernetes services and ingress ([[kubernetes]]).
- **For language models**: balance by estimated cost (prompt length, expected output), by queue depth, and by cache: systems that reuse the stored context of earlier requests (as in SGLang's RadixAttention, Zheng and colleagues, 2023) gain a great deal when requests with the same opening text reach the same server ([[kv-cache]], [[caching]]). Pure cache affinity can overload one server, so real policies weigh cache hits against load.
- **Spread across failure zones**: place copies in several zones so that one outage does not take all ([[disaster-recovery]]).

**Failure modes.** The balancer itself as a single point of failure (run several); uneven load from a few very heavy requests; health checks that flap; a bad version spreading to all copies at once ([[canary]]); and hidden hot spots with hashing.

?? Why is "the port is open" a weak health check for a model server?
- Ports are never open.
- *The process might be running but the model not loaded or broken, so it would still receive traffic it cannot serve.
- It is too slow.
- Health checks must not use ports.
>> A deeper check that runs a test prediction shows whether the server can really answer.

## 5
**Theory.** Azar, Broder, Karlin and Upfal (1994) and Mitzenmacher (2001) analysed the "power of two choices": throwing $n$ balls into $n$ bins at random gives a fullest bin that holds on the order of $\log n / \log\log n$ balls, but choosing the emptier of two random bins brings that down to about $\log\log n$, an exponential improvement from one extra look. Karger and colleagues (1997) introduced consistent hashing, which lets servers be added and removed with little reshuffling and is behind many caching and balancing designs.

**Practice at scale.** Eisenbud and colleagues (2016) described Maglev, Google's software balancer, and the engineering needed to run it at line speed on commodity machines, with hashing that keeps connections on the same backend even as servers change.

**Language models.** For models, balancing depends on state. A server that already holds the stored attention cache for a conversation's opening can skip most of the work for the next turn ([[kv-cache]]). The best choice therefore weighs load against cache. Patel and colleagues (2024), in the Splitwise paper, studied production traces from Azure and showed that the prompt-reading and answer-writing phases stress hardware differently, which motivates separating them ([[prefill-decode]], [[disaggregated]]). Balancers must also cope with unequal request cost, queues that span several stages, and routes between different models ([[model-routing]]).

**Agents.** Agents hold sessions, call tools and may run for minutes or hours, so balancing them is closer to scheduling: where do sessions live, how are they moved when a server is drained, and how are bursts of tool calls absorbed ([[agent-runtime]], [[queues]])?

Open: predicting a request's cost before it runs, such as the length of an answer; balancing across GPUs, racks and regions with cache locality in mind; and fair sharing among many customers on the same fleet.

?? What does the "power of two choices" result say?
- Two servers are always enough.
- *Choosing the less loaded of two random servers greatly reduces the worst imbalance compared with picking one at random.
- Random choice is always best.
- Hashing is unnecessary.
>> One extra random look turns a poor balance into an almost ideal one.

@@ load-testing
say: Load testing sends realistic and extreme amounts of traffic at a service before launch, to find where it slows down or breaks and to check that it meets its targets.
mixup: Load testing is not running a few requests to see that it works, and the average response time is not the result that matters. What matters is how the slowest requests behave as load rises, and whether the test traffic resembles the real traffic in volume, variety and timing.
real: When HealthCare.gov, the US health-insurance website, opened on 1 October 2013, it failed under the number of visitors, with long delays and errors, and very few people could complete an application in the first days. Later government reviews, including one by the Government Accountability Office, found that the project ran on a compressed schedule and that a key readiness check of performance was put off until weeks before launch.

## 1
Before opening a new bridge, engineers drive heavy trucks over it, many at once, and watch how much it bends. They would rather find the weak point on test day than on a Friday evening with thousands of cars.

**Load testing** does this for a computer service. Before real users arrive, a program pretends to be thousands of them. It sends request after request, more and more each minute, and records how quickly the service answers and when it starts to struggle or fail.

The test tells you things you cannot know by thinking: "this service is fine up to 400 users a second, and at 500 it slows to a crawl". Then you can fix the weak spot, add machines, or set limits, before launch day.

?? What is the main goal of a load test?
- To make the service faster by itself.
- *To find out how much traffic a service can take and where it starts to fail, before real users do.
- To count the users.
- To train the model.
>> It gives an honest answer to "what happens when it gets busy?" in a safe setting.

## 2
A **load test** applies controlled, simulated traffic to a service while measuring its behaviour ([[model-api]]).

**Kinds of test.**

| Test | What it does | Question it answers |
|---|---|---|
| **Load** | Expected peak traffic, held for a while | Do we meet our targets on a busy day? |
| **Stress** | Increase until it breaks | Where is the limit, and how does it fail? |
| **Spike** | Sudden jump in traffic | Can it cope with a surge, and recover? |
| **Soak** | Moderate load for hours or days | Are there leaks or slow decay? |
| **Capacity** | Step up by stages and record each | How many servers do we need? |

**What you measure.** Throughput (requests per second), latency at percentiles (median, 95th, 99th), error rate, and resource use (CPU, memory, GPU, queue length). You compare them with the targets in your [[slos|service-level objectives]].

**Where you meet it.** Before every launch of a model service, before big events, and when design or hardware changes. AI services add their own: GPU memory, batching behaviour, the length of prompts and answers, and cost per request ([[model-servers]], [[unit-economics]]).

**What it is not.** It is not functional testing (does it give right answers?), nor a [[shadow|shadow run]] with real traffic, nor [[chaos|chaos testing]], which breaks parts on purpose to test resilience (though it often runs together with load). And it is not a guarantee: it tests the situations you imagined.

**How to think about it.** Every service has a **knee**: below it, latency is steady; above it, latency climbs steeply, because requests start to queue. Load testing finds the knee. Everything you plan, from [[autoscaling]] thresholds to the number of servers behind a [[load-balancing|load balancer]], should sit comfortably below it. The idea ties together capacity and the promises you have made ([[slos]]).

?? What is the "knee" of a service?
- A part of the server.
- *The load level above which latency climbs steeply because requests begin to queue.
- The first request of the day.
- A kind of cache.
>> Beyond the knee, small increases in traffic cause large increases in delay.

## 3
**The knee, by hand.** A simple model of one server that can handle $\mu = 100$ requests per second, with random arrivals at rate $\lambda$. The average time a request spends in the system (waiting plus being served) is

$$W = \frac{1}{\mu - \lambda}$$

| Arrival rate $\lambda$ | Utilisation | Average time $W$ |
|---|---|---|
| 50 / s | 50% | 0.02 s (20 ms) |
| 80 / s | 80% | 0.05 s (50 ms) |
| 90 / s | 90% | 0.10 s (100 ms) |
| 95 / s | 95% | 0.20 s (200 ms) |
| 99 / s | 99% | 1.00 s |

From 50% to 90% load the delay rose five times; from 90% to 99% it rose ten times more. This is why services should run at well under their maximum: queues grow explosively near the limit.

**How many requests are in flight? Little's law.** The average number of requests in the system equals the arrival rate times the average time each takes: $L = \lambda W$.

- At 200 requests a second and 0.25 s each: $L = 200 \times 0.25 = 50$ requests in flight.
- If latency rises to 2 s under load: $L = 200 \times 2 = 400$. With only 64 worker slots, 336 requests are queued or refused. That is how a slow dependency becomes an outage.

**Sizing.** If one server holds 90 requests a second at a good latency, and the peak is 1,000, then $1000/90 \approx 11.1$, so you need 12 servers, plus spares for failure and for headroom: say 15.

**Percentiles.** If 100 test requests take 100 ms except one that takes 5,000 ms, the average is 149 ms but the 99th-percentile latency is the slowest request. Report percentiles.

?? Using the formula W = 1/(μ − λ) with μ = 100, what is the average time at λ = 90 per second?
- 0.01 s
- 0.02 s
- *0.10 s
- 1.00 s
>> 1/(100 - 90) = 0.1 seconds, five times the delay at 50% load.

## 4
```python
# locustfile.py: a user who scores payments
from locust import HttpUser, task, between
import random

class Scorer(HttpUser):
    wait_time = between(0.5, 1.5)               # think time between requests

    @task
    def score(self):
        self.client.post("/v1/score", json={
            "amount": round(random.lognormvariate(4, 1), 2),   # realistic spread, not one fixed value
            "country": random.choice(["AE", "GB", "US", "IN"]),
            "hour": random.randint(0, 23),
        })
```

```
locust -f locustfile.py --headless -u 500 -r 50 -t 10m --host https://staging.example.com
# 500 simulated users, adding 50 per second, for 10 minutes
```

**Tools.** Locust (Python), k6 (JavaScript), JMeter and Gatling, wrk and wrk2 for raw HTTP, ghz for gRPC. For language models, tools such as NVIDIA's GenAI-Perf and the benchmark scripts that ship with vLLM measure time to first token and output speed under load.

**Make the test realistic.**

- **Real data shapes**: vary inputs as production does. A model server fed the same request again and again may hit a cache, and look much faster than it will in life. For language models, use a realistic mix of prompt and answer lengths; long ones dominate cost.
- **Realistic arrivals**: users arrive at random, not in lock-step. Prefer an **open** workload, where new requests arrive at a set rate regardless of how slow the service is. A **closed** workload (a fixed number of users who wait for each reply) slows down its own sending when the service slows, and so hides the overload (Schroeder, Wierman and Harchol-Balter, 2006).
- **Coordinated omission**: if the test tool waits for a slow reply before sending the next request, it fails to record the delay that the skipped requests would have had, understating tail latency. Tools such as wrk2 and k6's constant-arrival-rate executor avoid this.
- **Production-like environment**: same instance types, GPUs, settings and network; test against a staging copy, not production, unless you know the risks.
- **Warm up** first, then measure; include cold starts if you scale to zero ([[scale-to-zero]]).
- **Watch dependencies**: databases, feature stores and third-party APIs often break first. Do not hammer someone else's service ([[rate-limits]]).
- **Find the bottleneck**: pair load tests with [[profiling]] and [[tracing]].
- **Automate**: run a small load test in the release pipeline and fail the build if the 99th percentile worsens ([[ci-cd]], [[eval-ci]]).

**Failure modes.** Testing from one machine that becomes the bottleneck; averages instead of percentiles; ignoring errors under load; unrealistic data; and tests of one endpoint while the real mix is varied.

?? Why can a closed workload of a fixed number of waiting users hide overload?
- Closed workloads use too much memory.
- *Users wait for each reply, so when the service slows down the test sends fewer requests, and the overload is under-reported.
- They always send too many requests.
- They only test the database.
>> Real users do not wait politely for a slow service; new ones keep arriving.

## 5
**Theory and method.** Little's law (Little, 1961) and queueing theory explain the knee; Harchol-Balter's book on performance modelling is a standard text. Schroeder, Wierman and Harchol-Balter (2006) showed that the choice between open and closed workload models can change conclusions about scheduling and performance, and that many benchmarks used the wrong one. Gil Tene's work on coordinated omission showed how common test tools underreport the worst delays. Dean and Barroso (2013) explained why tail latency dominates in systems that fan a request out to many servers ([[slos]]).

**Language models.** An LLM request is a prompt of some length followed by a stream of tokens, so cost varies enormously and the best measures are time to first token, time per token, and "goodput", the rate meeting both targets (Zhong and colleagues, 2024). A good test needs a realistic mix of prompt and answer lengths, and a realistic pattern of arrivals, which is bursty. Patel and colleagues (2024) published analysis of production traces from Azure to show how real request lengths and timing look. Public traces of real language-model use make it possible to replay realistic bursts in a test. Memory for the context cache is often the limit, not compute ([[kv-cache]], [[throughput]]).

**Agents.** Agents add long sessions, many tool calls per task, retries, and external services with their own limits. A load test must model whole tasks, not single requests, and must avoid flooding real tools ([[agent-runtime]], [[sim-tests]]).

**Testing in production.** Some teams run controlled load tests, or deliberate failure injection, in production, with strict limits, because staging never matches it perfectly ([[chaos]], [[canary]]).

Open: realistic synthetic workloads for models whose cost depends on content; predicting capacity from small tests; load-testing nondeterministic agents; and getting cost, quality and speed into one test ([[quality-cost-speed]]).

?? What does Little's law say?
- Latency equals throughput.
- *The average number of requests in the system equals the arrival rate times the average time each spends there.
- Servers always run at 50%.
- Queues never grow.
>> L = λW links how many requests are in flight to how fast they arrive and how long they take.
