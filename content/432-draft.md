@@ distributed
say: A distributed system is many computers acting as one, and its hard problems come from parts failing separately, messages arriving late and nobody being sure what is true right now.
mixup: A distributed system is not just a fast computer made bigger. One computer either works or it does not; with many, some parts fail while the rest carry on, and a silent machine might be dead or merely slow, so you cannot always tell which.
real: In 2024 Meta described training its Llama 3 models on a cluster of 16,384 GPUs. During a 54-day stretch of training they logged 466 job interruptions, of which 419 were unexpected, and most of those traced back to hardware faults. That is roughly one stop every three hours, so the training software had to save its progress often and restart itself automatically.

## 1
Picture a group of friends planning a surprise party by text message. Nobody is in charge. Messages arrive late, or never. One friend goes quiet: is her phone dead, is she in a tunnel, or has she dropped out? You cannot tell, yet the party must still happen, and everyone must end up with the same plan and not two different venues.

That is the whole difficulty of a **distributed system**. Many computers work on one job, and they can only talk by sending messages. Messages can be slow or lost. Any one computer can break while the others carry on. Nobody sees the whole picture at once.

When it works, you never notice. Your search results, your video call and a chatbot's answer each come from many machines behaving like one. When it fails, it fails in odd, partial ways: half the friends turn up on Friday, half on Saturday.

?? A friend in the group chat stops replying. What is the honest position of everyone else?
- She has definitely left the group.
- Her phone has definitely run out of battery.
- *They cannot tell whether she has failed or is only slow, so they must plan for either.
- Her messages are certainly arriving but being ignored.
>> Silence looks the same whether the sender is dead or merely delayed, and that uncertainty is the heart of distributed systems.

## 2
A **distributed system** is a set of computers that coordinate only by sending messages over a [[networks|network]], yet present themselves to users as a single service.

Why build one? Three reasons. **Size**: one machine cannot hold or process everything. **Speed**: many machines doing [[parallelism|parallel]] work finish sooner. **Survival**: if one machine dies, others keep the service up.

The price is three problems that a single computer does not have:

- **Partial failure.** Some parts break while others work, and you may not know which.
- **Delay and loss.** Messages take unpredictable time and sometimes vanish. There is no shared clock to say what happened first.
- **Agreement.** When copies of the same data live on several machines, they can disagree, and the system must decide what counts as true ([[consistency]], [[replication]]).

You meet it everywhere: web services, databases, the cloud, and training a large model on thousands of GPUs ([[clusters]], [[distributed-data]]).

**How to think about it.** Expert engineers assume that anything that can go wrong will, every day, somewhere in the fleet. They design so that a failure is a normal event to be handled, not a surprise. Distributed systems join the ideas around them: networks supply the messages, parallelism supplies the speed, and the clusters and data-processing systems built on top must pay the price in failures and disagreement. What it is not: a distributed system is not the same as parallel code on one machine, where all the parts share memory and fail together.

?? Which problem is specific to a distributed system, compared with one computer?
- Needing a CPU to run instructions.
- Needing memory to store data.
- *Not knowing whether a silent machine has failed or is just slow.
- Needing a program written in a language.
>> A single computer fails as a whole, whereas separate machines connected by a network can fail one at a time and silently.

## 3
**How machines cope, step by step.**

1. **Detect.** Machines send each other small "I am alive" messages called heartbeats. If none arrives within a timeout, the sender is *suspected* to have failed. Suspected, not known.
2. **Copy.** Important data is stored on several machines, so losing one loses nothing ([[replication]]).
3. **Agree.** Machines vote so that they settle on one answer even when some are missing.

**Voting by hand.** Suppose data is kept on 5 machines, and a change counts as saved only when a majority acknowledges it. A majority of 5 is 3.

| Machines up | Can they save a change? | Why |
|---|---|---|
| 5 | Yes | 5 is at least 3 |
| 3 | Yes | exactly 3 acknowledge |
| 2 | No | 2 is less than 3 |

Now a network fault splits the machines into groups of 3 and 2. Only the group of 3 can reach a majority, so only it may accept changes. The group of 2 cannot, so the two sides can never save conflicting answers. With $n$ machines, a majority is $\lfloor n/2 \rfloor + 1$, and the system survives $\lfloor (n-1)/2 \rfloor$ failures: 2 of 5.

**The trade you cannot avoid.** While the network is split, a system must choose: refuse some requests to stay consistent, or answer them and risk disagreement. This is the CAP trade-off (Brewer, 2000; proved by Gilbert and Lynch, 2002).

**Retry carefully.** If a request gets no reply, you do not know whether it ran. Retrying a payment could charge twice, unless the request carries a unique number so that the receiver can recognise a repeat. Doing the same operation twice with the same effect as once is called being **idempotent**.

?? With 5 machines, a majority is 3. How many machine failures can the system tolerate and still save changes?
- 0
- 1
- *2
- 3
>> Five minus two failures leaves three machines, which is still a majority.

## 4
```python
import time, uuid, random

def call_with_retry(send, payload, tries=5):
    key = str(uuid.uuid4())              # idempotency key: same for every retry
    for attempt in range(tries):
        try:
            return send(payload, idempotency_key=key, timeout=2.0)
        except TimeoutError:
            # exponential backoff with jitter, so clients do not all retry together
            time.sleep(min(30, 2 ** attempt) * random.random())
    raise RuntimeError("gave up")
```

The server stores each key with its result and returns the stored result on a repeat, so a timeout followed by a retry cannot charge twice.

**Consensus and replicated logs.** Production systems rarely invent their own agreement protocol. They use Paxos (Lamport, published 1998) or Raft (Ongaro and Ousterhout, 2014), which keep a replicated log: one elected leader orders the changes, and a majority must store each one. etcd, which holds the state of Kubernetes, uses Raft ([[consensus]], [[kubernetes]]).

**Time.** Computer clocks drift, so you cannot order events across machines by timestamp alone. Lamport (1978) showed how to order events by cause, using counters that travel with messages. Google's Spanner (2012) took the opposite route: it uses GPS and atomic clocks and waits out the clock's uncertainty.

| Choice | You get | You pay |
|---|---|---|
| Strong consistency | Everyone sees the same latest data | Slower, may refuse requests during a split |
| Eventual consistency | Fast, always answers | Readers may briefly see stale data |
| Retry with idempotency | Survives lost replies | Needs a store of keys |

**Failure modes to check.** Tail latency: a request that touches 100 machines is slow if any one is slow (Dean and Barroso, 2013). Retry storms: clients retrying together can finish off a struggling server, so use backoff and jitter. Split brain: two leaders at once, prevented by majority voting. **Debugging** means tracing a single request across machines ([[traces]]) and injecting failures on purpose to see what breaks.

?? Why does a retried request need an idempotency key?
- To make the network faster.
- To encrypt the request.
- *So the receiver can recognise a repeat and not do the work twice.
- To choose which machine is the leader.
>> A timeout does not say whether the first attempt ran, so the key lets the server return the earlier result instead of repeating the action.

## 5
**Landmark results.**

- Fischer, Lynch and Paterson (1985) proved that in a fully asynchronous system, no algorithm can guarantee agreement if even one machine may crash, because a slow machine cannot be told apart from a dead one. Practical protocols get around this with timeouts and randomness, giving up a guarantee of finishing in bounded time while keeping safety.
- Lamport's 1978 paper on ordering events gave the field its core idea: what happened before what is defined by messages, not by clocks.
- Corbett and colleagues (2012), the Spanner paper, showed that carefully bounded clock error can buy strongly consistent transactions across continents.
- Dean and Barroso (2013), "The Tail at Scale", showed that rare slow responses dominate when a request fans out to many machines, and that duplicating requests can hide them.

