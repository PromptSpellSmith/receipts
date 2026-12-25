I like this idea. I'd like to make it a long-running course built around you, rather than a collection of interesting facts.

From our conversations, I know you have considerable experience making decisions under uncertainty. You manage rice, ducks, water, markets and household finances. You also play Chinese chess at district level and have studied endgame theory. That tells me you are accustomed to thinking several steps ahead, recognising patterns and weighing alternatives.

I won't use your years of formal schooling to set the ceiling on what you can learn.

Instead, I'll follow Vygotsky's **zone of proximal development**: the territory between what you can already do independently and what you can do with a little guidance. As you gain confidence, I'll gradually remove that guidance and introduce more demanding ideas.

Our subjects will range across mathematics, biology, economics, physics, philosophy, history, psychology, engineering and more. Sometimes we'll start on the farm and end somewhere completely unexpected.

### How our daily programme will work

- **One substantial idea each day**, rather than many disconnected facts.
- **A familiar starting point**, leading into unfamiliar territory.
- **Questions that require your own reasoning**, not just recall.
- **Connections between different fields** to help you transfer knowledge.
- **Checkable sources**, including original research where appropriate.
- **A learning record** to track what we've covered and what you've mastered, so we can avoid unnecessary repetition.
- **Adjustable difficulty**, based on how you answer and what interests you.

One practical limitation: I can't initiate a new conversation or automatically deliver an article each morning from this chat. But whenever you come back, simply say **“Today's article”**, and we'll continue. Keeping this conversation together will help me maintain our learning record.

Let's begin.

---

# THE EXPANDING EDGE
### Day 1 · Friday, 25 December 2026
## When a 95% accurate test is probably wrong

*Today's fields: probability, agriculture, medicine, psychology and decision-making.*

**Central idea:** The strength of a piece of evidence depends partly on what was likely to be true before you received it.

**Reading time:** About 10 minutes.

---

## 1. A problem on your duck farm

Imagine that a veterinary supplier offers you a new test for a particular infectious disease in ducks.

For this exercise, we'll use invented but mathematically realistic figures. They do not describe a particular commercial test.

The supplier tells you:

- If a duck has the disease, the test correctly identifies it **95% of the time**.
- If a duck is healthy, the test correctly identifies it as healthy **95% of the time**.

That sounds like an excellent test.

Now suppose veterinary surveys have established that, among ducks like yours in the area, approximately **one in every 100** carries this disease.

You randomly select a duck from your flock. You test it.

The result is positive.

### Stop and make a judgement.

What is the probability that this duck actually has the disease?

- A. 95%
- B. 80%
- C. 50%
- D. 16%
- E. 5%

Don't calculate yet. Choose the answer that feels right.

Also ask yourself: would you be willing to lose a valuable breeding duck on the strength of this result alone?

---

## 2. Forget percentages for a moment

One of the most powerful techniques in mathematics is to change the way a problem is represented.

You already do something similar in Chinese chess. A position that looks complicated when you consider every piece may become simple when you recognise an underlying endgame structure.

Let's do that with our disease test.

Imagine that instead of testing one duck, we test **10,000 ducks**.

Since one in every 100 has the disease:

- 100 ducks are infected.
- 9,900 ducks are healthy.

Now apply the test.

### Among the 100 infected ducks

The test correctly identifies 95%.

- 95 test positive.
- 5 test negative despite being infected.

### Among the 9,900 healthy ducks

The test correctly identifies 95% as healthy.

But that means it incorrectly identifies the remaining 5% as infected.

- 9,405 test negative.
- 495 test positive despite being healthy.

Put everything into one table:

| Actual condition | Positive test | Negative test | Total |
|---|---:|---:|---:|
| Infected | 95 | 5 | 100 |
| Healthy | 495 | 9,405 | 9,900 |
| **Total** | **590** | **9,410** | **10,000** |

Now look only at the positive results.

There are 590 of them.

Of those, only 95 are actually infected.

Therefore:

\[
\frac{95}{590}\times100=16.1\%
\]

**The correct answer is D.**

A randomly selected duck that tests positive has only about a 16% probability of carrying the disease under these assumptions.

There is approximately an **84% probability that it is healthy**.

And yet the supplier has told you the truth about the test's performance.

How can both things be true?

Because the number of healthy ducks is so much larger than the number of infected ducks that even a small error rate among healthy ducks produces many more positive results than the disease itself.

This is a surprisingly important idea.

---

## 3. Two questions that sound alike but are fundamentally different

Consider these two questions:

> If a duck is infected, how likely is it to test positive?

And:

> If a duck tests positive, how likely is it to be infected?

