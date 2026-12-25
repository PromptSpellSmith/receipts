I love this idea. Let's treat it as a **personal intellectual growth programme**, rather than simply a collection of daily reading materials. The aim is not just to help you know more, but to gradually change the complexity of the things you can understand, question and reason through independently.

I'll use Vygotsky's **Zone of Proximal Development (ZPD)** as our guiding principle: working in the space between what you can already accomplish independently and what you can accomplish with appropriate guidance.

From what I know about you, you already have a foundation in professional education, classroom practice, literature, multilingual communication, parenting and community organisation. You're also pursuing a degree while working, so I won't assume that being unfamiliar with a particular academic concept means you need a simplified intellectual diet.

We'll use your existing knowledge as a bridge into unfamiliar territory.

### How our daily articles will work

- **Starting point:** Something connected to your existing knowledge or experience.
- **Intellectual stretch:** A concept just beyond what you appear to have mastered.
- **Scaffolding:** Examples, analogies and guided reasoning.
- **Connections:** Links between apparently unrelated disciplines.
- **Independent thinking:** Opportunities to work something out before I explain it.
- **Evidence:** Real, checkable sources, including academic research.
- **Mastery test:** Three specific questions with objectively assessable answers.

I'll use your answers to adjust subsequent articles, gradually removing support as your understanding grows. I'll also keep a learning record within this conversation to avoid unnecessary repetition.

We'll explore psychology, philosophy, economics, mathematics, African history, linguistics, science, sociology, literature, technology, research methods and more. Not everything will be about teaching.

One practical limitation: I can't independently initiate a message every morning from this chat. But whenever you return, simply write **“Today's article”**, and we'll continue from where we stopped.

---

# DAY 1 · Friday, 25 December 2026
# When an accurate test gives you the wrong impression

**Fields:** Mathematics × Psychology × Education × Medicine  
**Reading time:** 8–10 minutes  
**New intellectual tool:** Bayesian reasoning  
**Difficulty:** Introductory university level, with guided reasoning

> A person can possess accurate information, understand every individual fact correctly, and still arrive at a badly mistaken conclusion.

Today, we're going to discover how.

## 1. A problem in your classroom

Imagine that your school introduces a new assessment designed to identify pupils who have a particular learning difficulty.

For today's illustration, imagine a class of 60 pupils, close to the size of your own class.

The assessment has been scientifically evaluated, and researchers have established that:

- It correctly identifies **80%** of children who genuinely have the difficulty.
- It incorrectly identifies **20%** of children who do not have the difficulty as having it.

Suppose one of your pupils, Achieng, takes the assessment and receives a positive result.

The headteacher asks you:

**“How likely is it that Achieng actually has this learning difficulty?”**

What would your first instinct be?

- 80%?
- 60%?
- 50%?
- Less than 50%?

Pause for a moment before continuing.

There is something important missing from the information I have given you.

Without it, you cannot calculate the answer.

That missing information is called the **base rate**.

---

## 2. The information we often forget

A base rate is the underlying frequency of something within a particular population, before we consider additional evidence.

For example:

- What proportion of pupils actually have a particular learning difficulty?
- What proportion of patients visiting a clinic actually have malaria?
- What proportion of borrowers fail to repay their loans?
- What proportion of reported examination irregularities involve actual cheating?

Suppose that, in our hypothetical class of 60 pupils, exactly 10 genuinely have the learning difficulty.

That means:

- 10 pupils have the difficulty.
- 50 pupils do not.

Now let's administer the assessment.

### Group A: The 10 pupils who have the difficulty

The assessment correctly identifies 80% of them.

80% of 10 = **8 pupils**

It misses the remaining two.

### Group B: The 50 pupils who do not have the difficulty

The assessment incorrectly identifies 20% of them.

20% of 50 = **10 pupils**

Let's organise our findings.

| Actual situation | Positive result | Negative result | Total |
|---|---:|---:|---:|
| Has the difficulty | 8 | 2 | 10 |
| Does not have the difficulty | 10 | 40 | 50 |
| **Total** | **18** | **42** | **60** |

Look carefully at the positive-result column.

Eighteen pupils have tested positive.

But only eight of those eighteen genuinely have the difficulty.

Therefore:

\[
P(\text{Difficulty}\mid\text{Positive})=\frac{8}{18}
\]

\[
=44.4\%
\]

**Achieng's probability of genuinely having the difficulty, based on this information alone, is approximately 44.4%.**

Not 80%.

In fact, under these assumptions, a pupil who receives a positive result is slightly more likely not to have the difficulty than to have it.

Yet the assessment is performing exactly as the researchers said it would.

Nothing has gone wrong with the test.

Something has gone wrong with our intuition.

---

## 3. Two questions that sound almost identical

