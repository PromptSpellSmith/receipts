I think we can make this into something quite special: a continuing, personalized education that grows out of your experience rather than following a conventional curriculum.

You've attended more than 900 births. You work across six villages, navigate between languages and cultures, and make decisions in circumstances where resources, geography and institutional limitations matter enormously. You have practical knowledge that many people with advanced academic qualifications will never acquire.

That gives us an interesting starting point for applying **Vygotsky's zone of proximal development (ZPD)** — the distance between what someone can understand independently and what they can understand with appropriate guidance.

I won't assume that something is new to you simply because you haven't mentioned it. Instead, we'll discover the boundaries of your knowledge together.

## How our daily articles will work

Each article will include:

- **A familiar starting point** drawn from something you already understand.
- **An intellectual stretch** — an idea just beyond your demonstrated knowledge.
- **A case or puzzle** that invites you to reason before receiving the explanation.
- **A bridge between disciplines**, such as medicine and mathematics, agriculture and ecology, or linguistics and neuroscience.
- **Real, verifiable sources** for further exploration.
- **Three precise assessment questions** that test understanding rather than memorization.

I'll use your answers to adjust subsequent articles, maintain a record of concepts covered in this conversation, and avoid unnecessary repetition. Occasionally, we'll revisit an earlier concept only to use it as a building block for something more advanced.

We might travel through epidemiology, philosophy, statistics, anthropology, economics, systems theory, biology, literature, physics and other fields. Your profession will be a starting point, not a boundary.

One practical limitation: I can't independently initiate a new message every morning from this chat. But whenever you return, simply write **“Today's article”**, and we'll continue the sequence, using the history available to me.

Let's begin.

---

# Day 1 — When every village improves, but the district gets worse

### Simpson's paradox and the hidden mathematics of misleading evidence

**Fields:** Epidemiology · Mathematics · Public administration · Philosophy of science  
**Reading time:** 8–10 minutes  
**Difficulty:** Initial calibration  
**Central question:** Can a collection of completely accurate facts lead us to a completely wrong conclusion?

---

## 1. A troubling meeting at the regional office

Imagine that your health post introduces a new strategy to improve the percentage of pregnant women who complete their recommended antenatal visits.

You reorganize home visits, coordinate with community leaders and establish a better system for identifying women who have missed appointments.

A year later, you attend a meeting at the regional office.

An administrator presents the following results:

| Year | Women completing visits |
|---|---:|
| Before the intervention | 85% |
| After the intervention | 75% |

The administrator concludes:

> “Despite the additional effort, your service has deteriorated. We need to reconsider this strategy.”

But you are confused.

You have seen the records from the individual villages. You know that attendance has improved in every one of them.

You check the numbers again. There are no transcription errors. Nobody has manipulated the data. The regional office has calculated the percentages correctly.

And so have you.

**How can both conclusions be true?**

Pause here for a moment. Try to construct an explanation before reading further.

This is not merely a mathematical trick. It is a phenomenon that has affected medical research, university admissions, public policy and our understanding of inequality.

---

## 2. Let's open the register

For simplicity, imagine that your six villages are divided into two groups:

- **Nearby villages:** relatively easy access to the health post.
- **Remote villages:** difficult roads, longer journeys and greater barriers to attendance.

Here are the original, fictional records.

### Year 1 — Before the intervention

| Villages | Pregnant women | Completed visits | Completion rate |
|---|---:|---:|---:|
| Nearby | 175 | 154 | 88% |
| Remote | 25 | 16 | 64% |
| **Total** | **200** | **170** | **85%** |

### Year 2 — After the intervention

| Villages | Pregnant women | Completed visits | Completion rate |
|---|---:|---:|---:|
| Nearby | 50 | 45 | 90% |
| Remote | 150 | 105 | 70% |
| **Total** | **200** | **150** | **75%** |

Look carefully.

- Nearby villages improved from **88% to 90%**.
- Remote villages improved from **64% to 70%**.
- The combined result deteriorated from **85% to 75%**.

Both groups improved.

The overall percentage fell.

Nothing is mathematically incorrect.

This phenomenon is called **Simpson's paradox**, named after the British statistician Edward Hugh Simpson, who published an influential paper about it in 1951, although earlier statisticians had already identified the phenomenon.

It occurs when a relationship observed within separate groups disappears or reverses when those groups are combined.

---

## 3. The invisible ingredient in an average

To understand what happened, we need to examine something that ordinary percentages conceal.

A combined percentage depends on two things:

1. The performance of each group.
2. The proportion of the population belonging to each group.

We usually concentrate on the first and forget the second.

In the first year, most pregnant women in the register came from nearby villages.

In the second year, most came from remote villages.

Perhaps your improved outreach identified many women who previously remained outside the health system. Perhaps the catchment area changed. Perhaps another facility closed.

Whatever the reason, the composition of the population changed dramatically.

Here is a visual representation. Each square represents 5% of the registered population.

**Year 1**

🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩  
🟩🟩🟩🟩🟩🟩🟩🟨🟨🟨

**Year 2**

🟩🟩🟩🟩🟩🟨🟨🟨🟨🟨  
🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨

🟩 Nearby population  
🟨 Remote population

*The first diagram is rounded to the nearest square.*

The second year contains a much greater proportion of women facing serious access barriers.

The health post might have become better at serving both populations while simultaneously taking responsibility for a much more difficult population.

The overall percentage reflects both processes.

> **An average is not simply a description of performance. It is also a description of the population being measured.**

That is the first principle I want you to take away today.

---

## 4. A little mathematics that gives you considerable power

The mathematical concept behind this is the **weighted average**.

You probably already use weighted averages intuitively, even if you have never written one as an equation.

In our example:

\[
R = w_1r_1+w_2r_2
\]

Where:

- \(R\) is the overall completion rate.
- \(r_1\) and \(r_2\) are the completion rates of the two groups.
- \(w_1\) and \(w_2\) are their proportions of the total population.

The weights must add up to one.

In Year 1, nearby women represent 87.5% of the population, and remote women represent 12.5%.

Therefore:

\[
R=(0.875\times88)+(0.125\times64)
\]

\[
R=77+8=85\%
\]

In Year 2:

\[
R=(0.25\times90)+(0.75\times70)
\]

\[
R=22.5+52.5=75\%
\]

Notice that the performance numbers increased, but the weights changed so substantially that they reversed the direction of the overall result.

You are now looking at the mathematical mechanism behind the paradox.

But identifying the problem is only half the task.

How do we correct for it?

---

## 5. How an epidemiologist might make a fairer comparison

Imagine that you could ask the following question:

> What would the results have been in each year if both years had exactly the same distribution of nearby and remote women?

This is an example of **direct standardization**, an important technique in epidemiology.

Let's construct a hypothetical population containing equal proportions of nearby and remote women.

We use the same weights for both years.

### Standardized Year 1

\[
(0.5\times88)+(0.5\times64)=76\%
\]

### Standardized Year 2

\[
(0.5\times90)+(0.5\times70)=80\%
\]

Now compare the results.

| Measurement | Year 1 | Year 2 | Change |
|---|---:|---:|---:|
| Actual overall rate | 85% | 75% | −10 percentage points |
| Standardized rate | 76% | 80% | +4 percentage points |

The standardized comparison tells a very different story.

When we hold the population composition constant, performance has improved.

This is essentially the same reasoning epidemiologists use when comparing mortality between countries with different age structures.

A country with an older population may have a higher crude death rate than a younger country, even if its age-specific mortality rates are lower.

Without age standardization, we might incorrectly conclude that the older country's population is less healthy.

### A subtle but important distinction

The standardized figure is not the uniquely correct figure. Nor is the original figure false.

They answer different questions.

| Question | Appropriate measurement |
|---|---|
| What percentage of registered women actually completed their visits? | Crude rate |
| How did completion change within each geographical group? | Group-specific rates |
| How would the years compare under a common population distribution? | Standardized rate |
| Did our intervention cause the improvement? | Requires additional causal evidence |

That last distinction is particularly important.

Even though both groups improved, these records alone cannot establish that the intervention caused the improvement. Other changes could have contributed.

Good scientific reasoning involves knowing not only what the evidence reveals, but also what it cannot reveal.

---

## 6. A real historical case: discrimination at Berkeley

In 1973, the University of California, Berkeley, examined its graduate admissions data.

The aggregate figures appeared to show substantial discrimination against women.

Approximately:

| Applicants | Admission rate |
|---|---:|
| Men | 44% |
| Women | 35% |

At first glance, the conclusion seemed obvious.

However, when researchers examined admissions at the departmental level, a different pattern emerged.

Women had applied disproportionately to departments with lower acceptance rates. Men had applied more frequently to departments where admission was comparatively easier.

The researchers found little evidence of a consistent university-wide pattern of discrimination against women in individual departmental admissions decisions.

