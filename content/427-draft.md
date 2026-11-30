@@ networks
say: Computers send each other messages in small packets, following agreed rules, across a network of networks.
mixup: The internet is not one big wire or a cloud. It is thousands of separate networks joined by agreement, and no single path is guaranteed: packets are routed independently and may arrive late, out of order or not at all, until software on top repairs the gaps.
real: On 29 October 1969, a computer at UCLA tried to send the word "login" to one at the Stanford Research Institute over ARPANET, the network that grew into the internet. The system crashed after the first two letters, so the first message ever sent over it was "lo". About an hour later the full message went through.

## 1
Imagine posting a long letter in many small envelopes, each numbered, each with the address on the front. They may travel by different roads. Some arrive early, some late, one is lost. At the other end, someone sorts them by number, asks for the missing one to be sent again, and reads the whole letter.

That is how computers talk. A message, a web page, a photo, your question to a chatbot, is cut into small pieces called **packets**. Each has an address, a number and a little of the content. Routers along the way read the address and pass each packet onwards, like postal sorting offices.

No central office controls the whole thing. Networks owned by different companies and countries have agreed on shared rules, so a packet from a phone in one city can cross many networks and reach a server far away. That is why it is called a "network of networks": the **internet**.

?? Why is a message split into small numbered packets?
- Because computers cannot read long messages.
- *Packets can take different routes, be re-sent if lost, and be put back in order at the end.
- To make messages secret.
- To slow the message down.
>> Small numbered pieces make delivery flexible and repairable.

## 2
A **network** connects computers so they can exchange bits. The **internet** is the global network of such networks, held together by shared rules called **protocols**. Think of the rules as layers, each one using the layer below.

| Layer | Job | Example |
|---|---|---|
| Link | Move bits between neighbours | Wi-Fi, Ethernet, fibre |
| Internet | Address and route packets across networks | IP |
| Transport | Make delivery reliable and ordered | TCP (reliable), UDP (fast, no guarantee) |
| Application | The conversation you care about | HTTP, email, DNS ([[http-json]]) |

Each machine has an **IP address**. Names such as `example.com` are turned into addresses by DNS ([[dns-tls]]). **TCP** numbers packets, confirms receipt and re-sends losses, so applications see a clean, ordered stream.

Two numbers describe a link: **bandwidth** (how many bits per second can flow) and **latency** (how long one bit takes to arrive). A big pipe is not necessarily a short one.

**Where you meet it.** Each call to a chatbot is a request across the internet, and the answer streams back in pieces. Training clusters rely on very fast private networks between machines ([[interconnects]]).

**What it is not.** It is not the web: the web (pages and links) is one application running on the internet.

**How to think about it.** A network turns "move data between two places" into a service with a price in time and reliability. That connects to the [[computer]] (each end is a machine), [[cloud]] (machines you reach by network), [[distributed|distributed systems]] (what you can and cannot promise when messages can be lost), [[auth]] (proving who is at the other end) and [[latency]].

?? What does TCP add on top of the basic, unreliable delivery of packets?
- Encryption of every packet.
- *Ordering, acknowledgement and re-sending of lost packets.
- Faster speed.
- Names for computers.
>> TCP makes an unreliable packet service look like a reliable, ordered stream.

## 3
**How long does a request take?** Two limits matter: the speed of light in fibre and how many bits fit in the pipe.

**Distance.** Light in glass travels at about 200,000 km/s, two-thirds of its speed in air. London to New York is about 5,600 km, so one way takes at least $5600 / 200000 = 0.028$ s = 28 ms, and a round trip (RTT) at least 56 ms. No cleverness removes this.

**Size.** One megabyte is 8 million bits. On a 100 Mbit/s link, sending it takes $8 / 100 = 0.08$ s. As packets of about 1,500 bytes (roughly 1,460 usable), that is about 685 packets.

**Opening a secure web request**, with an RTT of 50 ms:

| Step | Time |
|---|---|
| TCP handshake (one round trip) | 50 ms |
| TLS handshake (one more round trip, with TLS 1.3) | 50 ms |
| Send request, receive the first byte of the reply (one more) | 50 ms |
| Total before anything arrives | about 150 ms |

Reusing an open connection skips the first two steps, which is why clients keep connections alive.

**Training cluster.** Synchronising the gradients of a 70-billion-parameter model in 16 bits means moving about 140 GB per copy. Over a 50 GB/s link (a 400 Gbit/s port) that is at least 2.8 s per full exchange. Between GPUs in one server, NVLink gives hundreds of GB/s, which is why clusters keep the heaviest traffic inside a machine.

?? A link has a round-trip time of 50 ms. About how long before the first byte of a secure web reply arrives on a fresh connection?
- 0 ms
- 50 ms
- *About 150 ms (three round trips)
- 5 seconds
>> TCP, TLS and the request each cost a round trip.

## 4
```python
import socket, time, ssl

host = "example.com"
t0 = time.time()
s = socket.create_connection((host, 443))                 # TCP handshake
t1 = time.time()
ctx = ssl.create_default_context()
tls = ctx.wrap_socket(s, server_hostname=host)             # TLS handshake
t2 = time.time()
tls.sendall(b"GET / HTTP/1.1\r\nHost: example.com\r\nConnection: close\r\n\r\n")
tls.recv(1)                                                # first byte back
t3 = time.time()
print(f"tcp {t1-t0:.3f}s  tls {t2-t1:.3f}s  first byte {t3-t2:.3f}s")
```

**Useful tools.** `ping` (round-trip time), `traceroute` (path), `curl -w` (timing of each stage), `dig` (DNS), `tcpdump` and Wireshark (see packets), `iperf3` (measure bandwidth).

**Protocols in AI work.**

- **HTTPS** with JSON for APIs ([[http-json]], [[apis]]).
- **Server-sent events** or **WebSockets** to stream tokens as they are made ([[websockets]], [[streaming]]).
- **gRPC** between internal services ([[rest-grpc]]).
- **RDMA**, over InfiniBand or Ethernet, for training: the network card writes straight into another machine's memory, skipping the operating system ([[interconnects]]).

**Trade-offs.** Throughput versus latency; reliability (TCP waits and retries) versus delay (UDP does not); and local versus remote placement. A model server in the same region as its users saves tens of milliseconds ([[edge]]).

**Failure modes.** Packet loss causing retransmission stalls; **timeouts** without retries; retries that overload a struggling server (use exponential backoff); DNS failures; and firewalls or proxies silently dropping long-lived streaming connections. In training, one slow link can hold back the whole job, since all machines wait for the slowest.

?? Why do training clusters keep their heaviest traffic on links inside a single machine where possible?
- Those links are cheaper to cable.
- *Links between GPUs in a machine are far faster than links between machines.
- Software cannot use network cards.
- Distance does not matter.
>> Bandwidth falls sharply as data leaves the chip, then the board, then the machine, then the rack.

## 5
**Networks as the limit of scale.** As models grow, training spans thousands of accelerators and the network becomes part of the computer. Gangidi and colleagues (2024) described how Meta built and tuned large AI training clusters using RDMA over Ethernet, covering routing, congestion and failure handling. Jouppi and colleagues (2023) described Google's TPU v4 systems, which connect chips with reconfigurable optical switches so the wiring can be changed around failures and to suit a job.

**Training with less talking.** Douillard and colleagues (2023) proposed DiLoCo, a method that lets groups of machines train independently for many steps and then synchronise, cutting communication by orders of magnitude and making training across loosely connected sites more practical ([[parallelism]], [[data-parallel]]).

**Open standards.** The Ultra Ethernet Consortium was formed in 2023 to build Ethernet-based networking designed for AI and high-performance computing workloads, a sign that the industry thinks existing protocols are not tuned for it.

**Serving.** Splitting a model's work across machines for serving (for example, separating prompt processing from token generation, [[disaggregated]]) turns network speed into a design parameter.

**Agents on the network.** Agents calling many services raise new questions about identity, rate limits and tracing across organisations ([[a2a]], [[mcp]], [[agent-identity]]).

Open: how to train very large models across data centres separated by long distances, how to design networks for the bursty, synchronous traffic of AI, and how to keep reliability when thousands of components must all work together.

?? What did the DiLoCo approach (Douillard and colleagues, 2023) aim to do?
- Make networks faster.
- *Reduce how often machines must communicate during training.
- Remove the need for GPUs.
- Replace TCP.
>> Machines train locally for many steps before synchronising, easing the network's burden.

@@ apis
say: An API is an agreed way for one program to ask another for something: a menu of requests and the answers they return.
mixup: An API is not a program or a website. It is the contract: what you may ask for, how to phrase it and what comes back. Behind the same API, the server can change completely without breaking you, as long as it keeps the contract.
real: In 2000, Roy Fielding, a co-author of the web's HTTP standard, finished a doctoral dissertation at the University of California, Irvine that described REST, a style of designing web APIs around resources identified by addresses and a small set of operations such as GET and POST. Most web APIs that developers use today, including the ones for calling language models, follow a simplified version of that style.

## 1
In a restaurant you do not walk into the kitchen. You read a menu, tell the waiter what you want, and get the dish back. You do not need to know how it was cooked, or who cooked it. If the kitchen changes its recipe or replaces the chef, the menu and the waiter stay the same, and you are still happy.

An **API** (application programming interface) is that menu and waiter for software. One program, say a weather app, wants something from another, a weather service. The service publishes a menu: "ask me for the forecast of a city, and I will send back temperature and rain chance, in this exact format." The app follows the menu, and gets its answer.

Chatbots work this way when developers use them. A developer's program sends a request ("here is a question") and gets a reply (the answer), without knowing anything about the thousands of GPUs inside.

?? What does a restaurant menu have in common with an API?
- Both are written in code.
- *Both list what you can ask for and the shape of what you get back, without showing how it is made.
- Both are free.
- Both change every minute.
>> The menu is the contract between the customer and the kitchen, and an API is the contract between programs.

## 2
An **API** is a defined way for one piece of software to use another. It specifies:

- **What you can ask for** (the operations, such as "create a message" or "get an order").
- **How to ask** (the address, the format of the request).
- **What you get back** (the format of the answer and the errors).
- **Rules of use** (who may call, how often, with what key).

On the web, most APIs run over HTTP, sending data as JSON ([[http-json]]). A request names an **endpoint** (an address), a **method** (GET to read, POST to create) and a **body** of data. The reply carries a **status code**: 200 means success, 400 means the request was malformed, 401 or 403 means you are not allowed, 404 means not found, 429 means you are going too fast, and 500 means the server failed.

**Where you meet it.** Developers reach GPT, Claude and Gemini through APIs ([[llm-api]], [[model-api]]). Payments, maps and calendars do too. Agents call APIs as tools ([[tool-use]]), and the [[mcp|Model Context Protocol]] is a standard way to describe such tools to a model.

**What it is not.** It is not the same as an app's user interface, which is made for people. An API is made for programs.

**How to think about it.** An API is a promise. As long as the promise is kept, either side can change everything behind it. This is how big systems are built from many teams ([[monolith-microservices]]). It depends on shared message formats and network travel ([[networks]], [[http-json]]) and leads to [[queues|events and queues]], [[data-contracts]] and [[connectors]].

?? What does a 429 status code usually mean?
- The page was not found.
- *You are sending requests too fast and are being rate limited.
- The server crashed.
- The request succeeded.
>> 429 means "too many requests": wait and try again more slowly.

