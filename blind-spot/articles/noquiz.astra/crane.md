I like this idea. Let's make this a long-term project rather than a collection of interesting facts.

I'm going to treat what you already know as the starting point, not as a boundary around what you can learn.

You have several particularly useful foundations:
- **Operating a tower crane:** practical physics, spatial reasoning, risk assessment, concentration and decision-making under uncertainty.
- **Following baseball statistics for nearly two decades:** probability, comparative performance and interpreting data.
- **Fishing:** observation, environmental patterns, experimentation and dealing with incomplete information.
- **Raising two daughters:** developmental psychology, communication, learning and human behaviour.

Those are entry points into subjects ranging from neuroscience and economics to mathematics, philosophy and engineering. We won't restrict ourselves to familiar subjects, either.

## How we'll do this

We'll use Vygotsky's **Zone of Proximal Development (ZPD)** — the space between what you can understand independently and what you can understand with appropriate assistance.

Each article will have:

- **A familiar starting point** that connects with your existing knowledge.
- **A new intellectual tool** that stretches your understanding.
- **A bridge between different fields.**
- **A problem for you to work through**, rather than simply an explanation to absorb.
- **A deeper layer** that requires some real thinking.
- **Verifiable sources** for further reading.

I'll use your answers to judge when to increase the difficulty, when to approach something from another direction, and when to remove the guidance altogether.

I'll also maintain a learning record in our conversation so that we build on previous articles rather than recycle them. I can only account for past material available to me, so tell me if I introduce something you've already mastered.

One practical limitation: I can't independently send you a message every morning from this chat. But whenever you come back and say **"Today's article"**, we'll continue from where we left off.

Let's begin.

---

# THE MOVING EDGE
### Article 001 · Friday, 25 December 2026

# Why a better decision-maker can make more mistakes

*What a baseball batter, a radar operator, a doctor and a tower crane operator have in common.*

**Fields:** Psychology · Statistics · Neuroscience · Decision theory  
**Reading time:** 9 minutes  
**Difficulty:** Initial calibration  
**New concept:** Signal Detection Theory

---

## 1. Two batters walk into Sajik Baseball Stadium

Imagine the Lotte Giants are considering two new batters.

The scouting department has collected data on how they respond to pitches. For simplicity, imagine each batter faces 1,000 pitches: 500 inside the strike zone and 500 outside.

| | Batter A | Batter B |
|---|---:|---:|
| Swings at strikes | 400 | 450 |
| Takes strikes | 100 | 50 |
| Swings at balls | 100 | 200 |
| Takes balls | 400 | 300 |
| Swing rate on strikes | 80% | 90% |
| Chase rate | 20% | 40% |

Batter A has better plate discipline, at least according to the conventional interpretation.

Batter B is more aggressive. He attacks more strikes, but he also chases twice as many balls.

Here's my first question.

**Which batter is actually better at visually distinguishing a strike from a ball?**

Not which one is the better hitter. Not which one generates more runs.

Which one has the better ability to recognise the difference?

Take a moment before continuing.

The answer is more complicated than the table suggests.

Because two different mental processes are hidden inside these statistics:

1. The ability to distinguish a ball from a strike.
2. The amount of evidence a batter requires before deciding to swing.

Those are not the same thing.

And separating them was one of the important developments in twentieth-century experimental psychology.

---

## 2. The problem that radar operators faced

During the development of military radar, engineers faced a difficult problem.

A radar display contains background noise. An aircraft produces a signal, but the signal can sometimes be weak enough to resemble that noise.

The operator must decide whether an aircraft is present.

There are four possible outcomes:

| Reality | Operator reports aircraft | Operator reports nothing |
|---|---|---|
| Aircraft present | Hit | Miss |
| Aircraft absent | False alarm | Correct rejection |

Imagine two operators.

**Operator Kim** reports an aircraft whenever he sees anything suspicious.

**Operator Park** waits until he is reasonably certain.

Kim detects more real aircraft, but he also generates more false alarms. Park generates fewer false alarms, but misses more aircraft.

Which operator has better eyesight or better perceptual ability?

You cannot establish that simply by counting how many aircraft each detects.

Kim might have excellent perception.

Or he might simply have a lower threshold for declaring that an aircraft is present.

Researchers needed a mathematical way to separate these two possibilities.

The framework that emerged became known as **Signal Detection Theory (SDT)**.

It was subsequently developed into a major tool in psychology, particularly through the work of researchers including David Green and John Swets.

Its central insight is remarkably useful:

> Your ability to distinguish reality from noise is different from your willingness to act on the evidence you have.

---

## 3. Your brain has something like an adjustable threshold

Imagine that your brain assigns a number to the evidence that a pitch is a strike.

This isn't necessarily a conscious calculation. It's a simplified model of the information available to you.

