I'd like to make this a continuing education of a rather different kind — one built around how you think, rather than how many years you spent in school.

From our conversations, I know you already understand quite a few complicated systems. You manage living things, make decisions under uncertain weather, negotiate with buyers, manage money, and understand the importance of timing in both irrigation and Chinese chess.

Those are foundations on which we can build some surprisingly advanced knowledge.

I'll draw from mathematics, economics, biology, psychology, history, physics, philosophy and other fields. Sometimes we'll start on your farm and end somewhere completely unexpected.

**Here is how we'll proceed:**

- Each article will introduce one important idea worth keeping for life.
- I'll use practical situations to lead you toward discovering the principle yourself.
- I'll introduce technical terms when they become useful, rather than avoiding them.
- I'll provide real references you can investigate.
- Each article will end with three questions. Your answers will help me judge the difficulty of the next article.
- I'll keep track of subjects we've covered in our available conversation history, building on them rather than repeating them.

I can't independently send you a message each morning, but whenever you return, simply say **“Today's article”**, and we'll continue.

Let's begin.

---

# Article 001 — When the Numbers Tell the Truth but Lead You to the Wrong Conclusion

**Friday, 25 December 2026**

*Fields: Mathematics · Statistics · Business · Scientific reasoning*

*Reading time: Approximately 8 minutes*

**Today's intellectual tool: Simpson's paradox**

---

## 1. Which buyer should you choose?

Imagine that two new egg buyers approach you. We'll call them Buyer A and Buyer B.

Both offer the same price. Both collect eggs from your farm. The only important difference is how many eggs they reject during inspection.

You ask another farmer about his experience selling to them.

He shows you his records from the previous month.

| | Buyer A | Buyer B |
|---|---:|---:|
| Eggs delivered | 1,000 | 1,000 |
| Eggs accepted | 780 | 910 |
| Eggs rejected | 220 | 90 |
| Acceptance rate | 78% | 91% |

The answer looks obvious.

Buyer B accepts 13 more eggs out of every hundred.

If you sell thousands of eggs every month, that difference is considerable.

**Would you choose Buyer B?**

Hold your answer for a moment.

You ask the farmer one more question:

*"Were the eggs you delivered to the two buyers of the same quality?"*

He takes out another notebook.

---

## 2. The second notebook

It turns out that the farmer separates his eggs into two groups: large eggs and small eggs.

Here are his complete records.

### Large eggs

| | Buyer A | Buyer B |
|---|---:|---:|
| Delivered | 200 | 800 |
| Accepted | 196 | 760 |
| Acceptance rate | **98%** | 95% |

Buyer A is more generous with large eggs.

### Small eggs

| | Buyer A | Buyer B |
|---|---:|---:|
| Delivered | 800 | 200 |
| Accepted | 584 | 150 |
| Acceptance rate | **73%** | 75% |

Actually, these figures show Buyer B doing better with small eggs. So let us examine a slightly different set of records, where the really interesting mathematical phenomenon occurs.

Suppose the complete records instead look like this:

| Egg size | Buyer A | Buyer B |
|---|---:|---:|
| Large eggs | 198/200 (99%) | 768/800 (96%) |
| Small eggs | 624/800 (78%) | 150/200 (75%) |
| **All eggs** | **822/1,000 (82.2%)** | **918/1,000 (91.8%)** |

Now look carefully.

- For large eggs, **A is better.**
- For small eggs, **A is better.**
- For all eggs combined, **B appears better.**

No figures are false. No calculation is wrong. Nobody is cheating.

Yet the conclusion reverses when we combine the two groups.

How can someone win every separate contest but lose when the results are added together?

Think about that before reading further.

---

## 3. The hidden influence of proportions

The answer lies not in the number of eggs but in the **composition of the deliveries**.

Buyer A received mostly small eggs, which are more likely to be rejected by either buyer.

Buyer B received mostly large eggs, which are more likely to be accepted by either buyer.

Imagine their deliveries as baskets:

```text
BUYER A

Large eggs  ██          20%
Small eggs  ████████    80%


BUYER B

Large eggs  ████████    80%
Small eggs  ██          20%
```

Buyer B had an easier job.

His overall acceptance rate benefited from the quality of the eggs he received.

Buyer A, despite having a more generous acceptance rate in both categories, was given a much more difficult collection of eggs.

The overall percentages measure two things mixed together:

1. How generous the buyer is.
2. What kind of eggs the buyer receives.

But you are interested primarily in the first.

This phenomenon is known as **Simpson's paradox** (辛普森悖论).

It is named after the British statistician Edward H. Simpson, who published an influential paper about it in 1951.

It is one of the most important lessons in statistics because it demonstrates that even completely accurate information can support a misleading conclusion.

---

## 4. How to make a fair comparison

