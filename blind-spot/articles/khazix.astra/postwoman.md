I love this project. And I think I have a fairly good idea of where to begin with you.

You have spent 27 years walking through a changing environment, observing things that most people pass without noticing. You can identify most Quebec birds by their songs, have recorded 212 species, and have a taste for the kind of reasoning that makes a good Gamache mystery satisfying.

That gives us several excellent starting points for exploring some surprisingly sophisticated ideas.

I don't want to simply give you more information about subjects you already enjoy. I want to use what you know as a **bridge into subjects you might never have thought to study.**

## How we'll approach this

We'll use Vygotsky's *zone of proximal development* — the territory between what you can already understand independently and what you can understand with a little intellectual assistance.

Each daily article will include:

- **A familiar foothold** — something connected to your existing knowledge or experience.
- **An intellectual stretch** — a concept just beyond what I think you've mastered.
- **A case to investigate** — where you have to do some of the thinking yourself.
- **Connections between disciplines** — because knowledge becomes much more powerful when it travels.
- **Real, verifiable sources** — including original research when appropriate.
- **Three precise questions** — to determine whether you've understood the principle rather than simply remembered the article.

I'll use your answers to adjust the difficulty. I'll also keep a learning record in our conversation so that we build on previous articles rather than repeat them. If you already know something, tell me — that's useful information for calibrating the next lesson.

I'll write in English, sometimes introducing the French terminology alongside it, particularly where it might help you explore a subject further.

One practical limitation: I can't independently initiate a new conversation every morning here. But whenever you return, even if you simply write **“Today's article,”** we can continue the series.

Let's begin.

---

# THE MOVING EDGE
### Article No. 1 — Friday, December 25, 2026

# The birds you didn't hear
## How scientists measure something they cannot reliably observe

**Fields:** Ornithology · Statistics · Philosophy of science · Criminal investigation  
**Reading time:** 9 minutes  
**Difficulty:** Intermediate — initial calibration  
**Central concept:** Imperfect detection (*la détection imparfaite*)

---

## 1. A mystery on your mail route

Imagine that you've been walking the same section of your mail route for fifteen years.

Behind a particular house is a small wooded area. Every spring, you hear an Ovenbird (*Paruline couronnée*) singing its unmistakable, increasingly emphatic song.

Then, one spring, you hear nothing.

You listen again the following morning.

Nothing.

A week later, still nothing.

By the end of May, you haven't heard a single Ovenbird there.

Has the bird disappeared?

Your experience would probably make you hesitate before answering.

Perhaps:

- You passed too late in the morning.
- Traffic masked its song.
- The bird established its territory farther into the woods.
- Weather affected its singing behaviour.
- You happened to pass during quiet intervals.
- The habitat deteriorated and the bird really did leave.

You have encountered one of the most important problems in modern ecological science.

It's also a fundamental problem in medicine, archaeology, criminal investigation and astronomy.

**How do we distinguish the absence of something from our failure to detect it?**

The surprising part is that scientists have developed mathematical methods for answering this question without necessarily finding the missing bird.

---

## 2. There are actually two worlds

Imagine that you are conducting a survey of 100 small woodlands in Quebec.

You visit each woodland once and record whether you detect a particular species.

Your results:

| Observation | Number of woodlands |
|---|---:|
| Species detected | 40 |
| Species not detected | 60 |
| Total | 100 |

What percentage of the woodlands is occupied by the species?

The tempting answer is 40%.

But that isn't necessarily what you've measured.

You've measured the percentage of woodlands **where you detected the species.**

Ecologists distinguish between two different processes.

| The ecological process | The observation process |
|---|---|
| Is the bird there? | Did you detect it? |
| Reality | Your access to reality |
| Occupancy | Detectability |
| *Occupation* | *Détectabilité* |

These processes are related, but they are not identical.

A bird can be present without being observed.

This distinction sounds almost embarrassingly obvious. Yet failing to account for it can produce seriously misleading scientific conclusions.

