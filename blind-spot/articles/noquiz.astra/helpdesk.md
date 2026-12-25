I like this idea. Let's treat it as a long-term, personalised education rather than a daily delivery of interesting facts.

Vygotsky's **zone of proximal development (ZPD)** describes the distance between what someone can accomplish independently and what they can accomplish with appropriate guidance. The interesting territory is neither what you already understand nor what is currently incomprehensible to you, but what is just becoming accessible.

That's where I'll aim to work.

## How we'll do this

Based on what I know about you, I have some useful starting points:

| Your existing knowledge | Territory we could explore |
|---|---|
| IT infrastructure and troubleshooting | Systems theory, distributed computing, information theory, reliability engineering |
| PowerShell and Active Directory | Algorithms, graph theory, computational complexity, security models |
| History, particularly the Livonian War | Historical methodology, economic history, political anthropology, state formation |
| Playing bass | Acoustics, psychoacoustics, mathematics of rhythm, neuroscience |
| Heating a wooden house | Thermodynamics, combustion chemistry, materials science |
| Working in a hospital | Epidemiology, cognitive science, organisational psychology, medical ethics |

These are **bridges, not boundaries**. I don't want to trap you in subjects you already enjoy. We'll also venture into philosophy, biology, mathematics, linguistics, economics, astronomy and other fields.

Each article will generally contain:

- **A foothold:** something you already understand.
- **A conceptual leap:** something genuinely new.
- **Scaffolding:** enough guidance to make that leap yourself.
- **A case:** a concrete problem that requires applying the idea.
- **A connection:** an unexpected link to another discipline.
- **A challenge:** questions that reveal whether you've internalised the knowledge.
- **Sources:** real, checkable references for further exploration.

I'll use your answers to calibrate subsequent articles. I'll also keep a running learning record in this conversation, distinguishing between ideas introduced, understood and independently applied.

One practical limitation: I can't autonomously initiate a message every morning from this chat. But whenever you return and say **“Today's article”**, we'll continue the sequence. Keeping this thread will help me avoid repetition.

Let's begin.

---

# THE MOVING EDGE
### Article № 1 · 25 December 2026

# How to count things you have never seen

*What a hospital's missing computers, an ecologist's fish and a military historian's incomplete muster rolls have in common.*

**Fields:** Statistics · Historical methodology · Ecology · Epidemiology  
**Reading time:** 10–12 minutes  
**Difficulty:** Initial calibration  
**Central concept:** Capture–recapture estimation

---

## 1. A problem you might actually encounter

Imagine that you're asked to establish how many computers are currently in use across your hospital.

You immediately recognise that this is not quite as straightforward as your manager probably thinks.

Active Directory contains obsolete computer accounts. Some devices have been retired without proper documentation. Some are rarely switched on. Others might not be domain-joined at all.

You decide to use two independent-looking sources of information.

- **Source A:** Computers identified through your endpoint management system.
- **Source B:** Computers identified through a network discovery scan.

You carefully reconcile the results using reliable device identifiers.

| Observation | Computers |
|---|---:|
| Found by endpoint management | 800 |
| Found by network discovery | 600 |
| Found by both methods | 480 |
| Found by at least one method | 920 |

Your manager asks:

> How many computers do we think actually exist?

The obvious answer is that there are **at least 920**.

But could you estimate how many computers appeared in neither dataset?

Think about this for a moment before continuing.

You have no record of these computers. You have never observed them. You don't know their names, IP addresses or locations.

And yet their probable number is encoded in the information you already possess.

Specifically, in the overlap.

---

## 2. Leave the hospital and go fishing

Imagine a lake containing an unknown number of fish.

An ecologist catches 100 fish, marks them harmlessly and releases them back into the lake.

After allowing enough time for the marked fish to mix with the rest of the population, the ecologist catches another 100 fish.

Of these, 20 are marked.

How many fish are probably in the lake?

You can reason this out without knowing any formal statistics.

If 20% of the second catch consists of marked fish, then approximately 20% of the lake's entire population must be marked.

We know that exactly 100 fish were marked.

Therefore:

\[
\frac{100}{N}=\frac{20}{100}
\]

Which gives us:

\[
N=500
\]

The ecologist estimates that the lake contains about 500 fish.

Notice something quite remarkable.

The ecologist has physically encountered only 180 distinct fish, yet has estimated the existence of another 320.

This technique is known as **capture–recapture**, and this particular formula is commonly called the **Lincoln–Petersen estimator**.

Its general form is:

\[
\boxed{\hat{N}=\frac{A\times B}{C}}
\]

Where:

- \(A\) is the number observed in the first sample.
- \(B\) is the number observed in the second sample.
- \(C\) is the number observed in both samples.
- \(\hat{N}\) is the estimated total population.