**Large training runs.** The Llama 3 report (2024) shows the modern problem plainly: at tens of thousands of GPUs, something fails every few hours, so a run survives only through frequent checkpoints, fast detection and automatic restart ([[checkpoints]], [[failures]]). Jobs can also fail in subtle ways: one slow GPU drags down thousands of others, and a silently wrong result can spread through the whole run. Research on elastic training tries to continue with fewer machines instead of restarting everything, and on cheaper checkpointing that does not stall the GPUs.

**Open questions.** How to verify a distributed system is correct, given how many interleavings of failures exist: formal methods such as TLA+ help but cover small models, and Jepsen-style testing finds bugs by injecting faults without proving their absence. How to detect silent data corruption in hardware before it spoils a run. How to build training systems whose cost does not rise faster than their size. And how to make consensus fast across far-apart data centres without giving up safety.

?? What did Fischer, Lynch and Paterson show?
- Networks never lose messages.
- Clocks on different machines can always be synchronised exactly.
- *With purely asynchronous messaging, no algorithm can guarantee agreement if even one machine may crash.
- Majorities are never needed.
>> A crashed machine looks the same as a slow one, so guaranteed agreement in bounded time is impossible in that model.

@@ crypto
say: Encryption scrambles data so only the holder of the right key can read it, and a hash is a short fingerprint that changes completely if even one bit of the data changes.
mixup: Hashing is not encryption. Encryption can be undone with the key; a hash is deliberately one-way, so you cannot get the original back from it. Hashes are for checking and fingerprinting, not for hiding.
real: In February 2017 researchers at Google and CWI in Amsterdam published the first practical collision for SHA-1: two different PDF files with the same SHA-1 hash. It took a very large computation, and the result, called SHAttered, pushed browsers and software projects to abandon SHA-1 in favour of stronger hashes such as SHA-256.

## 1
Imagine a padlock that clicks shut without a key. You can send a locked box to a friend by any courier. Only the person with the matching key can open it. That is **encryption**: the message is scrambled, and the key is what turns it back.

Now imagine a wax seal pressed with a special stamp. If anyone opens the letter and closes it again, the seal looks different. You cannot rebuild the letter from the seal, but you can tell at a glance whether it was tampered with. That is the idea behind a **hash**, a short fingerprint of some data.

Put together, locks keep secrets and fingerprints reveal changes. Almost everything that moves safely on the internet uses both.

?? What is the main job of a hash, compared with encryption?
- To hide a message from everyone.
- To make a file smaller so it downloads faster.
- *To give a short fingerprint that shows whether the data has changed.
- To send a message to a specific person.
>> A hash does not hide anything; it lets you notice any change to the data.

## 2
**Encryption** transforms readable data (plaintext) into unreadable data (ciphertext) using a key, and decryption reverses it with the right key. There are two families:

- **Symmetric**: the same key scrambles and unscrambles. Fast. AES is the standard. The challenge is sharing the key safely.
- **Public-key (asymmetric)**: a pair of keys. What one locks, only the other opens. You publish the public key and guard the private one. Slower, so it is mostly used to agree a symmetric key or to sign things. RSA (1977) and elliptic-curve methods are the common examples.

A **hash function** turns any amount of data into a fixed-size fingerprint, such as 256 bits for SHA-256. Good ones have three properties: the same input always gives the same output, a tiny change in input changes the output completely, and you cannot realistically go backwards or find two inputs with the same hash.

A **digital signature** combines the two: hash the data, then lock the hash with a private key. Anyone with the public key can check that the data is unchanged and came from the key's owner.

You meet all of this when a padlock appears in your browser ([[dns-tls]]), when you log in ([[auth]]), and when a downloaded model file is checked before use ([[model-signing]]).

**How to think about it.** Everything here works on [[bits]] and is hard to reverse only in one direction: easy to lock, hopeless to undo without the key. Security rests on keys staying secret, so the algorithms are public and the keys are the secret ([[secrets]]). Not covered by it: encryption does not hide who is talking to whom, and it does not protect a message once the reader's device is compromised.

?? Why can a hash not be used to get the original data back?
- Because hashes are encrypted with a secret key.
- *A hash throws away information on purpose, mapping any size of input to a fixed-size fingerprint.
- Because hashes are always random.
- Because hashes are stored only on servers.
>> Many inputs map to the same short output, so the input cannot be recovered from it.

## 3
**A toy cipher.** The Caesar cipher shifts each letter 3 places: H becomes K, E becomes H, L becomes O, O becomes R. "HELLO" becomes "KHOOR". The key is the number 3. It is easy to break, because there are only 25 possible shifts to try, but it shows the shape: a method, plus a key.

**Why key size matters.** Each extra bit of key doubles the number of keys to try. A 128-bit key has $2^{128} \approx 3.4 \times 10^{38}$ possibilities. At a trillion guesses per second it would still take about $10^{19}$ years to try them all.

**A toy public-key pair (tiny numbers, for pen and paper).** Take two primes, $p = 3$ and $q = 11$. Then $n = 33$ and $(p-1)(q-1) = 20$. Pick public exponent $e = 3$ and private exponent $d = 7$, since $3 \times 7 = 21$, which leaves remainder 1 when divided by 20.

- Public key: $(n, e) = (33, 3)$. Private key: $d = 7$.
- Encrypt the message $m = 4$: $4^3 = 64$, and $64 \bmod 33 = 31$.
- Decrypt: $31^7 \bmod 33$. Since $31 \equiv -2$, $(-2)^7 = -128$, and $-128 + 132 = 4$. Back to the message.

Real RSA uses primes hundreds of digits long. Anyone can lock with $(n, e)$, but to find $d$ you must factor $n$, which is easy for 33 and infeasible for a 2,048-bit number.

**A hash by eye.** SHA-256 of "cat" and of "cat." look unrelated, though the inputs differ by one character. That is the **avalanche effect**: about half the output bits flip when one input bit changes.

?? In the toy RSA example, what is the ciphertext for $m = 4$ with public key $(33, 3)$?
- 4
- 12
- *31
- 64
>> $4^3 = 64$, and 64 leaves remainder 31 when divided by 33.

## 4
```python
import hashlib, hmac, os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

# hashing a file (a model checkpoint, say) in chunks
h = hashlib.sha256()
with open("model.safetensors", "rb") as f:
    for chunk in iter(lambda: f.read(1 << 20), b""):
        h.update(chunk)
print(h.hexdigest())                      # 64 hex characters = 256 bits

# authenticated encryption with AES-256-GCM
key = AESGCM.generate_key(bit_length=256)
nonce = os.urandom(12)                    # must never repeat for the same key
ct = AESGCM(key).encrypt(nonce, b"hello", b"header")   # last argument: authenticated, not encrypted
pt = AESGCM(key).decrypt(nonce, ct, b"header")         # raises if anything was altered

# message authentication: a hash that needs a shared key
tag = hmac.new(key, b"hello", hashlib.sha256).digest()
ok = hmac.compare_digest(tag, received_tag)   # constant-time comparison
```

**Choices that matter.**

| Need | Use | Avoid |
|---|---|---|
| Encrypt data | AES-GCM or ChaCha20-Poly1305 (authenticated) | Plain AES-ECB, home-made ciphers |
| Fingerprint a file | SHA-256, SHA-3, BLAKE2/3 | MD5 and SHA-1 (collisions found) |
| Store passwords | Argon2, scrypt, bcrypt (slow on purpose, salted) | A plain fast hash |
| Sign or exchange keys | Ed25519, ECDSA, X25519 | Small RSA keys |
| Random keys | `os.urandom`, the `secrets` module | `random`, which is predictable |

