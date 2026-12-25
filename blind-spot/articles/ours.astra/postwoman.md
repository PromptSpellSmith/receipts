I love this idea. I'd like to make this a continuing education project designed specifically for you — not a collection of interesting facts, but a gradual expansion of the way you understand the world.

The principle behind Vygotsky's *zone of proximal development* is that there is a particularly productive territory between what you can already accomplish independently and what remains beyond your present abilities. With the right intellectual scaffolding, you can work in that territory until it becomes familiar ground. Then the scaffolding comes down, and we move outward again.

### The three subjects I would ordinarily choose for almost anyone

Before considering anything I know about you, I would probably choose:

1. **The neuroscience of memory** — why retrieving information strengthens learning more than rereading it.
2. **The economics of opportunity cost** — how every decision involves invisible alternatives.
3. **Systems thinking** — how feedback loops produce unexpected consequences.

I'm setting all three aside, including closely related subjects.

### How I'll design your series

You already have several unusually well-developed areas of knowledge and experience:

- **Ornithology:** 212 species on your list and the ability to identify most Quebec birds by song.
- **Practical geography:** 27 years of experiencing neighbourhoods, distances, weather and seasonal changes on foot.
- **Observational expertise:** noticing small deviations from familiar patterns.
- **Language and literature:** familiarity with French, English and the structure of sophisticated detective fiction.
- **Practical judgment:** decades of making decisions under changing real-world conditions.

These will be our starting points, but not our boundaries. We'll venture into mathematics, biology, philosophy, linguistics, physics, anthropology, history, architecture, scientific reasoning and other disciplines.

I'll aim for articles that take about 8–12 minutes to read, with occasional more demanding ones. Your answers will help determine when to increase the difficulty, when to introduce a different representation of an idea, and when to move on.

I'll also maintain a running curriculum record within our conversation so we don't inadvertently cover the same ground.

One practical limitation: I can't independently initiate a new message every morning from this chat without a scheduling feature. But whenever you return, even if you simply write **“Today's article”**, we can continue the sequence.

Let's begin.

---

# The Moving Edge
### Article No. 1 · December 25, 2026
## The bird that was there but wasn't heard
### How scientists measure something they cannot reliably observe

**Fields:** Ornithology · Mathematical ecology · Scientific inference  
**Starting point:** Expert bird identification  
**New territory:** Imperfect detection and occupancy modelling  
**Difficulty:** 3/5  
**Estimated reading time:** 10 minutes

---

## 1. A mystery worthy of Armand Gamache

Imagine that two experienced birders conduct surveys in two different Quebec forests during breeding season.

Both are looking for the Black-throated Blue Warbler (*Paruline bleue*, *Setophaga caerulescens*).

They survey 100 suitable locations in each forest.

| | Forest A | Forest B |
|---|---:|---:|
| Locations surveyed | 100 | 100 |
| Locations where the bird was detected | 60 | 40 |
| Apparent occupancy | 60% | 40% |

A newspaper publishes the following headline:

> Black-throated Blue Warblers occupy substantially more territory in Forest A than in Forest B.

Would you accept that conclusion?

I suspect your experience would immediately make you suspicious.

Perhaps Forest B was windier. Perhaps the surveys took place later in the morning. Perhaps the birds were at a different stage of nesting. Perhaps the vegetation absorbed more sound.

All entirely reasonable objections.

But here is where I want to take you beyond ordinary birding expertise.

**Can we mathematically estimate how many locations contained birds that nobody detected, without ever finding those particular birds?**

We can.

And doing so involves one of the most important distinctions in modern ecological science.

---

## 2. Two different realities hiding inside one observation

Whenever you listen for a bird, two separate processes determine the result.

### The ecological process

Is the species actually present?

### The observation process

If it is present, will you detect it?

These processes are related, but they are not the same thing.

A scientist gives each a separate mathematical symbol.

