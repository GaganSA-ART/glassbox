@@ sleep-health
say: Regularly too little sleep is linked to poorer mood and learning, more accidents and a higher risk of several illnesses, though how much is needed varies with age and person.
mixup: Sleep is not wasted time that the body switches off. The brain and body do active work during it, and the amount people need differs, so a single number such as "eight hours" is a rough guide to a population, not a rule for each person.
real: In 1997 Drew Dawson and Kathryn Reid, working in Australia, published a study in the journal Nature comparing people kept awake for long spells with people who had drunk alcohol. After about 17 to 19 hours without sleep, performance on a hand-eye task was as poor as at a blood alcohol level of 0.05 per cent, and it kept falling after that. The result is often cited in debates about long shifts and drowsy driving.

## 1
Think of a phone left on charge overnight. You cannot see anything happening, but by morning the battery is fuller and the phone works as it should. If you unplug it at 3 a.m. every night for a week, it still turns on, but it runs flat sooner and behaves oddly.

Sleep is a little like that, though far busier than a battery. While you are asleep the brain replays and sorts the day, the body repairs itself, and hormones that affect growth, appetite and mood are released on a schedule. Nothing is simply "off".

Now picture a week of short nights. The first day you feel mostly fine. By midweek you are slower, grumpier, and you make more small mistakes: a missed turning, a forgotten word, a sharper reaction to something minor. Over months and years, researchers see that people who regularly sleep too little are more likely to have certain illnesses.

This idea is called **sleep and health**: the study of how the amount and quality of sleep relate to how well the body and mind work and to the risk of disease.

?? What is the best description of sleep?
- A period when the brain and body are switched off.
- *An active state in which the brain and body do work that affects mood, learning and health.
- A habit that can be dropped without any effect.
- Something only children need.
>> Sleep is an active process, which is why losing it shows up in thinking, mood and body.

## 2
**What the evidence says.** Large studies and experiments agree on several points. Short sleep, taken here as regularly well below what a person needs, is linked with slower reactions, poorer attention and memory, low mood and irritability, more road and workplace accidents, and over the long term higher rates of conditions such as high blood pressure, type 2 diabetes, obesity and heart disease. Very long sleep is also linked with poor health, but that is usually read as a sign of illness rather than a cause.

**How much?** Expert panels give ranges, not exact figures. A widely cited US consensus of 2015 (Watson and colleagues, for the American Academy of Sleep Medicine and the Sleep Research Society) said that adults should regularly sleep seven hours or more. Teenagers are usually given a higher range, about eight to ten hours. Needs vary with age and between people, and some people feel well on less than average.

**Where you meet it.** Sleep trackers on wrists and phones, debates about later school start times for teenagers, rules on hours for lorry drivers, pilots and junior doctors, and warnings about night shift work all rest on this evidence. The body clock, covered in [[circadian]], explains why night work and late bright light disturb sleep. The structure of a night, from light sleep to deep sleep and dreaming, is described in [[sleep-stages]], and the link with mood in [[mental-health-basics]].

**How to think about it.** An expert treats sleep as one of several body rhythms that sit alongside diet and activity. Because most evidence comes from observation of populations rather than trials, the careful question is always "how strong is the link, and could something else explain it?", which is the problem of [[confounders]].

?? Why can the studies not simply prove that short sleep causes heart disease?
- Because nobody has ever measured sleep.
- Because sleep has no effect on the body.
- *Because people who sleep little may differ in other ways, so observation alone shows a link, not proof of cause.
- Because heart disease only happens to long sleepers.
>> Most large sleep studies observe people, so other differences between short and long sleepers can partly explain what is seen.

## 3
**Counting sleep by hand.** Researchers describe a night with a few simple numbers. Suppose a person is in bed from 23:00 to 07:00, so **time in bed** is 8 hours. A diary or recording shows that they took 20 minutes to fall asleep and were awake for 76 minutes in total during the night. Then:

- Time awake in bed = 20 + 76 = 96 minutes = 1.6 hours.
- **Total sleep time** = 8 - 1.6 = 6.4 hours (6 hours 24 minutes).
- **Sleep efficiency** = total sleep time divided by time in bed = 6.4 / 8 = 0.80, or 80 per cent.

**Sleep debt, in numbers.** A person who needs about 8 hours but gets 6.5 on five weekdays falls short by $5 \times 1.5 = 7.5$ hours. Sleeping 9.5 hours on both weekend nights repays 3 hours, leaving about 4.5 unpaid. Experiments with restricted sleep show that performance suffers over repeated short nights and that people rate themselves as less impaired than their tests show. Whether debt can be repaid exactly is debated.

?? A person is in bed for 8 hours and sleeps for 6 hours 24 minutes. What is their sleep efficiency?
- 64 per cent.
- 75 per cent.
- *80 per cent.
- 96 per cent.
>> 6.4 hours asleep divided by 8 hours in bed is 0.8, or 80 per cent.

## 4
**How sleep is measured.** The reference method is **polysomnography**, done in a sleep laboratory: electrodes record brain waves (EEG), eye movements and muscle tone, together with breathing, heart rhythm and blood oxygen. Trained scorers divide the night into 30-second epochs and label each as wake or a sleep stage. Two human scorers agree with each other well, but not perfectly, which sets a ceiling on how well any machine can be said to match "the truth".

Validation studies often find that wearables are reasonably good at telling sleep from wake and weaker at telling the stages of sleep apart, and they tend to overestimate sleep in people who lie awake still.

**Why short sleep might harm health.** Several routes probably act together. In experiments, restriction changes appetite hormones and glucose handling, raises stress-hormone activity and blood pressure, and affects immune response. Work in mice (Xie and colleagues, 2013, Science) suggested faster waste clearance during sleep; how far this holds in humans is still being tested. The International Agency for Research on Cancer classed night shift work as probably carcinogenic in 2007, on limited human evidence.

**Where AI meets it.** Machine learning is used to label sleep stages from wearable signals, with the algorithm trained against polysomnography labels. This is a classification task like those in [[logistic]] models, and it has the usual risk that a model trained on one group of sleepers (say young, healthy volunteers in a laboratory) does worse on others, the pattern described in [[hospital-data-shift]]. The analogy is close here: the same device and algorithm may behave differently in older people, in people with sleep disorders and on different skin tones for optical heart sensors.

?? A fitness band reports that you spent 1 hour 40 minutes in deep sleep. What is the most accurate reading of that figure?
- It is exact, because the band measures brain waves.
- *It is an estimate inferred from movement and heart rate, and agreement with laboratory staging is usually weaker for stages than for sleep versus wake.
- It is meaningless, because wearables cannot detect sleep at all.
- It is the same as a laboratory result in every case.
>> Consumer devices infer stages indirectly, so their stage-by-stage accuracy is less certain than their sleep-wake detection.

## 5
**What is still open.**

- **Why we sleep at all.** Several accounts compete, for memory, waste clearance, energy and hormone regulation, and none explains everything.
- **How much is enough.** Need seems partly inherited, but most self-described short sleepers are probably under-rested.
- **Cause or marker.** Meta-analyses (for example Cappuccio and colleagues, 2010) link both short and long reported sleep with higher death rates. Short sleep is more plausibly causal than long, but self-report is imprecise and long trials of extended sleep are rare.
- **Policy.** Later school start times show signs of benefit in some reports, but designs differ and results vary.

?? Why is it hard to be sure that sleeping longer would lower disease risk?
- Because longer sleep has been proved harmful.
- Because there are no studies on sleep.
- *Because most evidence is observational, self-reported sleep is imprecise, and long trials of extended sleep are rare.
- Because sleep cannot be measured at all.
>> Observation, self-report and few long trials mean the causal question is still open.

@@ life-course-health
say: Health at each age is shaped by earlier years, so what happens in pregnancy, childhood and working life can change the risk of illness decades later.
mixup: A life-course view does not say that early life fixes your fate. Early conditions shift risk, and later life can raise or lower it again. It is also an association found in groups, not a prediction for any one person.
real: The Dutch Hunger Winter of 1944 to 1945, during the German occupation, left western parts of the Netherlands with severe food shortages for several months. Because the dates were clear and hospital birth records were kept, researchers could later follow the babies born to women who were pregnant then. Studies of those people have linked exposure at particular stages of pregnancy to differences in birth size and, in adult life, to higher rates of some conditions such as obesity, glucose problems and heart disease. The timing of exposure in pregnancy mattered.

## 1
Think of a tree. A storm in its first years can leave a bend in the trunk. Decades later the tree is tall, the storm is long forgotten, and the bend is still part of its shape. A dry summer at fifteen years old has a different effect from a dry summer at fifty. The same event meets a different tree at a different time.

People are not trees, but something similar happens. A baby grows quickly, and the body is setting its settings: how the lungs form, how the heart and blood vessels develop, how the brain wires up. What is going on at that time, such as nutrition, infections, stress, smoke or safe care, can leave a mark that shows up much later. And later habits and jobs then add or take away from it.

The **life-course view of health** says that to understand why someone is ill at seventy, you need to look at the whole path, from before birth to now, not only at the last few years.

?? Why might a health problem at sixty be linked to events decades before?
- Because the body forgets everything after childhood.
- *Because early conditions can change how the body develops, and later exposures add to them.
- Because illness is always inherited.
- Because old age has no link with earlier life.
>> Early life can shape development and set a starting point, and later experiences keep adding to it.

## 2
**Definition.** Life-course health is the study of how exposures and experiences across a whole life, starting before birth, combine to shape health and disease at later ages. It sits within [[public-health]] and links biology with social circumstances.

**Main ideas.**

- **Critical or sensitive periods.** Some stages, such as early pregnancy or infancy, are times when the body is especially open to certain influences. Language and sight development in childhood are familiar examples; the lungs and the developing brain are others, covered in [[neural-development]].
- **Accumulation.** Harms and benefits can add up over time, like smoking pack-years, years of deprivation or years of heavy manual work.
- **Pathways.** One event can set off a chain: poor schooling leads to lower-paid and more risky work, which leads to poorer housing and more stress, which leads to illness.
- **Ageing.** The later body, described in [[ageing]], carries the sum of all this; that is why people of the same age can differ so much in health.

**Where you meet it.** Child growth charts that track height and weight, antenatal care that checks pregnant women, vaccination schedules, screening that starts at set ages, and support for older people all follow from the idea that health builds through life.

**How to think about it.** An expert asks three questions of any later illness: when was the person exposed, how much, and what happened in between? The last question is the hard one, because many other things change over decades. This is why [[confounders]] matter so much here. A link between birth weight and heart disease at sixty could partly reflect family wealth, diet and smoking.

?? Which statement fits the life-course view?
- Only recent behaviour matters for health.
- Early life decides health completely.
- *Early life, later life and the links between them all contribute to health at older ages.
- Only genes matter.
>> The view combines early influences, accumulating exposures and the paths between them.

## 3
**Three ways early life might act, with numbers.** Researchers set out simple models and compare them with data. Take an invented illustration: a health problem has a baseline risk of 10 per cent by age 70. Suppose two exposures each raise risk by a factor (a risk ratio): poor early-life conditions by 1.5, and heavy smoking in adult life by 2.0.

1. **Critical period model.** Only early life matters. People with poor early conditions have risk $0.10 \times 1.5 = 0.15$, or 15 per cent, whatever they do later.
2. **Accumulation model.** Exposures add their effect. If the two act independently and multiply, a person with both has $0.10 \times 1.5 \times 2.0 = 0.30$, or 30 per cent. A person with only smoking has 20 per cent. A person with only poor early life has 15 per cent. Here later smoking raises risk for everyone, and the early disadvantage carries on adding.
3. **Pathway model.** Poor early life raises the chance of smoking in adult life, so part of the extra risk reaches the person through smoking. If poor early life made smoking more likely, a study that adjusts for smoking would see the early-life effect shrink, though it would not mean early life was unimportant, since it led to the smoking.

