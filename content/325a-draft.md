@@ transactions
say: A transaction bundles several database changes into one unit that either happens completely or not at all, so a crash halfway never leaves the data half-changed.
mixup: A transaction is not just "a payment". It is any group of changes treated as a single step, and "all or nothing" is only one of its four promises: it also has to keep the rules of the data, keep concurrent users from tripping over each other, and survive a crash once confirmed.
real: Jim Gray received the 1998 Turing Award for his work on databases and transaction processing. In the early 1980s he helped set out the transaction idea in the form the industry still uses: a unit of work that either commits or leaves no trace. In 1983 Theo Haerder and Andreas Reuter gave its four promises the name ACID. Banks, airlines and shops still run on those ideas.

## 1
You hand a cashier 100 dirhams to put into your friend's account. The cashier takes the money out of your envelope. Then the lights go out. When they come back, is the money in your friend's envelope? Or has it simply vanished?

Nobody wants to find out. So a careful cashier follows one rule: *the whole job is written down as one step. If it is not finished, it is as if it never started.* If the lights go out halfway, the cashier puts your money back and starts again later.

A **transaction** is that rule inside a computer. A few changes are grouped together. Either every change happens, or none of them do. There is no in-between state that anyone can see afterwards.

?? What does a transaction guarantee if the power fails halfway through?
- Half of the changes are kept, so no work is wasted.
- *Either all the changes are kept or none of them are.
- The computer finishes the job by guessing what was meant.
- The last change is kept and the others are dropped.
>> The group of changes is treated as one step, so a failure leaves the data as it was before the step began.

## 2
A **transaction** is a group of database changes that the database treats as a single unit. You mark the start, make your changes, then either **commit** (make them all permanent) or **roll back** (undo them all).

Four promises, known as **ACID**:

- **Atomic**: all or nothing.
- **Consistent**: the data's rules still hold afterwards. A balance cannot go below zero if the rules say so.
- **Isolated**: people working at the same moment do not see each other's half-finished work.
- **Durable**: once the database says "committed", the change survives a crash or power cut.

**Where you meet it.** Every bank transfer, ticket booking and online order. It matters more now that AI agents take actions: an agent that books a flight, charges a card and sends an email is doing several steps that must not end half-done.

**What it is not.** A transaction is not a backup, and it is not a way to undo something days later. It protects a short unit of work, typically milliseconds.

**How to think about it.** A transaction is a *promise about what other people can see*. The [[databases|database]] keeps a private draft of your changes, and only publishes the draft in one instant, at commit. That is why it joins the ideas around it. It needs a database that stores facts reliably. It leads to [[nosql|NoSQL stores]], which often relax some promises in return for speed or size. And once data is copied to several machines ([[replication]]), keeping the promises needs [[consensus|agreement between machines]]. Agents that act in the world need the same instinct: every action should be one that can be completed, or cleanly taken back ([[rollback]]).

?? What does the "D" in ACID promise?
- That the data is stored in a database.
- *Once a commit is confirmed, the change survives a crash or power cut.
- That the transaction is deleted afterwards.
- That the data is always correct.
>> Durable means committed changes are on safe storage before the database says "done".

## 3
**Transfer 100 from account A (balance 500) to account B (balance 200).**

Without a transaction, two steps:

1. A becomes 400.
2. B becomes 300.

If the power fails after step 1, the total in the bank has dropped from 700 to 600. A hundred has vanished.

With a transaction, the database follows a simple recipe, usually called **write-ahead logging**:

| Step | What the database writes to its log (on disk) | Data pages |
|---|---|---|
| 1 | begin T1 | unchanged |
| 2 | T1: A 500 to 400 (old and new values) | may change later |
| 3 | T1: B 200 to 300 | may change later |
| 4 | commit T1, forced to disk | now safe to confirm |

On restart after a crash, the database reads the log. If it finds "commit T1", it makes sure both changes are applied. If it finds no commit, it undoes any change it sees, using the old values. Either way you end with 700 in total.

**When two people collide.** Balance 100. Two transactions each read 100, each withdraw 80, and each write back 20. Both succeeded, yet 160 left an account that held 100. This is a **lost update**. Isolation prevents it: the database either makes the second transaction wait, or makes it fail and retry, so that the result matches doing them one after the other.

?? If the log shows "begin T1" and two changes but no "commit T1" when the machine restarts, what does recovery do?
- Applies both changes, since they were logged.
- Applies the first change only.
- *Undoes the changes, as if T1 never began.
- Waits for the user to decide.
>> Only a logged commit makes a transaction real; without one, the old values are restored.

## 4
```python
import sqlite3
db = sqlite3.connect("bank.db")
db.execute("CREATE TABLE IF NOT EXISTS acct (id TEXT PRIMARY KEY, bal INTEGER CHECK (bal >= 0))")

def transfer(src, dst, amount):
    try:
        with db:                                   # BEGIN ... COMMIT, or ROLLBACK on error
            db.execute("UPDATE acct SET bal = bal - ? WHERE id = ?", (amount, src))
            db.execute("UPDATE acct SET bal = bal + ? WHERE id = ?", (amount, dst))
    except sqlite3.IntegrityError:                 # the CHECK rule failed: nothing was changed
        return False
    return True
```

If the first update would take a balance below zero, the CHECK rule fails, and the `with` block rolls back everything.

**Isolation levels** trade safety for speed. From weakest to strongest in the SQL standard: *read uncommitted*, *read committed*, *repeatable read*, *serializable*. PostgreSQL defaults to read committed; MySQL's InnoDB engine defaults to repeatable read. Weak levels allow oddities such as **non-repeatable reads** (a row changes between two reads) and **write skew** (two transactions each read the same facts, then each write something that together breaks a rule). Practitioners handle these with `SELECT ... FOR UPDATE` row locks, serializable mode with retry loops, or by designing the data so that conflicts cannot happen.

**Across machines.** A transaction that touches two separate databases needs **two-phase commit**: ask every participant "can you commit?", then tell all of them to commit only if every one said yes. It is correct but slow, and it can block if the coordinator dies. Larger systems often use **sagas** instead: a chain of local transactions, each paired with a *compensating action* (cancel the booking, refund the charge) that runs if a later step fails.

| Approach | Strength | Cost |
|---|---|---|
| One database transaction | Simple, fully ACID | One database only |
| Two-phase commit | Atomic across systems | Slow; blocks on failure |
| Saga with compensation | Works across services and over hours | Intermediate states are visible; compensations must be written and tested |

**Debugging.** Look for long-running transactions holding locks, deadlocks (the database kills one of the two and you must retry), and code that commits halfway through a business operation by accident.

?? Why might a team choose a saga over two-phase commit for booking a flight, a hotel and a car from three different services?
- Sagas are fully isolated, so no one sees intermediate states.
- *Each service commits locally and failures are handled by compensating actions, which avoids holding locks across services.
- Sagas need no code for failures.
- Two-phase commit does not work with any database.
>> Sagas trade perfect isolation for the ability to span services and long delays.

## 5
**Origins.** Gray's work in the 1970s and 1980s, including logging and recovery methods, made transactions practical. Garcia-Molina and Salem (1987) proposed sagas for long-running activities, where holding locks for the whole job would stall everyone else. The ARIES recovery algorithm (Mohan and colleagues, 1992) is the model for how many database engines recover from a crash.

**Isolation is subtle.** Berenson and colleagues (1995) showed that the SQL standard's definitions of isolation levels were ambiguous, and described snapshot isolation, a popular level that still permits write skew. Ports and Grittner (2012) described how PostgreSQL added a serializable level based on snapshots, detecting dangerous patterns instead of locking everything.

**Global scale.** Google's Spanner (Corbett and colleagues, 2012) offers transactions across data centres on several continents, using carefully synchronised clocks to order them. Bailis and colleagues (2013) studied which transaction guarantees can be kept even when parts of the network are cut off, and which cannot.

**Back to AI.** Agents act through tools: they send emails, move files and call payment services. Most of those actions have no commit or rollback. Current practice borrows from sagas: give each risky action a compensating action, record every step in a log, keep a human approval step before the irreversible ones ([[agent-loop]], [[human-in-loop]], [[workflows]]). A single transaction around a language model is not possible, because a model's output cannot be rolled back after the world has seen it.

Open: how to give agents real transactional guarantees across tools that were never designed for them, and how to verify that a model's chosen sequence of actions can always be unwound.

?? What problem were sagas (Garcia-Molina and Salem, 1987) designed to solve?
- Making databases smaller.
- *Long-running activities, where holding locks for the whole job would stall everyone else.
- Encrypting database logs.
- Replacing the need for any recovery.
>> A saga splits a long job into short local transactions, each with a way to compensate if a later one fails.

