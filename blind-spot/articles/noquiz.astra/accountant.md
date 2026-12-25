I love this idea. Let's make it a continuing education of your own, built around how you think rather than a conventional syllabus.

I'll use Vygotsky's **Zone of Proximal Development (ZPD)** as our guiding principle: the space between what you can already do independently and what you could do with a little intellectual scaffolding. We want to spend our time in that space.

You already work with numbers, rules, exceptions, deadlines, financial responsibilities and human behaviour. You're accustomed to finding discrepancies that other people miss. You also enjoy detective fiction, which suggests that following clues and reconsidering assumptions might be a particularly enjoyable way for you to learn.

We'll use those strengths as starting points, not boundaries.

We'll venture into statistics, psychology, economics, philosophy, history, biology, law, systems thinking, literature and other fields — often connecting subjects that don't initially appear related.

### How our daily articles will work

- **A familiar foothold:** Something you already understand.
- **An intellectual stretch:** An idea or way of thinking you may not have encountered.
- **A case to investigate:** Something you can reason through rather than simply read about.
- **A connection across disciplines:** So that knowledge becomes a network rather than a collection of facts.
- **Questions for you:** Your answers will help me calibrate subsequent articles.
- **Verifiable sources:** Books, research papers, academic institutions and other credible references.
- **A learning record:** I'll keep track of what we've covered in our available conversation history, what you've demonstrated you understand and where we can go next.

I won't mistake having introduced an idea for your having mastered it.

One practical limitation: I can't independently initiate a message every morning from this chat. But whenever you come back and say **“Today's article”**, we can continue the series. Keeping it in this conversation will also help me maintain continuity and avoid repetition.

Now, let's begin.

---

# THE MOVING EDGE
### Article No. 001 · December 25, 2026

# When every number is correct, but the conclusion is wrong

*On Simpson's paradox, misleading averages, medical research and why a good detective should distrust a summary.*

**Reading time:** 8–10 minutes  
**Fields:** Statistics · Causal reasoning · Medicine · Management  
**Intellectual stretch:** Moving from calculating numbers to questioning what makes numbers comparable.

---

## 1. A problem that might land on your desk

Imagine your hotel group introduces a new payroll validation system.

Management wants to know whether the system has reduced the number of timesheets requiring manual correction.

After two months, you prepare the following report. The figures are fictional, but the situation is realistic.

| | Before implementation | After implementation |
|---|---:|---:|
| Timesheets processed | 1,000 | 1,000 |
| Timesheets requiring correction | 160 | 290 |
| Correction rate | 16% | 29% |

The general manager is disappointed.

> “We paid for a system that was supposed to reduce errors, and now our correction rate has almost doubled.”

The arithmetic is correct.

The spreadsheet formulas are correct.

There are no duplicates, missing records, formatting inconsistencies or employee numbers that have lost their leading zeros.

But you decide to investigate anyway.

You separate the data into two groups: regular-shift employees and variable-shift employees. The latter have more complicated attendance records, making corrections more common.

Here's what you discover.

### Regular-shift employees

| | Before | After |
|---|---:|---:|
| Timesheets | 800 | 200 |
| Corrections | 80 | 10 |
| Correction rate | 10% | 5% |

### Variable-shift employees

| | Before | After |
|---|---:|---:|
| Timesheets | 200 | 800 |
| Corrections | 80 | 280 |
| Correction rate | 40% | 35% |

Look carefully.

- Regular-shift correction rates improved.
- Variable-shift correction rates improved.
- The overall correction rate deteriorated.

**Every individual category improved, yet the organisation as a whole appeared to get worse.**

How can that possibly happen?

Before reading further, try explaining it to yourself in plain English.

Not with a formula. Imagine you're explaining it to the general manager.

What happened?

---

## 2. Meet Simpson's paradox

What you've just encountered is a statistical phenomenon known as **Simpson's paradox**.

It occurs when a relationship observed within separate groups disappears or reverses when those groups are combined.

The phenomenon was discussed by the statistician Edward H. Simpson in a 1951 paper, although related observations had been made decades earlier.

The strange thing is that none of the underlying calculations need to be wrong.

The problem is that the groups being combined have changed in their relative proportions.

In our fictional hotel:

| Workforce composition | Before | After |
|---|---:|---:|
| Regular shifts | 80% | 20% |
| Variable shifts | 20% | 80% |

