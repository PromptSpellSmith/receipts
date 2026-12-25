I’d like to make this a continuing intellectual apprenticeship rather than a series of interesting articles. The aim is not simply for you to know more, but for you to **acquire increasingly powerful ways of thinking that you can use independently.**

Since we're starting with a new account, I don't yet know your educational background, professional expertise, or intellectual blind spots. I do, however, have some initial clues from your request: you're familiar with educational psychology, interested in metacognition, and value understanding over memorization.

I'll treat those as starting hypotheses, not conclusions.

## How we'll approach your daily learning

Drawing on Vygotsky's [Zone of Proximal Development](https://www.hup.harvard.edu/books/9780674576292/mind-in-society), I'll aim to work in the space between what you can understand independently and what you can understand with appropriate guidance.

| Principle | How we'll apply it |
|---|---|
| **Adaptive difficulty** | Your answers will influence the complexity and abstraction of subsequent articles. |
| **Intellectual scaffolding** | We'll begin with intuitive examples and gradually remove that support. |
| **Interdisciplinary transfer** | We'll connect ideas across science, philosophy, economics, mathematics, psychology, history, and other fields. |
| **Active learning** | I'll invite you to make predictions before revealing explanations. |
| **Epistemic rigor** | Important claims will have traceable sources, with established findings distinguished from speculation. |
| **Knowledge tracking** | I'll maintain a record within this conversation of concepts covered, demonstrated mastery, and unresolved misunderstandings. |
| **Productive difficulty** | The goal is for some of each article to require genuine mental effort without becoming inaccessible. |

I won't repeat an article you've already read. Previously learned concepts may, however, become building blocks for more advanced ones.

One practical limitation: I can't independently initiate a message every day from this chat. If you return to this conversation and simply write **“Next article”**, I'll continue the sequence using our available learning history.

Let's begin.

---

# Day 1 — The invisible door that changes the truth

### How looking at more carefully selected evidence can make you understand the world less accurately

**Fields:** Statistics · Causal reasoning · Psychology · Medicine · Philosophy of science  
**Core concept:** Collider bias  
**Estimated reading time:** 10–12 minutes  
**Difficulty:** Intermediate, exploratory  
**Prerequisites:** Basic arithmetic and intuitive probability

---

## 1. A curious observation

Imagine you're a professor at an exceptionally prestigious university.

After several years of teaching, you begin to notice something peculiar about your students.

The exceptionally intelligent students seem, on average, less hardworking. Meanwhile, the exceptionally hardworking students seem somewhat less naturally intelligent.

You collect data. You administer cognitive tests. You measure hours spent studying. You control for the students' ages and academic subjects.

The relationship persists.

Intelligence and diligence appear to be negatively correlated.

You begin developing a theory:

> Perhaps intelligent people learn early in life that they can succeed without working particularly hard, while less intelligent people must compensate through discipline.

It's a plausible explanation. You might even be able to find psychological mechanisms supporting it.

But there is a problem.

**The relationship you've discovered might not exist in the wider population at all.**

In fact, imagine that intelligence and diligence are completely independent in the general population.

Your observations could still be accurate.

Your measurements could still be accurate.

Your statistical calculations could still be accurate.

And your theory could nevertheless be entirely wrong.

How?

Pause for a moment before continuing. Try to identify what makes the population you are studying unusual.

---

## 2. The invisible door

Suppose admission to this university is determined by two qualities:

- Intelligence
- Diligence

Applicants receive a score from 1 to 4 for each quality.

To be admitted, their combined score must be at least 5.

For simplicity, suppose every possible combination occurs equally often in the general population.

Here is the entire population:

| Diligence ↓ / Intelligence → | 1 | 2 | 3 | 4 |
|---|:---:|:---:|:---:|:---:|
| **4** | ✅ | ✅ | ✅ | ✅ |
| **3** | ❌ | ✅ | ✅ | ✅ |
| **2** | ❌ | ❌ | ✅ | ✅ |
| **1** | ❌ | ❌ | ❌ | ✅ |

✅ Admitted  
❌ Rejected

Before admission, intelligence tells us absolutely nothing about diligence.

Among applicants with intelligence 1, the average diligence is 2.5.

Among applicants with intelligence 4, the average diligence is also 2.5.

