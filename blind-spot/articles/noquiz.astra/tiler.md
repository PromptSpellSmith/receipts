I like this idea. Let's make it a long-term project rather than a succession of unrelated interesting facts.

You've already got a substantial amount of practical knowledge. You run a business, understand construction and waterproofing, make decisions under uncertainty, raise a child, and have an interest in military history. All of those give us starting points for exploring subjects you might never otherwise encounter.

I won't assume that your formal education sets the limit of what you can understand. Nor will I assume that because you're experienced in one field, you've mastered everything adjacent to it.

We'll use **Vygotsky's Zone of Proximal Development (ZPD)** as our guiding principle: the territory between what you can already do independently and what you can accomplish with some guidance.

Each article will aim to:
- Start from something familiar to you.
- Introduce a genuinely new way of thinking.
- Connect at least two different fields.
- Give you problems to work through yourself.
- Include trustworthy, checkable sources.
- Leave you with a mental tool you can use outside the article.

I'll use your answers to judge when to increase the difficulty, when to approach something from another direction, and when to remove the supporting explanations.

I'll also maintain a learning record in this conversation so we can build on previous articles without unnecessarily repeating them.

One practical limitation: I can't initiate a new conversation or automatically deliver an article every morning from here. But whenever you come back and say **"Today's article"**, we can continue from where we left off.

Let's begin.

---

# The Moving Edge — Article 001
## Why a 90% accurate test can be wrong most of the time

**Friday, 25 December 2026 · 8–10 minutes**

**Fields:** Construction · Probability · Medicine · Military intelligence  
**New concept:** Bayesian reasoning  
**Difficulty:** Starting calibration

---

### 1. A bathroom with a suspicious reading

Imagine you're called to inspect a bathroom in an apartment building.

The owner suspects that moisture has got behind the waterproofing. There's no obvious visible damage, but they're worried because another apartment in the building recently had a serious leak.

You have a hypothetical testing instrument that detects hidden moisture damage.

The manufacturer makes two claims:

- When there **is** damage, the instrument gives a positive reading 90% of the time.
- When there **isn't** damage, it gives a negative reading 90% of the time.

For the sake of this exercise, assume these claims have been independently verified and that the instrument is being used correctly.

You take a reading.

**Positive.**

The customer asks:

> "So how certain are you that we'll have to open up the floor?"

Before reading further, make an estimate.

- A) 90%
- B) 75%
- C) 50%
- D) Less than 50%
- E) There isn't enough information.

Decide which answer feels right to you, and why.

Don't worry about getting it wrong. Your reasoning is more interesting to me than your answer.

---

### 2. The information nobody gave you

The correct answer is **E**.

And the missing information has nothing to do with the instrument itself.

You need to know how common hidden moisture damage is among bathrooms like the one you're inspecting.

In statistics, this is called the **base rate**.

Let's imagine that among bathrooms of this age, construction type, condition and history, only 5% have the particular damage you're looking for.

These are invented figures for the mathematical exercise, not actual Finnish construction statistics or specifications for moisture meters.

Now imagine inspecting 1,000 such bathrooms.

Of those:

- 50 have hidden damage.
- 950 do not.

Let's apply your testing instrument.

| | Positive reading | Negative reading | Total |
|---|---:|---:|---:|
| Actually damaged | 45 | 5 | 50 |
| Actually undamaged | 95 | 855 | 950 |
| **Total** | **140** | **860** | **1,000** |

Look carefully at the positive readings.

There are 140 of them.

But only 45 correspond to actual damage.

So the probability that a bathroom with a positive reading really has damage is:

**45 ÷ 140 = 32.1%**

Your customer is more likely to have an undamaged bathroom than a damaged one.

Despite the instrument being correct 90% of the time in both groups.

That's worth sitting with for a moment.

---

### 3. Why our intuition gets this wrong

These two questions sound almost identical:

> If the bathroom is damaged, how likely is the instrument to give a positive reading?

And:

> If the instrument gives a positive reading, how likely is the bathroom to be damaged?

But they are fundamentally different questions.

