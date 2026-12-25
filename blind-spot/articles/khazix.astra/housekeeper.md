I love this idea. Let's make this a continuing, personalised education — one that starts with the knowledge you've accumulated through your life and work, but gradually takes you into subjects you might never have thought to study.

You already have considerable practical knowledge of leadership, human behaviour, organisation, responsibility, language, economics and caregiving. We can use that as a foundation for exploring statistics, psychology, philosophy, biology, history, linguistics, economics, medicine, technology and much more.

**I won't confuse what you haven't formally studied with what you aren't capable of understanding.**

## How we'll learn together

The psychologist Lev Vygotsky described the *zone of proximal development* as the distance between what someone can accomplish independently and what they can accomplish with appropriate guidance.

That's where we'll aim to work.

Each article will include:
- **A familiar starting point** — something you already understand through experience.
- **An intellectual stretch** — a concept that takes you beyond your current understanding.
- **A case to investigate** — where you have to think rather than simply absorb information.
- **Connections between disciplines** — so that knowledge becomes a network rather than a collection of isolated facts.
- **Reliable, accessible sources** — including original research where appropriate.
- **Three precise comprehension questions** — which I'll use to calibrate the next article.

I'll maintain a learning record as we progress, distinguishing between concepts we've encountered and concepts you've actually mastered. I'll use the conversation history available to me to avoid unnecessary repetition.

One practical limitation: I can't independently initiate a daily message from this chat. But whenever you return, even if you simply write **“Today's article”**, we can continue the sequence. Keeping this conversation together will help me track your progress.

Let's begin.

---

# THE MOVING EDGE
### Article 001 · Friday, 25 December 2026

# When the numbers tell the truth and lead you to the wrong conclusion

**Fields:** Statistics · Management · Medicine · Critical thinking

**Reading time:** 9–12 minutes  
**Difficulty:** Initial calibration  
**Central concept:** Simpson's paradox

---

## 1. A decision at your hotel

Imagine that your manager asks you to evaluate two laundry companies.

You've already had problems with sheets coming back grey. The hotel is considering changing suppliers, and you're asked to recommend which company deserves the contract.

Over several weeks, you collect the following information.

| | Company A | Company B |
|---|---:|---:|
| Sheets sent for washing | 100 | 100 |
| Sheets returned in unacceptable condition | 14 | 17 |
| Failure rate | 14% | 17% |

The manager looks at the figures.

> “Company A is clearly better. Renew their contract.”

The arithmetic is correct. Both companies washed the same number of sheets. Company A returned fewer unacceptable sheets.

There is no obvious dishonesty, no missing paperwork and no mathematical mistake.

**Would you agree with the manager?**

Before reading further, think about what additional information someone with your experience might want to know.

What might be different about the sheets themselves?

---

## 2. A rather inconvenient discovery

You decide to examine the individual laundry records.

You discover that the sheets fall into two categories:

- **Routine washing:** sheets with ordinary use and relatively little staining.
- **Difficult washing:** sheets with heavy staining, oils, cosmetics or other stubborn marks.

You separate the records.

### Routine washing

| | Company A | Company B |
|---|---:|---:|
| Sheets received | 80 | 20 |
| Unacceptable results | 8 | 1 |
| Failure rate | **10%** | **5%** |

Company B performs better.

Now look at the more difficult work.

### Difficult washing

| | Company A | Company B |
|---|---:|---:|
| Sheets received | 20 | 80 |
| Unacceptable results | 6 | 16 |
| Failure rate | **30%** | **20%** |

Company B performs better again.

But remember the original results:

| Type of work | Company A failure rate | Company B failure rate | Better company |
|---|---:|---:|---|
| Routine | 10% | 5% | B |
| Difficult | 30% | 20% | B |
| **All sheets combined** | **14%** | **17%** | **A** |

Something extraordinary has happened.

**Company B is better at every individual type of work, yet appears worse when all the work is combined.**

Check the arithmetic yourself. There is no trick.

How can a company lose the competition overall when it wins every category?

---

## 3. Meet Simpson's paradox

This phenomenon is known as **Simpson's paradox**, named after the British statistician Edward Hugh Simpson, who published an influential paper about it in 1951.

It occurs when a statistical relationship observed within separate groups disappears or reverses when those groups are combined.

The answer to our laundry mystery lies not in the quality of the washing alone, but in the **distribution of the workload**.

Company A received mostly easy work.