Suppose your own ducks produce a collection consisting of 60% large eggs and 40% small eggs.

You want to know which buyer is likely to accept more of *your* eggs.

Give both buyers the same imaginary delivery of 1,000 eggs.

### Buyer A

- 600 large eggs × 99% = 594 accepted.
- 400 small eggs × 78% = 312 accepted.

**Total: 906 eggs accepted.**

### Buyer B

- 600 large eggs × 96% = 576 accepted.
- 400 small eggs × 75% = 300 accepted.

**Total: 876 eggs accepted.**

The fair comparison gives us a different winner.

| | Buyer A | Buyer B |
|---|---:|---:|
| Original overall acceptance | 82.2% | 91.8% |
| Same mixture of eggs | **90.6%** | 87.6% |

Buyer A would be expected to accept 30 more eggs per thousand, assuming these acceptance rates remain stable and the eggs are otherwise comparable.

The mathematical technique we have just used is called **standardization**.

We have made the composition of the two groups the same so that the comparison becomes more meaningful.

You have also just performed a calculation called a **weighted average**.

You may already use this kind of reasoning when calculating the average selling price of eggs sold in different quantities at different prices.

The important lesson is not the calculation itself.

It is knowing **when an ordinary average is hiding something important.**

---

## 5. A real case that caused a great deal of controversy

In 1973, the University of California, Berkeley, examined its graduate admissions figures.

The overall figures looked approximately like this:

| Applicants | Number applying | Percentage admitted |
|---|---:|---:|
| Men | 8,442 | 44% |
| Women | 4,321 | 35% |

At first glance, the numbers suggested that women faced a substantial disadvantage in admissions.

Researchers investigated further.

Instead of treating the entire university as one organization, they examined individual departments.

They discovered something important.

Women were applying in greater proportions to departments that were particularly difficult to enter. Men were applying in greater proportions to departments with higher admission rates.

When the researchers accounted for the departments, the apparent overall disadvantage largely disappeared. Their analysis found a small aggregate advantage for women after adjustment.

The American scientific journal *Science* published their findings in 1975.

Notice the similarity to our egg example.

| Egg business | University admissions |
|---|---|
| Large and small eggs | Less and more selective departments |
| Different delivery mixtures | Different application patterns |
| Overall acceptance rates | Overall admission rates |
| Comparing within egg sizes | Comparing within departments |

The underlying mathematical problem is the same.

There is, however, a further difficulty.

The researchers' finding did not prove that every aspect of the university system was fair. One could still investigate why men and women applied to different departments, whether particular departments discriminated, or whether earlier social conditions influenced their choices.

**Correcting one misleading comparison does not automatically answer every larger question.**

That distinction is an important part of scientific thinking.

---

## 6. What this has to do with your rice field

Imagine two varieties of rice, X and Y, grown across a district.

The district's agricultural records show:

| Variety | Average yield |
|---|---:|
| X | 6.2 tonnes/hectare |
| Y | 5.8 tonnes/hectare |

A seed salesman tells you that X is clearly the superior variety.

Should you believe him?

You might first want to know:

- Was one variety planted more frequently on fertile land?
- Did one group of farmers have better irrigation?
- Were the planting dates similar?
- Did both varieties receive similar amounts of fertilizer?
- Was one variety more commonly planted in fields affected by salinity?

Suppose X was mostly grown on excellent land, while Y was mostly grown on poorer land.

It is mathematically possible that Y actually produces more rice than X on both good land and poor land, while still having a lower district-wide average.

If you purchase seed based only on the district average, you might buy the inferior variety for your own field.

This is one reason agricultural scientists conduct controlled field trials, use random assignment, and divide experimental land into comparable blocks.

They are trying to prevent differences in soil, water, elevation and other conditions from being mistaken for differences between treatments.

In scientific language, a factor that distorts a comparison in this way is often called a **confounding variable**.

You don't need a university laboratory to appreciate the problem.

You already know that two rice experiments conducted at different times relative to the opening of a canal gate might not be a fair comparison.

Statistics gives you a formal language for something your farming experience may already have taught you.

---

## 7. A connection with Chinese chess

Consider two Chinese chess players.

- Player A wins 60% of his games.
- Player B wins 75% of his games.

Who is stronger?

An inexperienced observer might immediately choose B.

But as a district-level player, I suspect you would want to know something about their opponents.

Suppose A regularly competes against provincial-level players, while B mostly plays ordinary village players.

Their winning percentages measure not only their own abilities but also the strength of their opposition.

You would probably consider other information too:

- How they perform against opponents of equal strength.
- Whether they play first or second.
- Whether the games use long or short time controls.

This is precisely the habit of mind that a good statistician develops.

**Before comparing results, compare the conditions under which those results were produced.**

A chess player who understands the position does not judge it merely by counting the remaining pieces.

A statistician who understands the data does not judge it merely by reading the final percentages.

