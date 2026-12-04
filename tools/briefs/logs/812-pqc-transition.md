# Log: 812-pqc-transition

Claims checked: about 45. Corrected: 6. Removed/softened: 2.

## q-day
- Gidney/Ekera 2019 (20M qubits, 8 h) and Gidney 2025 (<1M qubits, <1 week): confirmed (arxiv.org/abs/1905.09749, arxiv.org/abs/2505.15917).
- Mosca arithmetic recomputed: all table values correct.
- NIST IR 8547 dates: 2030/2035 confirmed, but the report is now final (approved 2026-10-21, nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf). Changed "draft ... proposes" to "final in October 2026".

## pqc-standards
- FIPS 203/204/205 Aug 2024, HQC selected March 2025 as backup KEM on code-based maths (nist.gov news 2025/03): confirmed.
- Falcon-512 public key 897, signature about 666: confirmed (IETF draft-ietf-cose-falcon-05, same as Falcon spec). liboqs lists 752 for its padded variant; left as "about 666".
- ML-DSA-44/65, ML-KEM-768, SLH-DSA-128s/f, X25519, Ed25519 sizes: confirmed.
- SIKE (Castryck, Decru) and Rainbow (Beullens) breaks 2022: confirmed.
- KyberSlash (2023 secret-dependent division timing, Bernstein et al.; kyberslash.cr.yp.to): confirmed.
- Governments and FrodoKEM / Classic McEliece: only BSI confirmed (postquantum.com BSI TR-02102 summary). Softened "several governments ... reported to look favourably" to BSI only.
- Anthropic structured-lattice result: published 30 Nov 2026 as theoretical papers; Anthropic and the expert review group said no practical consequence, cost described as galactic (technologyreview.com 2026/12/01, quantumcomputingreport.com). Reworded to say theoretical, no practical consequences, paraphrased.

## hybrid-kex
- OpenSSH 9.0 (April 2022) sntrup761x25519 default: confirmed from knowledge; official release page fetch was blocked, left in as textbook-level fact.
- Chrome hybrid Kyber 2024, X25519MLKEM768 in Chrome 131 (security.googleblog.com 2024/09): confirmed.
- Signal PQXDH Sept 2023 (theregister.com 2023/09/20): confirmed. Apple iMessage PQ3 Feb 2024 (security.apple.com/blog/imessage-pq3): confirmed.
- Cloudflare "large and rising share": consistent with Cloudflare 2025 reports.
- BSI/ANSSI recommend hybrids; NSA expects standalone ML-KEM-1024 (CNSA 2.0): consistent with sources; removed "Several".
- Size arithmetic (1,216 / 1,120 / 2,272 / 2.3 KB): correct.
- Giacon-Heuer-Poettering 2018, Bindel et al. 2019: exist; left.

## crypto-agility
- IR 8547 wording updated as above (three places).

## quantum-blockchain
- BIP-360: authors Hunter Beast, Ethan Heilman, Isabel Foxen Duke; renamed P2QRH, then P2TSH (Sept 2025), then P2MR (Feb 2026); removes key-path spend; adds no PQ signatures (bips.dev/360). Page text consistent.
- Error fixed: Taproot/Schnorr public key is 32 bytes (x-only), not 33. Changed 97 to 96 bytes, "38 times" to "39 times", 10,309 to 10,416 per MB in text and code.
- Roetteler et al. 2017 (EC discrete log resource estimates): exists.
- No statement about the proportion of bitcoin with exposed keys is made in the file.

## Not checked
- OpenSSH page fetch was blocked; FIPS 206 status not confirmed beyond "still being standardised" (kept).
