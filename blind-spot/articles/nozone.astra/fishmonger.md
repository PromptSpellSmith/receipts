I love this idea. I'd like to make this a daily education built around you — not a school curriculum, but a way of expanding the territory in which you feel comfortable thinking for yourself.

You already have a great deal of practical knowledge. You make judgments about quality, negotiate prices, manage perishable stock, teach other people, and recognise patterns that someone who has only read about fish would probably miss. You also have a relationship with music, language and memory through the guitar.

Those are excellent starting points for exploring statistics, biology, economics, philosophy, physics, history, psychology and more.

### How we'll do it

- **One article a day**, taking approximately 8–12 minutes to read.
- **Just beyond your current understanding.** I won't confuse unfamiliarity with inability.
- **Real sources**, including scientific papers, universities and reputable institutions.
- **Connections between different fields**, so that knowledge learned in one place becomes useful somewhere else.
- **Three questions at the end**, with definite answers, to check understanding rather than memory.
- **An evolving learning record**, so we can build on previous articles instead of repeating them.

Your answers will help me decide when to increase the difficulty, when to approach something from another direction and when you're ready for a more complex idea.

I can't independently send you a message every morning from this chat, but whenever you write **“Today's article”**, we'll continue the series. I'll keep track of our progress here.

Let's begin.

---

# The Moving Edge
### Article 001 · Friday, 25 December 2026

# When the numbers tell the truth and still deceive you

*How a mathematical discovery can change the way you buy fish, read the news and judge medical treatments.*

**Fields:** Mathematics · Statistics · Economics · Scientific reasoning  
**Reading time:** 9 minutes  
**Difficulty:** 2/5 — introductory, with a challenging conclusion  
**Today's central idea:** Simpson's paradox

---

## 1. Two boats arrive at the port

Imagine that you have been buying fish from two boats for several weeks.

We'll call them *Esperanza* and *Victoria*.

You've been keeping careful records because you want to establish which boat supplies the highest proportion of fish in excellent condition.

You inspect the eyes, the gills, the firmness of the flesh — everything you normally look at — and record the results.

At the end of the month, you have the following figures.

| Boat | Fish inspected | Excellent condition | Percentage |
|---|---:|---:|---:|
| Esperanza | 110 | 94 | 85.5% |
| Victoria | 110 | 38 | 34.5% |

The difference is enormous.

If you were deciding which boat deserved more of your business, the answer would appear obvious.

**Esperanza.**

Now I'm going to tell you something that seems impossible.

Victoria performed better than Esperanza for **every individual species of fish** you bought.

Not occasionally. Not on average across several months.

In exactly the same records you have just seen.

How can that be?

Before continuing, spend a moment trying to imagine an explanation. There are no dishonest fishermen, no recording mistakes and no incorrect calculations.

---

## 2. The information hidden inside the total

Suppose you bought only two species during this period: reineta and jurel.

Let's separate the records.

For this imaginary example, the reineta deliveries generally arrived in better condition than the jurel deliveries. This is an assumption for our exercise, not a claim about the species themselves.

### Reineta

| Boat | Inspected | Excellent | Percentage |
|---|---:|---:|---:|
| Esperanza | 100 | 90 | 90% |
| Victoria | 10 | 10 | **100%** |

Victoria wins.

### Jurel

| Boat | Inspected | Excellent | Percentage |
|---|---:|---:|---:|
| Esperanza | 10 | 4 | 40% |
| Victoria | 100 | 30 | 30% |

Wait — Esperanza wins here. Let's adjust our original example to construct the genuine paradox, while keeping the original totals unchanged.

### The complete, correct breakdown

| Species | Esperanza | Victoria |
|---|---:|---:|
| Reineta | 90 of 100 (90%) | 10 of 10 (**100%**) |
| Jurel | 4 of 10 (40%) | 28 of 100 (28%) |

Those totals cannot produce the reversal with this particular distribution. Instead, let's use the following consistent set of records:

| Species | Esperanza | Victoria |
|---|---:|---:|
| Reineta | 90 of 100 (90%) | 10 of 10 (**100%**) |
| Jurel | 2 of 10 (20%) | 30 of 100 (**30%**) |
| **Combined** | **92 of 110 (83.6%)** | **40 of 110 (36.4%)** |

Now look carefully.

- For reineta, Victoria is better.
- For jurel, Victoria is better.
- For all the fish combined, Esperanza is better.

All three statements are mathematically true.

This phenomenon is called **Simpson's paradox**.

It is named after the British statistician Edward H. Simpson, who described it in a scientific paper published in 1951, although earlier researchers had also encountered the phenomenon.

It is one of the most surprising discoveries in statistics because it shows that combining accurate information can reverse the conclusion you draw from it.

