I'd like to make this a kind of personal, continuing education for you — one that respects the considerable knowledge you've acquired through experience, but takes you into territories you might not otherwise encounter.

I'll draw from medicine, mathematics, ecology, agriculture, engineering, history, linguistics, economics, philosophy and other fields. Sometimes we'll begin with something you know intimately and travel somewhere unexpected. Other times, we'll start somewhere unfamiliar and discover that you already possess some of the tools needed to understand it.

I'll use your answers to judge when to increase the difficulty, when to approach something from another direction, and when you're ready to connect two previously separate ideas.

**One practical limitation:** I can't initiate a new conversation or automatically deliver an article each morning from here. But whenever you write **“Today's article”**, I'll continue the series, using our available conversation history to track what we've covered and how you're progressing.

Let's begin.

---

# The Moving Edge — Day 1
## How to count the things you never saw

*Friday, 25 December 2026 · Approximately 10 minutes*

**Fields:** Epidemiology, ecology, probability and scientific reasoning  
**Central concept:** Imperfect detection  
**Difficulty:** 3/5 — conceptual reasoning with a little mathematics

---

### 1. A problem from the six villages

Imagine that the regional health office asks you a seemingly straightforward question:

> How many pregnant women are currently living in the six villages served by your health post?

You consult your records. There are 32.

But you know immediately that 32 is not necessarily the answer.

Some women haven't yet attended their first prenatal consultation. Some may be staying temporarily with relatives. Others may not have disclosed their pregnancy.

Now imagine that an independent team of community health workers visits households in the same villages during the same short period.

They identify 30 pregnant women.

When you compare the two lists, you discover something interesting:

- 20 women appear on both lists.
- 12 appear only in your records.
- 10 appear only on the community workers' list.

You have now identified 42 distinct women.

But the most interesting question remains unanswered:

**How many women appear on neither list?**

At first glance, this seems impossible to determine. How could information about people you have observed tell you anything about people nobody observed?

Yet there is a way to estimate it.

And it comes, in part, from people who were trying to count animals.

---

## 2. The ecologist's trick

Imagine a lake containing an unknown number of fish.

An ecologist catches 100 fish, marks them harmlessly and releases them.

After allowing enough time for the fish to mix, she catches another 100.

Of these, 25 carry the original mark.

Pause here before reading further.

*If approximately one-quarter of the fish in the second catch are marked, and there are 100 marked fish in the entire lake, approximately how many fish must there be?*

The answer is 400.

The reasoning is beautifully simple.

If the second catch is representative of the lake, the proportion of marked fish in that catch should resemble the proportion of marked fish in the entire population.

Therefore:

\[
\frac{25}{100} \approx \frac{100}{N}
\]

Where \(N\) is the unknown population.

Rearranging:

\[
N \approx \frac{100\times100}{25}=400
\]

This method is called **capture–recapture estimation**, specifically the Lincoln–Petersen estimator.

The remarkable thing is not that we have counted fish.

It is that we have used the **overlap between two incomplete observations to estimate something absent from both**.

---

## 3. Something counterintuitive about agreement

Consider three different results from the same lake experiment.

| First catch | Second catch | Marked fish recaptured | Estimated population |
|---:|---:|---:|---:|
| 100 | 100 | 50 | 200 |
| 100 | 100 | 25 | 400 |
| 100 | 100 | 10 | 1,000 |

Notice what happens.

The fewer marked fish you encounter on the second occasion, the larger your estimate of the population becomes.

Why?

Because if you keep encountering new individuals, it suggests that the pool of individuals available to encounter is large.

Conversely, if you repeatedly encounter the same individuals, you may have already observed a substantial proportion of the population.

This gives us our first important insight:

> **The degree of overlap between independent observations contains information about what remains unseen.**

The word *independent*, however, will soon cause us trouble.

---

## 4. Back to the villages

Let's return to our hypothetical pregnancy records.

