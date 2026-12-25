I love this idea. We're going to build you a sort of **personal education that grows with you**, without being tied to a school syllabus.

I'll use what you already understand — hairdressing, camogie, money, relationships and everyday life — as stepping stones into things you might never otherwise come across.

Some days we'll explore chemistry, others psychology, economics, philosophy, biology, mathematics, history or even engineering. Sometimes we'll connect subjects that seem to have absolutely nothing to do with each other.

### How we'll do it

- **Just beyond your comfort zone.** Difficult enough that you have to think, but not so difficult that you're lost.
- **Understanding over memorising.** I want you to be able to work things out, not just repeat facts.
- **Real, checkable sources.** You'll be able to investigate things yourself.
- **Three questions every day.** Your answers will help me decide how difficult to make future articles.
- **Cumulative learning.** I'll keep track of what we've covered in our conversation and build on it rather than teaching you the same thing again.

I can't automatically send you a message each morning from this chat, but whenever you come back, just say **“Today's article”**, and we'll continue.

Let's start with something that even highly educated adults regularly get wrong.

---

# Day 1 — How something can be 90% accurate and still be wrong most of the time

**Fields:** Mathematics · Psychology · Medicine · Decision-making  
**Reading time:** 6 minutes  
**Difficulty:** ★★☆☆☆  
**Date:** 25 December 2026

---

## 1. A problem in the salon

Imagine your salon has bought a new device that supposedly detects whether hair is too damaged to safely undergo a particular chemical treatment.

For this example, the device is fictional, but the mathematics is very real.

The manufacturer tells you two things:

- If someone's hair is too damaged, the device correctly identifies it **90% of the time**.
- If someone's hair is healthy enough, the device correctly identifies that **90% of the time** too.

Pretty impressive.

A client sits down. You use the device.

🔴 **Result: Too damaged.**

Now, before reading any further, have a guess.

**What is the probability that her hair actually is too damaged?**

- A. 90%
- B. 75%
- C. 50%
- D. Less than 50%

Most people's instinct is to say 90%.

But there's a piece of information missing. And without it, you can't actually answer the question.

That missing information is called the **base rate**.

---

## 2. The invisible number that changes everything

The base rate is how common something is in the first place, before you receive any new evidence.

Let's say that, among clients coming into your salon for this treatment, only **5%** actually have hair that is too damaged.

Now imagine testing 1,000 clients.

### Step one: Divide them into two groups

| Actual condition | Number of clients |
|---|---:|
| Too damaged | 50 |
| Healthy enough | 950 |
| **Total** | **1,000** |

### Step two: Use the device

Because the device correctly detects 90% of damaged hair, it identifies 45 of the 50 damaged clients.

But remember, it also makes mistakes on 10% of healthy clients.

10% of 950 is **95**.

That gives us this:

| Actual condition | 🔴 Red result | 🟢 Green result |
|---|---:|---:|
| Too damaged | 45 | 5 |
| Healthy enough | 95 | 855 |
| **Total** | **140** | **860** |

Look carefully at the red column.

There are 140 people who received a warning.

But only 45 of them actually have hair that is too damaged.

So the probability that a red result is correct is:

**45 ÷ 140 = 32.1%**

The answer was D.

Despite the device being 90% accurate in both groups, **nearly 68% of its warnings are false alarms.**

Let that sink in for a second.

The manufacturer doesn't even have to be lying for this to happen.

---

## 3. Why your brain finds this so difficult

Your brain naturally wants to answer a slightly different question from the one being asked.

Compare these two statements:

> If someone's hair is damaged, how likely is the device to give a warning?

And:

> If the device gives a warning, how likely is someone's hair to be damaged?

They sound almost identical.

Mathematically, they're completely different questions.

This is known as **conditional probability** — the probability of something being true, given that you already know something else.

Here's a simpler example.

Imagine I tell you:

> Every professional hairdresser knows how to wash hair.

Does that mean everyone who knows how to wash hair is a professional hairdresser?

Obviously not.

You can see immediately that reversing the statement doesn't work.

