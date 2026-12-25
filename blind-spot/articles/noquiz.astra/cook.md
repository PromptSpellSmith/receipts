I love this idea. I'd like to make this a continuing, personal education for you — not a collection of interesting facts, but a way of gradually changing how you understand the world.

You already have several kinds of knowledge that don't often come together in one person:

- **Music and harmony:** an understanding of structure, relationships, patterns and abstraction.
- **Large-scale cooking:** practical mathematics, chemistry, timing, logistics and decision-making under pressure.
- **Teaching:** an understanding of how another person thinks and learns.
- **Gardening and preserving:** experience with biological processes, seasons and transformation.

We'll use these as bridges into subjects you may not have formally studied: statistics, cognitive science, philosophy, economics, physics, systems thinking, linguistics, neuroscience and more.

### How our daily articles will work

Following Vygotsky's **Zone of Proximal Development (ZPD)**, I'll aim for the space between what you can understand independently and what you can understand with a little intellectual assistance.

Each article will contain:

- **A familiar starting point** from your existing knowledge.
- **A new intellectual tool** rather than just new information.
- **A problem or apparent contradiction** to investigate.
- **Connections between disciplines.**
- **Questions for independent thinking**, including ones without an obvious answer.
- **Real, verifiable sources** for further reading.

Your answers will help me adjust the difficulty. If something is too easy, we'll move faster. If something is difficult, we'll approach it from another direction. I'll keep track of the concepts we've covered in our conversation and avoid repeating lessons, although we may deliberately reuse earlier concepts to understand more advanced ones.

I can't independently send you a message every morning from this chat, but whenever you write **“Today's article”**, we'll continue from where we stopped.

Let's begin.

---

# The Moving Edge
### Article №1 · Friday, 25 December 2026

# When the numbers tell the truth — and lead you to the wrong conclusion

**Fields:** Statistics · Medicine · Philosophy · Decision-making  
**Reading time:** 9 minutes  
**Central concept:** Simpson's paradox  
**Difficulty:** Initial calibration — intermediate

---

## 1. A strange situation in the hospital kitchen

Imagine that your hospital has two kitchen teams, Team A and Team B.

Both prepare 300 patient meals a day. Management wants to know which team is better at finishing meals on time.

At the end of the month, the director presents the following figures from a representative day:

| | Team A | Team B |
|---|---:|---:|
| Meals prepared | 300 | 300 |
| Meals finished on time | 270 | 240 |
| Success rate | **90%** | **80%** |

The director concludes:

> “Team A is considerably more efficient. Team B should learn from them.”

The figures have been checked. Nobody has made an arithmetic mistake. Nobody has falsified anything.

Would you agree with the director?

Before reading further, think about what information you would want to ask for before accepting that conclusion.

Really pause here for a moment.

---

## 2. The information that changes everything

You know from experience that not all patient meals require the same amount of work.

Some are ordinary meals. Others require special preparation because of dietary restrictions, texture modifications or individual medical requirements.

Let's separate the two categories.

### Ordinary meals

| | Team A | Team B |
|---|---:|---:|
| Meals prepared | 240 | 60 |
| Finished on time | 228 | 60 |
| Success rate | 95% | **100%** |

Team B is better.

### Special-diet meals

| | Team A | Team B |
|---|---:|---:|
| Meals prepared | 60 | 240 |
| Finished on time | 42 | 180 |
| Success rate | 70% | **75%** |

Team B is better again.

Now look at all three results together:

| Category | Team A | Team B | Better result |
|---|---:|---:|---|
| Ordinary meals | 95% | 100% | B |
| Special-diet meals | 70% | 75% | B |
| **All meals** | **90%** | **80%** | **A** |

How can Team B be better at **every kind of work**, yet have a worse overall result?

There is no mathematical error.

This phenomenon is called **Simpson's paradox**.

It is one of the most important ideas in statistics, and it has consequences for medicine, education, economics, politics and almost every field in which human beings make decisions using numbers.

---

## 3. The hidden ingredient: proportions

You already understand the principle behind this paradox through cooking.

Imagine two pots containing solutions of different salt concentrations.

You know that the final salt concentration depends not only on how salty each solution is, but also on **how much of each solution you combine**.

If you mix:

- 9 litres of a 1% salt solution;
- 1 litre of a 3% salt solution;

the final concentration is not 2%.

