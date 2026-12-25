I’d like to make this a long-term intellectual apprenticeship rather than a collection of interesting facts. The objective is not simply to increase what you know, but to increase **the sophistication of the mental models you use to understand the world.**

We'll call it **The Moving Edge**.

Since this is a new account, I don't yet have a reliable picture of your existing knowledge. Your request does, however, suggest an interest in metacognition, interdisciplinary thinking, and first-principles understanding. I'll take those as starting hypotheses, not established facts.

### How we'll approach this

I'll use Vygotsky's [Zone of Proximal Development](https://www.hup.harvard.edu/books/9780674576292) as the guiding principle: the most productive territory lies between what you can already do independently and what you cannot yet do even with assistance.

Each article will include:

- **A conceptual leap** — something just beyond your demonstrated understanding.
- **A concrete case** — a situation in which your existing intuition may be insufficient.
- **Intellectual scaffolding** — enough guidance to discover the principle without having all the thinking done for you.
- **Interdisciplinary connections** — so that knowledge becomes a network rather than a collection of isolated facts.
- **A transferable mental model** — something you can apply outside the original context.
- **Verifiable sources** — preferably original research, foundational texts, or authoritative explanations.
- **Three diagnostic questions** — with objectively assessable answers, including at least one that tests transfer to an unfamiliar situation.

I'll use your answers to adjust the conceptual difficulty, mathematical depth, pacing, and subjects of subsequent articles. I'll also maintain a learning record within this conversation, distinguishing between ideas you've encountered and ideas you've demonstrated mastery of.

One practical limitation: I can't independently initiate a daily message or schedule delivery from this chat. Return to this conversation each day and simply say **“Next article.”** I'll continue from where we left off, using the available conversation history to avoid repetition and calibrate the next lesson.

Let's begin.

---

# THE MOVING EDGE
### Day 01 · December 25, 2026

# How looking at the evidence can make you less informed

*Why talented people can appear lazy, attractive people can appear unpleasant, and perfectly accurate data can lead you toward a completely false understanding of reality.*

**Fields:** Causal inference · Statistics · Psychology · Economics · Philosophy of science  
**Central concept:** Collider bias  
**Reading time:** 8–10 minutes  
**Difficulty:** Initial calibration — intermediate conceptual, elementary mathematical

---

## 1. A strange observation about exceptional people

Imagine you have spent several years working at one of the world's most prestigious companies.

After observing hundreds of colleagues, you begin noticing a pattern:

- Exceptionally intelligent employees often seem less hardworking.
- Exceptionally hardworking employees often seem less naturally intelligent.
- People who possess extraordinary amounts of both qualities are relatively uncommon.

You develop a theory.

Perhaps intelligent people learn early in life that they can succeed without much effort, so they never develop a strong work ethic. Meanwhile, less naturally gifted people learn to compensate through discipline.

It sounds psychologically plausible.

You discuss it with colleagues, and they recognize the same pattern. You collect performance assessments, intelligence test results, and working-hour records. The data confirm a negative correlation.

You now have:

- A plausible explanation.
- Personal observations.
- Independent agreement.
- Quantitative evidence.

And yet your conclusion could be entirely wrong.

Not because your data are inaccurate.

Not because your sample is too small.

Not because anyone is lying.

But because of **how people entered the room in which you made your observations.**

Pause here and consider:

> Could the company's hiring process create a relationship between intelligence and diligence that doesn't exist in the wider population?

Let's construct a world in which we know the answer.

## 2. Building a miniature universe

Suppose a population contains 1,000 people.

For simplicity, everyone has two characteristics:

- High intelligence: yes or no.
- High diligence: yes or no.

In this imaginary population, the characteristics are completely independent. Knowing someone's intelligence tells you nothing about their diligence.

The population looks like this:

| | High diligence | Low diligence | Total |
|---|---:|---:|---:|
| High intelligence | 250 | 250 | 500 |
| Low intelligence | 250 | 250 | 500 |
| **Total** | **500** | **500** | **1,000** |

Among highly intelligent people, 50% are highly diligent.

Among less intelligent people, 50% are also highly diligent.

There is no relationship whatsoever.

Now imagine a prestigious company with a simplified recruitment rule:

> Applicants are hired if they possess high intelligence **or** high diligence, or both.

The company rejects only those who possess neither.

Here is the population of employees:

| | High diligence | Low diligence | Total |
|---|---:|---:|---:|
| High intelligence | 250 | 250 | 500 |
| Low intelligence | 250 | 0 | 250 |
| **Total** | **500** | **250** | **750** |

Something remarkable has happened.

Among highly intelligent employees:

\[
P(\text{High diligence}\mid\text{High intelligence, Hired})=50\%
\]

Among less intelligent employees:

\[
P(\text{High diligence}\mid\text{Low intelligence, Hired})=100\%
\]

Inside the company, less intelligent employees are twice as likely to be highly diligent.

And yet we constructed this universe ourselves. We know with absolute certainty that intelligence and diligence are independent in the original population.

Nobody's personality changed when they were hired.

The company did not make intelligent people lazy.

**The selection process created an association where none previously existed.**

This phenomenon is known as **collider bias**, and this particular kind of selection effect is closely associated with **Berkson's paradox**, described by statistician Joseph Berkson in 1946 in the context of hospital research.[1]

The numbers above are an illustrative model, not an empirical claim about the relationship between intelligence and diligence.

---

## 3. The deeper principle: information can create dependence

To understand why this happens, let's temporarily abandon human behavior.

Imagine two independent coins.

You flip both behind a screen.

Someone looks at them and tells you:

> At least one coin landed heads.

What are the possible outcomes?

| Coin A | Coin B | Compatible with the information? |
|---|---|---|
| Heads | Heads | Yes |
| Heads | Tails | Yes |
| Tails | Heads | Yes |
| Tails | Tails | No |

Now suppose you discover that Coin A landed tails.

You immediately know that Coin B landed heads.

But suppose you discover that Coin A landed heads.

Coin B could still be either heads or tails.

Think carefully about what just occurred.

The coins were physically independent. Neither coin influenced the other. Nothing about their physical relationship has changed.

Yet after receiving information about their combined outcome, learning something about one coin gives you information about the other.

This is a distinction worth remembering:

**Physical independence and statistical independence conditional on information are different things.**

The information you possess changes the probability structure of the world *as represented in your knowledge*.

It does not have to change the world itself.

---

## 4. Learning to see the invisible structure

Causal inference researchers often represent relationships using directed acyclic graphs, or DAGs.

Our employment example has the following structure:

```text
 Intelligence              Diligence
       │                       │
       └──────────► ◄──────────┘
                  Hired
```

More compactly:

\[
I \rightarrow H \leftarrow D
\]

Intelligence influences hiring.

Diligence influences hiring.

Hiring is a common consequence of the two variables.

Because the arrows collide at hiring, it is called a **collider**.

The important rule is:

> Conditioning on a common effect can introduce a statistical association between its causes, even when those causes are otherwise independent.

Here, *conditioning* means restricting your analysis to a particular value of a variable, or otherwise incorporating that information into your analysis.

Examples include:

- Studying only people who were hired.
- Examining only patients who were hospitalized.
- Looking only at startups that received investment.
- Analyzing only research papers that were published.
- Considering only relationships that lasted at least five years.

In each case, you are potentially conditioning on an outcome influenced by several different factors.

When you know that the outcome occurred, evidence for one possible explanation can reduce the need for another explanation.

This related phenomenon is sometimes called **explaining away** in Bayesian reasoning.[2]

### The burglar alarm

Imagine a burglar alarm can be triggered by either:

- A burglary.
- An electrical malfunction.

You hear the alarm.

You become concerned that a burglary has occurred.

Then an electrician informs you that the building is experiencing a serious electrical fault.

Your estimated probability of a burglary decreases.

Why?

The electrical fault did not physically prevent a burglary. But it provided an alternative explanation for the evidence you observed.

The structure is the same:

```text
 Burglary ──────► Alarm ◄────── Electrical fault
```

Hiring, coin flips, and burglar alarms belong to entirely different domains.

At the level of causal structure, however, they are versions of the same problem.

**This is one of the central ambitions of our learning project: to recognize when apparently different problems are mathematically or conceptually identical.**

---

## 5. When controlling for more variables makes research worse

You may have encountered the idea that good statistical research should control for as many relevant variables as possible.

There is a dangerous half-truth here.

Consider two different causal structures.

### Structure A: A common cause

```text
              Hot weather
               /       \
              ▼         ▼
       Ice cream      Swimming
          sales       accidents
```

Ice cream sales and swimming accidents might be correlated because hot weather increases both.

If you want to investigate whether ice cream causes swimming accidents, accounting for temperature is helpful.

Temperature is a **confounder**.

### Structure B: A common effect

```text
 Intelligence ──► Hiring ◄── Diligence
```

Here, accounting for hiring can introduce an association rather than remove one.

Hiring is a **collider**.

The distinction is fundamental:

| | Confounder | Collider |
|---|---|---|
| Causal structure | Common cause | Common effect |
| Diagram | A ← C → B | A → C ← B |
| Potential problem | Creates a misleading association if ignored | Creates a misleading association if conditioned on |
| Typical treatment in these simple structures | Adjust for it | Do not adjust for it |

The word *typical* matters. Real causal systems can contain multiple pathways, and appropriate adjustment depends on the precise causal question.

Nevertheless, the broader lesson is profound.

**The decision about which variables to control for cannot be made purely by looking at how strongly the variables are correlated.**

You need some understanding of how the world generated the data.

This is one reason causal inference is intellectually different from ordinary statistical prediction.[3]

A model can predict exceptionally well while representing the underlying causal structure incorrectly.

---

## 6. A real-world application: the obesity paradox

For years, medical researchers have investigated a puzzling observation known as the *obesity paradox*.

Although obesity is associated with increased risk of several diseases, some observational studies of people who already have certain diseases have found that patients with higher body mass index appear to have better survival outcomes.

How could something that contributes to disease appear protective among people who have the disease?

One possible explanation involves collider bias.

Consider a deliberately simplified model in which both obesity and smoking contribute to developing a particular disease, and smoking also increases mortality.

```text
 Obesity ──────► Disease ◄────── Smoking
                                    │
                                    ▼
                                 Mortality
```

Suppose researchers study only people who have developed the disease.

They are conditioning on a collider.

Among these patients, those without obesity may be disproportionately likely to possess another risk factor, such as smoking, that helps explain why they developed the disease.

If that other risk factor also increases mortality, obesity might appear protective within the selected patient population even if it has no protective causal effect.

This possibility has been investigated explicitly in the epidemiological literature, including a 2013 paper by Samuel Preston and Andrew Stokes on obesity, diabetes, and mortality.[4]

Importantly, collider bias is not necessarily the complete explanation for every reported obesity paradox. Other explanations include reverse causation, measurement limitations, residual confounding, and differences in disease progression.

The point is not that this diagram resolves the medical question.

The point is that **an observed protective association does not, by itself, demonstrate a protective biological effect.**

The research design may have generated part of the association.

---

## 7. An unexpected connection to the philosophy of science

Let's return to the employee example.

Suppose you are an exceptionally conscientious scientist.

You:

- Collect ten million employee records.
- Eliminate measurement errors.
- Repeat the analysis independently.
- Use sophisticated statistical techniques.
- Obtain an extraordinarily small p-value.

Would you necessarily discover the truth about the relationship between intelligence and diligence in the general population?

No.

In fact, increasing the sample size may make you more confident in the misleading conclusion.

This is because you are facing two fundamentally different types of error.

### Random error

Your estimate differs from the target because of chance variation.

More representative observations generally help reduce this problem.

### Systematic error

Your method of observation consistently produces an estimate that differs from your actual target.

More observations collected through the same mechanism may do nothing to solve this problem.

Imagine a weighing scale that always adds five kilograms.

Weighing yourself 10,000 times might establish your average measured weight with extraordinary precision.

It will not calibrate the scale.

This distinction is increasingly important in an era of enormous datasets.

Large quantities of information do not automatically compensate for poor understanding of how that information was generated.

Harvard statistician Xiao-Li Meng explored a related issue in his 2018 paper on the **Big Data Paradox**, demonstrating how even relatively small selection problems can overwhelm the apparent advantages of enormous sample sizes.[5]

Collider bias and the Big Data Paradox are not identical phenomena, but they share a deeper epistemological lesson:

> Precision about the wrong quantity is not knowledge of the right quantity.

---

## 8. Where this may be hiding in your own life

Consider the following observations. Each is a hypothetical possibility rather than a claim that the described relationship necessarily exists.

### Dating

You notice that especially attractive people you have dated tend to have less engaging personalities.

But perhaps you generally agree to date someone if they are sufficiently attractive, sufficiently interesting, or some combination of the two.

Your own selection criteria could produce the pattern.

### Entrepreneurship

You notice that successful founders with poor interpersonal skills often possess exceptional technical abilities.

Perhaps either exceptional technical skills or exceptional interpersonal skills can help a founder become successful.

By studying only successful founders, you might manufacture an apparent trade-off.

### Scientific publishing

You notice that published studies with smaller samples often report larger effects.

If statistical significance influences publication, smaller studies may need unusually large observed effects to cross the publication threshold.

Restricting attention to published studies can therefore distort the relationship between sample size and reported effect size.

### Social media

You notice that viral content tends to be either highly informative or highly provocative, but rarely both.

If either quality can independently help content become viral, studying only viral content could induce a negative association between them.

In all four cases, the crucial question is not initially:

*What psychological mechanism explains this relationship?*

It is:

**What selection mechanism determined which instances became visible to me?**

---

## 9. Your new mental model: the invisible door

Whenever you encounter a surprising association, imagine a room containing all the observations you have available.

Then imagine a door through which those observations had to pass.

Before constructing an explanation for the relationship inside the room, investigate the door.

Ask yourself:

1. **What population am I trying to understand?**
2. **What population am I actually observing?**
3. **What determines whether something becomes observable?**
4. **Do multiple variables influence admission into my sample?**
5. **Could those admission criteria themselves generate the relationship I am trying to explain?**

This is a mental habit you can practice without doing any mathematics.

It also complements a related concept you may already know: survivorship bias.

Survivorship bias draws attention to the observations that are missing because they failed to survive a selection process.

Collider bias goes a step further by explaining how selection can alter the apparent relationships **between the observations that remain**.

That distinction is worth retaining.

---

## 10. The idea to make your own

At the beginning of this article, you were presented with an apparently reasonable psychological explanation for why intelligent employees might be less diligent.

You now possess an alternative explanation that requires no psychological mechanism whatsoever.

That is genuine intellectual progress: not merely acquiring an additional fact, but expanding the set of possible explanations your mind can generate.

The deepest lesson today is not simply that correlation does not imply causation. You probably knew that already.

It is something more precise:

> **The process through which reality becomes observable can create statistical relationships that do not exist in the population you are trying to understand.**

The observer is not always a passive recipient of evidence.

Sometimes the observer's method of obtaining evidence is part of the explanation for what the evidence appears to show.

---

## Sources and further reading

### Foundational research

**[1] Berkson, J. (1946).** *Limitations of the Application of Fourfold Table Analysis to Hospital Data.* Biometrics Bulletin, 2(3), 47–53.  
[Original paper — JSTOR](https://doi.org/10.2307/3002002)

The foundational paper on the selection phenomenon now known as Berkson's paradox.

**[2] Pearl, J. (1988).** *Probabilistic Reasoning in Intelligent Systems: Networks of Plausible Inference.* Morgan Kaufmann.  
[Book — ScienceDirect](https://www.sciencedirect.com/book/9780080514895/probabilistic-reasoning-in-intelligent-systems)

A foundational treatment of Bayesian networks, conditional independence, and reasoning from evidence.

### Accessible conceptual development

**[3] Hernán, M. A., & Robins, J. M. (2020).** *Causal Inference: What If.* Chapman & Hall/CRC.  
[Free book — Harvard University](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/)

Especially relevant are the chapters on causal diagrams, confounding, and selection bias.

### Empirical and methodological applications

**[4] Preston, S. H., & Stokes, A. (2013).** *Obesity Paradox: Conditioning on Disease Enhances Biases in Estimating the Mortality Risks of Obesity.* Epidemiology, 24(3), 454–461.  
[Research paper — DOI](https://doi.org/10.1097/EDE.0b013e31828ac09a)

An application of selection-bias reasoning to an important medical controversy.

**[5] Meng, X.-L. (2018).** *Statistical Paradises and Paradoxes in Big Data (I): Law of Large Populations, Big Data Paradox, and the 2016 US Presidential Election.* The Annals of Applied Statistics, 12(2), 685–726.  
[Research paper — Project Euclid](https://doi.org/10.1214/18-AOAS1161SF)

An excellent, more mathematically demanding exploration of why vast datasets can produce misleadingly precise conclusions.

**[6] Munafò, M. R., et al. (2018).** *Collider Scope: When Selection Bias Can Substantially Influence Observed Associations.* International Journal of Epidemiology, 47(1), 226–235.  
[Research paper — Oxford Academic](https://doi.org/10.1093/ije/dyx206)

A particularly useful next reading if today's article was comfortably within your abilities.

---

## Your learning record

| Dimension | Current status |
|---|---|
| Articles completed | 1 |
| Concept introduced | Collider bias |
| Supporting concepts introduced | Conditional independence, causal diagrams, confounding, explaining away |
| Mathematical level | Elementary conditional probability |
| Demonstrated mastery | Awaiting assessment |
| Current learning frontier | Identifying causal structures behind observed associations |
| Next difficulty | To be determined from your answers |

I'll distinguish between concepts that have been **introduced**, **understood**, **applied**, and **mastered**. Future articles can build on previous concepts without unnecessarily reteaching them.

---

# Test your understanding

Try to answer without consulting the article again. These are designed to distinguish recognition from genuine understanding. I'm deliberately withholding the answers until you respond.

### Question 1 — Numerical understanding

A university considers 10,000 applicants.

- 20% have exceptional mathematical ability.
- 30% have exceptional writing ability.
- The two abilities are statistically independent.

The university admits every applicant who has at least one of these exceptional abilities and rejects everyone else.

**Among admitted students who do not have exceptional mathematical ability, what percentage have exceptional writing ability? And among admitted students who do have exceptional mathematical ability, what percentage have exceptional writing ability?**

Give both percentages.

### Question 2 — Structural understanding

Consider these two causal diagrams:

**Diagram A**

```text
Exercise ◄── Health consciousness ──► Diet quality
```

**Diagram B**

```text
Exercise ──► Athletic selection ◄── Natural talent
```

Assume these diagrams contain all relevant causal relationships.

In which diagram would conditioning on the middle variable introduce an association between two otherwise independent variables?

- **A.** Diagram A only
- **B.** Diagram B only
- **C.** Both diagrams
- **D.** Neither diagram

Choose one answer and identify whether the middle variable in each diagram is a confounder or a collider.

### Question 3 — Transfer to an unfamiliar situation

A venture capital firm funds startups if they have either an exceptional product or an exceptionally charismatic founder.

In the entire population of startups, product quality and founder charisma are independent.

A researcher studies only the funded startups and concludes that exceptionally charismatic founders tend to produce inferior products.

The researcher then increases the sample from 500 funded startups to five million funded startups, without changing the selection mechanism.

Assuming the same underlying population characteristics and exact funding rule, what should happen to the observed negative association as the sample becomes very large?

- **A.** It should disappear because random sampling error decreases.
- **B.** It should become positive because larger datasets reveal the true relationship.
- **C.** It should converge more precisely on a negative association within the funded population.
- **D.** It should become impossible to estimate because the variables are independent in the original population.

Choose one answer and give the causal reason in one sentence.