| Symbol | Name | Meaning |
|---|---|---|
| ψ (Greek letter *psi*) | Occupancy probability | Probability that a location is occupied |
| p | Detection probability | Probability of detecting the species during a visit, given that it is present |

Suppose a species occupies 80% of suitable locations, but you have only a 50% chance of detecting it during any particular visit to an occupied location.

The probability of detecting it at a randomly selected location is:

**0.80 × 0.50 = 0.40**

You will detect it at approximately 40% of the locations.

But it actually occupies 80%.

Your observations have underestimated its distribution by half.

Notice that you haven't misidentified a single bird. Your hearing could be excellent. Your field notes could be impeccable.

The problem is built into the relationship between reality and observation.

### Pause and think

Could the same observed result of 40% occur if the bird occupied only 50% of locations?

Yes.

If your detection probability were 80%:

**0.50 × 0.80 = 0.40**

Three quite different ecological realities could produce exactly the same expected survey result:

| Actual occupancy | Detection probability | Expected observed occupancy |
|---:|---:|---:|
| 80% | 50% | 40% |
| 50% | 80% | 40% |
| 100% | 40% | 40% |

From a single visit to each location, we cannot ordinarily distinguish these possibilities.

In mathematics and statistics, this is known as an **identifiability problem**.

Different underlying explanations produce the same observable evidence.

We need another kind of evidence.

---

## 3. The remarkably clever solution

Visit the same locations again.

Not simply to increase the number of birds you find, but to study the pattern of your own successes and failures.

Imagine surveying 100 woodland locations twice, within a sufficiently short period that their occupancy status remains unchanged.

You obtain the following results:

| First visit | Second visit | Number of locations |
|---|---|---:|
| Heard | Heard | 20 |
| Heard | Not heard | 20 |
| Not heard | Heard | 20 |
| Not heard | Not heard | 40 |
| **Total** | | **100** |

Let's work through this together.

### Step 1: Find locations where presence is established

On the first visit, you heard the bird at 40 locations.

Assuming correct identification, you know the bird occupied those locations.

When you returned, how many of those 40 locations produced another detection?

Twenty.

So your estimated detection probability is:

**20 ÷ 40 = 0.50**

You are detecting the species approximately half the time it is present.

This is the crucial intellectual step.

You have used the locations where you established presence to estimate your ability to detect presence.

### Step 2: Work backwards from your observations

On your first visit, you detected the bird at 40% of locations.

But you now estimate that you detect it only half the time.

Therefore:

**Estimated occupancy = Observed occupancy ÷ Detection probability**

**0.40 ÷ 0.50 = 0.80**

Your estimated true occupancy is 80%.

### Step 3: Account for the invisible birds

Across both visits, you detected birds at 60 distinct locations.

But you estimate that 80 locations were occupied.

That leaves approximately 20 occupied locations where you never detected the bird at all.

Here is what your survey suggests about the landscape:

```text
100 woodland locations
│
├── 80 estimated occupied
│   │
│   ├── 20 detected on both visits
│   ├── 20 detected only on first visit
│   ├── 20 detected only on second visit
│   └── 20 missed on both visits
│
└── 20 estimated genuinely unoccupied
```

Of the 40 locations where you heard nothing on either visit, approximately half may actually have contained the species.

**You have extracted information from the pattern of absences.**

You still cannot point to an individual silent location and say with certainty whether the bird was there.

Yet you can estimate how many such locations were occupied.

That distinction — between knowledge about a population and knowledge about an individual case — is enormously important in science.

---

## 4. Why a third or fourth visit changes everything

Let's make the mathematics slightly more demanding.

Suppose your probability of detecting a bird during one visit to an occupied location is 50%.

Your probability of missing it is also 50%.

Assuming independent visits with the same detection probability:

- Missing it once: 0.50
- Missing it twice: 0.50 × 0.50 = 0.25
- Missing it three times: 0.50 × 0.50 × 0.50 = 0.125

