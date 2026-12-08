@@ q-day
say: Q-Day is the day a quantum computer can break today's public-key encryption, and because attackers can copy encrypted data now and read it later, secrets that must last for years are at risk before that day arrives.
mixup: Q-Day is not a date anyone knows, and it does not mean all encryption breaks. Shor's algorithm threatens RSA and elliptic curves; the symmetric encryption that protects most stored data is only weakened a little, and doubling the key length restores the margin.
real: The US National Security Agency, the UK's National Cyber Security Centre and other agencies have publicly warned that adversaries may be recording encrypted traffic now to decrypt it once a quantum computer exists. In 2019 Craig Gidney and Martin Ekerå estimated that factoring a 2048-bit RSA number would take about 20 million noisy qubits and around eight hours. In 2025 Gidney lowered the estimate to under a million noisy qubits and under a week. The falling estimate, not any machine, is what moved policy.

## 1
Imagine posting a letter in a locked box to a friend. A thief cannot open the box today, so they cannot read the letter. But they can steal the box and keep it in a cupboard. If, in fifteen years, someone invents a master key that opens that kind of lock, the thief opens the box and reads your old letter.

Nobody has built the master key yet. The thief does not need it yet. They only need to be patient and to keep the boxes.

That is the worry about future quantum computers and today's secrets. The day the master key exists is nicknamed **Q-Day**. Copying locked messages now to open them later is called **harvest now, decrypt later**. If your letter is a birthday card, you can relax. If it is a secret that must stay secret for thirty years, the danger starts now, not on Q-Day.

?? Why might a secret be at risk today, even though the quantum computer that could read it does not exist yet?
- Because quantum computers already read all messages.
- *Because someone can record the scrambled message now and unscramble it years later.
- Because passwords are written on paper.
- Because the message gets longer over time.
>> Recording is cheap and needs no quantum computer; only the reading has to wait.