After implementation, a much larger share of the timesheets came from employees whose records were inherently more complicated.

The system was associated with better results within both categories. But the organisation was now processing a substantially more difficult mix of timesheets.

The changing composition overwhelmed the improvement.

You already know how to calculate a percentage. The new intellectual step is recognising that **a percentage can change because the population underneath it has changed, even when the performance of every component has improved.**

That distinction is enormously important.

---

## 3. The hidden machinery of an average

Let's take this one level deeper.

An overall correction rate is actually a *weighted average* of the correction rates of its constituent groups.

Before implementation:

\[
(0.80 \times 10\%) + (0.20 \times 40\%) = 16\%
\]

After implementation:

\[
(0.20 \times 5\%) + (0.80 \times 35\%) = 29\%
\]

Two things have changed simultaneously:

1. The correction rates within the groups.
2. The proportion of timesheets belonging to each group.

Management has treated those two changes as though they were one.

This is a surprisingly common intellectual mistake: attributing an observed outcome to one changing factor when several factors have changed together.

### A question worth learning to ask

Whenever somebody presents you with an average, a percentage or a rate that has changed over time, ask:

> **Has the thing we're measuring changed, or has the composition of what we're measuring changed?**

Sometimes the answer is both.

A good analysis tries to separate them.

---

## 4. How to make a fairer comparison

Let's borrow a technique from epidemiology — the study of how diseases and health outcomes are distributed across populations.

It's called **direct standardisation**.

The underlying idea is simple: compare two sets of rates using the same population composition.

Let's imagine that the workforce composition had remained exactly as it was before implementation.

We will use the original distribution of 80% regular shifts and 20% variable shifts, but apply the new correction rates.

| Employee group | Standardised timesheets | New correction rate | Expected corrections |
|---|---:|---:|---:|
| Regular shifts | 800 | 5% | 40 |
| Variable shifts | 200 | 35% | 70 |
| **Total** | **1,000** | | **110** |

The standardised correction rate is therefore **11%**.

Now we have three interesting numbers.

| Measurement | Correction rate |
|---|---:|
| Actual rate before implementation | 16% |
| Actual rate after implementation | 29% |
| New rates applied to the original workforce mix | 11% |

The actual workload deteriorated, but performance at a comparable workforce composition improved.

You could now write a considerably more intelligent management report:

> The observed correction rate increased from 16% to 29%. However, correction rates declined by five percentage points within both shift categories. Holding the original workforce composition constant, the correction rate would have declined to 11%. The increase in the overall rate reflects a substantial shift towards more complex timesheets.

Notice something subtle about that paragraph.

It doesn't hide the bad news. It explains it.

And it doesn't claim the software caused the improvements. We haven't established that yet.

We'll come back to that distinction.

### The spreadsheet connection

You could perform this standardisation using a function you may already know:

```excel
=SUMPRODUCT(B2:B3,C2:C3)
```

Where:

| A | B | C |
|---|---:|---:|
| Employee group | Original proportion | New correction rate |
| Regular | 80% | 5% |
| Variable | 20% | 35% |

The result is 11%.

The interesting thing here isn't the Excel function.

It's knowing **why you would want to perform that calculation in the first place.**

That's the difference between spreadsheet proficiency and statistical reasoning.

---

## 5. Why an older country can look less healthy than an unhealthy country

Now let's leave payroll entirely.

Suppose you are comparing the healthcare systems of two countries.

Country A has excellent hospitals, widespread access to vaccinations, good nutrition and a high life expectancy.

Country B has less developed healthcare infrastructure and a much younger population.

You discover that Country A has a higher annual death rate per thousand residents.

Does that mean its healthcare system is worse?

Not necessarily.

One possibility is that Country A has far more elderly residents — partly because its citizens have been surviving into old age.

Even if Country A has lower mortality rates in **every age category**, it can still have a higher overall mortality rate.

Sound familiar?

Age is playing the same mathematical role that shift type played in our payroll example.

This is why public health researchers frequently publish **age-standardised mortality rates**. They apply the age-specific death rates of different populations to a common reference population.

They are trying to answer a more precise question:

*What would the mortality rates look like if these countries had the same age distribution?*

You now understand the basic logic behind a technique used internationally in public health research.

And you arrived there through timesheets.

There is something beautiful about that. Two apparently unrelated problems have the same underlying mathematical structure.