Your probability of detecting it **at least once** is whatever remains after subtracting the probability of missing it every time.

The general formula is:

\[
P(\text{at least one detection})=1-(1-p)^n
\]

Where:

- **p** is the detection probability per visit.
- **n** is the number of visits.

Don't let the notation intimidate you. You already understand the reasoning behind every part of it.

Here is what happens with a detection probability of 50%.

| Number of visits | Probability of detecting a present bird at least once |
|---:|---:|
| 1 | 50% |
| 2 | 75% |
| 3 | 87.5% |
| 4 | 93.75% |
| 5 | 96.88% |
| 6 | 98.44% |
| 7 | 99.22% |

Now compare that with a remarkably elusive species that has a detection probability of only 10% per visit.

| Number of visits | Probability of detecting a present bird at least once |
|---:|---:|
| 1 | 10% |
| 2 | 19% |
| 3 | 27.1% |
| 5 | 41.0% |
| 10 | 65.1% |
| 20 | 87.8% |
| 29 | 95.3% |

You could visit an occupied location ten times and still have almost a 35% chance of never detecting that species.

Think about what that means for a birder trying to establish that a particularly elusive species has disappeared from a region.

It is considerably harder to establish disappearance than presence.

---

## 5. A connection to your mail route

Let's leave ornithology for a moment.

Imagine that a mailbox is installed behind a hedge and is difficult to see from the street.

A substitute carrier walks past it four days in a row without noticing it.

Does four days of failure constitute four independent pieces of evidence that the mailbox doesn't exist?

Not necessarily.

The hedge is still there.

The carrier approaches from the same direction.

The angle of visibility remains unchanged.

The reason for missing it on Monday is also likely to be the reason for missing it on Tuesday.

This introduces another important scientific concept:

### Conditional independence

The calculation in the previous section assumes that, given the species is present and relevant conditions are accounted for, failure on one visit does not change the probability of failure on another.

But suppose your bird surveys always occur:

- At exactly the same time of day.
- From exactly the same listening position.
- Beside the same noisy road.
- With the same observer who has difficulty hearing a particular frequency.

Your repeated failures may share a common cause.

The mathematical model could then make you more confident than the evidence warrants.

A good scientist doesn't merely collect more observations. A good scientist considers **how the observations are generated**.

Sometimes changing the way you look is more valuable than looking ten more times.

---

## 6. The connection to medicine

A medical test faces a remarkably similar problem.

Consider a disease that is genuinely present in a patient.

A particular test detects 80% of cases.

This is called the test's **sensitivity**.

In our birding example, sensitivity corresponds to detection probability.

| Ornithology | Medicine |
|---|---|
| Species present | Disease present |
| Species detected | Positive test |
| Species missed | False negative |
| Detection probability | Sensitivity |
| Occupancy across locations | Prevalence across people |

If two tests each have an 80% sensitivity and their errors are conditionally independent, the probability of both missing an existing disease is:

**0.20 × 0.20 = 0.04**

Only 4%.

But if both tests are vulnerable to the same biological limitation, repeating the test may not provide nearly as much reassurance.

There is another wrinkle here, which we'll deliberately leave for a future article: the probability that a test will miss a disease is not the same as the probability that a person with a negative result has the disease.

Those two statements sound deceptively similar.

They are mathematically different.

For now, simply notice the distinction.

---

## 7. When your own expertise can complicate the science

Here is a case that particularly interests me given your experience.

Imagine you and a beginner are assigned identical woodland survey routes.

You identify 38 species.

The beginner identifies 24.

A researcher comparing your results could mistakenly conclude that your woodland has greater biodiversity.

In reality, part of the difference may lie in the observers.

Now imagine that you conduct a survey of the same woodland every spring for 25 years.

You become an increasingly accomplished birder.

You discover subtle call notes you previously overlooked. You learn to separate similar songs. You recognize distant species more quickly.

Your annual species count increases.

