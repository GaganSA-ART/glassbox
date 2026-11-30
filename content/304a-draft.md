@@ batch-online
say: You can predict for everyone ahead of time in one big batch, or for one request the moment it arrives; the choice shapes the whole system.
mixup: Real time does not mean better. It means faster to answer and harder to run. If nobody needs the answer right now, a batch job is cheaper, simpler and easier to check.
real: In April 2024 OpenAI launched a Batch API for its language models. You upload a file of requests, and the results come back within 24 hours at half the usual price. The trade is plain: accept waiting, and bulk work costs far less. Other providers have since offered similar batch services.

## 1
Think of a school kitchen. One way to feed 600 children is to cook everything at 6 a.m., pack it into trays, and hand out a tray when each child arrives. That is a **batch**: lots of work done together, ahead of time, cheaply. The food may be a few hours old by lunchtime, but nobody waits.

The other way is a food stall. Each customer asks, and a cook makes their meal on the spot. That is **real time**: fresh and personal, but you need a cook ready all day, and a rush of customers means a queue.

Models face the same choice. A bank can score every customer's credit risk overnight and store the answers. But a card payment needs a fraud verdict in a fraction of a second, so it cannot wait for tonight's run.

Choosing between these two ways of serving predictions is the idea of **batch or real time**.

?? A shop wants to email every customer a personalised offer each Monday. Which approach fits?
- Real time, because emails are urgent.
- *Batch, because the offers can be prepared ahead for everyone at once.
- Neither can work.
- Real time, because batch is always slower to build.
>> Nobody is waiting on any single offer, so doing all the work together in advance is cheaper and simpler.

## 2
**Batch prediction** runs a model over a large table of inputs on a schedule and stores the answers for later use. **Online prediction**, also called real-time or on-demand, runs the model for one input at the moment someone asks, usually through a [[model-api|model behind an API]], and returns within a time limit of milliseconds to seconds.

The difference is mainly about **when the input is known** and **how fast the answer is needed**.

- **Batch**: inputs exist before anyone asks (a customer table). Answers can be a few hours old. You care about [[throughput]]: how many rows per hour.
- **Online**: the input only exists now (this card payment, this typed question). You care about [[latency]]: how long one answer takes, including the slowest few.

**Why it matters.** The choice decides your infrastructure. Batch needs a [[scheduling|scheduler]] and storage. Online needs servers that are always on, headroom for busy moments, and fast access to fresh data. Online costs more per prediction and fails in more ways, because a slow answer hurts a real person at that moment.

**What it is not.** It is not a choice of model. The same model can run both ways. It is also not all or nothing: many systems do both.

**How to think about it.** Ask one question: what is the cheapest moment at which the answer could be ready? Move work earlier, to batch, whenever the input is known early. Keep only the part that truly depends on "now" in the live path. A common design precomputes heavy things overnight, such as customer features ([[feature-store]]), and does only a small final calculation live. This idea is the first fork when you serve a model, and [[batch-api]] shows it again for language models.

?? What most decides whether a prediction can be batched?
- How large the model is.
- *Whether the input is known ahead of time and the answer can wait.
- Which programming language is used.
- Whether the model is accurate.
>> If the input exists early and nobody waits, the work can be done in bulk beforehand.

## 3
**Costing both ways by hand.** Suppose a model takes 2 milliseconds to score one customer, and you have 10 million customers.

**Batch.** Total work is $10{,}000{,}000 \times 0.002 = 20{,}000$ seconds, about 5.6 hours on one processor core. Split across 20 cores, that is about 17 minutes. You rent the machines for under an hour a night.

**Online.** Say a fraud check must answer within 50 milliseconds, and the busiest moment brings 500 payments a second.

- Work per second: $500 \times 0.002 = 1$ core-second per second, so at least one core is busy all the time.
- Real systems keep far more than that, because requests arrive in bursts. With 4 cores the load is 25%, which leaves room for spikes.
- Those servers run all day and night, even at 3 a.m. when almost no one pays.

| | Batch | Online |
|---|---|---|
| Compute used | 20,000 core-seconds, once a night | Idle capacity kept 24 hours a day |
| Freshness | Up to 24 hours old (average 12) | Current to the moment |
| Speed that matters | Total job time | Time per request, including the slowest |
| Failure | A night's run is late, rerun it | A real customer sees an error |

**The staleness cost.** A score made at 02:00 and used at 16:00 is 14 hours old. For a credit limit that is fine. For "is this card being used by a thief right now?" it is useless, because the thief's first purchase is the information.

**A middle path.** Precompute slow-changing facts in batch (the customer's average spend over 90 days) and combine them with a fast live fact (this purchase's amount) in the online step.

?? A batch scores 10 million rows at 2 milliseconds each. About how long does it take on one core?
- 20 seconds
- 33 minutes
- *About 5.6 hours
- About 20 days
>> 10 million × 0.002 s = 20,000 seconds, which is about 5.6 hours.

## 4
**Batch with a table.**

```python
import pandas as pd, joblib
model = joblib.load("model.joblib")
df = pd.read_parquet("customers.parquet")
for i in range(0, len(df), 100_000):                    # score in chunks
    part = df.iloc[i:i + 100_000].copy()
    part["score"] = model.predict_proba(part[FEATURES])[:, 1]
    part.loc[:, ["customer_id", "score"]].to_parquet(f"scores/part_{i}.parquet")
```

**Online with an endpoint.**

```python
from fastapi import FastAPI
app = FastAPI()
@app.post("/score")
def score(x: Payment):
    feats = fetch_features(x.customer_id) | x.to_features()   # precomputed + live
    return {"fraud_probability": float(model.predict_proba([feats])[0, 1])}
```

**What changes in practice.**

- **Same code, two paths.** The most common bug is computing features one way in batch and another way online, giving [[train-serve-skew]]. Share one function for both.
- **Batch size.** Models run far faster on many rows at once. Online serving often groups requests for a few milliseconds to get that benefit ([[batching]]).
- **Tail latency.** Averages hide pain. Track the 95th and 99th percentile response time ([[latency]]).
- **Backfill and retries.** Batch jobs should be safe to rerun: write results by partition and replace the whole partition, so a rerun never double counts.
- **Streaming** sits between the two: events are processed as they arrive, in seconds, without a user waiting on an answer ([[event-streaming]], [[queues]]).

**Choosing.**

| Need | Pick |
|---|---|
| Answer needed in under a second, input only known now | Online |
| Input known earlier, answer used later | Batch |
| Heavy features, tiny final step | Batch features plus online scoring |
| Huge volume, no one waiting | Batch, ideally on cheap spare capacity |

**Debugging.** If online scores differ from batch scores for the same customer, log the exact feature values used in each path and compare them column by column.

?? Why is it risky to write feature code separately for the batch job and for the live endpoint?
- Batch code is always slower.
- *The two versions can drift apart and produce different features, so live scores differ from what the model was trained on.
- Live endpoints cannot use features.
- It makes the model larger.
>> A feature computed two ways is two different features, which causes training-serving skew.

## 5
**Two paths, or one.** Marz's "lambda architecture", described in the early 2010s, ran a slow accurate batch layer and a fast approximate layer side by side, merging their results. Critics, notably Jay Kreps in 2014, argued that keeping two code paths in step is costly and proposed treating everything as a stream that can be replayed. Many teams now use one engine for both.

**Micro-batches.** Zaharia and colleagues (2013) built Spark's streaming on "discretised streams", cutting a stream into tiny batches, so one engine could serve both styles at a cost of a little delay.

**Language models.** Online serving of language models gains from continuous batching, where new requests join a running batch at each generation step. Yu and colleagues (2022) described this as iteration-level scheduling in the Orca system. Providers' batch APIs go the other way: by accepting a delay of hours, they can fill idle capacity and pass the saving on ([[batch-api]], [[serving-engines]]).

**Where it is heading.** Systems increasingly mix the two, serving simple cases from precomputed answers or caches and sending only hard cases to live computation ([[caching]], [[semantic-cache]]).

Open: how to guarantee that the features a model sees live are exactly the ones it was trained on, and how to price the value of freshness against its cost.

?? What did providers' batch APIs for language models trade away to be cheaper?
- Accuracy of the answers.
- *Speed: the results come back within hours instead of immediately.
- The size of the prompts.
- The ability to use any model.
>> Accepting a delay lets the provider run requests when capacity is spare, so the price falls.

@@ model-registry
say: A model registry is a catalogue of trained models, with each version's data, metrics and approvals, so everyone knows which model is live and where it came from.
mixup: A registry is not just a folder of model files. A file tells you nothing. A registry also records who trained it, on which data, how well it scored, who approved it, and which version is running now.
real: In April 2011 the US Federal Reserve and the Office of the Comptroller of the Currency issued supervisory guidance on model risk management, known as SR 11-7. It expects banks to keep a complete inventory of the models they use, with documentation and validation for each. For banks, a model registry is how that expectation is met in practice.

## 1
Imagine a library where every book is just a title written on a spine. Someone returns a book with torn pages, and nobody knows which edition it was, who borrowed it last, or whether a newer copy exists. Chaos.

Now imagine a proper library catalogue. Each book has an edition number, a date, a note on its condition, and a record of who has it. You can find any copy and know exactly what you are holding.

A **model registry** is that catalogue for trained models. Every time a team trains a model, they file it with a version number and a record: when it was made, what data it learned from, how well it scored, and whether someone approved it. One entry is marked as the one in use.

When something goes wrong, you can answer three simple questions: which model is running, where did it come from, and what was the one before it?

?? What problem does a model registry solve?
- It makes models more accurate.
- *It makes it clear which model version is in use and where it came from.
- It trains models faster.
- It stores customer data.
>> Without a record of versions and origins, nobody can be sure what is running or reproduce it.

## 2
A **model registry** is a shared catalogue of trained models. For each model it keeps:

- **Versions**: version 1, 2, 3, each saved as a file or bundle you can [[save-load|load again]].
- **Lineage**: the code, settings and the exact [[data-versioning|data version]] used to train it.
- **Metrics**: how it scored on the agreed tests ([[metrics]]).
- **Status**: for example "candidate", "approved", "in production", "retired".
- **Approvals and notes**: who signed it off, and what it is for and not for ([[model-cards]]).

**Why it matters.** Models change often, and several can exist at once. A registry stops the usual mistakes: deploying the wrong file, being unable to reproduce last month's result, or being unable to tell an auditor what was live on a given day. For regulated firms it is a legal necessity as much as a tool ([[model-risk]]).

**What it is not.** It is not [[experiment-tracking]], which logs every training attempt, good or bad, while experimenting. The registry holds only the few models worth keeping and using. It is also not the serving system itself, though serving reads from it.

**How to think about it.** A registry is the single source of truth between "we trained something" and "customers are using something". It joins the earlier ideas: [[save-load]] gives it the files, [[data-versioning]] gives it the data lineage. And it feeds the later ones: [[rollback]] means pointing production back at an earlier registered version, [[model-risk]] needs the approval trail, and [[disaster-recovery]] needs every model to be recoverable.

?? What is the difference between experiment tracking and a model registry?
- They are the same thing.
- *Tracking logs every training attempt; the registry holds the chosen models, with their status and approvals.
- The registry is only for images.
- Tracking is used after launch only.
>> Experiments are many and messy; the registry is the short, controlled list of models that matter.

## 3
**A made-up registry for a fraud model.**

| Version | Trained on | AUC | Fairness check | Status |
|---|---|---|---|---|
| 1 | data v12 | 0.88 | passed | retired |
| 2 | data v14 | 0.91 | passed | production |
| 3 | data v15 | 0.92 | failed | rejected |
| 4 | data v16 | 0.93 | passed | candidate |

Version 3 scored best so far but failed a fairness check, so it never reached production. The registry kept the reason.

**A promotion rule written down.** A candidate may replace production only if:

1. its AUC beats production by at least 0.005, and
2. it passes the fairness and data checks, and
3. a named person approves.

Version 4: $0.93 - 0.91 = 0.02 \ge 0.005$, checks passed, awaiting approval. Once approved, the registry moves the "production" label from version 2 to version 4. Version 2 stays on file as the model to return to.

**Answering an audit question.** "What model decided this payment on 3 March?" The serving log says version 2. The registry says version 2 was trained on data v14 with code at a named commit, scored 0.91, and was approved by a named person. Every link in the chain has a record.

**Why labels beat file names.** If the serving code loads "the model labelled production", changing which version is live is one edit in the registry, with no redeploy of code and no hunting for files named `final_v2_real.pkl`.

?? In the table, why did version 3 never reach production despite the best AUC?
- AUC does not matter.
- *It failed the fairness check, so the rules did not allow promotion.
- It was too old.
- It was trained on too little data.
>> Promotion needs every check to pass, not just the highest metric.

## 4
```python
import mlflow
from mlflow.tracking import MlflowClient

with mlflow.start_run() as run:
    mlflow.log_params({"data_version": "v16", "max_depth": 6})
    mlflow.log_metric("auc", 0.93)
    mlflow.sklearn.log_model(model, "model", registered_model_name="fraud-detector")

client = MlflowClient()
client.set_registered_model_alias("fraud-detector", "champion", version=4)
live = mlflow.pyfunc.load_model("models:/fraud-detector@champion")  # serving loads by alias
```

**Tools.** MLflow Model Registry (open source), Amazon SageMaker Model Registry, Google Vertex AI Model Registry, Azure Machine Learning, Weights & Biases, and the Hugging Face Hub for shared models. Older MLflow versions used fixed stages such as "Staging" and "Production"; newer ones favour flexible aliases and tags.

**What to store beyond the file.**

- Code commit, library versions and the container image ([[reproducible]]).
- Data version and the feature definitions.
- Metrics overall and on important slices ([[ml-tests]]).
- Intended use, known limits, owner and review date.
- A hash of the file, so tampering or corruption is detectable ([[model-signing]]).

**Failure modes.**

- **Registry and reality disagree.** Someone deploys by hand. Fix: serving may only load from the registry, and the serving system logs the version with every prediction.
- **Orphans.** Models nobody owns pile up. Give each an owner and a review date.
- **Metrics that are not comparable.** Different test sets for each version make rankings meaningless. Record the evaluation set version too ([[golden-sets]]).
- **Access.** Anyone who can change "production" can change what customers see, so treat that right like deployment rights ([[access-control]]).