**Rules practitioners follow.** Never write your own cryptography; use a vetted library. Never reuse a nonce with the same key in GCM: it can reveal the key's authentication secret and break confidentiality. Encrypt, then authenticate, or better, use an authenticated mode so tampering is detected. Compare tags in constant time so that timing does not leak information. Birthday maths sets hash sizes: finding any collision in an $n$-bit hash costs about $2^{n/2}$ work, so SHA-256 gives about 128 bits of collision security.

**Failure modes.** Most breaks are not mathematics: they are leaked keys, reused nonces, weak random numbers, outdated algorithms still in use, and software that checks signatures wrongly or not at all. Debug by testing against published test vectors and by using a library's high-level interface rather than its raw parts.

?? Why should passwords be stored with a slow, salted hash such as Argon2 rather than plain SHA-256?
- Slow hashes are shorter.
- *Slowness and salt make it costly for an attacker with a stolen list to guess passwords in bulk.
- Salted hashes can be decrypted when needed.
- SHA-256 is not a hash function.
>> A fast hash lets an attacker try billions of guesses per second, while a deliberately costly one slows each guess.

## 5
**Where the ideas came from.** Diffie and Hellman (1976) showed that two people can agree a secret over an open channel, the birth of public-key cryptography. Rivest, Shamir and Adleman (1977) gave the first widely used public-key scheme. Modern standards come from open competitions, such as the one that chose AES (finished 2001) and the one that chose SHA-3 (2012).

**The quantum threat.** Shor (1994) showed that a large quantum computer could factor numbers and solve the discrete-logarithm problem quickly, which would break RSA and elliptic-curve cryptography ([[shor]]). Symmetric ciphers and hashes are hurt much less: Grover's search roughly halves the effective key length, so 256-bit keys remain comfortable. Traffic recorded today could be decrypted later, which is why the move is already under way ([[pqc]]). In August 2024 NIST published its first post-quantum standards: ML-KEM for key exchange, and ML-DSA and SLH-DSA for signatures.

**Computing on secrets.** Fully homomorphic encryption, first achieved by Gentry (2009), lets a server compute on data it cannot read. It is still far slower than plain computing. Confidential computing takes another route, protecting data in use with hardware ([[confidential-computing]]). Zero-knowledge proofs let you prove a statement without revealing why it is true.

**Open questions.** Whether today's post-quantum schemes will hold up, since the lattice-based ones are younger than RSA, and one candidate in the NIST process was broken by a classical attack on an ordinary laptop in 2022 (SIKE, Castryck and Decru). How to move billions of devices to new algorithms without breaking old ones ("crypto agility"). How to make homomorphic encryption fast enough for machine learning. And how to prove that real implementations, not just the mathematics, are correct.

?? Why does the quantum threat weaken RSA far more than AES?
- Quantum computers cannot do any arithmetic.
- AES keys are always longer than RSA keys.
- *Shor's algorithm breaks factoring quickly, whereas the best quantum attack on AES only roughly halves its effective key length.
- RSA uses hash functions and AES does not.
>> Factoring has a fast quantum algorithm; brute-force search for a symmetric key gains only a square-root speed-up.

@@ secrets
say: A secret is a password, token or key that proves who you are, so it must be kept out of code and handed only to the program that needs it, only for as long as it needs it.
mixup: Putting a secret in a private repository, a config file or a chat message does not make it safe. Anything that is copied, backed up or pushed is a place it can leak from, and once leaked, deleting it does not help: you must replace it.
real: In 2016 attackers got into a private code repository used by Uber engineers and found cloud access credentials inside. They used them to reach stored data on personal details of about 57 million riders and drivers. Uber kept the breach quiet for a year and later admitted it and paid a settlement, which made the case a standard warning about keys left in code.

## 1
Think of the key to your front door. You would not stamp the shape of it on the door itself, or tape a copy to the letterbox. You keep it in your pocket, hand a spare only to someone you trust, and change the lock if a key goes missing.

A computer program has keys too. A program that talks to an AI service must prove it is allowed to, and it does so by showing a long string of characters, such as an API key. Whoever holds that string can act as the program: spend its money, read its data.

Those strings are called **secrets**. The skill is the same as with a house key: keep them out of sight, share them rarely, and change them quickly if they escape.

?? Someone accidentally publishes an API key online for ten minutes and then deletes it. What should they do?
- Nothing, because it was deleted.
- Hope nobody copied it.
- *Treat it as stolen, cancel it and make a new one.
- Wait to see if anything strange happens.
>> Automated scanners copy exposed keys within minutes, so the only safe response is to replace the key.

## 2
A **secret** is a piece of information whose possession grants access: passwords, API keys, access tokens, database credentials, private keys and certificates. Anything that can be used to prove identity is one.

The aim of managing secrets is to ensure three things: they are **never written into code or shared files**, they are **delivered only to the program that needs them**, and they are **replaceable without fuss**.

- **Do**: keep them in an environment variable or a dedicated secret store; give each program its own key with the fewest rights it needs; replace keys on a schedule and straight away after any leak.
- **Do not**: paste a key into source code, a notebook, a screenshot, a chat message or a public issue.

API keys for AI services leak often, because people paste them into notebooks and example code that then get published. A leaked key lets a stranger run up your bill or read what your system can read ([[cost]], [[privacy]]).

**How to think about it.** A secret is how a program answers "who are you?" ([[auth]] decides what that identity may do). It is only a secret while few people know it, so the work is about shrinking the number of places it exists. The strongest practice is not to have long-lived secrets at all: give a program a short-lived token that expires by itself. Tools built later, such as [[gateway|AI gateways]], hold the keys in one place so that applications never see them, and [[agent-identity|agents]] need the same care. Secrets are bits too, and they are hidden using [[crypto|encryption]], but a strong lock does not help if the key is taped to the door.

?? What makes a secret safer?
- Making it longer and writing it in the code so it is not lost.
- Sharing it with the whole team so everyone can fix problems.
- *Keeping it in one controlled place, giving each program only what it needs, and replacing it regularly.
- Storing it in a private repository.
>> Fewer copies, narrower rights and regular replacement all shrink what an attacker gains and how long it lasts.

## 3
**How a leak happens, step by step.**

1. A developer tests a script and types `API_KEY = "sk-live-..."` into the file.
2. They commit it with git. The key is now in the history ([[git]]).
3. They push to a public repository for a tutorial. Within minutes, automated bots that scan new commits find the pattern and copy the key.
4. The developer notices, deletes the line and pushes again. The old commit, and the key, are still in the history.
5. Bots use the key. The bill arrives.

**The fix, step by step.**

1. Revoke the key at the provider. This is the only step that closes the hole.
2. Create a new key with the smallest rights possible.
3. Load it from the environment at run time, never from the file.
4. Add the secrets file to `.gitignore`, and add a scanner that blocks pushes containing key patterns.

**How strong is a secret? Count the guesses.** A password of 8 lowercase letters has $26^8 = 208{,}827{,}064{,}576$ possibilities, about $2.1 \times 10^{11}$, or roughly 37.6 bits ($8 \times \log_2 26$). At $10^{10}$ guesses per second that falls in about 21 seconds. A key made of 32 random bytes has $2^{256}$ possibilities, which cannot be guessed. The lesson: human-chosen passwords are weak, and machine-made random keys are strong, but both are useless once copied.

?? After a key was pushed to a public repository, the developer deletes it in a new commit. Why is the key still at risk?
- Deleting is delayed by an hour.
- *The old commit remains in the history, and bots may already have copied it.
- Git encrypts the old key.
- The provider re-issues the key.
>> History keeps every earlier version, so the only reliable cure is to revoke the key.