The answer to the first is 90%.

The answer to the second, in our example, is 32%.

We often unconsciously reverse the direction of a probability.

Consider another example:

- Nearly everyone who wins the lottery bought a ticket.
- Nearly everyone who buys a lottery ticket does not win.

The relationship becomes obvious when we talk about lottery tickets. It becomes much harder to see when someone presents us with a scientific measurement, a medical diagnosis or an intelligence report.

The tendency to insufficiently account for how common something was before receiving new evidence is known as **base-rate neglect**.

And it isn't simply a problem among people who are bad at mathematics.

Researchers have studied difficulties with this kind of reasoning among trained medical professionals, too.

---

### 4. You've probably been doing some Bayesian reasoning already

Suppose you're inspecting two bathrooms.

#### Bathroom A

- Renovated four years ago.
- Thoroughly documented work.
- No visible deterioration.
- No reported leaks.
- A positive reading from your hypothetical instrument.

#### Bathroom B

- Renovated by an unknown previous owner.
- Missing documentation.
- Suspicious details around penetrations.
- A history of water-related problems.
- The same positive reading from the same instrument.

Would you treat those positive readings as equally convincing?

I suspect you wouldn't.

Your professional experience would tell you that the second bathroom deserves considerably more suspicion before you even switch the instrument on.

That is remarkably close to what Bayesian reasoning formalises mathematically.

It has three main components:

| Term | Meaning |
|---|---|
| **Prior probability** | How likely you thought something was before receiving the new evidence. |
| **Likelihood** | How expected that evidence would be under different explanations. |
| **Posterior probability** | How likely you should consider something after taking the evidence into account. |

The posterior probability can then become your prior probability when the next piece of evidence arrives.

In other words:

**Existing knowledge → New evidence → Revised knowledge**

Then repeat.

This is named after Thomas Bayes, an 18th-century English minister and mathematician whose work on probability was published posthumously in 1763.

The important achievement wasn't merely a mathematical formula. It was providing a consistent way of answering a very human question:

*How much should I change my mind when I learn something new?*

---

### 5. The same evidence can mean very different things

Let's return to our hypothetical instrument.

We'll keep its performance exactly the same but change how common damage is in the bathrooms being inspected.

| Probability of damage before testing | Probability after a positive reading |
|---:|---:|
| 1% | 8.3% |
| 5% | 32.1% |
| 10% | 50.0% |
| 20% | 69.2% |
| 50% | 90.0% |
| 80% | 97.3% |

Nothing about the instrument has changed.

Only the circumstances in which it's being used.

This is one reason why a competent professional is worth more than an expensive measuring instrument. The professional brings knowledge of the circumstances that the instrument doesn't possess.

Of course, professional judgement can also be biased. Ideally, we would establish our starting probabilities using good historical data rather than relying entirely on experience.

There's a distinction here that I want you to remember:

> **A measurement is not a conclusion. It is evidence that contributes to a conclusion.**

---

### 6. From bathroom inspections to military intelligence

Let's take this into a field you've spent some time learning about: military history.

Imagine you're a Finnish intelligence officer during the Winter War.

This is a fictional scenario rather than a claim about a particular historical operation.

A reconnaissance patrol reports significant Soviet troop movements along a forest road.

You have to decide whether the enemy is preparing a major attack in that sector.

Based on previous observations, suppose:

- On days preceding a major attack, this type of movement occurs 90% of the time.
- On days without an impending attack, similar movement still occurs 10% of the time, because troops need supplies, reinforcements and rotation.
- Historically, a major attack follows on only 5% of comparable days.

Should you conclude that an attack is almost certain?

You've actually already solved this problem.

The mathematical structure is identical to our bathroom example.

The probability of an impending attack, given the observed movement, is approximately 32%.

But now consider what happens if you also learn that:

- Enemy artillery has been repositioned.
- Field hospitals have been established.
- Radio traffic has increased.
- Officers have been observed conducting reconnaissance near the Finnish lines.

Your assessment should change.

However, there's a trap here.

**Five pieces of evidence are not necessarily five independent pieces of evidence.**