## 3
**Anatomy of a request.** Calling a language model over HTTP looks like this (Anthropic's Messages API):

```
POST https://api.anthropic.com/v1/messages
x-api-key: YOUR_KEY
anthropic-version: 2023-06-01
content-type: application/json

{"model": "<model name>", "max_tokens": 200,
 "messages": [{"role": "user", "content": "Say hello."}]}
```

The reply is JSON with the generated text and a count of tokens used. Each part has a job:

| Part | Job |
|---|---|
| URL (endpoint) | Which operation |
| Method (POST) | Create something |
| Headers | Who you are, which version, what format |
| Body | The details of this request |
| Status code | Did it work? |

**When it fails.** A 429 or a 5xx error is often temporary, so retry after waiting. A sensible schedule doubles the wait each time, adding a little random delay: 1 s, 2 s, 4 s, 8 s, plus a random amount, so many clients do not all retry at the same moment. A 400 or 401 will not fix itself: retrying wastes effort.

**Counting cost.** If the API charges per token, a request with 1,000 input tokens and 300 output tokens is billed on 1,300 tokens, often at different prices for input and output ([[cost]]).

?? Which kind of failure is worth retrying after a wait?
- A 401 (not authorised) response.
- A 400 (malformed request) response.
- *A 429 (too many requests) or a temporary 5xx server error.
- A 404 (not found) response.
>> Rate limits and server hiccups often clear on their own; bad requests do not.

## 4
```python
import time, random, requests

def call(url, payload, headers, tries=5):
    for attempt in range(tries):
        r = requests.post(url, json=payload, headers=headers, timeout=60)
        if r.status_code == 200:
            return r.json()
        if r.status_code in (429, 500, 502, 503, 529):        # transient: wait, retry
            wait = float(r.headers.get("retry-after", 2 ** attempt)) + random.random()
            time.sleep(wait)
            continue
        r.raise_for_status()                                  # 4xx: our mistake, stop
    raise RuntimeError("gave up after retries")
```

**Good API design.**

| Concern | Practice |
|---|---|
| Versioning | Put a version in the path or header, so old callers keep working |
| Idempotency | Let a repeated request have the same effect as one (idempotency keys) so retries do not charge twice |
| Pagination | Return big lists in pages with a cursor |
| Errors | Return a machine-readable code and a human-readable message |
| Auth | API keys or tokens, with the least permission needed ([[auth]], [[secrets]]) |
| Rate limits | Publish them and send `Retry-After` ([[rate-limits]]) |
| Description | OpenAPI document that tools and models can read |

**For model-facing APIs.** Streaming (server-sent events) lets the first words appear immediately ([[streaming]]). Structured output constrains replies to valid JSON ([[structured-output]]). Tool definitions describe your own APIs to a model with names, descriptions and parameter schemas ([[tool-schemas]]).

**Failure modes.** Missing timeouts (a hung call stalls everything); retry storms; secret keys committed to code; silently ignoring a changed field; and trusting the response without validating it ([[data-validation]]).

?? Why give a payment-creating API an idempotency key?
- To make it faster.
- *So a retried request is recognised and does not create a second payment.
- To encrypt the payment.
- To avoid needing a key for authorisation.
>> Retries are normal, so the server must be able to tell repeats from new requests.

## 5
**Models that call APIs.** Schick and colleagues (2023) trained Toolformer to decide for itself when to call simple APIs such as a calculator, a search engine or a calendar, by learning from examples it generated and filtered. Patil and colleagues (2023) fine-tuned Gorilla to write accurate API calls from documentation and measured how often models invent calls that do not exist. Qin and colleagues (2023) built ToolLLM, with a benchmark based on over sixteen thousand real web APIs, to study instruction-following across large collections of tools.

**A common plug.** Anthropic released the Model Context Protocol in November 2024 as an open standard for connecting assistants to tools and data, so each tool need not be integrated one by one for each model. Others have proposed agent-to-agent protocols ([[mcp]], [[a2a]], [[mcp-servers]]).

**Designing for agents.** APIs built for human developers are often poorly suited to agents: they assume a person reads the docs, understands errors and keeps state. Agent-friendly APIs return clear, actionable error messages, have narrow tools with careful descriptions, and are safe to retry ([[tool-schemas]]).

**Security.** An agent that can call many APIs is a powerful target: untrusted text may steer it into harmful calls ([[prompt-injection]], [[tool-permissions]]).

Open: how to describe an API so a model uses it correctly the first time, how to authorise an agent for narrow, time-limited actions, and how to keep large tool collections discoverable without flooding the model's context.

?? What problem did Patil and colleagues (2023) study with Gorilla?
- Making APIs cheaper.
- *Models writing API calls from documentation, including inventing calls that do not exist.
- Encrypting API traffic.
- Replacing JSON.
>> Hallucinated API calls are a practical failure of models that write code against services.

@@ databases
say: A database stores records so many users can find, change and combine them quickly and safely at the same time.
mixup: A database is not just a big file or a spreadsheet. The difference is guarantees: it finds one record among millions without reading them all, and it keeps the data correct when many users write at once or when the power fails half-way.
real: In 1970 Edgar Codd, a researcher at IBM, published "A Relational Model of Data for Large Shared Data Banks". He proposed storing data as simple tables and letting people ask for what they want without saying how to find it. IBM's System R project then built the idea, and the query language SQL grew from it. Relational databases remain the most used kind of database more than fifty years on.

## 1
Think of a school office with thousands of student cards in filing cabinets. If the cards are tossed in boxes, finding one student means checking every card. If they are filed by surname, with an index of drawers, you walk straight to the right place.

Now add that fifty teachers want to update cards at the same time, and that a card must never be half-changed if the lights go out. You need strict rules: one person at a time on each card, and a note of every change made before it is done.

A **database** is a store of records with those two gifts: finding things fast through indexes, and keeping everything correct and safe while many people read and write. Almost every app you use, including every AI product, has one behind it.

?? What are the two main things a database gives you beyond a plain pile of files?
- Colour and sound.
- *Fast lookup through indexes, and safety when many people change data at once.
- Bigger files and smaller files.
- Free storage.
>> Indexes avoid reading everything, and transactions keep changes correct under concurrency and failure.

## 2
A **database** stores records so that many users can find, change and combine them quickly and safely. Its records still end up in files on disk ([[files]]), but organised so that the system can jump to what it needs.

**Relational databases** store data in tables of rows and columns, linked by shared keys, and are queried with **SQL** ([[sql]]). Others store documents, key-value pairs, graphs or vectors ([[nosql]], [[graph-db]], [[vector-db]]).

Core ideas:

- **Schema**: the agreed shape of the data.
- **Index**: a side structure, like a book's index, that finds rows without scanning all of them ([[indexing]]).
- **Transaction**: a group of changes that succeed together or not at all ([[transactions]]).
- **ACID**: Atomicity (all or nothing), Consistency (rules always hold), Isolation (users do not trip over one another), Durability (once confirmed, it survives a crash).

**Where you meet it.** User accounts, chat histories, payments, logs, AI product usage and the metadata of training data. Retrieval-augmented systems fetch from databases ([[rag]]). Pipelines move data into them ([[etl]]).

**What it is not.** It is not the same as a data lake of loose files or a spreadsheet: a spreadsheet has no guarantees under concurrent writes.

**How to think about it.** A database makes a promise: "ask me for what you want, and I will work out how to get it, correctly". You describe the *what*; the engine chooses the *how*. It rests on [[files]], and leads to [[state-store|durable state]] for agents, [[knowledge-graphs]], [[metadata]] filters and [[retention|retention rules]].

?? What does "atomic" mean in a database transaction?
- Very small.
- *All its changes happen together or none of them do.
- It runs on one processor.
- It is read-only.
>> A transfer must not take money from one account and fail to add it to another.

## 3
**A table.**

| id | name | team | salary |
|---|---|---|---|
| 1 | Asha | data | 70 |
| 2 | Ben | data | 60 |
| 3 | Chen | infra | 80 |

```sql
SELECT team, AVG(salary) FROM staff GROUP BY team;
```

returns data 65 and infra 80. You said what you want; the engine decided how to compute it.

**Why indexes matter.** A table has 1,000,000 rows. Without an index, finding `id = 777777` means checking rows one by one: up to a million steps. With a sorted index you can halve the search each time: $\log_2 1{,}000{,}000 \approx 20$ steps. Real databases use **B-trees**, wide trees where each node holds around a hundred keys, so three levels already reach $100^3 = 1{,}000{,}000$ rows, and only three disk reads are needed.

**A transaction.** Move 100 from account A (balance 500) to account B (balance 200).

1. Subtract 100 from A.
2. Add 100 to B.

If the machine fails after step 1 and before step 2, 100 vanishes. Wrapped in one transaction, the database undoes step 1 on restart (using its **write-ahead log**, a record of intended changes written first). Either both happen, giving 400 and 300, or neither does.

**Joining tables.** Orders have a `customer_id`; customers have names. A **join** links them without storing each name over and over.

?? Why does a B-tree make a lookup among a million rows take only about three disk reads?
- Because the table is small.
- *Each node holds about a hundred keys, so each step narrows the search by a factor of a hundred.
- Because it reads all rows in parallel.
- Because it deletes old rows first.
>> $100^3 = 1{,}000{,}000$, so three levels reach any row.

## 4
```python
import sqlite3
db = sqlite3.connect("app.db")
db.execute("CREATE TABLE IF NOT EXISTS msgs (id INTEGER PRIMARY KEY, user TEXT, body TEXT, ts REAL)")
db.execute("CREATE INDEX IF NOT EXISTS idx_user_ts ON msgs(user, ts)")

with db:                                           # transaction: commits or rolls back as one
    db.execute("INSERT INTO msgs(user, body, ts) VALUES (?, ?, ?)", ("asha", "hello", 1.0))

rows = db.execute("SELECT body FROM msgs WHERE user = ? ORDER BY ts DESC LIMIT 20", ("asha",)).fetchall()
print(db.execute("EXPLAIN QUERY PLAN SELECT body FROM msgs WHERE user = 'asha'").fetchall())
```

Always use `?` placeholders, never string formatting, to avoid SQL injection ([[web-security]]).

**Choosing a type.**

| Need | Typical choice |
|---|---|
| Transactions, joins, structured data | PostgreSQL, MySQL, SQLite |
| Flexible documents, huge scale | MongoDB, DynamoDB, Cassandra |
| Cache, sessions | Redis |
| Analytics over huge tables | A column store or warehouse such as BigQuery or Snowflake ([[warehouse]]) |
| Search by meaning | pgvector (inside PostgreSQL) or a vector database ([[vector-db]]) |
| Relationships | A graph database ([[graph-db]]) |

**Practical habits.**

- Run `EXPLAIN` on slow queries to see whether an index is used.
- Index the columns you filter and sort on, but not all of them: every index slows writes.
- Avoid the "N+1" pattern, where code runs one query per row instead of one join.
- Back up, and test restoring ([[disaster-recovery]]). Plan schema changes ([[schema-migrations]]).
- Use **replication** for failover and read scaling ([[replication]], [[sharding]]).

**Failure modes.** Missing indexes; long transactions that block others; lost updates under weak isolation; connection pool exhaustion; and storing secrets or personal data without controls ([[personal-data]]).

?? Why use `?` placeholders in SQL instead of building the query by joining strings?
- It makes the database smaller.
- *User input is kept separate from the command, which prevents SQL injection.
- It makes the query run in parallel.
- Placeholders are required by every index.
>> Parameters are treated as data, never as part of the SQL text.

## 5
**Where it began.** Codd's 1970 relational model separated *what* data you want from *how* it is stored, which made it possible to change storage without rewriting programs.

**Learning inside databases.** Kraska and colleagues (2018) proposed "learned indexes": treat an index as a model that predicts where a key sits, and showed that small models can sometimes replace B-trees with less memory. The idea opened a line of work on learned database components, though classic structures stay hard to beat in general.

**Asking in plain language.** Text-to-SQL systems translate questions into queries. Benchmarks such as Spider (Yu and colleagues, 2018) tested whether models generalise to unseen databases, and BIRD (Li and colleagues, 2023) moved to larger, messier ones, where models still trail people. Errors are dangerous because a wrong query looks plausible: verify with read-only access and checks.

**Retrieval.** Retrieval-augmented generation (Lewis and colleagues, 2020) joins a language model to an external store it can search, and brought vector search into mainstream databases ([[rag]], [[vector-search]], [[hybrid-search]]).

**Agent memory.** Agents need to store what they did and learned, which often goes into ordinary databases with a few new access patterns ([[memory]], [[state-store]]).

Open: how to give natural-language access to company data that is correct, secure and respects permissions; how to combine exact queries with searching by meaning; and how to keep a model's stored memories consistent as facts change.

?? What did Kraska and colleagues (2018) propose with learned indexes?
- Deleting indexes entirely.
- *Treating an index as a model that predicts where a key is stored.
- Encrypting every record.
- Replacing SQL with English.
>> A model learns the distribution of keys and predicts positions, which can use less memory than a tree.

@@ linux
say: Most servers that run AI use Linux, driven by typed commands rather than windows and clicks.
mixup: Linux is not a complete computer system on its own: strictly, it is the kernel at the centre. What people call "Linux" is the kernel plus tools and software bundled as a distribution such as Ubuntu or Debian. And the command line is not old-fashioned: it is the fastest, most automatable way to control a machine.
real: In August 1991 Linus Torvalds, then a student in Helsinki, announced on a Usenet group that he was making a free operating system "just a hobby". Today Linux runs Android phones and almost all cloud servers. Since November 2017, every one of the 500 fastest supercomputers on the TOP500 list has run Linux, and nearly every large AI training cluster does too.

## 1
A cash machine has a screen with big buttons. A cashier with years of practice can do far more at their own terminal by typing short codes, and can even write down a list of codes to run the same job every night without touching it.

Windows and clicks are friendly for a person sitting at one computer. But a data centre has thousands of machines with no screens. To manage them, you type short written instructions, called **commands**, and a program called a shell carries them out. A list of commands can be saved as a script and run on a hundred machines at once.

**Linux** is the free operating system most of those machines run. Learning a handful of commands lets you move around files, see what is running, start or stop a job, and read what went wrong.

?? Why do servers rely on typed commands rather than windows and buttons?
- They have no keyboards.
- *Typed commands can be saved, repeated and run on many machines automatically.
- Buttons are slower to draw.
- Commands cannot be edited.
>> Text instructions can be scripted and scaled, which a mouse click cannot.

## 2
**Linux** is a free, open-source operating system kernel, first released by Linus Torvalds in 1991, and the name commonly given to the whole system built around it. A **distribution** (Ubuntu, Debian, Red Hat and others) adds the tools and installer. As an [[os-processes|operating system]], it runs programs as processes, manages memory and files and talks to hardware.

You usually control it through a **shell**, such as bash, typing commands. Some you will meet constantly:

| Command | What it does |
|---|---|
| `ls`, `cd`, `pwd` | List, change and show the current folder |
| `cat`, `head`, `tail` | Show a file or part of it |
| `grep` | Find lines that match |
| `cp`, `mv`, `rm` | Copy, move, delete |
| `ps`, `top` | See running processes |
| `ssh` | Log in to another machine |
| `chmod` | Change who may read, write or run a file |

Programs can be chained with **pipes** (`|`), where one's output becomes the next one's input. Everything is a file, even devices, and everything has an owner and **permissions**.

**Where you meet it.** Nearly every AI server and GPU cluster, every container ([[docker]]) and almost every cloud machine ([[cloud]]).

**What it is not.** It is not a programming language, and it is not one single product: many distributions share one kernel.

**How to think about it.** Linux is a toolbox of small tools that each do one thing and combine through pipes. If you can say what you want in a few lines of text, you can repeat it, share it and automate it. It builds on processes and files, and it is also the environment that AI agents increasingly use to do real work, by typing commands ([[coding-agents]], [[computer-use]]).

?? What does the pipe symbol `|` do in a command line?
- It deletes the first command.
- *It sends the output of one command in as the input of the next.
- It runs the command twice.
- It lists hidden files.
>> Pipes let small tools be chained into longer jobs.

## 3
**Finding errors in a log.** A file `server.log` has thousands of lines. Count the ones containing "ERROR":

```
grep ERROR server.log | wc -l
```

`grep` keeps lines with ERROR; `wc -l` counts lines. If the log has 10,000 lines and 37 contain ERROR, the answer is 37. To see the five most frequent error messages:

```
grep ERROR server.log | sort | uniq -c | sort -rn | head -5
```

Each tool does one small job, and the pipeline does the whole thing.

**Permissions.** `ls -l` shows something like `-rwxr-xr-x`. After the first character, three groups of three letters: owner, group, everyone else. `r` read, `w` write, `x` run. `chmod 755 run.sh` sets the numbers 7 (rwx), 5 (r-x), 5 (r-x): the owner may do everything, others may read and run. Each digit is a sum: read is 4, write is 2, run is 1, so $4+2+1 = 7$ and $4+0+1 = 5$.

**Where things live.** `/home` holds users' files, `/etc` configuration, `/var/log` logs, `/tmp` temporary files, `/usr/bin` programs.

**A first look at an AI box.** `nvidia-smi` shows each GPU, its memory use and the processes using it. `df -h` shows disk space, `free -h` shows memory, and `top` shows what is busy.

?? What permissions does `chmod 755` give?
- Nobody can do anything.
- *The owner can read, write and run; everyone else can read and run.
- Everyone can write.
- Only the group can run.
>> 7 means read plus write plus run (4+2+1); 5 means read plus run (4+1).

## 4
```bash
ssh user@gpu-box                       # log in to a remote machine
tmux new -s train                      # session that survives disconnects
export HF_HOME=/data/hf_cache          # environment variable for libraries
nohup python train.py --lr 3e-4 > train.log 2>&1 &    # run in background, log output
tail -f train.log                      # follow the log
nvidia-smi --query-gpu=utilization.gpu,memory.used --format=csv -l 5
```

**Things practitioners use daily.**

- **Package managers**: `apt`, `pip`, `conda` to install software, and **virtual environments** to keep projects from clashing ([[packages]]).
- **systemd** and `journalctl`: start services at boot and read their logs.
- **Environment variables**: configuration and secrets passed to programs ([[secrets]]).
- **Redirection**: `>` writes output to a file; `2>&1` sends errors to the same place.
- **Shell scripts**: put commands in a file; add `set -euo pipefail` so the script stops on errors.
- **Resource checks**: `htop`, `iostat`, `ulimit -a`, `dmesg` (the kernel's messages, where out-of-memory kills show up).

**Debugging path.** When a job dies silently: check its exit code (`echo $?`), read the log, look for "Killed" in `dmesg` (the OS ended it for using too much memory), check `df -h` for a full disk, and `nvidia-smi` for a stuck GPU.

**Why Linux for AI.** GPU drivers and CUDA are best supported, containers and Kubernetes assume it ([[kubernetes]], [[cuda]]), it is free and scriptable, and nearly all open-source tools target it first.

**Failure modes.** Running as root and deleting the wrong thing (`rm -rf` has no bin); permission errors; scripts that depend on one user's environment; and secrets left in command history.

?? A training job vanishes with only the word "Killed" in its log. What is a likely cause?
- The GPU is too fast.
- *The kernel's out-of-memory killer ended it for using too much memory.
- Linux does not allow background jobs.
- The log file is too small.
>> When memory runs out, Linux ends a large process, and `dmesg` records it.

## 5
**Agents at the command line.** A shell is a general interface: files, programs, networks and tools are all reachable by text. Yang and colleagues (2024) introduced SWE-agent and argued that an interface designed for models, with simple commands and clear feedback, makes language-model agents much better at fixing software problems than a raw terminal. Jimenez and colleagues (2024) built SWE-bench from real GitHub issues in popular Python projects, over two thousand of them, to test that ability. Xie and colleagues (2024) built OSWorld, a benchmark of computer tasks in real operating-system environments, and reported a large gap between people and the best models of the time.

**Command-line agents in products.** Coding assistants that run in a terminal (Claude Code is one) read files, run tests and edit code through ordinary commands, which is a reason the Linux toolbox matters to AI work ([[coding-agents]], [[ai-coding]]).

**Safety.** A shell can do almost anything the account can do. Agents need containers or sandboxes, limited permissions, and logs of every command ([[sandbox]], [[tool-permissions]], [[audit-logs]]).

**Reproducibility.** The same script on a different distribution or library version can behave differently. Containers and lock files help ([[docker]], [[reproducible]]).

Open: how to design operating-system interfaces for agents rather than people, how to let agents act with enough authority to be useful without being able to cause damage, and how to evaluate long, multi-step work reliably.

?? What did Yang and colleagues (2024) argue with SWE-agent?
- That agents should never use a shell.
- *That an interface designed for models, with simple commands and clear feedback, helps agents work much better than a raw terminal.
- That Linux cannot run Python.
- That benchmarks are unnecessary.
>> How the tools are presented to the model changes how well it can use them.

@@ auth
say: Authentication proves who someone is, and authorisation decides what they may do; any system holding something valuable needs both.
mixup: Logging in does not mean you may do anything. Authentication (who are you?) and authorisation (what may you do?) are separate checks. A 401 error means "I do not know who you are", a 403 means "I know you, and the answer is no".
real: In 2012 attackers stole data from LinkedIn and about 6.5 million password hashes were posted online. The passwords had been stored with the SHA-1 hash and without a per-user salt, so many were cracked quickly. In 2016 a much larger set of about 117 million email and password pairs from the same breach surfaced. The case is a standard lesson in why passwords must be stored with slow, salted hashing.

## 1
At a concert you show your ticket at the gate. A guard checks that it is real and lets you in: that is proving who you are, or at least that you have the right to be there. Later you try to walk backstage. Your ticket is real, but it does not say "backstage", so the guard says no.

Computers do the same two checks. First, **authentication**: are you who you claim to be? A password, a fingerprint, or a code sent to your phone are ways to prove it. Second, **authorisation**: given who you are, what are you allowed to do? Read this file, but not delete it. View the balance, but not move the money.

AI services need both. Your API key proves it is your account, and the plan or permissions decide which models you can call and how fast.

?? You show a real ticket, but are refused entry backstage. Which check failed?
- Authentication: the guard doubts the ticket is real.
- *Authorisation: you are known, but not allowed there.
- Neither.
- Both.
>> The ticket proved who you are; the rules decide what that allows.

## 2
**Authentication** (sometimes "authn") checks identity. **Authorisation** ("authz") decides permissions for an identity. A system needs both.

Ways to authenticate, often combined:

- **Something you know**: a password.
- **Something you have**: a phone, a hardware key, an API key.
- **Something you are**: a fingerprint or face.

Once authenticated, systems usually issue a **token**: a short-lived pass that says who you are and what you may do, so you do not send your password with every request ([[http-json]]). **OAuth** is the common way to let one service act for you in another with limited rights, such as "this app may read my calendar but not delete events". **Roles** and **scopes** describe the rights.

Passwords must never be stored as they are. They are stored as the result of a one-way function, a **hash**, with a random **salt** ([[crypto]]).

**Where you meet it.** Signing in with Google or Apple, API keys for AI services, company single sign-on, and every "Allow this app to access…" screen.

**What it is not.** Encryption hides data in transit or at rest; authentication proves who is asking. They work together but are different jobs.

**How to think about it.** Always ask two questions: *Who is this?* and *What may they do?* Then apply the **least privilege** rule: give only the access needed for the task and no more. It rests on [[networks]] (any caller could be anyone) and [[crypto]] (hashes and signatures prove things without revealing secrets), and leads to [[secrets]], [[audit-logs]], [[web-security]] and giving agents their own limited identities ([[agent-identity]]).

?? What does a 403 error usually mean?
- The server could not be found.
- *The server knows who you are, but you are not allowed to do this.
- You must log in because it does not know who you are.
- The server is down.
>> 401 is about identity; 403 is about permission.

## 3
**Storing a password safely.** Suppose the password is "abc". A hash function turns it into a fixed-size scramble. The SHA-256 hash of "abc" begins `ba7816bf 8f01cfea…`. It cannot be reversed, but there are two weaknesses:

- Everyone who picks "abc" gets the same hash, so an attacker precomputes a table of common passwords and matches hashes at once.
- Fast hashes let an attacker try billions of guesses per second on a GPU.

The fix: add a random **salt** per user before hashing, so identical passwords hash differently, and use a deliberately slow function (bcrypt, scrypt or Argon2) to make each guess expensive.

**Logging in.**

1. You send your username and password over a secure connection.
2. The server looks up your salt, hashes what you sent and compares it with the stored hash.
3. If they match, it issues a token valid for, say, 15 minutes.
4. Each later request carries the token. The server checks its signature and expiry, then checks your **scopes**.

**A scope check.** The token says `scope: read:files`. You call `DELETE /files/7`. The server needs `write:files`. Result: 403.

**Counting the damage.** If 6.5 million unsalted fast hashes leak and 30% of passwords are common, an attacker can reverse a large share in hours, with no per-user work.

?? Why add a random salt to each password before hashing?
- To make the password longer to type.
- *So identical passwords hash differently and precomputed tables do not work.
- To encrypt the password.
- To let the server recover the original.
>> A unique salt forces an attacker to attack each hash separately.

## 4
```python
import argon2, jwt, time        # pip install argon2-cffi pyjwt
ph = argon2.PasswordHasher()
stored = ph.hash("correct horse battery")         # salt is generated and stored inside
ph.verify(stored, "correct horse battery")         # raises on mismatch

SECRET = b"load-from-a-secret-store-not-from-code"
token = jwt.encode({"sub": "asha", "scope": "read:files",
                    "exp": int(time.time()) + 900}, SECRET, algorithm="HS256")
claims = jwt.decode(token, SECRET, algorithms=["HS256"])   # checks signature and expiry
assert "write:files" not in claims["scope"].split()        # authorisation decision
```

**Choices.**

| Need | Typical tool |
|---|---|
| Sign in with another account | OAuth 2.0 and OpenID Connect |
| Service-to-service calls | API keys, short-lived tokens, mutual TLS, workload identity |
| Strong login | Multi-factor authentication, passkeys (WebAuthn) |
| Fine-grained permissions | Role-based or attribute-based access control ([[access-control]]) |
| Keeping keys safe | A secrets manager, never source code ([[secrets]]) |

**Practical rules.**

- Prefer short-lived tokens that expire, with a way to refresh.
- Give every service and agent its own identity so actions can be traced ([[audit-logs]]).
- Apply least privilege: a document summariser does not need permission to send email.
- Rotate keys, and revoke them the moment one leaks.
- Log every authorisation decision.

**Failure modes.** API keys committed to a public repository (bots find them within minutes); tokens that never expire; checking identity but forgetting to check *this user may access this record* (the classic "insecure direct object reference"); trusting data in an unsigned token; and permissions broader than the job needs ([[web-security]]).

?? Why should access tokens usually be short-lived?
- Short tokens are easier to read.
- *If one is stolen, the damage window is small.
- Long tokens are not allowed in HTTP.
- Servers cannot store long tokens.
>> Expiry limits how long a stolen token is useful.

## 5
**Delegation done right.** OAuth 2.0 (RFC 6749, 2012) standardised how a user grants a limited, revocable permission to another application without sharing a password. It is now the way AI assistants are connected to email, calendars and files. The Model Context Protocol uses OAuth-style flows for the same reason ([[mcp]], [[connectors]]).

**The confused deputy again.** An agent holds the user's permissions and also reads untrusted text. Greshake and colleagues (2023) showed that instructions hidden in web pages, emails or documents can steer an assistant that has tools, an attack they called indirect prompt injection ([[prompt-injection]]). Debenedetti and colleagues (2024) built AgentDojo, a benchmark of tasks and attacks, to measure how often agents are hijacked and how well defences work.

**Identities for agents.** People log in once and act for hours; agents may run thousands of short tasks, spawn sub-agents and act for many users at once. Open questions include how to give each agent its own verifiable identity, how to delegate narrow, time-limited authority down a chain, and how to prove afterwards who authorised what ([[agent-identity]], [[tool-permissions]], [[lethal-trifecta]]).

**Authorisation in the model's prompt is not authorisation.** Telling a model "do not reveal salaries" is a request, not a control. Real access checks belong in the systems it calls, with the user's identity passed through.

Open: how to build permission systems that scale to autonomous agents, how to approve actions without overwhelming people with prompts, and how to make prompt-injection harmless by design rather than by filtering.

?? What did Greshake and colleagues (2023) demonstrate?
- Passwords cannot be hashed.
- *Hidden instructions in content an assistant reads can steer it into misusing its tools.
- OAuth cannot be implemented.
- Models always refuse harmful requests.
>> Untrusted text can act as commands when an agent with real permissions reads it.

@@ vector-spaces
say: A vector space is every point you can reach by stretching and adding a set of vectors; the fewest vectors that reach them all form a basis.
mixup: A basis is not "the" axes. The same space can be described with many different sets of axes, and the numbers you write down change with the choice while the thing itself does not. The coordinates are a description, not the vector.
real: In 2013 Tomas Mikolov and colleagues showed that word vectors learned from text from simple word-prediction tasks capture relations as directions. The vector from "man" to "woman" is close to the one from "king" to "queen", so king minus man plus woman lands near queen. The example made the idea of meaning-as-geometry famous, and it works because word vectors live in a vector space where such arithmetic makes sense.

## 1
Suppose you can only move on a treasure map in two ways: a step east, and a step north. With those two moves, repeated, stretched and combined, you can reach any spot on the map. East twice and north three times gets you to (2, 3).

Those two moves are your **basis**: the simplest set of moves that reaches everywhere. The whole reachable map is your **space**.

Now imagine a friend who uses different moves: a step north-east and a step north-west. They also reach every spot, just with different recipes. To reach your (2, 3) they say "two and a half north-east and half a north-west". Same place, different directions of travel, different numbers.

If you were given a third move "two steps east", it would add nothing, because you can already do it with your first move. Useful bases contain no such wasted moves.

?? A friend adds a move "two steps east" to your east and north moves. What does it add to the places you can reach?
- Lots of new places.
- *Nothing: you could already reach those places with east and north.
- It removes some places.
- It doubles the map.
>> A move that can be made from the others adds no new reach.

## 2
A **vector space** is a collection of vectors you can add together and scale by numbers, always staying inside the collection. The plane, ordinary 3-D space, and lists of 768 numbers are all vector spaces.

A **span** is everything you can reach by scaling and adding some chosen vectors ([[vector]]). Vectors are **independent** if none of them can be made from the others. A **basis** is an independent set whose span is the whole space. The number of vectors in a basis is the space's **dimension**, and every basis of a space has the same count.

Given a basis, any vector has unique **coordinates**: the amounts of each basis vector needed to build it. Change the basis and the coordinates change, but the vector stays put.

**Where you meet it.** A word's [[embedding]] is a point in a vector space of, say, 768 or 4,096 dimensions. The "activations" inside a network are vectors in such spaces. A subspace such as "all vectors that point towards gender" is an object researchers look for.

**What it is not.** It is not just "a list of numbers". The list is a coordinate description; the space is the structure of adding and scaling.

**How to think about it.** A [[matrix]] acts on a space, and a change of basis is a matrix too: it rewrites the same vectors in new directions. Choosing a good basis is half of linear algebra: [[eigen|eigenvectors]] give directions where a matrix is simple, the [[svd|SVD]] gives the best directions to describe data, and [[norms]] and [[orthogonality]] say how to measure within the space. Ideas like [[determinant|rank]] tell you whether the vectors you have reach everything. In AI the big question becomes: which directions inside a model's space mean something? ([[superposition]], [[interpretability]]).

?? What is the dimension of a space?
- The length of the longest vector.
- *The number of vectors in any basis of it.
- The largest number in a vector.
- The number of vectors you can write down.
>> Every basis of a space has the same number of independent vectors, and that number is the dimension.

## 3
**Coordinates in two bases.** Standard basis: $e_1 = (1, 0)$ and $e_2 = (0, 1)$. The vector $v = (3, 2)$ is $3e_1 + 2e_2$, coordinates $(3, 2)$.

New basis: $b_1 = (1, 1)$ and $b_2 = (1, -1)$. Find $a, b$ with $a\,b_1 + b\,b_2 = (3, 2)$:

$$a + b = 3, \qquad a - b = 2 \;\Rightarrow\; a = 2.5,\; b = 0.5.$$

Check: $2.5(1,1) + 0.5(1,-1) = (3, 2)$. ✓. In the new basis the same vector has coordinates $(2.5, 0.5)$.

**A matrix does the conversion.** Put the new basis vectors in as columns: $B = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Then $B \cdot (2.5, 0.5)^{\top} = (3, 2)^{\top}$: new coordinates go in, standard coordinates come out.

**Dependent vectors.** $u = (1, 2)$ and $w = (2, 4)$: $w = 2u$. Their span is only a line (dimension 1), not the plane. To span the plane you need two vectors that point different ways. In 3-D, two independent vectors span a flat sheet (a plane), and three independent vectors fill the space.

**A high-dimensional fact.** Pick two random directions in $d$ dimensions. Their cosine is typically about $\pm 1/\sqrt{d}$ in size. For $d = 768$ that is about 0.036: almost at right angles. Random directions are nearly independent in high dimensions, which matters for the frontier below.

?? A vector has coordinates (3, 2) in the standard basis. In the basis $(1,1)$ and $(1,-1)$, what are its coordinates?
- (3, 2)
- (5, 1)
- *(2.5, 0.5)
- (1, 2)
>> $2.5(1,1) + 0.5(1,-1) = (3,2)$.

## 4
```python
import numpy as np

B = np.array([(1, 1), (1, -1)], dtype=float)      # columns are the new basis vectors
v = np.array([3.0, 2.0])
coords = np.linalg.solve(B, v)                    # [2.5, 0.5]
print(coords, B @ coords)

E = np.random.randn(1000, 768)                    # 1000 pretend embeddings
print(np.linalg.matrix_rank(E))                   # 768: the vectors span the whole space
```

**In practice.**

- **Rank** tells how many directions your data really uses. Real embeddings often occupy a much smaller region than their nominal dimension: a few hundred directions explain most of the variation ([[pca]], [[dim-reduction]]).
- **Orthonormal bases** (perpendicular, unit length) make coordinates simple: the coordinate is just a dot product ([[orthogonality]]).
- **Solving for coordinates** with `np.linalg.solve` or `lstsq`, never by inverting a matrix explicitly.
- **Embedding spaces are not neutral**: different training runs give differently rotated spaces, so vectors from one model cannot be compared with another's without alignment (an orthogonal rotation fitted on shared anchors is the usual fix).

**Numbers to know.** Embedding sizes: 384 to 1,536 for common text-embedding models, 4,096 or more for hidden states of large language models. Storage: 1,024 floats × 4 bytes is 4 KB per vector.

**Failure modes.** Assuming a coordinate axis in a network's hidden space means something (usually it does not, only directions combining many coordinates do); comparing vectors from different models; and treating nearly dependent vectors as independent, which makes solving unstable (a large condition number).

?? Why can't you compare embeddings from two different models directly?
- Embeddings are always secret.
- *Each model has its own coordinate system, so the same meaning can sit in different places and directions.
- They have different file formats.
- Embeddings are not vectors.
>> The basis a model learns is arbitrary, so numbers only mean something within one model's space.

## 5
**Meaning as geometry.** Mikolov and colleagues (2013) reported that offsets between word vectors encode relations. Later work showed the effect is real but noisier than the famous example suggests.

**Directions as features.** Park, Choe and Veitch (2023) formalised the "linear representation hypothesis": that concepts such as gender or truthfulness are directions in a model's space, and studied how to define them so that probing and steering are consistent.

**More ideas than dimensions.** If concepts were required to be perpendicular, a space of $d$ dimensions could hold only $d$ of them. Elhage and colleagues (2022) studied toy models in which networks store many more features than dimensions by letting them overlap slightly, which works when features are sparse. They called this superposition ([[superposition]]). This is possible because many directions can be nearly perpendicular in high dimensions, a fact related to the Johnson-Lindenstrauss lemma of 1984.

**Finding the directions.** Bricken and colleagues (2023) trained sparse autoencoders on a small language model's activations and found many directions that matched human-readable features; Templeton and colleagues (2024) scaled this to a large production model ([[sparse-autoencoders]], [[interpretability]]).

**Steering.** Adding or removing a direction from the hidden state can change a model's behaviour ([[steering]]).

Open: whether the linear picture is complete, how to find the right basis rather than just a useful one, and whether features are directions at all, or something more curved.

?? What did Elhage and colleagues (2022) study with "superposition"?
- Splitting a space into two halves.
- *How networks can store more features than dimensions by letting feature directions overlap slightly.
- A faster way to multiply matrices.
- Quantum computing.
>> Nearly perpendicular directions are plentiful in high dimensions, so sparse features can share space.

@@ norms
say: A norm measures the size of a vector and an inner product measures the angle between two: the geometry behind every similarity score and every penalty on weights.
mixup: There is more than one way to measure size. "Length" can mean straight-line distance (L2), the sum of absolute values (L1) or the biggest single entry (the max norm), and these give different answers and different behaviour when you use them as penalties.
real: Hoerl and Kennard (1970) introduced ridge regression, which adds a penalty on the squared L2 norm of the coefficients to stop a fitted model from using wild, unstable values. Tibshirani (1996) introduced the lasso, which uses the L1 norm instead and drives many coefficients to exactly zero. The two penalties still sit inside modern training: weight decay is the ridge idea, and sparsity penalties are the lasso idea.

## 1
How far is it from your house to the shop? A bird flies straight: that is one answer. A taxi must follow the street grid, two blocks east and three north: another answer. And a rule such as "the furthest I walk in any one direction" gives a third.

All three are ways to measure a **size** from a pair of numbers (2, 3). They disagree, because they answer different questions. The bird says about 3.6 blocks; the taxi says 5 blocks; the "furthest direction" says 3.

A **norm** is a rule for measuring the size of a list of numbers. Which one you pick depends on what you care about: the shortest path, the total effort, or the worst single step.

Then there is a different question: how much do two arrows point the same way? Two arrows from the same spot can point nearly together or at right angles. A tool called the **inner product** measures that.

?? For a trip of 2 blocks east and 3 blocks north, what is the taxi (grid) distance?
- About 3.6 blocks.
- 3 blocks.
- *5 blocks.
- 6 blocks.
>> You must walk 2 + 3 blocks along the streets.

## 2
A **norm** $\|v\|$ gives a vector a non-negative size, zero only for the zero vector, that scales properly ($\|2v\| = 2\|v\|$) and obeys the triangle inequality (a detour is never shorter). Common ones:

| Norm | Formula | Picture |
|---|---|---|
| L2 (Euclidean) | $\sqrt{\sum v_i^2}$ | Straight-line length |
| L1 | $\sum |v_i|$ | Taxi distance |
| L∞ (max) | $\max |v_i|$ | The biggest single entry |

The **inner product** (dot product) of two vectors is $a \cdot b = \sum a_i b_i$. It links length and angle:

$$a \cdot b = \|a\|\,\|b\|\cos\theta.$$

It is positive when the vectors lean the same way, zero at right angles and negative when they oppose. Dividing by both lengths gives the cosine similarity ([[similarity]]).

**Where you meet it.** Normalising [[embedding|embeddings]] to length 1; penalising large weights ([[regularisation]], [[l1-l2]], [[weight-decay]]); clipping a gradient's norm so training does not explode ([[grad-clipping]]); measuring errors; and normalisation layers ([[normalisation]]).

**What it is not.** A norm is not a distance between two points on its own, though $\|a - b\|$ is the distance between them.

**How to think about it.** Norms and inner products turn a [[vector]] space into a place with geometry: lengths, angles, distances and perpendicularity ([[orthogonality]]). Once you can measure, you can ask "which point is nearest?" ([[neighbours]]), "which line fits best?" ([[projection]]) and "how big are the weights?" ([[regularisation]]), and a classifier such as the [[svm]] is defined by geometry.

?? What does a dot product of zero between two non-zero vectors tell you?
- They are identical.
- *They are at right angles.
- One of them is negative.
- They have the same length.
>> $a\cdot b = \|a\|\|b\|\cos\theta$, which is zero when $\theta = 90^\circ$.

## 3
Take $v = (3, 4)$.

- L2: $\sqrt{9 + 16} = 5$.
- L1: $3 + 4 = 7$.
- L∞: $\max(3, 4) = 4$.

**Making a unit vector.** Divide by the L2 norm: $(3/5, 4/5) = (0.6, 0.8)$. Its length is $\sqrt{0.36 + 0.64} = 1$.

**An angle.** $a = (1, 2)$, $b = (3, 1)$.

- $a \cdot b = 1\cdot 3 + 2 \cdot 1 = 5$.
- $\|a\| = \sqrt 5 \approx 2.236$, $\|b\| = \sqrt{10} \approx 3.162$.
- $\cos\theta = 5 / (\sqrt 5 \sqrt{10}) = 5 / \sqrt{50} \approx 0.707$, so $\theta = 45^\circ$.

**Norms as penalties.** A model's weights are $w = (3, 4)$ and the penalty strength is $\lambda = 0.01$.

| Penalty | Value | How it nudges weights |
|---|---|---|
| L2: $\lambda \|w\|_2^2$ | $0.01 \times 25 = 0.25$ | Gradient $2\lambda w$: shrinks each weight in proportion to its size |
| L1: $\lambda \|w\|_1$ | $0.01 \times 7 = 0.07$ | Gradient $\lambda\,\text{sign}(w)$: a constant pull, which can push small weights all the way to zero |

That is why L2 gives small, spread-out weights and L1 gives sparse ones.

?? Why can an L1 penalty set weights exactly to zero, while L2 only shrinks them?
- L1 is stronger by definition.
- *L1 pulls with a constant force however small the weight is, while L2's pull fades as the weight approaches zero.
- L2 cannot be computed.
- L1 uses squares.
>> A constant pull can finish the job; a pull proportional to the weight never quite reaches zero.

## 4
```python
import torch
import torch.nn.functional as F

x = torch.randn(8, 768)
x_unit = F.normalize(x, dim=-1)                 # L2 norm 1 per row
sim = x_unit @ x_unit.T                         # cosine similarity matrix

# Gradient clipping: rescale all gradients if their combined L2 norm exceeds 1
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)

# RMSNorm: divide by the root-mean-square of the entries, as used in many LLMs
def rmsnorm(x, g, eps=1e-6):
    return g * x / torch.sqrt((x ** 2).mean(-1, keepdim=True) + eps)
```

**Where each shows up.**

| Use | Norm | Typical value |
|---|---|---|
| Gradient clipping | L2 over all gradients | 1.0 |
| Weight decay | Squared L2 of weights | 0.01 to 0.1 in AdamW |
| Sparse models, feature selection | L1 | tuned by validation |
| Embedding comparison | L2 normalisation then dot product | unit length |
| Matrix size | Frobenius norm (L2 of all entries) | monitored in training |
| Lipschitz control | Spectral norm (largest stretch) | constrained in some GANs |

**Weight decay is not always L2 regularisation.** With plain SGD they are the same. With adaptive optimisers such as Adam they differ, which is why AdamW (Loshchilov and Hutter, 2019) applies the decay separately from the gradient step ([[optimisers]]).

**Monitoring.** Log the global gradient norm and the weight norm during training. A sudden spike warns of instability ([[loss-spikes]]); a norm that keeps growing may mean missing normalisation.

**Failure modes.** Dividing by a norm of zero (add a small epsilon); forgetting to normalise before using a dot product as cosine; and choosing a penalty strength by guess instead of validation.

?? Why does AdamW apply weight decay separately from the gradient update?
- To make training slower.
- *With adaptive optimisers, adding an L2 penalty to the loss is not equivalent to decaying the weights, so they are separated.
- Because decay is the same as clipping.
- Because Adam has no gradients.
>> Decoupling keeps the decay strength independent of the adaptive scaling.

## 5
**Size of weights, not number of weights.** Bartlett (1998) showed that for some networks, how well they generalise depends more on the *size* (norm) of the weights than on how many there are. Neyshabur and colleagues (2017) built on this to argue that norm-based measures can explain why very large networks still generalise. Zhang and colleagues (2017) showed that standard networks can memorise random labels, so any account of generalisation has to explain what makes real training find simpler solutions; norms are a candidate. The picture is still partial.

**Controlling norms inside models.** Layer normalisation (Ba, Kiros and Hinton, 2016) and RMSNorm (Zhang and Sennrich, 2019) rescale activations by their norm; spectral normalisation (Miyato and colleagues, 2018) bounds how much a layer can stretch its input to stabilise adversarial training.

**Geometry of embeddings.** Different tasks use different geometries. Hyperbolic embeddings (Nickel and Kiela, 2017) represent hierarchies compactly by changing how distance is measured, with a space that curves.

**Norms in alignment.** The penalty that keeps a fine-tuned model close to its starting point in RLHF is a divergence rather than a norm, but plays the same role: a price on straying ([[kl-divergence]], [[rlhf]]).

Open: which norm-like quantity best predicts that a network will generalise; how the size of weights interacts with the optimiser; and which geometry best fits language, hierarchies and graphs.

?? What did Bartlett (1998) show about generalisation?
- Only the number of weights matters.
- *For some networks, the size of the weights matters more than how many there are.
- Norms cannot be computed.
- Large networks never generalise.
>> This opened norm-based explanations of why large networks generalise.

@@ projection
say: A projection finds the closest point in a smaller space, like a shadow; least-squares fitting and PCA are both projections.
mixup: A projection throws information away, and you cannot undo it. A shadow tells you the shape's outline but not its depth. Projecting twice is the same as projecting once: once a point is on the floor, dropping it again changes nothing.
real: In 1805 Adrien-Marie Legendre published the method of least squares for fitting a line through noisy measurements. Carl Friedrich Gauss later said he had used it since 1795 and applied it to predict where the asteroid Ceres, lost in the Sun's glare after its discovery in 1801, would reappear. The method finds the point in the space of possible predictions that is closest to the real data: a projection.

## 1
Hold a pencil in sunlight. On the floor, it casts a shadow: a flat, thin copy of the pencil. The shadow is the closest the floor can get to representing the pencil. If the pencil lies flat, the shadow is as long as the pencil; if it points straight up, the shadow is just a dot.

A **projection** is that idea in maths. You have a point, and a smaller world (a line, a floor) where you are only allowed to live. The projection is the point in the small world that is nearest to the original. You find it by dropping a straight, perpendicular line, like the sun shining from directly above.

Two things to notice. You lose something: the height of the pencil is gone. And the "leftover", the line from the shadow back up to the pencil, always meets the floor at a right angle.

?? A pencil points straight up. What is its shadow, with the sun directly overhead?
- A long line.
- *A dot.
- The same pencil.
- A circle.
>> All of its length is in the direction being dropped, so nothing is left on the floor.

## 2
To **project** a vector $b$ onto a line, a plane or any smaller space is to find the point $p$ in that space closest to $b$. Two facts define it.

- $p$ lies in the smaller space.
- The leftover $b - p$ is perpendicular ([[orthogonality|orthogonal]]) to the space.

Projecting onto the line through $a$:

$$p = \frac{a \cdot b}{a \cdot a}\, a.$$

This works for any amount of dimensions, and it is done by multiplying by a **projection matrix** $P$ ([[matrix]]). Projecting twice changes nothing: $P^2 = P$.

**Where you meet it.**

- **Least squares**: fitting a line or a model to data is projecting the data onto the set of things the model can produce ([[regression]], [[closed-form]]).
- **PCA**: project data onto the few directions that keep the most variation ([[pca]]).
- **Compressing embeddings**: project 1,536 numbers down to 256.
- **Plotting**: squash high-dimensional data to 2-D.
- **Removing a feature**: subtract a vector's shadow along an unwanted direction ([[steering]]).

**What it is not.** It is not a random shrinking: a projection is the *best* approximation within the smaller space, in the sense of distance.

**How to think about it.** Whenever a model cannot match the data exactly, the best it can do is the nearest reachable point, and that is a projection. The right angle is the clue: at the best fit, the error has nothing left in common with the model's directions. It needs [[matrix]] and [[orthogonality]], measures closeness with [[norms]], and leads to [[pca]] and [[closed-form|closed-form solutions]].

?? After projecting $b$ onto a line, what is true of the leftover $b - p$?
- It is zero.
- *It is perpendicular to the line.
- It is parallel to the line.
- It is longer than $b$.
>> The closest point is where the dropped line meets the space at a right angle.

## 3
**Onto a line.** Project $b = (3, 4)$ onto the line through $a = (1, 1)$.

- $a \cdot b = 3 + 4 = 7$, $a \cdot a = 2$.
- $p = (7/2)(1, 1) = (3.5, 3.5)$.
- Leftover: $b - p = (-0.5, 0.5)$.
- Check perpendicular: $a \cdot (b-p) = -0.5 + 0.5 = 0$. ✓

**Projection matrix.** $P = \dfrac{a a^{\top}}{a^{\top} a} = \begin{pmatrix} 0.5 & 0.5 \\ 0.5 & 0.5 \end{pmatrix}$. Then $Pb = (3.5, 3.5)$ and $P(Pb) = Pb$.

**Least squares is a projection.** Fit $y = cx$ (a line through the origin) to the points $(1,1), (2,2), (3,2)$. The data $y = (1, 2, 2)$ is projected onto the direction $x = (1, 2, 3)$:

$$c = \frac{x\cdot y}{x \cdot x} = \frac{1 + 4 + 6}{1 + 4 + 9} = \frac{11}{14} \approx 0.786.$$

The fitted values are $0.786 \times (1, 2, 3) = (0.786, 1.571, 2.357)$. The errors are $(0.214, 0.429, -0.357)$. Check they are perpendicular to $x$: $0.214 + 0.857 - 1.071 = 0$ ✓. That right angle is the whole reason the formula works.

**Drop a direction.** To remove the component of $v$ along a unit vector $u$: $v' = v - (v\cdot u)\,u$.

?? Projecting $(3, 4)$ onto the line through $(1, 1)$ gives which point?
- (3, 4)
- (7, 7)
- *(3.5, 3.5)
- (1, 1)
>> The factor is $7/2 = 3.5$, and $3.5 \times (1,1) = (3.5, 3.5)$.

## 4
```python
import numpy as np
X = np.random.randn(200, 5)
w_true = np.array([1., -2., 0., 0.5, 3.])
y = X @ w_true + 0.1 * np.random.randn(200)

w, *_ = np.linalg.lstsq(X, y, rcond=None)     # least squares: project y onto the columns of X
residual = y - X @ w
print(np.abs(X.T @ residual).max())            # about 0: error is perpendicular to every column

# Remove an unwanted direction u from embeddings E (n x d)
u = np.random.randn(768); u /= np.linalg.norm(u)
E = np.random.randn(1000, 768)
E_clean = E - np.outer(E @ u, u)               # subtract each row's shadow on u
```

**Solving.** The normal equations $X^{\top}X w = X^{\top} y$ say "residual perpendicular to columns". In practice use QR or SVD (`lstsq`), which are more accurate than inverting $X^\top X$ ([[svd]]).

**Dimension reduction.** PCA projects onto the top eigenvectors of the covariance; random projections (Johnson-Lindenstrauss) project onto random directions and still roughly preserve distances.

**Projection in transformers.** The queries, keys and values in attention, and the output of each head, are learned linear projections ([[qkv]], [[multi-head]]).

**Concept erasure.** To remove a property (say, gender) from representations, estimate a direction or subspace that carries it, and project it out. Repeating this with a classifier is called iterative nullspace projection; closed-form versions exist (LEACE).

**Failure modes.** Projecting out one direction may leave the information in other directions; projecting before checking scale; and mistaking a 2-D plot of a projection (UMAP, t-SNE, PCA) for the real geometry: distances in the picture are distorted.

?? Why is the plot of data squashed to 2-D by PCA not a full picture?
- The data was never real.
- *Projection discards the other dimensions, so distances in the plot can differ from the real ones.
- Plots cannot have axes.
- PCA adds random noise.
>> A shadow loses depth: the dropped directions are gone.

## 5
**Removing bias by projection.** Bolukbasi and colleagues (2016) found a "gender direction" in word embeddings and proposed projecting it out of words that should be neutral. Later work (Gonen and Goldberg, 2019) showed that much of the bias remains in how words cluster, so removing a direction hides the problem more than it solves it.

**Guaranteed erasure.** Ravfogel and colleagues (2020) removed a property by repeatedly training a linear classifier and projecting out its direction. Belrose and colleagues (2023) derived LEACE, a closed-form projection that provably stops any linear classifier from finding a given concept while changing the representation as little as possible. Whether non-linear readers can still recover the concept is a separate question.

**Behaviour as a direction.** Arditi and colleagues (2024) reported that refusing harmful requests in several chat models is mediated by one direction in the hidden space, and that projecting it out stops the refusals. The finding shows both how simple some behaviours can be and how fragile safety training may be ([[steering]], [[interpretability]]).

**Probing.** Hewitt and Manning (2019) showed that a linear projection of a language model's hidden states can recover the tree structure of sentences, evidence that syntax is laid out in the geometry ([[probing]]).

Open: whether concepts live in subspaces that can be cleanly removed, how to edit models by projection without side effects, and how to verify that something is really gone.

?? What did Arditi and colleagues (2024) report about refusals in chat models?
- Refusals come from a separate refusal-only network.
- *Refusal behaviour was largely mediated by a single direction, and projecting it out stopped the refusals.
- Models never refuse.
- Refusals cannot be measured.
>> One direction in the hidden space carried much of the refusal behaviour.

@@ eigen
say: Eigenvectors are the directions a matrix only stretches and never turns; they reveal what a transformation really does.
mixup: Most vectors get both stretched and turned by a matrix. Eigenvectors are the rare directions that come out pointing the same way, only longer, shorter or flipped. The eigenvalue is how much they are stretched, not the direction itself.
real: In 1998 Larry Page and Sergey Brin, then Stanford students, described PageRank in a technical report written with their professors Rajeev Motwani and Terry Winograd. It scores each web page by how likely a person clicking links at random would be to end up on it, and that score turns out to be an eigenvector of the link matrix of the web. Google was built on it. The same calculation still describes how importance flows through any network.

## 1
Stretch a rubber sheet with a grid drawn on it, by pulling its two ends. Most lines on the grid tilt: a line at 45 degrees becomes steeper or shallower. But two special lines do not tilt: the line along the pull, and the line across it. They only get longer or shorter.

Those untilted directions are the **eigenvectors** of the stretch. The amount each is stretched is its **eigenvalue**: pulled to 3 times as long, squeezed to half, or even flipped.

Why care? Because the messy action of a transformation, which twists everything, becomes simple when viewed along these special lines. You can describe the whole stretch as "3 times along this direction, half along that one".

?? When a rubber sheet is pulled, which lines stay pointing the same way?
- All of them.
- None of them.
- *The special directions along and across the pull.
- Only the diagonal ones.
>> Those directions are only stretched; everything else is also turned.

## 2
For a square [[matrix]] $A$, a non-zero vector $v$ is an **eigenvector** with **eigenvalue** $\lambda$ if

$$A v = \lambda v.$$

Applying $A$ to $v$ just scales it by $\lambda$. If $\lambda > 1$ it stretches, between 0 and 1 it shrinks, and if negative it flips.

To find them: $(A - \lambda I)v = 0$ has a non-zero solution only when $\det(A - \lambda I) = 0$ ([[determinant]]). That equation gives the eigenvalues; each then gives its eigenvectors.

For many important matrices (symmetric ones, such as covariance matrices) the eigenvectors are perpendicular ([[orthogonality]]), so they form a clean set of axes ([[vector-spaces]]). Along them, the matrix is just a list of independent stretches.

**Where you meet it.**

- **PCA**: the directions of greatest variation in data are eigenvectors of its covariance matrix ([[pca]]).
- **PageRank**: importance on the web.
- **Stability**: whether repeated application of a matrix explodes or fades depends on its largest eigenvalue; in training, curvature eigenvalues decide how large a step is safe ([[hessian]], [[learning-rate]]).
- **Markov chains**: the long-run behaviour of a random process ([[markov]]).

**What it is not.** Only square matrices have them, and some matrices have fewer real eigenvectors than dimensions (a pure rotation has none).

**How to think about it.** Eigenvectors are the grain of the wood: the natural directions in which a transformation acts simply. Repeated multiplication, $A^n v$, is dominated by the biggest eigenvalue, which is why eigenvectors explain long-run behaviour. For matrices that are not square, the same idea becomes the [[svd]].

?? If $Av = 3v$, what is $v$ called and what is 3?
- $v$ is the eigenvalue and 3 the eigenvector.
- *$v$ is an eigenvector and 3 is its eigenvalue.
- Both are matrices.
- $v$ is a determinant.
>> $v$ is a direction that only gets scaled, by the factor 3.

## 3
Let $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.

**Find the eigenvalues.** $\det(A - \lambda I) = (2-\lambda)^2 - 1 = 0$, so $2 - \lambda = \pm 1$ and $\lambda = 1$ or $3$.

**Eigenvectors.**

- $\lambda = 3$: try $v = (1, 1)$. $Av = (2+1, 1+2) = (3, 3) = 3v$ ✓.
- $\lambda = 1$: try $v = (1, -1)$. $Av = (2-1, 1-2) = (1, -1) = 1v$ ✓.

They are perpendicular: $(1,1)\cdot(1,-1) = 0$.

**Power iteration** (what the big eigenvector does to a random start). Start with $x = (1, 0)$ and repeatedly apply $A$:

| Step | Vector | Ratio of entries |
|---|---|---|
| 0 | (1, 0) | n/a |
| 1 | (2, 1) | 2.00 |
| 2 | (5, 4) | 1.25 |
| 3 | (14, 13) | 1.08 |
| 4 | (41, 40) | 1.03 |

The direction swings towards $(1, 1)$, the eigenvector with the largest eigenvalue, and each step multiplies the length by about 3.

**A tiny PageRank-style example.** Weather: after a sunny day, tomorrow is sunny with chance 0.9 and rainy 0.1. After a rainy day, sunny 0.5, rainy 0.5. In the long run, fractions $s$ and $r$ stay unchanged: $s = 0.9s + 0.5r$, so $0.1s = 0.5r$, $s = 5r$. With $s + r = 1$: $s = 5/6$, $r = 1/6$. This long-run vector is an eigenvector with eigenvalue 1 of the transition matrix.

?? In power iteration, towards which direction does a random start vector turn?
- The eigenvector with the smallest eigenvalue.
- *The eigenvector with the largest eigenvalue.
- A random direction each time.
- It stays where it began.
>> The biggest stretch grows fastest and eventually dominates.

## 4
```python
import numpy as np
A = np.array([(2., 1.), (1., 2.)])
vals, vecs = np.linalg.eigh(A)         # eigh: for symmetric matrices, sorted ascending
print(vals)                            # [1. 3.]
print(vecs)                            # columns are eigenvectors

# PCA from scratch
X = np.random.randn(500, 10) @ np.random.randn(10, 10)
Xc = X - X.mean(0)
C = Xc.T @ Xc / (len(X) - 1)           # covariance matrix
w, V = np.linalg.eigh(C)
top2 = Xc @ V[:, -2:]                  # project on the two biggest-variance directions
```

**Gradient descent and curvature.** On a quadratic loss, the Hessian's largest eigenvalue $\lambda_{\max}$ (the **sharpness**) limits the learning rate: steps with $\eta > 2/\lambda_{\max}$ diverge. Large networks have a few huge eigenvalues and a bulk near zero ([[hessian]], [[gradient-descent]]).

**Estimating without forming the matrix.** For a network with millions of weights, the Hessian cannot be stored, but you can compute Hessian-vector products with autodiff and run power iteration to get the top eigenvalue (PyHessian does this) ([[autodiff]]).

**Practical points.**

- Use `eigh` for symmetric matrices (faster, real results) and `eig` otherwise.
- For large sparse matrices (graphs), use iterative methods such as Lanczos (`scipy.sparse.linalg.eigsh`) for just the top few.
- Eigenvectors are only defined up to sign and, for repeated eigenvalues, up to rotation.

**Failure modes.** Nearly equal eigenvalues make eigenvectors unstable; non-symmetric matrices can have complex eigenvalues; and covariance estimated from too few samples has misleading small eigenvalues.

?? Why compute Hessian-vector products instead of the full Hessian for a large network?
- Because the Hessian is zero.
- *The full matrix is far too large to store, but products with a vector are cheap with autodiff.
- Because eigenvalues are not needed.
- Because the Hessian is not symmetric.
>> A network with a million weights has a Hessian with a trillion entries.

## 5
**PageRank at the start.** Page, Brin, Motwani and Winograd's 1998 report, and Brin and Page's paper the same year, set out the random-surfer model and the principal-eigenvector computation that ordered the early web.

**The shape of the loss.** Sagun and colleagues (2017) studied the eigenvalues of the Hessian of neural-network losses and found a spectrum with a large bulk near zero and a few outliers. Ghorbani, Krishnan and Xiao (2019) tracked how those outliers relate to training speed, and how normalisation changes the spectrum.

**Edge of stability.** Cohen and colleagues (2021) found that when networks are trained with full-batch gradient descent, the sharpness rises until it reaches about $2/\eta$ and then hovers there, with the loss still falling, contrary to classical theory. Understanding why training works at the boundary of instability, and what it means for choosing learning rates, is an active topic ([[loss-landscape]], [[lr-schedules]]).

**Spectra of weights.** Martin and Mahoney (2021) analysed the eigenvalue distributions of trained weight matrices and proposed that heavy tails in them indicate better-trained layers, a claim still being tested.

**Beyond eigenvectors.** Eigenvectors of attention and similarity matrices underlie spectral methods for clustering, graph networks and for understanding how information moves through a transformer ([[gnn]], [[clustering]]).

Open: what the spectrum of curvature says about generalisation, whether it can guide the design of optimisers, and why trained networks sit so near the edge of stability.

?? What did Cohen and colleagues (2021) observe about full-batch gradient descent?
- Sharpness always shrinks to zero.
- *Sharpness rises to about $2/\eta$ and hovers there while the loss still falls.
- The learning rate is irrelevant.
- Eigenvalues are negative.
>> Training runs at the edge of the classical stability limit rather than inside it.

@@ svd
say: Any matrix is a rotation, a stretch and another rotation, and keeping only the biggest stretches gives the best simple approximation.
mixup: The SVD is not the same as eigenvectors, though it is built from them: it works for any matrix, even a non-square one, and always exists. And "keeping the largest parts" is not a heuristic: it is provably the best possible approximation of that rank.
real: In the Netflix Prize, launched in October 2006, the company offered one million dollars to any team that could improve its movie-rating predictions by 10 per cent. Most leading entries used matrix factorisation, an idea close to the SVD: describe each user and each film by a few hidden numbers, and predict a rating from how they line up. The prize was won in 2009 by a team called BellKor's Pragmatic Chaos, who combined many models.

## 1
Imagine a photograph. Most of what you see could be described with far fewer details than the full grid of pixels: a few large shapes and smooth gradients, then a layer of finer detail, then a sprinkle of fine grain.

Now imagine taking the picture apart into layers, from the most important to the least. The first layer is the big blurry shapes. The second adds the next biggest patterns. Add layers one by one and the picture sharpens. After a handful you can already recognise it, and the remaining layers add only fine grain.

The **singular value decomposition (SVD)** does exactly this for any grid of numbers. It finds the layers, sorts them by importance, and lets you keep the top few. A big table can then be stored with a small fraction of its numbers, and still look almost the same.

?? In the layered picture, which layers do you keep to make a small but faithful copy?
- The finest grain.
- *The first, most important layers.
- Random layers.
- The last layer only.
>> The layers are sorted by importance, so the first few carry most of the picture.

## 2
**SVD.** Any matrix $A$ can be written as

$$A = U \Sigma V^{\top},$$

where $V$ and $U$ are rotations (their columns are perpendicular unit directions) and $\Sigma$ is a diagonal list of non-negative numbers $\sigma_1 \ge \sigma_2 \ge \dots$, the **singular values** ([[matrix]]). In words: rotate, stretch each axis by its singular value, rotate again.

Equivalently, $A$ is a sum of simple layers, each a single direction pair scaled by its importance: $A = \sum_i \sigma_i\, u_i v_i^{\top}$. Each layer is a **rank-1** matrix (one pattern).

**Best simple approximation.** Keep only the top $k$ layers. The Eckart-Young theorem (1936) says this is the closest possible matrix of rank $k$, measured by overall error. No other choice of $k$ patterns does better.

**Where you meet it.** Recommenders ([[recommenders]]), image and data compression, noise removal, finding structure in text ([[topic-models]]), cheap fine-tuning with [[lora|LoRA]] and PCA ([[pca]]).

**What it is not.** It is not specific to square matrices, and it is not an eigen-decomposition of $A$ itself: the singular values are the square roots of the eigenvalues of $A^{\top}A$.

**How to think about it.** The SVD answers "what are the most important directions, and how much does the matrix do along each?". It builds on [[eigen|eigenvectors]] (of $A^\top A$) and gives the best [[low-rank|low-rank approximation]]. Many large weight matrices are close to low-rank, so a few layers capture most of what they do, which is why cheap adaptation and compression of models work.

?? What does the Eckart-Young theorem say?
- Any matrix is its own inverse.
- *Keeping the top $k$ singular layers gives the closest possible rank-$k$ matrix.
- Singular values are always equal.
- Only square matrices have an SVD.
>> No other rank-$k$ matrix is closer to the original.

## 3
Let $A = \begin{pmatrix} 4 & 0 \\ 3 & -5 \end{pmatrix}$.

**Singular values** come from $A^\top A$:

$$A^{\top}A = \begin{pmatrix} 25 & -15 \\ -15 & 25 \end{pmatrix}.$$

Its eigenvalues satisfy: sum 50 (the trace) and product $625 - 225 = 400$ (the determinant). So they are 40 and 10. The singular values are $\sigma_1 = \sqrt{40} \approx 6.32$ and $\sigma_2 = \sqrt{10} \approx 3.16$.

Keeping only the first layer (rank 1) leaves an error whose size is $\sigma_2 \approx 3.16$, out of a total of $\sqrt{40 + 10} \approx 7.07$.

**A truly low-rank table.** Three users rate two items:

$$\begin{pmatrix} 1 & 2 \\ 2 & 4 \\ 3 & 6 \end{pmatrix}.$$

The second column is twice the first, so there is one pattern: $\sigma_1 = \sqrt{14}\sqrt{5} = \sqrt{70} \approx 8.37$ and $\sigma_2 = 0$. Six numbers are really three plus two.

**Counting savings.** A 1,000 × 1,000 image has 1,000,000 numbers. Keeping 50 layers stores $50 \times (1000 + 1000 + 1) = 100{,}050$ numbers: about 10%. A weight matrix of $4096 \times 4096$ (16.8 million numbers) adapted with a rank-8 update stores $2 \times 4096 \times 8 = 65{,}536$ numbers: about 0.4%.

?? A $4096 \times 4096$ matrix is approximated with rank 8. About what fraction of the numbers is stored?
- 50%
- 10%
- *About 0.4%
- 8%
>> $2\times4096\times8 = 65{,}536$ out of 16.8 million.

## 4
```python
import numpy as np
A = np.random.randn(1000, 50) @ np.random.randn(50, 800) + 0.1 * np.random.randn(1000, 800)

U, S, Vt = np.linalg.svd(A, full_matrices=False)
k = 50
A_k = (U[:, :k] * S[:k]) @ Vt[:k]                         # best rank-50 approximation
print(np.linalg.norm(A - A_k) / np.linalg.norm(A))        # relative error
energy = (S ** 2).cumsum() / (S ** 2).sum()               # how much each k keeps
```

**Choosing $k$.** Plot the singular values (a "scree" plot) and keep layers until the cumulative energy $\sum \sigma_i^2$ reaches, say, 90 to 99%, or until there is a clear drop.

**Cost.** A full SVD of an $m \times n$ matrix costs about $O(mn\min(m,n))$. For large matrices use **truncated** or **randomised** SVD (Halko, Martinsson and Tropp, 2011), which finds the top $k$ layers in far less time (`sklearn.utils.extmath.randomized_svd`, `torch.svd_lowrank`).

**Uses in AI practice.**

- **LoRA** (Hu and colleagues, 2021): rather than update a big weight matrix $W$, learn two thin matrices $B$ and $A$ of rank $r$ and use $W + BA$ ([[lora]], [[qlora]]).
- **Compression**: replace a big layer with two smaller ones by truncating its SVD.
- **Embeddings**: a classic word-vector method applies SVD to a word co-occurrence table ([[word-vectors]]).
- **Recommenders**: factorise the user-item rating table ([[recommenders]]).
- **Diagnostics**: the spread of singular values of activations shows when a representation has collapsed to few directions.

**Failure modes.** Missing entries (the SVD wants a full table; recommenders use methods that fit only observed entries); outliers dominating the top layers; forgetting to centre data before PCA; and choosing $k$ so small that it removes meaningful rare patterns.

?? Why use randomised SVD on very large matrices?
- It gives exact answers faster.
- *It finds the top few layers at much lower cost than a full decomposition.
- It removes the need for any matrix.
- It always gives rank 1.
>> Only the leading directions are needed, and random projections find them cheaply.

## 5
**Low-rank change when adapting.** Aghajanyan, Gupta and Zettlemoyer (2020) showed that fine-tuning large language models can succeed in a surprisingly small subspace, which helped motivate low-rank adaptation. Hu and colleagues (2021) introduced LoRA, which trains only a low-rank update to chosen weight matrices, often a tiny fraction of the parameters, with results close to full fine-tuning on many tasks. Studies since have found cases where full fine-tuning learns things low-rank updates do not, especially on harder tasks, and the trade-off is still being mapped.

**Pruning by rank.** Sharma, Ash and Misra (2023) reported that replacing some weight matrices in a trained language model with a low-rank approximation, in selected late layers, can improve its performance on some tasks (the method is called LASER). The finding hints that trained weights contain noisy components that can be stripped.

**Where singular values show up.** The spread of singular values of hidden representations is used to detect collapse; the largest singular value of a layer bounds how much it can amplify its input, used in stability work and in studies of adversarial attacks.

**Randomised numerical linear algebra.** Halko and colleagues (2011) set out how random sampling gives fast approximate decompositions, now standard in large-scale machine learning.

Open: why trained networks are so close to low-rank in places; how to choose ranks automatically per layer; and whether a better basis than the SVD's exists for compressing model knowledge.

?? What did Aghajanyan and colleagues (2020) show that helped motivate LoRA?
- Fine-tuning needs every parameter.
- *Fine-tuning large language models can work in a very low-dimensional subspace.
- Singular values are always equal.
- Models cannot be compressed.
>> Surprisingly few directions are needed to adapt a large pretrained model.

@@ bayes
say: Bayes' theorem tells you how to change your belief when new evidence arrives: start from what you believed, then weigh it by how well that belief explains what you saw.
mixup: A test that is 90% accurate does not mean a positive result is 90% likely to be right. How likely the result is to be right depends heavily on how common the thing was to begin with. Mixing up "the test is positive given I'm ill" with "I'm ill given the test is positive" is the classic error.
real: Thomas Bayes, an English minister, left an essay on updating beliefs from evidence when he died in 1761. His friend Richard Price read it to the Royal Society in 1763, and it was published in the Society's journal that year. Laplace later developed the same idea independently and far more fully. In 2002 the programmer Paul Graham published "A Plan for Spam", describing an email filter that scores each message by how much more often its words appear in spam than in real mail. Bayesian filters of this kind went on to guard many people's inboxes.

## 1
A friend rings and says, "There's a creature in my garden, and it's making a loud barking noise." Before you hear anything else, you already think it is probably a dog, because dogs are common in gardens. Then your friend adds, "It's very fluffy, and it's climbing the fence." Climbing is odd for a dog, so you wobble. A fox? A cat? You are not starting again. You are adjusting what you already thought.

That is the whole idea. You begin with a belief, you meet a clue, and you let the clue push the belief up or down. A strong clue pushes hard. A clue that would be common whatever the truth is hardly pushes at all. And if you began with a very strong belief, one clue will not overturn it.

This careful way of changing your mind has a name: **Bayes' theorem**. It is simply the rule for how far a clue should move you.

?? You are fairly sure a creature in the garden is a dog, then you learn something that would be much more likely if it were a fox. What should happen to your belief?
- It should stay exactly the same.
- *It should shift towards "fox", by an amount that depends on how strong the clue is.
- It should flip completely to "fox".
- You should ignore the clue and keep your first guess.
>> New evidence moves a belief towards the explanation that makes the evidence more likely, in proportion to how much more likely.

## 2
**Bayes' theorem** says how to reverse a [[conditional|conditional probability]]. If you know how likely some evidence $E$ is when a hypothesis $H$ is true, it gives you how likely $H$ is once you have seen $E$:

$$P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}$$

Read it in words. The **posterior** (what you believe after) equals the **likelihood** (how well the hypothesis explains the evidence) times the **prior** (what you believed before), divided by how likely the evidence is overall.

**Where you meet it.** Spam filters, medical screening, fraud alerts and search-and-rescue planning all use it. A bank's fraud system, for example, starts with the small base rate of fraud and updates it as odd signals arrive: a new country, a large amount, a new device.

**What it is not.** It is not a way to "prove" a belief with one clue, and it is not the same as the likelihood. "If I am ill, the test is positive 90% of the time" and "if the test is positive, I am ill 90% of the time" are different statements, and Bayes' theorem is exactly the bridge between them.

**How to think about it.** Treat belief as a quantity you can carry forward. The prior is yesterday's posterior. Each new clue multiplies in a likelihood, and the result is rescaled so the beliefs still add up to 1. This is why it connects so widely: [[probability]] gives you the quantities, [[conditional]] gives you the direction, and what follows ([[naive-bayes]], [[bayes-nets]], [[calibration]]) are the same update repeated over many clues, many variables, or many predictions.

?? In Bayes' theorem, what is the "prior"?
- The evidence you have just seen.
- The final answer after updating.
- *What you believed before seeing the new evidence.
- The chance of the evidence under every hypothesis.
>> The prior is the starting belief; the likelihood and the evidence turn it into the posterior.

## 3
**A medical test, by counting people.** A disease affects 1 person in 100. A test catches it in 90% of people who have it, and wrongly flags 10% of people who do not. You test positive. What is the chance you are ill?

Picture 1,000 people:

| Group | People | Test positive |
|---|---|---|
| Ill (1%) | 10 | 9 (90% of 10) |
| Healthy (99%) | 990 | 99 (10% of 990) |

In total 9 + 99 = 108 people test positive, and only 9 of them are ill:

$$P(\text{ill} \mid +) = \frac{9}{108} \approx 0.083$$

So a positive result means about an 8% chance of being ill, not 90%. The healthy are so numerous that their false alarms swamp the true cases. Counting people like this ("natural frequencies") is how many doctors learn to get this right.

**The same sum with the formula.** Prior $0.01$, likelihood $0.90$, false-positive rate $0.10$:

$$\frac{0.90 \times 0.01}{0.90 \times 0.01 + 0.10 \times 0.99} = \frac{0.009}{0.108} \approx 0.083.$$

**A second clue.** Suppose a second, independent test also comes back positive. Your new prior is 0.083, so the odds of being ill are $0.083 / 0.917 \approx 0.091$. Each positive multiplies the odds by $0.90 / 0.10 = 9$, giving odds of about $0.82$, which is a probability of about $0.45$. Evidence accumulates, one multiplication at a time.

**Spam, the same way.** Say 40% of email is spam. The word "free" is in 60% of spam but only 5% of real mail. Then

$$P(\text{spam} \mid \text{"free"}) = \frac{0.6 \times 0.4}{0.6 \times 0.4 + 0.05 \times 0.6} = \frac{0.24}{0.27} \approx 0.89.$$

?? A disease affects 1 in 100 people. A test finds 90% of cases and wrongly flags 10% of healthy people. About what share of positive results are real cases?
- 90%
- 50%
- *About 8%
- 1%
>> Of every 108 positives in 1,000 people, only 9 are ill: 9/108 is about 8%.

## 4
```python
def posterior(prior, sensitivity, false_pos):
    evidence = sensitivity * prior + false_pos * (1 - prior)
    return sensitivity * prior / evidence

print(round(posterior(0.01, 0.90, 0.10), 3))   # 0.083
```

For a quantity that is not just yes or no, such as the bias of a coin, update over a grid of values:

```python
import numpy as np
theta = np.linspace(0, 1, 101)          # candidate values for P(heads)
post = np.ones_like(theta)              # flat prior: every value equally plausible
for flip in [1, 1, 0, 1, 1, 1, 0, 1]:   # 6 heads, 2 tails
    post *= theta if flip else (1 - theta)
    post /= post.sum()                   # renormalise so it sums to 1
print(theta[post.argmax()])              # 0.75, the most probable bias
```

**Practical points.**

- **Work in log-odds** when you combine many clues: each clue adds a number, and nothing underflows. This is how [[naive-bayes]] filters score a long email.
- **Priors matter most when data is scarce.** With a few observations a strong prior dominates; with thousands the data overrides almost any reasonable prior.
- **The evidence term is the hard part.** For simple problems it is a sum. For rich models it is an [[integrals|integral]] over every possible parameter setting and is usually impossible to compute exactly, which is why we use sampling ([[mcmc]]) or approximations ([[approx-inference]]).
- **Conjugate priors** make the update a simple formula, such as adding counts for a coin ([[conjugate-priors]]).
- **Common bug**: using the wrong base rate. A classifier tested on a balanced set will look far better than it is on real data where the positive class is rare ([[imbalance]]).

**Libraries.** PyMC and Stan fit full Bayesian models; scikit-learn's naive Bayes classifiers use the update for text and tabular data.

?? Why does a strong prior matter most when you have very little data?
- Because priors are always correct.
- *Because a handful of observations cannot outweigh it, whereas thousands of observations usually can.
- Because the evidence term is zero.
- Because small data has no likelihood.
>> Each observation multiplies in a likelihood, so many observations overwhelm the prior but few do not.

## 5
**Bayes and learning.** Bayesian learning treats a model's weights as uncertain: begin with a prior over weights and compute a posterior given the data ([[bayesian-ml]]). For neural networks this posterior is enormous and hard to use. MacKay (1992) set out a practical Bayesian framework for networks. Blundell and colleagues (2015) trained networks with a distribution over each weight ("Bayes by Backprop"), and Gal and Ghahramani (2016) showed that running dropout at prediction time can be read as an approximate Bayesian method, which gave a cheap way to get uncertainty out of ordinary networks. Wilson and Izmailov (2020) argued that averaging over many plausible weight settings, rather than choosing one, is the right way to think about generalisation in deep learning.

**Bayes inside language models.** Xie, Raghunathan, Liang and Ma (2022) proposed that in-context learning can be understood as the model implicitly inferring a hidden "concept" that generated the examples in the prompt: a Bayesian update carried out by the forward pass, with no change to the weights. This is a theory, supported in controlled settings, not a settled account of real large models.

**Uncertainty you can trust.** Large models are often confidently wrong ([[hallucination]], [[uncertainty]]). Bayesian ideas offer a language for "how sure should I be", and [[calibration]] tests whether a stated 80% really comes true 80% of the time. Making this work at the scale of billions of parameters is unsolved.

**Open questions.** How to get a faithful posterior over the weights of a large network without prohibitive cost. How to choose priors that reflect what we know. Whether the Bayesian view of in-context learning describes what transformers really do, or only a tidy approximation of it.

?? What did Gal and Ghahramani (2016) show about dropout?
- It makes networks train faster.
- *Using dropout at prediction time can be read as an approximate Bayesian method that gives uncertainty estimates.
- It removes the need for a loss function.
- It makes the posterior exact.
>> Repeating predictions with different dropout masks gives a spread of answers, which approximates the model's uncertainty.

@@ mle
say: Maximum likelihood picks the settings of a model that make the data you actually saw as probable as possible, and most training losses are this idea in disguise.
mixup: Maximum likelihood finds the parameters under which your data is most likely. It does not give the most probable parameters, which would need a prior as well ([[bayes]]).
real: The statistician Ronald Fisher named and championed maximum likelihood in papers between 1912 and 1922, with his best-known account published in 1922. It became the standard way to fit statistical models. A century later it is still the objective behind much of machine learning: training a language model to predict the next token by minimising cross-entropy is maximum likelihood on text.

## 1
You find a bent coin and flip it ten times. Seven heads. What is it most likely to do next time?

Try a few guesses about the coin. If it were fair, getting seven heads out of ten would happen fairly often. If it landed heads 70% of the time, seven out of ten would happen even more often. If it landed heads only 10% of the time, seven heads would be very unlikely, so that guess looks poor.

Pick the guess under which what you saw is least surprising. Here that is "70% heads". You have done **maximum likelihood**: of all the possible settings of the coin, choose the one that makes your observations most probable.

It is a very natural habit. When you have a story that could explain your data and a story that explains it badly, you lean towards the first.

?? Seven heads in ten flips. Which guess about the coin does maximum likelihood choose?
- A fair coin, because that is the most common.
- *A coin that lands heads 70% of the time.
- A coin that always lands heads.
- A coin that lands heads 10% of the time.
>> The 70% guess makes the observed seven heads in ten more probable than any other setting.

## 2
**Maximum likelihood estimation (MLE)** chooses the parameters $\theta$ of a model that make the observed data most probable. The **likelihood** is the probability the model gives to the data you saw, viewed as a function of the parameters:

$$\hat\theta = \arg\max_\theta \; L(\theta), \qquad L(\theta) = P(\text{data} \mid \theta)$$

For many independent data points the likelihood is a product of many small numbers. Products of tiny numbers become impossible to handle, so we take logarithms ([[exp-log]]). That turns the product into a sum and does not move the best setting, because a log keeps the order of numbers. We then maximise the **log-likelihood**, or equivalently minimise its negative.

**Where you meet it.** Fitting a straight line by least squares, fitting [[logistic]] regression, and training a language model are all maximum likelihood, under different assumptions about the data:

- Assume the noise around a line is bell-shaped, and maximising likelihood is the same as minimising the squared errors ([[mse]]).
- Assume yes/no outcomes, and it becomes the log loss used for classification.
- Assume each next token comes from a [[distribution]] over a vocabulary, and it is [[cross-entropy]], the training loss of every language model.

**What it is not.** It is not the most probable parameters (that needs a prior), and it does not stop you overfitting: with little data, the best fit to what you saw may be a poor guide to what comes next.

**How to think about it.** "Loss function" is often just "negative log-likelihood" wearing a different name. When you meet a new loss, ask which probability model it assumes. That links this idea to [[distribution]] (the model of chance), [[exp-log]] (the logarithm trick) and [[cross-entropy]] and [[logistic]] (where it is used).

?? Why do we maximise the log-likelihood instead of the likelihood itself?
- Because logarithms make the data more probable.
- *The log turns a product of many tiny numbers into a sum, without changing which parameters are best.
- Because the likelihood is never positive.
- Because logs remove the need for data.
>> Sums are easier and more stable than products, and the best parameters stay the same.

## 3
**The coin, by hand.** Seven heads and three tails. If the chance of heads is $p$, the likelihood of this exact sequence is $L(p) = p^7 (1-p)^3$.

| $p$ | $p^7$ | $(1-p)^3$ | $L(p)$ |
|---|---|---|---|
| 0.3 | 0.0002 | 0.343 | 0.00008 |
| 0.5 | 0.0078 | 0.125 | 0.00098 |
| 0.6 | 0.0280 | 0.064 | 0.00179 |
| 0.7 | 0.0824 | 0.027 | 0.00222 |
| 0.8 | 0.2097 | 0.008 | 0.00168 |

The largest value is at $p = 0.7$. In general, with $k$ heads in $n$ flips, the log-likelihood is $k \ln p + (n-k)\ln(1-p)$. Set its slope to zero ([[derivative]]):

$$\frac{k}{p} - \frac{n-k}{1-p} = 0 \;\Rightarrow\; \hat p = \frac{k}{n}.$$

The maximum-likelihood answer is simply the fraction observed: $7/10$.

**A line through noisy points.** Suppose each $y_i$ equals the line's value plus bell-shaped noise with the same spread. The log-likelihood is a constant minus $\frac{1}{2\sigma^2}\sum_i (y_i - \hat y_i)^2$. Maximising it means minimising the sum of squared errors, so least squares is maximum likelihood under bell-shaped noise.

**Warning.** With one flip that lands heads, $\hat p = 1$: the coin "always lands heads". Maximum likelihood trusts the data completely, which is risky when the data is small.

?? With 3 heads in 4 flips, what is the maximum-likelihood estimate of the chance of heads?
- 0.25
- 0.5
- *0.75
- 1.0
>> The estimate is the observed fraction, k/n = 3/4.

## 4
```python
import numpy as np
from scipy.optimize import minimize

data = np.array([1, 1, 0, 1, 1, 1, 0, 1, 0, 1])      # 7 heads, 3 tails

def neg_log_lik(p):
    p = np.clip(p[0], 1e-9, 1 - 1e-9)
    return -(data * np.log(p) + (1 - data) * np.log(1 - p)).sum()

print(minimize(neg_log_lik, x0=[0.5], method="L-BFGS-B", bounds=[(0, 1)]).x)  # about 0.7
```

In deep learning you never solve this by hand. You write the negative log-likelihood as a loss and follow its [[gradient]] ([[gradient-descent]]):

```python
# next-token prediction: the loss is the mean negative log-probability of the true token
loss = torch.nn.functional.cross_entropy(logits.view(-1, vocab), targets.view(-1))
```

**Properties worth knowing.**

- **Consistent**: with enough data the estimate approaches the truth, if the model is right.
- **Efficient**: for well-behaved models it is about as precise as an estimator can be.
- **Invariant**: re-parameterising the model (for example, using variance instead of standard deviation) does not change the fit.

**Failure modes.**

- **Overfitting**: add [[regularisation]]. Adding a penalty to the log-likelihood is the same as putting a prior on the parameters, which gives the *maximum a posteriori* estimate ([[bayes]]).
- **Wrong model**: a likelihood that assumes bell-shaped noise is thrown off by outliers; heavier-tailed models behave better ([[outliers]]).
- **Flat or multi-peaked likelihoods**: mixture models have many local maxima, so the fit depends on where you start ([[gmm]], [[em]]).
- **Numerical trouble**: take logs, clip probabilities away from 0 and 1.

?? What is the link between adding a weight penalty and maximum likelihood?
- The penalty makes the likelihood zero.
- *Penalised likelihood is equivalent to placing a prior on the parameters, giving the maximum a posteriori estimate.
- The penalty removes the need for data.
- There is no link.
>> Adding a penalty to the log-likelihood is the same as adding the log of a prior, so you maximise the posterior.

## 5
**Fisher's legacy.** Fisher (1922) argued for likelihood as the principled way to fit models, and later work showed it is asymptotically efficient. It is the engine behind generalised linear models ([[glm]]) and, through [[cross-entropy]], behind every language model ([[next-token]]).

**Where likelihood falls short.** Models trained by likelihood are asked to give high probability to every training example, so they must spread probability over everything in the data, including rare and bad text. Holtzman and colleagues (2020) found that the most probable text under such a model is often dull and repetitive, and that sampling methods matter as much as the likelihood itself. A further gap is that during training the model always sees the correct previous words, but during generation it sees its own: Bengio and colleagues (2015) called attention to this mismatch and proposed "scheduled sampling" as a partial remedy.

**Beyond likelihood.** To make assistants helpful, honest and safe, training moves from "predict what people wrote" to "produce what people prefer": [[rlhf]], with a KL penalty that keeps the tuned model close to the likelihood-trained one ([[kl-divergence]]), and direct preference methods ([[dpo]]). Reinforcement learning with checkable rewards ([[rl-verifiable]]) optimises for success rather than for probability.

**Open questions.** Whether likelihood on human text is enough to reach reliable reasoning; how to combine likelihood with other objectives without breaking what it learned; and how to measure what a model has learnt when its probabilities may be badly [[calibration|calibrated]].

?? What mismatch did Bengio and colleagues (2015) highlight in training language models by likelihood?
- Models see too much data.
- *In training the model always sees the true previous tokens, but when generating it must rely on its own earlier outputs.
- Likelihood cannot be computed on a computer.
- Models forget the vocabulary.
>> This train-test gap can let small errors compound during generation; scheduled sampling tried to narrow it.

@@ kl-divergence
say: KL divergence measures how much extra surprise you suffer, on average, by using one distribution to predict a world that really follows another.
mixup: KL divergence is not a distance. It is not symmetric: how far Q is from P is not the same as how far P is from Q, and it can be infinite. Which direction you choose changes what a model learns.
real: Solomon Kullback and Richard Leibler introduced the measure in 1951, in a paper on information and sufficiency. Decades later, when OpenAI researchers (Ziegler and colleagues, 2019) fine-tuned language models from human preferences, they added a KL penalty to stop the tuned model drifting far from the original, a device that is now standard in reinforcement-learning-based training of assistants.

## 1
You are a weather forecaster in a city where it really does rain on half of all days. But you wrongly believe it rains only 10% of the time, so each morning you confidently say "dry". Most mornings you are caught out: the rain arrives and you are surprised.

Now compare two forecasters. One knows the true rate and is rarely surprised. The other holds a wrong belief and is surprised more often. The *extra* surprise the wrong forecaster suffers, averaged over many days, measures how far their belief is from the truth.

That gap is **KL divergence**. It is zero when your belief matches reality, and it grows the more your belief and reality disagree.

Notice it is about being caught out in reality, not about the two beliefs treated equally. A forecaster who says "never rain" and then sees rain is shocked without limit; one who says "always rain" on a dry day is too. How far apart two beliefs are depends on whose world you are living in.

?? What does KL divergence measure?
- How many days it rains.
- *The extra surprise, on average, from believing one distribution when the world follows another.
- The total number of forecasts.
- Which forecaster is older.
>> It is the average extra surprise caused by using the wrong beliefs.

## 2
For two [[distribution|distributions]] $P$ (the truth) and $Q$ (your model), the **KL divergence** is

$$D_{\mathrm{KL}}(P \,\|\, Q) = \sum_x P(x)\,\ln\frac{P(x)}{Q(x)}$$

Each term compares how surprising $x$ is under $Q$ with how surprising it is under $P$ ([[surprise]]), and weights that gap by how often $x$ really happens. It is never negative, and it is zero only when $P = Q$.

It is the gap between two ideas you may already know. The cross-entropy of $Q$ against $P$ is the average surprise from using $Q$; the entropy of $P$ is the average surprise from using the truth. KL is the difference:

$$D_{\mathrm{KL}}(P \,\|\, Q) = H(P, Q) - H(P).$$

That is why training with [[cross-entropy]] is the same as minimising KL: the entropy of the data does not depend on the model.

**Where you meet it.** A KL penalty keeps a tuned chatbot close to its original during [[rlhf]]; variational autoencoders use it in their loss ([[vae]]); distilling a big model into a small one matches their output distributions ([[distillation]]).

**What it is not.** Not a distance: $D(P\|Q) \ne D(Q\|P)$ in general, and it does not obey the triangle inequality. If $Q$ gives zero chance to something that $P$ allows, the divergence is infinite.

**How to think about it.** KL is "wasted bits" (or nats) from using the wrong code ([[bits]]). That joins [[surprise]] (what is being averaged) to [[cross-entropy]] (the loss you minimise) and to [[vae]] (where it shapes what is learned).

?? When is KL divergence between P and Q equal to zero?
- When Q is larger than P.
- When the two have the same number of outcomes.
- *Only when the two distributions are identical.
- Never.
>> There is no extra surprise only if the belief matches the truth exactly.

## 3
**By hand.** A fair coin $P = (0.5, 0.5)$ and a model that believes it is biased, $Q = (0.9, 0.1)$.

$$D(P\|Q) = 0.5\ln\frac{0.5}{0.9} + 0.5\ln\frac{0.5}{0.1} = 0.5(-0.588) + 0.5(1.609) \approx 0.511 \text{ nats}.$$

In bits (dividing by $\ln 2 \approx 0.693$) that is about 0.737 bits per flip of wasted surprise.

**Now reverse it:**

$$D(Q\|P) = 0.9\ln\frac{0.9}{0.5} + 0.1\ln\frac{0.1}{0.5} = 0.9(0.588) + 0.1(-1.609) \approx 0.368 \text{ nats}.$$

Different answer, so it is not symmetric: 0.511 against 0.368.

**Infinite divergence.** Let $P = (0.5, 0.5)$ and $Q = (1, 0)$. Tails happens half the time under $P$, but $Q$ says it never does, so the term $0.5 \ln(0.5/0) $ is infinite. A model must never rule out something that can happen.

**Which direction does what?**

| | Minimise $D(P\|Q)$ ("forward") | Minimise $D(Q\|P)$ ("reverse") |
|---|---|---|
| Behaviour | Cover every mode of $P$ | Lock onto one mode of $P$ |
| If $P$ has two peaks | $Q$ spreads over both | $Q$ picks one |

Training by maximum likelihood minimises the forward kind ([[mle]]).

?? A model assigns probability 0 to an outcome that really happens half the time. What is the KL divergence from the truth to the model?
- 0
- 0.5
- *Infinite
- 1
>> The model is infinitely surprised whenever that outcome occurs, so the average surprise is infinite.

## 4
```python
import numpy as np
def kl(p, q, eps=1e-12):
    p, q = np.asarray(p, float), np.asarray(q, float)
    return float(np.sum(p * (np.log(p + eps) - np.log(q + eps))))

print(kl([0.5, 0.5], [0.9, 0.1]))   # 0.5108
print(kl([0.9, 0.1], [0.5, 0.5]))   # 0.3681
```

In PyTorch, `F.kl_div(log_q, p, reduction="batchmean")` expects the model's **log**-probabilities first and the target probabilities second. Getting this order wrong is a common bug.

**For two normal distributions** there is a closed form, used inside VAEs. For a one-dimensional normal $\mathcal N(\mu, \sigma^2)$ compared with the standard normal $\mathcal N(0,1)$:

$$D_{\mathrm{KL}} = \tfrac12\left(\mu^2 + \sigma^2 - 1 - \ln\sigma^2\right).$$

**In RLHF.** The reward is reduced by $\beta \cdot \ln\frac{\pi(y|x)}{\pi_{\text{ref}}(y|x)}$ per sampled response, whose average is an estimate of the KL to the reference model. A small $\beta$ lets the model chase reward and drift; a large $\beta$ keeps it timid. Typical practice is to monitor the KL during training and stop or raise $\beta$ if it grows quickly.

**Estimators.** The KL is usually estimated from samples, since summing over all possible sequences is impossible. Different sample-based estimators trade bias against variance, and implementations differ, so check which one your library uses ([[monte-carlo]]).

**Debugging.** If KL is NaN or infinite, probabilities of exactly zero are the usual cause. If it sits at exactly zero in a VAE, the encoder may have collapsed to the prior and ignores the input.

?? In F.kl_div, what common mistake gives wrong numbers?
- Using too many data points.
- *Passing probabilities where the function expects log-probabilities for the model's output.
- Forgetting to shuffle the data.
- Using a GPU.
>> The function expects the first argument in log-space and the target as probabilities.

## 5
**Tuning without drifting.** Ziegler and colleagues (2019) used a KL penalty to keep a language model tuned on human preferences close to its starting point. Gao, Schulman and Hilton (2022) measured how the true quality of a policy and the proxy reward change as the KL from the starting model grows, finding smooth patterns that depend on the size of the reward model: optimising further eventually hurts real quality, and the amount of "room" is measured in KL. Rafailov and colleagues (2023) showed that the KL-regularised objective has a neat closed-form solution, which leads to direct preference optimisation ([[dpo]]).

**Distillation.** Hinton, Vinyals and Dean (2015) trained a small model to match the softened output distribution of a large one, which amounts to minimising a KL. Gu and colleagues (2024, "MiniLLM") argued for the reverse direction when distilling language models, so the small model does not waste its limited capacity covering low-probability regions of the teacher.

**Generative models.** The VAE of Kingma and Welling (2013) balances reconstruction against a KL term ([[vae]]). Diffusion models can also be derived from a bound built from KL terms between steps ([[diffusion]]).

**Open questions.** Is KL the right measure of "how far a tuned model has drifted"? It cares about probabilities, not about meaning, so two answers that mean the same thing can look far apart. Alternatives include other divergences and measures defined on behaviour. How to set the strength of the penalty without trial and error is also unsettled, as is how to keep safety training from being undone by drift ([[fine-tuning]]).

?? What did Gao and colleagues (2022) find as an RLHF policy moves further, in KL terms, from its starting model?
- Real quality always keeps rising.
- *The proxy reward keeps rising, while real quality eventually falls.
- The KL stays constant.
- The reward model becomes perfect.
>> Optimising against an imperfect reward model beyond a point exploits its errors.

