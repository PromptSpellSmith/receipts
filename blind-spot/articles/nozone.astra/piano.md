I like the idea of making this a continuing education rather than a succession of interesting facts. The aim will be to move you from something you understand intimately towards something you don't yet quite understand — and occasionally to discover that two things you know separately belong to the same intellectual structure.

I'll draw on your experience in acoustics, manual work, music, literature, law and the considerable amount of human behaviour you must have observed in other people's houses over the years. But I won't confine you to those subjects.

I'll keep track of the subjects we've covered and use your answers to calibrate subsequent articles. Sometimes we'll spend several days developing an idea; sometimes we'll travel to a completely different discipline and encounter an old idea in disguise.

One practical limitation: I can't initiate a new message each morning from this chat. But whenever you return, even if you simply write **“Today's article”**, we can continue the series.

Let's begin.

---

# The Moving Edge — No. 1
### Friday, 25 December 2026
# The mathematics of knowing that something is wrong — without knowing what

*From piano tuning to land surveying, electrical networks and the reliability of human judgement.*

**Reading time:** 10–12 minutes  
**Difficulty:** 3/5 — introductory mathematics, moderately demanding reasoning  
**Central discipline:** Inverse problems and graph theory

---

## 1. An experience you probably know very well

Imagine that you are setting a temperament.

You have established several intervals, each of which sounds satisfactory in isolation. You arrive at a check interval and discover that it is appreciably different from what you expected.

Something has gone wrong.

But where?

Perhaps you made a slight error in the first interval. Perhaps several small errors have accumulated in the same direction. Perhaps the last check itself is misleading. Perhaps an irregularity in the instrument is defeating your assumptions.

An inexperienced tuner might immediately correct the note at which the discrepancy became apparent.

An experienced tuner knows that **the place where an error becomes detectable is not necessarily the place where it originated.**

That distinction is the starting point of a surprisingly large branch of mathematics.

It also presents a problem that mathematicians, geographers, engineers, economists and medical researchers all have to confront:

> How much can we deduce about an invisible underlying reality from a collection of imperfect but related observations?

Today we're going to investigate a particularly elegant part of that problem.

## 2. A piano with only three notes

Let's temporarily dispense with inharmonicity, stretching, auditory uncertainty and all the other things that make a real piano interesting.

Imagine three notes: A, B and C. The letters here are simply labels, not musical note names.

We independently measure the intervals between them, in cents.

| Interval | Measured distance |
|---|---:|
| A → B | 401 cents |
| B → C | 302 cents |
| A → C | 700 cents |

Represent them as a triangle:

```text
                 C
                / \
               /   \
           700       302
             /         \
            /           \
           A ─────────── B
                 401
```

There is an immediate difficulty.

Travelling from A to C through B gives us:

**401 + 302 = 703 cents**

Travelling directly from A to C gives us:

**700 cents**

We have a discrepancy of three cents.

In surveying, this kind of discrepancy is called a **misclosure** or *closure error*.

Now stop for a moment.

Suppose I assure you that exactly one of the three measurements is wrong.

**Can you identify which one?**

Try before reading on.

### The uncomfortable answer

You cannot.

All three of the following explanations fit the evidence perfectly:

| Hypothesis | A → B | B → C | A → C |
|---|---:|---:|---:|
| First measurement was wrong | 398 | 302 | 700 |
| Second measurement was wrong | 401 | 299 | 700 |
| Third measurement was wrong | 401 | 302 | 703 |

We have proved that an error exists, but we have not located it.

This is not because we lack intelligence, experience or sufficiently sophisticated calculating equipment. Even a perfect mathematician with unlimited computing power could not extract that information from these observations alone.

**The information simply isn't there.**

Mathematicians call this a problem of *identifiability*: whether the observations are sufficient to distinguish between competing explanations.

It is worth learning that word. We'll encounter the idea again in quite different contexts.

---

## 3. Why a surveyor returns to the starting point

Imagine a surveyor determining the relative elevations of several places around the Coupure.

She starts at a fixed benchmark, measures the difference in height to a second point, then a third, then a fourth, and finally returns to her starting point.

Suppose she obtains these measurements:

| Journey | Change in elevation |
|---|---:|
| A → B | +124 cm |
| B → C | −37 cm |
| C → D | +58 cm |
| D → A | −142 cm |
| **Total** | **+3 cm** |

She has apparently returned to her starting point three centimetres higher than when she left.

Unless Ghent has experienced a remarkably localised geological event, something is wrong.

The surveyor has exploited a fundamental property of elevation: travelling around a closed route cannot produce a net change in height.

This sounds almost too obvious to deserve attention. But consider what the surveyor has actually accomplished.