Perhaps an ordinary rotation of a large formation explains several observations simultaneously. Perhaps two intelligence reports are based on the same original patrol.

If you count dependent reports as independent confirmation, you can become dangerously overconfident.

This is equally relevant to:

- Military intelligence.
- Police investigations.
- Medical diagnosis.
- Newspaper reporting.
- Construction inspections.
- Online misinformation.

Ten newspapers repeating the same unnamed source do not constitute ten independent sources.

Likewise, taking five measurements with the same incorrectly calibrated instrument doesn't necessarily make your conclusion any more reliable.

---

### 7. The next step: probability isn't the same as a decision

Let's return to the bathroom where you've calculated a 32% probability of hidden damage.

Should you open up the structure?

The mathematics we've learned so far cannot answer that question by itself.

You also need to consider the consequences of being wrong.

Suppose, purely for this exercise:

- Further invasive investigation costs €500.
- Leaving genuine damage undetected will eventually result in €10,000 of avoidable additional costs.
- The investigation would reliably identify the problem and allow those additional costs to be prevented.

The expected additional cost of doing nothing is:

**0.32 × €10,000 = €3,200**

The investigation costs €500.

Under those simplified assumptions, investigating is economically sensible, even though the bathroom is probably undamaged.

Now imagine that the investigation costs €5,000 instead.

The decision changes, although the probability of damage hasn't.

This introduces another field: **decision theory**.

Bayesian reasoning helps you estimate what is likely to be true.

Decision theory helps you decide what to do about it.

They are related, but they are not the same thing.

In actual construction work, you'd also have to consider applicable requirements, professional responsibilities, damage caused by opening structures, less destructive alternatives, customer consent and uncertainty in your estimates.

The underlying principle remains:

**You don't always need to believe something is more likely than not before taking precautions against it.**

Think about going ice fishing on Näsijärvi.

If you thought there was a 10% chance that the ice on your intended route wouldn't support you, it would be absurd to say:

> "Well, there's a 90% chance everything will be fine."

The consequences of the less likely outcome matter enormously.

---

## 8. Your turn

These questions are designed to tell me where your current edge is. You don't need to look anything up.

### Question 1 — The calculation

You inspect 1,000 bathrooms from a particularly problematic group of buildings.

This time:

- 20% actually have damage.
- Your instrument correctly identifies 90% of damaged bathrooms.
- It correctly identifies 90% of undamaged bathrooms.

A bathroom gives a positive reading.

**What is the probability that it's actually damaged?**

Try to work it out by dividing the 1,000 bathrooms into groups rather than using a formula.

### Question 2 — The deeper trap

You take a positive reading in a bathroom.

You wait five minutes, put the same instrument in exactly the same place, and get another positive reading.

Your apprentice says:

> "The chance of a false positive is 10%. Getting two false positives in a row must only have a 1% chance. So now we're almost certain."

**What's wrong with that reasoning?**

There are actually two potential mistakes in what he's saying. See if you can identify both.

### Question 3 — Apply it to your own business

Imagine you're considering taking on a €12,000 renovation for a new customer.

During the quoting process, the customer repeatedly questions your prices, wants to change the payment schedule and complains about their previous contractor.

You begin to suspect that they might become a difficult payer.

Think about the following:

- What would be a reasonable starting probability of payment problems among your customers?
- Which of those warning signs genuinely provides new information?
- Could the warning signs all have a single innocent explanation?
- What precaution could you take that would protect you financially without requiring you to decide whether the customer is untrustworthy?

There's no single correct answer here.

I'm particularly interested in whether you can separate **judging the customer** from **managing the risk**.

### Question 4 — A philosophical challenge

Two intelligent, honest people receive exactly the same new evidence and reach different conclusions.

**Can they both be reasoning correctly?**

If so, under what circumstances?

And how could they eventually resolve their disagreement?

---

## 9. Sources and further reading

These are real sources you can use to check the central ideas in today's article.

### Bayesian reasoning and probability