It is:

\[
\frac{9\times1+1\times3}{10}=1.2\%
\]

This is called a **weighted average**.

The larger quantity has a greater influence on the final result.

Exactly the same thing happened in our hospital kitchen.

### Team A

Most of its work was relatively easy.

- 80% ordinary meals
- 20% special meals

Therefore:

\[
0.8\times95+0.2\times70=90\%
\]

### Team B

Most of its work was difficult.

- 20% ordinary meals
- 80% special meals

Therefore:

\[
0.2\times100+0.8\times75=80\%
\]

The overall percentages tell us something about two different things simultaneously:

1. How successfully each team works within each category.
2. What kind of work each team receives.

The director has mistaken the combination of these two factors for a measurement of the first factor alone.

**The numbers are correct. The interpretation is wrong.**

That distinction is at the heart of statistical thinking.

---

## 4. How would a statistician make the comparison fairer?

Suppose we give both teams an imaginary identical workload:

- 150 ordinary meals;
- 150 special-diet meals.

We retain their observed success rates.

| | Team A | Team B |
|---|---:|---:|
| Ordinary success rate | 95% | 100% |
| Special-diet success rate | 70% | 75% |
| Standardized overall rate | **82.5%** | **87.5%** |

Now Team B comes out ahead.

This method is called **standardization**.

Instead of comparing two populations with different compositions directly, we calculate what their results would look like under a common composition.

Notice something subtle: we haven't collected any new information. We have reorganized the information we already possess to answer a more precise question.

This is one of the things that makes mathematics powerful.

It allows us to construct an imaginary situation and investigate it systematically.

In philosophy and science, reasoning about what would happen under different circumstances is related to **counterfactual thinking**.

What would have happened if the circumstances had been different?

Of course, our calculation assumes that the teams' success rates would remain stable under the changed workload. In reality, fatigue, organization and capacity might change too. Standardization is useful, but it isn't a magical proof of ability.

Keep that limitation in mind. We'll return to this kind of problem in a future discussion of causality.

---

## 5. This actually happened in medicine

Our kitchen example is fictional. The following example is real.

In 1986, researchers published a study in the *British Medical Journal* comparing treatments for kidney stones.

Consider two of the treatments, grouped according to the size of the kidney stones.

| Kidney stones | Treatment A: Open surgery | Treatment B: Percutaneous procedure |
|---|---:|---:|
| Small stones | 93% (81/87) | 87% (234/270) |
| Large stones | 73% (192/263) | 69% (55/80) |
| **Overall** | **78% (273/350)** | **83% (289/350)** |

Look carefully.

Treatment A had a higher observed success rate for small stones.

Treatment A also had a higher observed success rate for large stones.

But Treatment B had a higher overall success rate.

Why?

Because Treatment A was used much more frequently for difficult cases involving large stones, while Treatment B was used more frequently for smaller stones.

Stone size influenced both the choice of treatment and the likelihood of success.

In statistics, a variable that influences both the treatment received and the outcome is a typical example of a **confounding variable**.

This doesn't mean the table alone proves which treatment was medically superior. Other differences between the patients and procedures could also matter. But it demonstrates why relying on the overall percentage can be seriously misleading.

**Imagine how consequential a statistical misunderstanding can become when the decision concerns a patient's health rather than a kitchen's performance.**

