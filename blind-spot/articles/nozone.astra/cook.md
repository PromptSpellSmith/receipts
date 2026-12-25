I'd like to turn this into your own personal daily journal of discovery. Something between a university seminar, a good magazine and a conversation with a teacher who knows when to stop explaining and let you think.

I'll use what you already know as a bridge into unfamiliar territory. Your experience in a large kitchen, your musical education, your knowledge of plants and food, and even the everyday decisions you make at home give us starting points for exploring surprisingly advanced ideas.

We'll travel between mathematics, psychology, medicine, economics, physics, history, philosophy, biology and other fields.

**Here's how we'll work:**

- **One substantial idea a day.** Not a collection of interesting but disconnected facts.
- **Progressive difficulty.** Your answers will help me judge whether to go deeper, change direction or introduce a more demanding concept.
- **Connections between disciplines.** Knowledge becomes much more powerful when you can transfer it from one field to another.
- **Real, checkable sources.** Including scientific papers, universities, books and reputable research institutions.
- **Three questions at the end.** These will test understanding rather than memory.
- **A learning record.** I'll keep track of what we've covered in our conversation so that we build on previous lessons rather than repeat them.

I can't independently send you a message every morning, but whenever you write **“Today's article”**, we'll continue the series. You can also simply send your answers from the previous day.

Let's begin.

---

# The Moving Edge
### Article №1 · Friday, 25 December 2026
**Mathematics · Medicine · Critical thinking**

# How the truth can reverse itself when you put all the facts together

*Reading time: 8–10 minutes*  
*Difficulty: 3/5 — accessible, but conceptually challenging*

Imagine that your hospital is testing two different methods of preparing meals.

Method A is the traditional system. Method B is a new system introduced by management.

After a month, the director announces:

> “Method A produces a higher percentage of meals on time. We should abandon Method B.”

You examine the records yourself and discover something extraordinary.

- For ordinary meals, Method B performs better.
- For special dietary meals, Method B also performs better.

Yet when all the meals are counted together, Method A performs better.

Nobody has made an arithmetic mistake. Nobody has falsified the records.

**All three statements are true.**

How is that possible?

Welcome to one of the most fascinating phenomena in statistics: **Simpson's paradox**.

Once you understand it, you may never look at statistics in quite the same way again.

---

## 1. The experiment in your kitchen

Let's imagine that ordinary meals are relatively straightforward to prepare, while special dietary meals require additional weighing, substitutions and individual preparation.

Here are the results of our imaginary experiment.

### Ordinary meals

| | Method A | Method B |
|---|---:|---:|
| Meals prepared | 100 | 10 |
| Ready on time | 90 | 10 |
| Success rate | 90% | **100%** |

Method B wins.

### Special dietary meals

| | Method A | Method B |
|---|---:|---:|
| Meals prepared | 10 | 100 |
| Ready on time | 5 | 60 |
| Success rate | 50% | **60%** |

Method B wins again.

Now let's combine the records.

### All meals together

| | Method A | Method B |
|---|---:|---:|
| Meals prepared | 110 | 110 |
| Ready on time | 95 | 70 |
| Success rate | **86.4%** | 63.6% |

Method A wins — and by a considerable margin.

Look at those numbers for a moment before continuing.

Method B is ten percentage points better in **each individual category**, but almost 23 percentage points worse overall.

Where did its advantage disappear?

---

## 2. The hidden ingredient: composition

The explanation lies not in the cooking methods themselves but in the kinds of work they were given.

Method A was mostly used for easy meals.

Method B was mostly used for difficult meals.

Here's the distribution of their workloads:

```text
METHOD A
Ordinary meals  ██████████████████░░  91%
Special meals   ██░░░░░░░░░░░░░░░░░░   9%

METHOD B
Ordinary meals  ██░░░░░░░░░░░░░░░░░░   9%
Special meals   ██████████████████░░  91%
```

The overall percentage is measuring two different things at once:

1. How well the method performs.
2. How difficult the assigned work is.

The director believes he is measuring the first thing alone.

He isn't.

This is the essential insight behind Simpson's paradox: **a relationship observed within separate groups can reverse when those groups are combined.**

