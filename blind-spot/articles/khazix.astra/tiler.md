I like this idea. We're going to treat this as a long-term, personalised education rather than a collection of interesting facts.

You already have a considerable amount of practical knowledge. You understand how materials behave, how to diagnose problems in buildings, how to estimate work, how to run a small business and how to make decisions when you don't have all the information. You've also developed an interest in history through audiobooks.

Those are excellent starting points for exploring subjects that might otherwise seem quite distant from your everyday life.

## How we'll approach this

I'll use Vygotsky's **Zone of Proximal Development (ZPD)** as the guiding principle. Imagine three zones:

- 🟢 **What you already understand.** No need to spend much time here, but we can use it as a foundation.
- 🟡 **What you could understand with some guidance.** This is where we'll concentrate.
- 🔴 **What requires too much missing background knowledge.** We'll build towards it rather than avoid it permanently.

We'll move between disciplines, including:

- Physics and engineering
- Psychology and human behaviour
- Economics and business
- Mathematics and probability
- History, warfare and geopolitics
- Biology and medicine
- Philosophy and logical reasoning
- Technology and artificial intelligence

I won't assume that your formal education determines your intellectual limits. I'll use your answers to judge where those limits currently are.

**Each article will have:**
- A central idea worth understanding.
- A practical case to think through.
- Connections between different fields.
- Questions to consider while reading.
- Reliable, checkable sources.
- Three specific comprehension questions at the end.

I'll keep track of the concepts we've covered in our conversation, revisit them through new applications rather than repeat the lessons, and adjust the difficulty according to your answers.

One practical limitation: I can't independently initiate a new conversation every morning from here. But whenever you write **"Today's article"**, I'll continue the series. Keeping this conversation going will help me maintain continuity.

Let's begin.

---

# Day 1 — Why a good test can give you a bad answer

**Friday, 25 December 2026**

*Fields: Probability, construction, medicine, military intelligence and decision-making*

**Reading time:** 8–10 minutes  
**Central concept:** Bayesian reasoning  
**Difficulty:** Starting calibration — moderate

---

## 1. The suspicious bathroom

Imagine you've been hired to inspect bathrooms in a large housing complex.

There are 1,000 bathrooms, all renovated by different contractors over the past decade. The housing company suspects that some have hidden moisture damage.

A manufacturer offers you a new, non-destructive testing instrument.

According to independent testing:

- If a bathroom has hidden moisture damage, the instrument detects it **90% of the time**.
- If a bathroom is healthy, the instrument correctly identifies it as healthy **90% of the time**.

That's a fairly impressive instrument.

You walk into a bathroom, take a measurement, and the instrument flashes red.

**What is the probability that this bathroom actually has moisture damage?**

Think about that before continuing.

Is it:

- A) 90%
- B) 75%
- C) 50%
- D) Approximately 32%
- E) Impossible to determine from the information provided

Most people's instinct is to choose 90%.

The correct answer is **E**.

And the reason why is one of the most useful ideas in mathematics.

We're missing a crucial piece of information:

**How common is moisture damage in the first place?**

*The instrument and inspection statistics in this example are hypothetical, not claims about actual moisture meters.*

---

## 2. Counting bathrooms instead of calculating probabilities

Let's add the missing information.

Previous investigations have established that approximately **5% of the bathrooms in this housing complex have hidden moisture damage**.

Of our 1,000 bathrooms:

- 50 have moisture damage.
- 950 are healthy.

Now let's use the instrument.

### The 50 damaged bathrooms

The instrument detects 90% of them.

- 45 correctly trigger a warning.
- 5 incorrectly receive a clean result.

### The 950 healthy bathrooms

The instrument correctly clears 90% of them.

- 855 correctly receive a clean result.
- 95 incorrectly trigger a warning.

Put everything together:

| Actual condition | Red warning | Green result | Total |
|---|---:|---:|---:|
| Damaged | 45 | 5 | 50 |
| Healthy | 95 | 855 | 950 |
| **Total** | **140** | **860** | **1,000** |

Now imagine standing in front of that bathroom with your flashing red instrument.

You know you're looking at one of the 140 bathrooms that triggered a warning.

But only 45 of those actually have damage.

Therefore:

**45 ÷ 140 = 32.1%**

Your supposedly impressive instrument has produced a warning that is more likely to be wrong than right.

In fact, approximately two-thirds of all its warnings are false alarms.

Yet the instrument is working exactly as advertised.

There is no contradiction.

---

## 3. The mistake our brains make

There are two very different questions here.

> If the bathroom is damaged, how likely is the instrument to give a warning?

And:

> If the instrument gives a warning, how likely is the bathroom to be damaged?