But when percentages and scientific-sounding claims are involved, we're much more likely to make exactly that mistake.

Psychologists have studied a related thinking error called **base-rate neglect**: our tendency to give too little weight to how common something was originally when we're presented with more immediate evidence.

---

## 4. Now take it onto the camogie pitch

You're playing corner back.

You've noticed that an opposing forward often looks over her left shoulder immediately before making a run towards the goal.

You've studied her movements across several matches.

You discover that:

- She looks over her left shoulder before 80% of her runs towards goal.
- She also looks over her left shoulder during 20% of situations where she doesn't make a run.

You're marking her, and she looks over her left shoulder.

Should you immediately follow her towards goal?

Well, that depends.

**How often does she actually make that run?**

Imagine 100 attacking situations.

She makes the run in only 10 of them.

| Situation | Looks left | Doesn't look left |
|---|---:|---:|
| Makes the run | 8 | 2 |
| Doesn't make the run | 18 | 72 |

She looks left 26 times altogether.

Only eight of those looks are followed by the run.

**8 ÷ 26 = 30.8%**

Her looking left is useful information. It increases the probability of a run from 10% to nearly 31%.

But it still doesn't mean she's more likely to run than not.

That's an important distinction:

**Something can be strong evidence for an event without making that event probable.**

A smart defender might adjust her positioning slightly rather than completely committing herself.

And that's where mathematics starts becoming strategy.

---

## 5. What if the situation changes?

Let's return to the salon.

Imagine you take the exact same device, without improving it at all, and bring it to a specialist salon that deals with severely damaged hair.

Here, 50% of clients have hair that is too damaged for the treatment.

Again, you test 1,000 people.

| Actual condition | 🔴 Red result | 🟢 Green result |
|---|---:|---:|
| Too damaged | 450 | 50 |
| Healthy enough | 50 | 450 |
| **Total** | **500** | **500** |

Now, when somebody gets a red result:

**450 ÷ 500 = 90%**

Compare the two salons.

| | Ordinary salon | Specialist salon |
|---|---:|---:|
| Device's detection rate | 90% | 90% |
| Device's false alarm rate | 10% | 10% |
| Proportion of damaged clients | 5% | 50% |
| Probability a warning is correct | **32.1%** | **90%** |

Same device. Same technology. Same performance within each group.

Completely different meaning behind the result.

**The reliability of a conclusion depends partly on the environment in which the evidence is collected.**

That's quite a sophisticated idea, and it applies to far more than hairdressing.

---

## 6. Why doctors need to understand this

Imagine a medical screening test for a rare disease that affects one person in every 1,000.

The test correctly identifies:

- 99% of people who have the disease.
- 99% of people who don't have the disease.

Someone receives a positive result.

You might expect them to have a 99% chance of having the disease.

Let's use 100,000 people to work it out.

- 100 actually have the disease.
- 99,900 don't.
- 99 people receive a correct positive result.
- 999 people receive a false positive result.

That's 1,098 positive results altogether.

Only 99 actually have the disease.

**99 ÷ 1,098 = approximately 9%.**

This is one reason why a positive screening result may need to be followed by further diagnostic testing rather than being treated as a confirmed diagnosis.

It also explains why choosing which populations to screen is an important part of medicine, alongside factors such as treatment benefits, costs and potential harms.

The example is hypothetical, but the underlying problem is very real.

---

## 7. You've just learned the foundation of Bayesian thinking

In the 1700s, an English mathematician and minister named Thomas Bayes developed an idea that would eventually become one of the most powerful tools in modern science.

It's called **Bayes' theorem**.

Its central idea is that we should update our beliefs when we receive new evidence, while taking into account what we already knew.

There are three terms worth learning:

| Term | Meaning | Salon example |
|---|---|---|
| **Prior probability** | What you believed before receiving new evidence | 5% chance of excessive damage |
| **Evidence** | The new information you receive | A red warning |
| **Posterior probability** | Your updated probability after considering the evidence | 32.1% chance of excessive damage |

You don't need to memorise the equation today.