?? Why should serving code log the registry version with every prediction?
- To make predictions faster.
- *So any decision can later be traced to the exact model that made it.
- To reduce the model's size.
- Because registries cannot store metrics.
>> Traceability is only complete if each prediction records which version produced it.

## 5
**Research roots.** Vartak and colleagues (2016) described ModelDB, an early system for tracking and managing machine learning models and their metadata. MLflow, released in 2018 by Databricks, made registries and tracking common practice. Mitchell and colleagues (2019) proposed "model cards", short standard documents describing a model's intended use, data and performance across groups, which many registries now attach to each entry.

**Regulation.** SR 11-7 (2011) set the bank expectation of a model inventory with validation. The EU AI Act, in force since 2024, asks providers of high-risk systems to keep technical documentation and logs, which a registry helps to supply ([[ai-law]], [[audits]]).

**Beyond models.** With language models, the thing that changes is often not a trained model but a prompt, a retrieval setup, a fine-tuned adapter or an agent configuration. Registries are growing to hold all of these as versioned, approved, rollback-able artefacts ([[prompt-versioning]], [[ai-bom]]).

**Supply chain.** Models downloaded from public hubs can hide malicious code in some file formats, so registries increasingly check signatures and scan files ([[model-signing]], [[supply-chain]]).

Open: how to version and approve systems made of many moving parts, a model plus prompts plus tools plus data, as one unit; and how to keep registry records honest when training happens across many teams.

?? What is new about what registries are asked to hold today?
- Only the training data.
- *Prompts, fine-tunes and agent configurations as well as models.
- Only spreadsheets.
- Nothing has changed.
>> Behaviour now depends on many versioned parts, so the catalogue has to cover all of them.

@@ ci-cd
say: Every change is tested automatically (continuous integration) and released through the same repeatable steps (continuous delivery).
mixup: CI/CD is not a tool you install. It is a habit of small, frequent changes that a machine checks and ships the same way every time. The tool only carries out the habit.
real: On 1 August 2012 the trading firm Knight Capital deployed new software by hand to its eight servers. One server was missed and kept old code. When markets opened, that server started sending huge numbers of unintended orders, and in about 45 minutes the firm lost more than $460 million, which nearly ended the company. An automated, repeatable release would have made the missed server much less likely.

## 1
Picture a bakery that supplies a hundred cafes. If each baker made bread by memory, differently each morning, quality would swing wildly. So the bakery writes a recipe, weighs ingredients, tastes a sample from every batch, and loads vans the same way each day.

**CI/CD** does this for software. Two habits are joined:

- **Continuous integration (CI)**: every time someone changes the code, a machine builds it and runs all the checks automatically. Problems are found within minutes, while the change is small and fresh in mind.
- **Continuous delivery (CD)**: once the checks pass, the change moves through the same fixed steps to reach users, with no one doing it by hand from memory.

The result is that releases become boring. That is the goal: boring is safe.

?? What is the main benefit of running checks automatically on every change?
- It makes the code shorter.
- *Mistakes are found within minutes, while the change is small and easy to fix.
- It removes the need for programmers.
- It makes the software run faster.
>> The earlier a fault is found, the cheaper it is to fix.

## 2
**Continuous integration** means developers merge small changes into the shared code often, and each change triggers an automatic build and set of [[testing|tests]]. If anything fails, the change does not go in.

**Continuous delivery** means the code that passed is always in a state that could be released, and the release itself follows an automated path: build an artefact ([[build-systems]]), put it in a test environment, run more checks, then deploy. In **continuous deployment**, the last step happens automatically too; in delivery, a person presses the button.

**Why it matters.** Without it, releases pile up into big, rare, frightening events, and a failure is hard to trace to its cause. With it, each release is small, so a failure points to one change, and fixing or reversing it is easy ([[rollback]]).

**Where you meet it.** Nearly every serious software team ships through automated pipelines, on platforms such as GitHub or GitLab ([[code-hosting]]).

**What it is not.** It is not testing alone, and it is not a promise of quality: a pipeline only catches what its tests can see. And it is not only for web apps; machine learning systems use it too ([[ml-tests]]).

**How to think about it.** A pipeline is your team's agreed definition of "good enough to ship", written as code that a machine enforces. It needs [[reproducible]] builds, because the same input must give the same output every time. It runs the [[testing]] you wrote. It is triggered by pushes and merge requests ([[code-hosting]]), and it produces the versioned artefacts from [[build-systems]]. Later ideas rely on it: [[eval-ci]] adds model evaluations as tests, [[gitops]] drives deployment from the repository, [[feature-flags]] separate releasing from switching on, and [[dora]] measures how well it works.

?? What is the difference between continuous delivery and continuous deployment?
- There is none.
- *In delivery a person approves the final release; in deployment it goes out automatically if the checks pass.
- Delivery is for hardware only.
- Deployment skips the tests.
>> Both automate the path; deployment automates the last step too.

## 3
**Why manual steps hurt.** Suppose each hand-done step in a release has a 1% chance of a slip, such as a missed file or wrong setting. Deploying to 8 servers by hand means 8 chances:

$$P(\text{at least one slip}) = 1 - 0.99^{8} \approx 0.077$$

That is a 7.7% chance of a bad release, every time. An automated script does the same step identically on all 8 machines, so the slip, if it exists, is found once and fixed for good.

**A pipeline, step by step**, with typical times for a small project:

| Step | What it does | Time |
|---|---|---|
| 1. Lint | Checks style and obvious errors | 30 s |
| 2. Unit tests | Tests small pieces | 2 min |
| 3. Build | Packages the code into an image | 3 min |
| 4. Integration tests | Tests pieces working together | 4 min |
| 5. Deploy to staging | Puts it in a safe copy of production | 1 min |
| 6. Smoke test | Checks the staging copy answers | 1 min |
| 7. Deploy to production | Releases to users, gradually | 5 min |

Total about 16 minutes. Each step stops the pipeline if it fails, so later, costlier steps never run on broken code. Steps are ordered cheapest and fastest first.

**Small changes.** If a team of 8 merges 3 changes each per day, that is 24 pipeline runs daily. Each run tests a small change, so a red result points at one author and a few lines.

?? If each of 8 manual steps has a 1% slip chance, what is the chance at least one goes wrong?
- 1%
- 8%, exactly
- *About 7.7%
- About 50%
>> 1 − 0.99^8 ≈ 0.077, a little under 8 times the single-step chance.

## 4
**A pipeline as code** (GitHub Actions):

```yaml
name: ci
on: [pull_request, push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: {python-version: "3.12", cache: pip}
      - run: pip install -r requirements.txt
      - run: ruff check .
      - run: pytest -q --maxfail=1
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - run: ./scripts/deploy.sh staging
```

**Choices that matter.**

- **Tools**: GitHub Actions, GitLab CI, Jenkins, CircleCI for pipelines; Argo CD and Flux for deploying from a repository ([[gitops]]).
- **Speed**: keep the main pipeline under about 10 to 15 minutes, or people stop waiting for it. Cache dependencies, run tests in parallel, test only what changed.
- **Same environment everywhere**: build in a container ([[docker]]) so "works on my machine" and "works in CI" mean the same.
- **Secrets**: keep passwords and keys in the platform's secret store, never in the repository ([[secrets]]).
- **Release gradually**: send a new version to a few users first, then more ([[canary]], [[feature-flags]]).

**Failure modes.**

- **Flaky tests** pass and fail at random. Teams learn to ignore red builds. Quarantine them and fix them.
- **Slow pipelines** lead to people batching changes, which brings back the big risky release.
- **Green but wrong**: weak tests let bad changes through. Track escaped bugs and add a test for each.

**For machine learning**, the pipeline also checks data and model quality ([[ml-tests]], [[eval-ci]]).

?? Why should the cheapest, fastest checks run first in a pipeline?
- Because they are the most important.
- *A failure there stops the run early, so slow and costly steps are not wasted on broken code.
- Because order does not matter.
- To make the pipeline longer.
>> Fail fast and cheaply, and only spend time on later steps when earlier ones pass.

## 5
**Origins.** Continuous integration was popularised in the late 1990s by the Extreme Programming community. Duvall, Matyas and Glover wrote "Continuous Integration" (2007), and Humble and Farley's "Continuous Delivery" (2010) described the full path from commit to release.

**Does it work?** Forsgren, Humble and Kim's "Accelerate" (2018), drawing on years of surveys of thousands of technology organisations, found that teams that release often and recover quickly from failures also tend to do better on business outcomes. This led to the four measures behind the DORA research programme ([[dora]]). The finding is correlation from surveys, not a controlled experiment.

**For AI.** A prompt, a model, a retrieval setup or an agent can change behaviour without any code changing. Teams now run "evals" in the pipeline as tests: a fixed set of questions with scoring, with a rule that a change cannot merge if the score drops ([[eval-ci]], [[evals]]). Because language model outputs vary, such tests are statistical, with thresholds and repeats, which makes flaky results harder to separate from real regressions.

**Supply chain.** Pipelines hold powerful credentials and run third-party code, so they are targets. Attacks on build systems have made signed builds and tight permissions standard practice ([[supply-chain]], [[web-security]]).

Open: how to test and release systems whose behaviour is probabilistic and depends on external models that change under you, without making releases either slow or unsafe.

?? What kind of test is needed in a pipeline for a language-model feature, as opposed to ordinary code?
- Tests are not possible.
- *Statistical evaluations with thresholds, since outputs vary from run to run.
- Tests that always expect identical text.
- Only manual reading each time.
>> Because answers vary, a pass or fail is decided by scores over many cases, not by one exact match.

@@ ml-tests
say: Machine learning systems need tests for the data, the features, the model's quality and the serving code, all run before anything ships.
mixup: A model that trains without errors is not a tested model. Ordinary code fails loudly; a model fails quietly by giving worse answers. ML tests must check quality and data, not just that the code runs.
real: In 2017 Eric Breck and colleagues at Google published "The ML Test Score", a rubric of 28 concrete tests and monitoring checks for production machine learning, grouped into data, model, infrastructure and monitoring. It was drawn from Google's experience of what goes wrong in real systems, and is still used as a checklist.

## 1
Think of a car factory. Before a car leaves, inspectors check far more than "does the engine start?" They check the paint, the brakes, the seatbelts, the lights, and that every part came from the right supplier. A car can start perfectly and still have no working brakes.

A machine learning system is the same. "The code runs" is only the engine starting. A model can run without a single error and still be wrong: trained on bad data, unfair to one group, worse than last week's model, or too slow.

**ML tests** are the inspections. Some check the data going in. Some check the model's answers. Some check the code around it. All of them run automatically before the model is allowed out.

?? A model trains with no errors and produces numbers. Is it tested?
- Yes, errors are the only thing that can go wrong.
- *No. It may still be inaccurate or unfair, which only quality and data tests would show.
- Yes, if it is fast.
- Yes, because numbers prove it works.
>> Models fail quietly: they give answers, just worse ones, so quality has to be tested directly.

## 2
**ML tests** are automatic checks that run in the [[ci-cd|CI/CD pipeline]], like ordinary software tests, but they cover four areas:

- **Data tests**: the right columns and types, no surprising gaps, values in sensible ranges, no overlap between training and test data ([[data-validation]], [[leakage]]).
- **Feature tests**: features are computed correctly, and the same way in training and serving ([[train-serve-skew]]).
- **Model tests**: quality stays above an agreed bar overall and for important groups, the model beats a simple baseline ([[baseline]]), and it behaves sensibly on hand-made cases ([[metrics]]).
- **Infrastructure tests**: the model loads, answers in time, and returns the right format ([[model-api]]).

**Why it matters.** Without them, a team ships by hope. A silent change in a data source can cut accuracy for weeks before anyone notices. Regulated firms test that models stay above agreed accuracy and fairness bars before release ([[model-risk]]).

**What it is not.** It is not [[monitoring]], which watches the live system after launch. Tests run before release, on fixed inputs; monitoring runs forever, on real traffic. You need both. It is also not the same as [[evals]] for language models, though those grew from the same idea.

**How to think about it.** An ML test turns a [[metrics|metric]] into a pass-or-fail decision. A number such as "AUC is 0.91" means nothing until someone decides "below 0.90 blocks the release". And when a test fails, finding out why is ordinary [[debugging]] with extra data to inspect. Tests make [[data-validation]] and [[model-risk]] practical.

?? What is the difference between ML tests and monitoring?
- They are identical.
- *Tests run before release on fixed inputs; monitoring watches live traffic after release.
- Tests only check speed.
- Monitoring runs before training.
>> Tests guard the door; monitoring watches the building.

## 3
**How big a test set is enough?** A model must score at least 90% accuracy to ship. On a test set of 1,000 examples it scores 92%. Is it safe?

The uncertainty in an accuracy measured on $n$ examples is about

$$\text{SE} = \sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0.92 \times 0.08}{1000}} \approx 0.0086$$

A rough 95% range is $\pm 1.96 \times 0.0086 \approx \pm 0.017$, so the true accuracy is plausibly between 90.3% and 93.7%. It clears the bar, only just.

With only 200 test examples: $\text{SE} = \sqrt{0.0736/200} \approx 0.0192$, range $\pm 0.038$, so 88.2% to 95.8%. The bar of 90% sits inside the range, so the test cannot tell. A small test set makes a quality gate meaningless ([[confidence-intervals]]).

**Group tests.** If one group has only 50 test examples, its accuracy is very uncertain. Fairness checks need enough examples per group ([[fairness]]).

**Three kinds of hand-made test** (from the CheckList idea):

| Kind | Example for a sentiment model | Expected |
|---|---|---|
| Minimum functionality | "I love this." | positive |
| Invariance | Swap "Anna" for "Omar" in a review | same label |
| Directional | Add "but it was awful" to a positive review | score does not go up |

**A regression test.** Keep a file of past mistakes, each with the right answer. Every new model must get them right. This stops old bugs coming back.

?? Why is a 200-example test set weak for a "must reach 90%" gate when the model scores 92%?
- 200 is too many.
- *The uncertainty is about ±4 points, so the true accuracy could well be below 90%.
- Accuracy cannot be measured on small sets.
- The model is overfitting.
>> The 95% range of roughly 88% to 96% includes the bar, so the result does not settle the question.

