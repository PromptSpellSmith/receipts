I love this idea. Let's make it a long-term intellectual project together, with you as an active investigator rather than simply a reader.

I'll use **Vygotsky's Zone of Proximal Development (ZPD)** as our guiding principle: the space between what you can already understand independently and what you could understand with a little guidance.

I know, for example, that you have considerable practical knowledge of fish, commercial decisions, human behaviour, music and the economics of running a small business. You also have experience returning to formal education as an adult. We'll use that knowledge as a foundation, not as a boundary.

We'll venture into statistics, biology, philosophy, economics, psychology, physics, history, mathematics, politics, literature, neuroscience and more. Sometimes we'll begin somewhere familiar and end somewhere quite unexpected.

### How our daily lessons will work

- **One substantial idea each day**, rather than a collection of interesting but disconnected facts.
- **Real-life cases** that make abstract concepts tangible.
- **Questions throughout the article** that encourage you to reason before I explain.
- **Connections between disciplines**, so that knowledge becomes a network rather than a collection of isolated facts.
- **Reliable, checkable sources** for the central claims.
- **Three final questions** with objectively correct answers.
- **Adaptive difficulty**, based on your answers and reasoning.
- **A learning record** so we can build on previous discoveries rather than unnecessarily repeat them.

I can't independently initiate a new conversation every morning, but whenever you come back and say **“Today's article”**, we can continue the series. Keeping this conversation together will help me maintain our learning record.

And one important promise: I won't confuse accessible language with simple thinking. We're going to tackle genuinely difficult ideas.

---

# Day 1 — Why a good judge of fish can still be very wrong

### The extraordinary mathematics of changing your mind

**Friday, 25 December 2026**

*Fields: Probability, biology, medicine, psychology and philosophy.*

**Reading time:** 10–12 minutes  
**Difficulty:** 3/10 — Initial calibration  
**New concept:** Bayesian reasoning

---

## 1. A morning at the fish market

Imagine that it's five in the morning and you're buying fish from the boats.

You examine the eyes. You look at the gills. You consider the smell, the firmness of the flesh and what you know about the supplier.

You've been doing this for years. You can recognise things that someone standing beside you might completely miss.

But imagine that a marine scientist has spent several months studying your ability to identify fish that fail a particular freshness standard.

She discovers something impressive about your judgement:

- Of every 100 fish that fail the standard, you correctly identify 80.
- Of every 100 fish that meet the standard, you mistakenly reject only 10.

These are hypothetical figures for our experiment, not an assessment of your actual ability.

Now, one morning, you pick up a fish and decide that it isn't fresh enough.

**What is the probability that you're right?**

Stop for a moment and make an estimate.

Is it 80%?

90%?

Somewhere between the two?

Most people instinctively reach for one of those numbers.

But a mathematician would tell you something rather irritating:

**You haven't given me enough information.**

There is something else we need to know.

And that missing piece of information is one of the most frequently overlooked ideas in human reasoning.

---

## 2. The information we forget to consider

Let's imagine two different mornings.

### Morning A — A supplier with a problem

A boat arrives with 100 fish. Unknown to you, 20 of them fail the freshness standard.

Your judgement works exactly as described.

| Actual condition | Number of fish | You reject | You accept |
|---|---:|---:|---:|
| Fail freshness standard | 20 | 16 | 4 |
| Meet freshness standard | 80 | 8 | 72 |
| **Total** | **100** | **24** | **76** |

You reject 24 fish.

Of those 24, you are correct about 16.

Therefore:

**16 ÷ 24 = 66.7%**

When you reject a fish, you have approximately a two-in-three chance of being right.

Notice that your ability to detect fish that fail the standard is still 80%. Yet the probability that a rejected fish actually fails is only 66.7%.

Now let's change just one thing.

### Morning B — An exceptionally reliable supplier

Another boat arrives with 100 fish.

This time, only five fail the freshness standard.

