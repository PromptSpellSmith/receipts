I'd like to build this into a **personal, evolving curriculum at the frontier of your understanding**, rather than simply send you a succession of interesting articles.

The distinction matters. Interesting information can accumulate without changing how you think. What we're aiming for is knowledge that becomes part of the machinery with which you think.

We'll use Vygotsky's *Zone of Proximal Development* (ZPD) as our guiding principle: the space between what you can already understand independently and what you can understand with appropriate intellectual scaffolding.

Since this is our first conversation, I don't yet know your educational background, expertise, or intellectual blind spots. Your request does, however, suggest that you're interested in metacognition, interdisciplinary thinking, and genuine conceptual understanding. I'll start from there and calibrate based on your answers.

### How our daily articles will work

Each article will contain:

- **A conceptual frontier** — an idea just beyond what I estimate you have mastered.
- **An intellectual hook** — a puzzle, paradox, experiment, or counterintuitive observation.
- **Scaffolding** — a progression from intuition to deeper understanding.
- **Cross-disciplinary connections** — so that knowledge becomes transferable rather than compartmentalized.
- **Thinking pauses** — opportunities to generate an answer before receiving one.
- **An intellectual tool** — something you can actually use in everyday reasoning.
- **Verifiable sources** — preferably original research, academic publications, and authoritative references.
- **Three diagnostic questions** — with objectively assessable answers, testing understanding rather than mere recall.

I'll use your answers, including your mistakes, to adjust subsequent articles. Within this conversation, I'll keep track of what we've covered, avoid unnecessary repetition, and revisit concepts only when building something substantially new on top of them.

One practical limitation: I can't independently initiate a daily message from this chat. If you return to this conversation each day and say **“Next article,”** we can continue the sequence without you having to repeat these instructions.

Let's begin.

---

# Day 1 — The correlations that reality never created

### How the act of observing the world can manufacture relationships that don't exist

**Fields:** Statistics · Philosophy of science · Psychology · Economics · Causal inference

**Estimated reading time:** 10–12 minutes  
**Difficulty:** Intermediate — initial calibration  
**Core concept:** Collider bias  
**Intellectual prerequisite:** Basic probability and logical reasoning

> What if two things appear to be related not because they influence each other, nor because they share a common cause, but because of the circumstances under which you get to observe them?

---

## 1. Why do attractive people sometimes seem less interesting?

Imagine someone makes the following observation:

> “In my dating experience, the more physically attractive someone is, the less interesting their personality tends to be.”

They have years of experience. They've met hundreds of people. They aren't deliberately exaggerating. Perhaps they've even collected data.

And their data genuinely supports their conclusion.

Now suppose I tell you that, in the population from which their dates are drawn, physical attractiveness and an interesting personality are **completely independent**.

There is no positive correlation.

There is no negative correlation.

There is no underlying biological, psychological, or sociological trade-off.

Could their observation nevertheless be statistically accurate?

Yes.

And the explanation reveals something surprisingly profound about how we acquire knowledge of the world.

### Pause and think

Before continuing, try to construct an explanation.

How could someone collect accurate observations, make no mathematical mistakes, and nevertheless discover a relationship that doesn't exist in the wider population?

The clue is not in the people they meet.

It is in **which people they end up dating**.

---

## 2. Building a miniature universe

Let's construct a deliberately simplified population of 10,000 people.

Each person possesses two characteristics, which we'll treat as binary for the purposes of this thought experiment:

- Physical attractiveness
- An interesting personality

Suppose 50% possess each characteristic, independently.

Our population looks like this:

| | Interesting | Not interesting | Total |
|---|---:|---:|---:|
| Attractive | 2,500 | 2,500 | 5,000 |
| Not attractive | 2,500 | 2,500 | 5,000 |
| **Total** | **5,000** | **5,000** | **10,000** |

Among attractive people, 50% are interesting.

Among less attractive people, 50% are interesting.

Knowing someone's attractiveness gives you absolutely no information about their personality.

Now introduce a selection rule.

Our hypothetical observer is willing to date someone if they find them physically attractive **or** if they find their personality interesting.

Possessing either characteristic is sufficient.

This eliminates one group.

| | Interesting | Not interesting |
|---|---:|---:|
| Attractive | 2,500 | 2,500 |
| Not attractive | 2,500 | Excluded |

Now examine only the people who are eligible to be dated.

Among attractive people:

\[
P(\text{Interesting}\mid\text{Attractive, Selected})
=\frac{2500}{5000}=50\%
\]

Among less attractive people:

\[
P(\text{Interesting}\mid\text{Not attractive, Selected})
=\frac{2500}{2500}=100\%
\]

Suddenly, less attractive people are twice as likely to have an interesting personality in the observed sample.

A negative association has appeared.

Yet we haven't changed a single person's characteristics.

We haven't introduced a psychological mechanism.

We haven't altered the underlying population.

**All we've changed is who becomes visible to the observer.**

This is an example of *collider bias*, a form of selection bias.

The dating example is a mathematical illustration, not an empirical claim about attractiveness or personality.

---

## 3. The hidden architecture of causality

To understand why this happens, we need to move from ordinary statistical thinking into the field of **causal inference**.

Consider three variables:

- **A:** Attractiveness
- **P:** Personality
- **D:** Being selected for a date

Their causal structure looks like this:

```text
Attractiveness ───────► Selected for a date
                                ▲
                                │
Personality ────────────────────┘
```

Or, more compactly:

```text
A ─────► D ◄───── P
```

Both A and P influence D.

In causal terminology, D is a **collider** because two causal arrows collide at it.

Under the assumptions of our example, A and P are independent until we condition on D.

*Conditioning* means restricting our analysis to a particular value of a variable, or otherwise taking that variable into account in our statistical comparison.

When we examine only people who have been selected for dates, we condition on the collider.

Doing so creates a statistical dependency between its otherwise independent causes.

### Why does this happen intuitively?

Imagine that I tell you someone was selected for a date.

You now know that they must possess at least one of the two characteristics.

Then I tell you that they are not physically attractive according to the observer.

What have you just learned about their personality?

They must be interesting.

Information about one characteristic has suddenly become informative about the other.

Not because one causes the other.

Because both offer alternative explanations for the same observed outcome.

This phenomenon is closely related to what probabilistic reasoning calls **explaining away**.

One possible explanation for an outcome reduces the necessity of another explanation.

---

## 4. The mistake educated people are particularly vulnerable to

You have probably encountered the famous warning:

> Correlation does not imply causation.

One reason is that two variables may share a common cause.

For example:

```text
Ice cream sales ◄── Hot weather ──► Swimming activity
```

Hot weather increases both ice cream sales and swimming activity. The latter may contribute to more drowning incidents.

Controlling for weather can help us understand the relationship more accurately.

This is called dealing with **confounding**.

But things become more interesting when we compare a confounder with a collider.

| | Confounder | Collider |
|---|---|---|
| Causal structure | A ← C → B | A → C ← B |
| What C represents | Common cause | Common effect |
| Typical problem | An association exists because of C | An association may arise when conditioning on C |
| Typical response | Adjust for C when appropriate | Avoid adjusting for C merely because it is available |

Notice something extraordinary.

The statistical operation that often helps solve one problem can create the other.

This challenges an assumption that many intelligent people hold:

> The more variables we control for, the more accurate our conclusion becomes.

Not necessarily.

Sometimes controlling for an additional variable makes an analysis **less accurate**, even when that variable has been measured perfectly.

You cannot determine which variables should be controlled for merely by examining correlations. You also need a defensible account of the causal structure that generated the data.

This is one of the central insights developed in modern causal inference, particularly through the work of researchers including Judea Pearl.

It is also a philosophical insight:

**Data does not contain its own complete interpretation.**

---

## 5. Case study: Why intelligence and diligence might appear to be enemies

Imagine an elite university that admits students based on two characteristics:

- Intellectual ability
- Diligence

For simplicity, suppose admission requires a combined score of at least 150 out of a possible 200.

| Student | Ability | Diligence | Total | Admitted? |
|---|---:|---:|---:|---|
| Alice | 95 | 60 | 155 | Yes |
| Benjamin | 60 | 95 | 155 | Yes |
| Charlotte | 80 | 80 | 160 | Yes |
| Daniel | 55 | 70 | 125 | No |
| Emma | 95 | 95 | 190 | Yes |
| Felix | 70 | 55 | 125 | No |

Now imagine a professor who spends 30 years teaching exclusively at this university.

They conclude:

> “Naturally intelligent students tend to be less hardworking, while hardworking students tend to compensate for lower natural ability.”

Could the professor be right about the students they teach?

Absolutely.

Could they be wrong about humans in general?

Absolutely.

The admission process itself can create the pattern.

```text
Intellectual ability ──► Admission ◄── Diligence
```

Students with relatively low scores in one dimension must compensate with higher scores in the other to enter the observed population.

### A deeper question

Suppose the professor collects data from 100,000 admitted students instead of 100.

Would that necessarily correct the error?