Company B received mostly difficult work.

### Company A's workload

🟦🟦🟦🟦🟦🟦🟦🟦🟥🟥

### Company B's workload

🟦🟦🟥🟥🟥🟥🟥🟥🟥🟥

🟦 Routine washing · 🟥 Difficult washing

Company B was given a much harder examination.

The original statistics measured two things at once:

1. How well each company washes sheets.
2. How difficult the sheets were to wash.

The manager thought they were measuring only the first.

That distinction is enormously important.

> **A measurement can be perfectly accurate without accurately answering the question you think you're asking.**

---

## 4. Going one mathematical step further

Let's introduce a mathematical idea that will help you understand precisely why this happens.

It's called a **weighted average**.

Suppose a company has a failure rate of 10% for routine work and 30% for difficult work.

You might be tempted to calculate its average failure rate like this:

(10% + 30%) ÷ 2 = 20%

But that would only be correct if it received equal amounts of both kinds of work.

Company A receives 80% routine work and 20% difficult work.

We therefore calculate:

- Routine contribution: 0.80 × 10% = 8%
- Difficult contribution: 0.20 × 30% = 6%

**Total failure rate: 14%.**

For Company B:

- Routine contribution: 0.20 × 5% = 1%
- Difficult contribution: 0.80 × 20% = 16%

**Total failure rate: 17%.**

The percentages are being given different amounts of influence. They have different *weights*.

This is why the overall results reverse.

### Now let's make the competition fair

Imagine that you have the power to give both companies exactly 50 routine sheets and 50 difficult sheets.

Assuming their observed performance rates hold, what would you expect?

| | Company A | Company B |
|---|---:|---:|
| Routine contribution | 5% | 2.5% |
| Difficult contribution | 15% | 10% |
| **Expected failure rate** | **20%** | **12.5%** |

Company B now wins convincingly.

The fractional result is an expected average over repeated batches, not a claim that half a sheet will be damaged.

What we have just done has a technical name: **direct standardisation**.

We have compared two groups using the same reference distribution.

And without leaving the hotel's laundry department, you have just learned a statistical method used by epidemiologists and public health researchers around the world.

---

## 5. From a hotel laundry to a hospital

Imagine your daughter eventually works in a hospital that specialises in treating patients with serious complications of diabetes.

Another hospital nearby mainly treats patients whose diabetes is relatively well controlled.

At the end of the year, the government publishes mortality statistics.

| Hospital | Percentage of patients who died |
|---|---:|
| General hospital | 4% |
| Specialist hospital | 9% |

A newspaper publishes the headline:

> **Patients more than twice as likely to die at specialist hospital.**

The figures might be entirely accurate.

But does that mean the specialist hospital provides worse medical care?

Of course, you probably already suspect the problem.

The specialist hospital receives patients who are much sicker to begin with.

In medicine, this is related to what researchers call **case mix** — the combination of characteristics and levels of illness among the patients being treated.

A fair comparison might need to consider:

- Age.
- Severity of illness.
- Kidney function.
- Other medical conditions.
- Whether patients arrived as emergencies.
- How advanced their complications were before treatment.

Hospitals that accept the most difficult cases can appear to perform worse precisely because they undertake work that other hospitals cannot handle.

This is one reason researchers use methods such as *risk adjustment* and *standardisation* when comparing health outcomes.

### A thought experiment

Imagine a government that rewards hospitals solely for having low mortality rates, without considering how sick their patients are.

What incentive might that create?

Think about it before continuing.

A hospital might become reluctant to accept seriously ill patients because treating them could damage its reported performance.

The measurement intended to improve healthcare could encourage behaviour that makes healthcare worse.

That takes us into another field entirely: the economics of incentives. We'll return to that in a future article.

---

## 6. A real historical case: Was a university discriminating against women?

In 1973, the University of California, Berkeley, received applications from thousands of people seeking admission to graduate programmes.

The overall admission figures showed approximately:

| Applicants | Admission rate |
|---|---:|
| Men | 44% |
| Women | 35% |

At first sight, the university appeared to be substantially favouring men.

In 1975, researchers Peter Bickel, Eugene Hammel and William O'Connell published an investigation in the prestigious scientific journal *Science*.

They examined the admissions process department by department.

What they discovered was more complicated than the overall figures suggested.

Women had disproportionately applied to departments that were particularly difficult to enter. Men had applied more frequently to departments with higher acceptance rates.

