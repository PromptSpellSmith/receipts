I like this idea very much. You've spent 31 years in a factory, become an experienced beekeeper, run a small business with Danica, and read *Honeybee Democracy* twice. You've accumulated a great deal of practical knowledge in fields that are more closely connected than they might appear.

I want to build on that rather than simply give you more information about bees.

We'll call this series **The Moving Edge**.

I'll use Vygotsky's *Zone of Proximal Development* as our guiding principle: the territory between what you can already understand independently and what you can understand with a little intellectual assistance.

Each article will:
- Begin somewhere familiar and take you somewhere less familiar.
- Introduce a powerful idea from science, mathematics, philosophy, economics, history or another discipline.
- Give you a problem to wrestle with before explaining it.
- Connect knowledge across different fields.
- Include genuine, checkable sources.
- Finish with three questions to test understanding, not memory.

I'll use your answers to adjust the difficulty. I'll also keep track of the concepts we've covered in our available conversation history, so we can build on them rather than repeat them.

One practical limitation: I can't independently send you a message every morning from this chat. But whenever you return, even if you simply write **“Today's article”**, we can continue the series.

Let's begin.

---

# THE MOVING EDGE
### Article No. 1 · Friday, 25 December 2026
# When the numbers tell the truth and still deceive you

*An introduction to Simpson's paradox, causal reasoning and the hidden dangers of experience.*

**Fields:** Statistics · Beekeeping · Industrial production · Medicine  
**Reading time:** 9 minutes  
**Difficulty:** 3/5 — our starting calibration

---

## 1. A strange discovery in your apiary

Imagine that next spring you decide to investigate whether adding honey supers earlier improves production.

You have your 42 colonies distributed across two sites outside Maribor.

Let's suppose that one site has considerably better forage than the other.

You divide your colonies into two groups:

- **Method A:** Your traditional timing for adding supers.
- **Method B:** Adding supers somewhat earlier.

At the end of the season, you calculate the results.

| Method | Colonies | Total honey | Average per colony |
|---|---:|---:|---:|
| A — Traditional | 21 | 522 kg | 24.86 kg |
| B — Earlier | 21 | 402 kg | 19.14 kg |

The result seems convincing.

Your traditional method produced nearly **30% more honey per colony**.

Danica asks whether you intend to try the earlier method again next year.

What would you tell her?

Stop here for a moment. Make a decision before reading further.

---

## 2. Something is wrong

That evening, you sit down with your notebook and separate the results according to the two apiary locations.

### Site 1 — Excellent forage

| Method | Colonies | Average yield |
|---|---:|---:|
| A — Traditional | 15 | 30 kg |
| B — Earlier | 6 | **32 kg** |

Interesting. The earlier method performed better.

Now you examine the second site.

### Site 2 — Poorer forage

| Method | Colonies | Average yield |
|---|---:|---:|
| A — Traditional | 6 | 12 kg |
| B — Earlier | 15 | **14 kg** |

The earlier method performed better here, too.

Look carefully at what has happened.

**The earlier method produced two kilograms more honey per colony at BOTH locations, yet produced almost six kilograms less per colony when the results were combined.**

There is no arithmetic mistake.

Every number is correct.

How can a method lose overall when it wins everywhere it is tested?

This is a phenomenon known as **Simpson's paradox**.

And once you properly understand it, you will never look at averages in quite the same way again.

---

## 3. The hidden mechanism

The problem is not honey production.

The problem is distribution.

Look at how the colonies were distributed between the two sites.

```text
                  GOOD SITE       POOR SITE

Traditional       ███████████████ ██████
                       15            6

Earlier           ██████          ███████████████
                     6                  15
```

Most of the colonies receiving the traditional treatment happened to be at the better location.

Most of those receiving the earlier treatment were at the poorer location.

You thought you were comparing two beekeeping methods.

In reality, you were comparing a mixture of two things:

- The effect of the method.
- The effect of the location.

And the second was much larger than the first.

The location was sufficiently powerful to reverse the apparent result.

In statistics, a variable that distorts the relationship we are trying to examine by influencing both which group something belongs to and the outcome is called a **confounding variable**.

In this imaginary experiment, location is such a variable.

You can think of the relationship like this:

```text
                 APIARY LOCATION
                  /            \
                 /              \
                ▼                ▼
        METHOD CHOSEN ─────► HONEY YIELD
```

We want to understand the horizontal arrow.

But the other two arrows interfere with our ability to interpret it.

This simple drawing belongs to an entire field of modern science called **causal inference** — the study of how we establish whether one thing actually causes another.

---

## 4. Returning to the truck factory

You probably encountered situations like this during your 31 years in industrial production, even if nobody called them Simpson's paradox.

Imagine two workers manufacturing components.

At the end of the month, management receives this report:

| Worker | Defective components |
|---|---:|
| Worker A | 3% |
| Worker B | 5% |

Management concludes that Worker A is more capable.

But suppose Worker B is the experienced man who is routinely given the most difficult components, while Worker A spends most of his time producing relatively simple ones.

When you separate the results by component difficulty, you discover:

| Component type | Worker A defects | Worker B defects |
|---|---:|---:|
| Simple | 2% | **1%** |
| Difficult | 8% | **6%** |

Worker B is better at both types of work.

His punishment for being more capable was being given more difficult work. The statistical report then punished him a second time by making him look less capable.

Think about the implications.

A factory director could dismiss his better worker while believing he was making a rational, evidence-based decision.

And he could produce an entirely accurate report to justify it.

**Accurate measurement does not guarantee accurate understanding.**

That is the first important distinction I want you to take away from today's article.

---

## 5. A real case from medicine

This is not merely a mathematical curiosity.

In 1986, researchers published a study in the *British Medical Journal* comparing treatments for kidney stones.

Two of the treatments produced the following results, subsequently used as a classic example of Simpson's paradox.

| Stone size | Open surgery | Percutaneous procedure |
|---|---:|---:|
| Small stones | **93%** success | 87% success |
| Large stones | **73%** success | 69% success |
| **All stones combined** | 78% | **83%** |

Open surgery had a higher observed success rate for both small and large stones.

Yet the other procedure appeared more successful overall.

Why?

Because the more difficult cases — patients with larger stones — were disproportionately treated with open surgery.

The doctors' treatment decisions had influenced the composition of the groups being compared.

The combined statistics were therefore misleading as evidence of treatment effectiveness.

This does not by itself prove open surgery was causally superior, either. Other differences between the patients could still have mattered.

That distinction is important.