?? In the invented illustration, what is the risk for a person with both poor early conditions (ratio 1.5) and heavy smoking (ratio 2.0) from a 10 per cent baseline, if the effects multiply?
- 15 per cent.
- 20 per cent.
- *30 per cent.
- 35 per cent.
>> 0.10 times 1.5 times 2.0 equals 0.30.

## 4
**Foundations of the field.** In the 1980s David Barker and colleagues noticed that areas of England and Wales with high infant mortality early in the twentieth century later had high death rates from heart disease, and proposed that poor early nutrition programmed later risk (Barker and Osmond, 1986). Records from Hertfordshire linked low birth weight to later heart disease and type 2 diabetes. This became the "fetal origins" idea, later the **developmental origins of health and disease**. How much is true programming and how much is explained by later life remains debated.

**Selection and survival.** People who survive to old age are not a random sample. If harmful early exposure kills the most vulnerable early, those who remain can look healthier than expected, which biases results. Cohorts that measure people early, rather than asking older survivors, reduce this.

**Where AI meets it.** Models that learn from long records, such as sequence models over health records, could capture how early events combine over time, but they find patterns of association, not mechanisms. They are subject to the same [[confounders]] as classical analyses, and their predictions can drift when applied to people born in different decades, since both exposures and care have changed ([[drift]]).

?? Why can survivors in old age make early-life harm look smaller than it was?
- Because old people always forget their childhood.
- *Because those most affected by the harm may have died earlier, leaving a healthier remainder.
- Because age is a type of confounding.
- Because early life never affects survival.
>> Selective survival removes the most affected people from the older group and can hide the true size of an effect.

## 5
**Open questions.**

- **How much is programming?** How much of the early-life link is lasting biological change, how much continued disadvantage, and how much shared family traits, is disputed.
- **Reversibility.** Later improvements seem to help, but by how much is uncertain.
- **Across generations.** Human findings on effects in the children and grandchildren of the exposed are mixed.
- **From finding to policy.** How much weight to give early years against later stages is a political as well as a scientific question.

**Landmark works.** Barker and Osmond (1986) opened the developmental origins field. Studies of those born around the Dutch Hunger Winter, such as the work of Roseboom and colleagues, showed how timing in pregnancy matters. Kuh and Ben-Shlomo's book on life-course epidemiology (first published 1997) set out the models and designs now taught to students.

?? What makes it difficult to prove that childhood conditions cause illness 60 years later?
- Nobody has ever studied childhood.
- Childhood conditions have no biological effect.
- *Many other things change over six decades, so linking early exposure to later disease is open to confounding and long follow-up is costly.
- Illness at sixty is always random.
>> Long gaps allow many other factors to intervene, and cohorts that follow people for decades are expensive and lose participants.

@@ global-health
say: Where a person is born changes their chances of dying young, with infections, childbirth and poor nutrition weighing more in poorer countries and long-term disease growing everywhere.
mixup: Global health is not only about poor countries or about sending help from rich ones. It covers health problems that cross borders and the differences between countries, and long-term diseases such as heart disease and diabetes are rising in poorer countries too.
real: Smallpox is the one human disease so far to have been deliberately eradicated. A WHO-led campaign, with intensified work from 1967, used vaccination and a strategy of tracing and vaccinating around each case rather than vaccinating everyone. The last known natural case occurred in Somalia in 1977, and the World Health Assembly declared the disease eradicated in May 1980.

## 1
Picture two children born on the same day, one in a town with clean tap water, a clinic down the road and a midwife at the birth, and one in a village far from a road, with water from a shared stream and the nearest clinic a day's walk away. Nothing about the babies differs. But their chances of seeing a fifth birthday are not the same.

That gap is the starting point of **global health**: the study and practice of improving health and reducing differences in health between countries and between groups within them, including problems that spread across borders, like infections.

Over the last century, many gaps have narrowed. More children survive, and vaccination has removed or sharply cut some diseases. But gaps remain large, and a new pattern is emerging: heart disease, cancer and diabetes are growing in countries that still struggle with infections.

?? What does global health study?
- Only diseases in poor countries.
- Only how to send doctors abroad.
- *Health and its differences between countries, including problems that cross borders.
- Only how epidemics begin.
>> It covers differences in health between countries and shared problems that cross borders.

## 2
**Definition.** Global health looks at health across the whole world, with attention to fairness. It builds on [[public-health]], applied across countries with very different incomes, climates, histories and health systems.

**Why people die of different things.** The starting evidence is [[life-expectancy]] and causes of death by country. In countries with low incomes, a larger share of deaths comes from:

- infections such as pneumonia, diarrhoea, malaria, HIV and tuberculosis,
- complications of pregnancy and birth,
- undernutrition in young children, which also makes infections more deadly.

In high-income countries, most deaths are from heart disease, stroke, cancer, dementia and other long-term diseases, which mainly strike in later life. The shift from the first pattern to the second as countries develop is called the **epidemiological transition**, a term introduced by Abdel Omran in 1971. Many middle-income countries now face both at once.

**Where you meet it.** News of vaccination campaigns, mosquito nets for malaria, clean water and sanitation projects, and pandemic response. Many of these are co-ordinated by the World Health Organization (WHO), set up in 1948 as a United Nations agency, along with national governments, charities and bodies such as Gavi, the Vaccine Alliance, founded in 2000.

**How to think about it.** An expert separates three questions: how big a problem is (burden), what works to reduce it (interventions), and who gets it (access and fairness). The links with money and power are the subject of [[inequality]] and of [[health-inequalities]], and the question of what to fund first uses ideas like [[cost-benefit]].

?? What is the epidemiological transition?
- A move of doctors from rural to urban areas.
- A rise in infections as countries grow richer.
- *A shift over time from deaths mostly from infections and childbirth towards deaths mostly from long-term diseases.
- A change in the name of a disease.
>> As living conditions and care improve, early deaths fall and long-term disease accounts for more of those that remain.

## 3
**Measuring burden by hand.** To compare causes fairly, researchers count not just deaths but years of healthy life lost. The **disability-adjusted life year (DALY)** is one such measure:

$$\text{DALY} = \text{YLL} + \text{YLD}$$

where YLL is years of life lost to early death and YLD is years lived with disability (weighted by how severe the condition is).

Take an invented illustration with a reference table in which a person who has reached age 2 would, on average, live a further 84 years, and one who reaches 80 would live a further 10 years.

- A child dies of diarrhoea at age 2: YLL = 84.
- An older adult dies of a stroke at age 80: YLL = 10.

So eight to nine deaths of 80-year-olds equal one death of a 2-year-old in YLL terms ($84 / 10 = 8.4$). That is why a measure based on years rather than deaths gives more weight to causes that kill the young. Whether this weighting is fair is itself disputed, because it values life years by age, and some argue that every death should count equally.

?? In the invented example, how many YLL does one death at age 2 represent compared with one at age 80?
- 84 compared with 84.
- 10 compared with 84.
- *84 compared with 10.
- 2 compared with 80.
>> The remaining expected years are 84 for the child and 10 for the older adult, so the child's death costs far more years.

## 4
**Data sources.** Global estimates come from the Global Burden of Disease project, run since the 1990s and now by the Institute for Health Metrics and Evaluation (IHME) in Seattle, from WHO estimates, from the UN, and from household surveys such as the Demographic and Health Surveys. In many countries not all deaths are recorded with a medical cause, so estimates rely on statistical models that combine incomplete data and on "verbal autopsy", where relatives are asked about the final illness. Different groups produce different estimates, and the choice of modelling method is itself debated.

**Debates.**

- **Vertical or horizontal.** Single-disease programmes can be fast and measurable but may draw staff from general care; building primary care (endorsed at Alma-Ata in 1978) is slower but wider. Experts disagree on the balance.
- **Aid.** Whether international aid improves health on net is contested among economists.
- **Access to new products.** In the COVID-19 pandemic the COVAX scheme aimed to share vaccines, but supplies reached poorer countries later; people disagree about why.

**Where AI meets it.** Machine-learning tools, for example for reading chest X-rays or screening eyes, are being tried in places with few specialists. Their use depends on the same checks as in [[hospital-data-shift]]: a model built in one country may not perform the same in a clinic with different equipment and patients. Estimating burden from incomplete data also uses statistical modelling, close in spirit to [[calibration]] problems, where the question is whether stated chances match what is observed.

?? Why might a tool built in one country work worse in a clinic in another?
- Because machines are affected by language.
- Because all patients are alike.
- *Because patients, equipment and local conditions can differ from those the tool was built on.
- Because the tool no longer exists.
>> Differences in who is seen and how data is collected can lower performance outside the setting where a tool was built.

## 5
**Open problems.**

- **Pandemic preparedness.** Detecting threats early, sharing data and samples, and paying for readiness in quiet times. Fairness in sharing products is contested.
- **Funding.** Many programmes rely on few donors, and lasting domestic funding is debated.
- **Long-term disease.** Heart disease, diabetes and cancer are rising where long-term care is weak, and lessons from infection programmes do not transfer simply.
- **Who decides.** Critics argue global health has been shaped by wealthy funders and call for more local leadership; others stress the value of coordinated finance and expertise.

**Landmark works.** Omran (1971) described the epidemiological transition. The Global Burden of Disease studies, with large first results published by Murray and Lopez in the 1990s, set a common way to compare causes through DALYs. The smallpox eradication programme (declared in 1980) remains the main example of what a coordinated campaign can achieve, though many consider it a special case, given the disease's features, such as visible symptoms and no animal reservoir.

**Where AI meets it.** Forecasting outbreaks, mapping risk from satellite data and supporting triage are active areas. The main caution is that data quality is lowest where need is greatest, so tools can look accurate in tests but do less well in practice, and the groups missing from the data are the ones most likely to be missed again ([[data-bias]]).

?? Why is smallpox often described as a special case when people ask whether other diseases could be eradicated the same way?
- Because it was never a serious disease.
- *Because it had features that helped, such as visible symptoms, no animal reservoir and an effective single vaccine.
- Because it was never vaccinated against.
- Because it still exists in many countries.
>> Those features made case-finding and ring vaccination workable; many other diseases lack them.

@@ health-inequalities
say: People with less money, poorer housing or less schooling tend to be ill sooner and die younger, and the causes run through living conditions as well as care.
mixup: The gap is not only about access to doctors, and it is not only a gap between the poorest and everyone else. In many countries health improves step by step with each rung of income or status, so even the middle does worse than the top.
real: The Whitehall studies, led by Michael Marmot and colleagues, began in 1967 by following thousands of male British civil servants. All had stable jobs and access to the same national health service, yet death rates rose steadily down the job grades, from senior administrators to the lowest grades. The first main report appeared in 1978. The finding was important because it showed a gradient inside a group with no extreme poverty.

## 1
Imagine a staircase with ten steps, and on each step stands a group of people. Measure how long they live. In most countries, you will find that each step down has slightly shorter lives than the step above. It is not just the bottom step that does badly.

Why? Think of what differs from one step to the next. Money for heating and fresh food. A damp flat or a dry one. Secure work or an insecure one. A park nearby or a busy road. The spare time and calm to look after yourself, and the stress of constant worry about bills. Doctors can treat illness once it appears, but most of these things act long before anyone reaches a clinic.

