I like this idea very much. I'd like us to build something like a **personal university, with a curriculum that grows and changes as you do.**

You're particularly interesting to teach because you already have considerable practical knowledge that belongs to several academic disciplines, even if you've never needed to use their academic names.

You manage people, allocate scarce resources, negotiate competing needs, maintain quality standards, care for someone with a chronic illness, navigate different languages and cultures, and make decisions with incomplete information.

Those are excellent foundations for exploring statistics, psychology, economics, medicine, philosophy, linguistics, mathematics and the sciences.

I won't assume that because you haven't formally studied something, you aren't capable of understanding it.

## How we'll approach your learning

We'll use Lev Vygotsky's **Zone of Proximal Development (ZPD)** — the space between what you can already understand independently and what you could understand with some well-placed guidance.

Each article will have several elements:

- **A familiar starting point** — something connected to your experience or previous learning.
- **An intellectual stretch** — an idea that takes you beyond your current understanding.
- **A bridge between disciplines** — showing how knowledge in one field illuminates another.
- **A moment to think independently** — before I give you an explanation.
- **Questions that reveal your reasoning** — not simply whether you remember the facts.
- **Real, checkable sources** — including original research, universities and reputable institutions.
- **A record of our progress** — so we build on previous knowledge rather than unnecessarily repeating it.

We won't limit ourselves to subjects that are useful for your job. We'll also explore things simply because they are fascinating and because you deserve the pleasure of understanding them.

I'll adjust the difficulty according to your answers. Eventually, I'll remove some of the guidance as you become more independent in each subject.

One practical limitation: I can't initiate a new conversation or deliver an article automatically each morning from this chat. But whenever you say **“Today's article”**, I'll continue the series, using our available conversation history and learning record to avoid repetition.

Let's begin.

---

# The Moving Edge
### Article 001 · Friday, 25 December 2026
# When the numbers tell the truth and still deceive you

*Statistics • Critical thinking • Management • Medicine*

**Reading time:** 9 minutes  
**Difficulty:** 2.5/5 — our starting calibration  
**Today's intellectual tool:** Simpson's paradox

---

## 1. You have a decision to make

Imagine that the hotel is considering changing laundry companies.

You've been unhappy with the sheets coming back grey, and management has agreed to conduct a trial with two different companies.

We'll call them Laundry A and Laundry B.

Over several weeks, each company washes 100 sheets. You inspect them when they return.

These are your results.

| | Laundry A | Laundry B |
|---|---:|---:|
| Sheets washed | 100 | 100 |
| Sheets returned grey | 13 | 25 |
| Defect rate | 13% | 25% |
| Acceptable sheets | 87% | 75% |

*These are invented figures for our case study.*

The general manager asks which company you recommend.

Laundry A seems the obvious choice. It returns almost half as many grey sheets.

You have numbers to support your recommendation. You have inspected the sheets yourself. Both companies have washed the same number.

It seems like a fair comparison.

### Stop and think

Before continuing, imagine yourself in that meeting.

**What information, if any, would you want before making your recommendation?**

Try to identify something that might make this comparison unfair, even though both companies washed exactly 100 sheets.

Give yourself a moment.

---

## 2. A small detail changes everything

One of your room attendants mentions something important.

Laundry A received mostly newer sheets, while Laundry B received mostly older sheets that were already beginning to deteriorate.

You decide to separate the results into two groups.

### Newer sheets

| | Laundry A | Laundry B |
|---|---:|---:|
| Sheets washed | 90 | 20 |
| Returned grey | 9 | 1 |
| Defect rate | 10% | **5%** |

Laundry B performs better.

### Older sheets

| | Laundry A | Laundry B |
|---|---:|---:|
| Sheets washed | 10 | 80 |
| Returned grey | 4 | 24 |
| Defect rate | 40% | **30%** |

Laundry B performs better again.

Now look at the complete picture.

| Type of sheet | Laundry A | Laundry B | Better result |
|---|---:|---:|---|
| Newer | 10% | 5% | B |
| Older | 40% | 30% | B |
| **All sheets combined** | **13%** | **25%** | **A** |

Something extraordinary has happened.

**Laundry B performs better in every individual category, yet performs worse when those categories are combined.**

Nobody has lied.

Nobody has made a calculation error.

Every number in both tables is correct.

And yet the conclusion has reversed.

This phenomenon has a name.

It is called **Simpson's paradox**.

---

## 3. How can that possibly happen?

The explanation lies in something called a *weighted average*.