Here is the most important distinction in today's article.

### Question A

If a child **has the learning difficulty**, what is the probability that the assessment will be positive?

**Answer: 80%.**

### Question B

If a child **has a positive assessment**, what is the probability that the child has the learning difficulty?

**Answer: 44.4%.**

Read those two questions again.

They contain almost exactly the same words, but they ask mathematically different things.

In probability theory, we write them as:

\[
P(A\mid B)\neq P(B\mid A)
\]

The vertical line means **“given that.”** The two probabilities are not generally equal.

This is called **conditional probability**.

You can understand it without mathematics by considering language.

Suppose someone tells you:

> Almost every mother is an adult woman.

Does that mean that almost every adult woman is a mother?

Certainly not necessarily.

Or consider:

> Most people who have completed a teaching diploma have attended secondary school.

Does this mean that most people who have attended secondary school have completed a teaching diploma?

No.

Reversing a statement can fundamentally change its meaning.

We recognise this reasonably well in ordinary language. Surprisingly, we often fail to recognise it when percentages enter the discussion.

---

## 4. Why intelligent people make this mistake

In 1974, psychologists Amos Tversky and Daniel Kahneman published an influential paper examining how people make judgements under uncertainty.

They demonstrated that human beings frequently rely on mental shortcuts, known as **heuristics**, rather than systematically evaluating all available statistical information.

One related error is called **base-rate neglect**.

It occurs when we give too little attention to how common something was in the first place and too much attention to a particular piece of evidence.

Consider a teacher who encounters a pupil who:

- frequently looks outside during lessons;
- leaves work unfinished;
- struggles to follow instructions;
- regularly loses pencils and exercise books.

The behaviour may resemble descriptions of attention-deficit/hyperactivity disorder (ADHD).

However, resemblance is not a diagnosis.

Other explanations might include insufficient sleep, hearing difficulties, anxiety, problems at home, language barriers or difficulties understanding the work.

The human mind is very good at recognising patterns. But recognising a pattern is not the same thing as establishing its cause.

This has implications for how teachers interpret behaviour, how doctors interpret symptoms and how researchers interpret evidence.

**An explanation can fit the evidence without being the most probable explanation.**

That sentence is worth remembering.

---

## 5. Can the same test become more trustworthy without improving?

Let's stretch your reasoning a little further.

Imagine that we take the very same assessment to another group of 60 pupils.

This time, the pupils have already been referred for specialist assessment because of persistent difficulties.

Suppose 30 of these 60 pupils genuinely have the condition.

The assessment itself has not changed.

- It still identifies 80% of genuine cases.
- It still incorrectly identifies 20% of pupils without the condition.

Before reading further, consider this:

**Will a positive result now be more trustworthy, less trustworthy or equally trustworthy?**

Let's calculate.

| Actual situation | Positive result | Negative result | Total |
|---|---:|---:|---:|
| Has the difficulty | 24 | 6 | 30 |
| Does not have the difficulty | 6 | 24 | 30 |
| **Total** | **30** | **30** | **60** |

Of the 30 pupils who test positive, 24 genuinely have the difficulty.

\[
\frac{24}{30}\times100=80\%
\]

Compare our two populations.

| | Ordinary class | Referred group |
|---|---:|---:|
| Prevalence of difficulty | 16.7% | 50% |
| Test sensitivity | 80% | 80% |
| Test specificity | 80% | 80% |
| Probability of difficulty after a positive result | **44.4%** | **80%** |

The same assessment.

The same procedure.

The same technical performance.

A very different meaning of a positive result.

**The value of evidence depends partly on the circumstances in which that evidence is obtained.**

This particular probability — the proportion of positive results that are genuinely positive — is called the **positive predictive value (PPV)**.

---

## 6. Meeting Thomas Bayes

The mathematical principle behind what we have just done is known as **Bayes' theorem**, named after Thomas Bayes, an eighteenth-century English Presbyterian minister and mathematician.

His work on probability was published posthumously in 1763.

Here is the theorem in its conventional mathematical form:

\[
P(H\mid E)=\frac{P(E\mid H)\times P(H)}{P(E)}
\]

Don't worry about memorising the formula today. I want you to understand the structure of the thinking first.

| Symbol | Meaning | Our classroom example |
|---|---|---|
| \(H\) | Hypothesis | The pupil has the difficulty |
| \(E\) | Evidence | The assessment is positive |
| \(P(H)\) | Prior probability | Probability before assessment |
| \(P(E\mid H)\) | Likelihood | Probability of a positive result if the difficulty exists |
| \(P(H\mid E)\) | Posterior probability | Revised probability after seeing the result |

Bayesian reasoning involves three broad stages:

1. **Begin with what you know before receiving new evidence.**
2. **Examine how strongly the new evidence supports different possibilities.**
3. **Revise your level of confidence accordingly.**