The little hat over the N is mathematical notation indicating that we're dealing with an estimate rather than a known quantity.

The method is simple. Its implications are not.

---

## 3. Back to your hospital

Let's apply the same reasoning to your computers.

\[
\hat{N}=\frac{800\times600}{480}
\]

\[
\hat{N}=1000
\]

Your estimated total is therefore 1,000 computers.

Since you have identified 920 distinct computers, you can estimate that approximately **80 computers remain undiscovered**.

We can visualise the population as a table:

| | Network scan: Yes | Network scan: No | Total |
|---|---:|---:|---:|
| Management system: Yes | 480 | 320 | 800 |
| Management system: No | 120 | **80?** | 200 |
| **Total** | **600** | **400** | **1,000** |

The most interesting number in that entire table is the one you have never observed.

The missing 80.

You have inferred the size of an invisible population from the relationships between visible populations.

This is already a useful statistical technique. But if we stopped here, you would have learned a formula rather than understood an idea.

So let's go further.

---

## 4. Why does overlap contain information?

Consider three hypothetical hospitals.

Each uses two discovery methods. Each method discovers exactly 500 computers.

Only the overlap differs.

| Hospital | First method | Second method | Overlap | Estimated total |
|---|---:|---:|---:|---:|
| A | 500 | 500 | 450 | 556 |
| B | 500 | 500 | 250 | 1,000 |
| C | 500 | 500 | 50 | 5,000 |

The less overlap there is, the larger the estimated population becomes.

Why?

Imagine reaching into a bag of numbered balls twice, returning the first sample before drawing again.

If you repeatedly encounter the same numbers, the bag is probably relatively small.

If you almost never encounter the same numbers, the bag is probably much larger than your samples.

**Redundancy between independent observations contains information about the size of the world being observed.**

That is a much more general insight than the formula itself.

Now consider an extreme case.

What happens if the two discovery methods find no computers in common?

\[
\hat{N}=\frac{500\times500}{0}
\]

The estimator breaks down.

It does not mean the hospital has infinitely many computers. It means the observations give you insufficient information to establish a finite estimate using this method.

There is a philosophical lesson buried in that distinction:

**The limitations of our knowledge are not necessarily properties of reality.**

---

## 5. Now let's break the method

I'm going to make an assumption about you as an IT professional.

You may already have spotted a serious problem with my hospital example.

The endpoint management system and network discovery scan are almost certainly not truly independent.

A desktop computer that is permanently switched on, correctly configured and connected to the hospital network is relatively easy to discover by both methods.

A rarely used laptop sitting in a cupboard is relatively difficult to discover by either method.

In other words, the computers are not equally visible.

This matters enormously.

### Imagine the actual population is as follows:

| Computer type | Actual number | Detection probability per method |
|---|---:|---:|
| Regularly connected | 800 | 90% |
| Rarely connected | 200 | 10% |
| **Total** | **1,000** | |

For simplicity, suppose each method operates independently within each category.

On average, each discovery method finds:

- 720 regularly connected computers.
- 20 rarely connected computers.

That's 740 computers per method.

How many would we expect both methods to find?

For the regularly connected machines:

\[
800\times0.9\times0.9=648
\]

For the rarely connected machines:

\[
200\times0.1\times0.1=2
\]

Total expected overlap: 650.

Now apply our estimator to those expected counts:

\[
\hat{N}=\frac{740\times740}{650}
\]

\[
\hat{N}\approx842
\]

But we know that 1,000 computers actually exist.

Our estimate is approximately 16% too low.

And here's the particularly dangerous part: **the method produces a perfectly respectable-looking number.**

Nothing in the output announces that our assumptions have failed.

The problem arises because easy-to-find computers are disproportionately represented in the overlap. The formula interprets that large overlap as evidence of a smaller population.

Statisticians call this problem **heterogeneity in capture probabilities**.

Your professional experience with computers gives you a useful intuition for a statistical problem that has occupied researchers for decades.

---

## 6. Travel back to Livonia, 1575

Now let's move into a field in which you probably know considerably more historical detail than the average reader.

Imagine you are researching the strength of a mercenary contingent operating in Livonia during the Livonian War.

You discover two surviving documents:

- A military pay register containing 360 identifiable soldiers.
- A separate provisioning register containing 300 identifiable soldiers.

After considerable archival work, accounting for inconsistent spelling, patronymics and duplicate names, you establish that 180 individuals appear in both documents.

These are hypothetical figures, not a claim about an actual surviving register.

Your calculation is straightforward:

\[
\hat{N}=\frac{360\times300}{180}=600
\]

You have documentary evidence for 480 distinct soldiers and a statistical estimate suggesting another 120.