Recognising such structures is one of the ways expertise transfers from one field to another.

---

## 6. A real historical case: Was Berkeley discriminating against women?

In 1973, the University of California, Berkeley, examined its graduate admissions figures.

The aggregate figures showed a considerable difference between male and female applicants.

| Applicants | Approximate admission rate |
|---|---:|
| Men | 44% |
| Women | 35% |

At first glance, the figures suggested that women were at a disadvantage.

However, researchers Peter Bickel, Eugene Hammel and J. William O'Connell investigated admissions at the departmental level.

They found that women tended to apply disproportionately to departments with lower admission rates, while men more often applied to departments with higher admission rates.

The apparent disadvantage in the aggregate was not reproduced as a consistent pattern of discrimination against women within departments. Their analysis even found a small overall tendency in the opposite direction after accounting for departments.

Their findings were published in *Science* in 1975.

But here is where the story becomes more interesting.

Does the departmental analysis establish that the entire educational system was fair?

No.

Perhaps social expectations, earlier educational opportunities, financial constraints or other structural factors influenced which departments women felt encouraged or able to apply to.

Those are different questions requiring different evidence.

The department-level analysis helps us investigate admissions decisions within departments. It does not settle every possible question about inequality.

**Correcting a statistical misunderstanding does not automatically resolve a social or ethical question.**

This is where statistics begins to overlap with philosophy.

---

## 7. The Miss Marple problem

Think about the way Miss Marple approaches a mystery.

She often notices that something happening in an unfamiliar setting resembles a pattern of human behaviour she has observed in St Mary Mead.

The circumstances differ. The underlying structure is familiar.

She also understands that a fact can be accurate while the interpretation placed upon it is mistaken.

Imagine this fictional mystery.

A village doctor treats two groups of patients:

- Patients with relatively mild illnesses.
- Patients with severe illnesses.

A second doctor practises nearby.

The first doctor has a higher percentage of patients who die.

A rumour spreads that she is incompetent.

But Miss Marple discovers that the first doctor is the one whom everyone calls when the other doctors have given up.

She receives a disproportionate number of desperately ill patients.

Suddenly, the mortality rate means something different.

An ordinary observer might ask:

> Which doctor loses more patients?

A better investigator asks:

> Which doctor loses more patients of comparable severity?

An even better investigator asks:

> How did the patients come to be assigned to each doctor in the first place?

That third question takes us towards an entire field called **causal inference**.

And this is where I want to stretch you slightly beyond today's main lesson.

---

## 8. The uncomfortable part: Which set of numbers should you believe?

You might now be tempted to adopt a rule:

*Always break down aggregate data into smaller groups. The smaller groups reveal the truth.*

Unfortunately, that rule would be wrong.

Sometimes the aggregate comparison is more appropriate. Sometimes the subgroup comparison is more appropriate.

It depends on the question you're trying to answer and the relationships between the variables.

Return to our payroll example.

Imagine three people asking you three different questions.

| Person | Question |
|---|---|
| Payroll manager | How many corrections must my team actually handle? |
| Software evaluator | Did correction rates improve for comparable types of timesheets? |
| Finance director | Did purchasing this software save the company money? |

The first person needs the actual overall workload.

The second needs a comparison that accounts for workforce composition.

The third needs considerably more information, including labour costs, software expenses, processing time and what would probably have happened without the software.

All three people are looking at the same organisation.

All three need different analyses.

This is a principle worth carrying into almost every intellectual field:

**There is no universally correct statistic independent of the question being asked.**

And even the right statistic might not be sufficient to establish causation.

Perhaps the payroll team received additional training at the same time the software was introduced. Perhaps a particularly effective supervisor joined the team. Perhaps attendance policies changed.

The rates improved after implementation.

That does not, by itself, prove that they improved because of implementation.

We'll explore that distinction in a future article.

---

## 9. Your investigation

Now it's your turn. These aren't memory tests. I'm interested in how you reason.

### Case A — The salary announcement

A company announces that its average monthly salary increased from ₱28,000 to ₱32,000.

However:

- No existing employee received a salary increase.
- Nobody's individual salary changed.
- The company did not miscalculate its figures.

**Question 1:** Give me at least two possible explanations for how this happened.

**Question 2:** If you were an employee representative, what additional figures would you request before accepting the company's announcement as evidence that employees were better off?

### Case B — The hospital

Two hospitals publish the following treatment outcomes.