The variables are independent by construction.

But now look only at admitted students.

| Intelligence | Possible diligence scores among admitted students | Average diligence |
|---:|---|---:|
| 1 | 4 | 4.0 |
| 2 | 3, 4 | 3.5 |
| 3 | 2, 3, 4 | 3.0 |
| 4 | 1, 2, 3, 4 | 2.5 |

Something remarkable has happened.

The higher a student's intelligence, the lower their average diligence.

We've created a negative statistical relationship between two independent characteristics.

We haven't changed a single person.

We haven't changed anyone's intelligence.

We haven't changed anyone's work ethic.

**All we've done is change who gets through the door.**

This is an example of a phenomenon known as **collider bias**, closely related to what is historically called *Berkson's paradox*.

---

## 3. The structure beneath the illusion

To understand this more deeply, we need to borrow a tool from causal inference: the **directed acyclic graph**, or DAG.

A causal graph represents assumptions about how variables influence one another.

Our university example looks like this:

```text
Intelligence                 Diligence
      │                          │
      └──────────►  ◄────────────┘
                  Admission
```

Or, more compactly:

```text
Intelligence ──► Admission ◄── Diligence
```

Intelligence influences admission.

Diligence influences admission.

Neither intelligence nor diligence influences the other in our hypothetical world.

Notice that the two arrows collide at admission.

That's why admission is called a **collider**.

A collider is a variable that is a common effect of two other variables along a causal path.

The counterintuitive principle is this:

> Conditioning on a collider can create a statistical association between its causes, even when those causes were originally independent.

Here, *conditioning* means restricting our attention to particular values of a variable, or otherwise accounting for that variable in an analysis.

When you examine only admitted students, you are conditioning on admission.

And that changes what knowing one characteristic tells you about another.

### Why does this happen intuitively?

Imagine I tell you that a particular person has been admitted to our hypothetical university.

You now know that their combined score is at least 5.

Then I tell you that their intelligence score is only 1.

What must their diligence score be?

It must be 4.

Now suppose instead that their intelligence score is 4.

Their diligence could be anything.

Knowledge of one variable has suddenly become informative about the other because you already know something about their shared consequence.

This mechanism is sometimes called **explaining away** in probabilistic reasoning.

One explanation for an observed outcome can reduce the need for another explanation.

---

## 4. A second case: The burglar alarm

Let's move from education to artificial intelligence.

Imagine a house with a burglar alarm that can be triggered by either:

- A burglary.
- An earthquake.

Assume burglaries and earthquakes occur independently.

```text
Burglary ──► Alarm ◄── Earthquake
```

You're sitting at work when your neighbor calls.

Your alarm is ringing.

Naturally, your estimate of the probability that someone has broken into your house increases.

A few minutes later, you receive a notification that an earthquake has just occurred in your neighborhood.

What happens to your estimated probability of a burglary?

It falls relative to what you believed after hearing about the alarm alone.

Why?

An earthquake doesn't physically prevent a burglary. Burglars don't necessarily stop working when seismic activity increases.

Rather, the earthquake provides an alternative explanation for the alarm.

The alarm has made two otherwise independent events statistically informative about each other.

This is a classic example from Bayesian networks, a foundational framework in probabilistic artificial intelligence.

### The deeper connection

The university and the burglar alarm appear to belong to entirely different domains.

One concerns human characteristics and institutional selection.

The other concerns machines and probabilistic inference.

Yet mathematically, they share the same underlying structure.

```text
Cause A ──► Shared consequence ◄── Cause B
```

One important feature of intellectual expertise is the ability to recognize when apparently unrelated situations are instances of the same abstract structure.

You're not merely learning a statistical bias.

You're learning to recognize a pattern in how information behaves.

---

## 5. When controlling for more variables makes research worse

You've probably encountered statements such as:

> “The researchers controlled for age, income, education, occupation, medical history, lifestyle, and other relevant factors.”

Such statements tend to inspire confidence.

The implicit assumption is that the more variables researchers control for, the closer they get to the truth.

But this is not necessarily so.

To understand why, compare two different causal structures.

### Structure A: A confounder

```text
             Temperature
              ↙       ↘
     Ice cream sales   Swimming activity
                              ↓
                          Drownings
```

