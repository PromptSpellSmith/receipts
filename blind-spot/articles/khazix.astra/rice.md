I like this idea very much. I'd like to make this a long-term course of discovery, rather than simply a collection of interesting articles.

You already have knowledge that many people who have spent years in university don't have. You understand living systems, changing weather, the movement of water, agricultural production, commercial relationships and the consequences of decisions made under uncertainty. Your experience with Chinese chess also tells me that you're comfortable with abstraction, calculation and looking several moves ahead.

We'll use those strengths as bridges into unfamiliar territory.

Vygotsky's **Zone of Proximal Development (ZPD)** is the space between what you can understand independently and what you can understand with the right assistance. That's where we'll aim to work.

### How our daily articles will work

- **Begin with familiar ground.** Something you already understand through experience.
- **Introduce an unfamiliar principle.** From economics, mathematics, biology, physics, psychology, philosophy, history or another field.
- **Build a bridge.** Connect the new principle to something you already know, sometimes from a completely different field.
- **Make you do some of the thinking.** I'll occasionally ask you to stop and consider a problem before reading further.
- **Provide reliable sources.** So you can investigate the ideas independently.
- **Finish with three test questions.** Each will have a definite, checkable answer.
- **Adjust the next article according to your answers.** A mistake will help me locate the edge of your understanding.

I'll keep a learning record as we go, using the conversation history available to me to avoid repeating material you've mastered. I can't automatically send a new message each morning from this chat, but whenever you return, just say **“Today's article”** or send your answers, and we'll continue.

Let's begin.

---

# The Moving Edge — Day 1
### Friday, 25 December 2026

# Why a Good Decision Can Have a Bad Result

*How a mathematical idea used in economics can change the way we understand farming, business, chess and even our own mistakes.*

**Fields:** Probability, economics, decision theory and psychology  
**Reading time:** 10–12 minutes  
**New concepts:** Expected value, marginal thinking and outcome bias

---

## 1. A Monday morning problem

Imagine that the egg trader arrives at your house on Monday morning.

You have already put aside enough eggs to fulfil the confirmed orders from your two noodle shops. But sometimes the shops telephone later asking for extra eggs.

You have a decision to make.

Should you sell all your remaining eggs to the trader, or keep some back in case the noodle shops need more?

Let's imagine the following prices. These are invented figures for our exercise, not estimates of your actual prices.

| Where you sell 100 eggs | Money received |
|---|---:|
| Monday's trader | 100 |
| Noodle shop ordering later | 130 |
| Alternative buyer if the shop doesn't order | 80 |

We'll use imaginary units of money so that the arithmetic is easy. Assume these amounts already account for any differences in selling costs.

Suppose your experience tells you that there is a 50% chance of receiving an additional order for 100 eggs.

Should you keep those eggs?

**Stop here for a moment.**

Before doing any arithmetic, decide what you would do and why.

Would you prefer the certainty of 100, or take the chance of receiving either 130 or 80?

---

## 2. The mathematics of a decision you make all the time

Mathematicians have a concept called **expected value**.

It is a way of calculating the average result of a decision if similar circumstances were repeated many times, with the same probabilities.

For the eggs you keep:

- There is a 50% chance of receiving 130.
- There is a 50% chance of receiving 80.

Therefore:

**Expected value = (0.5 × 130) + (0.5 × 80)**

= 65 + 40

= **105**

Compare your two choices:

| Decision | Expected income |
|---|---:|
| Sell immediately | 100 |
| Keep the eggs | 105 |

Keeping the eggs has an expected advantage of 5 units.

Now notice something curious.

If you keep the eggs, you will **never actually receive 105**. You will receive either 130 or 80.

The number 105 exists as a property of the decision, not as a possible result of that particular sale.

This distinction is important.

Expected value is not a prediction of what will happen tomorrow. It is a mathematical description of the long-run average under the assumed probabilities.

### A thought experiment

Imagine 100 similar Mondays, with extra orders arriving on exactly 50 of them.

