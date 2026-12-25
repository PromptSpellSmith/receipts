I like this idea. Let's make it a long-term project, rather than a series of unrelated educational articles.

We'll call it **The Moving Edge**.

Vygotsky's *Zone of Proximal Development* (ZPD) is the distance between what you can understand independently and what you can understand with a little well-placed assistance. That's where I'll aim each article.

From what I know about you, you already have several strong foundations to build on:

- **Practical physics:** forces, balance, momentum, spatial relationships and mechanical constraints.
- **Statistical intuition:** years of following baseball statistics and comparing players' performances.
- **Risk assessment:** making consequential decisions under changing conditions.
- **Systems thinking:** understanding how different people, machines and processes interact on a construction site.

These give us entry points into subjects ranging from economics and engineering to cognitive science, philosophy, evolutionary biology, mathematics and artificial intelligence.

I won't judge your intellectual level by your formal education. I'll judge it by how you reason.

### How we'll do this

- Each article will introduce a genuinely useful intellectual concept.
- We'll start somewhere familiar and travel somewhere unfamiliar.
- I'll occasionally leave a gap for you to work through before explaining it.
- I'll connect ideas across disciplines.
- I'll provide real, checkable sources.
- Every article will end with exactly three objectively answerable questions.
- I'll use your answers to adjust the difficulty of subsequent articles.
- I'll maintain a learning record as we go, avoiding unnecessary repetition and building on previous concepts.

One practical limitation: I can't independently initiate a new message every morning in this chat. But whenever you send **“Today's article”**, I'll continue from where we left off, using the learning history available to me.

Let's begin.

---

# THE MOVING EDGE — DAY 001
### Friday, 25 December 2026

# When the numbers tell the truth but lead you to the wrong conclusion

**Subject:** Statistics, causal reasoning and decision-making  
**Concept:** Simpson's paradox  
**Estimated reading time:** 10 minutes  
**Starting difficulty:** ★★☆☆☆ — Calibration level

---

## 1. Imagine you're managing the Lotte Giants

You've been given responsibility for deciding which of two batters should be in tomorrow's starting lineup.

You're handed their season statistics.

| Player | At-bats | Hits | Batting average |
|---|---:|---:|---:|
| Kim | 400 | 98 | .245 |
| Park | 400 | 110 | .275 |

Both have had the same number of at-bats. Neither is injured. Their defensive abilities are comparable.

You're interested only in their ability to get a hit.

Park seems the obvious choice.

Thirty points of batting average is a substantial difference, particularly over 400 at-bats.

But then your statistics analyst walks into the room.

> “I think Kim is the better hitter against both left-handed and right-handed pitchers.”

That sounds mathematically impossible.

If Kim is better against both kinds of pitcher, how can Park have a higher overall batting average?

Before reading further, think about whether there is any way the analyst could be correct.

There are no recording errors. No missing games. No tricks involving walks or sacrifices.

Just ordinary arithmetic.

---

## 2. The impossible-looking result

The analyst gives you a more detailed breakdown.

### Against left-handed pitchers

| Player | At-bats | Hits | Average |
|---|---:|---:|---:|
| Kim | 100 | 32 | **.320** |
| Park | 300 | 90 | .300 |

Kim is better.

### Against right-handed pitchers

| Player | At-bats | Hits | Average |
|---|---:|---:|---:|
| Kim | 300 | 66 | **.220** |
| Park | 100 | 20 | .200 |

Kim is better again.

### Against all pitchers

| Player | At-bats | Hits | Average |
|---|---:|---:|---:|
| Kim | 400 | 98 | .245 |
| Park | 400 | 110 | **.275** |

But Park is better overall.

Every number is correct.

This phenomenon is called **Simpson's paradox**.

It occurs when a statistical relationship observed within separate groups reverses when those groups are combined.

The statistician Edward H. Simpson published his influential treatment of the phenomenon in 1951, although earlier researchers had encountered related problems.

The interesting part isn't that mathematics has somehow failed.

It's that mathematics is answering a different question from the one you thought you were asking.

---

## 3. The hidden machinery of an average

Look again at the distribution of opportunities.

| Player | Against left-handers | Against right-handers |
|---|---:|---:|
| Kim | 25% | 75% |
| Park | 75% | 25% |