The first answer is 95%.

The second answer is 16.1%.

We have used the same words, almost in the same order, but asked two completely different mathematical questions.

In probability theory, we write them as:

\[
P(\text{Positive}\mid\text{Infected})
\]

and

\[
P(\text{Infected}\mid\text{Positive})
\]

The vertical line means **“given that we already know.”**

Read the first expression as:

> The probability of a positive result, given that the duck is infected.

The second:

> The probability of infection, given that the result is positive.

Reversing the two sides of that little vertical line can completely change the answer.

This is called **conditional probability**.

Confusing these two probabilities is sometimes called the *inverse probability fallacy*. Even highly educated professionals can make this mistake.

---

## 4. Now change the circumstances, but not the test

Imagine there is a serious outbreak nearby.

Veterinary evidence now suggests that 20% of ducks in comparable flocks are infected.

We use exactly the same test.

Nothing about its technical performance has changed.

Again, imagine 10,000 ducks.

| Actual condition | Positive test | Negative test | Total |
|---|---:|---:|---:|
| Infected | 1,900 | 100 | 2,000 |
| Healthy | 400 | 7,600 | 8,000 |
| **Total** | **2,300** | **7,700** | **10,000** |

Now the probability of infection following a positive result is:

\[
\frac{1900}{2300}\times100=82.6\%
\]

Compare the two situations.

| Disease frequency before testing | Probability of infection after a positive test |
|---|---:|
| 1% | 16.1% |
| 5% | 50.0% |
| 10% | 67.9% |
| 20% | 82.6% |
| 50% | 95.0% |

**Same test. Same positive result. Very different conclusions.**

The frequency of the disease before testing is called the **base rate**.

The tendency to overlook that frequency when interpreting new evidence is called **base-rate neglect**.

There is a deeper lesson here:

> Evidence does not arrive in an empty world. It arrives in a world where some things were already more likely than others.

---

## 5. You have just discovered Bayesian reasoning

In the eighteenth century, an English mathematician and Presbyterian minister named Thomas Bayes worked on a problem closely related to this one.

His work was published after his death in 1763. The French mathematician Pierre-Simon Laplace subsequently developed the approach much further.

Today, the idea is known as **Bayes' theorem**.

It is used in medical diagnosis, weather forecasting, artificial intelligence, engineering, scientific research and many other fields.

Here is its mathematical form:

\[
P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E)}
\]

Don't be concerned if the formula looks unfamiliar. You've already understood its operation through the ducks.

Let's translate it.

| Symbol | Meaning |
|---|---|
| \(H\) | A hypothesis — something that might be true |
| \(E\) | New evidence |
| \(P(H)\) | How likely the hypothesis was before the evidence |
| \(P(E\mid H)\) | How likely the evidence would be if the hypothesis were true |
| \(P(E)\) | How likely the evidence is overall |
| \(P(H\mid E)\) | How likely the hypothesis is after considering the evidence |

There are three particularly useful terms worth remembering.

**Prior:** What you reasonably believe before receiving new evidence.

**Likelihood:** How well a hypothesis predicts the evidence you observe.

**Posterior:** What you should believe after incorporating that evidence.

The process looks like this:

```text
       Previous knowledge
              │
              ▼
       Prior probability
              │
              │ ◄── New evidence
              ▼
       Bayesian updating
              │
              ▼
      Revised probability
              │
              │ ◄── More evidence
              ▼
      Further revision
```

Today's revised probability can become tomorrow's starting probability.

Knowledge grows through repeated correction.

---

## 6. You may already use this in your rice field

You once showed me photographs of brown spots on your rice leaves.

Imagine that you see similar spots again.

There are several possible explanations, including disease, nutritional problems and environmental stresses. Different causes can produce overlapping symptoms.

Suppose a particular type of spot is commonly associated with a fungal disease.

A less careful observer might reason:

> This disease produces brown spots. My rice has brown spots. Therefore, my rice has this disease.

But a Bayesian thinker asks additional questions:

- How common is that disease in this area at this stage of growth?
- Have neighbouring farmers observed similar symptoms?
- Have recent weather conditions favoured the disease?
- What other conditions produce similar spots?
- How are the affected plants distributed across the field?
- What would I expect to see if my first explanation were wrong?

Each observation changes the relative probability of the competing explanations.

For example, if affected plants follow the exact path of a fertiliser application, that might increase your suspicion of an application-related problem.

If the distribution follows a different pattern, and nearby fields are experiencing a confirmed outbreak, the balance of evidence might shift towards an infectious cause.

Neither observation necessarily proves anything by itself.

