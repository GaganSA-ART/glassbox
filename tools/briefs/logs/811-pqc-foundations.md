# Log: 811-pqc-foundations

Arithmetic recomputed in Python (toy RSA, DH, discrete-log table, toy hash signature, 2D lattice good/bad basis, toy LWE incl. noisy elimination, galactic crossover, BB84 sifted key, ML-KEM/ML-DSA sizes): all correct, no changes.

## public-key
- Gidney 2025 confirmed (arXiv 2505.15917, submitted 21 May 2025: under a million noisy qubits, under a week). Edited: "lowered the estimate to under a million" -> "lowered the qubit estimate to under a million, with a run time of under a week" (the 8 hours of 2019 no longer applied). https://arxiv.org/abs/2505.15917
- Other names/dates (Diffie-Hellman 1976, RSA 1977, GCHQ 1997 disclosure, Koblitz/Miller 1985, Merkle 1974, Shor 1994, Gidney-Ekera 2019, ML-KEM 2024, SIKE/Rainbow 2022) are standard knowledge, left.

## one-way-functions
- RSA-250 (Feb 2020, Boudot et al., 829 bits) left as standard knowledge. Toy factoring/DLog numbers verified.

## digital-signatures
- Stuxnet stolen certificates (2010, Realtek and JMicron) confirmed: https://securelist.com/stuxnet-and-stolen-certificates/29724/
- PS3 ECDSA nonce failure: fail0verflow disclosed at end of Dec 2010; "around 2010" is correct, left. https://www.schneier.com/blog/archives/2011/01/sony_ps3_securi.html
- Sizes (ML-DSA-44, SLH-DSA), Ed25519 2011, Taproot Schnorr 2021: left. Toy signature numbers verified.

## lattice-crypto
- Chen 2024: bug found within days (Hongxun Wu and independently Thomas Vidick; Chen's note c. 18-20 April 2024). Edited "within about ten days, so it was withdrawn" -> "within days, so its author retracted the main claim". I could not confirm the exact posting date, so "about ten days" was removed. https://thequantuminsider.com/2024/04/20/update-scientists-spot-mistake-in-proposed-pqc-cracking-algorithm/
- Anthropic late-November 2026 algorithm confirmed: published 30 Nov 2026, quasi-polynomial quantum algorithm for structured (module/integral) lattices; an expert review group (CIRG) called its scale galactic; no practical effect. Text kept. https://quantumcomputingreport.com/anthropic-publishes-ai-discovered-quasi-polynomial-quantum-algorithm-for-structured-lattices/ and https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually
- NIST 13 Aug 2024, parameter sizes (1,184, 1,088, 1,952, 3,309, q values): correct.

## galactic-algorithms
- Harvey/van der Hoeven 2019: left. Chen reference edited to match above ("had its main claim retracted after an error was found within days"). Anthropic sentence confirmed as above.

## qkd
- Micius: launch Aug 2016 and Sept 2017 Beijing-Vienna video call confirmed; ground stations about 7,600 km apart (Liao et al., PRL 120, 030501, 2018). Edited "more than a thousand kilometres apart" -> "in China and Austria about 7,600 kilometres apart ... in September 2017". https://english.cas.cn/newsroom/news/201709/t20170928_183577.shtml https://www.doi.org/10.1103/PHYSREVLETT.120.030501
- Lydersen 2010, Mayers 2001, Shor-Preskill 2000, Ekert 1991, NSA/NCSC stance: left.

## Not checked
- eprint 2024/555 exact posting date (blocked fetch); claim softened accordingly.
