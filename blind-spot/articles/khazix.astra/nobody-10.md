I'd like to build this into a **personal, evolving curriculum at the edge of your understanding**, rather than a series of interesting but disconnected articles.

Vygotsky's *zone of proximal development* (ZPD) is the distance between what you can understand independently and what you can understand with appropriate guidance. That's where we'll aim to work.

Since this is our first conversation, I don't yet have a reliable map of your knowledge. Rather than make assumptions about your education or expertise, I'll use the first few articles to calibrate it.

### How we'll approach this

- **Difficulty:** Just beyond your current understanding, but never obscure for the sake of being difficult.
- **Subject selection:** Psychology, mathematics, philosophy, economics, biology, physics, history, technology, systems thinking, and the connections between them.
- **Teaching method:** Concrete cases before abstractions, guided discovery before explanation, and application before memorization.
- **Knowledge tracking:** I'll use your answers and our conversation history to distinguish what you've mastered from what needs further development.
- **Originality:** We'll build on previous knowledge without unnecessarily reteaching it.
- **Verification:** Real academic papers, primary sources, and reputable resources linked throughout.
- **Assessment:** Exactly three objectively answerable questions at the end of each article. I'll withhold the answers until you've attempted them.

One practical limitation: I can't independently initiate a message every morning from this chat. Come back each day and say **"Next article"**, preferably in this conversation so I can follow your progress.

Let's begin.

---

# Article 001 — The Invisible Filter
## How perfectly accurate observations can lead you to completely false conclusions

**December 25, 2026 · 10–12 minute read**

| | |
|---|---|
| **Fields** | Statistics, causal inference, psychology, medicine, economics |
| **Difficulty** | ◉◉◉○○ — Initial calibration |
| **Prerequisites** | Basic arithmetic and logical reasoning |
| **Core concept** | Collider bias |
| **Mental skill** | Identifying hidden selection mechanisms |

> What if the problem isn't that the information you have is wrong, but that the process by which you acquired it has created a relationship that doesn't exist?

---

## 1. A curious observation about talented people

Imagine you're a professor at an extraordinarily selective university.

After teaching there for twenty years, you've noticed something peculiar.

The exceptionally intelligent students tend to be less hardworking. The exceptionally hardworking students tend to be less intelligent.

You've observed hundreds of students. You've measured their intelligence using standardized assessments and tracked their study hours. Your measurements are accurate.

Eventually, you develop a theory:

**Intelligent people tend to be less hardworking because they've learned that they can succeed without much effort.**

It's a plausible psychological explanation.

But what if, across the entire population, intelligence and diligence were completely independent?

Could your observations still be correct?

Pause for a moment before continuing.

How could two characteristics that have absolutely no relationship across a population appear negatively related in your classroom?

The answer lies somewhere you might not have thought to look.

**The admissions office.**

---

## 2. Let's construct a miniature universe

Imagine a population of 10,000 people.

For simplicity, we'll classify everyone along two dimensions:

- Higher or lower intelligence.
- Higher or lower diligence.

In our imaginary population, these characteristics are completely independent and evenly distributed.

| | High diligence | Low diligence | Total |
|---|---:|---:|---:|
| **High intelligence** | 2,500 | 2,500 | 5,000 |
| **Low intelligence** | 2,500 | 2,500 | 5,000 |
| **Total** | 5,000 | 5,000 | 10,000 |

Among highly intelligent people, 50% are highly diligent.

Among less intelligent people, 50% are highly diligent.

There is no relationship whatsoever.

Now introduce a university with one simplified admissions rule:

> You must have either high intelligence or high diligence, or both, to be admitted.

The university rejects only those applicants who have neither.

Here's what the admitted population looks like.

| | High diligence | Low diligence | Total |
|---|---:|---:|---:|
| **High intelligence** | 2,500 | 2,500 | 5,000 |
| **Low intelligence** | 2,500 | 0 | 2,500 |
| **Total** | 5,000 | 2,500 | 7,500 |

Look carefully.

Among highly intelligent admitted students, 50% are highly diligent.

Among less intelligent admitted students, **100% are highly diligent.**

