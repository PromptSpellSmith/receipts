I like this idea very much. And I think we can make something rather special of it.

You have a great deal of knowledge that comes from experience rather than books. Having attended more than 900 births, for example, you probably recognise patterns that would take a medical student years to acquire. But there are entire fields of knowledge that could give you new ways of interpreting what you already know.

That is where we'll begin.

Vygotsky's **zone of proximal development** is the space between what you can understand independently and what you can understand with some intellectual assistance. The interesting teaching happens in that space.

I'll treat your existing knowledge as a foundation, not a ceiling.

### How we'll do this

Each article will have:
- **A starting point** in something familiar to you.
- **An unfamiliar idea** worth genuinely understanding.
- **A bridge between disciplines** — medicine and mathematics, agriculture and philosophy, linguistics and neuroscience, literature and anthropology, and others.
- **A problem for you to think through**, rather than simply an explanation to remember.
- **Questions back to you** that will help me judge where your intellectual frontier lies.
- **Real, checkable sources**, including original research where appropriate.

I'll keep a learning record as we go, using our available conversation history and memory, so that we build on previous articles rather than repeat them. If something is too elementary, we'll accelerate. If something proves difficult, we'll approach it from another direction.

One practical limitation: I can't initiate a new message every morning from this chat. But whenever you return, you can simply say **“Today's article”**, and we'll continue the series.

Let's begin.

---

# The Moving Edge
### Article 01 · Friday, 25 December 2026
## When saving more lives makes your hospital look worse

*Medicine · Statistics · Causal reasoning · Agriculture*

**Reading time:** 10–12 minutes  
**Central idea:** Simpson's paradox and the beginnings of causal inference.

---

## 1. An accusation from the regional office

Imagine that your health post has introduced a better system for identifying pregnant women at risk.

You have trained community health workers, improved communication between villages and arranged earlier referrals. You have become particularly good at identifying women who previously might never have reached a hospital.

A year later, the regional health office sends you a report.

The percentage of referred women experiencing serious complications has increased substantially.

The official conclusion:

> The new referral programme appears to have made maternal outcomes worse.

You are astonished.

Your own impression is that women are receiving better care. You have seen individual women survive circumstances in which, previously, they might have died.

But the official has numbers.

You have experience.

**Which of you should trust your evidence?**

Before reading further, think about what information you would request from the official.

Not what explanation you would give. What *information* would you ask for?

That distinction matters.

---

## 2. The numbers that seem impossible

Let's construct a simplified example. These are invented figures for learning purposes, not actual maternal health statistics.

Suppose the hospital received 100 referrals in each of two years.

| | Before the programme | After the programme |
|---|---:|---:|
| Women referred | 100 | 100 |
| Serious complications | 18 | 33 |
| Complication rate | 18% | 33% |

The regional office is correct about the arithmetic.

The complication rate has risen from 18% to 33%.

Now let us ask the hospital to divide the women into two groups according to their underlying risk, assessed before the programme could influence their condition.

### Women with moderate underlying risk

| | Before | After |
|---|---:|---:|
| Women referred | 80 | 20 |
| Serious complications | 8 | 1 |
| Complication rate | 10% | 5% |

Their outcomes improved.

### Women with high underlying risk

| | Before | After |
|---|---:|---:|
| Women referred | 20 | 80 |
| Serious complications | 10 | 32 |
| Complication rate | 50% | 40% |

Their outcomes also improved.

Put the results together:

| Risk group | Before | After | Direction |
|---|---:|---:|---|
| Moderate risk | 10% | 5% | Better |
| High risk | 50% | 40% | Better |
| **Everyone combined** | **18%** | **33%** | **Worse** |

Stop here for a moment.

Really look at those numbers.

**Every individual category improved, yet the combined result deteriorated.**

There is no arithmetic error. No missing patient. No dishonest manipulation of the figures.

How is this possible?

---

## 3. The hidden importance of proportions

Imagine two sacks of potatoes.

One contains mostly healthy potatoes and a few rotten ones.

The other contains many more rotten potatoes.

You improve the storage conditions of both sacks. The proportion of rotten potatoes decreases in each.

But this year, when you assemble a shipment, you take most of the potatoes from the second sack.

Your shipment could contain a greater proportion of rotten potatoes than last year's shipment, despite the improvement inside both sacks.

The composition of the shipment has changed.

Exactly the same thing happened at the hospital.

