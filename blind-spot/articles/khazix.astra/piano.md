I like the idea of treating this as a continuing education without a fixed curriculum — one in which the subject matter is determined partly by your curiosity and partly by what I think you're ready to understand next.

You have an unusually interesting starting point. You've spent nearly four decades developing an exceptionally fine ear, working with complex mechanical systems, making diagnostic decisions, observing people in their homes and running a small business. You also have some legal training, an interest in literature and considerable practical knowledge.

There are whole territories of knowledge adjacent to those abilities that you may never have explored formally.

I'll use Vygotsky's **zone of proximal development** as our guiding principle: the territory between what you can already do independently and what you can do with a little intellectual scaffolding.

### How we'll work

- **One substantial article a day**, normally taking around 8–12 minutes to read.
- **A familiar point of departure**, leading into genuinely unfamiliar territory.
- **Connections between disciplines** — physics, mathematics, psychology, philosophy, biology, history, economics, linguistics and more.
- **Cases and thought experiments** that invite you to discover a principle before I explain it.
- **Real, checkable sources**, preferably including primary research and university material.
- **Three precise comprehension questions** at the end, which I'll use to calibrate subsequent articles.
- **A running intellectual map** of what we've covered, what you've demonstrated you understand, and what remains within reach.

I won't assume that because you haven't formally studied something, you're incapable of understanding its more sophisticated aspects. Nor will I mistake familiarity with a subject for mastery.

One practical limitation: I can't independently initiate a message each morning from this conversation. But whenever you return and say **“Today's article”**, I'll continue the series, using our available conversation history to avoid repetition and adjust the difficulty.

Let's begin.

---

# The Moving Edge — № 1
### Friday, 25 December 2026

# Why a second piece of evidence can make you less certain

*On piano diagnosis, Inspector Maigret, medical testing and the mathematics of rational belief.*

**Fields:** Probability theory · Epistemology · Diagnostic reasoning  
**Reading time:** 9 minutes  
**Central concept:** Bayesian inference and the dependence of evidence

---

## 1. A piano that refuses to stay in tune

Imagine that a client telephones you.

You tuned her upright three weeks ago, and several notes have already gone noticeably flat.

You arrive with several possible explanations in mind:

- Insufficient tuning-pin torque.
- A significant change in humidity.
- Strings that were not sufficiently settled.
- Movement somewhere in the structure.
- Imperfect stability following your previous tuning.

You examine the instrument. One of the tuning pins feels unusually loose.

Your suspicion that the pinblock is deteriorating increases.

You examine another pin nearby. It also feels loose.

Your suspicion increases further.

So far, entirely reasonable.

But now consider a deceptively difficult question:

**How much additional information did the second loose pin actually give you?**

Was it as informative as the first? Half as informative? Almost entirely redundant?

Could it even, under certain circumstances, make your original diagnosis *less* likely?

You probably already make intuitive judgements about this sort of thing professionally. Today we're going to give that intuition a mathematical structure.

The mathematics is remarkably simple. The consequences are not.

---

## 2. The direction in which probability travels

Consider the following two statements:

> Most pianos with a seriously deteriorated pinblock exhibit poor tuning stability.

And:

> Most pianos exhibiting poor tuning stability have a seriously deteriorated pinblock.

They sound closely related.

But the first could be true while the second is spectacularly false.

The difference is between:

- The probability of observing a symptom **given a particular cause**.
- The probability of a particular cause **given an observed symptom**.

In mathematical notation:

\[
P(S\mid C)
\]

versus

\[
P(C\mid S)
\]

The vertical stroke means *given that*.

So the first expression reads:

> The probability of the symptom, given the cause.

The second reads:

> The probability of the cause, given the symptom.

These quantities are not generally equal.

This is the central difficulty of almost every diagnostic profession, from medicine to mechanical engineering.

We often know something about how causes produce consequences. But what we actually need to do in practice is travel in the opposite direction: infer causes from consequences.

That reverse journey is called **inverse inference**.

