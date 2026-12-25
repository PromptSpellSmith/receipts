I'd like to make this a **daily intellectual apprenticeship**, rather than a series of interesting facts. The aim is to gradually change what you're capable of reasoning about, not merely increase the number of things you've heard of.

Vygotsky's [zone of proximal development](https://www.simplypsychology.org/zone-of-proximal-development.html) describes the distance between what someone can accomplish independently and what they can accomplish with appropriate guidance. That's where we'll try to work.

You already have several useful foundations:

- **IT and systems administration:** practical experience with complex, interconnected systems.
- **History:** experience interpreting evidence, understanding causality and dealing with incomplete information.
- **Music:** an intuitive understanding of patterns, timing and relationships.
- **Practical engineering:** everyday experience with physical systems, such as heating a wooden house with a stove.

We'll use those as bridges into less familiar territory: statistics, epistemology, physics, economics, mathematics, cognitive science, engineering, philosophy, computer science and other fields.

### How our daily articles will work

- **One central principle** per article, explored in depth.
- **Familiar starting points** leading into unfamiliar intellectual territory.
- **Scaffolding:** initially providing the reasoning steps, then gradually removing them.
- **Transfer:** applying the same principle in seemingly unrelated fields.
- **Verifiable sources** for further investigation.
- **Three diagnostic questions** with definite answers.
- **Adaptive difficulty:** your answers will determine what I explain, assume or challenge next.

I'll maintain a learning record in this conversation, distinguishing between material introduced and material you've demonstrated you understand. We won't repeat articles, although we'll occasionally reuse previous principles in more advanced problems.

One practical limitation: I can't independently initiate a message every morning from this chat. Come back each day and say **"Today's article"**, and we'll continue from where we left off. Keeping this conversation will make it easier to preserve our learning history.

Let's begin.

---

# The Moving Edge — № 1
### 25 December 2026

# When more evidence makes you more confidently wrong

*What hospital cybersecurity, sixteenth-century chronicles and medical diagnostics have in common.*

**Fields:** Probability theory · Epistemology · Cybersecurity · Historiography  
**Reading time:** 10–12 minutes  
**Difficulty:** Intermediate — initial calibration  
**Central concept:** Bayesian reasoning and the dependence of evidence

---

## 1. An uncomfortable morning at the hospital

Imagine you're covering an on-call weekend.

At 03:17, the hospital's security monitoring system generates an alert. A workstation on one of the wards appears to be communicating with a malicious server.

The detection software has the following experimentally established characteristics:

- It detects **90% of genuine infections**.
- It incorrectly flags **5% of uninfected computers**.

You know from previous investigations that approximately 1% of comparable workstations are infected at any given time.

The software has flagged this particular workstation.

**What is the probability that the workstation is actually infected?**

Before continuing, make an estimate.

- Around 95%?
- Around 90%?
- Around 70%?
- Around 50%?
- Less than 20%?

Don't calculate it yet. Notice what your intuition tells you.

Most importantly, notice how convincing a 90% detection rate sounds.

---

## 2. Changing the representation of the problem

Instead of thinking about one workstation, imagine 10,000 comparable workstations.

Of those:

- 100 are infected.
- 9,900 are clean.

Now apply the detection system.

| | Infected | Clean | Total |
|---|---:|---:|---:|
| Alert generated | 90 | 495 | 585 |
| No alert | 10 | 9,405 | 9,415 |
| **Total** | **100** | **9,900** | **10,000** |

The system generates 585 alerts.

Only 90 correspond to genuine infections.

Therefore:

\[
P(\text{infection}\mid\text{alert})
=\frac{90}{585}
\approx 15.38\%
\]

**The workstation has approximately a 15.4% probability of being infected, despite the detector having a 90% detection rate.**

This isn't a mathematical trick. It's a consequence of the relative sizes of the populations being examined.

There are so many more clean computers that even a modest false-positive rate overwhelms the genuine detections.