**Health inequalities** are these systematic differences in health between groups of people, grouped by things such as income, place, education, ethnic group or sex, that can be traced to their circumstances and often count as unfair, since they are not simply bad luck.

?? In a staircase picture of society, what often happens to health as you move down each step?
- It stays the same.
- *It tends to get a little worse at each step, not only at the bottom.
- It gets better at each step.
- It gets worse only for the poorest group.
>> Studies often find a gradient, with health improving step by step as status rises.

## 2
**Definition.** Health inequalities are differences in health that are systematic, linked to social position or place, and judged avoidable or unfair. The related word **inequity** stresses the unfairness. This is different from ordinary variation, such as the fact that some people are taller.

**What the official numbers show.** In many countries, official statistics show that people in the richest areas live several years longer than those in the poorest areas, and that the gap in years lived in good health is larger still. Such figures appear in annual reports and shape local health plans. Differences are seen between regions, between ethnic groups and between men and women.

**Why.** The causes run through:

- **Living conditions:** income, housing, work, education, food, air quality, safety.
- **Behaviours** such as smoking, which are more common in poorer groups but are themselves shaped by circumstances and marketing.
- **Care:** access, quality and timely treatment, which also differ, though they are only one part.
- **Stress** and long-term insecurity, which act on the body.

**What it is not.** It is not a claim that poor people are to blame for their illness, nor a claim that all gaps come from care. It is also different from [[inequality]] of income itself, though the two are linked, and it is a central topic of [[public-health]].

**How to think about it.** An expert separates the **gap** (how large) from the **gradient** (whether it runs across the whole population) and from the **causes** (which are tested by many types of evidence). They also ask about direction: poverty may cause illness, but serious illness also causes loss of work and income. Both are probably true, in different proportions for different conditions.

?? Which is a true statement about health inequalities?
- They are caused only by differences in access to doctors.
- *They arise from living conditions, behaviours and care together, and may run across the whole range of income.
- They are a matter of individual choice alone.
- They do not exist in rich countries.
>> Evidence points to many causes, with care only part of the picture, and gaps are found in rich countries too.

## 3
**Absolute and relative gaps, by hand.** Imagine death rates per 1,000 people per year, for adults of working age, in a richer and a poorer area.

| | Year 1 | Year 20 |
|---|---|---|
| Richer area | 10 | 8 |
| Poorer area | 20 | 17 |

Compute each way of measuring the gap.

- **Absolute gap** (difference): Year 1: $20 - 10 = 10$ per 1,000. Year 20: $17 - 8 = 9$ per 1,000. The absolute gap has **narrowed**.
- **Relative gap** (ratio): Year 1: $20 / 10 = 2.0$. Year 20: $17 / 8 = 2.125$. The relative gap has **widened**.

Both statements are true at once. Rates fell in both areas, the poorer area saved more lives in absolute terms (3 against 2 per 1,000), yet the poorer area's rate fell proportionally by less (15 per cent against 20 per cent). Reports can choose either measure, so careful readers ask which was used.

?? Rates fall from 10 to 8 in a richer area and from 20 to 17 in a poorer area. What happens to the ratio between them?
- It falls from 2.0 to 1.7.
- It stays at 2.0.
- *It rises from 2.0 to 2.125.
- It falls from 2.0 to 1.5.
>> 17 divided by 8 is 2.125, so the relative gap widened even though the absolute gap narrowed.

## 4
**Competing explanations.** Researchers distinguish several accounts:

1. **Social causation:** circumstances such as low income, bad housing and stress cause illness, supported by the Whitehall gradient and studies of income changes.
2. **Health selection:** people who are ill drift down the social scale. It exists, especially for early-onset and mental illness, but is judged not to explain most of the gradient.
3. **Social resources as causes:** Link and Phelan (1995) argued that money, knowledge and power protect health whatever the disease, so gaps persist as diseases and treatments change; better-off groups tend to take up new preventive measures first.

**Relative inequality and society-wide effects.** Wilkinson and Pickett (2009, The Spirit Level) argued that societies with larger income gaps have worse health and social outcomes across the board. Others have disputed the data choices and causal claims. It is a live area of disagreement, not a settled result.

**Policy approaches.** The Black Report in Britain (1980) described social class differences in death rates and gave policy options. The Marmot Review of 2010 (Fair Society, Healthy Lives) proposed a gradient approach, sometimes called **proportionate universalism**: services for all, scaled in intensity to need. Disagreements concern how much to target the worst-off groups and how much to act on wages, housing and education compared with health services.

**Where AI meets it.** Prediction tools used to decide who gets extra care can carry inequality forward. A study of a US care-management algorithm (Obermeyer and colleagues, 2019, Science) found that using past healthcare cost as a stand-in for need meant Black patients at the same risk score were sicker than white patients, because less had been spent on their care. This is [[data-bias]], and shows that choosing the label to predict matters as much as the model ([[fairness]]).

?? In the US care-management study of 2019, why did a cost-based risk score underestimate need for Black patients?
- Because cost data are always wrong.
- *Because less had been spent on their care at the same level of illness, so cost was a biased stand-in for need.
- Because the model used race directly.
- Because Black patients were healthier.
>> Cost reflects access and treatment as well as illness, so using it as a stand-in for need carried inequality into the score.

## 5
**Open questions.**

- **Which levers work best?** Evidence that raising incomes, improving housing or early education reduces health gaps is mixed, partly because effects take years.
- **Gradient or floor.** Whether to concentrate on the worst-off or flatten the whole gradient is argued.
- **Why gaps persist.** In some countries the gap in life expectancy has grown since about 2010; explanations offered include slowing progress on heart disease, public spending changes and drug and alcohol deaths, and their weights are disputed.
- **Measurement.** Counting small or hard-to-reach groups well is unfinished work.

**Landmark works.** Marmot and colleagues (1978) reported the first Whitehall findings. The Black Report (1980) set the agenda in the UK. The WHO Commission on Social Determinants of Health (2008) set out a global framework. Case and Deaton (2015) described rising death rates among middle-aged white non-Hispanic Americans, with deaths from drugs, alcohol and suicide prominent, and the causes remain discussed.

?? What does the idea of "proportionate universalism" propose?
- Services only for the poorest group.
- *Services for everyone, with effort scaled to the level of need.
- Equal spending on everyone regardless of need.
- No role for public services.
>> It combines universal provision with greater intensity where disadvantage is greater.

@@ health-systems
say: A health system is the set of people, buildings, rules and money that delivers care, and countries differ in who pays, who provides and who decides what is covered.
mixup: There is no single "public" or "private" system. Most countries blend them, and funding (who pays) is a separate question from provision (who owns the hospital and employs the doctor). A tax-funded system can use private providers, and an insurance-funded one can have public hospitals.
real: The National Health Service of the United Kingdom began on 5 July 1948. It followed the 1942 Beveridge Report and the wartime planning that came with it, and it set out to provide care to everyone, paid from general taxation, free at the point of use. Germany is often named as the origin of the other main historical model: Otto von Bismarck's government passed a law in 1883 creating compulsory sickness insurance for industrial workers, funded by contributions from workers and employers.

## 1
Suppose a town has to arrange care for everyone who lives there. Someone has to pay for doctors, nurses, buildings and medicines. Someone has to run the clinics. Someone has to decide which treatments are included and what happens when money runs short.

There are several ways to answer. The town could collect a tax and run the clinics itself. It could require everyone to join an insurance fund that pays whichever clinic a patient picks. It could leave people to pay at the door and help only those who cannot. Or it could do a mix of these.

A **health system** is all the people, places, rules and money that together deliver care and try to keep a population well. Countries have settled on different answers because of their history, their politics and their ideas about who should carry the cost of illness.

?? Which three questions mainly distinguish one health system from another?
- Which language doctors speak, how big hospitals are, and who builds them.
- *Who pays, who provides care, and who decides what is covered.
- How old doctors are, how long visits last, and what colour uniforms are.
- Which diseases exist, what the weather is, and how big the country is.
>> Funding, provision and rules on coverage are the main design choices.

## 2
**Definition.** A health system includes everything whose main purpose is to promote, restore or maintain health: hospitals, clinics, community and public health services, staff, medicines and devices, information, and the money and rules that connect them. The WHO describes six building blocks (2007): service delivery, health workforce, information, medicines and technologies, financing and leadership or governance.

**Three questions.**

1. **Who pays (financing)?** General taxes; compulsory social insurance contributions; private insurance; or direct payment by patients, called out-of-pocket payment.
2. **Who provides?** Public hospitals and staff; private non-profit bodies; private for-profit firms; or a mix.
3. **Who decides what is covered and at what price?** Government, insurers, professional bodies or a special agency that assesses value for money ([[cost-benefit]]).

**Main models, simplified.**

- **Tax-funded** (the Beveridge type): the UK, Spain, Sweden and others, often with public providers.
- **Social insurance** (the Bismarck type): Germany, France, Japan, with compulsory contributions to insurance funds.
- **National health insurance**: one public insurer paying mostly private providers, as in Canada and Taiwan.
- **Mixed with a large private share**: the United States combines employer-based private insurance, Medicare and Medicaid (both 1965) and some uninsured people.
- **High out-of-pocket payment**: common in many lower-income countries.

These are labels for patterns, and real countries mix them. Comparing them involves facts: spending, coverage, waiting, outcomes. Which design is "best" depends on the goals one weights most, and that is contested.

**Where you meet it.** Registering with a GP, being referred to a specialist, paying a premium or a co-payment, or choosing an insurer.

**How to think about it.** An expert treats a system as the answer to a few trade-offs: access, cost, quality and choice. Everything is paid for ultimately by the same population, through taxes, premiums or direct payment, so the real difference is how the burden is shared between healthy and sick, and rich and poor. The system delivers [[public-health]] functions as well as treating individuals.

?? What is the main difference between funding and provision?
- They are the same thing.
- *Funding is about who pays; provision is about who runs and staffs the services.
- Funding is about drugs; provision is about buildings.
- Provision applies only to private systems.
>> A tax-funded system can use private providers, and an insurance system can use public ones.

## 3
**Why pool the risk, by hand.** Take 1,000 people. Each has a 1 per cent chance in a year of needing a treatment costing 20,000.

- Expected number needing treatment: $1000 \times 0.01 = 10$.
- Total cost: $10 \times 20{,}000 = 200{,}000$.
- Expected cost per person: $200{,}000 / 1000 = 200$.

Without insurance, 990 people pay nothing and 10 face a bill of 20,000, which for most would be ruinous. With pooling, everyone pays about 200 (plus running costs) and the bill is shared. This is the basic purpose of insurance, whether run by a state or by a company.

**The problem of selection.** Suppose the 1,000 are really two groups. 500 are lower risk, with a 0.5 per cent chance of needing treatment; 500 are higher risk, with 1.5 per cent.

- Lower-risk expected cost: $0.005 \times 20{,}000 = 100$.
- Higher-risk expected cost: $0.015 \times 20{,}000 = 300$.
- Average: $(100 + 300)/2 = 200$.

If joining is voluntary and everyone is charged the average 200, lower-risk people pay twice their expected cost and some may decline. If all the lower-risk group leave, the pool is only higher-risk and cost per person is 300, so the premium must rise, and more people may drop out. This is **adverse selection**. Systems answer in different ways: compulsory membership, tax funding, risk-adjusted payments between funds, or subsidies.