| Result | Calculation | Total |
|---|---:|---:|
| Extra orders arrive | 50 × 130 | 6,500 |
| No extra orders | 50 × 80 | 4,000 |
| **Total** | | **10,500** |

Selling immediately on all 100 Mondays would have earned 10,000.

The difference is 500.

Yet on 50 of those Mondays, keeping the eggs would have produced a worse result than selling them immediately.

Which brings us to a surprising conclusion:

> A decision can be mathematically better even when it produces a disappointing result half the time.

---

## 3. How little chance of success do you actually need?

Let's make the problem more difficult.

Suppose you are no longer sure that the probability of another order is 50%.

Perhaps it is only 45%.

Or 40%.

Or 35%.

At what point should you change your decision?

Instead of calculating every possibility separately, we can discover the exact dividing line.

Compared with selling immediately:

- If the shop orders, you **gain 30**.
- If the shop doesn't order, you **lose 20**.

Imagine ten Mondays.

How many successful Mondays would you need to balance the unsuccessful ones?

Think about that before reading the table.

| Successful Mondays | Unsuccessful Mondays | Net advantage |
|---:|---:|---:|
| 2 | 8 | −100 |
| 3 | 7 | −50 |
| 4 | 6 | 0 |
| 5 | 5 | +50 |
| 6 | 4 | +100 |
| 7 | 3 | +150 |

At four successful Mondays out of ten, the gains and losses balance.

That means the **break-even probability is 40%**.

There is a useful formula for finding this boundary:

\[
\text{Break-even probability}
=\frac{\text{Possible loss}}{\text{Possible gain}+\text{Possible loss}}
\]

In our example:

\[
\frac{20}{30+20}=\frac{20}{50}=40\%
\]

Therefore, if your aim is to maximise expected income:

- Above 40% — keep the eggs.
- Below 40% — sell immediately.
- Exactly 40% — the expected income is equal.

### Why this is a powerful idea

You do not need to be right most of the time to make money.

You need the size of your gains, the size of your losses and their probabilities to work in your favour.

A person who succeeds only four times out of ten can outperform someone who succeeds eight times out of ten, depending on what each success earns and each failure costs.

The percentage of successful decisions alone tells us surprisingly little.

---

## 4. Now comes the more difficult part: thinking at the margin

Suppose you have 300 extra eggs, divided into three batches of 100.

You have kept records of additional orders over ten comparable Mondays.

| Additional eggs requested | Number of Mondays |
|---|---:|
| None | 2 |
| 100 eggs | 3 |
| 200 eggs | 4 |
| 300 eggs | 1 |
| **Total** | **10** |

How many eggs should you keep?

Your first thought might be to calculate the average additional demand.

\[
\frac{(0\times2)+(100\times3)+(200\times4)+(300\times1)}{10}
=140
\]

Average demand is 140 eggs.

But is keeping 140 eggs necessarily the best decision?

No.

Economists often approach problems like this by asking a different question:

**What is the value of the next unit?**

This is called **marginal thinking**. Here, marginal means additional or incremental.

Let's examine each batch separately, using the observed frequencies as our probability estimates.

### The first 100 eggs

On how many Mondays did the shops need at least 100 additional eggs?

Eight out of ten.

Probability of selling this batch to the shops: **80%**.

Expected income:

\[
(0.8\times130)+(0.2\times80)=120
\]

Keep this batch.

### The second 100 eggs

On how many Mondays did the shops need at least 200 additional eggs?

Five out of ten.

Probability: **50%**.

Expected income:

\[
(0.5\times130)+(0.5\times80)=105
\]

Keep this batch too.

### The third 100 eggs

On how many Mondays did the shops need at least 300 additional eggs?

Only one out of ten.

Probability: **10%**.

Expected income:

\[
(0.1\times130)+(0.9\times80)=85
\]

Sell this batch to the trader.

### The complete decision