And it requires information that is very easy to overlook.

---

## 3. The missing information

Let's construct an imaginary population of 1,000 pianos that have developed tuning instability.

The following figures are invented for the thought experiment, not empirical claims about pianos.

Suppose:

- 10% have a seriously deteriorated pinblock.
- You have a diagnostic test that detects 80% of those deteriorated pinblocks.
- Unfortunately, the same test also produces a positive result in 10% of instruments whose pinblocks are sound.

A piano tests positive.

**Before reading further, estimate the probability that its pinblock really is deteriorated.**

Is it approximately 80%? 70%? 50%? Something else?

Commit yourself mentally to a number.

Now let's examine all 1,000 instruments.

| | Deteriorated pinblock | Sound pinblock | Total |
|---|---:|---:|---:|
| Positive test | 80 | 90 | 170 |
| Negative test | 20 | 810 | 830 |
| **Total** | **100** | **900** | **1,000** |

Of the 100 defective instruments, the test correctly identifies 80.

But of the 900 sound instruments, it incorrectly identifies 90.

Consequently, among all 170 instruments that test positive, only 80 actually have the defect.

\[
\frac{80}{170}=47.1\%
\]

**Despite the test detecting 80% of defective instruments, a positive result gives you less than a fifty-fifty chance that the defect is present.**

There is no contradiction.

The complication is that there were nine times as many sound instruments available to generate false positives.

The original prevalence of the condition — in this case 10% — is called the **base rate**, or, in this context, the prior probability.

Ignoring it is known as *base-rate neglect*.

It is one of the most extensively studied errors in human probabilistic reasoning.

### A connection with Luc's profession

Medical screening has precisely this problem.

Even an excellent diagnostic test can generate more false positives than true positives when used to screen a population in which the disease is rare.

The same test, used in a specialist clinic where patients have already been selected because of suspicious symptoms, may be extremely informative.

The instrument hasn't changed.

The population has.

This is one reason why the indiscriminate use of medical screening tests can lead to unnecessary anxiety, investigations and treatment.

---

## 4. The extraordinary idea of Thomas Bayes

Thomas Bayes was an eighteenth-century English Presbyterian minister and mathematician.

His most famous mathematical work was published posthumously in 1763, communicated to the Royal Society by his friend Richard Price.

At its heart is a method for revising the probability of a hypothesis in the light of new evidence.

The modern expression of Bayes' theorem is:

\[
P(H\mid E)=
\frac{P(E\mid H)\times P(H)}{P(E)}
\]

Where:

- **H** is your hypothesis.
- **E** is the evidence.
- **P(H)** is your initial probability — the *prior*.
- **P(H|E)** is your revised probability — the *posterior*.

There is no particular need to memorise that equation today.

Instead, I want to introduce you to a version of Bayesian reasoning that is particularly useful for practical diagnosis.

It involves something called a **likelihood ratio**.

---

## 5. How much is a clue worth?

Imagine Maigret investigating a murder.

A witness reports seeing the suspect near the victim's apartment shortly before the murder.

How incriminating is this?

It depends.

If the suspect lives in another town, has no acquaintances in the neighbourhood and has never previously visited the street, his presence might be remarkable.

If he delivers bread to that building every morning, it might be almost meaningless.

It isn't sufficient to establish that a clue is compatible with guilt.

You must establish how much more compatible it is with guilt than with innocence.

That comparison is the likelihood ratio.

\[
LR=\frac{P(E\mid H)}{P(E\mid \neg H)}
\]

The little symbol \(\neg\) means *not*.

In ordinary language:

> How many times more likely would I be to observe this evidence if my hypothesis were true than if it were false?

In our piano example:

- Probability of a positive test if the pinblock is defective: 80%.
- Probability of a positive test if the pinblock is sound: 10%.

Therefore:

\[
LR=\frac{0.80}{0.10}=8
\]

The positive result is eight times as likely to appear in a defective instrument as in a sound one.