No.

In fact, it might make the professor more confident in the wrong generalization.

A larger sample reduces random sampling error, but it does not automatically remove systematic selection bias.

With enough observations, the professor could estimate the relationship among admitted students with extraordinary precision while remaining systematically mistaken about the wider population.

There is a distinction worth retaining:

> **Precision is not the same thing as validity.**

An enormous dataset can give you a remarkably precise answer to a question you didn't intend to ask.

---

## 6. Medicine: When hospitals distort our understanding of disease

Collider bias has an important historical manifestation in medicine known as **Berkson's paradox**, named after statistician Joseph Berkson, who described the problem in 1946.

Imagine two diseases, A and B, that occur independently in the general population.

Either disease increases someone's probability of hospitalization.

```text
Disease A ─────► Hospitalization ◄───── Disease B
```

Suppose researchers investigate the relationship between the diseases using hospital patients.

Among hospitalized individuals who don't have Disease A, there may be a greater proportion of people with Disease B, because something else was more likely to have brought them into the hospital.

Under suitable admission mechanisms, the diseases can therefore appear negatively associated even when they are independent in the general population.

A researcher might mistakenly infer that one disease protects against the other.

This is not simply a mathematical curiosity. Selection into healthcare datasets is a substantial concern in medical research.

During the COVID-19 pandemic, researchers explicitly warned that factors influencing whether someone was tested, hospitalized, or included in a study could distort conclusions about risk factors for infection and disease severity.

The direction and magnitude of such distortions depend on the actual selection mechanisms. Collider bias does not automatically produce a negative association in every case.

That qualification matters: the principle is about **the creation or distortion of statistical dependence**, not a universal rule about its direction.

---

## 7. Economics: Are successful entrepreneurs less competent than they appear?

Let's move into another field.

Suppose entrepreneurial success depends partly on:

- Skill
- Luck

We can represent this as:

```text
Skill ─────► Success ◄───── Luck
```

For the sake of the model, assume skill and luck are initially independent.

Now examine only extremely successful entrepreneurs.

A person with relatively modest skill may need extraordinary luck to reach this group.

A highly skilled person may reach the same group with less extraordinary luck.

Consequently, skill and luck can become negatively associated among successful entrepreneurs.

This produces several possible distortions in our thinking:

- We may underestimate the contribution of skill by observing unusually lucky people.
- We may underestimate the contribution of luck by observing unusually skilled people.
- We may mistake relationships within the successful population for relationships in the population of all attempts.
- We may construct theories of success without observing the unsuccessful people who followed similar strategies.

This connects collider bias to another concept you may already know: **survivorship bias**.

They are related but not identical.

Survivorship bias concerns the systematic exclusion of cases that did not survive a selection process. Collider bias describes a particular causal mechanism through which selection or adjustment can distort associations.

One can be understood as an important special setting in which the other may arise.

### Thinking pause

Consider the thousands of business books that study the habits of successful founders.

What additional group of people would you need to study before confidently concluding that those habits caused their success?

You would need, at minimum, relevant comparisons involving unsuccessful founders, including those who practiced the same habits.

Even then, further causal problems such as confounding could remain.

The point is that observing success alone cannot establish which characteristics distinguish success from failure.

---

## 8. The connection to artificial intelligence

Now let's take the idea into a field that might initially seem unrelated.

Machine learning systems learn statistical relationships from training data.

But the process that determines which observations enter the training data is itself a causal process.

Consider a company developing an AI model to predict employee performance.

It trains the model using historical employee records.

Who is missing?

Everyone who applied but was never hired.

Suppose historical hiring decisions depended on:

- Educational credentials
- Interview performance

```text
Credentials ─────► Hiring ◄───── Interview performance
```

The model sees only people who were hired.

Within that selected population, candidates with weaker credentials may have needed exceptional interview performances to secure employment.

The model may discover a statistical relationship between credentials and interview performance that differs substantially from the relationship among all applicants.

If hiring criteria subsequently change, that relationship may no longer hold.

This belongs to a broader family of problems involving **sample selection bias, selective labels, and distribution shift**.

The machine may have learned its training distribution perfectly.

The problem is that the training distribution reflects the decisions of the institution that generated it.

This leads to a broader principle:

> A dataset is not simply a representation of reality. It is a representation of reality filtered through the process that produced the dataset.

Understanding the filter can be as important as understanding the observations.

---

## 9. The philosophical frontier: The observer's invisible filter

Let's now move beyond statistics.

Every human being experiences a selected sample of reality.

Consider:

- The people who become your friends.
- The arguments that reach your social media feed.
- The employees who remain at your company.
- The experts who become famous.
- The books that get published.
- The scientific findings that appear in journals.
- The historical civilizations whose records survive.
- The people with whom you have disagreements.

None of these groups is necessarily a random sample of its underlying population.

Some selection processes may create collider bias. Others may create different forms of systematic distortion.

For example, imagine that social media visibility depends on two factors:

- The informational quality of a post
- Its emotional provocativeness

```text
Informational quality ──► Visibility ◄── Provocativeness
```

Under a suitable selection mechanism, highly visible posts that offer little informational value may require exceptional emotional intensity to achieve their visibility.

Meanwhile, highly informative posts may need less provocation.

An observer studying only viral content might conclude that emotional intensity and intellectual quality are intrinsically opposed.

But part of that apparent opposition could be manufactured by the mechanism that selects what becomes viral.

This is a hypothetical causal model, not a claim that real social media platforms necessarily operate according to this exact rule.

The important question is what the model permits us to see.

We habitually ask:

> Why are the things I observe related in this way?

We less frequently ask:

> Why am I observing these particular things in the first place?

The second question can entirely transform the first.

---

## 10. Your new intellectual tool: The Selection Audit

From today onward, whenever you encounter a surprising relationship, particularly one involving people, success, institutions, or scientific data, perform a brief **Selection Audit**.

### Step 1 — Identify the claimed relationship

What two variables appear to be associated?

### Step 2 — Identify the observed population

Who or what has actually been included in the analysis?

### Step 3 — Identify the missing population

Who could have been observed but wasn't?

### Step 4 — Identify the selection mechanism

What characteristics determine whether an observation enters the dataset?

### Step 5 — Draw the arrows

Could both variables influence inclusion in the observed population?

```text
Variable A ─────► Selection ◄───── Variable B
```

### Step 6 — Reconsider the conclusion

Could the observed relationship be partially or entirely generated by the selection process?

If so, the original conclusion may still be true. But the observed association alone may not establish it.

This last distinction is essential. Recognizing a possible bias is not the same as demonstrating that a conclusion is false.

Good reasoning means becoming more precise about what the evidence justifies, not automatically becoming skeptical of everything.

---

## 11. One level deeper: The mathematical principle

This section is a deliberate stretch. You don't need advanced mathematics to follow it, but I want to see how comfortable you are moving between intuitive and formal reasoning.

Two variables A and B are statistically independent when:

\[
P(A,B)=P(A)P(B)
\]

Equivalently, when the relevant probabilities are defined:

\[
P(A\mid B)=P(A)
\]

Knowing B tells us nothing about A.

However, independence does not necessarily survive conditioning on a third variable C.

It is entirely possible that:

\[
A\perp B
\]

while simultaneously:

\[
A\not\perp B\mid C
\]

The first expression means A and B are independent.

The second means A and B are not independent once we condition on C.

This may feel slightly paradoxical.

We often imagine that acquiring more information brings us closer to discovering the true relationships between things.

But here, acquiring information about a shared outcome changes the statistical relationship between its possible explanations.

This is not a contradiction.

It is a consequence of the fact that probabilities describe relationships **relative to a particular information set**.

And that idea will eventually take us into Bayesian inference, causal discovery, information theory, and the philosophy of knowledge.

---

## 12. What I want you to retain

If you forget the terminology but remember these five principles, today's article will have achieved much of its purpose.

1. **Independent causes can become statistically associated when we condition on their common effect.**

2. **A relationship observed within a selected population need not exist in the wider population.**

3. **Controlling for more variables does not necessarily improve an analysis.**

4. **Increasing sample size cannot, by itself, eliminate systematic selection bias.**

5. **To understand evidence, investigate the process that made the evidence available.**

The deepest takeaway is this:

> Before constructing a theory about why the world looks the way it does, construct a theory about why you get to see that particular part of the world.

---

## Sources and further reading

These are arranged roughly from accessible to technically demanding. The hypothetical examples in today's article are constructed illustrations of the principles discussed in these sources.

### 1. The original discovery of Berkson's bias

**Berkson, J. (1946).** *Limitations of the Application of Fourfold Table Analysis to Hospital Data.* Biometrics Bulletin, 2(3), 47–53.

The historical paper identifying the selection problem in hospital-based datasets.