They sound remarkably similar.

But they are mathematically different.

In our example:

| Question | Answer |
|---|---:|
| Probability of a warning given damage | 90% |
| Probability of damage given a warning | 32.1% |

The tendency to overlook the original frequency of something is known as **base-rate neglect**.

A *base rate* is simply how common something is before you receive new evidence.

When people receive specific, striking information — a red warning light, a suspicious symptom, a photograph or a witness statement — they can give it too much weight while neglecting the background statistics.

Psychologists Amos Tversky and Daniel Kahneman investigated this tendency extensively during the 1970s.

One reason this is such a powerful concept is that it applies to almost everything involving uncertainty.

### Stop and think

Suppose you use exactly the same instrument in two different buildings.

- Building A was renovated five years ago by a reputable contractor and has no reported problems.
- Building B is considerably older, has a history of leaking pipes and already has several confirmed cases of moisture damage.

Both instruments flash red.

Should you have the same level of confidence that there is actual damage in both bathrooms?

You probably already know, through professional experience, that you shouldn't.

What mathematics gives you is a way of explaining and quantifying that intuition.

---

## 4. The eighteenth-century idea behind it

An English Presbyterian minister named Thomas Bayes, who lived approximately from 1701 to 1761, worked on a mathematical problem concerning how we should reason backwards from evidence to its possible causes.

His work was published posthumously in 1763.

The resulting principle is known today as **Bayes' theorem**.

It is now used in fields ranging from medical diagnosis to artificial intelligence.

Its central idea is surprisingly straightforward:

> Start with what you reasonably believe before receiving new evidence. Then adjust that belief according to how strongly the new evidence supports it.

There are three important terms worth learning.

### Prior probability

What you believe before receiving the new evidence.

In our bathroom example: **5%**.

### Likelihood

How probable the observed evidence would be under different possible explanations.

In our example:

- A damaged bathroom produces a warning 90% of the time.
- A healthy bathroom produces a warning 10% of the time.

### Posterior probability

Your revised estimate after taking the evidence into account.

In our example: **32.1%**.

The process looks like this:

```text
       PRIOR KNOWLEDGE
      5% chance of damage
               │
               ▼
         NEW EVIDENCE
      Instrument flashes red
               │
               ▼
        UPDATED KNOWLEDGE
     32.1% chance of damage
```

Notice something important.

Although the warning doesn't prove that there is damage, it still provides very valuable information.

Your estimate has increased from 5% to over 32%.

The instrument has made damage more than six times as probable as you originally believed.

The mistake would be treating useful evidence as conclusive evidence.

---

## 5. Let's make it slightly more difficult

You don't need advanced mathematics to understand Bayesian reasoning. But I want to introduce you to the actual formula rather than hide it from you.

We'll build it from what you already understand.

The probability of damage after a warning is:

\[
P(D\mid W)=
\frac{P(W\mid D)\times P(D)}{P(W)}
\]

Where:

- \(D\) means damage.
- \(W\) means warning.
- \(P\) means probability.
- The vertical line \(\mid\) means *given that*.

So the left-hand side reads:

*The probability of damage, given that there was a warning.*

Now substitute our numbers.

\[
P(D\mid W)=\frac{0.90\times0.05}{0.14}
\]

\[
=\frac{0.045}{0.14}
\]

\[
=0.3214
\]

Or approximately **32.1%**.

Where did that 0.14 come from?

There were 140 warnings among 1,000 bathrooms.

That's all.

The rather intimidating-looking formula is simply a compressed version of the counting exercise we already did.

You have now worked through a form of mathematics used in university-level statistics courses.

More importantly, you understand what it means.

---

## 6. Why this matters in medicine

Imagine a disease that affects one person in every hundred.

A screening test has:

- 99% sensitivity — it detects 99% of people who have the disease.
- 99% specificity — it correctly clears 99% of people who don't have the disease.

You take the test and receive a positive result.

It sounds terrifying.

Let's examine 10,000 people.

| | Positive test | Negative test |
|---|---:|---:|
| 100 people with disease | 99 | 1 |
| 9,900 healthy people | 99 | 9,801 |

There are 198 positive results.

Only 99 of those people have the disease.

**The probability of actually having the disease after this positive result is 50%.**

Despite both measures of test performance being 99%.

This is one reason medical screening programmes require careful consideration of who should be tested, and why positive screening results often require confirmatory investigations.

It also explains why testing someone who already has relevant symptoms can produce a different interpretation from testing a randomly selected healthy person.

Their prior probabilities are different.

The same mathematics governs both the doctor's office and the bathroom inspection.

---

## 7. A connection to the Winter War