Ice cream sales and drownings might be positively correlated.

But eating ice cream is not necessarily causing people to drown.

Hot weather increases both ice cream consumption and swimming activity, with more swimming creating more opportunities for drowning.

Temperature is a common cause.

Controlling appropriately for such a common cause can help remove a misleading association.

### Structure B: A collider

```text
Intelligence ──► Admission ◄── Diligence
```

Here, controlling for admission creates a misleading association.

The distinction is fundamental:

| | Confounder | Collider |
|---|---|---|
| Causal role | Common cause | Common effect |
| Structure | `A ← C → B` | `A → C ← B` |
| Without conditioning | Can introduce a misleading association | Blocks this particular path |
| With conditioning | Can remove the misleading association | Can introduce a misleading association |

These descriptions apply to the simple structures shown; real causal networks can contain multiple interacting paths.

The crucial point is that **you cannot determine whether a variable should be controlled for merely by observing that it is statistically related to other variables.**

You must understand its causal role.

That requires knowledge about the world beyond the dataset itself.

And this takes us into philosophy.

---

## 6. Why data cannot always speak for itself

Consider these three causal possibilities:

```text
A ──► B
```

A causes B.

```text
A ◄── B
```

B causes A.

```text
A ◄── C ──► B
```

A and B share a common cause.

All three can produce an observed association between A and B.

Now add a fourth possibility:

```text
A ──► C ◄── B
```

We observe only cases selected according to C.

Again, we may observe an association between A and B.

A dataset showing an association between two variables does not, by itself, uniquely identify which of these mechanisms produced it.

This is one of the central problems of causal inference.

It also reveals a limitation of a popular idea in the age of big data: that sufficiently large amounts of information will eventually eliminate the need for theories.

Imagine our university professor increases the sample size from 100 students to 100 million students, all selected according to the same admission rule.

What happens?

The estimated negative correlation becomes more precise.

The uncertainty around the estimate shrinks.

The statistical evidence becomes increasingly compelling.

But the conclusion about the general population remains wrong.

**More data can make you more confident in precisely the wrong conclusion.**

This is because increasing sample size primarily addresses random sampling uncertainty. It does not automatically correct systematic selection bias.

There's a profound distinction here between two properties of knowledge:

- **Precision:** How consistently and narrowly you estimate something.
- **Validity:** Whether your method supports the conclusion you actually want to draw.

A measurement can be extraordinarily precise and systematically misleading.

---

## 7. A real-world case: COVID-19 research

Collider bias became particularly important during the COVID-19 pandemic.

In a 2020 paper published in *Nature Communications*, Gareth Griffith and colleagues examined how selection mechanisms could distort research into COVID-19 risk factors and disease severity.

During the early pandemic, people who received COVID-19 tests were not necessarily representative of the general population.

Testing could depend on factors such as:

- Symptoms
- Occupation
- Healthcare access
- Existing medical conditions
- Exposure to infected individuals
- Government testing policies

Imagine the following simplified structure:

```text
Healthcare occupation ──► Being tested ◄── Symptoms
```

Healthcare workers might receive tests because of occupational screening.

Other people might receive tests primarily because they are symptomatic.

Within the tested population, occupational status and symptoms could therefore become associated partly because of the selection process.

If researchers ignore this mechanism, they risk attributing an observed relationship to biology or behavior when some of it arises from how people entered the dataset.

The paper discusses how such selection can distort associations, including potentially reversing their direction under certain conditions.

This doesn't mean that all observational pandemic research was unreliable. It means that understanding who was observed, and why, was essential to interpreting the results.

**The process that generates your evidence is itself part of the evidence.**

