I'd like to make this a daily intellectual apprenticeship, built around what you already know but not confined to it.

You have an interesting combination of experience: decades of observing the world on foot, a trained ear for birds, practical knowledge of weather and terrain, an interest in language, and a familiarity with the sort of reasoning that makes a good detective novel satisfying. Those are excellent starting points for exploring surprisingly advanced subjects.

We'll venture into biology, mathematics, psychology, history, philosophy, physics, linguistics and other fields — particularly where they intersect.

### How we'll work
- **One substantial article a day**, generally an 8–12-minute read.
- **Just beyond your current understanding.** Neither a collection of trivia nor a university lecture full of unexplained terminology.
- **Real cases and thought experiments**, giving you opportunities to work things out before I explain them.
- **Checkable sources**, including original research whenever practical.
- **Three precise questions** at the end of each article.
- **Adaptive difficulty.** Your answers will help me decide what to introduce next, what to explore more deeply and what you've already mastered.

I'll keep a running curriculum in this conversation to avoid repeating material. I can continue whenever you return, although I can't independently initiate a daily message from this chat. Just say **“Today's article”** to continue.

Let's begin somewhere familiar and see how far it takes us.

---

# The Moving Edge — Day 1
## The mathematics of the bird you didn't hear

*Ornithology × Probability × Scientific reasoning*

**Reading time:** 10 minutes  
**Difficulty:** Intermediate  
**Central question:** How can scientists measure something they cannot reliably observe?

---

### 1. A very ordinary observation with a surprisingly difficult problem

Imagine that part of your delivery route passes a small wooded area.

For several springs, you've heard a Wood Thrush (*Grive des bois*) singing there. You know its distinctive, flute-like song well enough that you wouldn't need to see the bird to identify it.

This year, something has changed.

You pass the woods on Monday morning.

Nothing.

Tuesday.

Nothing.

Wednesday.

Still nothing.

By Friday, you're beginning to wonder whether the thrush has returned this year.

Now consider this question carefully:

**How many mornings would you have to pass those woods without hearing the bird before you could reasonably conclude that it was absent?**

Five? Ten? Twenty?

Your instinct might be to say that it depends on the bird, the weather, the time of day and the surrounding noise.

And you'd be absolutely right.

But scientists have developed a way of turning that instinct into mathematics. In doing so, they've uncovered something important about the nature of evidence itself.

---

## 2. The invisible distinction

There are actually two separate events involved in hearing a bird:

1. The bird must be present.
2. You must detect it.

We tend to combine these events into one because our experience gives us only the final result.

But nature offers four possibilities:

| Reality | Your observation | Interpretation |
|---|---|---|
| Bird present | Heard | Correct detection |
| Bird present | Not heard | False negative |
| Bird absent | Not heard | Correct absence |
| Bird absent | Heard | False positive (misidentification) |

For today's lesson, we'll assume that your identification is perfect. If you hear a Wood Thrush, there really is one there.

That eliminates the fourth possibility.

It does not eliminate the second.

And that second possibility causes an extraordinary amount of trouble in science.

**Not observing something is not necessarily the same as observing its absence.**

This distinction is at the heart of a branch of ecological statistics called *occupancy modelling* — *modélisation de l'occupation* in French.

A landmark paper published in 2002 by ecologist Darryl MacKenzie and his colleagues established an influential method for estimating how many sites a species occupies when detection is imperfect.

The cleverness of their method is that researchers can estimate how much they're missing without first knowing exactly where all the animals are.

We'll discover how shortly.

---

## 3. How much is silence worth?

Let's give our hypothetical Wood Thrush a number.

Suppose that, when the bird is present, you have a **60% probability of detecting it** during a standardized morning visit.

That means you have a 40% probability of missing it.

Perhaps it's feeding quietly. Perhaps a truck passes. Perhaps the bird has moved farther into the woods.

Now suppose you visit on two separate mornings.

What is the probability of missing it both times, assuming it's present and the visits are independent?

Take a moment before reading further.

You have a 40% chance of missing it the first morning and another 40% chance the second morning.

You multiply:

\[
0.40 \times 0.40 = 0.16
\]

That's 16%.

A third morning?

\[
0.40^3 = 0.064
\]

Only 6.4%.

Here's what happens as the visits accumulate.

| Visits | Probability of missing a present bird every time |
|---:|---:|
| 1 | 40% |
| 2 | 16% |
| 3 | 6.4% |
| 4 | 2.56% |
| 5 | 1.024% |
| 6 | 0.410% |
| 7 | 0.164% |
| 8 | 0.066% |

The general formula is surprisingly simple:

\[
P(\text{all misses}\mid\text{present})=(1-p)^n
\]

Where:

- \(p\) is the probability of detection during one visit.
- \(n\) is the number of visits.
- The vertical line means *given that*.

After five mornings of silence, you might be tempted to say:

> There's only about a 1% chance that the bird is still there.

**And that would be a mistake.**

A very interesting mistake.

---

## 4. The trap that catches even intelligent people

Look closely at these two questions:

**Question A:** If the bird is present, what is the probability that I won't hear it?

**Question B:** If I haven't heard the bird, what is the probability that it's present?

They sound almost identical.

Mathematically, they're quite different.

Consider another example.

What is the probability that someone who delivers mail regularly walks long distances?

Probably fairly high, particularly for someone with a walking route.

Now reverse it.

What is the probability that someone who regularly walks long distances delivers mail?

Almost certainly much lower.

The direction of the question matters.

This is called **conditional probability** (*probabilité conditionnelle*).

Confusing the two directions is sometimes called the *inverse probability fallacy*. It has contributed to errors in medical diagnosis, criminal trials, scientific research and everyday decision-making.

To answer Question B about our thrush, we need one more piece of information.

**How likely was the bird to be there before we started listening?**

---

## 5. Enter Reverend Bayes

Thomas Bayes was an English Presbyterian minister and mathematician who died in 1761.

Two years after his death, a paper containing his work on probability was published by the Royal Society.

His ideas eventually became the foundation of what we now call **Bayesian reasoning**.

Its central principle is that evidence should modify our existing knowledge in proportion to how surprising that evidence would be under competing explanations.

Let's apply it without starting with a complicated equation.

Imagine 1,000 woodland sites similar to yours.

Based on previous research, Wood Thrushes occupy 80% of them.

We therefore begin with:

- 800 occupied sites.
- 200 unoccupied sites.

At each occupied site, you have a 60% chance of detecting the bird during one visit.

After one morning, the expected results are:

| Actual situation | Heard | Not heard |
|---|---:|---:|
| 800 occupied sites | 480 | 320 |
| 200 unoccupied sites | 0 | 200 |
| **Total** | **480** | **520** |

Now concentrate exclusively on the 520 silent sites.

At 320 of them, a bird is actually present.

Therefore:

\[
\frac{320}{520}=61.5\%
\]

**After one silent morning, there's still a 61.5% probability that an otherwise representative site is occupied.**

Even though you heard absolutely nothing.

Let's repeat the observation.

| Consecutive silent visits | Probability bird is still present |
|---:|---:|
| Before visiting | 80% |
| 1 | 61.54% |
| 2 | 39.02% |
| 3 | 20.38% |
| 4 | 9.29% |
| 5 | 3.94% |
| 6 | 1.61% |
| 7 | 0.65% |

Notice that after five mornings, the answer is **3.94%**, not 1.024%.

The 1.024% was the probability of five missed detections **given that the bird was present**.

The 3.94% is the probability of the bird being present **given five missed detections**.

You've just worked through Bayes' theorem using ordinary arithmetic.

---

## 6. How scientists count birds they never find

Now we come to the particularly ingenious part.

I've been giving you a detection probability of 60%.

But where did that number come from?

In reality, scientists don't normally know how many birds they fail to detect. If they knew that, much of the original problem would disappear.

So how can they estimate it?

Imagine you're conducting a survey of 100 woodland sites. You visit each site twice within a short period.

You record the results using a simple code:

- **11** — detected on both visits.
- **10** — detected only on the first visit.
- **01** — detected only on the second visit.
- **00** — never detected.

Your hypothetical results are:

| Detection history | Number of sites |
|---|---:|
| 11 | 20 |
| 10 | 20 |
| 01 | 20 |
| 00 | 40 |
| **Total** | **100** |

At first glance, the bird appears to occupy 60% of the sites, because you detected it somewhere in 60 of them.

But look more closely.

On your first visit, you heard the bird at 40 sites.

Those 40 sites are particularly valuable because you **know** they were occupied.

When you returned, you detected the bird at only 20 of those 40 sites.

That suggests a detection probability of:

\[
\frac{20}{40}=50\%
\]

Now, if a present bird has a 50% probability of being detected on each visit, its probability of being missed twice is:

\[
0.5 \times 0.5=0.25
\]

Therefore, two visits should detect approximately 75% of the occupied sites.

You detected birds at 60 sites.

If 60 represents 75% of the occupied sites, then the estimated number of occupied sites is:

\[
\frac{60}{0.75}=80
\]

### The result

| Measurement | Sites |
|---|---:|
| Sites surveyed | 100 |
| Sites where birds were detected | 60 |
| Estimated sites actually occupied | 80 |
| Estimated occupied sites missed entirely | 20 |

You have just inferred the existence of birds at approximately 20 sites where nobody heard a single bird.