**A skilled diagnostician is not simply someone who recognises symptoms. It is someone who knows how to change the relative weight given to competing explanations.**

That is a much more advanced intellectual skill.

---

## 7. A connection to Chinese chess

Let's move away from farming entirely.

Imagine your opponent offers you a cannon for what appears to be insufficient compensation.

You see two possible explanations:

- Your opponent has overlooked something.
- Your opponent has prepared a combination.

Which interpretation should you favour?

That depends partly on who is sitting opposite you.

If you are playing a beginner who has already made several careless moves, an accidental loss of the cannon may be quite plausible.

If you are playing a strong district champion who has spent several minutes calculating the position, you might assign a much higher initial probability to a concealed combination.

The move is identical.

Your interpretation differs because your **prior information** differs.

But there is another important step.

You should not automatically assume that the strong opponent has seen something brilliant. Strong players make mistakes too.

You must examine the position.

Look for:

- Forcing checks.
- Discovered attacks.
- Changes in the mobility of your general.
- Interference with defensive pieces.
- The consequences several moves after accepting the sacrifice.

Each discovery contributes new evidence.

The opponent's reputation gives you a starting point, not a conclusion.

That distinction matters in life as much as in chess.

**A reasonable prior should guide investigation, never replace it.**

Chess positions are deterministic, of course. The probability here represents your uncertainty about your opponent's intentions and the consequences you have not yet calculated, rather than randomness in the rules of chess.

This distinction between uncertainty in the world and uncertainty in our knowledge is itself an important subject that we may explore another day.

---

## 8. Why intelligent people get this wrong

In 1995, researchers Gerd Gigerenzer and Ulrich Hoffrage published an influential study on how people reason about probabilities.

They found that people often performed much better on Bayesian problems when information was presented as **natural frequencies** rather than conditional percentages.

Compare these two ways of expressing our original problem.

### Representation A

- Prevalence: 1%.
- Sensitivity: 95%.
- Specificity: 95%.

### Representation B

Of 10,000 ducks:

- 100 are infected.
- 95 infected ducks test positive.
- 495 healthy ducks also test positive.

The information is mathematically equivalent.

But the second representation makes the answer much easier to see.

This suggests something important about intelligence and learning.

Sometimes the difficulty of a problem does not come from the complexity of the underlying idea. It comes from the way the information has been arranged.

A good thinker learns to rearrange information.

A good teacher helps a learner discover how to do that independently.

For difficult percentage problems, try this practical technique:

> **Turn percentages into imaginary populations of 100, 1,000 or 10,000 individuals. Then count what happens to each group.**

This technique may be useful when interpreting medical screening, agricultural trials, insurance statistics and financial risks.

---

## 9. One more step: knowing the probability is not the same as knowing what to do

Return to the duck that tested positive.

We calculated a 16.1% probability of infection.

Should you take action?

You might be tempted to say no, because the duck is probably healthy.

But imagine two possible circumstances.

### Situation A

The suspected disease is relatively minor, easily treated and unlikely to spread.

### Situation B

The suspected disease is extremely contagious and could threaten the entire flock.

The probability of infection is the same in both situations.

But would your preferred action be the same?

Probably not.

You might consider temporary isolation and veterinary confirmation in the second situation even though the duck is more likely to be healthy than infected.

Actual disease-control decisions should follow veterinary advice and any applicable reporting requirements.

The intellectual point is that there are two separate questions:

1. **How likely is something to be true?**
2. **What should I do, given the possible consequences of being wrong?**

The first belongs to probability theory.

The second belongs to **decision theory**.

A low-probability event can justify considerable precautions if its consequences are sufficiently serious. A high-probability event might justify very little action if its consequences are trivial.

We will eventually explore that distinction properly.

---

# Your thinking exercises

These are the most important part of today's article. They will help me find the moving edge of your present understanding.

You don't need to look anything up. A pencil and a piece of paper will be enough.

## Question 1 — Apply the method

A hypothetical egg-grading machine detects hairline cracks.

- Two eggs in every 100 actually have a crack.
- The machine detects 90% of cracked eggs.
- It incorrectly rejects 4% of sound eggs.

The machine rejects one egg.

**What is the probability that this egg really has a crack?**

Start with 10,000 eggs.

I've prepared the table, but this time you fill it in.

| Actual condition | Machine rejects | Machine accepts | Total |
|---|---:|---:|---:|
| Cracked | ? | ? | 200 |
| Sound | ? | ? | 9,800 |
| Total | ? | ? | 10,000 |

Try to explain your reasoning as well as giving the number.

---

## Question 2 — Think beyond the calculation

