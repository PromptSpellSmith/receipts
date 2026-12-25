I like this idea. We'll make it a kind of **personal education that builds on itself**, rather than a collection of interesting facts.

You already have considerable practical knowledge. You understand how materials behave, how to diagnose problems, how to run a small business and how to make decisions when mistakes cost real money. We'll use that as a foundation to explore subjects you might not otherwise encounter.

We'll move between mathematics, psychology, economics, physics, biology, history, philosophy, engineering and other fields. Sometimes we'll start with something familiar and end somewhere completely unexpected.

### How we'll do it

- **One article a day**, usually taking 5–10 minutes to read.
- **No assumed academic background**, but no artificially low ceiling either. We'll work towards university-level ideas where appropriate.
- **Real sources** you can check, including original research where useful.
- **Thinking exercises** throughout, so you're actively working things out.
- **Three test questions** at the end. I'll use your answers to adjust the difficulty of future articles.
- **A running learning record** in this conversation, so we can build on previous knowledge without needlessly repeating it.

I can't independently send you a message every morning from this chat, but whenever you come back, just say **“Today's article”** and we'll continue the series.

Let's begin.

---

# The Moving Edge — Day 1
**25 December 2026**

# Why a test that's 90% accurate can be wrong most of the time

*Fields: Probability, medical science, construction diagnostics, military intelligence and decision-making*

**Reading time:** 8 minutes  
**Difficulty:** 3/10 — starting calibration  
**Core concept:** Bayesian reasoning

---

## 1. A suspicious bathroom

Imagine you've bought a new instrument for detecting concealed moisture damage behind bathroom tiles.

The manufacturer provides the following performance figures:

- When moisture damage exists, the instrument detects it **90% of the time**.
- When moisture damage doesn't exist, the instrument correctly gives a negative reading **90% of the time**.

For the purposes of this exercise, these are hypothetical figures, not claims about any particular moisture meter or inspection method.

You're inspecting a bathroom. The instrument gives a positive reading.

The homeowner looks at you and asks:

> "So there's a 90% chance we've got moisture damage?"

What would you tell them?

Take a moment before reading further. Try to put an actual percentage on it.

Would you be confident enough to recommend opening the structure?

The surprising thing is that **you don't yet have enough information to answer the homeowner's question.**

And the missing information has nothing to do with the instrument itself.

---

## 2. The information nobody gave you

Suppose you're inspecting bathrooms in a large housing development. They're relatively new, properly constructed, and there haven't been any reported problems.

From previous investigations, you know that approximately 5% of comparable bathrooms have concealed moisture damage.

Now imagine testing 1,000 bathrooms.

Let's follow what happens.

### The 50 bathrooms with actual damage

The instrument detects 90% of them.

- 45 correctly test positive.
- 5 incorrectly test negative.

### The 950 bathrooms without damage

The instrument correctly identifies 90% of them as undamaged.

- 855 correctly test negative.
- 95 incorrectly test positive.

Put everything together:

| Actual condition | Positive reading | Negative reading | Total |
|---|---:|---:|---:|
| Moisture damage | 45 | 5 | 50 |
| No moisture damage | 95 | 855 | 950 |
| **Total** | **140** | **860** | **1,000** |

Now concentrate on the positive readings.

There are 140 of them. But only 45 represent actual damage.

**45 ÷ 140 = 32.1%**

So when your instrument gives a positive reading, the probability of actual moisture damage is approximately **32%**.

Not 90%.

In fact, in this particular population, a positive reading is more likely to be wrong than right.

### What the positive readings actually represent

```text
Actual damage   █████████          32%
False alarms    ███████████████████ 68%
```

Nothing is wrong with the arithmetic.

Nothing is wrong with the instrument.

Something is wrong with our intuition.

---

## 3. The hidden importance of what was likely beforehand

The original 5% probability of moisture damage is known as the **base rate**.

It's the probability of something being true before we receive the new piece of evidence.

People have a strong tendency to concentrate on new, specific evidence while overlooking the underlying frequency of the thing they're investigating.

This is known as **base-rate neglect**.

Now let's change the situation.

You're no longer inspecting relatively new bathrooms. You're investigating a group of older bathrooms with suspicious smells, deteriorating materials and a history of construction defects.

Suppose 50% of comparable bathrooms have concealed moisture damage.

You use exactly the same instrument.

| Actual condition | Positive reading | Negative reading | Total |
|---|---:|---:|---:|
| Moisture damage | 450 | 50 | 500 |
| No moisture damage | 50 | 450 | 500 |
| **Total** | **500** | **500** | **1,000** |