Both players perform better against left-handed pitchers.

But Park has been given three times as many opportunities as Kim against that more favourable group.

Their overall averages are therefore composed differently.

Kim's average:

\[
(0.25\times0.320)+(0.75\times0.220)
=0.245
\]

Park's average:

\[
(0.75\times0.300)+(0.25\times0.200)
=0.275
\]

This is a **weighted average**.

The performance within each category matters, but so does the proportion of observations coming from each category.

You can think of it visually:

```text
KIM'S OPPORTUNITIES
Left-handed     █████               25%
Right-handed    ███████████████     75%

PARK'S OPPORTUNITIES
Left-handed     ███████████████     75%
Right-handed    █████               25%
```

Park doesn't outperform Kim in either category.

He benefits from a more favourable mixture of categories.

**An overall performance statistic can measure both ability and the circumstances in which that ability was exercised.**

It doesn't necessarily tell you how much of each you're seeing.

---

## 4. You already understand something similar through physics

Consider the principle of moments.

A relatively light load acting at a large radius can produce a greater overturning moment than a heavier load at a small radius.

For example:

| Load | Radius | Load moment |
|---|---:|---:|
| 4 tonnes | 10 m | 40 tonne-metres |
| 2 tonnes | 30 m | 60 tonne-metres |

Looking at the weight alone would give you an incomplete picture.

You need to know where that weight acts.

There is a mathematical resemblance between the two situations.

A simplified load moment is:

\[
M=W\times r
\]

A weighted statistical average is:

\[
\bar{x}=\sum_i w_i x_i
\]

The unfamiliar symbol \(\sum\) simply means **add together all the individual terms**.

In both cases, a quantity's contribution to the final result depends on another quantity that determines its influence.

In the crane example, that influence comes from the radius.

In the baseball example, it comes from the frequency of opportunities.

The mathematical structures aren't identical in every respect, but they share the principle of weighting.

You already have physical intuition for something that many people struggle to understand statistically.

We're transferring that intuition into another field.

---

## 5. How this could mislead a construction company

Imagine a construction company comparing the safety records of two sites.

The following figures are hypothetical.

| Site | Recorded incidents | Working hours | Incidents per 100,000 hours |
|---|---:|---:|---:|
| A | 12 | 200,000 | 6 |
| B | 8 | 200,000 | 4 |

Management concludes that Site B is safer.

The manager of Site B receives a performance bonus. The manager of Site A is called into headquarters to explain the poor results.

Then someone separates the hours into two categories.

### Higher-risk work

| Site | Hours | Incidents | Rate per 100,000 hours |
|---|---:|---:|---:|
| A | 150,000 | 12 | **8** |
| B | 50,000 | 5 | 10 |

### Lower-risk work

| Site | Hours | Incidents | Rate per 100,000 hours |
|---|---:|---:|---:|
| A | 50,000 | 0 | **0** |
| B | 150,000 | 3 | 2 |

Site A has the lower observed incident rate in both categories.

Yet it has the higher incident rate overall.

Why?

Because Site A spent 75% of its working hours doing higher-risk work, whereas Site B spent only 25%.

Now consider what might happen if headquarters uses only the overall figures to reward managers.

It might:

- Reward managers who happen to be assigned easier projects.
- Penalise managers who accept difficult projects.
- Misidentify which safety procedures are effective.
- Encourage managers to avoid necessary higher-risk work.
- Direct safety investment towards the wrong problems.

All while using completely accurate statistics.

Of course, these small incident counts would also involve considerable statistical uncertainty. A serious investigation would need more data and information about reporting practices and working conditions.

But the arithmetic illustrates the problem.

**Accurate measurement does not guarantee accurate judgement.**

---

## 6. This has happened in real medicine

In 1986, researchers published a study comparing treatments for kidney stones.

Two of the treatments provide a famous real-world example of Simpson's paradox.

One was open surgery. The other was a less invasive procedure called percutaneous nephrolithotomy.

The reported results were approximately as follows:

| Stone size | Open surgery | Less invasive treatment |
|---|---:|---:|
| Small stones | **93%** (81/87) | 87% (234/270) |
| Large stones | **73%** (192/263) | 69% (55/80) |
| **Overall** | 78% (273/350) | **83% (289/350)** |

Open surgery had a higher observed success rate for both small and large stones.

