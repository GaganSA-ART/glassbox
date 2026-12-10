@@ incidence-prevalence
say: Incidence counts new cases appearing over a period, prevalence counts everyone who has the condition at one moment, and a long-lasting illness can have low incidence and high prevalence.
mixup: People use "how common is it" for both numbers. They answer different questions: incidence is a flow of new cases, prevalence is a stock of existing ones, and a treatment that keeps people alive longer raises prevalence without any new case appearing.
real: When antiretroviral drugs let people with HIV live for decades, the number of people living with the virus worldwide kept rising even in years when the number of new infections was falling. Prevalence grew because people stayed in the pool for longer, not because the virus was spreading faster. Reports from UNAIDS show both figures, and they move in different directions.

## 1
Picture a bath. The tap is running and the plug is in. Water arriving each minute is one thing. The amount of water in the bath right now is another.

Illness works the same way. New people fall ill, like water from the tap. Some recover or die, like water down the plughole. Everyone who is ill at this moment is the water in the bath.

A bath can be nearly full with a slow trickle from the tap, if the plug is tight and the water stays a long time. A bath can be nearly empty with the tap on full, if the plug is wide open. A cold arrives often but leaves in days, so few people have one at any moment. A lifelong condition arrives rarely but never leaves, so the bath fills up over the years.

The tap is called **incidence**. The water in the bath is called **prevalence**. Health reports use both, and they say different things.

?? A condition is rare to catch but lasts a lifetime. What is likely to be true?
- Its incidence and prevalence must both be very low.
- *Its incidence is low, but its prevalence can be fairly high.
- Its prevalence must be lower than its incidence.
- Neither number can be measured.
>> Few new cases arrive each year, but nobody leaves, so the number who have it at any moment builds up.

## 2
**Incidence** is the number of new cases that appear in a population over a stated period. **Prevalence** is the number of people who have the condition at one moment (point prevalence) or at some time during a period (period prevalence). Both are usually divided by a population so they can be compared: "200 new cases per 100,000 people per year", "3 per cent of adults".

Two kinds of incidence are in use:

- **Incidence proportion** (also called cumulative incidence or risk): new cases divided by the people who were free of the disease at the start. It answers "what is my chance of getting it over this period?"
- **Incidence rate**: new cases divided by the person-time at risk, for example per 1,000 person-years. It copes with people who join, leave or are followed for different lengths of time.

Prevalence depends on two things: how fast people get the disease and how long they keep it. When things are steady, prevalence is roughly incidence multiplied by average duration. That is why a treatment that stops people dying but does not cure them raises prevalence.

**Where you meet them.** News about "new cases this week" is incidence. A survey saying "one adult in fourteen has diabetes" is prevalence. Health services plan clinics, beds and medicines from prevalence, because that is how many people need care now. Researchers who want to find causes use incidence, because it is about what happens before people are ill.

**How to think about it.** Expert thinking starts with "what is the denominator, and what is the time window?" A number without those is not yet a measurement. Both measures rest on counting a sample carefully ([[sampling-stats]]) and sit at the start of [[public-health]]: you cannot respond to illness you have not counted. Later ideas lean on them. [[outbreak-investigation]] begins by comparing incidence with what would be expected, and [[cohort-case-control]] studies compare incidence between groups.

?? Which statement is about incidence rather than prevalence?
- "One adult in fourteen has diabetes."
- "About 3 per cent of adults currently have asthma."
- *"Last year, 200 people in every 100,000 were newly diagnosed."
>> New diagnoses over a period are a flow, which is what incidence counts; the other statements count people who have it at one moment.

## 3
**Worked example 1: a person-time rate.** Follow 1,000 people who are free of a disease for up to two years. 20 develop it, on average after one year. 100 move away after exactly one year without the disease. The other 880 are followed for the full two years.

Person-time at risk:

- cases: 20 x 1 year = 20
- movers: 100 x 1 year = 100
- completers: 880 x 2 years = 1,760
- total = 1,880 person-years

The incidence rate is 20 / 1,880 = 0.01064, or about 10.6 cases per 1,000 person-years. Dividing by 1,000 people would give 2 per cent, which ignores the people who left early. That is why rates use person-time.

**Worked example 2: duration matters.** Suppose incidence stays at 0.2 per cent per year and people keep the illness for 25 years on average. In a steady state the odds of having the illness are incidence x duration = 0.002 x 25 = 0.05. Prevalence is $0.05 / 1.05 = 4.76$ per cent. A short illness with a very high incidence looks quite different: if 10,000 per 100,000 people catch it each year (0.1 per person) and it lasts 5 days, prevalence is about $0.1 \times 5/365 = 0.00137$, or 137 per 100,000. Ten per cent of people catch it every year, yet on a given day only about 0.14 per cent have it.

?? A disease has incidence 0.1 per person per year and lasts 5 days. Which is closest to its steady-state prevalence?
- 10 per cent
- 5 per cent
- *About 0.14 per cent
- 1.4 per cent
>> Prevalence is roughly incidence times duration in years, 0.1 x 5/365, which is about 0.00137.

## 4
**Definitions.** For a closed cohort followed to time $t$, risk is $R = \text{new cases} / N_0$. For a dynamic population, the incidence rate is $\lambda = \text{cases} / \sum \text{person-time}$ and equals the hazard when the hazard is constant. If the rate is constant, risk over time $t$ is $1 - e^{-\lambda t}$, which for small $\lambda t$ is close to $\lambda t$.

**Prevalence-incidence-duration.** In a stable population with constant incidence rate $I$ and constant mean duration $D$, the odds of prevalence are
$$\frac{P}{1-P} = I \cdot D.$$
This holds under those steady-state assumptions only. When the population changes, or incidence trends, or duration depends on age, it fails. Prevalence is also weaker for causal work because it mixes the causes of getting a disease with the causes of surviving it. A risk factor that kills quickly can look protective in prevalence data, a form of **prevalence-incidence bias** (Neyman bias).

**Where AI meets it.** Digital traces have been tried as a faster stand-in for incidence. Google Flu Trends estimated influenza activity from search queries, and in later seasons it overshot badly, partly because search behaviour changed and the model chased patterns in the data ([[data-bias]]). Modern nowcasting combines several sources and models the reporting delay. Forecasts from [[epidemic-models]] are only as good as the incidence counts fed to them. The analogy to "tap and bath" is exact for flows and stocks, but an AI model cannot repair a case definition that changes quietly.

?? Why can prevalence mislead when judging whether a risk factor causes a disease?
- Because prevalence cannot be measured.
- *Because it mixes how people get the disease with how long they survive with it.
- Because prevalence is always smaller than incidence.
- Because it only counts children.
>> A factor that shortens survival removes its own cases from the pool and can hide or distort the link in prevalence data.

## 5
**Open problems.**

- **Consistent definitions.** Case definitions drift with new tests, new guidelines and new coding practice, so trends over decades can mean different things. Linking records across health systems and countries is partly a problem of agreeing what is counted.
- **Real-time data.** Wearables, pharmacy sales, wastewater and electronic records give faster signals, but their coverage is uneven and who is measured is not random ([[selection-bias]]).

**Landmark works.** Kenneth Rothman's textbook *Modern Epidemiology* (with Greenland and Lash, several editions) sets out incidence rates, risks and prevalence in the form most researchers use. Ginsberg and colleagues (2009) reported that search queries could track influenza, and Lazer and colleagues (2014) described how the same system later failed, which became a standard caution about big data standing in for careful measurement.

**Still unknown.** How best to combine many noisy, differently biased sources into one trustworthy incidence estimate that stays valid when behaviour, testing and definitions change.

?? What is a main reason that screening more people can raise recorded incidence?
- Screening makes the disease more infectious.
- *It finds cases that would not otherwise have been diagnosed in that period.
- Screening lowers the population.
- Incidence only counts deaths.
>> Counting depends on looking, so more testing finds more cases, including some that would never have caused trouble.

@@ cohort-case-control
say: A cohort study follows groups with and without an exposure forward in time, while a case-control study compares people who have a disease with similar people who do not, and looks back at how their past exposures differ.
mixup: Case-control studies do not show how likely disease is in exposed people, because the researchers chose how many cases and controls to include. They give an odds ratio, which can stand in for a risk ratio only when the disease is rare.
real: In 1950 Richard Doll and Austin Bradford Hill published a case-control study of lung cancer patients in London hospitals, compared with other hospital patients, and found that smoking was much commoner among the cancer patients. They then began a cohort study in 1951 that followed British doctors (the British Doctors Study), whose results from 1954 onward supported the link. Two designs, pointing the same way, helped shift medical opinion.

## 1
Imagine you want to know whether wearing wet shoes gives people colds. You cannot tell people to wear wet shoes for a month. So you watch what already happens.

One way: pick a group who chose wet shoes and a group who did not, and see who gets more colds over the winter. You start with the shoes and follow people forward. That is a **cohort** study.

Another way: wait until some people have colds, find people of the same age and street who do not, and ask each group about their shoes last week. You start with the colds and look back. That is a **case-control** study.

Both are ways to learn from things that already happen. Neither can be sure the shoes did it, because people who wear wet shoes may differ in other ways too, perhaps they walk to work more, and that may be the real reason.

?? In a case-control study, how do researchers choose who to include?
- They pick people by their past exposure and wait for disease.
- *They pick people who have the disease and a comparison group who do not, then compare past exposures.
- They randomly give everyone a treatment.
- They only study people who are healthy.
>> Case-control studies start from the outcome and look backwards at exposure.

## 2
Both designs are **observational**: researchers watch, and do not assign who gets the exposure.

- **Cohort study.** Gather a group (a cohort) who do not yet have the disease, measure their exposures, and follow them over time. Compare how often the disease appears in exposed and unexposed people. It gives risks or rates directly ([[incidence-prevalence]]) and shows that exposure came before illness. It can look at many outcomes. But it is slow and costly, and poor for rare diseases because you need huge numbers to see enough cases.
- **Case-control study.** Find people with the disease (cases) and a comparison group without it (controls), then ask about or look up their past exposures. It is quick and cheap, and good for rare diseases and for diseases with long delays. It cannot give disease rates, and it is more exposed to errors in remembering the past.

**Where you meet them.** Many headlines about diet, habits and illness come from these designs. The British Doctors Study and the Nurses' Health Study are cohort studies; early smoking and lung cancer findings were case-control.

**How to think about it.** Experts ask two questions: how did people end up in the groups, and what else differs between them? The first is [[selection-bias]]: if controls are chosen badly, or the exposed are healthier to begin with, the comparison is skewed. The second is [[confounders]]: a third factor linked to both exposure and disease can create an association from nothing. Cohort studies report risk ratios and case-control studies report odds ratios, so the ideas in [[relative-absolute-risk]] are the language in which results are stated. Randomised trials ([[clinical-trial]]) avoid the confounding by design, which is why they rank higher in the [[evidence-hierarchy]].

?? A researcher wants to study a very rare cancer. Which design is usually more practical?
- A cohort study, because it needs fewer people.
- *A case-control study, because it starts from the few people who already have the disease.
- Neither, because rare diseases cannot be studied.
- A cohort study, because it is faster.
>> A cohort would need huge numbers and years to see enough cases, while case-control starts with the cases.

## 3
**One imaginary population, studied two ways.** Suppose 10,000 people, of whom 2,000 are exposed to something (say, a workplace dust) and 8,000 are not. Over ten years, 60 exposed people and 80 unexposed people develop a disease.

**As a cohort study.**

| | Disease | No disease | Total |
|---|---|---|---|
| Exposed | 60 | 1,940 | 2,000 |
| Unexposed | 80 | 7,920 | 8,000 |

Risk in exposed = 60 / 2,000 = 0.03 (3 per cent). Risk in unexposed = 80 / 8,000 = 0.01 (1 per cent). **Risk ratio** = 0.03 / 0.01 = 3.0. The risk difference is 0.02, or 2 percentage points.

**As a case-control study of the same population.** Take all 140 cases and a random sample of 280 controls from the people without disease. About one fifth of the population is exposed (exactly 20 per cent in the whole population), so we take 56 of the 280 controls as exposed and 224 as unexposed, rounding for simplicity.