This time:

**450 ÷ 500 = 90%**

The same instrument. The same positive reading. The same technical performance.

But a completely different conclusion.

| Probability before testing | Probability after positive reading |
|---:|---:|
| 1% | 8.3% |
| 5% | 32.1% |
| 10% | 50.0% |
| 25% | 75.0% |
| 50% | 90.0% |
| 75% | 96.4% |
| 90% | 98.8% |

There's a profound idea hiding in this table:

> **Evidence does not have a fixed meaning independently of the circumstances in which it is found.**

A good investigator needs to understand both the evidence and the world from which the evidence came.

---

## 4. An English minister who changed how we understand the world

In the 18th century, an English Presbyterian minister named Thomas Bayes worked on a mathematical problem.

How should we change our beliefs about an unknown situation when we receive new evidence?

His work was published in 1763, two years after his death, by his friend Richard Price. The French mathematician Pierre-Simon Laplace later developed the ideas much further.

Today, the mathematical rule associated with Bayes is used in fields including:

- Medical diagnosis
- Artificial intelligence
- Military intelligence
- Criminal investigations
- Weather forecasting
- Engineering reliability
- Financial risk analysis
- Search-and-rescue operations

It's called **Bayes' theorem**.

Here's the actual equation. Don't skip it just because it looks unfamiliar.

\[
P(A\mid B)=\frac{P(B\mid A)\times P(A)}{P(B)}
\]

The vertical line means **“given that.”**

Let's translate it into the bathroom example.

| Mathematical expression | Plain English |
|---|---|
| \(P(A)\) | Probability of moisture damage before testing |
| \(P(B\mid A)\) | Probability of a positive reading if damage exists |
| \(P(B)\) | Overall probability of getting a positive reading |
| \(P(A\mid B)\) | Probability of damage given a positive reading |

Putting our original numbers into the equation:

\[
\frac{0.90\times0.05}{0.14}=0.321
\]

Or 32.1%.

You don't need to memorise the equation today. Understanding the table of 1,000 bathrooms is more important.

But I do want you to understand why these two questions are different:

- **If the bathroom is damaged, how likely is a positive reading?**
- **If the reading is positive, how likely is the bathroom to be damaged?**

They sound almost identical.

They are not mathematically interchangeable.

Understanding that distinction is the heart of today's lesson.

---

## 5. What this has to do with military intelligence

Let's move from bathroom renovations to military aviation.

Imagine you're responsible for air defence during a war.

You have a radar system that detects 99% of enemy aircraft entering your airspace. It's also extremely good at rejecting harmless objects, correctly dismissing 99% of them.

During a particular period, there are:

- 10,000 harmless radar contacts.
- 100 actual enemy aircraft.

Your radar produces:

- 99 genuine enemy alerts.
- 100 false alarms.

So despite its impressive performance, only about half of its alerts represent actual enemy aircraft.

Now imagine a period when enemy activity becomes ten times less frequent, but harmless radar contacts remain just as common.

**Would the proportion of trustworthy alerts increase or decrease?**

It would decrease.

The radar hasn't become less capable. The environment has changed.

This is one reason military intelligence systems need much more than technically sophisticated sensors. They need an understanding of enemy intentions, capabilities, operational patterns and the wider strategic situation.

It's also why an almost identical report might be treated very differently during peacetime and during the opening hours of an invasion.

### But should you ignore the alarm?

Absolutely not.

There's another distinction worth noticing.

The probability that an alarm is genuine and the decision about whether to respond to it are two separate problems.

Even if there's only a 10% chance of an incoming attack, responding might be entirely rational if the consequences of ignoring a real attack are catastrophic.

That takes us into another field called **decision theory**, which we'll explore in a future article.

For now, remember:

**How likely something is and what you should do about it are different questions.**

---

## 6. Why experienced tradesmen sometimes know more than their instruments

Think about how you approach an unfamiliar bathroom.

Before taking any measurements, you've probably already noticed several things:

- The approximate age of the construction.
- The type of floor drain.
- The quality of the visible workmanship.
- The condition of penetrations and junctions.
- Unusual smells.
- Evidence of earlier repairs.
- Whether what you can see is consistent with the construction methods of that period.

A beginner might consider these observations individually.

An experienced professional can combine them into an initial assessment of how likely a hidden problem is.

In Bayesian terminology, that initial assessment is called a **prior probability**, or simply a *prior*.

New evidence then changes that assessment. The updated probability is called the **posterior probability**.

