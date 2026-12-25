I like this idea very much. I want to build something with you that, after a year, will have changed not just how much you know, but how you **notice things, investigate problems, and arrive at conclusions.**

You already have several kinds of intelligence that we can build on:

- **Practical systems knowledge:** managing rice, ducks, water, weather and labour together.
- **Strategic thinking:** your experience studying Chinese chess endgames.
- **Observational knowledge:** understanding tides, canal gates and the behaviour of living things.
- **Commercial reasoning:** dealing with buyers, fluctuating input prices and borrowing decisions.

I won't mistake your years of formal schooling for the limits of your intellectual ability.

We'll use Vygotsky's *zone of proximal development*: the territory between what you can already understand independently and what you can understand with a little assistance. As you become comfortable with an idea, I'll gradually remove that assistance.

## First, the three subjects I would give almost anyone

If I knew nothing about someone making this request, these would be my natural starting points:

1. **Confirmation bias:** why we favour evidence that supports what we already believe.
2. **Compound growth:** how small changes accumulate into surprisingly large results.
3. **First-principles thinking:** breaking complicated problems down into their fundamental truths.

I'm setting all three aside, including closely related subjects.

Instead, we're going somewhere that connects your experience as a farmer with a problem that has troubled professional scientists for decades.

---

# The Moving Edge — Day 1
### Friday, 25 December 2026

# When 1,000 observations are worth less than eight

*Fields: Agricultural science · Experimental design · Statistics · Scientific reasoning*

**Reading time:** 8–10 minutes  
**Difficulty:** A first step into university-level experimental science  
**New concept:** Pseudoreplication

---

## 1. An experiment on your own land

Imagine that a fertiliser dealer comes to you with a new product.

He claims it will increase your rice yield by 12% without requiring any additional labour.

Given how fertiliser prices have been rising, you are interested. But you are also experienced enough not to buy a large quantity simply because a salesman makes a promise.

You decide to conduct your own experiment.

You divide your 1.8 hectares into two equal sections.

| | Western section | Eastern section |
|---|---:|---:|
| Area | 0.9 ha | 0.9 ha |
| Fertiliser | Your usual product | New product |
| Rice variety | Same | Same |
| Planting date | Same | Same |
| Plants examined | 500 | 500 |
| Average grain weight per plant | 25 g | 28 g |

The new product appears to produce exactly 12% more grain per plant.

You have examined 1,000 plants. You have used the same rice variety, planted on the same day and managed both sections as similarly as possible.

That sounds like a fairly convincing experiment.

**But a scientist familiar with experimental design would tell you that you have only one experimental unit for each fertiliser.**

Not 500.

One.

Why?

Before reading further, spend a moment thinking about what the scientist might mean.

---

## 2. The hidden weakness

You know your land better than a visiting scientist does.

You might know that:

- One section holds water slightly longer.
- One section received more duck manure last season.
- One is a few centimetres lower than the other.
- Water enters one section before reaching the other.
- The soil underneath one section contains more clay.
- One section has historically suffered more disease.

Even if you cannot see these differences, they may exist.

Now imagine that the eastern section naturally produces 12% more grain than the western section, regardless of fertiliser.

Your experimental results could have been exactly the same even if the new product did absolutely nothing.

The problem is that you changed two things together:

- The fertiliser.
- The location.

You cannot separate their effects from these results.

A scientist calls this **confounding**.

But there is a second, more subtle problem.

All 500 plants in the eastern section share many of the same growing conditions. They are not 500 independent tests of what happens when you apply the new fertiliser to a piece of land.

They are 500 measurements inside a single application of the treatment.

There is an enormous difference between those two things.

---

## 3. A mistake with a scientific name

In 1984, an ecologist named Stuart Hurlbert published an influential scientific paper about a mistake he found throughout ecological research.

He called it **pseudoreplication**.

The word breaks down neatly:

- *Pseudo* means apparent but not genuine.
- *Replication* means repeating an experiment independently.

Pseudoreplication occurs when researchers treat observations as independent repetitions of a treatment when they are not.

Hurlbert examined 176 published experimental studies and identified pseudoreplication in 27% of them.

These were not inexperienced farmers conducting informal trials.

They were published scientific investigations.

