I love this idea. I want to build something like a personal university for you, but without the division between subjects that schools usually make.

You already have considerable practical knowledge about managing people, running an operation, caring for a family and making decisions under pressure. We'll use that knowledge as a starting point, not as a boundary.

We'll explore psychology, economics, medicine, mathematics, history, philosophy, biology, technology and other fields — looking especially for connections between them.

### How we'll do this

- **One article at a time**, usually taking 8–12 minutes to read.
- **A little beyond your current knowledge.** Difficult enough to require thought, but not so difficult that you need another textbook.
- **Real cases and thought experiments**, rather than just explanations.
- **Reliable, checkable sources** for the important ideas.
- **Exactly three test questions** at the end.
- **Adaptive difficulty.** Your answers will help me decide whether to go deeper, move sideways into another discipline or strengthen a particular concept.
- **A learning record.** I'll keep track of the subjects we've covered in our conversation so we can build on them without unnecessarily repeating them.

I can't independently send you a message every morning from this chat, but whenever you return, you can simply say **“Today's article”**, and we'll continue.

Let's begin.

---

# THE MOVING EDGE
### Article No. 001 · Friday, December 25, 2026
## When the numbers tell the truth and still lead you to the wrong conclusion

**Fields:** Statistics, management, medicine, critical thinking  
**Reading time:** 9 minutes  
**Difficulty:** ★★☆☆☆  
**Central idea:** Simpson's paradox

---

## 1. Which of your two employees is better?

Imagine that you are evaluating two room attendants at your hotel. Let's call them Ana and Beatriz.

You have been recording how many rooms pass inspection on the first attempt, without anything needing to be corrected.

At the end of the evaluation period, you have these results:

| Employee | Rooms inspected | Passed first time | Success rate |
|---|---:|---:|---:|
| Ana | 50 | 33 | 66% |
| Beatriz | 50 | 37 | 74% |

Management wants to reward the employee who performed better.

Beatriz seems to be the obvious choice. She cleaned the same number of rooms and had four more rooms pass inspection.

But you know something that management hasn't considered.

Some rooms were occupied by guests who were staying another night. Others were departures requiring a more extensive cleaning before a new guest arrived.

So you separate the results.

### Stayover rooms

| Employee | Inspected | Passed | Success rate |
|---|---:|---:|---:|
| Ana | 10 | 9 | **90%** |
| Beatriz | 40 | 32 | 80% |

Ana performed better.

### Departure rooms

| Employee | Inspected | Passed | Success rate |
|---|---:|---:|---:|
| Ana | 40 | 24 | **60%** |
| Beatriz | 10 | 5 | 50% |

Ana performed better again.

Now put the results together:

| Type of work | Ana | Beatriz |
|---|---:|---:|
| Stayovers | **90%** | 80% |
| Departures | **60%** | 50% |
| **Overall** | 66% | **74%** |

Something very strange has happened.

**Ana performed better in every category, but Beatriz performed better overall.**

There is no arithmetic mistake. Nobody manipulated the records. Nobody lied.

Every number is correct.

How can this be possible?

Take a moment to think about that before continuing.

---

## 2. The hidden ingredient in an average

The answer is that an overall percentage contains two different pieces of information:

- How well somebody performed at each kind of task.
- How much of each kind of task they received.

Ana received four times as many of the more difficult rooms as Beatriz.

Beatriz received four times as many of the easier rooms as Ana.

Their overall percentages are measuring both their performance **and the composition of their workload**.

To understand this mathematically, we need a concept called a **weighted average**.

Suppose Ana's workload consisted of:

- 20% stayovers, with a 90% success rate.
- 80% departures, with a 60% success rate.

Her overall result is:

\[
(0.20 \times 90)+(0.80 \times 60)=66\%
\]

Beatriz's workload was the opposite:

\[
(0.80 \times 80)+(0.20 \times 50)=74\%
\]