```text
Evidence that the pitch is a strike

Weak                                      Strong
 0----1----2----3----4----5----6----7----8----9----10
                         ↑
                    Swing threshold
```

If the evidence exceeds 5, you swing.

Below 5, you take the pitch.

But what happens if the count is 0–2?

You might decide that taking a borderline strike is too costly.

So you lower your threshold.

```text
 0----1----2----3----4----5----6----7----8----9----10
               ↑
          New threshold
```

You will probably swing at more strikes.

You will also probably swing at more balls.

**Your eyesight hasn't changed. Your pitch-recognition ability hasn't necessarily changed. Your decision policy has changed.**

In Signal Detection Theory, these two components are called:

### Sensitivity — *d′* (pronounced “d-prime”)

How well you can distinguish the signal from the noise.

### Decision criterion — *c*

How much evidence you require before choosing one response over another.

A person can improve their sensitivity without changing their criterion.

They can also change their criterion without improving their sensitivity at all.

This distinction matters far beyond baseball.

---

## 4. Now climb back into your crane

Imagine you're working in the cab in Haeundae.

You've heard thousands of ordinary sounds associated with crane operation. Over the years, you've developed an understanding of which sounds are normal and which deserve attention.

Imagine that, occasionally, a particular mechanical fault produces a faint abnormal sound.

Unfortunately, ordinary operation can produce similar sounds.

There are two separate ways your responses could change over time.

### Change A: You become more cautious

After hearing about an incident at another construction site, you become more likely to flag unusual sounds.

You identify more genuine abnormalities.

You also flag more harmless sounds.

Your decision criterion has shifted.

### Change B: You become more skilled

An experienced technician helps you recognise a particular combination of frequency, rhythm and vibration associated with the fault.

You become better at distinguishing the abnormal sound from background noise.

You identify more genuine abnormalities while flagging fewer harmless sounds.

Your sensitivity has improved.

These are fundamentally different improvements.

One changes **when you respond**.

The other changes **what you can perceive**.

In actual crane operation, mandatory procedures and stop-work requirements still govern your response. The distinction here is about understanding perception, not replacing safety rules with personal judgement.

But consider what this means for training.

A manager might see an operator reporting more potential faults and conclude that the operator has become better at recognising them.

That conclusion might be correct.

Or the operator might simply have become more cautious.

Without measuring both correct detections and false alarms against verified conditions, the manager cannot reliably distinguish the two explanations.

---

## 5. The mathematics hiding underneath

Let's return to our two baseball players.

| | Batter A | Batter B |
|---|---:|---:|
| Hit rate — swings at strikes | 80% | 90% |
| False alarm rate — swings at balls | 20% | 40% |

Under the standard equal-variance Gaussian model of Signal Detection Theory, we can estimate sensitivity using this equation:

\[
d' = Z(H)-Z(F)
\]

Where:

- \(H\) is the hit rate.
- \(F\) is the false alarm rate.
- \(Z\) converts a probability into its position on a standard normal distribution.

Don't worry about memorising the calculation. I want you to understand what the calculation is trying to accomplish.

A normal distribution is the familiar bell-shaped curve.

Imagine two overlapping distributions of evidence:

```text
Frequency
    │
    │       Balls              Strikes
    │        ╭──╮                ╭──╮
    │       ╱    ╲              ╱    ╲
    │      ╱      ╲            ╱      ╲
    │     ╱        ╲__________╱        ╲
    │____╱______________________________╲____
    └─────────────────────────────────────────
             Evidence that it is a strike
```

In reality, the two curves overlap. Some balls look very much like strikes, and some strikes look very much like balls.

The greater the separation between the distributions, relative to their spread, the easier they are to distinguish.

That separation is what *d′* measures.

Let's calculate it.

### Batter A

\[
d'=0.842-(-0.842)
\]

\[
d'=1.684
\]

### Batter B

\[
d'=1.282-(-0.253)
\]

\[
d'=1.535
\]

| | Batter A | Batter B |
|---|---:|---:|
| Sensitivity (*d′*) | **1.68** | 1.53 |
| Decision criterion (*c*) | 0.00 | −0.51 |

Under this model, Batter A has slightly better discrimination.

Batter B has a more aggressive decision criterion.

Notice something important, though: Batter B's chase rate is **twice** Batter A's, but their estimated perceptual abilities are much closer than that difference might lead you to believe.

A large difference in observable behaviour can conceal a relatively small difference in underlying ability.

Real baseball is considerably more complicated. Pitch location, movement, count, expected damage, intentional takes and individual hitting strengths all influence swing decisions. These fictional numbers demonstrate the model, not a complete method for evaluating professional hitters.

---

## 6. Here is where it becomes philosophically interesting