| | Community team identified | Community team missed | Total |
|---|---:|---:|---:|
| Health post identified | 20 | 12 | 32 |
| Health post missed | 10 | **?** | |
| Total | 30 | | |

The equivalent of the marked fish is the women already registered at the health post.

The equivalent of the recaptured fish is the women appearing on both lists.

Applying the same calculation:

\[
N\approx\frac{32\times30}{20}
\]

\[
N\approx48
\]

We have identified 42 distinct women, but the estimated total is 48.

That suggests:

\[
48-42=6
\]

**Approximately six women may have been missed by both systems.**

We can also approach the reasoning without using the formula.

Of the 30 women identified by the community team, 20 were already known to the health post.

That suggests the health post knows about two-thirds of the pregnant population.

If 32 represents two-thirds, then the entire population is approximately 48.

Same result. Different route.

This is not merely an academic exercise. Capture–recapture methods have been used to estimate:

- Underreporting of infectious diseases.
- The completeness of cancer registries.
- Unrecorded deaths.
- Populations experiencing homelessness.
- The prevalence of certain rare conditions.
- The abundance of endangered species.

However, before you send a report to the regional office stating that there are 48 pregnant women, we need to examine a serious weakness in our reasoning.

---

## 5. When mathematics gives you a convincing wrong answer

Suppose the community health workers are more likely to visit households whose members regularly attend the health post.

Perhaps those households are closer to the road. Perhaps the workers know the families better. Perhaps the women themselves are more comfortable discussing pregnancy.

Meanwhile, women living in particularly isolated households are less likely to appear on either list.

Now our two methods are no longer independent.

Both are good at finding the same people.

And both are bad at finding the same people.

Let's imagine that the true population is actually 60, although we don't know this.

| | Community team identified | Community team missed |
|---|---:|---:|
| Health post identified | 20 | 12 |
| Health post missed | 10 | **18** |

Our mathematical procedure estimated six unseen women.

In reality, there were eighteen.

The calculation was performed correctly.

The assumptions were wrong.

This is called **positive dependence between sources**. It tends to increase their overlap and, in the simple two-source model, causes us to underestimate the population.

The opposite can happen too.

Imagine the community team deliberately concentrates on women who have never attended the health post.

Now the overlap becomes unusually small.

The formula may overestimate the population.

### The four conditions that matter

For the simple capture–recapture calculation to work well, we generally need:

1. **A sufficiently closed population.** People should not be entering or leaving the population in substantial numbers between observations.
2. **Independent observation systems.** Being identified by one system should not change the probability of being identified by the other.
3. **Comparable detection probabilities.** Some individuals should not be systematically much easier to find than others in ways that distort the overlap.
4. **Accurate matching.** We must correctly recognize when two records refer to the same individual.

In practice, these conditions are often imperfectly satisfied.

There are more sophisticated statistical models, including methods using three or more lists, and corrections for small samples. Even those cannot recover every kind of missing information without assumptions.

Here's a deeper lesson worth remembering:

> A calculation can be mathematically exact while its conclusion is empirically wrong.

Scientific reasoning requires understanding not only what a calculation does, but what must be true about the world for that calculation to mean anything.

---

## 6. Now travel from epidemiology into agriculture

Imagine your eldest child is conducting an agronomy study.

They want to determine how widespread a particular potato pest is across 100 agricultural plots.

They inspect every plot once and find evidence of the pest in 40.

Does this mean that 40% of the plots are infested?

Not necessarily.

The pest may be present in some plots without being detected. Perhaps it is underground, present in small numbers, or difficult to see at that stage of development.

This is where ecologists make an important distinction between two separate quantities.

### Occupancy — *ocupación*

The probability that a location actually contains the organism.

Usually represented by the Greek letter \(\psi\) (psi).

### Detection probability — *probabilidad de detección*

The probability of identifying the organism during an inspection, **given that it is actually present**.

Usually represented by \(p\).

These are not the same thing.

If:

- 80% of plots are genuinely infested.
- An inspection detects an existing infestation only 50% of the time.