But the less invasive treatment had a higher overall success rate.

Can you see the reason without calculating anything?

Look at where most of the large stones went.

Open surgery was used disproportionately for the more difficult cases.

The less invasive treatment was used disproportionately for the easier cases.

The overall figures therefore reflected not only treatment performance but also the difficulty of the patients' conditions.

This doesn't establish which procedure was causally superior. It certainly isn't a recommendation about modern kidney-stone treatment. Other differences between the patient groups could also have influenced the results.

But imagine how important this distinction becomes when a government compares hospitals.

A hospital that accepts the most critically ill patients might have a higher mortality rate than a hospital that treats relatively straightforward illnesses.

Would you necessarily conclude that the first hospital has worse doctors?

Probably not.

Yet that is exactly the kind of conclusion people routinely draw from unadjusted statistics.

---

## 7. The next intellectual step: confounding

Now we're moving beyond the paradox itself and towards a fundamental principle of scientific research.

A **confounding variable** is a factor that can create or distort an observed relationship between two other variables because it influences both.

In the medical example, stone size influences:

1. Which treatment the patient receives.
2. How likely the treatment is to succeed.

We can represent this with a simple diagram:

```text
                 Stone size
                 /        \
                ↓          ↓
       Treatment used → Recovery
```

This is a basic **causal diagram**.

The arrow from treatment to recovery represents the causal effect we're interested in investigating.

But there is another path connecting treatment and recovery, through stone size.

If we ignore that other path, we may attribute differences caused by stone size to the treatment itself.

Here is an example closer to your daily experience.

Suppose a company discovers that crane operators who receive more radio communications during lifts also experience more near misses.

It concludes:

> Frequent radio communication causes near misses.

That might be true. Unnecessary interruptions could interfere with concentration.

But consider another possibility.

```text
                Lift complexity
                 /           \
                ↓             ↓
     Radio communications   Near misses
```

Complex lifts might independently produce both more communication and greater risk.

There could also be a genuine causal effect from distracting communications to near misses. Both explanations could operate simultaneously.

The observed relationship alone cannot tell us which explanation is correct.

We need to separate the effects.

This is the beginning of a field called **causal inference** — the science of determining what actually causes what.

It's one of the most important intellectual tools in modern medicine, economics, public policy and artificial intelligence.

And you've just taken your first step into it.

---

## 8. How do we make a fair comparison?

Let's return to our two baseball players.

Suppose tomorrow's opposition is expected to provide an equal mixture of opportunities against left-handed and right-handed pitchers.

We can give both players exactly the same hypothetical distribution.

| Player | Against left-handers | Against right-handers |
|---|---:|---:|
| Kim | 50% | 50% |
| Park | 50% | 50% |

Kim:

\[
(0.5\times0.320)+(0.5\times0.220)
=\mathbf{0.270}
\]

Park:

\[
(0.5\times0.300)+(0.5\times0.200)
=\mathbf{0.250}
\]

Under these equal conditions, Kim comes out ahead.

This technique is called **standardisation**.

Instead of comparing two groups under different circumstances, we calculate how they would perform under a common distribution of circumstances, using their observed category-specific rates.

The same basic approach is used when comparing:

- Death rates between countries with different age structures.
- Hospital outcomes among different patient populations.
- Industrial accident rates across different types of work.
- Educational performance among different student populations.

There is an important distinction here.

| Question | Appropriate starting statistic |
|---|---|
| Who actually recorded more hits this season? | Overall results |
| Who had better observed results against each pitching type? | Category-specific results |
| Who would we expect to perform better against the same pitching mixture, assuming their rates hold? | Standardised results |

None of these questions is inherently wrong.

They are simply different questions.

And we should be careful: standardisation does not automatically establish a causal effect or reveal someone's true underlying ability. It adjusts for the differences we've identified, not necessarily every difference that matters.

---

## 9. The deeper lesson

You might now be tempted to adopt a simple rule:

> Whenever I see an overall statistic, I should break it into smaller groups.

That's a useful instinct.

But it's not quite the final answer.

Sometimes separating data into groups makes a comparison more accurate. Sometimes separating it according to the wrong variable introduces a bias that wasn't there before.

That is a more advanced problem known as **collider bias**, which we'll explore in a future article when we have the right foundations.

