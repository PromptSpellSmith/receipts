I'd like to make this a kind of **personal, continuously evolving education for you** — one that starts from what you already know, but gradually takes you into intellectual territory you might never have thought to explore.

You already have a strong foundation in numerical reasoning, financial rules, attention to detail, practical problem-solving and managing competing constraints. You also enjoy mysteries, which tells me we can have some fun with evidence, deduction and misleading information.

But I don't want to confine you to subjects related to your work. Your existing knowledge will be our **starting point, not our boundary.**

## How your daily articles will work

Each article will take approximately 7–12 minutes to read and will include:

- **A central idea** worth remembering for years.
- **A case or puzzle** that makes you experience the problem before learning the explanation.
- **Guided reasoning** that encourages you to discover some of the answer yourself.
- **Connections between disciplines** — mathematics, psychology, economics, biology, philosophy, history, technology and more.
- **Real, checkable sources**, including original research where appropriate.
- **Three comprehension questions** with objectively correct answers.

I'll use your answers to calibrate subsequent articles. If something comes easily, we'll move faster. If you misunderstand something interesting, we'll investigate the underlying reasoning rather than simply repeat the lesson.

I'll also keep a running learning record within our available conversation history so we can build on previous concepts without unnecessarily repeating them.

One practical limitation: I can't independently initiate a new message each morning from this chat. But whenever you return, you can simply say **“Today's article”**, or send your answers to the previous one, and we'll continue.

Let's begin.

---

# THE MOVING EDGE
### Day 1 · December 25, 2026

# When every number is correct and the conclusion is wrong

**Today's fields:** Statistics × Causality × Medicine × Decision-making  
**Difficulty:** 3/10 — Initial calibration  
**Reading time:** 8 minutes  
**Core concept:** Simpson's paradox

---

## 1. A mystery in the payroll department

Imagine that your hotel group is considering replacing its payroll software.

Management has tested two systems, System A and System B, across several properties. Each system has processed exactly 1,000 payroll transactions.

The results arrive in your inbox.

| | System A | System B |
|---|---:|---:|
| Transactions processed | 1,000 | 1,000 |
| Transactions with errors | 37 | 23 |
| Error rate | 3.7% | 2.3% |

System B appears considerably better.

In fact, switching from A to B appears to reduce the error rate by approximately 38%.

Your CFO is ready to recommend System B.

But before signing off, you decide to investigate. You separate ordinary payroll transactions from complicated ones involving adjustments, retroactive payments, unpaid leave and other exceptions.

Here is what you discover.

### Ordinary transactions

| | System A | System B |
|---|---:|---:|
| Transactions | 100 | 900 |
| Errors | 1 | 18 |
| Error rate | **1%** | 2% |

System A is better.

### Complicated transactions

| | System A | System B |
|---|---:|---:|
| Transactions | 900 | 100 |
| Errors | 36 | 5 |
| Error rate | **4%** | 5% |

System A is better again.

Now put the findings together.

| Transaction type | System A | System B | Winner |
|---|---:|---:|---|
| Ordinary | 1% | 2% | A |
| Complicated | 4% | 5% | A |
| **Overall** | **3.7%** | **2.3%** | **B** |

Wait.

How can System A be better at **every individual category of work**, yet worse when all the work is combined?

There are no missing transactions. No incorrect formulas. No rounding tricks. Nobody has manipulated the records.

Every number is correct.

Take a moment to see whether you can explain what happened before continuing.

---

## 2. The hidden information inside an average

The answer lies not in the error rates themselves, but in the proportions of work each system received.

System A was given mostly difficult transactions.

System B was given mostly easy ones.

Visualize their workloads:

```text
SYSTEM A
Ordinary      ██                   10%
Complicated   ██████████████████   90%

SYSTEM B
Ordinary      ██████████████████   90%
Complicated   ██                   10%
```

When you calculate the overall error rate, you're actually calculating a **weighted average**.

For System A:

\[
(0.10 \times 1\%)+(0.90 \times 4\%)=3.7\%
\]

For System B:

\[
(0.90 \times 2\%)+(0.10 \times 5\%)=2.3\%
\]

The systems are being evaluated using different weights.

You thought you were measuring one thing:

> How good is each payroll system?

But the overall figures were measuring two things simultaneously:

- How good each system was.
- How difficult its assigned workload was.

And the second factor was powerful enough to reverse the apparent effect of the first.

This phenomenon is known as **Simpson's paradox**.

It occurs when a relationship observed within separate groups reverses or disappears when those groups are combined.

The phenomenon was discussed by statistician Edward H. Simpson in 1951, although earlier statisticians had already encountered related reversals.

It is one of the most important reasons why being able to calculate statistics is not the same as being able to interpret them.

---

## 3. How would you make the comparison fair?

Suppose you wanted to determine which system would perform better if installed across your entire hotel group.

You could give both systems the same hypothetical workload.

Let's say your actual payroll consists of:

- 80% ordinary transactions
- 20% complicated transactions

Assuming the category-specific error rates remain stable, what would happen?

### System A

| Type | Transactions | Error rate | Expected errors |
|---|---:|---:|---:|
| Ordinary | 800 | 1% | 8 |
| Complicated | 200 | 4% | 8 |
| **Total** | **1,000** | | **16** |

### System B

| Type | Transactions | Error rate | Expected errors |
|---|---:|---:|---:|
| Ordinary | 800 | 2% | 16 |
| Complicated | 200 | 5% | 10 |
| **Total** | **1,000** | | **26** |

Now we have a fairer comparison.

| | System A | System B |
|---|---:|---:|
| Expected error rate | **1.6%** | **2.6%** |

The apparent winner has changed.

System A would be expected to produce approximately 38% fewer errors than System B under this common workload.

The technique we just used is called **standardization**.

We took two populations with different compositions and recalculated their outcomes using the same reference population.

You have probably encountered the mathematical mechanics of this many times in spreadsheets. But the interesting part is what standardization allows us to do intellectually.

It lets us ask a question about a world that we have not actually observed:

> What would have happened if both systems had faced the same circumstances?

That is the beginning of an enormous field of knowledge known as **causal inference**.

---

## 4. A real case: The university accused of discrimination

In 1973, the University of California, Berkeley examined admission statistics for its graduate programs.

The overall figures appeared troubling.

| Applicants | Applications | Admission rate |
|---|---:|---:|
| Men | 8,442 | Approximately 44% |
| Women | 4,321 | Approximately 35% |

Men appeared to have a substantial admission advantage.

But researchers Peter Bickel, Eugene Hammel and J. William O'Connell investigated the admissions process more closely.

Something unexpected emerged.

The apparent disadvantage for women largely disappeared when admissions were examined department by department. Some departmental comparisons even favored women.

Why?

Women had disproportionately applied to departments that were more difficult to enter, regardless of the applicant's sex. Men had disproportionately applied to departments with higher admission rates.

Imagine a simplified university with two departments.

| Department | Male admission rate | Female admission rate |
|---|---:|---:|
| Engineering | 80% | 82% |
| Literature | 20% | 22% |

Women have a slightly higher admission rate in both departments.

But suppose most men apply to Engineering and most women apply to Literature.

The university-wide admission rate could still be substantially higher for men.

The Berkeley researchers published their findings in *Science* in 1975.

