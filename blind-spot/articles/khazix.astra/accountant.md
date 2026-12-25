I love this idea. Let's make it a daily, personalised education that grows in response to how you think, rather than a collection of interesting facts.

I'll use **Vygotsky's Zone of Proximal Development (ZPD)** as the guiding principle: the distance between what you can already understand independently and what you can understand with a little intellectual scaffolding.

From what I know about you, you already have several strong foundations:
- **Numerical reasoning:** You work with payroll for 740 employees, tax computations, statutory benefits and spreadsheets.
- **Systems thinking:** You understand how small administrative changes can affect hundreds of people.
- **Practical economics:** You regularly navigate financial commitments, competing priorities and real-world trade-offs.
- **Deductive reasoning:** Your enjoyment of Agatha Christie, particularly Miss Marple, suggests you appreciate patterns, human behaviour and the distinction between appearances and reality.

We'll use those foundations as bridges into less familiar territory.

### How your daily articles will work

Each article will include:

- **A familiar starting point** connected to something you already understand.
- **One central intellectual concept** just beyond your current knowledge.
- **A case or puzzle** that makes you think before I explain.
- **Connections across disciplines**, including mathematics, psychology, economics, philosophy, science and history.
- **A transferable mental model** you can use outside the article.
- **Credible, checkable sources** for further exploration.
- **Three specific comprehension questions** with objectively correct answers.

I'll use your answers to calibrate subsequent articles. If something comes easily, we'll increase the complexity. If something doesn't quite click, we'll approach it from another direction.

I'll also maintain a learning record within our conversation so we can build on previous lessons rather than unnecessarily repeat them.

One practical limitation: I can't independently initiate a new message every morning from this chat. But whenever you return and say **“Today's article,”** we can continue from where we left off, using the learning history available to me.

Let's begin.

---

# Day 1 | When Every Number Is Correct, but the Conclusion Is Wrong

*25 December 2026 · Approximately 8 minutes*

**Fields:** Statistics × Business Management × Medicine × Philosophy of Knowledge  
**Central concept:** Simpson's Paradox  
**Difficulty:** 3/10 — Initial calibration  
**Today's intellectual stretch:** Moving from calculating numbers correctly to questioning what those numbers actually establish.

---

## 1. The puzzling payroll report

Imagine that your hotel group's management has introduced a programme to reduce excessive overtime.

After two months, you're asked to prepare a report comparing November and December.

For simplicity, let's consider two hotels and 400 employees.

Hotel A is a business hotel with relatively predictable demand. Hotel B is a resort where employees frequently work overtime.

You prepare the following spreadsheet.

### November

| Hotel | Employees | Employees working excessive overtime | Rate |
|---|---:|---:|---:|
| Hotel A | 100 | 10 | 10% |
| Hotel B | 300 | 90 | 30% |
| **Total** | **400** | **100** | **25%** |

### December

| Hotel | Employees | Employees working excessive overtime | Rate |
|---|---:|---:|---:|
| Hotel A | 300 | 42 | 14% |
| Hotel B | 100 | 32 | 32% |
| **Total** | **400** | **74** | **18.5%** |

Your general manager looks at the report and says:

> “Excellent! We've reduced excessive overtime from 25% to 18.5%. The programme is working.”

But then you notice something strange.

At Hotel A, excessive overtime **increased** from 10% to 14%.

At Hotel B, excessive overtime **increased** from 30% to 32%.

Yet across the entire group, excessive overtime **decreased** from 25% to 18.5%.

Nothing is wrong with your spreadsheet. There are no duplicate employee numbers, incorrect formulas, missing records or rounding errors.

Every number is correct.

**How can the company improve when every individual hotel gets worse?**

Pause here for a moment. Try to explain it to yourself before continuing.

---

## 2. The hidden variable

Look again, but this time ignore the overtime figures entirely.

Look only at the distribution of employees.

| Hotel | November workforce | December workforce |
|---|---:|---:|
| Hotel A — Lower overtime | 25% | 75% |
| Hotel B — Higher overtime | 75% | 25% |

The company's workforce composition has changed dramatically.

In November, most employees worked at the hotel where excessive overtime was common.

In December, most employees worked at the hotel where excessive overtime was relatively uncommon.

That shift was powerful enough to overwhelm the deterioration within both hotels.