Their findings were published in *Science* in 1975.

But there is a deeper lesson here.

The departmental analysis did **not** establish that the educational system was free from sexism.

Why were applications distributed differently? What educational, cultural and economic forces had influenced the disciplines that applicants chose? Were there barriers earlier in their education?

The analysis changed where one might look for discrimination. It did not eliminate the possibility of discrimination.

This brings us to a more advanced principle:

> **Statistics can identify patterns, but understanding their causes requires knowledge of the system that produced them.**

A statistician who knows nothing about the social circumstances of university applicants may miss something important.

Equally, an epidemiologist who has never travelled two hours by motorbike through difficult terrain may misunderstand the meaning of antenatal attendance figures.

Your practical knowledge is not an inferior substitute for statistical knowledge. It is part of what makes statistical knowledge useful.

---

## 7. A bridge to agriculture

Let's move into another field — one your eldest child might encounter while studying agronomy in Lima.

Imagine two potato varieties tested in two environments.

One environment has fertile soil and reliable rainfall. The other has poorer soil and limited water.

| Environment | Variety A | Variety B |
|---|---:|---:|
| Favourable land | 20 tonnes/hectare | 22 tonnes/hectare |
| Difficult land | 10 tonnes/hectare | 12 tonnes/hectare |

Variety B produces more in both environments.

But suppose:

- Variety A is planted on 90 hectares of favourable land and 10 hectares of difficult land.
- Variety B is planted on 10 hectares of favourable land and 90 hectares of difficult land.

The combined average yields are:

**Variety A**

\[
(0.9\times20)+(0.1\times10)=19
\]

**Variety B**

\[
(0.1\times22)+(0.9\times12)=13
\]

A farmer looking only at the overall figures might conclude that Variety A is considerably superior.

Yet Variety B outperformed Variety A under both environmental conditions.

The statistical structure is identical to our antenatal care example.

Only the vocabulary has changed.

| Health | Agriculture |
|---|---|
| Geographical accessibility | Soil and rainfall conditions |
| Pregnant women | Cultivated hectares |
| Completion rate | Yield per hectare |
| Population distribution | Land allocation |
| Geographic standardization | Comparison under common environmental conditions |

This is one of the great pleasures of interdisciplinary learning: discovering that apparently unrelated subjects share the same underlying structure.

Once you understand that structure, you acquire knowledge that travels.

---

## 8. When better work produces worse indicators

Now consider the implications for your own profession.

Imagine two maternity facilities.

- Facility A primarily attends uncomplicated births.
- Facility B receives referrals involving severe haemorrhage, eclampsia, obstructed labour and other emergencies.

Facility B might have a higher maternal mortality rate even if its clinical management is substantially better.

In healthcare evaluation, this is related to the problem of **case mix** — differences in the characteristics, complexity and underlying risks of patients treated by different services.

Comparisons that account for relevant differences in baseline risk are called **risk-adjusted comparisons**.

Without appropriate adjustment, a system can create dangerous incentives:

- Facilities may be penalized for accepting difficult cases.
- Successful outreach may appear to reduce performance.
- Services working with marginalized populations may appear inefficient.
- Institutions may be rewarded for selecting easier patients.

There is a political and ethical dimension to the mathematics.

A poorly designed performance indicator can punish people for doing precisely what society needs them to do.

However, adjustment must also be used carefully. If we automatically adjust away the disadvantages experienced by remote populations, we risk making genuine inequality less visible.

We need both perspectives:

- Are services improving under comparable conditions?
- Are people actually experiencing better outcomes, regardless of the conditions?

Neither question should replace the other.

---

## 9. A tool to carry into your next meeting

Whenever someone presents a percentage, a ranking or a comparison of institutional performance, mentally ask these five questions:

1. **What exactly is being counted?**
2. **Who is included in the denominator?**
3. **Has the composition of the population changed?**
4. **Does the same pattern appear within comparable groups?**
5. **What question is this particular statistic capable of answering?**

You don't need sophisticated software to begin thinking like an epidemiologist.

Often, the most valuable contribution is simply requesting that the figures be separated into meaningful groups.

In Spanish, the terminology you might find useful at work is:

| English | Spanish |
|---|---|
| Simpson's paradox | Paradoja de Simpson |
| Weighted average | Promedio ponderado |
| Crude rate | Tasa bruta |
| Standardized rate | Tasa estandarizada |
| Stratification | Estratificación |
| Confounding variable | Variable de confusión |
| Risk adjustment | Ajuste por riesgo |
| Case mix | Casuística clínica / mezcla de casos |