**Source:** Charig et al., *Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy*, BMJ, 1986.  
[Read the original scientific paper](https://doi.org/10.1136/bmj.292.6524.879)

---

## 6. How would a scientist repair your honey experiment?

There are two particularly useful approaches.

### Approach 1: Compare like with like

Suppose you want to know what would happen if each method were used on an equal proportion of colonies at the two locations.

You can give the two locations equal weight.

Traditional method:

\[
\frac{30+12}{2}=21\text{ kg}
\]

Earlier method:

\[
\frac{32+14}{2}=23\text{ kg}
\]

Now both methods are being compared under the same distribution of locations.

| Method | Original average | Adjusted average |
|---|---:|---:|
| Traditional | 24.86 kg | 21 kg |
| Earlier | 19.14 kg | **23 kg** |

This technique is called **standardization**.

You haven't changed a single observation. You have changed the question being asked of the observations.

Instead of asking:

> How much honey did these particular groups of colonies produce?

You are asking:

> How much honey would we expect from each method if both were applied to the same mixture of locations?

Those are fundamentally different questions.

The second is closer to the one you actually wanted answered.

It still requires that the colonies within each location were otherwise fairly comparable.

### Approach 2: Design the experiment properly from the beginning

An even better solution would be to randomly assign colonies to treatments within each apiary.

For example:

| Location | Traditional | Earlier |
|---|---:|---:|
| Site 1 | 11 | 10 |
| Site 2 | 10 | 11 |

You might improve the design further by first pairing colonies according to spring strength, then randomly assigning one colony in each pair to each method.

This is a form of **randomized block design**.

The location or matched group becomes a block within which you make comparisons.

It is a principle used in agriculture, pharmaceutical research and manufacturing experiments.

Randomization helps protect you against differences you haven't even thought of measuring. With only 42 colonies, it cannot guarantee perfect balance, but it makes a fair comparison much more likely.

There is an important lesson here for anyone who conducts practical experiments.

> The intelligence of an experiment often lies less in how carefully the results are measured than in how the comparisons are arranged before the experiment begins.

---

## 7. The uncomfortable connection with experience

Now we come to the part I find particularly interesting for someone with your background.

Experienced people are often very good at recognizing patterns.

But experience can also generate its own confounding variables.

Imagine a beekeeper who says:

> “Whenever I feed my colonies in spring, they produce less honey. I've observed this for twenty years.”

He might be absolutely correct about the observation.

But which colonies does he normally feed?

Probably the weaker ones.

And which colonies would be expected to produce less honey even without feeding?

Also the weaker ones.

The relationship looks like this:

```text
              WEAK SPRING COLONY
                /             \
               ▼               ▼
          RECEIVES FEED     LOWER YIELD
```

It is possible that feeding actually improves the weaker colonies' production while the fed colonies still produce less honey than the unfed colonies.

The beekeeper's records could be completely accurate.

His conclusion could nevertheless be wrong.

In medical research, a related problem is known as **confounding by indication**. Patients receive a treatment precisely because they have a condition that already puts them at greater risk of a poor outcome.

The same problem occurs in machinery maintenance.

The trucks that receive the most repairs may also suffer the most breakdowns.

That doesn't necessarily mean repairs cause breakdowns.

The underlying condition of the truck may explain both.

This is where practical experience and scientific reasoning must work together.

Experience tells you which differences might matter.

Scientific reasoning tells you how to prevent those differences from deceiving you.

---

## 8. A deeper complication: should we always separate the groups?

You might now conclude that whenever an overall average contradicts the individual groups, we should trust the individual groups.

Unfortunately, that is not a safe rule either.

Suppose you want to know whether a particular spring management method increases honey production.

The method encourages brood development, which produces more foragers, which increases honey production.

```text
SPRING METHOD
      │
      ▼
MORE BROOD
      │
      ▼
MORE FORAGERS
      │
      ▼
HIGHER HONEY YIELD
```

Now imagine separating the colonies according to the number of foragers they eventually develop.

You compare only colonies with identical forager populations.

You might find that the spring method makes very little difference.

But you have controlled away the very mechanism through which the method works!

The number of foragers in this example is not a confounder. It is a **mediator** — an intermediate step in the causal chain.

This is a more advanced distinction, and I don't expect you to master it today.

Just remember the difference:

| Confounder | Mediator |
|---|---|
| Helps explain why two things appear related | Helps explain how one thing causes another |
| Can distort the effect we want to measure | Can transmit the effect we want to measure |
| Often needs to be accounted for | Controlling for it can hide part of the total effect |

The correct statistical approach depends on an understanding of how the real world works.

Numbers alone cannot tell you which variable is which.

This is why a statistician who understands nothing about bees needs a beekeeper, and a beekeeper investigating complicated relationships can benefit from a statistician.

Neither possesses all the necessary knowledge independently.

---

## 9. A new mental tool to carry with you

Whenever someone presents you with a comparison — whether it concerns honey, agriculture, hospital performance, pensions, politics or industrial productivity — develop the habit of asking three things:

**1. Are the groups genuinely comparable?**

**2. What influenced which individuals ended up in each group?**

**3. Could some third factor explain both the group membership and the result?**

These questions constitute a simple but powerful defence against misleading statistics.

And they apply equally to claims made by others and conclusions reached through your own experience.

If you remember only one sentence from today's article, let it be this:

> **Before comparing the results, compare the circumstances that produced them.**

---

## Sources and further reading

These are real publications you can consult to explore today's ideas further.

### 1. The original statistical paper

Edward H. Simpson (1951), *The Interpretation of Interaction in Contingency Tables*, Journal of the Royal Statistical Society.

The paper after which the paradox is named. Mathematically demanding.

[Read the original paper](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

### 2. A philosophical explanation

Stanford Encyclopedia of Philosophy — *Simpson's Paradox*.

Explores why statistical relationships can reverse and why causal knowledge matters when interpreting them.

[Read the article](https://plato.stanford.edu/entries/paradox-simpson/)

### 3. The medical example

Charig et al. (1986), *Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy*.

[Read the BMJ study](https://doi.org/10.1136/bmj.292.6524.879)

### 4. The deeper causal explanation

Miguel Hernán, David Clayton and Niels Keiding (2011), *The Simpson's Paradox Unraveled*, International Journal of Epidemiology.

Particularly relevant to the distinction between statistical association and causation.

[Read the scientific article](https://doi.org/10.1093/ije/dyr041)

### 5. Designing better experiments

US National Institute of Standards and Technology (NIST), *Randomized Block Designs*.

An engineering-oriented explanation of the experimental principle we applied to your two apiary locations.

[Read the NIST handbook](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm)

*The beekeeping and factory cases in today's article are constructed numerical examples, not claims about your actual colonies or workplace.*

---

## Your learning record

| | |
|---|---|
| Article | 001 |
| Main concept | Simpson's paradox |
| Supporting concepts | Confounding, standardization, randomization, mediation |
| Skill being developed | Distinguishing observed relationships from causal effects |
| Difficulty | 3/5 |
| Mastery | Awaiting your answers |

# Three questions for you

Try to answer without looking back at the article. You don't need technical terminology if you can demonstrate the reasoning.

### Question 1 — Understanding the mechanism

A beekeeper compares two queen breeders. Breeder A's queens produce more honey overall, but Breeder B's queens produce more honey at each of the beekeeper's three individual apiary locations.

Assuming all calculations are correct, which explanation could produce this result?

**A.** Breeder A's queens were disproportionately placed at the more productive locations.  
**B.** Breeder B's queens were disproportionately placed at the more productive locations.  
**C.** Both breeders' queens were distributed in exactly the same proportions across all three locations.  
**D.** Such a result is mathematically impossible.

### Question 2 — Applying the mathematics

Return to our imaginary honey experiment.

| Location | Traditional | Earlier |
|---|---:|---:|
| Excellent forage | 30 kg | 32 kg |
| Poorer forage | 12 kg | 14 kg |

Suppose you are planning a new apiary arrangement in which exactly **one-third** of your colonies will have excellent forage and **two-thirds** will have poorer forage.

Using these figures, what is the expected average honey yield per colony under each method?

Give me the two numbers in kilograms.

### Question 3 — The harder distinction

You are investigating whether a new spring feeding method increases honey production.

You record two variables:

- **Variable X:** Colony strength measured immediately before feeding begins. You preferentially give the new feeding method to weaker colonies.
- **Variable Y:** The increase in the forager population that occurs as a consequence of the feeding method and subsequently increases honey production.

Which variable is the **confounder**, and which is the **mediator**?

---

Your answers will help me decide where the next edge of your knowledge lies. If you've grasped all three principles, we'll move beyond misleading averages and into a more difficult question: how we can establish that something worked when we can never observe what would have happened to the very same colony had we done otherwise.