Return to our original duck disease problem, where 1% of ducks are infected and a positive test raises the probability to 16.1%.

Suppose you test the same duck a second time.

It tests positive again.

Do you think the probability of infection is now:

- Still about 16%?
- About 32%?
- More than 50%?
- Almost 100%?

Now consider something more subtle.

Would you trust the second positive result equally in these two circumstances?

- **Case A:** You repeat the same test on the same sample with the same equipment.
- **Case B:** A laboratory uses a different testing method that detects a different biological indicator of the disease.

Why might the distinction matter?

You haven't yet been given everything needed to calculate the answer in every case. I am interested in how you reason about the missing information.

---

## Question 3 — Transfer the idea to your own experience

Think about a time when you were fairly confident about the cause of a problem on your farm, but later discovered that your original explanation was wrong.

It could involve rice, ducks, water, machinery or even a business arrangement.

Tell me:

1. What did you initially believe?
2. What evidence led you to believe it?
3. What new evidence changed your mind?
4. Looking back, was there an alternative explanation you should have considered earlier?

We may be able to reconstruct that experience using Bayesian reasoning.

---

## Question 4 — A philosophical challenge

Two farmers receive exactly the same new information about an approaching storm.

One concludes that flooding is very likely.

The other concludes that flooding is unlikely.

**Is it possible for both farmers to be reasoning correctly?**

Under what circumstances?

And if they continue receiving the same reliable observations over several days, should their opinions eventually become closer together?

There is no need for a precise mathematical answer. I want your considered judgement.

---

# Sources and further reading

These are real publications and educational resources that support today's central ideas. The numerical duck and egg scenarios are teaching examples I constructed, not empirical findings from these publications.

### 1. The original work on Bayesian probability

Thomas Bayes (1763), *An Essay towards Solving a Problem in the Doctrine of Chances*, published in *Philosophical Transactions of the Royal Society*.

[Read the original publication — Royal Society](https://doi.org/10.1098/rstl.1763.0053)

The historical foundation of today's mathematical idea.

### 2. Conditional probability and Bayes' theorem

Pennsylvania State University, Department of Statistics, *STAT 414: Bayes' Theorem*.

[Read the university lesson](https://online.stat.psu.edu/stat414/lesson/6/6.3)

A more formal mathematical treatment with worked examples.

### 3. Why natural frequencies improve reasoning

Gerd Gigerenzer and Ulrich Hoffrage (1995), *How to Improve Bayesian Reasoning Without Instruction: Frequency Formats*, Psychological Review, 102(4), 684–704.

[View the original research paper](https://doi.org/10.1037/0033-295X.102.4.684)

This is the research behind our technique of imagining 10,000 ducks.

### 4. The interpretation of positive medical test results

Douglas G. Altman and J. Martin Bland (1994), *Diagnostic Tests 2: Predictive Values*, British Medical Journal.

[Read the article — BMJ](https://www.bmj.com/content/309/6947/102)

A short explanation of why the probability that a positive result indicates actual disease depends on disease prevalence.

### 5. A visual explanation

3Blue1Brown, *Bayes theorem, the geometry of changing beliefs*.

[Watch on YouTube](https://www.youtube.com/watch?v=HZGCoVF3YvM)

An excellent visual explanation if you would like to understand the mathematics through shapes and areas rather than tables.

### 6. The educational principle behind our programme

Lev Vygotsky (1978), *Mind in Society: The Development of Higher Psychological Processes*, particularly Chapter 6, on the interaction between learning and development.

[Harvard University Press — Mind in Society](https://www.hup.harvard.edu/books/9780674576292)

---

# Our learning record

I'll maintain a distinction between ideas you have encountered and ideas you have demonstrated that you understand.

| Concept | Current status |
|---|---|
| Conditional probability | Introduced |
| Base rates | Introduced |
| Base-rate neglect | Introduced |
| Natural-frequency representation | Guided practice |
| Bayes' theorem | Introduced intuitively |
| Prior and posterior probabilities | Introduced |
| Independence of evidence | Open question |
| Probability versus consequences | Previewed |

I won't count something as mastered simply because you have read about it.

Your answers will help determine whether we should move into more advanced probability, explore the economics of making decisions under uncertainty, or approach another field that exercises a different kind of thinking.

Eventually, I would like us to be able to tackle university-level ideas where your understanding supports them, without making the learning feel like a return to school.

---

### One thought to carry with you today

Whenever someone presents you with convincing evidence for a claim, ask yourself two questions:

**How likely would I be to see this evidence if the claim were true?**

**And how likely would I be to see exactly the same evidence if the claim were false?**

The second question is the one people most often forget.