This is an example of the **base-rate problem**.

### The distinction that matters

These two questions are fundamentally different:

1. If a computer is infected, how likely is the detector to flag it?
2. If the detector flags a computer, how likely is it to be infected?

In mathematical notation:

\[
P(A\mid B)\neq P(B\mid A)
\]

In general, the probability of A given B is not equal to the probability of B given A.

This distinction is responsible for an extraordinary number of mistakes in medicine, criminal investigations, intelligence analysis and everyday reasoning.

### A useful mental technique

Whenever percentages make a probability problem difficult, convert them into an imaginary population of 1,000 or 10,000 individuals.

These are called **natural frequencies**. Research by psychologists Gerd Gigerenzer and Ulrich Hoffrage demonstrated that expressing information in this format can substantially improve Bayesian reasoning.

You haven't changed the mathematics. You've changed the representation into something the human mind handles more effectively.

**Source:** [Gigerenzer & Hoffrage (1995), *How to Improve Bayesian Reasoning Without Instruction: Frequency Formats*, Psychological Review](https://doi.org/10.1037/0033-295X.102.4.684)

---

## 3. The mathematical machinery underneath

The more general principle is known as **Bayes' theorem**, named after the eighteenth-century English minister and mathematician Thomas Bayes.

It describes how to revise a probability when new evidence becomes available.

\[
P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E)}
\]

Where:

| Symbol | Meaning |
|---|---|
| \(H\) | Hypothesis |
| \(E\) | Evidence |
| \(P(H)\) | Probability before seeing the evidence |
| \(P(E\mid H)\) | Probability of observing the evidence if the hypothesis is true |
| \(P(E)\) | Overall probability of observing the evidence |
| \(P(H\mid E)\) | Revised probability after seeing the evidence |

The probability before receiving evidence is called the **prior**.

The revised probability is called the **posterior**.

But there's a more useful form of Bayesian reasoning for our purposes today.

One that you could potentially use while troubleshooting a system, without remembering the entire formula.

### Think in odds rather than percentages

A 1% probability corresponds to odds of:

\[
1:99
\]

There is one infected workstation for every 99 clean ones.

Now consider how strongly an alert supports the infection hypothesis.

An infected computer generates an alert 90% of the time.

A clean computer generates an alert 5% of the time.

Therefore, an alert is:

\[
\frac{0.90}{0.05}=18
\]

times as likely to occur on an infected computer as on a clean one.

This number is called a **likelihood ratio**.

We can update our odds:

\[
1:99 \quad\longrightarrow\quad 18:99
\]

Convert the new odds into a probability:

\[
\frac{18}{18+99}=15.38\%
\]

Exactly the same answer as before.

But now we have something much more powerful.

> **Posterior odds = Prior odds × Likelihood ratio**

This is a compact mathematical description of learning from evidence.

It is also a useful way of understanding what makes evidence valuable.