What you've just encountered is called **Simpson's Paradox**.

It occurs when a statistical relationship observed within separate groups reverses direction when those groups are combined.

The phenomenon is named after British statistician Edward H. Simpson, who published an influential paper describing it in 1951, although earlier statisticians had already identified related phenomena.

The important point is that this is not a computational error.

It is a property of how aggregated data behaves.

And you can encounter it almost anywhere.

---

## 3. The mathematics hiding inside an ordinary average

You're probably already comfortable with weighted averages, even if you don't consciously think about them in those terms.

Suppose someone asks for the average overtime rate across the two hotels in November.

A simple average gives:

\[
\frac{10\%+30\%}{2}=20\%
\]

But you know that isn't the company's actual employee-level overtime rate because the hotels have different numbers of employees.

Instead, you calculate:

\[
(0.25\times10\%)+(0.75\times30\%)=25\%
\]

In December:

\[
(0.75\times14\%)+(0.25\times32\%)=18.5\%
\]

Notice that **two different things are changing simultaneously**:

1. The overtime rates within each hotel.
2. The proportion of employees working at each hotel.

The final number reflects both changes.

This distinction is enormously important.

Whenever you observe a changing average, the average might be changing because:

- The individuals or groups are behaving differently.
- The population being measured is different.
- Both are happening at once.

The first is sometimes called a **within-group effect**. The second is a **composition effect**.

Your overall figure doesn't automatically tell you which is responsible.

---

## 4. How to interrogate the numbers

Suppose your general manager asks a more sophisticated question:

> “What would December's excessive overtime rate have been if our workforce distribution had remained the same as November's?”

This is a different type of question.

Instead of asking what actually happened, you're asking what the figures would look like under a hypothetical condition.

Let's hold the workforce distribution constant and change only the overtime rates.

| Hotel | Fixed workforce | December rate | Expected excessive overtime cases |
|---|---:|---:|---:|
| Hotel A | 100 | 14% | 14 |
| Hotel B | 300 | 32% | 96 |
| **Total** | **400** | | **110** |

The adjusted December rate is:

\[
\frac{110}{400}=27.5\%
\]

Now compare the results.

| Measure | November | December | Change |
|---|---:|---:|---:|
| Actual overall rate | 25% | 18.5% | −6.5 percentage points |
| Rate using November's workforce distribution | 25% | 27.5% | +2.5 percentage points |

The conclusion changes completely.

Under a consistent workforce composition, overtime rates have deteriorated.

This technique is called **standardisation**: comparing populations using a common distribution so that a difference in composition doesn't obscure the comparison you're interested in.

You could implement it in Excel using `SUMPRODUCT`.

If the November employee counts are in `B2:B3` and December's overtime rates are in `F2:F3`, the formula would be:

```excel
=SUMPRODUCT(B2:B3,F2:F3)/SUM(B2:B3)
```

You already possess the technical skills to perform a statistical adjustment used by epidemiologists and public health researchers.

What's new is knowing **why and when to perform it**.

---

## 5. What your payroll spreadsheet has in common with medicine

Imagine comparing two hospitals.

Hospital A has a higher patient mortality rate than Hospital B.

Which hospital provides better treatment?

Your instinct might be Hospital B.

But suppose Hospital A is a specialist referral centre that receives critically ill patients, while Hospital B primarily handles routine medical cases.

The overall mortality rates may tell you more about the patients admitted than the quality of treatment provided.

This is one reason medical researchers use techniques such as age standardisation and risk adjustment.

For instance, a country with excellent healthcare but an elderly population could have a higher crude death rate than a country with poorer healthcare but a much younger population.

The US Centers for Disease Control and Prevention explains how age adjustment allows death rates to be compared across populations with different age distributions.

The underlying mathematics is remarkably similar to what you just did with the hotels.

| Payroll analysis | Public health analysis |
|---|---|
| Hotel | Age group |
| Employee population | Resident population |
| Excessive overtime rate | Mortality rate |
| Workforce distribution | Age distribution |
| Adjusted overtime rate | Age-adjusted mortality rate |

Different professions. Different terminology. Same mathematical reasoning.

This is one of the most valuable things about developing a broad education: once you understand a sufficiently fundamental concept, you begin recognising it in places where you never expected it to apply.

---

## 6. A real-world case that surprised researchers