Source: [Griffith et al. (2020), “Collider bias undermines our understanding of COVID-19 disease risk and severity,” Nature Communications](https://doi.org/10.1038/s41467-020-19478-2).

---

## 8. Where this might be affecting your everyday thinking

Once you understand collider bias, you begin seeing potential examples everywhere.

The following are hypothetical applications, not claims that these relationships necessarily exist in reality.

### A. Successful entrepreneurs

Suppose business success can result from both exceptional skill and exceptional luck.

```text
Skill ──► Success ◄── Luck
```

If you examine only successful entrepreneurs, some less-skilled individuals may have needed unusually good luck to succeed.

Highly skilled individuals may have succeeded with more ordinary luck.

Within this selected population, skill and luck could appear negatively associated.

Studying only successful people can therefore distort your understanding of what produces success.

This is related to survivorship bias, although the two concepts are not identical.

### B. Romantic relationships

Suppose someone considers dating people based on a combination of physical attraction and intellectual compatibility.

```text
Attractiveness ──► Dating selection ◄── Compatibility
```

Among the people they choose to date, they might observe an apparent trade-off between attractiveness and intellectual compatibility.

They could gradually develop a belief that attractive people are generally less intellectually compatible with them.

But their own selection criteria may have contributed to producing that observation.

### C. The apparent trade-off between talent and personality

Imagine a company that recruits candidates based on technical excellence and interpersonal skills.

```text
Technical skill ──► Hiring ◄── Interpersonal skill
```

Employees with weaker interpersonal skills may have required exceptional technical abilities to get hired.

Employees with weaker technical abilities may have required exceptional interpersonal skills.

A manager studying only their employees might conclude that technical brilliance comes at the expense of social intelligence.

Yet the company's own hiring process could have manufactured part of that relationship.

### A question to carry with you

Think about the people you encounter regularly.

Your colleagues, friends, professional contacts, the authors you read, and the people whose opinions appear in your social media feed.

How did they enter your field of observation?

And which apparent relationships between their characteristics might be consequences of that process?

You don't need to answer this now. Let the question accompany you for a while.

---

## 9. One level deeper: The mathematics

Let's return to the university.

We'll use three variables:

- \(I\): Intelligence
- \(D\): Diligence
- \(A\): Admission

We constructed intelligence and diligence to be independent.

Mathematically:

\[
P(D=4\mid I=1)=P(D=4)=\frac14
\]

The vertical line means *given that*.

In ordinary language:

> The probability that someone has maximum diligence, given that they have minimum intelligence, is the same as the probability that anyone has maximum diligence.

Knowing their intelligence gives us no additional information.

Now introduce admission.

\[
P(D=4\mid I=1,A=1)=1
\]

Someone with intelligence 1 who was admitted must have diligence 4.

But:

\[
P(D=4\mid I=4,A=1)=\frac14
\]

Someone with intelligence 4 is admitted regardless of their diligence.

The probability has changed from 100% to 25%, depending on their intelligence.

We can express the essential discovery more abstractly:

\[
I \perp D
\]

But:

\[
I \not\!\perp D\mid A
\]

The symbol \(\perp\) means statistical independence.

In words:

**Two variables can be independent unconditionally, yet dependent conditionally.**

This challenges an intuitive assumption that learning more information must preserve the independence of things we already know are unrelated.

It doesn't.

Independence is not necessarily preserved when we introduce additional information.

One important qualification: conditioning on a collider does not always produce a negative association. The existence, magnitude, and direction of the induced association depend on the underlying probabilities and selection mechanism.

Learning the structure is more important than memorizing the direction.

---

## 10. A new mental instrument: The invisible-door test

From today onward, whenever you encounter a surprising correlation, try applying the following five-step procedure.

### Step 1 — Identify the population being observed

Who or what actually appears in the evidence?

### Step 2 — Identify the population being discussed

Is the conclusion about that same population or a broader one?

### Step 3 — Find the invisible door

What determined whether an observation entered the dataset?

### Step 4 — Identify the causes of entry

Could both characteristics you're studying have influenced whether someone passed through that door?

### Step 5 — Draw the arrows

If the selection mechanism has this structure:

```text
Characteristic A ──► Selection ◄── Characteristic B
```

consider whether the relationship could have been introduced or distorted by selection.

This is not proof that the observed relationship is false. It is a reason to investigate the selection process before accepting a causal explanation.

---

# The idea I want you to retain

If you forget the terminology, equations, and examples, remember this:

> **The relationships you observe within a group can be properties of the process that formed the group, rather than properties of the wider world.**

And beneath that lies an even more general intellectual principle:

**To understand what evidence means, you must understand how that evidence came to exist.**

This principle will become useful when we eventually explore scientific inference, evolutionary biology, economic institutions, artificial intelligence, and the philosophy of knowledge.

---

## Sources and further reading

These are ordered roughly from accessible to advanced. You don't need to read them all.

### 1. The foundational discovery

**Berkson, J. (1946).** Application of the Fourfold Table Analysis to Hospital Data. *Biometrics Bulletin*, 2(3), 47–53.

The historical paper describing how hospital admission selection can distort statistical relationships between diseases.

[Read the original paper on JSTOR](https://doi.org/10.2307/3002000)

### 2. A concise explanation of collider bias

**Cole, S. R., et al. (2010).** Illustrating bias due to conditioning on a collider. *International Journal of Epidemiology*, 39(2), 417–420.

A short, focused treatment of today's central mechanism.

[Read the paper](https://doi.org/10.1093/ije/dyp334)

### 3. A real-world application

**Griffith, G. J., et al. (2020).** Collider bias undermines our understanding of COVID-19 disease risk and severity. *Nature Communications*, 11, 5749.

An application of selection bias to urgent real-world scientific questions.

[Read the full open-access paper](https://www.nature.com/articles/s41467-020-19478-2)

### 4. The broader mathematical framework

**Hernán, M. A., & Robins, J. M. (2020).** *Causal Inference: What If.* Chapman & Hall/CRC.

An extensive textbook on modern causal inference. Chapter 8, on selection bias, is particularly relevant.

[Free textbook from the authors at Harvard](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

### 5. The connection to artificial intelligence

**Pearl, J. (1988).** *Probabilistic Reasoning in Intelligent Systems: Networks of Plausible Inference.*

A foundational work on Bayesian networks and probabilistic reasoning.

[Publisher's book page](https://www.sciencedirect.com/book/9780080514895/probabilistic-reasoning-in-intelligent-systems)

### 6. The philosophical and causal perspective

**Pearl, J. (2009).** Causal inference in statistics: An overview. *Statistics Surveys*, 3, 96–146.

A deeper exploration of the distinctions between statistical association, causal inference, and intervention.

[Read the open-access paper](https://doi.org/10.1214/09-SS057)

---

## Your learning record — Day 1

| Dimension | Current assessment |
|---|---|
| Prior knowledge | Not yet established |
| Concept introduced | Collider bias |
| Supporting concepts | Conditional probability, causal graphs, selection mechanisms, confounding |
| Reasoning skill targeted | Identifying hidden causes of observed associations |
| Mathematical level introduced | Elementary conditional probability |
| Conceptual mastery | Awaiting assessment |
| Transfer to unfamiliar situations | Awaiting assessment |
| Next difficulty adjustment | Based on your answers |

---

# Your three questions

These questions progress from understanding to calculation to transfer. Each has a determinate answer. Try answering without referring back to the article.

You are welcome to include your reasoning. A correct answer with sound reasoning tells me considerably more about your learning edge than a correct guess.

### Question 1 — Recognizing the structure

A hospital admits patients if they have either severe heart disease or severe lung disease, or both.

In the general population, these two diseases occur independently.

Among hospitalized patients, what association would you expect between the two diseases, assuming both diseases sometimes occur and neither is universal?

**A.** Positive association  
**B.** Negative association  
**C.** No association  
**D.** Perfect positive association

### Question 2 — Applying the mathematics

A company evaluates candidates on two independent characteristics:

- Creativity, scored from 1 to 5.
- Technical ability, scored from 1 to 5.

Every possible combination is equally common.

The company hires anyone whose combined score is at least 7.

Among hired candidates whose creativity score is exactly 3, **what percentage have a technical ability score of exactly 5?**

Give a numerical answer.

### Question 3 — Transferring the principle

A researcher wants to estimate the causal effect of exercise on cardiovascular health.

Assume the following causal relationships constitute the entire relevant causal model:

```text
Age ──────────► Exercise
 │                 │
 │                 ▼
 └───────────► Cardiovascular health

Exercise ──────────────► Fitness app usage
Cardiovascular health ─► Fitness app usage
```

The researcher has access to a representative sample of the entire population and can choose which variables to adjust for.

**Which adjustment strategy should the researcher use to estimate the total causal effect of exercise on cardiovascular health without introducing collider bias?**

**A.** Adjust for age only.  
**B.** Adjust for fitness app usage only.  
**C.** Adjust for both age and fitness app usage.  
**D.** Adjust for neither variable.
