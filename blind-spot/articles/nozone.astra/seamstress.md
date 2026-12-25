I'd love to do this with you. Let's make it a continuing education of your own, with no fixed syllabus and no final examination.

You have something particularly useful for learning: 41 years of practical experience in a place where measurements, human behaviour, machinery, organisation and money all had to work together. You also have a reader's experience of human nature, helped along by Júlio Dinis.

We'll use what you already know as a bridge to things you haven't explored yet.

We'll travel through mathematics, medicine, philosophy, history, psychology, economics, literature, biology, technology and other subjects, sometimes discovering surprising connections between them.

**Here's how we'll work:**

- Each article will introduce an important idea, rather than merely a collection of interesting facts.
- I'll give you situations to think through before revealing the explanation.
- I'll provide reliable sources you can consult.
- Each article will end with three questions with definite answers.
- Your answers will help me decide how difficult the next article should be.
- We'll keep a record in this conversation of the ground we've covered, so that we can build on it rather than repeat it.

One practical detail: I can't send you a new article automatically each morning from this chat, but you can simply say **“Today's article”** when you return, and we'll continue.

Let's begin.

---

# The Moving Edge
### Article 1 — Friday, 25 December 2026

# When the numbers tell the truth but lead you to the wrong conclusion

*Mathematics · Medicine · Management · Critical thinking*

**Reading time: approximately 8 minutes**

## 1. Imagine you're back in the factory

Suppose you are supervising two workers, Maria and Teresa.

Both are experienced seamstresses. At the end of the month, management wants to know which of them produces the higher percentage of shirts that pass inspection without needing corrections.

There are two kinds of shirts being made:

- A simple shirt, with relatively little opportunity for mistakes.
- A complicated shirt, with more difficult collars, cuffs and finishing work.

You receive the following report.

### Simple shirts

| Worker | Shirts made | Passed inspection | Success rate |
|---|---:|---:|---:|
| Maria | 100 | 90 | 90% |
| Teresa | 900 | 765 | 85% |

Maria is better.

### Complicated shirts

| Worker | Shirts made | Passed inspection | Success rate |
|---|---:|---:|---:|
| Maria | 900 | 540 | 60% |
| Teresa | 100 | 55 | 55% |

Maria is better again.

She is five percentage points ahead on both kinds of shirt.

Now imagine the factory owner comes into your office and says:

> “I've looked at the monthly figures. Teresa is a much better worker than Maria.”

**Stop for a moment.**

Is it mathematically possible for the owner to have figures supporting his conclusion, even though Maria is better at both kinds of work?

Think about it before continuing.

## 2. The impossible happens

Let's add up their production.

Maria:

- 90 simple shirts passed.
- 540 complicated shirts passed.
- Total: 630 out of 1,000.

Teresa:

- 765 simple shirts passed.
- 55 complicated shirts passed.
- Total: 820 out of 1,000.

Here is the report the owner received.

| Worker | Total made | Total passed | Success rate |
|---|---:|---:|---:|
| Maria | 1,000 | 630 | 63% |
| Teresa | 1,000 | 820 | 82% |

Teresa appears to be considerably better!

And yet Maria performed better in **every category of work**.

Nobody has falsified a number. Nobody has made an arithmetic mistake. Both reports are perfectly accurate.

How can this happen?

Because Maria spent most of her time making difficult shirts, while Teresa spent most of hers making easy ones.

The overall percentages measure two things mixed together:

- The ability of the worker.
- The difficulty of the work assigned to her.

The owner thinks he is measuring only the first.

That is his mistake.

## 3. A discovery with a name

This phenomenon is known as **Simpson's paradox**, named after the British statistician Edward H. Simpson, who described it in a scientific paper published in 1951. Earlier researchers had also identified the phenomenon.

A paradox is something that appears contradictory but may have a perfectly logical explanation.

Simpson's paradox occurs when a relationship found within separate groups reverses when those groups are combined.

In our factory:

| Comparison | Better performer |
|---|---|
| Simple shirts | Maria |
| Complicated shirts | Maria |
| All shirts together | Teresa |

The reversal happens because the two workers have very different proportions of easy and difficult work.

Mathematicians would say that the overall percentages are **weighted averages**.

That expression is worth learning.

An ordinary average gives equal importance to each number. A weighted average gives greater importance to some numbers than to others, according to how much they represent.

For Maria, the difficult shirts carry nine times as much weight as the simple ones in her final result.

For Teresa, it is precisely the opposite.

## 4. How would a good supervisor settle the matter?

Suppose you wanted a fairer comparison.