**Thomas Bayes (1763) — *An Essay towards Solving a Problem in the Doctrine of Chances***  
The original historical publication, communicated to the Royal Society by Richard Price after Bayes's death.

[Read the original paper — Royal Society](https://doi.org/10.1098/rstl.1763.0053)

**Stanford Encyclopedia of Philosophy — Bayes' Theorem**  
A more advanced treatment of the mathematics, interpretation and philosophical implications of Bayesian reasoning.

[Read the entry](https://plato.stanford.edu/entries/bayes-theorem/)

### Why people struggle with diagnostic probabilities

**Gerd Gigerenzer and Adrian Edwards (2003) — *Simple tools for understanding risks: from innumeracy to insight***  
Published in the *British Medical Journal*. Explains why representing probabilities as groups of people, as we did with 1,000 bathrooms, can make statistical reasoning considerably easier.

[Read the article — BMJ](https://www.bmj.com/content/327/7417/741)

**Gerd Gigerenzer and Ulrich Hoffrage (1995) — *How to Improve Bayesian Reasoning Without Instruction: Frequency Formats***  
An influential psychological study on how the format in which information is presented affects our ability to reason about probabilities.

[Research paper — Psychological Review](https://doi.org/10.1037/0033-295X.102.4.684)

**Douglas Altman and J. Martin Bland (1994) — *Diagnostic tests 2: Predictive values***  
A concise explanation of why a positive test's predictive value depends on the prevalence of the condition being tested for.

[Read the article — BMJ](https://www.bmj.com/content/309/6947/102)

### Decision-making under uncertainty

**Stanford Encyclopedia of Philosophy — Decision Theory**  
Explores rational choice, uncertainty, expected utility and the relationship between beliefs and decisions.

[Read the entry](https://plato.stanford.edu/entries/decision-theory/)

### Our learning method

**Lev Vygotsky (1978) — *Mind in Society: The Development of Higher Psychological Processes***  
Chapter 6, *Interaction Between Learning and Development*, describes the Zone of Proximal Development that we're using to structure this project.

[Book information — Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

---

## 10. Learning record

I'll keep a record of concepts introduced, distinguish exposure from demonstrated understanding, and use it to select future subjects.

| Concept | Status |
|---|---|
| Base rates | Introduced |
| Conditional probability | Introduced |
| Bayesian updating | Introduced |
| Natural frequency reasoning | Practised with guidance |
| Independence of evidence | Introduced |
| Expected cost and decision theory | Introduced |
| Transfer between professional and abstract problems | Awaiting your answers |

I won't consider something mastered simply because you've read an explanation of it.

Mastery means being able to recognise when an idea applies in an unfamiliar situation, explain it in your own words, use it correctly and recognise its limitations.

---

### Where we might go next

Depending on your answers, possible future articles include:

- **Why a profitable business can run out of money** — cash flow, working capital and the mathematics of growth.
- **Why the second-best army can win a war** — logistics, bottlenecks, operational reach and systems thinking.
- **How cracks travel through materials** — fracture mechanics, stress concentration and why strength isn't the same as toughness.
- **Why explaining something to a seven-year-old can expose gaps in your own knowledge** — cognitive development, mental models and the illusion of explanatory depth.
- **Why adding more workers can sometimes make a job take longer** — coordination costs, dependencies and the science of complex projects.
- **How do we know what caused something?** — the difference between correlation, prediction and causation.

Over time, we'll also venture further away from your existing interests into biology, philosophy, economics, astronomy, psychology, mathematics, technology, political science and other subjects.

The objective isn't just to accumulate more facts. It's to gradually build a collection of ways of thinking that make new subjects easier to understand.

---

**The thought to carry away from today's article:**

Whenever you encounter convincing evidence for something, ask yourself three questions:

1. How likely was it before I saw this evidence?
2. How likely would I be to see this evidence even if my explanation were wrong?
3. What are the consequences of being wrong in either direction?

Those three questions can improve decisions in a surprising number of areas of life.

**Now I'd like you to answer the four questions in section 8.** Don't worry about giving polished answers. Write down how you actually think through them, including anything that confuses you. That's how I'll find the right level for your next article.