Then, on average, a single inspection will identify:

\[
0.80\times0.50=0.40
\]

Only 40% of all plots.

An apparently modest agricultural problem could be twice as widespread as the observations suggest.

But how could your child distinguish between these two possibilities?

- A relatively uncommon pest that is easy to detect.
- A widespread pest that is difficult to detect.

A single inspection cannot reliably distinguish them without additional information.

**Repeated inspections can.**

---

## 7. The information hidden inside repeated observations

Imagine your child inspects all 100 plots twice, close enough together that infestation status is unlikely to change.

The results are:

| First inspection | Second inspection | Number of plots |
|---|---|---:|
| Detected | Detected | 20 |
| Detected | Not detected | 20 |
| Not detected | Detected | 20 |
| Not detected | Not detected | 40 |

A total of 60 plots have confirmed infestations.

But look closely at the 40 plots where the pest was found during the first inspection.

We know those plots were infested.

How many of those infestations were successfully detected again?

Twenty out of forty.

That suggests a detection probability of approximately:

\[
p=\frac{20}{40}=0.50
\]

If the first inspection found 40 infested plots, and it detects approximately half of existing infestations, then the estimated number of infested plots is:

\[
\frac{40}{0.50}=80
\]

We now estimate that:

- 80 plots are infested.
- 60 have confirmed infestations.
- 20 infested plots were missed twice.
- 20 plots are genuinely free of the pest.

Naturally, this assumes independent inspections, comparable detection probabilities, stable infestation status and no false positive identifications.

This is the foundation of a powerful family of statistical techniques called **occupancy models**.

In 2002, Darryl MacKenzie and colleagues published an influential paper formalizing this approach to estimating species occupancy when detection probabilities are less than one.

What I particularly like about this example is that the agricultural researcher, the wildlife biologist and the epidemiologist are confronting essentially the same intellectual problem, despite working with very different subjects.

---

## 8. Why looking three times isn't the same as looking once

Let's take the idea one step further.

Suppose an infestation is definitely present, and each independent inspection has a 50% chance of detecting it.

The probability of missing it once is 50%.

The probability of missing it twice is:

\[
0.5\times0.5=0.25
\]

The probability of missing it three times is:

\[
0.5\times0.5\times0.5=0.125
\]

Therefore:

| Independent inspections | Probability of detecting an existing infestation at least once |
|---:|---:|
| 1 | 50% |
| 2 | 75% |
| 3 | 87.5% |
| 4 | 93.75% |
| 5 | 96.875% |
| 6 | 98.4375% |

The general equation is:

\[
P(\text{detected at least once})=1-(1-p)^k
\]

Where:

- \(p\) is the detection probability of each inspection.
- \(k\) is the number of independent inspections.

You may recognize the relevance of this to diagnostic testing.

But there is an important qualification.

If a laboratory test repeatedly fails because of the same biological limitation, or an inspector repeatedly overlooks a pest because it remains underground, the observations may not be independent.

Repeating the same procedure may reproduce the same error.

Sometimes changing the method of observation is more valuable than increasing the number of observations.

---

## 9. The philosophical edge: what does absence mean?

There is a familiar expression:

> Absence of evidence is not evidence of absence.

But this statement is incomplete.

Imagine sitting inside a small, empty room and looking for an adult cow.

You look carefully. You see no cow.

Is the absence of evidence meaningful?

Of course it is.

Your probability of detecting a cow, if one were present, would be extremely high.

Now imagine looking for a particular bacterium in a river by examining one drop of water using an inadequate microscope.

You see nothing.

The absence of evidence means very little.

The more precise principle is:

> **The failure to observe something is evidence against its presence to the extent that your method would probably have observed it if it were there.**

This idea reaches into almost every branch of knowledge.

An archaeological site where no tools have been found.

A village where no cases of a disease have been reported.

A historical archive containing no written accounts from a particular community.

A forest where a supposedly extinct animal has not been seen for decades.

Before concluding that something is absent, we need to understand the machinery that produces the evidence.