You probably already understand weighted averages intuitively through your work.

Imagine that two room attendants tell you how long they take to prepare a room.

- Ana takes 20 minutes.
- Carmen takes 40 minutes.

You might say the average is 30 minutes.

But suppose Ana cleaned nine rooms and Carmen cleaned only one.

The actual average time per room would be:

\[
\frac{(9\times20)+(1\times40)}{10}
\]

\[
=\frac{220}{10}=22\text{ minutes}
\]

Not 30.

Ana's performance has more influence on the overall average because she cleaned more rooms.

That is what *weight* means in statistics: how much influence a particular observation or group has on the final result.

Now return to our laundry companies.

Laundry A had a relatively easy assignment.

- 90% newer sheets
- 10% older sheets

Laundry B had a much harder assignment.

- 20% newer sheets
- 80% older sheets

The difficulty of their assignments was so different that it overwhelmed Laundry B's apparent advantage in both categories.

We were measuring two things at once without realizing it:

1. How well each laundry company performed.
2. How difficult the sheets were to clean.

We thought we were measuring only the first.

That is where the deception entered.

---

## 4. How would a statistician make the comparison fair?

Let's give each company the same imaginary basket of laundry.

Suppose each receives:

- 50 newer sheets.
- 50 older sheets.

Using the defect rates we observed, we can estimate what would happen.

### Laundry A

Newer sheets:

50 × 10% = 5 grey sheets.

Older sheets:

50 × 40% = 20 grey sheets.

**Expected total: 25 grey sheets.**

### Laundry B

Newer sheets:

50 × 5% = 2.5 grey sheets.

Older sheets:

50 × 30% = 15 grey sheets.

**Expected total: 17.5 grey sheets.**

Of course, we cannot have half a physical sheet. These are expected averages over repeated batches.

| Standardized comparison | Laundry A | Laundry B |
|---|---:|---:|
| Expected defect rate | 25% | 17.5% |

Now Laundry B looks considerably better.

This technique is called **standardization**.

Instead of comparing two groups with different compositions, we calculate how they would perform under a common distribution of conditions.

In a real investigation, we would also want more observations, particularly because some of our groups are small. Ideally, we would randomly distribute comparable sheets between the two companies and repeat the trial.

The evidence now favors B, but it doesn't yet prove that B is intrinsically better.

There might be other differences we haven't considered.

That distinction — between evidence and proof — will become important in future articles.

---

## 5. From a hotel laundry to a hospital

Now let's travel into your daughter's field: nursing and medicine.

Imagine two hospitals.

Hospital A has a patient mortality rate of 3%.

Hospital B has a patient mortality rate of 8%.

Which hospital provides better medical care?

Your first instinct might be Hospital A.

But suppose Hospital B is a specialist hospital that receives patients with advanced cancers, severe infections, complicated heart conditions and serious injuries transferred from smaller hospitals.

Hospital A treats relatively uncomplicated cases.

It is entirely possible for Hospital B to have:

- Better survival rates among seriously ill patients.
- Better survival rates among moderately ill patients.
- Better survival rates among patients with minor conditions.
- A worse overall survival rate.

Exactly the same mathematical phenomenon we encountered with the sheets.

This is one reason healthcare researchers use methods known as **risk adjustment** when comparing medical outcomes.

They attempt to account for differences in patients' underlying risks.

Otherwise, a hospital could appear to improve its performance simply by refusing to accept patients who are more likely to die.

Think about the consequences of that.

A poorly designed measurement system could actually reward an institution for avoiding the people who need it most.

Mathematics has suddenly become an ethical question.

---

## 6. This actually happened in the history of university admissions

In 1973, researchers examined graduate admissions at the University of California, Berkeley.

The overall admission figures appeared to show a substantial disadvantage for women.

Approximately:

| Applicants | Admission rate |
|---|---:|
| Men | 44% |
| Women | 35% |

At first sight, this suggested discrimination against female applicants.

But when researchers examined admissions department by department, they discovered a considerably more complicated picture.

Women had disproportionately applied to departments with highly competitive admission rates. Men had disproportionately applied to departments with higher admission rates.

The department-level analysis did not support the same straightforward conclusion as the overall figures. In several departments, women actually had higher admission rates.

The researchers published their findings in the prestigious scientific journal *Science* in 1975.

But there is another layer to this story.

Does that mean there was no inequality whatsoever?

Not necessarily.

We might then ask:

- Why were women applying to different departments?
- Were some professional fields less welcoming to women?
- Were women receiving different educational opportunities earlier in life?
- Were social expectations influencing their choices?
- Why did some departments have fewer places available?