The phenomenon is named after British statistician Edward H. Simpson, who published an influential paper about it in 1951, although earlier researchers had already observed versions of it.

---

## 3. You already understand part of the mathematics

Think about making a large pot of soup.

Suppose you have:

- 9 litres of liquid containing 1% salt.
- 1 litre of liquid containing 3% salt.

If you mix them, will the resulting soup contain 2% salt?

Of course not.

You know from experience that the first liquid has much more influence because there is nine times as much of it.

Assuming equal densities for simplicity, the calculation is:

\[
\frac{9\times1+1\times3}{10}=1.2\%
\]

This is called a **weighted average**.

An ordinary average gives every value equal importance. A weighted average gives each value influence according to its quantity or assigned weight.

The kitchen experiment works in exactly the same way.

Method A's overall performance is pulled towards its success rate for ordinary meals because ordinary meals make up most of its workload.

Method B's performance is pulled towards its success rate for difficult meals.

The mathematics of mixing soup and the mathematics of evaluating hospital performance are, in this respect, identical.

But there is a deeper lesson here.

When comparing two mixtures, you need to know not only the qualities of their ingredients but also their proportions.

And that applies to people, countries, hospitals and economies just as much as it applies to soup.

---

## 4. A real medical case: which treatment saves more patients?

In 1986, researchers published a study in the *British Medical Journal* comparing treatments for kidney stones.

The data later became a famous example of Simpson's paradox.

Two of the treatments were open surgery and percutaneous nephrolithotomy, a less invasive procedure in which instruments are inserted through a small opening in the skin.

Here are the actual published figures, as presented in a later statistical analysis.

### Small kidney stones

| Treatment | Successful cases | Success rate |
|---|---:|---:|
| Open surgery | 81 out of 87 | **93%** |
| Less invasive procedure | 234 out of 270 | 87% |

### Large kidney stones

| Treatment | Successful cases | Success rate |
|---|---:|---:|
| Open surgery | 192 out of 263 | **73%** |
| Less invasive procedure | 55 out of 80 | 69% |

Open surgery had a higher observed success rate in both categories.

Now combine them.

### All kidney stones

| Treatment | Successful cases | Success rate |
|---|---:|---:|
| Open surgery | 273 out of 350 | 78% |
| Less invasive procedure | 289 out of 350 | **83%** |

The result reverses.

Why?

Because doctors were much more likely to use open surgery for patients with larger, more difficult stones.

The open surgery group contained a much higher proportion of difficult cases.

Its overall results were therefore worse, despite its higher success rate within each size category.

This is not a recommendation about kidney stone treatment today. Medical techniques have changed enormously since the study, and these observational figures alone cannot establish which treatment caused better outcomes.

It is, however, a beautiful demonstration of how easily medical statistics can mislead us.

