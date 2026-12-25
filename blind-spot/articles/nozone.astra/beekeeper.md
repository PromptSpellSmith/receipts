I like this idea very much. You have a particularly good foundation for this kind of learning: 31 years of practical industrial experience, years of observing living systems through your bees, and the experience of running a small business. Those are three quite different ways of understanding the world.

I want to build bridges between them, and occasionally take you somewhere entirely unfamiliar.

We'll call this series **The Moving Edge**.

Each article will:
- Start with something within your experience and lead into something less familiar.
- Introduce at least one important idea that you can use outside the original subject.
- Require some thinking on your part, rather than simply giving you information.
- Include reliable, checkable sources.
- Finish with three questions that test understanding, not memory.

I'll use your answers to adjust the difficulty and keep track of the ground we've covered. I won't assume that because you're experienced in beekeeping, you want to read about bees every day. We'll explore mathematics, biology, engineering, economics, psychology, history, philosophy and other fields.

One practical limitation: I can't initiate a new message each morning on my own in this chat. But whenever you return, just write **“Next article”** and we'll continue, using our available conversation history to avoid repetition.

Let's begin.

---

# The Moving Edge · No. 1
## When every measurement is correct, but the conclusion is wrong

**Friday, 25 December 2026**  
*Fields: Statistics · Beekeeping · Industrial engineering · Scientific reasoning*  
*Reading time: 8 minutes | Difficulty: 3/5*

> A man can keep meticulous records for twenty years and still draw exactly the wrong conclusion from them.

Today's subject is a mathematical phenomenon that has confused doctors, engineers, scientists, judges and economists.

It is particularly dangerous because it doesn't require anybody to make a mistake in measuring, recording or calculating anything.

Every individual number can be correct.

Even the arithmetic can be correct.

And yet the conclusion can be completely backwards.

## 1. An experiment with your 42 colonies

Imagine that you decide to compare two different breeding lines of Carniolan queens.

We'll call them **Line A** and **Line B**.

You introduce 21 queens from each line into your colonies. At the end of the season, you weigh the extracted honey from every colony separately.

Your notebook gives you these results:

| | Line A | Line B |
|---|---:|---:|
| Colonies | 21 | 21 |
| Total honey | 294 kg | 462 kg |
| Average per colony | 14 kg | 22 kg |

These are invented figures for our experiment, not actual research results about queen lines.

Line B has produced approximately **57% more honey per colony**.

That is a substantial difference. If you were ordering queens for next year, Line B would appear to be the obvious choice.

But there is something I haven't told you.

Your colonies are distributed between your two apiaries outside Maribor. One site had excellent forage that year, while the other experienced a disappointing nectar flow.

Let's open your notebook again and examine the sites separately.

### Apiary 1 — Excellent forage

| | Line A | Line B |
|---|---:|---:|
| Colonies | 3 | 18 |
| Average yield | **26 kg** | 24 kg |
| Total yield | 78 kg | 432 kg |

### Apiary 2 — Poor forage

| | Line A | Line B |
|---|---:|---:|
| Colonies | 18 | 3 |
| Average yield | **12 kg** | 10 kg |
| Total yield | 216 kg | 30 kg |

Now stop for a moment.

Read those tables again.

**Line A outperformed Line B at both apiaries.**

- At the good site, Line A produced 2 kg more per colony.
- At the poor site, Line A produced 2 kg more per colony.

Yet when we combine the results, Line B appears to produce 8 kg more per colony.

Nothing has been falsified. No figures have changed.

How can the winner at both sites become the loser overall?

---

## 2. Simpson's paradox

This phenomenon is known as **Simpson's paradox**, named after British statistician Edward H. Simpson, who described it in a scientific paper in 1951.

It occurs when a relationship observed within separate groups disappears or reverses when those groups are combined.

In our example, the explanation lies in how the colonies were distributed.

```text
                 GOOD SITE       POOR SITE

Line A              3               18
                   ███          ██████████████████

Line B             18                3
              ██████████████████    ███
```