That makes it substantial evidence.

But it doesn't establish an 80% probability of the diagnosis.

To understand precisely what it does establish, we need to distinguish probability from odds.

### Probability versus odds

If something has a probability of 10%, its odds in favour are:

\[
10:90=1:9
\]

One favourable possibility for every nine unfavourable ones.

Bayesian updating in odds form is beautifully straightforward:

\[
\boxed{\text{New odds}=\text{Old odds}\times\text{Likelihood ratio}}
\]

Our original odds were 1:9.

Our evidence has a likelihood ratio of 8.

The revised odds are therefore:

\[
8:9
\]

Which, converted back into a probability, gives:

\[
\frac{8}{8+9}=47.1\%
\]

Exactly the result we obtained from the table.

Notice what has happened intellectually.

We have separated two different questions:

1. How plausible was the hypothesis before we examined the instrument?
2. How much does this particular observation favour the hypothesis?

They are different kinds of information. Neither can replace the other.

---

## 6. The trap of accumulating evidence

Now we arrive at the more interesting part.

Suppose you perform a second diagnostic test.

It also has a likelihood ratio of 8.

It also produces a positive result.

Can you simply multiply by eight again?

If you could, the odds would become:

\[
1:9\rightarrow8:9\rightarrow64:9
\]

Giving a probability of:

\[
\frac{64}{73}=87.7\%
\]

Two positive results have transformed a rather uncertain diagnosis into a highly probable one.

But there is a catch.

**That calculation is justified only if the two observations have the appropriate conditional independence.**

What does that mean?

Imagine two situations.

### Situation A: Two genuinely different investigations

You measure tuning-pin torque, and you independently obtain information from a different physical investigation of the pinblock.

Suppose that, for instruments of a given pinblock condition, the outcome of one investigation gives you no information about the outcome of the other.

In that case, the evidence can be multiplied in the straightforward way.

### Situation B: Two manifestations of the same phenomenon

You notice:

- The tuning pin offers very little resistance.
- The torque meter registers very little resistance.

You have two observations.

But you have not necessarily acquired two independent pieces of evidence.

You may have measured essentially the same physical property twice.

The second observation might confirm that your hand is accurately judging resistance. But once you know the actual resistance, the fact that you also felt it may contribute almost nothing further to the diagnosis.

Counting both at their full evidential value would amount to counting the same information twice.

This is called **double-counting evidence**.

And it occurs almost everywhere.

| Field | Apparently separate pieces of evidence | Possible common origin |
|---|---|---|
| Journalism | Five newspapers report a story | One news agency |
| Medicine | Several abnormal measurements | One physiological disturbance |
| Criminal law | Three witnesses agree | They discussed the event beforehand |
| Economics | Several indicators predict recession | They incorporate the same underlying data |
| Piano diagnosis | Several neighbouring pins feel loose | One local structural condition |
| Scientific research | Multiple studies reach the same conclusion | The same dataset or methodological bias |

The number of observations is not necessarily the amount of information.

That distinction is much more important than it initially appears.

---

## 7. How a second positive result can actually weaken a diagnosis

Let's take the argument one step further.

Return to our original 170 instruments that tested positive.

We know that:

- 80 have deteriorated pinblocks.
- 90 have sound pinblocks.

We perform a second investigation.

Imagine that its results are as follows:

| Among instruments already positive on test one | Deteriorated | Sound |
|---|---:|---:|
| Positive on test two | 40 | 72 |
| Negative on test two | 40 | 18 |
| **Total** | **80** | **90** |

Among those with defective pinblocks, 50% produce the second positive result.

Among those with sound pinblocks, 80% produce it.

Now consider an instrument that tests positive twice.

Its probability of having a defective pinblock is:

\[
\frac{40}{40+72}=35.7\%
\]

The first positive result brought us from 10% to 47.1%.

The second positive result brought us **down from 47.1% to 35.7%**.

Why?

Because among instruments already selected by the first result, the second observation is more characteristic of the alternative explanation.

