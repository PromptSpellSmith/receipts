I'd like to make this a continuing course of intellectual exploration, but one without a fixed syllabus. The syllabus will emerge partly from what you already know and partly from how you respond to unfamiliar ideas.

You have some particularly interesting starting points. You have spent nearly four decades practising a craft that requires extraordinary auditory discrimination, an intuitive grasp of physical relationships, diagnostic reasoning, and the reconciliation of competing constraints. You also have some background in law, a considerable acquaintance with literature, and experience of observing people in their own environments.

There are many directions in which we can travel from there.

## How we'll work

I'll use [Vygotsky's zone of proximal development](https://www.marxists.org/archive/vygotsky/works/1934/thinking-and-speech/index.htm) as a guiding principle, extended to adult learning: the territory between what you can understand independently and what you can understand with appropriate assistance.

Each article will generally contain:

- **A familiar foothold** — something from your existing knowledge.
- **An unfamiliar idea** — substantial enough to require some intellectual effort.
- **A worked case** — in which we develop the idea together.
- **A bridge between disciplines** — to help you recognise the idea elsewhere.
- **A problem for you** — where I withdraw some of the assistance.
- **Checkable sources** — preferably primary research, scholarly works and reputable technical references.

I'll keep a learning record in this conversation, distinguishing between what we've encountered and what you've actually demonstrated that you understand. I'll also revisit earlier ideas in new contexts, rather than simply repeating articles.

Some days will involve mathematics, others philosophy, biology, history, linguistics, psychology, economics, literature or the history of technology. I won't assume that everything has to come back to a piano.

One practical limitation: I can continue this series whenever you return, but I can't independently initiate a daily message from this chat. You need only say **“Today's article”** to continue. Keeping this conversation will help me maintain continuity.

Let's begin.

---

# The Moving Edge · No. 1
### Friday, 25 December 2026

# When everything is slightly wrong
## What piano tuning can teach us about the mathematics of truth

*Fields: acoustics, applied mathematics, statistics, epistemology*  
*Reading and thinking time: approximately 15 minutes*

---

## 1. An impossibility you have spent your working life managing

There is a rather remarkable mathematical fact at the foundation of your profession.

Twelve acoustically pure fifths do not equal seven pure octaves.

You know this, of course. In frequency ratios:

\[
\left(\frac{3}{2}\right)^{12}\neq 2^7
\]

The discrepancy is the Pythagorean comma, approximately 23.46 cents.

There is no amount of additional training, better hearing, more precise equipment or professional conscientiousness that can eliminate this discrepancy while preserving the purity of all the intervals involved.

It is a structural incompatibility.

Different temperaments represent different responses to that incompatibility. One can concentrate the discrepancy, distribute it equally, distribute it unequally, or make particular musical relationships privileged at the expense of others.

But consider what you are doing from a rather different perspective.

You have a collection of objects — notes — and a collection of desired relationships between them. The relationships cannot all be satisfied simultaneously.

You must decide what constitutes the best possible solution.

**This is one of the central problems of modern applied mathematics.**

It arises in satellite navigation, geographical surveying, the ranking of chess players, the interpretation of contradictory scientific measurements, and the reconstruction of networks from incomplete information.

Today, we're going to discover one of its mathematical foundations.

And then ask a surprisingly difficult question about the nature of truth.

---

## 2. A small mystery in a piano workshop

Imagine that a researcher interested in your work has equipped you with a highly accurate experimental measuring instrument.

For simplicity, we will work in cents, reduce intervals to the appropriate octave, and leave string inharmonicity and stretch aside. This is an idealised mathematical piano.

You are investigating five notes:

**C — G — D — A — E**

The researcher asks you to measure how far each of four fifths deviates from its equal-tempered value, and then independently measure the major third between C and E.

The results are as follows.

| Interval | Deviation from equal temperament |
|---|---:|
| C → G | +2 cents |
| G → D | +1 cent |
| D → A | 0 cents |
| A → E | +1 cent |
| C → E | −1 cent |

A positive number means that the interval is wider than its equal-tempered counterpart.

Now stop for a moment.

**Is it possible for a piano to have precisely these five relationships simultaneously?**

Try to answer before reading on.

### The contradiction

Travelling from C to E by way of the four fifths, we obtain:

\[
2+1+0+1=4
\]

Consequently, the major third C–E must be four cents wider than equal temperament, once we've accounted for the intervening octaves.

But our independent measurement says that it is one cent narrower.

The difference is five cents.

Something is wrong.

Not necessarily with the piano. Perhaps with the measurements, their timing, the instrument, or our assumptions.

Unlike the Pythagorean comma, this particular discrepancy is not an inevitable property of musical acoustics. It is an inconsistency in our observations.

But the mathematics of responding to it is closely related.

The researcher now asks:

> Given these five contradictory measurements, what is our best estimate of the actual tuning?

You might reasonably reply that you would measure everything again.

An excellent practical answer. But suppose the piano has already been dismantled, and these are the only observations that survive.

What should we believe?

---

## 3. Turning a piano into a graph

We now enter a branch of mathematics called **graph theory**.

A graph, in the mathematical sense, is not necessarily a plot with horizontal and vertical axes. It is a collection of points and relationships connecting them.

Our observations form this graph:

```text
           +2          +1
      C ────────→ G ────────→ D
      │                       │
      │                       │
   −1 │                       │ 0
      │                       │
      ↓                       ↓
      E ←──────────────────── A
                 +1
```

The notes are called **vertices** (or nodes).

The measured relationships are called **edges**.

Now imagine walking around the entire circuit, beginning and ending at C.

When travelling against an arrow, we reverse the sign of its measurement.

We obtain:

\[
2+1+0+1-(-1)=5
\]

But if you begin at C and return to the same C, your net change in pitch must be zero.

There is a general mathematical principle hiding here:

> If a collection of measured differences genuinely represents differences between fixed underlying quantities, the sum around every closed circuit must be zero.

This is known in various disciplines as a **closure condition**.

It has nothing specifically to do with music.

### Imagine instead that you are a surveyor

You begin at a bridge over the Coupure and establish its elevation as your reference.

You walk a circuit, measuring changes in elevation:

- First section: rise of 3 metres.
- Second section: rise of 2 metres.
- Third section: descent of 4 metres.
- Fourth section: descent of 0.8 metres.

You arrive back at precisely the point from which you departed.

Yet your measurements suggest that you are now 20 centimetres higher.

You have discovered a **closure error**, or misclosure.

The same structure appears in your piano measurements.

The physical quantities are different. The mathematical problem is identical.

This ability to recognise identical structures beneath apparently unrelated phenomena is one of the most powerful forms of understanding.

---

## 4. Where should we put the error?

We have a discrepancy of five cents.

There are many ways of making our observations consistent.

We could decide that the measurement of the major third was entirely wrong and change it from −1 to +4.

Or we could assume that the first fifth was mismeasured by five cents.

Or distribute the discrepancy across several observations.

How should we choose?

For the moment, assume that every measurement is independent and equally precise, with no particular reason to distrust any one of them.

One elegant solution is to distribute the correction equally around the circuit.

| Interval | Observed | Correction | Revised estimate |
|---|---:|---:|---:|
| C → G | +2 | −1 | +1 |
| G → D | +1 | −1 | 0 |
| D → A | 0 | −1 | −1 |
| A → E | +1 | −1 | 0 |
| C → E | −1 | +1 | 0 |

Notice that the correction to the major third goes in the opposite direction because we traverse it backwards when completing our circuit.

Now:

\[
1+0-1+0=0
\]

And the revised major third also has a deviation of zero.

Everything is consistent.

But why should equal distribution be preferable?

The answer introduces us to one of the most consequential mathematical methods developed around the beginning of the nineteenth century.

---

## 5. The surprising usefulness of squaring mistakes

The French mathematician Adrien-Marie Legendre published the method of **least squares** in 1805. Carl Friedrich Gauss subsequently published his own treatment in 1809, claiming to have used the technique earlier.

The method is extraordinarily simple in principle:

> Find the solution that minimises the sum of the squares of the errors.

Let's compare three possible ways of repairing our five-cent discrepancy.

### Solution A: Blame one measurement

Put all five cents of correction into a single observation.

\[
5^2+0^2+0^2+0^2+0^2=25
\]

### Solution B: Blame two measurements

Distribute the correction between two observations.

\[
3^2+2^2+0^2+0^2+0^2=13
\]

### Solution C: Distribute the error equally

\[
1^2+1^2+1^2+1^2+1^2=5
\]

All three solutions repair the discrepancy.

But the third has the smallest sum of squared corrections.

| Solution | Total absolute correction | Sum of squared corrections |
|---|---:|---:|
| One large correction | 5 | 25 |
| Two corrections | 5 | 13 |
| Five equal corrections | 5 | 5 |

Here is the important point: **if we merely added the absolute sizes of the corrections, all three solutions would be equally good.**

Squaring changes the meaning of *good*.

It imposes a disproportionately large penalty on large individual errors.

A correction of four cents is not treated as twice as undesirable as a correction of two cents. It is treated as four times as undesirable.

That is a mathematical choice with profound consequences.

### A small exercise in mathematical reasoning

Suppose we have two corrections: one of four cents and another of two.

Their squared cost is:

\[
4^2+2^2=20
\]

Transfer one cent from the larger correction to the smaller.

\[
3^2+3^2=18
\]

Without changing the total correction, we have reduced the cost.

Whenever two corrections in our simple circuit are unequal, we can reduce their combined squared cost by bringing them closer together.

That is why equal distribution emerges as the optimum in this particular problem.

We have essentially proved it without using calculus.

---

## 6. But is equal temperament a least-squares solution?

Here we return to something you know considerably more intimately than most mathematicians.

Suppose we define an abstract tuning problem with the following conditions:

- Octaves must be pure.
- The twelve fifths must complete a closed circle.
- Each fifth should be as close as possible to acoustical purity.
- All fifths are considered equally important.
- Impurity is measured in cents and penalised quadratically.

The Pythagorean comma must be distributed somewhere.

Under these conditions, the least-squares solution is to narrow each fifth by approximately:

\[
\frac{23.46}{12}=1.955\text{ cents}
\]

We have just derived twelve-tone equal temperament as an optimisation problem.

Not historically, but mathematically.

Now change one of the conditions.

Suppose we also penalise deviations from pure major thirds. Or we consider some tonalities more important than others. Or we measure the unpleasantness of beating rather than the size of the deviation in cents.

We will have changed the optimisation problem. Depending on the choices, we may also change its solution.

This leads to a distinction that I suspect you will appreciate.

**Equal temperament is not necessarily the tuning that minimises musical dissatisfaction. It is the tuning that perfectly satisfies certain structural requirements and optimises certain precisely defined mathematical objectives.**

Those are different claims.

And an actual piano, with its inharmonic strings, introduces further complications.

Think of a fine unequal temperament that you particularly admire.

What is it implicitly trying to optimise?

Is it the purity of particular intervals? The differentiation of tonal characters? The avoidance of intolerable combinations? The expressive possibilities of modulation?

Could you write down what makes it good as a mathematical objective?

Would something essential disappear in the attempt?

Keep that last question in mind.

---

## 7. What if one measurement is less trustworthy?

Here is where the mathematics becomes more interesting.

Return to our five measurements.

Imagine that the researcher tells you that the major third was measured under poor conditions. The four fifths, by contrast, were measured repeatedly and with considerable precision.

Would you still distribute the discrepancy equally?

Probably not.

You would naturally allow the unreliable measurement to absorb more of the correction.

This is the principle of **weighted least squares**.

Instead of simply adding squared errors, we attach a weight to each:

\[
\text{Cost}=w_1e_1^2+w_2e_2^2+\cdots+w_ne_n^2
\]

Where:

- \(e\) represents an error or correction;
- \(w\) represents the weight attached to that observation.

An observation that we trust greatly receives a large weight. Moving it away from its measured value becomes expensive.

An observation that we distrust receives a small weight.

In standard statistical applications involving independent measurements, the appropriate weights are inversely proportional to the measurement error variances.

So if one measurement has three times the standard uncertainty of another, it receives not one-third of the weight, but **one-ninth**.

This is a much more subtle way of interpreting inconsistent evidence than simply deciding which witness is right and which is wrong.

It allows for degrees of trust.

But it also introduces a new question.

Who determines the weights?

---

## 8. From the piano workshop to the courtroom

Your earlier encounter with law gives us another route into this problem.

Imagine five witnesses describing a sequence of events. Their accounts broadly agree, but their estimates of the times at which things happened are incompatible.

One claims to have looked at a clock.

Another estimates the time from the end of a radio programme.

A third remembers that it was beginning to rain.

A fourth is unusually confident but has a history of unreliable recollections.

A fifth gives an account that contradicts everybody else.

A judge must somehow reconstruct a coherent sequence of events from inconsistent observations.

This resembles our piano problem, but with an important difference.

In laboratory measurements, we may have a reasonably good estimate of the statistical behaviour of our errors.

In human testimony, we frequently do not.

Moreover, witnesses may not be independent. Two witnesses may have discussed the event before giving evidence. A mistaken newspaper report may have influenced several people's memories.

This matters enormously.

Imagine that four of your five interval measurements were made using the same malfunctioning instrument, while the fifth was made independently with a perfectly accurate one.

The majority of the observations would agree with one another.

And the majority could be wrong.

Least squares is an extremely powerful tool. It is not a machine for manufacturing truth from arbitrary evidence.

Its results depend upon the assumptions we make about how the evidence was produced.

---

## 9. An uncomfortable discovery about consistency

Let us make one further excursion.

Suppose your five measurements had agreed perfectly from the beginning.

Would that establish that they were accurate?

No.

Imagine that the measuring instrument systematically introduced a different fixed bias for each note. Every interval reading might then be wrong relative to the real piano, while all the measurements remained perfectly consistent with one another.

A closed circuit would reveal nothing amiss.

The same is true of our hypothetical surveyor. A wrongly established reference elevation could produce a beautiful, internally coherent map that gives the wrong absolute elevation everywhere.

This brings us to a distinction in epistemology, the branch of philosophy concerned with knowledge.

There is a difference between:

- **Coherence:** whether our beliefs agree with one another.
- **Correspondence:** whether our beliefs agree with reality.

The distinction is more complicated in philosophy than this brief description suggests, but our measuring problem illustrates why it matters.

A system of beliefs can be internally coherent and still be false.

Contradiction tells us that something needs attention. The absence of contradiction does not guarantee truth.

Or, to put it in professional terms:

**A perfectly closed circle of fifths does not tell you that the piano is at concert pitch.**

---

## 10. The frontier: a mathematical theory of contradictions

There is a modern mathematical technique called **combinatorial Hodge theory** that develops these ideas considerably further.

It draws on work originally associated with the British mathematician W. V. D. Hodge, whose mathematics concerned geometry and differential forms.

One of its modern applications is the analysis of rankings based on pairwise comparisons.

Suppose people are asked to compare three pianists.

The collective results are:

- Pianist A is preferred to B.
- Pianist B is preferred to C.
- Pianist C is preferred to A.

There is no single ordering of the three pianists that satisfies these preferences.

We have a circuit of inconsistency.

In a 2011 paper, mathematicians Xiaoye Jiang, Lek-Heng Lim, Yuan Yao and Yinyu Ye developed an approach known as **HodgeRank**.

In simplified terms, it allows researchers to decompose collections of pairwise comparisons into:

1. A component that can be explained by a consistent underlying ranking.
2. A component representing local circular inconsistencies.
3. A component representing certain larger-scale inconsistencies in the comparison network.

The third component becomes particularly interesting when not every possible pair has been compared.

The mathematical machinery behind this is more advanced than anything we need today.

But you now possess the intuition required to begin understanding it.

The consistent component is analogous to the set of actual note positions we are trying to reconstruct.

The inconsistent component is analogous to the part of our interval measurements that no possible arrangement of notes could satisfy.

What I find intellectually beautiful here is that an inconsistency is no longer merely something to be discarded.

**The inconsistency itself becomes an object of study.**

Its location, magnitude and structure may tell us something about the process that generated the observations.

That is a direction we could explore in a later article.

---

# Your turn

I'd like you to consider the following four questions. They increase in difficulty, and your answers will help me locate the appropriate starting level for our next excursions.

## Question 1 — Diagnosis

In our original five-note problem, suppose you are permitted to make just **one additional measurement** of an interval that has not previously been measured.

Which interval would you choose to measure, and why?

Think in terms of identifying where the inconsistency originates, rather than merely obtaining more information.

You may assume that the new measurement is highly reliable.

## Question 2 — Mathematical intuition

Our five observations have a closure error of five cents.

Suppose four observations are equally reliable, while the fifth has **twice the standard uncertainty** of each of the others.

Using weighted least squares, how do you think the five cents should be distributed?

You needn't use algebra. Try reasoning from the relative penalties involved.

## Question 3 — Your professional knowledge

Imagine that you are commissioned to design a temperament specifically for an eighteenth-century repertoire of your choosing.

You must give a mathematician instructions for a computer program that will discover the optimum temperament.

The mathematician knows nothing about music.

**What exactly would you ask the program to minimise, maximise or preserve?**

Try to be sufficiently precise that the mathematician would not have to make musical decisions on your behalf.

I am particularly interested in what you find difficult to express mathematically.

## Question 4 — Philosophy

Imagine a detective who has constructed an explanation of a crime that accounts for every known piece of evidence, without contradiction.

Has the detective obtained positive evidence that the explanation is true, or merely established that it is possible?

What additional condition would make you more willing to believe the explanation?

You might think about how Maigret approaches an investigation. He often seems to be looking for something beyond the logical compatibility of the available facts.

What is he looking for?

---

# Sources and further reading

I've arranged these roughly in order of accessibility. You don't need to read them all.

### 1. Musical tuning and temperament

**University of New South Wales — Music Acoustics, [Pythagorean tuning and the cycle of fifths](https://www.phys.unsw.edu.au/jw/notes.html)**

An introduction to the physical and mathematical relationships between musical notes.

**David J. Benson — [*Music: A Mathematical Offering*](https://homepages.abdn.ac.uk/d.j.benson/pages/html/maths-music.html)**, Cambridge University Press, 2006.

A substantial mathematical treatment of music, including tuning systems, acoustics and the physical behaviour of musical instruments. The author makes the book available online.

### 2. Least squares

**NIST/SEMATECH — [Least Squares Estimation](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm)**

The US National Institute of Standards and Technology's technical explanation of the least-squares criterion.

**NIST/SEMATECH — [Weighted Least Squares Regression](https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd143.htm)**

Particularly relevant to our discussion of observations with different degrees of reliability.

### 3. The modern mathematics of inconsistent observations

**Jiang, X., Lim, L.-H., Yao, Y. & Ye, Y. (2011).** [Statistical Ranking and Combinatorial Hodge Theory](https://arxiv.org/abs/0811.1067). *Mathematical Programming*, 127, 203–244.

This is the original research paper discussed in section 10.

Don't be discouraged by the notation. For now, read the abstract and introduction. See whether you can recognise the piano problem beneath the unfamiliar mathematical language.

### 4. The philosophy of truth

**Stanford Encyclopedia of Philosophy:**

- [The Coherence Theory of Truth](https://plato.stanford.edu/entries/truth-coherence/)
- [The Correspondence Theory of Truth](https://plato.stanford.edu/entries/truth-correspondence/)

These will take you considerably further into the philosophical distinction introduced in section 9.

---

# Learning record — 001

| Area | Present assessment |
|---|---|
| Musical acoustics and temperament | Established professional expertise |
| Graph theory | Introduced; prior knowledge unknown |
| Closure conditions | Introduced through familiar relationships |
| Least-squares optimisation | Introduced |
| Statistical weighting | Introduced; understanding to be explored |
| Combinatorial Hodge theory | First glimpse |
| Epistemology | Coherence and correspondence introduced |

**Central idea of today's article:** When a collection of relationships cannot all be satisfied simultaneously, the best possible solution depends on how we define error, how we value the observations, and what assumptions we make about their origin.

**Potential next frontiers:** Bayesian reasoning, information theory, the mathematics of temperament, causal inference, inverse problems, or the psychology of expert intuition.

---

I'd like you to answer the four questions in your own way, without looking anything up. An incomplete answer that reveals how you are thinking is more useful to me than a polished answer obtained from elsewhere.

And one additional question about today's article itself:

**At what point, if any, did you have to stop reading and genuinely think?**

That point is particularly interesting to me. It is probably somewhere near the edge we're looking for.