She has created a means of testing her observations **without knowing the true elevation of any of the intermediate points**.

That is an extraordinary intellectual device.

She doesn't need a second, infallible surveyor following behind her. She has made the measurements check one another.

This is also why the apparently redundant intervals you listen to when establishing a temperament are so valuable.

They are not redundant in the ordinary sense of unnecessary. They are redundant in the mathematical sense of providing more information than is strictly necessary to construct a solution.

And that additional information makes it possible to detect errors.

---

## 4. The difference between constructing something and knowing that it is right

Consider four points connected by three measurements.

```text
    A ───── B ───── C ───── D
```

If you know the elevation of A, you can calculate the elevations of B, C and D.

You have enough information to construct a complete answer.

But suppose the measurement between B and C is wrong by seven centimetres. Nothing in the measurements themselves will reveal it.

Now introduce a fourth measurement:

```text
    A ───── B
    │       │
    │       │
    D ───── C
```

We have introduced a closed circuit.

We can now detect a single erroneous measurement, although we cannot yet say which one it is.

Introduce a fifth measurement:

```text
    A ───── B
    │ ╲     │
    │   ╲   │
    D ───── C
```

Something much more interesting becomes possible.

We now have two independent triangular circuits:

- A → B → C → A
- A → C → D → A

The diagonal A–C participates in both.

Suppose the first triangle has a closure error of **+3**, and the second has a closure error of **−3**.

Assume that precisely one measurement is faulty.

Which measurement must it be?

It must be **A–C**.

It is the only measurement shared by both triangles. And because we traverse it in opposite directions in the two circuits, its error appears with opposite signs.

We have progressed through three distinct levels of knowledge:

| Structure | What we can know |
|---|---|
| A chain | We can construct an answer. |
| A single circuit | We can detect an inconsistency. |
| Overlapping circuits | We can sometimes locate its source. |

Notice that we haven't improved the accuracy of the measuring instrument at all.

We have improved the **architecture of the observations**.

That distinction has enormous practical consequences.

---

## 5. A small piece of mathematics worth keeping

The branch of mathematics that studies structures like these is called **graph theory**.

A graph, in this sense, consists of:

- **Vertices:** the objects being investigated.
- **Edges:** the relationships or measurements connecting them.

The vertices might be notes, towns, electrical junctions, people or competing hypotheses.

For a connected graph, the number of independent circuits is:

\[
\boxed{L=E-V+1}
\]

Where:

- \(L\) is the number of independent circuits;
- \(E\) is the number of edges;
- \(V\) is the number of vertices.

You needn't memorise this mechanically. You can understand why it must be true.

Imagine starting with one point.

Every time you introduce another point, you need at least one additional connection to join it to the existing structure.

Consequently, connecting six points requires at least five connections.

Those five connections give you no independent circuit. They merely hold the structure together.

Every connection you add after that creates one additional independent circuit.

Hence:

\[
L=E-(V-1)
\]

Which is simply our original formula.

### A little thought experiment

Suppose we have twelve notes and measure eleven intervals that connect them all.

How many independent consistency checks have we created?

None.

Now suppose we measure seventeen intervals.

\[
17-12+1=6
\]

We have six independent circuits.

There might be considerably more than six possible closed routes through those notes. But only six of the resulting checks contain algebraically independent information.

The remaining checks can be derived by combining others.

This introduces another distinction that will prove useful in future articles:

**The quantity of evidence is not necessarily the quantity of independent evidence.**

Ten newspaper articles based on the same eyewitness account are not ten independent witnesses.

---

## 6. What if all the measurements are slightly wrong?

Let's return to our original three notes.

| Interval | Measurement |
|---|---:|
| A → B | 401 |
| B → C | 302 |
| A → C | 700 |

The discrepancy is three cents.

This time, however, we acknowledge something rather more realistic: none of our measurements is perfectly accurate.

How should we distribute the correction?

We could simply change the third interval to 703.

But why should that measurement bear the entire burden of the discrepancy?

If all three measurements are equally trustworthy, a particularly elegant solution is:

| Interval | Measured | Correction | Adjusted |
|---|---:|---:|---:|
| A → B | 401 | −1 | 400 |
| B → C | 302 | −1 | 301 |
| A → C | 700 | +1 | 701 |

Now:

\[
400+301=701
\]

Everything is consistent.

But why is distributing the error equally preferable to other possible distributions?

This is where we meet one of the most successful mathematical techniques ever developed.

### The method of least squares

Rather than simply adding up our corrections, we add up their **squares**.

Compare three possible solutions:

| Corrections | Sum of squared corrections |
|---|---:|
| 0, 0, +3 | 9 |
| −2, −1, 0 | 5 |
| −1, −1, +1 | 3 |