[Source: Edward H. Simpson, *The Interpretation of Interaction in Contingency Tables*, 1951](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

---

## 3. Where is the trick?

There is no trick. There is a hidden difference in the composition of the two boats' deliveries.

Look at what each boat supplied.

```text
ESPERANZA
Reineta  ████████████████████  100
Jurel    ██                     10

VICTORIA
Reineta  ██                     10
Jurel    ████████████████████  100
```

Esperanza supplied mostly the fish that, in our example, tended to arrive in excellent condition.

Victoria supplied mostly the fish that tended to arrive in poorer condition.

Victoria was performing better at both tasks, but it was doing much more of the difficult task.

The overall percentage was measuring two things at once:

1. How well each boat performed.
2. What mixture of fish each boat supplied.

You thought you were measuring only the first.

That is the heart of the paradox.

### A concept worth keeping: the weighted average

Suppose someone tells you that a boat has two quality rates:

- Reineta: 90%
- Jurel: 20%

You might be tempted to calculate the average like this:

\[
(90+20)\div2=55\%
\]

But that would only represent the overall quality rate if you bought equal quantities of both species.

If you buy 100 reineta and only 10 jurel, the reineta result carries ten times as much weight.

The actual calculation is:

\[
\frac{(100\times0.90)+(10\times0.20)}{110}
\]

Which gives us:

\[
\frac{92}{110}=83.6\%
\]

A **weighted average** takes into account not only the values being averaged, but how much each value contributes to the whole.

You probably already use this principle without giving it a mathematical name whenever you calculate the average cost per kilogram of fish purchased at different prices.

The mathematics describes something your practical experience may already have taught you.

---

## 4. This actually happened at a famous university

In 1973, researchers examined graduate admissions at the University of California, Berkeley.

Among applicants, approximately:

| Applicants | Admission rate |
|---|---:|
| Men | 44% |
| Women | 35% |

At first glance, the figures suggested that women were being treated unfairly during admissions.

But researchers examined the individual university departments.

The picture changed considerably.

Women had disproportionately applied to departments that were much harder to enter. Men had applied more frequently to departments with higher admission rates.

When researchers accounted for the departments, the evidence of systematic discrimination in the admissions decisions largely disappeared. Some departments actually showed a small advantage for women.

The research was published in the scientific journal *Science* in 1975.

[Source: Bickel, Hammel & O'Connell, *Sex Bias in Graduate Admissions: Data from Berkeley*, Science, 1975](https://doi.org/10.1126/science.187.4175.398)

But there is a deeper question here.

**Does this prove that women faced no inequality?**

No.

It tells us something more limited: the overall admission figures alone were not sufficient to establish discrimination by the people making departmental admission decisions.

There could still have been inequalities affecting which subjects women were encouraged to study, which careers were available to them, or which departments received funding.

Notice the distinction.

A good scientist does not simply replace one sweeping conclusion with another.

A good scientist learns to say precisely what the evidence establishes — and what it does not.

---

## 5. The same problem can appear in medicine

Imagine two hospitals treating patients with the same disease.

Hospital A has a mortality rate of 8%.

Hospital B has a mortality rate of 15%.

Which hospital would you choose?

Your first instinct might be Hospital A.

But suppose Hospital B is the specialist hospital to which the most seriously ill patients are transferred from the entire region.

Hospital A treats mostly uncomplicated cases.

Hospital B might actually be better at keeping both mildly ill and severely ill patients alive, while still having a higher overall mortality rate.

This is one reason researchers use methods called **risk adjustment** when comparing healthcare outcomes.

They try to account for differences in the patients being treated, rather than attributing every difference in outcomes to the quality of the hospital.

[Source: US Centers for Medicare & Medicaid Services — Risk Adjustment in Quality Measurement](https://mmshub.cms.gov/measure-lifecycle/measure-specification/develop-specification/risk-adjustment)

There is an important human lesson here, too.

Sometimes the person with the worst apparent results is the person being entrusted with the most difficult work.

Numbers alone do not necessarily reveal that.

---

## 6. Bringing it back to your stall

Imagine that you and your cousin are comparing how much fish each of you had to discard over a month.

| Person | Percentage discarded |
|---|---:|
| You | 7% |
| Your cousin | 4% |

Does that mean your cousin is better at preserving fish?

Possibly.

But before accepting that conclusion, you should investigate several things.

- Did you handle the same species?
- Did you receive fish at the same initial level of freshness?
- Did you work on equally hot days?
- Did you handle similar quantities?
- Did one of you receive more of the stock left over from the previous day?

Each of these could influence the result.

In statistics, a factor that distorts the relationship you are trying to understand can sometimes be a **confounding variable**.

For example, if you consistently handle older stock, and older stock is more likely to spoil, the age of the stock can confound a comparison between your performance and your cousin's.

You are no longer comparing like with like.

This is one of the fundamental problems that scientific experiments are designed to overcome.

---

## 7. The more difficult question: which percentage should you trust?

Let's return to the two boats.

| Species | Esperanza | Victoria |
|---|---:|---:|
| Reineta | 90% | 100% |
| Jurel | 20% | 30% |
| Overall | **83.6%** | **36.4%** |

You might now think that the overall percentages are misleading and should always be ignored.

That would be another mistake.

**The correct figure depends on the question you are asking.**

### Question A: Which boat supplied the highest proportion of excellent fish last month?

Esperanza.

The overall figures answer this question correctly.

### Question B: Which boat had the better observed quality rate for each individual species?

Victoria.

The separate figures answer this question correctly.

### Question C: Which boat should you buy from next month if you intend to buy equal quantities of both species?

Assuming the observed rates continue, let's calculate it.

#### Esperanza

- 100 reineta → 90 excellent.
- 100 jurel → 20 excellent.
- Total → 110 excellent out of 200.

**Expected quality rate: 55%.**

#### Victoria

- 100 reineta → 100 excellent.
- 100 jurel → 30 excellent.
- Total → 130 excellent out of 200.

**Expected quality rate: 65%.**

Victoria would be the better choice under those assumptions.

We have done something statisticians call **standardisation**: we have compared the two boats using the same mixture of species.

There is still uncertainty, of course. Inspecting only ten reineta from Victoria is not enough to establish that its true quality rate is 100%. We will eventually explore how scientists measure that uncertainty.

But for today, the important thing is this:

> A number cannot tell you which question it is capable of answering. You have to decide that yourself.

That is where mathematical reasoning meets philosophy.

[Further reading: Stanford Encyclopedia of Philosophy — Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/)

---

## 8. A new habit for reading the world

From today onwards, whenever you encounter a surprising comparison, particularly in the news, ask yourself three things.

### ① What has been grouped together?

Different ages? Different incomes? Different products? Different levels of difficulty?

### ② Are the groups composed in the same proportions?

Two populations of equal size can have completely different characteristics.

### ③ What would happen if we compared them under the same conditions?

Would the difference remain? Would it disappear? Could it actually reverse?

You can apply these questions to wages, crime statistics, school results, medical treatments, inflation, business performance and even football.

Not every statistical comparison suffers from Simpson's paradox. But knowing that it is possible makes you a much more difficult person to mislead.

---

## The idea to take away

If you remember only one sentence from today, make it this one:

**A difference in results can come from a difference in performance, a difference in the mixture of cases, or both.**

Learning to distinguish those possibilities is one of the foundations of scientific thinking.

---

## Sources and further reading

These are real publications and resources you can consult. You don't need to understand every mathematical expression in the original papers to benefit from them.

| Source | What you'll find |
|---|---|
| [Simpson, 1951 — Original scientific paper](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x) | The mathematical phenomenon described by Simpson. |
| [University of California admissions study, 1975](https://doi.org/10.1126/science.187.4175.398) | The real investigation into admissions and sex bias. |
| [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/paradox-simpson/) | The deeper relationship between statistics, evidence and causality. |
| [CMS — Risk Adjustment](https://mmshub.cms.gov/measure-lifecycle/measure-specification/develop-specification/risk-adjustment) | How healthcare comparisons account for differences in patients. |
| [Simpson's paradox — Spanish-language introduction](https://es.wikipedia.org/wiki/Paradoja_de_Simpson) | An alternative explanation in Spanish, with additional examples. |

The fish and hospital examples in this article are constructed teaching examples, not empirical studies.

---

# Your learning record

| Area | Concept | Status |
|---|---|---|
| Statistics | Weighted averages | Introduced |
| Statistics | Simpson's paradox | Introduced |
| Scientific reasoning | Confounding variables | Introduced |
| Research methods | Standardisation | Introduced |
| Philosophy | What evidence can and cannot establish | Introduced |

I'll use your answers to distinguish what you've genuinely understood from what you've simply encountered.

---

# Your three questions

Try answering without looking back at the article. You can use a calculator.

### Question 1 — Understanding the mathematics

You buy:

- 20 kilograms of fish at $2,000 per kilogram.
- 80 kilograms of fish at $3,000 per kilogram.

What is the average price you paid per kilogram across the entire purchase?

**A.** $2,500  
**B.** $2,600  
**C.** $2,800  
**D.** $3,000

### Question 2 — Recognising the paradox

Two driving schools publish their examination results.

| Candidates | School A | School B |
|---|---:|---:|
| Experienced drivers who pass | 95% | 90% |
| Beginners who pass | 60% | 50% |
| Overall pass rate | 65% | 85% |

Assuming all the figures are correct, which school must have had a higher proportion of beginners among its candidates?

**A.** School A  
**B.** School B  
**C.** Both had the same proportion.  
**D.** It is mathematically impossible for these figures to be correct.

### Question 3 — Applying the principle independently

Two suppliers have the following rates of fish arriving in excellent condition.

| Species | Supplier A | Supplier B |
|---|---:|---:|
| Reineta | 80% | 90% |
| Jurel | 50% | 60% |

Next week, you intend to purchase exactly 70 reineta and 30 jurel from one supplier.

Assuming these rates continue, **how many more fish in excellent condition would you expect to receive by choosing Supplier B instead of Supplier A?**