Most of Line B enjoyed excellent forage.

Most of Line A suffered poor forage.

The advantage of location was much greater than the observed advantage of the queen line.

When we combined the results, we were unknowingly measuring two things at once:

1. The productivity associated with each breeding line.
2. The advantage of being placed at the better location.

We thought we were comparing queens.

**We were largely comparing landscapes.**

This is an example of what scientists call *confounding*.

A confounding variable is a factor that can distort the relationship we are trying to understand because it is connected to both the exposure or treatment and the outcome.

In our experiment, apiary location is the problem.

---

## 3. What would a fair comparison look like?

Suppose we wanted to correct for this unequal distribution.

We could ask a slightly different question:

*What average yield would we expect from each line if both were distributed equally between the two sites?*

We already have the necessary figures.

For Line A:

\[
\frac{26+12}{2}=19\text{ kg}
\]

For Line B:

\[
\frac{24+10}{2}=17\text{ kg}
\]

| | Original average | Equal-site average |
|---|---:|---:|
| Line A | 14 kg | **19 kg** |
| Line B | **22 kg** | 17 kg |

The apparent 8 kg disadvantage has become a 2 kg advantage.

This technique is called **standardisation**. We compare two groups under the same distribution of conditions.

But notice something important.

We haven't discovered a universal, true average that was somehow hiding inside the numbers.

We have answered a different, more useful question.

The original averages correctly describe what happened that particular year. The standardised averages estimate what might happen under an equal distribution between sites, assuming the observed site-specific yields are representative.

Those are not the same question.

That distinction is one of the foundations of modern scientific reasoning.

---

## 4. You probably encountered this in the truck factory

Imagine two machines producing metal components.

The factory manager examines the monthly quality report:

| Machine | Rejected components |
|---|---:|
| Machine A | 4% |
| Machine B | 2% |

He concludes that Machine B is more accurate and proposes replacing Machine A.

But an experienced worker points out that Machine A is used primarily for difficult components with very narrow tolerances, while Machine B produces mainly straightforward components.

The manager separates the records.

| Type of component | Machine A | Machine B |
|---|---:|---:|
| Simple components | **0.5%** | 1% |
| Difficult components | **5%** | 6% |

Machine A has a lower rejection rate for both types of work.

It looks worse overall precisely because it is trusted with more difficult work.

There is something almost unfair about this.

The better machine may be punished because management recognises its superior capabilities and gives it harder assignments.

The same can happen to people.

- The most experienced surgeon may receive the most dangerous cases.
- The best mechanic may receive the most troublesome engines.
- The most capable teacher may be assigned the most difficult class.
- The strongest colonies may be selected for demanding pollination work.

A simple comparison of outcomes can reward the wrong person and punish the right one.

This is why performance measurements are much more difficult to design than they first appear.

---

## 5. A real case: university admissions

In 1973, the University of California, Berkeley, examined its graduate admissions figures.

The published analysis included the following headline results:

| Applicants | Applications | Admitted |
|---|---:|---:|
| Men | 8,442 | Approximately 44% |
| Women | 4,321 | Approximately 35% |

At first glance, women appeared to face a considerable disadvantage.

However, researchers examined the applications department by department.

They found that women tended to apply to departments with much lower admission rates, while men more frequently applied to departments that accepted a larger proportion of their applicants.

The department-level analysis produced a very different picture from the overall figures, with the authors reporting a small aggregate tendency in favour of women after accounting for department.

The research was published in *Science* in 1975.

There is an important further lesson here.

The analysis did not establish that the entire educational system was free from discrimination. It addressed a narrower question about departmental admission decisions. Why applicants ended up choosing different departments remained a separate question.

Once again, the meaning of the numbers depended on precisely what question was being asked.

---

## 6. The deeper problem: should we always separate the groups?

By now, you might reasonably conclude:

> Whenever I have combined data, I should divide it into smaller groups.

Unfortunately, that rule would sometimes lead you into another error.