---

## 10. The philosophical edge of today's lesson

There is something deeper hiding in Simpson's paradox.

We often speak as though facts exist independently and conclusions emerge naturally from them.

But the same facts can be organized in different ways, revealing different relationships.

That does not mean truth is subjective, or that statistics can legitimately mean anything we want.

It means that **the relationship between evidence and a conclusion depends on the question being asked and the processes that generated the evidence.**

Mathematics alone cannot always tell us whether to combine groups or separate them.

For that, we need causal reasoning.

We must understand which variables influence others, which differences existed beforehand, and which differences were produced by the intervention itself.

That is an intellectual territory we can explore further as your knowledge develops.

For today, remember this:

> A change in an average can be caused by a change in the members, a change in their proportions, or a change in both. Until you distinguish these possibilities, you do not fully understand the change.

---

# Sources and further reading

These are real publications and reference materials. The numerical health-post and agricultural examples above were constructed for this lesson.

### 1. The original statistical paper

Simpson, E. H. (1951). *The Interpretation of Interaction in Contingency Tables*. Journal of the Royal Statistical Society: Series B, 13(2), 238–241.

[Read the original publication — DOI](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

A short but historically important mathematical paper.

### 2. The Berkeley admissions study

Bickel, P. J., Hammel, E. A., & O'Connell, J. W. (1975). *Sex Bias in Graduate Admissions: Data from Berkeley*. Science, 187(4175), 398–404.

[Read the study — Science](https://doi.org/10.1126/science.187.4175.398)

The original investigation behind the university admissions example.

### 3. The philosophical and causal implications

*Simpson's Paradox*. Stanford Encyclopedia of Philosophy.

[Read the article — Stanford University](https://plato.stanford.edu/entries/paradox-simpson/)

Particularly worthwhile if you are interested in the relationship between mathematical evidence, probability and causation.

### 4. Standardization in epidemiology

Ahmad, O. B., et al. (2001). *Age Standardization of Rates: A New WHO Standard*. World Health Organization, GPE Discussion Paper Series No. 31.

[Read the WHO technical document — PDF](https://cdn.who.int/media/docs/default-source/gho-documents/global-health-estimates/gpe_discussion_paper_series_paper31_2001_age_standardization_rates.pdf)

Explains the real-world application of the standardization principle introduced today.

### 5. A more advanced resource for future exploration

Hernán, M. A., & Robins, J. M. (2020). *Causal Inference: What If*. Chapman & Hall/CRC.

[Access the freely available textbook — Harvard University](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

This is a substantial university-level resource. There is no expectation that you read it now, but some of our future lessons may build towards concepts found here.

---

# Today's three questions

These are intended to establish your starting point. They increase in difficulty. You may use a calculator, and you don't need to look anything up.

### Question 1 — Recognizing the principle

A health centre improves vaccination coverage in every individual village, but its overall vaccination coverage decreases.

Assuming the records are accurate and the villages account for the entire population, which explanation could produce this result?

**A.** The proportion of children living in villages with lower coverage increased.

**B.** The proportion of children living in every village remained exactly the same.

**C.** The number of children in every village doubled while their respective population proportions remained unchanged.

**D.** Such a result is mathematically impossible.

### Question 2 — Applying the mathematics

Two health posts report the following treatment success rates:

| Patient group | Health post A | Health post B |
|---|---:|---:|
| Low-risk patients | 95% | 90% |
| High-risk patients | 70% | 65% |

Standardize both health posts to a hypothetical population consisting of **60% low-risk patients and 40% high-risk patients**.

What is the standardized success rate of each health post, and by how many percentage points does one outperform the other?

### Question 3 — Understanding the limits of evidence

A new maternal health programme is introduced. Researchers establish that:

- The crude rate of complications decreased.
- The rate decreased within every measured risk category.
- The standardized rate also decreased.
- There was no control group, and other changes to healthcare occurred during the same period.

Which conclusion is scientifically justified?

**A.** The programme definitely caused the reduction.

**B.** The reduction is entirely explained by a change in population composition.

**C.** The reduction persists after adjustment for the measured risk categories, but the programme's causal effect has not been established.

**D.** Without a control group, it is impossible to establish whether complication rates decreased at all.

---

*You can answer in the format 1: …, 2: …, 3: …, with your calculations or reasoning if you wish. I'll use your answers to distinguish what you already understand independently from what still requires guidance. That distinction will determine where we go next.*