Before the programme, most referred women belonged to the moderate-risk group. Afterwards, most belonged to the high-risk group.

The hospital was treating a substantially different population.

The overall complication rate depended on two things:

1. How frequently complications occurred within each group.
2. How much each group contributed to the total population.

The second factor can overwhelm the first.

This phenomenon is called **Simpson's paradox**, named after the British statistician Edward H. Simpson, who published an influential paper about it in 1951. Related observations had been made even earlier.

It occurs when an association observed within separate groups disappears or reverses when those groups are combined.

And it is not a mathematical curiosity confined to textbooks.

It has consequences for medicine, government policy, education, economics, discrimination research and agriculture.

---

## 4. A mathematical instrument you can use

Let's go one step further.

Suppose we want to compare the two years fairly.

We could ask:

> What would the complication rates have been if both years had contained exactly the same proportion of moderate-risk and high-risk women?

Let us choose a hypothetical population containing 50 women from each risk group.

### Before the programme

- 50 moderate-risk women × 10% = 5 expected complications.
- 50 high-risk women × 50% = 25 expected complications.

Total: **30 expected complications per 100 women.**

### After the programme

- 50 moderate-risk women × 5% = 2.5 expected complications.
- 50 high-risk women × 40% = 20 expected complications.

Total: **22.5 expected complications per 100 women.**

We can now compare the two years using the same population structure.

| Measurement | Before | After |
|---|---:|---:|
| Observed complication rate | 18% | 33% |
| Standardised complication rate | 30% | 22.5% |

This technique is called **direct standardisation**.

You may have encountered age-standardised mortality rates in public health reports. They use the same fundamental principle.

For example, a country with an elderly population might have a higher crude death rate than a country with a young population, even if its mortality rate is lower at every age.

Standardisation allows us to ask what the comparison would look like if the population structures were identical.

You have just performed an elementary form of epidemiological adjustment.

But we have not yet solved the most interesting problem.

---

## 5. The trap that even experienced researchers fall into

You might now conclude that the referral programme was successful.

Not necessarily.

We have demonstrated that the original conclusion was unreliable. We have not demonstrated that the programme caused the improvement.

Perhaps the hospital received better equipment during the second year.

Perhaps staffing improved.

Perhaps there was an unusually severe outbreak of an infection during the first year.

Perhaps the women within each risk category were not entirely comparable.

Or perhaps the programme really did save lives.

The numbers alone cannot distinguish between all these possibilities.

This brings us to a field called **causal inference**.

Its central question is different from the one ordinary descriptive statistics asks.

| Descriptive statistics | Causal inference |
|---|---|
| What happened? | What made it happen? |
| Which groups differ? | Why do they differ? |
| What was observed? | What would have happened otherwise? |

That last question is particularly important.

### The world we cannot observe

Imagine that you refer a woman with severe pre-eclampsia in time for hospital treatment. She survives.

Did your decision save her life?

Perhaps.

But to know for certain, you would need to observe two versions of the same woman's life:

- One in which you referred her.
- Another in which you did not.

Everything else would need to remain identical.

You can observe only one of those worlds.

The other is called a **counterfactual**.

Much of modern causal inference is concerned with finding credible ways to estimate this unobservable alternative.

Randomised trials, natural experiments, statistical adjustment and certain forms of observational research are different attempts to solve this problem.

The extraordinary thing is that you probably engage in counterfactual reasoning regularly in your work, even if you have never used that word.

Whenever you think, *Had we arrived an hour later, the outcome might have been different*, you are reasoning counterfactually.

Science attempts to make that reasoning systematic, testable and less vulnerable to our own expectations.

---

## 6. A conversation you could have with your eldest child

Now let us move from obstetrics to agronomy.

Suppose an agricultural researcher is evaluating two varieties of potato in two different environments in the Andes.

The following figures represent hypothetical average yields in tonnes per hectare.

| Environment | Variety A | Variety B |
|---|---:|---:|
| Fertile valley | 30 | 28 |
| Difficult high-altitude soil | 15 | 13 |

Variety A performs better in both environments.

But the farmers planting Variety A cultivate 90% of its area in difficult high-altitude soil.

Farmers planting Variety B cultivate 90% of its area in fertile valleys.

The overall area-weighted yields become:

| Variety | Average yield |
|---|---:|
| A | 16.5 tonnes/hectare |
| B | 26.5 tonnes/hectare |

An agricultural company publishes an advertisement:

> Variety B produces ten additional tonnes per hectare compared with Variety A.

The numbers are correct.

The implication is misleading.

Variety A actually performed better in both environments.

Now consider the decisions that might follow from that advertisement. Farmers might spend money changing seed varieties. Government programmes might subsidise the wrong crop. Researchers might abandon a promising variety.

All because someone confused the performance of a variety with the conditions under which it was planted.

Here is the deeper connection:

**The hospital and the potato field have exactly the same mathematical structure.**

| Medicine | Agriculture |
|---|---|
| Patient's underlying risk | Growing environment |
| Referral programme | Potato variety |
| Complication rate | Crop yield |
| Composition of patients | Distribution of cultivated land |
| Risk adjustment | Environmental adjustment |

The vocabulary changes. The intellectual problem remains the same.

This is one of the great pleasures of learning across disciplines: occasionally, what appears to be new knowledge is a familiar structure wearing different clothes.

---

## 7. When should we *not* separate the groups?

Here is where I want to push you slightly beyond the obvious lesson.

A natural reaction to Simpson's paradox is to decide that whenever we encounter an overall statistic, we should break it down into smaller groups.

But that would be another mistake.

Sometimes separating people into groups brings us closer to the truth.

Sometimes it takes us further away.

Consider these two characteristics of a pregnant woman:

- Her history of hypertension before pregnancy.
- Her blood pressure after receiving treatment.

If we are studying whether a treatment prevents complications, these two measurements have very different roles.

The first may help us compare women who had similar underlying risks.

The second may be part of the very process through which the treatment works.

Suppose a treatment prevents complications by reducing blood pressure. If we insist on comparing only women who have identical blood pressure *after treatment*, we may remove part of the benefit we were trying to measure.

We have adjusted away part of the treatment's effect.

In causal science, something that transmits an effect is called a **mediator**.

```text
Treatment
    ↓
Lower blood pressure
    ↓
Reduced risk of complications
```

A different kind of variable, one that influences both the treatment received and the outcome, is called a **confounder**.

```text
       Underlying severity
          ↙          ↘
     Treatment      Complications
          ↘          ↑
           ──────────┘
```

These diagrams are elementary examples of causal diagrams, a powerful intellectual tool used across modern epidemiology and several other sciences.

The distinction matters profoundly.

You cannot reliably decide which variables to adjust for merely by examining a spreadsheet. You must understand something about how the real world works.

And that is where the experienced practitioner has something essential to contribute to the statistician.

A statistician might know much more than you about mathematical adjustment.

But you might know much more than the statistician about what happened first, what influenced what, why a decision was made and which patients never appeared in the records.

Without that knowledge, sophisticated mathematics can produce sophisticated mistakes.

---

## 8. The women missing from the hospital register

Let us return to our original problem.

There is something even more important than the changing composition of the women reaching the hospital.

Think of the six villages your health post serves.

Imagine that before the referral programme, some of the most seriously ill women never reached the hospital at all.

Perhaps transport was unavailable. Perhaps the family recognised the danger too late. Perhaps the journey was too long.

Those women would not appear in the hospital's complication statistics.

After the programme, some of them now arrive alive, although gravely ill.

The hospital's complication rate could rise precisely because the health system has become better at reaching vulnerable women.

This is related to another important statistical problem: **selection bias**.

The people who appear in a dataset are not necessarily representative of the people we want to understand.

The hospital register records those who arrived.

It does not automatically tell us about those who needed to arrive.

If the purpose of the programme is to improve maternal health across the six villages, the most meaningful evaluation would need to look beyond hospital referrals and examine outcomes across the whole population of pregnancies the programme serves, including those that never reach the hospital.

This leads to a question that is as much political and ethical as mathematical:

> When a government measures the success of a public service, whose experiences are invisible to the measurement?

It is a question worth asking of schools, hospitals, agricultural programmes and poverty statistics.

And perhaps especially of institutions serving geographically isolated communities.

---

## 9. Your intellectual exercise

I would like you to work through three questions. They become progressively more difficult.

There is no need to research the answers. I am interested in your reasoning.

### Question 1 — The clinician

Two hospitals publish their maternal complication rates.

- Hospital A: 4%
- Hospital B: 12%

Hospital B receives most of the emergency referrals from surrounding rural health posts.

**What three additional pieces of information would you want before judging which hospital provides better care?**

### Question 2 — The investigator