@@ consensus
say: Consensus is how a group of servers agree on one value, such as who is the leader or which change came first, even when some servers crash or messages go missing.
mixup: Consensus is not "everyone votes and the majority wins" in a casual sense, and it is not the same as copying data. The hard part is staying correct when machines fail at awkward moments and nobody can tell a crashed machine from a slow one.
real: In 2014 Diego Ongaro and John Ousterhout published Raft, a consensus algorithm designed to be easier to understand than Paxos, which had a reputation for being hard to teach. A user study in the paper found that students answered questions about Raft better than questions about Paxos. Raft now sits inside widely used tools such as etcd, the store where Kubernetes keeps its cluster state.

## 1
Five friends share a group chat and must decide where to eat. Some phones are off, some messages arrive late, one friend keeps changing their mind. Yet at the end, everyone who is still reachable must name the *same* restaurant, and nobody may later find out that two different places were "decided".

A simple rule helps: nothing counts as decided until *more than half* of the group has said yes to it. Two different majorities always share at least one friend, and that friend will not say yes to two different things in the same round.

**Consensus** is that idea made exact for computers. Servers follow a careful set of rules so that they agree on one answer, and stay agreed, even when some of them break.

?? Why does requiring more than half of the group to agree help avoid two different decisions?
- Because large groups are always right.
- *Any two majorities share at least one member, who will not back two conflicting choices.
- Because the loudest server wins.
- Because it makes messages arrive faster.
>> The overlap between any two majorities carries the memory of what was already decided.

## 2
**Consensus** is the problem of getting several machines to agree on a single value, so that:

- **Agreement**: no two working machines decide differently.
- **Validity**: the decided value was actually proposed by someone.
- **Termination**: working machines eventually decide.

Protocols such as **Paxos** and **Raft** solve it for machines that may crash and recover, over a network that may delay, drop or reorder messages. They are the engine behind [[replication]]: when data is copied to several machines, consensus is how the copies agree which change came first, and who is in charge.

**Why it is hard.** From outside, a crashed machine and a very slow one look the same: silence. Fischer, Lynch and Paterson (1985) proved that in a fully asynchronous network, no algorithm can guarantee both safety and termination if even one machine may crash. Practical protocols stay always *safe*, and are *live* whenever the network behaves well enough, using timeouts.

**Where you meet it.** Cluster software keeps its state in a small consensus group, for example the etcd store that [[kubernetes]] relies on, and the schedulers that place jobs ([[cluster-schedulers]]). Durable agent workflows, which must resume after a crash without repeating or forgetting steps, rest on the same agreement ([[workflows]], [[long-running]]).

**What it is not.** It is not a way to make slow things fast. Agreement costs at least one round trip to a majority.

**How to think about it.** Think of a single, ever-growing shared logbook that all servers must have identical copies of. Consensus is the rule for adding the next line. Once a line is in, it never changes. A database ([[databases]]), a lock service, or a workflow engine is just a program that reads that logbook.

?? In a fully asynchronous network, why can a crashed machine not be told apart from a slow one?
- Crashed machines send an error message.
- *Both produce only silence, and you cannot know how long to wait.
- Slow machines always reply twice.
- Networks do not allow timeouts.
>> Without a bound on message delay, no amount of waiting proves a machine is dead.

## 3
**Counting a majority.** With $n$ servers, a majority is $\lfloor n/2 \rfloor + 1$. The group keeps working as long as a majority is alive, so it tolerates $f$ failures when $n = 2f + 1$.

| Servers | Majority needed | Failures tolerated |
|---|---|---|
| 3 | 2 | 1 |
| 4 | 3 | 1 |
| 5 | 3 | 2 |
| 7 | 4 | 3 |

Four servers tolerate no more failures than three, which is why consensus groups usually have an odd size.

**Raft in miniature.** One server is the *leader*; others are *followers*. Time is split into numbered **terms**.

1. A follower that hears nothing from a leader for a random time (say 150 to 300 ms) becomes a *candidate*, adds one to the term, and asks the others for votes.
2. Each server votes for at most one candidate per term. A candidate with a majority of votes becomes leader.
3. The leader receives client commands, appends each to its log, and sends them to the followers.
4. When a majority has stored an entry, the leader marks it **committed** and applies it.

**Trace with 5 servers (S1 to S5), leader S1 in term 4.** A client sends "set x = 7". S1 writes it and sends it to S2 to S5. S2 and S3 reply "stored". Now S1, S2, S3 hold it: 3 of 5, a majority. S1 commits it and answers the client. S4 and S5 were slow, and will catch up later. If S1 now crashes, any new leader must have won votes from 3 servers, and at least one of those holds the entry, so the entry cannot be lost.

?? In a cluster of 5 servers, how many must store a log entry before it counts as committed?
- 2
- *3
- 4
- 5
>> A majority of 5 is 3, so the entry survives any 2 failures.

## 4
**Pseudo-code for the heart of Raft's voting.**

```python
def handle_request_vote(self, term, candidate_id, last_log_index, last_log_term):
    if term < self.current_term:
        return (self.current_term, False)                 # stale candidate
    if term > self.current_term:
        self.current_term, self.voted_for = term, None    # new term: forget old vote
    log_ok = (last_log_term, last_log_index) >= (self.last_log_term(), self.last_log_index())
    if self.voted_for in (None, candidate_id) and log_ok:
        self.voted_for = candidate_id
        self.persist()                                    # must reach disk before replying
        return (self.current_term, True)
    return (self.current_term, False)
```

The key details: a server votes once per term, it must write its vote to disk *before* replying (or a restart could vote twice), and it only votes for candidates whose log is at least as up to date as its own.

**Tools you will actually use.**

| Tool | Notes |
|---|---|
| etcd | Raft-based key-value store; stores Kubernetes state |
| ZooKeeper | Uses its own protocol, ZAB; long used for locks and leader election |
| Consul | Raft-based; service discovery and a key-value store |
| Library implementations | Raft libraries in Go, Rust and Java for building your own replicated service |

**Typical numbers.** Three or five voters, not more: every extra voter adds messages and slows commits. Election timeouts of hundreds of milliseconds, heartbeats a tenth of that. A commit costs one network round trip plus one disk flush, so disk latency often dominates.

**Failure modes to debug.**

- **Split votes** make repeated elections. Random timeouts reduce them.
- **Slow disks** on the leader look like leader failures, and cause needless elections.
- **Network partitions**: the side with a majority carries on; the minority cannot commit anything, which is correct behaviour but looks like an outage.
- **Clock-based locks**: a "lease" that depends on clocks can be violated if a process pauses for a long time. Fencing tokens (a number that increases with every lock grant, checked by the storage) protect against this.
- **Membership changes**: adding or removing servers needs a careful protocol, or two separate majorities can briefly exist.

?? Why must a Raft server write its vote to disk before replying?
- To make the reply smaller.
- *If it restarted and forgot its vote, it could vote for a second candidate in the same term.
- Because disks are faster than memory.
- So that followers can read it.
>> Voting once per term is what stops two leaders being elected in the same term, and it must survive restarts.

## 5
**Origins.** Lamport, Shostak and Pease (1982) posed the Byzantine generals problem: agreement when some participants lie. Lamport's Paxos, written in 1989 and published in 1998 as "The Part-Time Parliament", solved crash-tolerant consensus; "Paxos Made Simple" (2001) explained it again in plain terms. Chubby (Burrows, 2006) brought it to Google's infrastructure as a lock service, and ZooKeeper (Hunt and colleagues, 2010) did the same for the wider industry. Ongaro and Ousterhout (2014) introduced Raft. Castro and Liskov (1999) made Byzantine agreement practical enough to consider real systems.

**Variations.** Egalitarian Paxos (Moraru, Andersen and Kaminsky, 2013) removes the single leader to cut delays across distant data centres. Flexible Paxos (Howard, Malkhi and Spiegelman, 2016) showed that the two groups of servers that must overlap do not both have to be majorities, which allows faster commits at the price of slower elections.

**Blockchains** are consensus among strangers who may cheat, solved with different tools: costly proof of work or staked money in place of trust.

**Bridge to AI.** Long-running agent systems ask for agreement at every step: who owns this task, has this step run, what is the current plan? Durable workflow engines keep that state in a replicated store and replay it after a crash, which only works if that store agrees with itself ([[workflows]], [[state-store]], [[agent-runtime]]). Large training jobs also depend on a small coordination service to track which machines are alive and which checkpoint to resume from. A newer question: when *several AI agents* must settle on a shared answer, they are not crash-tolerant machines but unreliable reasoners that may confidently disagree. Classical consensus does not directly cover that case, and it is an active topic in multi-agent research ([[multi-agent]]).

Open: consensus protocols that are fast across the whole planet, simple enough to implement correctly, and formally verified; and what agreement even means for agents whose errors are not crashes.