When the researchers accounted for departmental differences, the aggregate pattern largely disappeared, and their analysis found a small overall tendency in the opposite direction.

Does this prove that women experienced no discrimination?

**No. And this is where I want to stretch your thinking a little further.**

It leaves other important questions unanswered.

Why were women and men applying to different departments in the first place?

Were there social expectations influencing their choices? Were certain academic fields less welcoming to women? Did departments attracting more women receive fewer resources?

The statistics helped answer one question about admissions decisions. They could not settle every question about equality of opportunity.

This is a deeper lesson than Simpson's paradox itself:

> **Before deciding which statistics to trust, you must decide precisely which question you want the statistics to answer.**

---

## 7. Could you accidentally be unfair to your own staff?

Let's bring this knowledge back to your work as a supervisor of 14 room attendants.

Imagine two hypothetical employees, Elena and Marta.

At the end of a month, the records show:

| | Elena | Marta |
|---|---:|---:|
| Rooms cleaned | 240 | 200 |
| Rooms requiring corrections | 12 | 14 |
| Correction rate | 5% | 7% |

Elena appears faster and more accurate.

But suppose Marta is the person you regularly trust with:

- Rooms left particularly dirty.
- Large family departures.
- Rooms requiring additional attention.
- Difficult guest requests.
- Helping inexperienced colleagues.

You might be unconsciously penalising Marta for being the person you trust most.

In fact, consider this possibility:

**A particularly competent employee can produce worse performance statistics because their competence causes them to be assigned more difficult work.**

There is a circular relationship:

1. Someone demonstrates considerable ability.
2. The supervisor gives them harder assignments.
3. Harder assignments produce less favourable raw statistics.
4. Management concludes that the employee is less capable.

Their ability has indirectly contributed to the appearance of poor performance.

That is why good management requires more than collecting numbers. It requires understanding the processes that produced those numbers.

Your years of practical experience give you something a spreadsheet cannot provide by itself: knowledge of how work is actually distributed.

Statistics can make that practical knowledge more precise, more defensible and easier to communicate to management.

---

## 8. The danger of learning this lesson too well

There is a tempting conclusion you might draw from today's article:

*Whenever the overall statistics disagree with the separate groups, always trust the separate groups.*

That would be a mistake.

Sometimes the combined figures are exactly what you need.

Return to the laundry companies.

If your question is:

**“Which company actually returned fewer unacceptable sheets last month?”**

The answer is Company A.

If your question is:

**“Which company would probably perform better if both received comparable sheets?”**

The evidence favours Company B, assuming the categories are comparable and the observed rates reflect their underlying performance.

Those answers are different because the questions are different.

Neither calculation is inherently dishonest.

Furthermore, dividing data into groups can sometimes introduce bias rather than remove it. Choosing which factors to account for requires understanding cause and effect, not just arithmetic.

This is the beginning of a much larger intellectual subject called **causal inference** — the study of how we can establish what causes what.

We will explore that gradually.

---

## 9. A mental tool to keep for the rest of your life

Whenever someone presents you with a comparison between two groups, whether in a newspaper, a management meeting, a medical consultation or a political debate, ask yourself four questions:

1. **Are these groups doing or experiencing comparable things?**
2. **Could the difficulty or underlying risk be distributed differently?**
3. **What happens if I compare equivalent cases?**
4. **Does this measurement actually answer the question being asked?**

You don't need to remember the mathematical formula every time.

But remember the two laundry companies.

One was better at washing every kind of sheet and still appeared to be worse.

That image is a mental model you can carry into many areas of your life.

---

## 10. Today's intellectual vocabulary

| Term | Meaning | Spanish equivalent |
|---|---|---|
| **Simpson's paradox** | A statistical relationship that disappears or reverses when groups are combined. | Paradoja de Simpson |
| **Weighted average** | An average in which some values contribute more than others. | Promedio ponderado |
| **Standardisation** | Comparing groups using a common reference distribution. | Estandarización |
| **Case mix** | The combination of different kinds of cases being handled. | Casuística / composición de casos |
| **Confounding** | A distortion of an association when other factors influence the comparison and the outcome. | Confusión estadística |
| **Causal inference** | Reasoning about whether one thing actually causes another. | Inferencia causal |

You needn't memorise all six today. The first three are our main learning objectives.

---

## Sources and further reading

The laundry, hospital and housekeeping examples are constructed for this lesson. The statistical principles and Berkeley admissions case are documented in the following sources.

