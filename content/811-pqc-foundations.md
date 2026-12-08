@@ public-key
say: Public-key cryptography gives you two linked keys, one to publish and one to keep, so strangers can agree a secret or check each other's identity without ever meeting.
mixup: "Public-key" does not mean the encryption is weak or open. Everything about the scheme is public except the private key, and the safety comes from maths that is hard to reverse. Post-quantum cryptography is still public-key cryptography; only the hard maths underneath changes.
real: Whitfield Diffie and Martin Hellman published the idea of agreeing a secret in public in 1976, and Rivest, Shamir and Adleman published RSA in 1977. In 1997 the British government revealed that its signals agency, GCHQ, had found the same ideas earlier, with James Ellis, Clifford Cocks and Malcolm Williamson working in secret from the early 1970s. Today the same idea starts almost every secure web connection.

## 1
Imagine you want strangers to be able to send you secret letters. You make a thousand identical open padlocks and leave them in a bowl on the town square. Anyone can take a padlock, put their letter in a box, and snap the padlock shut. Once it clicks, nobody can open that box, not even the person who locked it. Only you have the key to the padlocks.

You never had to meet any of the senders or pass them a key. The padlock is public. The key stays in your pocket.

That is **public-key cryptography**. Every user has two keys that belong together: a **public key** that you hand to the whole world, and a **private key** that you never share. Whatever the public key locks, only the private key opens. It is how two computers that have never met can set up a secret while everyone on the internet listens.

?? In the padlock picture, what does the public key correspond to?
- The key in your pocket.
- *The open padlocks anyone can take and snap shut.
- The letter inside the box.
- The town square.
>> The public key is the part you hand out freely; only the private key opens what it locks.

## 2
**Public-key cryptography**, also called asymmetric cryptography, uses a pair of mathematically linked keys. Older methods, such as the ciphers in [[crypto]], use one shared key, which means both sides must somehow agree it first. A key pair removes that problem.

It gives you three jobs:

- **Encryption**: lock a message with someone's public key so only their private key reads it. RSA is the classic example.
- **Key exchange**: two sides each use their own private key and the other's public key to reach the same shared secret, which is then used for fast ordinary encryption. Diffie-Hellman and its elliptic-curve version (ECDH, such as X25519) do this.
- **Signatures**: prove who wrote something, covered in [[digital-signatures]].

**Where you meet it.** Every secure website visit starts with a key exchange before the fast encryption takes over. Messaging apps, VPNs, software updates and Bitcoin all use it.

**What it is not.** It is not used to encrypt your whole conversation. It is slow and clumsy for large data, so it only sets up a short key, and a fast symmetric cipher does the bulk work. It is also not a different thing from post-quantum cryptography ([[pqc]]): the new standards are public-key systems too.