## 4
```python
# test_model.py  (run by pytest in CI)
import pandas as pd, joblib
from sklearn.metrics import roc_auc_score

model = joblib.load("candidate.joblib")
test = pd.read_parquet("test_v7.parquet")        # fixed, versioned test set

def test_schema():
    assert set(FEATURES) <= set(test.columns)
    assert test[FEATURES].isna().mean().max() < 0.02          # data check

def test_no_overlap():
    train_ids = set(pd.read_parquet("train_ids.parquet").id)
    assert not train_ids & set(test.id)                        # leakage check

def test_quality_bar():
    auc = roc_auc_score(test.label, model.predict_proba(test[FEATURES])[:, 1])
    assert auc >= 0.90

def test_slices():
    for region, g in test.groupby("region"):
        if len(g) >= 500:
            assert roc_auc_score(g.label, model.predict_proba(g[FEATURES])[:, 1]) >= 0.87

def test_latency():
    import time; t = time.perf_counter(); model.predict_proba(test[FEATURES].head(1))
    assert time.perf_counter() - t < 0.02
```

**Tools.** pytest as the runner; Great Expectations, Pandera or Deepchecks for data and model checks; CheckList for behavioural tests of language models; Evidently for drift and quality reports.

**Practical points.**

- **Fix the test set and version it** ([[data-versioning]]), so scores are comparable between runs. Fix random seeds where you can ([[reproducible]]).
- **Compare to the current production model**, not only to a fixed bar: block a release that is worse than what is live.
- **Test slices**, not just the average. A good average can hide a failing group.
- **Allow for noise.** Training is random; use a margin or repeated runs so tests do not fail by chance.
- **Test the pipeline**, not only the model: feature code, preprocessing and the serving format.

**Failure modes.** Tests that always pass because the bar is too low; tests on data that leaked from training; thresholds that nobody revisits as the business changes.

?? Why test slices of the data as well as the overall score?
- Slices are always larger.
- *A good average can hide a model that fails badly for one group or region.
- Overall scores cannot be computed.
- It makes the pipeline faster.
>> Averages mix groups together, so a weak group can disappear inside a strong total.

## 5
**A checklist.** Breck and colleagues (2017) turned practical experience at Google into 28 tests and monitoring items, and proposed scoring a system by how many it satisfies, so teams can see where production readiness is weakest. They found that many teams, including strong ones, covered few of them.

**Behavioural testing.** Ribeiro and colleagues (2020) introduced CheckList, borrowing the idea of black-box testing from software: write many small tests for specific abilities, such as handling negation or names, instead of relying on one overall score. They found serious failures in commercial and research language systems that had high headline accuracy.

**Test sets age.** Recht and colleagues (2019) rebuilt new test sets for ImageNet and CIFAR-10 by following the original collection process and found that models scored noticeably lower on the new sets, though their ranking mostly held. The result is a warning that a test set reused for years can give a flattering picture.

**Open-ended AI.** For language models, outputs are free text, so there is no single right answer to check against. Testing shifts towards model-graded evaluations, large curated question sets and adversarial testing ([[evals]], [[llm-judge]], [[red-teaming]]).

Open: how to write tests for open-ended behaviour that are cheap, repeatable and trustworthy, and how to know when a test set has stopped telling the truth.

?? What did Recht and colleagues (2019) find when they rebuilt ImageNet and CIFAR-10 test sets?
- Models scored perfectly on them.
- *Models scored noticeably lower on the new sets, a warning about reusing old test sets.
- The new sets were identical to the old ones.
- Models could not be tested on them.
>> Years of reuse can make test results look better than a model's real ability on fresh data.

@@ monitoring
say: Monitoring means watching a live model's inputs, outputs, speed and errors, with alarms that go off when something moves.
mixup: A model that passed every test before launch is not safe forever. Software breaks loudly; a model usually fails quietly, by giving worse answers while every server light stays green. Monitoring has to watch quality, not just uptime.
real: The Google book "Site Reliability Engineering" (Beyer and colleagues, 2016) describes four "golden signals" to watch for any user-facing service: latency, traffic, errors and saturation. Teams around the world use this short list as the starting point for dashboards and alerts, and machine learning systems add watches on their inputs and predictions to it.

## 1
Think of a pilot flying through cloud. She cannot see the ground, so she watches the instruments: speed, height, fuel, direction. She does not wait for a crash to learn something is wrong. A small needle moving the wrong way is the warning.

A model that is live for customers is flying through cloud too. You cannot see each answer it gives. **Monitoring** is the set of instruments: how many requests arrive, how many fail, how long answers take, what kinds of inputs come in, and what kinds of answers go out. An alarm rings when a needle moves somewhere it should not.

The point is to hear about a problem from your dashboard in minutes, not from an angry customer in weeks.

?? Why watch a model after it has passed its tests?
- Tests are always wrong.
- *The world and the data change after launch, and a model can get worse without any error message.
- Models stop working after one day.
- Monitoring makes the model more accurate by itself.
>> Tests describe the past; monitoring watches what is happening now.

## 2
**Monitoring** is collecting measurements from a running system, showing them on dashboards, and raising an **alert** when they cross a limit. For a [[model-api|model behind an API]] there are three layers.

- **Service health**: requests per second, error rate, response time, memory and processor use. Same as any web service.
- **Data health**: are the inputs like the ones the model learned from? Missing values, new categories, shifted ranges ([[drift]], [[data-validation]]).
- **Model health**: are the answers still good? The distribution of scores, and, when true outcomes arrive later, real accuracy ([[metrics]]).

**Why it matters.** Production models are watched for errors, slowdowns and odd outputs because the cost of silence is large: a fraud model that quietly stops catching fraud looks fine on every server chart.

**What it is not.** It is not the same as [[ml-tests]], which run once before release on fixed data. It is also not [[tracing]], which follows a single request through many services to find where time went; monitoring shows the shape of the whole system, tracing explains one case.

**How to think about it.** Monitoring is measuring continued after launch: the same [[metrics]] you used to judge the model, kept running. Its shape comes from the question "what would I want to know at 3 a.m.?" It uses [[anomaly|anomaly detection]] to flag what is unusual, and it is also how unfairness is caught, by splitting results by group ([[data-bias]]). Later ideas hang on it: [[drift]], [[alerting]], [[incident-response]], [[shadow|shadow deployment]] and [[train-serve-skew]] are all found by monitoring.

?? Which question is monitoring best at answering?
- Was the training data large enough?
- *Is the live system still behaving the way it did when it was launched?
- Which algorithm should we choose?
- How should we label the data?
>> It compares the present with what is expected, continuously.

## 3
**Averages hide the pain.** Ten response times in milliseconds: 20, 22, 25, 25, 28, 30, 31, 35, 40, 900.

- Mean: $1156 / 10 = 115.6$ ms. That looks poor, but nine out of ten requests were much quicker.
- Median (middle): $(28 + 30)/2 = 29$ ms. Typical request.
- 90th percentile: the 9th of ten sorted values, 40 ms.
- 99th percentile: the 10th value, 900 ms. The slowest request is the one the customer remembers.

So watch percentiles, not just the mean ([[latency]]).

**An error alert, worked through.** One minute: 1,000 requests, 5 failed. Error rate $= 5/1000 = 0.5\%$. Your limit is 2%. No alert. Next minute: 1,000 requests, 30 failed, 3%. Over the limit, but one bad minute may be noise. A common rule: alert only if the rate stays above 2% for 5 minutes in a row. That trades a few minutes' delay for far fewer false alarms.

**Alert fatigue.** If an alert fires 20 times a week and 19 are false, people stop reading it. Better to have a few alerts that always mean "act now".

**A model signal.** Suppose the fraud model flagged 2.0% of payments for months, and today flags 0.3%. No server fault, no errors. Either fraud really dropped, or the inputs changed and the model has gone blind. A change in the share flagged is an early, cheap warning, long before the confirmed fraud numbers arrive weeks later.

?? In the ten response times, what is the median?
- 115.6 ms
- *29 ms
- 900 ms
- 20 ms
>> The middle two sorted values are 28 and 30, whose average is 29.

## 4
```python
from prometheus_client import Counter, Histogram, start_http_server
REQS  = Counter("predict_requests_total", "Requests", ["status"])
LAT   = Histogram("predict_seconds", "Latency", buckets=[.005, .01, .025, .05, .1, .25, .5, 1])
SCORE = Histogram("fraud_score", "Model output", buckets=[i / 10 for i in range(11)])
start_http_server(9100)                       # Prometheus scrapes this port

def predict(x):
    with LAT.time():
        try:
            p = model.predict_proba(x)[0, 1]
            SCORE.observe(p)
            REQS.labels("ok").inc()
            return p
        except Exception:
            REQS.labels("error").inc()
            raise
```

**Tools.** Prometheus and Grafana (open source), Datadog, Grafana Cloud, OpenTelemetry for a common way to emit signals ([[tracing]]); for models, Evidently, whylogs, Arize and Fiddler add drift and quality reports.

**What to watch.**

| Layer | Signals |
|---|---|
| Service | Request rate, error rate, p50/p95/p99 latency, saturation (CPU, GPU, memory, queue length) |
| Data | Missing-value rate, new category rate, input ranges, schema errors |
| Predictions | Score histogram, share above the decision threshold, per-segment rates |
| Outcomes | Accuracy, precision and recall once labels arrive, by group ([[fairness]]) |

**Ground truth is late.** Fraud chargebacks arrive weeks later, loan defaults months later. Until then, use proxy signals: input and output distributions, and human review of a sample. When labels arrive, compute real quality and compare with the launch figures.

**Design rules.**

- Alert on symptoms customers feel (errors, slow answers), and put causes on dashboards.
- Give each alert an owner and a written first step ([[alerting]], [[slos]]).
- Keep a baseline, such as last week at the same hour, so seasonal patterns are not alarms.
- Log the model version with every prediction ([[model-registry]]).

**Failure modes.** Too many alerts; dashboards nobody opens; averages instead of percentiles; monitoring that dies with the system it watches.

?? Why watch the share of payments flagged as fraud, even when no errors appear?
- Because it is the only measure of speed.
- *A sudden change can show the inputs or model have broken, long before confirmed fraud figures arrive.
- Because flagged payments are always fraud.
- Because it replaces testing.
>> It is a cheap, immediate signal, while true labels may take weeks.

## 5
**From software to learning systems.** Beyer and colleagues (2016) set out practices for monitoring services. Machine learning adds problems they did not cover. Breck and colleagues (2019) described Google's approach to checking data going into models: validate every batch against a learned schema and flag anomalies before they poison training or serving.

**Detecting shift without labels.** Rabanser, Günnemann and Lipton (2019) compared methods for noticing that live data differs from training data, such as reducing dimensions then running statistical tests, and found that no single method wins everywhere; simple tests on the model's own output often work surprisingly well.

**Language models.** Monitoring adds new signals: hallucination rates, unsafe or off-topic answers, refusals, cost and tokens per answer, and user feedback. These are measured by sampling traffic and grading it with other models or people ([[hallucination-checks]], [[online-evals]], [[user-feedback]]). Because inputs are open-ended text, it is hard to say what "a normal input" even is.

**Agents.** When a system takes actions, monitoring must follow whole trajectories, not single answers ([[agent-tracing]], [[incident-response]]).

Open: reliable, cheap ways to measure quality of free-text answers at scale; and detecting drift in open-ended inputs, where there are no fixed columns to compare.

?? What did Breck and colleagues (2019) describe?
- A way to make models smaller.
- *Validating every batch of incoming data against a schema so bad data is caught before it reaches models.
- A new kind of neural network.
- A method for labelling images.
>> Checking data automatically at the door protects both training and serving.

@@ drift
say: The world changes after a model is trained, so its accuracy quietly decays unless someone notices.
mixup: Drift is not a bug in the code. Nothing was changed and nothing crashed. The world moved, and a model that learned the old world is now being asked about a new one.
real: In spring 2020, as people suddenly changed how they shopped, travelled and worked because of Covid-19, many deployed models began to perform badly. Fortune reported in June 2020 that at the grocery-delivery firm Instacart, the accuracy of a model predicting whether items were in stock fell from about 93% to 61% from mid-March, because customers' habits had changed so suddenly.

## 1
You learn the bus timetable in September and plan every journey by it. Months later the council changes the routes. Your plans are not stupid. They are simply built on a world that no longer exists, and every journey goes a bit more wrong without any warning.

A model is like that. It learns from data that describes how things were, up to the moment training stopped. Customers, prices, fashions, criminals and viruses all change. Slowly or suddenly, the real world drifts away from what the model learned, and its answers get worse.

This is **drift**. The dangerous part is the silence: the model keeps giving answers, with the same confidence, and nothing marks them as wrong.

?? Why does a model get worse over time even though nobody changed it?
- Its code slowly breaks down.
- *The world it predicts changes, so what it learned is out of date.
- Models forget on purpose.
- The computer wears out.
>> The model stays fixed while the world moves.

## 2
**Drift** is any change between the data a model learned from and the data it now meets, which makes its predictions less accurate. Three kinds are worth separating.

- **Data drift** (also called covariate shift): the inputs change. Customers now spend more per transaction; a new phone model sends different signals. The relationship between inputs and answers may be the same, but the model sees inputs it did not learn from.
- **Label or prior drift**: the share of each outcome changes. Fraud was 0.2% of payments and is now 0.6%.
- **Concept drift**: the relationship itself changes. Criminals adopt a new trick, so the same inputs now mean something different.

**Why it matters.** Fraud models drift as criminals change tactics, and demand models drift with seasons, promotions and rivals. Without a plan for drift, every model has a shelf life.

**What it is not.** It is not [[overfitting]] (a model that never learned the general pattern) and not a bug in [[train-serve-skew]] (where training and serving compute features differently at the same time). Drift is the world moving later.

**How to think about it.** Drift is [[generalisation]] failing slowly: a model that generalised well to the test set is only promised to work on data like the training set. Drift is spotted by [[monitoring]], and the checks are [[hypothesis-tests|significance tests]] asking "could the new data have come from the same distribution as the old?" The usual cure is [[retraining]], and drift can feed back on itself when the model's own decisions change the data ([[feedback-loops]]).

?? A fraud model's inputs look the same, but criminals now use a new trick so the same inputs mean something different. What kind of drift is this?
- Data drift only.
- *Concept drift: the relationship between inputs and the answer changed.
- Label drift only.
- It is not drift.
>> The mapping from inputs to the correct answer moved, not just the inputs.

