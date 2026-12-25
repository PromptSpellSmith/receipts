I'd like to make this an ongoing, personalized intellectual apprenticeship rather than a series of interesting but disconnected articles.

The guiding principle will be Vygotsky's **Zone of Proximal Development (ZPD)**: the space between what you can understand independently and what you can understand with the right intellectual scaffolding.

The goal is not simply to accumulate knowledge. It is to **change the way you think about things you encounter in the world.**

## How we'll learn together

Since this is our first conversation, I don't yet have a reliable picture of your knowledge, interests, or intellectual strengths. I'll build that picture from your answers, including the mistakes you make and the reasoning behind them.

Each article will follow a few principles:

- **At the frontier:** Familiar enough to be accessible, unfamiliar enough to demand genuine thought.
- **Depth over breadth:** One important idea understood thoroughly rather than ten ideas encountered superficially.
- **Interdisciplinary connections:** Moving between science, philosophy, economics, mathematics, psychology, history, technology and other fields.
- **Active discovery:** Cases, thought experiments and questions that let you discover principles before I explain them.
- **Intellectual transfer:** Learning to recognize an idea outside the context in which you learned it.
- **Verifiable knowledge:** Real sources, preferably original research, academic publications and authoritative educational resources.
- **Adaptive difficulty:** Your answers will determine how much scaffolding the next article provides.
- **Cumulative learning:** We'll build a learning map, avoiding repetition while using previously mastered ideas as foundations for more advanced ones.

Every article will end with three questions with objectively assessable answers, testing understanding rather than memorization.

One practical limitation: I can't independently initiate a new message every day from this chat. If you return to this conversation each day and say **“Next article”**, I'll continue the sequence using our available conversation history.

Let's begin.

---

# The Moving Edge — Day 1
## Why the world can appear to work exactly opposite to how it actually works

*How observing more evidence can sometimes lead you further away from the truth.*

**Fields:** Statistics · Psychology · Medicine · Economics · Causal inference  
**Reading time:** 10–12 minutes  
**Difficulty:** 5/10 — Initial calibration  
**Core concept:** Collider bias  
**Prerequisites:** Basic arithmetic and logical reasoning

---

## 1. A curious observation about successful people

Imagine that you spend several years interviewing successful entrepreneurs.

After hundreds of interviews, you begin to notice something interesting.

The exceptionally intelligent entrepreneurs often seem relatively poor at networking. Meanwhile, the extraordinarily charismatic entrepreneurs often seem less intellectually impressive.

You begin to suspect a fundamental trade-off between intelligence and social ability.

Perhaps people who spend their early lives developing intellectual abilities neglect their interpersonal skills.

Perhaps highly sociable people spend less time developing analytical abilities.

Perhaps some neurological mechanism makes these two abilities compete for cognitive resources.

All three explanations sound plausible.

You decide to investigate further. You interview another thousand successful entrepreneurs.

The pattern becomes even stronger.

You collect more data, improve your measurement instruments and eliminate obvious sources of error.

The relationship persists.

Now consider a disturbing possibility:

**What if intelligence and social ability are completely independent in the underlying population, and your observations are nevertheless entirely accurate?**

Not because of measurement error.

Not because your sample is too small.

Not because anyone is lying.

But because of the mathematics of how people entered your sample.

Before reading further, think about this:

> How could two unrelated characteristics become negatively correlated simply because you are looking at successful people?

---

## 2. Let's construct a small universe

Imagine a fictional population of 100 potential entrepreneurs.

For simplicity, everyone has two characteristics:

- High or ordinary intelligence.
- Strong or ordinary networking ability.

These characteristics are distributed completely independently.

| | Strong networking | Ordinary networking | Total |
|---|---:|---:|---:|
| High intelligence | 25 | 25 | 50 |
| Ordinary intelligence | 25 | 25 | 50 |
| **Total** | **50** | **50** | **100** |

Notice that:

- Among highly intelligent people, 50% have strong networking abilities.
- Among ordinarily intelligent people, 50% have strong networking abilities.

Knowing someone's intelligence tells you absolutely nothing about their networking ability.

There is no association between the two characteristics.

Now introduce a rule into this fictional universe.

