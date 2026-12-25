# The Moving Edge
*A daily exploration of what you are almost ready to understand.*

I'd like to approach this as a long-term intellectual apprenticeship rather than a series of interesting facts.

Vygotsky's **Zone of Proximal Development (ZPD)** describes the distance between what someone can accomplish independently and what they can accomplish with appropriate guidance. That's where we'll aim to spend our time.

I don't know your intellectual background yet. But even the way you've framed this request suggests an interest in metacognition, interdisciplinary thinking, intellectual autonomy and understanding things from first principles. I'll use that as a starting hypothesis, not an assumption about your abilities.

### How we'll approach this

Each article will contain:

- **A central idea** — something that changes how you interpret the world.
- **An intellectual puzzle** — an opportunity to reason before receiving the explanation.
- **Scaffolding** — enough guidance to help you discover the principle yourself.
- **Connections between disciplines** — to make knowledge transferable.
- **A deeper layer** — something slightly beyond the day's central concept.
- **Sources** — preferably original research, academic publications and authoritative references.
- **Three diagnostic questions** — designed to distinguish genuine understanding from familiarity.

I'll use your answers, including your mistakes and reasoning, to adjust subsequent articles. I'll also maintain a learning record within this conversation so we can build on previous knowledge without unnecessarily repeating it.

One practical limitation: I can't independently initiate a new message every day here. If you return to this conversation and simply say **"Next article"**, we can continue where we left off.

Let's begin.

---

# Article 001 | The Hidden Mathematics of Selection

## Why intelligent people sometimes appear less hardworking — even when they aren't

**Friday, December 25, 2026 · 10-minute read**

| | |
|---|---|
| **Fields** | Statistics, psychology, medicine, economics, philosophy of science |
| **Central concept** | Collider bias |
| **Difficulty** | Intermediate — initial calibration |
| **Prerequisites** | Basic percentages and logical reasoning |
| **Thinking skill** | Distinguishing observed patterns from underlying reality |

---

## 1. A suspicious observation

Imagine you're a professor at one of the world's most selective universities.

After teaching there for many years, you notice something peculiar.

The most naturally intelligent students often seem relatively lazy. Meanwhile, the students who work extraordinarily hard often seem less naturally gifted.

You begin to suspect that intelligence and diligence are negatively correlated.

Perhaps intelligent people learn early in life that they can succeed without much effort. Perhaps people with less natural ability compensate by developing stronger work habits.

Both explanations sound psychologically plausible.

You collect data from thousands of students at your university. The negative correlation is statistically significant.

You publish your findings.

**But what if intelligence and diligence are completely independent in the general population?**

What if your data are accurate, your measurements are perfect, your statistical calculations are correct, and your conclusion is nevertheless wrong?

How could that happen?

Take a moment to construct an explanation before continuing.

There is a clue hidden in the very first sentence of this section.

---

## 2. Let's build a miniature universe

Imagine a population of 10,000 people.

For simplicity, we'll divide people into two categories on each of two characteristics:

- High or ordinary intelligence.
- High or ordinary diligence.

These categories are deliberately artificial. We're building a mathematical model, not making a claim about how human intelligence actually works.

Suppose intelligence and diligence are completely independent.

Half the population is highly intelligent. Half is highly diligent.

Our population looks like this:

| | Highly diligent | Ordinarily diligent | Total |
|---|---:|---:|---:|
| **Highly intelligent** | 2,500 | 2,500 | 5,000 |
| **Ordinarily intelligent** | 2,500 | 2,500 | 5,000 |
| **Total** | 5,000 | 5,000 | 10,000 |

Notice that:

- 50% of highly intelligent people are highly diligent.
- 50% of ordinarily intelligent people are highly diligent.

Knowing someone's intelligence gives you no information about their diligence.

There is no relationship.

### Now introduce a university

The university has a straightforward admission policy.

You must possess **at least one** of these characteristics:

- High intelligence.
- High diligence.

Having both also qualifies you.

The university therefore admits 7,500 people.

Here is the population the professor can observe:

| | Highly diligent | Ordinarily diligent | Total |
|---|---:|---:|---:|
| **Highly intelligent** | 2,500 | 2,500 | 5,000 |
| **Ordinarily intelligent** | 2,500 | **0** | 2,500 |
| **Total** | 5,000 | 2,500 | 7,500 |

Now calculate the percentages again.

Among highly intelligent students:

\[
P(\text{Highly diligent}\mid\text{Highly intelligent, admitted})
=\frac{2500}{5000}=50\%
\]

Among ordinarily intelligent students:

\[
P(\text{Highly diligent}\mid\text{Ordinarily intelligent, admitted})
=\frac{2500}{2500}=100\%
\]

Suddenly, intelligence and diligence appear negatively correlated.