?? What did Fischer, Lynch and Paterson (1985) prove?
- That consensus is easy with enough servers.
- *In a fully asynchronous network, no algorithm can guarantee both safety and termination if one machine may crash.
- That Paxos is always faster than Raft.
- That clocks can be perfectly synchronised.
>> Practical protocols therefore keep safety always, and get progress only when the network behaves well enough.

@@ back-of-envelope
say: A back-of-the-envelope estimate is a quick sum with rounded numbers, for traffic, storage, memory or cost, that tells you whether an idea is in the right ballpark before you build it.
mixup: Estimating is not guessing, and it is not sloppy maths. You choose round numbers on purpose, write down every assumption, and aim to be right within a factor of two or three, which is usually enough to say yes, no or "measure it".
real: Enrico Fermi was famous for rough estimates. At the Trinity nuclear test in July 1945 he is recorded as dropping small pieces of paper and watching how far the blast wave pushed them, from which he estimated the explosion at about ten thousand tons of TNT. The measured yield was about twice that. The method, now called a Fermi estimate, gives an answer of the right size from facts you already know.

## 1
How many piano tuners are there in a big city? You cannot look it up in five seconds, but you can reason. Say the city has 3 million people. About one home in twenty has a piano: that is, with 3 people per home, 1 million homes, so 50,000 pianos. A piano needs tuning about once a year, and a tuner can do perhaps 4 a day, for 250 days: 1,000 a year. So, 50 tuners.

The real answer will not be exactly 50, but it will not be 5 or 5,000 either. In two minutes you learned the *size* of the answer.

That is a **back-of-the-envelope estimate**. Engineers do it before building anything: will this fit in memory? Will it cost ten pounds or ten thousand? Is it worth starting at all?

?? What is the goal of a back-of-the-envelope estimate?
- To get the exact answer.
- *To learn the right size of the answer quickly, before spending time or money.
- To avoid doing any maths.
- To impress other people with big numbers.
>> Being within a factor of two or three is usually enough to decide what to do next.

## 2
A **back-of-the-envelope estimate** (also a Fermi estimate) breaks a question into small parts you can guess, rounds each, and multiplies. Errors in different parts often partly cancel, so the total is better than you would expect.

**The recipe.**

1. Write down the question and the unit you want (GB, pounds per day, seconds).
2. Break it into factors you can estimate.
3. Use round numbers: 86,400 seconds in a day is "about 100,000", and a year is about $3 \times 10^7$ seconds.
4. State your assumptions out loud, so someone can correct them.
5. Sanity-check the answer against something you know.

**Sizes first.** Most estimates start from how big things are: how many [[bits]] or bytes each item takes. A character is about 1 byte, a token about 4 characters of English, a photo a few megabytes, a 16-bit number 2 bytes.

**Speeds next.** Memory, disk and network differ by many orders of magnitude, so you need rough numbers for each layer of the [[memory-hierarchy]]: about 100 nanoseconds for main memory, around 100 microseconds for a fast SSD, around half a millisecond for a trip across a data centre, and well over 100 milliseconds between continents.

**Where you meet it.** Before choosing a GPU, an engineer estimates whether a model's weights fit in its memory and how many tokens per second it can produce ([[gpu-sizing]]). Before launching a feature, a product team estimates the cost of each answer ([[cost]], [[unit-economics]]).

**How to think about it.** An estimate is a *filter*. It rules out designs that are 100 times too big or too expensive, so that you spend your real effort on the few that remain. It sits between [[bits]] and [[memory-hierarchy]], which supply the numbers, and [[system-design]], which uses estimates at every turn.

?? Why do errors in a Fermi estimate often partly cancel?
- Because the maths is always exact.
- *Some guessed factors come out too high and others too low, so the product is often closer than any single guess.
- Because small numbers do not matter.
- Because computers correct them.
>> Independent over- and under-estimates tend to offset each other when you multiply.

## 3
**Will a 7-billion-parameter model fit on an 80 GB GPU?**

Weights at 16 bits (2 bytes each): $7 \times 10^9 \times 2 = 14 \times 10^9$ bytes = **14 GB**. Fits easily, with 66 GB to spare. At 8 bits it is 7 GB, at 4 bits about 3.5 GB ([[quantisation]]).

**How much memory does the conversation take?** For one widely used 7B design, there are 32 layers, vectors of 4,096 numbers, and the model stores a key and a value for each token in every layer, 2 bytes each ([[kv-cache]]):

$$2 \times 32 \times 4{,}096 \times 2 \text{ bytes} = 524{,}288 \text{ bytes} \approx 0.5 \text{ MB per token.}$$

A 4,000-token chat: $4{,}000 \times 0.5 \text{ MB} \approx 2$ GB. So with 66 GB spare, about 30 such chats fit at once, before other overheads.

**How fast can it write?** To produce one token, the GPU must read all 14 GB of weights from memory. If the memory delivers about 2 TB per second (an illustrative figure for a current data-centre GPU, [[hbm]]):

$$\frac{14 \text{ GB}}{2{,}000 \text{ GB/s}} = 0.007 \text{ s} \approx 7 \text{ ms per token} \approx 140 \text{ tokens per second.}$$

That is a ceiling for one chat. Serving many chats at once shares each read of the weights between them ([[batching]]), which is why throughput per GPU can be far higher than a single stream.

**How much arithmetic is training?** About $6 \times N \times D$ operations for $N$ parameters and $D$ tokens ([[flops]]). For $N = 7 \times 10^9$ and $D = 10^{12}$ tokens: $6 \times 7 \times 10^9 \times 10^{12} = 4.2 \times 10^{22}$. If a GPU truly delivers $2 \times 10^{14}$ per second, that is $2.1 \times 10^{8}$ GPU-seconds, about 58,000 GPU-hours. On 1,000 GPUs: about 58 hours, if everything goes well.

?? A model has 13 billion parameters stored at 16 bits. About how much memory do the weights alone need?
- 13 GB
- *26 GB
- 52 GB
- 104 GB
>> 13 billion parameters times 2 bytes each is 26 billion bytes.

## 4
**Habits that make estimates reliable.**

- **Carry a small table of numbers in your head.** Orders of magnitude matter more than digits.

| Item | Rough value |
|---|---|
| Seconds in a day / year | $10^5$ / $3 \times 10^7$ |
| Main-memory access | about 100 ns |
| SSD random read | about 100 microseconds |
| Round trip inside one data centre | about 0.5 ms |
| Round trip between continents | 100 to 200 ms |
| Tokens per English word | about 1.3 |
| GPU memory bandwidth, data-centre class | a few TB/s |

(Treat these as ballpark figures, and check the datasheet before you commit money.)

- **Separate the two limits.** Writing speed is usually limited by *memory bandwidth* (reading weights); reading a long prompt is usually limited by *arithmetic*. The **roofline** view (Williams, Waterman and Patterson, 2009) asks which of the two a workload hits first.
- **Estimate cost per answer.** Suppose a price of 3 pounds per million input tokens and 15 per million output tokens (made-up round numbers). An answer with 2,000 tokens in and 500 out costs $2{,}000 \times 3/10^6 + 500 \times 15/10^6 = 0.006 + 0.0075 = 0.0135$ pounds, about 1.4 pence. At a million answers a day, about 13,500 pounds a day. Now you know whether the product can pay for itself.

```python
# A reusable estimate: always print the assumptions with the answer
params, bytes_per = 7e9, 2
weights_gb = params * bytes_per / 1e9
kv_mb_per_token = 2 * 32 * 4096 * bytes_per / 1e6
print(f"weights {weights_gb:.0f} GB, cache {kv_mb_per_token:.2f} MB/token")
```

**Failure modes.** Forgetting that a figure is *peak*, not sustained (real chips often reach 30 to 60 percent of peak arithmetic, see [[mfu]]); mixing bits with bytes, or GB with GiB; ignoring overheads such as activations, fragmentation and safety margins; and trusting one number without a second route to the same answer. A good habit is to estimate twice by different routes: if they differ by 10 times, one assumption is wrong.

**After the estimate, measure.** Estimates tell you where to look. Profiling and load tests tell you the truth ([[profiling]], [[load-testing]]).

?? Why can generating tokens be limited by memory bandwidth rather than arithmetic?
- Because the arithmetic is very slow.
- *Each new token needs all the model's weights to be read from memory, with relatively little maths per byte read.
- Because tokens are stored on disk.
- Because the GPU only has one core.
>> When one stream generates tokens, the GPU spends most of its time moving weights, not multiplying.

## 5
**Origins.** The habit is old; Fermi's name is attached to it from classroom problems he is said to have set about the size of everyday things. In computing, Jeff Dean's list of "numbers every programmer should know", shared in talks around 2009, made latencies for memory, disk and network a common reference. The roofline model (Williams, Waterman and Patterson, 2009) turned the memory-versus-arithmetic question into a simple picture for any chip.