But I do want to show it to you, because I don't want mathematics to become something you're afraid to look at.

\[
P(A\mid B)=\frac{P(B\mid A)\times P(A)}{P(B)}
\]

That vertical line means **“given that.”**

In ordinary English, the equation is telling you how to calculate the probability of A being true, given that B has happened.

You've already successfully followed the mathematics behind it using tables.

The equation is simply a shorter way of writing the same reasoning.

Bayesian methods are used in:

- Medical diagnosis
- Artificial intelligence
- Weather forecasting
- Criminal investigations
- Genetics
- Financial risk assessment
- Email spam filters

You've taken your first step into a branch of mathematics that turns up in all of those fields.

---

## 8. The mental tool I want you to keep

From now on, whenever somebody presents you with an impressive statistic, ask yourself three things:

1. **How common was this in the first place?**
2. **How often does this evidence appear when the conclusion is false?**
3. **Am I accidentally reversing two different probabilities?**

And whenever percentages become confusing, imagine 100, 1,000 or 10,000 actual people.

This technique is known as using **natural frequencies**. Research has found that presenting information this way can make problems involving conditional probability considerably easier to understand.

It's not a trick for people who are bad at maths. It's a powerful way of representing information.

### Today's central idea

> **Evidence should change how likely you think something is. But how much you should change your mind depends on what was already likely before you received that evidence.**

---

## Sources and further reading

These are real sources behind today's mathematical and psychological principles. The salon and camogie examples are my own illustrations.

**1. OpenStax — Conditional Probability and the Multiplication Rule**  
An introductory statistics textbook explaining how probabilities change when new information is available. Free to read.  
[Read the textbook section →](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)

**2. Gerd Gigerenzer and Adrian Edwards (2003) — Simple tools for understanding risks: from innumeracy to insight**  
Published in the *British Medical Journal*. Explains why using actual numbers of people can make medical risks much easier to understand.  
[Read the research article →](https://www.bmj.com/content/327/7417/741)

**3. Amos Tversky and Daniel Kahneman (1974) — Judgment under Uncertainty: Heuristics and Biases**  
A landmark psychology paper examining the mental shortcuts people use when making judgements under uncertainty.  
[View the original paper in Science →](https://doi.org/10.1126/science.185.4157.1124)

**4. 3Blue1Brown — Bayes' theorem, the geometry of changing beliefs**  
A particularly good visual explanation if you'd like to understand the equation more deeply.  
[Watch on YouTube →](https://www.youtube.com/watch?v=HZGCoVF3YvM)

---

# Your understanding test

Try these without looking back through the article. You can use a calculator — I'm testing your reasoning, not your mental arithmetic.

### Question 1 — Recognising the trap

A hair product company claims that 95% of people who develop an allergic reaction to a product experience itching.

A client experiences itching.

Does this information alone mean there is a 95% probability that she is experiencing an allergic reaction?

**A.** Yes.  
**B.** No, more information is needed.  
**C.** No, the probability is 5%.

### Question 2 — Applying the mathematics

A factory produces 1,000 bottles of shampoo.

- 100 bottles have a faulty lid.
- A machine correctly flags 90% of faulty lids.
- It incorrectly flags 10% of perfectly good lids.

You pick up a bottle that the machine has flagged.

**What is the probability that its lid is actually faulty?**

Give your answer as a percentage.

### Question 3 — Transferring the idea to a new situation

Two schools use identical AI detection software to check assignments.

The software correctly identifies 90% of AI-written assignments and incorrectly flags 5% of human-written assignments.

- In School A, 10% of assignments are AI-written.
- In School B, 40% of assignments are AI-written.

An assignment is flagged in each school.

**In which school is a flagged assignment more likely to genuinely be AI-written?**

**A.** School A  
**B.** School B  
**C.** Both are equally likely because the software is identical.

---

Send me your three answers, and include your working for Question 2 if you can. I'll use how you reason through them to calibrate what comes next.

**The aim isn't to make you good at answering my questions. It's to make you better at questioning the world.**