?? In the pooling example, why might lower-risk people leave a voluntary scheme that charges everyone 200?
- Because they dislike insurance.
- *Because their expected cost is only 100, so the price is above what they expect to use.
- Because insurers refuse them.
- Because 200 is the cost of treatment.
>> Their expected cost is half the premium, so some may leave, which raises the premium for those who stay.

## 4
**Paying providers.** Fee for service pays per item and can encourage more services. Capitation pays a fixed sum per registered person, which controls cost but risks too little care. Salary is predictable. Case-based payment pays a fixed sum per type of hospital case. Most systems combine several, and none is free of side effects.

**Facts about spending.** Countries in the OECD typically spend roughly nine to twelve per cent of national income on health, with the United States well above, at roughly a sixth. Higher spending does not map simply onto outcomes, since age, income, prices and illness types differ.

**Debates, as positions.**

- **Single payer or plural payers.** Supporters of a single public payer cite lower administrative costs and universal coverage; supporters of several insurers cite competition and choice. Evidence is argued from different countries.
- **Markets.** Health care differs from ordinary markets because patients are poorly placed to compare and need is unpredictable (Kenneth Arrow, 1963).
- **Rationing.** Every system limits care by price, waiting, coverage rules or supply; which is fairer is contested.

**Where AI meets it.** Systems use prediction for hospital demand, for identifying patients at risk of readmission, and for payment adjustment. Scores built on one population are applied to another, so the question of [[hospital-data-shift]] affects planning tools too. Costs and benefits of automated tools themselves are subject to the same evaluation as any other new technology in the system.

?? Which payment method pays a fixed sum per registered patient, regardless of how often they attend?
- Fee for service.
- *Capitation.
- Salary.
- Pay for performance.
>> Capitation fixes the payment per person, shifting the risk of extra demand to the provider.

## 5
**Open problems.**

- **Ageing and long-term conditions.** More people live with several conditions, needing care joined up across hospital, home and social care, while many systems are built around single episodes.
- **Workforce.** Shortages and international recruitment, which can draw staff from poorer countries, touch almost every system.
- **New treatments.** Costly drugs and gene therapies strain budgets; pricing that rewards innovation yet stays affordable is argued.
- **Learning from comparison.** Moving a feature from one country to another often does not give the same effect.

**Landmark works.** Arrow (1963) analysed why health care differs from ordinary markets. The Beveridge Report (1942) set out principles of the British model. The WHO World Health Report 2000 ranked countries' systems and was criticised on method, which shows how contested comparisons are.

**Where AI meets it.** Digital tools promise to ease workforce pressure, for example by drafting notes or sorting referrals. Evidence on their net benefit is early, and who carries responsibility when automated tools err is unresolved, a matter close to [[patient-safety]] and to [[regulation]].

?? Why is it hard to copy a feature of one country's health system into another's?
- Because health systems are all identical.
- *Because effects depend on local history, funding, workforce and culture.
- Because laws prohibit it.
- Because it never works anywhere.
>> The same policy can have different effects in different settings, so comparisons must be read with care.

@@ patient-safety
say: Many harms in healthcare come from ordinary human mistakes in a hard system, so safety work looks for faults in the system and learns from errors rather than blaming one person.
mixup: Patient safety is not about finding the careless person and punishing them. Skilled, careful people make errors, mainly in tired, interrupted or badly designed settings, so blame alone tends to hide the faults that will catch out the next person.
real: In 1999 the Institute of Medicine in the United States published To Err Is Human. Drawing on earlier studies of hospital records in New York, Colorado and Utah, it estimated that medical errors caused tens of thousands of deaths a year in US hospitals, and argued that most came from faulty systems rather than from bad individuals. The exact figure has been argued about since, but the report made patient safety a topic of national policy.

## 1
Think of a busy kitchen at dinner time. Orders are shouted, pans are hot, someone interrupts, and two sauces sit in similar bottles. A chef who has cooked for twenty years still grabs the wrong bottle one night. Do you blame the chef, or do you put different labels on the bottles?

Hospitals are like that kitchen, only the bottles are drugs, the orders are patients, and a wrong grab can hurt someone. Staff work long hours, are interrupted all the time and handle many patients with different needs. In that setting, ordinary slips are certain to happen sometimes, however skilled people are.

**Patient safety** is the effort to prevent harm to patients from the care itself. Its main message is that the best defence is a system that makes errors hard to make and easy to catch, and a workplace where people feel able to report mistakes and near misses so others can learn.

?? What is the main approach of modern patient safety work?
- Find and punish the person who made the mistake.
- *Look for weaknesses in the system and learn from errors and near misses.
- Assume that errors can be removed by trying harder.
- Hide errors to protect the hospital.
>> Because skilled people still err, the aim is a system that prevents and catches errors, and that learns from reports.

## 2
**Definition.** Patient safety is the prevention of avoidable harm to patients during care. An **error** is a failure of a planned action or use of a wrong plan. An **adverse event** is harm caused by care rather than by the illness. A **near miss** is an error caught before it reached the patient. Not every adverse event comes from an error, and not every error causes harm.

**Types of error.** James Reason's work on human error (1990) separated:

- **Slips:** the right plan, wrong action (picking up the wrong vial).
- **Lapses:** forgetting a step.
- **Mistakes:** a wrong plan, from a wrong reading of the situation.
- **Violations:** deliberate departures from a rule, often because the rule seems impractical.

These link to the common errors of judgement described in [[heuristics-biases]]: anchoring on a first diagnosis, or seeing what is expected.

**The Swiss cheese picture.** Reason also pictured a system as slices of cheese, each slice a defence, such as a checking nurse, a pharmacist, a barcode scanner or an alert. Each has holes. Harm reaches a patient only when holes in several slices line up. More and better slices, and fewer holes, make that rarer.

**Where you meet it.** Wristbands that identify patients, barcode checks on drugs, surgical checklists, handover routines, reports of incidents, and "never events", serious errors that should never happen, such as operating on the wrong site.

**What it is not.** It does not mean nobody is accountable. A **just culture** separates honest error from reckless behaviour, treating the first as a chance to learn and the second as a matter for action.

**How to think about it.** The expert question is not "who did it?" but "why did it make sense to them at the time, and what in the system allowed it?" This links to [[medical-ethics]], and to [[health-systems]], since staffing, funding and design all influence safety.

?? What is a near miss?
- An error that harmed a patient.
- *An error that was caught before it reached the patient.
- A complaint from a patient.
- A planned test.
>> Near misses show system weaknesses without harm, so they are a valuable source of learning.

## 3
**Swiss cheese, with numbers.** Suppose a prescribing error occurs, and four independent checks stand between it and the patient: the prescriber's own check, the pharmacist, the nurse and a barcode scan. Say each one stops 90 per cent of errors.

- Chance one check misses an error: 0.1.
- Chance all four miss it, if independent: $0.1 \times 0.1 \times 0.1 \times 0.1 = 0.0001$, or 1 in 10,000.
- If 1,000 errors enter the process in a month, about $1000 \times 0.0001 = 0.1$ reach a patient, roughly one every ten months.

Now suppose that the checks are **not** independent. One tired nurse does both the prescribing check and the administration check, and a similar-looking drug name fools everyone in the same way. If a shared cause makes the layers fail together, say the chance that all four miss rises to 0.02 (2 in 100), then 1,000 errors yield $1000 \times 0.02 = 20$ errors reaching patients. The same four layers, 200 times worse. The lesson: layers help only when they fail for different reasons.

**Checklists, with numbers.** A 2009 study by Haynes and colleagues in eight hospitals in different countries introduced the WHO Surgical Safety Checklist. It reported that major complications after surgery fell from 11.0 per cent to 7.0 per cent, and deaths from 1.5 per cent to 0.8 per cent. In absolute terms: $11.0 - 7.0 = 4.0$ percentage points fewer major complications, a relative fall of $4.0/11.0 = 36$ per cent. The study compared before and after periods without a separate control group, so it cannot show that the checklist alone caused all of the change; the findings were promising and have been followed by studies with mixed results.

?? Four independent checks each stop 90 per cent of errors. What is the chance an error passes all four?
- 0.4.
- 0.01.
- 0.001.
- *0.0001.
>> Each check lets through 10 per cent, and 0.1 to the power of 4 is 0.0001.

## 4
**Measuring harm.** The Harvard Medical Practice Study (Brennan, Leape and colleagues, 1991), using New York hospital records from 1984, found adverse events in about 3.7 per cent of stays. Record-review tools report higher rates because they look harder. Estimates of deaths vary widely with method, and a 2016 BMJ paper by Makary and Daniel ranking error as a leading cause of death was criticised for extrapolating from small studies. Measurement itself is contested.

**Hindsight bias.** Once the outcome is known, the chain of events looks obvious and avoidable, which makes it easy to blame individuals. Good analysis tries to reconstruct what was visible at the time.

**Where AI meets it.** Digital records and decision tools reduce some errors but add new failure modes: wrong-patient selection from a list, copied-forward notes, and **alert fatigue**, where so many warnings fire that clinicians override most of them, including useful ones. AI tools add **automation bias**, trusting the output over one's own judgement ([[heuristics-biases]]), and the silent failures of [[hospital-data-shift]]. In each case the Swiss cheese view applies: a new layer may add a hole as well as a defence. The analogy with aviation, where safety science partly began, is loose, since patients are more varied than aircraft.

?? Why is hindsight bias a problem when reviewing an adverse event?
- It makes events look more confusing than they were.
- *Knowing the outcome makes the chain of events look obvious and avoidable, which encourages blaming individuals.
- It removes the need for investigation.
- It only affects patients.
>> People judge decisions differently once they know how things ended, which can hide the real system causes.

## 5
**Open problems.**

- **Measuring safety.** No single agreed measure exists, and counting reports can reward the least open places.
- **Culture.** Open reporting depends on trust and is hard to sustain under legal pressure and staffing shortages; combining learning with accountability is argued.
- **Diagnostic error.** Missed or delayed diagnosis is a major source of harm and harder to measure; the 2015 National Academies of Sciences, Engineering, and Medicine report Improving Diagnosis in Health Care drew attention to it.
- **Evidence for interventions.** Many have been adopted on weak or mixed evidence. The Michigan central-line infection programme led by Peter Pronovost (reported 2006) showed large reductions; repeating such results elsewhere has had varying success.

**Landmark works.** Reason (1990), Human Error, and later work set out the vocabulary. Kohn, Corrigan and Donaldson (1999), To Err Is Human, brought the subject to policy. Haynes and colleagues (2009) tested the surgical checklist at scale.

?? Which of these shows why a new alert in a record system might not make care safer?
- Alerts always prevent errors.
- *If too many alerts fire, clinicians may override them, including useful ones.
- Alerts are never read.
- Alerts are illegal.
>> Alert fatigue means extra warnings can lower attention to each, so the layer may add a hole as well as a defence.

@@ medical-devices
say: Medical devices range from thermometers and pacemakers to scanners and software, and the riskier a device is, the more evidence and checking a regulator asks for before it is used.
mixup: A medical device is not only a machine with metal and wires. Software can be a device, and an approval does not mean a device is risk-free. It means the regulator judged the benefits to outweigh the risks, on the evidence provided, for a stated use.
real: The Therac-25 was a radiation therapy machine used in the 1980s. Between 1985 and 1987 it gave massive overdoses to patients in at least six known accidents, some fatal. Investigations, including a well-known study by Nancy Leveson and Clark Turner (1993), pointed to software faults, including a timing error, made worse by the removal of older hardware safety interlocks and by weak reporting and response. The case is a standard lesson in safety engineering for medical software.