| Patient condition | Hospital A | Hospital B |
|---|---:|---:|
| Mild cases: recovery rate | 95% | 90% |
| Severe cases: recovery rate | 60% | 50% |

Hospital A treats 100 mild cases and 900 severe cases.

Hospital B treats 900 mild cases and 100 severe cases.

**Question 3:** Which hospital has the higher overall recovery rate?

**Question 4:** If someone you loved became severely ill, which hospital would you prefer, based on the information available? What assumptions would you have to make?

### Case C — The difficult question

Return to the payroll software.

Suppose you discover that the software itself made it possible for the hotel to introduce more variable shifts. It was specifically purchased to support that change.

In other words, the workforce composition didn't change independently of the software. The software helped cause it.

**Question 5:** Would it still be entirely fair to remove the effect of the changing workforce composition when evaluating the software's success?

There isn't a simple yes-or-no answer here.

This last question deliberately takes you a little beyond what I've taught you today. Try to work through it using your own thinking.

---

## 10. A small experiment for tomorrow's working life

The next time you encounter a report showing a substantial increase or decrease, pause before looking for a formula error.

Ask yourself:

1. What exactly is the denominator?
2. Has the population being measured changed?
3. Are different groups being combined?
4. What would happen if I held their proportions constant?
5. What question is this number actually capable of answering?

You don't need to perform a full statistical analysis every time.

The goal is to develop a new intellectual reflex.

---

## Sources and further reading

These are the foundations behind today's article. You don't need to read all of them, but they're available for you to investigate independently.

### 1. The original statistical paper

**Simpson, E. H. (1951).** “The Interpretation of Interaction in Contingency Tables.” *Journal of the Royal Statistical Society: Series B*, 13(2), 238–241.

[Read the paper via its DOI](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

The historical paper associated with the naming of Simpson's paradox.

### 2. The Berkeley admissions investigation

**Bickel, P. J., Hammel, E. A., & O'Connell, J. W. (1975).** “Sex Bias in Graduate Admissions: Data from Berkeley.” *Science*, 187(4175), 398–404.

[Read the original research in Science](https://doi.org/10.1126/science.187.4175.398)

The primary source for the university admissions case.

### 3. The philosophical and causal implications

**Stanford Encyclopedia of Philosophy — Simpson's Paradox.**

[Read the article](https://plato.stanford.edu/entries/paradox-simpson/)

This is the most intellectually demanding of today's recommendations. It examines why mathematics alone cannot always tell us whether an aggregated or disaggregated comparison is appropriate.

### 4. Standardisation in public health

**US Centers for Disease Control and Prevention — Age Adjustment.**

[Read about age-adjusted rates](https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm)

An explanation of how public health researchers account for differences in population age structures.

### 5. The educational framework behind our series

**Vygotsky, L. S. (1978).** *Mind in Society: The Development of Higher Psychological Processes*. Harvard University Press. Particularly Chapter 6, “Interaction Between Learning and Development.”

[View the book at Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

The foundational account of the Zone of Proximal Development that will guide our learning together.

---

## Your learning record

| | |
|---|---|
| **Article** | 001 |
| **Existing knowledge used** | Percentages, spreadsheet calculations, payroll reporting |
| **New concepts introduced** | Simpson's paradox, composition effects, direct standardisation |
| **Reasoning skill being developed** | Distinguishing changes in performance from changes in population composition |
| **Concepts at the next edge** | Confounding, counterfactuals, causal inference |
| **Mastery status** | Introduced — awaiting your reasoning |
| **Difficulty calibration** | Initial baseline |

I'll use your answers to decide how much mathematical, conceptual and philosophical complexity to introduce next. If you find the arithmetic effortless but the causal questions challenging, for example, we'll spend less time on calculation and more time on the architecture of explanations.

And we won't stay in statistics indefinitely. Some days, the intellectual distance between your familiar world and our subject will be much greater.

---

### One thought to carry with you today

You have probably spent a considerable portion of your professional life making sure that numbers are correct.

Today's lesson is about the next level of responsibility.

**Making sure that the story those numbers are being used to tell is justified.**

Those are two different skills.

The second is considerably rarer.

---

When you're ready, send me your answers to the five questions — even tentative answers, and especially the parts you're unsure about. You don't need to look anything up.

What interests me most isn't whether you get them right.

It's where your thinking takes you before you need help.