[Read via DOI](https://doi.org/10.2307/3002000)

### 2. The statistical foundations of collider bias

**Elwert, F., & Winship, C. (2014).** *Endogenous Selection Bias: The Problem of Conditioning on a Collider Variable.* Annual Review of Sociology, 40, 31–53.

An especially relevant paper for today's article, explaining collider bias and its implications for social scientific research.

[Read the paper](https://doi.org/10.1146/annurev-soc-071913-043455)

### 3. Real-world medical implications

**Griffith, G. J., et al. (2020).** *Collider bias undermines our understanding of COVID-19 disease risk and severity.* Nature Communications, 11, 5749.

A practical demonstration of how selection mechanisms can threaten medical research conclusions.

[Read the full open-access article](https://www.nature.com/articles/s41467-020-19478-2)

### 4. A comprehensive introduction to causal inference

**Hernán, M. A., & Robins, J. M. (2020).** *Causal Inference: What If.* Chapman & Hall/CRC.

A major academic textbook, freely available from the authors. Chapters 6–8 are particularly relevant to today's concepts.

[Access the free textbook](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

### 5. Causal diagrams and the deeper mathematics

**Pearl, J. (2009).** *Causality: Models, Reasoning, and Inference.* Second edition. Cambridge University Press.

A foundational work on the distinction between statistical associations and causal relationships.

[View the book](https://doi.org/10.1017/CBO9780511803161)

### 6. Selection problems in machine learning

**Lakkaraju, H., et al. (2017).** *The Selective Labels Problem: Evaluating Algorithmic Predictions in the Presence of Unobservables.*

Explores the problem of evaluating predictions when outcomes are only available for cases selected by historical human decisions.

[Read via DOI](https://doi.org/10.1145/3097983.3098062)

### 7. The educational framework behind this series

**Vygotsky, L. S. (1978).** *Mind in Society: The Development of Higher Psychological Processes.* Harvard University Press.

Chapter 6, *Interaction Between Learning and Development*, is particularly relevant to the Zone of Proximal Development.

[View the original publication](https://doi.org/10.2307/j.ctvjf9vz4)

---

## Your evolving knowledge map

I'll maintain a record like this as we progress, using your demonstrated understanding rather than assuming that reading an article constitutes mastery.

| Concept | Current status |
|---|---|
| Collider bias | Introduced — awaiting assessment |
| Selection bias | Introduced — awaiting assessment |
| Confounding versus conditioning | Introduced — awaiting assessment |
| Statistical independence | Initial calibration |
| Causal diagrams | Initial calibration |
| Transfer of principles across disciplines | Awaiting assessment |

Future articles won't necessarily remain within statistics. We'll move between disciplines, including biology, mathematics, history, philosophy, physics, economics, psychology, and computer science, looking for ideas that enrich one another.

The objective is to build an interconnected understanding of the world, not simply to work through a syllabus.

---

# Day 1 — Three questions to test your understanding

Try to answer without rereading the article. You can give your reasoning alongside your answers; that will help me distinguish conceptual understanding from a correct guess.

### Question 1 — Mathematical understanding

Two fair coins, A and B, are flipped independently.

A researcher records a trial only if **at least one coin lands heads**.

Among the recorded trials, what is the probability that coin B landed heads, given that coin A landed heads?

And what is the probability that coin B landed heads, given that coin A landed tails?

**Give both probabilities.**

### Question 2 — Causal reasoning

A researcher is investigating the relationship between two variables, X and Y, that are initially independent.

Both X and Y influence a third variable, Z.

```text
X ─────► Z ◄───── Y
```

The researcher decides to control statistically for Z.

Which statement is correct?

- **A.** Controlling for Z necessarily makes the estimated relationship between X and Y more accurate.
- **B.** Controlling for Z can introduce a statistical association between X and Y that did not previously exist.
- **C.** Controlling for Z cannot affect the relationship because X and Y are initially independent.
- **D.** Controlling for Z proves that X causes Y.

### Question 3 — Transfer to an unfamiliar situation

A scientific journal accepts papers if they have either exceptionally strong methodology or exceptionally surprising results, or both.

Suppose methodological strength and surprisingness are independent among all submitted papers, and every combination of these characteristics occurs.

A researcher examines only published papers and discovers that papers with exceptionally surprising results are less likely to have exceptionally strong methodology than published papers without surprising results.

The researcher then increases the sample from 1,000 published papers to 1,000,000 published papers.

Which conclusion is correct?

- **A.** The larger sample will necessarily eliminate the negative relationship.
- **B.** The negative relationship proves that surprising discoveries cause poor methodology.
- **C.** The larger sample may estimate the negative relationship among published papers more precisely without correcting the selection bias.
- **D.** The negative relationship proves that the two characteristics were not independent among submitted papers.
