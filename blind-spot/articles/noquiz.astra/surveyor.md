I like this idea. I'd like to make this a kind of **personal, interdisciplinary education that grows with you**, rather than a series of articles containing interesting but disconnected facts.

Vygotsky's *Zone of Proximal Development* (ZPD) is the space between what you can accomplish independently and what you can accomplish with appropriate guidance. That's where we'll aim to spend most of our time.

You already have a substantial foundation in applied mathematics, spatial reasoning, engineering, measurement and practical problem-solving. I'll use those as bridges into subjects you may not have studied formally.

Sometimes we'll begin with surveying and end up in neuroscience. Sometimes we'll begin with climbing and end up in materials science. Sometimes we'll explore economics, philosophy, literature, human behaviour or the mathematics behind seemingly ordinary things.

### How we'll do this

- **Start with familiar ground.** Something you already understand intuitively or professionally.
- **Introduce a conceptual stretch.** An idea that requires a little intellectual effort.
- **Build scaffolding.** Examples, analogies, diagrams and questions that help you reach the idea yourself.
- **Remove the scaffolding.** Give you a problem where you must apply the idea independently.
- **Connect disciplines.** Explore where else the same principle operates.
- **Adapt.** Your answers, questions and disagreements will help me calibrate subsequent articles.
- **Maintain a learning record.** I'll track the concepts we've covered in our available conversation history, distinguish exposure from mastery, and avoid unnecessary repetition.

I'll use real, checkable sources, prioritising academic publications, textbooks, universities and original research.

One practical limitation: I can't independently initiate a new conversation every morning from this chat. But you can simply write **“Today's article”**, and we'll continue the series. Keeping this conversation going will also help preserve our learning record.

Let's begin.

---

# The Moving Edge — Day 1
## When every measurement is wrong, where is the truth?

*25 December 2026*

**Fields:** Surveying · Statistics · Information science · Philosophy of knowledge  
**Reading time:** 10–12 minutes  
**Difficulty:** 3/5 — familiar foundations, unfamiliar implications  
**Central idea:** The difference between detecting an error and knowing where it is.

---

## 1. A problem you might encounter tomorrow

Imagine you're surveying a new housing development.

You establish three benchmarks, A, B and C, and perform differential levelling between them.

Your observations are:

| From → To | Observed height difference |
|---|---:|
| A → B | +2.146 m |
| B → C | +1.583 m |
| C → A | −3.717 m |
| **Closure** | **+0.012 m** |

You have a 12 mm misclosure.

Nothing particularly extraordinary so far.

Assume the three observations have equal precision and independent random errors. You might distribute the misclosure equally, applying a correction of −4 mm to each observation.

| Observation | Measured | Adjusted |
|---|---:|---:|
| A → B | +2.146 | +2.142 |
| B → C | +1.583 | +1.579 |
| C → A | −3.717 | −3.721 |
| **Sum** | **+0.012** | **0.000** |

The network now closes perfectly.

But here's the question I want you to stop and consider:

**What evidence do you actually have that each measurement contained exactly 4 mm of error?**

Perhaps the first two measurements were perfect and the third contained the entire 12 mm.

Perhaps the errors were:

- +15 mm
- −8 mm
- +5 mm

Perhaps they were:

- −20 mm
- +7 mm
- +25 mm

Every one of these explanations produces the same misclosure.

There are infinitely many possible combinations.

Yet you selected one.

Why?

And, more importantly, what exactly have you discovered when you finish adjusting a network?

---

## 2. Least squares is a statement about what you believe

You probably encountered least-squares adjustment during your engineering degree. You may have worked with expressions such as:

\[
\hat{x}=(A^TPA)^{-1}A^TPl
\]

But let's temporarily forget the matrices and examine what lies underneath them.

Suppose we express our three corrections in millimetres.

We know that:

\[
v_1+v_2+v_3=-12
\]

There are infinitely many solutions to this equation.

Least squares adds another requirement:

\[
\text{Minimise } S=v_1^2+v_2^2+v_3^2
\]

Consider three possible solutions:

| Corrections (mm) | Sum of corrections | Sum of squares |
|---|---:|---:|
| −12, 0, 0 | −12 | 144 |
| −6, −6, 0 | −12 | 72 |
| −4, −4, −4 | −12 | 48 |

The third solution wins.

Not because we have evidence that those were the actual errors, but because it requires the smallest combined squared correction.

Now comes the deeper question.

### Why squares?

Why not minimise the sum of absolute corrections?

\[
|v_1|+|v_2|+|v_3|
\]

Under that criterion, all three solutions above are equally good.

Why not use fourth powers? Why not penalise large errors even more heavily?

The answer takes us from surveying into probability theory.

If measurement errors are independent, normally distributed, centred on zero and have equal variance, then minimising the sum of squared corrections is mathematically equivalent to finding the maximum-likelihood estimate of the unknown parameters.

In other words, under those assumptions, you're selecting the parameter values that make the observations most likely.

The normal distribution has the form:

\[
p(e)=\frac{1}{\sigma\sqrt{2\pi}}
e^{-\frac{e^2}{2\sigma^2}}
\]

Notice the square in the exponent.

When you multiply the probabilities of independent observations and take the logarithm, those squared terms become a sum.

That familiar least-squares criterion emerges naturally.

Normality isn't required for every useful property of least squares, but it provides this particular probabilistic interpretation.

**The adjustment is not simply a geometric operation. It is an inference based on a model of how the world produces errors.**

And if your model of the errors is wrong, your adjustment may be mathematically impeccable and practically misleading.

**Source:** [NIST — Least Squares Fitting](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm)

---

## 3. What happens when the error is not random?

Imagine that the real cause of your 12 mm misclosure was a poorly seated levelling staff during the third observation.

The actual observation errors were:

| Observation | Actual error |
|---|---:|
| A → B | 0 mm |
| B → C | 0 mm |
| C → A | +12 mm |

Your adjustment applies −4 mm to every observation.

What happens?

| Observation | Original error | Applied correction | Remaining error |
|---|---:|---:|---:|
| A → B | 0 | −4 | −4 |
| B → C | 0 | −4 | −4 |
| C → A | +12 | −4 | +8 |

You have just:

- Introduced errors into two previously correct observations.
- Reduced, but not eliminated, the original error.
- Produced a network with perfect mathematical closure.

This is one of the most important distinctions in measurement science:

> **Internal consistency is not the same thing as external accuracy.**

A network can close perfectly and still be wrong.

A CAD drawing can be geometrically consistent and still place a boundary in the wrong location.

A scientific theory can be internally coherent and still fail to describe reality.

A person can have a perfectly consistent explanation for their behaviour and still misunderstand their own motives.

Consistency is valuable. But consistency alone does not establish truth.

---

## 4. Can we design a network that tells us where the error is?

Let's make the problem more interesting.

Instead of three benchmarks, suppose you have four.

```text
             B
            / \
           /   \
          /     \
         A-------C
          \     /
           \   /
            \ /
             D
```

You measure five directed height differences:

- A → B
- B → C
- C → A
- A → D
- D → C

You can construct two independent loop conditions:

**Upper loop:**

\[
w_1=AB+BC+CA
\]

**Lower loop:**

\[
w_2=AD+DC+CA
\]

Suppose the results are:

| Loop | Misclosure |
|---|---:|
| Upper | +12 mm |
| Lower | +12 mm |

Before reading further, look at the diagram.

**If exactly one observation contains a significant error and ordinary measurement noise is negligible, which observation would you investigate first?**

Think about it for a moment.

---

The answer is **C → A**.

Why?

Because it is the only observation shared by both loops.

An error in AB affects only the upper loop. An error in AD affects only the lower loop. But an error in CA affects both.

You have obtained information about the *location* of an error without directly observing the error itself.

You inferred its location from the pattern of its consequences.

This is a small example of a much larger scientific idea:

## The structure of a system determines what can be known about it.

Let's make that visible.

Suppose each observation, in turn, contains a +12 mm error.

| Faulty observation | Upper closure | Lower closure |
|---|---:|---:|
| AB | +12 | 0 |
| BC | +12 | 0 |
| CA | +12 | +12 |
| AD | 0 | +12 |
| DC | 0 | +12 |