## 3
**Measuring a shift by hand: the population stability index (PSI).** Transaction amounts in four bands. Training data (expected, $e$) and this month's data (actual, $a$):

| Band | Training $e$ | Live $a$ | $(a-e)\ln(a/e)$ |
|---|---|---|---|
| under 10 | 0.30 | 0.20 | $(-0.10)(-0.405) = 0.041$ |
| 10 to 50 | 0.40 | 0.35 | $(-0.05)(-0.134) = 0.007$ |
| 50 to 200 | 0.20 | 0.25 | $(0.05)(0.223) = 0.011$ |
| over 200 | 0.10 | 0.20 | $(0.10)(0.693) = 0.069$ |

$$\text{PSI} = 0.041 + 0.007 + 0.011 + 0.069 \approx 0.128$$

A common rule of thumb in credit risk: below 0.1 is stable, 0.1 to 0.25 is a moderate shift worth a look, above 0.25 is large. Here it is moderate: big spending is growing.

**A significance test on the same data.** Suppose the live sample is 1,000 transactions. Expected counts: 300, 400, 200, 100. Observed: 200, 350, 250, 200.

$$\chi^2 = \frac{100^2}{300} + \frac{50^2}{400} + \frac{50^2}{200} + \frac{100^2}{100} \approx 33.3 + 6.3 + 12.5 + 100 = 152.1$$

With 3 degrees of freedom the 5% limit is about 7.8, so this is far beyond chance.

**The catch.** With lots of data, even trivial shifts are "significant". So use two questions: is it statistically real, and is it big enough to matter? Often the second is answered by checking whether model quality has changed.

?? Why use an effect-size measure such as PSI as well as a significance test?
- Significance tests are never right.
- *With lots of data, tiny, harmless shifts still look significant, so you also need to know how big the shift is.
- PSI is always smaller.
- A significance test cannot use counts.
>> Significance says a shift is real; size says whether it matters.

## 4
```python
import numpy as np
from scipy.stats import ks_2samp

def psi(expected, actual, bins=10):
    edges = np.quantile(expected, np.linspace(0, 1, bins + 1))
    edges[0], edges[-1] = -np.inf, np.inf
    e = np.histogram(expected, edges)[0] / len(expected)
    a = np.histogram(actual, edges)[0] / len(actual)
    e, a = np.clip(e, 1e-6, None), np.clip(a, 1e-6, None)    # avoid log(0)
    return float(np.sum((a - e) * np.log(a / e)))

stat, p = ks_2samp(train["amount"], live["amount"])   # Kolmogorov-Smirnov test
print(psi(train["amount"], live["amount"]), p)
```

**Choosing a detector.**

| Data | Method |
|---|---|
| One numeric feature | Kolmogorov-Smirnov test, PSI, Wasserstein distance |
| One categorical feature | Chi-squared test, PSI on category shares, Jensen-Shannon divergence |
| Many features | Train a classifier to tell old from new; its accuracy is the drift score |
| Model outputs | Compare score histograms, which also reflect all inputs at once |
| Labels available later | Track real accuracy by cohort ([[metrics]]) |

**Practical points.**

- **Compare windows sensibly**: this week against the training period, and this week against last week.
- **Watch the outputs first.** A shift in scores is a cheap catch-all.
- **Seasonality** is expected change. Compare same weekday or same month a year ago.
- **Many features means many tests**, so some will fire by chance ([[multiple-testing]]). Rank by size of shift and by feature importance.
- **Ground truth lags.** Drift tests give early warning before labels confirm the damage.

**Responses**: investigate first (broken upstream data looks like drift), then retrain on recent data ([[retraining]]), reweight, or fall back to a simpler rule while you fix it.

**Failure modes.** Alerting on every tiny shift; missing slow drift because windows are compared to yesterday only; mistaking a pipeline fault for a real world change.

?? What is a sensible first step when a drift alert fires?
- Retrain immediately.
- *Check whether an upstream data fault caused it, since broken data looks like drift.
- Turn the alert off.
- Increase the learning rate.
>> Many "drifts" are really data bugs, and retraining on broken data makes things worse.

## 5
**A mature topic with open edges.** Gama and colleagues (2014) surveyed methods for adapting to concept drift in streams, such as sliding windows, ensembles that weight recent members more, and drift detectors that reset learners. Quiñonero-Candela and colleagues (2009) collected the theory of dataset shift.

**Fixing without labels.** Lipton, Wang and Smola (2018) showed that when only the mix of outcomes changes, you can estimate the new mix from a classifier's predictions on unlabelled data and correct for it, with guarantees under stated conditions.

**Testing the shift.** Rabanser, Günnemann and Lipton (2019) compared drift detection methods and found simple approaches on the model's outputs competitive with elaborate ones.

**Language models.** Lazaridou and colleagues (2021) showed that language models trained on older text got steadily worse on text from later periods, even for the same kinds of documents, so time itself is a form of drift. For chatbots, inputs are open-ended, so what "the same distribution" means is hard to define, and detecting drift in what people ask is an unsolved practical problem. Retrieval and tool use reduce the damage by moving fresh facts out of the weights ([[rag]]).

Open: telling harmful drift from harmless drift without labels; detecting drift in open-ended inputs; and updating very large models without retraining them in full.

?? What did Lazaridou and colleagues (2021) show about language models and time?
- Time has no effect on them.
- *Models trained on older text did worse on later text, so passing time is a kind of drift.
- Models improve over time automatically.
- Only small models are affected.
>> A model's picture of the world is frozen at its training date, and the world keeps moving.

@@ ab-test
say: Show a new version to some users and the old one to others, chosen at random, then compare the outcomes that matter.
mixup: An A/B test is not just "launch and see if numbers go up". Without a random split, a fixed sample size and a test of whether the gap could be chance, a rise may be caused by the calendar, the audience or luck.
real: Around 2009 a Google team, unable to choose between two blues, tested 41 shades of blue to see which performed best. The visual designer Douglas Bowman, who had joined Google as its first visual designer, left the company that March, and wrote that the habit of settling design questions with data had worn him out. The story became a famous example of testing at huge scale, and of the tension between data and judgement.

## 1
You run a lemonade stand and wonder whether a red sign sells more than a blue one. If you use the red sign on Saturday and the blue on Sunday, you learn nothing: Saturday may simply be sunnier.

A fairer plan: for every customer who walks up, flip a coin. Heads sees the red sign, tails the blue. Both signs run in the same weather, at the same time, for the same sort of customers. At the end, you compare the sales. If red wins by a lot, you can believe the sign did it.

That is an **A/B test**. Version A (the old) and version B (the new) are shown to people picked at random, and you compare an outcome you care about, such as purchases. The random choice is what makes the comparison fair.

?? Why are people assigned to version A or B at random?
- To make the test shorter.
- *So that the two groups are alike in every other way, and any difference can be blamed on the change.
- To hide the test from users.
- Because computers cannot do anything else.
>> Random assignment removes the differences between groups, leaving the change as the only cause.

## 2
An **A/B test** (a randomised controlled experiment) splits live traffic into groups: a **control** that sees the current version and a **treatment** that sees the new one. After enough users, you compare a chosen **metric** ([[metrics]]) and use a [[hypothesis-tests|significance test]] to ask whether the gap could be chance.

**The steps.**

1. Choose one main metric before you start (say, conversion), plus "guardrail" metrics that must not get worse (speed, complaints).
2. Decide how many users you need ([[power]]).
3. Assign users randomly and consistently, so each person always sees the same version.
4. Run for the planned time, then test and decide.

**Why it matters.** Opinions are unreliable guides to what works. Every big app tests changes on a slice of users before rolling out, and for models the question is the same: the new model scored better on the test set, but does it help real users?

**What it is not.** It is not an offline [[test-set]] comparison, which uses old data. It is not a [[canary]] release, which checks only that nothing breaks. And it is not a way to learn "why" without more thought: it says whether B beat A, not the mechanism.

**How to think about it.** Randomising rules out [[selection-bias]], so a difference is caused by the change. The test measures with a [[metrics|metric]] on real users through a [[model-api|model API]], and it ends in a significance test that needs enough users ([[power]]) and care about checking many metrics at once ([[multiple-testing]]). Later ideas build on it: [[bandits]] shift traffic to the winner as the test runs, [[user-feedback]] supplies outcomes, and [[arena|arenas]] compare models by votes.

?? What is a guardrail metric?
- The main metric you want to improve.
- *A metric that must not get worse, such as page speed, even if the main metric improves.
- A metric used only for training.
- Another word for the control group.
>> It protects against winning on one measure while hurting something else important.

## 3
**How many users? A hand calculation.** Version A converts 10% of visitors. You hope B reaches 11%, a gain of one percentage point. You want 80% power and a 5% false-alarm rate.

Using the standard formula with the average rate $\bar p = 0.105$ and gap $\delta = 0.01$:

$$n \text{ per group} \approx \frac{2\,(1.96 + 0.84)^2\,\bar p(1-\bar p)}{\delta^2} = \frac{2 \times 7.84 \times 0.094}{0.0001} \approx 14{,}700$$

So roughly 15,000 users in each group, 30,000 in all. To see a gap half as large, you need about four times as many (the sample grows with $1/\delta^2$).

**Reading a result.** Say 15,000 per group; A has 1,500 conversions (10.0%), B has 1,650 (11.0%).

- Pooled rate: $3150/30000 = 0.105$.
- Standard error of the difference: $\sqrt{0.105 \times 0.895 \times (2/15000)} \approx 0.00354$.
- $z = 0.01 / 0.00354 \approx 2.8$, giving a two-sided $p \approx 0.005$.

A gap this big would arise by chance only about 0.5% of the time if there were no real difference: strong evidence B is better.

**Peeking.** If you check every day and stop the moment $p < 0.05$, your false-alarm rate climbs well above 5%, because you gave chance many chances to look good. Fix the sample size in advance, or use methods built for continuous looking.

**Many metrics.** Test 20 metrics at 5% each and you expect one false win even if nothing changed ([[multiple-testing]]). Name one primary metric first.

?? If you want to detect an effect half as large, roughly how many more users do you need?
- Twice as many.
- *About four times as many.
- The same number.
- Half as many.
>> Required sample size scales with one over the square of the gap, so halving the gap quadruples it.

## 4
```python
from statsmodels.stats.proportion import proportions_ztest, proportion_effectsize
from statsmodels.stats.power import NormalIndPower
import hashlib

# 1. Plan: users needed per group
es = proportion_effectsize(0.11, 0.10)
n = NormalIndPower().solve_power(effect_size=es, alpha=0.05, power=0.8)

# 2. Assign: stable, random-looking split by hashing the user id
def bucket(user_id, experiment="fraud-v2"):
    h = int(hashlib.sha256(f"{experiment}:{user_id}".encode()).hexdigest(), 16)
    return "B" if h % 100 < 50 else "A"

# 3. Analyse
stat, p = proportions_ztest([1650, 1500], [15000, 15000])
```

**Checks that save experiments.**

- **Sample ratio mismatch**: if you planned 50/50 and got 50.8/49.2 on 30,000 users, test it with a chi-squared test. A mismatch means the assignment or logging is broken, and the results cannot be trusted.
- **A/A tests**: run the same version in both groups first. About 5% should come out "significant"; far more means the setup is faulty.
- **Variance reduction**: CUPED uses each user's pre-experiment behaviour to cut noise, so the same test needs fewer users.
- **Interference**: if users affect each other (a marketplace, a social network), randomising by user gives biased results; randomise by group or region.
- **Novelty effects**: users click a new thing because it is new. Run long enough to cover full weekly cycles.

**For models.** Often a model change affects only some requests. Analyse only those who actually got a different answer, or the effect is diluted. Compare with a [[shadow|shadow deployment]] first to be sure nothing breaks.

**Tools.** Statsig, Optimizely, LaunchDarkly experiments, GrowthBook, or in-house platforms built on [[feature-flags]].

?? What does an A/A test check?
- Whether version A is better.
- *That the experiment setup is sound: with identical versions, only about 5% of tests should look significant.
- That two metrics agree.
- How fast the website loads.
>> Many false wins in an A/A test reveal a problem with assignment, logging or analysis.

## 5
**The practice at scale.** Kohavi, Tang and Xu (2020) wrote the standard book on online controlled experiments, drawing on experience at Microsoft, Amazon and Google, and stress that most ideas fail: many companies report only a minority of tested changes improve their key metrics, which is why testing matters.

**Sharper statistics.** Deng and colleagues (2013) at Microsoft introduced CUPED, which uses pre-experiment data to reduce variance and speed up tests. Johari and colleagues (2017) developed "always valid" p-values and confidence intervals, which allow people to peek at results continuously without inflating false alarms.

**AI products.** Teams now test prompts, models and retrieval settings, not just buttons. Complications: outputs vary run to run, quality is hard to measure with a single click metric, and users can feel differences before any metric moves. Offline [[evals]] filter candidates cheaply, and A/B tests confirm the survivors. Comparing models by votes in an arena is a related idea ([[arena]]). Interleaving, which mixes two rankings in one list, gives faster answers for search and recommendation.

**Beyond A/B.** When you cannot randomise, causal inference methods try to recover the effect from observational data ([[causality]]). Adaptive designs shift traffic to winners during the test ([[bandits]]).

Open: good short-term proxies for long-term outcomes such as trust and retention, and trustworthy experiments on systems whose behaviour keeps changing.

?? What problem do "always valid" p-values solve?
- They make tests shorter in every case.
- *They let people check results continuously without inflating the false-alarm rate.
- They replace randomisation.
- They remove the need for a primary metric.
>> Ordinary p-values assume one planned look; these stay valid however often you peek.

@@ retraining
say: Retraining pipelines refresh a model on new data, test it, and redeploy it, often triggered by drift or a schedule.
mixup: Retraining is not simply running the training script again. Automatic retraining is only safe if the new data is checked first and the new model must beat the old one on fresh tests before it replaces it. Otherwise you automate making mistakes.
real: In 2017 Google researchers (Baylor and colleagues) described TFX, the machine learning platform used inside the company, with Google Play app recommendations as a worked example. Data is validated, a model is retrained as new data arrives, compared with the one currently serving, and pushed to production automatically only if it passes. The paper showed the pipeline around the model, not the model itself, is what makes continual refresh safe.