The final solution produces the smallest possible sum of squared corrections.

Squaring has the useful property of penalising large individual corrections disproportionately.

One error of three units costs nine.

Three errors of one unit each cost only three.

Under the appropriate statistical assumptions — particularly independent, equally variable, zero-mean Gaussian measurement errors — this least-squares solution is also the most likely explanation of the observations.

The method was published by Adrien-Marie Legendre in 1805 and developed extensively by Carl Friedrich Gauss. Among its earliest important applications was determining astronomical orbits from imperfect observations.

It is now fundamental to everything from satellite navigation to medical statistics.

### But what if one measurement is more reliable?

Suppose you know that the A–C measurement was obtained with a particularly precise instrument, while the other two were less certain.

You should no longer distribute the discrepancy equally.

You should make it mathematically more expensive to alter the measurement you trust most.

That is called **weighted least squares**.

In the limit, if you regard A–C as absolutely reliable, you leave it at 700 and distribute the discrepancy between the other two:

- A → B becomes 399.5.
- B → C becomes 300.5.
- A → C remains 700.

You are not merely finding a consistent arrangement.

You are finding a consistent arrangement that respects what you know about the reliability of your observations.

I suspect that there are aspects of your work in which you have been doing something intellectually similar for decades, without writing down an equation.

---

## 7. An important complication that you, of all people, may have noticed

There is a potential objection to my analogy with temperament.

You know perfectly well that a succession of twelve acoustically pure fifths does not arrive at seven exact octaves.

The difference is the Pythagorean comma:

\[
1200\log_2\left(\frac{(3/2)^{12}}{2^7}\right)
\approx23.46\text{ cents}
\]

So isn't a closed sequence of intervals capable of producing a discrepancy even when every interval is perfectly measured?

Indeed.

And this brings us to a considerably deeper point.

**Not every failure of closure is a measurement error.**

Sometimes the failure is an intrinsic property of the relationships we are trying to impose.

We must distinguish between:

1. An error in an observation.
2. An error in our mathematical model.
3. A genuine incompatibility between the conditions we would like to satisfy.

The Pythagorean comma belongs to the third category when we demand both pure fifths and octave equivalence in a twelve-note system.

The discrepancy cannot be removed by employing a more accomplished tuner.

It requires a decision about how the incompatibility is to be accommodated.

In an ideal mathematical model, twelve-tone equal temperament distributes that particular discrepancy equally among twelve fifths, narrowing each pure fifth by approximately 1.955 cents.

You already know the musical result. What may be new is the wider mathematical perspective:

**Equal temperament can be interpreted as a solution to a constrained least-squares problem in which all twelve fifths are assigned equal importance.**

Minimise the sum of the squared deviations from pure fifths, subject to the condition that the twelve fifths must total exactly seven octaves.

Equal distribution is the solution.

Historical temperaments can likewise be investigated through optimisation, although their actual historical motivations and construction procedures were considerably more varied than this interpretation suggests.

And, of course, a real piano introduces additional complications through inharmonicity and the competing demands of partial coincidences.

But the general mathematical structure survives.

---

## 8. What this has to do with judging other people

Now for a field that appears to have nothing whatsoever to do with piano tuning.

Suppose three people are competing for a position. A selection committee makes the following comparative assessments:

- Alice is preferred to Bernard by four points.
- Bernard is preferred to Claire by three points.
- Alice is preferred to Claire by two points.

If these comparisons represent differences along a single underlying scale of merit, we have a problem.

Alice should be preferred to Claire by seven points, not two.

What should we conclude?

Perhaps the committee has made an error.

But perhaps there is no single scale of merit capable of representing its judgements.

Alice may be more technically capable than Bernard. Bernard may communicate better than Claire. Claire may have better judgement than Alice.

The inconsistency may contain information rather than merely noise.

In 2011, mathematicians Xiaoye Jiang, Lek-Heng Lim, Yuan Yao and Yinyu Ye published a paper applying a mathematical framework called **combinatorial Hodge theory** to precisely this sort of ranking problem.

Their method, commonly called *HodgeRank*, separates pairwise comparison data into a component representable by a consistent global ranking and components containing cyclic inconsistencies.

In effect, it distinguishes between:

- What can be explained by assigning each person a position on a single scale.
- What remains unexplained by any such assignment.

It uses ideas with roots in geometry and topology to investigate the coherence of human preferences.

The same general mathematical machinery can therefore be used to study:

- Differences in elevation.
- Musical intervals.
- Electrical potential.
- Competitive rankings.
- Collective judgements.

The objects change. The underlying structure remains remarkably similar.

---