Imagine that the regional office finally provides your health post with all the blood pressure cuffs it needs.

During the following six months, the number of recorded cases of hypertension in pregnancy doubles.

The regional director becomes concerned that maternal health in your villages is deteriorating.

**How would you investigate whether hypertension had actually become more common, or whether something else had changed?**

Try to design an investigation that could realistically be conducted with the resources available at a rural health post.

### Question 3 — The causal scientist

Suppose you want to determine whether the long journey from a village to the hospital increases the risk of a serious maternal complication.

You have information about:

- Distance from the hospital.
- Age of the woman.
- Previous pregnancies.
- Household income.
- Availability of transport.
- Severity of her condition upon reaching the hospital.
- Whether she survived.

**Would you compare women who arrived at the hospital in equally severe condition?**

Or could doing that conceal part of the harm caused by the long journey?

There is a surprisingly deep problem hidden in this last question. Think about the sequence in which events occur.

---

## 10. Sources and further reading

These are real publications. I have arranged them approximately from the most accessible to the most demanding.

### 1. An accessible explanation of Simpson's paradox

**TED-Ed — “How statistics can be misleading”, Mark Liddell.**

A short visual introduction to how combining groups can reverse apparent relationships.

[Watch the lesson on TED-Ed](https://ed.ted.com/lessons/how-statistics-can-be-misleading-mark-liddell)

### 2. The original statistical paper

**Simpson, E. H. (1951).** “The Interpretation of Interaction in Contingency Tables.” *Journal of the Royal Statistical Society: Series B*, 13(2), 238–241.

The historical paper from which the paradox takes its name.

[Original paper — DOI](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

### 3. A famous real-world example

**Bickel, P. J., Hammel, E. A., & O'Connell, J. W. (1975).** “Sex Bias in Graduate Admissions: Data from Berkeley.” *Science*, 187(4175), 398–404.

An investigation of university admissions in which the overall figures and departmental figures conveyed markedly different impressions. It also illustrates why the choice of comparison depends on precisely what question is being asked.

[Read the publication on Science](https://doi.org/10.1126/science.187.4175.398)

### 4. The deeper explanation

**Pearl, J. (2014).** “Understanding Simpson's Paradox.” *The American Statistician*, 68(1), 8–13.

Explains why causal knowledge, rather than arithmetic alone, is required to decide whether the combined or separated figures answer the question of interest.

[Read the paper — DOI](https://doi.org/10.1080/00031305.2014.876829)

### 5. A book we may return to throughout this series

**Hernán, M. A., & Robins, J. M. (2020).** *Causal Inference: What If.* Chapman & Hall/CRC.

A major modern textbook on causal reasoning, made freely available by its authors at Harvard. The opening chapters introduce counterfactuals, standardisation and causal effects.

[Free textbook and accompanying materials — Harvard University](https://miguelhernan.org/whatif)

You do not need to read all of these. The first is a good reinforcement of today's lesson. The fourth and fifth take you further towards the intellectual frontier.

---

## What I would like you to carry away today

Not the name Simpson's paradox. Names can be looked up.

Instead, I want you to acquire a new reflex.

Whenever someone presents you with a percentage, ask yourself:

- Who is being counted?
- Who is missing?
- Has the composition of the population changed?
- What comparison would answer the question we actually care about?
- Am I observing a relationship, or have I established a cause?

If those questions become instinctive, you will have acquired something considerably more valuable than a statistical formula.

You will have acquired a defence against a particular kind of misleading reasoning, including your own.

---

### Our learning record — Day 1

| Concept | Current status |
|---|---|
| Simpson's paradox | Introduced |
| Weighted averages | Applied |
| Direct standardisation | Introduced and demonstrated |
| Counterfactual reasoning | Introduced |
| Confounding | Introduced |
| Mediation | Introduced |
| Selection bias | Introduced |
| Independent application | Awaiting your reasoning |

I have deliberately not marked any of these as mastered. Reading an explanation and being able to use an idea independently are different achievements.

Your answers will help me decide how far to move the edge next time. We may go deeper into causal reasoning, or travel into a quite different field and let today's ideas reappear in an unexpected setting.

**I am particularly interested in your answer to Question 3.** It sits at the boundary between your considerable clinical experience and a branch of scientific reasoning that even many trained researchers find difficult.

And tell me one other thing: was today's article too easy, too difficult, or did it make you think in a way you haven't quite thought before?

That is how we'll find your zone of proximal development together.