**Estimates shape AI research itself.** Kaplan and colleagues (2020) and Hoffmann and colleagues (2022) used measured runs to fit simple formulas, such as the $6ND$ rule and a best ratio of about 20 tokens per parameter, which let labs predict the cost of a huge run from small ones ([[scaling]], [[compute-optimal]]). Pope and colleagues (2022) worked through, from first principles, how to partition large transformer models across chips to lower the delay and cost of serving, using the same style of reasoning with real hardware numbers.

**Where it goes next.** As AI spending grows, the quick sum becomes a core business skill: cost per task, energy per answer, memory per user ([[cost-per-task]], [[energy]]). New designs complicate the estimates. Mixture-of-experts models store many parameters but use few per token, so memory and speed need separate calculations ([[moe]]). Long contexts make the cache dominate memory. Reasoning models spend many more tokens per question, so cost per answer is no longer fixed ([[test-time-compute]]).

Open: tools that estimate automatically from a model's architecture and a hardware description, and accurate enough to trust; and methods to predict the real behaviour of a system under messy, bursty traffic, where averages mislead.

?? What question does the roofline model (Williams, Waterman and Patterson, 2009) help answer?
- How many pianos a city has.
- *Whether a workload is limited by memory bandwidth or by arithmetic speed.
- How many tokens a word has.
- Which language a program uses.
>> It plots how much work is done per byte moved, showing which limit the workload hits first.

@@ static-types
say: A type says what kind of value a variable holds, such as a whole number, a piece of text or a list of users, so that a checker can catch mismatches before the code ever runs.
mixup: Types are not about making code slower or more bureaucratic, and Python having optional type hints does not mean it checks them while running. The hints are read by separate tools; Python itself mostly ignores them.
real: In September 1999 NASA lost the Mars Climate Orbiter. One team's software produced thruster impulse figures in pound-force seconds, while the navigation software expected newton seconds. The probe passed far closer to Mars than planned and was lost. It was a mismatch of kinds of value, the very sort of mistake that checkers working with typed quantities are built to flag before launch.

## 1
Picture a kitchen where every container has a label: *flour*, *sugar*, *salt*. Someone is about to tip a whole jar into the cake mix. If the jar says "salt", you stop them before the cake is ruined.

Programs have the same problem. A variable might hold a price, a name, or a date. If you add a name to a price, the result is nonsense, but the computer may carry on happily and fail much later, somewhere far from the cause.

**Types** are the labels. You say "this is a whole number" or "this is text". A **type checker** then reads your program without running it, finds the places where a jar of salt is about to go into the cake, and tells you straight away.

?? What does a type checker do?
- Runs the program faster.
- *Reads the code without running it and flags places where the wrong kind of value is used.
- Translates the code into another language.
- Deletes unused variables.
>> It catches mismatches early, before they cause trouble at run time.

## 2
A **type** is a label for a set of values and the things you can do with them. `int` values can be added and compared. `str` values can be joined and searched. Adding an `int` to a `str` makes no sense, and a checker can say so.

**Static versus dynamic.** *Static* checking happens before the program runs, by reading the code. *Dynamic* checking happens while it runs, when the bad operation is attempted. Python is dynamically typed: a wrong type fails only at the moment of use. **Type hints** let you add labels for a separate checker such as mypy or Pyright to read ([[python]]).

**Why it matters.** Large codebases change constantly. Types act as checked documentation: they say what a function takes and returns, and the checker keeps those statements true after every edit ([[linting]], [[testing]]).

**What it is not.** Types do not prove a program is correct. They rule out one class of mistake (wrong kinds of value), not wrong logic, such as returning the cheapest item when you wanted the dearest.

**Where AI meets it.** Machine learning code is full of shapes and number formats that are easy to mix up. And when an agent calls a tool, the tool is described by a typed schema: this argument is a string, that one is an integer between 1 and 10 ([[tool-schemas]], [[structured-output]]).

**How to think about it.** A type is a *small, checkable promise*. The checker's job is to make sure each promise is kept at every point where two parts of the program meet. That is why it builds on [[python]], where hints are optional, and why it leads on to [[linting|linters, formatters and type checks]], which run those promises automatically on every change.

?? Which mistake can a type checker catch, but not a missing test?
- Wrong business logic, such as the wrong discount rate.
- *Passing text to a function that expects a number, in a path that no test happens to run.
- A slow database query.
- A badly worded error message.
>> A checker examines every path in the code, including those no test exercises.

## 3
**Reading a typed function.**

```python
def total(prices: list[float], tax_rate: float) -> float:
    return sum(prices) * (1 + tax_rate)
```

This says: `prices` is a list of decimal numbers, `tax_rate` is a decimal number, and the result is a decimal number.

**Check these calls by hand.**

| Call | Checker says | Why |
|---|---|---|
| `total([10.0, 5.5], 0.2)` | Fine | Matches the labels. |
| `total(15.5, 0.2)` | Error | `15.5` is a `float`, not a `list[float]`. |
| `total(["10", "5"], 0.2)` | Error | The list holds `str`, not `float`. |
| `total([10.0], "20%")` | Error | The tax rate is text. |

The first call computes $(10.0 + 5.5) \times 1.2 = 18.6$.

**The common trap: values that might be missing.** A function that sometimes returns nothing has the type `float | None`. If you then write `result * 2`, the checker objects: `None` cannot be multiplied. You are forced to deal with the missing case before it breaks in production. Tony Hoare, who introduced the null reference in 1965, later called it his "billion-dollar mistake", and this kind of check is the cure.

**Learning step by step.** Add hints to function signatures first, not everywhere. Run the checker, fix what it finds, then turn on stricter settings gradually.

?? A function is declared to return `float | None`. What must the code that calls it do?
- Nothing: the checker ignores `None`.
- *Handle the `None` case before using the result as a number.
- Convert the result to text.
- Call the function twice.
>> The checker treats "might be missing" as a different type from "definitely a number".

## 4
```python
from typing import Literal
from pydantic import BaseModel, Field

class SearchArgs(BaseModel):                 # also the shape of an agent's tool call
    query: str = Field(min_length=1)
    limit: int = Field(default=5, ge=1, le=10)
    order: Literal["newest", "relevance"] = "relevance"

args = SearchArgs.model_validate_json('{"query": "refund policy", "limit": 3}')
print(SearchArgs.model_json_schema())        # JSON Schema to hand to a model as the tool's description
```

Two different checks are at work here. The **static** checker (mypy, Pyright) reads your code and finds mismatches without running it. The **runtime** validator (Pydantic) checks real incoming data, which no static tool can see, such as JSON sent by a model or a user. Production AI code needs both: static types for your own code, validation at the edges where data comes in.

**Practical settings.**

| Choice | Typical practice |
|---|---|
| Strictness | Start gradual; turn on `strict` for new modules |
| Untyped third-party code | Install stub packages, or mark the boundary `Any` and wrap it |
| `Any` | Treat as an escape hatch: it switches checking off at that point |
| CI | Run the checker on every pull request ([[ci-cd]]) |
| Tensor shapes | Libraries such as jaxtyping annotate array shapes, checked at run time |

**Typed tool descriptions for agents.** A tool schema lists argument names, types and allowed values. A model sees it in its prompt, and the platform validates the model's reply against it before running anything ([[tool-use]], [[mcp]]). Some inference servers go further and *constrain* generation so that only tokens matching the schema can be produced (guided decoding, [[structured-output]]).

**Failure modes.** `Any` leaking through a codebase and quietly disabling checks; casts and `# type: ignore` comments that hide real bugs; hints that drift from reality because nobody runs the checker; and over-specific types that make simple code painful.

?? Why do AI applications need runtime validation as well as static type checking?
- Static checking does not work with Python.
- *Data from models and users arrives while the program runs, so only a runtime check can inspect it.
- Runtime validation is faster.
- Types are only for documentation.
>> A static checker reads your code, not the actual JSON a model sends tomorrow.

## 5
**Origins.** Python's type hints were specified in PEP 484 (van Rossum, Lehtosalo and Langa, 2014), building on the mypy checker created by Jukka Lehtosalo. Siek and Taha (2006) gave the theory of **gradual typing**, which lets typed and untyped code mix safely, the idea behind hints, TypeScript and similar systems. Pierce's textbook *Types and Programming Languages* (2002) is the standard introduction to the theory.

**Types and language models.** Willard and Louf (2023) showed how to turn a grammar or schema into a machine that tells a model, token by token, which tokens are still allowed, so output is guaranteed to fit the structure. Mundler and colleagues (2025) extended this to code, constraining generation so that programs are type-correct, and found that it reduced compile errors in generated code. In the other direction, language models are now used to *write* type annotations and to fix type errors, with the checker as the judge.