Suddenly, there's a substantial negative association between intelligence and diligence.

Yet we have changed:

- Nobody's intelligence.
- Nobody's work ethic.
- Nobody's behavior.
- None of our measurements.

We've done nothing except decide **whom to observe**.

The relationship was manufactured by the selection process.

This phenomenon is called **collider bias**, and this particular kind of selection effect is closely associated with **Berkson's paradox**.

It is one of the most counterintuitive ideas in causal inference.

---

## 3. Why your brain finds this difficult

Suppose I tell you that someone has been admitted to our imaginary university.

You know nothing else about them.

Now I tell you that they have relatively low intelligence.

What have you learned about their diligence?

You immediately know it must be high.

Why?

Because you already know that they were admitted. If one explanation for their admission disappears, another must compensate.

This is sometimes called **explaining away**.

Consider another example.

You wake up and discover that your garden is wet.

There are two possible explanations:

- It rained overnight.
- The automatic sprinkler turned on.

Suppose these events are normally independent.

You then discover that the sprinkler was definitely running.

Does your confidence that it rained increase or decrease?

It decreases, assuming either event would explain the wet garden.

Not because sprinklers prevent rain.

Not because the sprinkler changes the weather.

But because you now have an alternative explanation for an outcome you've already observed.

Your knowledge of the outcome has connected two otherwise independent causes.

That's the conceptual heart of collider bias.

---

## 4. The geometry of causation

To understand the deeper principle, we need to borrow a tool from computer science, statistics, and philosophy: the **causal diagram**.

In these diagrams, arrows represent causal influence.

Our university example looks like this:

```text
Intelligence                  Diligence
       \                         /
        \                       /
         ▼                     ▼
              Admission
```

Both intelligence and diligence influence admission.

Admission is called a **collider** because two causal arrows collide there.

Ordinarily, this particular path between intelligence and diligence is blocked.

But when we restrict our observations to admitted students, we open it.

```text
Intelligence                  Diligence
       \                         /
        \                       /
         ▼                     ▼
          [ Admission = Yes ]
```

The brackets signify that we are selecting or *conditioning* on a particular value of admission.

**Conditioning** is a technical term that means restricting an analysis based on information we know about a variable. It can happen through:

- Selecting a particular group.
- Excluding certain observations.
- Comparing people within a particular category.
- Statistically controlling for a variable in a regression.

The general structure is:

```text
       X ──────► Z ◄────── Y
```

If X and Y are independent causes of Z, conditioning on Z can make X and Y statistically dependent.

Even if neither causes the other.

Even if they share no common cause.

Even if your data is perfectly accurate.

The association doesn't have to be negative in every possible example. Its direction and magnitude depend on how selection works.

But the underlying danger remains.