**Source:** [Bickel, Hammel & O'Connell — Sex Bias in Graduate Admissions: Data from Berkeley (1975)](https://doi.org/10.1126/science.187.4175.398)

### But there is a deeper question here.

Does this mean there was no discrimination anywhere in the system?

Not necessarily.

Perhaps women had been discouraged from pursuing certain subjects earlier in life. Perhaps social expectations influenced their applications. Perhaps some departments had structural barriers that existed long before the admissions committee received an application.

The statistics alone cannot settle those questions.

They can help distinguish between different questions:

- Were women treated differently **within the same department's admissions process**?
- Did women face disadvantages **somewhere along the entire educational pathway**?

Those aren't the same question.

And they might have different answers.

This is where statistics begins to overlap with philosophy.

**Before deciding which calculation is correct, you have to decide which question you are actually trying to answer.**

---

## 5. Why the best hospital might have the highest death rate

Now let's move into medicine.

Suppose Paolo needs an operation, and you have two hospitals to choose from.

You investigate their surgical mortality statistics.

| | Hospital A | Hospital B |
|---|---:|---:|
| Surgical mortality rate | 4.5% | 1.8% |

Hospital B looks safer.

But then you learn that Hospital A is a specialist referral center.

It receives patients with advanced illnesses, complicated medical histories and surgical cases that smaller hospitals cannot handle.

Hospital B primarily performs routine procedures on relatively healthy patients.

Suddenly, the mortality rates don't tell you enough.

Hospital A could conceivably be better at treating both healthy patients and seriously ill patients, yet still have a higher overall mortality rate.

This is why healthcare researchers use techniques such as **risk adjustment** when comparing medical providers.

They attempt to account for differences in the patients being treated, such as age, pre-existing conditions and illness severity.

Otherwise, you might accidentally reward hospitals for avoiding difficult patients and punish hospitals for accepting them.

That last sentence is worth thinking about.

### A measurement can change human behavior.

If hospital administrators are rewarded exclusively for achieving low unadjusted mortality rates, one way to improve their numbers might be to improve medical care.

Another way might be to avoid admitting patients who are likely to die.

Both strategies improve the measured statistic.

Only one necessarily improves healthcare.

This introduces another concept we'll explore in a future article: **Goodhart's law**, concerning what happens when a measurement becomes a target.

**Source:** [US Centers for Medicare & Medicaid Services — Risk Adjustment](https://mmshub.cms.gov/measure-lifecycle/measure-specification/risk-adjustment/overview)

---

## 6. The more advanced lesson: Don't always trust the smaller groups either

At this point, you might reasonably conclude:

> Whenever the overall statistics and the individual groups disagree, trust the individual groups.

Unfortunately, that rule would also be wrong.

This is where Simpson's paradox becomes genuinely intellectually interesting.

Consider two different hotel-management scenarios.

### Scenario A: Workload difficulty

You want to determine whether new payroll software reduces errors.

```text
Transaction difficulty
        │          │
        ▼          ▼
Software used    Error rate
        │          ▲
        └──────────┘
```

Suppose complicated transactions are deliberately assigned to the newer software.

Difficulty influences both which software is used and how likely an error is.

Researchers call this kind of variable a **confounder**.

Accounting for it can help you make a fairer comparison.

### Scenario B: Employee training

Now imagine you want to determine whether a new employee training program improves customer satisfaction.

The program improves employees' communication skills, which in turn improves how guests rate their stay.

```text
Training
    │
    ▼
Communication skills
    │
    ▼
Guest satisfaction
```

Suppose you compare trained and untrained employees who have exactly the same communication skills.

You might discover very little difference in their customer satisfaction ratings.

Would that prove the training was useless?

No.

You have controlled for the very mechanism through which the training works.

Communication skill, in this example, is a **mediator**.

By holding it constant, you may have removed the effect you were trying to measure.

| | Confounder | Mediator |
|---|---|---|
| What is it? | A common cause of the exposure and outcome | An intermediate step through which an effect occurs |
| Example | Transaction difficulty | Communication skills improved by training |
| When estimating the total effect | Generally account for it | Generally don't control for it |
| Risk | Mistaking an association for an effect | Hiding a genuine effect |

There is even a third kind of variable, called a **collider**, where accounting for it can create a misleading association that wasn't there originally.

We'll save that one for another day.

For now, remember this:

> More detailed data does not automatically produce a more truthful conclusion. You also need an understanding of how the variables influence one another.

This is why sophisticated statistical software cannot, on its own, replace knowledge of the real world.

**Source:** [Hernán & Robins — Causal Inference: What If (free textbook, Harvard University)](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

---

## 7. Think like Miss Marple

One of the things I think makes Miss Marple such an interesting detective is that she understands people's circumstances, relationships and motives.

She doesn't simply count suspicious events.

Imagine a detective discovers that a particular nurse was present during twice as many patient deaths as any other nurse.

A suspicious statistic.

But then the detective discovers that this nurse:

- Works more shifts than the others.
- Is regularly assigned to the most seriously ill patients.
- Is frequently called in during emergencies.

The observation hasn't changed.

Its meaning has.

A less careful detective might treat the statistic as evidence of guilt. A better detective would investigate what generated the statistic in the first place.

A modern statistician would call this understanding the **data-generating process**.

It is the collection of circumstances, decisions, mechanisms and relationships that produced the numbers you're looking at.

Whenever you encounter a surprising statistic, imagine that you're investigating a little mystery.

The spreadsheet is the witness statement.

It is not necessarily the whole story.

---

## 8. Something you can use immediately

The next time you encounter a comparison — whether it's about hotel performance, employee productivity, investment returns, household expenses or government policy — run through these five questions.

### The five-question comparison test

1. **What exactly is being compared?**  
   A total, an average, a rate or a probability?

2. **What is the denominator?**  
   Per employee? Per transaction? Per working hour? Per occupied room?

3. **Are the populations composed differently?**  
   Does one group have more difficult cases, older participants or larger establishments?

4. **What would happen under identical conditions?**  
   Could you recalculate the results using common weights?

5. **What caused the differences in composition?**  
   Are you dealing with a confounder, a mediator or something else?

The fifth question is the one that moves you beyond spreadsheet proficiency and into causal reasoning.

---

## The idea to keep

If you remember only one thing from today's article, make it this:

> **An average describes not only how well something performs, but also the circumstances in which it performed.**

Whenever two groups have different circumstances, an overall comparison can tell a very different story from the underlying reality.

And sometimes, the most dangerous statistics aren't the ones that are false.

They're the ones that are perfectly accurate but answer a different question from the one you think you're asking.

---

## Sources and further reading

These are real publications and educational resources you can use to check today's ideas.

| Source | What to look for |
|---|---|
| [Stanford Encyclopedia of Philosophy — Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/) | Why statistical reversals occur and why causality matters |
| [Simpson, E. H. (1951) — The Interpretation of Interaction in Contingency Tables](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x) | The original paper associated with the paradox's name |
| [Bickel et al. (1975) — Sex Bias in Graduate Admissions](https://doi.org/10.1126/science.187.4175.398) | The actual Berkeley admissions investigation |
| [National Cancer Institute — Age-Adjusted Rates](https://seer.cancer.gov/seerstat/tutorials/aarates/definition.html) | A practical application of statistical standardization |
| [Hernán & Robins — Causal Inference: What If](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/) | A deeper introduction to causal reasoning, available free |

The payroll, hospital and training examples in this article are illustrative scenarios constructed for this lesson, rather than reported research findings.

---

## Your learning record

| | |
|---|---|
| Article | 001 |
| Main concept | Simpson's paradox |
| Supporting concepts | Weighted averages, standardization, confounders, mediators |
| New intellectual skill | Distinguishing observed performance from underlying performance |
| Starting difficulty | 3/10 |
| Mastery | Awaiting your answers |

---

# Test your understanding

These three questions test different levels of understanding: recognition, calculation and causal reasoning. You can use a calculator or spreadsheet if you like.

### Question 1 — Spot the hidden problem

Two hotel properties report their annual employee turnover.

- Hotel A: 18%
- Hotel B: 12%

However, Hotel A has a much higher proportion of seasonal employees, who generally have higher turnover.

When examined separately, Hotel A has lower turnover among both permanent and seasonal employees than Hotel B.

Which statement is correct?

**A.** The figures must contain a mathematical error.  
**B.** Hotel B necessarily has better employee retention practices.  
**C.** Different proportions of seasonal employees can explain the reversal in overall turnover.  
**D.** Separating employees into categories makes the statistics invalid.

### Question 2 — Make a fair comparison

Two booking systems have the following cancellation rates:

| Booking type | System X | System Y |
|---|---:|---:|
| Domestic | 3% | 5% |
| International | 12% | 10% |

Your hotel expects next year's bookings to consist of **75% domestic and 25% international guests**.

Assuming these category-specific rates remain unchanged, calculate:

- The expected overall cancellation rate for System X.
- The expected overall cancellation rate for System Y.
- Which system would produce fewer cancellations?

### Question 3 — The deeper reasoning test

A company introduces a flexible working arrangement.

Suppose the following causal relationship is established:

```text
Flexible working
       ↓
Less commuting time
       ↓
More sleep
       ↓
Higher productivity
```

A researcher compares employees with and without flexible working arrangements but deliberately selects employees who get exactly the same amount of sleep.

The researcher wants to measure the **total effect** of flexible working on productivity.

What mistake has the researcher potentially made?

**A.** Failed to account for a confounder.  
**B.** Controlled for a mediator, potentially hiding part of the genuine effect.  
**C.** Used an incorrect mathematical average.  
**D.** Made no mistake, because controlling for more variables always produces a more accurate answer.