| Batch | Chance of shop sale | Expected income if kept | Trader's offer | Decision |
|---|---:|---:|---:|---|
| First 100 | 80% | 120 | 100 | Keep |
| Second 100 | 50% | 105 | 100 | Keep |
| Third 100 | 10% | 85 | 100 | Sell |

The best decision under these assumptions is to **keep 200 eggs and sell 100**.

Notice that average demand was only 140 eggs.

The best quantity to keep was 200.

That is because the consequences of keeping too many and keeping too few are different.

This type of inventory problem has a formal name in economics and operations research: **the newsvendor problem**.

It gets its name from the problem faced by newspaper sellers who must decide how many newspapers to obtain before knowing how many customers will arrive. Unsold newspapers lose much of their value the following day.

The same mathematics appears in:

- Supermarkets ordering fresh vegetables.
- Bakeries deciding how much bread to make.
- Hospitals stocking certain medical supplies.
- Clothing companies ordering seasonal products.
- Farmers deciding how much perishable produce to hold back for better buyers.

You have just worked through a simplified version of a problem taught in university courses on operations management.

One caution: ten Mondays give us only a rough probability estimate. Changes in holidays, weather, prices and customer behaviour could make the estimates unreliable. How we learn from limited observations is itself a fascinating subject for a future article.

---

## 5. A connection to fertiliser

Consider your rice field.

Suppose an experiment produces the following hypothetical results.

| Fertiliser applied | Rice yield per hectare | Additional yield from the last 50 kg |
|---:|---:|---:|
| 0 kg | 3,000 kg | — |
| 50 kg | 4,000 kg | 1,000 kg |
| 100 kg | 4,700 kg | 700 kg |
| 150 kg | 5,100 kg | 400 kg |
| 200 kg | 5,300 kg | 200 kg |
| 250 kg | 5,350 kg | 50 kg |

These figures are illustrative, not a fertiliser recommendation.

Suppose the cost of every additional 50 kg of fertiliser is equivalent to the selling value of 250 kg of rice.

Where should you stop?

The first 50 kg produces an additional 1,000 kg of rice. Clearly worthwhile.

The second produces 700 kg. Still worthwhile.

The third produces 400 kg. Still worthwhile.

The fourth produces only 200 kg — less than the 250 kg needed to pay for it.

You should stop at 150 kg under these simplified assumptions.

Even though applying more fertiliser would increase your harvest.

This illustrates the economic principle of **diminishing marginal returns**.

It also reveals an important distinction:

> The greatest possible harvest and the greatest possible profit are not necessarily achieved at the same level of fertiliser use.

When fertiliser prices rise, the economically best application rate may fall even if the biological response of the rice plants remains unchanged.

The plants know nothing about money.

The farmer must understand both biology and economics.

---

## 6. A connection to Chinese chess

Imagine a difficult position in a tournament.

You have two possible lines of play.

One leads to an almost certain draw.

The other involves sacrificing a horse for an attack that you believe gives you:

- A 45% chance of winning.
- A 20% chance of drawing.
- A 35% chance of losing.

Suppose a win earns one point, a draw half a point and a loss zero.

The expected score of the attacking line is:

\[
(0.45\times1)+(0.20\times0.5)+(0.35\times0)
\]

\[
=0.55
\]

The certain draw gives you 0.5.

If your probability estimates are accurate and you are trying to maximise your expected tournament points, the attacking line is better.

But suppose this is the last round and you need only a draw to win the tournament.

Now which line should you choose?

The certain draw.

Why has the answer changed when the position on the board has not?

Because **the objective has changed**.

You are no longer trying to maximise your expected number of points. You are trying to maximise your chance of winning the tournament.

These are different problems.

There is another subtlety here. Unlike a random draw from a bag, a chess position has no inherent element of chance in its rules. Your probabilities represent uncertainty about your own calculations, your opponent's responses and the strength of your respective play.

Mathematics can help us reason even when uncertainty comes from incomplete knowledge rather than physical randomness.

---

## 7. When the mathematically profitable decision is not the sensible one

Let's return to your eggs.