You could ask what would happen if both women made exactly 500 simple shirts and 500 complicated shirts, maintaining their respective success rates.

### Maria

- 90% of 500 simple shirts = 450.
- 60% of 500 complicated shirts = 300.

Total: **750 successful shirts out of 1,000.**

### Teresa

- 85% of 500 simple shirts = 425.
- 55% of 500 complicated shirts = 275.

Total: **700 successful shirts out of 1,000.**

Now we have a fairer comparison.

| Worker | Comparable success rate |
|---|---:|
| Maria | 75% |
| Teresa | 70% |

We have done something that scientists and statisticians call **standardisation**.

We have deliberately made the conditions of comparison equivalent, so that differences in the kind of work do not distort our judgement.

You may have done something similar many times as a supervisor without ever having given it a mathematical name.

But now comes the interesting part.

What happens when the products being compared are not shirts, but medical treatments?

## 5. A real case: which kidney stone treatment is better?

In 1986, researchers published a study in the *British Medical Journal* comparing treatments for kidney stones.

The following figures are real, not invented for this article.

Let's call two of the treatments A and B.

### Patients with small kidney stones

| Treatment | Successful cases | Success rate |
|---|---:|---:|
| A | 81 out of 87 | 93% |
| B | 234 out of 263 | 89% |

Treatment A appears better.

### Patients with large kidney stones

| Treatment | Successful cases | Success rate |
|---|---:|---:|
| A | 192 out of 263 | 73% |
| B | 55 out of 80 | 69% |

Treatment A appears better again.

### All patients combined

| Treatment | Successful cases | Success rate |
|---|---:|---:|
| A | 273 out of 350 | 78% |
| B | 289 out of 343 | 84% |

Suddenly, treatment B appears better.

Does that remind you of anyone?

Treatment A is Maria.

Treatment B is Teresa.

Treatment A was used much more frequently on patients with large kidney stones, which were harder to treat successfully.

Treatment B was used mostly on patients with small stones.

The overall figures concealed an important difference between the patients receiving the two treatments.

This historical example does not, by itself, establish which treatment was medically superior, and it certainly isn't a recommendation about modern kidney stone treatment. It demonstrates why comparing medical results requires careful attention to the patients being treated.

But consider the consequences of misunderstanding those figures.

A factory owner might unfairly promote one worker over another.

A medical researcher might reach a mistaken conclusion about a treatment.

The mathematical error is the same. The consequences are very different.

## 6. The hidden third factor

We tend to think about relationships between two things.

- A worker and her productivity.
- A medicine and a patient's recovery.
- A school and its examination results.
- A hospital and its mortality rate.

But there may be a third factor influencing the comparison.

In statistics, a factor that distorts our understanding of a relationship in this way is often called a **confounding variable**.

In our examples:

| What we are comparing | Possible confounding factor |
|---|---|
| Workers' performance | Difficulty of assigned work |
| Kidney stone treatments | Size of the stones |
| Hospitals' death rates | Severity of patients' illnesses |
| Schools' examination results | Pupils' prior preparation |

Consider two hospitals.

One is a small local hospital that handles mostly ordinary illnesses. The other is a specialised hospital to which doctors send their most seriously ill patients.

The specialised hospital may have a higher death rate precisely because it receives patients who are already at greater risk of dying.

Would it be sensible to conclude that its doctors are less competent?

Not without knowing considerably more.

This is one reason health researchers use risk-adjusted comparisons, taking account of differences between patients.

## 7. What this has to do with reading a novel

You might wonder what any of this has to do with literature.

Think about how a novelist establishes a character's true nature.

Imagine two men in a nineteenth-century village.

One gives a hundred coins to a poor family. The other gives only five.

Which is more generous?

Now suppose the first man possesses a fortune of a hundred thousand coins, while the second possesses only ten.

The second man has given away half of everything he owns.

The first has given away one-thousandth.

The original figures were true, but they were insufficient to understand the men's behaviour.

This is not technically Simpson's paradox. It is, however, a related intellectual habit: recognising that the meaning of a measurement depends on its context.

A good novelist understands this instinctively. A good statistician must understand it deliberately.

Both are trying to see beyond appearances.

## 8. A deeper question: should we always separate the groups?

Here is where the subject becomes more difficult.

You might reasonably conclude that whenever we receive combined figures, we should break them down into smaller groups.

But that is not always correct.

Sometimes separating groups reveals the truth. Sometimes separating them in the wrong way introduces another distortion.

We must understand **what causes what** before deciding which comparisons are appropriate.

For instance, when evaluating a worker's ability, the difficulty of the work assigned to her matters enormously.