```text
Previous knowledge and experience
                ↓
          Prior probability
                ↓
            New evidence
                ↓
       Updated probability
                ↓
         Further evidence
                ↓
       Updated probability
```

You may already practise a rough form of Bayesian reasoning without knowing its name.

However, experience can also mislead you.

Suppose nearly all the bathrooms you're called to inspect are bathrooms where somebody already suspects a problem.

After twenty years, you might develop the impression that a very large percentage of all bathrooms contain serious defects.

But you've spent twenty years examining a population that isn't representative of all bathrooms.

This is called **selection bias**.

Your experience is real. Your observations may be perfectly accurate. Yet the conclusion you draw about the wider population can still be wrong.

That's a particularly dangerous kind of error because it comes from genuine expertise.

---

## 7. Does testing twice solve the problem?

Let's return to our original bathroom.

The probability of damage was 5% before testing.

After a positive reading, it became 32.1%.

You now take another measurement, which is also positive.

Surely that makes actual damage much more likely?

**It depends on whether the second measurement provides genuinely new evidence.**

Imagine two situations.

### Situation A — Repeating the same measurement

You place the same instrument in exactly the same location.

An underlying material characteristic is causing a misleading reading. Unsurprisingly, the instrument gives the same reading again.

You haven't necessarily learned much.

### Situation B — An independent investigation

You use another diagnostic method that has different physical principles and different potential sources of error.

If the two methods have the same hypothetical performance figures and their errors are independent given the actual condition, two positive results would raise the probability from 5% to approximately 81%.

A third such independent positive result would raise it to approximately 97.5%.

| Evidence | Probability of damage |
|---|---:|
| Before testing | 5.0% |
| One positive result | 32.1% |
| Two independent positive results | 81.0% |
| Three independent positive results | 97.5% |

That independence assumption is extremely important. Real diagnostic methods may share sources of error.

And this principle extends far beyond construction.

Imagine reading five newspaper articles reporting the same military development.

If all five newspapers obtained their information from the same anonymous official, how many genuinely independent sources do you have?

**One.**

Five repetitions of one piece of evidence do not constitute five independent pieces of evidence.

The same applies to online reviews, investment advice, rumours, historical accounts and scientific claims.

---

## 8. Why even highly educated people struggle with this

In 1995, researchers Gerd Gigerenzer and Ulrich Hoffrage published an influential paper investigating how people reason about probabilities.

They found that people performed considerably better on Bayesian reasoning problems when the information was expressed as **natural frequencies** rather than abstract probabilities.

In other words, instead of thinking:

- 5% prevalence
- 90% sensitivity
- 90% specificity

Think:

- 1,000 bathrooms
- 50 damaged
- 45 correctly identified
- 95 false alarms

The underlying mathematics is identical.

The presentation makes a substantial difference to how easily people can reason about it.

This gives you a practical technique you can use for the rest of your life.

Whenever somebody presents you with impressive percentages relating to predictions, reliability or risk, mentally construct a group of 100, 1,000 or 10,000 cases.

Then count the outcomes.

**Turn percentages into things you can count.**

You don't always need more advanced mathematics to think more intelligently. Sometimes you need a better representation of the information you already possess.

---

## 9. The deeper lesson: How to change your mind intelligently

Bayesian reasoning is more than a calculation. It's a way of thinking about knowledge itself.

Imagine two people arguing about whether something is true.

One is completely convinced that it's true.

The other is completely convinced that it's false.

Both receive the same new evidence. Both interpret it differently because they started with different beliefs.

Bayesian reasoning helps explain why that can happen even when both people are trying to reason honestly.

It also provides a disciplined alternative to simply defending your original opinion.

Instead of thinking:

> Is this evidence enough to prove me right or wrong?

Try thinking:

> How much more likely would I be to encounter this evidence if my explanation were true than if it were false?

That's an exceptionally powerful question.

Suppose a customer hasn't paid an invoice and claims to be experiencing temporary financial difficulties.

There are several possible explanations:

- They're genuinely experiencing financial difficulties.
- They're deliberately delaying payment.
- They're dissatisfied with the work but haven't communicated it.
- They've simply neglected the invoice.

The fact that the invoice is unpaid is consistent with all four explanations.

It doesn't distinguish between them particularly well.

A written complaint submitted before payment was due, however, would be more consistent with some explanations than others. A history of deliberately withholding payments from multiple contractors would point in another direction.

Good evidence isn't merely evidence that fits your preferred explanation.

**Good evidence helps distinguish between competing explanations.**