## 2
**Q-Day** is the day a quantum computer becomes powerful enough to break the public-key cryptography the internet uses today. The machine itself has a name: a **cryptographically relevant quantum computer**, or CRQC. It is not any quantum computer. It is one with enough reliable, error-corrected qubits to run [[shor|Shor's algorithm]] on keys of real size ([[logical-qubits]]).

**What would break.** [[public-key|Public-key cryptography]] built on factoring (RSA) or on discrete logarithms (Diffie-Hellman and elliptic curves). That covers the key exchange that sets up a secure web connection, and the [[digital-signatures|digital signatures]] that prove who wrote something.

**What would not.** Symmetric encryption and hashing, such as AES and SHA-256, face only a quadratic speed-up from [[grover|Grover's algorithm]]. Using 256-bit keys keeps a large margin.

**Harvest now, decrypt later** (also written "store now, decrypt later") is the attack that makes the date matter today. An eavesdropper copies encrypted traffic, which is easy to do, and waits. Anything protected by a key exchange that Shor's algorithm can break is readable after Q-Day.

**Signatures are different.** A signature cannot be harvested in the same way. Forging one needs the quantum computer to exist at the time. So the urgent job is protecting key exchange; replacing signatures is slower but still needed.

**How to think about it.** Q-Day is a deadline with an unknown date, so you plan from the secret's lifetime, not from a forecast. [[shor]] tells you what breaks, [[logical-qubits]] tell you how hard the machine is to build, and [[pqc]] is the answer. Nobody can say when Q-Day will come, and informed people disagree. That uncertainty is the reason to prepare, not to wait.

?? Which part of today's cryptography does Shor's algorithm threaten most directly?
- Hash functions such as SHA-256.
- *Public-key schemes built on factoring or discrete logarithms, such as RSA and elliptic curves.
- Symmetric ciphers such as AES-256.
- Password length.
>> Shor's algorithm solves factoring and discrete logarithms efficiently, which are the hard problems those schemes rely on.

## 3
**Mosca's inequality.** Michele Mosca proposed a simple way to decide whether you are in danger. Three numbers, in years:

- $x$: how long the data must stay secret,
- $y$: how long your migration to post-quantum cryptography will take,
- $z$: how long until a CRQC exists (unknown, so you try several guesses).

If $x + y > z$, you are already too late for that data: it will still need protection after the machine arrives, and your new locks will not be ready in time.

Worked examples, with $z = 12$ years as a pure guess:

| System | $x$ | $y$ | $x + y$ | Compared with $z = 12$ |
|---|---|---|---|---|
| Medical records | 25 | 5 | 30 | 30 > 12, at risk now |
| Diplomatic cables | 10 | 8 | 18 | 18 > 12, at risk now |
| Web shop session | 0.001 | 2 | about 2 | 2 < 12, can wait a little |

Notice what the table shows. A short-lived secret is safe even with a slow migration, but a long-lived secret is at risk even if Q-Day is far away. Change the guess to $z = 30$ and the diplomatic cables ($18 < 30$) become safe, while the medical records ($30 = 30$) sit exactly on the edge. The inequality does not predict anything. It tells you which systems to move first.

**Qubit counts.** Shor's algorithm works on logical qubits, each built from many physical ones. Gidney and Ekerå (2019) counted about 20 million noisy physical qubits to break RSA-2048 in about eight hours. Today's largest machines have far fewer reliable qubits than that.

?? A secret must last 10 years, and the migration will take 8 years. If Q-Day is 12 years away, what does Mosca's inequality say?
- Safe, because 10 is less than 12.
- Safe, because 8 is less than 12.
- *At risk, because 10 + 8 = 18 is greater than 12.
- It cannot be used without knowing the exact algorithm.
>> The data must outlive Q-Day by six years, and the migration alone would not finish in time.

## 4
```python
def mosca(shelf_life, migration, q_day):
    """Years of exposure. A positive result means you are already behind."""
    return shelf_life + migration - q_day

systems = {
    "medical records": (25, 5),
    "diplomatic cables": (10, 8),
    "web shop session": (0.001, 2),
}
for q_day in (8, 12, 20, 30):
    print(f"Q-Day in {q_day} years")
    for name, (x, y) in systems.items():
        gap = mosca(x, y, q_day)
        print(f"  {name:18s} {'AT RISK by %.1f years' % gap if gap > 0 else 'ok by %.1f years' % -gap}")
```

**What to protect first.** The fix for harvest-now risk is the key exchange, because that is what a recorder needs to break. Moving a TLS connection to a hybrid exchange protects every later recording at once ([[hybrid-kex]], [[dns-tls]]). Data at rest encrypted with AES needs only a check that the keys are 256 bits and are not themselves wrapped with RSA.

**Estimates of cost.** The 2019 and 2025 Gidney papers count qubits for RSA-2048 under stated assumptions: a surface-code error-correcting layout, physical error rates around one in a thousand, and fast classical decoding. Change any assumption and the number moves. Elliptic-curve keys are smaller, so breaking them needs fewer logical qubits than RSA-2048, which is one reason agencies treat elliptic curves as no safer.

**Failure modes in planning.**

- Treating Q-Day as a single known date.
- Forgetting data that already left your control, such as backups, archived email and recorded VPN traffic.
- Assuming signatures and key exchange are equally urgent.
- Waiting for a quantum computer to appear before starting a migration that takes years ([[crypto-agility]]).

?? Why do planners put key exchange ahead of signatures when worrying about harvest now, decrypt later?
- Signatures are never affected by quantum computers.
- Key exchange is slower than signing.
- *Recorded key exchanges can be broken later to read old traffic, while a signature must be forged while the attacker has the machine.
- Signatures cannot be post-quantum.
>> Only confidentiality has a harvesting attack; authentication fails only from the moment the machine exists.

## 5
**Where the threat comes from.** Shor (1994) gave efficient quantum algorithms for factoring and for discrete logarithms, and Grover (1996) gave a quadratic speed-up for unstructured search ([[shor]], [[grover]]). The theory has not changed. What has changed is the engineering estimate of how big a machine must be.

**Falling estimates.** Gidney and Ekerå (2019) put RSA-2048 at about 20 million noisy qubits and around eight hours, assuming a surface-code design. Gidney (2025) reduced the figure to under a million noisy qubits and under a week, using better arithmetic circuits and error-correction tricks. Both are resource estimates, not experiments: no one has factored a number of that size.

**What hardware offers.** Experiments have shown error correction improving as codes grow, and machines now have hundreds to thousands of physical qubits, but with error rates and connectivity that fall well short of what those estimates need ([[logical-qubits]], [[qubit]]). The gap between a few good logical qubits and thousands of them is the main open question.

**The timing debate.** Surveys of quantum researchers give a wide spread of opinions on when a CRQC could exist. Some experts expect it within the 2030s; others think much longer or never at this scale. Agencies do not need to settle this. They plan from Mosca's inequality, and NIST's transition report (IR 8547, drafted in 2024 and finalised in October 2026) says RSA and elliptic-curve schemes will be deprecated after 2030 and disallowed after 2035 ([[pqc]]).

**Open questions.** How soon error correction scales. Whether new algorithms or better compilation will cut the numbers again. How much already recorded traffic is worth anyone's trouble to store. And how to measure progress honestly when no one will announce the day.

?? What kind of result are the Gidney and Ekerå (2019) and Gidney (2025) figures for breaking RSA-2048?
- Experimental demonstrations on real machines.
- *Resource estimates of the qubits and time a future machine would need, under stated assumptions.
- Proofs that RSA is already broken.
- Predictions of the exact date of Q-Day.
>> They count what a design would need; nobody has built such a machine.

@@ pqc-standards
say: After a public contest that began in 2016, NIST published ML-KEM, ML-DSA and SLH-DSA in August 2024 as the first post-quantum standards, with more schemes following so that not everything rests on one kind of maths.
mixup: The new algorithms are not quantum technology, and they do not need a quantum computer. They run on ordinary chips and phones; they are classical maths problems believed to be hard even for quantum computers. Believed, not proven.
real: In 2016 the US National Institute of Standards and Technology began a public competition for quantum-resistant algorithms. Teams from around the world submitted designs and then spent years attacking each other's. In July 2022 NIST selected its first winners, and in August 2024 it published three standards: FIPS 203, 204 and 205. During the same contest SIKE, a candidate with very small keys, was broken in 2022 by Wouter Castryck and Thomas Decru with a classical attack that ran on a single laptop core.

## 1
Suppose a city wants to replace every lock on every door, because someone has invented a new kind of lockpick. How would you decide which new locks to buy? You could ask one locksmith. Better, you hold a contest: anyone can submit a lock design, and every other locksmith is invited to try to break it, for years, in public.

The designs that survive get chosen. The ones that crack are thrown out, and that is a success, because the crack was found before the lock was fitted to your front door.

That is how the new quantum-safe locks were picked. A US standards body ran the contest, and the winners got official names. One kind of lock is for **agreeing a secret key** (KEM stands for key encapsulation mechanism). Other kinds are for **signing** messages so people know who wrote them.

?? Why is it a good thing that some candidates in the contest were broken?
- It made the contest cheaper.
- *Breaking them in public, before use, shows which designs are weak.
- It proved quantum computers exist.
- It meant every design was safe.
>> Public attack is the test: a design that survives years of it earns trust, and one that falls is removed.

## 2
**The first three standards** (August 2024):

| Standard | Name | Earlier name | Job | Built on |
|---|---|---|---|---|
| FIPS 203 | ML-KEM | CRYSTALS-Kyber | Agree a shared secret key | Module lattices |
| FIPS 204 | ML-DSA | CRYSTALS-Dilithium | Digital signatures | Module lattices |
| FIPS 205 | SLH-DSA | SPHINCS+ | Digital signatures | Hash functions only |

**Key encapsulation.** A KEM works differently from Diffie-Hellman. One side publishes a public key. The other side uses it to create a random secret and a **ciphertext** that wraps it. Only the owner of the private key can unwrap it. Both sides now share a secret, which then feeds ordinary symmetric encryption.

**Why two signature schemes.** ML-DSA is fast and fairly compact, and rests on [[lattice-crypto|lattices]]. SLH-DSA has bigger, slower signatures, but its safety depends only on hash functions, a far older and simpler assumption. It is the cautious fallback in case lattices ever turn out to be weaker than hoped.

**More on the way.**

- **FN-DSA** (from Falcon): smaller signatures than ML-DSA, but tricky to implement safely. NIST is still standardising it.
- **HQC**: a second key-encapsulation scheme, chosen in 2025 as a backup. It is based on error-correcting codes, so it does not share ML-KEM's lattice maths.
- **FrodoKEM** and **Classic McEliece** are conservative alternatives with large keys. They are not NIST standards, but Germany's BSI includes both in its recommended key-establishment schemes, alongside ML-KEM.

**How to think about it.** Your public-key toolkit has two jobs, agreeing keys and signing, and these standards replace the old tools for both ([[public-key]], [[digital-signatures]]). [[pqc]] is the field; this is the list of what it chose. [[hybrid-kex]] is how the new KEM is used in practice.

?? What does a KEM such as ML-KEM produce when one side uses the other's public key?
- A signature and a hash.
- *A fresh shared secret and a ciphertext that lets only the key owner recover it.
- A password for the user.
- A longer public key.
>> Encapsulation makes a random secret and wraps it so only the private-key holder can unwrap it.

## 3
**Sizes in bytes.** The new schemes are fast but bulky. Here are the figures from the standards for key and message sizes, with today's tools beside them.

| Scheme | Public key | Ciphertext or signature |
|---|---|---|
| X25519 (key exchange) | 32 | 32 (the other party's key) |
| ML-KEM-768 | 1,184 | 1,088 ciphertext |
| Ed25519 (signature) | 32 | 64 |
| ML-DSA-44 | 1,312 | 2,420 signature |
| ML-DSA-65 | 1,952 | 3,309 signature |
| SLH-DSA-128s | 32 | 7,856 signature |
| SLH-DSA-128f | 32 | 17,088 signature |
| Falcon-512 (FN-DSA) | 897 | about 666 signature |

**Reading the table.** An ML-DSA-44 signature is about 38 times bigger than an Ed25519 signature (2,420 against 64). The smallest-signature SLH-DSA variant is about 123 times bigger. The public key of SLH-DSA, on the other hand, is tiny: 32 bytes. The "s" variants have small signatures but are slower to sign, and the "f" variants sign faster with larger signatures.

**Why a KEM key is bigger.** A lattice public key is a matrix of numbers that hides a secret with small noise. It takes about a thousand bytes to describe it. An elliptic-curve key is one point, which takes 32.

**Worked example.** A connection using ML-KEM-768 sends 1,184 bytes of key one way and 1,088 bytes of ciphertext back, so about 2,272 bytes in total, against 64 bytes for the two X25519 values. That fits easily in a couple of network packets, which is why key exchange moved first. A chain of three certificates each carrying a 1,312-byte key and a 2,420-byte signature is much heavier, and that is why signatures are harder to migrate.

?? Using the table, roughly how many times larger is an ML-DSA-44 signature than an Ed25519 signature?
- About 2 times.
- About 5 times.
- *About 38 times.
- About 1,000 times.
>> 2,420 divided by 64 is about 38.

## 4
```python
# Using liboqs through its Python wrapper (the Open Quantum Safe project)
import oqs
with oqs.KeyEncapsulation("ML-KEM-768") as server:
    public_key = server.generate_keypair()
    with oqs.KeyEncapsulation("ML-KEM-768") as client:
        ciphertext, secret_client = client.encap_secret(public_key)
    secret_server = server.decap_secret(ciphertext)
    assert secret_client == secret_server          # a shared 32-byte secret

with oqs.Signature("ML-DSA-44") as signer:
    pk = signer.generate_keypair()
    sig = signer.sign(b"hello")
    assert signer.verify(b"hello", sig, pk)
```

Names can differ between library versions. Early releases used the older names "Kyber768" and "Dilithium2".

**Where to get it.**

- **liboqs / Open Quantum Safe**: research and testing library.
- **OpenSSL 3.5** and later include ML-KEM, ML-DSA and SLH-DSA.
- **BoringSSL, Go's standard library, Bouncy Castle, AWS-LC, Rust crates**: production implementations with hybrid support.

**Practical numbers.** ML-KEM operations take microseconds to tens of microseconds on a modern CPU, close to or faster than elliptic-curve exchange. ML-DSA signs and verifies in well under a millisecond. The cost is mostly bytes on the wire, not CPU.

**Failure modes.**

- **Implementation leaks.** Lattice code is easy to write with timing leaks, as researchers showed in 2023 when they found secret-dependent division in some Kyber implementations (the "KyberSlash" attacks). Use constant-time, well-tested libraries.
- **Falcon's floating point.** FN-DSA needs careful floating-point sampling, which is hard to make constant-time and is why its standard has taken longer.
- **Decapsulation failures and validation.** Follow the standard's checks on inputs, and never invent your own mix of parameters.
- **Stateful hash signatures** (LMS, XMSS) are separate standards. They are safe only if you never reuse a one-time key, so they suit firmware signing and need careful state handling.

?? Why have the first migrations been about key exchange, not signatures?
- Key exchange does not matter.
- *ML-KEM adds only a couple of kilobytes to a handshake, while signatures and certificate chains grow far more.
- ML-DSA does not exist yet.
- Signatures cannot be hybrid.
>> A KEM key and ciphertext are modest in size; replacing every signature in a certificate chain is much heavier.

## 5
**The contest.** NIST's process began in 2016 and ran through rounds of public analysis until the first selections in July 2022. It resembles the earlier open competitions that produced AES and SHA-3. Two lessons from it: Rainbow, a signature finalist, was broken in 2022 by Ward Beullens on a laptop in a weekend, and SIKE, a key-exchange candidate with tiny keys, fell the same year to Castryck and Decru ([[cryptography-history]]). Both attacks were classical, and both came late in the process, which is a reminder that new maths gets less scrutiny.

**Lattice assumption.** ML-KEM and ML-DSA depend on module learning with errors, backed by worst-case-to-average-case reductions for the lattice problem family ([[lattice-crypto]]). The reductions say that breaking the scheme is as hard as solving certain lattice problems, but concrete parameter choices still rest on estimates of attacks. Researchers keep refining those estimates, and a drop of even a few bits matters. In late November 2026 Anthropic published theoretical papers describing a quantum algorithm aimed at structured lattices. Anthropic and outside experts said it has no practical consequences for current parameters, because the cost grows so large at real parameter sizes that it cannot be run in any realistic setting. The claim is recent and still being studied, so treat it as an example of how the field keeps testing the maths, not as a verdict.

**Diversity.** Because so much rests on lattices, NIST picked HQC (code-based) in 2025 as a backup KEM, and a further round of signature candidates has been running for those with other foundations. Code-based schemes like Classic McEliece, which dates from 1978, have decades of study but huge public keys, often hundreds of kilobytes or more.

**Open problems.** Whether structure in lattices can be exploited by a quantum algorithm in the way some fear. How to build compact signatures with confidence. How to prove implementations constant-time. And how to retire an algorithm in the field if it breaks, which is the question [[crypto-agility]] tries to answer.

?? Why did NIST select HQC as a backup key-encapsulation scheme in 2025?
- Because ML-KEM was found to be broken.
- *To have a second KEM based on different maths (error-correcting codes) in case the lattice assumptions weaken.
- Because HQC has the smallest keys.
- Because HQC replaces all signatures.
>> Diversity of hardness assumptions reduces the risk that one mathematical surprise breaks everything.

@@ hybrid-kex
say: Hybrid key exchange runs a classical method and a post-quantum method together and mixes the results, so an attacker must break both to read the connection.
mixup: Hybrid does not mean half protected. The final key is safe as long as either half holds, so a hybrid is at least as strong as its stronger part, at the cost of extra bytes and a little extra work.
real: In 2022 OpenSSH 9.0 made a hybrid of the NTRU Prime scheme and X25519 its default key exchange. In 2024 Chrome turned on a hybrid of X25519 and Kyber for TLS, and later in the year moved to the final standard version, X25519MLKEM768. Cloudflare's measurements have shown a large and rising share of its traffic using hybrid post-quantum key exchange. Signal added a post-quantum step to its key agreement in 2023, and Apple's iMessage added a similar one in 2024.

## 1
Imagine a safe with two locks, and the key to each lock is held by a different person. To open it, a thief would need to defeat both locks. If a clever new tool beats lock A, lock B still holds. If lock B turns out to have a flaw nobody knew about, lock A still holds.

A **hybrid key exchange** does that for the secret keys that protect your web browsing. Your computer agrees a key in the old, well-tested way, and also in the new quantum-safe way. Then it mixes the two results together to make the final key.

Why bother? The new locks are young, and the old ones are battle-tested but may one day fall to quantum computers. Using both costs a little extra and protects you against either one failing.

?? Why use two locks rather than just the new one?
- The new lock is always weaker.
- *If one lock turns out to be broken, the other still protects the secret.
- Two locks make the connection faster.
- The law requires exactly two.
>> The combined key is safe as long as at least one of the two methods is unbroken.

## 2
**Hybrid key exchange** agrees a shared secret in two ways at once, then combines the two secrets using a key-derivation function. The usual pair is a classical elliptic-curve exchange, X25519, and the post-quantum KEM, ML-KEM-768 ([[pqc-standards]], [[public-key]]). The named combination in TLS is **X25519MLKEM768**.

**Why not switch outright?**

- ML-KEM is standardised, but it is much younger than elliptic curves. Surprises, such as the 2022 break of SIKE, show why caution is sensible.
- Harvest-now-decrypt-later means the exchange needs quantum protection today ([[q-day]]).
- Classical X25519 has decades of analysis and fast, careful implementations.

**What the hybrid gives.** The connection is safe against a recorder with a future quantum computer, because ML-KEM resists it. It is also safe if ML-KEM is later found to have a flaw with no quantum computer, because X25519 still holds against classical attackers.

**What it costs.** Extra bytes in the handshake, about one and a bit kilobytes each way, and a little more CPU. Most users never notice.

**Where you meet it.** Visit a modern site with a recent browser and the key is likely already agreed this way ([[dns-tls]]). Messaging apps and SSH tools use similar designs.

**How to think about it.** A hybrid is insurance bought with bandwidth. It is the cheapest first step towards quantum safety, because only the two ends of a connection need updating, and certificates do not change. It also helps [[crypto-agility]]: the same pattern lets you drop one half later.

?? In a hybrid exchange, when is the final key safe?
- Only if both methods are broken.
- *As long as at least one of the two methods remains unbroken.
- Only if the classical method is unbroken.
- Only if a quantum computer is used.
>> Both secrets feed the final key, so an attacker who has only one of them learns nothing useful.

## 3
**Sizes on the wire.** In the TLS 1.3 handshake, the client sends one key share and the server answers with another.

| | Client sends | Server sends |
|---|---|---|
| X25519 alone | 32 bytes | 32 bytes |
| ML-KEM-768 alone | 1,184 bytes (key) | 1,088 bytes (ciphertext) |
| X25519MLKEM768 | 1,184 + 32 = 1,216 bytes | 1,088 + 32 = 1,120 bytes |

So a hybrid handshake adds about 2.3 kilobytes in total, compared with 64 bytes for plain X25519. The client's share is a little over one kilobyte, so the first handshake message often no longer fits in a single packet.

**Combining the secrets.** Each side now holds two secrets, $s_1$ from X25519 and $s_2$ from ML-KEM, each 32 bytes. They are not added or XORed carelessly. They are joined, ML-KEM first, into one string, and that string goes into the TLS 1.3 key schedule as its shared secret, where it is mixed with a record of the whole handshake:

$$\text{shared secret} = s_2 \,\|\, s_1$$

If an attacker learns $s_2$ but not $s_1$, the output is still unpredictable, because a secure key-derivation function treats the combined string as one input that is only as guessable as its secret part.

**Order matters in the name.** In X25519MLKEM768 the ML-KEM part comes first in the final TLS 1.3 codepoint, while the earlier draft X25519Kyber768 put X25519 first. The two are not interoperable, which is why software had to be updated when the final standard arrived.

?? How many bytes does the client send in an X25519MLKEM768 key share?
- 32
- 1,184
- *1,216
- 2,272
>> It is the 1,184-byte ML-KEM encapsulation key plus the 32-byte X25519 share.

## 4
```python
# Sketch of how the two shared secrets become one TLS secret
import hashlib, hmac
def combine(ss_mlkem: bytes, ss_x25519: bytes, transcript: bytes) -> bytes:
    ikm = ss_mlkem + ss_x25519                 # order fixed by the codepoint
    prk = hmac.new(b"hybrid-example", ikm, hashlib.sha256).digest()
    return hmac.new(prk, transcript + b"\x01", hashlib.sha256).digest()
```

This is only a sketch to show the idea, not a real TLS key schedule. Real stacks feed the concatenated secret into the TLS 1.3 key schedule, which uses HKDF.

**Turning it on.**

- **Browsers**: Chrome, Firefox and Edge support the hybrid by default in recent releases.
- **Servers and proxies**: OpenSSL 3.5 and later, BoringSSL, Go, and Cloudflare, AWS and Google front ends support it, often with a one-line configuration.
- **Check it**: `openssl s_client -groups X25519MLKEM768 -connect host:443` shows the negotiated group, or use browser developer tools.

**Problems seen in practice.**

- **Middlebox failures.** Some old firewalls and load balancers could not cope with a handshake message bigger than one packet, so connections failed. Large client hellos exposed bugs that had gone unseen.
- **Fallback.** A client offers hybrid first and falls back to classical, so make sure a downgrade attack cannot silently remove the protection.
- **Not signatures.** A hybrid key exchange does not change certificates. The handshake can still be authenticated with classical signatures, which a future quantum attacker could forge only in real time, not retroactively.

**Other designs.** Signal's PQXDH adds a Kyber step, the scheme now standardised as ML-KEM, to its existing key agreement. OpenSSH used a hybrid of sntrup761 and X25519 by default from version 9.0, and since version 10.0 its default is a hybrid of ML-KEM-768 and X25519. VPN protocols add post-quantum pre-shared keys.

?? What common deployment problem did big hybrid handshakes expose?
- Browsers could not do the maths.
- *Some middleboxes and servers failed when the first handshake message grew beyond one packet.
- ML-KEM keys were rejected by certificates.
- Hybrid broke symmetric encryption.
>> Old network equipment had assumptions about message size that larger key shares broke.

## 5
**Why hybrids at all.** Security agencies differ. European agencies, such as Germany's BSI and France's ANSSI, have recommended hybrids for the transition, so that nothing relies on a young scheme alone. The NSA has said it expects to use the standalone algorithms in national security systems. The disagreement is about how much confidence ML-KEM has already earned, and the cost of complexity. A hybrid also has more code to get wrong.

**Security theory.** Giacon, Heuer and Poettering (2018) and Bindel and colleagues (2019) studied how to combine key-exchange methods, and showed that careful combiners keep security if either component holds. Later work looked at how to prove this for protocols such as TLS, and at subtle points, such as whether each key share is bound into the final key.

**Expected lifetime.** Hybrids are expected to stay for years. Over time, confidence in ML-KEM could grow through further cryptanalysis, or it could fall. A hybrid lets deployments continue in either case, and the IETF drafts for TLS, SSH and others standardise the combinations.

**Open problems.** When, if ever, standalone ML-KEM is trusted enough to drop the classical half. How to do hybrid signatures and certificates, where the cost is far greater. How to prove composition secure in the real handshake. And how to keep the extra complexity from becoming the weak point ([[pqc-standards]], [[crypto-agility]]).

?? What is the main argument for keeping a classical half in a hybrid for now?
- Classical algorithms are immune to quantum computers.
- *ML-KEM is much younger, so the classical half guards against an unforeseen flaw in it.
- Hybrids use fewer bytes.
- Standards forbid ML-KEM on its own.
>> Combining insures against the new scheme failing; the cost is extra bytes and code.

@@ crypto-agility
say: Crypto-agility means building systems so the cryptography inside can be swapped without rebuilding everything, and migration means finding every use of old cryptography and replacing it in a sensible order.
mixup: Migrating to post-quantum cryptography is not one software update. The hard part is usually finding where cryptography is used, in code, devices, certificates and vendors' products, long before any algorithm is swapped.
real: In its transition report (NIST IR 8547, drafted in 2024 and finalised in October 2026), NIST says that RSA and elliptic-curve schemes at today's common strengths will be deprecated after 2030 and disallowed after 2035. Governments, including the US, have asked agencies to build inventories of where they use public-key cryptography. The reason is history: moving the web from SHA-1 certificates to SHA-2 took years even though the weakness was well known.

## 1
Imagine a big building whose locks were installed by many different people over thirty years. One morning the council says every lock must be replaced by next year. Where do you start?

First, you walk round and write down every lock: front doors, cupboards, the old safe in the basement, the padlock on the shed. You will find some you had forgotten. Then you decide which doors guard the most valuable things and need changing first. Last, you check that the new locks fit the old frames.

A well-built building makes this easy: every door uses the same standard frame, so you can swap the lock without rebuilding the wall. That is **crypto-agility**: designing computer systems so their secret-keeping parts can be swapped out. **Migration** is the walk round the building.

?? What is the first step in replacing all the locks in a big old building?
- Buy the most expensive lock.
- *Make a list of every lock, including forgotten ones.
- Replace the front door only.
- Wait until a thief arrives.
>> You cannot replace what you have not found, so the inventory comes first.

## 2
**Crypto-agility** is the ability to change cryptographic algorithms, key sizes and parameters without redesigning a system. **Migration** is the project of moving from vulnerable algorithms to [[pqc|post-quantum]] ones.

**Why it is needed.** RSA and elliptic curves are scheduled for retirement, and algorithms break or age. The US National Institute of Standards and Technology set out in IR 8547 (drafted in 2024, final in October 2026) that it will deprecate them after 2030 and disallow them after 2035. Other countries have similar timelines. Cryptography is also tangled through everything: web servers, VPNs, email, code signing, smart cards, [[dns-tls|TLS]] certificates and databases.

**The usual steps.**

1. **Inventory.** Find where public-key cryptography is used, including in third-party software, libraries, hardware and cloud services. The result is sometimes called a **CBOM**, a cryptographic bill of materials, which lists algorithms, key sizes, certificates and owners in a standard format.
2. **Rank by risk.** Decide which systems matter most using Mosca's inequality: how long must the data stay secret, and how long would migration take ([[q-day]])?
3. **Test.** Check what breaks when keys, signatures and handshakes get bigger ([[pqc-standards]]).
4. **Start with the cheap, high-value step.** Turn on [[hybrid-kex|hybrid key exchange]] for connections you control.
5. **Replace signatures and certificates**, which are slower to change.
6. **Keep it flexible.** Make the algorithm a setting you can change, not a decision baked into the code.

**What it is not.** It is not a promise of safety against all quantum attacks, and it is not only for large organisations. Even small teams depend on cryptography that vendors and libraries must update.

**How to think about it.** Crypto-agility is the cost of the next change, paid in advance. Systems with a clear list of what they use, and a standard way of changing it, move in months. Systems where the algorithm is hard-coded move in years.

?? What is a CBOM?
- A list of passwords.
- *A cryptographic bill of materials: a list of the algorithms, keys and certificates a system uses.
- A type of quantum computer.
- A tool that encrypts files.
>> It records what cryptography exists and where, so migration can be planned.

## 3
**Ranking systems.** Take four systems and apply Mosca's inequality with a guess that Q-Day is 15 years away. In each case $x$ is how many years the secret must last and $y$ is how many years migration will take.

| System | Secret must last ($x$) | Migration time ($y$) | $x + y$ | Verdict at $z = 15$ |
|---|---|---|---|---|
| Archived health records | 30 | 4 | 34 | Move first |
| Government contracts | 20 | 6 | 26 | Move first |
| Customer chat | 5 | 3 | 8 | Can wait a little |
| Short-lived login codes | 0 | 2 | 2 | Can wait |

Moving "first" does not mean doing everything at once. It means giving these systems the scarce engineering time.

**Inventory by hand.** Write one row per use of cryptography.

| Where | What | Algorithm today | Lifetime | Who owns it |
|---|---|---|---|---|
| Public website | TLS handshake | ECDHE P-256, RSA certificate | seconds | web team |
| Backup archive | file encryption | AES-256, key wrapped with RSA-2048 | 10 years | IT |
| Firmware | code signing | ECDSA P-256 | 15 years | device team |

**What the example shows.** The backup row is the surprise. The data uses AES-256, which is fine, but the key that opens it is wrapped with RSA, and someone who recorded that wrapped key could break it later. The firmware row is slow to fix because devices in the field cannot easily get new verification keys. Finding such rows is most of the work.

**Test the size changes.** An ML-DSA-44 signature is 2,420 bytes against 64 for Ed25519, and an ML-KEM-768 key is 1,184 bytes. Anything with a fixed buffer or a small packet, such as a certificate field, a smart-card chip, an embedded device or a database column, may break.

?? Which row in the inventory is easy to miss but still exposes recorded data to the quantum threat?
- The AES-256 encryption of the backup itself.
- *The RSA-wrapped key that protects the AES key.
- The length of the file name.
- The colour of the website.
>> A strong cipher is only as safe as the key exchange or wrapping that protects its key.

## 4
```python
# A minimal agile design: algorithm is data, not code
import json, hashlib
REGISTRY = {}
def register(name):
    def deco(fn): REGISTRY[name] = fn; return fn
    return deco

@register("ecdsa-p256")
def sign_ecdsa(key, msg): ...

@register("ml-dsa-44")
def sign_mldsa(key, msg): ...

def sign(policy: dict, key, msg: bytes) -> dict:
    alg = policy["signature"]                  # from configuration
    return {"alg": alg, "sig": REGISTRY[alg](key, msg).hex()}   # algorithm id is stored with the data
```

**Design rules.**

- **Store the algorithm identifier** next to every signature, key or ciphertext, so old and new can coexist.
- **Never hard-code** key sizes, buffer sizes or algorithm names in many places.
- **Abstract** cryptography behind a small interface or a service, so there is one place to change.
- **Keep certificates and keys replaceable**: short-lived certificates and automated renewal (such as ACME) make rotation routine.
- **Prefer standard libraries** over custom code, and do not invent hybrids of your own.

**Finding cryptography automatically.**

- **Source scanners** look for calls to crypto libraries and for algorithm names. Scanners can write their findings in a standard format such as CycloneDX, which supports CBOMs.
- **Network scanners** record which TLS versions, cipher suites and key-exchange groups each server really offers.
- **Binary and firmware analysis** finds embedded keys and library versions.
- **Certificate inventories** from your certificate authority list issued certificates.

**Common blockers.** Hardware security modules and smart cards that cannot be updated; vendors with no post-quantum roadmap; protocols with fixed field sizes; very long-lived devices; certificate chains that grow past limits; and teams who have no owner for a legacy system. Plan to ask vendors for their dates, not to assume them.

**Order of work.** Hybrid key exchange for traffic you control ([[hybrid-kex]]), then long-lived data, then signing roots and firmware, then everything else. Build rollback and monitoring in: measure handshake failure rates and latency before and after each change.

?? Why store the algorithm identifier alongside each signature or key?
- So attackers can read it.
- *So old and new algorithms can coexist and be recognised during a gradual migration.
- Because standards forbid unlabelled data.
- To make signatures shorter.
>> A system that records which algorithm made a value can verify old data and accept new data at the same time.

## 5
**Policy.** NIST's transition report (IR 8547, final in October 2026) deprecates RSA and elliptic curves after 2030 and disallows them after 2035. Agencies in other countries have set similar milestones in the 2030s. The exact dates differ, and some are still drafts, so check the current text before relying on any of them ([[pqc-standards]]).

**Research on agility.** Papers on crypto-agility ask what it means to be agile without being fragile. Too many negotiable options give attackers downgrade paths, as seen in older versions of TLS where weak cipher suites could be forced. Modern protocols such as TLS 1.3 therefore keep the list short and fix it carefully. The tension is between swapping easily and agreeing on a tiny set of safe choices.

**Automation.** Cryptographic inventory tools are improving, and some use language models to read code and configuration and to propose changes. The risk is a tool that confidently rewrites security-critical code incorrectly, so a human review and tests are still needed. Whether AI can safely automate large migrations is open.

**What nobody knows yet.**

- How large the real cost of migration will be for embedded devices and industrial systems that live for decades.
- Whether the first generation of post-quantum signatures will need replacing too, if new attacks appear.
- How to migrate signatures and certificates on the open web, where thousands of independent parties must move together.
- How to measure progress: how much traffic is protected, and how much data has already been harvested ([[q-day]]).

The practical lesson from the SHA-1 and RC4 retirements is that the date a weakness is announced is long before the date old algorithms disappear, so the people who start the inventory early gain time.

?? What tension do researchers describe in designing agile cryptographic systems?
- Faster computers make agility pointless.
- *More choice makes swapping easier but gives attackers more options to force a downgrade.
- Agility requires quantum hardware.
- Standards bodies ban agility.
>> Flexibility and a small set of safe options pull in opposite directions.

@@ quantum-blockchain
say: Blockchains prove ownership with elliptic-curve signatures, so a large quantum computer could forge a spend from any coin whose public key is visible, and the main debate is how to move to quantum-safe signatures in time.
mixup: Quantum computers would not "break Bitcoin" in one go. Mining uses hashing, which is barely affected. The risk is to the signatures that authorise spending, and mostly to coins whose public keys are already on show. How soon this matters, and what to do about coins that never move, are open debates.
real: Bitcoin developers have discussed the quantum question for years, and in the 2020s the discussion became a concrete proposal. BIP-360, written by Hunter Beast and others, proposes a new kind of output that cannot be spent with a bare public key, which would remove the most exposed route. Its details and even its name have changed during discussion (it began as pay to quantum-resistant hash and was later described as pay to Merkle root, or P2MR). It is a proposal, not part of Bitcoin.

## 1
A bank vault opens for anyone who can produce a signature that matches the one on file. Your signature is hard to fake because only you know how you write it. Now imagine a forger arrives with a new machine that can work out how you sign, just by looking at the signature on file.

On many blockchains, ownership of a coin works much like this. You prove you may spend a coin by making a digital signature with a secret key. Everyone can check it against a public key. Today nobody can work out the secret from the public key. A big enough quantum computer might.

Coins whose public key is still hidden are safer, because the forger has nothing to look at yet. Coins whose public key is on the public ledger are the exposed ones. This is why people argue about how and when to move to new, quantum-safe signatures.

?? What would a quantum computer attack on a blockchain be aiming to do?
- Slow down the internet.
- *Work out a secret signing key from its public key, then forge a spend.
- Delete the whole ledger.
- Change the rules of the game.
>> If the secret key can be recovered, the forger can sign as the owner.

## 2
On Bitcoin and most other blockchains, a coin can be spent by whoever can produce a valid [[digital-signatures|signature]] for the owner's public key. Bitcoin uses elliptic-curve signatures (ECDSA, and since 2021 also Schnorr signatures) on the secp256k1 curve. [[shor|Shor's algorithm]] solves the elliptic-curve discrete logarithm problem, so a large enough quantum computer could compute the private key from the public key ([[q-day]]).

**What is not at risk.** Mining uses the SHA-256 hash. A quantum computer running [[grover|Grover's algorithm]] gives only a quadratic speed-up there, which is not expected to be a practical way to take over mining. Hashes used for addresses are similarly a smaller worry.

**What is at risk: exposed public keys.**

- **Early pay-to-public-key outputs.** The first coins mined in Bitcoin's early years paid directly to a public key, so the key sits on the ledger for anyone to see.
- **Reused addresses.** An ordinary address is a hash of the public key, which hides the key until the owner spends from it. When a coin is spent, the public key is revealed. If other coins remain at the same address, they are now exposed.
- **Taproot outputs.** Since 2021, Taproot outputs put a (tweaked) public key on the ledger from the start.
- **Coins in transit.** When you spend, your public key goes into the network, and an attacker with a fast enough quantum computer could in theory try to forge a competing spend before your transaction is confirmed. This needs a machine far faster than one that only breaks a single key slowly.

**The response, in outline.** Add a post-quantum signature option, hide public keys until spend, and give owners a way to move coins to the new type. That needs agreement, because Bitcoin changes by consensus.

**How to think about it.** This is [[crypto-agility]] under hard conditions: no central owner, no forced upgrade, and funds that last as long as anyone holds the key. The risk is a race between a quantum timeline nobody knows and a social process that is slow by design.

?? Which kind of coin is generally considered most exposed to a future quantum attack?
- Coins that have never been mined.
- *Coins whose public key is already visible on the ledger, such as early pay-to-public-key outputs or reused addresses.
- Coins stored on paper.
- Every coin equally, including its hash.
>> The attacker needs the public key to work out the private key.

## 3
**Public key, address, and what the ledger shows.** A hashed address is a short fingerprint of the public key.

| Output type | Shows public key on ledger before spending? | Notes |
|---|---|---|
| Pay to public key (early coins) | Yes | The key is in the output itself |
| Pay to public key hash (classic address) | No, until spent | Revealed when spent; reuse leaves other coins exposed |
| Taproot | Yes (tweaked key) | The key is in the output, though spending can go through a script path instead |
| Proposed P2MR (BIP-360) | No key-path spend | A design that removes the key-path option |

**Bigger signatures.** A Schnorr signature in Bitcoin is 64 bytes and a Taproot public key is 32 bytes, 96 bytes together. An ML-DSA-44 signature and key together are 2,420 + 1,312 = 3,732 bytes, which is about 39 times as much. Taking the figures at face value, a block that holds roughly a million bytes of spend data could carry about 1,000,000 / 96, or over 10,000, such signatures today, but only about 270 with ML-DSA-44. In practice the real figure depends on the other data in each transaction and on Bitcoin's weight rules, so treat these numbers as an illustration of the trade-off, not a forecast.

**The attack window.** A new block arrives about every ten minutes. For a transaction already broadcast, an attacker would have to recover the key and publish a competing spend in that window. This is why different experts rank the risk to coins at rest (the exposed public key) as larger than the risk to coins in motion.

**A thought experiment.** Suppose a wallet reuses one address for ten payments. Once the first spend reveals the public key, the other nine payments' coins sit under a revealed key. Not reusing addresses removes that exposure for future coins.

?? Why is a post-quantum signature a problem for transaction capacity on a blockchain?
- Post-quantum signatures cannot be checked.
- *Each one is far larger than a 64-byte signature, so fewer transactions fit in a block.
- They need miners to use quantum computers.
- They make addresses shorter.
>> Larger signatures take more space in a block that has a fixed size limit.

## 4
```python
# Rough capacity illustration (not Bitcoin's real weight rules)
BLOCK_BYTES = 1_000_000
schemes = {
    "Schnorr (64 sig + 32 key)": 64 + 32,
    "ML-DSA-44 (2420 sig + 1312 key)": 2420 + 1312,
    "SLH-DSA-128s (7856 sig + 32 key)": 7856 + 32,
}
for name, size in schemes.items():
    print(f"{name:34s} {size:6d} bytes -> {BLOCK_BYTES // size:6d} per MB")
```

Running this gives about 10,416, 267 and 126 signatures per megabyte for the three lines.

**Options under discussion.**

- **Hide public keys.** Outputs that cannot be spent with a bare public key, for example the BIP-360 proposal. This reduces exposure for new coins but does nothing for coins already exposed.
- **Add post-quantum signatures** through a soft fork, which keeps old nodes working. Candidates include ML-DSA, SLH-DSA, and hash-based schemes with small keys. FN-DSA has smaller signatures but a harder implementation.
- **Aggregation and new proofs.** Research into zero-knowledge proofs that show a hidden secret without posting a large signature is one idea for saving space.
- **Wallet practice.** Avoid address reuse, so keys stay hidden until needed.
- **Other chains.** Ethereum researchers have described plans to move accounts to quantum-safe signatures, and some newer chains already offer such options. Details vary by chain and are still changing.

**What is hard.**

- **Verification cost.** Larger signatures also take more bandwidth and storage for every node to keep.
- **Migration by every owner.** A holder must actively move coins to a new output type. Lost-key coins and long-dormant coins cannot be moved.
- **Soft fork politics.** Any change needs broad agreement among developers, miners, exchanges and users.

**Testing.** Developers prototype with liboqs and run experimental test networks, measuring block size, validation time and fees.

?? Why does a soft fork suit adding a new signature type to Bitcoin?
- It deletes old coins.
- *It adds new rules that old software still accepts, so the network need not all upgrade at once.
- It needs no agreement.
- It changes the hash function.
>> A soft fork tightens or extends the rules in a backward-compatible way, which is the usual route for Bitcoin upgrades.

## 5
**The debate about unmoved coins.** Nobody knows what should happen to coins at exposed addresses whose owners never move them, including early coins whose keys may be lost. Some argue for a deadline after which old-style spends are disabled, to prevent a thief with a quantum computer from taking them and flooding the market. Others argue that freezing coins breaks the principle that ownership comes from a key alone, and set a precedent. A third view is to wait and see. This is a matter of values and governance as much as technology, and it is genuinely open. This page gives no view on it and no financial advice.

**When might it matter?** The timeline is unsettled. Resource estimates for breaking elliptic-curve keys are smaller than for RSA-2048, and Gidney's 2025 work lowered the RSA figure to under a million noisy qubits. Elliptic-curve estimates have also been studied, for example by Roetteler and colleagues (2017), who counted the logical qubits for Shor's algorithm on curves of various sizes. But no machine near this scale exists, and some researchers expect it later than others ([[q-day]], [[logical-qubits]]).

**Proposals.** BIP-360 (Hunter Beast and others) is the best-known Bitcoin proposal to remove bare-key spending paths. Others suggest a commit-and-reveal scheme in which owners can prove, later, that they controlled a key before the transition. These ideas are discussed on developer mailing lists and are subject to change.

**Other blockchains.** Each chain has its own signature types and its own governance. Chains with account models and active upgrade processes may move faster; others face the same social challenge as Bitcoin.

**Open problems.** Whether a post-quantum signature can be both small and trusted. How to prove ownership of exposed or lost coins safely. How to handle signature size without raising fees. And how to coordinate a global network that has no leader ([[pqc-standards]], [[crypto-agility]]).

?? What makes the question of unmoved, exposed coins an open debate?
- It is a settled technical fact.
- *It mixes technical choices with values, such as whether old coins should ever be frozen or left to their keys.
- Quantum computers have already stolen them.
- Nobody owns any coins.
>> There is no agreed answer, because the options trade security for the principle that only the key holder controls a coin.