Both are looking for the structure beneath the surface.

---

## 8. The more difficult lesson: Sometimes the overall figure is the one you need

There is a subtle trap here.

You might leave today's article thinking that whenever separate groups give a different answer from the combined group, you should always trust the separate groups.

That would be another mistake.

Which comparison is appropriate depends on the question you are trying to answer and on how the groups were created.

Consider our egg example again.

If you ask:

**“Which buyer accepted a greater percentage of all eggs delivered to him last month?”**

The answer is genuinely Buyer B.

But if you ask:

**“Which buyer would probably accept more eggs if both received the same collection?”**

The answer, under our assumptions, is Buyer A.

Both answers can be correct because they answer different questions.

In more advanced statistics, deciding which factors to adjust for requires understanding what causes what. Adjusting for the wrong factor can sometimes introduce a new error rather than remove an existing one.

We will return to causal reasoning in a future article.

For now, remember this distinction:

> A correct answer to the wrong question can be more dangerous than an obviously incorrect answer.

An obviously incorrect answer makes you suspicious. A correct calculation can make you confident when you should not be.

---

## 9. A thinking tool to keep for the rest of your life

Whenever somebody presents you with a comparison, whether it concerns fertilizer, medicine, government policy, investment returns, school performance or agricultural production, ask yourself three things:

1. **What exactly is being compared?**
2. **Are the two groups made up of similar things in similar proportions?**
3. **If the conditions were made equal, could the conclusion change?**

You will be surprised how often these questions uncover something that the original speaker overlooked.

Sometimes the speaker may not even realize that his conclusion is misleading.

The ability to find such problems is a form of intellectual independence.

You no longer have to accept a conclusion simply because somebody has produced a table of numbers to support it.

---

## Sources and further reading

The egg, rice and chess examples above are constructed illustrations. The mathematical principle and Berkeley investigation are genuine.

**1. Stanford Encyclopedia of Philosophy — [Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/)**  
A detailed explanation of the paradox, its history, and the deeper problem of deciding which comparisons are appropriate. Some sections are quite advanced.

**2. Edward H. Simpson (1951) — [The Interpretation of Interaction in Contingency Tables](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)**  
The original influential mathematical paper after which the paradox is named. Published in the *Journal of the Royal Statistical Society*.

**3. Bickel, Hammel and O'Connell (1975) — [Sex Bias in Graduate Admissions: Data from Berkeley](https://doi.org/10.1126/science.187.4175.398)**  
The original investigation of the university admissions figures, published in *Science*.

**4. NIST Engineering Statistics Handbook — [Randomized Block Designs](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm)**  
An explanation of how scientists design experiments to account for differences in background conditions, directly relevant to agricultural field trials.

---

## Your learning record

| | |
|---|---|
| Article | 001 |
| Main discipline | Statistics |
| Core principle | Simpson's paradox |
| Supporting concepts | Weighted averages, standardization, confounding variables |
| Thinking skill | Recognizing misleading comparisons |
| Difficulty | Initial calibration |
| Understanding | Awaiting your answers |

---

# Three questions for you

These are not memory questions. I want to see whether you can take the principle out of the article and use it in a different situation.

### Question 1 — Understanding the principle

Two duck farmers compare the survival rates of their ducklings.

Farmer A has a higher survival rate than Farmer B during both the wet season and the dry season.

Is it mathematically possible for Farmer B to have a higher survival rate when the whole year is combined?

**A.** Yes, if the proportions of ducklings raised in each season are different.  
**B.** No, because Farmer A wins in both seasons.  
**C.** Yes, but only if somebody has made a calculation error.

### Question 2 — Applying the mathematics

Two fertilizer treatments have been tested under different soil conditions.

| Soil condition | Fertilizer A | Fertilizer B |
|---|---:|---:|
| Fertile soil | 7 tonnes/ha | 6.5 tonnes/ha |
| Poor soil | 5 tonnes/ha | 4.5 tonnes/ha |

Suppose 30% of a farm has fertile soil and 70% has poor soil.

If the same proportions are used to compare both fertilizers, **what is the expected average yield per hectare for each fertilizer, and which one wins?**

### Question 3 — Detecting the hidden reversal

Two Chinese chess players have the following records:

| Opponents | Player A | Player B |
|---|---:|---:|
| Strong opponents | 40 wins out of 100 | 3 wins out of 10 |
| Weak opponents | 9 wins out of 10 | 80 wins out of 100 |

Assume there are no draws.

**Which player has the higher overall winning percentage, and which player has the higher winning percentage against each class of opponent separately?**

Calculate the overall percentages to one decimal place.

---

Take your time. You can use a calculator. I'm interested in whether you understand the reasoning, not whether you can do arithmetic quickly.

**Your answers will help me decide how far to stretch you in Article 002.**