| | Cases | Controls |
|---|---|---|
| Exposed | 60 | 56 |
| Unexposed | 80 | 224 |

**Odds ratio** = (60 x 224) / (80 x 56) = 13,440 / 4,480 = 3.0. Odds of exposure in cases is 60/80 = 0.75; in controls 56/224 = 0.25; the ratio is 3.

Here the odds ratio matches the risk ratio. We cannot get the risk of disease from the case-control table, because we chose 280 controls, not 7,920. Using everyone, the odds ratio would be (60 x 7,920) / (80 x 1,940) = 3.06, a little above 3.0 because the disease, though rare (1.4 per cent), is not nil. For common diseases the odds ratio overstates more.

?? In the case-control table, 60 of 140 cases and 56 of 280 controls were exposed. Why can we not read the risk of disease in the exposed from it?
- Because the numbers are too small.
- *Because the researchers chose how many cases and controls to include, so the proportions are set by design.
- Because exposure is not recorded.
- Because the odds ratio is always wrong.
>> The ratio of cases to controls is fixed by the investigators, so it says nothing about how common disease is.

## 4

**Case-control designs.** Sampling controls from the source population matters. In **incidence density sampling**, controls are drawn at the time each case occurs, from those still at risk, and then the odds ratio estimates the incidence rate ratio with no rare-disease assumption. In **case-cohort** and **nested case-control** designs, cases and controls are taken from within an existing cohort, saving the cost of measuring everyone (for expensive biomarkers). Matching on age and sex is common, and the analysis must then account for the matching (conditional logistic regression).

**Where AI meets it.** Hernán and Robins (2016) described **target trial emulation**: to design an observational analysis, write down the randomised trial you wish you could run, then mimic each element with the data. This has become common for health-record studies, and it uses the language of [[causality]]. Machine-learning models can estimate propensity scores, but they do not fix unmeasured confounding: a flexible model fitted to biased data gives a precise answer to the wrong question ([[data-bias]]).

?? What does incidence density sampling allow in a case-control study?
- It removes confounding.
- *The odds ratio estimates the incidence rate ratio without needing the disease to be rare.
- It makes the study a randomised trial.
- It removes the need for controls.
>> Choosing controls at the time each case occurs, from those still at risk, matches the rate ratio in the source population.

## 5
**Open problems.**

- **Cause from observation.** How far can observational data support causal claims? Target trial emulation is promising, and several studies have compared emulations against actual trials, with good agreement in some cases and failure in others. The conditions that decide which is which are still debated.
- **Unmeasured confounding.** Sensitivity analyses give bounds, not answers. Genetic instruments (Mendelian randomisation) use inherited variants as a stand-in for randomisation, but they depend on assumptions, such as genes acting only through the exposure, that are hard to check.

**Landmark works.** Doll and Hill (1950) published the London hospital case-control study of smoking and lung cancer, and their British doctors cohort (from 1951) followed. Cornfield (1951) showed that the odds ratio approximates the risk ratio for rare disease. Hernán and Robins (2016) set out target trial emulation.

**Still unknown.** When an observational result can be trusted without a trial.

?? What does target trial emulation ask the analyst to do?
- Replace the data with a computer simulation.
- *Write down the randomised trial they would like to run and mimic its elements with observational data.
- Randomise people after the study is over.
- Ignore confounding.
>> Specifying eligibility, groups, start of follow-up and outcome as in a trial avoids several design errors common in observational analysis.

@@ placebo-blinding
say: A placebo looks like the real treatment but has no active ingredient, and blinding keeps patients and researchers from knowing who got which, so hopes and expectations do not colour the result.
mixup: Improvement after a placebo is not all a "placebo effect" in the sense of the mind healing the body. Much of it is illness that would have improved anyway, chance, and regression to the mean, which is why a trial needs a placebo group to find the real treatment effect.
real: In 1784 a French royal commission that included Benjamin Franklin and Antoine Lavoisier tested Franz Mesmer's "animal magnetism" by blindfolding people and telling them, falsely or truthfully, whether they were being magnetised. Their reactions followed what they believed, not what was done to them. It is often described as the first blinded experiment in medicine.

## 1
Suppose you give a friend a sweet and tell them it is a strong headache pill. Many people would say their head felt better. Not because the sweet did anything, but because they expected to feel better, and because headaches often fade on their own.

Now suppose a company makes a new headache pill. If people who take it feel better, was it the pill, the hope, or just time? To find out, you need a fair comparison. Give half the people the real pill and half a harmless look-alike, and do not tell anyone which they have. If both groups improve the same, the pill did nothing special. If the real pill group does better, the extra is the pill's own doing.

The look-alike is a **placebo**. Keeping everyone in the dark is **blinding**. The doctor who judges the results must not know either, because doctors are hopeful too.

?? Why does a trial give some people a dummy pill?
- To trick people for fun.
- *To measure how much improvement comes from expectation and time, so the real effect can be separated out.
- Because dummy pills always work better.
- To save money on medicine.
>> The placebo group shows what happens without the active ingredient, and the difference is the treatment's own effect.

## 2
A **placebo** is an inactive treatment made to look, taste or feel like the real one. **Blinding** (or masking) means that one or more groups do not know which treatment each person gets.

- **Single-blind**: participants do not know.
- **Double-blind**: participants and the staff who treat and assess them do not know.
- **Triple-blind**: sometimes also the analysts. The wording varies, so good reports say who was blinded.
- **Open-label**: everyone knows.

**Why it matters.** Several things make people look better without the treatment working: the illness may come and go (the **natural history**), unusually bad days are followed by better ones ([[regression-to-mean]]), people try harder when watched, and hopes colour what patients report and what researchers record ([[confirmation-bias]]). Blinding stops these from falling unevenly on the two groups.

**Where you meet it.** Every large drug trial, and the leaflets that follow, rest on this. Often the comparison is not placebo versus nothing but new treatment versus the best existing one, since it is unethical to withhold a proven treatment.

**What it is not.** A placebo is not "no treatment". People given nothing are a third kind of group. It is also not the same as randomisation, which decides who gets what by chance. Blinding and randomisation do different jobs and are used together in a [[clinical-trial]].

**How to think about it.** The expert idea is that people are part of the measuring instrument. A pill's chemistry does not report pain, a person does. Blinding makes the instrument's biases cancel between groups. This sits with ideas about fooling ourselves in [[confirmation-bias]], and the fair-comparison logic of the [[scientific-method]]. Whether a particular placebo and blinding scheme was properly carried out is one of the first things to ask when ranking evidence in the [[evidence-hierarchy]].

?? In a double-blind trial, who does not know which treatment each person got?
- Only the researchers who wrote the paper.
- *Both the participants and the staff treating and assessing them.
- Only the participants.
- Nobody, once the trial is finished.
>> Double-blind means both those receiving and those delivering and judging the treatment are kept unaware.

## 3
**A worked trial with three arms.** A trial for a drug against back pain has 100 people in each of three groups: drug, placebo, and no treatment (waiting list). The result is the number who report meaningful improvement after four weeks.

| Group | Improved | Share improved |
|---|---|---|
| Drug | 60 | 60% |
| Placebo | 45 | 45% |
| No treatment | 30 | 30% |

Read it in layers:

- Drug versus no treatment: 60% - 30% = 30 points. A naive reading says the drug did all of this.
- Placebo versus no treatment: 45% - 30% = 15 points. This is the combined effect of expectation, attention and the act of being treated.
- Drug versus placebo: 60% - 45% = 15 points. This is the drug's own effect, found by a fair comparison.

So half of the apparent improvement in the drug group would have occurred with a look-alike pill. Is the 15-point difference real or could it be chance? With 100 per group, the standard error of the difference is $\sqrt{0.525 \times 0.475 \times (2/100)} = 0.0706$ using the pooled proportion 0.525, so $z = 0.15 / 0.0706 = 2.12$, which gives a two-sided p-value of about 0.034. Fairly suggestive, but one such small trial is not conclusive.

**What happens without blinding?** If the staff scoring "improved" knew who had the drug, and each unconsciously nudged borderline cases toward improvement in the drug group, the true 15 points might be reported as, say, 22. The effect looks bigger and nobody lied. Trials with subjective outcomes such as pain or mood are the most sensitive to this, while hard outcomes such as death are less so.

?? In the table, what does the 15-point gap between placebo and no treatment represent?
- The drug's chemical effect.
- *Everything that comes from being treated and expecting benefit, plus chance, apart from the drug itself.
- Fraud by the researchers.
- The effect of randomisation.
>> It is the improvement seen with a look-alike treatment compared with doing nothing, so it includes expectation, attention and the way symptoms fluctuate.

## 4
**How blinding is achieved.** Matching tablets or capsules by appearance, taste and smell; the **double-dummy** design when two active treatments look different (each patient takes one real and one dummy, so A+dummy-B versus B+dummy-A); central randomisation with coded packs held by a pharmacy; blinded outcome assessors even when patients cannot be blinded (the PROBE design: prospective, randomised, open, blinded endpoint). **Allocation concealment**, hiding the next assignment from the person enrolling patients, is distinct from blinding after allocation and prevents choosing who goes where.