## 1
A weather forecaster who only used last year's patterns would slowly get worse as the climate and the seasons shifted. A good one keeps updating with each new day's readings.

A **retraining pipeline** does that for a model. At set times, or when an alarm says the world has changed, the pipeline gathers the latest data, trains a fresh model, and tests it. Only if the new model is clearly good does it take over from the old one.

Because it is automatic, it must also be careful. A machine that retrains itself on broken data, or deploys a worse model, can do damage very fast. So the design is as much about the checks as about the training.

?? Why must an automatic retraining pipeline include checks?
- To make training slower.
- *Without checks it could retrain on broken data or deploy a worse model with nobody noticing.
- Because training never works.
- Checks are needed only the first time.
>> Automation repeats whatever happens, good or bad, so the safeguards must be built in.

## 2
**Automatic retraining** is a pipeline that repeats these steps without a person starting each one:

1. **Trigger**: a schedule (every night, every week), new data arriving, or an alert that [[drift]] or falling quality was found ([[scheduling]]).
2. **Fetch and check data**: pull fresh data, and run [[data-validation]] so a broken source stops the run.
3. **Train**: build a new model, using the same code and settings as before ([[reproducible]]).
4. **Evaluate**: test it on recent held-out data and compare with the model now in use ([[ml-tests]]).
5. **Register and deploy**: if it wins, save it ([[model-registry]]), release it gradually ([[canary]], [[shadow|shadow mode]]), and keep the old one ready to [[rollback|roll back]].

**Why it matters.** Fraud and recommendation models are retrained regularly on fresh data, because the world changes and a model's accuracy fades without it.

**What it is not.** It is not [[online-learning]], where a model updates itself after every example. Retraining makes a whole new version in discrete steps that can be tested. And it is not always the best response to a problem: sometimes the data is broken, or the model needs redesigning.

**How to think about it.** Retraining is the usual answer to drift: refresh the model on recent data. It is a [[scheduling|scheduled job]] or an event-driven one. It relies on checked data, because retraining automatically is only safe when each new batch is validated first. Choosing when to switch to a retrained model is an explore-or-exploit decision ([[bandits]]): trust the proven model, or try the new one. It is a central part of [[mlops-maturity]].

?? Which is the main difference between retraining and online learning?
- Retraining uses no data.
- *Retraining builds a whole new tested version in steps; online learning updates after every example.
- They are the same.
- Online learning needs people to approve each example.
>> Discrete versions can be evaluated, approved and rolled back; continuous updates are harder to control.

## 3
**How fresh is the model? A calculation.** The training run needs 2 days from data cut-off to being live.

- **Weekly retraining**: a model goes live 2 days after its data ends, then serves for 7 days. The newest data it knows is between 2 and 9 days old; averaged over the week, 5.5 days.
- **Daily retraining**: between 2 and 3 days old; average 2.5 days.

Daily retraining halves the average staleness, at about seven times the training cost. Whether that is worth it depends on how quickly the world drifts.

**The deployment gate, with numbers.** Evaluate both models on the most recent two weeks, data neither was trained on (a time-based split, never a random one).

| Case | Old AUC | New AUC | Decision |
|---|---|---|---|
| A | 0.890 | 0.920 | Deploy: clearly better |
| B | 0.890 | 0.892 | Keep old: within noise |
| C | 0.890 | 0.885 | Keep old: worse |

A rule such as "new must beat old by at least 0.005, and pass all slice and fairness tests" avoids swapping for no real gain.

**The label delay.** Card fraud is confirmed weeks later. If you train today, the most recent 30 days have no final labels. Either exclude them, or train with partial labels and be aware of the bias: confirmed frauds so far are the quickly discovered ones.

**Windows.** Train on the last 90 days only, or on all history with recent data weighted more? Test both on the next two weeks.

?? With weekly retraining and a 2-day pipeline, how old on average is the newest data in the live model?
- 2 days
- *About 5.5 days
- 9 days
- 14 days
>> The data is 2 days old at launch and 9 days old at the end of the week; the average is 5.5.

## 4
```python
# One run of a retraining pipeline (pseudo-orchestration, e.g. Airflow or Dagster)
def retrain_run(today):
    df = load_training_data(end=today - LABEL_DELAY)       # only data with settled labels
    report = validate(df, schema=SCHEMA, baseline=TRAIN_STATS)
    if report.failed:
        return alert("data checks failed", report)         # stop, do not train

    train, valid, holdout = time_split(df, valid_days=14, holdout_days=14)
    candidate = fit(train, params=BEST_PARAMS, seed=0)
    champion = registry.load("fraud-detector@champion")

    cand_auc, champ_auc = score(candidate, holdout), score(champion, holdout)
    ok = (cand_auc >= champ_auc + 0.005) and slice_tests(candidate, holdout)
    if ok:
        v = registry.register(candidate, metrics=..., data_version=df.version)
        deploy_canary(v, traffic=0.05)                     # watch, then promote
    else:
        log_no_promotion(cand_auc, champ_auc)
```

**Design choices.**

- **Triggers**: calendar (simple, predictable), data volume, drift alert, or quality drop. Calendar plus drift as an extra trigger is common.
- **Warm start or from scratch**: fine-tuning the old model is cheaper but can carry old mistakes; training from scratch is cleaner and more reproducible.
- **Hyperparameters**: re-tune rarely (say quarterly), retrain often with fixed settings ([[hyperparameters]]).
- **Orchestration**: Airflow, Dagster, Prefect, Kubeflow Pipelines, Vertex AI Pipelines, SageMaker Pipelines, Metaflow.
- **Safety nets**: a human approval step for high-risk models, a limit on how often it can deploy, and automatic [[rollback]].

**Failure modes.**

- **Feedback loops**: the model's decisions shape the data it next learns from ([[feedback-loops]]).
- **Poisoned or broken data** flows straight in if the checks are weak ([[poisoning]]).
- **Silent degradation**: each retrain slightly worse, passing a lax gate. Compare against a fixed reference as well as the last model.
- **Cost creep**: pipelines nobody turns off.

?? Why should the evaluation data for a retraining gate come from a later time than the training data?
- To make the model larger.
- *It mimics real use, where the model is applied to the future, and avoids the leaks a random split can hide.
- Later data is always cleaner.
- It lowers the cost.
>> Time-based splits test whether the model works on data it could not have seen, like production.

## 5
**Continuous pipelines.** Baylor and colleagues (2017) at Google described TFX as a platform that validates data, trains, analyses and serves models continually. Breck and colleagues (2019) described the data validation that guards such pipelines.

**Updating without forgetting.** Neural networks trained on new data can lose old abilities, a problem called catastrophic forgetting. Kirkpatrick and colleagues (2017) proposed elastic weight consolidation, which protects the weights that mattered for earlier tasks. In practice, most teams simply retrain on a mix of old and new data.

**Language models.** Retraining a very large model in full is too expensive to do often. Options include continued pretraining on fresh text ([[continued-pretraining]]), adapters ([[lora]]), and retrieval so that new facts live in documents rather than in weights ([[rag]]). Gururangan and colleagues (2020) showed that further pretraining on text from a specific field improves later performance in that field. Editing single facts inside a model, as in work by Meng and colleagues (2022), is a research topic whose reliability is still debated.

**When to retrain.** Choosing triggers is itself a learning problem; work on drift detection and on cost-aware retraining policies tries to retrain only when the expected gain pays for the cost ([[value-of-information]]).

Open: keeping huge models up to date without full retraining, and doing so without forgetting, bias or loss of safety behaviour.

?? What is catastrophic forgetting?
- A model deleting its own files.
- *A network losing earlier abilities when trained on new data.
- Forgetting a password.
- A hardware crash during training.
>> Updating weights for new data can overwrite what they encoded for old data.

@@ tech-debt
say: The model is a small box inside a large system; most of the cost and risk of a machine learning product sits in the code and data around it.
mixup: Technical debt is not just messy code. In ML systems it also hides in data dependencies, feedback loops and the way changing one input changes everything. A clean model file can sit inside a very indebted system.
real: In 2015 D. Sculley and colleagues at Google published "Hidden Technical Debt in Machine Learning Systems". Its best-known figure shows the machine learning code as one small box in the middle of a much larger diagram of surrounding parts: data collection, feature extraction, configuration, serving, monitoring and more. The message was that the model is a small part of the real system, and the rest is where the long-term cost accumulates.

## 1
Imagine borrowing money to buy a house sooner. You get the house now, but you owe interest every month until you pay it back. If you never pay, the interest eats your income.

**Technical debt** is the same for software. When you take a shortcut to ship quickly, a quick patch or a script that only you understand, you "borrow" time. Later, every change is slower and riskier because of the shortcut. That extra effort is interest.

Machine learning systems pile up debt in sneaky ways. The model itself is a small part. Around it are data pipelines, settings, scripts that glue things together, other teams' systems that quietly rely on it. Because the model's answers depend on everything it is fed, a change in one corner can break results in another, with no error message.

?? Why is a shortcut in software compared to a loan?
- Because it costs money to type.
- *It saves time now but makes every later change slower, which is like paying interest.
- Because banks write software.
- Because shortcuts are always illegal.
>> The speed gained today is paid back as extra effort later.

## 2
**Technical debt** is the future cost of choices made for speed today. In a machine learning system it comes from the usual causes and from some special ones. Sculley and colleagues' paper names several.

- **Entanglement ("changing anything changes everything")**: features and models interact, so changing one input, or adding a feature, shifts how everything else is used. You cannot improve one piece in isolation.
- **Data dependencies**: a model depends on data the way code depends on libraries, but data is less visible. If an upstream team changes a column's meaning, your model silently changes ([[data-contracts]]).
- **Glue code and pipeline jungles**: a lot of code only moves data into and out of general-purpose packages, and pipelines grow by one-off additions until nobody can follow them ([[etl]]).
- **Hidden feedback loops**: a model's output affects the data it later learns from ([[feedback-loops]]).
- **Undeclared consumers**: other systems start using your model's output, so you cannot change it without breaking them.
- **Configuration debt**: hundreds of settings, set by hand, never reviewed.
- **A changing world**: thresholds set once go stale ([[drift]]).

**Why it matters.** Most of the cost of ML systems sits in the glue around the model, and unpaid debt means slow, frightening change.

**What it is not.** It is not a sign of bad engineers; it is the usual outcome of moving fast. And it is not only about code. Data and settings carry it too.

**How to think about it.** Debt is what [[monitoring]] has to watch for, because much of it shows up as what you must keep tending once a model is live. It builds in the tangled [[etl|pipelines]]. And you pay it off by [[refactoring]]: simplifying the glue around the model. It is part of why [[mlops-maturity]] matters.

?? What does "changing anything changes everything" mean for a model?
- Models cannot be changed.
- *Inputs interact, so altering or adding one feature can shift how the model uses all the others.
- Every change makes the model better.
- Models are made from only one input.
>> Because features are entangled, improvements cannot be made in isolation.

## 3
**Interest, in numbers.** A team takes a quick fix each month. Each fix saves a day now but adds one extra hour of monthly effort afterwards, forever (people must remember special cases). After 12 months:

- Extra effort in month $k$ is $k$ hours, since $k$ fixes exist.
- Total extra over the year: $1 + 2 + \dots + 12 = \dfrac{12 \times 13}{2} = 78$ hours.
- By month 12 the team loses 12 hours every month, and the number keeps rising.

The cost per month rises in a straight line and the total rises as a square. Small, repeated shortcuts add up faster than people expect (these are illustrative numbers).

**A hidden data dependency, step by step.**

1. A model uses the feature "average spend over 90 days".
2. An upstream team, for good reasons, changes it to a 30-day average, keeping the same column name.
3. No code fails. The numbers are lower and more variable.
4. The model's scores shift, and nobody knows why.

A data contract, a test of the feature's range, and [[monitoring]] of its distribution would each have caught it.

**A debt audit** for any ML system, five questions:

| Question | Warning sign |
|---|---|
| Can you rebuild the model from scratch? | Needs one person's laptop |
| Do you know every input and its owner? | Unowned data feeds |
| Who uses the output? | Unknown consumers |
| Can you remove a feature safely? | Nobody dares |
| How would you know it got worse? | No monitoring |

?? In the example, why does the total extra effort grow faster than the monthly effort?
- Because hours are longer later in the year.
- *Each month's extra effort is added to all the earlier months', so the running total grows like a square.
- Because fixes get cheaper.
- It does not.
>> Monthly effort rises as 1, 2, 3, and so on, and the total is their sum, 78 after twelve months.

## 4
**Spotting and paying down debt.**

```python
# Dead features: how much does each feature really add?
base = cross_val_score(model, X, y, scoring="roc_auc", cv=5).mean()
for col in X.columns:
    s = cross_val_score(model, X.drop(columns=col), y, scoring="roc_auc", cv=5).mean()
    if base - s < 0.001:
        print(f"{col}: removing it costs {base - s:.4f} AUC; candidate for deletion")
```

**Practices that reduce debt.**

| Debt | Remedy |
|---|---|
| Unstable data | Data contracts, schema checks, versioned datasets ([[data-versioning]], [[data-quality]]) |
| Feature sprawl | A feature store with owners and documentation ([[feature-store]]); delete unused features |
| Glue code | Use well-structured components; wrap packages in clean interfaces ([[refactoring]]) |
| Pipeline jungles | One declared pipeline, versioned, with tests ([[ml-tests]]) |
| Undeclared consumers | Access controls and an API for outputs ([[model-api]]), so use is declared |
| Configuration | Config in files under review, with defaults and validation ([[reproducible]]) |
| Experimental code paths | Delete abandoned branches regularly |
| Unknown quality | [[monitoring]], with owners and alerts |

**Habits.** Write down each model's owner, inputs, consumers and retraining plan ([[model-registry]]). Budget time in every cycle for cleaning, not just features. Make the system cheap to change: if retraining and releasing is a button, debt hurts less ([[ci-cd]]).

**Failure modes.** A rewrite that drops the hidden rules the old system learned; refactors with no tests; "temporary" experiments that become production.

?? What does a data contract do for a model?
- Makes the model smaller.
- *Records what an upstream dataset must look like, so changes that would silently break the model are caught.
- Replaces testing.
- Gives the data to other firms.
>> It makes a hidden data dependency explicit and checkable.