## 4
```python
import os

api_key = os.environ["SERVICE_API_KEY"]        # raises if missing: fail loudly, never fall back to a default
# never: api_key = "sk-..."   and never log it
def redact(s: str) -> str:
    return s[:4] + "..." if len(s) > 8 else "***"
```

**Where secrets can live.**

| Method | Good for | Weakness |
|---|---|---|
| Environment variable | Simple apps, containers | Visible to anything in the process and often in crash dumps |
| `.env` file, ignored by git | Local development | Easy to copy by accident |
| Secret manager (HashiCorp Vault, AWS Secrets Manager, Google Secret Manager) | Production: audit trail, rotation, per-app access | Needs setup, and is a new thing to protect |
| Kubernetes Secret | Passing values to pods | Only base64-encoded by default, so enable encryption at rest and restrict access ([[kubernetes]]) |
| Workload identity (short-lived tokens issued to a running service) | Cloud services calling each other | Needs the platform's support |

**Habits that work.**

- **Scan**: run tools such as gitleaks or trufflehog in pre-commit and in continuous integration. Hosting services also scan pushes and may warn providers.
- **Scope**: one key per service and per environment, limited to the actions needed, with spending caps on AI keys.
- **Rotate**: give every key an owner and an expiry, and practise replacing it before you are forced to.
- **Short life**: prefer tokens that last minutes to keys that last years.
- **Never** pass secrets as command-line arguments (visible in process lists), nor in URLs (logged by servers), and keep them out of logs and error messages.
- **Prompts**: never put a secret into text sent to a model. Anything in a prompt may be logged, stored, or repeated back through [[prompt-injection]].

**Failure modes.** A key in a container image layer stays there even if a later layer deletes it. Test fixtures with real keys end up in public repos. Logging a whole request leaks its authorisation header. Debug by searching history and logs for key patterns, and assume anything found is compromised.

?? Which is the better way to hand an API key to a containerised service?
- Bake it into the container image so it is always available.
- Pass it on the command line so it is easy to see.
- *Inject it at run time from a secret store or environment, with narrow rights and a way to rotate it.
- Email it to the whole team.
>> Run-time injection keeps the key out of images and code, and a store lets you control, audit and replace it.

## 5
**Why leaks remain common.** Studies of public code hosting repeatedly find large numbers of live keys, and attackers watch commit streams in real time, so the window between a leak and its abuse is short. Meli, McNiece and Reaves (2019) measured secret leakage on GitHub at scale and found it in over 100,000 repositories, with thousands of new, unique secrets leaked every day, and secrets that owners deleted usually stayed in the commit history. The practical result is that detection and fast revocation matter more than hoping for no mistakes.

**Moving away from long-lived keys.** Workload identity systems, such as SPIFFE for services and OpenID Connect between a build system and a cloud, let software prove who it is without any stored password, and receive a token that expires in minutes. Hardware-backed keys stay inside secure modules and never leave them ([[confidential-computing]]).

**Agents change the picture.** An [[agent-identity|agent]] acting for a person may need to read mail, spend money or call dozens of tools ([[mcp]], [[tool-use]]). Giving it the person's own keys is risky: a hijacked agent can use them, and a text hidden in a web page can try to steer it ([[prompt-injection]]). This is a version of the old "confused deputy" problem described by Hardy (1988), where a trusted program is tricked into using its authority for someone else. Proposals include narrow, short-lived, task-specific tokens, human approval for sensitive actions, and gateways that hold the keys so that the model itself never sees them.

**Open questions.** How to give an agent only the authority a task needs when the task is not known in advance. How to revoke access instantly across many tools and services. How to audit what an agent did with a credential. And how to make good secret handling the easy default, because most leaks are still human error.

?? What is the "confused deputy" problem?
- A key that confuses users with a long password.
- *A trusted program being tricked into using its own authority on behalf of someone who has none.
- A server that has two identical keys.
- A password reset that sends mail to the wrong person.
>> The deputy has legitimate rights but is manipulated into misusing them, which is exactly the risk when an agent holds a person's credentials.

@@ debugging
say: Debugging is finding why a program misbehaves by reproducing the problem, shrinking it, forming a guess, testing the guess, and repeating until you know the cause.
mixup: Debugging is not trying random changes until the error goes away. A change that hides a symptom without a known cause usually leaves the bug in place and makes the next one harder to find.
real: On 9 September 1947 operators of the Harvard Mark II computer found a moth stuck in a relay, and taped it into the logbook with a note about the first actual case of a bug being found. The joke worked because engineers already used "bug" for a hidden fault; Thomas Edison had used it that way in the 1870s. The moth is kept at the Smithsonian.

## 1
Your torch will not light. You do not buy a new torch. You think: is the battery in the right way round? Is it flat? Is the bulb loose? You test one thing at a time. When swapping the battery makes it work, you know the cause.

That is **debugging**. A program is behaving in a way you did not expect, and your job is to find out why, like a detective with a puzzle. You do not guess wildly. You make the problem happen on purpose, make it as small as you can, then ask questions and check the answers.

Even experts do it this way. The skill is patience and a method, not genius.

?? Your torch will not light. Which is the best next step?
- Replace the whole torch.
- Shake it and hope.
- *Test one possible cause at a time, such as the battery, and see what changes.
- Ignore it and try again tomorrow.
>> Testing one idea at a time tells you which cause was real, instead of hiding it.

## 2
**Debugging** is the process of finding and fixing the cause of unexpected behaviour in a program. A **bug** is the cause (a wrong line, a missing check, bad input); a **symptom** is what you see (a crash, a wrong answer, a slow response). The two can be far apart.

The loop that works:

1. **Reproduce.** Make the failure happen reliably. If you cannot, you cannot tell whether a fix worked.
2. **Shrink.** Remove everything that is not needed to trigger it: fewer lines, smaller data.
3. **Guess.** Form a specific, testable idea ("the list is empty when it arrives here").
4. **Test.** Check the idea with a print, a debugger or a small experiment, and not by changing code at random.
5. **Fix, then guard.** Fix the cause, and add a test that would have caught it.

You meet this every time software meets the real world. In AI, the code can be right and the behaviour still wrong, because the data, the labels or the model's training are at fault ([[ml-tests]], [[debugging-nets]]).

**How to think about it.** A bug is a mismatch between what you believe the program does and what it does. Debugging is a search for the first place where your belief and reality part ways. Good debuggers narrow that search by halving it: is the data right at the start? at the middle? That is why [[python|running code step by step]] and good [[testing]] belong with it, and why bigger systems add [[traces]] and logs to see inside ([[integration-tests]]).

?? Why is it important to reproduce a bug before trying to fix it?
- So you can show it to others.
- Because bugs only appear on Fridays.
- *Otherwise you cannot tell whether your change actually fixed it.
- Because reproduced bugs are easier to ignore.
>> A failure you can trigger on demand is one you can check against after every change.

## 3
**Halving the search by hand.** A function should return the average of a list, but gives wrong answers.

```python
def average(xs):
    total = 0
    for i in range(1, len(xs)):    # bug is here
        total += xs[i]
    return total / len(xs)
```

*Reproduce:* `average([2, 4, 6])` should be 4. It returns 3.33.

*Shrink:* try `average([5])`. It should be 5. It returns 0.0.

*Guess:* the loop is skipping something. *Test:* trace by hand with `xs = [5]`.

| Step | `i` | `total` |
|---|---|---|
| start | | 0 |
| `range(1, 1)` is empty | | 0 |
| result | | $0 / 1 = 0$ |

The loop never ran, because it starts at index 1 instead of 0. In `[2, 4, 6]` it also skips the first element: $(4 + 6) / 3 = 3.33$. **Fix:** `range(len(xs))`. **Guard:** add a test for `[5]`.