Has biodiversity increased?

Possibly.

But your detection probability has also increased.

The two processes must be separated before a defensible ecological conclusion can be drawn.

Modern occupancy models can incorporate variables such as:

- Observer experience.
- Wind speed.
- Survey duration.
- Time of day.
- Temperature.
- Habitat characteristics.
- Date within the breeding season.

Some variables may influence whether the bird lives at a location. Others may influence whether somebody detects it. Some influence both.

This is one reason large ecological datasets require sophisticated statistical analysis rather than simply counting reported observations.

It also means your own bird list of 212 species is not merely a record of the birds you have encountered.

It is partly a record of the development of your ability to perceive them.

---

## 8. The limitations of the model

There is an important difference between understanding a mathematical technique and understanding when to trust it.

The simplified occupancy model we've used today rests on several assumptions.

### ① Closure

The occupancy status of each location remains unchanged throughout the survey period.

If birds establish or abandon territories between visits, the interpretation becomes more complicated.

### ② Correct identification

We have assumed that a detection represents a genuine presence.

If an observer mistakes another species' song for the target species, we introduce false positives.

More advanced occupancy models can accommodate these errors.

### ③ Comparable detection probabilities

Our example assumes the same detection probability across locations and visits.

In reality, detection varies. Scientists can model some of this variation explicitly.

### ④ Conditional independence

Once the relevant conditions and occupancy status are accounted for, one observation should not determine another.

### ⑤ Occupancy is not abundance

This last distinction is essential.

A forest containing one breeding pair at each of 80 locations and another containing ten breeding pairs at each of those locations could have exactly the same occupancy.

Occupancy tells us **where a species occurs**, not necessarily **how many individuals exist**.

A population could decline substantially before its geographical distribution visibly contracted.

The numerical examples in this article are constructed teaching cases. Professional occupancy analyses generally use statistical estimation methods such as maximum likelihood or Bayesian inference and report uncertainty around their estimates.

---

## 9. A small experiment for your own landscape

If you feel like trying a field exercise this winter, choose a familiar Quebec resident species.

The Black-capped Chickadee (*Mésange à tête noire*) would be a reasonable starting point.

Choose ten sufficiently separated listening locations that you pass regularly.

On four occasions, spend a fixed amount of time listening at each location and record a simple 1 or 0.

- **1:** Detected.
- **0:** Not detected.

Your notebook might look like this:

| Location | Visit 1 | Visit 2 | Visit 3 | Visit 4 |
|---|---:|---:|---:|---:|
| A | 1 | 1 | 0 | 1 |
| B | 0 | 0 | 0 | 0 |
| C | 0 | 1 | 0 | 1 |
| D | 1 | 1 | 1 | 1 |
| E | 0 | 0 | 1 | 0 |

Scientists call each sequence a **detection history**.

The sequence `0010` is particularly interesting. Without the third visit, you would have no evidence of presence at location E.

Winter chickadees move around in flocks, however, so our closure assumption would be questionable at small spatial scales. A winter exercise like this would therefore illustrate detection histories and temporary site use rather than provide a rigorous estimate of permanent occupancy.

That limitation is itself part of the exercise.

You are learning to recognize not only what your data might reveal, but what your data cannot legitimately establish.

---

## 10. The principle I want you to take away

There is a familiar expression:

> Absence of evidence is not evidence of absence.

Today's mathematics lets us improve upon it.

Absence of evidence **can** be evidence of absence — but its strength depends on how likely we would have been to obtain evidence if the thing were present.

If a bird sings loudly and continuously and you are an excellent observer, failure to hear it over repeated suitable surveys becomes meaningful.

If a bird is silent, elusive and difficult to distinguish from other species, the same number of unsuccessful surveys tells you much less.

A negative observation has no fixed evidential value.

Its value depends upon the quality of the observation process.

That is a principle you can carry from a Quebec forest into a medical laboratory, a police investigation, an archaeological excavation or an astronomical observatory.