Your eyesight hasn't changed. Your experience hasn't changed. Your method hasn't changed.

| Actual condition | Number of fish | You reject | You accept |
|---|---:|---:|---:|
| Fail freshness standard | 5 | 4 | 1 |
| Meet freshness standard | 95 | 9.5 | 85.5 |
| **Total** | **100** | **13.5** | **86.5** |

The half-fish here represents an average over many similar deliveries.

You would correctly reject four fish and mistakenly reject an average of 9.5.

So:

**4 ÷ 13.5 = 29.6%**

This time, when you reject a fish, you're actually more likely to be wrong than right.

Even though you're just as skilled.

Let that sink in.

| | Morning A | Morning B |
|---|---:|---:|
| Your detection ability | 80% | 80% |
| Your false rejection rate | 10% | 10% |
| Fish failing the standard | 20% | 5% |
| **Probability you're right when rejecting** | **66.7%** | **29.6%** |

The only thing that changed was the population of fish you were examining.

Yet the meaning of your observation changed dramatically.

---

## 3. The hidden importance of the base rate

The missing information has a name.

### The base rate

A base rate is the underlying frequency of something happening in a relevant population, before we consider new evidence.

For example:

- How frequently does a particular supplier deliver poor-quality fish?
- How common is a particular disease among people of your age?
- How frequently do customers dispute a legitimate payment?
- What proportion of small businesses survive their first five years?
- How often does a weather forecast predict rain when it doesn't rain?

We tend to concentrate on the evidence immediately in front of us and forget the background frequency against which we should interpret it.

Psychologists call this tendency **base-rate neglect**.

In our fish example, when poor-quality fish are relatively rare, even a small percentage of mistaken rejections among the much larger number of good fish can overwhelm the correct rejections.

Look at the difference visually.

### Morning A — Among the fish you reject

🟥🟥🟥🟥🟥🟥🟥🟥  
🟥🟥🟥🟥🟥🟥🟥🟥  
🟩🟩🟩🟩🟩🟩🟩🟩  

16 correct rejections, 8 mistaken rejections.

### Morning B — Among the fish you reject

Using twice as many fish to avoid fractions:

🟥🟥🟥🟥🟥🟥🟥🟥  
🟩🟩🟩🟩🟩🟩🟩🟩  
🟩🟩🟩🟩🟩🟩🟩🟩  
🟩🟩🟩  

8 correct rejections, 19 mistaken rejections.

The green squares don't multiply because your judgement has deteriorated. They dominate because there were so many more good fish available to mistakenly reject.

That is the central mechanism.

---

## 4. An English minister who changed the way we understand uncertainty

In the eighteenth century, an English Presbyterian minister named **Thomas Bayes** worked on a mathematical problem.

How can we reason backwards from an observation to its possible cause?

His work was published in 1763, after his death, by his friend Richard Price.

Later, the French mathematician Pierre-Simon Laplace developed related ideas into a more general approach to probability.

Today we call this approach **Bayesian reasoning**.

It is used in medicine, artificial intelligence, astronomy, genetics, economics, forensic science and many other disciplines.

At its heart is a surprisingly human idea:

> What you should believe after receiving new evidence depends both on the strength of that evidence and on what you reasonably believed beforehand.

There are three important pieces of vocabulary.

| Concept | Meaning | Fish market example |
|---|---|---|
| **Prior probability** | What you reasonably believe before receiving the new evidence | The supplier's historical rate of poor-quality fish |
| **Likelihood** | How probable the observed evidence is under a particular explanation | How often a fish that fails the standard triggers your suspicion |
| **Posterior probability** | Your updated probability after considering the evidence | The probability that the fish actually fails, given your suspicion |

The posterior probability can then become your prior probability when you receive another piece of evidence.

In other words, knowledge can be continuously revised.

You don't have to choose between trusting your experience and trusting new evidence.

You need to understand how to combine them.

---

## 5. The mathematical formula — let's take one step further