## 1
Picture three things in a hospital: a plastic thermometer, a heart pacemaker and a scanner. If the thermometer is a degree out, you will probably notice and take another reading. If the pacemaker fails, a person can be in danger within minutes. If the scanner's software hides a tumour, a patient may be told that nothing is wrong.

Because the harm from failure differs so much, we do not treat them the same way. The thermometer faces a light check. The pacemaker is tested on bench and in people, and examined in great detail before sale.

A **medical device** is any instrument, machine, implant, test or software intended for a medical purpose, such as diagnosing, monitoring or treating illness, which does not work mainly by a drug's chemistry in the body. The higher the risk, the more proof a regulator demands.

?? Why do regulators ask for more evidence for a pacemaker than for a thermometer?
- Because pacemakers are more expensive.
- *Because a failure of a pacemaker can cause far greater harm.
- Because thermometers are not medical.
- Because pacemakers are newer.
>> Scrutiny scales with the harm a failure could cause.

## 2
**Definition.** A medical device is a product, including software, intended by its maker for a medical purpose such as diagnosis, prevention, monitoring, treatment or relief of disease, and which does not achieve its main effect through drug chemistry or metabolism. Examples: thermometers, plasters, wheelchairs, insulin pumps, pacemakers, hip replacements, ventilators, MRI scanners, pregnancy tests, and apps that analyse a scan.

**Risk classes.** Most regulators sort devices by risk:

- **Low risk** (a bandage, a tongue depressor): basic checks and manufacturer quality systems.
- **Medium risk** (an infusion pump, a powered wheelchair): evidence of safety and performance, often by comparison with similar devices.
- **High risk** (a heart valve, a pacemaker, a defibrillator): strict review, usually with clinical trial data.

In the United States the Food and Drug Administration (FDA) uses Classes I, II and III, set up under the Medical Device Amendments of 1976. In the European Union, devices carry a CE mark under the Medical Device Regulation (2017/745, applying from May 2021), with classes I, IIa, IIb and III. The United Kingdom has its own marking and rules after leaving the EU.

**Why it matters.** Devices are used constantly, and failure can be serious. They sit under [[regulation]] and carry the duties of [[medical-ethics]]: patients need honest information about risks. Scanners, described in [[medical-imaging]], are among the most complex devices.

**How to think about it.** An expert thinks in terms of **intended use** and **risk**. The same hardware can be a device or not depending on the claim made for it: a pedometer sold for fitness is not regulated as a device in many places, while software that claims to diagnose an irregular heartbeat is.

?? Which factor most affects how strict the review of a device is?
- The colour of the packaging.
- The size of the manufacturer.
- *The risk to patients if it fails or is used wrongly.
- Whether it is electronic.
>> Regulators scale review to risk.

## 3
**A performance goal, by hand.** Imagine a new blood test device for a condition, and a regulator that wants evidence of sensitivity (the share of people with the condition whom it detects) above 90 per cent. The maker tests 200 people known to have the condition.

*Case A:* the device detects 190 of 200. Observed sensitivity is $190/200 = 95\%$. But 200 people are only a sample, so there is uncertainty. A standard 95 per cent confidence interval (the Wilson method) is about 91.0 to 97.3 per cent. The lower end is above 90 per cent, so the goal is met.

*Case B:* it detects 180 of 200. Observed sensitivity is 90 per cent, and the interval is about 85.1 to 93.4 per cent. The point value just reaches 90, but the lower bound is below it, so the claim "above 90 per cent" is not supported.

?? Why can a result of 190 correct out of 200 still fail to support a claim of "above 90 per cent"?
- It cannot; 95 is above 90.
- *The true value is uncertain, and it matters whether the lower end of the confidence interval is above 90.
- Because 200 is too many people.
- Because only specificity matters.
>> Evidence must rule out lower true values, which depends on the interval, not just the observed percentage.

## 4
**US routes.** The FDA uses three main routes. **Premarket approval (PMA)** is for the highest-risk (Class III) devices and needs scientific evidence of safety and effectiveness, usually from clinical studies. The **510(k)** route is for devices shown to be substantially equivalent to a legally marketed earlier ("predicate") device. The **De Novo** route is for new low to moderate risk devices with no predicate. Critics of 510(k) have argued that chains of comparison to older devices can carry forward problems, and supporters note that it speeds access to improved versions. Both views are held.

**EU route.** Under the MDR, manufacturers show conformity with general safety and performance requirements, and for most classes above I a **notified body**, an independent organisation designated by a member state, assesses them before the CE mark is applied. The 2017 rules were stricter than earlier directives, partly in response to implant scandals, and they raised concern about capacity and delays.

**Software as a medical device.** The International Medical Device Regulators Forum uses the term for software meant for a medical purpose that is not part of a hardware device. Software changes often, so rules focus on a development process, testing, and cyber security, since a connected pump or monitor can be attacked. Regulators treat some software that only stores records or helps with admin as outside the device rules; where to draw the line, especially for decision support, is argued.

**Where AI meets it.** A growing number of AI-enabled devices have been authorised, most in radiology, where a trained model flags or measures findings on scans. Questions regulators ask include: what data trained and tested it, did the test include other hospitals and groups, and what happens when it meets conditions it was not tested on ([[hospital-data-shift]], [[data-bias]])? A model that **learns after release** differs from a traditional device, since its behaviour changes. One response is the **predetermined change control plan**, in which the maker describes in advance what kinds of updates will be made and how they will be tested; the FDA has issued guidance on such plans. Whether post-market monitoring is enough to catch drift ([[drift]]) is not settled. The analogy to a drug trial is loose: a model's performance depends on the local data stream in a way a pacemaker's does not.

?? Under the FDA's 510(k) route, what must a new device show?
- That it has been used in space.
- That a clinical trial in thousands of patients succeeded.
- *That it is substantially equivalent to a legally marketed earlier device.
- That it has no risks.
>> The 510(k) route rests on equivalence to a predicate device.

## 5
**Open problems.**

- **Learning devices.** How to approve a system whose behaviour may change, and which changes need new review, is still being worked out.
- **Evidence after approval.** Registries and routine data can reveal problems earlier. Metal-on-metal hip implants and some pelvic mesh products harmed many patients after wide use, and how this passed through earlier review is debated.
- **Cyber security.** Connected devices create risks that are new to the field.
- **Equity.** Sjoding and colleagues (2020, New England Journal of Medicine) reported that pulse oximeters could overestimate oxygen levels in Black patients, with consequences for care, and testing practice is being revisited.

**Landmark works.** The Medical Device Amendments of 1976 created the US framework. Leveson and Turner (1993) analysed Therac-25. Sjoding and colleagues (2020) brought device bias to wide attention.

?? What difference makes an AI model that keeps learning hard for traditional device rules?
- It is always cheaper.
- *Its behaviour can change after approval, so the tested version may not be the one in use.
- It cannot be tested.
- It never makes errors.
>> Rules built around a fixed product must adapt when a device updates itself.

@@ health-records
say: A health record collects a person's history, results and treatments in one place, which helps care but raises strict questions about who may see it and for what purpose.
mixup: Your record is not simply yours to carry or simply the clinic's to use. Law and professional duty give you rights over it, and give staff and organisations defined duties, so "who may see it" depends on the purpose, not just on who holds it.
real: In 2013 the NHS in England announced care.data, a plan to copy data from GP records into a central database for planning and research. After public and professional concern over how well people had been told and how data might be shared, the start was delayed in 2014 and the programme closed in 2016. An independent review led by the National Data Guardian, Dame Fiona Caldicott, preceded the creation of a national opt-out for uses beyond direct care. The episode is often cited as a lesson in public trust.

## 1
Imagine a filing cabinet that follows you around. Each time you see a doctor, a nurse writes in it: what was wrong, what tests were done, which medicines you were given, what you said about how you felt. When you visit a new clinic, they can read your history instead of starting again, and a pharmacist can check that a new medicine does not clash with an old one.

That is a **health record**. It helps in many ways: safer treatment, fewer repeated tests, a full picture in an emergency.

But the cabinet holds very private things. You might be happy for your own doctor to read it, and less happy for your employer, an insurer or a stranger. So there are rules about who may open it and why. The hard questions begin when others want to use records for research or planning.

?? Why are there strict rules about access to health records?
- Because records are rarely useful.
- *Because they hold very private information that could harm a person if misused.
- Because computers cannot store them.
- Because only doctors can read.
>> The content is sensitive and the harm of misuse is serious, so access is limited by purpose.

## 2
**Definition.** A health record, or medical record, is the collected information about a person's health and care: history, diagnoses, tests, scans, medicines, notes, letters and plans. Today much of it is an **electronic health record (EHR)**, held in [[databases]] by GP practices, hospitals and pharmacies, and sometimes linked across them.

**Who sees it, and why.** Four broad purposes are usually kept apart:

- **Direct care:** those treating you may see what they need to.
- **Planning and running services:** managing a hospital, paying for care.
- **Research:** studying disease and treatments.
- **Other uses:** insurers, employers, police and courts, which are limited by law and often need a specific legal basis or your consent.

The idea that doctors keep patients' confidences is among the oldest in medicine (see [[medical-ethics]]). Modern law adds detail. The US HIPAA Privacy Rule, in force from 2003, covers protected health information held by health care providers, insurers and their partners. In the EU and UK, data protection law (the GDPR from 2018) treats health data as a special category needing a particular lawful basis. These are different regimes with different rules, and they change.

**Using records beyond care.** The question is how to respect [[consent]] and [[privacy]] while allowing research that can only be done with large amounts of data. Common approaches are removing names (de-identification), allowing opt-out, ethics review, and secure environments where researchers analyse data without taking it away.

**How to think about it.** An expert separates **who holds** the data, **who is allowed** to use it for **which purpose**, and **how well it is protected**, and treats trust as part of the system: if people fear misuse, they may withhold information, which harms their care.

?? Which is the best summary of how access to health records is usually judged?
- Anyone who holds the data may use it for any purpose.
- *Access depends on purpose, legal basis and safeguards, not only on who holds the data.
- Only the patient may ever see it.
- Records are public.
>> Rules attach to purposes, such as care or research, rather than to simple possession.

## 3
**Removing names is not always enough, by hand.** Suppose a hospital wants to share data for research and removes names. Eight patients remain:

| Row | Age band | Sex | Postcode district |
|---|---|---|---|
| 1 | 40-49 | F | AB1 |
| 2 | 40-49 | F | AB1 |
| 3 | 40-49 | F | AB1 |
| 4 | 50-59 | M | AB2 |
| 5 | 50-59 | M | AB2 |
| 6 | 60-69 | F | AB2 |
| 7 | 60-69 | F | AB3 |
| 8 | 40-49 | M | AB3 |

Group rows with the same combination of these three details. The groups are: (40-49, F, AB1) with 3 rows; (50-59, M, AB2) with 2; (60-69, F, AB2) with 1; (60-69, F, AB3) with 1; (40-49, M, AB3) with 1. The smallest group has size 1, so the table has **k = 1**: a neighbour who knows that a 63-year-old woman in AB2 was in hospital can pick out row 6 and read its diagnosis.

**Generalise** the details: widen the age bands to 40-59 and 60-69, and replace districts with the single region AB. Now the groups are (40-59, F): rows 1, 2, 3 (size 3); (40-59, M): rows 4, 5, 8 (size 3); (60-69, F): rows 6, 7 (size 2). The smallest group is 2, so **k = 2**: each person hides among at least two. The price is lost detail. Real work uses much larger tables and larger k.