## 9. A problem for you to carry around today

Imagine that a music school asks you to investigate why a particular piano repeatedly goes out of tune.

The teacher blames the heating.

The caretaker blames the pupils.

The manufacturer blames the room's humidity.

You make a series of observations and establish that the piano is consistently less stable during the heating season.

Does that identify the cause?

Not necessarily.

During the heating season, several things may change together:

- Relative humidity.
- Room temperature.
- Frequency of ventilation.
- Hours of use.
- Temperature differences across the instrument.
- Frequency of school holidays.

If two or more variables always change together, collecting another hundred observations under the same conditions may not distinguish their effects.

What you need is not necessarily **more** observations.

You need observations in which the competing explanations predict different results.

This is the connection between today's graph theory and the design of scientific experiments.

A good experiment is rather like a well-chosen additional check interval.

It is selected because of what it can distinguish.

We'll return to this idea in a future article, when we examine how researchers establish causation rather than mere association.

---

## 10. What I would like you to retain

If you remember only four things from today, let them be these:

1. **Detection is not localisation.** Knowing that something is wrong does not necessarily tell you what is wrong.

2. **Redundancy creates the possibility of verification.** Measurements beyond the minimum necessary to construct an answer allow you to test it.

3. **Independent evidence matters more than the sheer number of observations.** Multiple observations may contain essentially the same information.

4. **An inconsistency may expose a limitation of the model rather than a failure of the observer.** Sometimes reality refuses to fit the structure we have imposed on it.

The last of these is, I think, the most intellectually fertile.

A discrepancy is not simply something to be eliminated. It may be something to be understood.

---

## Sources and further reading

These are sources for the underlying mathematical and scientific ideas. The numerical examples above are constructed for this article.

### 1. Graph theory and independent circuits

Eric W. Weisstein, **“Circuit Rank,”** *Wolfram MathWorld*.

[Read the mathematical definition](https://mathworld.wolfram.com/CircuitRank.html)

A concise reference for the relationship between the number of vertices, edges, connected components and independent circuits.

### 2. Least squares — an accessible mathematical introduction

Gilbert Strang, **“Projection Matrices and Least Squares,”** MIT OpenCourseWare, Linear Algebra, Lecture 16.

[Watch the MIT lecture](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/)

Strang is an unusually gifted mathematical teacher. The algebra becomes more advanced than today's article, but the geometrical interpretation is particularly valuable.

### 3. Weighted least squares

National Institute of Standards and Technology, *Engineering Statistics Handbook*.

[Weighted Least Squares Regression](https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd143.htm)

An explanation of why observations with different degrees of reliability should receive different mathematical weights.

### 4. Musical tuning and the Pythagorean comma

Joe Wolfe, University of New South Wales, **“Note Frequencies and Tuning.”**

[Musical scales, frequencies and tuning](https://www.phys.unsw.edu.au/jw/notes.html)

A physical and mathematical treatment of musical pitch and tuning systems.

### 5. The most intellectually adventurous source

Xiaoye Jiang, Lek-Heng Lim, Yuan Yao and Yinyu Ye (2011), **“Statistical Ranking and Combinatorial Hodge Theory,”** *Mathematical Programming*, 127, 203–244.

[Read the freely available paper](https://arxiv.org/abs/0811.1067) · [Published version](https://doi.org/10.1007/s10107-010-0419-x)

Don't be discouraged by the mathematical notation. I particularly recommend reading the introduction. It is the bridge between today's relatively elementary reasoning and a genuinely sophisticated area of contemporary mathematics.

---

# Your three questions

These aren't intended as a memory test. Each requires you to apply the principle in a slightly different way.

### Question 1 — Independent information

A technician measures the relative positions of nine interconnected points using fourteen pairwise measurements. All nine points belong to one connected network.

**How many independent circuits does the network contain?**

### Question 2 — Locating an error

You have the following five measurements:

| Interval | Measurement |
|---|---:|
| A → B | 301 |
| B → C | 401 |
| A → C | 700 |
| C → D | 299 |
| A → D | 1001 |

You are assured that exactly **one** measurement is incorrect and that the other four are exact.

**Which measurement is incorrect, and what should its correct value be?**

### Question 3 — Distributing uncertainty

Three independently measured intervals are:

| Interval | Measurement |
|---|---:|
| A → B | 403 |
| B → C | 303 |
| A → C | 700 |

All three measurements are considered equally reliable.

**What are the three adjusted interval values that produce a consistent result while minimising the sum of squared corrections?**

---

Send me your three answers, preferably with your reasoning. I'll use them to decide how far we can go next time — particularly whether you're ready to move from the arithmetic of inconsistency into the geometry behind it.