The percentages inside the categories favour Ana. The distribution of the work favours Beatriz.

And the second effect is large enough to overwhelm the first.

This phenomenon is called **Simpson's paradox** (*paradoja de Simpson*).

It describes situations in which a statistical relationship observed within separate groups reverses when those groups are combined.

It is named after British statistician Edward H. Simpson, who published an influential paper about it in 1951, although the phenomenon had been observed earlier.

And it has consequences considerably more serious than an employee bonus.

---

## 3. A medical case where this actually happened

In 1986, researchers published a study in the *British Medical Journal* comparing treatments for kidney stones.

Two of the treatments were:

- **Treatment A:** Open surgery.
- **Treatment B:** Percutaneous nephrolithotomy, a procedure that removes stones through a small opening in the skin.

The historical results were as follows:

| Kidney stone size | Treatment A | Treatment B |
|---|---:|---:|
| Small stones | **93%** (81/87) | 87% (234/270) |
| Large stones | **73%** (192/263) | 69% (55/80) |
| **Overall** | 78% (273/350) | **83%** (289/350) |

Look familiar?

Treatment A had a higher observed success rate for both small stones and large stones.

But Treatment B had a higher overall success rate.

Why?

Because Treatment A was used much more frequently for large stones, which were harder to treat successfully.

Treatment B was used more frequently for small stones.

The difficulty of the patients' conditions was unevenly distributed between the treatments.

This is one reason why medical researchers cannot simply compare the recovery percentages of two groups of patients and immediately declare one treatment superior.

In medicine, the composition of a group of patients is sometimes called its **case mix**.

A hospital that treats the most seriously ill patients may have a higher death rate than a hospital that treats relatively healthy patients — even if the first hospital provides better care.

Your daughter's nursing studies will bring her into contact with this problem, particularly when she encounters clinical research, patient outcomes and hospital quality indicators.

There is an important qualification here: this historical study was observational. Even separating patients by stone size does not prove that one treatment caused better outcomes. Other differences between the patients might remain. Nor should these historical results be taken as recommendations about modern kidney stone treatment.

