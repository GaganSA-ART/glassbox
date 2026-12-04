# Verification log: 803-ai-applied.md

Arithmetic (recomputed in Python): healthcare screening table, BKT updates (0.66/0.71/0.23/0.35), checkout z=1.89 p=0.059, safety stock 66/49, twin tank 61/61.99/2.51, 10! = 3,628,800, Anscombe r=0.816. All correct.

## ai-healthcare
- Beede 2020 (Thailand, 11 clinics): "poor lighting, blurry photos and slow internet caused many images to be rejected" -> strict image-quality rules rejected photos from poorly lit rooms; slow connections delayed uploads. Slow internet did not cause rejection. Sources: research.google/pubs/a-human-centered-evaluation..., techcrunch.com/2020/04/27/google-medical-researchers-humbled...
- Confirmed: IDx-DR April 2018 (jonesday.com, technologyreview.com); FDA list "well over a thousand", mostly radiology (radiologybusiness.com, medicalfuturist.com: over 1,600); Wong 2021 missed 67%, alerts on 18% (PMC8218233); MASAI Lång 2023, 44% workload cut, detection not worse, 20% more cancers (lunduniversity.lu.se).
- Left as textbook-known (not re-fetched): Zech 2018, McKinney 2020, Obermeyer 2019, Jumper 2021.

## ai-industry
- Confirmed: M5 2020 winners LightGBM (PMC9232271); M5 Walmart, more than 40,000 series (series count and three states not stated on that page, known from the M5 guide; wording "more than 40,000" kept).
- Left as known: M4 (Smyl hybrid), Chronos and TimesFM 2024, Lee et al. 1997.

## ai-education
- Bastani: confirmed nearly 1,000 students, GPT Base vs GPT Tutor, practice +48% / +127%, exam 17% worse for GPT Base, tutor largely avoided it (ideas.repec.org PNAS 2025). No change.
- Kestin 2025: confirmed Scientific Reports, Harvard physics, AI tutor learned more in less time than in-class active learning, one course (PMC12179260). No change.
- Pane 2014: confirmed no first-year effect, positive second year (rand.org EP50410). No change.
- Left as known: Bloom 1984, VanLehn 2011, Corbett and Anderson 1995, Piech 2015.

## data-science
- All items textbook-known (Anscombe 1973, Bickel 1975, Davenport and Patil 2012, Tukey, Simmons 2011, Gelman and Loken 2013, Spider 2018, BIRD 2023). No change.

## digital-twins
- Real line: "term usually traced to Grieves ... NASA used the term in its 2010 roadmap ... twin defined as ..." -> idea traced to Grieves around 2002 (Michigan course); the name came later; NASA roadmap work around 2010 cited as an early use; removed the unsupported definition attributed to the roadmap. Sources: arxiv.org/pdf/2210.17402, diginomica.com/grieves-and-vickers-history-digital-twins.
- NASEM report confirmed (nationalacademies.org, Dec 2023 release; dated 2024 on the NAP page; "2023" kept). Destination Earth 2022 confirmed (EC, ECMWF). Virtual Singapore confirmed to exist as a 3D city platform (3ds.com, tech.gov.sg).
- Left as known: Raissi 2019, Li 2020 (FNO).

## rpa
- Real line (Lacity and Willcocks, Telefónica O2): before: "at LSE and UMSL ... around 2015 ... staff trained to build the bots ... helped bring the phrase RPA into management writing". After: Lacity (UMSL), Willcocks (LSE), Craig; April 2015 case study; Blue Prism; 15 processes by early 2015; small in-house team trained by the vendor. Removed the unsupported claim that it popularised the term. Source: eprints.lse.ac.uk/64516 (OUWRPS 15/02).
- Depth 5: claim that staff were redeployed rather than laid off, attributed to Lacity and Willcocks, could not be confirmed -> replaced with gains in cost and service quality and jobs effects varying.
- OSWorld confirmed: humans 72.36%, best model 12.24% (huggingface.co/papers/2404.07972). WebArena confirmed: GPT-4 agent 14.41%, humans 78.24% (arxiv.org/abs/2307.13854). No change.

## aiops
- Notaro 2021 depth 5: "few trustworthy public datasets of real incidents" not supported by the survey's abstract. Replaced with: reviewed about 100 solutions, field described as still largely unstructured. Source: portal.fis.tum.de (ACM TIST 12(6), Dec 2021).
- OpenRCA confirmed: 335 failures, 68 GB telemetry, best result 11.34% (mlanthology.org/iclr/2025/xu2025iclr-openrca). "Minority of cases" kept.
- Ahmed et al. 2023 confirmed: about 44,000 Microsoft incidents, fine-tuned GPT-3.x, over 70% of owners rated suggestions 3 or higher for usefulness (arxiv.org/abs/2301.03797). No change.
- Left as known: Drain 2017, DeepLog 2017, Gartner AIOps mid-2010s.

Not checked and left in: none for names, dates or numbers beyond those marked "left as known" (well-established citations).