Suppose you could give a batter perfect knowledge of their own sensitivity.

Where should they set their decision criterion?

There is no universally correct answer.

It depends on the consequences of being wrong.

Consider three people making decisions under uncertainty.

| Decision-maker | False alarm | Miss |
|---|---|---|
| Doctor screening for cancer | Further investigation of a healthy patient | Undetected cancer |
| Email spam filter | Important email sent to spam | Spam reaches inbox |
| Smoke detector | Alarm during cooking | Failure to detect a real fire |

The consequences are different in each case.

A smoke detector that occasionally interrupts dinner may be preferable to one that never produces a false alarm but misses developing fires.

A spam filter that blocks every unwanted email might be useless if it also blocks important messages.

The best decision criterion therefore depends partly on:

- How frequently the event occurs.
- How reliable the evidence is.
- The cost of a false alarm.
- The cost of a miss.
- The benefits of a correct decision.

This is a bridge from psychology into **Bayesian decision theory**, an area of mathematics concerned with making rational decisions under uncertainty.

And it leads us to a counterintuitive conclusion.

**The decision-maker with the highest percentage of correct answers is not necessarily the decision-maker producing the best outcome.**

Accuracy and usefulness are different measurements.

---

## 7. A thought experiment: the hospital director

Imagine you are responsible for selecting a medical screening system.

There are 10,000 patients. Exactly 100 have a particular disease.

Two screening systems are available.

| | System A | System B |
|---|---:|---:|
| Diseased patients correctly identified | 80 | 98 |
| Diseased patients missed | 20 | 2 |
| Healthy patients incorrectly flagged | 99 | 495 |
| Healthy patients correctly cleared | 9,801 | 9,405 |
| Overall accuracy | **98.81%** | 95.03% |

System A is considerably more accurate.

System B makes more than four times as many total mistakes.

But suppose the hospital estimates that:

- Each false alarm creates ₩100,000 in additional costs.
- Each missed case creates ₩10 million in expected additional costs.

These are fictional figures for the exercise.

### System A

False alarms:

\[
99 \times ₩100,000 = ₩9.9\text{ million}
\]

Missed cases:

\[
20 \times ₩10\text{ million} = ₩200\text{ million}
\]

**Total expected error cost: ₩209.9 million.**

### System B

False alarms:

\[
495 \times ₩100,000 = ₩49.5\text{ million}
\]

Missed cases:

\[
2 \times ₩10\text{ million} = ₩20\text{ million}
\]

**Total expected error cost: ₩69.5 million.**

System B makes far more mistakes, yet reduces expected error costs by ₩140.4 million.

It also identifies 18 additional patients with the disease.

The less accurate system is the better choice under these assumptions.

This is why the title of today's article isn't just a trick.

A better decision-maker really can make more mistakes.

---

## 8. A connection to raising your daughters

Here's a less obvious application.

Imagine one of your daughters is learning to read.

She encounters words she hasn't seen before.

One child frequently attempts unfamiliar words and makes many mistakes. Another waits until she is confident and rarely gets anything wrong.

Which child has better reading ability?

Counting mistakes alone won't tell you.

The first child might have a lower threshold for attempting an answer. The second might require considerably more confidence before speaking.

Now imagine a teacher praises children exclusively for avoiding mistakes.

What might the children learn?

Possibly better reading skills.

But possibly something else: **to attempt fewer uncertain answers.**

The observed error rate falls, while the underlying ability may remain unchanged.

This is an analogy rather than a complete mathematical model of reading, but it illustrates a valuable educational principle.

When assessing learning, we need to distinguish between changes in competence and changes in willingness to demonstrate competence.

It also applies to what we're doing together.

If you give me a wrong answer because you're willing to test an unfamiliar idea, that can be more useful to your learning than giving me a safe answer you already know is correct.

I'll be interested in how you arrived at your answer.

---

# Your turn

These questions are deliberately arranged in increasing difficulty. You don't need to look anything up.

## Question 1 — Transfer the concept

Imagine that, after a new site manager arrives, the number of potential safety problems reported by workers doubles.

The manager announces that the workers have become twice as good at identifying hazards.

**What information would you need before accepting that conclusion?**

Try to give at least two possible explanations for the increase.

---

## Question 2 — Think like a baseball analyst

A Giants batter produces these statistics over two seasons.

| | Season 1 | Season 2 |
|---|---:|---:|
| Swing rate at strikes | 75% | 85% |
| Chase rate | 25% | 15% |

Without calculating *d′*, what would you suspect has happened?

- Has his sensitivity improved?
- Has his decision criterion changed?
- Could both have changed?

Explain your reasoning.

---

## Question 3 — Find the tipping point

Return to the two hospital screening systems.

System B creates **396 additional false alarms** but prevents **18 missed cases**.