**How to think about it.** Every scheme is a lock built from a [[one-way-functions|one-way function]] with a trapdoor: easy to run forwards, practically impossible to run backwards unless you hold the private key. RSA uses multiplying primes, and Diffie-Hellman and elliptic curves use the discrete logarithm. A large quantum computer running [[shor|Shor's algorithm]] makes both easy to reverse, which is the whole reason for [[q-day|Q-Day]] and for [[hybrid-kex|hybrid key exchange]] today.

?? What is public-key cryptography mostly used for in a secure web connection?
- Encrypting every byte of the page.
- *Agreeing a short shared key, which a fast ordinary cipher then uses.
- Compressing the page.
- Hiding the website's address.
>> It is slow, so it sets up the key and a symmetric cipher does the bulk work.

## 3
The clock sums of modular arithmetic make both classic schemes small enough to do by hand. Write $a \bmod n$ for the remainder after dividing by $n$.

**Toy RSA.** Pick two primes, $p = 61$ and $q = 53$.

- Public modulus: $n = 61 \times 53 = 3233$.
- Let $\varphi = (p-1)(q-1) = 60 \times 52 = 3120$.
- Choose a public exponent $e = 17$ (it shares no factor with 3120).
- The private exponent $d$ satisfies $e \cdot d \equiv 1 \pmod{3120}$. Here $d = 2753$, because $17 \times 2753 = 46801 = 15 \times 3120 + 1$.

The public key is $(n, e) = (3233, 17)$. The private key is $d = 2753$.

To send the message $m = 65$: ciphertext $c = 65^{17} \bmod 3233 = 2790$. To read it: $2790^{2753} \bmod 3233 = 65$. It works because raising to the power $e \cdot d$ returns you to the start. Anyone can compute $c$ from the public key. Getting $d$ without $p$ and $q$ means factoring 3233 first. Here that takes a second; for a 2048-bit $n$ it is hopeless on ordinary computers.

**Toy Diffie-Hellman.** Public numbers: prime $p = 23$ and base $g = 5$.

- Alice picks a secret $a = 6$ and sends $A = 5^6 \bmod 23 = 8$.
- Bob picks a secret $b = 15$ and sends $B = 5^{15} \bmod 23 = 19$.
- Alice computes $B^a = 19^6 \bmod 23 = 2$. Bob computes $A^b = 8^{15} \bmod 23 = 2$.

Both get 2, because both equal $5^{ab}$. A listener sees 23, 5, 8 and 19, but not 6 or 15. To find 6 they must answer "which power of 5 gives 8?", the discrete logarithm. With a prime of this size you can find it by listing powers. With a prime of 2048 bits you cannot.

?? In the toy Diffie-Hellman, why do Alice and Bob both end up with 2?
- They agreed it over the phone.
- *Each computes 5 raised to the product of both secrets, 5^(6×15), modulo 23.
- Because 2 is the smallest prime.
- The eavesdropper sends it to both.
>> $(5^{15})^6$ and $(5^6)^{15}$ are the same number, and only the two secret holders can compute it.

## 4
**Real RSA** uses primes of 1024 bits or more, so $n$ has 2048 bits or more, and adds padding. Never use "textbook" RSA, as in the toy: it is deterministic, so the same message always gives the same ciphertext, and it has algebraic weak spots. Use OAEP padding for encryption. Here is the toy in pure Python, for learning only:

```python
p, q, e = 61, 53, 17
n, phi = p * q, (p - 1) * (q - 1)
d = pow(e, -1, phi)                  # modular inverse (Python 3.8+): 2753
c = pow(65, e, n)                    # 2790
assert pow(c, d, n) == 65
```

**Key exchange with a real library** (the `cryptography` package):

```python
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes

a, b = X25519PrivateKey.generate(), X25519PrivateKey.generate()
shared_a = a.exchange(b.public_key())
shared_b = b.exchange(a.public_key())
assert shared_a == shared_b          # 32 bytes both sides agree on
key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None, info=b"demo").derive(shared_a)
```

Never use the raw shared secret as a key; pass it through a key-derivation function such as HKDF.

| Scheme | Hard problem | Typical size | Notes |
|---|---|---|---|
| RSA-2048 | Factoring | 256-byte public number | Roughly 112 bits of security by NIST's reckoning |
| X25519 | Elliptic-curve discrete log | 32-byte public key | Fast, small, widely deployed |
| secp256k1 | Same, a different curve | 33 bytes compressed | The curve Bitcoin uses |
| ML-KEM-768 | Module lattices ([[lattice-crypto]]) | 1,184-byte public key | Post-quantum, covered in [[pqc-standards]] |

Elliptic curves were proposed for cryptography independently by Neal Koblitz and Victor Miller in 1985. They need much smaller keys for the same classical security, because the best attacks on them are generic and cost about the square root of the group size.

**Failure modes.** Bad random numbers (a weak private key), reusing a key where a fresh one was needed, missing authentication (you agreed a key with a stranger rather than your bank, the "man in the middle"), and skipping the key-derivation step. Key exchange alone proves nothing about who you are talking to; that is why certificates and [[digital-signatures]] come with it.

?? Why is key exchange alone not enough to be sure you are talking to your bank?
- The shared secret is too short.
- *It agrees a key with whoever is on the other end, so you also need a signature or certificate to prove who that is.
- Banks do not use keys.
- Elliptic curves cannot be used for banking.
>> An impostor can run the same exchange; identity needs authentication on top.

## 5
**History.** Merkle's puzzles (1974) were an early public-key idea, Diffie and Hellman (1976) gave the first practical form of key exchange, and Rivest, Shamir and Adleman (1977) gave a way to encrypt and sign. Koblitz and Miller (1985) brought in elliptic curves. See [[cryptography-history]] for the longer story.

**The quantum problem.** Shor (1994) showed that a large quantum computer can factor integers and compute discrete logarithms in polynomial time, which breaks RSA, Diffie-Hellman and elliptic curves together ([[shor]]). Gidney and Ekerå (2019) estimated that factoring RSA-2048 would need about twenty million noisy qubits running for around eight hours; Gidney (2025) lowered the qubit estimate to under a million, with a run time of under a week. Such machines do not exist yet, but data recorded today could be decrypted later, so key exchange is migrating first ([[q-day]], [[hybrid-kex]]).

**The replacement.** NIST published ML-KEM as its first standard for post-quantum key exchange in 2024 ([[pqc-standards]]). Most deployments run it alongside X25519, so an attacker must break both.

**Debates.** How long a migration takes across billions of devices ([[crypto-agility]]); whether the newer assumptions will survive years of attack (two candidates, SIKE and Rainbow, were broken on ordinary computers in 2022); and how much extra size and latency applications will tolerate.

Open: whether better attacks on lattice problems exist, and how to prove any public-key scheme secure rather than merely unbroken. Nobody has proved that the one-way functions behind any of them exist.

?? Why are key exchanges being replaced before signatures in many deployments?
- Signatures are already quantum-safe.
- *Encrypted traffic recorded today could be decrypted once a quantum computer exists, while a forged signature must be made in real time.
- Key exchange is easier to break classically.
- Signatures are not used on the web.
>> "Harvest now, decrypt later" makes secrecy a present risk; forgery needs the machine to exist at the moment of attack.

@@ one-way-functions
say: A one-way function is quick to compute and hopelessly slow to undo, and a trapdoor function can be undone quickly by anyone who holds a secret shortcut. Multiplying two big primes is the classic example.
mixup: "One-way" does not mean impossible to reverse. It means no one knows a fast way to reverse it. Nobody has proved that true one-way functions exist, so every use today rests on a belief that decades of failed attacks make reasonable.
real: In February 2020 a team led by Boudot, Gaudry, Guillevic, Heninger, Thomé and Zimmermann factored RSA-250, a 250-digit (829-bit) number, after a computation lasting thousands of core-years. It was a record for a number of its kind. Real RSA keys today are 2048 bits or more, which puts them out of reach by a huge margin.

## 1
Mix a tin of blue paint into a tin of yellow. You get green in seconds. Now give the green to a friend and ask for the blue and yellow back. Impossible, however clever they are.

Some sums behave like that. Going forwards is easy. Going backwards is, as far as anyone knows, ruinously slow.

Here is a number sum. Multiply 61 by 53. A few seconds with pen and paper give 3233. Now go back the other way: "I am thinking of two primes that multiply to 3233, which are they?" You have to try them. For a four-digit number that is bearable. If the number had 600 digits, every computer on Earth working for longer than the age of the universe would not finish.

A sum that is easy one way and hopeless the other is a **one-way function**. If a secret shortcut turns the hard direction into an easy one, it is a **trapdoor function**, and that is exactly what a lock needs.

?? What makes a sum "one-way"?
- It can only be done once.
- *It is quick to do forwards but, as far as anyone knows, very slow to undo.
- It can only be done with a calculator.
- It always produces a prime number.
>> Forwards is cheap, backwards is infeasible without the secret.

## 2
A **one-way function** $f$ is easy to compute, yet given $f(x)$ it is infeasible to find $x$. A **trapdoor** version has a secret that makes inversion easy for whoever holds it. [[public-key]] cryptography is built from trapdoors: the public key lets anyone run $f$, the private key is the trapdoor that runs it backwards.

**Three problems cryptography relies on.**

- **Integer factorisation**: multiply two large primes, then ask for the primes back. RSA relies on it.
- **Discrete logarithm**: raising a number to a power, modulo a prime, is quick. Asking "which power gave this result?" is slow. It is the reverse of the powers you meet in [[exp-log]], but on a clock face instead of a line. Diffie-Hellman relies on it, and elliptic-curve cryptography relies on the same idea on a different kind of group, where the sum is repeated "adding" a point to itself.
- **Hashing**: a fingerprint of data that cannot be run backwards ([[crypto]]). It has no trapdoor, so it is one-way but not trapdoor.

**What it is not.** It is not a proof of security. Nobody has proved that any of these problems is hard. They are believed hard because the best minds have attacked them for decades without finding a fast method. And "hard" is only for ordinary computers.

**How to think about it.** Security is an arms race between the cost of using the function and the cost of attacking it. For factoring, the best known classical method, the number field sieve, is slower than any polynomial but faster than brute force, so key sizes have to keep growing. Then Shor (1994) found a quick quantum method for both factoring and discrete logarithms ([[shor]]). That is why cryptographers now look for different hard problems, such as [[lattice-crypto|lattices]], to build on.

?? Why is a hash function one-way but not a trapdoor function?
- It can be reversed by anyone.
- *Nobody, not even its designer, has a secret shortcut to reverse it.
- It is not a function.
- It always produces a prime number.
>> A trapdoor needs a secret that makes inversion easy, and a hash is designed to have none.

## 3
**Factoring by hand.** Give 3233 to someone and ask for its prime factors. The straightforward method is to divide by 2, 3, 5, 7, 11, and so on, up to $\sqrt{3233} \approx 56.9$. You find that 53 divides it: $3233 = 53 \times 61$. Trying only primes, that is 16 trial divisions at most. Going forwards took one multiplication.

How does this grow? To factor an $n$ made of two primes of about equal size, trial division may need up to about $\sqrt{n}$ steps. For a 2048-bit $n$, that is around $2^{1024}$ steps, a number with more than 300 digits. Even the much cleverer number field sieve still needs a vast amount of work at that size.

**Discrete logarithm by hand.** Take prime 23 and base 5. Going forwards:

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $5^k \bmod 23$ | 5 | 2 | 10 | 4 | 20 | 8 | 17 | 16 | 11 | 9 | 22 |

Going forwards from a given $k$ is a lookup, or repeated squaring for large $k$. Going backwards ("which $k$ gives 8?") means scanning the list: $k = 6$. With 22 entries this is trivial. With a 2048-bit prime there are more entries than atoms in the universe, so listing them is out of the question.

**The trapdoor.** In RSA the secret is the pair of primes: knowing $\varphi = (61-1)(53-1) = 3120$ gives the private exponent in one step ([[public-key]] shows it). Without 61 and 53, you must factor first.

?? Roughly how many trial divisions might it take to factor an n of 2048 bits that is the product of two similar-sized primes, by dividing up to its square root?
- About 2048.
- About a million.
- *About 2^1024, a number with more than 300 digits.
- It cannot be done at all, even in theory.
>> The square root of a 2048-bit number is a 1024-bit number, far beyond any computer's reach.

## 4
```python
def factor(n):
    f = 2
    while f * f <= n:
        if n % f == 0:
            return f, n // f
        f += 1
    return n, 1

print(factor(61 * 53))                 # (53, 61), instant
# factor(p * q) for two 1024-bit primes: this loop would never finish

def dlog(g, h, p):
    x = 1
    for k in range(1, p):
        x = x * g % p
        if x == h:
            return k

print(dlog(5, 8, 23))                  # 6
```

**Real attacks, by cost.**

| Problem | Best generic or classical method | Cost |
|---|---|---|
| Factoring $n$ | General number field sieve | Sub-exponential in the size of $n$ |
| Discrete log mod a prime | Number field sieve for discrete logs | Sub-exponential |
| Elliptic-curve discrete log | Pollard's rho and relatives | About the square root of the group size |

The last row explains why elliptic-curve keys are short. A 256-bit curve resists generic attack at about 128 bits of security, while RSA needs 3072 bits to give about the same. No sub-exponential attack on well-chosen curves is known.

**Typical numbers.** RSA-2048 is estimated at about 112 bits of security; RSA-3072 at about 128; a 256-bit curve at about 128.

**Failure modes.** Weak parameters (primes that are too close, curves chosen badly), bad random numbers that make two keys share a prime (so a quick check finds it), and side channels that leak the secret through timing. All of these attack the implementation, not the problem. The problem itself is hard; the code around it is where practitioners find bugs.

?? Why do elliptic-curve keys need to be much shorter than RSA keys for similar classical security?
- Elliptic curves are protected by quantum physics.
- *The best known attacks on them take about the square root of the group size, not a faster sub-exponential method.
- They use no prime numbers.
- Short keys are always secure.
>> Without a sub-exponential attack, size grows more slowly with security.

## 5
**Foundations.** Diffie and Hellman (1976) named the idea of a one-way trapdoor for communication. Rivest, Shamir and Adleman (1977) found the first practical trapdoor, using factoring. Koblitz and Miller (1985) moved the discrete logarithm to elliptic curves.

**Shor's result.** Shor (1994) gave a quantum algorithm for factoring and discrete logarithms that runs in polynomial time. It turns both problems into finding the repeating period of a function, which quantum computers handle well ([[shor]], [[quantum-advantage]]). That moved both from "believed hard" to "easy on a large enough quantum computer". Hardness against quantum computers is the new requirement.

**What kind of hardness?** Complexity theory cannot yet prove that one-way functions exist: doing so would show that P differs from NP, a famous unsolved problem ([[complexity]]). Factoring is not believed to be NP-complete, so it may be easier than the hardest problems. Cryptographers therefore look at problems with extra evidence: Ajtai (1996) showed that for certain lattice problems, being hard on average is as hard as the worst case, a link that factoring does not have ([[lattice-crypto]]).

**Surprises.** Hardness claims can fail without warning. SIKE, a candidate based on a different kind of elliptic-curve maths, was broken on an ordinary computer by Castryck and Decru (2022) late in NIST's process.

Open: whether one-way functions exist at all, whether factoring and discrete logs have fast classical methods nobody has found, and which problems stay hard against quantum computers.

?? What did Ajtai's 1996 result add that factoring does not have?
- A proof that lattices are quantum-proof.
- *A link between average-case and worst-case difficulty for certain lattice problems.
- A faster factoring method.
- A way to break elliptic curves.
>> Random instances of those problems are provably as hard as the hardest ones, which is a stronger kind of guarantee.

@@ digital-signatures
say: A digital signature is a stamp only the private key can make and anyone can check, proving who sent something and that it has not changed.
mixup: A digital signature is not a scanned picture of your handwriting. It is a number worked out from the exact content, so changing a single character makes the signature fail, and the same person's signature on two documents is two different numbers.
real: In 2010 the Stuxnet malware spread with driver files signed using certificates stolen from two real hardware companies, so Windows trusted them as genuine. The attack showed that a signature proves only that someone held the private key, so keeping private keys safe matters as much as the maths.

## 1
Think of a wax seal pressed with a ring that only you own. Anyone who sees the seal on a letter can tell it came from you, and if the seal is broken, they know the letter was opened. Nobody else can make a matching seal without your ring.

A **digital signature** does this for files and messages. Your private key is the ring. Instead of wax, you produce a short number worked out from the exact content of the message. Anyone with your public key can check the number. If a single letter of the message changes, or if someone else tries to sign, the check fails.

This is how your phone knows an update really came from its maker: the maker signed it, and the phone holds the maker's public key.

?? What happens to a digital signature if one letter of the signed message changes?
- Nothing, it still passes.
- *The check fails, because the signature belongs to the exact original content.
- The signature changes to match.
- The message is deleted.
>> The signature is computed from the content, so any change breaks the match.

## 2
A **digital signature scheme** has three steps:

1. **Generate** a key pair: a private signing key and a public verification key ([[public-key]]).
2. **Sign**: shrink the message to a fixed-size fingerprint with a hash ([[crypto]]), then apply the private key to the fingerprint to produce the signature.
3. **Verify**: anyone with the public key checks that the signature matches the message's fingerprint.

This gives you three promises: **authenticity** (the holder of the private key signed it), **integrity** (nothing changed after signing) and **non-repudiation** (the signer cannot easily deny it, as only they hold the key).

**Where you meet it.** Software updates and app stores, website certificates (a certificate is a public key signed by an authority that vouches for it), code signing, email signing, passports with chips, and every Bitcoin payment ([[quantum-blockchain]]).

**What it is not.** It does not hide the message: signed text can still be read by everyone. Encryption gives secrecy; a signature gives proof. It also does not prove the signer is who you think unless you trust the link between the public key and the person, which is what certificates are for.

**How to think about it.** A signature is [[public-key]] cryptography run in reverse: the private key does the stamping and the public key checks. Because the signed thing is a short fingerprint, the same method works for tiny messages and for huge files, including AI [[model-signing|model files]]. The classical schemes (RSA, ECDSA, Ed25519) fall to [[shor|Shor's algorithm]], so two of the first three [[pqc-standards|post-quantum standards]] are signature schemes.

?? Which promise does a signature give that plain encryption does not?
- Secrecy of the message.
- *Proof of who made it and that it has not been changed.
- Faster downloads.
- Protection from viruses.
>> Encryption hides content; a signature proves origin and integrity.

## 3
**A toy RSA signature.** Use the toy key from [[public-key]]: public $(n, e) = (3233, 17)$ and private $d = 2753$.

Let the "fingerprint" be a toy hash: add up the character codes of the message and take the remainder modulo 3233. Real hashes are far stronger, but this lets you follow the steps.

- Message "PAY 5": the codes add up to 319, so $h = 319$.
- **Sign**: $s = h^{d} \bmod n = 319^{2753} \bmod 3233 = 902$.
- **Verify**: compute $s^{e} \bmod n = 902^{17} \bmod 3233 = 319$. It matches the fingerprint of "PAY 5", so the signature is valid.

Now an attacker changes the message to "PAY 9". Its fingerprint is 323. Checking the original signature gives 319, not 323, so verification fails. To make a valid signature for "PAY 9" they would need $323^{2753} \bmod 3233$, which needs $d$, which needs the factors of 3233.

(In this toy the hash is so weak that other messages share a fingerprint, so a forger could cheat. That is why real schemes use a hash where finding two inputs with the same output is infeasible.)

**Why sign the hash, not the message?** The signing maths works on numbers of limited size, and signing a short fingerprint is far quicker than signing a whole file.

?? In the toy example, why does verification fail for "PAY 9"?
- The public key was changed.
- *The signature recovers fingerprint 319, but "PAY 9" has fingerprint 323.
- The private key is shared.
- 9 is bigger than 5.
>> The check compares the recovered fingerprint with the new message's fingerprint, and they differ.

## 4
```python
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.exceptions import InvalidSignature

sk = Ed25519PrivateKey.generate()
pk = sk.public_key()
msg = b"update-1.4.2.bin contents..."
sig = sk.sign(msg)                    # 64 bytes
pk.verify(sig, msg)                   # passes silently
try:
    pk.verify(sig, msg + b"!")
except InvalidSignature:
    print("tampered")
```

**Common schemes.**

| Scheme | Signature size | Public key | Notes |
|---|---|---|---|
| RSA-2048 | 256 bytes | 256 bytes | Old and widespread; slow to sign |
| ECDSA (P-256) | about 64 bytes | 64 bytes | Needs a fresh random number every time |
| Ed25519 (a form of EdDSA) | 64 bytes | 32 bytes | Fast, deterministic, hard to misuse |
| ML-DSA-44 | 2,420 bytes | 1,312 bytes | Lattice-based, post-quantum |
| SLH-DSA (small) | about 8 KB | 32 bytes | Hash-based, post-quantum, conservative |

Ed25519 was designed by Bernstein and colleagues (2011). Bitcoin uses ECDSA on the secp256k1 curve and, since 2021, also Schnorr signatures, a close relative.

**Failure modes.**

- **Repeated or guessable nonce in ECDSA**: the private key can be worked out from two signatures. Sony's PlayStation 3 signing key leaked this way around 2010. EdDSA avoids it by deriving the nonce from the message and key.
- **Leaked keys**: stolen certificates (Stuxnet) or keys committed to a public code repository.
- **Signing the wrong thing**: checking a signature but not what was signed, or not checking expiry or revocation.
- **Size**: post-quantum signatures are bigger, which matters for certificate chains and for small devices.

**Hash-based signatures** rest only on the security of a hash function, which is why they are seen as the most cautious post-quantum choice, at the cost of size and speed.

?? Why is a repeated random number in ECDSA dangerous?
- It makes signatures shorter.
- *Two signatures that share it let an observer work out the private key.
- It breaks the hash function.
- It only matters for RSA.
>> The maths of ECDSA lets a shared nonce be cancelled out, exposing the private key.

## 5
**History.** Diffie and Hellman (1976) described the idea of a digital signature. Rivest, Shamir and Adleman (1977) gave the first practical scheme. Schnorr (1989) and ElGamal (1985) described discrete-log signatures; ECDSA came from applying the DSA design to elliptic curves. Merkle (1979) and Lamport (1979) showed signatures can be built from hash functions alone, the ancestors of today's hash-based schemes.

**The quantum challenge.** Shor's algorithm ([[shor]]) lets a large quantum computer recover a private key from a public key, so forging RSA, ECDSA and EdDSA signatures becomes possible. Unlike secret messages, a forged signature must be made in real time, so signatures are a slower-moving risk than key exchange ([[q-day]]). Still, a certificate or a firmware key may be trusted for many years, so migration has to begin early ([[crypto-agility]]).

**The standards.** NIST published ML-DSA, based on module lattices, and SLH-DSA, a hash-based scheme, in 2024 ([[pqc-standards]]). A further lattice signature scheme, Falcon, is being standardised separately.

**Open problems.** Making post-quantum signatures smaller and faster, handling huge certificate chains, and signing at scale for AI: model weights, datasets and agent actions are increasingly signed so users can tell where they came from ([[model-signing]]). A signature proves who signed a model, not that the model is safe.

Open: how to move the whole internet's trust system to larger signatures, and whether newer lattice and hash-based designs will keep their security.

?? What does a signature on an AI model file prove?
- That the model is safe and accurate.
- *That the holder of the signing key vouches for exactly this file, unchanged.
- That the model was trained fairly.
- That the model cannot be copied.
>> A signature proves origin and integrity, not quality or safety.

@@ lattice-crypto
say: A lattice is an endless grid of points. Finding the grid point nearest a target, or solving equations blurred by small errors, seems hard even for quantum computers, so it is the main basis for the new post-quantum standards.
mixup: A cryptographic lattice is not a crystal lattice. Both are regular grids, but a crystal is atoms in three-dimensional space, while the lattices in cryptography live in hundreds of dimensions and are pure maths.
real: On 13 August 2024 the US standards body NIST published its first three post-quantum standards. Two of them, ML-KEM for key exchange and ML-DSA for signatures, are built on lattice problems, in the form called module learning with errors. They descend from the submissions known as CRYSTALS-Kyber and CRYSTALS-Dilithium.

## 1
Picture an endless sheet of graph paper with a dot at every crossing. That is a **lattice**: a regular grid of points that goes on forever. You can describe the whole grid with just two arrows. Start at the origin, take any number of steps along the first arrow and any number along the second, and you land on a dot.

Now someone drops a pin at a random spot between the dots and asks: "which dot is nearest?" On a square grid you simply round. But the same grid can be described by two bad arrows, long and almost parallel, so every step lands miles from where you aim. With those arrows, finding the nearest dot is a puzzle.

In two dimensions the puzzle is easy. In hundreds of dimensions, with a bad description of the grid, nobody knows a fast way, even with a quantum computer. That is a **lattice problem**. A good description is a secret key; a bad one is the public key.

?? What makes the nearest-point puzzle hard on a lattice?
- The grid has no points.
- *Starting from long, nearly parallel arrows, in very many dimensions, you cannot easily see which point is closest.
- It is always impossible.
- Lattices only exist in two dimensions.
>> With a badly chosen description of the grid in many dimensions, no fast method is known.

## 2
A **lattice** is the set of all whole-number combinations of some **basis** vectors ([[vector]]). The same lattice has many bases: short, nearly right-angled ones (good) and long, skewed ones (bad). Two famous problems:

- **Shortest vector problem (SVP)**: find the shortest non-zero point of the lattice.
- **Closest vector problem (CVP)**: given a target, find the nearest lattice point.

Both are believed hard in high dimensions, even for quantum computers. Shor's algorithm ([[shor]]) does not seem to help, because lattices have no repeating period for it to find.

**Learning with errors (LWE)**, introduced by Oded Regev in 2005, is a handy way to turn this into a cryptosystem. Take a secret list of numbers $s$. Publish many noisy equations about it: each is the sum of the secret entries times known numbers, plus a small random error, all modulo a number $q$. Without the errors, ordinary algebra recovers $s$ quickly. With the errors, it seems hopeless. Regev showed that solving LWE is as hard as certain worst-case lattice problems.

**Module-LWE** swaps the plain numbers for small blocks of polynomials. It keeps the hardness argument but makes keys much smaller and faster. ML-KEM and ML-DSA use it ([[pqc-standards]]).

**What it is not.** It is not a crystal grid ([[crystals-lattices]]). It does not use factoring or discrete logs, so Shor's algorithm does not apply directly.

**How to think about it.** A lattice scheme hides a short secret in plain sight inside a noisy system of equations. Its reach is wide: encryption, signatures and more. It joins the maths of [[vector|vectors]] and [[matrix|matrices]] to cryptography, and it is the reason the new standards are quantum-safe, as far as we know. Embeddings in AI also live in many dimensions, but that is a different use of high-dimensional space.

?? How is learning with errors different from ordinary equation-solving?
- It uses fewer equations.
- *Each equation has a small hidden error, which makes recovering the secret very hard.
- It has no secret.
- It only works on a quantum computer.
>> Without noise, algebra solves the system quickly; with noise, no fast method is known.

## 3
**Part 1: a 2D lattice with a good and a bad basis.**

Good basis: $b_1 = (3, 1)$ and $b_2 = (-1, 3)$. They are at right angles, each of length $\sqrt{10} \approx 3.16$.

Bad basis for the same lattice: $c_1 = b_1 + 4 b_2 = (-1, 13)$ and $c_2 = b_1 + 5 b_2 = (-2, 16)$. They are long (about 13 and 16) and nearly parallel. You can check both bases give the same grid: $b_1 = 5c_1 - 4c_2$, and $b_2 = c_2 - c_1$.

Target $t = (7, 6)$. Write $t = x\,b_1 + y\,b_2$.

- **With the good basis**: $x = (7 \cdot 3 + 6 \cdot 1)/10 = 2.7$ and $y = (7 \cdot (-1) + 6 \cdot 3)/10 = 1.1$. Round to $(3, 1)$: the point $3b_1 + b_2 = (8, 6)$, only 1 away from $t$.
- **With the bad basis**: solving for the same $t$ gives coordinates about $12.4$ and $-9.7$. Rounding gives $(12, -10)$, the point $(8, -4)$, which is about 10 away. Rounding with a bad basis lands far off.

The good basis is the private key, the bad basis the public one. In 2 dimensions, anyone can find a good basis. In several hundred dimensions, nobody knows how.

**Part 2: tiny LWE with and without noise.** Work modulo $q = 17$. The secret is $s = (5, 3)$. Public equations $a_1 s_1 + a_2 s_2 \equiv b$:

| Row | $a$ | Without noise: $b$ | Error $e$ | With noise: $b$ |
|---|---|---|---|---|
| 1 | (1, 2) | 11 | +1 | 12 |
| 2 | (3, 1) | 1 | −1 | 0 |
| 3 | (2, 5) | 8 | 0 | 8 |
| 4 | (4, 3) | 12 | +1 | 13 |
| 5 | (1, 6) | 6 | −1 | 5 |

**No noise.** Take row 2 minus 3 times row 1: $-5 s_2 \equiv 1 - 33 = -32 \equiv 2 \pmod{17}$. Since $-5 \equiv 12$ and $12 \times 10 \equiv 1$, we get $s_2 = 2 \times 10 = 20 \equiv 3$. Then $s_1 = 11 - 2 \cdot 3 = 5$. The secret is found in a few lines.

**With noise.** The same steps on the noisy right-hand sides give $s_2 = 14$ and $s_1 = 1$, which is wrong: it leaves large mismatches on the other rows. The true secret leaves tiny mismatches (each is just the hidden error, from $-1$ to $+1$). With only two secret numbers, you can try all 289 guesses and find the one that fits within the error. With hundreds of secret numbers, that search is impossible, and the errors stop algebra from working.

?? In the noisy toy system, why does ordinary elimination give the wrong secret?
- The modulus is too small.
- *The small errors in the right-hand sides get multiplied and mixed during elimination, so the answer drifts.
- The equations are linear.
- The secret has changed.
>> Elimination assumes exact equations; errors of size 1 become big wrong values after multiplying through.

## 4
```python
# Toy LWE (not secure): public key is (A, b = A s + e mod q), secret is s
import numpy as np
rng = np.random.default_rng(0)
q, n, m = 3329, 8, 16                       # q = 3329 is the modulus used by ML-KEM
s = rng.integers(-1, 2, n)                  # small secret
A = rng.integers(0, q, (m, n))
e = rng.integers(-2, 3, m)                  # small noise
b = (A @ s + e) % q

# Encrypt one bit by adding a random subset of rows, with the bit placed at q/2
r = rng.integers(0, 2, m)
u = (r @ A) % q
v = (r @ b + (q // 2) * 1) % q              # bit = 1
# Decrypt: v - u.s is small if bit = 0, near q/2 if bit = 1
d = (v - u @ s) % q
bit = int(q // 4 < d < 3 * q // 4)
print(bit)                                  # 1
```

The decryption works because $v - u \cdot s = r \cdot e + \text{bit} \cdot q/2$, and $r \cdot e$ stays small.

**Real parameters.**

| Scheme | Ring / module | Modulus $q$ | Sizes |
|---|---|---|---|
| ML-KEM-768 | Rank-3 module over polynomials with 256 coefficients | 3329 | public key 1,184 bytes, ciphertext 1,088 bytes |
| ML-DSA-65 | Rank (6,5) module over polynomials with 256 coefficients | 8,380,417 | public key 1,952 bytes, signature 3,309 bytes |

**Why structure?** Plain LWE needs large matrices. Ring-LWE (Lyubashevsky, Peikert and Regev, 2010) and module-LWE (Langlois and Stehlé, 2015) reuse one polynomial to fill a whole block, shrinking keys and using fast multiplication (the number theoretic transform).

**Attacks and debugging.** The best known attacks reduce the lattice basis with algorithms in the family of LLL (Lenstra, Lenstra and Lovász, 1982) and the stronger BKZ, then estimate the cost. Designers choose dimension and noise so that the cost exceeds the security target (for example 128 bits). The "lattice estimator" tool automates the estimates. Real failures are mostly in implementations: timing leaks, and decryption failures if the noise is too large.

?? Why is the error r · e small in the toy decryption?
- Because e is random.
- *Both r and e are small, so their sum of products stays far below q/4.
- Because q is large.
- Because the secret is zero.
>> Decryption works only while the accumulated noise stays small enough that the bit signal at q/2 is clear.

## 5
**Roots.** Ajtai (1996) showed a link between the average-case and worst-case difficulty of lattice problems, the first of its kind. Regev (2005) introduced LWE, with a quantum reduction from worst-case lattice problems, later made classical by Peikert (2009). Lyubashevsky, Peikert and Regev (2010) introduced ring-LWE, and Langlois and Stehlé (2015) analysed module-LWE. These became CRYSTALS-Kyber and CRYSTALS-Dilithium, then ML-KEM and ML-DSA ([[pqc-standards]]).

**Do the extra structure and the quantum threat matter?** The structured versions rely on harder-to-study assumptions than plain lattices. No damaging attack is known, but the field watches closely. In 2024 Yilei Chen posted a quantum algorithm for LWE-type problems, and a flaw was found in it within days, so its author retracted the main claim. In late November 2026 Anthropic published a quantum algorithm aimed at structured lattice problems. Commentators described it as faster only in theory, a galactic result ([[galactic-algorithms]]). Treat the details cautiously until independent experts have checked them; a result like this is a reason to keep watching, not a reason to panic.

**Beyond encryption.** LWE also supports fully homomorphic encryption, which computes on encrypted data ([[crypto]]), and other tools that matter for private machine learning.

**What is unknown.** How hard LWE really is for quantum algorithms, how much the ring and module structure helps attackers, and how large the safety margin is. Cryptographers also keep non-lattice backups, such as hash-based signatures, so that one broken assumption does not take down everything ([[crypto-agility]]).

?? What did Regev's 2005 result show?
- That lattices cannot be used in cryptography.
- *That breaking LWE is as hard as certain worst-case lattice problems.
- That Shor's algorithm solves LWE.
- That elliptic curves are insecure.
>> It connected a random-looking, usable problem to well-studied hard lattice problems.

@@ galactic-algorithms
say: A galactic algorithm wins on paper only for inputs so enormous that they never occur, so it matters for theory but not for practice.
mixup: A faster algorithm on paper does not mean a faster program, and a faster attack on paper does not mean a broken code. The speed-up may only appear for sizes beyond any real input, or may hide a huge constant that swamps it at every real size.
real: In 2019 David Harvey and Joris van der Hoeven gave a method to multiply two n-digit numbers in about n log n steps, matching what many experts had long expected to be the best possible. It is galactic: the method only pays off for numbers with far more digits than any computer could ever store. The multiplication your computer really does uses simpler methods that win at every real size.

## 1
A friend says she has found a quicker way to get to school. Her route is shorter by a thousand miles, but first you must dig a tunnel through a mountain, and the tunnel takes a thousand years to build. For the journey to school, the old, longer road wins every time. Only if you were making the trip a billion times would the tunnel pay off.

A **galactic algorithm** is like that. On paper it is faster than the best-known method, with a better "growth rate". But the cost of setting it up is so huge that you would need inputs of an absurd size, galaxy-sized, before it came out ahead. Nobody ever has an input that big, so the old method wins every time.

This matters because news of a "faster algorithm" can sound alarming. Often it is a tunnel nobody will build.

?? Why is a galactic algorithm not used in real programs?
- It gives wrong answers.
- *It only becomes the faster choice for inputs far larger than any that occur in real life.
- It needs a quantum computer.
- It was invented by astronomers.
>> Its better growth rate is outweighed by a huge cost at every realistic size.

## 2
Computer scientists describe how an algorithm's cost grows with the input size $n$ using big-O notation ([[big-o]]). An algorithm that takes about $n \log n$ steps beats one that takes about $n^2$ steps once $n$ is large enough. The catch is hidden in the constant, the fixed multiplier that big-O ignores.

A **galactic algorithm** has a better growth rate than every practical method, but a constant so big, or a start-up cost so large, that it only wins at sizes beyond anything physical. The name comes from the idea that the crossover point is on a galactic scale. The term is credited to Richard Lipton and Ken Regan.

**Where you meet it.** Some of the fastest known methods for multiplying large numbers and multiplying matrices are galactic. Real software uses slower-on-paper methods that win at real sizes (for example Karatsuba's method for numbers, or Strassen's for matrices, which are both practical at suitable sizes).

**What it is not.** It is not "useless": galactic results settle what is possible, and often inspire later practical ideas. It is also not the same as the problem being hard or easy in practice ([[complexity]]): a problem can be easy in theory and still expensive to solve, or the reverse.

**How to think about it.** Always ask three questions about a claimed speed-up: at what input size does it start to win, what are the constants, and does it need hardware that does not exist? This is the link to cryptography. When someone announces a faster attack on a hard problem such as factoring or [[lattice-crypto|lattices]], the first thing to check is whether it is galactic. A galactic attack does not break a code tomorrow. Still, it may be a warning sign that a cleverer, practical method could follow, as happened with [[shor|Shor's algorithm]], which began as a theoretical quantum idea and is now taken seriously enough to drive [[pqc]].

?? A paper claims a faster attack on a cipher, but only for key sizes far beyond any real key. What should you conclude?
- The cipher is broken today.
- *Probably nothing practical yet, though it may be a hint that research is moving.
- The cipher is perfectly safe forever.
- The paper is wrong.
>> A galactic attack shows a gap in theory, not a working break.

## 3
**A crossover you can compute.** Compare two ways to do the same job.

- Method A, the practical one: about $n^2$ steps.
- Method B, the galactic one: about $10^{12} \times n \log_2 n$ steps. It scales better but starts with an enormous constant.

| Input size $n$ | Method A: $n^2$ | Method B: $10^{12}\, n \log_2 n$ | Winner |
|---|---|---|---|
| 1,000 | $10^6$ | about $10^{16}$ | A, by a factor of ten billion |
| $10^9$ | $10^{18}$ | about $3 \times 10^{22}$ | A |
| $10^{13}$ | $10^{26}$ | about $4.3 \times 10^{26}$ | A |
| $10^{14}$ | $10^{28}$ | about $4.6 \times 10^{27}$ | B |

B only overtakes A at about $n \approx 4.5 \times 10^{13}$, tens of trillions of items. Real inputs are almost never that large, so B has no use.

(You can check the crossover by solving $n^2 = 10^{12} n \log_2 n$, which means $n / \log_2 n = 10^{12}$.)

**Bridge to a break.** An algorithm that attacks a code in $2^{100}$ steps when the best known needs $2^{128}$ is a real improvement on paper. But $2^{100}$ steps is still more than any computer will ever do. A security expert asks: after the improvement, how many steps remain, and what would that cost? If the answer is still far beyond all computing power, the code is as safe in practice as before, though its safety margin has shrunk.

?? In the table, why does method A win at n = 10^9 even though B has the better growth rate?
- B has the worse growth rate.
- *B's huge constant means it needs far more steps until n is very large.
- A uses a quantum computer.
- B is not an algorithm.
>> The constant of $10^{12}$ dominates until $n$ grows past about $4.5 \times 10^{13}$.

## 4
Practitioners judge a new result by looking beyond the headline exponent.

```python
import math
def cost_A(n): return n * n
def cost_B(n): return 1e12 * n * math.log2(n)

lo, hi = 2.0, 1e18
while hi / lo > 1.0001:                  # bisection on the crossover
    mid = math.sqrt(lo * hi)
    if cost_B(mid) < cost_A(mid): hi = mid
    else: lo = mid
print(f"crossover near n = {hi:.3g}")    # about 4.5e13
```

**A checklist for claims.**

| Question | Why it matters |
|---|---|
| What is the constant, and the memory use? | A big constant or a table too large to store ruins the speed-up |
| At what $n$ does it win? | Compare with real input sizes: $2^{2048}$ is not a size anyone computes with, but $10^6$ is |
| Does it need hardware that does not exist? | A quantum algorithm may need millions of reliable qubits ([[qubit]]) |
| Is it a proof or a heuristic? | Heuristics can fail on real inputs |
| Has it been independently checked? | Several claimed breaks have had bugs, found within days |

**Real galactic examples.** The Coppersmith-Winograd family of matrix-multiplication methods, and their successors, lower the theoretical exponent below the textbook value of 3 but are never used in practice. The Harvey and van der Hoeven multiplication above is another. In practice, libraries such as GMP and BLAS pick Karatsuba, Toom-Cook, FFT-based or Strassen-like methods only when the size crosses a measured threshold on the real machine.

**Failure mode.** Treating a theoretical result as a practical break (panic), or dismissing it as irrelevant when it exposes a real structural weakness (complacency). Both mistakes are common in news about quantum computers and codes.

?? What is the right first question about a new, faster attack on a cipher?
- Who published it?
- *At what problem size does the speed-up begin, and what does it cost in real hardware?
- Is the cipher popular?
- Does it use the letter Q?
>> Whether an improvement is practical depends on constants, size and hardware, not just the growth rate.

## 5
**Theory.** Lipton and Regan's name for these algorithms appeared in their writing on computational complexity. The central question they raise is how much of theoretical computer science's picture of "fast" and "slow" corresponds to real machines. In matrix multiplication, the theoretical exponent has been lowered many times since Strassen (1969), with improvements by Coppersmith and Winograd (1990) and several later authors, while practical methods have barely moved.

**Multiplication.** Schönhage and Strassen (1971) gave a method that is practical for very large numbers. Harvey and van der Hoeven (2019) removed the last gap with a method that matches the long-suspected best possible growth rate, with a constant that makes it galactic.

**A warning sign, not a break.** Galactic results can still change the map. They show what cannot be ruled out. The 2024 claim by Yilei Chen of a quantum algorithm against lattice problems had its main claim retracted after an error was found within days, but it showed how closely the community watches such claims ([[lattice-crypto]]). In late November 2026 Anthropic published a quantum algorithm against structured lattice problems that commentators described as only theoretically faster, so galactic. As with any such result, the details need independent checking, and a theory-only speed-up is a reason to watch, to keep options open and to test [[crypto-agility]], not a sign that deployed systems are broken.

**Bridge to AI.** The same caution applies to claims about neural networks and machine learning algorithms: a method with a better asymptotic cost may lose to a simpler method on real hardware, because of memory movement and constants.

Open: how to tell, early, which theoretical improvements will turn practical, and how to give honest public guidance when a result's real-world importance is still uncertain.

?? Why might a galactic result still matter to security planners?
- It always breaks a cipher in practice.
- *It can show that a problem is less hard than assumed, and better, practical methods may follow.
- It makes all keys shorter.
- It proves quantum computers cannot work.
>> Even if it is impractical itself, it can point to weakness in an assumption, so planners watch it.

@@ qkd
say: Quantum key distribution shares a secret key through single photons, so any eavesdropper disturbs them and gives themselves away.
mixup: Quantum key distribution is not the same as post-quantum cryptography. QKD uses the physics of photons and special hardware to share keys, while post-quantum cryptography is ordinary software on ordinary computers that resists quantum attacks. QKD also does not send your message; it only shares a key.
real: In 2017 a team using China's Micius satellite, launched in 2016, reported quantum key distribution by satellite between ground stations in China and Austria about 7,600 kilometres apart, and used the keys to protect a video call between Beijing and Vienna in September 2017. It showed that quantum links can span continents by satellite, though only with special equipment and a low rate of key bits.

## 1
You and a friend want to agree on a secret number. You write a secret number on paper and pass it in a sealed envelope through a crowded room. Anyone could open it, copy it and reseal it, and you would never know.

Now imagine the paper is made of a strange material: it changes the moment anyone looks at it, in a way you can detect. If a snoop reads it, your friend sees damage when it arrives. You both throw that note away and try again.

That is the idea of **quantum key distribution** (QKD). The "paper" is a single particle of light, a photon. The laws of quantum physics say you cannot measure a photon without disturbing it. So if someone listens in, errors show up in the key the two of you share, and you know to stop. When the line is clean, the shared key is a secret from everyone.

?? What makes quantum key distribution able to spot a spy?
- Messages are written in a secret language.
- *Measuring a photon disturbs it, so a listener leaves detectable errors.
- The photons travel faster than light.
- The key is very long.
>> Reading a quantum state changes it, which shows up as errors between the two ends.

## 2
**Quantum key distribution** lets two people create a shared random key using photons, with the security guaranteed by physics rather than by hard maths. The first protocol, BB84, was proposed by Charles Bennett and Gilles Brassard in 1984.

**The idea in four steps.**

1. Alice sends single photons, each encoding a random bit in a randomly chosen "basis", one of two ways of measuring (the standard pair of bases).
2. Bob measures each photon in a randomly chosen basis.
3. They compare bases over an ordinary public channel (not the bits) and keep only the photons where the bases matched.
4. They compare a sample of those bits. If the error rate is high, someone was listening, and they abort.

It depends on [[superposition]] and on the fact that [[measurement-q|measuring a qubit]] disturbs it. A related fact, the no-cloning theorem, means an eavesdropper cannot make a perfect copy of a photon to read later without leaving a trace.

**Where you meet it.** Some fibre links in several countries, and satellite experiments. It needs special hardware: single-photon sources and detectors, and dedicated fibre or free-space links.

**What it is not.** It is not [[pqc|post-quantum cryptography]]. It does not run on a normal computer and cannot be added by a software update. It shares keys but does not authenticate who is at the other end: Alice and Bob still need a way to prove their identities, usually a pre-shared secret or a [[digital-signatures|signature]]. And it does not protect against someone who attacks the equipment.

**How to think about it.** QKD swaps "hard maths we hope stays hard" for "physics we trust, plus hardware we must trust". It is one answer to the question of keeping a message secret when [[q-day]] arrives, alongside [[pqc-standards|post-quantum software]], and most security agencies prefer the software route because it is cheaper and easier to deploy.

?? What does QKD actually produce?
- An encrypted message.
- *A shared secret key that two ends can then use with an ordinary cipher.
- A faster internet.
- A quantum computer.
>> It only creates a key; the key is then used to encrypt the message.

## 3
**BB84 with eight photons.** Alice's bit and basis for each photon, then Bob's basis. Write "+" for the straight basis and "×" for the diagonal one.

| Photon | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Alice's bit | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| Alice's basis | + | × | × | + | + | × | + | × |
| Bob's basis | + | + | × | × | + | × | × | × |
| Bases match? | yes | no | yes | no | yes | yes | no | yes |
| Bob's result | 0 | random | 1 | random | 1 | 0 | random | 1 |

When the bases match, Bob gets Alice's bit for certain. When they differ, Bob's result is a coin flip. They announce the bases publicly (not the bits) and keep photons 1, 3, 5, 6 and 8. The sifted key is **0 1 1 0 1**.

**With an eavesdropper (Eve).** Say Eve intercepts photon 3, measuring in the straight basis "+" although Alice used "×". Eve gets a random result, then sends a new photon to Bob in "+". Bob, using "×", now gets a random bit, so there is a one in two chance he disagrees with Alice, though their bases matched.

Across many photons, Eve guesses the wrong basis half the time, and Bob then errs half the time, so about one in four of the sifted bits disagree. Alice and Bob publicly compare a sample. An error rate far above what noise alone would give, say 25%, means someone was listening, and they throw the key away.

?? Alice and Bob's bases match on 5 of 8 photons. Why do they discard the other 3?
- They were too noisy.
- *When the bases differ, Bob's result is random, so it carries no shared information.
- Eve took them.
- They are used for the next key.
>> Only matching bases guarantee Bob reads Alice's bit.

## 4
A simulation of BB84 with an intercept-and-resend eavesdropper, in pure Python:

```python
import random

def bb84(n=2000, eve=False, seed=1):
    rng = random.Random(seed)
    sifted_a, sifted_b = [], []
    for _ in range(n):
        bit, a_basis = rng.randint(0, 1), rng.choice("+x")
        state_bit, state_basis = bit, a_basis
        if eve:                                    # intercept and resend
            e_basis = rng.choice("+x")
            if e_basis != state_basis:
                state_bit = rng.randint(0, 1)      # wrong basis: random outcome
            state_basis = e_basis
        b_basis = rng.choice("+x")
        b_bit = state_bit if b_basis == state_basis else rng.randint(0, 1)
        if a_basis == b_basis:
            sifted_a.append(bit); sifted_b.append(b_bit)
    errors = sum(x != y for x, y in zip(sifted_a, sifted_b))
    return len(sifted_a), errors / len(sifted_a)

print(bb84(eve=False))   # about half of 2000 kept, error rate 0.0
print(bb84(eve=True))    # error rate close to 0.25
```

**After the quantum part.** Real systems add classical steps: error correction (so both ends hold identical bits), then **privacy amplification** (a hash that shrinks the key, squeezing out anything Eve might have learned). Photons are lost in fibre, so rates fall quickly with distance: typically many kilometres of fibre can be spanned, but not continents, without trusted relay stations.

**Practical issues.**

- **Single photons are hard.** Many systems send weak laser pulses, which sometimes contain two photons, so Eve could split one off. **Decoy states** (sending pulses of varied strength) detect this attack.
- **Detector attacks.** Lydersen and colleagues (2010) showed that bright light could blind the detectors of a commercial system and let a hacker control them without raising the error rate. Fixes include measurement-device-independent QKD.
- **Authentication.** The public channel must be authenticated, or a man in the middle could talk to each side separately.
- **Cost and reach.** Dedicated hardware, short range, and no way to route through ordinary network switches.

| | QKD | Post-quantum cryptography |
|---|---|---|
| Relies on | Quantum physics plus trusted devices | Hard maths problems |
| Runs on | Special optical hardware | Ordinary computers |
| Gives | A shared key | Key exchange and signatures |
| Distance | Limited without relays | No limit |

?? Why does QKD add a step called privacy amplification?
- To make photons brighter.
- *To shrink the key with a hash, removing anything an eavesdropper might have learned.
- To identify Alice.
- To increase the key's length.
>> A short, hashed key gives Eve negligible information even if she learned a little.

## 5
**History.** Wiesner's idea of "conjugate coding" (written around 1970, published in 1983) inspired Bennett and Brassard's BB84 (1984). Ekert (1991) proposed a version based on entangled pairs, whose security rests on checking correlations that classical physics cannot reproduce ([[entanglement]]). Wootters and Zurek (1982) and Dieks proved the no-cloning theorem that protects such schemes.

**Proofs and attacks.** Mayers (2001) and Shor and Preskill (2000) proved that BB84 is secure against any attack allowed by quantum mechanics, in an idealised model. Real devices depart from the model. Hardware attacks such as detector blinding (Lydersen and colleagues, 2010) led to device-independent protocols, where security is argued from the observed statistics alone, at a very low key rate.

**Distance and networks.** Optical fibre loses photons, which limits direct links to a few hundred kilometres at most. Quantum repeaters, which would extend range using entanglement and quantum memory, are still research prototypes. Satellites such as Micius (2017) and networks of trusted relay nodes in China and elsewhere extend range, at the cost of trusting the relay stations.

**The policy debate.** Several national security agencies, including the US NSA and the UK NCSC, have said they do not recommend QKD for protecting government and general data, preferring post-quantum cryptography: it needs no special hardware, supports signatures and works across the whole internet. Supporters answer that QKD gives security that does not depend on unproven maths, which matters for very long-lived secrets, and some run both together ([[hybrid-kex]]).

**Bridge to AI.** QKD is not an AI technique. Its link to AI is indirect: securing the networks that move model weights, data and queries, and using machine learning to tune the optical hardware.

Open: practical quantum repeaters, key rates over long distance, and certifying that real devices behave as the proofs assume.

?? Why do some security agencies prefer post-quantum software to QKD?
- It is based on a better physical law.
- *It runs on ordinary hardware, handles signatures too, and works over the whole internet.
- It has no mathematics.
- It uses photons.
>> QKD needs special hardware and only shares keys, so software solutions are easier to deploy widely.