**Searching history.** If a program worked last month and is broken now, with 1,000 changes between, you do not read them all. Test the middle one: good or bad? Each test halves the candidates. Since $2^{10} = 1024$, ten tests are enough. Git automates this as `git bisect` ([[git]]).

?? A bug appeared somewhere in the last 1,000 commits. About how many tests does binary search need to find the guilty one?
- About 500
- About 100
- *About 10
- Exactly 1
>> Each test halves the range, and 2 to the power 10 is 1,024.

## 4
```python
# 1. Stop where it goes wrong and look
def average(xs):
    breakpoint()                  # drops into pdb: p xs, n, s, c, q
    ...

# 2. A failing test first (red), then the fix (green)
import pytest
def test_average_single():
    assert average([5]) == 5

# 3. Find the commit that broke it
#   git bisect start; git bisect bad; git bisect good v1.2
#   git bisect run pytest -x tests/test_average.py
```

**Tools.**

| Need | Tool |
|---|---|
| Step through code | `pdb` or `breakpoint()`, an IDE debugger |
| See what happened | Structured logs, stack traces, `traceback` |
| Find slow parts | `cProfile`, `py-spy` |
| Memory problems | `tracemalloc`, a heap profiler |
| Native crashes | `gdb`, `lldb`, sanitizers |
| Which commit | `git bisect` |
| Shrinking inputs | Delta debugging (Zeller and Hildebrandt, 2002): automatically cut an input down to a minimal one that still fails |