In 2002, a team of researchers led by ecologist Darryl MacKenzie published a landmark paper explaining how scientists could estimate the true occupancy of a species even when the probability of detecting it was less than 100%.

Their method became a foundation of modern wildlife monitoring.

We'll reconstruct part of their reasoning ourselves.

---

## 3. Learning to think in probabilities

Suppose we somehow know that when an Ovenbird is present in a woodland, you have a 60% chance of detecting it during a particular ten-minute survey.

Scientists represent this probability with the letter **p**.

In our example:

**p = 0.60**

That means your probability of missing a bird that is actually present is:

**1 − 0.60 = 0.40**

Or 40%.

Now suppose you visit the same woodland twice.

Assume that the bird remains present and that the outcome of one visit doesn't influence the outcome of the next.

What is the probability of missing it both times?

You multiply the probabilities:

**0.40 × 0.40 = 0.16**

There is a 16% chance of missing the bird on both visits, even though it lives there.

What happens if you keep returning?

| Number of visits | Probability of missing it every time, if present | Probability of detecting it at least once, if present |
|---:|---:|---:|
| 1 | 40% | 60% |
| 2 | 16% | 84% |
| 3 | 6.4% | 93.6% |
| 4 | 2.56% | 97.44% |
| 5 | 1.024% | 98.976% |
| 6 | 0.410% | 99.590% |
| 10 | 0.010% | 99.990% |

Notice something interesting.

The first few additional visits dramatically improve your chances of detecting the bird.

Eventually, however, each additional visit contributes less and less.

You've just encountered another important concept, borrowed from economics:

**Diminishing marginal returns — les rendements marginaux décroissants.**

If you were responsible for a wildlife survey with a limited budget, you might be better off visiting more woodlands three or four times each rather than visiting fewer woodlands ten times each.

The best allocation would depend on the species, your resources and what you wanted to estimate.

Already, ornithology has taken us into mathematics and economics.

---

## 4. But here is the really clever part

You may have spotted a weakness in our reasoning.

Where did that 60% detection probability come from?

If we don't know whether the bird is present, how can we possibly calculate the probability of detecting it when it is present?

It seems circular.

This is where the ingenuity of occupancy modelling becomes apparent.

Imagine that you visit each of 100 woodlands twice during a short period in the breeding season.

You record a **1** when you detect the bird and a **0** when you don't.

Here are your fictional results:

| First visit | Second visit | Number of woodlands |
|:---:|:---:|---:|
| 1 | 1 | 36 |
| 1 | 0 | 24 |
| 0 | 1 | 24 |
| 0 | 0 | 16 |

Before reading further, study that table.

There is enough information here to estimate how good you are at detecting this bird.

**Can you see how?**

Look only at the woodlands where you detected the bird on your first visit.

There are 60 of them:

- 36 where you detected it again.
- 24 where you failed to detect it again.

Because you detected the species on your first visit, you have established that it was present there, assuming correct identification and stable occupancy.

And on your second visit, you detected it in 36 of those 60 woodlands.

**36 ÷ 60 = 0.60**

You've estimated your detection probability.

You did it without having to know which of the apparently empty woodlands were actually occupied.

Now we can go one step further.

You detected the bird at least once in 84 woodlands.

We calculated earlier that with two visits and a detection probability of 60% per visit, you should detect approximately 84% of occupied woodlands.

Therefore:

**84 ÷ 0.84 = 100**

Under the assumptions of our simplified model, our estimate is that all 100 woodlands are occupied.

Even though we never detected the species in 16 of them.

That is a remarkable intellectual achievement.

We have used the pattern of our observations to estimate a part of reality that we did not directly observe.

Real occupancy models use more sophisticated statistical procedures, account for uncertainty and can incorporate differences between sites and surveys. But you now understand the central insight behind them.

---

## 5. The danger of a convincing but false conclusion

Let's make this more realistic.

Imagine that two researchers are studying the same forest, ten years apart.

### Survey conducted in 2016