In 1973, the University of California, Berkeley, examined graduate admissions data.

The aggregate figures appeared to show a substantial disadvantage for women.

| Applicants | Number applying | Admission rate |
|---|---:|---:|
| Men | 8,442 | 44% |
| Women | 4,321 | 35% |

At first glance, this looked like compelling evidence of discrimination in admissions.

However, when researchers examined applications at the departmental level, the picture changed substantially.

Women had disproportionately applied to departments with lower acceptance rates. Men had disproportionately applied to departments with higher acceptance rates.

The researchers found that the aggregate disparity did not reflect a corresponding general pattern of discrimination against women in departmental admissions decisions.

Their findings were published in *Science* in 1975.

But here's where the intellectual difficulty increases.

**Does that mean discrimination was absent from the entire educational system?**

Not necessarily.

Perhaps men and women were encouraged towards different academic disciplines. Perhaps earlier educational experiences influenced their choices. Perhaps departments had different funding opportunities or capacities.

The admissions data alone couldn't settle those questions.

Correcting one misleading interpretation doesn't automatically establish the opposite interpretation.

That brings us to a deeper principle.

---

## 7. The philosophical problem: Which number is the truth?

Return to our hotel example.

Which statement is true?

**Statement A:** The percentage of employees working excessive overtime decreased.

**Statement B:** Excessive overtime became more common within both hotels.

**Statement C:** After adjusting for workforce composition, excessive overtime increased.

All three are true.

They simply answer different questions.

| Question | Appropriate measure |
|---|---|
| What percentage of employees experienced excessive overtime this month? | Actual overall rate |
| Did individual hotels improve? | Hotel-specific rates |
| How did rates change under a consistent workforce distribution? | Standardised rate |
| Did management's programme cause an improvement? | Requires additional causal evidence |

That final row is particularly important.

Even if excessive overtime increased within both hotels, we cannot automatically conclude that management's programme failed.

Perhaps December's holiday demand would have pushed overtime even higher without the programme.

We don't know what would have happened in its absence.

That missing alternative reality is known as a **counterfactual**, a concept we'll explore more deeply in a future article.

For now, remember:

> **A correct calculation can answer the wrong question perfectly.**

Much of advanced analytical thinking consists not of performing more difficult calculations, but of identifying precisely which question a calculation answers.

---

## 8. Think like Miss Marple

Miss Marple often solves mysteries by recognising that seemingly unrelated behaviours share an underlying pattern.

She doesn't merely collect more facts. She reorganises the facts she already has.

Imagine a village where reported thefts have fallen dramatically.

Everyone congratulates the new police inspector.

But Miss Marple discovers that most of the village's wealthy residents have temporarily moved away, leaving fewer occupied houses containing valuable possessions.

The theft figures are accurate.

The inspector's explanation, however, may not be.

The distinction between the observation and its explanation is exactly what we're developing today.

A good analyst, like a good detective, asks:

- What changed besides the thing we're measuring?
- Are we comparing equivalent populations?
- What information disappeared when the data was summarised?
- What alternative explanation fits the same evidence?

Statistics and detective fiction have more in common than you might expect.

Both involve reasoning from incomplete evidence while resisting an attractive but premature conclusion.

---

## 9. Your new mental model

Whenever somebody presents you with an impressive improvement or an alarming deterioration in an average, remember these four questions.

### The composition check

| Step | Ask yourself |
|---|---|
| **1. Identify** | What exactly is being averaged? |
| **2. Disaggregate** | What meaningful subgroups exist underneath the average? |
| **3. Compare** | Have the proportions of those subgroups changed? |
| **4. Standardise** | Would the conclusion survive if the proportions stayed constant? |

You can use this when analysing:

- Average employee salaries.
- Staff turnover.
- Gender pay gaps.
- Hotel guest satisfaction.
- Average room rates.
- National unemployment figures.
- Household income statistics.
- Wedding suppliers' average package prices.
- Investment performance.
- Medical treatment outcomes.

One caution: breaking data into subgroups isn't automatically better. Which variables you should adjust for depends on the question you're trying to answer and, especially for causal questions, how those variables relate to one another.

That is a more advanced layer we'll eventually reach.

---

## 10. A small experiment for your next workday

The next time you prepare a monthly payroll comparison, choose one aggregate figure you already calculate.

It might be:

- Average basic salary.
- Average overtime hours.
- Average deductions.
- Percentage of employees receiving overtime pay.
- Average gross pay per employee.

Calculate it three ways:

1. Across the entire organisation.
2. Separately for each hotel.
3. Using the previous month's employee distribution as fixed weights.

You don't need to change an official report or share confidential employee data. This can simply be a private analytical exercise using aggregate figures.

See whether the story changes.

Even if you don't discover a Simpson's Paradox, you'll have practised distinguishing operational changes from workforce composition changes.

That's the skill that matters.

---

## Sources and further reading

These are real sources you can check, ranging from introductory explanations to original research.

### 1. Simpson's Paradox — Stanford Encyclopedia of Philosophy

[Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/)

A thorough examination of the paradox, its implications for causal reasoning and why deciding whether to aggregate or disaggregate is not always straightforward.

**Recommended reading level:** Intermediate to advanced.

### 2. Edward H. Simpson's original paper (1951)

[The Interpretation of Interaction in Contingency Tables](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

Published in the *Journal of the Royal Statistical Society: Series B*, Volume 13, Issue 2, pages 238–241.

The original paper associated with the modern name of the paradox.

**Recommended reading level:** Advanced; optional for now.

### 3. The Berkeley admissions study (1975)

[Bickel, Hammel and O'Connell — Sex Bias in Graduate Admissions: Data from Berkeley](https://doi.org/10.1126/science.187.4175.398)

Published in *Science*, Volume 187, Issue 4175, pages 398–404.

The actual research behind the university admissions example.

**Recommended reading level:** Intermediate.

### 4. Age adjustment in public health

[CDC — Age Adjustment](https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm)

An explanation of how standard populations are used to make meaningful statistical comparisons.

**Recommended reading level:** Accessible.

### 5. The learning method behind this series

[Vygotsky — Mind in Society: The Development of Higher Psychological Processes](https://www.hup.harvard.edu/books/9780674576292)

Published by Harvard University Press in 1978. Chapter 6 discusses the relationship between learning and development, including the Zone of Proximal Development.

---

## Your learning record

| | Day 1 |
|---|---|
| **Previously established skills** | Percentages, spreadsheets, payroll analysis |
| **New central concept** | Simpson's Paradox |
| **Supporting concepts** | Composition effects, standardisation, weighted averages |
| **Concept introduced for later study** | Counterfactual reasoning |
| **Thinking skill being developed** | Distinguishing observations from explanations |
| **Mastery status** | Awaiting assessment |
| **Difficulty calibration** | Pending your answers |

---

# Your three questions

Try to answer these without rereading the article if you can. You may use a calculator or Excel for the second question. I'm testing your reasoning, not your mental arithmetic.

### Question 1 — Recognising the principle

A hotel group's average salary increases from ₱24,000 to ₱27,000.

However, the average salary within every individual job category decreases.

Which explanation could account for both observations being true?

**A.** It is mathematically impossible unless there is an error.  
**B.** The proportion of employees in higher-paying job categories increased.  
**C.** The proportion of employees in lower-paying job categories increased while everything else remained unchanged.  
**D.** The company must have increased every employee's salary.

### Question 2 — Applying the principle

A company has the following absenteeism rates.

| Department | January employees | January absence rate | February employees | February absence rate |
|---|---:|---:|---:|---:|
| Administration | 200 | 5% | 800 | 6% |
| Operations | 800 | 15% | 200 | 17% |

Using **January's employee distribution as the fixed weights**, what is February's standardised absence rate, and by how many percentage points did it increase or decrease compared with January?

### Question 3 — Understanding the limits of evidence

A company introduces a new attendance incentive. Its overall absence rate subsequently falls, but its standardised absence rate rises.

Based solely on those facts, which conclusion is justified?

**A.** The incentive definitely caused attendance to improve.  
**B.** The incentive definitely caused attendance to deteriorate.  
**C.** The overall absence rate fell, but the figures alone cannot establish what effect the incentive caused.  
**D.** The standardised absence rate must be incorrect because it contradicts the overall rate.

---

Reply with your three answers. I'll mark them, explain any gaps, and use your performance to determine the appropriate intellectual stretch for Day 2.

**The objective isn't to accumulate facts. It's to gradually change what you're capable of noticing, questioning and understanding on your own.**