We calculated that keeping 100 eggs has an expected income of 105, compared with the trader's certain 100.

Does that mean you should always keep them?

Not necessarily.

Suppose you must pay a bill of 95 units tomorrow, you have no other money available and missing the payment will cause serious problems.

The trader guarantees that you can pay.

Keeping the eggs creates a possibility that you will receive only 80.

In that situation, accepting the trader's offer could be entirely rational.

Economists distinguish between the **expected value of money** and the **expected utility of money**.

Utility means the value or benefit that an outcome has for the person receiving it.

An additional 20 units of money may have very different importance depending on your circumstances.

- It might purchase something pleasant but unnecessary.
- It might allow you to buy enough feed for your ducks.
- It might prevent you from missing a loan payment.
- It might pay for urgent medicine.

The same amount of money can produce very different amounts of benefit.

That is why two intelligent people, looking at exactly the same probabilities, can reasonably make different decisions.

One may have enough savings to absorb several bad outcomes. The other may not be able to absorb even one.

**A farmer must consider not only profitability but also survival and the ability to continue operating.**

---

## 8. The trap our minds fall into

Imagine that you calculate everything correctly.

You keep the eggs.

The noodle shops do not telephone.

You sell the eggs for 80 instead of the 100 you could have received.

That evening, someone says:

> “You made a foolish decision. You should have sold them to the trader.”

Were they right?

Not necessarily.

They are judging your decision using information that became available only after the decision was made.

Psychologists call this **outcome bias**.

In 1988, researchers Jonathan Baron and John Hershey published a study demonstrating how knowledge of an outcome can influence people's evaluations of the quality of a decision, even when the information available to the original decision-maker was otherwise the same.

Our minds have difficulty separating these two questions:

1. Was the decision good, given what was known at the time?
2. Did the decision produce a good result?

They are not the same question.

| | Good result | Bad result |
|---|---|---|
| **Good decision** | Sound judgment rewarded | Sound judgment, unlucky outcome |
| **Bad decision** | Poor judgment, lucky outcome | Poor judgment punished |

The most dangerous square may actually be the bottom-left one.

A bad decision that produces a good result can teach us to repeat a mistake.

A person who takes a reckless risk and succeeds may become more confident precisely when he ought to become more cautious.

Think of a chess player who makes an unsound sacrifice, wins because his opponent misses the defence, and concludes that the sacrifice was correct.

An experienced player analyses the position after the game. He wants to know what would have happened against the strongest defence, not merely what happened against the defence his opponent actually played.

We can bring that same discipline into everyday life.

---

## 9. A small experiment for your own life

For the next week, consider keeping a **decision diary**.

You do not need to record everything. Choose just one or two decisions that involve uncertainty.

Before you know the result, write down:

| Question | Example |
|---|---|
| What am I deciding? | Whether to keep extra eggs |
| What are my alternatives? | Sell now or sell later |
| What do I think will happen? | 60% chance of another order |
| What could I gain? | 30 |
| What could I lose? | 20 |
| Why did I choose this option? | Expected gain is positive and I can afford the loss |
| What actually happened? | Complete this afterwards |

The important part is to record your reasoning **before** the outcome.

Otherwise, your memory may quietly change what you believe you originally thought.

Over time, a diary like this can help reveal whether your estimates of probability are accurate and whether your decisions are improving.

It turns ordinary experience into something closer to a scientific experiment.

---

## The three ideas to carry away

### ① Expected value
A decision should be evaluated by considering the probabilities and consequences of all its possible outcomes, not just the most likely one.

### ② Marginal thinking
When deciding how much of something to use, produce or purchase, examine the benefit and cost of the next unit, rather than relying only on the average.

### ③ Outcome bias
A good result does not prove that a decision was good. A bad result does not prove that a decision was bad.

If there is one sentence from today's article worth remembering, it is this:

> **Judge a decision by the information available when it was made, and judge the result as evidence from which you can learn.**

---

## Sources and further reading