- 100 sampling locations.
- 80 are actually occupied.
- Detection probability is 75%.
- Approximately 60 locations produce a detection.

### Survey conducted in 2026

- The same 100 locations.
- 80 are still actually occupied.
- Detection probability has fallen to 50%.
- Approximately 40 locations produce a detection.

The published observations might look like this:

| Year | Locations with detections |
|---|---:|
| 2016 | 60 |
| 2026 | 40 |

A newspaper might publish the headline:

> **Forest bird disappears from one-third of its former locations in just ten years.**

The numbers appear to support it.

But the species' actual occupancy hasn't changed at all.

Only its detectability has changed.

Perhaps the forest has become noisier. Perhaps the surveys are being conducted later in the season. Perhaps the new observers are less experienced. Perhaps the species has altered its singing behaviour.

This doesn't mean that real bird population declines aren't occurring. Many are extremely well documented.

It means that **a change in observations is not necessarily a change in the underlying phenomenon.**

Scientists have to investigate both possibilities.

And there is a further distinction: even an accurate estimate of occupancy would not necessarily tell us how many individual birds there are. A woodland containing one breeding pair and a woodland containing ten breeding pairs are both occupied.

Occupancy and abundance are different measurements.

---

## 6. What Inspector Gamache would understand

Let's leave the forest and enter a fictional murder investigation.

A suspect claims that he was at a village gathering between 7 and 9 p.m.

Three witnesses say they didn't see him.

Does that establish that he wasn't there?

Suppose each witness would have had an 80% chance of noticing him if he had attended.

If their opportunities to notice him were independent, the probability that all three would miss him, assuming he was there, would be:

**0.20 × 0.20 × 0.20 = 0.008**

Less than 1%.

That is potentially powerful evidence against his claim.

But now imagine that all three witnesses spent the evening sitting at the same table in a side room.

Suddenly, their failure to see him becomes considerably less impressive.

Why?

Because their observations are no longer independent.

They may all have missed him for exactly the same reason.

Three witnesses do not necessarily provide three independent pieces of evidence.

The same problem can arise in bird surveys.

Suppose you visit a woodland five times, always:

- At eleven in the morning.
- From the same roadside location.
- During the same period of heavy construction noise.
- Without ever approaching the quieter part of the woodland.

You have five observations.

But they might be much less informative than five genuinely independent opportunities to detect the bird.

This introduces another important concept:

### Conditional independence — l'indépendance conditionnelle

In our simplified model, once we know whether the bird occupies the site and account for relevant survey conditions, detecting or missing it on one visit should not give us additional information about whether we'll detect or miss it on another.

That's an assumption, not a guarantee.

Good scientists examine whether their assumptions are reasonable before trusting their calculations.

Good detectives do much the same thing.

---

## 7. A subtle trap that even intelligent people fall into

Now we arrive at the most intellectually demanding part of today's article.

Return to our original bird.

You have a 60% probability of detecting it when it is present.

You visit a woodland three times and detect nothing.

We calculated that the probability of missing a present bird three times is 6.4%.

Can we therefore conclude that there is only a 6.4% probability that the bird is present?

**No.**

Read those two statements carefully.

- The probability of three unsuccessful searches **if the bird is present**.
- The probability that the bird is present **if three searches are unsuccessful**.

They are not the same question.

We have reversed the relationship.

To answer the second question, we also need to know how likely the bird was to be present in the first place.

Imagine two different environments:

**Woodland A:** A mature forest where this particular species occupies nearly every suitable site.

**Woodland B:** A marginal habitat near the edge of the species' geographical range, where it occurs only rarely.

You conduct three unsuccessful searches in each.

Should you draw the same conclusion in both cases?

No.

The unsuccessful searches have to be interpreted in light of what you already knew about each location.

This is the doorway into **Bayesian reasoning — le raisonnement bayésien**, one of the most powerful frameworks for understanding evidence.

We're not going to master it today. I'm deliberately leaving that door slightly open for a future article.