I'm going to show you the actual equation.

Not because I expect you to memorise it today, but because I want you to discover that mathematical notation is often a compact way of expressing an idea you already understand.

This is Bayes' theorem:

\[
P(A\mid B)=\frac{P(B\mid A)\times P(A)}{P(B)}
\]

That vertical line means **“given that.”**

Let's translate it.

- **A:** The fish fails the freshness standard.
- **B:** You reject the fish.

Therefore:

\[
P(A\mid B)
\]

means:

*What is the probability that the fish fails the standard, given that you rejected it?*

Whereas:

\[
P(B\mid A)
\]

means:

*What is the probability that you reject the fish, given that it fails the standard?*

Read those two sentences again.

They contain exactly the same events, but they ask completely different questions.

This distinction is enormously important.

### Consider these two statements

- Almost everyone who has won a major guitar competition has practised extensively.
- Almost everyone who has practised extensively has won a major guitar competition.

Obviously, the second statement doesn't follow from the first.

Or consider:

- Almost all fish are animals.
- Almost all animals are fish.

Again, reversing the relationship changes the meaning.

But when the sentences concern probabilities rather than familiar categories, our brains are remarkably prone to confusing them.

### Let's use the formula for Morning A

We know:

- The probability of a fish failing is 0.20.
- The probability of rejecting a fish that fails is 0.80.
- The overall probability of rejecting a fish is 0.24.

Therefore:

\[
P(A\mid B)=\frac{0.80\times0.20}{0.24}
\]

\[
=\frac{0.16}{0.24}
\]

\[
=0.667
\]

Or **66.7%**.

Exactly the result we obtained by counting fish.

The intimidating-looking equation was simply another way of organising our reasoning.

And you've just worked through a theorem taught in university statistics courses.

---

## 6. From the fish market to a hospital

Now let's see why this matters beyond your work.

Imagine a disease that affects one person in every 100 in a particular population.

Scientists develop a medical screening test that:

- Correctly detects 99% of people who have the disease.
- Incorrectly produces a positive result in 5% of people who do not have it.

You take the test.

The result is positive.

How frightened should you be?

Before reading further, estimate the probability that you actually have the disease.

Let's imagine 10,000 people being tested.

| | Number of people | Positive results |
|---|---:|---:|
| Have the disease | 100 | 99 |
| Do not have the disease | 9,900 | 495 |
| **Total** | **10,000** | **594** |

Of the 594 people who test positive, only 99 actually have the disease.

\[
99\div594=16.7\%
\]

**A positive test result gives you approximately a one-in-six chance of having the disease**, under the assumptions of this hypothetical example.

Not 99%.

This doesn't mean that a positive result should be ignored. It means that additional investigation may be necessary.

It also helps explain why doctors sometimes order confirmatory tests and why screening recommendations can differ according to age, symptoms, family history and other risk factors.

The same test can have different predictive value in different populations.

The fish market and the hospital are, mathematically, dealing with the same problem.

---

## 7. Why our brains struggle with this

In the 1970s, psychologists Daniel Kahneman and Amos Tversky conducted influential research into how human beings make judgements under uncertainty.

They examined the mental shortcuts we use when confronted with complicated information.

These shortcuts are called **heuristics**.

One is the *representativeness heuristic*: our tendency to judge how probable something is by how closely it resembles our mental picture of that thing.

Imagine that someone tells you about a man who:

- Loves poetry.
- Plays several musical instruments.
- Has long hair.
- Dislikes routine.
- Spends his evenings writing songs.

Which seems more likely?

**A.** He is a professional musician.

**B.** He is a shop assistant.

You may be drawn towards the musician.

The description fits your mental picture.

But what if the town he lives in has 5,000 shop assistants and only 15 professional musicians?

That background information ought to influence your judgement.

It doesn't automatically prove that he is a shop assistant. The descriptive evidence might still be sufficiently strong to favour the musician.