You don't know which 20 of the 40 silent sites they are.

But you have a defensible estimate of how many there are.

That is a profound scientific achievement: **knowledge about a population can be more precise than knowledge about its individual members.**

This simplified example assumes stable occupancy, independent visits, equal detection probabilities and no identification errors. Actual occupancy models can accommodate much more complicated situations and quantify uncertainty around their estimates.

---

## 7. Where your experience might make you a better scientist

There's an important weakness in everything we've calculated so far.

We've assumed that observations are independent.

But consider your own routine.

You walk approximately the same route at approximately the same time of day. A particular wooded section might always be reached after the morning peak in birdsong.

Imagine these two observers:

**Observer A**
- Walks past a woodland at 11:30 every morning for ten consecutive days.

**Observer B**
- Visits the woodland on ten occasions at different times, under suitably varied conditions.

Both spend the same amount of time listening.

Are their ten observations equally informative?

Not necessarily.

If the bird in question sings primarily around dawn, Observer A may repeatedly encounter the same obstacle to detection.

The problem isn't insufficient effort. It's that the effort is being repeated under conditions that may be systematically uninformative.

There are actually two issues here:

- **Unequal detectability:** some observation conditions make detection less likely than others.
- **Dependence:** successive observations may share circumstances that make their outcomes correlated.

A bird temporarily staying in a distant part of its territory, for instance, might remain there for several consecutive visits.

This is why researchers record information such as:

- Time since sunrise.
- Temperature.
- Wind speed.
- Background noise.
- Observer identity.
- Date within the breeding season.
- Vegetation density.
- Duration of observation.

These aren't merely administrative details. They're potential explanations for why an animal that is present goes undetected.

Your 27 years of experience walking outdoors give you something that a beginning statistician might lack: a practical understanding of how dramatically observation conditions can change while the underlying environment appears to remain the same.

---

## 8. What this has to do with medical tests

Let's leave the woods entirely.

Imagine a medical screening test that:

- Detects 99% of people who have a particular disease.
- Correctly clears 95% of people who don't have it.

The disease affects one person in every hundred.

You receive a positive result.

What is the probability that you actually have the disease?

Many people instinctively answer 99%, or perhaps 95%.

Let's examine 10,000 people.

| Reality | Positive test | Negative test |
|---|---:|---:|
| 100 people with disease | 99 | 1 |
| 9,900 people without disease | 495 | 9,405 |

There are 594 positive results.

Only 99 belong to people who actually have the disease.

\[
\frac{99}{594}=16.67\%
\]

Despite the apparently excellent test, a randomly selected person who tests positive in this hypothetical population has only about a **one-in-six probability** of having the disease.

The underlying prevalence matters enormously.

The same mathematical architecture governs both situations:

| Ornithology | Medicine |
|---|---|
| Bird is present | Disease is present |
| Bird is heard | Test is positive |
| Detection probability | Test sensitivity |
| Misidentification | False positive |
| Occupancy rate | Disease prevalence |

Once you understand the underlying structure, you don't need to learn the principle twice.

You can transport it from one field to another.

That ability to transport knowledge is one of the skills I want us to cultivate.

---

## 9. What Inspector Gamache might appreciate

Detective fiction frequently turns on an absence.

Nobody heard a scream.

No fingerprints were recovered.

A witness didn't see the suspect leave.

The dog didn't bark.

But the importance of missing evidence depends on how likely that evidence would have been to appear in the first place.

Imagine two situations:

- A suspect claims to have walked through a brightly illuminated entrance monitored by three functioning cameras. None recorded the suspect.
- A suspect claims to have crossed an unlit field during a snowstorm. A distant witness didn't see anyone.

Both contain negative observations.

They clearly do not carry the same evidential weight.

This brings us to a more sophisticated version of a familiar saying.

You've probably heard:

> Absence of evidence is not evidence of absence.

It's memorable, but mathematically incomplete.

A much better formulation is:

**Absence of evidence is evidence of absence to the extent that evidence would have been expected if the thing were present.**

Silence from a normally conspicuous bird is informative.

Silence from a secretive, rarely vocal bird may tell you almost nothing.

The absence of footprints in freshly fallen snow can be powerful evidence. Their absence on dry pavement is hardly evidence at all.

The observation is the same.

The detection probability changes everything.

---

## 10. A small experiment for your own route

You don't need to wait until spring to start thinking this way.

Choose a familiar winter species that regularly occurs somewhere along your route — perhaps a Black-capped Chickadee (*Mésange à tête noire*), a White-breasted Nuthatch (*Sittelle à poitrine blanche*) or a Downy Woodpecker (*Pic mineur*).

Choose one reasonably well-defined observation area.

For ten working days, make a simple record without changing your usual routine or distracting yourself from traffic or footing.