For now, remember:

> The probability of observing evidence under a particular explanation is not the same as the probability that the explanation is true given the evidence.

That distinction has consequences in medical diagnoses, courtroom testimony, scientific discovery and everyday decision-making.

It deserves an article of its own.

---

## 8. What this means for your own bird list

You have identified 212 species.

Imagine that, after retirement, you decide to turn your birdwatching into a small, long-term study.

Instead of recording only the species you see or hear, you could record the circumstances under which you searched for them.

For example:

| Variable | Example |
|---|---|
| Location | Woodland No. 3 |
| Date | May 24 |
| Start time | 6:15 a.m. |
| Duration | 15 minutes |
| Temperature | 12°C |
| Wind | Light |
| Background noise | Moderate |
| Target species | Ovenbird |
| Detected | No |
| Observer | Same observer |

Over time, you would accumulate something much more scientifically informative than a list of sightings.

You would have a record of **search effort, detections and non-detections**.

You could begin investigating questions such as:

- How much does time of day affect detection?
- Which species are most sensitive to background noise?
- Does wind affect your ability to identify high-frequency songs more than low-frequency sounds?
- How many visits are necessary before you can be reasonably confident that you would have detected a particular species if it were present?

This is also part of the reason that eBird encourages observers to submit complete checklists and information about their birding effort.

A list of ten species observed during five minutes does not mean the same thing as a list of ten species observed during three hours.

And there's an important scientific lesson hidden here:

**A carefully documented failure to find something can be valuable data.**

Sometimes it is as valuable as finding it.

---

## 9. Taking the principle beyond ornithology

Once you understand imperfect detection, you start noticing it everywhere.

| Discipline | Hidden reality | Observation |
|---|---|---|
| Medicine | A patient has a disease | A diagnostic test is positive |
| Archaeology | An ancient settlement existed | Archaeologists discover remains |
| Astronomy | A planet orbits a distant star | A telescope detects it |
| Criminology | A crime occurs | The crime is reported |
| Cybersecurity | A system has been compromised | An intrusion is detected |
| Ecology | A species occupies a habitat | An observer records it |

All these disciplines face versions of the same problem.

Suppose reported crime increases after a community introduces a better reporting system.

Has crime increased, or has reporting improved?

Suppose doctors diagnose more cases of a particular condition after introducing a more sensitive screening test.

Has the condition become more common, or have doctors become better at finding it?

Suppose astronomers discover more planets after building a more powerful telescope.

We wouldn't conclude that the universe had suddenly started producing more planets.

Yet we sometimes make an equivalent mistake when interpreting statistics closer to home.

---

## 10. The idea I want you to carry away

There is a familiar expression:

*Absence of evidence is not evidence of absence.*

Today's lesson allows us to improve on it.

Sometimes absence of evidence **is** evidence of absence.

It depends on how likely we would have been to find evidence if the thing were actually there.

If you look through your kitchen window for five seconds and don't see a chickadee, you've learned very little about whether chickadees inhabit your neighbourhood.

If an experienced group of observers conducts hundreds of well-designed surveys throughout the breeding season in suitable habitat without detecting a single chickadee, that absence becomes considerably more informative.

The principle is:

> **The strength of a non-detection as evidence of absence depends on how reliably the search would have detected what was present.**

That's the conceptual tool you've acquired today.

You can take it almost anywhere.

---

# Sources and further reading

### 1. The foundational scientific paper

MacKenzie, D. I., et al. (2002). **Estimating Site Occupancy Rates When Detection Probabilities Are Less Than One.** *Ecology*, 83(8), 2248–2255.