Its *conditional* likelihood ratio is:

\[
\frac{0.50}{0.80}=0.625
\]

A likelihood ratio below one is evidence against the hypothesis.

Imagine, for example, that the second test detects a particular environmental condition that frequently explains why otherwise sound instruments produced the first worrying result.

The second clue makes the first clue less incriminating.

This gives us a more sophisticated rule for evaluating accumulating evidence:

> The value of a new observation depends not only on what it is, but also on what you already know.

Mathematically, the correct likelihood ratio for the second observation is:

\[
LR_2=
\frac{P(E_2\mid H,E_1)}
{P(E_2\mid \neg H,E_1)}
\]

In plain English:

> Given everything I have already observed, how much more likely is this new observation under one explanation than under its alternative?

That is the question a good diagnostician is constantly trying to answer, whether consciously or not.

---

## 8. Why Maigret might have made a good Bayesian

One of the things I find interesting about Maigret as a literary detective is that his investigations so often involve immersing himself in the ordinary life of the people concerned.

He visits their cafés, observes their routines, talks to neighbours, waits, listens and familiarises himself with the atmosphere of a household.

From a Bayesian perspective, there is something rather intelligent about that.

He is establishing what is normal.

Without knowing what is normal, you cannot reliably determine what is surprising.

Consider a man who appears strangely unmoved by his wife's death.

Is that evidence of guilt?

Perhaps.

But what if he has always been emotionally inexpressive?

What if he responded similarly to his mother's death?

What if he belongs to a family in which public displays of grief are strongly discouraged?

The apparent evidential weight of his behaviour depends on how likely he would have been to behave that way if he were innocent.

And that requires knowledge of the man.

In other words, what looks like an investigator acquiring background colour may actually be an investigator acquiring the information necessary to interpret evidence.

This is my reading of Maigret, rather than a claim that Simenon consciously employed Bayesian mathematics.

But the connection is a fruitful one.

---

## 9. A philosophical consequence: expertise is not just knowing more

Let's return to your own profession.

An inexperienced tuner and you might hear precisely the same unpleasant sound in a piano.

Your advantage is not simply that you hear more accurately.

It is also that, accumulated over thousands of instruments, you possess something resembling an enormous internal library of conditional probabilities.

You have encountered:

- Noises that sound alarming but have trivial causes.
- Apparently minor irregularities that precede expensive repairs.
- Symptoms that usually occur together.
- Symptoms whose significance changes with the age or construction of the instrument.
- Rare faults that become plausible only when several particular observations coincide.

You may not be able to assign numerical probabilities to any of these.

Nevertheless, experience has plausibly taught you something about their relative frequencies and relationships.

There is an important qualification here. Experience does not automatically produce reliable intuition.

Psychologists Daniel Kahneman and Gary Klein, despite approaching expertise from substantially different traditions, agreed that skilled intuition develops particularly well when two conditions are present:

1. The environment contains sufficiently regular, learnable relationships.
2. The practitioner has sufficient opportunities to learn those relationships through experience and feedback.

Piano work provides many such opportunities. You form a hypothesis, intervene, listen, examine the result and often discover relatively quickly whether your explanation was correct.

Other professions have much poorer feedback.

A political commentator, for example, may confidently explain events for decades without ever developing well-calibrated predictive judgement.

The distinction is not necessarily intelligence.

It is whether the environment permits the acquisition of reliable intuition.

That is a subject worth returning to in its own right.

---

## 10. Something to try on your next working day

When you next encounter an unfamiliar fault in an instrument, try consciously separating your reasoning into four stages.

### 1. Establish a prior

Before investigating closely, which explanations are relatively common, and which are exceptional?

### 2. Generate an alternative

Choose at least one credible explanation competing with your favourite hypothesis.

### 3. Evaluate the discrimination of each observation

Instead of asking:

*Would I expect to find this if my diagnosis were correct?*

Ask:

*How much more likely would I be to find this if my diagnosis were correct than if the alternative were correct?*