The statistics help us refine the question. They do not settle every social or ethical issue.

**Sometimes discovering that your first explanation is wrong is the beginning of a much more interesting investigation.**

---

## 7. An uncomfortable question about your own profession

Let's return to your team of 14 room attendants.

Imagine that you receive a monthly productivity report.

| Employee | Average rooms completed per shift |
|---|---:|
| Isabel | 15 |
| Lucía | 11 |

Management believes Lucía needs to improve.

But you know that Lucía is particularly reliable when dealing with difficult rooms. You frequently assign her rooms that require considerable additional attention.

Isabel handles more straightforward assignments.

What if Lucía is actually faster at cleaning every type of room, but finishes fewer rooms overall because of the assignments she receives?

And what if her competence is precisely the reason she receives those more difficult assignments?

Then something rather unfair has happened.

**Her competence has caused her to receive work that makes her appear less competent.**

This is not only a statistical problem. It is a management problem, a psychological problem and a moral problem.

If the hotel rewards employees exclusively for the number of rooms completed, what behaviors might it encourage?

Employees might begin to:

- Avoid difficult rooms.
- Resist helping colleagues.
- Rush inspections.
- Conceal maintenance problems.
- Compete for easier assignments.

Meanwhile, the employees who are most willing to take responsibility might receive the worst performance evaluations.

There is another important scientific principle hiding here, concerning what happens when measurements become targets.

We'll explore that separately in a future article.

---

## 8. A more advanced idea: confounding variables

You are now ready for a piece of vocabulary used in scientific research.

A **confounding variable** is a factor that can distort the apparent relationship between two things because of how it influences both the exposure or assignment and the outcome.

In our laundry example, the age of the sheets is a potential confounding variable.

It affects which company receives particular sheets, and it also affects how likely those sheets are to come back grey.

We can draw the relationship like this:

```text
                 AGE OF SHEETS
                  /         \
                 ↓           ↓
       Laundry assigned    Likelihood of
                 │         returning grey
                 │              ↑
                 └──────────────┘
```

We want to understand the effect of the laundry company on the likelihood of a sheet returning grey.

But there is another pathway through the age of the sheets.

Unless we account for it appropriately, we may mistake the influence of one thing for the influence of another.

This is one of the central problems of scientific research.

It is also why a newspaper headline such as:

> People who drink coffee live longer.

doesn't necessarily demonstrate that coffee extends people's lives.

We would want to know about other differences between coffee drinkers and non-coffee drinkers.

Their income, health, smoking habits, occupations, diet, age and other factors might influence the result.

Scientists spend enormous amounts of time trying to disentangle these relationships.

And even advanced statistical techniques cannot always compensate for missing information.

---

## 9. A trap even intelligent people fall into

You might now conclude that we should always separate statistics into smaller categories.

But that would be going too far.

Sometimes the overall figure is the correct one for the question being asked.

Consider our two laundry companies.

If I ask:

**“Which company returned fewer grey sheets during the trial?”**

The answer is A.

If I ask:

**“Which company appears likely to do a better job when given comparable sheets?”**

The answer is B, based on our current evidence.

These are different questions.

Neither answer contradicts the other.

And in more complicated situations, separating data according to the wrong variable can itself introduce bias.

The real intellectual skill is not simply knowing how to calculate percentages.

It is knowing **which comparison answers the question you actually care about.**

That is a much deeper form of mathematical understanding.

---

# Your turn: the thinking laboratory

These questions are how I'll discover where the edge of your current understanding lies.

They are not an examination. I'm much more interested in how you arrive at your conclusions than whether you get everything right.

## Question 1 — Applying the idea

You are comparing two room attendants.

| Type of room | María | Patricia |
|---|---:|---:|
| Average time for a stayover room | 18 minutes | 20 minutes |
| Average time for a checkout room | 35 minutes | 40 minutes |
| Overall average time per room | 32 minutes | 24 minutes |

María is faster at both types of room.

Yet Patricia has a much lower overall average.

**Without doing any calculations, what can you infer about the kinds of rooms each woman is probably being assigned?**

---

## Question 2 — Designing a fair system

Suppose the general manager gives you permission to redesign the housekeeping productivity report.

You can include five measurements.

You want the report to reward productivity without punishing people who take on difficult work or encouraging employees to sacrifice quality.

**Which five measurements would you choose, and why?**

There isn't one correct answer here.

This question requires you to combine your professional experience with today's statistical knowledge.