**Source:** [Deeks & Altman (2004), *Diagnostic tests 4: likelihood ratios*, BMJ](https://www.bmj.com/content/329/7458/168)

---

## 4. What actually makes evidence strong?

Suppose you discover that the suspicious workstation is running PowerShell.

Does that support the hypothesis that the computer is compromised?

Potentially.

But consider two hypothetical statistics:

- 80% of compromised computers have recently executed PowerShell.
- 75% of uncompromised computers have recently executed PowerShell.

The likelihood ratio is:

\[
\frac{0.80}{0.75}=1.067
\]

Almost nothing has changed.

PowerShell execution might be extremely common among compromised computers, but it is also extremely common among healthy ones.

Now imagine discovering a specific, unusual command-line sequence:

- 40% of compromised computers exhibit it.
- 0.1% of healthy computers exhibit it.

The likelihood ratio becomes:

\[
\frac{0.40}{0.001}=400
\]

Despite appearing in fewer than half of genuine compromises, this second piece of evidence is enormously more informative.

These figures are illustrative rather than measured hospital statistics.

The principle, however, is general:

> **Evidence is strong not because it is expected under your preferred explanation, but because it is much less expected under competing explanations.**

Read that sentence again.

It's arguably the most important sentence in today's article.

When assessing evidence, the useful question isn't simply:

*Would I expect to see this if my theory were correct?*

It's also:

*How surprised should I be to see this if my theory were wrong?*

That second question is frequently neglected.

---

## 5. Now travel back to Livonia in 1577

Imagine that you're researching an alleged massacre following the capture of a Livonian fortress.

For the sake of the exercise, the incident and its sources are hypothetical.

You discover three accounts:

- **Source A:** A merchant's letter describing the massacre.
- **Source B:** A chronicle reporting the same incident.
- **Source C:** A diplomatic dispatch confirming the account.

All three agree on several details.

Initially, this looks like excellent corroboration.

But further archival research reveals something:

- The chronicler obtained his information from the merchant's letter.
- The diplomat obtained his information from the chronicler.

What appeared to be three accounts is actually one account transmitted through three documents.

```text
                 Alleged event
                      │
                      ▼
               Merchant's letter
                      │
                      ▼
                   Chronicle
                      │
                      ▼
              Diplomatic dispatch
```

Compare that with:

```text
                 Alleged event
                 /     │     \
                /      │      \
               ▼       ▼       ▼
           Merchant  Soldier  Local priest
               │       │       │
               ▼       ▼       ▼
             Letter  Diary   Testimony
```

The second arrangement potentially contains substantially more information.

You probably already understand this intuitively from historical source criticism.

But now we can give your historical intuition a formal mathematical foundation.

### The problem of conditional independence

Suppose the initial probability of the historical claim being true is 10%.

Our prior odds are:

\[
1:9
\]

Suppose each source, considered individually, has a likelihood ratio of 5 in favour of the claim.

If the three accounts are conditionally independent under both the hypothesis and its alternative, we can multiply their likelihood ratios.

| Evidence received | Odds | Probability |
|---|---:|---:|
| Before examining sources | 1:9 | 10.0% |
| First source | 5:9 | 35.7% |
| Second independent source | 25:9 | 73.5% |
| Third independent source | 125:9 | 93.3% |

Three genuinely independent accounts transform a relatively unlikely claim into a highly credible one under these assumptions.

But if the second and third sources merely reproduce the first, adding no new information about the event, something very different happens.

| Evidence received | Probability |
|---|---:|
| Before examining sources | 10.0% |
| First source | 35.7% |
| Second source, copied | 35.7% |
| Third source, copied | 35.7% |

The difference between the two conclusions is enormous:

**93.3% versus 35.7%.**

The documents themselves have not changed.

Your understanding of their relationship has.

Of course, actual historical sources rarely come with measurable likelihood ratios. The numbers here demonstrate the structure of the reasoning, not a method of assigning artificially precise probabilities to historical events.

And even independently written accounts can share hidden dependencies: rumours, propaganda, institutional incentives, common informants or similar cultural assumptions.

**Further reading:** [Stanford Encyclopedia of Philosophy — Bayes' Theorem](https://plato.stanford.edu/entries/bayes-theorem/)

---

## 6. Why three security alerts might really be one

Return to the hospital.

The original workstation has now triggered three alerts:

- The endpoint protection system reports a malicious connection.
- The network monitoring platform reports a malicious destination.
- The SIEM generates a high-severity security incident.

You might reasonably think the probability of infection has increased substantially.

But first, investigate the architecture.

```text
             Threat intelligence feed
                        │
                        ▼
              Known malicious IP
                    /       \
                   ▼         ▼
                Endpoint    Network
                 alert       alert
                    \       /
                     ▼     ▼
                       SIEM
                        │
                        ▼
                 Security incident
```

All three reports may ultimately depend on the same entry in the same threat intelligence database.

If that entry is wrong, several systems can be wrong simultaneously.

In fact, the SIEM incident might simply be an automated summary of the other two alerts rather than a new observation.

This doesn't necessarily mean that the second alert contains no additional information. It may independently confirm that a connection occurred. But it might add little evidence that the destination is actually malicious.

A different investigation could produce evidence through genuinely different mechanisms:

- An unusual executable is found in a user's profile.
- A memory inspection reveals suspicious injected code.
- An authentication review reveals anomalous credential use.
- A packet capture reveals a recognisable command-and-control protocol.

Even these observations might be dependent, but they have the potential to provide substantially different information.

### A practical habit for troubleshooting

When confronted with multiple reports of a failure, draw their dependency tree before treating them as independent confirmation.

Ask four questions:

1. What physical or logical event produced each observation?
2. Do the observations share a data source?
3. Could a single underlying error explain all of them?
4. What observation would distinguish the competing explanations?

For someone moving from helpdesk work towards network or systems administration, this is a particularly useful habit.

A monitoring dashboard containing twelve red indicators does not necessarily contain twelve independent pieces of information.

It may contain one piece of information displayed twelve times.

---

## 7. The deeper idea: information has a genealogy

There's a connection here between several disciplines that are usually taught separately.

| Field | Form of dependent evidence |
|---|---|
| History | Chronicles copying earlier accounts |
| Cybersecurity | Multiple products using the same threat feed |
| Medicine | Diagnostic tests measuring the same biological process |
| Journalism | Newspapers reproducing one agency report |
| Science | Several studies reusing the same dataset |
| Intelligence analysis | Multiple informants repeating one rumour |
| IT infrastructure | Several monitoring systems relying on one collector |
| Machine learning | Multiple models learning the same biases from shared training data |

In every case, the apparent quantity of evidence can exceed the amount of genuinely new information.

This leads to a broader intellectual principle:

> **To evaluate knowledge, investigate not only what is being reported, but how that knowledge came into existence.**

As someone interested in both history and computing, you have an unusually useful background for developing this skill.

Historians investigate the provenance of documents.

Systems administrators investigate the provenance of events.

The underlying reasoning is remarkably similar.

---

## 8. One step beyond: evidence can become weaker after other evidence

Here's the part I'd like you to think hardest about today.

Suppose an infection has an initial probability of 1%.

You receive the first security alert, with a likelihood ratio of 18.

You update your probability to 15.38%.

A second monitoring tool then generates another alert.

Examined in isolation, this second tool also has excellent detection characteristics.

However, among computers that have **already generated the first alert**, the second tool behaves as follows:

- 80% of infected computers generate the second alert.
- 40% of clean computers generate the second alert.

How much additional evidence does the second alert provide?

Its likelihood ratio, given the first alert, is:

\[
\frac{0.80}{0.40}=2
\]

Not 18.

Our odds become:

\[
18:99 \times 2 = 36:99
\]

Therefore:

\[
P(\text{infection}\mid\text{both alerts})
=\frac{36}{135}
=26.67\%
\]

The second alert is useful, but much less useful than we might have imagined.

The general updating rule is:

\[
\text{New odds}
=
\text{Current odds}
\times
\frac{P(E_2\mid H,E_1)}
{P(E_2\mid \neg H,E_1)}
\]

You don't need to memorise that formula today.

You do need to understand what it says:

**The value of new evidence depends on what you already know.**

A piece of evidence can be extremely informative when encountered alone and almost worthless when encountered after another observation.

That's a considerably more sophisticated idea than simply saying that independent sources are preferable.

It means information has no fixed evidential value outside its context.

---

## 9. A distinction worth carrying into your working life

There is one final complication.

A 15.4% probability of infection may sound low.

Does that mean you should ignore the alert?

Absolutely not.

The probability that something is true and the decision about what to do about it are separate problems.

A relatively unlikely event can justify immediate investigation if its consequences are sufficiently serious.

Conversely, a highly probable event might not justify intervention if the intervention itself would cause greater harm.

In a hospital, unnecessarily disconnecting a clinical workstation can also carry consequences. The appropriate response depends on its function, incident-response procedures, available alternatives and the potential impact of a compromise.

Bayesian reasoning helps estimate what is happening.

**Decision theory** helps determine what to do about it.

That's a neighbouring intellectual territory we'll explore in a future article.

---

## Further reading and sources

### Accessible

1. **[3Blue1Brown — Bayes' theorem, the geometry of changing beliefs](https://www.3blue1brown.com/lessons/bayes-theorem)**  
   An excellent visual explanation of Bayesian updating, particularly if you want the mathematics to become intuitive.

2. **[Deeks & Altman — Diagnostic tests 4: likelihood ratios](https://www.bmj.com/content/329/7458/168)**  
   A short article in the *British Medical Journal* explaining how likelihood ratios are used in medical diagnosis.

3. **[OpenStax — Independent and Mutually Exclusive Events](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)**  
   A textbook treatment of statistical independence.

### More demanding

4. **[Gigerenzer & Hoffrage (1995) — How to Improve Bayesian Reasoning Without Instruction](https://doi.org/10.1037/0033-295X.102.4.684)**  
   The psychological research behind our use of natural frequencies.

5. **[Stanford Encyclopedia of Philosophy — Bayesian Epistemology](https://plato.stanford.edu/entries/epistemology-bayesian/)**  
   How probability theory can be used as a framework for thinking about rational belief and knowledge.

6. **[Thomas Bayes (1763) — An Essay Towards Solving a Problem in the Doctrine of Chances](https://doi.org/10.1098/rstl.1763.0053)**  
   The original historical paper, published posthumously. Given your historical interests, you might enjoy seeing how the problem was originally formulated.

---

## Learning record — Day 1

| Concept | Status |
|---|---|
| Base rates | Introduced |
| Conditional probability | Introduced |
| Natural frequencies | Introduced |
| Bayesian updating | Introduced |
| Likelihood ratios | Introduced |
| Conditional independence | Introduced |
| Dependence and provenance of evidence | Introduced |
| Decision theory | Previewed |

The distinction between *introduced* and *mastered* is deliberate. Reading an explanation and recognising that it makes sense is not the same as being able to reconstruct or apply it independently.

Your answers below will help establish where your current edge actually lies.

---

# Three questions to test your understanding

Try answering without looking back at the article. A calculator is perfectly acceptable. Include your reasoning so I can distinguish a calculation error from a conceptual misunderstanding.

### Question 1 — The base-rate problem

A hospital introduces a screening test for a particular disease.

- 2% of the population being screened has the disease.
- The test correctly identifies 95% of people who have it.
- The test produces a false positive in 4% of healthy people.

A randomly selected person tests positive.

**What is the probability that this person actually has the disease?** Give your answer as a percentage, rounded to one decimal place.

### Question 2 — The value of evidence

You're investigating whether an Active Directory account has been compromised.

You discover two possible indicators with the following characteristics:

| Indicator | Compromised accounts | Healthy accounts |
|---|---:|---:|
| A: Login outside working hours | 80% | 40% |
| B: Unusual authentication sequence | 15% | 0.5% |

Consider each indicator separately.

**Which indicator provides stronger evidence of compromise, and how many times greater is its likelihood ratio than the other indicator's?**

### Question 3 — The independence problem

Imagine you're investigating a disputed event during the Livonian War.

Your initial estimate is that the event has a 20% probability of having occurred.

You discover three documents:

- **Document A** provides a likelihood ratio of 4 in favour of the event.
- **Document B** is a verbatim copy of Document A and supplies no additional information.
- **Document C** is a genuinely independent eyewitness account with a likelihood ratio of 3.

Assume A and C are conditionally independent both if the event occurred and if it did not.

**After considering all three documents, what is the revised probability that the event occurred?** Give your answer as a percentage.