**Why it matters for agents.** An agent is software that decides which functions to call. The more precisely tools are typed, the less room for a wrong call, and the easier it is to check a model's proposed action before it runs ([[tool-use]], [[guardrails]]). Typed interfaces turn "the model might do anything" into "the model can only do these specific things".

**Deeper.** The Curry-Howard correspondence links types to logical statements and programs to proofs, which is the basis of proof assistants such as Lean and Coq ([[theorem-proving]], [[verification]]).

Open: how much of a program's meaning can be expressed in types that people will actually write; whether models can be trusted to write the specifications as well as the code; and tensor-shape checking that is both precise and pleasant to use.

?? What problem did Willard and Louf (2023) address?
- Making models bigger.
- *Forcing a model's output to follow a grammar or schema by allowing only valid next tokens.
- Translating Python to Java.
- Reducing the price of GPUs.
>> At each step, only tokens that keep the output valid are permitted, so the structure is guaranteed.

@@ refactoring
say: Refactoring means improving the structure of code in small safe steps without changing what it does, often by applying patterns that others have found work.
mixup: Refactoring is not rewriting from scratch, and it is not adding features. If behaviour changes, it is not refactoring. The whole point is that, from the outside, nothing changes, which is why tests matter so much.
real: Martin Fowler's book Refactoring: Improving the Design of Existing Code, first published in 1999, collected a catalogue of small behaviour-preserving changes, each with a name and step-by-step instructions. It built on earlier academic work, including William Opdyke's doctoral thesis on refactoring object-oriented frameworks (1992), and the practice of the Smalltalk community. A second edition appeared in 2018, with examples in JavaScript.

## 1
Think of tidying a messy workshop while the shop stays open. You do not close for a month and rebuild. You move one box, label one drawer, put the hammers together. After each small move, you check that customers can still get what they need.

**Refactoring** is tidying code like that. The program should do exactly what it did before, but be easier to read and change: clearer names, shorter pieces, no copy-and-paste. You work in small steps, and after each step you check that nothing broke.

Why bother? Because code is read far more than it is written, and messy code makes every future change slower and riskier.

?? What should be different after a refactoring?
- What the program does.
- *How the code is organised, while its behaviour stays the same.
- The programming language.
- The number of customers.
>> Refactoring changes structure, not behaviour.

## 2
**Refactoring** is a series of small changes to the internal structure of code that leave its observable behaviour unchanged. Typical moves:

- **Rename** something so its purpose is clear.
- **Extract function**: take a block of code and give it a name.
- **Remove duplication**: replace copied code with one shared piece.
- **Replace a long conditional** with separate, named cases.

**Why it matters.** Software gets harder to change over time unless people tend it. Neglected structure becomes [[tech-debt|technical debt]]: each shortcut makes the next change slower. In machine learning projects, the model is often a small part of the code, surrounded by large amounts of glue that needs the same care.

**Design patterns** are named solutions to problems that keep recurring: *strategy* (swap one algorithm for another), *adapter* (make one interface look like another), *factory* (centralise how objects are created). The book *Design Patterns* (Gamma, Helm, Johnson and Vlissides, 1994) catalogued 23. They give teams a shared vocabulary, and they are often the *destination* of a refactoring.

**What it is not.** It is not a rewrite, a bug fix or a new feature. Mixing them makes it impossible to tell which change caused a problem.

**How to think about it.** A refactoring is only as safe as your ability to *notice* a mistake. That is why it needs [[testing|tests]]: they are the alarm that rings the moment behaviour changes. Without tests, you are not refactoring, you are hoping. The payoff is a smaller [[tech-debt|debt]], and a codebase that people and AI coding tools can both change with confidence ([[coding-agents]]).

?? Why is a test suite so important before refactoring?
- It makes the code shorter.
- *It tells you immediately if a change has altered behaviour.
- It replaces the need for good names.
- It speeds up the program.
>> Refactoring promises unchanged behaviour, and tests are how you check that promise.

## 3
**One refactoring by hand: extract function.**

Before:

```python
def invoice_total(items, is_member):
    total = 0
    for price, qty in items:
        total += price * qty
    if is_member:
        total = total - total * 0.1
    if total > 100:
        total = total - 5
    return total
```

After:

```python
def invoice_total(items, is_member):
    subtotal = sum(price * qty for price, qty in items)
    after_member = apply_member_discount(subtotal, is_member)
    return apply_bulk_discount(after_member)

def apply_member_discount(total, is_member):
    return total - total * 0.1 if is_member else total

def apply_bulk_discount(total):
    return total - 5 if total > 100 else total
```

**Prove it by a worked case.** `items = [(30, 2), (20, 3)]`, `is_member = True`.

| Step | Before | After |
|---|---|---|
| Subtotal | $30 \times 2 + 20 \times 3 = 120$ | 120 |
| Member discount | $120 - 12 = 108$ | $120 - 12 = 108$ |
| Over 100? | yes: $108 - 5 = 103$ | yes: 103 |

Same result: 103. The discount line is copied exactly on purpose. Writing `total * 0.9` looks like the same thing but is not: for a total of 13 it gives 11.700000000000001 where the old line gives 11.7, because 0.1 and 0.9 are not exact in binary ([[floating-point]]). For the same reason the example keeps prices in whole numbers, since on Python 3.12 and later `sum()` adds decimals more carefully than a `+=` loop and can differ in the last digit.

Run a few more cases (a non-member; a total of exactly 100; an empty list). A **characterisation test** records what the old code does today, even if you are unsure it is right, so that refactoring cannot change it by accident.

**The rhythm.** Change one small thing. Run the tests. If green, continue; if red, undo that one step. Small steps mean a failure always points to the last thing you did.

?? In the example, why do we compare the old and new code on several inputs, such as a total of exactly 100?
- Because the new code is shorter.
- *Boundary cases are where a careless refactoring is most likely to change behaviour.
- Because 100 is a special number in Python.
- To test the speed.
>> The `> 100` rule sits right at the edge, so exactly 100 checks that the new code treats it the same way.

## 4
**A workflow practitioners use.**

1. Get the code under tests (write characterisation tests if needed; Feathers, 2004).
2. Make one small change; run tests; commit.
3. Keep refactoring commits separate from feature commits, so a reviewer can read each as "no change in behaviour" ([[git]], [[code-review]]).
4. Run linters and type checks on every step ([[linting]], [[static-types]]).

**Smells that suggest a refactoring.**

| Smell | Typical move |
|---|---|
| Long function | Extract function |
| Same code in two places | Extract and share |
| Function with many parameters | Group into an object |
| Giant if/elif chain on a type | Replace with separate classes or a lookup table |
| A change in one place forces changes in many | Move code so related things sit together |

**Trouble spots in machine learning code.** Typical ones: notebooks that mix data loading, training and plotting; configuration scattered through the code; and model-specific logic repeated per project. Refactoring splits them into functions with clear inputs and outputs, so that data preparation, training and evaluation can each be tested ([[ml-tests]], [[train-serve-skew]]).

**At scale.** Wright and colleagues (2013) described ClangMR, Google's tool for automated, large-scale refactoring of C++ across a huge codebase: a change is written once as a program, applied everywhere, and verified by the existing tests. Tools like this show the pattern: **automate the mechanical edit, rely on tests to check it, keep humans reviewing.**

**Failure modes.** Refactoring without tests; "big bang" refactors that sit unmerged for weeks and conflict with everyone else's work; tidying code that is never touched (no payoff); and over-engineering with patterns the problem did not need.

?? Why should a refactoring be committed separately from a new feature?
- Git does not allow mixing them.
- *A reviewer can then read the refactoring as "no behaviour change", and any later bug points to one kind of change.
- It makes the code run faster.
- Features cannot be tested.
>> Keeping the two apart makes both the review and any later debugging much easier.

## 5
**Origins.** The idea grew from object-oriented programming communities in the 1980s and 1990s. Opdyke's thesis (1992) gave conditions under which a refactoring preserves behaviour. Fowler's book (1999) made it a daily practice. Gamma and colleagues (1994) gave patterns names.

**Why it matters more with AI.** Sculley and colleagues (2015) argued that real machine-learning systems accumulate hidden technical debt, much of it in glue code, pipeline jungles and unused experimental paths, which is exactly the mess that refactoring tackles ([[tech-debt]]). Today, coding agents can propose large changes quickly ([[ai-coding]], [[coding-agents]]). That makes the old disciplines more valuable, not less: a fast tool that produces a 3,000-line change is only useful if tests and reviewers can confirm that nothing has been broken. Benchmarks such as SWE-bench (Jimenez and colleagues, 2023) test whether models can resolve real issues from open-source projects, and results depend heavily on the quality of the tests that decide success.

**Open questions.**