Source: [Charig et al., *Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy*, BMJ, 1986](https://doi.org/10.1136/bmj.292.6524.879).

---

## 6. A connection with music: information exists in relationships

Now let's approach this through something you understand particularly well.

Imagine that I play you the note F.

What is its harmonic function?

You cannot answer without more information.

In C major, F can be the fourth degree.

In F major, it is the tonic.

In B-flat major, it is the dominant.

Over a G dominant seventh chord, F is the chordal seventh, with a characteristic tendency to resolve downward.

The frequency of the note hasn't changed. Its relationship to its surroundings has.

You would never teach a music student to understand harmony by examining each note in complete isolation.

Yet people frequently try to understand statistics in exactly that way.

They encounter a number:

- 90% success.
- 15% unemployment.
- 20% higher mortality.
- 30% improvement in examination results.

And they assume that the number contains its own interpretation.

It doesn't.

The analogy isn't a mathematical equivalence, but it reveals a common intellectual principle:

> **The meaning of an element often depends on the structure in which it appears.**

In harmony, that structure might be a key, chord or progression.

In statistics, it might be a population, distribution, comparison group or causal relationship.

Your musical training has already taught you a form of relational thinking. We are transferring that ability into a new field.

---

## 7. Why even intelligent people make this mistake

Human beings are naturally attracted to explanations involving visible characteristics.

If a kitchen performs badly, we suspect the workers.

If a school has poor examination results, we suspect the teachers.

If a hospital has a high mortality rate, we suspect the doctors.

But sometimes the explanation lies in the structure of the population being served.

Consider two hospitals.

- Hospital A treats relatively healthy patients undergoing routine procedures.
- Hospital B receives the most serious emergency cases from the entire region.

Hospital B might have a higher mortality rate despite having more experienced doctors.

This is why public health researchers use techniques such as **age standardization** when comparing death rates between countries or populations.

A country with a very old population may have a higher crude annual death rate than a country with a young population, even when people of comparable ages have lower mortality rates in the older country.

The US Centers for Disease Control and Prevention explains this method in its guide to [age adjustment](https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm).

The intellectual habit I want you to develop is this:

Whenever someone presents a comparison, ask yourself:

**Are we comparing performance, or are we also comparing the circumstances under which that performance was produced?**

---

## 8. Now for the genuinely difficult part

You might reasonably conclude that we should always divide data into smaller categories.

Unfortunately, that is not true either.

Sometimes separating data into categories reveals a hidden relationship. At other times, separating it can introduce a misleading relationship that wasn't there before.

The correct decision depends on how the variables are connected causally.

For example, consider these two different situations:

### Situation A

```text
         Difficulty of meals
            ↙          ↘
    Team assigned    Completion time
```

Meal difficulty influences both which team receives the work and how long the work takes.

Accounting for difficulty may help us compare the teams.

### Situation B

```text
Team's working method
          ↓
 Amount of preparation
          ↓
    Completion time
```

Here the amount of preparation is partly a consequence of the team's working method.

If we remove the influence of preparation, we might remove part of the very difference we are trying to measure.

One situation involves a potential **confounder**. The other involves a potential **mediator**.

You don't need to master these distinctions today. I am deliberately taking you to the edge of the next concept.

For now, understand this:

**Mathematics can calculate the relationship between numbers, but mathematics alone cannot always tell us which relationship answers our question.**

For that, we need knowledge of the real world, logical reasoning and an understanding of cause and effect.

A statistician who knows nothing about hospital kitchens might calculate everything correctly and still overlook a crucial distinction that you would notice immediately.

Your practical expertise is not something inferior to theoretical knowledge. It is one of the things necessary for using theoretical knowledge correctly.

---

# Your intellectual exercises

These aren't an examination. Your answers will help me locate your current learning edge.

## Exercise 1 — Apply the new tool

Two teachers work with students at different levels.

| | Teacher A | Teacher B |
|---|---:|---:|
| Advanced students | 90% pass | 95% pass |
| Struggling students | 50% pass | 60% pass |

Teacher A teaches:

- 80 advanced students;
- 20 struggling students.

Teacher B teaches:

- 20 advanced students;
- 80 struggling students.

**Questions:**

1. What is each teacher's overall pass rate?
2. Which teacher has the higher overall rate?
3. Which teacher has the higher rate within each category?
4. If both taught 50 students from each category, what would their standardized results be?
5. Would these figures alone be sufficient to decide which teacher is better?

Try calculating the first two without looking back at the kitchen example.

---

## Exercise 2 — Transfer the idea into your own life

Imagine that your kitchen director wants to introduce a new system for evaluating workers.

The proposed measurement is:

> The number of portions each worker prepares per hour.

**What are three variables that could make this measurement unfair or misleading?**

Then go a step further: how would you design a better measurement system?

You don't need any mathematics for this question. I am interested in how you structure the problem.

---

## Exercise 3 — Think like a philosopher of science

Suppose the hospital director says:

> “I understand that Team B has more difficult work. But patients don't care about statistical adjustments. They care whether their meals arrive on time. Team A delivers 90% on time, and Team B delivers only 80%. Therefore, the overall figures are what matter.”

Is the director wrong?

Or could the director and the statistician both be right because they are answering different questions?

Try to formulate the two questions precisely.

This is the most important exercise in today's article.

---

## Exercise 4 — A little beyond today's lesson

Imagine two neighbouring villages in Kakheti.

You discover that families who use more fertilizer generally harvest fewer tomatoes.

Can you conclude that fertilizer reduces tomato production?

Try to construct **three different explanations** for this observation, including one in which fertilizer actually improves production.

This question is a bridge into a much larger subject: the difference between correlation and causation.

---

# The concepts you have encountered today

| Concept | Meaning |
|---|---|
| **Weighted average** | An average in which some values contribute more than others. |
| **Simpson's paradox** | A statistical relationship that reverses or disappears when groups are combined or separated. |
| **Standardization** | Comparing results using a common population composition. |
| **Confounding** | A causal structure that can distort an observed relationship. |
| **Counterfactual thinking** | Reasoning about what would happen under different circumstances. |
| **Mediation** | A process through which one variable affects another. |

You are not expected to have mastered all six. Today's main objectives are the first three. The others are seeds for future learning.

---

# Sources and further reading

I've selected sources at different levels of difficulty so that you can investigate as deeply as you wish.

### 1. The mathematical phenomenon

**Stanford Encyclopedia of Philosophy — [Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/)**

A particularly valuable article because it examines not only the mathematics but also the philosophical problem of interpreting evidence.

**Difficulty:** Intermediate to advanced.

### 2. The actual medical study

**Charig, Webb, Payne and Wickham (1986) — [Comparison of treatment of renal calculi](https://doi.org/10.1136/bmj.292.6524.879)**

The original published research behind the kidney stone example.

**Difficulty:** Intermediate. The tables are particularly useful.

### 3. How public health researchers make comparisons

**US National Center for Health Statistics — [Age adjustment](https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm)**

A practical explanation of why mortality rates need to be adjusted for population composition.

**Difficulty:** Accessible to intermediate.

### 4. For a deeper intellectual challenge

**Judea Pearl (2014) — [Comment: Understanding Simpson's Paradox](https://doi.org/10.1080/00031305.2014.876829)**

Pearl is one of the most influential researchers in modern causal inference. This article explores why statistical information alone cannot always resolve Simpson's paradox.

**Difficulty:** Advanced. Don't worry if you understand only parts of it.

### 5. The educational method behind our articles

**Lev Vygotsky — [Mind in Society: The Development of Higher Psychological Processes](https://www.hup.harvard.edu/books/9780674576292)**, Harvard University Press, 1978.

Chapter 6, *Interaction Between Learning and Development*, discusses the Zone of Proximal Development.

---

# Your learning map

I'll maintain a map of our progress, distinguishing between encountering an idea and actually mastering it.

| Area | Current status |
|---|---|
| Proportional and practical mathematical reasoning | Existing foundation |
| Musical and relational thinking | Existing foundation |
| Weighted averages | Introduced formally |
| Simpson's paradox | Introduced |
| Statistical standardization | Introduced |
| Confounding | First exposure |
| Counterfactual reasoning | First exposure |
| Causal inference | Possible next frontier |

### Possible future directions

Depending on your answers, our next articles might explore:

- **Why finding a cause is so much harder than finding a pattern.**
- **Why adding another cook can sometimes make a kitchen slower:** queueing theory and bottlenecks.
- **Why the brain hears a musical resolution before it happens:** predictive processing.
- **Why some things become more fragile as they become more efficient:** systems theory.
- **Why tomatoes ripen together:** plant hormones, feedback loops and biological communication.
- **Why explaining something to Luka can improve your own understanding:** metacognition and the learning-by-teaching effect.
- **Why twelve notes became the foundation of Western musical tuning:** logarithms, irrational numbers and the mathematical impossibility of perfect tuning.

These are possibilities, not a fixed syllabus. I want the direction of your curiosity and the quality of your reasoning to influence where we go.

---

**One thought to carry with you today:**

The next time someone tells you that one group performs better than another, resist the immediate temptation to believe or disbelieve them.

Instead, ask:

*What is inside those two averages?*

That small question is the beginning of a much more sophisticated way of seeing the world.

---

When you have time, send me your answers to the exercises, even if they're incomplete. I'm particularly interested in your reasoning for exercises 3 and 4.

And tell me one more thing: **Was today's article too easy, comfortably challenging, or difficult enough that you needed to reread parts of it?**

That will help me find your actual zone of proximal development rather than simply guessing where it is.