**A real finding.** Latanya Sweeney (2000) estimated that about 87 per cent of people in the United States were uniquely identified by 5-digit postcode (ZIP), sex and full date of birth. Her earlier demonstration in 1997 matched supposedly anonymous hospital data for state employees in Massachusetts with a public voter list, and picked out the governor's record. Removing names alone does not make a record anonymous.

?? In the table, what is k after generalisation?
- 1.
- *2.
- 3.
- 8.
>> The smallest group of identical rows has two people.

## 4
**How records are held.** Records hold structured data (diagnosis codes, lab values, prescriptions) and free text (notes, letters), plus images. Standards let systems talk: **HL7 FHIR** for exchanging data, **SNOMED CT** for clinical terms, **ICD-10** or **ICD-11** for diagnoses, **LOINC** for lab tests, and the **OMOP common data model**, used by the OHDSI research network, to make records from different places analysable the same way.

**Protecting them.** Measures include role-based access with audit logs, encryption, pseudonymisation (codes in place of identifiers, still personal data in law), de-identification such as the HIPAA "safe harbor" list of 18 identifiers, and **trusted research environments**, where researchers analyse data inside a secure system and only checked results leave. The **Five Safes** framework (Desai, Ritchie and Welpton, 2016) asks of any research use: safe projects, people, settings, data and outputs. None is complete, since re-identification by linkage remains possible.

**Data quality.** Records are made for care and billing, not research: tests are ordered for sicker patients, so a missing value can itself carry information.

**Where AI meets it.** Models trained on records predict risk, read scans and summarise notes, so the questions above shape what is possible. A model built on one hospital's records picks up its habits ([[hospital-data-shift]]), and people who agreed to take part may differ from the rest ([[data-bias]]). Large models can memorise rare details, which is why [[differential-privacy]] is studied; it gives a precise guarantee but costs accuracy, especially for small groups, and is not yet routine for health data.

?? Why does removing names from a table not guarantee anonymity?
- Names are never in records.
- *Other details, such as age, sex and postcode, can be combined or linked to outside data to identify someone.
- Anonymity is unlawful.
- Records are always public.
>> Combinations of ordinary details can single people out, as shown by Sweeney's work.

## 5
**Open problems.**

- **Linking data safely.** Combining GP, hospital, social care and genetic data raises both value and re-identification risk. Whether linked data can ever be fully anonymous is argued.
- **Public trust.** Surveys in several countries find support for research use together with concern about commercial access; positions differ on sharing with companies and on what terms.
- **Genetic data.** A genome concerns relatives as well as the individual, which stretches an individual consent model.
- **Ownership.** Whether "ownership" is a useful concept for personal data, as opposed to rights and duties, is debated.

**Landmark works.** Sweeney (2000) on identifying people from ordinary details; the Caldicott reviews in England (1997, 2016); Desai, Ritchie and Welpton (2016) on the Five Safes. Whether language models on clinical notes can be shown not to leak individual data is open ([[privacy-right]], [[consent]]).

?? Which is a main aim of a trusted research environment?
- To publish all data openly.
- *To let researchers analyse sensitive data in a secure setting and release only checked results.
- To delete records.
- To avoid all research.
>> The data stay inside a controlled system, and only vetted outputs leave.

@@ clinical-risk-scores
say: A clinical risk score combines a few easy measurements such as age, blood pressure and test results into one estimate of a person's chance of an outcome, to guide decisions.
mixup: A risk score does not say what will happen to you. A 10 per cent risk means that about 10 in 100 people like you have the outcome, and nobody knows in advance which ones. A score also works only for the kind of people and setting it was built on.
real: The Framingham Heart Study began in 1948 in Framingham, Massachusetts, following thousands of residents to see who developed heart disease. In 1961 its investigators, led by William Kannel, reported that factors such as high blood pressure, high cholesterol and abnormal heart tracings went with a higher chance of coronary heart disease, and the phrase "risk factor" came into use. Later Framingham equations turned these factors into a calculated risk, and scores in this style are still in use.

## 1
Think of an insurance quote for a car. The company does not know whether you will crash. It asks a few questions, such as your age, your postcode and your driving record, and gives a price based on how often people with those answers have claims.

A **clinical risk score** does the same for health. A doctor enters a few numbers, such as age, blood pressure, cholesterol and whether you smoke, and the score gives a chance, for example "about 8 in 100 of people like this have a heart attack or stroke in the next ten years". That chance can help decide who might be offered a medicine, a test or closer watching.

The score is a tool for groups: it tells you the rate among similar people, not the fate of one person. It is only as good as the data and the people it was built from.

?? What does a risk of 10 per cent over ten years mean?
- This person will certainly be ill.
- This person will certainly stay well.
- *About 10 in 100 people with the same measurements have the outcome in ten years.
- The test is 10 per cent accurate.
>> A risk score gives a rate among similar people, not a prediction for one person.

## 2
**Definition.** A clinical risk score, or prediction rule, combines several patient characteristics into one number estimating the chance of a defined outcome in a defined time. It turns [[prognosis]], the likely course of an illness, into something calculable.

**Examples.** Scores for ten-year heart disease risk (Framingham, QRISK in the UK, pooled cohort equations in the US); CHA2DS2-VASc for stroke risk in people with an irregular heartbeat; the Apgar score for newborns; early warning scores that combine pulse, breathing rate, temperature, blood pressure and alertness on hospital wards.

**What it is not.** It is not a diagnosis, and it is not a verdict. It does not say why someone is at risk, and a high score does not prove that treatment will help.

**How to think about it.** An expert asks three questions of any score. Does it **discriminate**: do people who get the outcome tend to have higher scores? Is it **calibrated** ([[calibration]]): when it says 10 per cent, do about 10 per cent have the outcome? And does it **help decisions**: does using it change care for the better? Many scores come from regression, such as [[logistic]] models, fitted to patient data. The tool is only as good as the question of who the original patients were.

?? Which question asks about calibration?
- Do people with the outcome score higher than those without?
- *When the score says 10 per cent, do about 10 per cent have the outcome?
- Is the score easy to calculate?
- Is the score published?
>> Calibration is agreement between stated chances and what happens.

## 3
**A score built by hand.** Suppose a study fits a logistic model for a one-year outcome and finds:

$$\log\frac{p}{1-p} = -9 + 0.07\times\text{age} + 0.02\times\text{systolic blood pressure}$$

The left side is the log of the odds. For a 50-year-old with pressure 120: $-9 + 3.5 + 2.4 = -3.1$. Odds are $e^{-3.1} = 0.045$, and probability is $p = 0.045/1.045 = 0.043$, about **4.3 per cent**.

For a 70-year-old with pressure 160: $-9 + 4.9 + 3.2 = -0.9$. Odds are $e^{-0.9} = 0.407$, so $p = 0.407/1.407 = 0.289$, about **28.9 per cent**. (The coefficients are invented for the example.)

**A points table, the CHA2DS2-VASc style.** One point each for heart failure, high blood pressure, diabetes, vascular disease, age 65 to 74 and female sex; two points each for age 75 or over and for previous stroke or mini-stroke. A 72-year-old woman with high blood pressure and diabetes scores: age 65 to 74 (1) + female (1) + hypertension (1) + diabetes (1) = **4**. The maximum is 9. Each score is then matched to an observed rate from a study.

**Checking calibration.** A hospital applies a score to 2,500 patients, groups them by predicted risk and counts outcomes:

| Predicted risk | Patients | Expected | Observed | Observed rate |
|---|---|---|---|---|
| 2% | 1,000 | 20 | 18 | 1.8% |
| 5% | 800 | 40 | 44 | 5.5% |
| 10% | 500 | 50 | 75 | 15% |
| 20% | 200 | 40 | 60 | 30% |

The score expects 150 outcomes in total and 197 occur. It is reasonable in the low groups and under-predicts in the high ones. The score may rank people well yet understate risk in this hospital, which matters if a treatment threshold is set at, say, 10 per cent.

?? In the invented model, a 50-year-old with systolic pressure 120 has log odds of -3.1. What is the approximate probability?
- 31 per cent.
- *4.3 per cent.
- 0.45 per cent.
- 45 per cent.
>> The odds are about 0.045, and 0.045 divided by 1.045 is about 0.043.

## 4
**How scores are built and judged.**

- **Data:** a cohort or trial with the outcome recorded, or routine records.
- **Model:** logistic regression for a fixed-time outcome; Cox regression when follow-up times vary and some people are lost to follow-up ("censored"); sometimes machine learning.
- **Simplify:** coefficients are rounded to integer points so a clinician can add them up.
- **Test:** performance is measured on data not used to fit the model.

**Discrimination.** The c-statistic (or [[roc-auc|ROC curves and AUC]]) is the chance that a randomly chosen person with the outcome has a higher score than a randomly chosen person without. A value of 0.5 is no better than chance, 1.0 is perfect; many published scores fall between 0.7 and 0.8.

**Calibration.** Reported as a plot of predicted against observed risk, with an intercept ("calibration-in-the-large") and a slope. A slope below 1 usually signals [[overfitting]]: the original model was too extreme. Good discrimination can coexist with poor calibration, as in the example above.

**Validation.** Internal (bootstrap or cross-validation) then external, on other places and times. The **TRIPOD** statement (Collins and colleagues, 2015) sets out how to report prediction studies.

**Known problems.** The 2013 American pooled cohort equations were reported to over-predict risk in several later groups, and scores built on mostly white or male cohorts can be less accurate for others.

**Where AI meets it.** Machine-learning models can use hundreds of variables or free text. A systematic review by Christodoulou and colleagues (2019) found that machine learning did not show a consistent performance gain over logistic regression for clinical prediction models, partly because of poor study methods. Complex models also face [[hospital-data-shift]], where a model fitted in one hospital loses accuracy in another, and are harder for clinicians to inspect. The core ideas of discrimination and calibration carry over unchanged. The analogy between a points table and a neural network is loose: a table can be checked by hand, a deep network cannot.

?? A score ranks patients well but its predicted risks are all too low. Which property is poor?
- Discrimination.
- *Calibration.
- Both are good.
- Neither can be assessed.
>> Ranking is discrimination; matching stated to observed risk is calibration.

## 5
**Open problems.**

- **Do scores change outcomes?** Showing that a score predicts is easier than showing that using it improves health. Trials of risk-guided care exist, but many scores are adopted without them.
- **Fairness.** Whether to include race or ethnicity as an input is argued. Some equations did so and were revised after criticism, for example in kidney function estimates, where a race term was removed by US recommendations in 2021. Different fairness aims can conflict ([[fairness-definitions]]).

**Landmark works.** Kannel and colleagues (1961) introduced risk factors from Framingham. Collins and colleagues (2015) published TRIPOD.

**Where AI meets it.** The open question is whether richer models and data truly improve decisions enough to justify their cost and opacity, and how to monitor them over years in each setting where they are used.

?? What does a systematic review by Christodoulou and colleagues (2019) report about machine learning for clinical prediction?
- It always beats logistic regression.
- *It showed no consistent performance benefit over logistic regression.
- It cannot be used for risk.
- It was always poorly calibrated.
>> The review found no consistent advantage, and noted weaknesses in many studies.

@@ hospital-data-shift
say: A prediction tool trained on one hospital's patients, scanners and habits can work worse in another, because the people and the way data is collected differ.
mixup: A model's published accuracy belongs to the data it was tested on, not to the model alone. A tool that scores well in the hospital where it was built has not yet been shown to score well in yours, and the drop is often found only by testing locally.
real: Wong and colleagues (JAMA Internal Medicine, 2021) tested the Epic Sepsis Model, an alert built into a widely used record system, on about 38,000 hospitalisations at Michigan Medicine. They found a discrimination (AUC) of 0.63, lower than the developer's reported figures, and at the alert threshold the tool flagged about a third of the patients with sepsis, missing about two thirds, while raising an alert for roughly 18 per cent of all hospitalised patients. The study is a widely cited case of a model checked outside its makers' data.