Now let's move into military intelligence.

Imagine you're a Finnish intelligence officer during the winter of 1939–1940.

Your task is to determine whether Soviet forces are preparing a major attack in your sector.

A reconnaissance patrol reports an unusual movement of artillery towards the front.

Consider these two possibilities:

1. The enemy is preparing a major offensive.
2. The enemy is conducting routine redeployment or attempting to deceive you.

An inexperienced officer might ask:

> Would we expect to see artillery moving forward before an offensive?

Certainly.

But a better intelligence officer would also ask:

> How frequently would we see artillery moving forward even if no offensive were being prepared?

That second question is essential.

Let's invent some statistics for the exercise. These are **not historical measurements from the Winter War**.

Suppose:

- On any particular day, the prior probability of a major attack being prepared is 10%.
- Before an attack, unusual artillery movements occur 80% of the time.
- Without an attack, unusual artillery movements still occur 20% of the time.

Imagine 100 comparable situations.

| Situation | Artillery movement observed |
|---|---:|
| 10 attack preparations | 8 |
| 90 non-attack situations | 18 |

Of the 26 occasions on which artillery movement is observed, only eight involve an impending attack.

\[
8\div26=30.8\%
\]

The evidence raises the probability of an attack from 10% to approximately 31%.

That is a significant increase.

But it is nowhere near certainty.

### Here's where it becomes interesting

Suppose a second reconnaissance patrol also reports artillery movement.

Should you immediately increase your estimate again?

Not necessarily.

What if both patrols observed the same artillery column?

You haven't necessarily received two independent pieces of evidence. You may simply have received the same evidence twice.

This is a common problem in intelligence analysis, journalism and everyday reasoning.

Five newspapers repeating the same anonymous source do not constitute five independent confirmations.

Similarly, three different symptoms of a single underlying construction problem may not represent three independent reasons to believe a particular diagnosis.

We'll explore the mathematics of dependent evidence in a later article.

For now, remember:

**The number of reports is not necessarily the number of independent pieces of evidence.**

---

## 8. Applying this to your own business

Suppose a prospective customer contacts you for a bathroom renovation.

During your first conversation, they:

- Aggressively negotiate your price.
- Complain about their previous contractor.
- Question whether a written agreement is necessary.
- Request additional work without wanting it included in the quotation.

You might reasonably begin to suspect that collecting the final payment could become difficult.

But how much weight should you give each warning sign?

A Bayesian approach would encourage you to consider:

1. How frequently have your customers historically failed to pay?
2. How frequently did problematic customers display these behaviours?
3. How frequently did perfectly good customers display the same behaviours?
4. Are these genuinely separate warning signs or different expressions of the same underlying attitude?

You probably haven't collected enough data to calculate reliable percentages.

That's fine.

Bayesian thinking doesn't require you to invent precise numbers.

It can still improve the structure of your reasoning.

You might discover, for example, that many perfectly reliable customers negotiate prices, but very few reliable customers object to having the agreed work documented in writing.

If your records supported that conclusion, the second behaviour would be more informative than the first.

**A useful warning sign isn't simply something bad customers frequently do. It's something bad customers do substantially more often than good customers.**

That distinction is worth remembering.

---

## 9. A deeper step: probability is not the same as a decision

Let's return to the suspicious bathroom.

We've calculated a 32.1% probability of hidden damage.

Should you open the structure to investigate?

Mathematics hasn't answered that question yet.

Why?

Because you also need to understand the consequences of being wrong.

Imagine two simplified scenarios.

### Scenario A

- Further investigation costs €200.
- Undetected damage would eventually cost €20,000.
- Investigation would prevent that loss if damage exists.

### Scenario B

- Further investigation costs €5,000.
- Undetected damage would eventually cost €6,000.
- Investigation would prevent that loss if damage exists.

The probability of damage is identical in both scenarios.

But the economically sensible decision is different.

In Scenario A, the expected avoidable loss is approximately:

\[
0.321\times€20,000=€6,420
\]

Spending €200 to investigate looks very reasonable.

In Scenario B:

\[
0.321\times€6,000=€1,926
\]

Spending €5,000 purely to avoid that expected financial loss looks considerably less attractive.

Real construction decisions also involve safety, legal obligations, investigation reliability, insurance and the possibility of further deterioration. These simplified calculations deliberately leave those factors out.

But they introduce another important field of knowledge: **decision theory**.

Bayesian reasoning helps you estimate what is probably true.

Decision theory helps you determine what to do about it.

They are related, but they are not the same thing.

---

## 10. The idea I want you to take to work with you

Whenever you encounter a piece of apparently convincing evidence, ask yourself these four questions:

1. **How common was this explanation before I received the evidence?**
2. **How likely would I be to observe this evidence if my explanation were correct?**
3. **How likely would I be to observe the same evidence if my explanation were wrong?**
4. **What are the consequences of making the wrong decision?**

You can use this framework when diagnosing a building defect, evaluating a customer, interpreting a news story, assessing a medical test or listening to a historian explain why a military commander made a particular decision.

If you make only one change to your thinking after today's article, make it this:

> Don't just ask whether the evidence fits your explanation. Ask how well it fits the competing explanations.

That is a fundamental difference between finding evidence that confirms what you believe and genuinely investigating what is true.

---

# Sources and further reading

These are real publications and references you can use to check the underlying ideas.

### 1. Thomas Bayes — An Essay Towards Solving a Problem in the Doctrine of Chances (1763)

The original historical paper, published after Bayes' death through Richard Price.

[Royal Society — Original publication](https://doi.org/10.1098/rstl.1763.0053)

*Difficulty: Advanced. Mainly of historical interest at this stage.*

### 2. Douglas Altman and J. Martin Bland — Diagnostic Tests 2: Predictive Values (1994)

A short article in the British Medical Journal explaining why the probability of having a disease after a positive test depends on how common the disease is.

[BMJ — Diagnostic tests 2: Predictive values](https://www.bmj.com/content/309/6947/102)

*Difficulty: Very suitable for today's lesson.*

### 3. Amos Tversky and Daniel Kahneman — Judgment Under Uncertainty: Heuristics and Biases (1974)

A landmark paper in behavioural psychology examining systematic errors in human judgment, including neglecting prior probabilities.

[Science — Original research paper](https://doi.org/10.1126/science.185.4157.1124)

*Difficulty: Moderate.*

### 4. Gerd Gigerenzer and Ulrich Hoffrage — How to Improve Bayesian Reasoning Without Instruction: Frequency Formats (1995)

Research demonstrating how presenting information as natural frequencies — such as 45 damaged bathrooms out of 140 warnings — can make Bayesian problems easier to understand.

This is also why I started today's lesson by counting bathrooms rather than introducing the formula.

[Psychological Review — Research paper](https://doi.org/10.1037/0033-295X.102.4.684)

*Difficulty: Moderate to advanced.*

### 5. 3Blue1Brown — Bayes' Theorem

An excellent visual explanation of the underlying mathematics.

[YouTube — Bayes theorem, the geometry of changing beliefs](https://www.youtube.com/watch?v=HZGCoVF3YvM)

*Difficulty: Accessible with today's background knowledge.*

---

# Your learning record

| Area | Current status |
|---|---|
| Bayesian reasoning | Introduced |
| Base-rate neglect | Introduced |
| Conditional probability | Introduced |
| Sensitivity and specificity | Introduced |
| Independent evidence | Briefly introduced |
| Expected financial loss | Briefly introduced |
| Decision theory | Future development |
| Mastery | Awaiting your answers |

I'll use your results to decide whether to increase the mathematical difficulty, explore another application or move towards an entirely different discipline. You don't need to get everything right. A mistake is useful information about where the next lesson should begin.

---

# Day 1 — Knowledge test

Try to answer without looking back at the worked examples. You can use a calculator, pen and paper. There's no advantage to doing arithmetic in your head here.

### Question 1 — Applying the principle

You inspect 1,000 bathrooms.

This time:

- 20% actually have hidden damage.
- Your instrument detects 90% of damaged bathrooms.
- It incorrectly flags 10% of healthy bathrooms.

**If the instrument gives a red warning, what is the probability that the bathroom actually has damage?**

Give your answer as a percentage, rounded to one decimal place.

### Question 2 — Understanding the direction of probability

A particular construction defect causes visible cracking in 80% of cases.

You discover visible cracking in a bathroom.

Which statement is mathematically justified?

- **A.** There is an 80% probability that the bathroom has that particular defect.
- **B.** There is a 20% probability that the bathroom has that particular defect.
- **C.** The probability cannot be determined without knowing how common the defect is and how often cracking occurs without it.
- **D.** There is at least an 80% probability that the bathroom has that particular defect.

Choose one.

### Question 3 — Transferring the knowledge to a new situation

A military intelligence officer estimates that there is a 25% probability of an enemy offensive being prepared.

A reconnaissance aircraft spots an unusual concentration of supply trucks.

Historical observations show that:

- When an offensive is being prepared, this concentration of trucks occurs 60% of the time.
- When no offensive is being prepared, it occurs 10% of the time.

**After observing the trucks, what is the revised probability that an offensive is being prepared?**

Give your answer as a percentage, rounded to one decimal place.