Who was looking?

Where?

How often?

With what instruments?

And what, systematically, was difficult for them to see?

This last question is particularly important when studying human societies. The people least visible in official records are not necessarily a random selection of the population.

Their invisibility may itself tell us something about how society is organized.

---

## 10. A mental tool to take away

Whenever someone presents you with a count, try mentally separating three things:

| Level | Question |
|---|---|
| **Reality** | How many actually exist? |
| **Observation** | What is the probability of finding each one? |
| **Record** | How many were ultimately documented? |

We are often given the third and invited to draw conclusions about the first, without being told much about the second.

That missing middle layer is where many scientific errors — and some very important discoveries — originate.

---

## Sources and further reading

These are real publications behind today's article. The examples involving your health post and the potato plots are hypothetical teaching examples, not findings from these studies.

**1. Capture–recapture in public health**

Hook, E. B. & Regal, R. R. (1995). *Capture-Recapture Methods in Epidemiology: Methods and Limitations*. Epidemiologic Reviews, 17(2), 243–264.

[Read the abstract and publication details](https://doi.org/10.1093/oxfordjournals.epirev.a036192)

A substantial review of the method, its assumptions and the problems encountered when applying it to human populations.

**2. Estimating what epidemiological surveillance misses**

International Working Group for Disease Monitoring and Forecasting (1995). *Capture-recapture and multiple-record systems estimation I: History and theoretical development*. American Journal of Epidemiology, 142(10), 1047–1058.

[Read the publication](https://doi.org/10.1093/oxfordjournals.aje.a117558)

Especially useful if you want to understand how methods developed for animal populations became tools for epidemiologists.

**3. The foundational modern occupancy-model paper**

MacKenzie, D. I. et al. (2002). *Estimating Site Occupancy Rates When Detection Probabilities Are Less Than One*. Ecology, 83(8), 2248–2255.

[Read the publication](https://doi.org/10.1890/0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2)

This is the principal scientific source behind the agricultural example. The actual paper takes the mathematics considerably further.

**4. The relationship between absence and evidence**

Altman, D. G. & Bland, J. M. (1995). *Absence of evidence is not evidence of absence*. BMJ, 311, 485.

[Read the article](https://www.bmj.com/content/311/7003/485)

A short discussion of why failure to establish an effect does not demonstrate that no effect exists.

---

## Your learning record

| | Day 1 |
|---|---|
| New concepts | Capture–recapture, imperfect detection, occupancy |
| Mathematical tools | Proportional estimation, complementary probability |
| Reasoning skill | Identifying assumptions behind observations |
| Connections | Epidemiology ↔ Ecology ↔ Agriculture ↔ Philosophy |
| Mastery | Awaiting your answers |

In future articles we'll build outward from this knowledge rather than simply repeat it. Occasionally, an idea from an earlier article will reappear inside a completely different problem, giving you the opportunity to recognize and use it yourself.

---

# Three questions to test your understanding

Try answering without looking back at the article. I'm interested in whether you've acquired the reasoning, not whether you've memorized the terminology.

### 1. The missing population

Two independent surveys attempt to identify people with a particular chronic condition across several communities.

- The first survey identifies 60 people.
- The second identifies 50 people.
- Exactly 30 appear on both lists.

Assuming the simple capture–recapture conditions are satisfied, **how many people do you estimate were missed by both surveys combined?**

### 2. The danger of agreement

Two health surveillance systems disproportionately identify people who live close to a main road. Both frequently miss those living in remote settlements.

If you use the simple capture–recapture formula without correcting for this problem, is your population estimate most likely to be:

**A.** Too high.  
**B.** Too low.  
**C.** Unaffected.

Identify the reason for your choice in one sentence.

### 3. The agricultural inspection

A pest is definitely present in a particular potato plot. An inspector has a 60% probability of detecting it during each visit. Assume every inspection is independent.

**What is the minimum number of inspections needed to achieve at least a 95% probability of detecting the pest at least once?**