### 1. Simpson's original scientific paper

**E. H. Simpson (1951).** *The Interpretation of Interaction in Contingency Tables.* Journal of the Royal Statistical Society: Series B, 13(2), 238–241.

[Read the original paper — JSTOR](https://www.jstor.org/stable/2984065)

The paper associated with the modern name of the paradox. The mathematics is more advanced than today's article.

### 2. A deeper explanation of the paradox

**Stanford Encyclopedia of Philosophy.** *Simpson's Paradox.*

[Read the article — Stanford University](https://plato.stanford.edu/entries/paradox-simpson/)

Particularly valuable because it examines the relationship between statistics, philosophy and causation, including why there is no universal rule for choosing between aggregated and separated data.

### 3. The Berkeley admissions investigation

**Bickel, P. J., Hammel, E. A., & O'Connell, J. W. (1975).** *Sex Bias in Graduate Admissions: Data from Berkeley.* Science, 187(4175), 398–404.

[Read the original research — Science](https://doi.org/10.1126/science.187.4175.398)

The actual historical study discussed in Section 6.

### 4. How public health researchers standardise comparisons

**Robert N. Anderson & Harry M. Rosenberg (1998).** *Age Standardization of Death Rates: Implementation of the Year 2000 Standard.* National Center for Health Statistics, CDC.

[Read the official report — PDF](https://www.cdc.gov/nchs/data/statnt/statnt20.pdf)

An example of the same underlying mathematical technique we used for the laundry companies, applied to mortality statistics.

### 5. The educational approach behind our series

**Lev Vygotsky (1978).** *Mind in Society: The Development of Higher Psychological Processes*, particularly Chapter 6, *Interaction Between Learning and Development*.

[Book information — Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

The theoretical foundation for the way we'll approach your learning.

---

# Your learning record

### Day 1 — Building statistical judgement

| Concept | Current status |
|---|---|
| Simpson's paradox | Introduced |
| Weighted averages | Introduced |
| Direct standardisation | Introduced |
| Confounding | First exposure |
| Causal inference | First exposure |
| Measurement and incentives | Seed planted for a future lesson |

**Possible directions for the next article**, depending on your answers:

- Why rewarding people for hitting targets can make an organisation perform worse.
- Why a medical test that is 99% accurate can still give surprisingly misleading results.
- How scientists distinguish a genuine cause from a coincidence.
- Why your brain sometimes finds patterns that don't exist.

We'll also move well beyond statistics as the series develops. Your work and family life will be starting points, not boundaries around what you can learn.

---

# Your three questions

Try to answer without looking back at the article. You can use a calculator for the second question.

These are not tests of your memory. They are tests of whether you can transfer the idea to a slightly different situation.

### Question 1 — Understanding the paradox

Two room attendants clean both standard rooms and suites.

Ana has a lower correction rate than Beatriz in standard rooms. Ana also has a lower correction rate than Beatriz in suites.

Nevertheless, Ana has a higher overall correction rate.

Which of the following could explain this?

**A.** Ana cleans a much higher proportion of suites, which are more difficult to clean correctly.

**B.** Ana and Beatriz clean exactly the same proportions of standard rooms and suites.

**C.** Ana must have made an arithmetic mistake.

**D.** This result is mathematically impossible.

Choose one answer.

### Question 2 — Applying the mathematics

A third laundry company has the following failure rates:

- Routine sheets: **5%**
- Difficult sheets: **25%**

You send it 100 sheets, of which 70 are routine and 30 are difficult.

**What is its expected overall failure rate?**

Give your answer as a percentage.

### Question 3 — Applying scientific judgement

Hospital A has a mortality rate of 8%. Hospital B has a mortality rate of 5%.

Hospital A receives considerably more critically ill patients.

You want to determine which hospital provides better treatment to patients with comparable medical conditions.

Which approach is most scientifically appropriate?

**A.** Immediately conclude that Hospital B provides better treatment.

**B.** Immediately conclude that Hospital A provides better treatment because it accepts harder cases.

**C.** Compare patient outcomes after accounting for relevant differences in illness severity and other pre-treatment risk factors.

**D.** Disregard all mortality statistics because statistics cannot be trusted.

Choose one answer.

---

**Send me your three answers, even if you're uncertain.** Getting something wrong will be useful information, not a failure. It will help me locate the edge of your current understanding so that our next step is neither too easy nor too far beyond your reach.