For now, develop the habit of asking four questions whenever someone presents you with a statistical comparison:

1. **What exactly is being measured?**
2. **Are the groups operating under comparable conditions?**
3. **Could the mixture of circumstances explain the difference?**
4. **Am I trying to describe what happened, predict what will happen, or establish what caused it?**

That fourth question is particularly powerful.

Description, prediction and causation are three different intellectual tasks.

People confuse them constantly.

### The idea I want you to keep

> **An average is not just a summary of performance. It is also a summary of the circumstances in which that performance occurred.**

Once you understand that, you begin seeing statistical comparisons differently — whether you're reading a baseball column, listening to a government announcement or examining a company's safety report.

---

## Sources and further reading

These are real sources you can use to verify or explore today's ideas.

**1. Simpson, E. H. (1951).**  
*The Interpretation of Interaction in Contingency Tables.* Journal of the Royal Statistical Society: Series B, 13(2), 238–241.  
The classic paper associated with Simpson's paradox.

[Read the original publication — DOI](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

**2. Stanford Encyclopedia of Philosophy — Simpson's Paradox.**  
A deeper examination of the mathematics, causal interpretation and philosophical implications of the paradox.

[Read the article](https://plato.stanford.edu/entries/paradox-simpson/)

**3. Charig, C. R. et al. (1986).**  
*Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy.* British Medical Journal, 292, 879–882.  
The original medical research behind the kidney-stone example.

[Read the original research — BMJ](https://doi.org/10.1136/bmj.292.6524.879)

**4. Hernán, M. A. & Robins, J. M. (2020).**  
*Causal Inference: What If.*  
A freely available university-level textbook on causal reasoning. Chapters 1–3 are particularly relevant to the direction we're heading.

[Access the free textbook — Harvard](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

**5. Vygotsky, L. S. (1978).**  
*Mind in Society: The Development of Higher Psychological Processes.* Harvard University Press.  
Chapter 6 discusses the relationship between learning and development, including the Zone of Proximal Development.

[View the book — Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

*The baseball and construction examples in today's article are constructed teaching examples, not actual Lotte Giants or construction-site records.*

---

## Your learning record

| Area | Current status |
|---|---|
| Practical mechanics | Existing foundation |
| Baseball statistics | Existing foundation |
| Weighted averages | Introduced and connected to mechanics |
| Simpson's paradox | Awaiting assessment |
| Confounding variables | Introduced |
| Statistical standardisation | Awaiting assessment |
| Causal diagrams | First exposure |
| Collider bias | Reserved for future study |

I'll use your answers below to decide how quickly we should move into more advanced reasoning. A correct answer is useful, but your calculation or reasoning will help me calibrate the next article even better.

---

# Today's three questions

### Question 1 — Understanding the mechanism

Two factories produce the same two types of component: simple and complex.

| Component | Factory A success rate | Factory B success rate |
|---|---:|---:|
| Simple | 98% | 96% |
| Complex | 80% | 78% |
| Overall | 84% | 92% |

Assuming these are the only two component types and the figures are accurate, which factory must have produced a **higher proportion of complex components**?

- A. Factory A
- B. Factory B
- C. They must have produced equal proportions
- D. It is mathematically impossible to determine

### Question 2 — Applying the mathematics

Return to Kim and Park.

| Player | Against left-handers | Against right-handers |
|---|---:|---:|
| Kim | .320 | .220 |
| Park | .300 | .200 |

Next month, both players are expected to face left-handed pitchers in **40%** of their at-bats and right-handed pitchers in **60%**.

Assuming their category-specific batting averages remain unchanged, what is the expected overall batting average of **each player**?

Give both numbers.

### Question 3 — Transferring the principle to another field

A construction company finds that workers who wear additional protective equipment have a higher injury rate than workers who wear only standard equipment.

Workers are assigned additional equipment primarily when undertaking more hazardous tasks.

The company wants to determine whether the additional equipment reduces injuries.

Which of the following is the most appropriate first analytical step?

- A. Conclude that additional protective equipment increases injuries.
- B. Conclude that additional protective equipment has no effect.
- C. Compare injury rates among workers undertaking comparable tasks with comparable hazard exposure, with and without the additional equipment.
- D. Collect ten times as much data without distinguishing between task types.