**Source:** [Elwert & Winship (2014), *Endogenous Selection Bias: The Problem of Conditioning on a Collider*, Annual Review of Sociology](https://doi.org/10.1146/annurev-soc-071913-043455).

---

## 5. The hospital that manufactured a medical relationship

This is not merely a mathematical curiosity.

In 1946, statistician Joseph Berkson published a paper identifying a serious problem in the interpretation of hospital data.

Imagine two unrelated diseases:

- Disease A.
- Disease B.

Either disease increases the probability of hospitalization.

Researchers examine hospital patients and discover that patients with Disease A are less likely to have Disease B than patients without Disease A.

An exciting possibility presents itself.

Could Disease A somehow protect people against Disease B?

Perhaps their immune mechanisms interfere with one another.

Perhaps one disease changes the body's chemistry in a beneficial way.

Before financing an expensive investigation, however, draw the diagram.

```text
Disease A                    Disease B
      \                         /
       \                       /
        ▼                     ▼
             Hospitalization
```

Among hospitalized patients, someone without Disease A may be more likely to have Disease B simply because something had to increase their chances of being hospitalized.

The population entering the hospital is not a neutral sample of the world outside it.

The apparent protective relationship could be entirely artificial.

The researchers may have discovered something about the hospital's admission mechanism rather than human biology.

**Original source:** [Berkson (1946), *Limitations of the Application of Fourfold Table Analysis to Hospital Data*, Biometrics Bulletin](https://doi.org/10.2307/3002000).

### A modern application: COVID-19

During the COVID-19 pandemic, researchers faced this very problem.

Who was included in early datasets?

Often, people who:

- Received a test.
- Experienced noticeable symptoms.
- Were hospitalized.
- Had access to medical services.
- Participated in particular research programs.

If both a suspected risk factor and COVID-19 severity influenced someone's probability of appearing in a dataset, analyzing only those people could distort the apparent relationship between the risk factor and severity.

In 2020, an international group of researchers published a paper specifically warning about collider bias in COVID-19 research.

Their concern was not simply insufficient data.

It was the structure of the data collection process.

**Source:** [Griffith et al. (2020), *Collider bias undermines our understanding of COVID-19 disease risk and severity*, Nature Communications](https://doi.org/10.1038/s41467-020-19478-2).

---

## 6. A more uncomfortable application: the people you admire

Let's leave medicine and enter the world of business.

Suppose entrepreneurial success depends on two factors:

- Skill.
- Luck.

For the purposes of this thought experiment, assume they're independent.

```text
Skill                           Luck
    \                           /
     \                         /
      ▼                       ▼
           Exceptional success
```

You decide to study 100 exceptionally successful entrepreneurs.

What might you discover?

Those with extraordinarily good fortune may have needed less skill to achieve their results.

Those who experienced relatively bad fortune may have needed extraordinary skill to overcome it.

Within your selected group, skill and luck could therefore appear negatively associated.

Now consider the implications for a person reading business biographies.

The reader encounters a billionaire who:

- Ignored conventional advice.
- Took enormous risks.
- Neglected formal education.
- Trusted intuition over analysis.
- Concentrated all their resources in a single venture.

The billionaire sincerely believes these decisions explain their success.

The reader finds this convincing. After all, the billionaire is extraordinarily successful.

But which people are absent from the bookshelf?

The thousands who made similar decisions and failed.

This brings us to a related concept: **survivorship bias**.

### Collider bias versus survivorship bias

| | Collider bias | Survivorship bias |
|---|---|---|
| **Central problem** | Selecting on a common effect can create or distort associations between its causes. | Observing survivors while overlooking failures can distort conclusions. |
| **Example** | Skill and luck appear negatively associated among successful founders. | Risk-taking appears unusually effective because unsuccessful risk-takers are missing. |
| **Question to ask** | What factors determined inclusion in this group? | Who disappeared before I could observe them? |

These mechanisms can overlap, but they aren't identical.

The deeper lesson is that **success is itself a selection criterion**, and selecting people based on success can distort our understanding of its causes.

A useful related study is Jerker Denrell's research on how undersampling failure can produce misleading beliefs about effective business practices.

**Source:** [Denrell (2003), *Vicarious Learning, Undersampling of Failure, and the Myths of Management*, Organization Science](https://doi.org/10.1287/orsc.14.3.227.15164).

---

## 7. Why more information can make you less informed

You may have encountered the following advice:

> Correlation is not causation. You should control for other variables.

Generally sensible advice.

But today's principle reveals something much more subtle.

**Controlling for an additional variable can make a causal estimate worse.**

To understand why, compare these two structures.

### Structure A — The common cause

```text
             Hot weather
              /       \
             ▼         ▼
       Ice cream     Swimming
          sales       accidents
```

Hot weather increases ice cream consumption and swimming activity, potentially increasing swimming accidents.

Ice cream sales and swimming accidents might therefore be positively associated, even though ice cream isn't causing the accidents.

Here, hot weather is a **confounder**: a common cause.

Accounting for it can help remove the misleading association.

### Structure B — The common effect

```text
       Intelligence       Diligence
                \         /
                 ▼       ▼
                 Admission
```

Admission is a **collider**: a common effect.

Accounting for it can introduce a misleading association.

Compare the two:

| | Confounder | Collider |
|---|---|---|
| **Structure** | X ← Z → Y | X → Z ← Y |
| **Z is a...** | Common cause | Common effect |
| **Before conditioning** | This path can create an association. | This path is blocked. |
| **After conditioning** | The path is blocked. | The path is opened. |
| **Typical implication** | Consider adjusting for it. | Generally avoid adjusting for it. |

This distinction is fundamental to modern causal inference, though real causal systems can require more complex analysis than these three-variable examples.

It also overturns the intuitive belief that including every available variable in a statistical analysis necessarily improves it.

To decide which variables to control for, you need some understanding of how the world produced them.

**The data alone doesn't always tell you that.**

For a deeper treatment, see [Hernán & Robins, *Causal Inference: What If* — freely available textbook, particularly Chapters 6–8](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/).

---

## 8. The mathematical edge — Why independence disappears

Let's move one step beyond intuition into formal reasoning.

Don't worry if you're unfamiliar with probability notation. The underlying idea is straightforward.

The expression:

\[
P(A)
\]

means the probability of A.

The expression:

\[
P(A\mid B)
\]

means the probability of A, given that we know B has occurred.

The vertical line means *given*.

Two events are independent when learning that one occurred provides no information about the probability of the other.

Mathematically:

\[
P(A\mid B)=P(A)
\]

Return to our university.

Let:

- \(I\) = high intelligence.
- \(D\) = high diligence.
- \(S\) = successful admission.

In the general population:

\[
P(D)=0.5
\]

And:

\[
P(D\mid I)=0.5
\]

Learning that someone is highly intelligent tells us nothing about their diligence.

Now restrict ourselves to admitted students.

Of the 7,500 admitted students, 5,000 are highly diligent.

Therefore:

\[
P(D\mid S)=\frac{5000}{7500}=\frac23
\]

But among admitted students who are highly intelligent:

\[
P(D\mid I,S)=\frac{2500}{5000}=\frac12
\]

These are no longer equal.

\[
\frac12\neq\frac23
\]

Knowing that an admitted person is highly intelligent now changes our estimate of their probability of being diligent.

We began with independence:

\[
I\perp D
\]

And ended with conditional dependence:

\[
I\not\!\perp D\mid S
\]

You have just encountered a foundational result in probabilistic reasoning:

> **Independence between two variables does not imply independence after conditioning on a third variable.**

That sentence has consequences for everything from medical research to artificial intelligence.

---

## 9. The connection to artificial intelligence

Imagine an AI system trained to identify the characteristics of outstanding employees.

It receives detailed employment records containing:

- Educational qualifications.
- Personality assessments.
- Interview scores.
- Technical ability.
- Subsequent job performance.

The dataset contains millions of records.

There is, however, one restriction.

It contains only people who were hired.

Imagine that the company historically hired applicants who demonstrated either exceptional technical ability or exceptional interpersonal skills.

```text
Technical ability            Interpersonal skills
              \                /
               ▼              ▼
                    Hired
```

The AI could discover that technical ability and interpersonal skills are negatively associated within its training data.

That association could be perfectly real among the company's employees but nonexistent among the broader applicant population.

If the system is then used to evaluate future applicants, it may be operating on relationships created by previous hiring decisions.

More computational power won't necessarily solve this.

Nor will collecting another million records through the same hiring process.

This illustrates a distinction that is critical in machine learning:

- **Learning a pattern in observed data.**
- **Learning a relationship that generalizes beyond the conditions under which the data was collected.**

Those are not necessarily the same achievement.

This issue also connects to the **selective labels problem**: we often observe outcomes only for people who passed through an earlier decision process. For example, employers observe job performance for hired candidates, but not for the rejected candidates who might have performed brilliantly.

**Source:** [Lakkaraju et al. (2017), *The Selective Labels Problem: Evaluating Algorithmic Predictions in the Presence of Unobservables*, KDD](https://doi.org/10.1145/3097983.3098066).

---

## 10. A tool to take into your everyday thinking

Whenever you encounter a surprising relationship, particularly within a highly selected population, apply the following four-step test.

### Step 1 — Identify the observation

What relationship am I being told exists?

For example:

> Extremely successful people tend to be unusually willing to take risks.

### Step 2 — Identify the boundary

Who had to satisfy some condition before they could be observed?

In this case, people had to become extremely successful.

### Step 3 — Identify the causes of inclusion

What factors determine whether someone crosses that boundary?

Perhaps risk-taking, financial resources, ability, timing, and luck.

### Step 4 — Reconstruct the missing population

Would I expect to see the same relationship if I could observe everyone before that selection took place?

You may not have enough information to answer this conclusively.

That's fine.

The objective isn't to dismiss every observed relationship. It's to recognize when the evidence is insufficient to support the explanation you've been offered.

---

## 11. The philosophical implication

There are at least three different ways our understanding of reality can go wrong.

1. **Measurement error:** We observe something inaccurately.
2. **Reasoning error:** We draw an invalid conclusion from what we observe.
3. **Selection error:** The structure of what becomes observable distorts the relationships we see.

The third is particularly dangerous because it can survive improvements in the first two.

You can have:

- Perfect measurements.
- Honest researchers.
- Enormous datasets.
- Flawless statistical calculations.
- Reproducible findings.

And still reach a deeply misleading conclusion about the wider world.

Why?

Because the process that determines what enters your field of observation is itself part of the causal system.

This is a useful mental shift to carry forward:

> **Whenever you study reality through a window, study the window too.**

---

# Your knowledge map — Day 1

| Concept | Current status |
|---|---|
| Collider bias | Introduced — awaiting assessment |
| Berkson's paradox | Introduced |
| Causal diagrams | Introduced |
| Conditional probability | Introduced |
| Explaining away | Introduced |
| Confounding versus selection | Introduced |
| Survivorship bias | Connected |
| Selective labels in AI | Connected |

### Potential directions from here

Depending on your answers, future articles might explore:

- **Simpson's paradox:** How a relationship can reverse when groups are combined.
- **Bayesian reasoning:** How to rationally change your beliefs when new evidence arrives.
- **Goodhart's law:** Why turning a measurement into a target can destroy its usefulness.
- **Information theory:** How uncertainty can be measured mathematically.
- **Ergodicity:** Why what is good for a population may be disastrous for an individual.
- **Evolutionary game theory:** How cooperation can emerge among selfish agents.

These aren't a fixed syllabus. Your demonstrated understanding will determine our direction and pace.

---

# Your three questions

Try to answer without looking back at the article. Brief reasoning alongside your answers will help me calibrate the next lesson.

### Question 1 — Numerical understanding

A prestigious orchestra considers 4,000 musicians.

Their technical ability and creativity are independent, and the population is distributed as follows:

| | High creativity | Low creativity |
|---|---:|---:|
| **High technical ability** | 1,000 | 1,000 |
| **Low technical ability** | 1,000 | 1,000 |

The orchestra accepts anyone with high technical ability, high creativity, or both.

**Among accepted musicians, what percentage of those with low technical ability are highly creative, and what percentage of those with high technical ability are highly creative?**

Give both percentages.

### Question 2 — Structural understanding

Consider these two causal diagrams:

**Diagram A**

```text
           Income
           /    \
          ▼      ▼
     Education   Health
```

**Diagram B**

```text
     Education   Health
          \       /
           ▼     ▼
          Employment
```

Assume the diagrams contain all relevant causal connections.

**In which diagram would conditioning on the third variable open a previously blocked path between education and health, and what is that third variable called in causal inference?**

### Question 3 — Transfer of knowledge

A publishing company accepts manuscripts if they have either exceptional literary quality or exceptional commercial appeal, or both.

Assume these two characteristics are independent and each is present in 50% of all submitted manuscripts.

A researcher studies 100,000 accepted manuscripts and discovers a negative association between literary quality and commercial appeal.

The researcher then obtains another ten million accepted manuscripts selected using precisely the same rule.

**Which outcome should we expect as the sample grows?**

- **A.** The negative association will disappear because the larger sample eliminates selection bias.
- **B.** The negative association will become positive because the underlying characteristics are independent.
- **C.** The estimated negative association will become more precise, even though the characteristics are independent among all submitted manuscripts.
- **D.** The two characteristics will gradually become independent within the accepted sample.