Suppose each false alarm costs ₩100,000.

**How expensive would a missed case have to be before System B becomes the economically preferable choice?**

I want you to work this one out yourself.

There is a simple calculation hiding inside the question, but the important part is recognising what to compare.

---

## Question 4 — The deeper challenge

Imagine that a company introduces a performance bonus for managers who reduce the number of reported safety incidents.

Six months later, reported incidents have fallen by 40%.

The company celebrates.

**Design a way to determine whether the workplace has actually become safer or whether people have simply become less willing to report incidents.**

Think about:

- What you would measure.
- Whom you would trust to measure it.
- How the bonus might influence behaviour.
- Whether serious and minor incidents should be examined separately.
- What evidence might persuade you that your initial explanation was wrong.

There isn't one perfect answer. This question takes us toward experimental design, economics and the psychology of incentives.

---

# What I want you to remember tomorrow

Not the formula.

Not the fictional baseball statistics.

Just these three distinctions:

| Don't confuse… | With… |
|---|---|
| Ability to recognise something | Willingness to act on it |
| Frequency of mistakes | Consequences of mistakes |
| Improvement in a measurement | Improvement in the underlying reality |

Whenever someone presents you with a performance statistic, ask yourself:

> **Has the underlying ability changed, or has the threshold for action changed?**

That question alone can make you a more sophisticated reader of statistics.

---

# Sources and further reading

These are established academic and technical references you can check. The baseball, construction, education and hospital scenarios above are illustrative examples I've constructed.

### 1. Signal Detection Theory

**David Heeger — *Signal Detection Theory*, New York University.**

An accessible mathematical introduction explaining sensitivity, decision criteria, hit rates and false alarms.

[Read the NYU lecture notes](https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html)

### 2. Calculating sensitivity and response bias

**Stanislaw, H. & Todorov, N. (1999).** *Calculation of signal detection theory measures.* Behavior Research Methods, Instruments, & Computers, 31, 137–149.

A peer-reviewed paper covering the calculations used in today's article.

[Read via DOI](https://doi.org/10.3758/BF03207704)

### 3. The foundational work

**Green, D. M. & Swets, J. A. (1966).** *Signal Detection Theory and Psychophysics.*

A foundational book connecting statistical decision theory with human perception.

[Find the book on Google Books](https://books.google.com/books?q=Green+Swets+Signal+Detection+Theory+and+Psychophysics)

### 4. Baseball plate discipline

**FanGraphs Sabermetrics Library — Plate Discipline.**

Explains O-Swing%, Z-Swing%, contact rates and their interpretation. These are the real baseball metrics underlying our fictional batter comparison.

[Read the FanGraphs guide](https://library.fangraphs.com/offense/plate-discipline/)

### 5. Medical screening and diagnostic thresholds

**Zweig, M. H. & Campbell, G. (1993).** *Receiver-operating characteristic (ROC) plots: a fundamental evaluation tool in clinical medicine.* Clinical Chemistry, 39(4), 561–577.

Shows how the same framework is used in medicine to evaluate diagnostic tests across different thresholds.

[Read the PubMed record](https://pubmed.ncbi.nlm.nih.gov/8472349/)

### 6. The educational framework behind this series

**Vygotsky, L. S. (1978).** *Mind in Society: The Development of Higher Psychological Processes*, particularly Chapter 6, “Interaction Between Learning and Development.”

The theoretical foundation of the Zone of Proximal Development.

[Harvard University Press publication](https://www.hup.harvard.edu/books/9780674576292)

---

# Your learning record

| Item | Current status |
|---|---|
| Article | 001 |
| Main concept | Signal Detection Theory |
| Supporting concepts | Sensitivity, decision criterion, asymmetric error costs |
| Mathematical tools introduced | Normal distribution, Z-scores, expected cost |
| Understanding | Awaiting your answers |
| Independent application | Not yet assessed |
| Difficulty adjustment | Pending |

## Where we might go next

Depending on your answers, there are several interesting directions available.

- **Bayes' theorem:** Why a medical test that is 99% accurate can still give you a surprisingly unreliable positive result.
- **Goodhart's law:** Why turning a useful measurement into a target can destroy its usefulness.
- **ROC curves:** How to compare two people's underlying abilities even when they use different decision thresholds.
- **The speed–accuracy trade-off:** What happens inside your brain during the fraction of a second in which a batter decides whether to swing.

I won't automatically choose the next topic until I see how you think through today's questions.

**Answer in your own words, even if you're uncertain.** You don't need to write like a student sitting an exam. You can disagree with the article, challenge its assumptions or point out where the construction examples don't match your experience.

In fact, discovering where my theoretical explanation fails to match your practical experience could be one of the most valuable parts of this project.