Each error generates a **signature**.

CA has a unique signature.

But AB and BC have identical signatures.

So do AD and DC.

That means that even with perfectly calculated closures and no random noise, you cannot distinguish an error in AB from an equal error in BC using these two conditions alone.

This is not a limitation of your instrument.

It is not a limitation of your calculation method.

It is a limitation of the information contained in your network.

No amount of computational power can recover information that the observations do not contain.

**Source:** [MIT OpenCourseWare — Graphs, Networks and Incidence Matrices](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/graphs-networks-incidence-matrices/)

---

## 5. Three concepts worth separating

In geodetic network design and statistical fault diagnosis, it is useful to distinguish three questions.

### Detectability

*Can I tell that something has gone wrong?*

Your original triangular network can detect a single nonzero gross error through its misclosure, assuming negligible background noise.

### Identifiability

*Can I determine which observation is responsible?*

Your triangular network cannot do this from closure alone.

Your four-benchmark network can distinguish some faults, but not all of them.

### Estimability

*Can I determine the numerical value of the quantity I'm interested in?*

For example, can you determine the elevation of B relative to A? Can you determine its absolute elevation without fixing a datum?

These are different properties.

You can have a system in which an error is detectable but not identifiable.

You can have a system in which relative quantities are estimable but absolute quantities are not.

You can even have serious errors that are completely undetectable internally.

Consider a network whose entire elevation datum is 25 cm too high.

Every relative height difference may be correct.

Every loop may close.

Every residual may be small.

Yet every reported absolute elevation is wrong by 25 cm.

The network cannot detect a translation of its own datum from relative measurements alone.

This is closely related to the study of **geodetic network reliability**, developed substantially through the work of Dutch geodesist Willem Baarda at Delft.

Given your interest in pursuing a master's programme in Delft, this is an especially relevant intellectual path for you.