[Read the original paper — DOI](https://doi.org/10.1890/0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2)

This is the research underlying the central statistical method introduced today. The mathematical sections are more advanced than our article, but the abstract and introduction are worth reading.

### 2. Why imperfect detection matters

Guillera-Arroita, G. (2017). **Modelling of species distributions, range dynamics and communities under imperfect detection: advances, challenges and opportunities.** *Ecography*, 40, 281–295.

[Read the scientific review](https://doi.org/10.1111/ecog.02445)

A broader examination of what happens when ecological research accounts for — or ignores — imperfect detection.

### 3. How ordinary birdwatchers contribute to science

Cornell Lab of Ornithology — eBird.

[Rules and best practices for eBirding](https://support.ebird.org/en/support/solutions/articles/48000795623-rules-and-best-practices-for-ebirding)

[Explore eBird Québec](https://ebird.org/qc/home)

Particularly relevant if you decide to make your future birdwatching observations more systematic.

### 4. The philosophical and statistical principle

Altman, D. G. & Bland, J. M. (1995). **Absence of evidence is not evidence of absence.** *British Medical Journal*, 311, 485.

[Read the article](https://www.bmj.com/content/311/7003/485)

A short, accessible discussion of a related problem in medical research: why a study's failure to detect a difference doesn't necessarily establish that no difference exists.

### 5. For the bird itself

Cornell Lab of Ornithology — All About Birds.

[Ovenbird: identification, behaviour and habitat](https://www.allaboutbirds.org/guide/Ovenbird/overview)

[Ovenbird: sounds and recordings](https://www.allaboutbirds.org/guide/Ovenbird/sounds)

---

## Your intellectual vocabulary today

| English | French |
|---|---|
| Imperfect detection | Détection imparfaite |
| Occupancy | Occupation |
| Detection probability | Probabilité de détection |
| False negative | Faux négatif |
| Conditional independence | Indépendance conditionnelle |
| Diminishing marginal returns | Rendements marginaux décroissants |
| Bayesian reasoning | Raisonnement bayésien |
| Sampling effort | Effort d'échantillonnage |

---

## Learning record — Day 1

**Existing knowledge used:** Bird identification, field observation, familiarity with seasonal bird behaviour.

**New territory introduced:** Statistical inference, ecological modelling, conditional probability and the interpretation of negative evidence.

**Concepts awaiting verification:**

- Distinguishing reality from the process used to observe it.
- Calculating the probability of repeated non-detection.
- Recognizing the importance of independent observations.
- Distinguishing two reversed conditional probabilities.

**Possible future directions:** Bayesian inference, animal acoustics, signal detection theory, the mathematics of efficient routes, the neuroscience of recognizing birdsong, and the psychology of expert intuition.

Your answers will help me choose where to go next.

---

# Three questions for you

These are not memory questions. Each requires you to apply the principle in a slightly different situation.

### Question 1 — The calculation

A particular species of owl has a 40% probability of being detected during any single survey when it is present.

You conduct three independent surveys.

**What is the percentage probability of failing to detect the owl on all three surveys, assuming that it is present throughout?**

### Question 2 — The scientific conclusion

In 2025, researchers survey 200 woodlands once each and detect a particular species in 90 of them. Their estimated detection probability is 75%.

In 2026, they survey the same 200 woodlands once each and detect the species in only 72. Their estimated detection probability is now 60%.

Assume the detection probabilities are accurate and uniform across woodlands, with no false identifications.

**What is the estimated number of occupied woodlands in each year? Based on those estimates, has occupancy increased, decreased or remained the same?**

### Question 3 — The intellectual trap

A medical test detects 95% of people who have a particular disease.

A patient receives a negative result.

A doctor concludes that the patient therefore has exactly a 5% probability of having the disease.

**Is the doctor's conclusion mathematically justified?**

Choose one:

- **A.** Yes, because 100% minus 95% equals 5%.
- **B.** No, because we also need the patient's prior probability of having the disease and information about how the test performs in people without it.
- **C.** Yes, provided the test was administered correctly.
- **D.** No, because a negative test provides no information at all.

---

Take your time. You can answer in English or French, whichever feels more natural.

**I am much more interested in how you arrive at your answers than in whether you get all three right.** Your reasoning will tell me where the edge of your knowledge actually lies.