- Can an agent refactor safely when the test suite is thin, and can it write the missing tests first?
- How do you review a large automated change? Reviewers tire; checks should be mechanical wherever possible, such as proving that an automated edit only touches what it claims to.
- Do models tend to *add* code rather than simplify it? Studies of AI-assisted coding are still young, and the effect on long-term structure is not settled.

Open: how to measure whether a refactoring really improved a design, rather than merely changed its look.

?? What did Sculley and colleagues (2015) argue about machine-learning systems?
- They never need maintenance.
- *They collect hidden technical debt, much of it in glue code and unused experimental paths.
- They are always easier to maintain than ordinary software.
- Their code should not be tested.
>> The model is a small part of a real ML system; the surrounding code is where the debt piles up.

@@ web-basics
say: A web page has three layers: HTML gives it structure, CSS gives it looks, and JavaScript gives it behaviour, and the browser puts them together on your screen.
mixup: The web is not the same thing as the internet, and a web page is not a finished picture sent from a server. The server sends instructions, and your browser builds the page from them and keeps running code on it afterwards.
real: In March 1989 Tim Berners-Lee, then working at CERN, wrote a proposal for linking documents across the lab's computers. By the end of 1990 the first web server and browser were running on his NeXT computer, and in August 1991 he announced the software to the wider world. In 1995 Brendan Eich, at Netscape, created JavaScript in about ten days to let pages respond to people. Cascading Style Sheets were proposed by Hakon Wium Lie in 1994. Today the same three layers run almost every website and AI chat interface.

## 1
A house has three layers of design. First, the **frame**: walls, doors, rooms. Then the **decoration**: colours, curtains, furniture. And last, the **wiring**: switches, lights, a doorbell that rings when you press it.

A web page has the same three layers.

- **HTML** is the frame. It says: this is a heading, this is a paragraph, this is a picture, this is a button.
- **CSS** is the decoration. It says: headings are large and blue, the button is round, the text sits in the middle.
- **JavaScript** is the wiring. It says: when the button is pressed, do this.

Your **browser** is the builder. It receives the instructions from a server, then builds the page you see, and keeps the wiring working while you use it.

?? Which layer decides what happens when you press a button?
- HTML
- CSS
- *JavaScript
- The server's hard drive
>> JavaScript is the layer that responds to clicks, typing and other events.

## 2
**HTML** (HyperText Markup Language) describes the *structure* of a page with **tags** that nest inside each other: a page contains a heading, which contains text, followed by a list, and so on. **CSS** (Cascading Style Sheets) describes *appearance*: rules that choose elements and set their colour, size and position. **JavaScript** is a programming language that runs inside the browser and changes the page while you use it.

**What the browser does.**

1. Asks a server for the page over [[http-json|HTTP]] and receives the HTML text.
2. Reads the HTML and builds a tree of elements, the **DOM** (Document Object Model).
3. Fetches the CSS and works out how each element looks.
4. Draws the page.
5. Runs JavaScript, which can change the DOM, and react to clicks. It often fetches more data, as JSON, without reloading the page.

**Where you meet it.** Nearly every AI product is a web app: the chat box, the streamed reply and the buttons run in your browser, while the model runs on a server ([[ai-frontends]]).

**What it is not.** The browser is not the internet, and HTML is not a programming language: it describes, it does not compute.

**How to think about it.** The page is a *tree that can be edited*. HTML makes the first tree, CSS decorates it, JavaScript rearranges it. This idea sits on top of [[http-json]], which brings the page and its data, and underneath [[ai-frontends]], where a chat reply is simply new text added to the tree. AI agents that use websites see the same tree ([[computer-use]]).

?? What is the DOM?
- A server that stores pages.
- *The browser's tree of page elements, which JavaScript can read and change.
- A type of image file.
- A security rule.
>> The DOM is how the page lives in memory, and how scripts and styles find the parts they work on.

## 3
**A tiny page, read by hand.**

```html
<h1 id="title">Hello</h1>
<p class="note">Welcome to the page.</p>
<button id="go">Click me</button>

<style>
  p { color: grey; }
  .note { color: blue; }
</style>

<script>
  document.getElementById("go").onclick = () => {
    document.getElementById("title").textContent = "You clicked!";
  };
</script>
```

**Step 1: the tree.** The browser builds a `body` whose visible children are `h1`, `p` and `button`, plus the `style` and `script` elements, which show nothing themselves.

**Step 2: which colour is the paragraph?** Two rules match the `<p>`: `p { color: grey }` and `.note { color: blue }`. CSS picks the more *specific* one. An element selector counts less than a class selector, so `.note` wins: the text is **blue**. Roughly, specificity is compared as (ids, classes, elements): `.note` is (0, 1, 0) and `p` is (0, 0, 1), and (0, 1, 0) is greater. If the rules tie, the one written later wins. That is the "cascade".

**Step 3: the click.** The script finds the button by its `id`, and says: when clicked, find the heading and replace its text. Click, and "Hello" becomes "You clicked!". No new page came from the server; the browser changed its own tree.

**Why "cascading" matters.** Styles flow down from parents to children (a font set on `body` applies to everything inside) and conflicts are settled by specificity and order.

?? In the example, the paragraph is blue, not grey. Why?
- Because `.note` is written after `p`.
- *Because the class selector `.note` is more specific than the element selector `p`.
- Because blue is the default.
- Because JavaScript changed it.
>> Specificity (0, 1, 0) beats (0, 0, 1), regardless of order.

## 4
**What happens between typing a web address and seeing the page.** DNS finds the server's address; the browser opens a secure connection ([[dns-tls]]); sends an HTTP request; receives HTML; parses it; fetches linked CSS, scripts and images; builds the DOM and a second tree for layout; paints. Slow steps include large scripts, images without a set size (which cause the page to jump), and requests that block the rest.

**How an AI chat app works in a browser.**

```javascript
const res = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages })
});
const reader = res.body.getReader();
const decoder = new TextDecoder();
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  output.textContent += decoder.decode(value, { stream: true });  // append as it arrives
}
```

The browser sends JSON, then reads the reply in pieces as the model writes it, adding each piece to the page ([[streaming]], [[websockets]]).

**Frameworks.** Libraries such as React, Vue and Svelte let you describe what the page should look like for the current data, and update the DOM for you. Server-side rendering sends finished HTML first, for speed and search engines, then lets JavaScript take over.

**Security basics** ([[web-security]]).

- **Same-origin policy**: a page's scripts cannot freely read data from other sites.
- **Cross-site scripting (XSS)**: if you insert untrusted text as HTML, an attacker's script can run. With model output, render as text or sanitise it, since a model can be tricked into producing harmful markup.
- **Cookies and tokens** prove who you are, and must be protected.

**Debugging.** Open the browser's developer tools (usually F12): *Elements* shows the DOM and the CSS that applies, *Network* shows each request and its timing, *Console* shows script errors.

?? Why should an AI chat interface avoid inserting model output into the page as raw HTML?
- It would make the text too large.
- *Model output can contain harmful markup or scripts, which would then run in the user's browser.
- HTML cannot show text.
- It would stop streaming.
>> Untrusted text treated as HTML is a classic route for cross-site scripting attacks.

## 5
**Agents on the web.** Websites were built for human eyes. Benchmarks measure how well AI agents can use them: WebArena (Zhou and colleagues, 2023) gives agents realistic self-hosted sites, such as shops and forums, and checks whether tasks are done; Mind2Web (Deng and colleagues, 2023) collected tasks across many real websites; early results showed agents far behind people, and the gap has narrowed since. Some agents read the page's DOM or its accessibility tree (the structure made for screen readers); others look at screenshots and click by position ([[computer-use]]).

**Pages written for agents.** If agents are a new kind of visitor, sites may expose clearer structure: descriptive labels, plain-text versions, and direct interfaces ([[apis]], [[mcp]]). Good accessibility turns out to help both people using screen readers and machines.

**Risk.** A web page can contain text aimed at an agent, such as hidden instructions telling it to leak data. Reading untrusted pages while holding access to private data and the ability to act is a dangerous combination ([[prompt-injection]], [[lethal-trifecta]]).

**Where the platform is going.** Browsers gain more capabilities each year: running models locally through WebAssembly and WebGPU, and real-time audio and video ([[local-models]]). Interfaces generated on the fly by a model, instead of designed in advance, are an active experiment ([[ai-frontends]]).

Open: how to give agents reliable and safe ways to use sites built for people, and whether the web's structure will bend to suit them.

?? What do benchmarks such as WebArena (2023) measure?
- How fast browsers draw pages.
- *Whether AI agents can complete realistic tasks on websites.
- How many websites exist.
- How well models write CSS.
>> They set tasks such as shopping or posting on forums and check whether the agent finishes them.