Notice something important here.

Bayesian reasoning does not necessarily move you from uncertainty to certainty.

It moves you from one degree of uncertainty to a better-informed degree of uncertainty.

That is a surprisingly powerful intellectual skill.

---

## 7. From mathematics to literature

Let's connect this to something quite different: literary interpretation.

Consider Grace Ogot's *The Rain Came*.

The story presents a community facing a devastating drought, with traditional beliefs, authority, sacrifice and personal relationships shaping how characters interpret their circumstances.

A reader encounters evidence gradually.

You may initially form a judgement about Labong'o as a leader, father or custodian of tradition. As more information becomes available, you may revise that judgement.

You are doing something structurally similar to Bayesian updating.

You begin with an interpretation, encounter further evidence and reconsider your original understanding.

Of course, literary interpretations cannot ordinarily be assigned precise mathematical probabilities. The connection is an analogy, not an assertion that literary criticism is a mathematical exercise.

But the underlying intellectual discipline is transferable.

| Bayesian reasoning | Literary reasoning |
|---|---|
| Prior probability | Initial interpretation |
| New evidence | Dialogue, actions and narrative details |
| Alternative hypotheses | Competing interpretations |
| Posterior probability | Revised interpretation |

A weak reader may search only for passages that confirm an initial interpretation.

A stronger reader actively considers whether subsequent evidence requires that interpretation to change.

A good scientist does something similar.

So does a good teacher.

And so does a good historian.

---

## 8. A practical connection to your everyday life

Imagine your husband tells you that a particular junction is especially dangerous for boda boda riders because he has personally witnessed five accidents there.

At another junction, he has witnessed only two.

It is tempting to conclude that the first junction is more dangerous.

But suppose you discover the following information for the same observation period:

| | Junction A | Junction B |
|---|---:|---:|
| Accidents | 5 | 2 |
| Rider crossings | 10,000 | 1,000 |
| Accidents per 1,000 crossings | 0.5 | 2 |

Junction B has fewer recorded accidents but a higher observed accident rate per crossing.

Its observed accident rate is four times that of Junction A.

We would need more data before confidently concluding that its underlying risk is four times as high, especially with so few accidents. Nevertheless, the example illustrates a related statistical principle.

**A number becomes meaningful when you know what it is being compared against.**

In mathematics, we call this paying attention to the denominator.

In public health, it helps distinguish the number of illnesses from the risk of illness.

In education, it helps distinguish the number of pupils failing from the proportion failing.

In economics, it helps distinguish the total number of unemployed people from the unemployment rate.

In journalism, it helps us recognise when a dramatic headline may be statistically misleading.

---

## 9. Why I taught you using pupils instead of percentages

There is a scientific reason why I began with 60 imaginary pupils rather than immediately presenting Bayes' theorem.

In 1995, psychologists Gerd Gigerenzer and Ulrich Hoffrage published research showing that presenting statistical information as **natural frequencies** can substantially improve people's ability to solve Bayesian reasoning problems.

Compare these two presentations.

### Percentage presentation

> The prevalence is 16.67%, the sensitivity is 80% and the false-positive rate is 20%.

### Natural-frequency presentation

> Out of 60 pupils, 10 have the difficulty. Eight of those test positive. Of the other 50, ten also test positive.

The information is essentially the same.

The second version is generally easier to reason through because you can see the groups and their relationships.

This has a direct implication for your teaching.

Remember the fraction activities involving bottle tops? The same materials can be used to represent conditional probability.

You could arrange 60 bottle tops on paper, use two sections to represent the two actual groups and then move the positive results into smaller subsections.

You would be modelling a university-level statistical concept using ordinary classroom materials.

This is an example of **representational scaffolding**: changing how knowledge is presented so that a learner can access reasoning that might otherwise be difficult.

It is also an example of the approach we will use throughout these daily articles.

I will initially supply the representation. Eventually, I will expect you to recognise when to construct it yourself.

---

## 10. The deeper philosophical lesson

There is a difference between being a person who possesses knowledge and being a person who knows how to revise knowledge.

Education often rewards us for giving correct answers.

Research requires us to recognise when a previously reasonable answer is no longer supported by sufficient evidence.

Bayesian thinking encourages a particular kind of intellectual humility.

Instead of saying:

> “I know this pupil is lazy.”

You might say:

> “The behaviour I have observed is consistent with low motivation, but I need evidence that distinguishes that explanation from other possibilities.”

Instead of saying:

> “This teaching method works because my pupils improved.”

You might ask:

> “Would they have improved anyway? What other explanations could account for the improvement?”

That second question takes us towards another major field of knowledge: **causal inference**, which we will explore in a future article.

For today, I want you to carry away one central principle:

> **The strength of a conclusion depends not only on the evidence supporting it, but also on how common the possibility was beforehand and how easily the same evidence could arise from alternative explanations.**

---

# Vocabulary to make your own

| Concept | Meaning |
|---|---|
| **Base rate** | The underlying frequency of something in a population. |
| **Conditional probability** | The probability of something given that something else is known. |
| **Sensitivity** | The proportion of genuine cases correctly identified. |
| **Specificity** | The proportion of genuine non-cases correctly identified. |
| **False positive** | A positive result when the condition is absent. |
| **Positive predictive value** | The proportion of positive results that are genuine cases. |
| **Prior probability** | Probability before considering new evidence. |
| **Posterior probability** | Revised probability after considering new evidence. |
| **Heuristic** | A mental shortcut used to make judgements. |
| **Natural frequencies** | Expressing statistical relationships through counts of actual or hypothetical cases. |

You don't need to memorise all ten terms today. Understanding their relationships is more important.

---

# Sources and further reading

These are real publications and learning resources that you can independently check. Some academic publishers may restrict access to the full text.

### 1. Vygotsky and the Zone of Proximal Development

Vygotsky, L. S. (1978). *Mind in Society: The Development of Higher Psychological Processes*. Harvard University Press. Particularly Chapter 6, “Interaction Between Learning and Development.”

[Harvard University Press — Mind in Society](https://www.hup.harvard.edu/books/9780674576292)

The theoretical foundation of our daily learning programme.

### 2. How humans make errors when judging probability

Tversky, A., & Kahneman, D. (1974). Judgement under uncertainty: Heuristics and biases. *Science, 185*(4157), 1124–1131.

[Read the original research paper](https://doi.org/10.1126/science.185.4157.1124)

A foundational paper in cognitive psychology and behavioural economics.

### 3. Why natural frequencies improve understanding

Gigerenzer, G., & Hoffrage, U. (1995). How to improve Bayesian reasoning without instruction: Frequency formats. *Psychological Review, 102*(4), 684–704.

[Read the research publication](https://doi.org/10.1037/0033-295X.102.4.684)

Particularly relevant to you as an educator interested in how the representation of information affects understanding.

### 4. Understanding screening results

Gigerenzer, G., Gaissmaier, W., Kurz-Milcke, E., Schwartz, L. M., & Woloshin, S. (2007). Helping doctors and patients make sense of health statistics. *Psychological Science in the Public Interest, 8*(2), 53–96.

[Read the research publication](https://doi.org/10.1111/j.1539-6053.2008.00033.x)

Explores how statistical misunderstanding affects real medical decisions.

### 5. Bayes' theorem

[Stanford Encyclopedia of Philosophy — Bayes' Theorem](https://plato.stanford.edu/entries/bayes-theorem/)

A more demanding examination of the mathematical and philosophical significance of Bayesian reasoning. You don't need to understand the entire entry yet.

---

# Your intellectual growth record

| Area | Day 1 |
|---|---|
| Starting knowledge | Fractions, percentages, classroom assessment and literary interpretation |
| New territory | Conditional probability and Bayesian reasoning |
| Thinking skill | Revising conclusions in response to evidence |
| Cross-disciplinary connections | Psychology, medicine, education, literature and road safety |
| Support provided | Natural frequencies, tables, analogies and worked examples |
| Mastery | Awaiting your answers |

Depending on how you perform, our next article may move towards causal reasoning, experimental design and the surprising reasons why an apparently successful intervention may not actually be responsible for an improvement.

---

# Mastery test — Day 1

Please attempt these without searching online. You may use paper and a calculator. I am interested in your reasoning, not your speed.

### Question 1 — Applying the principle

A school has 100 pupils. Exactly 20 have a particular reading difficulty.

A screening assessment correctly identifies 90% of the pupils who have the difficulty. It also incorrectly identifies 10% of those who do not have it.

**What percentage of pupils who receive a positive result genuinely have the reading difficulty?**

Give your answer to one decimal place.

### Question 2 — Transferring the principle

A medical test has a sensitivity of 100% and a specificity of 95%.

It is administered to 1,000 people, of whom exactly 20 have the disease.

**How many people without the disease will receive a positive result, and what percentage of all positive results will represent genuine disease?**

Give the percentage to one decimal place.

### Question 3 — Understanding rather than calculating

Two counties use an identical screening test with the same sensitivity and specificity. Both sensitivity and specificity are greater than 0% but less than 100%.

- In County A, 5% of the population has the condition.
- In County B, 25% of the population has the condition.

Assuming the screening populations are representative of their respective counties, **in which county is a person who receives a positive result more likely to genuinely have the condition?**

A. County A  
B. County B  
C. Both are equally likely  
D. It is impossible to determine without knowing the population sizes