## 5
**The founding paper.** Sculley and colleagues (2015) argued that ML systems have all the debt of ordinary software plus extra kinds, and listed ML-specific "code smells" such as plain-data types passed everywhere and multiple languages in one system. Breck and colleagues (2017) turned the concern into a scored checklist of tests ([[ml-tests]]).

**Evidence from practice.** Paleyes, Urma and Lawrence (2022) surveyed published case studies of deploying machine learning and organised the reported difficulties along the workflow, from data management to monitoring, finding that most of the hard problems are about the system around the model.

**New debt in new systems.** Systems built from prompts, retrieval, tools and agents have their own hidden debt: prompts that only work with one model version, evaluation sets that go stale, tool descriptions that quietly change behaviour, and dependence on an outside provider's model that changes without notice ([[prompt-versioning]], [[evals]], [[context-engineering]]). Chains of agents multiply undeclared consumers.

**Measuring it.** There is no agreed way to measure ML technical debt. Proxies include the time to make a small change, the fraction of failures traced to data, and the number of unowned inputs ([[dora]]).

Open: how to measure and budget ML debt; how to design systems so that data, models and prompts can change independently.

?? According to Paleyes and colleagues (2022), where do many deployment difficulties lie?
- Only in choosing the algorithm.
- *Across the whole workflow around the model, such as data management and monitoring.
- Only in hardware.
- Nowhere; deployment is easy.
>> Their survey of case studies found that the surrounding system, not the model, is where most hard problems sit.

@@ queues
say: Work is posted as messages to a queue and picked up by workers, so nothing is lost when one part is slow or fails.
mixup: A queue does not make work faster. It makes it reliable and smooth. It holds jobs while workers are busy, so a rush is spread out, but if work arrives faster than workers finish it, the queue just grows.
real: Amazon Simple Queue Service (SQS) was launched in beta in 2004, among the first services of what became Amazon Web Services, and was made generally available in 2006. It offered a plain idea as a rented service: put a message in, and some other program takes it out later. It became a building block for payment, order and data systems around the world.

## 1
Think of a busy restaurant. Waiters do not run into the kitchen and stand over the chef. They clip an order slip to a rail. The chefs take slips from the rail when they are ready, in order. If the kitchen is slow for ten minutes, the slips wait on the rail. If a chef drops a pan, the slip is still there for someone else.

A **queue** is that rail. Part of a system writes a message ("process this payment", "score this customer") and walks away. Other programs, called **workers**, take messages when they have time. The sender and the workers never need to be ready at the same moment.

This is why nothing is lost when something is slow or breaks. The message waits safely until someone handles it.

?? What does a queue let the sender of a message do?
- Make the work finish instantly.
- *Hand over the work and carry on, without waiting for a worker to be ready.
- Read the worker's mind.
- Avoid ever sending messages twice.
>> The sender and receiver are separated in time, so neither has to wait for the other.

## 2
A **message queue** is a store of messages with two operations: a **producer** adds a message, and a **consumer** (worker) takes one and processes it. The queue keeps messages safe until they are handled.

**What you gain.**

- **Smoothing**: a burst of 10,000 requests in one second is absorbed, and workers handle them at their own pace.
- **Independence**: if the worker program is down for an hour, messages wait; nothing is lost.
- **Scaling**: add more workers to drain the queue faster ([[autoscaling]]).
- **Retries**: if a worker fails, the message goes back to be tried again, and after too many failures it moves to a "dead-letter" queue for a person to look at.

**Why it matters.** Payment systems, order processing and model pipelines pass work through queues. They let services hand each other work through an [[apis|API]] without waiting for an answer.

**What it is not.** It is not a [[databases|database]], although messages are stored for a while. It is not a place to ask a question and get an answer straight back; that is a normal request. And an [[event-streaming|event stream]] such as Kafka is a close cousin, where messages are kept as a log many readers can replay.

**How to think about it.** A queue turns "call and wait" into "post and carry on". Wherever two parts of a system run at different speeds, or one may fail, a queue is the buffer. It is one of the basic pieces of [[system-design]] and of [[monolith-microservices|systems made of many services]]. It supports [[workflows|durable workflows]], [[ingestion]] of data, [[long-running|long-running jobs]] and, at the frontier, coordinating fleets of agents ([[agent-scale]]).

?? What happens to a message when a worker crashes before finishing it?
- It is lost for ever.
- *It goes back on the queue so another worker can try, and after repeated failures it can be set aside for a person.
- It is sent to the customer.
- The whole queue is deleted.
>> Retries and dead-letter queues are what make queues reliable.

## 3
**Will the queue keep up? A hand calculation.** Messages arrive at 100 per second. Each worker handles 20 per second.

- Workers needed just to keep pace: $100 / 20 = 5$.
- With only 4 workers: capacity is 80 per second, so the backlog grows by $100 - 80 = 20$ messages every second. After 10 minutes (600 s): $20 \times 600 = 12{,}000$ messages waiting. A message arriving then waits about $12{,}000 / 80 = 150$ seconds.
- With 6 workers: capacity 120 per second, so the queue drains at $120 - 100 = 20$ per second. The 12,000-message backlog clears in $12{,}000 / 20 = 600$ seconds, 10 minutes.

**Little's law.** The average number of messages in a system $L$ equals the arrival rate $\lambda$ times the average time each spends there $W$: $L = \lambda W$. If 100 messages arrive per second and each takes 0.5 seconds in total, about 50 are in the system at any moment.

**Retries with backoff.** Try after 1 s, then 2 s, then 4 s, then give up: a failing job costs at most 7 seconds of waiting plus the work, and does not hammer a struggling service. After the third failure, the message goes to the dead-letter queue.

**The double-delivery problem.** Many queues promise "at least once": a message may arrive twice (a worker finished but crashed before saying so). So a payment worker must check, "have I already done payment 4711?" Doing a task twice must be harmless. This property is called idempotence.

?? With 100 messages arriving per second and 4 workers handling 20 each per second, how fast does the backlog grow?
- It does not grow.
- *By 20 messages per second.
- By 80 per second.
- By 100 per second.
>> Arrivals of 100 minus capacity of 80 leaves 20 more waiting every second.

## 4
```python
import boto3, json
sqs = boto3.client("sqs")
URL = "https://sqs.eu-west-1.amazonaws.com/123456789012/score-requests"   # example address

# Producer
sqs.send_message(QueueUrl=URL, MessageBody=json.dumps({"id": "tx-4711", "amount": 480}))

# Worker
while True:
    resp = sqs.receive_message(QueueUrl=URL, MaxNumberOfMessages=10, WaitTimeSeconds=20,
                               VisibilityTimeout=60)          # hidden from others for 60 s
    for m in resp.get("Messages", []):
        job = json.loads(m["Body"])
        if not already_done(job["id"]):                       # idempotence check
            process(job)
            mark_done(job["id"])
        sqs.delete_message(QueueUrl=URL, ReceiptHandle=m["ReceiptHandle"])   # only after success
```

**Key settings.**

- **Visibility timeout**: how long a taken message is hidden from others. Too short and a slow job is handed out twice. Too long and a crashed job waits needlessly.
- **Delivery guarantee**: at-most-once (may lose), at-least-once (may repeat; the usual choice), "exactly-once" (in practice at-least-once plus deduplication).
- **Ordering**: strict order costs throughput. Order only where you need it, such as per customer.
- **Dead-letter queue** and a **maximum retries** count.
- **Back-pressure**: limit how fast producers can add work when the queue is long ([[rate-limits]]).

**Tools.** Amazon SQS, Google Pub/Sub, RabbitMQ, Redis streams, Azure Service Bus, Celery (Python task queues); Kafka for logs ([[event-streaming]]).

**What to monitor.** Queue length, age of the oldest message, worker error rate, and dead-letter count ([[monitoring]]). Age of the oldest message is the best single alarm: it says how late you are.

**Failure modes.** Poison messages that always crash workers; unbounded queues that hide a stuck consumer until memory runs out; hidden ordering assumptions; workers that delete before finishing.

?? Why should a worker delete a message only after it has finished the job?
- To keep the queue longer.
- *If the worker crashes first, the message is still there to be retried.
- Deleting is not allowed.
- It makes the queue faster.
>> Deleting after success keeps the work safe until it is truly done.

## 5
**Where it came from.** Message queues grew out of enterprise messaging in the 1980s and 1990s. Hohpe and Woolf's "Enterprise Integration Patterns" (2003) catalogued the patterns, and cloud services such as SQS made them a rented utility.

**Logs rather than queues.** Kreps, Narkhede and Rao (2011) described Kafka at LinkedIn, which treats messages as an append-only log that many consumers can read at their own pace and replay. This turned queues into a base for streaming systems ([[event-streaming]]).

**Delivery guarantees.** "Exactly once" is hard in a network where messages and acknowledgements can be lost. Designs achieve the effect by making operations idempotent and recording progress atomically with the result ([[transactions]], [[distributed]]). Garcia-Molina and Salem (1987) described sagas, sequences of steps each with a compensating undo, for long business processes that cannot hold a lock throughout; they remain a standard way to coordinate steps across services ([[workflows]]).

**Agents.** Fleets of language-model agents are coordinated through queues: tasks are posted, workers claim them, and results come back, with retries and a record of progress ([[agent-scale]], [[multi-agent]]). Language model calls are slow, costly and sometimes fail, so queues, rate limits and durable workflows matter even more ([[long-running]], [[pause-resume]]).

Open: how to give agent workers safe, reliable handoffs when a "job" is open-ended and can take hours, and how to guarantee that actions with side effects, like payments or emails, happen exactly once.

?? What is the main way systems get an "exactly once" effect from at-least-once delivery?
- They turn off the network.
- *They make each operation safe to repeat (idempotent) and record progress, so duplicates do no harm.
- They send each message once and never retry.
- They use more workers.
>> Duplicates still arrive, but handling them twice has the same result as handling them once.

@@ feature-eng
say: Feature engineering turns raw columns into signals a model can use: ratios, counts, dates split into parts.
mixup: Feature engineering is not about adding as many columns as possible. A good feature carries information the model could not easily find itself, and uses only what you would know at prediction time. A feature that peeks at the answer makes a model look brilliant and then fail.
real: The FICO credit score, first introduced by the company Fair Isaac in 1989, shows feature engineering at national scale. A credit report is a long list of raw entries: accounts, dates, balances and payments. FICO publicly says its score weighs five groups of information drawn from them: payment history, amounts owed, length of credit history, new credit and mix of credit. Turning that raw record into those few signals is the work.

## 1
Imagine you are a doctor and a patient hands you a list: height 170 centimetres, weight 85 kilograms. Neither number alone says much about health. But divide weight by height squared and you get body mass index, one number that tells you far more. You did not collect new data. You reshaped what you had into something more useful.

That is **feature engineering**. A model learns from columns, and the raw columns are often not the most telling form of the information. A date of birth becomes an age. A timestamp becomes "hour of the day" or "weekend or not". Two numbers become a ratio. A long list of purchases becomes "number of purchases in the last week".

The craft is knowing what signal would matter, then writing it down in a form a model can use.

?? Why is body mass index a good example of a feature?
- It uses a lot of new data.
- *It combines two raw numbers into one that carries information neither shows alone.
- It is more accurate than a doctor.
- It removes the need for a model.
>> A good feature reshapes existing data into a clearer signal.

## 2
**Feature engineering** is building inputs for a model from raw data, using knowledge about the problem. Typical moves:

- **Ratios and differences**: spend now divided by usual spend; time since last purchase.
- **Counts and aggregates over a window**: transactions in the last hour, average balance over 90 days ([[time-series]]).
- **Date and time parts**: hour, weekday, month, is a holiday ([[events-time]]).
- **Transforms**: take the logarithm of a skewed amount, or [[feature-scaling|scale]] it.
- **Encoding categories** into numbers ([[categorical]]).
- **Text and image signals**: word counts, lengths, simple statistics ([[text-features]]).
- **Interactions**: the combination of two features, such as "foreign merchant and night time".

**Why it matters.** Credit and fraud models still depend on carefully engineered features, because on tables of numbers a good feature often beats a fancier algorithm.

**What it is not.** It is not [[cleaning]] (fixing errors and gaps), though you do it after cleaning. It is not [[feature-selection]] (choosing which ones to keep). And it is not what deep networks do on images and text, where [[representation|representations]] are learned, though on tabular data humans still lead.

**How to think about it.** A model can only use what you give it. Feature engineering is the step where your knowledge of the world goes into the model. You build on [[features|features and labels]] from clean data. The big danger is [[leakage]]: a feature built from information you would not have at the moment of prediction. Features must be computed the same way in training and in production ([[train-serve-skew]], [[feature-store]]).

?? What is the main danger when building a feature?
- It makes the table too wide.
- *Using information that would not be available at the moment you make a real prediction.
- It uses too few columns.
- It takes a long time to type.
>> Such a leak makes testing look excellent and live use fail.

## 3
**One card payment, turned into features.** Raw record: card 17, time 14 March 2026 02:17, amount 480, home country UK, merchant country Brazil. The card's average spend over the past 90 days is 60. It made 4 other payments in the previous hour.

| Feature | How | Value |
|---|---|---|
| hour | from the timestamp | 2 |
| is_night | hour from 0 to 5 | 1 |
| is_weekend | 14 March 2026 is a Saturday | 1 |
| amount_ratio | 480 / 60 | 8.0 |
| log_amount | $\ln 480$ | 6.17 |
| foreign | merchant country differs from home | 1 |
| tx_last_hour | count of earlier payments in the hour | 4 |

Now the model has "eight times the usual spend, at night, abroad, after four other payments", clear signs that raw columns hid.

**Cyclic features.** Hour 23 and hour 0 are one hour apart, but as plain numbers they look 23 apart. Map the hour onto a circle: $(\sin(2\pi h/24), \cos(2\pi h/24))$.

- Hour 0: $(0, 1)$.
- Hour 23: $(-0.259, 0.966)$. Distance from hour 0: about 0.26, small.
- Hour 12: $(0, -1)$. Distance from hour 0: 2, the largest.

So the encoding puts midnight next to 11 p.m. and far from noon.

**Time travel.** "Average spend over 90 days" must use only the 90 days before this payment. Using a period that includes later payments leaks the future.