@@ websockets
say: A WebSocket is a connection that stays open after it is made, so the server and the browser can each send messages whenever they like, which is what live updates and streamed replies need.
mixup: A WebSocket is not "faster HTTP" and it is not needed for every live feature. Ordinary HTTP can stream a reply, and one-way streaming of a chatbot answer is often done without WebSockets. They shine when both sides need to talk freely at any moment.
real: The WebSocket protocol was standardised in December 2011 as RFC 6455, by Ian Fette and Alexey Melnikov, so that browsers and servers could keep a two-way channel open. In October 2024 OpenAI released its Realtime API for low-delay speech conversations with a model, which used a WebSocket connection to let an app send audio and receive audio as the conversation goes on.

## 1
Ordinary web browsing is like sending letters. You write a request, the server writes back, and the conversation is over. If you want to know whether there is news, you have to send another letter.

A **live connection** is like a phone call. Once it is connected, either side can speak at any moment, with no need to ring again. The server can say "a new message just arrived!" the instant it happens.

That is how a chat shows words as they are written, a game shows other players moving, and a voice assistant listens and talks back in real time. The standard way to make this phone call between a browser and a server is the **WebSocket**.

?? What is the main difference between ordinary web requests and a WebSocket?
- WebSockets are always encrypted.
- *A WebSocket stays open, so either side can send a message at any time.
- Ordinary requests are faster.
- WebSockets only carry pictures.
>> The connection is made once and kept alive, instead of one request and one reply each time.

## 2
A **WebSocket** is a long-lived, two-way connection between a browser and a server. It begins life as an ordinary HTTP request ([[http-json]]), asking the server to *upgrade* the connection. If the server agrees, the same underlying connection stays open, and from then on both sides send small **messages** in either direction.

**Why it exists.** Plain HTTP is *request and response*: the server cannot start a conversation. Workarounds such as asking over and over ("polling") waste effort and add delay. WebSockets remove the wait.

**Where you meet it.**

- **Chat and streaming replies**: words appear as the model produces them ([[streaming]]).
- **Voice assistants**: audio flows both ways, with the model able to be interrupted.
- **Live dashboards, collaborative editing, multiplayer games**.

**What it is not.** It is not needed to stream *one-way* text: Server-Sent Events, a simple streaming format over normal HTTP, work well for that, and many chatbot APIs use it. WebSockets are the choice when the browser also needs to send often, such as microphone audio.

**How to think about it.** A WebSocket is a *pipe that stays open*. The hard part of live apps is not opening the pipe but looking after it: keeping it alive, noticing when it breaks, and working out where each message should go. It builds on [[http-json]] for the handshake and message format, and it is what [[ai-frontends]] use for real-time features. Voice and video agents depend on how quickly messages cross that pipe ([[latency]]).

?? When might Server-Sent Events be a better choice than a WebSocket?
- When you need audio from the browser to the server.
- *When the server only needs to push a stream of text to the browser, such as a chatbot's reply.
- When you need to avoid HTTP altogether.
- Never.
>> One-way streaming over plain HTTP is simpler, and passes through most networks without trouble.

## 3
**The handshake, by hand.** The browser sends a normal HTTP request:

```
GET /chat HTTP/1.1
Host: example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13
```

The server proves it understood by combining the browser's random key with a fixed string defined in the standard, taking a SHA-1 hash, and sending it back in base64:

```
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

Status **101** means "we are now speaking a different protocol". This key-and-answer example is the one given in RFC 6455 itself. It is not a password; it only confirms that the server really speaks WebSocket and is not an old server repeating a request.

**A message on the wire.** The browser sends the text "Hi". The frame is, in hexadecimal:

`81 82 37 fa 21 3d 7f 93`

| Bytes | Meaning |
|---|---|
| `81` | final fragment (the top bit) + type "text" (1) |
| `82` | "masked" bit set + length 2 |
| `37 fa 21 3d` | a random 4-byte mask |
| `7f 93` | "Hi" combined with the mask |

To decode: "H" is 0x48, and $0x7f \oplus 0x37 = 0x48$. "i" is 0x69, and $0x93 \oplus 0xfa = 0x69$. The whole message cost 8 bytes. A typical HTTP request header is hundreds of bytes, so after the handshake the overhead per message is tiny.

?? In the frame above, why does a two-letter message take 8 bytes?
- Each letter takes four bytes.
- *Two bytes of header, four bytes of mask and two bytes of masked text.
- The handshake is repeated each time.
- Two bytes are for the password.
>> 2 + 4 + 2 = 8 bytes: the framing is very light compared with sending a whole HTTP request each time.

## 4
**Browser side and server side.**

```javascript
const ws = new WebSocket("wss://example.com/chat");     // wss = encrypted, like https
ws.onopen    = () => ws.send(JSON.stringify({ type: "hello" }));
ws.onmessage = (e) => { const msg = JSON.parse(e.data); show(msg); };
ws.onclose   = () => scheduleReconnect();
```

```python
# Python server using the websockets library
import asyncio, websockets
async def handler(ws):
    async for message in ws:
        await ws.send(f"echo: {message}")
async def main():
    async with websockets.serve(handler, "0.0.0.0", 8765):
        await asyncio.Future()                 # run forever