### 4. Check for redundancy

When another clue appears, ask whether you have genuinely discovered something new or merely another consequence of something you already knew.

You needn't calculate anything numerically.

The purpose is to make the architecture of your reasoning visible to yourself.

Once visible, it becomes something you can examine, criticise and improve.

---

## The idea to retain

If you remember only one sentence from today, make it this:

> **An observation is not strong evidence for a hypothesis merely because the hypothesis explains it. It is strong evidence when competing hypotheses have considerably more difficulty explaining it, given what you already know.**

That principle reaches far beyond piano tuning, medicine and detective fiction.

It is one of the foundations of rational enquiry.

---

## Sources and further reading

### 1. Thomas Bayes and Richard Price (1763)
**An Essay towards Solving a Problem in the Doctrine of Chances.**  
*Philosophical Transactions of the Royal Society*, 53, 370–418.

The original historical paper. Worth looking at even if the eighteenth-century mathematical presentation makes for demanding reading.

[Read the original publication — Royal Society](https://doi.org/10.1098/rstl.1763.0053)

### 2. Stanford Encyclopedia of Philosophy
**Bayes' Theorem.**

A rigorous treatment of the mathematics and its philosophical implications, including the relationship between evidence and belief.

[Read the article](https://plato.stanford.edu/entries/bayes-theorem/)

### 3. Gerd Gigerenzer and Adrian Edwards (2003)
**Simple tools for understanding risks: from innumeracy to insight.**  
*British Medical Journal*, 327, 741–744.

Explains why presenting probabilities as natural frequencies — as we did with our 1,000 pianos — can make Bayesian reasoning substantially easier.

[Read the paper — BMJ](https://doi.org/10.1136/bmj.327.7417.741)

### 4. Hossein Pishro-Nik
**Introduction to Probability, Statistics, and Random Processes — Conditional Independence.**

A university-level, freely available textbook explaining the mathematical concept behind the problem of counting evidence twice.

[Read the relevant chapter](https://www.probabilitycourse.com/chapter1/1_4_4_conditional_independence.php)

### 5. Daniel Kahneman and Gary Klein (2009)
**Conditions for Intuitive Expertise: A Failure to Disagree.**  
*American Psychologist*, 64(6), 515–526.

Particularly relevant to someone who has developed a highly specialised practical skill over several decades.

[Read the abstract and publication details](https://doi.org/10.1037/a0016755)

---

# Your three questions

These aren't intended to test whether you remember the article's wording. They test whether you can transfer its principles to slightly different situations.

A pencil and a piece of paper may be helpful.

### Question 1 — The base rate

A particular mechanical defect occurs in **5%** of a population of 2,000 instruments.

A diagnostic test:

- Correctly identifies 90% of defective instruments.
- Incorrectly produces a positive result in 10% of sound instruments.

An instrument tests positive.

**What is the probability, expressed as a percentage to one decimal place, that it actually has the defect?**

### Question 2 — The evidential value of a clue

Maigret discovers a particular piece of evidence.

- There is a 60% probability of finding it if the suspect is guilty.
- There is a 20% probability of finding it if the suspect is innocent.

Before discovering the evidence, Maigret estimated the probability of guilt at 25%.

**What should his revised probability of guilt be after discovering the evidence?**

### Question 3 — The dependence of evidence

A doctor initially estimates that a patient has a 20% probability of suffering from a particular disease.

A positive laboratory test has a likelihood ratio of 4.

The doctor then receives a second positive report. However, it turns out that this is a duplicate electronic transmission of the original laboratory result, not a new examination.

Assume the first report was already known to have been transmitted accurately.

**After receiving both reports, what is the correct probability that the patient has the disease?**

- A. 20%
- B. 40%
- C. 50%
- D. 80%
- E. 94.1%

---

Send me your three answers, preferably with a little of your calculation so that I can see how you arrived at them. I'll use that to determine where the scaffolding is still useful and where I can begin to remove it.