**Source:** W. Baarda (1968), [*A Testing Procedure for Use in Geodetic Networks* — Netherlands Geodetic Commission](https://scholar.google.com/scholar?q=W.+Baarda+1968+A+Testing+Procedure+for+Use+in+Geodetic+Networks) (publication search).

---

## 6. A surprising connection: how computers protect information

Now let's leave surveying altogether.

Imagine you're transmitting a binary message:

```text
1 0 1 1
```

During transmission, one bit might change.

How can the receiver know whether the message arrived correctly?

One solution is to add a parity bit.

```text
1 0 1 1 | 1
```

There are now four ones, an even number.

If one bit changes:

```text
1 0 0 1 | 1
```

There are now three ones.

The receiver knows that something is wrong.

But which bit changed?

The parity check cannot tell you.

Sound familiar?

It's your three-benchmark levelling loop.

You have enough redundancy to detect an error, but not enough structure to identify it.

In 1950, mathematician Richard Hamming published a remarkable solution to this problem.

Instead of using one parity check, he designed several overlapping parity checks so that a single error in each possible position would produce a unique pattern of failed checks.

For a seven-bit Hamming code, the signatures can be represented like this:

| Faulty bit | Check 1 | Check 2 | Check 3 |
|---|---:|---:|---:|
| 1 | 1 | 0 | 0 |
| 2 | 0 | 1 | 0 |
| 3 | 1 | 1 | 0 |
| 4 | 0 | 0 | 1 |
| 5 | 1 | 0 | 1 |
| 6 | 0 | 1 | 1 |
| 7 | 1 | 1 | 1 |

A 1 indicates a failed parity check.

Every row is unique.

If checks 1 and 3 fail while check 2 passes, the receiver knows that bit 5 is the culprit, assuming a single-bit error.

It can even correct it.

Compare that with your surveying network:

| Faulty observation | Upper loop | Lower loop |
|---|---:|---:|
| AB | 1 | 0 |
| BC | 1 | 0 |
| CA | 1 | 1 |
| AD | 0 | 1 |
| DC | 0 | 1 |

You are looking at two versions of a fundamentally similar problem.

One operates using binary arithmetic. The other uses real-valued measurements and statistical uncertainty. Their detailed mathematics differs, but the underlying structural principle is shared.

**Design overlapping constraints so that different failures have distinguishable consequences.**

A surveying engineer and a telecommunications engineer are, in this respect, solving versions of the same intellectual problem.

**Original research:** R. W. Hamming (1950), [Error Detecting and Error Correcting Codes](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x), *Bell System Technical Journal*, 29(2), 147–160.

---

## 7. A connection to medicine

Here's something you could discuss with Yazan.

Imagine a patient has:

- Fever
- Fatigue
- Elevated inflammatory markers

These findings might indicate an infection. But they could also be consistent with several inflammatory or autoimmune conditions.

Now imagine ordering another test that produces essentially the same pattern of evidence.

You may have more measurements, but you might not have substantially improved your ability to distinguish between the competing diagnoses.

A more useful test might be one that behaves differently under the various possible conditions.

The best next test is not necessarily the one that confirms what you already suspect.

It might be the one that most effectively separates the remaining explanations.

This is related to a field called **optimal experimental design**, and to the information-theoretic idea of expected information gain.

The same applies to your work.

If you're investigating a 40 cm discrepancy between neighbouring property boundaries, taking another exceptionally precise observation from the same control point may not resolve anything if the control point itself is the source of the disagreement.

An independent connection to another verified reference might be far more informative.

Even if that measurement is slightly less precise.

Which leads us to a principle worth remembering:

> **The value of a measurement depends not only on its precision, but also on what uncertainty it can eliminate.**

**Further reading:** D. V. Lindley (1956), [On a Measure of the Information Provided by an Experiment](https://doi.org/10.1214/aoms/1177728069), *The Annals of Mathematical Statistics*, 27(4), 986–1005.

---

## 8. The intellectual trap: more data does not necessarily mean more knowledge

Suppose you measure a horizontal distance 100 times using the same total station.

Your measurements vary slightly around:

\[
100.000\text{ m}
\]

The standard deviation of an individual observation is 3 mm.

Assuming independent random errors, the standard deviation of the mean becomes:

\[
\sigma_{\bar{x}}=\frac{\sigma}{\sqrt{n}}
\]

Therefore:

\[
\sigma_{\bar{x}}=\frac{3}{\sqrt{100}}
=0.3\text{ mm}
\]

An impressive result.

But suppose your instrument has an uncorrected additive error of +8 mm.

The true distance is 99.992 m.

Your repeated observations will converge with increasing precision towards the wrong value.

You might report a random standard uncertainty of 0.3 mm while overlooking an 8 mm bias.

If you repeat the measurement 10,000 times, your random standard uncertainty falls to 0.03 mm.

The bias remains.

You have become exceptionally precise about something that is wrong.

This is why independence, calibration, uncertainty modelling and external checks matter so much.

And it has implications well beyond engineering.

- Reading 20 news articles that all derive from the same original report is not equivalent to having 20 independent sources.
- Asking ten people who learned a rumour from one another does not provide ten independent confirmations.
- Training a predictive model on a larger but systematically biased dataset does not necessarily remove that bias.
- Repeating an experiment with the same unnoticed methodological defect can reproduce the same wrong conclusion.

The important question is not merely:

**How much evidence do I have?**

It is also:

**How many genuinely independent ways do I have of being wrong?**

**Sources:**

- [NIST — Essentials of Expressing Measurement Uncertainty](https://physics.nist.gov/cuu/Uncertainty/)
- [BIPM — Guide to the Expression of Uncertainty in Measurement (GUM)](https://www.bipm.org/en/committees/jc/jcgm/publications)

---

# Your thinking exercises

This is where I'd like you to do some of the intellectual work. Don't worry about producing textbook answers. I'm more interested in your reasoning.

## Exercise 1 — The network designer

**Difficulty: ★★☆☆☆**

Return to our four-benchmark network.

```text
             B
            / \
           /   \
          /     \
         A-------C
          \     /
           \   /
            \ /
             D
```

You're allowed to measure **one additional height difference** between two existing benchmarks.

Which observation would you choose to make the network capable of distinguishing a single gross error in any of the original five observations?

Why?

Try to demonstrate your answer by constructing additional loop conditions.

*Hint: Think about Hamming's error signatures rather than simply increasing the number of observations.*

---

## Exercise 2 — The suspicious boundary

**Difficulty: ★★★☆☆**

Two neighbouring landowners disagree about a boundary by 40 cm.

You locate the original survey control points and independently reconstruct the boundary from the registered coordinates.

Your results agree with the previous surveyor's results within 8 mm.

The neighbour insists that both surveys are wrong.

You discover that both surveys used the same pair of control monuments.

Answer these questions:

1. What exactly have you confirmed?
2. What have you **not** confirmed?
3. What additional evidence would have the greatest value in resolving the discrepancy?
4. Under what circumstances could both surveyors have performed their work competently and still obtained the same incorrect boundary?

Consider the distinction between measurement accuracy, control integrity and the legal definition of a boundary.

---

## Exercise 3 — The philosophical problem

**Difficulty: ★★★★☆**

Suppose two competing explanations, A and B, predict exactly the same outcome for every observation you have made so far.

You have the resources to conduct only one more experiment.

Would you prefer:

- **Experiment X:** Extremely precise, but both explanations predict almost the same result.
- **Experiment Y:** Less precise, but the explanations predict substantially different results.

Is Y necessarily better?

Can you formulate a mathematical quantity that would help you decide between them?

*Hint: Consider the separation between the predicted results relative to the expected measurement uncertainty.*

You don't need to know an established formula. Try to invent one.

---

## Exercise 4 — A personal challenge

**Difficulty: Open-ended**

Think of something outside surveying that you currently believe with considerable confidence.

It could concern health, climbing, politics, economics, relationships, productivity or your own abilities.

Now ask yourself:

- What observations support this belief?
- Are those observations genuinely independent?
- Could a different explanation produce the same observations?
- What observation would distinguish the explanations?
- Have I been collecting confirmations when I should have been designing tests?

You don't have to share the belief itself if it's personal. I'm interested in whether applying today's framework changes how you think about it.

---

# What I want you to retain

If you forget all the equations from today, retain these five distinctions.

| Concept | What it means |
|---|---|
| **Precision** | How closely repeated measurements agree. |
| **Accuracy** | How closely a measurement agrees with the reference or true value. |
| **Redundancy** | Observational information beyond what is minimally needed to solve the model. |
| **Detectability** | Whether an error can be recognised through its observable consequences. |
| **Identifiability** | Whether competing explanations or error sources can be distinguished. |

And one overarching principle:

**Knowledge grows not simply by accumulating observations, but by finding observations that distinguish between competing explanations.**

That principle belongs as much to engineering as it does to science, medicine and everyday reasoning.

---

# Your learning record — Day 1

| Area | Current assessment |
|---|---|
| Engineering mathematics | Established foundation |
| Surveying and spatial reasoning | Established foundation |
| Least-squares adjustment | Presumed prior exposure |
| Probabilistic interpretation of least squares | Introduced; mastery untested |
| Geodetic network reliability | Introduced |
| Detectability versus identifiability | Introduced |
| Error-correcting codes | Introduced through analogy |
| Experimental design | Introduced conceptually |
| Information theory | Initial bridge established |
| Independent application | Awaiting your reasoning |

### Possible next edges

Depending on how you respond, we could move towards:

- **Bayesian reasoning:** How much should a new observation change your mind?
- **Information theory:** Can uncertainty be measured as precisely as distance?
- **Inverse problems:** How can we reconstruct something we cannot observe directly?
- **Biomechanics:** Why a small change in finger position can dramatically change the load on a climbing pulley.
- **Urban economics:** Why the construction of a new road can make traffic worse.
- **Philosophy of science:** What would it actually take to prove that a theory is wrong?

I won't commit to a rigid syllabus. The point is to follow the moving edge of your understanding, not to march through a predetermined textbook.

---

**For today, I'd particularly like you to attempt Exercises 1 and 3.** They will tell me more about where your current intellectual edge lies than a self-assessment of your mathematical ability would.

And one calibration question:

**Which part of today's article felt genuinely new to you, rather than simply a different explanation of something you already understood?**

Your answer will help me decide not only what to write next, but how far to push you.