**Source:** [Charig et al. (1986), British Medical Journal — Comparison of treatment of renal calculi](https://www.bmj.com/content/292/6524/879)

---

## 4. How to make a fairer comparison

Let's return to Ana and Beatriz.

Suppose you want to estimate how they would perform if they received exactly the same mixture of rooms.

Imagine giving each of them 100 rooms:

- 50 stayovers.
- 50 departures.

Assume, for this exercise, that their observed success rates remain the same.

### Ana

- 50 stayovers × 90% = 45 successful inspections.
- 50 departures × 60% = 30 successful inspections.

**Total: 75 out of 100.**

### Beatriz

- 50 stayovers × 80% = 40 successful inspections.
- 50 departures × 50% = 25 successful inspections.

**Total: 65 out of 100.**

Now we have a different picture.

| Employee | Actual overall rate | Rate with equal workloads |
|---|---:|---:|
| Ana | 66% | **75%** |
| Beatriz | 74% | 65% |

This method is called **standardization** (*estandarización*).

Instead of allowing each person's different working conditions to influence the comparison, you calculate what their results would look like under a common distribution of conditions.

And here is something particularly interesting.

It wouldn't matter whether you chose a standard workload of:

- 50% stayovers and 50% departures.
- 70% stayovers and 30% departures.
- 20% stayovers and 80% departures.

As long as you applied the same mixture to both employees, Ana would remain ten percentage points ahead, because her observed advantage is ten points in both categories.

You have separated two things that were previously tangled together.

**Performance and circumstance.**

Of course, in the real hotel you would also want more observations before drawing strong conclusions about either employee's ability, as well as information about room condition, inspection consistency and other factors.

Standardization improves the comparison. It doesn't magically produce certainty.

---

## 5. Why countries with better healthcare can have higher death rates

Now let's move from housekeeping to demography.

Imagine two countries.

Country A has excellent healthcare, high life expectancy and a large elderly population.

Country B has poorer healthcare, lower life expectancy and a very young population.

Which country would you expect to have more deaths per thousand inhabitants each year?

You might instinctively choose Country B.

But it is entirely possible for Country A to have the higher death rate.

Consider this invented example:

| Annual deaths per 1,000 people | Country A | Country B |
|---|---:|---:|
| People under 65 | **2** | 4 |
| People aged 65 and older | **40** | 50 |

Country A has lower mortality in both age groups.

However:

- In Country A, 30% of the population is elderly.
- In Country B, only 5% is elderly.

Let's calculate the overall death rates.

**Country A:**

\[
(0.70 \times 2)+(0.30 \times 40)=13.4
\]

**Country B:**

\[
(0.95 \times 4)+(0.05 \times 50)=6.3
\]

Country A has more than twice the overall death rate, despite having lower mortality in both age categories.

In fact, part of the reason Country A has so many elderly people might be that its inhabitants have been successfully surviving into old age.

This is why epidemiologists use **age-standardized mortality rates** when making many comparisons between populations.

They mathematically give different populations the same age structure so they can compare mortality without allowing differences in age distribution to dominate the result.

It is essentially the same technique you used with Ana and Beatriz.

Only the rooms have become age groups, and the inspections have become survival outcomes.

**Source:** [US National Center for Health Statistics — Age Standardization of Death Rates](https://www.cdc.gov/nchs/data/statnt/statnt20.pdf)

---

## 6. The deeper question: Which number is actually correct?

Here is where I want to make things a little more difficult.

You might now conclude that the individual categories are always more trustworthy than the overall result.

But that would be another mistake.

Both sets of numbers can be useful. They answer different questions.

Consider these three questions about the hotel:

| Question | Most relevant measurement |
|---|---|
| Who had more rooms pass inspection last month? | Actual number of successful inspections |
| Who had the higher success rate under the workloads they actually received? | Overall percentage |
| Who would we expect to have the higher success rate under comparable workloads? | Standardized percentage |

Beatriz genuinely had more successful inspections.

Ana genuinely had higher observed success rates within each type of room.

These statements do not contradict each other.

The mistake occurs when we use the answer to one question as though it were the answer to another.

And this leads us into a much deeper field called **causal inference** — the study of how we determine what actually causes something to happen.

A statistician needs to understand more than numbers. They need to understand how those numbers came into existence.

For example:

- Who decided which rooms Ana received?
- Was she given the difficult rooms because she was more experienced?
- Did she have better equipment?
- Were both employees inspected by the same supervisor?
- Were the departure rooms equally difficult?
- Did either employee receive assistance?

A spreadsheet cannot necessarily tell you these things.

Someone who understands the work might.

This is one reason why practical experience and mathematical knowledge are particularly powerful when combined.

A statistician might recognize the paradox. An experienced hotel supervisor might recognize the hidden variable that explains it.

Together, they can reach a better conclusion than either could alone.

---

## 7. A trap involving fairness

Imagine a manager who always assigns the most difficult tasks to the most competent employees.

At the end of the year, the manager evaluates everybody using only their overall success rates.

What might happen?

The most capable employees could receive the worst evaluations precisely because they were trusted with the hardest work.

The manager might then reward the people who received the easiest assignments.

Over time, employees might discover that accepting difficult work damages their chances of receiving a bonus or promotion.

The measurement system would begin to discourage the very behaviour the organization wants to encourage.

This connects statistics with economics and psychology, particularly the study of **incentives**.

There is a related principle known as **Goodhart's law**, often summarized as:

> When a measure becomes a target, it ceases to be a good measure.

We will explore that principle properly in a future article. For now, notice how easily a mathematical problem can become a problem of human behaviour, motivation and organizational culture.

---

## 8. A tool to carry into everyday life

From today onward, whenever somebody presents you with a comparison using percentages, averages or rates, mentally ask four questions:

1. **What exactly is being measured?**
2. **Are the groups being compared under similar conditions?**
3. **Could the groups contain different proportions of easy and difficult cases?**
4. **Would the conclusion change if both groups had the same composition?**

You can apply these questions to:

- Hospital recovery rates.
- School examination results.
- Employee productivity.
- Crime statistics.
- Salaries between professions.
- Hotel guest satisfaction scores.
- The effectiveness of medicines.
- Claims made by politicians.
- Comparisons between countries.

You don't need to become suspicious of every statistic.

You need to become curious about what the statistic contains.

That is a much more powerful habit.

---

## The idea to remember

**An average describes not only what happened within a group, but also who or what was included in that group, and in what proportions.**

Sometimes changing those proportions can completely reverse a conclusion, without changing a single underlying result.

The numbers can be perfectly honest.

The interpretation can still be wrong.

---

## Sources and further reading

These are real publications you can consult to explore today's ideas.

1. **Edward H. Simpson (1951).** [The Interpretation of Interaction in Contingency Tables](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x). *Journal of the Royal Statistical Society, Series B.*  
   The original paper after which the paradox is named. More mathematical.

2. **Charig, Webb, Payne and Wickham (1986).** [Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy](https://www.bmj.com/content/292/6524/879). *British Medical Journal.*  
   The actual medical study behind the kidney stone example.

3. **Stanford Encyclopedia of Philosophy.** [Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/).  
   A deeper examination of the relationship between statistics, probability, evidence and causation.

4. **Anderson and Rosenberg (1998).** [Age Standardization of Death Rates: Implementation of the Year 2000 Standard](https://www.cdc.gov/nchs/data/statnt/statnt20.pdf). *National Center for Health Statistics.*  
   How standardization works in real public health statistics.

5. **Judea Pearl (2014).** [Understanding Simpson's Paradox](https://doi.org/10.1080/00031305.2014.876829). *The American Statistician.*  
   A more advanced exploration of why understanding cause and effect is necessary to decide which statistical comparisons are meaningful.

---

## Your learning record

| Concept | Status |
|---|---|
| Weighted averages | Introduced |
| Simpson's paradox | Introduced |
| Statistical standardization | Introduced |
| Hidden variables and confounding | Introduced |
| Causal inference | First encounter |
| Incentives and Goodhart's law | Reserved for deeper exploration |

I'll update this record based on your answers, rather than assuming that reading something is the same as mastering it.

---

# Your three questions

Try to answer without looking back at the article. You can use a calculator for the second question. This is a test of your understanding, not your mental arithmetic.

### Question 1 — Recognizing the principle

A hospital has a lower survival rate overall than another hospital, but a higher survival rate within every category of illness severity.

Which of the following could explain this reversal?

**A.** The first hospital treats a greater proportion of seriously ill patients.  
**B.** The first hospital treats a greater proportion of mildly ill patients.  
**C.** Such a result is mathematically impossible unless someone made a calculation error.

### Question 2 — Applying the mathematics

Two laundry companies are being evaluated.

| Type of laundry | Company X success rate | Company Y success rate |
|---|---:|---:|
| Ordinary sheets | 98% | 96% |
| Heavily stained sheets | 70% | 60% |

You decide to compare them using a standardized workload consisting of **75% ordinary sheets and 25% heavily stained sheets**.

What standardized success rate would each company achieve, and by how many percentage points would the better company lead?

### Question 3 — Understanding the limits of the evidence

A supervisor discovers that Employee A has a higher success rate than Employee B in every category of room, after separating stayovers from departures.

Can the supervisor conclude, with absolute certainty, that Employee A's greater personal skill caused the difference?

**A.** Yes, because separating the room categories eliminates every possible alternative explanation.  
**B.** No, because other differences such as equipment, assistance, room condition or inspection standards could still influence the results.  
**C.** Yes, provided both employees cleaned exactly the same total number of rooms.
