I’d like to make this a kind of **personal, evolving curriculum for intellectual growth**, rather than a daily collection of interesting facts.

The distinction matters. Knowing more things isn't necessarily the same as becoming capable of thinking more deeply.

We'll use Vygotsky's [Zone of Proximal Development](https://www.simplypsychology.org/zone-of-proximal-development.html) as our guiding principle: the space between what you can already understand independently and what you can understand with some carefully chosen assistance.

Since this is our first conversation, I don't yet know your educational background, intellectual strengths, or blind spots. Rather than making you complete a questionnaire, I'll discover them through your responses.

### How we'll approach this

- **Adaptive difficulty.** Your answers will determine whether we go deeper, introduce a new abstraction, or build missing foundations.
- **Scaffolding.** I'll provide enough structure to make difficult concepts accessible, but leave some of the intellectual work to you.
- **Interdisciplinary connections.** We'll move between mathematics, philosophy, psychology, biology, economics, physics, history, computer science and other fields.
- **Transfer over memorization.** Understanding a principle means being able to recognize and apply it in an unfamiliar context.
- **Intellectual continuity.** I'll keep track of what we've covered within our available conversation history, avoiding unnecessary repetition while building on previous knowledge.
- **Verifiable knowledge.** Each article will include genuine, checkable sources, preferably primary research or authoritative academic material.
- **Three diagnostic questions.** Each article will end with three objectively answerable questions, progressively testing comprehension, application and transfer.

One practical limitation: I can't independently initiate a message every day from this conversation. But whenever you return and say **“Next article,”** I'll continue the sequence. Keeping this conversation going will help preserve our learning history.

Let's begin with a concept that can fundamentally change how you interpret evidence.

---

# Day 1 — When seeing more evidence makes you more wrong

### The invisible mathematics of selection

**Fields:** Statistics · Causal inference · Medicine · Psychology · Epistemology  
**Difficulty:** Initial calibration — intermediate  
**Reading time:** 8–10 minutes  
**Core concept:** Collider bias  
**Prerequisites:** Basic percentages and logical reasoning

> Sometimes, two things appear to be related precisely because you have restricted your attention to the cases in which you can observe them.

## 1. Why do talented people sometimes seem less hardworking?

Imagine you're admitted to one of the world's most prestigious universities.

After spending several months there, you notice something interesting.

The exceptionally intelligent students tend to study less. Meanwhile, the students who study relentlessly often seem less naturally gifted.

You observe this repeatedly. You interview hundreds of students. You collect data, measure cognitive ability, record study hours and establish a statistically significant negative correlation.

You conclude:

**Natural intelligence and conscientiousness are negatively related.**

Perhaps intelligent people never develop discipline because they have always found things easy. Perhaps hardworking people compensate for their lack of natural ability.

Both explanations sound plausible.

But what if I told you that, in this hypothetical population, intelligence and conscientiousness are completely independent?

And that your observations are nevertheless entirely accurate?

How could both things be true?

Before continuing, try to construct an explanation yourself.

The important detail is not what you measured.

It's **where you measured it**.

---

## 2. Let's build a miniature universe

Imagine a population of 400 students.

Each student possesses two characteristics:

- High or ordinary natural ability.
- High or ordinary diligence.

For simplicity, these characteristics are independently distributed, with each occurring in half the population.

| | Highly diligent | Ordinarily diligent | Total |
|---|---:|---:|---:|
| High ability | 100 | 100 | 200 |
| Ordinary ability | 100 | 100 | 200 |
| **Total** | **200** | **200** | **400** |

Among highly intelligent students, 50% are highly diligent.

Among ordinarily intelligent students, 50% are highly diligent.

There is no relationship whatsoever between the two characteristics.

Now introduce a university with a simple admissions policy:

**You must possess either high ability or high diligence, or both.**

The university admits 300 students.

Here's the population you now observe:

| | Highly diligent | Ordinarily diligent | Total |
|---|---:|---:|---:|
| High ability | 100 | 100 | 200 |
| Ordinary ability | 100 | 0 | 100 |
| **Total** | **200** | **100** | **300** |

Look carefully at what has happened.

Among admitted students:

- **50%** of those with high ability are highly diligent.
- **100%** of those with ordinary ability are highly diligent.

Suddenly, intelligence and diligence are negatively associated.

Nobody's personality changed. Nobody became more or less intelligent. No causal relationship emerged between the two characteristics.

All we did was remove 100 people from our field of observation.

**We manufactured a statistical relationship through selection alone.**

This is a form of *collider bias*, closely related to a phenomenon known as *Berkson's paradox*.

---

## 3. The hidden architecture of causality

To understand why this happens, we need to introduce a language used in modern causal inference: **directed acyclic graphs**, or DAGs.

A DAG represents assumptions about causal relationships using arrows.

Our university example looks like this:

```text
Natural ability             Diligence
       │                        │
       │                        │
       └──────────► ◄───────────┘
                  Admission
```

Or, more compactly:

```text
Ability ──────► Admission ◄────── Diligence
```

Both characteristics influence admission.

Admission is called a **collider** because two causal arrows collide at it.

Now comes the counterintuitive principle:

> Two independent variables can become statistically dependent when we condition on their common effect.

To *condition on* something means to restrict our analysis according to its value, or otherwise incorporate information about that value into our analysis.

Examples include:

- Looking only at admitted students.
- Studying only hospitalized patients.
- Interviewing only successful entrepreneurs.
- Analyzing only published scientific research.
- Including a particular variable as a statistical control in a regression model.

In our example, learning that somebody has been admitted gives us information about the possible relationship between their characteristics.

If I tell you:

> Alex was admitted to the university.

You know relatively little about Alex's diligence.

But if I add:

> Alex has ordinary natural ability.

You immediately know Alex must be highly diligent.

Why?

Because otherwise Alex couldn't have been admitted.

Knowledge of one cause has now become informative about the other cause, even though the causes themselves were originally independent.

This phenomenon is also known in probabilistic reasoning as **explaining away**.

And it turns out to be relevant to everything from artificial intelligence to medical diagnosis.

---

## 4. A burglar, an earthquake and an artificial intelligence system

Imagine a house with a sensitive alarm system.

Two events can trigger the alarm:

- A burglary.
- An earthquake.

Assume burglaries and earthquakes occur independently.

```text
Burglary ──────► Alarm ◄────── Earthquake
```

You receive a notification that the alarm has gone off.

Naturally, your estimated probability of a burglary increases.

Then you discover that an earthquake has just occurred nearby.

What happens to your estimated probability of a burglary?

It decreases relative to your estimate immediately after hearing the alarm.

Not because earthquakes prevent burglaries.

Not because burglars are afraid of earthquakes.

But because the earthquake provides an alternative explanation for the evidence you observed.

This is a classic structure in **Bayesian networks**, which are mathematical systems for representing uncertain knowledge and updating beliefs.

Notice that the university and burglar-alarm problems have completely different subject matter but exactly the same underlying structure.

| University | Alarm system |
|---|---|
| Natural ability | Burglary |
| Diligence | Earthquake |
| Admission | Alarm activation |
| Selection into university | Observing an activated alarm |
| One characteristic helps explain admission | One event helps explain the alarm |

Recognizing the same abstract structure beneath different surface details is an important step toward genuine understanding.

You're no longer learning isolated facts.

You're acquiring a reusable mental model.

---

## 5. When this mistake becomes medically dangerous

Let's move from hypothetical examples to a real problem in epidemiology.

### The birth-weight paradox

Maternal smoking during pregnancy is harmful. It increases the risk of low birth weight, among other adverse outcomes.

Low birth weight is itself associated with increased infant mortality.

Yet researchers historically observed something deeply puzzling:

**Among infants of sufficiently low birth weight, those born to mothers who smoked sometimes exhibited lower mortality rates than those born to nonsmoking mothers.**

Does smoking somehow protect vulnerable infants?

No such conclusion follows.

Consider a simplified causal model:

```text
Maternal smoking ─────► Low birth weight ◄───── Other harmful factors
                                                         │
                                                         ▼
                                                   Infant mortality
```

Other harmful factors might include serious congenital abnormalities or underlying medical conditions.

Now restrict your analysis to low-birth-weight infants.

Among infants whose mothers did not smoke, something else is more likely to explain their low birth weight.

Some of those alternative explanations may carry particularly high mortality risks.

Among infants whose mothers smoked, smoking itself may help explain their low birth weight.

By selecting infants according to a shared consequence of smoking and other harmful factors, we can generate a misleading association between smoking and those factors.

That association can distort the observed relationship between smoking and mortality.

The apparent protective association can therefore arise without smoking providing any protective benefit.

This is one influential causal explanation of the birth-weight paradox, examined by epidemiologists Hernández-Díaz, Schisterman and Hernán in 2006.

The actual medical causal system is considerably more complicated than this diagram. But the simplified model exposes the mechanism through which the misleading association can arise.

### Pause for thought

Researchers often try to make comparisons fairer by comparing people with similar characteristics.

In this case, comparing infants of similar birth weight sounds exceptionally reasonable.

Yet that very decision can introduce bias.

This leads us to a much deeper problem.

---

## 6. Why controlling for more variables isn't necessarily better

You have probably encountered statements like:

> The researchers controlled for age, income, education, occupation, health status and 23 other variables.

This tends to inspire confidence.

More controls suggest greater rigor.

But whether controlling for a variable improves an analysis depends on its position in the causal system.

Consider three fundamental structures.

### A. The confounder

```text
                Temperature
                 ↙       ↘
      Ice cream sales    Swimming accidents
```

Higher temperatures increase both ice cream sales and participation in swimming.

Consequently, ice cream sales and swimming accidents may be correlated.

Controlling for temperature can help remove this misleading association.

### B. The mediator

```text
Exercise ───► Improved cardiovascular fitness ───► Better health
```

Cardiovascular fitness is part of the mechanism through which exercise may improve health.

If you control for it, you may remove part of the very effect you're trying to measure.

Whether you should control for it depends on whether you want the total effect or a particular direct effect.

### C. The collider

```text
Ability ───► Admission ◄─── Diligence
```

Controlling for admission can introduce an association that wasn't previously there.

These three structures have radically different implications.

| Variable type | Causal role | Effect of controlling for it |
|---|---|---|
| Confounder | Common cause | Can remove bias |
| Mediator | Intermediate mechanism | Can remove part of the causal effect |
| Collider | Common effect | Can introduce bias |

These are simplified guidelines, not universal rules for complex causal graphs.

Nevertheless, the lesson is profound:

**You cannot determine what to control for from statistical associations alone. You need assumptions and knowledge about how the world generates the data.**

This is one reason causal inference is not simply a more sophisticated version of statistics.

It requires scientific knowledge, reasoning about mechanisms, and a willingness to make assumptions explicit.

---

## 7. The mathematics beneath the illusion

Let's move slightly beyond intuition.

Return to our university.

Let:

- \(A\) represent high ability.
- \(D\) represent high diligence.
- \(S\) represent successful admission.

Before selection:

\[
P(A)=\frac12
\]

\[
P(D)=\frac12
\]

Because the characteristics are independent:

\[
P(A\cap D)=P(A)P(D)=\frac14
\]

The probability of admission is:

\[
P(S)=\frac34
\]

Now let's examine admitted students.

The probability that an admitted student has high ability is:

\[
P(A\mid S)=\frac{200}{300}=\frac23
\]

Likewise:

\[
P(D\mid S)=\frac23
\]

If ability and diligence remained independent after selection, we would expect:

\[
P(A\cap D\mid S)
=
\frac23\times\frac23
=
\frac49
\]

But the actual probability is:

\[
P(A\cap D\mid S)=\frac{100}{300}=\frac13
\]

And:

\[
\frac13\neq\frac49
\]

Independence has disappeared.

In mathematical notation:

\[
A\perp D
\]

But:

\[
A\not\!\perp D\mid S
\]

Read this as:

> Ability and diligence are independent, but they are not independent conditional on admission.

If the notation is unfamiliar, don't worry about memorizing it. What matters today is understanding that independence can change when new information becomes available.

That idea will become foundational if we later explore Bayesian reasoning, information theory, machine learning or causal inference in greater depth.

---

## 8. What if your entire worldview contains selection bias?

Now let's leave the university.

Consider the evidence from which you construct your understanding of life.

### Entrepreneurship

You study exceptionally successful founders.

Some are brilliant strategists. Others seem extraordinarily lucky.

You observe that the luckier founders often appear less strategically capable, and vice versa.

```text
Strategic ability ───► Success ◄─── Luck
```

Could the apparent trade-off be partly generated by studying only successful people?

### Dating

You notice that among the people you would strongly consider dating, physical attractiveness and personality sometimes seem negatively associated.

```text
Attractiveness ───► Romantic interest ◄─── Personality
```

Could your own selection criteria be contributing to the pattern?

### Scientific publishing

Imagine that studies are more likely to be published if they have either exceptionally strong methodology or exceptionally surprising results.

```text
Methodological quality ───► Publication ◄─── Surprising results
```

Among published studies, methodological quality and surprisingness could become negatively associated, even if they were independent among all attempted studies.

These examples are illustrative hypotheses, not claims that the proposed relationships necessarily exist in the real world.

But they reveal something uncomfortable.

**The mechanisms that determine what you encounter can shape the relationships you believe exist in reality.**

Your experience is not a random sample of the universe.

Neither is your social circle, your news feed, your professional network, your bookshelf, or the scientific literature you encounter.

Each has passed through filters.

And those filters may be causally significant.

---

## 9. The philosophical leap: truth versus visibility

There is a deeper epistemological lesson here.

We often divide beliefs into two categories:

- Beliefs supported by evidence.
- Beliefs unsupported by evidence.

But collider bias reveals a third, particularly dangerous category:

**Beliefs supported by genuine evidence drawn from a misleadingly selected population.**

You can have:

- Accurate measurements.
- Honest researchers.
- Large datasets.
- Correct calculations.
- Statistically significant results.
- Replicable observations.

And still reach the wrong causal conclusion.

A larger sample drawn through the same biased selection mechanism may simply allow you to estimate the misleading association with greater precision.

In other words:

> More data can make you more certain of the wrong explanation.

This does not mean evidence is unreliable or that statistics should be distrusted.

It means that understanding **how evidence came into existence** is part of understanding the evidence itself.

---

## 10. A mental tool to take away

Whenever you encounter a surprising association, particularly within an exceptional or unusual population, run this four-step diagnostic.

### The selection test

1. **What population am I actually observing?**
2. **What determines whether something enters that population?**
3. **Could both variables I'm comparing influence that selection?**
4. **Could the relationship change or disappear if I observed the unselected population?**

The third question is particularly powerful.

It won't prove that collider bias is responsible, but it will tell you when to investigate the possibility.

The intellectual habit I want you to develop is to see not just the objects of observation, but also the mechanism that made them observable.

---

# Sources and further reading

I've arranged these approximately from accessible to technical.

### 1. Collider bias in modern scientific research

Munafò, M. R., et al. (2018). **Collider scope: when selection bias can substantially influence observed associations.** *International Journal of Epidemiology*, 47(1), 226–235.

[Read the paper](https://doi.org/10.1093/ije/dyx206)

An excellent introduction to how selection can distort associations in scientific research, including large observational studies.

### 2. The birth-weight paradox

Hernández-Díaz, S., Schisterman, E. F., & Hernán, M. A. (2006). **The Birth Weight “Paradox” Uncovered?** *American Journal of Epidemiology*, 164(11), 1115–1120.

[Read the paper](https://doi.org/10.1093/aje/kwj275)

The research behind the medical example in today's article.

### 3. Selection bias in the social sciences

Elwert, F., & Winship, C. (2014). **Endogenous Selection Bias: The Problem of Conditioning on a Collider Variable.** *Annual Review of Sociology*, 40, 31–53.

[Read the paper](https://doi.org/10.1146/annurev-soc-071913-043455)

A more extensive examination of collider bias, causal diagrams and their implications for empirical research.

### 4. The original historical paper

Berkson, J. (1946). **Limitations of the Application of Fourfold Table Analysis to Hospital Data.** *Biometrics Bulletin*, 2(3), 47–53.

[Read the original paper](https://doi.org/10.2307/3002000)

The historical work associated with Berkson's paradox.

### 5. A comprehensive resource for future exploration

Hernán, M. A., & Robins, J. M. (2020). **Causal Inference: What If.** Chapman & Hall/CRC.

[Free textbook and accompanying materials — Harvard University](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

Especially relevant is Chapter 8, on selection bias. This is considerably more technical than today's article and is not required reading.

---

# Your learning record — Day 1

| Dimension | Current status |
|---|---|
| Main concept | Collider bias |
| Supporting concepts | Conditional probability, causal graphs, explaining away |
| Mathematical exposure | Elementary probability and conditional independence |
| Cognitive skill | Identifying hidden selection mechanisms |
| Demonstrated mastery | Awaiting your answers |
| Difficulty calibration | Provisional |
| Articles completed | 1 |

Your performance will help me distinguish between several possible learning needs: mathematical fluency, abstract reasoning, causal intuition and the ability to transfer knowledge between domains.

I won't assume that getting an answer right necessarily means you've mastered the concept. A brief explanation of your reasoning will help me calibrate the next article much more accurately.

---

# Test your understanding

Try answering without rereading the article. The third question deliberately requires a small intellectual step beyond what I've explicitly explained.

### Question 1 — Conceptual understanding

In a population, creativity and technical ability are completely independent. A company hires applicants who possess exceptionally high creativity, exceptionally high technical ability, or both.

Among the company's employees, researchers discover a negative association between creativity and technical ability.

Which explanation is justified by the information provided?

**A.** Creativity inhibits the development of technical ability.  
**B.** Technical ability inhibits the development of creativity.  
**C.** Conditioning on hiring can induce a negative association between the two characteristics.  
**D.** The researchers must have measured at least one characteristic incorrectly.

### Question 2 — Mathematical application

A population of 10,000 people has two independently distributed characteristics:

- 20% possess exceptional analytical ability.
- 30% possess exceptional communication ability.

An organization accepts everyone who possesses **at least one** of these characteristics.

Among the accepted candidates, what percentage possess **both** exceptional analytical ability and exceptional communication ability?

Give your answer to two decimal places.

### Question 3 — Transfer to a new situation

Consider the following simplified causal model:

```text
Physical fitness ─────► Competition selection ◄───── Technical skill
       │
       ▼
Long-term health
```

Assume physical fitness and technical skill are initially independent, both increase the probability of selection, there are no other causal relationships, and researchers want to estimate the causal effect of technical skill on long-term health.

They have access to data on the entire population, including selected and non-selected individuals.

Which analytical strategy correctly avoids introducing collider bias?

**A.** Analyze only individuals selected for competition.  
**B.** Analyze the entire population without controlling for competition selection.  
**C.** Analyze the entire population while statistically controlling for competition selection.  
**D.** Analyze only individuals who were not selected for competition.