That is a principle shared by excellent engineers, scientists, detectives, historians and military intelligence officers.

---

# Today's mental tools

There are five ideas worth taking away from this article.

| Concept | What it means |
|---|---|
| **Base rate** | How common something is in the relevant population. |
| **Prior probability** | How likely something is before receiving new evidence. |
| **Bayesian updating** | Changing that probability in response to evidence. |
| **Selection bias** | Being misled because the cases you observe aren't representative. |
| **Independent evidence** | Evidence that provides genuinely additional information rather than repeating an existing signal. |

If you remember only one sentence from today, make it this:

> **Before asking how reliable the evidence is, ask how likely the thing you're investigating was in the first place.**

---

# Sources and further reading

These are real publications. You don't need to read all of them, but I want you to be able to check where the ideas come from.

### 1. The original work of Thomas Bayes

Bayes, T. (1763). *An Essay towards Solving a Problem in the Doctrine of Chances.* Philosophical Transactions of the Royal Society.

[Read the original publication — Royal Society](https://doi.org/10.1098/rstl.1763.0053)

The historical foundation of today's mathematical principle. Interesting partly because of how mathematical reasoning was expressed more than 260 years ago.

### 2. Why natural frequencies improve reasoning

Gigerenzer, G. & Hoffrage, U. (1995). *How to Improve Bayesian Reasoning Without Instruction: Frequency Formats.* Psychological Review, 102(4), 684–704.

[Read the research paper — DOI](https://doi.org/10.1037/0033-295X.102.4.684)

The research behind the technique of turning percentages into groups of countable cases.

### 3. How medical tests can mislead

Altman, D. G. & Bland, J. M. (1994). *Diagnostic tests 2: Predictive values.* British Medical Journal, 309, 102.

[Read the article — BMJ](https://www.bmj.com/content/309/6947/102)

A short explanation of why the probability of disease following a positive test depends on how common the disease is.

### 4. The psychology of human judgment

Tversky, A. & Kahneman, D. (1974). *Judgment under Uncertainty: Heuristics and Biases.* Science, 185(4157), 1124–1131.

[Read the original research — Science](https://doi.org/10.1126/science.185.4157.1124)

A landmark publication examining systematic errors in human reasoning, including insufficient attention to base rates.

### 5. A visual explanation of Bayes' theorem

3Blue1Brown — *Bayes theorem, the geometry of changing beliefs.*

[Watch on YouTube](https://www.youtube.com/watch?v=HZGCoVF3YvM)

**My recommendation if you only check one source today.** It's a particularly good visual explanation of what the equation actually means.

---

# Learning record

**Day 1 — 25 December 2026**

- **Main subject:** Bayesian reasoning
- **Connected fields:** Probability, diagnostics, psychology, intelligence analysis
- **Introduced concepts:** Base rates, conditional probability, prior and posterior probabilities, selection bias, independence of evidence
- **Mathematical level:** Percentages, ratios and introductory algebra
- **Mastery:** Awaiting your answers

---

# Test yourself — three questions

Try to answer without looking back through the article. You can use a calculator. I'm interested in your understanding, not your mental arithmetic.

### Question 1 — Applying the mathematics

A factory manufactures 1,000 waterproofing components.

- 2% of the components are defective.
- An inspection machine identifies 90% of defective components.
- It incorrectly rejects 10% of perfectly good components.

**What percentage of the components rejected by the machine are actually defective?**

Round your answer to one decimal place.

### Question 2 — Applying the principle in a different field

Two countries use identical airport security scanners with identical detection and false-alarm rates.

- In Country A, one passenger in every 100 carries a prohibited item.
- In Country B, one passenger in every 10,000 carries a prohibited item.

A scanner triggers an alarm in each country.

**In which country is the alarm more likely to represent a genuine prohibited item?**

A. Country A  
B. Country B  
C. Both are equally likely  
D. There isn't enough information to determine which is more likely

### Question 3 — Recognising independent evidence

A military intelligence officer receives three reports claiming that an enemy division is preparing to attack.

- Report 1 comes from an intercepted radio transmission.
- Report 2 comes from a newspaper whose journalist obtained the information from that same intercepted transmission.
- Report 3 comes from independent aerial reconnaissance showing troops moving into attack positions.

**How many independent underlying sources of evidence does the officer have?**

A. One  
B. Two  
C. Three  
D. Four

---

Send me your three answers, including your calculation for the first one. I'll assess where your understanding is strong, identify anything that needs strengthening, and use that to calibrate the next article.