Consider two different situations involving your bees.

### Situation A: Apiary location

You are comparing queen lines, but one line is concentrated at a better location.

```text
Apiary location ──────► Queen-line allocation
       │
       └──────────────► Honey production
```

Location influences which line is placed where and also influences honey production.

Accounting for location helps you make a fairer comparison.

### Situation B: Spring colony strength

Suppose, instead, that one queen line has a genetic tendency towards faster spring development.

```text
Queen genetics
      │
      ▼
Spring colony strength
      │
      ▼
Honey production
```

You decide to compare only colonies that have identical spring strength.

That sounds fair.

But now you may have removed one of the very advantages you wanted to measure.

If Line A produces more honey partly because it builds a larger workforce before the main nectar flow, eliminating the difference in workforce removes part of its genuine biological advantage.

Scientists call this intermediate step a **mediator**.

A confounder and a mediator are fundamentally different:

| | Confounder | Mediator |
|---|---|---|
| What is it? | A common cause or source of distortion | A step through which an effect operates |
| Bee example | Apiary location | Spring development caused by genetics |
| If measuring the total genetic effect | Generally account for it | Generally do not adjust it away |

This is where statistics becomes something more than mathematics.

**You need knowledge of how the world actually works before you can decide how to analyse its numbers.**

A statistician who knows nothing about bees might make a poor decision about which variables to control. An experienced beekeeper who understands colony development can help prevent that mistake.

The mathematics and the practical knowledge need each other.

---

## 7. How this connects to Seeley's *Honeybee Democracy*

You've read *Honeybee Democracy* twice, so consider the decision-making process of a swarm.

A scout discovers a prospective nest cavity, evaluates it and communicates its assessment through dancing. Other scouts investigate, and support develops for competing sites.

Now imagine a researcher studying whether the distance to a cavity affects the recruitment of scouts.

The researcher observes that distant cavities receive more recruitment than nearby ones.

Would that prove that bees prefer distant cavities?

Certainly not.

Perhaps, in that particular landscape, the distant cavities happened to be larger, drier and better protected.

Cavity quality could be confounding the apparent relationship between distance and recruitment.

The researcher might therefore provide artificial nest boxes of comparable quality at different distances, deliberately controlling the conditions.

This illustrates why carefully designed experiments are so powerful.

Rather than trying to untangle every misleading relationship afterwards, we try to prevent those relationships from misleading us in the first place.

---

## 8. How I would design your queen experiment

If you genuinely wanted to compare two breeding lines across your 42 colonies, I would suggest a **randomised block experiment**.

The idea was developed in agricultural experimental science, particularly through the work of Ronald Fisher in the early twentieth century.

Your two apiaries would form the blocks.

Assuming 21 colonies at each site, you might arrange them like this:

| | Line A | Line B |
|---|---:|---:|
| Apiary 1 | 11 | 10 |
| Apiary 2 | 10 | 11 |
| Total | 21 | 21 |

Within each apiary, assign queen lines randomly rather than consciously choosing which colony receives which queen.

You could also record initial colony strength before introducing the queens and use it to help balance the groups.

Then maintain comparable management and record:

- Extracted honey.
- Swarming attempts.
- Queen failures and supersedures.
- Winter survival.
- Spring development.
- Varroa population development.
- Additional labour required.

Importantly, a queen failure should not simply disappear from the records. Reliability may itself be a characteristic worth measuring.

And the experiment should ideally run across multiple seasons. With only 42 colonies, natural variability could easily produce misleading differences in a single year.

You would also want to distinguish the characteristics of particular queens from those of an entire breeding line.

There is another fascinating possibility: a line might genuinely perform better at one site and worse at the other.

That is called a **genotype–environment interaction**. It is a different phenomenon from today's paradox, and one worth exploring in a future article.

---

## 9. A tool to carry into everyday life

The next time you encounter a statement such as:

- Organic farms produce less food.
- Older employees have more accidents.
- One hospital has a higher death rate.
- A particular country has better schools.
- One bee breed produces more honey.
- A certain treatment doubles the recovery rate.