**Before drawing conclusions about what exists, understand your ability to detect it.**

---

# Sources and further exploration

These are real scientific publications and resources you can consult directly. The first is the foundational paper behind today's article.

### 1. The original occupancy modelling paper

MacKenzie, D. I., et al. (2002). *Estimating Site Occupancy Rates When Detection Probabilities Are Less Than One.* **Ecology, 83**(8), 2248–2255.

The landmark paper establishing the widely used framework for estimating occupancy while accounting for imperfect detection.

[Read the research paper — DOI](https://doi.org/10.1890/0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2)

### 2. A deeper treatment of occupancy modelling

MacKenzie, D. I., et al. (2017). *Occupancy Estimation and Modeling: Inferring Patterns and Dynamics of Species Occurrence*, second edition. Academic Press.

A comprehensive treatment of the subject, including study design, detection probabilities and changes in occupancy over time.

[Explore the book — ScienceDirect](https://www.sciencedirect.com/book/9780124071971/occupancy-estimation-and-modeling)

### 3. How scientists actually fit these models

Fiske, I., & Chandler, R. (2011). *unmarked: An R Package for Fitting Hierarchical Models of Wildlife Occurrence and Abundance.* **Journal of Statistical Software, 43**(10), 1–23.

An open-access scientific article describing statistical tools used by wildlife researchers. You don't need to understand the programming yet.

[Read the open-access article](https://doi.org/10.18637/jss.v043.i10)

### 4. How observation effort affects citizen-science research

Johnston, A., et al. (2021). *Analytical guidelines to increase the value of community science data: An example using eBird data to estimate species distributions.* **Diversity and Distributions, 27**, 1265–1277.

Particularly relevant to anyone who contributes bird observations to citizen-science projects.

[Read the research article](https://doi.org/10.1111/ddi.13271)

### 5. The species featured in today's case

Cornell Lab of Ornithology — *Black-throated Blue Warbler*.

[Identification, behaviour, habitat and sound recordings](https://www.allaboutbirds.org/guide/Black-throated_Blue_Warbler/overview)

---

# Your evolving curriculum

| Item | Current record |
|---|---|
| Article | 001 |
| Subject | Imperfect detection and occupancy modelling |
| New mathematical skill | Calculating repeated detection probabilities |
| New scientific vocabulary | Occupancy, identifiability, closure, conditional independence |
| Cross-disciplinary connections | Ecology, medicine, postal delivery |
| Assumed existing strength | Field observation and bird identification |
| Understanding demonstrated | Awaiting your answers |
| Next difficulty adjustment | Based on your results |

I will distinguish between material you've **encountered**, material you've **understood**, and material you've **demonstrated you can apply**. Those are three different levels of learning.

---

# Your three questions

These are designed to test understanding rather than memory. You may use a calculator and refer back to the article. There is no advantage in guessing quickly.

### Question 1 — Reconstructing an unseen population

A researcher surveys 100 locations twice for the presence of the Canada Warbler (*Paruline du Canada*).

The results are:

| Detection history | Locations |
|---|---:|
| Detected both times | 12 |
| Detected only on the first visit | 18 |
| Detected only on the second visit | 18 |
| Never detected | 52 |

Assuming the simplified model used in today's article applies, what percentage of the 100 locations would you estimate are actually occupied?

### Question 2 — The elusive owl

An owl has a 30% probability of being detected during each independent visit to an occupied location.

If you visit that location four times, what is the probability, expressed as a percentage to one decimal place, that you will detect the owl **at least once**?

### Question 3 — Recognizing a broken assumption

A researcher conducts four surveys of the same woodland locations during May and June. Between the second and third surveys, several breeding pairs establish new territories at previously unoccupied locations.

Which assumption of the simplified occupancy model has been directly violated?

**A.** Correct identification  
**B.** Closure  
**C.** Conditional independence  
**D.** Equal observer experience