| Day | Detected (1/0) | Approx. time | Wind | Background noise |
|---|---:|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| … | | | | |
| 10 | | | | |

A detection can be visual or auditory, provided you use the same rule throughout.

Don't worry about producing scientifically publishable results. Ten observations at one site cannot establish all the quantities we've discussed.

Instead, pay attention to how your interpretation of silence changes.

Is a nondetection on a windy morning as persuasive as a nondetection on a calm one?

You'll be observing not just the bird, but **the reliability of your own process of observation**.

That is the beginning of a much deeper kind of scientific thinking.

---

# The knowledge to take away

You should leave today's article with four concepts:

| Concept | Meaning |
|---|---|
| **Detectability** — *détectabilité* | The probability of observing something that is present. |
| **Occupancy** — *occupation* | The probability or proportion of sites where a species is present. |
| **Conditional probability** — *probabilité conditionnelle* | The probability of one event given knowledge of another. |
| **Bayesian updating** — *mise à jour bayésienne* | Revising a probability as new evidence becomes available. |

And one question worth carrying into almost every field of knowledge:

> **If my explanation were true, how likely would I have been to observe what I just observed?**

That's a much more powerful question than simply asking whether an observation is consistent with an explanation.

---

## Sources and further reading

These are genuine research publications and educational resources. The numerical examples in today's article are constructed teaching examples, not reported measurements of Wood Thrush detectability.

### 1. The foundational occupancy modelling paper

MacKenzie, D. I., et al. (2002). *Estimating Site Occupancy Rates When Detection Probabilities Are Less Than One.* **Ecology**, 83(8), 2248–2255.

The scientific foundation for estimating occupancy from repeated surveys with imperfect detection.

[Read the original research paper — DOI](https://doi.org/10.1890/0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2)

### 2. How birdsong detection is affected by observation conditions

Simons, T. R., et al. (2007). *Experimental Analysis of the Auditory Detection Process on Avian Point Counts.* **The Auk**, 124(3), 986–999.

Particularly relevant to someone who identifies birds by ear. The researchers experimentally investigated factors affecting observers' ability to detect bird vocalizations.

[Read the research paper — Oxford Academic](https://doi.org/10.1093/auk/124.3.986)

### 3. Why natural numbers make Bayesian reasoning easier

Gigerenzer, G., & Hoffrage, U. (1995). *How to Improve Bayesian Reasoning Without Instruction: Frequency Formats.* **Psychological Review**, 102(4), 684–704.

This research explains why I used 1,000 woodland sites and 10,000 patients rather than immediately presenting you with abstract probability equations.

[Read the research paper — DOI](https://doi.org/10.1037/0033-295X.102.4.684)

### 4. The original work of Thomas Bayes

Bayes, T. (1763). *An Essay Towards Solving a Problem in the Doctrine of Chances.* **Philosophical Transactions of the Royal Society**, 53, 370–418.

A remarkable opportunity to see the historical origins of an idea that now influences everything from ecology to artificial intelligence.

[Original publication — Royal Society](https://doi.org/10.1098/rstl.1763.0053)

### 5. The bird at the centre of today's lesson

Cornell Lab of Ornithology — Wood Thrush.

Includes recordings, identification, behaviour and habitat information.

[Wood Thrush — All About Birds](https://www.allaboutbirds.org/guide/Wood_Thrush/overview)

---

# Your three questions — Day 1

These are designed to test understanding rather than memory. You can use a calculator. All the necessary information is in the article.

### Question 1 — The silent owl

A Northern Saw-whet Owl (*Petite Nyctale*) is known to be present in a woodland. On any given survey, the probability of detecting it is 30%.

Assuming independent surveys and unchanged conditions, **what is the probability, expressed as a percentage, that you will fail to detect it on all four surveys?**

### Question 2 — The missing population

Researchers survey 200 woodland sites twice.

The probability of detecting a particular species during any independent visit to an occupied site is 50%.

They detect the species at least once at 105 different sites.

Assuming stable occupancy and no false identifications, **what is the estimated total number of occupied sites, including those where the species was never detected?**

### Question 3 — The detective's mistake

A bird species occupies 20% of the woodlands in a region.

When it is present, you have an 80% chance of hearing it during a single visit. You never misidentify another species as this one.

You visit one randomly selected woodland and hear nothing.

**What is the probability that the bird is nevertheless present?**

- **A.** 4.76%
- **B.** 20%
- **C.** 16%
- **D.** 80%

---

*Your answers will help me calibrate the next article. In particular, the third question will tell me whether you're ready to move beyond conditional probability into a more advanced form of reasoning.*

**Day 1 — The mathematics of imperfect observation.**  
*Curriculum begun.*