**What is known about "the placebo effect".** Beecher (1955) claimed about a third of patients respond to placebo, a figure later criticised because it ignored natural history and regression. Hróbjartsson and Gøtzsche (2001) reviewed trials with both placebo and no-treatment arms and found little evidence of a general placebo effect on objective outcomes, with some effect on subjective ones, especially pain; later updates reached similar cautious conclusions. Other work shows real, measurable responses in pain (partly involving the body's own opioid system) and in conditions such as Parkinson's disease, where expectation can change dopamine release. Both positions are supported by data: effects are real in some settings, small or absent in others, and varied by outcome.

?? What is allocation concealment?
- Hiding the trial's results from the public.
- *Keeping the next treatment assignment secret from those enrolling participants, so they cannot steer who goes where.
- Blinding participants after treatment.
- Giving everyone the same drug.
>> It protects the random assignment from being manipulated before it happens, and is separate from blinding afterwards.

## 5
**Open problems.**

- **Blinding where it is hard.** In surgery, physiotherapy and psychological therapy, patients usually know. Sham surgery is the closest answer: in a well-known trial, Moseley and colleagues (2002) found that arthroscopic surgery for knee osteoarthritis did no better than a sham procedure with skin incisions only. Such trials raise ethical questions about exposing people to anaesthetic and incision with no expected benefit, and they remain uncommon.
- **Is there a placebo effect, and how big?** Researchers disagree. Some find clear effects on pain and nausea, others a mix of bias and natural history. The field has tightened its methods in response.

**Landmark works.** The French royal commission report on mesmerism (1784) is an early blinded test. Hróbjartsson and Gøtzsche (2001) reviewed placebo versus no treatment. Moseley and colleagues (2002) tested sham surgery for knee osteoarthritis.

**Still unknown.** How large a true placebo effect is across conditions, whether honest placebos can be used in practice, and how to build fair, blinded tests of treatments that are visible to those who receive them.

?? What did the sham-surgery trial on knee osteoarthritis by Moseley and colleagues (2002) find?
- Real surgery was far better than sham.
- *Real arthroscopic surgery did no better than a sham procedure in that trial.
- Sham surgery caused serious harm.
- Neither group improved at all.
>> Patients in the sham group improved as much as those who had the real surgery, which questioned the operation for that condition.

@@ relative-absolute-risk
say: A treatment that halves a risk sounds large, but halving a risk from 2 in 1,000 to 1 in 1,000 helps far fewer people than halving one from 20 in 100.
mixup: A "50 per cent lower risk" does not mean 50 percentage points. Relative figures hide the starting risk, and a big relative change on a tiny starting risk can be a tiny change in real chances.
real: In October 1995 the UK Committee on Safety of Medicines warned that "third-generation" contraceptive pills carried double the risk of venous thrombosis compared with older ones. Doubled meant about 1 case in 7,000 women a year rising to about 2 in 7,000. Many women stopped taking the pill, and the following year saw a rise in conceptions and, by some estimates, around 13,000 extra abortions in England and Wales.

## 1
Suppose two shops each say "50 per cent off!" In one, a sweet drops from 2 pence to 1 penny. In the other, a bicycle drops from £200 to £100. The same headline, very different saving.

Risks work the same way. If your chance of something bad is 2 in 1,000 and a pill cuts it in half, the chance becomes 1 in 1,000. You gain one in a thousand. If your chance is 20 in 100 and a pill halves it, you gain ten in a hundred, a hundred times more.

A newspaper can write "risk halved" for both. That is the **relative** change. The honest next question is "from what to what?" That is the **absolute** change, the real difference in how many people are affected.

So whenever you see "doubles the risk" or "cuts it by a third", ask for the starting number. Doubling a very small risk gives a small risk.

?? A headline says a habit "doubles the risk" of a rare illness. What should you ask first?
- Whether doubling is bigger than tripling.
- *What the risk was before, because that decides how many more people are really affected.
- Who wrote the headline.
- Whether the illness is serious.
>> Doubling a tiny starting risk changes few people, so the baseline is needed to judge the real size of the effect.

## 2
There are two ways to compare the risk of an outcome in a treated or exposed group with the risk in a comparison group.

- **Relative risk** (risk ratio, RR): risk in the exposed divided by risk in the comparison group. An RR of 2 means doubled; 0.5 means halved. **Relative risk reduction** is $1 - RR$.
- **Absolute risk difference**: risk in one group minus risk in the other, in percentage points or "per 1,000 people". **Absolute risk reduction** (ARR) is the drop in risk caused by a treatment.

The two tell different stories. A relative figure says how strong the effect is. An absolute figure says how many people it affects. People deciding about health usually need the second, because a decision is about your own chances.

**Where you meet it.** Headlines about food, drugs and habits like to give the relative figure because it is larger and it is easy to say. Health leaflets and trial reports increasingly give both, and reporting standards for trials ask for it.

**How to think about it.** Experts hold one rule: a relative effect is only meaningful against a **baseline**. This is the same lesson as with [[base-rates]]: the starting risk decides what a change means. Relative risk tells you about the strength of the link and is often carried from one group to another. Absolute risk tells you about the consequence, and it varies a lot with who you are. It is part of reading studies properly ([[statistical-evidence]]): ask whether an effect is real, and also how big it is. Cohort and case-control studies ([[cohort-case-control]]) report risk and odds ratios, and the next idea, [[number-needed-to-treat]], is built straight from the absolute difference.

?? A treatment cuts risk from 4 per cent to 2 per cent. Which statement is correct?
- The absolute reduction is 50 percentage points.
- *The relative reduction is 50 per cent and the absolute reduction is 2 percentage points.
- The relative reduction is 2 per cent.
- Both reductions are 50 per cent.
>> Halving is a 50 per cent relative cut, while 4% to 2% is a drop of 2 percentage points.

## 3
**Same relative change, different absolute change.** Both treatments below halve the risk.

| | Risk without treatment | Risk with treatment | Relative risk | Relative reduction | Absolute reduction | Per 1,000 treated |
|---|---|---|---|---|---|---|
| A | 2 in 1,000 (0.2%) | 1 in 1,000 (0.1%) | 0.5 | 50% | 0.1 points | 1 fewer |
| B | 20 in 100 (20%) | 10 in 100 (10%) | 0.5 | 50% | 10 points | 100 fewer |

Treatment B helps a hundred times as many people per 1,000 treated, with the same "halving".

**Doubling a tiny risk.** The pill example: risk of thrombosis about 1 in 7,000 on one pill and 2 in 7,000 on another. Relative risk = 2. Absolute increase = 1/7,000 = 0.0143 percentage points, about 14 extra cases per 100,000 women per year. To cause one extra case, 7,000 women must switch for a year.

**Odds are not risks.** Suppose the chance of an outcome rises from 40 per cent to 60 per cent. Risk ratio = 0.6 / 0.4 = 1.5. Odds before = 0.4 / 0.6 = 0.667. Odds after = 0.6 / 0.4 = 1.5. Odds ratio = 1.5 / 0.667 = 2.25. Reporting "2.25 times the odds" can be read as "more than doubling" when the risk rose by half. For rare outcomes the two nearly agree; for common ones they split apart.

?? The risk goes from 40 per cent to 60 per cent. What is the odds ratio?
- 1.5
- *2.25
- 20
- 0.67
>> Odds go from 0.4/0.6 = 0.667 to 0.6/0.4 = 1.5, and 1.5 / 0.667 = 2.25.

## 4
**Definitions.** For risks $p_1$ (exposed or treated) and $p_0$ (comparison):

- Risk ratio $RR = p_1/p_0$; risk difference $RD = p_1 - p_0$ (ARR when negative, in magnitude)
- Odds ratio $OR = \dfrac{p_1/(1-p_1)}{p_0/(1-p_0)}$
- Relative risk reduction $RRR = 1 - RR$
- Hazard ratio (HR) compares instantaneous event rates over time, for time-to-event data such as survival.

**Converting.** Given an odds ratio and a baseline risk $p_0$, the implied risk ratio is
$$RR = \frac{OR}{(1-p_0) + p_0\,OR}.$$
Check: $p_0 = 0.4$, $OR = 2.25$ gives $2.25 / (0.6 + 0.9) = 1.5$. Treating an odds ratio as a risk ratio overstates the effect when the outcome is common (Zhang and Yu, 1998, drew attention to this in cohort and trial reports). Case-control studies can only give odds ratios directly, and logistic regression produces them by default, so they are easy to misreport.

**Which scale transports?** Absolute effects depend strongly on baseline risk, so a result from a high-risk trial population cannot be applied as it stands to a low-risk group. A common working assumption is that the relative effect is roughly constant across baseline risk, so the absolute effect for an individual is $p_0 \times RRR$ with their own $p_0$. This is an assumption, not a law, and it fails when there is real **effect modification** (benefit differs by subgroup), or when treatment harms are roughly constant in absolute terms and so loom larger for low-risk people.

**Where AI meets it.** A risk prediction model is judged by whether its absolute numbers are right, which is **calibration** ([[calibration]]): among people given 10 per cent, do about 10 per cent have the event? A model with good ranking but poor calibration misleads about what a relative change means. The link is narrow: AI supplies the probabilities, and this idea says how to state them.

?? Which is true of an odds ratio for a common outcome?
- It equals the risk ratio.
- *It is further from 1 than the risk ratio, so it can exaggerate the effect if read as a risk ratio.
- It is always smaller than the risk ratio.
- It cannot be calculated.
>> For common outcomes odds change faster than risks, so the odds ratio is more extreme than the risk ratio.

## 5
**Open problems.**

- **Which format helps decisions?** Studies compare percentages, natural frequencies, icon arrays, "1 in N" statements and verbal labels such as "rare". Results depend on numeracy, on whether risks are framed as gains or losses, and on whether the person has to compare two risks. Fagerlin, Zikmund-Fisher and Ubel (2011) reviewed good practice, and it has been revised since. No single format is best for everyone.

**Landmark works.** Gigerenzer and colleagues (2007) reviewed how doctors and the public misread health statistics and recommended natural frequencies. Zhang and Yu (1998) showed how odds ratios can overstate common outcomes. The 1995 pill scare is often analysed as a case study in presenting risk.

**Still unknown.** How to present risk so people choose in line with their own values without nudging them.

?? Why might a patient be misled by "25 per cent lower risk" alone?
- The figure is always wrong.
- *It does not say what the starting risk was, so the real benefit could be tiny or large.
- It means the drug cures 25 per cent of people.
- Percentages cannot describe risk.
>> A relative cut applies to the individual's own baseline, which can differ enormously.

@@ number-needed-to-treat
say: The number needed to treat is how many people must be given a treatment for one of them to benefit, found as one divided by the absolute reduction in risk over a stated time.
mixup: An NNT of 20 does not mean that 1 person in 20 is helped and the rest are not. It is an average across the group, and it only makes sense with a stated outcome, comparison and time period.
real: Laupacis, Sackett and Roberts (1988) proposed the number needed to treat in the New England Journal of Medicine as a clearer way to express the effect of a treatment, and Cook and Sackett (1995) in the BMJ described its use for clinicians. It spread through evidence-based medicine and is now in guideline documents and trial reports.

## 1
Imagine a village of 100 people where a fever sweeps through every winter. Without the vaccine, 10 people catch it. With the vaccine, only 5 do. So out of 100 vaccinated people, 5 are spared.

Now ask a different question. How many people must be vaccinated so that one person is spared? If 5 are spared per 100, then 20 vaccinations spare one. Most of those 20 would have stayed well anyway, and a few would have caught it despite the vaccine. Only one person's fortune changed.

That count, 20, is the **number needed to treat**. A small number means a treatment that helps a larger share of those who take it. A large number means many people take it, with its costs and risks, for one to gain.

?? If a treatment spares 5 people in every 100 treated, how many must be treated for one to be spared?
- 5
- *20
- 95
- 100
>> 100 divided by 5 is 20, so about 20 people are treated for each one who benefits.

## 2
The **number needed to treat (NNT)** is the number of people who must receive a treatment, rather than the comparison, over a stated period, for one additional person to have a good outcome (or avoid a bad one). It is calculated as
$$\text{NNT} = \frac{1}{\text{ARR}}$$
where ARR is the **absolute risk reduction**, written as a proportion ([[relative-absolute-risk]]). If treatment lowers risk from 10 per cent to 7.5 per cent over five years, ARR is 0.025 and NNT is 40. The partner measure, **number needed to harm (NNH)**, is the same calculation for a side effect.

**Why use it.** It turns a trial result into a plain count, and it gives a way to compare treatments or to weigh benefit against cost, for instance when judging whether a medicine is worth funding ([[cost-benefit]]). Guideline writers use it because it mirrors a decision: if I treat 40 people, I expect one to benefit.

**What it is not.** It is not a property of the drug alone. It depends on:

- the **outcome** (preventing death versus preventing a mild event),
- the **comparison** (placebo or another treatment),
- the **time** (an NNT over one year differs from an NNT over ten),
- the **baseline risk** of the people studied.

It is also not "the chance that you will benefit is 1 in N" in a simple personal sense, since people differ.

**How to think about it.** Experts treat NNT as absolute risk written the other way up. Relative risk reduction can be the same for everyone, while NNT changes greatly with the starting risk: a treatment that cuts risk by a quarter has a small NNT in people at high risk and a big one in people at low risk. That is why it connects directly to [[base-rates]] and to the question of who should be offered screening or preventive medicine. NNT is a number to be read with its alternatives: the chance of being helped, the chance of being harmed, and what it costs.

?? A treatment cuts risk by the same relative amount in two groups. One group has a much higher baseline risk. Which has the smaller NNT?
- The low-risk group.
- *The high-risk group.
- Both have the same NNT.
- NNT cannot be compared.
>> The same relative reduction gives a larger absolute reduction in people with higher baseline risk, so fewer need treating.

## 3
**A trial.** 1,000 people take a drug and 1,000 take placebo for five years. Heart attacks: 75 in the drug group and 100 in the placebo group.

- Risk on placebo = 100 / 1,000 = 10.0%
- Risk on drug = 75 / 1,000 = 7.5%
- ARR = 10.0% - 7.5% = 2.5 percentage points = 0.025
- RRR = 0.025 / 0.10 = 25%
- NNT = 1 / 0.025 = 40 over five years

Out of 40 people treated for five years, we expect one heart attack avoided. The other 39 either would not have had one, or had one despite the drug.

**Same drug, different people.** Suppose the relative reduction stays at 25 per cent in every group. Then:

| Five-year baseline risk | Risk on drug | ARR | NNT |
|---|---|---|---|
| 1% | 0.75% | 0.25 points | 400 |
| 10% | 7.5% | 2.5 points | 40 |
| 40% | 30% | 10 points | 10 |

The same drug costs 400 treatments per heart attack avoided in low-risk people, but 10 in high-risk people. This is the arithmetic behind advice that targets treatment at those with higher risk.

**Rounding.** NNT is rounded up to a whole person. If ARR were 3 per cent, 1 / 0.03 = 33.3 and the NNT is reported as 34.

**Harm on the other side.** If the drug also causes a serious bleed in 1 per cent more people (a risk increase of 0.01), NNH = 1 / 0.01 = 100. Among 100 people treated, the drug would help 2.5 people (100 / 40) and harm 1, for that bleed. Whether that is a good bargain depends on how bad each outcome is, so such balances need judgement and are not set by the numbers alone.

**Uncertainty.** If the 95 per cent interval for ARR runs from 0.2 to 4.8 points, the NNT interval is 1 / 0.048 to 1 / 0.002, about 21 to 500. Large interval, same data.

?? ARR is 4 percentage points. What is the NNT?
- 4
- *25
- 40
- 96
>> NNT = 1 / 0.04 = 25.

## 4
**Definition.** For binary outcomes in a trial with event proportions $p_c$ (control) and $p_t$ (treatment), $ARR = p_c - p_t$ and NNT = $1/ARR$. When $ARR < 0$ the treatment is harmful and $|1/ARR|$ is the NNH. Given control risk and relative risk, $NNT = 1 / (p_c (1 - RR))$. Given an odds ratio, convert to risk first ([[relative-absolute-risk]]).

**Confidence intervals.** The reciprocal of an interval for ARR does not behave simply. If the 95 per cent interval for ARR includes 0, for example from -0.5 to +5.5 percentage points, the NNT interval is not a single range. It runs from an NNT of about 18 for benefit (1 / 0.055) up to infinity (no effect), and from infinity to an NNH of 200 (1 / 0.005) for harm. Altman (1998) recommended giving the interval in this "wrap-around" form, or giving the ARR interval and then inverting its limits with care.

**Pooling and comparing.** NNTs from different trials should not be averaged. Pool risks or risk ratios, then apply to the baseline you want ([[systematic-reviews]]). Comparing NNTs across different outcomes, periods or populations is misleading, a risk when league tables of NNTs are published.

?? Why can NNT intervals look odd when the ARR interval includes zero?
- Because zero is not a number.
- *Because 1 divided by a value near zero is huge, and an ARR that may be negative implies the treatment may harm, so the interval wraps through infinity.
- Because NNT is always negative.
- Because trials never include zero.
>> The reciprocal of an interval that spans zero covers both benefit and harm and passes through infinity.

## 5
**Open problems.**

- **Presenting it.** Studies find that NNT is hard for many people and clinicians to interpret, and reading "NNT 40" as "my chance is 1 in 40" is common. Research asks whether NNT, natural frequencies or icon arrays communicate better, and answers depend on the audience.
- **Heterogeneity of effect.** The average hides that some people benefit a lot and some not at all. Methods that estimate individual or subgroup effects ([[personalised-medicine]]) could sharpen NNT, but many subgroup findings do not replicate.

**Landmark works.** Laupacis, Sackett and Roberts (1988) introduced NNT. Cook and Sackett (1995) explained its use to clinicians. Altman (1998) set out confidence intervals for NNT, and Altman and Andersen (1999) extended it to time-to-event data.

**Still unknown.** How best to summarise a treatment's benefits and harms for different people in one honest number, and whether any single summary can serve patients, doctors and funders alike.

?? Why should NNTs from different trials not simply be averaged?
- Because NNTs are always equal.
- *Because each depends on baseline risk, outcome and time, so risks or ratios should be pooled and then applied to the chosen baseline.
- Because averages cannot be computed.
- Because trials never agree.
>> NNT is a reciprocal of a baseline-dependent difference, and averaging reciprocals gives results that are hard to interpret.

@@ evidence-hierarchy
say: Different kinds of study deserve different trust, with well-run randomised trials and reviews of them usually ranking above single case reports and expert opinion.
mixup: The hierarchy is a rule of thumb for how well a design guards against being fooled, not a law. A badly run trial can be worse than a careful observational study, and some questions cannot be answered by a trial at all.
real: In 2002 the Women's Health Initiative, a large randomised trial of oestrogen plus progestin in postmenopausal women, was stopped early. Many observational studies had suggested that hormone therapy protected the heart, but the trial found more coronary events in the treated group (hazard ratio about 1.29) and more breast cancer. Differences between women who chose hormones and those who did not had misled the earlier studies, although the reasons are still debated.

## 1
Suppose you want to know whether a new fertiliser makes tomatoes grow. Your neighbour says it worked for her. A gardener on the radio is sure it does. A tidy comparison of many gardens, where it was handed out by lottery, shows a small difference.

Which do you trust most? Probably the lottery. Your neighbour's garden might have had more sun. The radio gardener might want to sell fertiliser. A lottery makes the gardens alike except for the fertiliser, so a difference points at the fertiliser.

Doctors face the same problem and have sorted kinds of evidence by how easily each can fool us. A single story is easy to be fooled by. A group study is better. A study that picks who gets what by chance is better still. A careful gathering of all such studies is best of all. The order is called the **hierarchy of evidence**, and people often draw it as a pyramid.

?? Why does a lottery-based comparison give stronger evidence than one person's story?
- Because stories are always false.
- *Because chance makes the groups alike in other ways, so a difference is more likely due to the treatment.
- Because lotteries are fair to everyone.
- Because numbers are always better than words.
>> Random assignment spreads other differences evenly across groups, so they are less likely to explain the result.

## 2
The **hierarchy of evidence** ranks study designs by how well they guard against error, particularly bias and confounding. A common ordering, from least to most protected:

1. Expert opinion and mechanistic reasoning
2. Case reports and case series (descriptions of a few patients)
3. Case-control studies
4. Cohort studies ([[cohort-case-control]])
5. Randomised controlled trials ([[clinical-trial]])
6. Systematic reviews and meta-analyses of trials ([[systematic-reviews]])

Health guidelines use such ranks to decide how much weight a claim deserves.

**Why the order.** Higher designs make groups more comparable. In a cohort study, people who choose a habit differ from those who do not in many ways ([[confounders]], [[selection-bias]]). A randomised trial lets chance, not choice, decide, so such differences are balanced on average. Blinding ([[placebo-blinding]]) reduces expectation effects. A review of many trials reduces the role of chance in any one.

**What it is not.** It is not a ranking of importance or of truth. It ranks designs by usual protection against being misled, and does not say which findings matter. It also does not mean lower evidence is worthless: for causes that cannot be tested by trial, such as the harm of smoking, observational evidence is the only kind possible and can be overwhelming.

**How to think about it.** The expert mental model: evidence is a question of **how likely is this result to be wrong, and in which direction**. The ranking follows from the logic of the [[scientific-method]], which is to compare fairly and try to rule out other explanations. Experts then adjust the rank up or down by quality. Published work has passed some checks ([[peer-review]]), which adds a little trust but is no guarantee. Rating a result also means looking at its size and uncertainty ([[relative-absolute-risk]]).

?? Why can a well-run cohort study sometimes outrank a poorly run randomised trial?
- Randomised trials are always worse.
- *The hierarchy ranks designs by typical protection, and a trial with flaws such as heavy dropout or no blinding can lose its advantage.
- Cohort studies are always larger.
- Because trials cannot be published.
>> Quality can matter more than design label, which is why evidence ratings adjust for flaws.

## 3
**A toy example of how an observational study can mislead.** Suppose a drug that does nothing is given to 5,000 of 10,000 people. The population has two kinds of people:

- 5,000 health-conscious people with a 2 per cent risk of a heart attack over ten years;
- 5,000 others with a 4 per cent risk.

The health-conscious are more likely to take the drug: 4,000 of them take it, and 1,000 of the others do. The drug has no effect at all.

| Group | People | Risk | Heart attacks |
|---|---|---|---|
| Takers, health-conscious | 4,000 | 2% | 80 |
| Takers, others | 1,000 | 4% | 40 |
| **All takers** | **5,000** | **2.4%** | **120** |
| Non-takers, health-conscious | 1,000 | 2% | 20 |
| Non-takers, others | 4,000 | 4% | 160 |
| **All non-takers** | **5,000** | **3.6%** | **180** |

An observational comparison says: risk 2.4 per cent among takers versus 3.6 per cent among others, a relative risk of 2.4 / 3.6 = 0.67, a "33 per cent lower risk". A useless drug looks protective, because who chose it was linked to health.

**Now randomise.** Toss a coin for each of the 10,000. On average, each arm has 2,500 health-conscious and 2,500 other people, so risk in each arm is (2,500 x 0.02 + 2,500 x 0.04) / 5,000 = 3.0 per cent. The relative risk is 1.0, the true answer.

That is the mechanism the pyramid rests on: randomisation breaks the link between who is treated and who they already are, **including differences nobody measured**. Matching or adjusting can only fix the differences you thought of and measured.

?? In the toy example, why do takers look healthier even though the drug does nothing?
- The drug works slowly.
- *More of the takers were health-conscious people who had a lower risk to begin with.
- The takers were chosen at random.
- Heart attacks were counted wrongly.
>> The mix of people differs between the groups, which created a difference in risk unrelated to the drug.

## 4
**Formal schemes.**

- **Oxford Centre for Evidence-Based Medicine levels** rate the best available study type for each kind of question (treatment, prognosis, diagnosis).
- **GRADE** (Grading of Recommendations Assessment, Development and Evaluation) rates certainty for each outcome. Randomised trials start at "high" and observational studies at "low". Certainty goes down for risk of bias, inconsistency between studies, indirectness, imprecision and suspected publication bias. It can go up for a large effect, a dose-response gradient, or when plausible confounding would reduce the observed effect. The final rating is high, moderate, low or very low.

**Where the pyramid is too simple.**

- **Observational and trial results often agree.** Concato, Shah and Horwitz (2000) compared meta-analyses of randomised and observational studies on the same questions and found similar average estimates, and the observational estimates did not systematically differ from the randomised ones. Other comparisons find larger disagreements. Contested, and the answer varies with topic and design quality.

**Where AI meets it.** Medical AI systems are mostly tested on retrospective datasets, which is evidence at the lower end. Few have been tested in randomised trials of effect on patient outcomes, and benchmark results may not carry over to a hospital with different patients and scanners ([[medical-imaging]]). Reporting guidelines for trials of AI (CONSORT-AI and SPIRIT-AI, 2020) extend trial standards to this field.

?? In GRADE, what happens to certainty if studies disagree widely on the effect?
- Certainty goes up.
- *Certainty is marked down for inconsistency.
- Nothing changes.
- The studies are deleted.
>> Inconsistency between studies is one of the reasons to lower certainty in the estimate.

## 5
**Open problems.**

- **Beyond averages.** Trials give average effects, yet people vary. Ranking evidence for individual decisions is unsettled ([[personalised-medicine]]).
- **Is a pyramid even the right picture?** Critics argue that evidence is better seen as a body of different sources that must fit together, with design quality, mechanism, consistency and size of effect all counted. Others defend a simple ladder for being easy to teach and apply.

**Landmark works.** The Evidence-Based Medicine Working Group (1992), led by Gordon Guyatt, set out evidence-based medicine in JAMA, and Sackett and colleagues (1996) described what it is and is not. Archie Cochrane's 1972 book *Effectiveness and Efficiency* argued for using randomised trials to decide what the health service should do. Writing Group for the Women's Health Initiative Investigators (2002) reported the trial that overturned beliefs about hormone therapy.

**Still unknown.** How to combine trials, observational data and mechanism into one trustworthy judgement, and how to rate evidence for public health programmes where trials are hard.

?? What did the 2002 Women's Health Initiative trial show compared with earlier observational studies?
- Both agreed hormone therapy protects the heart.
- *The trial found more coronary events with hormone therapy, in contrast to earlier observational suggestions of benefit.
- Hormone therapy cured cancer.
- The trial was never completed.
>> It is a well-known example where randomisation gave a different answer from observational data, though the reasons are still debated.

@@ systematic-reviews
say: A systematic review searches for every study on a question by a stated method, and a meta-analysis combines their numbers, so that no single chance result carries too much weight.
mixup: A systematic review is not an ordinary literature review that picks the studies the author likes. The point is a stated, repeatable search and selection, and a meta-analysis is only as trustworthy as the studies and the search that feed it.
real: The logo of the Cochrane Collaboration, founded in 1993, is a forest plot summarising trials of steroid injections given to women at risk of early birth. The pooled result showed that the injections reduced deaths among premature babies, yet the finding was adopted only slowly in routine practice. The picture is there to show what gathering the evidence can reveal.

## 1
Imagine ten friends each toss a coin five times and report how many heads they got. One friend got five heads in a row. If you listened only to her, you might think the coin is rigged. If you gathered all ten reports, you would see about half heads overall and a lucky streak for one friend.

Medical studies are like that. Each one is a small sample, and chance can push it either way. One study says a treatment works, another says it does not. Which one is right?

A **systematic review** is a way to answer. Before looking, you write down exactly how you will search, so you collect every study on the question, not just the ones you know or like. Then, if the studies are alike enough, a **meta-analysis** combines their numbers into one result that gives bigger studies more say.

?? Why is it risky to rely on one study alone?
- Studies are always dishonest.
- *A single study is a small sample, and chance can push its result either way.
- One study cannot be published.
- Single studies are always too large.
>> Random variation means one study can look surprising by luck, so gathering all studies gives a steadier picture.

## 2
A **systematic review** uses a stated, repeatable method to find, select and appraise all the studies that bear on a question, and to summarise what they show. A **meta-analysis** is a statistical step within some reviews: it combines the numerical results of the studies into one estimate.

A review follows steps:

1. **Question**, usually framed as population, intervention, comparison and outcome.
2. **Protocol**, written before the search and often registered, so the plan cannot shift to fit the results.
3. **Search** several databases, trial registers and reference lists, with no language or publication filter if possible.
4. **Selection** by stated criteria, usually by two people independently.
5. **Appraisal** of each study's risk of bias.
6. **Synthesis**: a written summary, and a meta-analysis if the studies are similar enough.
7. **Certainty judgement** about how much to trust the result.

**Why it matters.** Guidelines for doctors and policy makers are often built on reviews, as they sit at the top of the [[evidence-hierarchy]]. Pooling also narrows the range of the estimated effect ([[confidence-intervals]]), so a result invisible in each small trial can appear when they are combined.

**How to think about it.** Experts think of each study as a noisy measurement of one underlying effect, with its own errors, and of the review as a method of averaging the noise away while watching for errors that all studies share, such as unpublished negative results. The method also acts as a check on the [[replication-crisis]]: it shows whether a striking result has been repeated or stands alone.

?? Why is the protocol written before the search?
- To make the review longer.
- *So the methods cannot be changed after seeing the results to favour a conclusion.
- Because the law requires it.
- So the reviewers do not need to read studies.
>> Fixing methods in advance limits choices made in light of the answers, which would bias the review.

## 3
**A hand meta-analysis.** Three trials compare a treatment with control for a bad outcome.

| Trial | Treated events / n | Control events / n | Risk ratio | 95% interval |
|---|---|---|---|---|
| A | 10 / 100 | 20 / 100 | 0.50 | 0.25 to 1.01 |
| B | 30 / 400 | 45 / 400 | 0.67 | 0.43 to 1.04 |
| C | 5 / 50 | 6 / 50 | 0.83 | 0.27 to 2.55 |

Each interval includes 1 (no effect), so each trial alone is inconclusive. Reading the table by "how many trials were significant" (none) would suggest no evidence. That counting is a known error called vote counting.

**Pool them by inverse-variance weighting.** Work on the log risk ratio, $y = \ln RR$. Its variance is $v = 1/a - 1/n_1 + 1/c - 1/n_2$, where $a$ and $c$ are events in each arm. Each trial gets weight $w = 1/v$.

| Trial | $y = \ln RR$ | $v$ | weight $w$ | $w y$ |
|---|---|---|---|---|
| A | -0.693 | 0.130 | 7.69 | -5.33 |
| B | -0.405 | 0.0506 | 19.78 | -8.02 |
| C | -0.182 | 0.327 | 3.06 | -0.56 |
| Total | | | 30.53 | -13.91 |

Pooled $\bar y = -13.91 / 30.53 = -0.456$, so pooled RR = $e^{-0.456} = 0.63$. The standard error is $\sqrt{1/30.53} = 0.181$, so the 95 per cent interval is $e^{-0.456 \pm 1.96 \times 0.181}$ = 0.44 to 0.90. The pooled interval excludes 1 ($z = 0.456/0.181 = 2.5$, p about 0.01).

**Heterogeneity.** Cochran's Q measures whether trials differ more than chance suggests: $Q = \sum w(y - \bar y)^2 = 0.71$ with 2 degrees of freedom, no more than chance alone would give, since under no real differences Q is expected to be about its degrees of freedom, 2. $I^2 = \max(0, (Q - 2)/Q) = 0$, so the trials agree about as much as chance predicts.

?? In the example, why does the pooled interval become narrower than each trial's?
- Because the trials were rerun.
- *Combining their events gives more information, so the estimate is more precise.
- Because small trials were removed.
- Because the control group was ignored.
>> The pooled estimate rests on more events than any single trial, which reduces random error.

## 4
**Models.**

- **Fixed-effect** (common-effect): assumes one true effect; weights $w_i = 1/v_i$; the result describes that effect.
- **Random-effects**: assumes true effects vary across trials with variance $\tau^2$; weights $w_i^* = 1/(v_i + \tau^2)$. The DerSimonian and Laird (1986) estimator of $\tau^2$ is the classic choice, but it can give intervals that are too narrow with few studies. Improvements include REML estimation and the Hartung-Knapp-Sidik-Jonkman interval. A **prediction interval** shows where the effect in a new setting may lie, and is wider than the confidence interval for the mean.

**Bias in the evidence.**

- **Publication bias**: studies with striking or favourable results are more often published. Turner and colleagues (2008) compared trials of antidepressants submitted to the US regulator with those in journals and found that the published literature showed a much larger share of positive results than the regulator's files. Tools: **funnel plots** and Egger's regression test (1997) for small-study effects; trim-and-fill; selection models. These are weak tools with few studies, and asymmetry has other causes too.
- **Selective outcome reporting**: compare protocols to papers.
- **Study quality**: risk-of-bias tools such as RoB 2 for randomised trials (Sterne and colleagues, 2019).

**Where AI meets it.** The slowest step is screening thousands of titles and abstracts. Active-learning tools (such as ASReview) rank records by likely relevance as a human labels them. Language models are being tested for screening and extraction. The measure that matters is **recall**, the share of truly relevant studies found, since a missed study can bias the pooled result, so human checking remains necessary. AI changes the labour of a review, not its logic.

?? What does publication bias do to a meta-analysis?
- It makes the result more precise and correct.
- *It can make the pooled effect look larger because favourable studies are more likely to be available.
- It only affects small trials.
- It is removed by a larger sample.
>> If missing studies are mostly unfavourable, pooling what is available overstates the effect.

## 5
**Open problems.**

- **Keeping reviews up to date.** Reviews age quickly, and 'living' reviews that update as new trials appear are being tried. Semi-automated screening and extraction could help, but the validity of such pipelines is still being tested.

**Landmark works.** Gene Glass (1976) coined the term meta-analysis, in the social sciences. DerSimonian and Laird (1986) set out the random-effects method used for decades. Lau and colleagues (1992) showed cumulative meta-analysis for streptokinase. Higgins and Thompson (2002) gave the $I^2$ statistic for heterogeneity.

**Still unknown.** How to make reviews fast and still trustworthy, and how to detect missing studies reliably.

?? What is the main purpose of a funnel plot in a meta-analysis?
- To show who paid for the trials.
- *To look for asymmetry that may signal small-study effects such as publication bias.
- To estimate the effect size.
- To list the authors.
>> Smaller studies scatter more widely, and a lopsided scatter suggests some results may be missing or different.

@@ overdiagnosis
say: Sensitive tests can find abnormalities that would never have caused harm, so some people are labelled and treated for a condition that would never have troubled them.
mixup: Overdiagnosis is not a false alarm or a mistake in the test. The abnormality is really there and may even be called cancer under the microscope, but it would never have caused symptoms or death in that person's lifetime.
real: In South Korea, ultrasound screening for thyroid cancer spread widely, often as an add-on to health checks. Diagnosis rates in 2011 were about fifteen times those in 1993, while deaths from thyroid cancer stayed about the same. Ahn, Kim and Welch (2014) used this to argue that most of the rise was overdiagnosis of small cancers, a reading that fits the data and is generally accepted for thyroid, though the amount varies by country.

## 1
Imagine a lifeguard who can see every ripple in the sea. A very sharp-eyed one spots a tiny wave far out and blows the whistle. Everyone is pulled from the water. Most of those waves would have faded long before reaching the shore.

Now think of finding a small lump or an odd cell pattern. Some such findings grow and hurt people. Others stay the same size for decades, or even vanish, and the person dies of something else with no idea. Better tests make the lifeguard's eyes sharper, so we find more of both kinds. But we cannot yet always tell which kind we have found.

?? What is overdiagnosis?
- A test that gives a wrong result.
- *Finding a real abnormality that would never have caused harm in that person's life.
- A doctor who diagnoses too slowly.
- Testing the same person twice.
>> The finding is genuine, but it would not have caused symptoms or death, so treating it cannot help.

## 2
**Overdiagnosis** is the diagnosis of a condition that would never have caused symptoms or shortened life. **Overtreatment** is the treatment that follows. The condition is real, so overdiagnosis is a separate thing from a **false positive**, where the test says "disease" and there is none.

How it arises:

- Better and more sensitive tests find smaller and earlier abnormalities ([[sensitivity-specificity]]).
- Screening of healthy people ([[screening]]) looks for disease that would otherwise stay hidden.
- Some abnormalities grow very slowly, stop growing, or sometimes regress.

**Why it matters.** Benefits of early detection go to those with a dangerous condition caught in time. The harms of overdiagnosis fall on those with the harmless kind: anxiety, labels that affect insurance and life, side effects from surgery, radiation or drugs, and the cost. It is hard to see, because nobody can say about an individual treated patient that they would have been fine. Every one looks like a success story ("my cancer was found early") and often says so.

**How to think about it.** Experts count both columns of the ledger: lives saved and harms caused, per person screened. Overdiagnosis cannot be read off an individual, so it is a hidden cost of screening ([[bioethics]]): how much harm to some healthy people is acceptable for benefit to others, and who decides? A programme is better judged by deaths and harms than by how many cases it finds.

?? Why do people treated for an overdiagnosed condition often feel the screening saved them?
- Because the treatment was dangerous.
- *Because they were told they had a disease and were treated, and cannot know they would have been fine without it.
- Because the test was wrong.
- Because they are never told.
>> The individual cannot tell the harmless from the dangerous, so the outcome looks like a successful early rescue.

## 3
**A toy screening programme.** Compare 10,000 people invited to screening for ten years with 10,000 not invited, followed long enough that every cancer that would have shown up has had time to. The counts below are invented to show the arithmetic.

| | Not screened | Screened |
|---|---|---|
| Diagnosed with the cancer | 60 | 100 |
| Deaths from this cancer | 12 | 9 |

**Step 1: excess diagnoses.** The screened group has 100 - 60 = 40 more diagnoses. If both groups are alike and followed long enough for the unscreened to catch up, those 40 would never have been diagnosed otherwise. They are overdiagnosed.

**Step 2: two denominators.** 40 of 100 diagnosed in the screened group, 40 per cent of screen-detected cases, are overdiagnosed. Compared with the 60 diagnosed in the unscreened group, the excess is 40/60, 67 per cent. Both are called "the overdiagnosis rate" in different papers, which is one reason published estimates vary so much.

**Step 3: benefit.** Deaths fall from 12 to 9 per 10,000, so 3 deaths are avoided, a relative reduction of 25 per cent, or 3 fewer per 10,000. Number invited to avoid one death: 10,000 / 3 = about 3,333.

**Why survival statistics mislead.** Five-year survival after diagnosis:

- Not screened: (60 - 12) / 60 = 80 per cent
- Screened: (100 - 9) / 100 = 91 per cent

Survival looks 11 points better, yet only 3 deaths per 10,000 were avoided. The extra survivors are mostly the overdiagnosed 40, who were never at risk. Add **lead time** (diagnosis earlier, so survival from diagnosis is longer even if death date is unchanged) and **length-time bias** (screening catches slow-growing cases more often than fast ones), and survival is a poor test. Compare death rates in the whole screened and unscreened groups, as in the first table.

?? In the toy table, why is 91 per cent survival in the screened group misleading?
- Because 91 is too high to be true.
- *Because many extra diagnosed people have harmless disease and would have survived anyway, which lifts the survival figure without saving lives.
- Because the unscreened group lived longer.
- Because screening kills people.
>> Survival from diagnosis counts overdiagnosed people as survivors, so only the death rate in whole groups shows real benefit.

## 4
**Estimating overdiagnosis.** It cannot be seen in an individual, so it is estimated for groups:

- **Randomised screening trials with long follow-up**: excess cumulative incidence in the screened arm after screening ends and a catch-up period. Works when the control arm is not screened later.

**Estimates are contested.** For breast screening, published estimates run from a few per cent to over a third, depending on denominator, method and era. An independent UK panel (2012) estimated that about 11 per cent of cancers diagnosed in invited women were overdiagnosed (about 19 per cent of those diagnosed during the screening years), while a Cochrane review (Gøtzsche and Jørgensen, 2013) estimated about 30 per cent, which others dispute. The gaps come from method and denominator choices, and no single figure is accepted by all.

**Why a good test can still overdiagnose.** A test can agree perfectly with the pathologist (high sensitivity and specificity against biopsy) and still overdiagnose, because the reference standard labels the lesion "cancer" even if it would never progress. Accuracy is measured against a label. Overdiagnosis is about the future course. Only follow-up of untreated people shows it.

**Reducing the harm.**

- **Active surveillance** for low-risk disease. In the ProtecT trial of localised prostate cancer (Hamdy and colleagues, 2016) deaths from prostate cancer were low in all three groups (monitoring, surgery, radiotherapy) at about ten years, though the monitored group had more progression and spread.

**Where AI meets it.** Computer-aided detection and AI reading of mammograms, scans and slides increase the ability to spot small abnormalities. That can improve early detection of dangerous disease and can also raise overdiagnosis if the extra findings are mostly indolent. The right test of such a system is outcomes (deaths, harms) in trials, not a higher count of detections ([[medical-imaging]], [[sensitivity-specificity]]). The connection is specific; the analogy to "sharper eyesight" is loose, because more sensitivity is not always better.

?? Why can a test with high agreement with the pathologist still cause overdiagnosis?
- Because pathologists are unreliable.
- *Because the pathologist's label describes what is there, not whether it would ever have caused harm.
- Because the test is too specific.
- Because overdiagnosis only involves false positives.
>> Accuracy is judged against a current label, while overdiagnosis concerns what would have happened without detection.

## 5
**Open problems.**

- **Telling the harmless from the harmful.** Biomarkers, genomics, imaging features and AI are being tested to separate lesions that need treatment from those that can be watched. Few have been shown, in long follow-up, to change outcomes.

**Landmark works.** Welch and Black (2010) in the Journal of the National Cancer Institute set out overdiagnosis in cancer screening. Ahn, Kim and Welch (2014) described the South Korean thyroid cancer rise. The ProtecT trial (Hamdy and colleagues, 2016) compared treatments for localised prostate cancer.

**Still unknown.** How large overdiagnosis is for most programmes, and whether it can be predicted in an individual.

?? In the Korean thyroid cancer story, what suggested overdiagnosis?
- Deaths from thyroid cancer rose in step with diagnoses.
- *Diagnoses rose sharply with more screening while deaths stayed about the same.
- Fewer people were screened.
- Diagnoses fell while deaths rose.
>> If many more cases are found but deaths do not change, many of the extra cases were probably not dangerous.

@@ prevention-levels
say: Primary prevention stops illness from starting, secondary prevention catches it early, and tertiary prevention limits harm in people already ill.
mixup: Screening is often called prevention, but it does not stop a disease from starting. It is secondary prevention: it finds disease early so that treatment may work better, and it brings its own harms, such as overdiagnosis.
real: In 1747 the Scottish naval surgeon James Lind compared remedies for scurvy among twelve sailors on HMS Salisbury, putting them in pairs on different treatments, and found that the pair given oranges and lemons recovered. It is often described as an early controlled trial. Preventing scurvy by supplying citrus on long voyages came decades later, and is a classic case of primary prevention.

## 1
A river floods a village every spring. There are three things a village can do.

The first is to build a bank upstream so that the river never floods. That stops the problem before it begins.

The second is to put a sensor on the river that sounds an alarm when the water starts rising, so families can move their belongings early and sandbag the doors. The flood is coming, but you catch it early and soften it.

The third is what you do after a flood: clean up, repair houses, give people dry beds and help them avoid being flooded again by the same damage. The flood has happened, and you limit the lasting harm.

Health works the same way in three steps: stop it from starting, catch it early, and limit damage after. These are called **primary**, **secondary** and **tertiary** prevention.

?? A vaccine given to healthy children to stop a disease is which kind of prevention?
- Secondary
- Tertiary
- *Primary
- None, because it is treatment
>> Vaccination stops the illness from starting at all, which is primary prevention.

## 2
The three levels, in order of time:

- **Primary prevention** stops disease before it starts, by removing causes or raising protection. Examples: vaccination, clean water, not starting to smoke, road safety laws, folic acid before pregnancy.
- **Secondary prevention** finds disease early, before symptoms or while it is mild, so treatment works better. Examples: screening for cervical or bowel cancer ([[screening]]), checking blood pressure.
- **Tertiary prevention** reduces the harm of established illness: rehabilitation after a stroke, careful care of diabetes to prevent kidney and eye damage, support to return to work.

Some authors add **primordial prevention**, which tackles conditions in society that lead to risk factors (food policy, housing, tobacco taxes), and **quaternary prevention**, protecting people from unnecessary medical action such as overtreatment ([[overdiagnosis]]).

**Where you meet it.** In public health courses and services (the NHS offers vaccination, screening and long-term condition care, which fall on different levels). One disease can be tackled at all three levels, as with smoking-related illness: policies and support to stop smoking (primary), screening of high-risk people for lung cancer (secondary), and help to cope with lung disease (tertiary).

**What it is not.** The levels are not a ranking of which is best. Which suits depends on the disease, the cause and the stage ([[health-disease]]). The line between them blurs: treating high blood pressure in someone with no symptoms is primary prevention of a first stroke, while the same drug after a stroke is tertiary prevention of another.

**How to think about it.** Think of the **natural history** of a disease along a timeline, from exposure, through early disease, to illness and its consequences. Each level acts at a different point. Prevention is the main business of [[public-health]], and each level rests on measuring disease ([[incidence-prevalence]]) and on evidence that the action works rather than only seems sensible ([[evidence-hierarchy]]).

?? Which of these is secondary prevention?
- A tax on tobacco.
- *Screening for early bowel cancer.
- Rehabilitation after a heart attack.
- Teaching children to wash their hands.
>> Screening looks for disease that has already begun but not shown itself, so that early treatment can work.

## 3
**Two strategies on one population (after Geoffrey Rose).** Take 100,000 adults and a ten-year risk of a heart attack that rises with a risk factor such as blood pressure. The invented numbers:

| Group | People | Ten-year risk | Heart attacks |
|---|---|---|---|
| Low risk | 70,000 | 0.5% | 350 |
| Moderate risk | 25,000 | 1.0% | 250 |
| High risk | 5,000 | 4.0% | 200 |
| **Total** | **100,000** | | **800** |

**High-risk strategy** (find and treat the high-risk group). Suppose treatment cuts their risk by 25 per cent. Events avoided = 200 x 0.25 = 50. The NNT over ten years is 5,000 / 50 = 100 ([[number-needed-to-treat]]). That is a good deal for each treated person, but it prevents only 50 of the 800 events (6.25 per cent). Why so few? Because the high-risk group causes only 200 of 800 (25 per cent) of events. Most events happen in the larger group at moderate and low risk.

**Population strategy** (a small shift for everyone, such as less salt in processed food, or safer roads). Suppose it lowers everyone's risk by 10 per cent. Events avoided = 800 x 0.10 = 80, more than the 50 from the high-risk strategy. But the benefit per person is small: 80 events across 100,000 people, so about 1 in 1,250 gains. In Rose's phrase, this is the **prevention paradox**: a measure that brings large benefit to the population offers little to each person, and so may attract little support.

?? In the example, why does the population strategy avoid more events than treating the high-risk group?
- Because the population strategy is stronger per person.
- *Because most events occur in the many people at low or moderate risk, who are not reached by a high-risk strategy.
- Because the high-risk group does not exist.
- Because the treatment is more expensive.
>> The high-risk group is small, so even a strong effect in it covers only a quarter of events, while a small shift in everyone reaches the rest.

## 4
**Frameworks.**

- **Leavell and Clark's levels** (1950s) tied prevention to the stages of a disease's natural history.
- **Rose (1985)**, in "Sick individuals and sick populations", argued that risk factors are distributed continuously, that most cases come from the large number at modest risk, and that causes of cases in a population differ from causes of differences between individuals. His population approach shifts the whole distribution.
- **Primordial** and **quaternary** prevention add a stage before and a check after.

**Strategies compared.** The high-risk approach depends on how well risk can be predicted; most cases arise in people not flagged high-risk by any score. The population approach needs political and commercial change and may face the cost of restriction on freedom, which is debated: ethical views differ about how far states should shape choices (the **nanny state** argument versus the duty to protect health). Population measures are evaluated by natural experiments and policy trials, for instance after the introduction of smoke-free laws or sugar levies, which are hard to randomise.

**Where AI meets it.** Risk prediction models (from regression models used for years to newer machine learning) are used to find high-risk people for secondary prevention, and the concern is that a good score still misses most cases, as Rose's analysis implies, and that targeted offers can widen inequalities if the models were built on unrepresentative data ([[data-bias]]). The link is to the high-risk strategy only; AI says little about population-wide measures.

?? Which feature of Rose's argument explains why most cases may arise outside the high-risk group?
- High-risk people never get disease.
- *Risk is spread continuously, and the many people at modest risk produce more cases in total than the few at high risk.
- Risk scores are always wrong.
- Population measures are cheaper.
>> A small risk times a very large number of people can exceed a large risk in a small group.

## 5
**Open problems.**

- **Funding and incentives.** Services are paid for treating illness, while prevention benefits come years later and often to other budgets. Repeated policy goals to shift toward prevention have met limited success, and how to fund and measure it is contested.
- **Measuring benefit.** Prevention that works leaves no visible patient. Trials of lifestyle and community programmes are hard to run and often show small effects that fade ([[evidence-hierarchy]]).
- **Individual versus population.** The balance of personal choice and collective measures raises ethical disputes ([[bioethics]]) that evidence alone does not settle.
- **Inequalities.** Preventive programmes are often taken up more by the better-off, which can widen gaps even while improving average health ([[health-inequalities]]).

**Landmark works.** Lind (1747) described a comparison of scurvy treatments. Rose (1985) laid out the population approach in the International Journal of Epidemiology, and his 1992 book *The Strategy of Preventive Medicine* developed it.

**Still unknown.** Which mix of individual and population measures gives the greatest health gain for the cost, and how to keep prevention from turning healthy people into patients.

?? What is the "prevention paradox"?
- Preventive measures never work.
- *A measure that brings large benefit to a population may offer little to each individual.
- Prevention costs more than treatment in every case.
- People at high risk are always the majority.
>> A small average gain per person, multiplied across a large population, can prevent many cases while any one person gains little.

@@ balanced-diet
say: The body needs energy, protein, fats, carbohydrate, fibre, vitamins and minerals in suitable amounts, and weight changes depend on how energy taken in compares with energy used.
mixup: "Calories in, calories out" is true as accounting but does not explain why people eat more or less, and the body adjusts its expenditure and appetite as weight changes. Nor does it show that every food has the same effect on health.
real: Between 1914 and 1916 the US doctor Joseph Goldberger showed that pellagra, a disease of rash, diarrhoea and confusion that was common in the American South, was caused by a poor diet and not by an infection. In orphanages and prisons, adding milk, meat and fresh foods to meals ended the disease, and he and his colleagues even injected themselves with patients' blood without falling ill. Niacin was identified as the missing nutrient only later, in the 1930s.

## 1
Think of a car. Fuel is what makes it go. Oil, water and tyre pressure are not fuel but the car stops working if they are missing. And a car that is given more fuel than it burns ends up with a full tank.

Food does several jobs for the body. It supplies **energy**, the fuel for moving, thinking and keeping warm. It supplies **building materials**, such as protein for muscle, and fats for cell walls. It supplies small amounts of **vitamins and minerals**, which work like the oil and water: needed in tiny quantities, but trouble follows if they are missing.

?? Which of these is NOT mainly a source of energy?
- Fat
- Carbohydrate
- Protein
- *Vitamins
>> Vitamins are needed in tiny amounts for the body's chemistry and do not supply meaningful energy.

## 2
Food contains:

- **Macronutrients**, needed in large amounts: carbohydrate (sugars and starches), fat, and protein. They supply energy and materials. Water is also needed in quantity.
- **Micronutrients**, needed in small amounts: vitamins and minerals such as iron, iodine, calcium and vitamin C. They do not supply energy, but the body's chemistry depends on them.
- **Fibre**, plant material not digested by human enzymes, which affects the gut and how fast other food is absorbed.

Some amino acids (parts of proteins), some fatty acids and all vitamins cannot be made by the body and must come from food. Food becomes useful only after the gut breaks it down and absorbs it ([[digestion]]), and the chemistry of the main groups is that of [[biomolecules]].

**Energy balance.** Energy comes in as food and goes out as heat and work. If intake and expenditure match over time, body mass is roughly stable; if intake is higher, the surplus is stored; if lower, stores are used. Expenditure has three parts: the energy to keep the body running at rest (usually the largest), the energy of digesting and processing food, and the energy of movement. Food labels, school meals guidance and plate models rest on this balance, and advice changes with age and need.

**How to think about it.** Two questions: is the body getting enough of each need (a question of **deficiency**), and is it taking in more energy than it uses over a long time (a question of **excess**)? Both too little and too much energy show in how the body handles sugar ([[blood-sugar]]). Diet is also a major contributor to long-term disease ([[noncommunicable-disease]]), but how big each dietary factor is remains contested, as depth 5 explains.

?? What is the main thing that decides whether body mass is stable over time?
- Whether the food contains vitamins.
- *Whether energy taken in matches energy used, though the body also adjusts both.
- How much water is drunk.
- Only the amount of fat eaten.
>> Balance of energy in and out sets the direction of change, although appetite and expenditure shift as weight changes.

## 3
**Reading energy from a label.** Food energy is measured in kilocalories (kcal) or kilojoules (kJ), where 1 kcal = 4.184 kJ. Standard factors (the Atwater factors, an approximation) give about 4 kcal per gram of carbohydrate, 4 per gram of protein and 9 per gram of fat. Alcohol gives about 7 and fibre about 2.

A snack bar of 40 g lists 20 g carbohydrate, 8 g fat and 5 g protein (the rest is water, fibre and minerals).

- Carbohydrate: 20 x 4 = 80 kcal
- Fat: 8 x 9 = 72 kcal
- Protein: 5 x 4 = 20 kcal
- Total = 172 kcal, or 172 x 4.184 = about 720 kJ

Fat has more than twice the energy per gram, which is why fatty foods are energy-dense. The calculation shows what a label means, and says nothing about whether any amount is right for any person.

**Why small imbalances matter.** A rule of thumb still widely quoted says about 7,700 kcal corresponds to a kilogram of body mass. A persistent surplus of 100 kcal a day would then add 100 x 365 / 7,700 = 4.7 kg in a year. In practice this overshoots: as body mass rises the body uses more energy, so weight levels off at a new plateau over years, and dynamic models (for example by Hall and colleagues) fit data better than the fixed rule.

?? A 30 g portion has 10 g carbohydrate, 10 g fat and 10 g protein. About how many kcal?
- 120
- 90
- *170
- 300
>> 10 x 4 + 10 x 9 + 10 x 4 = 40 + 90 + 40 = 170 kcal.

## 4
**Measuring energy.** Food energy is estimated by bomb calorimetry (burning the food) or from the Atwater system with corrections for losses in faeces and urine, so labels carry errors of some per cent. Energy expenditure in free-living people is measured with **doubly labelled water**, whose two marked atoms leave the body at different rates in proportion to the carbon dioxide produced.

**Mixing up the question of cause.** Three contested ideas about weight gain: the energy-balance view (excess intake driven by food environment), the carbohydrate-insulin view (refined carbohydrate raises insulin and favours fat storage), and views stressing food reward and processing. A controlled inpatient trial by Hall and colleagues (2019) fed 20 adults for two weeks on ultra-processed food and two weeks on unprocessed food, matched for offered calories, sugar, fat and fibre. People ate about 500 kcal a day more on the ultra-processed diet and gained about 0.9 kg, while losing a similar amount on the other. It is a small, short study, but strong in design. How much it generalises is unsettled.

**Diet comparisons.** The DIETFITS trial (Gardner and colleagues, 2018) assigned over 600 adults to a healthy low-fat or healthy low-carbohydrate diet for a year and found similar average weight loss, with wide variation between individuals, and no clear benefit from matching diet to genotype or insulin response. PREDIMED (Estruch and colleagues, 2013) reported fewer cardiovascular events on a Mediterranean diet with olive oil or nuts, was retracted in 2018 because of problems with randomisation in some sites, and was republished with a re-analysis that gave similar conclusions. It is a standard example of how checking matters.

**The limits of nutrition epidemiology.** Most evidence on foods and long-term disease comes from cohort studies using food-frequency questionnaires ([[cohort-case-control]]). Diet is hard to recall and tangled with other habits ([[confounders]]), and Ioannidis (2018) argued the field needs better measurement and pre-registration.

**Where AI meets it.** Zeevi and colleagues (2015) measured blood sugar after meals in about 800 people and found large differences between people eating the same food. A machine-learning model using gut bacteria, diet records and body measures predicted individual responses better than counting carbohydrate, which is the basis of "personalised nutrition" ([[personalised-medicine]]). Whether advice built on such predictions improves health beyond general guidance is not established, and the measure is short-term, not long-term disease.

?? What did the DIETFITS trial find on average between low-fat and low-carbohydrate diets?
- Low-carbohydrate was far better for everyone.
- *Similar average weight loss, with large variation between individuals.
- Low-fat was far better for everyone.
- Nobody lost weight.
>> Average results were similar, with large differences between individuals, which some researchers read as meaning that adherence matters as much as the label of the diet.

## 5
**Open problems.**

- **What drives intake.** The balance of appetite, environment, food processing and biology is still argued. Controlled feeding trials show effects, but are short, and long-term trials are hard to run and to keep people in.
- **Reliability of dietary evidence.** Observational findings on red meat, saturated fat, salt, sweeteners and alcohol have shifted over time, and experts disagree on how to read them. Randomised trials of foods over years are rare, and the evidence is often graded low ([[evidence-hierarchy]]).

**Landmark works.** Lind's scurvy comparison (1747) is an early controlled study of a dietary cause. Goldberger (1914 to 1916) showed that pellagra was a deficiency disease. Hall and colleagues (2019) ran the inpatient ultra-processed food trial. Gardner and colleagues (2018) published DIETFITS.

**Still unknown.** Which dietary patterns most reduce long-term disease, and why people respond so differently to the same diet.

?? Why was PREDIMED retracted and republished in 2018?
- The Mediterranean diet was found harmful.
- *Problems with randomisation at some sites led the authors to withdraw it and publish a re-analysis.
- The trial had no control group.
- Participants were not real.
>> Irregularities in how participants were assigned meant the original paper could not stand, though the re-analysis reached broadly similar results.

@@ noncommunicable-disease
say: Heart disease, type 2 diabetes, many cancers and lung disease are not caught from others but build up over years through genes, habits and surroundings.
mixup: "Lifestyle disease" suggests personal choice alone. Genes, age, poverty, air quality, workplaces, food prices and advertising all shape who gets these diseases, and some people who do everything "right" are still affected.
real: In September 2011 the United Nations General Assembly held a high-level meeting on non-communicable diseases, only the second time it had given a health topic that status (the first was HIV in 2001). The World Health Organization now estimates that these diseases cause about 41 million deaths a year, roughly three in every four deaths worldwide, with most of the early deaths occurring in low- and middle-income countries.

## 1
Some illnesses travel from person to person: a cold, measles, the flu. You can follow the path from one sick person to the next.

Others never travel. Nobody gives you heart disease. They creep up over decades, like a pile of small stones on a bridge. One stone is nothing. A lifetime of them, together with the bridge's age and the weather, may be too much. The stones can be the air you breathe, what you eat, whether you move, whether you smoke, how much stress you carry, and the genes you were born with.

These slow illnesses are called **non-communicable diseases**: heart disease, stroke, many cancers, lung disease and type 2 diabetes. Because they build up over years, they mostly appear in older people, and because they cannot be passed on, a vaccine or isolation does not stop them. They need a different kind of prevention.

?? What makes a disease "non-communicable"?
- It is not serious.
- *It is not caused by a germ passing from person to person.
- It only affects the old.
- It has no cause.
>> These diseases arise from a mix of genes, habits and surroundings, not from an infection spread between people.

## 2
**Non-communicable diseases (NCDs)** are those that are not transmitted between people. The four main groups, as the World Health Organization counts them, are cardiovascular diseases (heart attacks and strokes), cancers, chronic respiratory diseases (such as chronic obstructive pulmonary disease and asthma), and diabetes. Mental health conditions and many others also count in broader lists.

**Causes.** Risk comes from many contributors acting over years: age, inherited differences ([[genetic-variation]]), and exposures such as tobacco, harmful use of alcohol, diet, physical inactivity and air pollution. Many are linked to each other: for example, high blood pressure, high blood sugar and excess body fat raise heart disease risk together. Cancer is counted in this family ([[cancer]]) because it builds up over years through changes in the genes of cells, caused by inheritance, habits and surroundings.

**Why they dominate.** As infections, childbirth and malnutrition were reduced by sanitation, vaccination and treatment, more people lived long enough to get these diseases. This shift in the pattern of death is called the **epidemiological transition** (Omran, 1971). Population ageing adds to it. Many low- and middle-income countries now face both infections and NCDs.

**How to think about it.** Experts distinguish **risk factors** (things that raise the chance, found by studying many people) from **causes** in a single person (never knowable for sure). These diseases rarely have one cause and, unlike an infection, there is no single germ to remove, so prevention works on exposures across a whole population ([[public-health]], [[prevention-levels]]). The category rests on the idea of [[health-disease]] as more than the absence of infection, and fits the way ideas of risk are measured, with [[relative-absolute-risk]] and [[cohort-case-control]] studies.

?? Which of these is a non-communicable disease?
- Measles
- *Type 2 diabetes
- Malaria
- Tuberculosis
>> Type 2 diabetes develops over years from genes, diet, activity and other factors and is not passed on from person to person.

## 3
**How much of a disease is due to a risk factor? The population attributable fraction.** Levin's formula estimates the share of cases in a population that would not occur if the exposure were removed, assuming the link is causal:
$$\text{PAF} = \frac{p(RR - 1)}{1 + p(RR - 1)}$$
where $p$ is the share of the population exposed and $RR$ the relative risk.

**Example 1: a strong risk factor.** Suppose 20 per cent of adults smoke ($p = 0.2$) and smokers have 15 times the risk of lung cancer ($RR = 15$).

- $p(RR - 1) = 0.2 \times 14 = 2.8$
- PAF = 2.8 / (1 + 2.8) = 2.8 / 3.8 = 0.737

So about 74 per cent of lung cancer cases in this population would be attributable to smoking, if the relative risk is causal. The numbers are illustrative, though real figures for smoking and lung cancer are of this size.

**Example 2: a weak but common risk factor.** Suppose 20 per cent are exposed and the relative risk is 1.5 for some disease.

- $p(RR - 1) = 0.2 \times 0.5 = 0.1$
- PAF = 0.1 / 1.1 = 0.091, about 9 per cent.

Both exposures are equally common, yet one explains most cases and the other under a tenth. A common, moderate risk factor can matter a lot for a very common disease, because the number of extra cases is high.

**A warning.** The shares from different risk factors do not add up to 100 per cent. Factors interact, and cases can be prevented by removing any of several causes, so attributable fractions for several causes can total more than 100 per cent. Doll and Peto (1981) estimated shares of cancer deaths due to causes such as tobacco and diet, with wide ranges to show the uncertainty, and the exercise has been repeated many times with different answers.

?? Which has the larger population attributable fraction, other things equal?
- A rare exposure with relative risk 1.1.
- *A common exposure with relative risk 15.
- Both are equal.
- Neither can be calculated.
>> The formula grows with both how common the exposure is and how strongly it raises risk, and the strong, common one gives 0.74 in the example.

## 4

**Risk factors.** The shared modifiable risk factors (tobacco, alcohol, unhealthy diet, physical inactivity, air pollution) act on shared intermediate states: raised blood pressure, glucose and lipids, and excess weight. The Framingham Heart Study, started in 1948, helped establish the concept of risk factors for heart disease. Risk scores such as Framingham or QRISK combine age, blood pressure, cholesterol and smoking in a regression model to estimate ten-year risk. The scores rank people reasonably, but may be miscalibrated outside the population in which they were built.

**Trends.** In several high-income countries death rates from heart disease have fallen a great deal since the 1970s. For the United States, Ford and colleagues (2007) estimated that between 1980 and 2000 about 47 per cent of the fall in coronary deaths was due to treatment and about 44 per cent to changes in risk factors such as smoking, blood pressure and cholesterol. The split depends on the model used, and the pattern differs across countries.

**Where AI meets it.** Models trained on health records predict NCD risk (for heart disease, diabetes, and cancer), and image-reading systems detect signs of them, such as eye scans that show diabetic changes. The idea of a risk score is old, and what AI adds is more inputs and more flexible fitting, with the same demands: calibration ([[calibration]]), checks on new populations, and attention to who was in the training data ([[data-bias]]). The gain over simpler models such as [[logistic]] regression is often small for standard tabular data.

?? What does the 2007 study by Ford and colleagues suggest about falling coronary death rates in the United States, 1980 to 2000?
- Almost all of the fall was due to genetics.
- *Both treatments and reductions in risk factors contributed substantially, in roughly equal measure.
- Treatment had no role.
- Deaths did not fall.
>> Their model attributed about 47 per cent to treatment and about 44 per cent to risk-factor changes, and the split depends on model assumptions.

## 5
**Open problems.**

- **Low- and middle-income countries.** Prevention, early detection and treatment are weakest where most premature NCD deaths occur. Questions include which low-cost medicines and screening to prioritise, and how to build primary care for chronic conditions ([[global-health]], [[health-systems]]).
- **Changing habits at scale.** Evidence for policies such as taxes, labelling, advertising limits and urban design is growing, but effects, side effects and acceptability differ. Individual counselling often shows modest and short-lived change.

**Landmark works.** Doll and Hill's work on smoking in the 1950s linked tobacco to lung cancer. Omran (1971) described the epidemiological transition. Rose (1985) set out the population approach to prevention. Ford and colleagues (2007) used a model to split the fall in US coronary deaths between treatment and risk-factor change.

**Still unknown.** How to deliver prevention and care for chronic disease cheaply and fairly in places with the heaviest burden, and how much of the rise in disease is due to ageing versus modifiable exposures that could be altered.

?? Why do attributable fractions for several risk factors often add to more than 100 per cent?
- Because the data are wrong.
- *Because many cases have several contributing causes, and removing any one of them could prevent the case.
- Because fractions cannot be added.
- Because risk factors are always independent.
>> A case counted under each of several causes cannot be counted once, so shares overlap.

@@ exercise-physiology
say: Regular exercise makes the heart stronger, muscles bigger and stronger, bones denser and the body better at using sugar, and it is linked to a lower risk of many long-term diseases.
mixup: People who exercise are healthier, but that does not prove exercise is the whole cause, since unwell people exercise less. The body also adapts only to the kind of stress it is given: endurance training builds a stronger heart and more mitochondria, while lifting builds muscle size and strength.
real: In 1953 Jerry Morris and colleagues reported in The Lancet that London double-decker bus conductors, who climbed the stairs all day, had fewer cases of coronary heart disease than the drivers, who sat. It was one of the first studies to link activity at work to heart disease. Later analysis suggested that people who became conductors were already slimmer than those who became drivers, a good example of how selection can muddy such a comparison.

## 1
A bicycle tyre pump is a good picture of the heart. Each push sends out a puff of air. A trained heart is like a bigger pump: one push moves more, so it needs fewer pushes to do the same work.

When you train regularly, the body behaves like a workshop that expands to meet demand. The heart's chamber enlarges and each beat pushes out more blood. Muscles grow thicker and learn to use oxygen better. Bones thicken where they are loaded. Muscle becomes better at taking sugar from the blood.

But the workshop only builds what the work calls for, and if the demand stops, it shrinks again. Walk, and you build for walking. Lift heavy things, and you build strength. Rest too has a job: the building happens in the recovery after the effort.

?? Why does a trained heart beat more slowly at rest?
- Because it is smaller.
- *Because each beat pushes out more blood, so fewer beats supply the same amount.
- Because training removes the need for oxygen.
- Because trained hearts are lazy.
>> Larger stroke volume means that the same output per minute needs fewer beats.

## 2
**Exercise physiology** studies how the body responds to a single bout of activity (the **acute response**) and how it changes with repeated bouts (the **adaptation**).

**Acute response.** Muscles need more fuel and oxygen, so breathing deepens and speeds up, the heart rate and the amount pumped per beat rise, blood is steered to working muscles, and the body sweats to lose heat. The body's controls of temperature, sugar and breathing are tested ([[homeostasis]]).

**Adaptations.**

- **Heart and circulation**: with endurance training the heart's chambers enlarge, stroke volume rises, resting heart rate falls and blood volume increases.
- **Muscle** ([[muscle-contraction]]): with resistance training, fibres thicken (hypertrophy) and the nervous system learns to recruit them better, so early strength gains come partly from the nerves. With endurance training, muscle gains more mitochondria and small blood vessels.
- **Bone**: loading signals bone to lay down more mineral, so weight-bearing and impact activity tend to maintain or raise density.
- **Sugar control**: active muscle takes up more glucose from the blood, and sensitivity to insulin improves for a time after exercise and with training ([[blood-sugar]]).

**Where you meet it.** Fitness tracking, rehabilitation and sports training are built on these adaptations.

**How to think about it.** Training works by **stress, recovery, adaptation**: a load that is hard enough to disturb the body but not so hard as to injure, followed by recovery during which the body rebuilds a little stronger. Adaptation is **specific** to the stress. The lasting health links, including lower risk of heart disease, type 2 diabetes and some cancers ([[noncommunicable-disease]]), rest partly on these adaptations, and partly on effects not yet fully understood.

?? According to the stress-recovery-adaptation idea, when does the body get stronger?
- During the hardest part of the effort.
- *During the recovery after the effort, as the body rebuilds a little beyond its previous level.
- Only when exercising every day.
- Only when it is hurt.
>> The training stress triggers change, and the rebuilding happens afterwards.

## 3
**How the heart's output sets oxygen use: the Fick equation.** Oxygen used per minute equals the blood pumped per minute (cardiac output, Q) times the oxygen taken out of each litre of blood (the arterial-venous difference):
$$\dot V_{O_2} = Q \times (a\text{-}\bar v)_{O_2}$$
and cardiac output is heart rate times stroke volume: $Q = HR \times SV$.

**Rest.** At rest, cardiac output is about 5 litres a minute. An untrained person might manage this at a heart rate of 70 with a stroke volume of about 71 mL (70 x 71 = about 5,000 mL). A trained person with a larger stroke volume of 100 mL needs only 50 beats a minute (50 x 100 = 5,000 mL). Same flow, fewer beats.

**Maximum effort.** Take illustrative figures for two 70 kg adults with the same maximum heart rate of 190 (training does not raise it).

| | Max HR | Stroke volume | Q | (a-v) difference | $\dot V_{O_2}$max | Per kg |
|---|---|---|---|---|---|---|
| Untrained | 190 | 100 mL | 19.0 L/min | 140 mL/L | 2,660 mL/min | 38.0 mL/kg/min |
| Trained | 190 | 130 mL | 24.7 L/min | 150 mL/L | 3,705 mL/min | 52.9 mL/kg/min |

These figures are made up to show how the equation works, and real values vary with age, sex, genetics and training.

**What this shows.** The highest oxygen use ($\dot V_{O_2}$max) is a measure of the capacity of heart, lungs, blood and muscle together.

?? In the table, which change between untrained and trained produces most of the rise in maximum oxygen use?
- Maximum heart rate.
- *Stroke volume, with a smaller contribution from oxygen extraction.
- Body mass.
- Blood sugar.
>> Heart rate is the same in both, so the larger output comes from the larger stroke volume, with some added from extraction.

## 4

**Cellular adaptation.**

- **Mitochondria.** Holloszy (1967) showed in rats that endurance training raised the content of mitochondrial enzymes in muscle. Signalling through factors such as PGC-1 alpha promotes the building of new mitochondria.
- **Hypertrophy.** Mechanical loading activates pathways, including mTOR, that raise muscle protein synthesis. Satellite cells add nuclei to growing fibres. Early strength gains come mostly from neural adaptation.
- **Glucose uptake.** Contraction moves glucose transporters (GLUT4) to the muscle surface by a route partly independent of insulin, which is why exercise helps blood sugar control.

**Health and dose.** Cohort studies tie higher activity to lower death rates and less heart disease, type 2 diabetes and some cancers. They suffer from reverse causation (early illness reduces activity), confounding by general health and error in self-report ([[cohort-case-control]], [[confounders]]). Wen and colleagues (2011), following a large Taiwanese population, reported lower mortality at around fifteen minutes of moderate activity a day compared with none, and Arem and colleagues (2015), pooling cohorts, found gains continuing at higher levels. Trials show clearer effects on blood pressure, glucose control, fitness and mood in depression; trials on long-term disease endpoints are few.

**Individual response.** Bouchard and colleagues' work (HERITAGE) found wide differences in how much fitness rose with the same programme, and suggested a genetic part. Hecksteden and colleagues (2015) argued that a good share of the apparent spread in response can be measurement error and day-to-day variation, which needs repeated tests to separate. Whether true "non-responders" exist, and how many, is unsettled.

**Where AI meets it.** Machine learning turns wrist-sensor signals into estimates of activity type, sleep and fitness, and has been applied to accelerometer data from large cohorts so that activity is measured rather than recalled. This improves exposure measurement, not the causal question of whether activity prevents disease, and wearable estimates of effort are less accurate than laboratory tests.

?? Why can cohort studies overstate the benefit of exercise for survival?
- People who exercise always live forever.
- *Early illness reduces activity, and healthier people exercise more, so part of the link may not be caused by exercise.
- Exercise cannot be measured.
- Cohort studies only include athletes.
>> Reverse causation and confounding can inflate observed links, which is why trials and careful analysis are needed.

## 5
**Open problems.**

- **How much, what kind, for whom.** The shape of the dose-response curve (where gains rise steeply, where they flatten) differs across outcomes and ages. Whether short, intense bursts offer the same long-term benefit as steady activity is being tested.
- **Why people respond differently.** The roles of genes, starting fitness, sleep, diet and measurement noise are not separated. Personalised training based on predicted response is not yet shown to work better than general programmes ([[personalised-medicine]]).

**Landmark works.** Morris and colleagues (1953) compared bus conductors and drivers. Holloszy (1967) reported muscle's adaptation to endurance training. Wen and colleagues (2011) estimated the minimum activity linked to lower mortality. Hecksteden and colleagues (2015) challenged how individual responses are estimated.

**Still unknown.** How much of the link between activity and health is cause rather than selection, and whether differences in response are real or partly measurement noise.

?? What did Hecksteden and colleagues (2015) argue about "non-responders" to exercise training?
- That everyone responds identically.
- *That part of the apparent variation in response may be measurement error and day-to-day variability.
- That training has no effects.
- That responders can never be found.
>> Apparent differences between people can come from noise in the tests, so repeated measures are needed to judge true individual response.