---

## Question 3 — Transferring knowledge to medicine

Imagine a study finds that people who take medication for diabetes have more health complications than people who do not take diabetes medication.

A journalist publishes this headline:

> **Diabetes medication increases the risk of serious health complications.**

What is potentially wrong with that conclusion?

What information would you want before accepting it?

There is a particular phenomenon in medical research hidden inside this question. I'll introduce its scientific name after you've thought about it yourself.

---

## Question 4 — The philosophical challenge

This is the most difficult one.

Imagine that you have two perfectly accurate statistical reports describing the same situation. Neither contains false information, yet they lead people toward opposite conclusions.

**Can someone be dishonest while telling nothing but the truth?**

And if so, what responsibility does the person presenting the numbers have?

I'd like you to think beyond statistics here. Think about politics, advertising, workplace disagreements and even family conversations.

---

# Sources and further reading

These are real sources you can consult to investigate today's ideas.

### 1. Simpson's paradox — the underlying mathematics and philosophy

[Stanford Encyclopedia of Philosophy — Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/)

A substantial explanation of the paradox, its mathematical structure and its implications for causal reasoning. Some sections are demanding, but you now have enough background to understand the central problem.

### 2. The original statistical paper

E. H. Simpson (1951). *The Interpretation of Interaction in Contingency Tables*. Journal of the Royal Statistical Society, Series B, 13(2), 238–241.

[Read the publication record and abstract](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

The historical paper after which the paradox is named.

### 3. The Berkeley admissions investigation

P. J. Bickel, E. A. Hammel and J. W. O'Connell (1975). *Sex Bias in Graduate Admissions: Data from Berkeley*. Science, 187(4175), 398–404.

[Original research paper — Science](https://doi.org/10.1126/science.187.4175.398)

The original study behind the university admissions example.

### 4. How medical researchers standardize comparisons

[National Cancer Institute — Age-Adjusted Rates](https://seer.cancer.gov/seerstat/tutorials/aarates/definition.html)

An explanation of how researchers compare populations with different age distributions using weighted averages and standardization.

### 5. A real medical example of Simpson's paradox

C. R. Charig and colleagues (1986). *Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy*. British Medical Journal, 292, 879–882.

[Original research paper — BMJ](https://doi.org/10.1136/bmj.292.6524.879)

This study of treatments for kidney stones contains a famous example in which the apparent effectiveness of treatments changes when researchers account for stone size.

### 6. The educational theory behind our series

Lev Vygotsky (1978). *Mind in Society: The Development of Higher Psychological Processes*. Harvard University Press.

[Harvard University Press — Mind in Society](https://www.hup.harvard.edu/books/9780674576292)

The collection containing Vygotsky's influential account of the relationship between learning, development and the zone of proximal development.

---

# Your growing intellectual toolbox

I'll maintain this as our learning record, distinguishing between ideas you've encountered and those you've demonstrated that you understand.

| Concept | Discipline | Current status |
|---|---|---|
| Weighted averages | Mathematics | Introduced |
| Simpson's paradox | Statistics | Introduced |
| Standardization | Statistics | Introduced |
| Confounding variables | Scientific reasoning | Introduced |
| Risk adjustment | Medicine | Introduced |
| Fair performance measurement | Management ethics | Awaiting application |
| Causal versus descriptive questions | Philosophy of science | Introduced |

**Potential next steps**, depending on your answers:

- **Goodhart's law:** Why measures of performance often become less reliable when people are rewarded for improving them.
- **Bayesian reasoning:** Why a highly accurate medical test can still give surprisingly misleading results.
- **Causal inference:** How scientists discover whether one thing actually causes another.
- **The psychology of incentives:** Why rewarding people can sometimes make them less motivated.
- **Linguistic relativity:** Whether speaking different languages can influence how we perceive and categorize the world, including research involving Yucatec Maya.

We'll also venture into subjects much further from everyday experience: evolution, astronomy, consciousness, economic history, anthropology, artificial intelligence and the nature of time.

But there is no need to rush.

---

## One thought to carry with you today

Whenever someone presents you with a statistic, develop the habit of asking three questions:

> **Compared with what?**
>
> **Under what conditions?**
>
> **What differences might the average be hiding?**

Those three questions alone can make you a considerably more sophisticated consumer of information.

And now I'd like to hear your answers to the four questions in the thinking laboratory. Answer in your own words, without looking anything up. You don't need technical vocabulary.

Your reasoning will help me decide how far to stretch you in Article 002.