?? Why is hour of day encoded as sine and cosine?
- To make it larger.
- *So that hour 23 and hour 0 end up close together, as they are in real time.
- To remove the hour.
- Because computers cannot store 23.
>> On a circle, the end of the day joins the start of the next.

## 4
```python
import pandas as pd, numpy as np
df = df.sort_values(["card", "ts"])
df["hour"] = df["ts"].dt.hour
df["hour_sin"] = np.sin(2 * np.pi * df["hour"] / 24)
df["hour_cos"] = np.cos(2 * np.pi * df["hour"] / 24)
df["log_amount"] = np.log1p(df["amount"])
df["foreign"] = (df["merchant_country"] != df["home_country"]).astype(int)

# History only: shift() drops the current row so the feature never sees the present payment
past_mean = df.groupby("card")["amount"].transform(lambda s: s.shift().expanding().mean())
df["amount_ratio"] = df["amount"] / past_mean

# Payments in the previous hour (rolling window ends at the current row, so subtract it)
df["tx_last_hour"] = (df.set_index("ts").groupby("card")["amount"]
                        .rolling("1h").count().sub(1).to_numpy())
```

**Tools.** pandas and SQL for aggregates; scikit-learn's `ColumnTransformer` and `Pipeline` to keep the same steps in training and serving; Featuretools and tsfresh to generate features automatically; a [[feature-store]] to share them.

**Which models need it.** Linear models need help with curves and interactions, so you add them. Tree models handle interactions and scales themselves but still gain from ratios, counts and time windows. Neural networks on tables benefit too, and tree ensembles often remain hard to beat on tables.

**Habits.**

- **Think about the decision**: ask what a human expert would look at.
- **Compute point-in-time**: for each training row, use only data from before the label was known.
- **One definition**: write the feature once and use the same code online and offline ([[train-serve-skew]]).
- **Test it**: unit tests with hand-calculated cases, and checks on ranges ([[ml-tests]]).
- **Prune**: drop features that add nothing ([[feature-selection]]); each one is something to maintain ([[tech-debt]]).

**Failure modes.** Leakage; features that depend on a rare event and are missing for most rows; features that are costly to compute in real time; definitions that quietly change upstream.

?? What does `shift()` do in the average-spend feature?
- It sorts the table.
- *It moves values down one row so each row's feature uses only earlier payments, not the current one.
- It deletes missing values.
- It scales values to between 0 and 1.
>> Without it, the payment would be partly averaged into its own feature, a small leak.

## 5
**Still the heart of tabular work.** Domingos (2012) argued in his essay "A few useful things to know about machine learning" that the features used are often the biggest factor in whether a project succeeds. Grinsztajn, Oyallon and Varoquaux (2022) found that tree-based models still beat deep networks on typical medium-sized tables, in part because tables carry uninformative features and no smooth structure for networks to exploit.

**Automating it.** Kanter and Veeramachaneni (2015) introduced Deep Feature Synthesis, which builds features automatically from related tables by stacking operations such as counts and averages; it is the idea behind Featuretools. Automated machine learning tools search for features and models together.

**Language models as feature engineers.** Hollmann, Müller and Hutter (2023) showed that a language model, given a description of a dataset, can propose new features and code to build them, improving results on several benchmark tables. The model supplies ideas; the data must still show whether they help, and domain experts must judge whether they are legitimate and not leaky.

**Learned features.** Embeddings learn features from raw data, for text, images, users and items ([[embedding]]). Foundation models for tables, such as TabPFN (Hollmann and colleagues), try to skip manual feature work on small tables.

Open: how to automate the domain knowledge that makes features good, and how to catch leakage automatically.

?? What did Hollmann, Müller and Hutter (2023) show?
- That language models can replace data.
- *That a language model can suggest useful new features for a table, to be checked against the data.
- That feature engineering is impossible.
- That tables need images.
>> The model proposes features with code; testing on data decides which are kept.

@@ curse-dim
say: With many features, data becomes sparse and everything looks far from everything else.
mixup: The curse is not that high-dimensional data is hard to store. It is that space grows so fast that your data cannot fill it, and distances stop telling near from far. It is a problem for learning, not for memory.
real: The mathematician Richard Bellman coined the phrase "the curse of dimensionality" in his 1957 book "Dynamic Programming". He used it for the way the number of points needed to cover a space on a grid explodes as dimensions are added, making many optimisation problems impossible to solve by brute force.

## 1
Imagine searching for a lost earring. On a straight corridor, you walk along it and you are done. In a square room, you must sweep the whole floor, which takes much longer. In a tall building, with floors, rooms and shelves, the search takes ages. Each new direction you must cover multiplies the work.

Data has the same problem. Each feature is a direction. With one or two features, a few hundred examples can cover the space well, and similar cases will be close together. With a hundred features, the same few hundred examples are lost, tiny specks in an enormous room. Almost no example has a neighbour close by.

This is the **curse of dimensionality**: more features need vastly more data to fill the space, and ideas such as "nearby examples are similar" stop working.

?? What does the curse of dimensionality say happens to a fixed amount of data as features are added?
- It becomes more accurate.
- *It spreads out thinly in a huge space, so examples are far from each other.
- It gets smaller on disk.
- It becomes easier to label.
>> Space grows far faster than the data, leaving it sparse.

## 2
The **curse of dimensionality** is a family of problems that appear when data has many features (dimensions).

- **Sparsity**: to cover each feature with 10 levels needs $10^d$ cells. Data soon cannot fill them.
- **Distances lose meaning**: in high dimensions the nearest point is barely nearer than the farthest, so "nearest" tells you little.
- **Volume hides at the edges**: most of a high-dimensional cube's volume lies near its surface, and a ball takes up a vanishing share of the cube that holds it.
- **More room to overfit**: with many features, a model can find a pattern that fits the noise ([[overfitting]]).

**Why it matters.** High-dimensional data makes nearest-neighbour search and density estimates unreliable. It is why methods that rely on distance, such as [[neighbours|nearest neighbours]] and [[clustering]], weaken as features grow.

**What it is not.** It is not a claim that more features are always bad: informative features help, and many modern models do well on thousands of inputs. The curse bites when features are many and mostly uninformative, or when the method relies on local neighbourhoods.

**How to think about it.** Think of "dimension" not as the number of columns but as the number of independent things that can vary. Real data usually has far fewer. Photos have millions of pixels, but the set of real faces is a thin sheet inside that huge space. So the cure is to find the few directions that matter: [[pca]], [[dim-reduction|maps of high-dimensional data]], [[feature-selection]], [[regularisation]], and learned [[embedding|embeddings]]. It builds on the idea of a [[vector]], which is how a row of features becomes a point in space.

?? Why might data with 1,000 columns still be learnable?
- The curse does not exist.
- *Real data often varies along only a few directions, so its true dimension is much lower.
- Computers are fast.
- Columns are not features.
>> What counts is how many independent things vary, not how many columns there are.

## 3
**Covering a space.** Suppose you want each cell in a grid with 10 bins per feature to hold at least one example.

| Features $d$ | Cells $10^d$ |
|---|---|
| 1 | 10 |
| 2 | 100 |
| 3 | 1,000 |
| 10 | 10,000,000,000 |

With a million examples and 10 features, there is on average $10^6 / 10^{10} = 0.0001$ example per cell: almost every cell is empty.

**The neighbourhood that is not local.** To capture 10% of the data in a small cube inside a unit cube with uniform data, each side must have length $0.1^{1/d}$.

| $d$ | Side length needed |
|---|---|
| 1 | 0.10 |
| 2 | 0.32 |
| 10 | 0.79 |
| 100 | 0.98 |

At $d = 100$ the "local" cube has to span 98% of the range of every feature, so it is not local at all.

**Corners.** The ball of radius 1 inside the cube $[-1, 1]^d$ fills a fraction of its volume: 0.785 for $d = 2$, 0.524 for $d = 3$, and only about 0.0025 for $d = 10$. Nearly all the volume sits in the corners, far from the centre.

**Distances.** From a simulation of 1,000 random points in a unit cube, the ratio of nearest to farthest distance from a random query point was about 0.007 at $d = 2$, 0.22 at $d = 10$, 0.72 at $d = 100$ and 0.90 at $d = 1000$. As the ratio approaches 1, "nearest" and "farthest" are nearly the same.

?? With 10 bins per feature and 10 features, how many grid cells are there?
- 100
- 1 million
- *10 billion
- 10 trillion
>> $10^{10}$ is ten billion, far more than a typical dataset has examples.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)
for d in (2, 10, 100, 1000):
    X = rng.random((1000, d))            # 1,000 random points in a unit cube
    q = rng.random(d)                    # a query point
    dist = np.linalg.norm(X - q, axis=1)
    print(d, round(dist.min() / dist.max(), 3), round(dist.std() / dist.mean(), 3))
# the min/max ratio climbs towards 1; relative spread of distances shrinks
```

**How practitioners cope.**

| Approach | Idea | Cost |
|---|---|---|
| Feature selection | Keep the informative columns ([[feature-selection]]) | Needs a good criterion |
| [[pca]] and relatives | Project onto the main directions | Linear only; loses small signals |
| t-SNE and UMAP ([[dim-reduction]]) | Maps for viewing, not for modelling | Distort distances |
| Regularisation | Penalise complexity ([[regularisation]], [[l1-l2]]) | Needs tuning |
| Learned embeddings | Let a network find a compact form ([[embedding]]) | Needs data and training |
| Models that ignore useless features | Trees pick the useful splits ([[trees]]) | Weak with many noisy features |
| Different distances | Cosine similarity for text; learned metrics ([[metric-learning]]) | Needs care |

**Approximate search.** Vector databases use approximate nearest-neighbour indexes (such as HNSW) because exact search gets expensive at high dimensions; they rely on embeddings whose real dimension is small ([[ann]], [[vector-search]]).

**Rules of thumb.** Many models need examples to grow with the number of features; a linear model wants at least 10 examples per feature as a rough floor; nearest-neighbour methods suffer first. Always compare against a model with fewer features ([[baseline]], [[cross-validation]]).

**Failure modes.** Throwing in every possible column and trusting cross-validation after many selections; tuning distance thresholds in one dimension and expecting them to hold in another; assuming embeddings of 768 numbers have 768 real degrees of freedom.

?? Why do vector databases use approximate nearest-neighbour search?
- Exact search is impossible in principle.
- *Exact search gets very costly in high dimensions, and a close-enough answer is usually fine.
- It makes results more accurate.
- Because vectors have no distances.
>> Approximate indexes trade a little accuracy for large savings in time.

## 5
**When is "nearest" meaningful?** Beyer and colleagues (1999) proved that under broad conditions, as dimension grows the nearest and farthest neighbours of a point become almost equally far, so nearest-neighbour search loses meaning. Aggarwal, Hinneburg and Keim (2001) showed that distance measures behave differently: fractional-power distances preserve contrast better than ordinary straight-line distance in high dimensions.

**The manifold view.** The hope that real data lies near a low-dimensional surface explains why learning works at all: this is the "manifold hypothesis". Pope and colleagues (2021) estimated the intrinsic dimension of common image datasets and found it far below the number of pixels, and that images with lower intrinsic dimension were learned from fewer examples.

**Beating the curse.** Bach (2017) showed that some neural networks can avoid exponential dependence on dimension for functions with suitable structure, which helps explain why deep learning succeeds on high-dimensional inputs where classical methods struggle.

**Where it still bites.** Retrieval over embeddings, density estimation, anomaly detection and generative modelling all depend on how well the learned representation reduces dimension ([[anomaly]], [[diffusion]]). Very large models also raise the question of why they generalise despite having far more parameters than examples ([[double-descent]]).

Open: how to measure the intrinsic dimension of data reliably, and when learned representations break the curse and when they only hide it.

?? What does the "manifold hypothesis" suggest about real data?
- It is spread evenly through the space.
- *It lies close to a low-dimensional surface inside the high-dimensional space, which makes learning possible.
- It is always one-dimensional.
- It has no structure.
>> If data only varies along a few directions, the curse is much weaker than the column count suggests.

@@ logistic
say: Logistic regression draws a straight line between two classes and squashes its score into a probability; it is the workhorse classifier of banks and hospitals.
mixup: Despite its name, logistic regression is a classifier, not a method for predicting a number. And the "line" is straight only in the score; the output is a curve of probabilities between 0 and 1.
real: In 1944 the statistician Joseph Berkson, working at the Mayo Clinic, published a paper promoting the logistic function for modelling biological responses, such as the chance of a reaction at a given dose of a drug. He coined the name "logit". The logistic curve itself goes back to Pierre-François Verhulst, who proposed it in 1838 to describe the growth of populations. Logistic regression is now used in credit scoring and in medical risk scores.

## 1
Imagine judging whether a loan will be repaid from one clue: how many payments the person has missed. With none missed you feel quite safe. With one missed, you worry a little more. With five missed, you are nearly sure there will be trouble.

You would not say "0.3 probability" for two missed and jump to "certain" at three. Your confidence rises smoothly, like a gentle S: slow at first, quick in the middle, then levelling off near certainty.

**Logistic regression** captures this. It adds up the clues, each multiplied by an importance weight, to make a single score. Then it squeezes the score through an S-shaped curve so that it becomes a probability between 0 and 1. Big positive score: nearly certain yes. Big negative: nearly certain no. Zero: a coin toss.

?? What does the S-shaped curve in logistic regression do?
- It sorts the data.
- *It turns any score, however large or small, into a probability between 0 and 1.
- It removes the weights.
- It makes the line curved in the data.
>> Probabilities must stay between 0 and 1, and the curve guarantees it.

## 2
**Logistic regression** is a method for [[classification]] into two classes (yes or no, default or repay). It works in two steps:

1. **Score**: a weighted sum of the features plus a constant, $z = b + w_1 x_1 + w_2 x_2 + \dots$. This is a [[line|line, or flat surface]].
2. **Probability**: pass the score through the [[sigmoid]]: $p = 1/(1 + e^{-z})$.

The class is "yes" when $p$ is above a threshold, usually 0.5, which is where $z = 0$, so the boundary between classes is a straight line (or flat surface).

**Why it matters.** It is simple, fast, hard to break and easy to explain: each weight says how a feature pushes the odds. Credit scoring and medical risk scores are often logistic regressions, and regulators understand them.

**What it is not.** It is not [[regression]] in the sense of predicting a number, and it is not a deep network, though a single sigmoid neuron is the same thing ([[neuron]]). It cannot draw curved boundaries unless you add curved features ([[polynomial]]).

**How to think about it.** Logistic regression is the simplest classifier that gives probabilities. It draws a straight line between the classes, turns distance from the line into a probability with the sigmoid, and is trained by [[mle|maximum likelihood]], choosing weights that make the observed outcomes most probable. It belongs to the family of [[glm|generalised linear models]]. It is the usual first [[baseline]] before anything fancier, and with several classes it extends to softmax ([[multiclass]]), which is exactly the final layer of many neural networks, including language models.

?? Where is the boundary between classes in logistic regression with a 0.5 threshold?
- Where the probability is 0.
- *Where the score z equals 0, which is a straight line (or flat surface) in the features.
- Where the weights are largest.
- There is no boundary.
>> A probability of 0.5 happens exactly when the score is zero.

## 3
**A one-feature model, worked by hand.** Let $x$ be the number of missed payments, and the fitted score be $z = -2 + 0.8\,x$.

| $x$ | $z$ | $p = 1/(1 + e^{-z})$ |
|---|---|---|
| 0 | −2.0 | 0.119 |
| 1 | −1.2 | 0.232 |
| 3 | 0.4 | 0.599 |
| 5 | 2.0 | 0.881 |

The boundary is at $z = 0$, so $x = 2.5$: three or more missed payments tips the prediction to "default".

**Odds make the weights readable.** Odds are $p/(1-p)$. At $x = 0$: $0.119/0.881 = 0.135$ ($= e^{-2}$). Each extra missed payment multiplies the odds by $e^{0.8} \approx 2.23$. So the odds more than double with each miss. The weight 0.8 is the change in log-odds per missed payment.

**The loss.** If a customer with $x = 1$ really defaulted ($y = 1$), the loss is $-\ln 0.232 \approx 1.46$. For someone with $x = 5$ who defaulted, $-\ln 0.881 \approx 0.13$. Confident and right costs little; unsure or wrong costs a lot ([[cross-entropy]]).

**One learning step.** For this customer ($x = 1$, $y = 1$, $p = 0.232$), the gradient of the log-likelihood with respect to the weight is $(y - p)x = 0.768$. With a learning rate of 0.1, the weight moves from 0.800 to about 0.877, making this outcome more likely. The same step applies to the constant, which rises by 0.077 ([[gradient-descent]]).

?? By what factor does each extra missed payment multiply the odds of default, when the weight is 0.8?
- 0.8
- 1.8
- *About 2.23
- 8
>> The odds change by e to the power of the weight: e^0.8 ≈ 2.23.

## 4
```python
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score
import numpy as np