| Population | Highly diligent among highly intelligent | Highly diligent among ordinarily intelligent |
|---|---:|---:|
| General population | 50% | 50% |
| University students | 50% | 100% |

The professor's observation is correct within the university.

But the relationship disappears in the general population.

**We have created a statistical relationship between two independent characteristics without changing a single person.**

All we changed was who we were allowed to observe.

---

## 3. The invisible third variable

This phenomenon is known as **collider bias**, a form of selection bias closely associated with **Berkson's paradox**.

The idea becomes much easier to understand visually.

Consider this causal diagram:

```text
Intelligence                 Diligence
      │                          │
      │                          │
      └──────────► ◄─────────────┘
                Admission
```

Both intelligence and diligence influence admission.

Admission is a common effect of the two variables.

In causal inference, a variable at which two causal arrows meet is called a **collider**.

More abstractly:

```text
       A ──────► C ◄────── B
```

A and B may be completely independent.

But if we restrict our observations to a particular value of C — a process statisticians call *conditioning* — we can introduce a relationship between A and B.

This is counterintuitive because we generally assume that collecting more information improves our understanding.

Sometimes, conditioning on additional information creates precisely the misunderstanding we're trying to eliminate.

### Why does this happen intuitively?

Imagine meeting a student from this university.

You know nothing about them except that they were admitted.

You then discover that they have ordinary intelligence.

What can you deduce about their diligence?

They must be highly diligent.

Otherwise, they couldn't have been admitted.

Now suppose you discover that another student is highly intelligent.

You cannot deduce whether they're particularly diligent, because their intelligence alone could explain their admission.

Knowing one possible explanation for an outcome changes how necessary another explanation appears.

This mechanism is sometimes called **explaining away** in probabilistic reasoning.

---

## 4. A simpler experiment you can perform yourself

Take two ordinary coins.

Flip them simultaneously.

Their possible outcomes are:

| Coin A | Coin B | Probability |
|---|---|---:|
| Heads | Heads | 25% |
| Heads | Tails | 25% |
| Tails | Heads | 25% |
| Tails | Tails | 25% |

The coins are independent.

Now introduce a rule:

> Record the result only if at least one coin shows heads.

Your recorded dataset becomes:

| Coin A | Coin B |
|---|---|
| Heads | Heads |
| Heads | Tails |
| Tails | Heads |

Consider these two questions:

- If Coin A shows tails, what must Coin B show?
- If Coin A shows heads, what is the probability that Coin B shows heads?

The answers are 100% heads and 50% heads, respectively.

Two physically independent coins have become statistically dependent in your recorded dataset.

They haven't communicated.

Neither coin has influenced the other.

You have simply imposed an observation rule.

This reveals a distinction that is fundamental to scientific reasoning:

> **A statistical dependency does not necessarily correspond to a physical or causal dependency.**

Sometimes the dependency exists because of the mechanism through which information reaches you.

---

## 5. Where this happens in the real world

### A. Medicine: when a risk factor appears protective

During the COVID-19 pandemic, researchers encountered a serious methodological problem.

Many early studies examined people who had been tested for COVID-19, hospitalized or otherwise identified through healthcare systems.

But being included in such datasets was not random.

People were more likely to enter those datasets for multiple reasons, including their underlying health, severity of symptoms and access to healthcare.

Consider this simplified hypothetical model:

```text
Underlying illness ──► Hospitalization ◄── Infection severity
```

Suppose someone can be hospitalized either because they have a serious underlying illness or because their infection is particularly severe.

Among hospitalized patients alone, those without underlying illnesses may need more severe infections to qualify for hospitalization.

Consequently, underlying illness could appear negatively associated with infection severity in the selected sample, even if no such protective effect exists in the wider population.

This is not merely a theoretical concern.

In 2020, Gareth Griffith and colleagues published a paper in *Nature Communications* explaining how collider bias could undermine attempts to understand COVID-19 disease risk and severity.[1]

It is one reason medical researchers must think carefully about who enters a study, who doesn't, and why.

---

### B. Business: why successful founders give misleading advice

Imagine two factors that independently increase a company's chance of success:

- The quality of its strategic decisions.
- Favorable external circumstances, or luck.

Suppose you're studying exceptionally successful companies.

```text
Strategic quality ───► Exceptional success ◄─── Luck
```

Among these companies, those that experienced extraordinary luck may have been able to survive considerable strategic mistakes.

Those that experienced little luck may have needed exceptionally good decisions to reach the same outcome.

You could therefore observe a negative relationship between strategic quality and luck among successful companies.

Now consider the implications for business literature.

A successful founder tells you:

> "I ignored conventional wisdom, took enormous risks and trusted my instincts."

You might infer that their behavior caused their success.

But you have selected the founder precisely because they succeeded.

You haven't observed all the people who followed the same strategy and failed.

Two related epistemic problems are operating here:

- **Survivorship bias:** The failures are missing from your observations.
- **Collider bias:** Selecting on success can distort relationships between the factors contributing to that success.

This example is illustrative, not evidence that successful founders generally make poor decisions.

The deeper lesson is that studying winners alone may be a poor way to discover how to win.

---

### C. Relationships: why attractive people might seem less kind

Imagine you're considering potential romantic partners.

Two characteristics influence whether you're interested enough to go on a date:

- Physical attractiveness.
- Kindness.

Suppose these characteristics are independent in the population.

You might be willing to date someone who is exceptionally attractive even if your initial impression of their kindness is unremarkable.

You might also date someone whose appearance you find less compelling because they seem exceptionally kind.

Your dating history could therefore contain a negative correlation between attractiveness and kindness that doesn't exist in the wider population.

```text
Attractiveness ───► Your interest ◄─── Kindness
```

You might eventually conclude:

> "Attractive people tend to be less kind."

But your own selection process may have contributed to producing the evidence for that belief.

This example exposes something particularly uncomfortable about human cognition.

**We don't merely interpret the evidence we encounter. Our decisions help determine which evidence we encounter in the first place.**

---

## 6. The deeper layer: when controlling for more variables makes science worse

You may have encountered scientific papers that say something like:

> "The association remained statistically significant after controlling for age, income, education, occupation and health status."

This often sounds reassuring.

The researchers have accounted for more factors. Surely their conclusions must be more reliable.

Not necessarily.

Whether controlling for a variable improves an analysis depends on its **causal role**, not simply its statistical relationship with the other variables.

Compare three fundamental causal structures.

### Structure 1: The confounder

```text
             C
            / \
           ▼   ▼
           A   B
```

C influences both A and B.

For example:

```text
          Hot weather
             /   \
            ▼     ▼
    Ice cream     Swimming
       sales      activity
```

Ice cream sales and swimming activity may be positively correlated because both increase during hot weather.

Controlling for weather can help remove this misleading association.

### Structure 2: The mediator

```text
A ──────► C ──────► B
```

C transmits a causal effect from A to B.

For example:

```text
Exercise ──► Improved fitness ──► Physical endurance
```

If you're trying to estimate the total effect of exercise on endurance, controlling for improved fitness can remove part of the very effect you're trying to measure.

### Structure 3: The collider

```text
A ──────► C ◄────── B
```

C is a common effect.

For example:

```text
Intelligence ──► Admission ◄── Diligence
```

Controlling for admission can introduce a misleading relationship.

### The three structures compared

| Variable type | Causal structure | Typical consequence of controlling for it |
|---|---|---|
| Confounder | A ← C → B | Can remove a noncausal association |
| Mediator | A → C → B | Can block part of a causal effect |
| Collider | A → C ← B | Can introduce a noncausal association |

These are simplified structures. Real-world causal networks can contain many overlapping paths, and the correct adjustment depends on the precise research question.

But the central lesson is profound:

**You cannot determine which variables to control for using correlations alone. You need some understanding of how the world generates the data.**

This is one of the foundations of modern causal inference.

It is also a bridge between statistics and philosophy.

---

## 7. A philosophical consequence: reality versus observable reality

Consider two layers of the world.

### Layer one: the process that generates events

- People become successful or unsuccessful.
- Patients develop illnesses.
- Students develop abilities.
- Companies grow or collapse.
- Individuals form relationships.

### Layer two: the process that determines which events become visible to you

- Successful people receive media attention.
- Hospitalized patients enter medical databases.
- Admitted students enter universities.
- Surviving companies publish annual reports.
- People you choose to meet enter your social experience.

Most of our reasoning concentrates on the first layer.

We ask:

*What caused this event?*

But rigorous reasoning also requires a second question:

*What caused me to observe this event rather than another one?*

In other words, there are two causal systems worth understanding:

```text
         THE WORLD
             │
             ▼
       Events occur
             │
             ▼
      Selection process
             │
             ▼
       Visible evidence
             │
             ▼
         Your beliefs
```

If you misunderstand the selection process, your beliefs can be systematically wrong even when your observations are entirely accurate.

This matters enormously in a world increasingly experienced through recommendation algorithms, social media, news organizations, scientific publications and personalized information feeds.

Each is, among other things, a selection mechanism.

Not every selection mechanism produces collider bias. But every selection mechanism deserves scrutiny.

---

## 8. A mental tool to take with you

Whenever you encounter a surprising association, ask yourself four questions:

1. **What is the underlying population?**
2. **Which members of that population am I actually observing?**
3. **What determines whether someone or something becomes observable?**
4. **Could both characteristics I'm comparing influence that selection process?**

If the answer to the fourth question is yes, investigate the possibility of collider bias.