**Source:** [British Medical Journal — Simpson's paradox and the kidney stone treatment example, 1994](https://www.bmj.com/content/309/6967/1480)

---

## 5. A thought experiment: could a better hospital have a higher death rate?

Imagine two hospitals in Tbilisi.

Hospital A is a small local hospital. It treats mostly uncomplicated conditions.

Hospital B is a major specialist hospital. It receives critically ill patients transferred from across Georgia.

At the end of the year, the figures are published:

| | Hospital A | Hospital B |
|---|---:|---:|
| Patient mortality | 2% | 8% |

A newspaper publishes the headline:

> **Patients four times more likely to die at Hospital B.**

The headline might be numerically accurate.

But would you conclude that Hospital B has worse doctors?

Probably not.

You would immediately want to know:

- How seriously ill were the patients when they arrived?
- How old were they?
- How many had multiple illnesses?
- How many were emergency admissions?
- How many had already been treated unsuccessfully elsewhere?

In statistics, a variable that influences both which group someone enters and the outcome being measured can be a **confounding variable**.

In our hospital example, the severity of illness is a potential confounder.

It influences both the choice of hospital and the probability of death.

```text
           Severity of illness
              /          \
             ↓            ↓
      Hospital choice → Patient outcome
```

The arrow across the bottom is the relationship we want to investigate.

The two arrows coming from above are what make that relationship difficult to interpret.

This little diagram introduces an entire field of modern science called **causal inference**: the study of how we can determine whether one thing actually causes another.

It is considerably more difficult than finding a statistical relationship.

---

## 6. How to make a fair comparison

Let's return to your kitchen.

Instead of accepting the original workloads, suppose we ask a different question:

> How would both methods perform if they were given exactly the same mixture of ordinary and special meals?

Imagine that each method prepares 100 ordinary meals and 100 special meals, maintaining its previously observed success rates.

| | Method A | Method B |
|---|---:|---:|
| Ordinary meals ready on time | 90 | 100 |
| Special meals ready on time | 50 | 60 |
| Total ready on time | 140 | 160 |
| Overall success rate | 70% | **80%** |

Now Method B's advantage becomes visible.

We have given both methods the same workload composition.

This technique is called **standardization**.

It's used extensively in public health.

For instance, imagine comparing the death rates of two countries. One has a very young population, while the other has many elderly residents.

Even if the older country has excellent healthcare, it might have a higher overall death rate simply because older people are more likely to die.

Researchers can compare the countries using the same hypothetical age distribution. This produces what is called an **age-standardized mortality rate**.

The question changes from:

> How many people actually died in each population?

to:

> What would the death rates look like if both populations had the same age composition?

Both questions are legitimate.

They simply tell us different things.

**Source:** [World Health Organization — Age standardization of rates](https://cdn.who.int/media/docs/default-source/gho-documents/global-health-estimates/gpe_discussion_paper_series_paper31_2001_age_standardization_rates.pdf)

---

## 7. The connection with music

Because you studied music, consider another example.

Two piano teachers prepare their students for examinations.

Teacher A works mainly with beginners taking elementary examinations.

Teacher B works mainly with advanced students preparing for demanding conservatory entrance examinations.

Teacher A has a pass rate of 95%.

Teacher B has a pass rate of 75%.

Who is the better teacher?

The figures alone cannot tell you.

Even comparing students at the same examination level might not be sufficient. Perhaps Teacher B specializes in helping students who have already failed several times.

Or perhaps Teacher A accepts only exceptionally talented pupils.

Think about the distinction between:

- The student's final performance.
- The improvement produced by the teacher.

A student who moves from 30 marks to 70 may have benefited more from teaching than a student who moves from 90 to 95.

Yet the second student receives the higher examination grade.

This raises a question that educational economists and researchers genuinely struggle with:

**How can we separate the contribution of a teacher from the abilities and circumstances of the students who arrive in their classroom?**

One approach is called *value-added modelling*. It attempts to estimate the contribution of a teacher or school to student progress, accounting for prior performance and other factors.

It is difficult, imperfect and controversial — precisely because the world rarely gives us identical groups to compare.

---

## 8. The more advanced part: separating groups is not always the answer

You might now be tempted to adopt a simple rule:

> Whenever statistics are presented, divide the population into smaller groups.

Unfortunately, that can also lead you astray.

Suppose a new teaching method encourages students to practise the piano more frequently, and the additional practice improves their examination results.

```text
Teaching method → More practice → Better results
```

Now imagine a researcher compares students who practise exactly the same number of hours.

The researcher might discover that the new teaching method has little apparent advantage.

But what if encouraging practice was precisely what made the new method effective?

By holding practice time constant, the researcher has removed part of the very benefit being investigated.

Here, practice time is called a **mediator**: something through which a cause produces its effect.

Compare the two concepts:

| | Confounder | Mediator |
|---|---|---|
| Role | Can distort the comparison | Transmits part of the effect |
| Example | Illness severity | Additional piano practice |
| Relationship | Influences treatment selection and outcome | Is influenced by the treatment |
| Should we adjust for it? | Often, to reduce bias | Not when estimating the total effect |

This is where statistics becomes something more than arithmetic.

You need to understand how the world works before you can decide which calculations are appropriate.

A computer can calculate ten thousand percentages in a moment. It cannot determine the correct causal interpretation from those percentages alone.

---

## 9. What this changes in everyday life

The next time you encounter a claim like one of these, pause before accepting the conclusion.

| Claim | What you should investigate |
|---|---|
| Private hospitals have better outcomes. | Do they treat comparable patients? |
| People who drink coffee live longer. | What other habits differ between the groups? |
| One school produces better students. | What were the students like before admission? |
| A restaurant's average salary has increased. | Did employees receive raises, or did the workforce change? |
| A country's average income has risen. | Which groups experienced the increase? |
| A particular tomato variety produces larger harvests. | Was it grown in the same soil, sunlight and watering conditions? |

Not all of these situations necessarily involve Simpson's paradox. But they all require you to examine what lies behind an aggregate statistic.

You don't need to distrust every number you see.

You need to learn what question the number actually answers.

---

## 10. The idea I want you to keep

If you remember only one thing from today's article, remember this:

> **An average can change because the individuals within a group have changed, or because the composition of the group has changed. These are fundamentally different phenomena.**

And here is the more advanced principle:

> **To understand a cause, you must establish what would have happened under a comparable alternative.**

That second principle will eventually take us into experimental design, probability, economics, medical research and even the philosophy of free will.

We've only opened the door today.

---

## Further reading and sources

These are real sources, arranged roughly from the most approachable to the most demanding.

1. **Stanford Encyclopedia of Philosophy — Simpson's Paradox**  
   A particularly interesting examination of the mathematical and philosophical implications, including why the correct interpretation depends on causal knowledge.  
   [Read the article](https://plato.stanford.edu/entries/paradox-simpson/)

2. **C. R. Charig and colleagues — Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy (1986)**  
   The original medical research behind the kidney stone example.  
   [Read the original study](https://doi.org/10.1136/bmj.292.6524.879)

3. **Stephen Julious and Mark Mullee — Confounding and Simpson's paradox (1994)**  
   The statistical explanation of the kidney stone treatment results.  
   [Read the BMJ article](https://doi.org/10.1136/bmj.309.6967.1480)

4. **Edward H. Simpson — The Interpretation of Interaction in Contingency Tables (1951)**  
   The classic mathematical paper after which the paradox was named. More technically demanding.  
   [Read the original paper](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

5. **Miguel Hernán and James Robins — Causal Inference: What If (2020)**  
   A substantial university-level textbook freely available from its authors. The opening chapters are especially relevant to today's lesson. You don't need to read the whole book.  
   [Access the free textbook](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

---

## Our learning record

**Article 001 — The mathematics of misleading comparisons**

| Concept | Status |
|---|---|
| Weighted averages | Introduced |
| Simpson's paradox | Introduced |
| Confounding variables | Introduced |
| Standardization | Introduced |
| Causal inference | First exposure in this series |
| Mediating variables | First exposure in this series |

I'll use your answers below to decide which of these you've mastered and how challenging our next article should be. I won't assume that an idea has been learned simply because you've read about it.

---

# Three questions for you

Try to answer without looking back at the article. You may use a calculator. The important thing is your reasoning.

### Question 1 — Mathematics

You have two batches of tomato sauce:

- 8 kg containing 2% salt.
- 2 kg containing 5% salt.

You mix them completely, without adding or removing anything.

**What is the salt percentage of the final mixture?**

---

### Question 2 — Recognizing the paradox

Two surgeons operate on patients with simple and complicated conditions.

| | Surgeon A | Surgeon B |
|---|---:|---:|
| Simple operations | 98% success | 96% success |
| Complicated operations | 85% success | 80% success |
| All operations combined | 87% success | 94% success |

Assume these are the only two categories and all percentages are exact.

**Which surgeon must have performed a higher proportion of complicated operations?**

A. Surgeon A  
B. Surgeon B  
C. They must have performed equal proportions  
D. It is impossible to determine

---

### Question 3 — The deeper principle

Researchers discover that a new school programme improves children's mathematical performance because it encourages them to complete more practice exercises.

They want to measure the **total effect** of introducing the programme.

One researcher proposes comparing only children who complete exactly the same number of practice exercises.

**Which statement is correct?**

A. This necessarily makes the comparison more accurate.

B. This may conceal some of the programme's benefit because practice is a mediator.

C. Practice is a confounding variable because the programme increases it.

D. The number of practice exercises cannot influence the interpretation of the results.