But without considering the relative numbers and the strength of the evidence, you cannot make a sound probability assessment.

Our brains are often better at recognising a convincing story than calculating how likely that story is to be true.

And a convincing story is not necessarily a probable one.

---

## 8. Are you already using Bayesian reasoning without knowing it?

I suspect you sometimes are.

Imagine two suppliers bring you fish with slightly cloudy eyes.

One has supplied you reliably for years.

The other has repeatedly attempted to sell you fish that were older than claimed.

Would you interpret the cloudy eyes in exactly the same way?

Would you spend the same amount of time checking the rest of the delivery?

Probably not.

You're combining your previous experience with your present observation.

You're doing something that resembles Bayesian reasoning.

But there is an important danger here.

### Experience can become prejudice

A good prior probability must be based on relevant, reasonably reliable information.

Suppose a supplier disappointed you ten years ago but has since modernised the boat, installed better refrigeration and delivered excellent fish for several years.

If you continue judging the supplier entirely on that old experience, you're no longer updating your beliefs properly.

You're allowing an outdated prior to dominate newer evidence.

This leads us towards a philosophical question.

**What does it mean to be an open-minded person?**

Perhaps it doesn't mean having no preconceived beliefs.

That would be almost impossible.

Perhaps it means having beliefs that are willing to move when the evidence justifies movement.

And it also means not abandoning a well-supported belief merely because of one dramatic but weak piece of contradictory evidence.

Both stubbornness and excessive gullibility can be failures of rational updating.

---

## 9. A further complication: two clues aren't always twice as good

Let's move slightly beyond today's central concept.

You already know that you can examine several signs of fish freshness:

- Eyes
- Gills
- Smell
- Texture
- Storage conditions

Suppose the eyes and the gills both suggest a deterioration in freshness.

Does that necessarily give you two completely independent pieces of evidence?

No.

Both changes might partly result from the same underlying biological processes or storage conditions.

This introduces another important statistical concept: **dependence between observations**.

Imagine hearing the same rumour from five different people.

At first, five people confirming a story seems much stronger than one person confirming it.

But what if all five heard it from the same neighbour?

You haven't necessarily obtained five independent sources of information. You may simply have obtained five repetitions of one source.

This matters in journalism, scientific research, medical diagnosis, criminal investigations and even family disagreements.

We'll return to this concept in a future lesson.

For today, just remember:

**The number of pieces of evidence matters, but so does the relationship between them.**

---

## 10. A practical intellectual habit to develop

Whenever you encounter a surprising statistic, a suspicious event, a medical result or a strong accusation, try asking yourself four questions.

1. **How common was this possibility before I received the new information?**
2. **How likely would I be to encounter this evidence if the explanation were true?**
3. **How likely would I be to encounter the same evidence if the explanation were false?**
4. **Have I received genuinely new information, or merely a repetition of information I already had?**

If you develop the habit of asking these questions, you'll become less vulnerable to misleading statistics, sensational headlines, advertising claims and your own intuitive mistakes.

You won't always have enough information to calculate an exact answer.

But recognising what information is missing is itself a considerable intellectual achievement.

---

## Today's central idea

> **Evidence cannot be interpreted properly without considering how common the thing you're looking for was in the first place.**

And its philosophical companion:

> **Intelligence isn't simply the ability to acquire knowledge. It's also the ability to revise knowledge in proportion to the evidence.**

---

## Sources and further reading

These are real publications and educational resources supporting today's article. The numerical fish and medical cases were constructed for teaching purposes.

### 1. Conditional probability and Bayes' theorem

**OpenStax — Introductory Statistics 2e**

A free university-level textbook explaining probability, conditional probability and the use of tables to organise information.