**Source:** Stuart H. Hurlbert (1984), [Pseudoreplication and the Design of Ecological Field Experiments](https://doi.org/10.2307/1942661), *Ecological Monographs*, 54(2), 187–211.

The important distinction is between two kinds of units:

| Scientific term | Meaning | Your rice experiment |
|---|---|---|
| Experimental unit | The smallest unit independently assigned a treatment | A section of land |
| Sampling unit | Something measured within an experimental unit | An individual rice plant |

You had 1,000 sampling units.

But only two experimental units in total.

And only one experimental unit per treatment.

Measuring more plants makes your estimate of each section's average more precise. It does not tell you whether the difference between sections was caused by the fertiliser.

That distinction is the heart of today's article.

---

## 4. How to design a better experiment

Let's redesign your trial.

Instead of dividing your farm into two large sections, imagine selecting 16 suitable, equally sized experimental plots.

Arrange them into eight neighbouring pairs.

Within each pair, randomly decide which plot receives the usual fertiliser (A) and which receives the new fertiliser (B).

Your layout might look like this:

```text
             Water inlet
                  ↓
         ┌───────┬───────┐
 Pair 1  │   A   │   B   │
         ├───────┼───────┤
 Pair 2  │   B   │   A   │
         ├───────┼───────┤
 Pair 3  │   B   │   A   │
         ├───────┼───────┤
 Pair 4  │   A   │   B   │
         ├───────┼───────┤
 Pair 5  │   B   │   A   │
         ├───────┼───────┤
 Pair 6  │   A   │   B   │
         ├───────┼───────┤
 Pair 7  │   A   │   B   │
         ├───────┼───────┤
 Pair 8  │   B   │   A   │
         └───────┴───────┘
                  ↓
             Water outlet
```

The order above illustrates one possible random assignment.

There are three powerful scientific ideas in this design.

### Replication

Each fertiliser is independently applied to eight plots rather than one.

Now you can investigate whether the product works repeatedly under somewhat different conditions.

### Randomisation

You might toss a coin to decide which plot in each pair receives the new fertiliser.

Why use a coin when you know the land so well?

Because even an honest and experienced person might unintentionally favour one product when choosing where to apply it. Randomisation also helps protect against differences you do not know exist.

### Blocking

You compare neighbouring plots because they are likely to have more similar growing conditions than distant plots.

Each pair is called a **block**.

Instead of trying to make the entire farm uniform, you acknowledge that the farm is not uniform and design your experiment around that fact.

This combination is called a **randomised complete block design**.

It is a standard method in agricultural research.

**Source:** US National Institute of Standards and Technology (NIST), [Randomized Block Designs](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm).

There is an important practical qualification for your farm: the plots must be sufficiently separated and managed so that fertiliser does not simply travel from one to another through irrigation water. Otherwise, the treatments may interfere with one another.

Your knowledge of water movement would be essential to making this scientific design work in practice.

---

## 5. Now let the numbers speak

Suppose your improved experiment produces the following results.

These are invented figures for our lesson, not results from an actual fertiliser trial.

| Pair | Usual fertiliser (kg) | New fertiliser (kg) | Difference (kg) |
|---|---:|---:|---:|
| 1 | 51 | 55 | +4 |
| 2 | 48 | 51 | +3 |
| 3 | 56 | 58 | +2 |
| 4 | 44 | 49 | +5 |
| 5 | 53 | 52 | −1 |
| 6 | 47 | 50 | +3 |
| 7 | 50 | 54 | +4 |
| 8 | 55 | 59 | +4 |
| **Total** | **404** | **428** | **+24** |

The new fertiliser produced:

\[
\frac{428-404}{404}\times100=5.94\%
\]

Approximately 6% more grain.

It also performed better in seven of the eight pairs.

Now compare our two experiments.

| | First experiment | Second experiment |
|---|---:|---:|
| Apparent improvement | 12% | 5.94% |
| Independent plots per treatment | 1 | 8 |
| Randomised within pairs | No | Yes |
| Can examine consistency across locations | No | Yes |

Notice something interesting.

The experiment showing the **smaller improvement provides stronger evidence about whether the product actually works.**

The size of a claimed effect and the strength of the evidence supporting it are two different things.

We still haven't calculated exactly how much statistical uncertainty remains in the second experiment. Nor have we established whether it would work in another season.

Those are further questions.

But we have made a much better start.

---

## 6. The same problem among your 300 ducks

Let's leave the rice field.

Suppose you want to test a new duck feed.

You divide your ducks into two groups of 150.

- Pen A receives the usual feed.
- Pen B receives the new feed.

After a month, Pen B has produced 9% more eggs.

You have observed 300 ducks for 30 days.

That is 9,000 duck-days of observation.

Surely that is a large experiment?

Think about the pens.

Perhaps one gets more afternoon shade. Perhaps one has better ventilation. Perhaps ducks in one pen experienced more disturbance from people or animals passing nearby.

Perhaps an infection spread through one group but not the other.

If the feed is assigned to an entire pen, the experimental unit is generally **the pen**, not the individual duck.

You have again conducted a trial with only one experimental unit per treatment.

Even recording the egg production every day for another three months would not create independent pens.

This is why good animal nutrition studies often use several pens for each dietary treatment.

**Source:** NC3Rs Experimental Design Assistant, [Experimental unit](https://eda.nc3rs.org.uk/experimental-design-unit). This resource explains how shared housing and the level at which treatments are applied affect the identification of experimental units.

Here is a principle worth remembering:

> Repeating a measurement is not necessarily repeating an experiment.

---

## 7. What this has to do with Chinese chess

Now let's move into a different field.

Imagine you are studying a particular rook-and-pawn endgame.

You play the same starting position against the same opponent 20 times.

You win 18 times.

You might conclude that the position is winning.

But suppose your opponent repeatedly makes the same defensive mistake.

You have collected 20 results, yet all 20 may depend on the same underlying weakness.

Now imagine playing that position against eight different district-level players, each of whom has studied different defensive methods.

You win seven times.

Which collection of games tells you more about the strength of your technique against unfamiliar opponents?

Probably the second.

Neither collection of games mathematically proves that the position is winning. That would require establishing what happens against the best possible defence.

But the analogy reveals something important.

**Twenty repetitions can contain much less new information than eight genuinely different challenges.**

In chess, you already understand that a line must survive different defensive replies.

In experimental science, a claimed effect must survive different independent applications.

You can carry an intellectual skill from one field into another.

---

## 8. A deeper idea: Where does information come from?

Let's push one step beyond the practical examples.

Imagine that ten farmers tell you a new fertiliser is excellent.

That sounds like ten pieces of evidence.

But then you discover something.

All ten farmers heard it from the same dealer. None has actually used the product.

How many original sources of information do you have?

One.

Now imagine three other farmers independently tried the product on their own land and recorded their harvests.

Three reports might contain considerably more useful evidence than the previous ten.

This is not exactly the same experimental-design problem, but it shares an underlying structure: **information that appears separate may have a common origin.**

That idea reaches surprisingly far.

| Field | What appears to be independent | What might be shared |
|---|---|---|
| Agriculture | Hundreds of rice plants | One plot's soil conditions |
| Animal husbandry | Hundreds of ducks | One pen's environment |
| Medicine | Many patients | One hospital's procedures |
| Economics | Many businesses | One local economic shock |
| Journalism | Many news reports | One original source |
| Chess | Many victories | One opponent's weakness |

Whenever someone presents you with a large number of observations, try asking a different question.

Not just:

**“How many observations are there?”**

But:

**“How many independent opportunities were there for the claim to be tested?”**

This is a considerably more sophisticated question.

---

## 9. Something to think about while working tomorrow

Suppose you have enough money and time to make exactly 100 measurements in a rice fertiliser trial.

You have two possible arrangements:

- Measure 50 plants in each of two plots.
- Measure five plants in each of 20 plots.

Assume the plots can be independently treated, the measurements are representative, and the treatments are randomly assigned.

Which arrangement would generally be more useful for determining whether the fertiliser works across your land?

The second.

But don't jump to the conclusion that measuring many plants within a plot is useless.

If individual plants vary greatly, you still need enough measurements to estimate each plot's performance accurately.

There are two different sources of uncertainty here:

1. Variation **among plants within a plot**.
2. Variation **among plots across the farm**.

A good experiment must deal with both.

You have just approached the entrance to an important branch of statistics known as *hierarchical modelling*, in which scientists examine variation occurring at different levels of a system.

You don't need to learn its mathematics today.

For now, simply notice that the world is often organised in layers:

```text
Farm
 └── Plots
      └── Plants
           └── Panicles
                └── Grains
```

Or:

```text
Duck farm
 └── Pens
      └── Ducks
           └── Eggs
```

A thousand grains do not necessarily represent a thousand plants.

A thousand plants do not necessarily represent a thousand plots.

And a thousand plots from one farm do not necessarily represent a thousand farms.

Knowing which level matters is an important part of scientific intelligence.

---

# Today's knowledge to make your own

You do not need to memorise the entire article. I would like you to retain these four ideas.

| Concept | Meaning |
|---|---|
| **Experimental unit** | The smallest unit independently assigned a treatment. |
| **Pseudoreplication** | Mistaking repeated measurements for independent experimental repetitions. |
| **Randomisation** | Using chance to assign treatments and protect against systematic differences. |
| **Blocking** | Grouping comparable units together so that background differences interfere less with the comparison. |

### The sentence worth remembering

**The strength of evidence depends not only on how much we measure, but on what we have independently tested.**

---

## Sources and further reading

These are genuine scientific and educational sources. You don't need to read them all, but I want you to be able to check the foundations of what I teach you.

1. **Stuart H. Hurlbert (1984).** [Pseudoreplication and the Design of Ecological Field Experiments](https://doi.org/10.2307/1942661).  
   The influential original paper behind today's central concept.

2. **National Institute of Standards and Technology.** [Randomized Block Designs](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm).  
   An explanation of how blocking reduces the interference of unwanted variation.

3. **National Centre for the Replacement, Refinement and Reduction of Animals in Research.** [Experimental unit](https://eda.nc3rs.org.uk/experimental-design-unit).  
   Particularly relevant to understanding experimental design with groups of animals.

4. **Ronald A. Fisher (1926).** [The Arrangement of Field Experiments](https://doi.org/10.23637/rothamsted.8v61q).  
   A foundational historical paper showing how agricultural experiments helped shape modern statistics.

---

## How we will progress

I'll use your answers to judge whether the next article should move further into abstraction, introduce some mathematics, or provide another kind of intellectual bridge.

We will eventually travel well beyond agriculture. Your existing knowledge will be a starting point, not a boundary. Subjects may include engineering, biology, economics, mathematics, philosophy, history, physics and the study of complex systems.

I'll keep a learning record using the conversation history available to me, distinguishing between what we've covered and what you've demonstrated that you've mastered. We may reuse an old idea to understand a new one, but I won't deliberately teach the same lesson twice.

I can't initiate a message automatically each morning from this chat, so come back each day and simply write **“Today's article.”** You won't need to repeat these instructions.

---

# Your three questions — Day 1

These are designed to test understanding rather than memory. Each has a definite answer. I'll withhold the answers until you've replied.

### Question 1 — Identify the true sample size

A researcher has 240 ducks divided into 12 separate pens, with 20 ducks in each pen. Six pens are randomly assigned a new feed and six receive the usual feed. Feed is supplied collectively within each pen.

How many independent experimental units are there **for each feed treatment**?

- A. 120
- B. 20
- C. 12
- D. 6

### Question 2 — Recognise the hidden weakness

A farmer applies fertiliser A to the northern half of his field and fertiliser B to the southern half. He measures 100 plants in each half.

He then increases the number of plants measured to 5,000 in each half, without changing anything else.

Has he solved the problem of pseudoreplication?

- A. Yes, because 10,000 measurements are sufficient.
- B. Yes, provided he measures every plant accurately.
- C. No, because there is still only one independently treated section for each fertiliser.
- D. No, because he must measure at least three consecutive harvests.

### Question 3 — Transfer the principle into a new field

A government wants to test a new method of teaching mathematics. It has 20 schools, each with 100 pupils.

Which design would generally provide the strongest evidence about whether the teaching method works across schools, assuming the method must be applied school-wide?

- A. Use the new method in one school and the old method in one other school, examining all 200 pupils.
- B. Use the new method in the ten schools with the highest previous examination scores and the old method in the ten lowest-scoring schools.
- C. Match the schools into ten pairs using their previous examination scores, then randomly assign one school in each pair to each teaching method.
- D. Use the new method in all 20 schools and compare their results with last year's results.

**Reply with your three answers. For example: 1A, 2B, 3D.**
