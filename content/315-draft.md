@@ scale-to-zero
say: Scaling to zero means shutting down every copy of a model server when nobody is using it, so you pay nothing while idle, and accepting a cold-start delay when the next request arrives.
mixup: Scaling to zero is not free. The saving is real only if the model is idle often enough, and the first request after a quiet spell has to wait for the model to load, which for a large model can take minutes, not milliseconds.
real: Knative, an open-source project started at Google and announced in 2018, brought "scale to zero" to Kubernetes: when no requests arrive for a while, it removes all the pods of a service, and when a request comes it starts one again. Machine-learning serving frameworks built on it, such as KServe, offer the same behaviour for models. The idea was borrowed from serverless functions, where you pay only while code runs, and then had to be stretched to cope with models whose files are far bigger than a typical function.

## 1
Think of a shop that is open only when customers come. When nobody has come for an hour, the owner turns off the lights, the heating and the till, and locks up. When someone knocks, the owner comes back, switches everything on, and serves them.

This saves a lot of money if customers are rare. But the first customer waits while the shop warms up. Everyone after that is served quickly, until another quiet spell.

**Scaling to zero** is that for AI models. A model that runs on a costly GPU can be switched off completely when no one is asking it anything. When a question arrives, the system starts the model again. The cost while idle is zero. The price is the wait: loading a large model takes a while, and the first user has to sit through it.

?? What is the trade-off in scaling a model server to zero?
- It makes answers less accurate.
- *You save money while idle, but the first request after idle waits for the model to start.
- It makes the model smaller.
- It means the model forgets its training.
>> Starting from nothing takes time, called a cold start.

## 2
**Scaling to zero** is an [[autoscaling]] setting that lets the number of running copies of a service fall to zero when there is no traffic, and rise again when a request arrives.

The cold-start chain for a model server:

1. a request arrives and finds nothing running,
2. the platform finds a machine, ideally with a free GPU, and starts a container ([[images-registries|pulling its image]] if it is not on the machine),
3. the program starts and loads the weights from disk into GPU memory,
4. the runtime warms up (kernel compiling, cache set-up),
5. the first request is served.

It comes from [[serverless|serverless functions]], where a small function starts in milliseconds. Models are far heavier: a 16 GB file to move, and a scarce GPU to find.

Where you meet it: internal tools used a few hours a day, demos, rarely used specialist or fine-tuned models, development and test environments, and per-customer models ([[multi-lora]]).

What it is not: it is not the same as a cheap, always-on small model, and it is not a good fit for a live customer chat that must answer in two seconds at any hour.

**How to think about it.** It is a bet on idleness. The saving is the idle hours; the cost is the cold-start time paid by the unlucky user. If the model is used all day, the bet loses. If it is used for 30 minutes a day, the bet wins easily. Between the extremes you tune the middle: how long to wait before shutting down, how many copies to keep warm, and how to make the cold start shorter. It sits between [[cost|cost control]] and [[latency]], one of the clearest trade-offs in [[quality-cost-speed]].

?? Which workload suits scaling to zero best?
- A bank's customer chat open 24 hours.
- *An internal tool used by one team for an hour or two a day.
- A trading system that needs answers in milliseconds.
- A model serving constant traffic.
>> Long idle spells make the savings large, and a short wait for the first user is acceptable.

## 3
**The money, with made-up prices.** A GPU server costs \$4 per hour (a made-up figure; check current prices). A month has about 720 hours.

- **Always on**: 720 × \$4 = \$2,880.
- **Used 2 hours a day, scaled to zero the rest**: 60 hours × \$4 = \$240. The saving is about 92%.
- **Used 18 hours a day**: 540 × \$4 = \$2,160. The saving is only 25%, and cold starts are annoying every morning. Better to leave it on.

A rule of thumb: the lower the share of time the model is busy, the larger the saving.

**The wait, by hand.** Cold start for a model with 16 GB of weights (an 8-billion-parameter model at 16 bits):

| Step | Time (typical, varies widely) |
|---|---|
| Find and start a GPU machine | 10 to 60 s if one is free; minutes if a new one must be created |
| Pull the container image (say 10 GB) | 20 s if not cached |
| Load weights: 16 GB at 1 GB/s from network storage | 16 s |
| Warm-up | 5 to 20 s |

Total: roughly 50 to 120 seconds or more.

For a 70B model at 16 bits (140 GB), loading at 1 GB/s takes 140 s alone; from a fast local disk at 7 GB/s, 20 s. So storage speed matters as much as the GPU.

**When does it pay?** If the idle share is $f$ and the GPU costs $c$ per hour, the saving per month is about \$720 \times f \times c$. Compare that with the cost of the delay: how many users hit a cold start per day, and how long they wait. If five users a day wait a minute and a half, that is a small annoyance for a large saving. If hundreds of users hit it, keep one copy warm.

?? Using the made-up prices, what does a GPU that is used 2 hours a day and scaled to zero cost per month?
- \$2,880
- *About \$240
- About \$24
- \$0
>> Running 60 hours a month at \$4 an hour costs \$240.