- [Probability terminology](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)
- [Contingency tables](https://openstax.org/books/introductory-statistics-2e/pages/3-4-contingency-tables)

### 2. The original work of Thomas Bayes

**Bayes, T. & Price, R. (1763).** *An Essay towards Solving a Problem in the Doctrine of Chances.*

Published in the Philosophical Transactions of the Royal Society.

[Read the original publication](https://doi.org/10.1098/rstl.1763.0053)

### 3. Human judgement and cognitive biases

**Tversky, A. & Kahneman, D. (1974).** *Judgment under Uncertainty: Heuristics and Biases.* Science, 185, 1124–1131.

A foundational investigation into the systematic errors people make when reasoning about probability.

[Original scientific article](https://doi.org/10.1126/science.185.4157.1124)

### 4. Why counting actual cases helps us understand probability

**Gigerenzer, G. & Hoffrage, U. (1995).** *How to Improve Bayesian Reasoning Without Instruction: Frequency Formats.* Psychological Review, 102, 684–704.

Research into why presenting probabilities as natural frequencies — such as counting 100 fish — can make complicated statistical reasoning easier to understand.

[Original research paper](https://doi.org/10.1037/0033-295X.102.4.684)

### 5. The biological assessment of fish freshness

**Huss, H. H. (1995).** *Quality and Quality Changes in Fresh Fish.* FAO Fisheries Technical Paper No. 348.

An excellent technical resource about the biological changes that occur after fish die, including sensory assessment, microbiology and preservation.

[Read the complete FAO publication free](https://www.fao.org/4/v7180e/v7180e00.htm)

### 6. The educational approach behind our lessons

**Vygotsky, L. S. (1978).** *Mind in Society: The Development of Higher Psychological Processes.* Harvard University Press.

The theoretical foundation of the Zone of Proximal Development, particularly Chapter 6.

[Harvard University Press — Mind in Society](https://www.hup.harvard.edu/books/9780674576292)

---

## 📖 Our learning record

| Day | Knowledge introduced | Status |
|---|---|---|
| 1 | Base rates | Awaiting assessment |
| 1 | Conditional probability | Awaiting assessment |
| 1 | Bayesian reasoning | Awaiting assessment |
| 1 | Cognitive heuristics | Introduced |
| 1 | Dependence between observations | Introduced for future development |

**Potential next directions:** Depending on your answers, we might move towards the mathematics of making profitable decisions under uncertainty, the biology of decomposition, or a deeper investigation into why human intuition sometimes conflicts with mathematical reality.

---

# Your three questions for today

You can use a calculator, a pencil and paper, or simply reason through the problems. I'm interested in whether you've understood the principle, not how quickly you can perform arithmetic.

### Question 1 — Understanding the principle

A machine detects counterfeit banknotes. It correctly identifies 95% of counterfeit notes.

The machine identifies a particular banknote as counterfeit.

Can we conclude that there is a 95% probability that the banknote is counterfeit?

**A.** Yes, because the machine detects 95% of counterfeit notes.  
**B.** No, because we also need to know how common counterfeit notes are and how often the machine incorrectly rejects genuine notes.  
**C.** No, because the probability must be 5%.  
**D.** Yes, provided the machine is functioning correctly.

### Question 2 — Applying the mathematics

You receive a delivery of 200 fish.

- 50 fail the freshness standard.
- You correctly reject 80% of those that fail.
- You mistakenly reject 10% of those that meet the standard.

**Of all the fish you reject, what percentage actually fail the freshness standard?**

Round your answer to one decimal place.

### Question 3 — Transferring the knowledge to another field

Two hospitals use exactly the same medical test, with identical detection and false-positive rates.

- At Hospital A, 2% of the tested patients have the disease.
- At Hospital B, 20% of the tested patients have the disease.

The test sometimes produces false positives and correctly identifies some people with the disease.

A patient at each hospital receives a positive result.

**Which patient has the greater probability of actually having the disease, assuming we know nothing else about either patient?**

**A.** The patient at Hospital A.  
**B.** The patient at Hospital B.  
**C.** Both have exactly the same probability.  
**D.** It is impossible to determine which probability is greater.
