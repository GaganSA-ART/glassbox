# Log: 804-ai-methods

## text-metrics
- Corrected: "waiting weeks for human judges" -> "weeks or months" (Papineni et al. intro says weeks or months; abstract says months). https://aclanthology.org/P02-1040.pdf
- Confirmed: BLEU authors/IBM/2002; worked example (5/6, 3/5, 1/4, 0/3, sqrt 0.5=0.71, BP e^-0.5=0.61, ROUGE F1 0.8) recomputed in Python; sacrebleu/rouge_score/bert_score call signatures; Callison-Burch 2006, Mathur 2020, Fabbri 2021, Zhang 2020, Rei 2020, Liu 2023, Zheng 2023, Post 2018 (from knowledge, textbook-level).

## neural-3d
- Confirmed by recomputation: pixel colour 0.705, loss 0.009, 63 encoding dims, 59 params, 236 MB. Citations (Mildenhall 2020, Kerbl 2023, Muller 2022, Barron, D-NeRF, Nerfies, pixelNeRF, DreamFusion) left as known; not web-searched.

## neuromorphic
- Corrected: TrueNorth "roughly 70 milliwatts" -> "about 63 milliwatts" for 400x240 video at 30 fps (abstract). https://ui.adsabs.harvard.edu/abs/2014Sci...345..668M/abstract
- Confirmed: Hala Point 1,152 Loihi 2 chips, 1.15 billion neurons (Sandia, https://www.sandia.gov/labnews/2024/04/18/1-15-billion-artificial-neurons-arrive-at-sandia/); Dampfhoffer et al. 2022 IEEE TETCI (https://api.openalex.org/works/doi:10.1109%2FTETCI.2022.3214509); LIF table and 20x sparsity arithmetic recomputed; snnTorch API.

## automl
- Confirmed: MLE-bench 75 Kaggle competitions, Chan et al. 2024 (https://arxiv.org/abs/2410.07095); configuration counts, 80 vs 256 units; sklearn and FLAML APIs.

## ml-libraries
- Confirmed: TabPFN Nature 2025 (637:319-326, https://pubmed.ncbi.nlm.nih.gov/39780007/), trained on synthetic datasets; linear regression and spam arithmetic recomputed.

## neurosymbolic
- Confirmed: AlphaGeometry 25/30, previous best 10, gold average 25.9, 100M synthetic examples (https://deepmind.google/blog/alphageometry-an-olympiad-level-ai-system-for-geometry/); guess-and-check and t-norm arithmetic; forward-chaining code output.

Not web-checked (left as well-known): scikit-learn 2007 GSoC origin, NAS/DARTS papers, McElfresh 2023, Grinsztajn 2022 details, Loihi 128 cores/130k neurons.