asyncio.run(main())
```

**Choosing a transport.**

| Option | Direction | Good for | Watch out for |
|---|---|---|---|
| Plain request | Request then reply | Normal pages, short calls | No live updates |
| Server-Sent Events | Server to browser | Streaming model text | One-way only |
| WebSocket | Both ways | Chat apps, collaboration, audio | State to manage; harder to scale |
| WebRTC | Both ways, peer to peer | Low-delay voice and video | Complex setup |

**What goes wrong in production.**

- **Silent drops**: phones change network and routers close idle connections without telling anyone. Send periodic *ping* messages, and reconnect with a growing delay between tries.
- **Lost messages on reconnect**: give messages numbers, so a client can say "I last saw number 41".
- **Scaling**: each open connection holds memory on one server, so a load balancer must keep a client on the same server or share state ([[load-balancing]], [[state-store]]).
- **Backpressure**: a fast sender can swamp a slow receiver; watch buffer sizes.
- **Security**: check the origin of the request, authenticate on connect, and encrypt with `wss` ([[web-security]]).

**Latency targets for voice.** People take turns in conversation with gaps of roughly 200 milliseconds (Stivers and colleagues, 2009). Voice agents therefore work to keep the whole loop, from the end of your speech to the start of the reply, near a few hundred milliseconds. Every network hop, every speech-to-text and text-to-speech step counts, so audio is sent in small chunks the moment it exists ([[speech]]).

?? Why should a WebSocket application number its messages?
- To make messages smaller.
- *So that after a dropped connection, a client can ask for everything after the last message it saw.
- Because the standard requires it.
- To stop the browser from caching them.
>> Connections drop silently, so a way to resume without losing or repeating messages is a basic need.

## 5
**The standard.** Fette and Melnikov (2011) specified the protocol; the masking of client messages was added to stop malicious scripts from tricking old network equipment into misreading traffic. Later work includes WebTransport, built on the QUIC protocol, which offers several independent streams over one connection so that one lost packet does not hold up the others.

**For AI.** Streaming text from a model usually travels over Server-Sent Events. Real-time speech is different: it needs input and output at once, with the ability to interrupt. OpenAI's Realtime API (2024) offers WebSocket and WebRTC connections for this; other providers offer similar streaming interfaces. Research on full-duplex spoken dialogue, such as Moshi (Defossez and colleagues, 2024), builds models that listen and speak at the same time, rather than waiting for a turn to end, which puts new demands on the connection beneath ([[speech]], [[multimodal]]).

**Agents.** Long-running agents benefit from channels to push progress, ask for approval and take interrupts while they work ([[human-in-loop]], [[long-running]]). Protocols for connecting agents to tools, such as MCP, have moved towards streamable HTTP, partly to keep servers simple to scale ([[mcp]]).

**Trade-off at scale.** A million open connections mean a million pieces of state to keep alive, while stateless HTTP is easy to spread across machines. Much current engineering lies in finding the minimum state a live session needs.

Open: how to reach human-like conversational timing across unreliable mobile networks; how to design interfaces where a model can be interrupted gracefully; and standard ways for agents to speak to other agents in real time ([[a2a]]).

?? Why do voice agents work to keep delay to a few hundred milliseconds?
- Because browsers cannot wait longer.
- *People in conversation leave gaps of about 200 milliseconds, and longer pauses feel unnatural.
- Because audio files must be small.
- Because WebSockets time out after one second.
>> Natural turn-taking sets the target, and every network and processing step uses up some of that budget.

@@ transistors
say: A transistor is a tiny switch with no moving parts, made from silicon and controlled by electricity, and a modern chip holds tens of billions of them.
mixup: A transistor is not a tiny wire or a tiny battery. It is a switch that one signal controls, and computing comes from wiring huge numbers of such switches together. Also, "a smaller transistor" is no longer a literal measurement: process names such as "3 nanometre" are marketing labels, not the size of any one part.
real: The transistor was invented at Bell Labs in December 1947 by John Bardeen and Walter Brattain, with William Shockley leading the group. The three shared the 1956 Nobel Prize in Physics. In 1959, at the same lab, Mohamed Atalla and Dawon Kahng made the first working MOSFET, the kind of transistor that fills nearly every modern chip. NVIDIA's H100 AI chip, announced in 2022, holds about 80 billion transistors.

## 1
Think of a tap. Turn the handle and water flows; turn it back and it stops. A small effort at the handle controls a large flow.

Now picture a tap with no handle you can touch, one that you turn on and off with a tiny electric signal. It has no moving parts, nothing to wear out, and it can click on and off billions of times every second. Better still, it is so small that you could fit tens of billions of them on a chip the size of a postage stamp.

That is a **transistor**. Its two states, on and off, are the 1 and 0 of every computer. A chip wires its switches together so that the *state of some switches controls other switches*. Out of that simple trick come adding, remembering, and finally running a language model.

?? What makes a transistor useful as a building block of computers?
- It stores a large amount of electricity.
- *It is a switch controlled by an electrical signal, so signals can control other signals.
- It makes light.
- It can move by itself.
>> One signal switching others on and off is the basis of all digital logic.

## 2
A **transistor** is a switch with three connections. In the common type, the **MOSFET**, they are the *source*, the *drain* and the *gate*. A voltage on the gate decides whether current can flow between source and drain. Gate high: on. Gate low: off.

**Semiconductors.** Silicon is neither a good conductor nor a good insulator. Adding tiny amounts of other elements (**doping**) makes it carry current by electrons (n-type) or by "holes", missing electrons (p-type). Putting regions of each type next to each other, with a thin insulating layer under the gate, makes the switch.

**Why it matters.** Every bit in a computer ([[bits]]) is held by switches, and every operation is performed by them. More transistors, running faster and using less energy, has been the main driver of computing progress for 60 years. Modern AI chips, GPUs and accelerators ([[gpu]], [[ai-chips]]) pack tens of billions of them.

**What it is not.** A transistor is not a processor. A single one cannot compute anything useful; it is the atom from which gates, adders, memories and cores are built ([[cpu]]).

**How to think about it.** A transistor is a *tap for electrons that another signal controls*. Join two taps in series and you get "A AND B"; join them in parallel and you get "A OR B". From there it leads upward to the [[cpu|processor]] and to the exotic hardware of [[qubit-hardware|qubits]], which also begins with controlling matter at the nanometre scale. For AI, the bridge is this: the cost of training and running a model is, in the end, counted in switch flips, which use energy and give off heat ([[energy]], [[flops]]).

?? In a MOSFET, what does the gate do?
- It stores a bit permanently.
- *It uses a voltage to decide whether current can flow from source to drain.
- It connects the chip to the internet.
- It cools the chip.
>> The gate is the control input of the switch.

## 3
**Building a gate by hand.** In modern chips, logic uses **CMOS**: pairs of p-type and n-type transistors. A **NAND gate** (output is 0 only if both inputs are 1) takes four transistors: two p-type in parallel connecting the output to the supply, and two n-type in series connecting it to ground.

| A | B | Which path conducts | Output |
|---|---|---|---|
| 0 | 0 | p-type path (either p-type is on) to the supply | 1 |
| 0 | 1 | p-type path | 1 |
| 1 | 0 | p-type path | 1 |
| 1 | 1 | both n-types on: path to ground | 0 |

NAND is *universal*: any logic can be built from NAND gates alone. For example, NOT is a NAND with both inputs tied together; AND is NAND followed by NOT.

**Counting.** A 1-bit adder (full adder) needs roughly 28 transistors in a classic CMOS design. A 32-bit addition therefore needs on the order of $32 \times 28 \approx 900$ transistors, a tiny share of a chip's 80 billion.

**Density.** The H100 chip has about $80 \times 10^9$ transistors on a die of about 814 mm². That is $80 \times 10^9 / 814 \approx 98$ million per square millimetre. Each square millimetre holds more switches than a typical 1970s computer chip held in total.

**Where energy goes.** Each time a gate switches, it charges and discharges a tiny capacitance. The power is about

$$P \approx \alpha \, C \, V^2 f$$

where $\alpha$ is the fraction of gates switching, $C$ the capacitance, $V$ the supply voltage and $f$ the clock speed. Halve the voltage and power falls to a quarter. That square is the reason lower voltage has been the key to efficiency.

?? If the supply voltage of a chip is halved, with everything else the same, what happens to its switching power?
- It halves.
- *It falls to a quarter.
- It doubles.
- It stays the same.
>> Power depends on the square of the voltage, so half the voltage gives one quarter of the power.

## 4
**Design generations.**

| Era | Transistor design | Why it changed |
|---|---|---|
| 1960s to 2000s | Planar MOSFET | Shrink everything each generation |
| 2011 onwards | FinFET: the channel stands up like a fin, with the gate wrapped on three sides | Better control of leakage at small sizes |
| 2022 onwards | Gate-all-around ("nanosheet") | Gate wraps the channel fully |
| Research and early plans | Stacked p and n devices; 2D materials | More density and control |

**Moore's law and its partner.** Gordon Moore (1965, revised 1975) observed that the number of components on a chip doubled about every one to two years. For decades, Dennard scaling (Dennard and colleagues, 1974) said that as transistors shrank, voltage and size fell together, so power *density* stayed constant: smaller meant faster and no hotter. Dennard scaling broke down around the mid-2000s, because leakage current stopped falling. Clock speeds stalled near a few GHz. Since then, performance has come from parallelism: many cores, and chips built for massive parallel arithmetic such as GPUs.

**Why AI hardware looks the way it does.**

- **Energy is dominated by moving data.** Horowitz (2014) estimated, for a 45 nm process, that fetching a number from off-chip memory costs hundreds of times or more the energy of adding two numbers. So AI chips put memory close to the arithmetic units, stack memory beside the processor ([[hbm]]) and use short number formats ([[floating-point]], [[quantisation]]).
- **Heat limits clocks, not transistor counts.** Many transistors sit idle at any moment ("dark silicon") because the chip could not cool them all if switched together.
- **Reticle limit.** A single chip cannot exceed the size of the exposure field of the lithography machine, roughly 800 mm². Bigger designs combine several dies in one package ([[interconnects]]).
- **Cost.** A cutting-edge fabrication plant costs many billions, and the most advanced lithography uses extreme ultraviolet light.

**Failure modes.** Leakage, hot spots, wear from heat and electric fields (ageing), and tiny manufacturing variations that make some transistors slower than others. Chips are tested, sorted into speed grades, and designed with margins.

?? Why have chips shifted from higher clock speeds to more parallelism since the mid-2000s?
- Because software became simpler.
- *Dennard scaling broke down, so faster clocks produced too much heat, but more transistors kept arriving.
- Because transistors stopped getting smaller altogether.
- Because clock speeds are illegal above 3 GHz.
>> Power density stopped staying constant, so extra transistors were spent on parallel units rather than faster clocks.

## 5
**History in brief.** Bardeen, Brattain and Shockley (1947 to 1948) at Bell Labs; Atalla and Kahng (1959) for the MOSFET; integrated circuits by Kilby and by Noyce (1958 to 1959). Intel's 4004 microprocessor (1971) held about 2,300 transistors. Moore's 1965 article predicted the doubling trend that guided the industry for decades.

**Is the end near?** Theis and Wong (2017) argued that classic scaling was ending, and that the future lies in better architectures, new materials and devices, and integration of memory and logic, rather than shrinking alone. Today, gains come from several directions: new transistor shapes, power delivered from the back of the chip, advanced packaging that stacks dies ([[chip-design]]), and chips designed for one job, such as matrix multiplication.

**Energy as the constraint on AI.** The cost of AI is increasingly limited by power and cooling: data centres are sized in megawatts ([[datacentres]], [[energy]]). Research aims at far lower energy per operation: very low-precision arithmetic, sparsity, computing in or near memory, analogue and optical approaches, and chips shaped to specific model designs. Whether any of these beats steady progress with digital transistors is unproven.

**Beyond switches.** Quantum computers replace the bit-holding switch with a qubit, and need very different devices ([[qubit-hardware]]). They are not a replacement for transistors in general; they target particular problems.

Open: what comes after silicon scaling, how to keep improving energy efficiency by many times as simple shrinking ends, and how to build much larger systems without the data movement costing more than the arithmetic.

?? What did Horowitz (2014) highlight about energy in computing?
- Arithmetic is the main cost.
- *Moving data, especially from off-chip memory, costs far more energy than doing arithmetic on it.
- Transistors use no energy when switching.
- Memory is cheaper than arithmetic.
>> That gap is why AI chips are designed around keeping data close to where it is used.