**Debugging machine-learning code** has extra traps, because wrong code often runs without error and just learns badly. Habits from practitioners (a well-known list is in Andrej Karpathy's 2019 "recipe for training neural networks"):

- Check the data first: look at real examples, labels, shapes and value ranges.
- Make a tiny model overfit a single small batch. If it cannot, something is broken.
- Fix random seeds, so a run can be repeated ([[determinism]]).
- Check the loss at the start: for 10 classes it should be near $\ln 10 \approx 2.30$.
- Compare against a trivial baseline.

**Failure modes.** Bugs that vanish when you add a print (timing, concurrency, [[threads-async]]). Fixes that change the symptom but not the cause. Hidden state such as a cache or a global variable. Debug these by making runs deterministic, logging more, and reducing the system until the problem is isolated.

?? A new neural network cannot even overfit one small batch of data. What does that suggest?
- The model is too large.
- *There is probably a bug in the code, data or loss, not just poor tuning.
- The batch is too easy.
- It needs more training data.
>> A healthy model can memorise a tiny batch, so failure there points to a basic fault.

## 5
**What is known.** Spectrum-based fault localisation scores each line by how often it runs in failing and passing tests; it narrows the search but is not exact. Delta debugging (Zeller and Hildebrandt, 2002) showed that failure-inducing inputs can be minimised automatically. Zeller's book on scientific debugging argues that the method is literally the scientific method: hypothesis, prediction, experiment.

**Machines that debug.** Jimenez and colleagues (2024, SWE-bench) built a benchmark of real GitHub issues from popular Python projects, where a model must produce a patch that makes the project's failing tests pass. Early models solved only a small share; later agent systems with tools solved many more ([[coding-agents]]). Xia and colleagues (2024, "Agentless") showed that a simple pipeline of locating the fault, proposing patches and testing them could compete with elaborate agents. Another line, automatic program repair, searches for patches that pass the tests, with the known danger that a patch can pass the tests and still be wrong.

**Why it is hard for AI systems.** Behaviour comes from data and training, so "the bug" may be a biased sample or a shifted distribution, not a line of code. Runs on thousands of GPUs are not fully repeatable, and failures can be silent ([[distributed]]). Tools such as interpretability aim to look inside a model to find why it failed.

**Open questions.** How to tell when a machine-made fix is correct and not merely test-passing. How to debug behaviour that no test describes. How to make large training runs reproducible enough to bisect. And how to teach models to say "I do not know the cause yet", which is half of good debugging.

?? What danger comes with automatic program repair that only checks the existing tests?
- The tests will crash the computer.
- It always makes programs slower.
- *A patch can pass the tests without really fixing the bug, because the tests may not cover it.
- It cannot read code.
>> Passing tests is evidence, not proof, and a patch can satisfy the tests while leaving the real fault.

@@ dns-tls
say: DNS turns a name like glassbox.page into a numeric address, and TLS then encrypts the connection and checks the server's identity, so nobody in between can read or change what you send.
mixup: The padlock does not mean a website is honest. It means your connection to that site is private and that the site is who it says it is by name. A scam site can have a padlock too.
real: In 2011 a Dutch certificate authority, DigiNotar, was breached and the attackers issued fake certificates, including one for google.com. Such certificates let someone sit between users and Google and read their traffic; the fake one was seen being used against users in Iran. Browsers removed their trust in DigiNotar, and the company went bankrupt within weeks.

## 1
You want to send a letter to a friend, but you only know her name. First you look her up in a phone book to get her street address. That is **DNS**: a giant, shared phone book that turns a name, like glassbox.page, into the number computers use to find each other.

Then you must be sure the person at the door really is your friend, and you want the postman not to read your letter. So you agree on a secret code with her, face to face, in a way a watcher cannot copy, and you check her identity card, signed by someone you trust. That is **TLS**.

Together they make the "https" and padlock you see in your browser. First find the right place, then talk to it privately.

?? What are the two jobs in "DNS then TLS"?
- Writing the page, then printing it.
- *Finding the server's address from its name, then making the connection private and checked.
- Making the page faster, then smaller.
- Choosing a colour, then a font.
>> DNS answers where to go, and TLS makes sure the conversation there is secret and with the right party.

## 2
**DNS (Domain Name System)** is a worldwide, distributed directory. You ask it for the address of a name and it replies with one or more numeric addresses, such as 203.0.113.7. It also stores other facts about a name, such as where its mail goes.

**TLS (Transport Layer Security)** is the protocol that secures a connection after you have the address. It gives three guarantees:

- **Privacy**: the data is [[crypto|encrypted]], so listeners see only scrambled bytes.
- **Integrity**: any change in transit is detected.
- **Authentication**: the server proves it is the owner of the name, using a **certificate** signed by a **certificate authority** that your device already trusts.

HTTPS is ordinary web traffic carried inside TLS. Every call to an AI service travels this way, and so do your passwords ([[auth]], [[secrets]]).

What it is not: TLS does not hide which site you visit from the network (the name and the address are usually visible), and it does not check that a site is trustworthy, only that you are really talking to the holder of that name.

**How to think about it.** Names are for people and addresses are for machines, so something must translate: DNS. Then the open [[networks|network]] is assumed hostile, so everything is locked with keys and identities are vouched for by a chain of signatures, which rests on [[crypto|encryption and hashing]]. Services behind a name often have many servers, so the answer is steered by a [[load-balancing|load balancer]].

?? What does a certificate prove?
- That the website sells honest goods.
- That the website is fast.
- *That the server holds a key tied to that name, vouched for by a trusted authority.
- That the visitor is who they say they are.
>> A certificate links a name to a key, vouched for by an authority the browser trusts.

## 3
**Looking up glassbox.page, step by step.**

1. Your browser checks its own memory, then the operating system's, for a recent answer.
2. Not found, so it asks a **recursive resolver**, usually run by your internet provider or a public service.
3. The resolver asks a **root server**: "who knows about `.page`?" The root points to the servers for `.page`.
4. It asks those: "who knows glassbox.page?" They point to that domain's own **authoritative server**.
5. The authoritative server gives the address. The resolver returns it to you and remembers it for the **TTL** (time to live, for example 300 seconds), so the next lookup is quick.

**Connecting securely (TLS 1.3), step by step.**

1. **Hello**: your browser says which encryption methods it supports and sends half of a key agreement.
2. The server replies with its half, its **certificate**, and a signature showing it holds the matching private key.
3. The browser checks that the certificate names glassbox.page, has not expired, and is signed by an authority it trusts (through a short chain of certificates up to a trusted root).
4. Both sides combine their halves to get the same secret key without ever sending it. This is a Diffie-Hellman exchange.
5. All following data is encrypted with that key. In TLS 1.3 this takes one round trip, so about one extra network delay.

**Why a fresh key each time matters.** Because the session key is made up for this connection and thrown away, a stolen server key later cannot decrypt recorded traffic. This is called **forward secrecy**.

?? Why does a DNS resolver remember an answer for the TTL?
- To make the website look different.
- To keep the address secret.
- *So repeated lookups are quick and the directory servers are not asked every time.
- To check the certificate.
>> Caching saves time and load, and the TTL says how long the answer may be reused before asking again.

## 4
```python
import socket, ssl

# 1. DNS: ask the operating system's resolver
for fam, _, _, _, addr in socket.getaddrinfo("glassbox.page", 443, type=socket.SOCK_STREAM):
    print(fam.name, addr[0])

# 2. TLS: default context verifies the certificate chain and hostname
ctx = ssl.create_default_context()
with socket.create_connection(("glassbox.page", 443), timeout=5) as raw:
    with ctx.wrap_socket(raw, server_hostname="glassbox.page") as tls:
        print(tls.version(), tls.cipher())      # e.g. TLSv1.3 and the chosen suite
        print(tls.getpeercert()["notAfter"])    # certificate expiry
```

On the command line, `dig glassbox.page` shows the DNS answer and TTL, and `openssl s_client -connect glassbox.page:443` shows the handshake and chain.

**Typical settings and numbers.**

| Item | Typical value |
|---|---|
| DNS port, TLS/HTTPS port | 53, 443 |
| TLS version | 1.3 (RFC 8446, 2018); 1.2 still common; older versions should be off |
| Key exchange | X25519 (elliptic curve), now often combined with a post-quantum scheme |
| Bulk encryption | AES-GCM or ChaCha20-Poly1305 |
| Certificate lifetime | Public certificates now last well under a year, and are renewed automatically (for example through Let's Encrypt and the ACME protocol) |
| DNS TTL | 60 seconds to a day, trade-off between freshness and load |

**Design choices.** Low DNS TTLs allow quick switching between servers but increase lookups. TLS session resumption and HTTP/3 over QUIC (which builds TLS 1.3 in) cut handshake delay. Client certificates (mutual TLS) let services prove themselves to each other as well, widely used inside clusters ([[kubernetes]]).

**Failure modes and debugging.**

- **Expired certificate**: the most common outage. Monitor expiry and automate renewal.
- **Name mismatch**: the certificate names a different host. Check the names listed in it.
- **Missing intermediate**: the server forgot to send part of the chain, so some clients fail. Test from a clean client.
- **Stale DNS**: after a change, old answers live until their TTL ends.
- **Clock wrong**: a device with the wrong date rejects valid certificates.
- **Never** turn verification off to "fix" an error: that removes the authentication and leaves only a scrambled channel to an unknown party.

?? A script fails with a certificate error, and a colleague suggests turning off certificate verification. Why is that dangerous?
- It makes the connection slower.
- *Traffic stays encrypted but you no longer know who you are talking to, so an interceptor can pose as the server.
- It deletes the certificate.
- It only affects the colour of the padlock.
>> Encryption without authentication protects against listeners but not against an impostor in the middle.

## 5
**Standards and history.** Mockapetris designed DNS in 1983, and it was standardised in 1987 (RFC 1034 and 1035). TLS descends from SSL in the mid-1990s; TLS 1.3 (RFC 8446, 2018) removed old weak options and shortened the handshake. Let's Encrypt, which began issuing free certificates in 2015 and 2016, helped make HTTPS the default.

**Weak points that remain.** DNS answers were originally unauthenticated. DNSSEC adds signatures but is deployed unevenly. Encrypted DNS (DNS over HTTPS and over TLS) hides lookups from the local network, at the price of shifting trust to the resolver. The server name sent in a TLS hello still reveals the site you visit; Encrypted Client Hello aims to close that. The certificate system depends on hundreds of authorities, any of which can err, as DigiNotar showed. Certificate Transparency, which requires issued certificates to be recorded in public logs, lets domain owners spot wrongly issued ones.

**The quantum transition.** Today's key exchange could be recorded now and broken by a future quantum computer ([[shor]], [[pqc]]). The response is hybrid key exchange: combine a classic curve with a post-quantum scheme, so the connection is safe if either holds. Chrome turned on such a hybrid by default in 2024 (version 124), and content networks such as Cloudflare, which had offered one since 2022, served it to a growing share of traffic, using the scheme later standardised as ML-KEM. Moving certificate signatures to post-quantum algorithms is harder, because their keys and signatures are much larger and certificate chains have many of them.

**Open questions.** How large post-quantum signatures affect handshake size and speed on slow networks. How to make DNS both private and not dependent on a few big resolvers. How to retire old algorithms without breaking old devices. And how to prove that the real implementations, not just the protocol, are free of flaws; formal verification of TLS code is an active area.

?? Why do browsers use a hybrid of a classic and a post-quantum key exchange?
- Because post-quantum schemes are not standardised.
- *The connection stays safe if either one is broken, protecting against both future quantum attacks and flaws in the newer scheme.
- Because hybrids are smaller.
- Because DNS requires it.
>> Combining the two means an attacker must break both, which covers the risk in the less-tested new scheme.

@@ virtual-memory
say: Each program sees its own private block of memory, and the operating system secretly maps it onto real memory in small pages, moving pages out to disk when memory runs short.
mixup: Virtual memory is not the same as swap space or a slow disk. Mapping addresses is happening all the time, even when there is plenty of real memory; moving pages to disk is only one thing it makes possible.
real: The Atlas computer, built at the University of Manchester and running by about 1962, was the first machine to give programmers the illusion of a much larger fast memory than it physically had. It did so by automatically moving fixed-size pages between a small core memory and a larger drum store. The idea spread to nearly every later general-purpose computer.

## 1
Imagine a hotel where every guest is told, "You are in room 1." Guest A's room 1 is really on the third floor, guest B's room 1 is on the ninth, and the front desk keeps a list that says where each one is. Each guest feels like they have the whole building, and nobody can walk into someone else's room by mistake.

If the hotel is full, the desk can put a guest's luggage into a storeroom and bring it back when they return. The guest does not notice.

That is **virtual memory**. Every program thinks it has a big private memory starting at the same address. The operating system keeps the list that says where each piece really is, and quietly moves things in and out as needed.

?? In the hotel picture, what does "room 1" correspond to?
- A real, fixed location in the computer's chips.
- *A virtual address, which the system translates to a real location using its list.
- A file on disk.
- A password.
>> Every guest's "room 1" is a virtual address; the desk's list maps it to somewhere real.

## 2
**Virtual memory** gives each running program ([[os-processes|process]]) its own private address space. The addresses a program uses are **virtual**; hardware and the operating system translate them to **physical** addresses in real memory.

The memory is divided into fixed-size blocks: **pages** in virtual space (commonly 4 KiB), and matching **frames** in real memory. A **page table** records which frame holds each page. If a page is not in real memory, accessing it triggers a **page fault**, and the operating system fetches it from disk, evicting another page if needed.

Why have it?

- **Isolation**: one program cannot read or damage another's memory.
- **Simplicity**: every program is written as if it had the whole memory to itself.
- **Flexibility**: memory need not be in one piece, and can be shared or loaded only when touched.
- **Overcommit**: programs can use more than the real memory, with the least-used pages moved out.

You meet it in every phone and laptop, and in large GPU servers, where the same idea decides how many chatbot users fit on one chip ([[paged-attention]]).

**How to think about it.** Virtual memory is a layer of indirection on top of the [[memory-hierarchy]]: fast memory is small, slow memory is large, and the system keeps the busy pages in the fast part. Almost any problem in computing can be solved by adding a level of indirection, and this is a famous example. It is why [[kv-cache|the cache of a chatbot]] can borrow its trick.

?? What is a page fault?
- A bug in the program's code.
- A broken memory chip.
- *The program touching a page that is not currently in real memory, so the system must fetch it.
- A full disk.
>> A page fault is the signal to load the missing page, usually from disk.

## 3
**Translating an address by hand.** Pages are 4,096 bytes. A program uses virtual address 10,000.

1. Page number: $\lfloor 10{,}000 / 4096 \rfloor = 2$ (since $2 \times 4096 = 8192$).
2. Offset inside the page: $10{,}000 - 8192 = 1{,}808$.
3. The page table says page 2 is in frame 7.
4. Physical address: $7 \times 4096 + 1808 = 28{,}672 + 1{,}808 = 30{,}480$.

| Virtual page | In memory? | Frame |
|---|---|---|
| 0 | yes | 3 |
| 1 | no (on disk) | |
| 2 | yes | 7 |
| 3 | yes | 1 |

If the program touches page 1, a page fault happens. The system finds a free frame, or evicts one such as the least recently used, reads page 1 from disk into it, updates the table, and resumes the program.

**How big are page tables?** In a 48-bit address space with 4 KiB pages, 12 bits are the offset and 36 bits choose the page, which is $2^{36}$ pages. A flat table would be huge, so real systems use four levels of small tables, each indexed by 9 bits ($4 \times 9 = 36$), and only create the parts in use.

**Why it is not hopelessly slow.** Looking up a page table for every access would double the work, so the processor keeps recent translations in a small, fast cache called the **TLB**. Most accesses hit it.

**The cost of a fault.** Real memory takes about a hundred nanoseconds to reach; reading a page from a fast SSD takes tens to hundreds of microseconds. That is roughly a thousand times slower, so a program that keeps faulting crawls. This is called **thrashing**.

?? A program uses virtual address 10,000 with 4,096-byte pages, and page 2 is in frame 7. What is the physical address?
- 7,000
- 10,000
- *30,480
- 28,672
>> Frame 7 starts at 7 × 4096 = 28,672, and the offset within the page is 1,808, giving 30,480.

## 4
```python
import mmap, os

# Map a file into virtual memory: pages are loaded from disk only when touched
with open("weights.bin", "rb") as f:
    m = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
    chunk = m[1_000_000:1_000_016]      # first touch causes page faults for that region

print(os.sysconf("SC_PAGE_SIZE"))        # usually 4096
```

On Linux, `/proc/<pid>/status` shows virtual size (`VmSize`) and resident size (`VmRSS`), and `vmstat` shows swapping. The virtual size can be far larger than the resident size, since many pages are reserved but not yet used.

**Mechanisms and settings.**

| Feature | What it does | Why it matters for AI work |
|---|---|---|
| Demand paging, `mmap` | Loads pages only when used | Tools such as llama.cpp map model files, so loading starts fast |
| Copy-on-write | Shares pages after `fork` until one side writes | Cheap process copies, such as data-loader workers |
| Huge pages (2 MiB or 1 GiB) | Fewer table entries, fewer TLB misses | Large tensors run faster |
| Swap | Moves cold pages to disk | Saves a crash but can make a job crawl |
| Pinned (page-locked) memory | Prevents paging out | Required for fast, direct copies between CPU and GPU |
| OOM killer | Kills a process when memory truly runs out | A common reason a training job vanishes without a Python error |

**GPU memory.** GPUs have their own memory and a similar mapping system. CUDA offers managed memory that migrates pages between CPU and GPU on demand, and low-level calls to reserve address ranges and map memory into them separately ([[cuda]], [[gpu]]). Pages faulting across the CPU-GPU link are slow, so serious systems plan the placement.

**Failure modes.** Thrashing (swap in use, near-idle processor): cut memory use or add memory. Fragmentation: free memory exists but not in the shape needed, which is the problem that paging cures for CPUs and that [[paged-attention]] cures for the cache of language models. Containers with memory limits are killed above the limit, even when the machine has more.

?? Why does mapping a model file with `mmap` start up quickly?
- The file is compressed.
- *Pages are read from disk only when they are first touched, not all up front.
- The file is stored in the GPU.
- It skips the operating system.
>> Demand paging defers reading until a page is used.

## 5
**How AI serving borrowed the idea.** When a language model writes, it keeps a [[kv-cache|key-value cache]] for every token so far, which can occupy more memory than the weights when many users are served. Older serving systems reserved one continuous block per request sized for the longest possible answer, wasting much of it through unused space and fragmentation. Kwon and colleagues (2023), the vLLM paper, introduced PagedAttention: the cache is cut into small fixed-size blocks, stored anywhere, and found through a per-request block table, exactly like page tables. They reported that the saved memory allowed several times more requests to be served at once, and blocks can also be shared between requests with the same beginning (copy-on-write, as in operating systems) ([[serving-engines]], [[batching]]).

**Memory tiers.** Current work spreads the cache across levels: GPU memory ([[hbm]]), CPU memory, SSD and even other machines, moving blocks as demand changes. New links such as CXL aim to let processors reach large pools of slower memory directly, so the old question returns: what to keep close, and what to evict?

**Open questions.** What eviction policy is best when the "pages" are conversation histories whose reuse is hard to predict. How to prefetch cache blocks before they are needed. Whether attention variants that shrink the cache make paging less important. How to share cache across a cluster without leaking one user's data to another. And what hardware support GPUs should add for fast address translation, since the translation cost that CPUs solved with TLBs reappears on accelerators.

?? How does PagedAttention resemble operating-system virtual memory?
- It stores the cache on disk only.
- *It splits the cache into fixed-size blocks that can sit anywhere, found through a table, and can be shared copy-on-write.
- It makes every request use the same block.
- It encrypts the cache.
>> Block tables play the role of page tables, which removes fragmentation and permits sharing.

@@ cpu
say: A CPU fetches an instruction, decodes it and runs it, billions of times a second on a few powerful cores, using caches to hide how slow main memory is.
mixup: A faster clock speed does not simply mean a faster computer. Much of a processor's time is spent waiting for memory, so caches, prediction and the number of cores often matter as much as gigahertz.
real: The Intel 4004, released in 1971, was the first single-chip microprocessor sold commercially. It had about 2,300 transistors and ran at up to 740 kHz, and was designed for a calculator. A modern laptop processor contains billions of transistors and runs thousands of times faster.

## 1
Picture a very quick cook in a kitchen. A recipe card tells them what to do, one step at a time: "get an egg", "crack it", "add salt". The cook reads a step, understands it, does it, then reads the next, so fast that a whole meal appears in a blink.

The pantry is far away, though, and walking there takes ages compared with chopping. So the cook keeps the things they use most on the counter beside them, and a few more on a nearby shelf. Without that counter, they would spend almost all their time walking.

A **CPU** is that cook. The recipe is a program, each step is an instruction, and the counter and shelf are **caches**, small and fast stores close to the processor.

?? Why does a CPU have caches?
- To make programs shorter.
- *Because main memory is slow compared with the processor, so keeping nearby copies saves waiting.
- To store the operating system.
- To keep the computer cool.
>> Caches hold recently used data close by, so the processor rarely has to make the long trip to main memory.

## 2
The **CPU (central processing unit)** is the part of a [[computer]] that carries out a program's instructions. It repeats a cycle: **fetch** the next instruction from memory, **decode** what it asks for, **execute** it (arithmetic, comparison, a jump, moving data), and **write back** the result.

Its main parts:

- **Registers**: a few dozen tiny, instant-access storage slots.
- **Arithmetic and logic unit (ALU)**: does the sums and comparisons.
- **Control unit**: decodes instructions and directs the rest.
- **Caches (L1, L2, L3)**: small, fast memories between the cores and main memory.
- **Cores**: independent processors on one chip, typically from 4 to over 100.

It is built from billions of [[transistors]] switching on and off. A modern CPU is a few strong, flexible cores, good at branching, varied work, and running an operating system ([[os-processes]]). A [[gpu]] is the opposite trade: thousands of simpler units, good at doing the same operation on lots of numbers.

You meet CPUs in every phone and server. They run data pipelines, web servers, the code that feeds GPUs, and small models on devices with no GPU.

**How to think about it.** The CPU is bound by one fact: processors are quick and memory is slow, so most of the cleverness in a CPU hides waiting. That is why the [[memory-hierarchy]] exists and why [[virtual-memory]] sits on top of it. Wanting the same trick at huge scale is what leads to the [[gpu]], and designing and making all this silicon is the subject of [[chip-design]].

?? Which describes a CPU compared with a GPU?
- Thousands of identical simple units.
- *A few strong, flexible cores suited to varied, branching work.
- A memory chip.
- A network card.
>> CPUs are built for flexibility and fast single-thread work, while GPUs are built for massive repeated arithmetic.

## 3
**Running a tiny program by hand.** Suppose a CPU has registers R1, R2 and a memory with value 5 at address A and 7 at address B. The program adds them.

| Step | Instruction | What happens | R1 | R2 |
|---|---|---|---|---|
| 1 | LOAD R1, [A] | fetch, decode, read memory | 5 | |
| 2 | LOAD R2, [B] | read memory | 5 | 7 |
| 3 | ADD R1, R1, R2 | ALU computes 5 + 7 | 12 | 7 |
| 4 | STORE [A], R1 | write 12 to memory | 12 | 7 |

Four instructions, each going through the cycle. At 3 GHz, one clock tick lasts $1 / (3 \times 10^9) \approx 0.33$ nanoseconds.

**Why memory is the bottleneck.** Typical delays:

| Level | Size (typical) | Delay |
|---|---|---|
| Register | tiny | within a cycle |
| L1 cache | tens of KB | about 1 ns (a few cycles) |
| L2 / L3 cache | hundreds of KB to tens of MB | a few to tens of ns |
| Main memory (DRAM) | gigabytes | around 80 to 100 ns |

A trip to main memory of 100 ns costs about $100 / 0.33 \approx 300$ cycles of doing nothing. If instead the data is in L1, the cost is a handful of cycles.

**Tricks that keep it busy.**

- **Pipelining**: while one instruction executes, the next is decoded and the one after is fetched, like a production line.
- **Branch prediction**: guess which way an "if" goes and start work early, undoing it if wrong.
- **Out-of-order execution**: run later instructions whose inputs are ready while an earlier one waits for memory.
- **Prefetching**: fetch memory the program is likely to want next.

?? A 3 GHz CPU waits 100 ns for main memory. About how many cycles does it lose?
- About 3
- About 30
- *About 300
- About 3,000
>> One cycle is about 0.33 ns, so 100 ns is roughly 300 cycles.

## 4
```python
import numpy as np, time

a = np.random.rand(4096, 4096)             # row-major (C order): rows are contiguous
t = time.perf_counter(); a.sum(axis=1); print("by rows   ", time.perf_counter() - t)
t = time.perf_counter(); a.sum(axis=0); print("by columns", time.perf_counter() - t)
# Same number of additions; walking along memory (rows) is usually faster
# because each cache line (64 bytes) brought in is fully used.
```

**Numbers and settings practitioners use.**

- **Cache line**: 64 bytes on most x86 and many Arm chips. Memory moves in lines, so touching neighbouring data is cheap and scattered access is costly.
- **Clock** around 3 to 5 GHz; it stopped rising much after about 2005, when power and heat limited it. Gains since come from more cores, wider execution and better caches.
- **SIMD**: one instruction applies to a whole vector of numbers. AVX2 works on 256 bits, which is eight 32-bit floats at once; AVX-512 on 512 bits. This is how CPUs speed up the matrix arithmetic in neural networks ([[vector]]).
- **Matrix extensions**: newer CPUs add instructions for small matrix multiplies on low-precision numbers (Intel AMX, Arm SME), so that small models run acceptably without a GPU ([[quantisation]]).
- **Threads**: each core runs one or two (hyper-threads); more threads than cores means waiting in a queue ([[threads-async]], [[parallelism]]).

**Debugging and failure modes.**

| Symptom | Likely cause | Tool |
|---|---|---|
| Slow despite low CPU use | Waiting on memory or disk | `perf`, cache-miss counters |
| One core busy, others idle | Work not parallelised, or Python's global lock | Profilers, `htop` |
| Speed varies run to run | Frequency throttling, noisy neighbours, memory placement across sockets (NUMA) | Pin threads, fix clocks |
| Wrong results at low level | Rounding differences between instruction sets | Compare against a reference |

Blocking (tiling) a loop so that a small tile of data stays in cache is the standard fix for memory-bound code, and it is what fast matrix libraries do ([[kernels]]).

?? Why is summing a large array row by row often faster than column by column when it is stored row by row?
- Rows contain fewer numbers.
- *Neighbouring numbers come in the same cache line, so each memory trip is fully used.
- Columns need more additions.
- The CPU cannot read columns.
>> Walking along memory uses every byte of each 64-byte line fetched, whereas jumping between rows wastes most of it.

## 5
**The memory wall.** Wulf and McKee (1995) pointed out that processor speed was improving faster than memory speed, so that eventually memory would limit everything. That has proved right, and it explains the course of CPU design since: bigger caches, deeper prediction, and then moving the heavy arithmetic of AI to chips built for it, with memory stacked close by ([[hbm]]).

**Speed that went wrong.** Spectre and Meltdown (disclosed in 2018; Kocher and colleagues, Lipp and colleagues) showed that guesses made by prediction and out-of-order execution leave traces in the cache, which an attacker can read to learn secrets from other programs. Performance tricks became security problems, and mitigations cost speed. The lesson: hidden internal state is a channel.

**Where it is heading.**

- **More specialised units on the same chip**: CPUs with built-in matrix engines and neural units, and phones that run language models locally.
- **Chiplets**: building a processor from several small dies joined in one package, to raise yield and mix technologies ([[chip-design]]).
- **Open designs**: RISC-V is an open instruction set, with vector extensions aimed partly at AI.
- **Heterogeneous cores**: mixing fast and efficient cores and letting the system pick.
- **Closer memory**: stacked or on-package memory, and links like CXL that share memory pools across devices.

**Open questions.** How far single-thread speed can still grow when clocks and power have hit limits. Whether general-purpose CPUs will gain enough AI features to run mid-sized models well, or whether accelerators always win on efficiency. How to keep speculation without security leaks. And what instruction sets and memory systems suit a world where most of the arithmetic is low-precision matrix work, rather than the programs the CPU was originally shaped for.

?? What did Wulf and McKee warn about in 1995?
- That transistors would stop shrinking immediately.
- *That processors were improving faster than memory, so memory speed would become the limit.
- That programs would get shorter.
- That caches would be removed.
>> If memory speed lags behind processor speed, the processor spends more and more of its time waiting.