## 1
Imagine a student who has studied only one school's past exam papers. She learns that school's habits: which topics come up, how questions are worded, even the teacher's favourite phrases. In that school's exam she does very well. Put her into another school's exam, where the topics are weighted differently and the wording is new, and her marks fall. She did not become less clever. The world changed under her.

A medical prediction tool learns in the same way. It finds patterns in one hospital's patients, one set of scanners and machines, and one set of habits for ordering tests and writing records. Another hospital differs in all three. The patterns that held in the first place may not hold in the second, and the tool does not warn you when they do not.

This is **dataset shift between hospitals**: a model meets, at a new site, data that differ from the data it learned from.

?? Why might a model that works well in hospital A do worse in hospital B?
- Because computers get tired.
- *Because patients, equipment and recording habits can differ, so patterns learned in A may not apply in B.
- Because hospital B is always worse.
- Because the model forgets overnight.
>> The model learned from A's data; B's data can differ in ways the model was never shown.

## 2
**Definition.** Dataset shift is a difference between the data a model was trained on and the data it meets in use. Between hospitals it can come from:

- **Patients:** age mix, illness severity, local diseases, who attends (see [[data-bias]]). A referral centre sees sicker people than a local hospital.
- **Equipment:** different scanner makes, settings or software; different laboratory machines and units.
- **Habits:** when tests are ordered, which words are used in notes, which codes are entered, how quickly antibiotics are given.
- **Definitions:** what counts as the outcome, such as sepsis, and when it is recorded.
- **Time:** a model built years ago meets new treatments and procedures. This temporal form is called [[drift]]; the hospital form is a mismatch across places.

**Why it matters.** A wrong alert wastes staff time and may delay care; a missed warning may harm. Reported accuracy from the maker's site does not tell you what happens elsewhere ([[generalisation]]).

**What it is not.** It is not the same as [[overfitting]], though the two combine: an overfitted model is more fragile. Nor is it a flaw only of AI, since classic [[clinical-risk-scores]] also lose accuracy in new populations.

**How to think about it.** An expert separates **what changed** (inputs, outcome rates, or the link between them) from **what can be done** (check, recalibrate, retrain, or do not use). Before use, test locally. After use, keep monitoring.

?? Which is an example of equipment-related shift?
- Patients are older.
- *A scanner from another maker produces images with a different look.
- A new drug is introduced.
- The outcome is defined differently.
>> Differences in machines change the data even when patients are alike.

## 3
**Same tool, different prevalence, by hand.** Take an alert with sensitivity 85 per cent and specificity 85 per cent, the same at both hospitals. Hospital A, where 10 per cent of patients have the condition, tests 100 patients:

- True alerts: $0.85 \times 10 = 8.5$.
- False alerts: $0.15 \times 90 = 13.5$.
- Share of alerts that are real (positive predictive value): $8.5 / (8.5 + 13.5) = 0.386$, about **39 per cent**.

Hospital B has only 2 per cent with the condition (100 patients):

- True alerts: $0.85 \times 2 = 1.7$.
- False alerts: $0.15 \times 98 = 14.7$.
- Positive predictive value: $1.7 / (1.7 + 14.7) = 0.104$, about **10 per cent**.

Nothing about the tool changed, yet in B nine in ten alerts are false. Staff may learn to ignore them, which is alert fatigue ([[patient-safety]]). This is a shift in the **base rate** of the outcome.

**A unit shift.** Creatinine (a kidney test) is reported in mg/dL in some countries and micromoles per litre in others, with $1\ \text{mg/dL} = 88.4\ \mu\text{mol/L}$. A model trained on values near 1.0 that suddenly receives 88.4 sees a number nearly ninety times too high, and may behave wildly. Careful pipelines check units; subtler differences, such as assay brand, are harder to catch.

?? In the example, tool and test quality stay the same but prevalence falls from 10 to 2 per cent. What happens to the share of alerts that are real?
- It rises to 60 per cent.
- It stays near 39 per cent.
- *It falls from about 39 to about 10 per cent.
- It falls to zero.
>> Fewer true cases means false alerts dominate, so predictive value drops.

## 4
**Kinds of shift.** Using $X$ for inputs and $Y$ for the outcome:

| Kind | What changes | Hospital example |
|---|---|---|
| Covariate shift | $P(X)$ changes, $P(Y\mid X)$ holds | Older patients, different scanners |
| Prior (label) shift | $P(Y)$ changes | Lower prevalence at another site |
| Concept shift | $P(Y\mid X)$ changes | New treatments, new outcome definition |

Real cases mix them, and which one is present decides the remedy.

**Evidence from imaging.** Zech and colleagues (2018, PLoS Medicine) trained deep networks to find pneumonia on chest X-rays. Performance on images from new hospitals was lower than at the training hospitals, and the networks could tell which hospital an image came from, so they could exploit site cues such as how common pneumonia was there. DeGrave and colleagues (2021, Nature Machine Intelligence) found that some COVID-19 X-ray models relied on shortcuts in the data rather than the disease.

**Detecting shift.**

```python
# Can a classifier tell site A's inputs from site B's? If so, shift exists.
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
import numpy as np
X = np.vstack([X_site_a, X_site_b])
y = np.r_[np.zeros(len(X_site_a)), np.ones(len(X_site_b))]
auc = cross_val_score(RandomForestClassifier(), X, y, scoring="roc_auc", cv=5).mean()
print(auc)   # near 0.5: similar; near 1.0: very different
```

**Evaluating.** Internal cross-validation hides site effects. Better designs: **external validation** at a new site; **leave-one-hospital-out** validation when several sites exist; **temporal validation** on later years.

**Remedies.** From least to most effort: recalibrate the intercept and slope to local outcome rates ([[calibration]]); refit some parameters; fine-tune on local data; train on multi-site data; harmonise units, codes and image settings; or decline to deploy. Methods such as importance weighting and domain adaptation can help when the shift is of the covariate kind and fail when the relationship itself changes.

**Link to drift.** The link with [[drift]] is close: both are a mismatch between training and use, across places in one case and across time in the other. The difference matters, since time is a one-way process, but different hospitals can be tested side by side.

?? In the code, what does a classification AUC near 1.0 tell you?
- The two sites are alike.
- *The inputs from the two sites are easily told apart, so there is a large shift.
- The model is perfectly accurate for patients.
- The sample is too small.
>> If a classifier can separate the sites easily, their data differ strongly.

## 5
**Open problems.**

- **How much evidence is enough?** Some argue every tool needs local validation before use; others argue for monitoring after wider rollout, citing cost. Regulators and professional bodies differ ([[medical-devices]]).
- **Monitoring.** Detecting a silent fall in performance without quick, reliable outcome labels is hard, since the true result may arrive weeks later or never.

**Landmark works.** Zech and colleagues (2018) on hospital-specific cues in chest X-rays. Wong and colleagues (2021) on the Epic Sepsis Model. Each showed that accuracy measured at the source did not carry over.

**What is still unknown.** Whether general-purpose models trained on very large and varied data are less affected by site change than narrow ones is not settled for clinical tasks, and testing them is harder because their training data are not fully known.

?? What did Wong and colleagues (2021) find when they tested the Epic Sepsis Model at one hospital?
- It performed better than the developer reported.
- It performed exactly as reported.
- *Its discrimination was lower than reported, and it missed most patients with sepsis at the alert threshold.
- It was never used.
>> The external validation found an AUC of 0.63 and about a third of sepsis cases flagged.

@@ palliative-care
say: Palliative care aims to ease pain and distress and support patients and families when illness cannot be cured, and it can start alongside treatment.
mixup: Palliative care is not the same as dying, giving up, or hospice only. It can begin at diagnosis of a serious illness and run alongside treatments meant to control the disease, and it is not the same as ending life early.
real: Cicely Saunders, a British nurse, social worker and then doctor, opened St Christopher's Hospice in south London in 1967. She argued that distress at the end of life has physical, emotional, social and spiritual parts, which she called total pain, and her hospice combined careful symptom control, research and teaching. The modern hospice and palliative care movement grew from this work, and the term "palliative care" was introduced by the Canadian surgeon Balfour Mount in the 1970s.

## 1
Imagine someone walking a long uphill road who cannot reach the top. You cannot take away the hill. But you can carry some of the load, find them a place to rest, make the path smoother, and walk beside them so they are not alone.

Some illnesses cannot be cured, such as advanced cancer, severe heart or lung failure, or dementia. For people living with them, the aim shifts, or widens, from cure to comfort and meaning: easing pain and breathlessness, treating sickness and worry, helping the person do what matters most to them, and supporting their family too.

**Palliative care** is care with that aim. It is given by doctors, nurses, social workers, chaplains and others, in hospitals, hospices and at home.

?? What is the main aim of palliative care?
- To cure the disease.
- To speed up death.
- *To ease symptoms and distress and support the person and family, whatever the stage of illness.
- To avoid all medical treatment.
>> It concentrates on quality of life and support, and may run alongside disease treatment.

## 2
**Definition.** The World Health Organization describes palliative care as an approach that improves the quality of life of patients and families facing a life-threatening illness, by preventing and relieving suffering through early identification and careful assessment and treatment of pain and other problems, physical, psychosocial and spiritual. In WHO's wording it intends neither to hasten nor to postpone death.

**What it includes.**

- Controlling symptoms such as pain ([[touch-pain]] explains how pain works), breathlessness, nausea, fatigue and low mood.
- Honest, sensitive conversations about what is happening and what the person wants.
- Support for family and carers, including after a death (bereavement).
- Help with practical matters and planning.

**End-of-life care** is the part of palliative care in the last months, weeks and days of life. **Hospice** is a model of care, and in some countries a building or a service, focused on people near the end of life.

**Where you meet it.** Hospices, hospital palliative teams, community nurses and some home services, for people with serious illness as well as those near the end of life.

**What it is not.** It is not a refusal to treat, and it is not the same as assisted dying, which is a separate and debated question, discussed below.

**How to think about it.** An expert sees palliative care as a way of working that answers four things: what is the likely course ([[prognosis]]), what troubles the person most, what matters to them, and how to coordinate everyone involved. It rests on the duties in [[medical-ethics]]: respecting the person's wishes, honesty, dignity, avoiding harm.

?? Which statement is accurate?
- Palliative care can only start in the last few days of life.
- *Palliative care can begin alongside treatment aimed at the disease.
- Palliative care and hospices are exactly the same thing.
- Palliative care means stopping all medicines.
>> Many people receive it for months or years alongside other treatments.

## 3
**What "median survival" means, with numbers.** A doctor may say that people with a certain illness live a median of 12 months. Take nine people with the condition, and record how many months each lived after diagnosis, in order: 2, 3, 5, 7, 12, 14, 20, 26, 40.

- The **median** is the middle value: the fifth of nine, which is **12 months**. Half lived less, half more.
- The **mean** (average) is $(2+3+5+7+12+14+20+26+40)/9 = 129/9 \approx 14.3$ months.
- The spread is wide: some lived a few months and some over three years.

So "12 months" describes the middle of a group, and one person within it might live far shorter or longer. A single number cannot tell a person where they stand. This is why palliative teams often speak of ranges and of planning for different possibilities, rather than predicting a date. The idea of an [[average]] hiding the spread is the same as in many other fields.