Would you publish a paper claiming that the contingent consisted of approximately 600 men?

Before deciding, consider the following.

### Problem A — Institutional dependence

What if the quartermaster compiled his provisioning register by consulting the pay register?

The two documents might look like independent sources to a modern historian while actually originating from the same administrative process.

Their overlap would be artificially high.

Your population estimate would tend to be too low.

### Problem B — Unequal visibility

Officers and established soldiers might be meticulously recorded.

Recently recruited soldiers, irregular troops and men awaiting formal enrolment might be inconsistently documented.

The men most likely to be missing from one register might also be the men most likely to be missing from the other.

This is exactly the same problem as the laptops sitting in cupboards.

### Problem C — A changing population

Suppose the pay register was compiled in April and the provisioning register in June.

Between those dates, soldiers may have:

- Deserted.
- Died.
- Joined the contingent.
- Been transferred.
- Been discharged.
- Been taken prisoner.

You are no longer necessarily sampling the same population.

The capture–recapture model we've examined assumes a **closed population** during the observation period.

### Problem D — Identity resolution

Suppose one document lists a soldier as *Hans Meyer* and another as *Johann Meier*.

Are they the same man?

Every failure to recognise a genuine match reduces the observed overlap and increases the estimated population.

Every incorrect match does the opposite.

The historian's palaeographic judgement has become a statistical parameter.

---

## 7. A deeper connection: statistics and historical source criticism

Traditional historical source criticism asks questions such as:

- Who created this document?
- Why was it created?
- For whom was it created?
- What incentives influenced its contents?
- What has been omitted?
- Is it independent of other surviving accounts?

Statistical modelling asks remarkably similar questions:

- What process generated these observations?
- What determined whether something was recorded?
- Are observations independent?
- Is the sample representative?
- What kinds of missingness exist?
- Which assumptions are necessary for inference?

Both disciplines are attempting to reconstruct an underlying reality from an incomplete and potentially distorted record.

The language is different, but the intellectual operation is substantially the same.

In fact, I would suggest that a good historian already possesses some of the cognitive machinery required to become a good applied statistician.

The missing component is often mathematical formalisation.

And the reverse is equally important: a technically competent statistician without the historian's sensitivity to how records are produced can confidently calculate nonsense.

---

## 8. Why epidemiologists care about invisible populations

Capture–recapture techniques have been applied in epidemiology to estimate populations that are difficult to enumerate directly, including:

- People living with particular diseases.
- Cases missed by disease surveillance systems.
- People experiencing homelessness.
- People who use illicit drugs.
- Victims of injuries or violence.

Imagine a researcher trying to establish the prevalence of a disease using three databases:

- Hospital admission records.
- Laboratory records.
- General practitioner records.

None necessarily contains every case.

By studying their overlaps, researchers can attempt to estimate how many cases appear in none of them.

With three or more sources, researchers can use more sophisticated statistical models to investigate dependencies between sources.

However, additional databases do not magically eliminate the underlying problem.

A person who has no contact with the healthcare system might be invisible to every database.

Which brings us to the most important limitation of today's article.

---

## 9. The population that cannot be discovered

Imagine that your hospital has 100 additional computers on a physically isolated network.

They are not connected to the domain.

They have no endpoint management agent.

Neither discovery method can reach them.

Their probability of detection is zero.

Would adding these computers change any of the figures in your original table?

No.

Would your estimate change?

No.

Would collecting a thousand additional samples using those same discovery methods necessarily reveal them?

No.

This is not merely a problem of insufficient data. It is a problem of **identifiability**.

A statistical quantity is identifiable when the observable information, together with the model's assumptions, allows us to distinguish its value from alternative possibilities.

Here, two different realities could generate precisely the same observations:

- A hospital with 1,000 computers.
- A hospital with 1,000 computers plus 100 completely invisible computers.

Your existing instruments cannot distinguish those realities.

You need a different kind of observation: procurement records, physical inspections, asset inventories or another source capable of seeing what the others cannot.

This is a profound principle that extends well beyond statistics.

> More observations through the same blind instrument cannot necessarily reveal what lies in its blind spot.

Think about its applications to:

- Cybersecurity monitoring.
- Historical archives.
- Scientific experiments.
- Intelligence gathering.
- Employee satisfaction surveys.
- Political polling.
- Your own understanding of other people.

Sometimes the next step towards knowledge is not collecting more evidence.

It is finding a fundamentally different way to observe reality.

---

# Your turn

These are not examination questions. I'm interested in your reasoning much more than your ability to remember the formula.

## Question 1 — Application

You are reviewing hospital IT security.

Two methods identify computers with potentially unauthorised software:

- Endpoint security software identifies 240 computers.
- A PowerShell-based audit identifies 180 computers.
- Both methods identify the same 120 computers.

**A.** How many affected computers would you estimate there are in total?

**B.** How many affected computers remain unidentified by either method?

**C.** Would you trust that estimate if both tools relied on the same Windows registry entries to identify installed software? Why?

## Question 2 — Historical reasoning

Two contemporary chronicles of a sixteenth-century battle contain casualty lists.

You discover that their lists overlap considerably.

A researcher argues that the high overlap proves that very few casualties have been omitted.

**What would you want to establish about the chronicles before accepting that conclusion?**

Try to identify at least three distinct problems.

## Question 3 — The conceptual challenge

Suppose I give you three discovery methods that each find exactly 500 computers.

You are allowed to add a fourth method.

You have two choices:

- **Method A:** An extremely accurate and sophisticated network scanner.
- **Method B:** A relatively unreliable examination of purchasing invoices and historical asset records.

You already have three excellent network-based discovery methods.

Which additional method would you choose, and under what circumstances might the apparently inferior method produce more valuable knowledge?

There is no universally correct answer. Justify yours.

## Question 4 — Transfer

Can you think of a situation in your own life or work where you have been trying to improve the accuracy of an existing observation method when you might instead have benefited from an entirely different observation method?

This is the question I'm most interested in.

It tests whether today's idea has escaped the confines of today's article.

---

# Sources and further reading

### 1. The educational framework

**Vygotsky, L. S. (1978).** *Mind in Society: The Development of Higher Psychological Processes.* Harvard University Press. Particularly Chapter 6, “Interaction Between Learning and Development.”

[Harvard University Press — Mind in Society](https://www.hup.harvard.edu/books/9780674576292)

The foundation for the zone of proximal development approach we're using.

### 2. An accessible introduction to capture–recapture

**Hook, E. B. & Regal, R. R. (1995).** “Capture-recapture methods in epidemiology: methods and limitations.” *Epidemiologic Reviews*, 17(2), 243–264.

[PubMed — Article record](https://pubmed.ncbi.nlm.nih.gov/8654510/)

A substantial review of the technique, its uses and its limitations.

### 3. A short medical introduction

**British Medical Journal (1994).** “Capture-recapture methods for estimating the number of events.”

[BMJ — Volume 308, page 1516](https://doi.org/10.1136/bmj.308.6943.1516)

A short starting point for understanding the application of capture–recapture outside ecology.

### 4. The deeper statistical problem

**Link, W. A. (2003).** “Nonidentifiability of population size from capture-recapture data with heterogeneous detection probabilities.” *Biometrics*, 59(4), 1123–1130.

[DOI — 10.1111/j.0006-341X.2003.00129.x](https://doi.org/10.1111/j.0006-341X.2003.00129.x)

This is the advanced reading. Don't worry if the mathematics is currently inaccessible. The central argument directly concerns the problem we encountered with unequally visible computers.

### 5. Historical methodology

**Bloch, Marc (1949).** *The Historian's Craft*, particularly the chapters on historical observation and criticism.

[Internet Archive — The Historian's Craft](https://archive.org/search?query=Marc+Bloch+The+Historian%27s+Craft)

Bloch is a particularly worthwhile companion to today's statistical discussion because of his treatment of testimony, evidence and the reconstruction of the past.

### 6. Mathematical reference

[Mark and recapture — Wikipedia](https://en.wikipedia.org/wiki/Mark_and_recapture)

Useful for checking the derivation, terminology and alternative estimators, including the Chapman estimator, which addresses some of the small-sample bias of the basic estimator.

---

# Learning record

**Session 001 — 25 December 2026**

| Concept | Status |
|---|---|
| Lincoln–Petersen estimation | Introduced |
| Statistical inference from overlapping evidence | Introduced |
| Independence of observations | Introduced |
| Heterogeneous detection probabilities | Introduced |
| Closed-population assumptions | Introduced |
| Statistical identifiability | Introduced |
| Connection between source criticism and statistical modelling | Introduced |
| Independent application | Awaiting your answers |

I won't mark something as mastered simply because you've read an explanation of it. Recognition is not the same thing as understanding, and understanding is not the same thing as being able to use an idea independently.

---

**One thought to carry with you today:**

Whenever someone presents you with a dataset, a historical document, a monitoring dashboard or a set of statistics, try asking yourself not only:

*What does this evidence tell me?*

But also:

***What had to happen for something to become visible in this evidence in the first place?***

That second question is often where the real investigation begins.

---

When you reply, give me your answers to the four questions, however informally, and tell me whether today's article was **too easy, comfortably challenging, genuinely demanding, or too difficult**.

That will give me my first real measurement of where your moving edge lies.
