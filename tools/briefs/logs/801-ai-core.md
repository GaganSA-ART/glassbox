# Verification log: 801-ai-core.md

## foundation-models
- CORRECTED worked example: 6 x 7e9 x 1.4e12 = 5.88e22, not 5.9e21 (python). Ratio to 7.56e16 is about 778,000, not 78,000. Fixed the equation, ratio sentence, check-question option and explanation.
- Confirmed from memory (textbook): Bommasani and colleagues 2021, BERT 2018, GPT-3 2020, Kaplan 2020, Hoffmann 2022, Brown 2020.
- Chronos (Ansari 2024, arXiv 2403.07815) and TimesFM (Das 2024, ICML) seen in search results; TabPFN left without year.

## transaction-models
- CORRECTED Padhi and colleagues (2021): tasks were fraud detection (synthetic card data) and pollutant prediction (real pollution dataset), not a "user-level task". Removed the claim that synthetic data meant no real payments were exposed. https://arxiv.org/abs/2011.01843
- CORRECTED Babaev (CoLES, SIGMOD 2022): removed "strongest when labels were few", which I could not confirm. https://researchr.org/publication/BabaevOKIGNT22
- Confirmed Stripe: payments foundation model announced 7 May 2025 at Sessions, fraud focus. https://techcrunch.com/2025/05/07/stripe-unveils-ai-foundation-model-for-payments-reveals-deeper-partnership-with-nvidia
- Arithmetic (logs, loss values) rechecked.

## ai-platforms
- Confirmed Michelangelo blog 5 Sept 2017 with UberEATS delivery-time model, six-step workflow. https://www.uber.com/en-AU/blog/michelangelo-machine-learning-platform/
- Sculley 2015 and Baylor 2017 (TFX) left as known. Engineer-month arithmetic correct.

## agi
- Confirmed Grace and colleagues (2024), 2,778 researchers, 2023 survey, forecasts moved earlier, 2047 vs 2116 for different framings. https://arxiv.org/abs/2401.02843
- Simon 1965, Dartmouth, Good, Vinge, Kurzweil, Bostrom, Morris 2023, Chollet 2019, Legg and Hutter 2007, Searle 1980, Bubeck 2023: known, unchanged. Average 58 correct.

## catastrophic-forgetting
- Worked example recomputed: 1.977, -0.966, loss 8.8, correct. Citations (McCloskey and Cohen, Ratcliff, French, Kirkpatrick, Li and Hoiem, Biderman, Qi) known, unchanged.

## meta-learning
- Omniglot 1,623 characters, 50 alphabets confirmed (https://www.tensorflow.org/datasets/catalog/omniglot); 20 drawers per character from Lake and colleagues. Arithmetic (1.17, 0.17) correct.
- Not fetched (permission blocked): CoLES, Chronos, TimesFM arXiv pages; relied on search listings and memory for those.

## curriculum-learning
- Confirmed Llama 3 annealing on high-quality data with learning rate annealed to 0. https://arxiv.org/pdf/2407.21783
- Elman 1993, Bengio 2009, Kumar 2010, Soviany 2022: known. Schedule arithmetic correct.