To become a successful entrepreneur, a person must possess **at least one** of these two exceptional characteristics.

They can succeed through intelligence, networking ability, or both.

This is deliberately simplified. We're building a mathematical model, not claiming that real entrepreneurial success works this way.

Here is what happens:

| | Strong networking | Ordinary networking |
|---|---:|---:|
| High intelligence | 25 ✅ | 25 ✅ |
| Ordinary intelligence | 25 ✅ | 25 ❌ |

The bottom-right group fails to become successful.

Now you arrive as a researcher and study only successful entrepreneurs.

Your observable universe looks like this:

| | Strong networking | Ordinary networking | Total |
|---|---:|---:|---:|
| High intelligence | 25 | 25 | 50 |
| Ordinary intelligence | 25 | 0 | 25 |
| **Total** | **50** | **25** | **75** |

Let's ask the same questions again.

Among highly intelligent entrepreneurs, what proportion have strong networking abilities?

\[
\frac{25}{50}=50\%
\]

Among ordinarily intelligent entrepreneurs, what proportion have strong networking abilities?

\[
\frac{25}{25}=100\%
\]

Something remarkable has happened.

**Intelligence and networking ability have become negatively associated, even though we explicitly constructed a universe in which they were independent.**

We haven't changed anyone's intelligence.

We haven't changed anyone's personality.

We haven't introduced any biological trade-off.

We have merely changed **who we are observing**.

---

## 3. The hidden structure: a collider

This phenomenon is called **collider bias**, a form of selection bias.

To understand it properly, we need to borrow a tool from causal inference: the causal diagram.

Consider the following structure:

```text
Intelligence ──────┐
                   ▼
                Success
                   ▲
Networking ────────┘
```

Or, more compactly:

```text
Intelligence ──→ Success ←── Networking
```

Both intelligence and networking ability influence success.

Success is called a *collider* because two causal arrows collide at it.

When we restrict our observations to successful people, we are doing something statisticians call **conditioning on the collider**.

Conditioning means restricting our analysis to a particular value or category of a variable, or statistically accounting for that variable.

In doing so, we can create an association between its causes that did not previously exist.

### Why does this happen intuitively?

Imagine I tell you that somebody is a successful entrepreneur in our fictional universe.

You know nothing else about them.

Then I tell you that they have ordinary intelligence.

What can you immediately deduce?

They must have strong networking abilities.

Now suppose instead that I tell you they are highly intelligent.

Their networking ability could be either strong or ordinary.

Information about intelligence has suddenly become informative about networking ability.

But only because you already know something about success.

**Knowing the outcome changes what its possible causes tell you about one another.**

This is one of the fundamental insights of causal reasoning.

---

## 4. A real historical case: the hospital paradox

In 1946, the statistician Joseph Berkson published a paper titled *Limitations of the Application of Fourfold Table Analysis to Hospital Data*.

He identified a problem with using hospital populations to investigate relationships between diseases.

Imagine two diseases, A and B.

Assume, for the sake of our example, that they occur independently in the general population.

However, having either disease increases your probability of being admitted to hospital.

```text
Disease A ──→ Hospitalization ←── Disease B
```

A researcher studies hospital patients and discovers that people with disease A are less likely to have disease B.

The researcher might conclude that disease A somehow protects against disease B.

But there may be no protective mechanism at all.

Among hospitalized patients, someone who does not have disease A is more likely to require some other explanation for being in hospital.

Disease B becomes one such explanation.

The hospital admission process itself can generate the association.

This phenomenon became known as **Berkson's paradox**, an important example of collider bias.

Notice the implications.

A researcher could:

- Collect accurate medical records.
- Use a large sample.
- Apply sophisticated statistical methods.
- Calculate extremely precise confidence intervals.
- Replicate the finding across several hospitals.

And still reach an incorrect conclusion about the relationship between the diseases in the general population.

The fundamental problem is not necessarily the quality of the observations.

It is the process determining which observations become available.