Before accepting the conclusion, mentally ask four questions:

1. **What exactly is being compared?**
2. **Were the groups operating under comparable conditions?**
3. **Could a third factor explain the apparent difference?**
4. **Would accounting for that factor remove a distortion or remove part of the real effect?**

That fourth question is the most difficult.

It takes us from ordinary statistics into a field called **causal inference** — the science of working out what actually causes what.

It is one of the most intellectually interesting areas of modern science, and I think you have the practical background to go quite far into it.

### The idea I want you to remember

> **An average tells us what happened to a group. It does not, by itself, tell us what would have happened to that same group under different conditions.**

Much of science, and much of good decision-making, consists of understanding that difference.

---

## Sources and further reading

These are real, published sources. You needn't read all of them; I've indicated what each contributes.

**1. Edward H. Simpson (1951) — “The Interpretation of Interaction in Contingency Tables”**  
*Journal of the Royal Statistical Society, Series B, 13(2), 238–241.*

The original paper after which the paradox was named. Mathematically more demanding than today's article.

[Read the original paper — DOI](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

**2. Judea Pearl (2014) — “Understanding Simpson's Paradox”**  
*The American Statistician, 68(1), 8–13.*

Explains why arithmetic alone cannot tell us whether to use combined or separated data, and why causal knowledge is necessary.

[Read the paper — DOI](https://doi.org/10.1080/00031305.2014.876829)

**3. P. J. Bickel, E. A. Hammel and J. W. O'Connell (1975) — “Sex Bias in Graduate Admissions: Data from Berkeley”**  
*Science, 187(4175), 398–404.*

The original investigation of the university admissions example.

[Read the study — Science](https://doi.org/10.1126/science.187.4175.398)

**4. Stanford Encyclopedia of Philosophy — “Simpson's Paradox”**

An excellent deeper discussion of the logical and philosophical problems behind the paradox.

[Read online, free](https://plato.stanford.edu/entries/paradox-simpson/)

**5. National Institute of Standards and Technology (NIST) — Randomized Block Designs**

A practical engineering and experimental-design explanation of the method proposed for the queen experiment.

[Read online, free](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm)

---

# Your three questions

Try to answer these without looking back if possible. A pencil and paper are allowed.

### Question 1 — Calculation

Two queen lines produce the following average yields:

| | Forest site | Meadow site |
|---|---:|---:|
| Line X | 30 kg | 16 kg |
| Line Y | 27 kg | 14 kg |

Next year, you intend to keep **60% of your colonies at the forest site and 40% at the meadow site**.

Assuming these site-specific yields remain representative, what is the expected average yield per colony for each line under that distribution, and by how many kilograms does the better line win?

### Question 2 — Causal reasoning

A factory employs two welders. Welder A is more experienced and is therefore assigned most of the difficult welding jobs.

You want to determine which welder produces fewer defects when performing comparable work.

Is the difficulty of the job, in this comparison, best treated as:

- **A.** A confounding factor.
- **B.** A mediator of the welder's physical welding technique.
- **C.** An irrelevant factor.
- **D.** The outcome being measured.

### Question 3 — The difficult one

A new breeding line produces colonies that develop earlier in spring. Because of this early development, they collect more acacia honey.

You want to measure the **total effect of choosing this breeding line on acacia honey production**.

A researcher proposes comparing the new and old lines only among colonies that have exactly the same number of adult bees at the beginning of the acacia flow.

Assuming earlier development is genuinely caused by the breeding line, which statement is correct?

- **A.** This necessarily produces a more accurate estimate of the total effect.
- **B.** This may remove part of the genuine advantage of the new breeding line.
- **C.** This cannot influence the result.
- **D.** This automatically eliminates all confounding factors.

---

Send me your three answers, preferably with a sentence explaining your reasoning for the last one.

I will use not only whether you get them right, but **how you arrive at your answers**, to judge where the next edge of your knowledge lies.