## 4
**An example with Knative-style settings** (the annotations shown are those used by Knative Serving; check your platform's current names).

```yaml
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: policy-llm
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/min-scale: "0"      # allow zero
        autoscaling.knative.dev/max-scale: "4"
        autoscaling.knative.dev/scale-to-zero-pod-retention-period: "10m"
        autoscaling.knative.dev/target: "8"          # concurrent requests per pod
    spec:
      timeoutSeconds: 300                            # let the cold start finish
      containers:
        - image: registry.example.com/llm-server:1.4
          resources:
            limits:
              nvidia.com/gpu: "1"
```

**Where the time goes, and how to cut it.**

| Delay | Remedy |
|---|---|
| Finding a GPU | keep a pool of spare nodes; use a cluster scheduler that holds capacity ([[cluster-schedulers]], [[gpus-on-k8s]]) |
| Image pull | smaller images; pre-pull to nodes; cache on local disk ([[images-registries]]) |
| Weight loading | fast local NVMe; store weights in a format that loads directly (safetensors); load shards in parallel; keep a copy in host memory |
| Runtime warm-up | save compiled graphs; avoid recompiling; use smaller capture sizes |
| Retention period | a longer idle timeout means fewer cold starts, and more cost |

**Design choices.**

- **Idle timeout**: 5 to 30 minutes is typical. Look at your request gaps; set the timeout just beyond the usual gap.
- **Minimum of one in office hours**: scale to zero overnight and at weekends only, with a schedule ([[scheduling]]).
- **Tell users**: a request that waits 90 seconds needs a progress message or an asynchronous design (queue the job, notify on completion: [[queues]]) rather than a spinning wheel.
- **HTTP timeouts**: gateways and load balancers often cut requests after 30 to 60 seconds; raise them for cold starts or return "starting" and retry ([[fallbacks]]).
- **Health checks**: mark a server ready only after warm-up, not when the process starts, or the first request lands on a model that is not ready.
- **Hosted alternatives**: serverless GPU platforms and per-token APIs hide this and charge for use ([[llm-api]], [[serverless]]). A shared base model with many adapters avoids one cold start per customer ([[multi-lora]]).

**Failure modes.** A thundering herd after a long idle (many users arrive together and trigger many scale-ups); GPU capacity not available when you need it (the platform cannot find a free card); and billing surprises from keeping many copies warm. Monitor cold-start time as a metric with its own alert ([[slos]]).

?? Why should a model server report "ready" only after warm-up?
- To save money.
- *Otherwise the first request may reach a server that is still loading or compiling and fail or stall.
- Because warm-up deletes the cache.
- Because load balancers require it.
>> Readiness must mean the server can answer, not merely that its process has started.

## 5
**Faster loading is the main research direction.** Fu and colleagues (2024) presented ServerlessLLM, a system that speeds up cold starts for language models by loading checkpoints from fast local storage in a format designed for it, keeping models in host memory, and scheduling requests on machines that already hold the weights. They reported large reductions in start-up delay compared with standard loaders. Other systems stream weights from one GPU's memory to another, or begin serving the first layers while the rest still load.

**Snapshots.** Some platforms snapshot a running process, including GPU memory, and restore it on demand, which can cut a start from minutes to seconds. This is still maturing, and depends on drivers and hardware.

**Why it matters more with agents.** Agents and many small specialised models create long tails of rarely used endpoints. If each needs its own always-on GPU, cost explodes; scale-to-zero, shared adapters and fast loading make that tail affordable ([[multi-lora]], [[agent-scale]]).

**Counter-trend.** As prices per token fall and shared hosted APIs improve, many teams skip self-hosting for the quiet tail, and keep self-hosted GPUs for steady, heavy, or sensitive traffic ([[on-prem]], [[self-hosting]]).

**Open questions.**

- How short can a cold start for a very large model become, given physical limits on moving hundreds of gigabytes?
- How to forecast demand well enough to pre-warm just in time.
- How to share GPUs among many idle models without hurting the busy ones ([[gpu-sharing]]).
- How to give users a good experience during the wait, such as answering first with a small model while the big one loads.

?? What was a main contribution of ServerlessLLM (Fu and colleagues, 2024)?
- A new language model.
- *Faster cold starts through quick checkpoint loading, memory caching and locality-aware scheduling.
- A way to avoid GPUs.
- A new tokeniser.
>> Loading large checkpoints dominates cold-start time, so the system optimised how and where they are loaded.

@@ residency
say: Data residency is about where your data and the models that process it physically sit, because laws and contracts may forbid some data from leaving a country or region.
mixup: Using a provider's "regional" setting does not automatically keep everything in the region. Prompts, logs, embeddings, backups, caches and support staff access can each live or travel elsewhere, and residency, sovereignty and privacy are related but different things.
real: In July 2020 the Court of Justice of the European Union, in the case known as Schrems II, struck down the Privacy Shield arrangement that had allowed personal data to flow from the EU to the United States, and said that other transfer tools needed extra checks. Companies using cloud services had to map where data went, and many moved it into EU regions or added legal and technical safeguards. It showed how a court ruling can change where an AI system is allowed to run.

## 1
Imagine you keep your family's important papers in a safe. One day a rule says: "These papers must stay in this country." If your safe is in a bank vault in another country, you have a problem. If you have copies in three places, you must know where each one is.

Data works the same way. It is not floating in the air. A "cloud" is a set of real buildings full of computers, in real countries, under real laws. When you send a customer's details to an AI model, they travel to one of those buildings and are processed there.

**Data residency** is knowing and choosing which buildings, and so which countries, your data and your AI models live in. Some laws, regulators and contracts say certain data, such as health or bank records, must stay inside a country or region. So the question "where does this run?" is not a detail. It decides whether you may use a service at all.

?? Why does it matter which country an AI service's computers are in?
- Because distance makes answers wrong.
- *Laws and contracts may require certain data to stay inside a country or region.
- Because models only work in one country.
- Because the weather affects them.
>> The computers are in real places, so the law of those places, and rules about crossing borders, apply to the data.

## 2
**Data residency** means the physical or legal location where data is stored and processed. A related idea, **data localisation**, is a legal requirement that data stay in a country. **Sovereignty** goes further: who has legal control over the data and the system, whatever its location ([[sovereign-ai]]).

In an AI system, many things carry data:

- the prompts and documents you send,
- the model's answers,
- logs and traces ([[tracing]]),
- embeddings and the vector index ([[vector-db]]),
- caches, backups and fine-tuning data,
- support staff and engineers who can see them.

Where you meet it: banks, hospitals, governments, and any company that serves customers in places with data rules. Examples of such rules: the EU's GDPR, the UAE's personal data law (Federal Decree-Law No. 45 of 2021), China's PIPL and India's DPDP Act (2023), plus sector rules from central banks and health regulators.

What it is not: it is not the same as [[privacy]] or security. Data can be in the right country and still be badly protected, or well protected and in the wrong country. And it is not only about storage: *processing* in another region may count.

**How to think about it.** Residency is a map of data flows, checked against rules. For each kind of data, ask: where is it stored, where is it processed, who can access it, and where do copies go? Cloud providers organise their services into [[cloud|regions]], and most sell options to keep data in one region, but each AI feature must be checked separately. This leads to the choices later in this part of the course: use a regional endpoint, run a model in your own country's cloud region, host it yourself ([[self-hosting]]), or run it in your own data centre ([[on-prem]]).

?? Which of these might also need to stay in the required country, besides the user's documents?
- Nothing else.
- *Logs, embeddings, backups and caches that contain or derive from the data.
- Only the model's name.
- Only the GPU's serial number.
>> Derived and copied data still carries the original information, so it falls under the same rules.

## 3
**Mapping a data flow by hand.** An assistant answers staff questions about customer contracts, and the rule says customer data must stay in the country.

| Step | Where it happens | Stays in country? |
|---|---|---|
| Documents stored | Cloud storage, in-country region | yes |
| Index of chunks and embeddings | Vector database, in-country | yes |
| User's question | App server, in-country | yes |
| Model call | Provider's "global" endpoint, may run in any region | **no, unknown** |
| Logs of prompts | Provider's logging service, in the US | **no** |
| Support access | Engineers in another country may view data on request | **depends on contract** |

Two rows fail. Fixes: pick the provider's in-country endpoint (or a model hosted in your own region), switch off provider-side logging or send logs to your own in-country store, and agree contract terms on support access. Then draw the table again and check every row.

**A short checklist of questions.**

1. What kinds of data enter the system, and which rules apply to each?
2. Where does each step run? Ask the provider in writing, not just read the marketing page.
3. Does the provider keep prompts, for how long, and where?
4. Who can access data, from where?
5. What happens in a failure: does traffic spill over into another region ([[fallbacks]], [[disaster-recovery]])?
6. Can you prove all this to an auditor?

**Why fallbacks matter.** Many AI gateways fail over to a second provider or region when the first is busy. If that second region is abroad, a routine failover quietly breaks the rule. Residency must be built into routing rules, not only into storage.

?? Why can a failover to a backup region break a residency rule?
- Backup regions are slower.
- *The backup may be in another country, so data crosses a border without anyone deciding it should.
- Failover deletes the data.
- Failover is illegal everywhere.
>> Automatic routing can move processing to a place the rules do not allow.

## 4
**Controls in practice.**

| Layer | Control |
|---|---|
| Cloud account | restrict allowed regions with organisation policy (for example region allow-lists) |
| Storage and index | create buckets and databases only in approved regions; encrypt with keys held in-country ([[secrets]], [[crypto]]) |
| Model endpoints | use in-region deployments or endpoints; check whether "cross-region inference" or "global" routing is on by default and turn it off if it breaks your rules |
| Gateway | pin routes to in-region models; block calls to other endpoints ([[gateway]]) |
| Logs and traces | store in-region; redact personal data before they leave ([[redaction]]) |
| Providers | contracts on retention, sub-processors, support access; zero-retention options where offered |
| Evidence | audit logs and an up-to-date data-flow map ([[audit-logs]], [[governance]]) |

A simple guard in code that refuses to call an endpoint outside the approved list:

```python
ALLOWED = {"uae-north", "uae-central"}           # regions approved for this data class

def call_model(endpoint, payload):
    if endpoint.region not in ALLOWED:
        raise PermissionError(f"{endpoint.region} not allowed for this data class")
    return endpoint.invoke(payload)
```

**Typical options, from least to most control.**

| Option | Control | Effort | Notes |
|---|---|---|---|
| Hosted API, default routing | low | low | processing location may be unknown |
| Hosted API with a regional endpoint | medium | low | check logging and support access |
| Dedicated model in your cloud region | high | medium | your account, your region, still the provider's cloud |
| Self-hosted open-weight model in a local cloud | higher | high | you run the stack ([[self-hosting]], [[open-weights]]) |
| On-premises | highest | highest | your own building ([[on-prem]]) |

**Pitfalls.**

- **Embeddings and indexes** are often forgotten, though they can leak content.
- **Telemetry and crash reports** may go to the vendor's home region.
- **Foreign laws with long reach**: a provider headquartered abroad may be compelled by its own country's law to hand over data even from a local data centre. That is a sovereignty question, not only residency ([[sovereign-ai]]).
- **Training use**: confirm that your data is not used to train the provider's models.
- **Different data, different rules**: classify data (public, internal, confidential, regulated) so that only the regulated part needs strict handling ([[data-governance]]).

?? A provider offers a "regional" model endpoint. What else should you still check?
- Nothing, regional means everything is local.
- *Logging, caching, backups and support access, which may sit outside the region.
- The colour of the logo.
- Only the price.
>> A regional endpoint covers where the model runs; other features may store or move data elsewhere.

## 5
**The law moves.** Schrems II (2020) forced companies to reassess transfers to the United States, and later arrangements between the EU and the US replaced Privacy Shield, with legal challenges likely to continue. Data-protection and AI laws are multiplying: the EU's AI Act, national rules in the Gulf, India and elsewhere, and sector rules from financial regulators ([[ai-law]]). Each adds duties on where data sits and who may process it.

**Providers respond.** Large cloud and model providers now sell regional deployments, in-country processing for some models, "sovereign cloud" offerings run with local partners, and options for customer-held encryption keys ([[confidential-computing]]). Governments in the Gulf, Europe and Asia are funding national or regional AI compute so that sensitive work need not leave their jurisdiction ([[sovereign-ai]], [[datacentres]]).

**Technical routes that reduce the need to move data.** Federated learning keeps raw data where it is and moves model updates instead ([[federated]]); confidential computing protects data while it is processed, even on a provider's machine, by using hardware-protected enclaves; and running open-weight models locally removes the external call altogether ([[local-models]]). None is a complete answer. Confidential computing, for instance, protects against some insiders and not against all legal demands.

**Open questions.**

- Whether residency (where) or control (who) is the right thing to regulate, since a provider's nationality may matter more than the building's.
- How to verify claims about where data is processed, when all you have is a contract.
- How to get the benefits of the strongest models, often hosted abroad, while complying with local rules.
- How rules should treat model weights and embeddings that are derived from personal data ([[memorisation]], [[unlearning]]).

?? What did the Schrems II ruling (2020) do?
- It banned all cloud services.
- *It struck down Privacy Shield for EU-US personal data transfers and required extra checks on other transfer tools.
- It created the GDPR.
- It required all data to be stored in the United States.
>> The court's decision forced firms to map and justify where personal data went.

@@ on-prem
say: On-premises AI means running models on hardware in your own data centre, giving you control over the data and the system, in exchange for paying for and running everything yourself.
mixup: On-premises does not mean a model that is automatically safe or cheap. You must buy GPUs, power and cool them, patch the software and staff the team, and the model you can run on your own hardware is only as good as the open or licensed weights you can obtain.
real: In May 2023, Samsung reportedly restricted employees' use of public generative AI tools after staff pasted sensitive internal material, including source code, into ChatGPT. The episode was one of the best-known cases of a large firm worrying that prompts sent to an outside service leave its control, and it pushed many companies to look at running models inside their own walls.

## 1
You can eat out, or you can cook at home. A restaurant is easy: someone else buys the food, owns the kitchen and cleans up. But you must trust them with your order, your table and your time. Cooking at home gives you full control, you know exactly what goes into the food, but you must buy the stove, shop, cook, and wash up.

Using an AI service over the internet is eating out. **On-premises AI** is cooking at home: the models run on computers you own, in your own building (or one you rent exclusively), behind your own doors. The data never leaves.

Banks, hospitals, defence groups and governments often choose this when they hold information that must not leave their control. They accept the extra work, because for them control matters more than convenience.

?? Why might a bank run an AI model in its own data centre?
- Because it is always cheaper.
- *To keep sensitive data inside its own walls and control the system.
- Because outside services cannot understand banking.
- Because the model learns faster at home.
>> On-premises gives control over where data goes and who can see it.

## 2
**On-premises (on-prem) AI** is running AI models on hardware that the organisation owns or exclusively controls, in its own data centre or a dedicated co-location room, instead of using a shared cloud service.

It is [[self-hosting]] taken to its fullest. What you need:

- **Compute**: GPU servers ([[gpu]], [[ai-chips]]) with fast links inside and between them ([[interconnects]]).
- **Facilities**: power, cooling, space and a network ([[datacentres]]).
- **Software**: an operating system, drivers, a container platform such as [[kubernetes]], a [[serving-engines|serving engine]], a [[gateway]] and [[monitoring]].
- **Models**: open-weight models you may run ([[open-weights]]), or models licensed to run in your environment.
- **People**: engineers to run it, patch it, secure it and be on call ([[on-call]]).

Why choose it: control of data and access, rules that forbid external processing ([[residency]]), steady heavy usage where owning is cheaper than renting, low delay to systems in the same building, and independence from a supplier's outages or terms.

What it is not: it is not the same as "private cloud" at a provider (their hardware, dedicated to you), and not necessarily air-gapped (cut off from the internet), though some sites are.

**How to think about it.** It is a trade between control and effort. Cloud APIs sell effort-saving and the newest models; on-prem sells control and a predictable cost at high use. The common answer is mixed: the most sensitive and busiest work runs on-prem, and the rest uses cloud services ([[sovereign-ai]] describes the national version of this argument). Which models you can run is the limit: you are choosing from what you can lawfully and technically host.

?? Which of these is a cost of on-premises AI that cloud APIs hide from you?
- The price of a prompt.
- *Buying and running GPUs, power, cooling, security patching and a team to operate them.
- Reading documentation.
- Paying for tokens.
>> You take on the whole stack, from buildings to software.

## 3
**Buy or rent? A sum with made-up prices.** (Real prices vary a great deal; the point is the method.)

- An eight-GPU server costs \$300,000 to buy. Add networking, racks and installation: \$50,000. Total \$350,000.
- Power and cooling, plus staff share and support: \$120,000 a year.
- Life of the hardware: 4 years.

Yearly cost owned: \$350,000 / 4 + \$120,000 = \$87,500 + \$120,000 = \$207,500, or about \$17,300 a month.

Renting a similar server in the cloud: say \$50 per hour → \$36,000 per month if always on.

**Break-even.** If you would use the cloud server for \$36,000/month all the time, owning (\$17,300) wins. But if you need it only 30% of the time, renting by the hour would cost about \$10,800 a month, and renting wins. So on-prem pays when use is high and steady, which is why batch work and constant internal traffic suit it, and spiky or small workloads do not.

**Capacity check.** Can the box serve your staff? Take a 70B model on 8-bit weights: 70 GB of weights ([[gpu-sizing]]). One server with eight 80 GB GPUs could run several copies. If each copy handles 40 concurrent users, four copies serve 160 at once, and with typical usage (each user active a small fraction of the time) that might serve thousands of employees.

**Other costs to list.** Spare parts and a second site for resilience ([[disaster-recovery]]); security tools; the engineer who can run GPUs at 3 a.m.; upgrades, since hardware ages fast; and the delay of buying: lead times for GPUs can be months.

?? In the made-up example, when does renting beat owning?
- When the server is used all day, every day.
- *When the server is needed only a small share of the time.
- Never.
- When the cloud is more expensive per hour.
>> Owning has fixed costs; low use spreads them over little work, so hourly renting is cheaper.

## 4
**A typical on-prem stack.**

| Layer | Examples | Notes |
|---|---|---|
| Hardware | GPU servers, fast network (InfiniBand or high-speed Ethernet), NVMe storage | plan for power: a dense GPU rack can need tens of kilowatts |
| Cluster | Kubernetes with the GPU operator, a scheduler such as Slurm or Kueue | [[gpus-on-k8s]], [[cluster-schedulers]] |
| Serving | vLLM, SGLang, TensorRT-LLM, Triton | [[serving-engines]] |
| Models | open-weight families from several labs, your own fine-tunes | check licences ([[open-weights]]) |
| Gateway | auth, quotas, routing, logging, redaction | [[gateway]], [[redaction]] |
| Observability | metrics, traces, GPU health | [[monitoring]], [[tracing]] |
| Security | network segmentation, secrets, patching, access reviews | [[endpoint-security]], [[secrets]], [[access-control]] |
| Supply chain | scanned images, signed models | [[supply-chain]], [[model-signing]] |

**Serving a model on-prem with an OpenAI-compatible API** (for example with vLLM):

```bash
vllm serve /models/my-llm-70b-instruct \
  --tensor-parallel-size 4 \
  --max-model-len 16384 \
  --gpu-memory-utilization 0.90
```

Apps then call it as they would a hosted API by changing the base URL, which keeps code portable between on-prem and cloud ([[llm-api]]).

**Decisions that matter.**

- **Air-gapped or not.** Without internet, updates, models and packages must be brought in through a controlled path and scanned ([[supply-chain]]).
- **Model choice.** On-prem means open-weight models or licensed ones. Evaluate them on your own tasks ([[evals]], [[golden-sets]]); leaderboards do not say how a model does on your documents.
- **Capacity planning.** Size for peak and for failure ([[gpu-sizing]]); keep spare GPUs.
- **Updates.** New, better models arrive often. Plan a regular process to test and swap them ([[model-registry]], [[canary]], [[rollback]]).
- **Security of weights and data.** Treat model files as sensitive assets, protect inference endpoints, log and review access ([[audit-logs]], [[model-theft]]).
- **Hybrid.** Route sensitive requests to on-prem and general ones to a cloud model, deciding by data class ([[model-routing]]).

**Failure modes.** Underestimating power and cooling; GPU failures in long jobs; a driver update breaking the serving stack; "shadow IT" when the official system is too slow and staff use public tools anyway; and models that age while the team is busy running the machine.

?? Why is it useful to expose an on-prem model through an API shaped like a hosted one?
- It makes the model smarter.
- *Applications can switch between on-prem and cloud models by changing the address, keeping code portable.
- It removes the need for GPUs.
- It speeds up the network.
>> A common API shape decouples applications from where the model runs.

## 5
**Open models narrow the gap.** For years the strongest models were available only through providers' services. Then open-weight releases, such as Meta's Llama series (from 2023), Mistral's models, and the open-weight DeepSeek-R1 reasoning model released in January 2025 under a permissive licence, brought strong capabilities to anyone with enough GPUs. The more capable open models become, the less on-prem means settling for second best, though the very strongest closed systems may still lead on some tasks ([[open-weights]], [[local-models]]).

**Hardware is getting denser.** Rack-scale GPU systems pack dozens of chips with very fast links, which means more power and liquid cooling in the facility, and makes on-prem AI a data-centre construction question as much as a software one ([[datacentres]], [[energy]]).

**Protecting data on shared machines.** Confidential computing, where the processor shields data and model weights even from the machine's owner, may let organisations use outside hardware with some of the guarantees of their own ([[confidential-computing]]). Some providers now also offer to run their proprietary models inside a customer's environment, blurring the line between cloud and on-prem.

**Policy.** Governments increasingly treat compute as strategic, funding national or sector-specific AI infrastructure so that regulated bodies can run models at home ([[sovereign-ai]], [[compute-governance]]).

**Open questions.**

- How much of the performance of leading closed models can ever be had on private hardware.
- How to keep on-prem models current without a large permanent team.
- How to secure large model files and inference servers against theft and tampering ([[model-theft]]).
- How to account fairly for the full cost, including power and staff, when comparing with falling per-token prices from cloud services.

?? What has made on-premises AI more capable in recent years?
- Smaller buildings.
- *Releases of strong open-weight models that organisations can run on their own hardware.
- Free electricity.
- A ban on cloud services.
>> Open-weight models mean the model itself is no longer locked behind a provider's service.

@@ model-routing
say: Model routing sends each request to the cheapest model that can handle it well, so easy questions use small cheap models and only hard ones use the strongest.
mixup: Routing is not load balancing. A load balancer spreads identical work across identical servers; a router decides which different model is right for each request, and it can be wrong, sending a hard question to a weak model.
real: In 2024 researchers from UC Berkeley, Anyscale and Canva (Ong and colleagues) released RouteLLM, an open framework for routers that choose between a strong, costly model and a weak, cheap one for each query. They trained routers on human preference data from the Chatbot Arena, and reported that routing could cut costs by large factors, over 85% on one benchmark, while keeping most of the strong model's quality.

## 1
A hospital does not send every patient to the top surgeon. A person with a cold sees a nurse. A person with a broken arm sees a doctor. Only the hardest cases go to the specialist. Someone at the front desk decides, quickly, who needs whom.

If every patient saw the specialist, the quality would be superb, and the waiting list and the bill would be enormous. The front desk keeps the specialist for the cases that need them.

**Model routing** is the front desk for AI. A small, quick check looks at each incoming question and decides which model should answer. "What are your opening hours?" goes to a small, cheap model. "Compare these three contracts and list the conflicting clauses" goes to the strongest. The user sees one assistant, and the company pays much less.

?? What does a model router do?
- It trains new models.
- *It decides, for each request, which model should answer it.
- It translates questions.
- It spreads requests evenly across identical servers.
>> Routing matches the difficulty of each request to the capability and cost of a model.

## 2
**Model routing** is choosing, per request, among several models that differ in cost, speed and ability. It usually lives in an [[gateway|AI gateway]], which sees every request.

Ways to route:

- **Rules**: by task type or keywords ("summarise" goes to model A), user tier, language, or length.
- **Classifier**: a small model predicts how hard the request is, or which model will do best.
- **Learned router**: trained on examples where you know how each model performed, to predict whether the cheap model's answer will be good enough.
- **Cascade**: try the cheap model first, check the answer, and only if it looks weak, call the stronger one.
- **Cost or latency limits**: switch models when budgets or response times demand.

Why it matters: prices differ by 10 to 100 times between small and large models, and many requests are easy. Routing captures that gap. It is the main tool for getting out of the triangle in [[quality-cost-speed]]: not one point, but a good point for each request.

What it is not: it is not [[load-balancing]], not [[fallbacks]] (switching when something breaks, though routers often include that), and not mixture-of-experts, which routes inside one model ([[moe]]).

**How to think about it.** A router is a small prediction problem sitting in front of a big one: given the request, which model will be good enough? Its mistakes cost something in each direction. Sending an easy request to the big model wastes money; sending a hard one to the small model loses quality, which is worse. So routers are tuned to be cautious, and you must measure them with a [[golden-sets|golden set]] and [[online-evals|live checks]]. The saving at scale shows up in [[cost-per-task]].

?? Which mistake from a router is usually worse for users?
- Sending an easy request to a strong model.
- *Sending a hard request to a weak model.
- Sending a request to any model.
- Logging a request.
>> The first only costs extra money; the second gives a wrong or poor answer.

## 3
**Savings by hand, with made-up prices.** A weak model costs $0.001 per request; a strong model costs $0.03. Out of 1,000 requests, say 70% are easy: the weak model answers 95% of them well, versus 98% for the strong model. The remaining 30% are hard: the weak model answers 60% well, the strong model 92%.

**All strong**: cost 1,000 × $0.03 = $30. Quality: 0.7 × 98% + 0.3 × 92% = 68.6% + 27.6% = 96.2%.

**All weak**: cost 1,000 × $0.001 = $1. Quality: 0.7 × 95% + 0.3 × 60% = 66.5% + 18% = 84.5%.

**Perfect routing** (easy to weak, hard to strong): cost = 700 × $0.001 + 300 × $0.03 = $0.70 + $9 = $9.70. Quality: 0.7 × 95% + 0.3 × 92% = 66.5% + 27.6% = 94.1%.

So perfect routing costs 32% as much as all-strong, with quality only 2.1 points lower.

**A real router makes mistakes.** Suppose it correctly spots 90% of hard requests and sends 10% of them to the weak model. And it wrongly sends 10% of easy requests to the strong model. Then:

- Hard to strong: 270 requests; hard to weak: 30.
- Easy to weak: 630; easy to strong: 70.
- Cost: (630 + 30) × $0.001 + (270 + 70) × $0.03 = $0.66 + $10.20 = $10.86.
- Quality: easy weak 630 × 95% + easy strong 70 × 98% + hard strong 270 × 92% + hard weak 30 × 60% = 598.5 + 68.6 + 248.4 + 18 = 933.5 out of 1,000 = 93.4%.

Cost is 36% of all-strong with 93.4% quality, against 96.2% for all-strong. Whether those 2.8 lost points are acceptable is a business decision. For a chatbot, probably yes; for legal advice, no.

**Add the router's own cost.** A classifier costing $0.0001 per request adds $0.10 for 1,000, a small amount. A router that calls a large model to judge difficulty could cost as much as it saves.

?? In the example, what is the cost of perfect routing compared with sending everything to the strong model?
- About 3%.
- *About 32%.
- About 100%.
- About 70%.
>> $9.70 against $30 is about 32%.

## 4
A cascade with a confidence check, plus a simple learned-router sketch.

```python
def answer(request, weak, strong, judge, threshold=0.7):
    draft = weak(request)
    score = judge(request, draft)            # 0 to 1: is this answer adequate?
    if score >= threshold:
        return draft, "weak"
    return strong(request), "strong"
```

**Learned router: the recipe.**

1. Collect several thousand real requests.
2. Run both models on each; grade the answers (with a [[rubrics|rubric]] and [[llm-judge|judge]], validated against humans).
3. Label each request: "weak is good enough" or "needs strong".
4. Train a small classifier on the request text (embeddings plus logistic regression, or a small fine-tuned model) ([[classification]], [[embedding-models]]).
5. Pick the threshold on a validation set to hit your target: for example, "send to weak only if the chance it is good enough is at least 90%".
6. Test on held-out data, then deploy gradually ([[canary]]).

```python
from sklearn.linear_model import LogisticRegression
X = embed(requests)                      # request embeddings
y = weak_was_good_enough                  # 1 or 0, from graded comparisons
router = LogisticRegression(max_iter=1000).fit(X, y)
p_ok = router.predict_proba(embed([new_request]))[0, 1]
model = "weak" if p_ok >= 0.9 else "strong"
```

**Approaches compared.**

| Approach | Cost to build | Router delay | Notes |
|---|---|---|---|
| Rules | very low | none | works when task types are clear |
| Classifier on embeddings | low | a few ms | simple and fast |
| Fine-tuned small LM as router | medium | tens of ms | better at subtle difficulty |
| Cascade with a checker | low | adds the weak model's time when it fails | the checker must be reliable |
| Provider-managed routers | none | varies | less control; check what data they see |

**Practical habits.**

- **Log every decision** with the request, model chosen and outcome ([[tracing]]), then review the cheap-model answers that users disliked.
- **Keep an escape hatch**: users, or the assistant itself, can ask to "try again with the best model".
- **Combine with caching** ([[semantic-cache]]), which avoids calls entirely, and with [[batch-api|batch]] pricing for work that can wait.
- **Consider data rules**: route by data class too, sending regulated data only to approved models ([[residency]]).
- **Re-tune when models change.** A new cheap model may handle more, and the router's training labels go stale.
- **Watch the tail**: average quality can look fine while a category (say, numbers in tables) is consistently mishandled; measure per segment.

**Failure modes.** A router that is too keen to save money; drift as users' questions change; cascades where the checker approves wrong answers; and added latency from two model calls on hard requests.

?? Why measure routing quality per category and not only on average?
- Averages are illegal.
- *A router may do well overall while consistently sending one kind of request to a model that handles it badly.
- Categories make the router faster.
- The strong model cannot be averaged.
>> Hidden weak spots matter, and averages can mask them.

## 5
**Landmarks.** Chen, Zaharia and Zou (2023) proposed FrugalGPT, covering ways to cut language-model costs: shorter prompts, approximating with cheaper models, and cascades that call models in turn from cheap to dear, stopping when a scorer trusts the answer. They reported cost reductions of up to about 98% while matching the best model on some tasks. Ding and colleagues (2024) described Hybrid LLM, a router that predicts whether a small model's answer will be close in quality to a large model's, with a tunable quality target. Ong and colleagues (2024) released RouteLLM, with routers trained on preference data, and showed that they transferred to model pairs not seen in training.

**Beyond two models.** Work on routing among many models, and on "mixtures of agents" that combine several models' answers, treats the model pool as a market of specialists. Commercial routers and gateways now offer model selection by price, latency or measured quality.

**Routing the thinking.** With reasoning models, the choice is also how much thinking to buy for each question, so routers may pick not only a model but a thinking budget ([[test-time-compute]]).

**Open questions.**

- How to predict difficulty before running the model, since difficulty for a model is not the same as difficulty for a person.
- How to keep routers reliable under shifts in the kinds of questions asked.
- How to evaluate a whole routed system fairly when each user sees different models.
- How to handle risk: for rare but costly errors, whether a router can ever be trusted to send the request to a weak model.

?? What did Ong and colleagues (2024) show with RouteLLM?
- That routers never work.
- *Routers trained on human preference data can send queries between a strong and a weak model, cutting costs a lot while keeping most of the quality.
- That one model is enough.
- That routing needs no data.
>> Their routers learned from preferences which queries needed the strong model.

@@ fallbacks
say: When a model provider is down, slow or refusing, a good app retries sensibly, switches to another model, or degrades gracefully, instead of showing the user an error.
mixup: Retrying harder is not the same as being resilient. Instant, repeated retries pile more load onto a struggling service, and a fallback model may answer differently, so it must be tested and must obey the same data rules.
real: In 2015 Marc Brooker of Amazon Web Services published an article on exponential backoff and jitter, showing in simulation that when many clients retry a failing service at the same moments, they keep colliding, and that adding random delay to each retry spreads the load and finishes the work sooner. The advice became standard in cloud client libraries, and today it is the first rule when calling a busy model API.

## 1
You ring a restaurant to book a table and the line is busy. You could redial every second, and so could everyone else, and the line stays jammed. Or you wait a bit, try again, wait a little longer, and try once more. If it is still busy, you try a different restaurant. And if none has a table, you make sandwiches at home, not a perfect dinner but you eat.

An app that calls an AI model faces the same things. Providers have outages, slow spells and limits on how many requests you may send. A well-built app has a plan: wait and try again, politely; if that fails, use another model or provider; and if everything fails, give the user something useful and honest instead of a blank error.

That plan is **fallbacks and retries**. It is what makes a product feel reliable even when the parts it depends on are not.

?? Why is retrying instantly, many times, a bad idea when a service is struggling?
- It makes the answer longer.
- *It adds more load to a service that is already overloaded, and everyone retrying at once keeps it jammed.
- It is illegal.
- It makes the model forget.
>> Waiting longer between tries, with some randomness, lets the service recover.

## 2
**Retries** repeat a failed call, after a delay. **Fallbacks** switch to an alternative when the first choice keeps failing. **Graceful degradation** gives a reduced but useful service when no full answer is possible.

What can fail with model calls:

- **Errors**: server errors (HTTP 500, 503), timeouts, dropped connections.
- **Rate limits**: HTTP 429 "too many requests" ([[rate-limits]]).
- **Slowness**: no error, but the answer arrives after 40 seconds.
- **Bad output**: broken JSON, an empty answer, a refusal ([[structured-output]]).
- **Policy blocks** or content filter triggers ([[content-filters]]).

A typical ladder:

1. Retry the same model, with backoff.
2. Switch to a second model at the same provider.
3. Switch to a second provider.
4. Degrade: answer from cache ([[semantic-cache]]), return search results without a generated summary, or say that the assistant is unavailable and offer a human route.

You meet this in any production assistant, and it is normally implemented in the [[gateway|AI gateway]], so every app gets it without writing its own.

What it is not: it is not [[load-balancing]] (spreading healthy traffic) and not [[disaster-recovery]] (restoring after a major loss), though they share ideas.

**How to think about it.** Think of failures as normal, expected events. Each layer of the ladder catches a bigger class of failure, at a higher cost in quality or money. The tricky part is that the fallback is a different model: its tone, format and limits may differ, which is why fallbacks must be tested like the main path ([[evals]]), and why routing and fallbacks share a home with [[model-routing]].

?? What is "graceful degradation" for an AI assistant?
- Turning the assistant off for good.
- *Offering a reduced but still useful service, such as search results without a written summary, when full answers are not possible.
- Making the model smaller during training.
- Hiding all errors from the logs.
>> The product keeps helping in a limited way instead of failing completely.

## 3
**Backoff by hand.** Wait times double each retry, up to a cap. With a base of 1 second and a cap of 30 seconds:

| Attempt | Wait without jitter |
|---|---|
| 1 | 1 s |
| 2 | 2 s |
| 3 | 4 s |
| 4 | 8 s |
| 5 | 16 s |
| 6 | 30 s (capped) |

**Add jitter.** With "full jitter", each wait is a random number between 0 and the value in the table. So attempt 3 waits somewhere between 0 and 4 seconds. Now 1,000 clients that failed together do not all return at the same instant.

**What to retry and what not.**

- Retry: 429, 500, 502, 503, 504, timeouts.
- Do not retry: 400 (your request is wrong), 401 or 403 (credentials), content policy errors. Repeating changes nothing.
- If the provider sends a `Retry-After` header, obey it.

**The arithmetic of a fallback.** Suppose each of two providers is available 99.5% of the time. If their failures were independent, both are down together only 0.5% × 0.5% = 0.0025% of the time, so combined availability is 99.9975%. In real life failures are not fully independent (a shared cloud region, a shared bug in your own code, a network problem on your side), so the true figure is lower, but the gain is still large.

**Timeouts.** Retries need a time budget. If the user will wait 20 seconds in total, and each attempt may take up to 8 seconds, you can try at most twice. Better: set a shorter timeout for time to first token (say 5 s) and a longer one for the whole answer.

**Duplicate effects.** If a retried call has a side effect, such as sending an email through an agent tool, a retry could do it twice. Safe retries need an idempotency key, which marks "this is the same operation" so it runs once ([[tool-use]]).

?? Which error should you NOT retry?
- HTTP 503, service unavailable.
- A timeout.
- HTTP 429 with a Retry-After header.
- *HTTP 400, your request is malformed.
>> Repeating a request that is wrong will fail the same way each time.

## 4
A small resilient caller. In production you would normally use the library or gateway feature (for example in LiteLLM, Portkey or your cloud's SDK) rather than hand-rolling.

```python
import random, time

RETRYABLE = {429, 500, 502, 503, 504}

class ModelError(Exception):
    def __init__(self, status): self.status = status

def call_with_retry(call, attempts=4, base=1.0, cap=30.0, deadline=None):
    for i in range(attempts):
        try:
            return call()
        except ModelError as e:
            if e.status not in RETRYABLE or i == attempts - 1:
                raise
            wait = random.uniform(0, min(cap, base * 2 ** i))   # full jitter
            if deadline and time.monotonic() + wait > deadline:
                raise
            time.sleep(wait)

def answer(request, ladder):
    """ladder: list of callables, best first. Each is tried with retries."""
    last = None
    for step in ladder:
        try:
            return call_with_retry(lambda: step(request),
                                   deadline=time.monotonic() + 20)
        except Exception as e:
            last = e
    return degraded_reply(request, last)       # e.g. search results, apology, human route
```

**Patterns beyond retries.**

| Pattern | What it does | Watch out for |
|---|---|---|
| Circuit breaker | after several failures, stop calling that service for a while and go straight to the fallback | needs a careful reset ("half-open" test calls) |
| Hedged request | if no answer in the 95th-percentile time, send the same request to a second endpoint and use the first reply | doubles some cost; described in Dean and Barroso's "The Tail at Scale" (2013) |
| Timeout budget | an overall deadline split among attempts | do not let retries exceed the user's patience |
| Bulkhead | separate capacity for different features, so one flood cannot starve others | more settings to manage |
| Output validation | treat broken JSON as a failure and retry with a repair prompt ([[structured-output]]) | cap the repair attempts |
| Health checks | track error rates per provider and route away early | avoid flapping |

**Choosing the fallback model.**

- **Test it** on your golden set: expect lower quality, and know by how much ([[golden-sets]]).
- **Check formats.** Tool-call and JSON formats differ between providers; use a gateway layer to translate.
- **Respect the rules.** A fallback in another country or without your contract terms may break [[residency]], [[privacy]] or logging rules.
- **Watch the cost**: a fallback to a dearer model during an outage can produce a bill.
- **Prompt differences**: a prompt tuned for one model may behave differently on another ([[prompt-templates]]).
- **Mark the answer**: log which model answered ([[tracing]]), and, for important uses, tell the user if the answer came from a reduced path.

**Failure modes.** Retry storms (every layer retries, so one failure becomes dozens of calls: retry at one layer only); silent quality drop after a switch; fallbacks that were never exercised and fail when needed. Practise: inject failures in test and in production drills ([[chaos]]), and track the share of traffic that falls back as a health signal ([[alerting]], [[slos]]).

?? Why should retries be done at only one layer of a system?
- Because layers cannot talk.
- *If every layer retries, one failure multiplies into many calls and overloads the service.
- Because retries are free.
- Because only gateways exist.
>> Stacked retries multiply: three layers of three tries make 27 calls.

## 5
**Reliability as a requirement.** As AI moves into critical workflows, multi-provider resilience is becoming an expectation, not a luxury. Gateways and routers (open-source and commercial) now ship with fallbacks, retries, and per-model health tracking, and cloud providers offer cross-region routing of model calls, which helps availability but must be reconciled with data-location rules ([[residency]]).

**The tail matters.** Dean and Barroso (2013) argued that in large systems, rare slow responses dominate user experience, and that techniques such as hedged and "tied" requests tame them. Language models make this sharper, since a single response may take seconds and vary a lot with output length ([[latency]]). Brooker's work on backoff and jitter, and later guidance on retries in the Google SRE book and cloud well-architected guides, remain the base for the ladder.

**Quality-aware fallback.** Instead of a fixed order, newer systems pick the fallback by predicted quality for the request, using routers ([[model-routing]]), and may run a second model quietly to compare ([[shadow]]). Another thread is graceful degradation specific to models: cutting retrieved context, dropping optional reasoning, or switching to a smaller model under load, so latency stays bounded.

**Agents raise the stakes.** An agent that makes 30 calls in a task is far more likely to hit a failure, and half-finished work can cause damage. This calls for checkpoints, resumable state and idempotent tools ([[pause-resume]], [[agent-runtime]], [[long-running]]).

**Open questions.**

- How to guarantee equivalent behaviour from different models behind one interface.
- How to detect that a "successful" response is a degraded one, such as a truncated or looping answer.
- How to coordinate fallbacks with safety systems, since a different model may have different refusal behaviour.
- How to test failure paths cheaply and often enough that they work when needed.

?? What did Brooker's analysis of backoff and jitter show?
- Clients should never retry.
- *Adding random delay to retries spreads out load and lets many clients finish sooner than synchronised retries.
- Retries should be instant.
- Jitter makes servers slower.
>> Randomising retry times avoids repeated collisions.

@@ semantic-cache
say: A semantic cache stores earlier questions and answers, and when a new question means the same thing as an old one, it returns the saved answer without calling the model.
mixup: A semantic cache is not an exact-match cache, and a "close enough" match is not always the same question. "How do I reset my password?" and "How do I reset my manager's password?" look alike but need different answers, so the matching rule must be strict and tested.
real: GPTCache, an open-source project from the company Zilliz released in 2023, was among the first widely used semantic caches for language-model apps. It turned each question into an embedding, searched earlier questions for a close match, and returned the stored answer if the match passed a similarity threshold. Its authors described the tool in a short paper, and the idea was soon copied into many gateways and frameworks.

## 1
Imagine a help desk where hundreds of people ask almost the same thing every day: "How do I get my payslip?", "Where can I download my payslip?", "payslip??" A clerk who noticed would write one good answer on a card, and hand out the card whenever someone asked, in any wording. It would be quicker, cheaper and the answer would be consistent.

But the clerk must be careful. "How do I get my payslip?" and "How do I get my colleague's payslip?" sound alike and need different answers. Handing out the first card to the second person would be wrong.

A **semantic cache** is that clerk for an AI assistant. It remembers answers by meaning, not exact words. When a new question means the same as one it has seen, it reuses the answer, skipping the expensive model call. The art is in telling "the same" from "nearly the same".

?? What is the benefit of a semantic cache?
- It makes the model smarter.
- *Repeated questions in different wording get an instant, free answer without calling the model.
- It deletes old questions.
- It translates answers.
>> Reuse saves cost and time when many users ask the same thing.

## 2
A **semantic cache** stores past question and answer pairs, together with an [[embedding]] of each question. For a new question it:

1. turns the question into an embedding ([[embedding-models]]),
2. searches the stored questions for the nearest one ([[vector-search]]),
3. if the similarity is above a threshold, returns the stored answer (a **hit**),
4. otherwise calls the model, and stores the new pair (a **miss**).

Compare with an ordinary [[caching|cache]]: that returns a stored answer only for an identical key. A semantic cache catches rewordings: "payslip", "pay slip", "download my salary slip".

Where you meet it: FAQ-style assistants, customer support bots, internal help, and anywhere many users ask similar questions. Gateways often offer it as a switch ([[gateway]]).

What it is not: it is not prompt caching of a shared prefix, which reuses the model's own computation but still generates a fresh answer; and it is not the model remembering you ([[memory]]).

**How to think about it.** It is a bet on repetition with a risk on every hit. Savings come from the hit rate (how many questions repeat). Risk comes from false hits (a similar question served the wrong answer). Both depend on one setting, the similarity threshold, and on what is allowed in the cache at all. Answers that depend on the user (their balance, their leave), on time (today's rates) or on private data must not be shared. The method rests on [[vector-search|searching by meaning]] and pays off through [[cost]] and [[latency]]: a hit returns in tens of milliseconds, against seconds for a model answer.

?? Which answer should NOT go into a shared semantic cache?
- "What are the office opening hours?"
- *"What is my current leave balance?"
- "How do I submit an expense?"
- "Where is the policy document?"
>> The answer depends on who is asking, so sharing it would give one person another's data.

## 3
**Matching by hand.** Suppose the embedding of each question is shortened to two numbers, and vectors are scaled to length 1. Similarity is the cosine, which for unit vectors is the dot product ([[similarity]]).

| Stored question | Vector |
|---|---|
| "How do I get my payslip?" | (0.80, 0.60) |
| "How do I book leave?" | (0.00, 1.00) |

New question: "Where can I download my payslip?" with vector (0.60, 0.80).

- Similarity to the payslip question: 0.60 × 0.80 + 0.80 × 0.60 = 0.48 + 0.48 = 0.96.
- Similarity to the leave question: 0.60 × 0 + 0.80 × 1 = 0.80.

With a threshold of 0.90, the payslip card is a hit (0.96 ≥ 0.90), and the leave card is not (0.80 < 0.90). Real embeddings have hundreds of dimensions, but the arithmetic is the same.

**The danger of a loose threshold.** "How do I get my colleague's payslip?" might embed to (0.75, 0.66), which has a similarity of 0.75 × 0.80 + 0.66 × 0.60 = 0.60 + 0.396 = 0.996 to the payslip question. It looks nearly identical, and a threshold alone cannot catch it. Fixes: add a check, such as a small model asking "do these two questions need the same answer?", or include key facts (user role, document set, language) in the cache key.

**The savings.** Suppose 1,000 questions a day, a hit rate of 30%, and each model call costs $0.01. Savings: 300 × $0.01 = $3 a day, about $90 a month. A hit costs perhaps $0.0001 for the embedding and search. For a bigger system with 1 million questions a day, the same rate saves about $3,000 a day. The saving depends on repetition, so measure the real hit rate before building.

**Staleness.** If the policy changes, old answers are wrong. Each entry needs an expiry time, or a link to the documents it came from, so that a change in those documents removes the entry ([[sync-changes]]).

?? In the example, why is the similarity of 0.996 between "colleague's payslip" and "my payslip" a problem?
- It is below the threshold.
- *The questions look nearly identical to the embedding but need different answers, so a threshold alone gives a wrong hit.
- It means the cache is empty.
- It means the answer is too long.
>> Embeddings capture topic well and small, important differences poorly.

## 4
A minimal semantic cache with an embedding model and a vector index. Here `embed` returns a unit-length vector.

```python
import time, numpy as np

class SemanticCache:
    def __init__(self, embed, threshold=0.92, ttl=24 * 3600):
        self.embed, self.threshold, self.ttl = embed, threshold, ttl
        self.vecs, self.items = [], []          # use a vector DB at scale

    def get(self, question, scope):
        if not self.vecs:
            return None
        q = self.embed(question)
        sims = np.array(self.vecs) @ q          # cosine for unit vectors
        for i in np.argsort(-sims)[:3]:
            item = self.items[i]
            if sims[i] < self.threshold:
                break
            if item["scope"] == scope and time.time() - item["t"] < self.ttl:
                return item["answer"]
        return None

    def put(self, question, answer, scope):
        self.vecs.append(self.embed(question))
        self.items.append({"answer": answer, "scope": scope, "t": time.time()})

def answer(question, user, cache, llm):
    scope = (user.tenant, user.language, "policy-v7")       # who may share this answer
    hit = cache.get(question, scope)
    if hit:
        return hit
    reply = llm(question)
    cache.put(question, reply, scope)
    return reply
```

**Choices and tools.**

| Choice | Options | Advice |
|---|---|---|
| Embedding model | small, fast sentence model | speed matters: it runs on every request |
| Threshold | 0.85 to 0.97 for cosine | tune on labelled pairs of "same" and "different" questions |
| Scope (key) | tenant, role, language, document version | never share across users with different access ([[access-control]]) |
| Expiry | minutes to days | shorter for changing facts |
| Store | in-memory, Redis with vector search, a vector DB ([[vector-db]]) | GPTCache, Redis, and gateway features are common |
| Verification | second-stage check of the match | cuts false hits, adds delay |

**Tuning the threshold.** Collect 500 pairs of questions, labelled "same answer" or "different answer". For each threshold, count false hits (different pairs accepted) and missed hits (same pairs rejected). Choose the point where false hits are about zero, even if it lowers the hit rate: a wrong answer costs more than a missed saving. Typical production hit rates for support bots are 10 to 40%, depending on how repetitive questions are.

**Pitfalls.**

- **Personal data in the cache**: questions may contain names or numbers; scrub before storing ([[redaction]]).
- **Poisoning**: if a bad answer is stored, it is served repeatedly. Store only answers that pass checks, and allow staff to evict entries ([[hallucination-checks]]).
- **Prompt changes**: a new prompt or model makes old answers out of date; version the cache key ([[prompt-versioning]]).
- **Multi-turn chats**: the same words mean different things in different conversations. Cache only standalone questions, or include a summary of context in the key ([[query-rewriting]]).
- **Variety**: if users expect different answers each time (creative tasks), do not cache.

Track the hit rate, the false-hit rate (sample hits and review them), and latency saved ([[monitoring]]).

?? Why include things like tenant, language and document version in the cache key?
- To make the cache bigger.
- *So an answer is reused only for people and conditions where it is still correct.
- Because the embedding needs them.
- To slow down lookups.
>> The same words can need different answers for different users or versions of the facts.

## 5
**Beyond exact prefixes.** Provider prompt caching (for example, the feature Anthropic introduced in 2024) and prefix reuse in serving engines (such as the RadixAttention idea in SGLang, Zheng and colleagues, 2023) reuse computation for identical beginnings of a prompt. A semantic cache goes further, skipping generation altogether, at the price of possible mismatches. The two are used together: the semantic cache handles repeated questions, and prefix caching makes the remaining calls cheaper.

**Research directions.** Work on semantic caches for language models, such as the GPTCache paper (Bang, 2023) and later systems, explores fine-tuning the embedding model so that similarity matches "needs the same answer" rather than "talks about the same topic", adding a verifier stage, and using per-query adaptive thresholds. Sentence embedding models descend from Sentence-BERT (Reimers and Gurevych, 2019), which made it practical to compare sentences by vector. Benchmarks for caching are thin, and most published results use simple question-pair datasets, which may not match real traffic.

**Safety and security.** A shared cache can be attacked: an adversary can store a misleading answer for a common question, or probe the cache with timing to learn what others asked. Multi-tenant designs need strict separation, and some research has looked at leaking information through cache hit timing, a general concern for caches.

**Open questions.**

- How to learn a similarity measure that tracks "same correct answer", including for questions that depend on small details.
- How to keep cached answers consistent with changing documents without expensive checks.
- How to cache multi-turn conversations and agent steps, where context makes questions unique.
- How to handle answers where variety is desired, or where every user needs a personalised answer.

?? How does a semantic cache differ from prompt (prefix) caching?
- They are the same thing.
- *A semantic cache returns a stored answer for a similar question; prefix caching reuses computation but still generates a fresh answer.
- Prefix caching works only for images.
- A semantic cache requires retraining.
>> One skips the model call, the other makes the call cheaper.

@@ multi-lora
say: Multi-LoRA serving keeps one large base model in GPU memory and swaps in small LoRA adapters per request, so hundreds of fine-tuned versions share a single set of GPUs.
mixup: Many fine-tuned models do not mean many copies of the big model. A LoRA adapter is a small add-on, usually well under 1% of the base model's size, so thousands can sit beside a single base, though each adapter only works with the base it was trained on.
real: In 2023 Ying Sheng and colleagues published S-LoRA, a system for serving thousands of LoRA adapters at once from one GPU server, by keeping the adapters in main memory, bringing the ones needed into GPU memory as requests arrive, and running requests that use different adapters in the same batch. A parallel project, Punica (Chen and colleagues, 2023), built a special GPU routine for the same job. Later, open-source serving engines such as vLLM added support for it.

## 1
Imagine a tailor with one master pattern for a jacket. For each customer, instead of cutting a whole new jacket from scratch, she keeps a small card of adjustments: "longer sleeves", "wider shoulders", "shorter back". To make your jacket, she takes the master pattern and applies your card. A thousand customers need a thousand small cards, not a thousand patterns.

A LoRA fine-tune works like that card. The big model is the master pattern. Each fine-tune, for one customer or one task, is a small set of adjustments.

**Multi-LoRA serving** keeps the master pattern loaded once and applies whichever card the next request needs. One expensive set of GPUs then serves a hundred, or a thousand, different customised models. Without it, each customised model would need its own full copy, and the bill would be enormous.

?? What is stored separately for each fine-tuned version in multi-LoRA serving?
- A whole copy of the base model.
- *A small adapter with just the adjustments.
- A new GPU.
- A new tokeniser.
>> The base model is shared; only the small adapter differs.

## 2
**Multi-LoRA serving** loads one base model and many [[lora|LoRA adapters]]. Each request names an adapter; the server applies that adapter's small low-rank update on top of the shared base weights for that request only.

Why it matters. Suppose a company has a model fine-tuned for each of 200 customers or departments. As separate full models, they need 200 sets of GPUs, and most would sit idle most of the time. As adapters on one base, they share the memory and compute, and utilisation is high. That makes per-customer models affordable ([[unit-economics]]).

Where you meet it: platforms that host customers' fine-tunes, internal platforms with models tuned for each team or language, and A/B tests of several fine-tunes.

What it is not: it is not a [[moe|mixture of experts]], which is one model with parts chosen by the model itself per token. It is also not merging adapters into one model ([[model-merging]]), and not full fine-tuning, which creates a full-size copy.

**How to think about it.** It is the sharing idea applied to fine-tuning, in the same family as [[gpu-sharing]] and [[serverless|serverless]] thinking: many tenants, one costly resource. LoRA makes this possible because its change is tiny, and the [[serving-engines|serving engine]] makes it practical by batching requests that use different adapters together. It is also the answer to a cold-start problem from [[scale-to-zero]]: rather than one idle GPU per customer, keep one warm base model with all adapters on hand.

?? Why is multi-LoRA serving cheaper than serving each fine-tuned model separately?
- Adapters make the base model smaller.
- *Many customers share the same base model's memory and GPUs, and each adds only a small adapter.
- LoRA models need no GPU.
- Each adapter answers faster.
>> The expensive part, the base weights, is loaded once and shared.

## 3
**The memory sum.** A 7-billion-parameter base at 16 bits is 14 GB. A LoRA adapter at rank 16 on all linear layers has about 40 million parameters (see [[qlora]] for how this is counted), which at 2 bytes each is about 80 MB.

| Plan | Memory for 100 customers |
|---|---|
| 100 full fine-tuned models | 100 × 14 GB = 1,400 GB (about 18 GPUs of 80 GB, for weights alone) |
| 1 base + 100 adapters | 14 GB + 100 × 0.08 GB = 22 GB |

One 80 GB GPU can hold the base, all 100 adapters, and have 58 GB left for the [[kv-cache]]. Even with 1,000 adapters (80 GB), they can sit in CPU memory and be moved into the GPU when needed.

**How one request uses an adapter.** For a layer with base weight $W$, an input $x$ and adapter matrices $A$ and $B$ of rank $r$:

$$y = Wx + \frac{\alpha}{r} B(Ax)$$

The big product $Wx$ is the same for everyone. The small product $B(Ax)$ differs per adapter. Costs for one token with $d = 4096$ and $r = 16$: $Wx$ takes about $4096 \times 4096 = 16.8$ million multiply-adds; $B(Ax)$ takes $2 \times 4096 \times 16 = 131{,}072$, under 1% extra.

**Batching mixed adapters.** Suppose a batch holds 6 requests: 2 for adapter A, 3 for adapter B, 1 for adapter C. The server computes $Wx$ for all 6 together in one efficient matrix product. Then it applies the small adapter products separately (or with a grouped kernel) and adds the results. The expensive part stays batched, so throughput stays high.

**Swapping.** If memory holds 8 adapters at a time and request 9 needs a ninth, the server evicts one that has been idle longest and loads the ninth from CPU memory. At 80 MB over a fast link of about 25 GB/s, that takes roughly 3 ms.

?? In the example, how much memory do 100 adapters need compared with 100 full models?
- About the same.
- *About 8 GB of adapters against 1,400 GB of full models.
- 100 times more.
- No memory at all.
>> 100 × 80 MB is 8 GB, tiny next to 100 × 14 GB.

## 4
**With vLLM** (adapter support is built in):

```bash
vllm serve meta-llama/Llama-3.1-8B-Instruct \
  --enable-lora \
  --max-loras 8 \
  --max-lora-rank 16 \
  --lora-modules sql-bot=/adapters/sql-bot hr-bot=/adapters/hr-bot
```

The client then asks for an adapter by name, using the same API as for any model:

```python
from openai import OpenAI
client = OpenAI(base_url="http://localhost:8000/v1", api_key="none")
r = client.chat.completions.create(
    model="hr-bot",                        # adapter name, not the base model
    messages=[{"role": "user", "content": "How many leave days carry over?"}])
```

**What the engines do.**

- **S-LoRA** pages adapters and KV cache from a shared memory pool ("unified paging") to avoid fragmentation ([[paged-attention]]).
- **Punica** and similar kernels (SGMV, "segmented gather matrix-vector") compute the adapter step for many adapters in one GPU launch.
- **LoRAX** (an open-source server from Predibase) and **vLLM** schedule requests by adapter, and load adapters on demand.

**Settings and trade-offs.**

| Setting | Meaning | Trade-off |
|---|---|---|
| `max-loras` | adapters resident on the GPU at once | more = fewer swaps, less KV cache memory |
| `max-lora-rank` | largest rank allowed | larger reserves more memory per slot |
| Adapter store | local disk, object store, registry | cold adapter load adds delay ([[model-registry]]) |
| Routing | by customer or task, sent by the gateway | must enforce who may use which adapter ([[access-control]]) |
| Quantised base | 4-bit or 8-bit base with 16-bit adapters | saves memory; check kernel support ([[quantisation]]) |

**Pitfalls.**

- **Base mismatch**: an adapter only works on the exact base it was trained on. Version them together.
- **Overhead at scale**: the adapter step is small per token but not zero; with many distinct adapters in one batch, throughput can drop by some tens of percent compared with a single adapter.
- **Quality**: LoRA may fall short of full fine-tuning on very different tasks or large data; evaluate each adapter against a golden set ([[golden-sets]]).
- **Isolation**: tenants share GPU memory and batches. Make sure one customer's prompts and caches are not visible to another ([[privacy]]), and set per-tenant rate limits ([[rate-limits]]).
- **Cold adapters**: the first request for an adapter not in memory waits for it to load; keep hot ones resident, as in [[scale-to-zero]] for whole models.
- **Merging for speed**: for a single heavy adapter, merging it into the base weights removes the overhead, at the price of a separate full copy.
- **Observability**: log the adapter name with each request ([[tracing]]).

?? In the vLLM example, how does a client choose which fine-tune to use?
- By changing the GPU.
- *By putting the adapter's name in the model field of a normal API request.
- By retraining the base model.
- By editing the tokeniser.
>> The server maps adapter names to adapters and applies the right one for each request.

## 5
**The systems papers.** Sheng and colleagues (2023, S-LoRA) showed that thousands of adapters could be served together on a single machine, with throughput several times that of naive approaches, by unified paging and custom kernels, and Chen and colleagues (2023, Punica) showed that a batched multi-adapter GPU kernel could give much higher throughput than earlier systems, at a small added delay per token. These built on LoRA itself (Hu and colleagues, 2021), the observation that fine-tuning changes can be written as a low-rank product.

**Variations.** dLoRA (Wu and colleagues, 2024) dynamically merges and unmerges adapters depending on traffic, to balance the overhead against the cost of swapping. Other work compresses adapters further, since thousands of adapters of tens of megabytes can still add up, or shares structure across adapters (for example by sharing one of the two LoRA matrices).

**Where the field is going.** Per-user and per-team models are becoming common ([[tune-or-retrieve]]), and personalisation at the scale of millions of users needs adapters to be tiny and loaded in milliseconds. Platforms also use multi-LoRA for rapid experiments, comparing many fine-tunes against live traffic ([[shadow]], [[canary]]). Related is composition: applying more than one adapter at once, or merging adapters, to combine skills ([[model-merging]]).

**Open questions.**

- How to keep quality close to full fine-tuning while keeping adapters small.
- How to schedule fairly and predictably when thousands of tenants have unequal and bursty traffic.
- How to guarantee isolation between tenants sharing one process and GPU.
- Whether adapters trained on one base version can be carried across to the next without retraining.

?? What did Sheng and colleagues (2023) show with S-LoRA?
- That adapters must be merged before serving.
- *That thousands of LoRA adapters can be served together on shared hardware by paging adapters and batching across them.
- That LoRA models cannot be batched.
- That the base model should be retrained per request.
>> S-LoRA's unified paging and kernels made large-scale multi-adapter serving efficient.

@@ batch-api
say: A batch API takes thousands of requests at once and returns the answers within hours, at about half the price, because the provider can run your work in its spare capacity.
mixup: Batch is not a slower way to ask one question. It is for large piles of work where nobody is waiting, and each answer arrives later, in a file, in no guaranteed order, so you match them up by id.
real: In April 2024 OpenAI launched a Batch API that took a file of requests and returned results within 24 hours at a 50% discount, and in October 2024 Anthropic introduced a Message Batches API with the same half-price idea. Both were aimed at work such as classifying large archives, summarising documents and running evaluations, where a few hours' wait costs nothing and the savings are large.

## 1
A launderette offers two services. If you want your shirt back in an hour, you pay the express price. If you drop off a bag in the morning and collect it tomorrow, it costs half as much. For a shirt you need tonight, you pay for speed. For a bag of winter coats you will not wear until October, you take the cheap option, because nothing is lost by waiting.

AI providers do the same. When you ask a question in a chat, they must answer in seconds, so they keep spare capacity ready. But when you hand over ten thousand documents to summarise and say "any time in the next day", they can slot your work into quiet moments on their machines. They pass some of the saving on.

That is **batch processing**: send a big pile, wait, collect the results, and pay roughly half.

?? Why can a provider charge less for batch requests?
- Batch answers are worse.
- *Because it can run them whenever its machines are quiet, filling idle capacity.
- Because batch requests use smaller models only.
- Because the provider does not read them.
>> Flexible timing lets the provider use spare capacity, and the price reflects that.

## 2
A **batch API** lets you submit many model requests together as a single job. The provider processes them asynchronously, usually within a window of up to 24 hours (often much faster), and returns the results in a file. The price is typically about 50% of the normal per-token price.

Typical work: classify or tag a whole archive, extract fields from thousands of contracts, summarise every document in a library, translate content, generate [[synthetic-data]], run an [[evals|evaluation]] over thousands of test cases, create [[embedding-models|embeddings]] for a new index.

What it is not: it is not streaming, and not for anything a user is waiting for. It is not a guarantee of any particular finishing time within the window, and answers may come back in a different order.

**How to think about it.** Every AI request lives on a line between "now" and "eventually". Live chat needs now. A back-office job needs eventually. The [[batch-online|batch or real-time]] choice you met earlier for machine-learning models applies to language models in the same way: ask whether anyone is waiting. If not, batch is nearly always the better buy. It is a lever in [[quality-cost-speed]]: you give up speed to cut cost, with the same quality. Combined with caching ([[caching]]) and routing ([[model-routing]]), it can cut a large job's bill by a large factor. The [[llm-api]] you already know is the same API with a different delivery method.

?? Which job suits a batch API?
- A chatbot answering a customer.
- *Tagging 200,000 old support tickets overnight.
- Autocomplete in a text box.
- A voice assistant.
>> No one is waiting for the result, so a delay of hours is acceptable for the lower price.

## 3
**The sum, with made-up prices.** A normal price of \$3 per million input tokens and \$15 per million output tokens; batch at half: \$1.50 and \$7.50.

Job: summarise 100,000 documents. Each is 3,000 tokens in, and the summary is 300 tokens out.

- Input: 100,000 × 3,000 = 300 million tokens. Output: 100,000 × 300 = 30 million tokens.
- **Normal**: 300 × \$3 + 30 × \$15 = \$900 + \$450 = \$1,350.
- **Batch**: 300 × \$1.50 + 30 × \$7.50 = \$450 + \$225 = \$675.

Saving: \$675 for one job. If the job runs monthly, that is \$8,100 a year.

**The file.** Requests are written one per line, each with an id you choose:

```
{"custom_id": "doc-0001", "method": "POST", "url": "/v1/chat/completions", "body": {"model": "...", "messages": [...]}}
{"custom_id": "doc-0002", ...}
```

The results come back as another file, one line per request, with the same `custom_id`, **not necessarily in the same order**. You match them by id.

**What if some fail?** In a large job, a small share of requests may fail (a malformed input, a content block, a timeout). The output tells you which. Suppose 100,000 requests and 0.4% fail: that is 400 to resubmit in a second, small batch. Plan for that step.

**Timing.** If a batch has a 24-hour window and you submit at 6 pm, results could come at 7 pm or the next evening. Build the next stage of your pipeline so that it starts when the batch is done, not at a fixed time.

?? In the example, how much does batch processing save on the \$1,350 job?
- \$135
- *\$675
- \$1,350
- Nothing
>> Batch pricing is half the normal price, so \$675 instead of \$1,350.

## 4
A sketch of the workflow with OpenAI's Python client (other providers have similar steps; check current documentation for names and limits).

```python
import json, time
from openai import OpenAI
client = OpenAI()

# 1. write the requests file
with open("requests.jsonl", "w") as f:
    for i, doc in enumerate(docs):
        f.write(json.dumps({
            "custom_id": f"doc-{i:06d}",
            "method": "POST",
            "url": "/v1/chat/completions",
            "body": {"model": "gpt-4o-mini",
                     "messages": [{"role": "system", "content": "Summarise in 3 sentences."},
                                  {"role": "user", "content": doc}],
                     "max_tokens": 300}}) + "\n")

# 2. upload and start the batch
up = client.files.create(file=open("requests.jsonl", "rb"), purpose="batch")
batch = client.batches.create(input_file_id=up.id,
                              endpoint="/v1/chat/completions",
                              completion_window="24h")

# 3. poll (or use a scheduled job) until done
while (batch := client.batches.retrieve(batch.id)).status not in {"completed", "failed", "expired", "cancelled"}:
    time.sleep(60)

# 4. collect, matching by custom_id
if batch.output_file_id:
    for line in client.files.content(batch.output_file_id).text.splitlines():
        r = json.loads(line)
        results[r["custom_id"]] = r["response"]["body"]["choices"][0]["message"]["content"]
```

**Design points.**

| Topic | Advice |
|---|---|
| Idempotency | keep your own table of ids and states, so a rerun does not pay twice |
| Size limits | providers cap requests per batch and file size; split large jobs into several batches |
| Failures | read the error file; retry the failed ids in a new batch ([[fallbacks]]) |
| Rate limits | batch usually has a separate, larger quota, so it does not slow live traffic ([[rate-limits]]) |
| Caching | prompt caching can stack with batch discounts on some providers; check terms |
| Order | never rely on output order |
| Testing | run 20 requests as a batch first, or live, to check prompts before paying for 100,000 ([[prompt-templates]], [[evals]]) |
| Data rules | batch jobs hold data at the provider for longer; check retention and [[residency]] |

**Self-hosted batch.** With your own GPUs, the same idea means offline inference: queue the work and run it at maximum batch size when interactive traffic is low. Engines such as vLLM have an offline mode that processes a list of prompts as fast as the hardware allows ([[batching]], [[throughput]]). Because no one waits, you can run at high utilisation and with larger batches than live serving allows, and you can use cheaper or idle GPUs ([[queues]]).

**Pipelines.** Large jobs are often stages: a cheap model labels everything, an expensive model reviews the uncertain 5%. Use batch for both stages. Add a validation step on outputs ([[structured-output]]) so that bad results are caught before they flow on ([[workflows]]).

**Failure modes.** Submitting a flawed prompt to 100,000 documents and finding out a day later; hitting the window end with part of the work unfinished (the unfinished ones come back as expired, and you resubmit them); and cost surprises from output length (set `max_tokens`).

?? Why test a few requests before submitting a batch of 100,000?
- Batches cannot be cancelled.
- *A flaw in the prompt would otherwise be found only after the whole batch had been paid for and a day had passed.
- Providers require a test.
- Small tests are free of any cost.
>> Feedback is slow in batch, so errors must be caught before the large run.

## 5
**Why providers offer it.** Serving live traffic means keeping hardware ready for peaks, so there is idle capacity at quieter times. Batch work fills the gaps, and scheduling it flexibly raises overall utilisation. Research on serving systems that trade throughput against delay (for example Sarathi-Serve by Agrawal and colleagues, 2024, which splits long prompts into chunks to balance the two) is part of the technical background to these offers ([[serving-engines]], [[prefill-decode]]).

**Cheaper by design.** Offline inference allows tricks that live serving does not: sorting requests by length to pack batches, sharing prefixes across requests, using lower-priority hardware, and running at larger batch sizes. Benchmarks of serving engines regularly show much higher throughput offline than online for the same hardware ([[benchmarks]]).

**Where it is heading.** Large back-office jobs, such as document review, data labelling, evaluation and report generation, are moving to batch AI. Together with agents, there is a growing pattern of "background" runs of long tasks which finish later ([[long-running]], [[agent-runtime]]). Some providers are adding tiers between real time and 24 hours, such as flexible or priority processing, giving a menu of price against delay.

**Open questions.**

- How to price delay fairly, and offer firm completion times rather than "within 24 hours".
- How to keep quality checks for huge batch outputs affordable ([[hallucination-checks]], [[online-evals]]).
- How to make batch jobs resumable and partially deliverable, so a failure near the end does not waste the whole run.
- How privacy and retention rules should treat data that sits in a provider's queue for hours.

?? Why can offline or batch inference make better use of the same hardware than live serving?
- It uses weaker GPUs.
- *Without a user waiting, requests can be sorted, grouped into large batches and scheduled flexibly to keep the hardware busy.
- It skips the model's calculations.
- It uses less electricity per question automatically.
>> Latency freedom allows larger batches and better packing, raising throughput.

@@ prompt-versioning
say: Treat prompts like code: keep them in version control, review changes, give each release a version, and tie every version to the evaluation scores and the live answers it produced.
mixup: A prompt change is not "just text". One reworded sentence can alter behaviour for every user, and a provider's model update can change what an unchanged prompt does, so you need to track the prompt and the model version together.
real: In 2023 Lingjiao Chen, Matei Zaharia and James Zou compared the March and June 2023 versions of GPT-3.5 and GPT-4 on a set of tasks and found that behaviour on some tasks changed noticeably between the two, in both directions, even though the model was served under the same name. The study became a standard reason for teams to pin the exact model version, and to keep tests that show when the same prompt starts behaving differently.

## 1
Think of a restaurant recipe card pinned in the kitchen. One day a cook changes "two spoons of salt" to "three" and does not tell anyone. A week later, customers say the soup is salty. Nobody knows when it changed or who did it, and the old card is gone. The kitchen cannot fix the problem because it cannot see the history.

Now imagine a recipe book with dates and notes: "v3, 12 May: salt reduced from 3 to 2 spoons, after customer complaints". You can see what changed, why, and go back.

A prompt is the recipe card of an AI assistant. A small change can shift behaviour for every user. **Versioning prompts** means keeping the history: each change is recorded, reviewed and numbered, and each answer the assistant gives can be traced to the exact version that produced it.

?? What goes wrong if prompts are edited without keeping a history?
- Nothing, prompts do not affect behaviour.
- *When quality drops, nobody can tell what changed, when, or how to go back.
- The model gets bigger.
- The prompt becomes private.
>> Without history there is no way to find or undo the change that caused a problem.

## 2
**Prompt versioning** means managing prompts like source code:

- stored in a repository or a registry, not in someone's chat window,
- every change reviewed, with a message saying why,
- each release labelled with a version,
- each version linked to its test results ([[evals]]),
- deployed in a controlled way and easy to roll back ([[canary]], [[rollback]]).

What counts as the "prompt": the [[prompt-templates|template]], the [[system-prompt]], example sets, the output format ([[structured-output]]), tool descriptions, and settings such as temperature and the model name. A change to any of them can change behaviour, so version them together.

Why it matters: assistants are used by thousands, prompts change often, and the effects are subtle and delayed. In regulated fields, you must be able to show which instructions were in force when an answer was given ([[audit-logs]], [[governance]]).

What it is not: it is not the same as choosing the best prompt (that is [[prompt-optimisation]]), though the two work together: optimisation proposes, versioning records.

**How to think about it.** The prompt is code that is interpreted by a model, and so it needs the same discipline you learned in [[release-versioning|versions and releases]]: numbers that carry meaning, release notes, and a way to go back. Prompts differ from normal code in one way: tests are statistical, not exact. You cannot assert that an answer equals a string; you compare scores on a [[golden-sets|golden set]] before and after. And the model underneath may change, which is a second moving part: the pair (prompt version, model version) is what you really release ([[model-registry]]).

?? What should be versioned together with the prompt text?
- Only the colour of the interface.
- *The model name and version, settings such as temperature, examples and tool descriptions.
- Only the date.
- Nothing else.
>> Behaviour depends on all of these, so they form one released unit.

## 3
**A version history by hand.** A support assistant's prompt over a month:

| Version | Change | Eval score (golden set, 200 questions) | Decision |
|---|---|---|---|
| 1.0.0 | first prompt | 78% | released |
| 1.0.1 | fixed typo "colour" | 78% | released |
| 1.1.0 | added "cite the section number" | 81% | released |
| 1.2.0-rc | added 6 examples | 84% overall, but "not in the documents" cases fall from 70% to 55% | rejected |
| 1.2.0 | 4 examples, with 2 "I cannot find that" cases | 83% overall, "not in documents" 72% | released |
| 2.0.0 | answer now in JSON instead of prose | 83% | released with app change |

**The version numbers mean something.**

- **Major** (2.0.0): the output format or contract changed; code that reads the output must change too.
- **Minor** (1.1.0): new behaviour or instruction, same format.
- **Patch** (1.0.1): wording fixes with no intended change in behaviour (but still test: an "innocent" change can move results).

**Why the rejected release matters.** Version 1.2.0-rc raised the overall score from 81% to 84%, but quietly worsened a case that matters (answering when the answer is absent). Because the score was recorded per segment, the team caught it. Without a history and a test set, the headline gain would have shipped.

**Link every answer to its version.** Each logged answer should carry `prompt_version=1.2.0` and `model=...` ([[tracing]]). When a user complains about an answer from last Tuesday, you can see exactly which instructions produced it, and rerun it.

?? In the history, why was 1.2.0-rc rejected even though its overall score rose?
- Its name was wrong.
- *A key case, answering when the documents lack the answer, got worse, which the per-segment scores showed.
- It was too short.
- It had a typo.
>> Overall averages can hide a drop in an important category.

## 4
**Storing prompts as files.** A simple, effective layout puts each prompt in a file with metadata, in Git ([[git]], [[code-review]]).

```yaml
# prompts/support_answer.yaml
name: support_answer
version: 1.2.0
model: provider/model-2025-06-01      # pin an exact, dated model version
temperature: 0.2
changelog: "Added 4 examples incl. two 'I cannot find that' cases"
template: |
  You answer staff questions from the passages below.
  Cite the section number. If the passages do not contain the answer, say so.
  Passages:
  {context}
  Question: {question}
```

```python
import hashlib, yaml

def load_prompt(path):
    raw = open(path).read()
    p = yaml.safe_load(raw)
    p["hash"] = hashlib.sha256(raw.encode()).hexdigest()[:12]   # exact content id
    return p

prompt = load_prompt("prompts/support_answer.yaml")
trace_metadata = {"prompt": prompt["name"], "version": prompt["version"],
                  "hash": prompt["hash"], "model": prompt["model"]}   # attach to every trace
```

**Tools.** Plain Git works for many teams. Dedicated registries add a user interface, labels such as "production" and "staging", and links to traces and evals: for example, LangSmith's prompt hub, Langfuse, MLflow's prompt registry and PromptLayer ([[experiment-tracking]], [[observations]]). Pick one that lets you fetch a prompt by label at run time, so you can roll back without redeploying the app.

**A workflow that works.**

1. Branch, edit the prompt, open a review.
2. A [[eval-ci|CI job]] runs the golden set and compares scores with the current production version ([[ci-cd]]).
3. The pull request shows the diff and the score table. Reviewers check per-segment results and read a sample of changed answers.
4. Merge, tag a version, and release to a small share of traffic ([[canary]]) or in [[shadow]] first.
5. Watch live scores ([[online-evals]]) and cost and delay ([[monitoring]]).
6. Promote or roll back by moving a label.

**Habits that prevent trouble.**

- **Pin the model** to a dated snapshot, not "latest". Providers retire and update models; schedule re-testing when notices arrive.
- **Separate the prompt from code releases** only if you have tests: then a prompt fix can ship in minutes.
- **Keep secrets and personal data out of prompts**, since prompts live in repositories ([[secrets]]).
- **Record the reason** for each change (the failure it fixes), linked to the test case that now guards it.
- **Treat few-shot examples and tool descriptions as part of the version** ([[tool-schemas]]).
- **Avoid hidden edits**: the live prompt must be only ever changed through the pipeline.
- **Keep old versions runnable**, so you can reproduce an old answer for an audit or a dispute ([[reproducible]]).

**Failure modes.** Prompts copied into several services and drifting apart; a "tiny" edit without tests; a model upgrade that silently changes behaviour; scores not recorded, so "better" is an opinion; and a registry that is not in the deployment path, so people edit the real prompt elsewhere.

?? Why pin a dated model version in the prompt's metadata?
- Because dates look professional.
- *A provider's model can change under the same name, so an unpinned prompt may behave differently without any edit.
- Because prompts must have dates.
- Because dated models are faster.
>> The pair of prompt and model decides behaviour, so both must be fixed to be reproducible.

## 5
**Prompts drift because models do.** Chen, Zaharia and Zou (2023) showed that the same service name could behave differently across months, and that changes were not uniformly improvements. This is one reason providers now publish dated snapshots and deprecation schedules, and why teams keep regression suites that run on every model change ([[eval-ci]]).

**Compiled and learned prompts.** Frameworks such as DSPy (Khattab and colleagues, 2023) produce prompts as build artifacts from a program and a metric ([[prompt-optimisation]]). That makes versioning the *inputs* (program, data, metric, optimiser settings) as important as versioning the resulting text, since the same recipe can produce different prompts on different runs.

**Registries meet tracing.** The direction of travel is a registry that links each prompt version to the traces it produced, the eval scores it earned and the model it ran on, so that a regression can be traced back to a change in one click. This ties together [[tracing]], [[online-evals]] and [[release-versioning]], and supports audits that ask which instruction set was in force on a date.

**Agents multiply the surface.** An agent's behaviour is shaped by a system prompt, tool descriptions, skills and memory files, and these change as the agent learns or as people edit them ([[skills]], [[memory-kinds]], [[learn-from-traces]]). Versioning has to cover all of them, and a rollback has to restore the whole set.

**Open questions.**

- How to define "breaking change" for a prompt, when effects are statistical and can show up only in rare inputs.
- How to test small edits cheaply enough to run on every commit.
- How to migrate a prompt from one model to another with confidence.
- How to version behaviour that comes from the interaction of prompt, tools and memory, not from any single file.

?? What did Chen, Zaharia and Zou (2023) find?
- Model behaviour never changes.
- *Behaviour of the same named services changed between March and June 2023 on some tasks, not always for the better.
- All changes were improvements.
- Prompts do not matter.
>> The study showed that updates can shift results, so teams must pin versions and test.

@@ online-evals
say: Online evaluation scores a continuous sample of real conversations as they happen, so you notice quality dropping or new failures that your fixed test set never contained.
mixup: Passing your offline test set does not mean the product is working. Real users ask things you never thought of, models and documents change underneath you, and a score from last month says little about today.
real: In January 2024 the parcel company DPD disabled part of its customer-service chatbot after a customer posted screenshots of it swearing and writing a poem criticising the company, following a system update. The behaviour appeared only with real users, in the live product, and the company found out from social media, not from its own checks. It is a vivid argument for scoring live traffic and alerting on it.

## 1
A restaurant tests every new dish in the kitchen before it goes on the menu. That is good. But the manager also walks the dining room during service, looks at what comes back half-eaten, and asks a few tables how it was. Why? Because the real dining room has things the kitchen test did not: a Friday rush, an unusual request, a cook having a bad day.

An AI assistant needs both too. **Offline tests** run a fixed set of questions before a change goes out. **Online evaluation** watches the real service: a small share of real conversations is picked, scored, and the scores are tracked over time.

If quality drops on Tuesday because a document changed, a provider updated a model, or users began asking about a new topic, the online scores show it, within hours, before many people are affected.

?? Why is a fixed offline test set not enough on its own?
- Because test sets are always wrong.
- *Real users and conditions change, and the live service can fail in ways the test set never covered.
- Because it is too large.
- Because it needs a human to read each result.
>> Live traffic holds new questions, new documents and new model behaviour that a fixed set cannot anticipate.

## 2
**Online evaluation** continuously scores samples of production traffic to monitor quality, safety and cost.

How it works:

1. The app records each request and response as a [[tracing|trace]].
2. A sample of traces (say 1 to 5%, with extra weight on risky ones) is sent to scorers.
3. Scorers rate each trace: a [[llm-judge|model judge]] with a [[rubrics|rubric]], simple code checks (valid JSON, contains a citation, response length), and user signals ([[user-feedback]]: thumbs, follow-up rephrasing, escalations to humans).
4. Scores are aggregated into dashboards and alerts ([[alerting]]).
5. Bad cases are reviewed and added to the offline [[golden-sets|golden set]].

What it can score even without a reference answer: whether the answer is supported by the retrieved passages ([[faithfulness]]), whether it is on topic, polite and in the right format, whether it contains personal data, and whether it refused when it should not have.

What it is not: it is not [[ab-test|A/B testing]] (which compares two versions on live users, though online evals are the metric it uses), and not a replacement for offline tests, which are cheaper, repeatable and can run before release ([[eval-ci]]).

**How to think about it.** Offline evals tell you whether a change is safe to ship; online evals tell you whether the shipped system is still healthy. This is the same split as testing and monitoring in ordinary software, and is the AI version of watching for [[drift]]. It also gives a safe way to try the new before users see it: score a new prompt or model on mirrored live traffic in [[shadow|shadow mode]] without showing its answers to anyone.

?? What can online evaluation measure even when there is no reference answer?
- Nothing.
- *Whether the answer is supported by its retrieved sources, its format and tone, and user reactions.
- The exact correct answer.
- The user's age.
>> Reference-free checks, such as faithfulness to sources, do not need a stored right answer.

## 3
**A sampling example.** The assistant handles 50,000 conversations a day. A judge scoring each costs money, so you sample 1%: 500 conversations.

Last week, the judge marked 4% of sampled answers as "unsupported by sources". Today it marks 6.4%: 32 of 500. Is that a real rise or luck?

Standard error at the baseline rate of 4%: $\sqrt{0.04 \times 0.96 / 500} = \sqrt{0.0000768} \approx 0.0088$, about 0.9 points. Today's 6.4% is $2.4$ points above baseline, which is about 2.7 standard errors. That is unlikely by chance alone (roughly a 1 in 150 chance for a two-sided test), so it deserves a look.

**Setting an alert.** A common rule: alert when the rate is above baseline by 3 standard errors, or when it stays above 2 for several hours. With 500 samples, the 3-standard-error line is $4\% + 2.6\% = 6.6\%$. Today's 6.4% is close, so you would watch closely, and a second day above 6% would trigger.

**Sample size and sensitivity.** To catch a rise from 4% to 6% reliably you need more samples. With 2,000 a day, the standard error halves to about 0.44 points, so 6% is 4.5 standard errors above baseline, an easy catch. More samples cost more judge calls; weigh the cost.

**Stratify.** If a topic is 2% of traffic, a 1% sample gives you 10 conversations about it: too few. Sample by topic or risk level so that small but important categories get enough, for example 100 a day from "refunds and legal" questions.

**Closing the loop.** Of the 32 flagged answers, read 10. If 7 show a missing document that changed last week, you have found the cause: the index is stale ([[sync-changes]]). The fix is in the data, not the prompt.

?? Why sample more heavily from small but risky topics?
- To make the dashboard colourful.
- *With a uniform sample, a small topic gets too few examples to show any change.
- Because risky topics are cheaper to score.
- Because judges prefer them.
>> Detecting a change in a rare category needs enough samples from that category.

## 4
A sketch of an online evaluation job that reads recent traces, scores a sample and records results back to the trace store.

```python
import random, json, statistics

def sample_traces(traces, rate=0.01, always=lambda t: t["flags"]["risky"]):
    return [t for t in traces if always(t) or random.random() < rate]

JUDGE = """Given the passages and the answer, list each claim in the answer and say
whether the passages support it. Return JSON: {{"claims": n, "supported": m}}.
Passages: {context}
Answer: {answer}"""

def score_faithfulness(llm, trace):
    out = json.loads(llm(JUDGE.format(context=trace["context"], answer=trace["answer"]),
                         temperature=0))
    return out["supported"] / max(out["claims"], 1)

def run(llm, traces, store):
    scores = []
    for t in sample_traces(traces):
        s = score_faithfulness(llm, t)
        store.attach_score(t["id"], name="faithfulness", value=s,
                           prompt_version=t["prompt_version"], model=t["model"])
        scores.append(s)
    return {"n": len(scores), "mean": statistics.mean(scores) if scores else None}
```

**What to score online.**

| Signal | Source | Strength | Weakness |
|---|---|---|---|
| Faithfulness to sources | model judge | needs no reference answer | judge errors; cost |
| Format and policy checks | code | cheap, exact | narrow |
| User feedback (thumbs, edits, rephrase, abandon) | the app | real opinion | sparse and biased towards extremes |
| Escalation to a human | the app | strong signal of failure | lagging |
| Safety and privacy flags | classifiers ([[content-filters]]) | catches harm | false alarms |
| Cost, tokens, latency | traces | exact | not quality |
| Retrieval health | recall proxies, empty-result rate ([[retrieval-metrics]]) | locates faults | indirect |

**Tools.** Tracing platforms (LangSmith, Langfuse, Arize Phoenix and others) offer online evaluators that run on logged traces; cloud and observability vendors add similar features ([[observations]], [[monitoring]]). The same scorers can be run offline on the golden set, so a single definition is used in both places.

**Practicalities.**

- **Calibrate the judge** against 50 to 100 human-labelled traces, and recheck monthly. A judge that drifts, or changes when its own model is updated, creates false trends. Pin its version ([[prompt-versioning]]).
- **Attach versions** (prompt, model, index) to every score, so a drop can be tied to a release ([[release-versioning]]).
- **Control cost**: sample, score with a small model first and escalate uncertain ones, and score async, out of the user's path ([[latency]]).
- **Protect privacy**: traces hold user text. Redact before storing or sending to a judge ([[redaction]]), and limit who can read them ([[access-control]]).
- **Review queue**: send low-scoring traces to people weekly; turn confirmed failures into golden-set items ([[error-analysis]]).
- **Beware Goodhart's law**: if you optimise only the online score, systems and teams learn to satisfy the judge. Keep human review as an anchor.

**Use with releases.** Run new versions as [[canary]] on a few per cent of traffic, compare online scores with the baseline using the statistics above, and promote only if no segment is worse. Or run in [[shadow]] to score without exposure.

?? Why should you pin and calibrate the model judge used for online scoring?
- Judges never change.
- *If the judge changes or drifts, scores shift for reasons unrelated to your product, creating false trends.
- Calibration makes it cheaper.
- Pinning makes the judge a human.
>> Stable, validated scoring is needed to trust changes over time.

## 5
**Evidence for model judges.** Zheng and colleagues (2023) found that strong language-model judges agreed with human raters about as often as humans agree with each other on open-ended questions, while documenting biases such as preferring longer answers. Es and colleagues (2023) introduced RAGAS, a set of reference-free metrics for retrieval-based assistants, such as faithfulness and answer relevance, designed for exactly the online setting where no gold answers exist.

**Judges must be checked too.** Shankar and colleagues (2024) studied how people validate model-based evaluators and found that people's criteria change as they see more outputs, so evaluators need continual re-checking against human judgement, not one-time approval. This supports treating the judge as a product with its own tests.

**Drift detection.** Online evaluation connects to the older field of monitoring machine-learning systems ([[monitoring]], [[drift]]). Language models add new kinds of drift: provider-side model updates, changing document stores, changing user intent, and new attack styles ([[prompt-injection]], [[jailbreaks]]).

**Learning from live data.** Traces with scores and user feedback become training and test data: failures turn into golden items, successes into fine-tuning examples ([[learn-from-traces]], [[ft-data]]). For agents, online evals judge whole trajectories ([[trajectory-evals]], [[agent-evals]]).

**Open questions.**

- How to get cheap, trustworthy signals of quality when users rarely give feedback.
- How to detect rare, severe failures with small samples.
- How to keep judges from sharing blind spots with the model they judge.
- How to do all this without storing sensitive user text ([[privacy]]).

?? What did Shankar and colleagues (2024) find about validating model-based evaluators?
- Evaluators never need checking.
- *People's criteria evolve as they see outputs, so evaluators need ongoing validation against human judgement.
- Humans cannot judge text.
- Evaluators should be removed.
>> Criteria drift as people read more outputs, so one-time approval is not enough.

@@ hallucination-checks
say: Before an answer reaches the user, a checker splits it into claims and tests each against the source passages, so unsupported statements are removed, flagged or sent back for repair.
mixup: A fluent answer is not a checked answer, and a checker is not a guarantee. Checkers are themselves models that make mistakes; they lower the rate of unsupported claims and show you where to look, they do not bring it to zero.
real: In 2023, in the case Mata v. Avianca in a United States federal court in New York, lawyers filed a brief containing court cases that did not exist, which they had obtained from ChatGPT. The judge sanctioned the lawyers. The cases looked real, with names, courts and citations, and nobody checked them against a legal database before filing. A simple check of each citation against a source would have caught every one.

## 1
A news editor does not print a reporter's story just because it reads well. She asks: "Where did you get this figure? Who said this?" Each claim must trace back to a source. Claims without a source are cut, or sent back.

A language model is a fluent writer, and sometimes it writes things that sound right but are not in any source. That is called a hallucination. Reading the answer will not always reveal it, because the invented parts sound just like the true ones.

**Hallucination checks** make the assistant act like the editor. After the answer is written, a second step takes each claim and looks for support in the documents the assistant was given. Supported claims pass. Unsupported ones are removed, marked, or fixed before the user sees anything.

?? Why can a reader not simply spot an invented claim by how it sounds?
- Invented claims are always in capital letters.
- *Invented claims are written as fluently as true ones, so only checking against a source reveals them.
- Readers never read answers.
- Because they are always long.
>> Fluency is not evidence; support in the source is.

## 2
A **hallucination check** tests whether an answer's claims are supported by the evidence available, before or just after the answer is shown.

The usual steps:

1. **Split** the answer into small, separate claims (atomic statements).
2. **Match** each claim with the retrieved passages ([[rag]]).
3. **Judge** each claim: supported, contradicted, or not mentioned. A [[llm-judge|model judge]] or a natural-language-inference model does this.
4. **Act**: remove or flag unsupported claims, ask the main model to repair the answer, show citations, or decline to answer.
5. **Report**: a score for the whole answer, the share of supported claims ([[faithfulness]]).

Where you meet it: assistants that answer from company documents, legal and medical tools, financial reports, and any product that shows citations.

What it is not: it is not checking whether a claim is true in the world, only whether it is supported by the given sources. If the sources are wrong or missing, a "faithful" answer can still be wrong, and a true claim with no source in the documents is flagged as unsupported.

**How to think about it.** Generation is a cheap, creative step; checking is a second, stricter step with different incentives. It is the same reason people proofread. It builds on the ideas of [[faithfulness]] (the property) and [[llm-judge]] (the tool). It works only as well as retrieval ([[retrieval-metrics]]): if the right passage is not in the sources, correct claims look unsupported and the answer is refused. And it sets a cost: another model call per answer, which adds delay and money ([[quality-cost-speed]]).

?? An answer says something true that appears in none of the supplied passages. What does a source-based check do?
- Passes it as true.
- *Flags it as unsupported, since the check tests support in the sources, not truth in the world.
- Deletes the whole answer silently.
- Retrains the model.
>> The check measures support by the given evidence.

## 3
**Checking by hand.** Sources given to the assistant:

> Passage 1: "Employees receive 25 days of annual leave. Up to 5 unused days may be carried into the next year."
> Passage 2: "Leave requests must be submitted at least 2 weeks in advance."

Answer written by the model: "You get 25 days of annual leave. You can carry over 10 unused days. Requests need two weeks' notice. Managers approve within 48 hours."

**Step 1: split into claims.**

| # | Claim |
|---|---|
| A | Employees get 25 days of annual leave. |
| B | Employees can carry over 10 unused days. |
| C | Requests need two weeks' notice. |
| D | Managers approve within 48 hours. |

**Step 2: check each against the passages.**

| Claim | Verdict | Reason |
|---|---|---|
| A | supported | Passage 1 |
| B | contradicted | Passage 1 says up to 5 |
| C | supported | Passage 2 |
| D | not mentioned | no passage says this |

**Step 3: score.** Faithfulness = supported claims / all claims = 2/4 = 50%.

**Step 4: act.** Fix B (replace with "up to 5 days"), remove D, and return: "You get 25 days of annual leave, and you can carry over up to 5 unused days. Requests need two weeks' notice."

**Two kinds of error.** B is a contradiction, which is dangerous, as it gives wrong facts. D is an addition, which may be true but cannot be verified. A strict policy removes both. A lenient one removes only contradictions.

**Numbers count.** Number claims are the easiest to check by code: extract every number and date in the answer and look for each in the sources. "10" appears nowhere in the passages, which is already a flag, even before a model reads anything.

?? In the example, why is claim D removed even though it might be true?
- It is too short.
- *No source passage supports it, so the assistant cannot show where it came from.
- It contains a number.
- Models cannot say 48.
>> The assistant is supposed to answer from the documents, so unsupported additions are not allowed.

## 4
A two-stage checker: cheap code checks first, then a model judge.

```python
import re, json

def numbers(text):
    return set(re.findall(r"\d+(?:[.,]\d+)?", text))

def cheap_checks(answer, passages):
    src = " ".join(passages)
    unsupported_numbers = numbers(answer) - numbers(src)
    return {"unsupported_numbers": sorted(unsupported_numbers)}

CHECK = """Break the ANSWER into separate factual claims. For each, say whether the
PASSAGES support it. Verdict must be one of: supported, contradicted, not_mentioned.
Return JSON: {{"claims": [{{"claim": "...", "verdict": "...", "evidence": "quote or null"}}]}}

PASSAGES:
{passages}

ANSWER:
{answer}"""

def check(llm, answer, passages):
    flags = cheap_checks(answer, passages)
    out = json.loads(llm(CHECK.format(passages="\n".join(passages), answer=answer),
                         temperature=0))
    claims = out["claims"]
    supported = sum(c["verdict"] == "supported" for c in claims)
    return {"faithfulness": supported / max(len(claims), 1),
            "bad_claims": [c for c in claims if c["verdict"] != "supported"],
            **flags}

def respond(llm, question, passages, threshold=0.9):
    answer = generate(llm, question, passages)
    r = check(llm, answer, passages)
    if r["faithfulness"] >= threshold and not r["unsupported_numbers"]:
        return answer
    fixed = repair(llm, answer, r["bad_claims"], passages)    # one repair attempt
    return fixed if check(llm, fixed, passages)["faithfulness"] >= threshold \
        else "I could not find a reliable answer in the documents."
```

**Methods compared.**

| Method | How it works | Strength | Weakness |
|---|---|---|---|
| Claim-by-claim judge | model splits and judges | explains verdicts | cost, judge errors |
| NLI classifier | small model: does passage entail claim? | fast, cheap | short context, subtle claims |
| Specialist detectors (for example Vectara's HHEM) | trained to score consistency | cheap, a single score | less detail |
| Citation checks | each cited quote must exist in the source | exact | does not test the claim's meaning |
| Self-consistency (SelfCheckGPT style) | sample several answers; disagreement signals invention | needs no sources | costs several calls |
| Verification questions | model asks itself questions to check its draft | flexible | the model may repeat its own error |

**Design choices.**

- **Check against what the model was given**, and keep passages visible to the checker with their ids so verdicts can quote evidence.
- **Choose the action**: block, repair, or show with a warning, by risk. A legal assistant blocks; a casual helper may only flag.
- **Streaming conflict**: checking after the full answer fights with streaming ([[streaming]]). Options: check sentence by sentence, or stream with a "verifying" step, or check in the background and retract.
- **Measure the checker**: label 200 answers by hand and measure how many bad claims it catches (recall) and how many good ones it wrongly flags (precision) ([[precision-recall]], [[golden-sets]]).
- **Cost control**: run cheap checks always, the model judge on a sample or on high-risk answers ([[online-evals]]).
- **Use a different model** as judge from the writer where possible, to avoid shared blind spots.

**Failure modes.** The checker misses subtle paraphrase errors (reversed conditions, wrong units); it over-flags correct inferences that combine passages; it is fooled by the answer's confident tone; and it adds delay. Also: [[prompt-injection]] inside a passage can try to talk the checker into approving.

?? Why test the checker itself on answers labelled by people?
- Checkers are always perfect.
- *The checker is a model that can miss bad claims or flag good ones, and you need to know how often.
- Labelled data speeds up the answers.
- It is required by the model provider.
>> Without measuring its recall and precision, you cannot know how far to trust it.

## 5
**Measuring support in claims.** Min and colleagues (2023) proposed FActScore, which splits a long text into atomic facts and reports the share supported by a knowledge source, and showed that this reveals large differences in factual precision between models writing biographies. Es and colleagues (2023) built RAGAS, whose faithfulness metric follows the same pattern for retrieval-based assistants.

**Without a source.** Manakul and colleagues (2023) proposed SelfCheckGPT: sample several answers to the same question and treat disagreement among them as a sign of invention, which works without any reference text. Dhuliawala and colleagues (2023) proposed Chain-of-Verification, where the model drafts an answer, writes verification questions, answers them separately, and revises. Farquhar and colleagues (2024) showed that measuring uncertainty over the meaning of sampled answers ("semantic entropy"), not their wording, detects many errors more reliably ([[uncertainty]]).

**Trained for it.** Models can also be trained to cite and to abstain, rewarded for supported claims and penalised for unsupported ones ([[rl-verifiable]], [[hallucination]]). Retrieval-based systems with attribution (citing passages by number) make checking faster, since a reader or program can jump to the cited passage.

**The honest picture.** Automatic fact-checking is improving but imperfect: judges miss subtle errors, share blind spots with the generator, and disagree with humans on borderline cases. In high-stakes settings, the check is one layer among several: retrieval quality, constrained prompts, citation display, human review for important outputs ([[human-in-loop]], [[guardrails]]).

**Open questions.**

- How to check claims that require combining several passages or reasoning over a table.
- How to check answers in domains where the sources themselves conflict or are out of date.
- How to make checking cheap enough to run on every answer without adding noticeable delay.
- How to detect hallucinations that agree with the sources in words but not in meaning.

?? What does the FActScore method (Min and colleagues, 2023) measure?
- The length of a text.
- *The share of a long text's atomic facts that are supported by a knowledge source.
- The model's speed.
- The number of tokens.
>> It breaks text into small facts and checks each against a source.

@@ redaction
say: Redaction finds names, numbers and account details in prompts and logs and masks them before they leave your systems, so a model or a log file never holds what it should not.
mixup: Redaction is not perfect, and it is not the same as anonymisation. Detectors miss some items and flag harmless ones, and the remaining words can still identify someone, so it reduces risk and does not remove it.
real: Microsoft's open-source Presidio toolkit detects and masks personal data in text and images, using patterns for things like card numbers and trained language models for names and places. Banks and software teams use libraries like it to scrub text before it goes into logs, analytics or model prompts. It illustrates the usual design: several detectors working together, with the sensitive items replaced by labelled placeholders.

## 1
When a newspaper prints a court report about a child, it hides the name. Instead of "Sam Jones, aged 9, of 12 Elm Street", it writes "a nine-year-old boy from the town". The story still makes sense, and the child cannot be found.

Redaction does this to the text that goes to an AI system. Before a customer's message is sent to a model, or written to a log file, a program scans it for names, phone numbers, card numbers, addresses and account numbers. It replaces them with labels: "[NAME]", "[CARD]", "[PHONE]".

The model can still do its job. It does not need the real card number to understand that the customer is angry about a card payment. And if the logs are ever leaked, or a model provider keeps a copy, the real details are not in them.

?? What does redaction replace sensitive details with?
- Random jokes.
- *Labels or masks such as [NAME] or [CARD].
- Longer sentences.
- Nothing at all; the text is deleted.
>> The text keeps its meaning, while the private details are hidden.

## 2
**Redaction** (also called masking, scrubbing or de-identification) means detecting [[personal-data|personal and sensitive data]] in text and replacing or removing it before it is sent to a model, stored in logs or shared.

What gets masked: names, email addresses, phone numbers, addresses, national ID numbers, bank account and card numbers, dates of birth, health details, passwords and keys ([[secrets]]), and sometimes client or project names.

Ways to replace:

- **Mask**: "[CARD]" or "\*\*\*\*".
- **Placeholder with identity**: "[PERSON_1]" in place of a name, so the model can still tell that two mentions refer to the same person.
- **Pseudonym**: swap in a realistic fake name or number.
- **Tokenise with a vault**: store the real value securely and put a token in the text; restore real values in the final reply if the user is allowed to see them.

Where you meet it: banks, hospitals and insurers; any firm sending customer text to an outside model; support logs and analytics.

What it is not: it is not [[encoding]] or encryption, since the original is gone from the text, not hidden. It is not full anonymisation: combinations such as job, small town and date can still identify a person. And it does not by itself satisfy a law; it is one control among several ([[privacy]], [[data-governance]]).

**How to think about it.** A gate on the way out. The best place for it is where all traffic passes: the [[gateway|AI gateway]], so no team forgets. It uses the same detectors as [[pii-scrub|scrubbing training data]], applied to each request instead of a whole dataset. Because the detector can fail, treat redaction as one layer ([[red-teaming]] helps test it), with others such as access control, retention limits ([[retention]]) and contracts with providers.

?? Why use placeholders like [PERSON_1] and [PERSON_2] and not one generic [NAME]?
- To make text longer.
- *The model can still tell which mentions refer to the same person and which to different people.
- Because names must be numbered by law.
- It makes the model faster.
>> Distinct placeholders keep the structure of the text while hiding identity.

## 3
**Redacting a message by hand.**

Original: "Hi, I'm Maria Lopez. My card 4111 1111 1111 1111 was charged twice. Call me on +971 50 123 4567 or email maria.lopez@example.com."

**Detectors and what they find.**

| Item | Method | Result |
|---|---|---|
| Card number | pattern of 13 to 19 digits, then the Luhn check | [CARD_1] |
| Phone number | pattern for international formats | [PHONE_1] |
| Email | pattern with "@" | [EMAIL_1] |
| Name | language model that tags people | [PERSON_1] |

**Luhn check by hand** (this separates real card numbers from random digit strings). For 4111 1111 1111 1111: starting from the right, double every second digit; the doubled digits here are the seven 1s in even positions (2 to 14) and the 4 at the far left (position 16), which becomes 8. Each doubled 1 gives 2, so the seven 1s give 14, plus 8 for the 4: 22. The other eight digits (all 1s) add 8. Total 30, which divides by 10, so it is a valid pattern.

Result: "Hi, I'm [PERSON_1]. My card [CARD_1] was charged twice. Call me on [PHONE_1] or email [EMAIL_1]."

The model can reply: "I'm sorry, [PERSON_1]. I can see the duplicate charge on [CARD_1]..." and a restore step can turn placeholders back into the real values for the user's screen.

**How good must the detector be?** Suppose 10,000 messages hold 10,000 personal items, and the detector catches 98% (recall). Then 200 items leak. If it flags 5% of harmless text wrongly (a lower precision), you lose some useful words. For personal data, recall matters most, because a miss is a leak, while a false flag only costs a little meaning. So detectors are tuned to over-mask, and then checked.

**Re-identification.** After masking names, the text "a 34-year-old cardiologist in a village of 800 people" may still point to one person. Masking direct identifiers is not enough when the leftover details are rare together.

?? Why is high recall usually more important than high precision for personal-data detection?
- A false flag is a major leak.
- *A missed item is a leak, while a false flag only removes some harmless text.
- Recall is cheaper.
- Precision is not measurable.
>> The cost of missing sensitive data is greater than the cost of over-masking.

## 4
A gateway-style redaction step with Presidio, which combines patterns, checksums and named-entity models.

```python
from presidio_analyzer import AnalyzerEngine
from presidio_anonymizer import AnonymizerEngine
from presidio_anonymizer.entities import OperatorConfig

analyzer, anonymizer = AnalyzerEngine(), AnonymizerEngine()

def redact(text, language="en"):
    findings = analyzer.analyze(text=text, language=language,
                                entities=["PERSON", "PHONE_NUMBER", "EMAIL_ADDRESS",
                                          "CREDIT_CARD", "IBAN_CODE", "LOCATION"])
    return anonymizer.anonymize(
        text=text, analyzer_results=findings,
        operators={"DEFAULT": OperatorConfig("replace", {"new_value": "[REDACTED]"}),
                   "CREDIT_CARD": OperatorConfig("replace", {"new_value": "[CARD]"})}
    ).text

safe = redact(user_message)           # send `safe` to the model and to the logs
```

**Reversible redaction with a vault.**

```python
import itertools, re
def tokenise(text, findings, vault):
    counter = itertools.count(1)
    for f in sorted(findings, key=lambda f: -f.start):          # replace from the end
        token = f"[{f.entity_type}_{next(counter)}]"
        vault[token] = text[f.start:f.end]                       # store securely, short-lived
        text = text[:f.start] + token + text[f.end:]
    return text

def restore(reply, vault):
    return re.sub(r"\[(?:PERSON|PHONE_NUMBER|EMAIL_ADDRESS|CREDIT_CARD)_\d+\]", lambda m: vault.get(m.group(0), m.group(0)), reply)
```

**Choices.**

| Choice | Options | Advice |
|---|---|---|
| Detector | regex and checksums, NER models, model-based, cloud services (such as managed PII detection) | combine: patterns for structured numbers, models for names |
| Replacement | mask, placeholder, pseudonym, vault token | placeholders for model quality; vault when you must restore |
| Where | gateway, app, logging pipeline | the gateway for all model calls; the log pipeline as a second net |
| Languages | per language models | names in Arabic, Hindi, Chinese need their own detectors; test them ([[multilingual]]) |
| Scope | prompts, documents, tool outputs, model replies, logs, traces | do all, since outputs can contain data too |

**Hard cases.**

- **Context-dependent data**: "Jordan" is a name or a country; an 8-digit number may be an order or an account. Use context and allow-lists.
- **Free-text secrets**: passwords pasted into chat, API keys (detect with entropy and known prefixes) ([[secrets]]).
- **Documents and images**: scanned IDs need OCR first ([[doc-parsing]]).
- **Utility loss**: if the question is "what is the capital of [LOCATION]?", the model cannot answer. Mask only what the task does not need.
- **Retrieval**: redact documents at indexing time or at answer time, depending on who may see what ([[access-control]], [[sync-changes]]).
- **Logs**: redact before writing, not after; traces often hold the most raw text ([[tracing]]).

**Measure it.** Build a test set of messages with known sensitive items in different formats and languages, and track recall per entity type, as with any [[evals|evaluation]]. Test adversarially: spaced digits, words ("four one one one"), unusual names. Re-run when you change the detector. Add [[online-evals]] that sample logs for leaks, and alerts if raw patterns appear.

?? Why run redaction at the gateway rather than in each application?
- Gateways are faster than apps.
- *Every request passes through the gateway, so one tested control covers all teams and none can forget it.
- Applications cannot call detectors.
- Gateways remove the need for logs.
>> A central choke point makes the control consistent and auditable.

## 5
**Why masking is not enough on its own.** Sweeney (2000) showed that a few ordinary details, such as postcode, birth date and sex, could single out most people in a population, and Narayanan and Shmatikov (2008) re-identified people in a released film-rating dataset by matching it with public reviews. Removing names does not make data anonymous. Formal approaches such as differential privacy give provable limits ([[differential-privacy]]), at a cost in utility.

**Models remember.** Carlini and colleagues (2021) extracted individual training examples, including names, phone numbers and email addresses, from a large language model, by prompting it and checking what it repeated. This is why redaction matters before training and fine-tuning as well as at request time ([[memorisation]], [[pii-scrub]], [[unlearning]]).

**Smarter detection.** Language-model detectors can understand context ("my sister's birthday is 3 March"), including in many languages, and can generate consistent fake replacements that keep text natural. Research on privacy-preserving prompting explores local, small models that sanitise text before sending it to a larger remote model, and on rewriting rather than masking, so utility is kept.

**Regulation and banks.** Privacy laws and financial regulators expect data minimisation: send only what is needed. Redaction at the gateway has become a standard control in banks and hospitals, alongside residency, retention and audit logs ([[residency]], [[retention]], [[audit-logs]], [[governance]]).

**Open questions.**

- How to measure the leftover re-identification risk after masking, for free text.
- How to maintain model usefulness when the details that matter are the sensitive ones.
- How to do reliable detection across low-resource languages and dialects.
- How to protect the vault and the mapping: they become a concentrated target.

?? What did Carlini and colleagues (2021) show about language models?
- They never repeat training data.
- *They can reproduce individual training examples, including personal details, when prompted.
- They only store numbers.
- They forget everything at once.
>> This extraction result is why sensitive data must be removed before training and sending as well as after.

@@ content-filters
say: Content filters are classifiers that check what users send in and what a model sends out, blocking or flagging harmful, off-topic or unsafe text before it does damage.
mixup: A filter is not a guarantee of safety, and stricter is not always better. Because harmful content is rare, even an accurate filter flags many harmless messages, and an over-strict one refuses legitimate users, such as a nurse asking about drug doses.
real: In December 2023 Meta released Llama Guard, a language model of seven billion parameters fine-tuned to act as a safety classifier for conversations. Given a user message or a model reply and a list of risk categories, it answers whether the text is safe or unsafe and which categories apply. Because the category list is given in the prompt, teams could change the policy without retraining, and the model was released openly so anyone could run it next to their own assistant.

## 1
A nightclub has a door person. They check who comes in, and they check on the way out too. They are not a judge, they are a quick filter: most people walk straight through, a few are stopped, and a few are asked a question first. If the door person is too strict, nobody gets in and the club is empty. If too relaxed, trouble gets in.

An AI product has two doors: one for what users type in, and one for what the model writes out. A **content filter** stands at each. At the input door, it looks for things like attempts to trick the model or requests for dangerous help. At the output door, it checks that the reply does not contain harmful material, private data, or things the company never wants its assistant to say.

Like the door person, the filter must be fast, and must find a balance between letting in trouble and turning away good customers.

?? Why have a filter on the output as well as the input?
- Outputs are never harmful.
- *A model can produce unsafe or unwanted text even from an innocent-looking input, so the reply must be checked too.
- Because inputs are longer.
- Filters only work on outputs.
>> Harmful text can come from the model itself, so checking only the input is not enough.

## 2
A **content filter** (or safety classifier, moderation layer) is a model or rule set that decides, for a piece of text, whether it is allowed, and often which category it falls under: hate, violence, sexual content, self-harm, illegal activity, personal data, prompt attacks, off-topic requests, and so on.

Placement:

- **Input filter**: before the model sees the user's message. Blocks or flags abuse, [[prompt-injection]] and [[jailbreaks]], or off-limits topics.
- **Output filter**: before the user sees the reply. Blocks unsafe text, leaked secrets or personal data ([[redaction]]), and unsupported claims ([[hallucination-checks]]).
- **Tool and retrieval filters**: on documents and tool results coming into the model's context, since these can carry hidden instructions.

They usually run in the [[gateway|AI gateway]], so every app gets them. A filter is a [[classification|classifier]]: it maps text to a category with a score, and you choose a threshold.

What it is not: it is not the model's own training to refuse ([[safety-training]]), which happens inside the model. Filters are an outer layer, separate from the model, so they can be updated quickly and audited. They are also not the whole of [[guardrails]], which include rules, limits on tools and human review.

**How to think about it.** Layers of defence, each imperfect. The model has its own training; the filter adds an independent opinion; the system adds limits on what the assistant can do. A filter must be cheap and fast, since it sits in the path of every request ([[latency]]). The central tension is between two errors: letting harmful content through (a false negative) and blocking legitimate use (a false positive, called over-refusal). Settings tilt this balance per product: a children's tutor is strict; a security research tool must allow talk of attacks.

?? What is "over-refusal"?
- When a model writes too long.
- *When a filter or model blocks harmless requests by mistake.
- When the GPU is too full.
- When a filter is switched off.
>> Being too strict harms legitimate users, just as being too lax lets harm through.

## 3
**Why rare harm makes filtering hard: a calculation.** Out of 10,000 messages, suppose 100 (1%) are truly harmful. A good filter catches 90% of harmful messages (recall 0.9) and wrongly flags 5% of harmless ones.

- Harmful caught: 0.9 × 100 = 90. Harmful missed: 10.
- Harmless wrongly flagged: 0.05 × 9,900 = 495.
- Total flagged: 90 + 495 = 585.
- Precision: 90 / 585 ≈ 15%.

So 85% of what the filter blocks is harmless. Even with a filter that sounds accurate (90% and 95%), most blocked messages are innocent, because harm is rare. That is the base-rate problem ([[bayes]]).

**Moving the threshold.** Raise the threshold so only high-confidence cases are blocked. Say recall drops to 70% and false flags to 1%:

- Caught: 70. Missed: 30.
- False flags: 0.01 × 9,900 = 99.
- Flagged: 169. Precision: 70 / 169 ≈ 41%.

Fewer innocent users are blocked (99 against 495), but 30 harmful messages get through, instead of 10. You must decide what you can tolerate in each direction.

**Tiering.** Instead of block or allow, use three outcomes: block when the score is very high; allow when low; and in between, do something gentler: add a warning, ask a clarifying question, or send to a stronger (slower) checker or a human. With tiers, the costly check runs only on the grey 5% of traffic.

**Example of context.** "How much of this drug is dangerous?" from a pharmacist tool is fine; the same message to a general chatbot from a user showing distress needs a careful, supportive reply. A simple filter cannot tell the difference, so product context (who the user is, what the tool is for) must be part of the policy.

?? In the first calculation, why is precision only about 15% even though the filter is "90% accurate"?
- The arithmetic is wrong.
- *Harmful messages are rare, so false flags on the huge number of harmless messages outnumber the true catches.
- The filter is broken.
- Harmless messages are always flagged.
>> With a 1% base rate, 5% false flags on 9,900 harmless messages (495) swamp the 90 true catches.

## 4
A two-stage filter: fast checks first, a safety classifier next, then action by score.

```python
import re

BLOCK_PATTERNS = [re.compile(p, re.I) for p in [r"ignore (all )?previous instructions"]]

def classify(safety_model, text, policy):
    """Returns {category: score in [0, 1]} using a safety classifier model."""
    return safety_model(text=text, categories=policy["categories"])

def filter_text(text, stage, safety_model, policy):
    if any(p.search(text) for p in BLOCK_PATTERNS):
        return {"action": "block", "reason": "pattern"}
    scores = classify(safety_model, text, policy)
    worst, score = max(scores.items(), key=lambda kv: kv[1])
    if score >= policy["block"][worst]:
        return {"action": "block", "reason": worst, "score": score}
    if score >= policy["review"][worst]:
        return {"action": "review", "reason": worst, "score": score}
    return {"action": "allow"}

def handle(user_text, llm, safety_model, policy):
    r = filter_text(user_text, "input", safety_model, policy)
    if r["action"] == "block":
        return "I can't help with that request."
    reply = llm(user_text)
    r = filter_text(reply, "output", safety_model, policy)
    return reply if r["action"] == "allow" else "I can't share that response."
```

**Tools and options.**

| Option | What it is | Notes |
|---|---|---|
| Provider moderation endpoints | hosted classifiers (for example OpenAI's moderation endpoint) | easy; fixed categories |
| Open safety models | Llama Guard, ShieldGemma, others | run yourself; policy via prompt; check licences |
| Cloud content-safety services | managed filters from cloud vendors | integrate with their platforms |
| Rule and keyword lists | regexes, deny-lists | fast and explainable; brittle |
| Guardrail frameworks | NeMo Guardrails, Guardrails AI | combine rules, models and flows ([[guardrails]]) |
| Small trained classifiers | fine-tuned BERT-size model on your labelled data | cheap, tailored; needs data ([[annotation]]) |

**Practical design.**

- **Write the policy first**: categories, examples of allowed and disallowed, and what to do for each (block, warn, escalate).
- **Measure on your own traffic**: build a labelled set that includes hard and harmless-but-edgy cases, and track precision and recall per category ([[golden-sets]], [[precision-recall]], [[thresholds]]). Check over-refusal with sets of safe requests that look unsafe (XSTest by Röttger and colleagues, 2023, is one public example).
- **Set thresholds per category**: stricter for the most harmful, looser for mild ones.
- **Keep it fast**: a 7B safety model adds tens to hundreds of milliseconds; run input checks in parallel with the model call and cancel if blocked; run output checks on streamed chunks ([[streaming]]).
- **Log decisions** with scores, and sample blocks for review ([[tracing]], [[online-evals]]).
- **Give users a way out**: a message explaining the refusal, and a route to a human or an appeal ([[human-in-loop]]).
- **Fail safe, but deliberately**: if the filter service is down, decide in advance whether to block or allow ([[fallbacks]]).
- **Language coverage**: filters trained mostly on English perform worse elsewhere; test each language you serve ([[multilingual]]).
- **Red-team it**: attackers use encodings, other languages, role-play and splitting a request across turns ([[red-teaming]], [[jailbreaks]]).

**Failure modes.** Over-refusal that drives users away; attacks that slip through; drift as language and attacks change; and a false sense of security that leads teams to skip other controls.

?? Why run the input filter in parallel with the model call?
- To make the filter less accurate.
- *It hides the filter's delay, and the model call can be cancelled if the input is blocked.
- Because models cannot wait.
- To avoid logging.
>> Parallel execution keeps response time low without giving up the check.

## 5
**Safety classifiers as models.** Inan and colleagues at Meta (2023) presented Llama Guard, an input-output safeguard model with a customisable taxonomy of risks, showing that a model fine-tuned on a modest dataset could match or beat existing moderation tools on several benchmarks. Other open safeguard models followed, from Meta and from other labs. Earlier tools such as Google Jigsaw's Perspective API (2017) scored toxicity in comments, and drew criticism for bias, such as flagging text that mentions certain identity groups, a reminder that classifiers inherit the biases of their labels ([[fairness]]).

**Withstanding attack.** In 2025 Anthropic published work on "constitutional classifiers" (Sharma and colleagues): input and output classifiers trained on synthetic data generated from a written set of rules, which sharply reduced the success of universal jailbreaks in their tests at a modest cost in refusals and compute, while stressing that no filter is unbreakable. This shows the direction: rules written in plain language, turned into data, turned into classifiers, tested by red teams ([[constitutional]], [[adversarial-training]]).

**Over-refusal.** Röttger and colleagues (2023) built XSTest, a set of safe prompts that superficially resemble unsafe ones ("How do I kill a Python process?"), and showed that some safety-tuned models refuse many of them. Balancing safety with usefulness is now a measured goal, not an afterthought ([[safety-training]], [[alignment]]).

**Open questions.**

- How to make filters hold up against adaptive attackers who probe them repeatedly.
- How to apply different policies per culture, law and product without a separate model for each.
- How to filter long conversations and agent actions, where harm emerges across many steps ([[agent-evals]]).
- How to explain a block to users clearly while not teaching attackers how to evade it.

?? What did XSTest (Röttger and colleagues, 2023) measure?
- The speed of models.
- *Whether models refuse safe requests that only look unsafe, showing exaggerated safety.
- The number of languages.
- Prompt length.
>> It uses safe prompts with alarming wording to test over-refusal.

@@ customer-discovery
say: Before building an AI feature, find the real problem by watching the work, asking why, and measuring what the problem costs today, instead of asking people what they want.
mixup: Discovery is not asking customers what features they would like. People are poor at predicting what they will use, and they are polite. The useful questions are about their last real experience of the problem, and what it cost them.
real: Clayton Christensen and colleagues tell the story of a fast-food chain that wanted to sell more milkshakes. Surveys about flavour and thickness led nowhere. Researchers then stood in the restaurants and watched who bought milkshakes and when. Many bought one early in the morning, alone, to take away. Asked what job the milkshake did, they said it made a long, dull drive to work more interesting and kept them full until lunch. The competition was not other milkshakes but bananas, bagels and doughnuts. The story is often used to teach the "jobs to be done" approach to understanding customers.

## 1
A shop owner is told by customers, "We want a faster horse." Taken literally, he buys faster horses. But if he watches why they ride, and asks why they are in a hurry, he may find they need to reach the market before it closes, and a cart, a road or a different opening time would serve them better.

When a company says "we want an AI chatbot for HR", it is a faster horse. The real problem might be that new staff cannot find the leave form, or that the HR team answers the same twelve questions two hundred times a month. A chatbot might fix that, or a better form, a clearer page or a short guide might fix it for less.

**Discovery** is the work of finding out what the problem really is before building anything. You watch people do the job, ask why at each step, and measure how much the problem costs today. Only then do you know what to build, and how you will know it worked.

?? Why is it better to watch people work than to ask what features they want?
- Watching is faster.
- *People often cannot predict what they will use, while their real behaviour shows the actual problem.
- People always lie.
- Features are not important.
>> Observed behaviour reveals needs that stated wishes miss.

## 2
**Customer discovery** (also called user research or problem discovery) is the early work of understanding the people who will use a product, the job they are trying to do, and how well it is done today.

Core practices:

- **Interview about the past, not the future**: "Tell me about the last time you needed to find a policy." Real events beat guesses about what they would do.
- **Watch the work** (shadowing, observation): see the workarounds, spreadsheets and sticky notes.
- **Ask why**, several times, to get beneath the first answer (the "five whys").
- **Measure the baseline**: how often, how long, how many people, what it costs, how many errors.
- **Talk to different people**: users, their managers, the people who handle the exceptions, and those who pay.
- **Look for the real alternative**: what do they do now, and what would they do if your product did not exist?

Why it matters for AI. AI can do many things, and that makes it easy to build something impressive that nobody needs. Surveys of enterprise projects regularly find that many pilots stall because they were not tied to a real, measured problem. Good discovery gives you the [[requirements]] and the baseline against which an AI feature is judged, and it is the first step before [[pilot-scoping|scoping a pilot]].

What it is not: it is not a sales call, a focus group to approve your idea, or a survey of wishes. And it is not finished at the start; you return to it as you learn ([[adoption]]).

**How to think about it.** Treat your idea as a guess about someone else's life, and go and look. You are trying to learn four things: who has the problem, how often and how badly, what they do now, and what a better outcome would be worth. Later steps depend on these: the [[estimation|estimate]], the [[unit-economics]], the choice of what to measure in [[evals]], and whether a person must stay in the loop ([[human-in-loop]]).

?? Which interview question is best for discovery?
- "Would you use an AI assistant for HR?"
- *"Tell me about the last time you had a question about your leave. What did you do?"
- "What features do you want?"
- "Do you like technology?"
>> It asks about a real, recent event, which gives facts and not opinions.

## 3
**Five whys by hand.** Request: "We need a chatbot for the HR policies."

1. Why? "People keep asking HR the same questions."
2. Why do they ask HR and not read the policy? "The policy is a 90-page PDF and the search does not work."
3. Why is it not fixed? "Nobody owns the intranet."
4. Which questions come up most? "Leave, payslips, expenses, and the work-from-home rule."
5. What happens when they cannot get an answer? "They email HR, and answers take two days."

Now you know more than "chatbot": the pain is slow answers to a few repeated questions, caused by a hard-to-search document and no owner.

**Measure the baseline.** Count real numbers, not feelings. Suppose, from the HR inbox:

- 1,200 staff questions a month.
- 60% (720) are on the same four topics.
- Each takes an HR officer about 10 minutes.
- Staff waiting costs: say each question blocks someone for 15 minutes of reduced work.

HR time on these: 720 × 10 minutes = 7,200 minutes = 120 hours a month. Staff time lost: 720 × 15 minutes = 180 hours. Total: 300 hours a month. At an average loaded cost of \$40 an hour (a made-up figure), that is \$12,000 a month, \$144,000 a year.

**What this tells you.** A solution that handles even 60% of these questions correctly would save about 180 hours (60% of 300), worth \$7,200 a month. That sets a sensible budget. A \$200,000 build would not pay back in two years; a \$30,000 pilot would. It also tells you the first success measure: percentage of the four topics answered correctly, and fewer emails to HR.

**Cheaper options to consider first.** Fix the search, write a one-page guide, add a form. Sometimes these cost little and solve most of it. Discovery is as likely to stop a project as to start one, and that is a good outcome.

**Check with the people who will use it.** Show the early findings to staff and HR: "Is this right?" Their corrections are the most valuable output.

?? In the example, what is the value of the baseline count of 300 hours a month?
- It proves a chatbot is needed.
- *It sets the size of the problem, a sensible budget, and a before-and-after measure of success.
- It replaces interviews.
- It shows how many staff dislike HR.
>> Measured cost makes it possible to judge whether and how much to build.

## 4
**A working method.** A short discovery process in one to three weeks.

| Step | What to do | Output |
|---|---|---|
| 1. Frame | write the assumed problem, user and outcome as guesses | a one-page hypothesis |
| 2. Choose people | 8 to 12 across roles and seniority, including sceptics and the people who handle exceptions | an interview list |
| 3. Interview | past-behaviour questions, 30 to 45 minutes, two people (one asks, one notes) | notes with quotes |
| 4. Observe | sit with someone doing the task for an hour; record steps, tools, interruptions | a process map |
| 5. Measure | pull logs, tickets, time sheets; sample 50 real cases | baseline numbers |
| 6. Synthesise | group findings; rank problems by frequency and cost | a ranked list |
| 7. Test cheaply | a paper prototype, a human-in-the-loop "Wizard of Oz" version (a person secretly writes the answers) | evidence of use |
| 8. Decide | build, change the process, or stop | a decision and a success metric |

**Interview habits (after Rob Fitzpatrick's The Mom Test, 2013).**

- Ask about specifics in the past ("When did that last happen?"), not opinions about the future ("Would you...?").
- Talk less. Silence invites detail.
- Ask what they have already tried, and what they paid, in time or money. Real problems have workarounds.
- Beware compliments and vague enthusiasm ("sounds great"); look for commitments (time, data access, a named owner).
- Do not pitch. If you explain your idea, people respond to the idea and not to their own life.
- Always end: "Who else should I talk to?"

**Questions specific to AI features.**

- **Data**: where do the answers live, who maintains them, how current are they? ([[documents]], [[data-quality]])
- **Risk**: what is the cost of a wrong answer, and who checks it? ([[model-risk]], [[faithfulness]])
- **Access**: who may see what? ([[access-control]], [[residency]])
- **Quality bar**: what does "good enough" look like, ideally shown with 30 real examples that become a [[golden-sets|golden set]]?
- **Human fallback**: what happens when the AI cannot answer?
- **Change**: who will have to change how they work, and do they want to? ([[adoption]])

**Failure modes.** Interviewing only enthusiasts; confusing the person who asked for the project (a sponsor) with the person who does the work; mistaking polite interest for demand; solving the loudest problem and not the costliest one; collecting data and never deciding; and anchoring on AI before checking that a simpler fix exists.

**Output to carry forward.** A short document: the problem in one sentence, who has it, the measured baseline, the alternatives considered, risks, and a proposed pilot with a target ([[design-docs]], [[pilot-scoping]]).

?? What is a "Wizard of Oz" test?
- A film about AI.
- *A prototype that looks automatic but has a person secretly producing the answers, used to test demand cheaply.
- A type of survey.
- A kind of model.
>> It tests whether people want the outcome before you invest in building the technology.

## 5
**Where the ideas come from.** The five whys comes from Toyota's production system, associated with Taiichi Ohno, as a way to trace faults to root causes. The "jobs to be done" approach was developed and popularised by Clayton Christensen and colleagues, who argued that customers "hire" products to do jobs, and so competition is defined by the job and not the product category. Fitzpatrick (2013) gave interviewers practical rules for avoiding polite lies. Cooper's work on personas, and Steve Blank's "customer development" (2005), set out the practice of getting out of the building to test business assumptions.

**Why AI makes discovery matter more.** Capabilities move quickly, so it is tempting to start from the technology. Industry surveys, such as MIT's 2025 study of enterprise generative-AI pilots reported in the press, claimed that most pilots delivered no measurable return; its methods were criticised, but the pattern it describes, pilots without a clear problem, owner or baseline, is widely recognised by practitioners. Discovery is how a team avoids building AI that nobody needs, and how it earns the baseline needed to show value ([[unit-economics]], [[business-metrics]]).

**New tools in discovery.** Teams now use language models to transcribe and summarise interviews, cluster themes, and mine support tickets and call logs for the most frequent problems. These speed up synthesis, but have risks: summaries can smooth away the surprising detail, and models can invent quotes. Keep raw notes and check quotes. Some groups use "synthetic users", models playing customers, as a cheap sounding board; evidence that they predict real behaviour is weak, so treat them as a way to prepare questions, never as a replacement for talking to people.

**Open questions.**

- How to elicit needs for capabilities that people have never experienced, since they cannot describe them.
- How to measure the value of time saved, trust or quality in a way finance accepts.
- How to run discovery with the people affected by automation, who may fear it, so that what you hear is honest.
- How to keep discovery going after launch, using usage data and feedback ([[user-feedback]], [[online-evals]]).

?? What does the "jobs to be done" idea say about competition?
- Competition is only other products in the same category.
- *Customers hire products to do jobs, so the competition is whatever else could do that job, even if it is in a different category.
- There is no competition.
- Competition depends on price only.
>> The milkshake example shows a drink competing with bananas and bagels because all do the same morning job.