But if the owner simply wants to know how many shirts passed inspection that month, regardless of their difficulty, the combined figures are perfectly appropriate.

Maria really did produce 630 successful shirts. Teresa really did produce 820.

The owner is only wrong when he uses those figures to answer a different question: which worker is more skilled?

This distinction is fundamental to a modern field of science called **causal inference** — the study of how we can establish whether one thing actually causes another.

We will return to that field in a future article, building on what you have learned today.

## 9. A habit to take into everyday life

From now on, whenever you hear someone announce an impressive percentage on television, in a newspaper or in a political speech, ask yourself:

- **Compared with what?**
- **Were the groups being compared genuinely similar?**
- **Could another factor explain the difference?**
- **Are these figures answering the question that the speaker claims they answer?**

You don't need to be able to perform complicated calculations to ask these questions.

They are among the most valuable tools a mathematically educated person possesses.

And there is a difference between distrusting statistics and understanding statistics.

The first leaves you suspicious of everything.

The second helps you distinguish good evidence from misleading evidence.

---

## The idea to remember

**A correct calculation can produce a misleading conclusion when the groups being compared are different in an important way.**

Before judging performance, understand the conditions under which that performance was achieved.

---

## Sources and further reading

These are genuine publications and references. The first is the most approachable introduction.

**1. Encyclopaedia Britannica — Simpson's paradox**

An explanation of the phenomenon and how it arises.

[Read the explanation](https://www.britannica.com/topic/Simpsons-paradox)

**2. Edward H. Simpson (1951) — The Interpretation of Interaction in Contingency Tables**

The original scientific paper from which the paradox takes its name. Published in the *Journal of the Royal Statistical Society*. This is a technical paper, so there is no expectation that you read it in full.

[View the original publication](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

**3. Charig and colleagues (1986) — Comparison of treatment of renal calculi**

The original medical research containing the kidney stone treatment data discussed in this article.

[Read the study in the British Medical Journal](https://www.bmj.com/content/292/6524/879)

**4. Julious and Mullee (1994) — Confounding and Simpson's paradox**

A short article in the *British Medical Journal* explaining the statistical problem using the kidney stone example.

[Read the explanation](https://www.bmj.com/content/309/6967/1480)

**5. Stanford Encyclopedia of Philosophy — Simpson's Paradox**

A more advanced discussion of the relationship between statistics, evidence, probability and causation. Keep this one in reserve as we progress.

[Explore the philosophical implications](https://plato.stanford.edu/entries/paradox-simpson/)

---

## Your learning record

**Article 1 of The Moving Edge**

| Concept | Field |
|---|---|
| Simpson's paradox | Statistics |
| Weighted averages | Mathematics |
| Standardisation | Research methods |
| Confounding variables | Scientific reasoning |
| Introduction to causal inference | Philosophy of science |

**Difficulty:** Introductory university-level ideas, explained through practical experience.

**Mastery:** To be established through your answers.

---

# Your three questions

These are not questions about remembering names or dates. They are designed to discover whether you can use the idea in situations you haven't seen before.

### Question 1 — The hospitals

Hospital A has a death rate of 8%. Hospital B has a death rate of 3%.

Hospital A receives most of the region's critically ill patients.

Can we conclude from these figures alone that Hospital B provides better medical care?

- **A.** Yes, because its death rate is lower.
- **B.** No, because the severity of the patients' illnesses may distort the comparison.
- **C.** No, because hospitals with higher death rates are always better.

### Question 2 — The calculation

A worker makes 200 simple shirts and 800 difficult shirts.

She successfully completes 90% of the simple shirts and 60% of the difficult shirts.

What is her overall success rate?

- **A.** 75%
- **B.** 66%
- **C.** 70%
- **D.** 80%

You may use a calculator. Understanding what to calculate is more important than doing arithmetic in your head.

### Question 3 — The deeper principle

Two driving instructors teach both beginners and experienced drivers who need additional lessons.

Instructor A has a higher examination pass rate than Instructor B among beginners.

Instructor A also has a higher pass rate than Instructor B among experienced drivers.

If both instructors teach **exactly the same proportion of beginners and experienced drivers**, is it still mathematically possible for Instructor B to have a higher overall pass rate?

- **A.** Yes.
- **B.** No.

---

You can simply dictate your answers by saying something like *“One B, two A, three B.”* Those are just an example of how to answer, not the solutions.

I'll explain the reasoning behind each answer when you reply. If you've understood today's principle easily, I'll move the edge a little further next time. If something has proved difficult, we'll approach it from another direction.

**There is no hurry. We are not trying to finish an education. We are trying to keep enlarging one.**