clf = make_pipeline(StandardScaler(), LogisticRegression(C=1.0, max_iter=1000))
print(cross_val_score(clf, X, y, scoring="roc_auc", cv=5).mean())
clf.fit(X, y)
odds_ratios = np.exp(clf[-1].coef_[0])        # effect of +1 standard deviation on the odds
```

**Settings and trade-offs.**

- **Regularisation**: `C` is the inverse of the penalty strength; an L2 penalty shrinks weights, L1 sets some to zero ([[l1-l2]], [[regularisation]]).
- **Scaling**: put features on one scale so the penalty is fair and optimisation converges ([[feature-scaling]]).
- **Class imbalance**: with rare positives, use class weights or adjust the threshold, and judge by precision and recall, not accuracy ([[imbalance]], [[precision-recall]], [[thresholds]]).
- **Calibration**: logistic regression is usually well calibrated, so $p = 0.3$ really means about 30%; check with a reliability plot ([[calibration]]).
- **Non-linearity**: add squares, interactions, bins or splines for curved effects ([[feature-eng]]).
- **Statistical use**: statsmodels gives confidence intervals and tests for each weight.

**Credit scorecards.** Banks often bin each feature, replace each bin by its "weight of evidence", fit a logistic regression and scale the result to points, so a decision can be explained line by line.

**Failure modes.**

- **Perfect separation**: if one feature perfectly predicts the label, weights grow without limit. Regularise.
- **Correlated features** make individual weights unstable, though predictions stay fine.
- **Leakage** and **drift** hurt as for any model ([[leakage]], [[drift]]).
- **Thresholds** chosen on training data rather than on cost.

?? Why scale features before fitting a regularised logistic regression?
- It makes the answer binary.
- *The penalty treats all weights alike, so features with different units would otherwise be penalised unfairly.
- It removes missing values.
- It turns the model into a tree.
>> Weights depend on units; a common scale makes the penalty and optimisation behave.

## 5
**History.** Cox (1958) developed the regression analysis of binary sequences in the form used today. Nelder and Wedderburn (1972) placed logistic regression in the family of generalised linear models ([[glm]]).

**Generative or discriminative?** Ng and Jordan (2001) compared logistic regression with its generative cousin, Naive Bayes ([[naive-bayes]]). They found the simpler generative model can reach its (higher) error floor with fewer examples, but the discriminative one wins with more data.

**Is fancier better?** Christodoulou and colleagues (2019) reviewed studies of clinical prediction models and found no consistent performance benefit of machine learning over logistic regression, noting that many comparisons were biased or poorly reported. Rudin (2019) argued that for high-stakes decisions, one should prefer inherently interpretable models over explaining black boxes, which keeps logistic regression and scorecards relevant.

**Inside neural networks.** The output layer of a classifier network is logistic regression (or its multi-class form, softmax regression) on learned features. A language model's final layer does this for every token in the vocabulary. Linear probes, which fit logistic regressions to a model's hidden activations to see what they encode, are a standard tool in interpretability ([[probing]], [[interpretability]]).

Open: how to keep the clarity of simple models while matching the accuracy of complex ones, and how to audit fairness in credit scoring ([[fairness]], [[model-risk]]).

?? What did Ng and Jordan (2001) compare?
- Two ways of cleaning data.
- *Logistic regression and Naive Bayes, as discriminative and generative classifiers, as the amount of data grows.
- Neural networks and trees.
- Two kinds of hardware.
>> Naive Bayes may be better with little data, logistic regression with plenty.

@@ naive-bayes
say: Naive Bayes classifies by treating every feature as independent evidence; the assumption is crude, but it is fast and often surprisingly good.
mixup: "Naive" does not mean the method is silly. It names one deliberately simple assumption: that features are independent given the class. The assumption is almost always false, yet the classifications can still be right, though the probabilities it reports are often too extreme.
real: In 1998 Mehran Sahami and colleagues at Stanford and Microsoft Research published an early paper on filtering junk e-mail with a Bayesian classifier. In August 2002 the programmer Paul Graham's essay "A Plan for Spam" brought the approach to a wide audience, and Bayesian filtering was soon built into mail programs and tools such as SpamAssassin.

## 1
Suppose you get a message that says "FREE PRIZE, claim now". You do not think hard. The word "free" makes you a bit suspicious. "Prize" adds more suspicion. "Claim now" adds more. Each word is a small clue, and together they make you nearly certain it is spam.

You would be less worried by "meeting at 3 tomorrow". Each of those words is a clue towards a normal message.

**Naive Bayes** does exactly this. For each word, it knows how often the word shows up in spam and in normal messages. It adds up the clues from every word, one at a time, as if each clue were separate from the others, and decides which type is more likely.

It is called "naive" because words are not really independent ("free" and "prize" often come together). But treating them as separate is so simple that it works astonishingly well.

?? What does Naive Bayes do with the words in a message?
- Reads them as a story.
- *Treats each word as a separate piece of evidence and combines them.
- Counts only the first word.
- Translates them.
>> The "naive" part is combining clues as if each were independent of the others.

## 2
**Naive Bayes** uses [[bayes|Bayes' theorem]] to get the probability of each class given the features:

$$P(\text{class} \mid x_1, \dots, x_n) \;\propto\; P(\text{class}) \prod_{i=1}^{n} P(x_i \mid \text{class})$$

The key step is the product. Without any simplification, you would need the probability of every combination of features together, which is impossible to estimate. The "naive" assumption, that features are [[independence|independent]] given the class, lets you multiply one simple probability per feature.

**Training is counting.** For each class, count how often each feature (say each word) appears. Divide by the class's total. That is all.

**Why it matters.** Early spam filters were Naive Bayes, and it still runs in simple text classifiers. It is fast to train, needs little data, handles thousands of features, and is easy to update.

**What it is not.** It is not a deep model, it does not learn how features combine, and its probabilities should not be taken at face value. It is a [[classification]] method, not a way to predict numbers.

**How to think about it.** Each feature votes with a weight (its log-likelihood ratio), and the votes add up. This makes it close in form to [[logistic]] regression, which also adds weighted evidence, but Naive Bayes sets each weight separately by counting, while logistic regression adjusts all weights together to fit the labels. Naive Bayes is also a clean example of the trade between simplicity and data: assume less, and you need more examples. It stays a fast, cheap baseline for [[text-features|text]].

?? Why does Naive Bayes assume independence between features?
- Because features really are independent.
- *It reduces the problem to one simple probability per feature, which can be estimated by counting.
- Because it saves paper.
- To make the model deeper.
>> Without the assumption, you would need the probability of every combination of features.

## 3
**Spam or not? A worked example.** From training emails: 40% are spam, 60% are not.

| Word | P(word in spam email) | P(word in normal email) |
|---|---|---|
| free | 0.30 | 0.02 |
| prize | 0.10 | 0.005 |
| meeting | 0.02 | 0.15 |

A new email contains "free", "prize" and "meeting". Multiply, class by class:

- Spam: $0.4 \times 0.30 \times 0.10 \times 0.02 = 0.00024$.
- Normal: $0.6 \times 0.02 \times 0.005 \times 0.15 = 0.000009$.

Turn them into probabilities by dividing each by the total, $0.00024 + 0.000009 = 0.000249$:

$$P(\text{spam}) = \frac{0.00024}{0.000249} \approx 0.964$$

So 96% spam, even though "meeting" pushed the other way. "Free" and "prize" were stronger clues.

**The zero problem.** If a word never appeared in spam in training, its probability is 0, and the whole product is 0 whatever else the email says. Fix with **smoothing**: add 1 to every count (Laplace smoothing). A word seen 0 times in 400 spam emails gets $(0+1)/(400+2) \approx 0.0025$ rather than 0.

**Many small numbers.** Multiplying hundreds of tiny probabilities underflows. So work with logarithms and add instead.

**Why it can be overconfident.** If "New" and "York" always appear together, the model counts the evidence twice, so its probability is pushed too far towards one class, even if its choice is right.

?? Why add 1 to every word count (smoothing)?
- To make the counts bigger.
- *So a word never seen in one class does not force that class's probability to zero.
- To remove common words.
- To make the model deeper.
>> A single zero would wipe out all the other evidence in the product.

## 4
```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
from sklearn.calibration import CalibratedClassifierCV

nb = make_pipeline(CountVectorizer(min_df=2, ngram_range=(1, 2)),
                   MultinomialNB(alpha=1.0))          # alpha = smoothing
nb.fit(train_texts, train_labels)
print(nb.predict_proba(["free prize, claim now"]))

# probabilities from NB are often extreme; recalibrate if you will use them
cal = make_pipeline(CountVectorizer(min_df=2), CalibratedClassifierCV(MultinomialNB(), cv=5))
```

In log space the decision rule is a sum:

$$\log P(c \mid x) = \log P(c) + \sum_i \log P(x_i \mid c) + \text{const}$$

**Variants.**

| Variant | Features | Use |
|---|---|---|
| Multinomial | Word counts | Text, topics |
| Bernoulli | Word present or absent | Short messages |
| Gaussian | Numbers modelled as bell curves ([[gaussian]]) | Simple numeric data |
| Complement | Counts from the other classes | Imbalanced text, often better |

**Strengths.**

- Training is one pass of counting, so it handles millions of documents and can learn online (`partial_fit`).
- It works with few examples and thousands of features.
- Predictions are fast and the model is easy to inspect: list the words with the strongest weights.

**Limits and fixes.**

- **Probabilities** are poorly calibrated. Use the ranking or recalibrate ([[calibration]]).
- **Correlated features** double count. Remove near-duplicates, or use logistic regression, which handles overlap ([[logistic]]).
- **No interactions**: it cannot learn "this word only matters in that context".
- **Changing language**: spammers adapt, so retrain often ([[drift]], [[retraining]]).

**Use it as a baseline.** Start with Naive Bayes on text; if a fancier model barely beats it, the extra cost may not be worth it ([[baseline]]).

?? Why is it better to add log probabilities than multiply raw probabilities?
- Logarithms are more accurate.
- *Multiplying many tiny numbers underflows to zero in a computer, while sums of logs stay in a safe range.
- Logs make the classes equal.
- It removes the prior.
>> The ordering of classes is unchanged by logs, and arithmetic stays stable.

## 5
**Why does a wrong assumption work?** Domingos and Pazzani (1997) showed that Naive Bayes can classify optimally in many cases even when the independence assumption is badly violated, because classification only needs the correct class to come out on top, not the probabilities to be exact.

**Event models.** McCallum and Nigam (1998) compared the multinomial and Bernoulli versions for text, finding the multinomial usually better on larger vocabularies. Rennie and colleagues (2003) listed the poor assumptions of the standard text version and proposed fixes such as complement Naive Bayes and weight normalisation. Wang and Manning (2012) showed that combining Naive Bayes features with a linear classifier gave strong text baselines.

**Generative or discriminative.** Ng and Jordan (2001) showed that Naive Bayes can approach its error floor faster than logistic regression with little data, though it plateaus higher ([[logistic]]).

**Today.** Transformers beat Naive Bayes on most language tasks, but it remains a fast baseline, a teaching tool, and a component in large-scale filtering. The generative view survives in language models, which model text probabilities directly ([[language-model]]). Related models without the independence assumption include [[bayes-nets]].

Open: how to keep the speed and data-efficiency of simple counting models while recovering the dependencies they ignore, and how to give them reliable probabilities.

?? What did Domingos and Pazzani (1997) show about Naive Bayes?
- Independence is always true.
- *It can classify well even when its independence assumption is badly wrong, because only the top class matters.
- It cannot work on text.
- It needs millions of features.
>> A classification only needs the right class to be ahead, not exact probabilities.