?? In the nine-person example, what is the median?
- 14.3 months.
- *12 months.
- 2 months.
- 40 months.
>> The middle of the nine ordered values is the fifth, which is 12.

## 4
**Models of provision.**

| Model | What it offers |
|---|---|
| Hospital consultation team | Advice to ward teams on symptoms and conversations |
| Inpatient unit or hospice | Specialist beds when symptoms are hard to control or home care is not possible |
| Community and home care | Nurses and doctors visiting people where they live |
| Day services | Support, therapy and social contact |
| Bereavement support | Help for families and carers |

The **primary palliative care** that any clinician can give is separated from **specialist palliative care** for complex needs. In the United States, the Medicare hospice benefit began in the early 1980s and generally requires a doctor to certify a limited prognosis and the patient to choose comfort-focused care, which shapes how early people enter hospice.

**Evidence.** Temel and colleagues (2010, New England Journal of Medicine) randomised people with newly diagnosed advanced lung cancer to standard care or standard care plus early palliative care. The early group reported better quality of life and less low mood, received less aggressive treatment near the end of life, and on average survived longer. The survival finding was surprising and has been discussed with caution, since the trial was a single-centre trial, and later trials have been mixed on survival but generally supportive on quality of life and symptoms.

**Controversies, as positions.**

- **Assisted dying.** Some countries and states allow some form of assisted dying under conditions, and many do not. Supporters stress autonomy and relief from suffering; opponents raise the risk of pressure on vulnerable people, the role of doctors, and the sufficiency of good palliative care. Palliative care bodies themselves take different positions. The evidence and the moral arguments are both contested.

**Where AI meets it.** Researchers have built models that read health records to predict which people have a high chance of dying within months, so that teams can prompt a conversation. Avati and colleagues (2018) used a deep network on records at a hospital in California for this purpose. The risks are the usual ones: a model built at one site may do worse at another ([[hospital-data-shift]]), predictions can be wrong, and how and whether to tell a person is an ethical matter, not a technical one. The link is real but narrow: the tool selects people for a human conversation. It does not replace it. See also [[clinical-risk-scores]].

?? What did the Temel trial (2010) find about early palliative care in advanced lung cancer?
- It lowered quality of life.
- *It improved quality of life and mood and was linked with less aggressive end-of-life care, in that trial.
- It had no effect on anything.
- It was proved to cure cancer.
>> The single trial reported better quality of life and mood, and the survival finding was treated with caution.

## 5
**Open problems.**

- **Access.** The WHO has estimated that only a small fraction of the people who need palliative care, about one in seven, receive it, with the largest gaps in low-income countries. A common barrier is limited access to pain-relieving medicines, because of cost, supply and fears of misuse.
- **Timing.** Evidence supports earlier involvement for some cancers, but for heart failure, lung disease and dementia the course is less predictable, and when to start is unclear.
- **Honest communication.** How to share uncertain news in ways that are truthful and kind, and respect people who prefer to know less, is studied and taught, and there are cultural differences in how families and clinicians approach it.

**Landmark works.** Saunders's work at St Christopher's from 1967; the WHO definition (1990, revised 2002); Temel and colleagues (2010); the Lancet Oncology Commission on integrating oncology and palliative care (Kaasa and colleagues, 2018).

**Where AI meets it.** Whether prediction tools raise earlier and better conversations or raise anxiety, miss groups poorly represented in records ([[data-bias]]), or narrow care to what can be forecast remains to be shown by careful study.

?? Why is a single "median survival" figure hard to apply to one person?
- Because it is always wrong.
- *Because it describes the middle of a group, and individuals can live far shorter or longer.
- Because medians cannot be calculated.
- Because it is only for children.
>> A group summary cannot tell one person where in the spread they will fall.

@@ life-expectancy
say: Life expectancy at birth is how long a newborn would live on average if today's death rates stayed the same throughout life, and it has risen a lot in most countries over the last two centuries, mainly through fewer early deaths.
mixup: A life expectancy of 80 does not mean most people die at 80, or that nobody dies young. It is an average over all ages at death, so it is pulled down by deaths in infancy and childhood, and it is a summary of today's death rates, not a promise to any one person.
real: In 1693 the astronomer Edmond Halley published, in the Philosophical Transactions of the Royal Society, a table of how many people of each age survived, built from the registers of births and burials of the city of Breslau (now Wroclaw). It is among the earliest life tables used to reason about lifespans of a population, and it was used to think about the price of annuities. The method he used is still the basis of today's calculations.

## 1
Picture a hundred babies born on the same day. Over the years, some die as babies, a few as children, more in middle age, and most in old age. If you wrote down the age at which each one died and took the average, you would have their life expectancy.

Now picture the same exercise two centuries ago. In many places far more babies and small children died, from infections and poor food and water. A handful of them would pull the average down hard. A person who made it past childhood often lived into their sixties or beyond, but the average at birth was far lower.

That is why life expectancy has risen so much. Mostly it is not that people at the end of life got a few more years; it is that far fewer people died at the start. **Life expectancy** is the average number of years a person would live, given a set of death rates.

?? Why did average life expectancy at birth rise so much over two centuries?
- Because the oldest people started living to 200.
- *Mostly because far fewer babies and children died, as well as later gains.
- Because the measurement changed.
- Because people stopped dying of old age.
>> Early deaths pull the average down, so removing them raises it greatly.

## 2
**Definition.** **Period life expectancy at birth** is the average number of years a newborn would live if, throughout life, they faced the death rates observed at each age in a given year or short period. It is built from a **life table**, which starts with 100,000 hypothetical births and applies the age-specific death rates to see how many remain alive at each age.

It differs from **cohort life expectancy**, which follows real people born in a given year and uses the death rates they actually experience, including future improvements. Cohort values are usually higher where mortality is falling.

**Where you meet it.** Official statistics report it, and the figures feed pension planning and health policy. Also reported are **life expectancy at age 65** and **healthy life expectancy**, the average years lived in good health.

**What it is not.** It is not a prediction of the age at which a particular person will die, and not the typical age at death. It is a summary of death rates in one period; if rates keep falling, a child born today will on average live longer than the period figure says.

**How to think about it.** An expert treats it as an [[average]], and averages hide the spread. They ask which ages drive a change: a rise in life expectancy at birth could come from fewer infant deaths, fewer middle-aged deaths, or longer lives in old age. It links to [[population-growth]], since falling death rates changed the shape of populations, to [[public-health]], since clean water, vaccines, better food and later medicines contributed (historians argue about the shares), and to [[global-health]] and [[health-inequalities]], where gaps between countries and groups are compared.

?? Does a life expectancy of 80 mean most people die at 80?
- Yes, almost everyone dies at 80.
- *No, it is an average over all ages at death, and deaths happen at many ages.
- Yes, because it is the median.
- No, because it only counts men.
>> The figure is an average, so it says little on its own about how ages at death are spread.

## 3
**A life table by hand.** Take an invented historical population and a modern one. Start with 1,000 people born, and record how many are alive at each age.

| Age | Alive, historical | Alive, modern |
|---|---|---|
| 0 | 1,000 | 1,000 |
| 5 | 700 | 990 |
| 20 | 650 | 985 |
| 40 | 580 | 970 |
| 60 | 420 | 880 |
| 80 | 120 | 520 |
| 100 | 0 | 0 |

Life expectancy is the total number of years lived by everyone, divided by 1,000. For each age band, estimate person-years as the average of the numbers alive at both ends, times the length of the band. For the historical column:

- 0 to 5: $(1000+700)/2 \times 5 = 4{,}250$
- 5 to 20: $(700+650)/2 \times 15 = 10{,}125$
- 20 to 40: $(650+580)/2 \times 20 = 12{,}300$
- 40 to 60: $(580+420)/2 \times 20 = 10{,}000$
- 60 to 80: $(420+120)/2 \times 20 = 5{,}400$
- 80 to 100: $(120+0)/2 \times 20 = 1{,}200$

Total $= 43{,}275$ person-years, so life expectancy at birth is $43{,}275/1000 \approx 43.3$ years. The same method on the modern column gives about 77.0 years.

Now look at someone who reached 20 in the historical table. Their remaining years are the person-years from age 20 onward, $12{,}300 + 10{,}000 + 5{,}400 + 1{,}200 = 28{,}900$, divided by 650 who were alive, about 44.5 years, so they lived to about **64.5**. The figure of 43 at birth is low because 350 of 1,000 died before 20, mostly as small children. The straight-line averaging is crude, but it shows the method.

?? In the historical table, why is life expectancy at birth (43.3) so much lower than the age reached by survivors at 20 (about 64.5)?
- Because the table is wrong.
- Because older people died younger.
- *Because many deaths in early childhood pull the average at birth down.
- Because life expectancy ignores adults.
>> Out of 1,000 births, 350 died before 20 in the table, which pulls the birth average far below.

## 4
**Formal definition.** Let $\ell(x)$ be the proportion of a birth cohort surviving to age $x$, and $\mu(x)$ the force of mortality (death rate at age $x$), so $\ell(x) = \exp(-\int_0^x \mu(u)\,du)$. Then life expectancy at age $x$ is

$$e(x) = \frac{1}{\ell(x)}\int_x^{\infty} \ell(t)\,dt.$$

Life tables use discrete age bands and the probability $q_x$ of dying within each.

**Long-run trend.** Oeppen and Vaupel (2002, Science) showed that the highest national life expectancy in the world has risen in a nearly straight line since about 1840, by roughly 2.5 years per decade, with the leading country changing over time.

**Slowing gains.** In several high-income countries, gains slowed in the 2010s, and in some groups life expectancy fell. Candidate explanations include slower declines in heart disease, drug and alcohol deaths and public spending changes; their weights are debated. The COVID-19 pandemic then lowered period life expectancy in many countries in 2020 and 2021.

**Forecasting.** Lee and Carter (1992) proposed a model for mortality forecasting in which log death rates at each age follow an average pattern plus a single time index that falls over time, extrapolated as a time series. It remains a standard baseline.

**Where AI meets it.** The link is modest. Mortality forecasting is a statistical task, and machine-learning versions of Lee-Carter-type models exist; whether they beat simple methods is mixed. Better prediction of individual mortality is a goal of health analytics ([[clinical-risk-scores]]), but a population average such as life expectancy is not a prediction for a person.

?? What does the Lee-Carter model do?
- It measures life expectancy from a single census.
- *It forecasts death rates by age using an average age pattern and a time index extrapolated forward.
- It prevents deaths.
- It estimates healthy life expectancy only.
>> It is a standard statistical model for forecasting mortality.

## 5
**Open problems.**

- **Is there a limit?** Some researchers have argued that life expectancy is nearing a biological ceiling; Oeppen and Vaupel's record suggests forecasts of a limit have repeatedly been exceeded, while others see slowing gains at the top. Not settled.
- **Gaps within countries.** Differences by income, area and ethnic group can exceed the differences between some countries, as in [[health-inequalities]]. Sources of the gaps are still researched.

**Landmark works.** Halley (1693) built an early life table. Lee and Carter (1992) gave a standard forecasting method. Oeppen and Vaupel (2002) showed the long straight-line rise in record life expectancy.

?? What did Oeppen and Vaupel (2002) show?
- That life expectancy has fallen steadily since 1840.
- *That the highest national life expectancy has risen nearly in a straight line for about 160 years.
- That infants never die.
- That income does not affect life expectancy.
>> They plotted the record-holding country's life expectancy over time and found an almost linear rise.