**Source:** [Berkson, J. (1946). Limitations of the Application of Fourfold Table Analysis to Hospital Data. *Biometrics Bulletin*.](https://doi.org/10.2307/3002000)

---

## 5. Why more data cannot necessarily save you

We often operate under an implicit assumption:

> The more evidence we collect, the closer we get to the truth.

This is only conditionally true.

We need to distinguish between two fundamentally different sources of error.

### Random error

Your sample differs from the population because of chance.

Increasing the sample size generally reduces this problem under appropriate sampling assumptions.

### Systematic bias

Your method of observation consistently directs you away from the quantity you actually want to estimate.

Increasing the sample size does not necessarily reduce this problem.

Imagine an archery target:

```text
Random error                 Systematic bias

    •     •                          •••
       •                            •••••
  •    ◎    •                  ◎     •••
     •   •
       •
```

The first archer is imprecise but approximately centered.

The second is extremely precise but consistently misses the target.

Increasing the amount of data can make you increasingly confident in the wrong answer.

In our entrepreneurial example, expanding the fictional population from 100 people to 100 million people would not eliminate the association among successful entrepreneurs if the proportions and selection rule remained the same.

It would simply allow you to measure that association with extraordinary precision.

This leads to an important epistemological distinction:

> **Precision is not the same as truth.**

Modern societies are exceptionally good at collecting data. They are not necessarily equally good at understanding the processes that generate that data.

---

## 6. Where else does this appear?

Let's move beyond statistics and see whether you can recognize the underlying structure in other fields.

### A. Psychology: Why might attractive people seem less kind?

Imagine that you choose romantic partners partly based on attractiveness and partly based on kindness.

Suppose, hypothetically, that these two attributes are independent in the general population.

However, you are more willing to date someone who is exceptionally attractive, exceptionally kind, or both.

```text
Attractiveness ──→ Dating selection ←── Kindness
```

Among the people you date, you might observe a negative association between attractiveness and kindness.

Your personal experience could gradually teach you that attractive people are less kind.

Yet this belief could be a consequence of your own selection criteria rather than a property of humanity.

An unsettling possibility emerges:

**Some of your beliefs about other people may be generated by the rules you use to choose which people enter your life.**

This is a hypothetical illustration, not an empirical claim that attractiveness and kindness are independent.

---

### B. Education: Why might talented students appear less hardworking?

Imagine a highly selective university.

Admission depends partly on natural academic aptitude and partly on sustained effort.

```text
Academic aptitude ──→ Admission ←── Effort
```

Inside the university, the students with exceptionally high aptitude may include some who did not need to work particularly hard to gain admission.

Students with more ordinary aptitude may have needed exceptional discipline.

A professor might consequently observe that naturally talented students tend to be less hardworking.

The professor could develop an elaborate psychological theory explaining why talent creates laziness.

But before developing that theory, we should ask whether admission itself helped produce the observed relationship.

A genuine psychological relationship could still exist. The point is that the observed association alone cannot establish it.

---

### C. Business: Why might great products have mediocre marketing?

Suppose commercial success depends heavily on two things:

- Product quality.
- Marketing effectiveness.

You study only commercially successful products.

You discover that products with outstanding marketing frequently seem less impressive in their underlying quality.

Meanwhile, exceptional products sometimes succeed despite relatively weak marketing.

```text
Product quality ──→ Commercial success ←── Marketing
```

It would be tempting to conclude that companies investing heavily in marketing neglect product development.

That could be true.

But selection alone could also help generate the relationship.

The companies with both poor products and poor marketing have largely disappeared from your dataset.

And their absence matters.

---

### D. Medicine: The COVID-19 research problem

During the COVID-19 pandemic, researchers had to confront collider bias in real time.

Participation in testing, inclusion in medical databases, hospitalization and other selection processes could depend on several factors simultaneously.

For example, imagine that both occupational exposure and underlying health conditions influence whether someone receives a test.

Restricting research to tested individuals can introduce associations that do not accurately represent the wider population.

A 2020 paper in *Nature Communications* examined how these mechanisms could distort conclusions drawn from COVID-19 datasets.

This wasn't an abstract statistical curiosity. It had implications for understanding disease risk and interpreting medical evidence during a global emergency.

**Source:** [Griffith et al. (2020). Collider bias undermines our understanding of COVID-19 disease risk and severity. *Nature Communications*, 11, 5749.](https://doi.org/10.1038/s41467-020-19478-2)

---

## 7. The deeper lesson: controlling for more variables can make an analysis worse

Now we're going to move slightly beyond the introductory level.

You have probably encountered statements such as:

> “The researchers controlled for age, income, education, lifestyle and numerous other variables.”

This often sounds reassuring.

It suggests that the researchers have eliminated alternative explanations.

But controlling for a variable is not inherently good.

Whether it helps or harms depends on the variable's role in the causal structure.

Consider two different structures.

### Structure 1: A confounder

```text
               Temperature
               ↙         ↘
    Ice cream sales     Swimming activity
                               ↓
                           Drownings
```

Ice cream sales and drowning incidents might be positively correlated because higher temperatures increase both ice cream consumption and swimming activity.

Temperature is a common cause.

Accounting for it can help remove a misleading association.

### Structure 2: A collider

```text
Intelligence ──→ Success ←── Networking
```

Success is a common effect.

Accounting for it can introduce a misleading association.

The distinction is profound:

| | Confounder | Collider |
|---|---|---|
| Causal structure | X ← Z → Y | X → Z ← Y |
| Role of Z | Common cause | Common effect |
| Without adjustment | Can create a misleading association | The path through Z is blocked |
| After adjustment | Can remove confounding | Can introduce bias |
| General strategy | Often adjust | Generally avoid adjusting for it when doing so opens a biasing path |

These are simplified structures. Real causal networks can contain many overlapping paths, requiring more careful analysis.

Nevertheless, this distinction overturns a common intuition.

**A statistical model containing more information is not necessarily a better causal model.**

You need to understand what the information represents.

This is one reason causal inference is such a rich field: it sits at the intersection of mathematics, empirical science, philosophy and knowledge about how the world works.

**Further reading:** [Cole et al. (2010). Illustrating bias due to conditioning on a collider. *International Journal of Epidemiology*.](https://doi.org/10.1093/ije/dyp334)

---

## 8. A connection to philosophy: the invisible machinery of experience

Let's take the idea one step further.

We tend to think of experience as a window onto reality.

But experience is closer to a filtered sample of reality.

Your experience of the world depends on:

- Where you live.
- Which profession you enter.
- Who you choose to associate with.
- Who chooses to associate with you.
- Which events become newsworthy.
- Which books get published.
- Which companies survive.
- Which people become famous.
- Which studies get conducted.
- Which studies get published.
- Which experiences you remember.

Each of these involves selection.

Not every selection process produces collider bias, but every selection process deserves examination when we generalize from observations.

Imagine trying to understand the physical properties of fish by studying only the fish caught in a particular net.

You discover that no fish are smaller than five centimeters.

You could reasonably ask whether smaller fish exist.

But the first thing you should probably do is inspect the net.

The same principle applies to knowledge.

Sometimes, the most important thing to investigate is not the evidence itself but **the mechanism through which the evidence became visible to you.**

---

## 9. A mental tool to keep permanently

Whenever you encounter a surprising association, particularly one involving an unusual or selected group of people, ask four questions:

### The Selection Audit

**1. What population am I trying to understand?**

Is it everyone, all entrepreneurs, all patients, all companies, or something else?

**2. Who actually appears in my evidence?**

Is it only successful entrepreneurs, hospitalized patients, surviving companies or published studies?

**3. What determines who enters that evidence?**

What characteristics influence admission, survival, visibility, participation or selection?

**4. Could the characteristics I'm comparing both influence selection?**

If so, consider whether conditioning on their common effect could generate or distort the relationship.

This does not prove that an observed relationship is artificial.

It tells you that you need additional evidence before interpreting the relationship causally or generalizing it to a different population.

That distinction is essential.

A newly acquired mental model should make you more discerning, not merely more skeptical.

---

## 10. What I want you to retain

If you forget the terminology tomorrow, remember these three ideas:

1. **Two independent characteristics can become associated when you select observations based on their common effect.**

2. **More data reduces certain kinds of uncertainty, but it does not automatically eliminate systematic bias.**

3. **Before explaining a pattern in reality, investigate whether your method of observing reality could have produced that pattern.**

The third is the most transferable.

It is a principle you can apply when reading scientific research, evaluating business advice, interpreting relationships, consuming news and examining your own beliefs.

---

## Sources and further exploration

These are arranged roughly in order of accessibility.

| Source | What you'll learn |
|---|---|
| [Seeing Theory — Brown University](https://seeing-theory.brown.edu/) | Interactive foundations of probability and statistical reasoning. |
| [Spurious Correlations — Tyler Vigen](https://www.tylervigen.com/spurious-correlations) | Memorable examples of why correlation requires careful interpretation, although not specifically collider bias. |
| [Cole et al. (2010) — Illustrating bias due to conditioning on a collider](https://doi.org/10.1093/ije/dyp334) | A concise academic treatment of today's central concept. |
| [Berkson (1946) — Limitations of the Application of Fourfold Table Analysis to Hospital Data](https://doi.org/10.2307/3002000) | The foundational historical paper. |
| [Griffith et al. (2020) — Collider bias and COVID-19](https://doi.org/10.1038/s41467-020-19478-2) | Application to a major modern public-health problem. |
| [Hernán & Robins — Causal Inference: What If](https://miguelhernan.org/whatif) | A freely available, comprehensive textbook for developing deeper expertise. |

For the educational philosophy behind this series: [Vygotsky (1978), *Mind in Society: The Development of Higher Psychological Processes*, Harvard University Press](https://www.hup.harvard.edu/books/9780674576292), especially Chapter 6, *Interaction Between Learning and Development*.

---

## Your learning map

I'll use this as the beginning of our evolving record.

| Dimension | Current status |
|---|---|
| Articles completed | 1 delivered |
| Core concept introduced | Collider bias |
| Supporting concepts | Conditional probability, causal diagrams, selection bias, confounding |
| Mathematical reasoning | Awaiting calibration |
| Causal reasoning | Awaiting calibration |
| Cross-domain transfer | Awaiting calibration |
| Mastery demonstrated | Not yet assessed |
| Current difficulty | 5/10 |

Your performance will help determine whether we move toward more advanced causal reasoning, explore a neighboring discipline, or introduce a different intellectual tool that complements today's lesson.

I won't assume that reading something means mastering it.

---

# Day 1 — Understanding test

Try to answer without looking back at the article. Include a short explanation of your reasoning alongside each answer so I can distinguish genuine understanding from a lucky guess.

### Question 1 — Quantitative understanding

A fictional academy has 1,000 applicants.

- 40% have exceptional mathematical ability.
- 50% have exceptional verbal ability.
- Mathematical and verbal abilities are statistically independent.
- The academy admits everyone with at least one exceptional ability and rejects everyone with neither.

**Among admitted students who do not have exceptional mathematical ability, what percentage have exceptional verbal ability? And among admitted students who do have exceptional mathematical ability, what percentage have exceptional verbal ability?**

Give both percentages.

### Question 2 — Causal reasoning

Consider the following causal diagram:

```text
             Genetics
             ↙      ↘
         Height    Lung capacity
```

Assume there are no other causal relationships between these variables.

A researcher wants to estimate the causal effect of height on lung capacity.

Which of the following is correct?

- **A.** Genetics is a collider, and controlling for it would introduce bias.
- **B.** Genetics is a confounder, and controlling for it would remove the association arising from the common cause.
- **C.** Genetics is a mediator between height and lung capacity.
- **D.** Genetics is irrelevant because it is not directly between height and lung capacity.

### Question 3 — Transfer to an unfamiliar situation

A scientific journal accepts papers if they have either exceptionally rigorous methodology or exceptionally surprising results, or both.

In the entire population of submitted papers, methodological rigor and surprising results are independent binary characteristics, and all four combinations occur.

A researcher examines only published papers and discovers that papers with exceptionally surprising results are less likely to have exceptionally rigorous methodology.

The researcher then increases the sample from 500 published papers to 500,000 published papers, with the same acceptance rule.

**Which outcome should we expect?**

- **A.** The negative association should disappear because the larger sample eliminates selection bias.
- **B.** The negative association should persist and generally be estimated more precisely, even though the characteristics are independent among all submitted papers.
- **C.** The negative association should become positive because larger samples reveal the true causal relationship.
- **D.** The negative association proves that surprising scientific discoveries cause researchers to become less rigorous.