| Observation | Potential selection mechanism |
|---|---|
| Wealthy entrepreneurs seem unusually reckless | Becoming a visible, successful entrepreneur |
| Famous artists appear psychologically troubled | Achieving or receiving public attention |
| Elite athletes seem less naturally talented when they train harder | Qualifying for elite competition |
| Popular online arguments seem unusually extreme | Receiving enough engagement to become visible |
| Published scientific findings seem overwhelmingly positive | Being selected for publication |

These are hypotheses to investigate, not conclusions.

Recognizing a possible bias does not prove that it exists, and certainly doesn't establish its magnitude.

The intellectually disciplined response is neither blind acceptance nor automatic disbelief.

It is to ask what evidence would distinguish the competing explanations.

---

## 9. One idea worth remembering

If you remember only one thing from today's article, remember this:

> **Before explaining a pattern in the world, explain how that pattern came to be visible to you.**

Sometimes the apparent relationship between two things tells you more about the filter through which you're observing reality than about reality itself.

---

# Sources and further reading

### 1. Collider bias in real-world medical research

Griffith, G. J., et al. (2020). *Collider bias undermines our understanding of COVID-19 disease risk and severity.* Nature Communications, 11, 5749.

[Read the full paper — Nature Communications](https://www.nature.com/articles/s41467-020-19478-2)

An accessible application of collider bias to an important real-world scientific problem.

### 2. The original description of Berkson's paradox

Berkson, J. (1946). *Limitations of the Application of Fourfold Table Analysis to Hospital Data.* Biometrics Bulletin, 2(3), 47–53.

[Original publication — DOI](https://doi.org/10.2307/3002000)

The historical foundation of the hospital-selection problem discussed in this article.

### 3. A rigorous interdisciplinary treatment of selection bias

Elwert, F., & Winship, C. (2014). *Endogenous Selection Bias: The Problem of Conditioning on a Collider Variable.* Annual Review of Sociology, 40, 31–53.

[Read the paper — Annual Reviews](https://doi.org/10.1146/annurev-soc-071913-043455)

Particularly useful if you want to understand the implications for sociology, regression analysis and causal reasoning.

### 4. Modern causal inference

Hernán, M. A., & Robins, J. M. (2020). *Causal Inference: What If.*

[Free textbook — Harvard University](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

An advanced but freely available textbook. Chapter 8, on selection bias, is especially relevant.

### 5. The educational framework behind this series

Vygotsky, L. S. (1978). *Mind in Society: The Development of Higher Psychological Processes.* Harvard University Press.

[Book — Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

Chapter 6 introduces the relationship between learning and development, including the Zone of Proximal Development.

---

# Your learning record

| Dimension | Current status |
|---|---|
| Articles completed | 1 delivered, awaiting assessment |
| Concepts introduced | Collider bias, Berkson's paradox, conditioning, confounders, mediators |
| Mathematical tools introduced | Conditional probability, independence |
| Reasoning skill introduced | Examining the selection mechanism behind observations |
| Demonstrated mastery | Not yet assessed |
| Difficulty calibration | Pending your answers |

I won't assume that reading something means you've learned it. Your ability to apply the principle to unfamiliar situations will be our primary measure of understanding.

---

# Test your understanding

Try to answer without looking back at the article. These questions increase in difficulty, and each has a definite answer.

### Question 1 — Numerical understanding

A scholarship program evaluates 1,000 applicants.

- 40% have exceptional academic ability.
- 30% have exceptional leadership ability.
- Academic and leadership ability are statistically independent.
- Applicants receive the scholarship if they possess **at least one** of these abilities.

Among scholarship recipients who **do not** have exceptional leadership ability, what percentage have exceptional academic ability?

### Question 2 — Causal structure

Two independent factors contribute to a building's annual electricity consumption:

- The number of electrical appliances.
- The amount of time those appliances are used.

A researcher studies only buildings whose annual electricity consumption falls within a very narrow range.

Assuming broadly comparable appliance power ratings and that both factors increase consumption, what relationship should the researcher expect to observe between the number of appliances and their average usage time?

**A.** Positive correlation  
**B.** Negative correlation  
**C.** No correlation

Identify which variable is the collider.

### Question 3 — Transfer and deeper reasoning

A researcher wants to estimate the **total causal effect** of education on income.

Suppose the following causal diagram accurately and completely represents the relevant relationships:

```text
Family wealth ──────► Education
      │                   │
      │                   ▼
      │              Occupational skill
      │                   │
      ▼                   ▼
    Income ◄──────────────┘
```

Which variables should the researcher control for to estimate the total causal effect of education on income?

**A.** Family wealth only  
**B.** Occupational skill only  
**C.** Both family wealth and occupational skill  
**D.** Neither variable

Give your choice and one sentence explaining why.

---

**Reply with your three answers, including your reasoning where possible.** Your reasoning will tell me more about your current intellectual edge than your score alone.