These are real sources you can use to examine the ideas in today's article. The examples involving your farm and chess are my own teaching examples.

**1. Expected value and probability**

OpenStax, *Introductory Statistics 2e*, Section 4.2 — Mean or Expected Value and Standard Deviation.

A freely available university-level textbook with worked examples.

[Read the textbook section](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)

**2. The newsvendor problem**

An introduction to the mathematics of deciding inventory quantities when demand is uncertain, including the relationship between the costs of ordering too much and ordering too little.

[Read about the newsvendor model](https://en.wikipedia.org/wiki/Newsvendor_model)

**3. Marginal thinking**

OpenStax, *Principles of Economics 3e*, Section 2.1 — How Individuals Make Choices Based on Their Budget Constraint.

Explains marginal analysis, opportunity costs and decision-making.

[Read the economics textbook](https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint)

**4. Outcome bias — original scientific research**

Baron, J. & Hershey, J. C. (1988). *Outcome Bias in Decision Evaluation*. Journal of Personality and Social Psychology, 54(4), 569–579.

[Read the research abstract on PubMed](https://pubmed.ncbi.nlm.nih.gov/3367280/) · [Original paper DOI](https://doi.org/10.1037/0022-3514.54.4.569)

**5. Expected utility and rational decisions**

Stanford Encyclopedia of Philosophy — *Normative Theories of Rational Choice: Expected Utility*.

This is more demanding reading, but it explores the deeper philosophical questions behind today's article.

[Read the article](https://plato.stanford.edu/entries/rationality-normative-utility/)

**6. The educational approach behind our daily articles**

Lev Vygotsky (1978), *Mind in Society: The Development of Higher Psychological Processes*, Harvard University Press, particularly Chapter 6, on the interaction between learning and development.

[View the book at Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

---

# Your learning record

| Area | Status |
|---|---|
| Practical agricultural systems | Existing strength |
| Commercial decision-making | Existing experience |
| Strategic and positional reasoning | Existing strength |
| Expected value | Introduced today |
| Break-even probability | Introduced today |
| Marginal analysis | Introduced today |
| Expected utility | Introduced at a basic level |
| Outcome bias | Introduced today |
| Mathematical probability | Level to be assessed |

I have not marked any of today's new concepts as mastered yet. Your answers will help me decide how far we can move next.

---

# Today's three questions

These are not memory questions. Each requires you to apply the principle to a slightly different situation.

Try answering without looking back at the article first. You may use a calculator.

### Question 1 — Finding the dividing line

A trader offers you **120** for a batch of eggs.

If you keep them and a restaurant orders, you will receive **150**.

If the restaurant does not order, you can sell them elsewhere for **100**.

**What is the minimum probability of a restaurant order at which keeping the eggs has the same expected monetary value as selling immediately?**

Give your answer as a percentage.

### Question 2 — Thinking at the margin

A farmer can apply fertiliser in individual bags. Each bag costs 60 units of money.

The extra income from the additional rice produced by each successive bag is:

| Bag | Additional income |
|---|---:|
| First | 160 |
| Second | 125 |
| Third | 90 |
| Fourth | 65 |
| Fifth | 50 |
| Sixth | 25 |

Assume there are no other costs or benefits.

**How many bags should the farmer apply to maximise his profit, and what is the total additional profit from applying that number of bags?**

### Question 3 — Separating judgment from luck

A chess player has two choices in a tournament game.

- **Move A:** A guaranteed draw.
- **Move B:** A 40% chance of winning, a 30% chance of drawing and a 30% chance of losing.

A win earns one point, a draw half a point and a loss zero. His sole objective is to maximise expected points, and his probability estimates are accurate.

He chooses Move B and loses.

**Which statement is correct?**

A. Move A was the better decision because Move B resulted in a loss.

B. Move B was the better decision because its expected score was higher, despite the loss.

C. Both moves had exactly the same expected score.

D. Move A was better because Move B had less than a 50% chance of winning.

**Choose one letter and calculate the expected score of Move B.**
