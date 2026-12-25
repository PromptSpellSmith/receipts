I like this idea. Let's make it a continuing intellectual project rather than a collection of interesting facts.

I'll call it **The Moving Edge**.

I'll use what I know about you as a starting point. You have several particularly useful foundations: practical IT experience, historical thinking, an interest in how systems work, and experience making music. Those give us entry points into subjects that might otherwise be quite difficult to approach.

The aim is to gradually build a network of knowledge that crosses disciplines.

### How we'll do it

- **One substantial article a day**, usually a 6–10 minute read.
- **One central intellectual tool per article**, something you can subsequently use outside the subject in which you learned it.
- **Real cases and thought experiments**, with opportunities to reason something out before I explain it.
- **Checkable sources**, including academic papers, primary sources, technical documentation and books where appropriate.
- **Three diagnostic questions** at the end, with objectively assessable answers.
- **Adaptive difficulty.** Your answers will help me distinguish between what you recognise, what you understand and what you can independently apply.
- **A cumulative curriculum.** I'll track the subjects we've covered using our available conversation history, building on earlier articles rather than unnecessarily repeating them.

I'll deliberately take us beyond your established interests, too. Expect mathematics, epidemiology, economics, military logistics, cognitive science, physics, archaeology, ecology, engineering, philosophy of science and other subjects.

One practical limitation: I can't independently initiate a new conversation every morning here. But whenever you return and say **"Today's article"**, we can continue the series. Keeping it in this conversation will help preserve continuity.

Let's begin.

---

# THE MOVING EDGE
### № 001 · 25 December 2026

# When three witnesses are really only one

*How to measure the strength of evidence, why independent confirmation is surprisingly rare, and what a historian investigating the Livonian War has in common with an analyst investigating a compromised hospital account.*

**Fields:** Probability theory · Historiography · Cybersecurity · Epistemology  
**Reading time:** 8 minutes  
**Difficulty:** 3/10 — initial calibration  
**Central concept:** Conditional independence

---

## 1. An incident at the hospital

Imagine you're on call one Saturday evening.

At 21:43, you receive three security alerts concerning the same employee account.

- **Alert A:** Windows recorded a successful authentication from an unusual workstation.
- **Alert B:** The security monitoring platform reports suspicious account activity.
- **Alert C:** A separate automated PowerShell monitoring script flags the same account.

The employee is supposedly on holiday.

Three warnings. Three different mechanisms. All apparently pointing towards a compromised account.

You might reasonably conclude that the probability of compromise is now considerably higher than it would have been after receiving just one warning.

But before you do, consider this:

**Where did each warning obtain its information?**

Suppose you discover the following architecture:

```text
                Windows security event
                         │
             ┌───────────┼───────────┐
             │           │           │
          Event       Security    PowerShell
          Viewer      platform      script
             │           │           │
          Alert A     Alert B     Alert C
```

You have three notifications.

But how many observations do you have?

Potentially just one.

Now imagine a different architecture:

```text
    Windows           Physical          Telephone
    security          access             call to
      logs             records           employee
       │                  │                  │
    Alert A            Alert B            Alert C
```

These observations have substantially different origins and potentially different failure mechanisms.

The distinction between these two situations is fundamental to rational decision-making.

It is also something humans are remarkably bad at accounting for.

---

## 2. A problem a sixteenth-century historian would recognise

Suppose you're investigating a disputed event during the Livonian War.

You find three chronicles claiming that a particular siege involved 30,000 Muscovite troops.

A fourth source estimates only 12,000.

At first glance, the documentary balance appears to favour 30,000.

But further investigation reveals that:

- Chronicle A was written relatively close to the event.
- Chronicle B borrowed extensively from Chronicle A.
- Chronicle C used Chronicle B as a principal source.
- Chronicle D relied on independently obtained provisioning records.

The apparent three-to-one majority now looks rather different.

```text
        Original report
               │
          Chronicle A
               │
          Chronicle B
               │
          Chronicle C


       Provisioning records
               │
          Chronicle D
```

This is a hypothetical example, not a claim about a particular Livonian War siege.

The historical method involved here is familiar: establish provenance, identify textual dependencies and reconstruct the relationships between sources.

In textual scholarship, a reconstruction of the relationships between surviving manuscripts is called a *stemma codicum* — essentially a family tree of texts.

One particularly useful technique involves identifying **shared errors**. If two manuscripts contain the same unusual copying mistake, that can provide evidence of a common ancestor.

The mistake itself becomes evidence about the transmission of information.

Think about the implications of that.

Two documents agreeing on a correct fact might have arrived at it independently. Two documents containing exactly the same peculiar mistake give you a reason to suspect that they did not.

The historian and the security analyst are solving versions of the same problem:

> How many genuinely distinct routes connect the available evidence to the underlying reality?

Probability theory gives us a way to make that question precise.

---

## 3. Evidence is not counted. It is weighed.

Let's return to the hospital.

Suppose we know the following about one particular type of security alert.

These are illustrative figures, not empirical estimates of hospital security incidents.

| Condition | Probability of the alert |
|---|---:|
| Account is compromised | 90% |
| Account is not compromised | 10% |

The alert looks reasonably good. It detects nine out of ten compromises and produces a false positive in only one out of ten legitimate cases.

Now suppose that, among the account sessions we're examining, only 1% actually involve a compromised account.

An alert appears.

**Before reading further, estimate the probability that the account is compromised.**

Is it closer to:

- 10%?
- 50%?
- 90%?

Let's avoid algebra initially and imagine 10,000 sessions.

| | Compromised | Legitimate |
|---|---:|---:|
| Total sessions | 100 | 9,900 |
| Generate an alert | 90 | 990 |
| Generate no alert | 10 | 8,910 |

We receive 1,080 alerts.

Only 90 of them correspond to compromised accounts.

Therefore:

\[
P(\text{compromise}\mid\text{alert})
=\frac{90}{1080}
\approx 8.33\%
\]

Despite the detector having a 90% detection rate, an alert means there is only an 8.33% probability of compromise under these assumptions.

This is the famous **base-rate problem**.

The underlying event is sufficiently rare that legitimate activity produces substantially more alerts than compromised activity does.

This does not make the alert useless. Far from it.

It has increased our estimated probability from 1% to over 8%.

The interesting question is what happens when we receive more evidence.

---

## 4. A surprisingly powerful mathematical tool

There is a useful version of Bayes' theorem that I think deserves to be better known outside statistics.

It uses *odds* rather than probabilities.

A probability of 1% corresponds to odds of:

\[
1:99
\]

One case in favour of the hypothesis for every 99 against it.

We can update these odds using something called a **likelihood ratio**.

\[
LR=\frac{P(E\mid H)}{P(E\mid\neg H)}
\]

Where:

- \(H\) is our hypothesis.
- \(E\) is the evidence.
- \(P(E\mid H)\) is the probability of observing that evidence if the hypothesis is true.
- \(P(E\mid\neg H)\) is the probability of observing it if the hypothesis is false.

For our security detector:

\[
LR=\frac{0.9}{0.1}=9
\]

In plain English:

**This alert is nine times as likely to occur when an account is compromised as when it is not.**

The updating rule is wonderfully simple:

\[
\boxed{\text{Posterior odds}
=\text{Prior odds}\times LR}
\]

So our original odds of 1:99 become:

\[
9:99
\]

Which simplifies to 1:11.

One compromised account for every eleven legitimate ones among alerted sessions.

That's the same 8.33% we calculated earlier.

Now comes the really useful part.

If we have multiple appropriately independent pieces of evidence, we can multiply their likelihood ratios.

Suppose three different detectors each have a likelihood ratio of nine.

| Evidence received | Odds of compromise | Probability |
|---|---:|---:|
| None | 1:99 | 1.00% |
| First alert | 9:99 | 8.33% |
| Second independent alert | 81:99 | 45.00% |
| Third independent alert | 729:99 | 88.04% |

That's an enormous difference.

Three independent alerts transform a very unlikely hypothesis into a very likely one.

But there's a condition hidden inside that calculation.

And it is the main point of today's article.

---

## 5. What does independence actually mean?

In everyday language, we might call two sources independent because:

- Different people wrote them.
- Different organisations operate them.
- Different software produced them.
- They were created in different countries.
- They were published decades apart.

None of these guarantees statistical independence.

For the multiplication rule we just used, we require something more specific: **conditional independence under each hypothesis**.

Two pieces of evidence, A and B, are conditionally independent given hypothesis H if:

\[
P(B\mid A,H)=P(B\mid H)
\]

Don't let the notation obscure how intuitive this is.

It means:

> Assuming we already know whether the account is compromised, does learning about the first alert change our expectation of receiving the second alert?

If it doesn't, the alerts are conditionally independent under that assumption.

We must also check the corresponding condition when the account is *not* compromised.

That second check is especially important.

Imagine two monitoring tools both detect unusual logon hours.

When an account is compromised, both tools might trigger for a variety of reasons.

But when an account isn't compromised, a perfectly legitimate night shift could cause both tools to generate false positives simultaneously.

Their errors are correlated.

And correlated errors are where apparently overwhelming evidence can become dangerously misleading.

### The extreme case: identical evidence

Suppose Alert B is simply generated from Alert A.

Once you know A occurred, the probability of B occurring is 100%, regardless of whether the account is compromised.

The likelihood ratio for the additional evidence is therefore:

\[
LR_{B\mid A}=\frac{1}{1}=1
\]

Multiplying your existing odds by one changes nothing.

| Evidence received | Probability of compromise |
|---|---:|
| No alerts | 1.00% |
| Original alert | 8.33% |
| Duplicate alert | 8.33% |
| Another duplicate | 8.33% |
| A thousand duplicates | 8.33% |

A thousand copies of the same evidence are not stronger than the original evidence, assuming the copying process itself tells us nothing new.

---

## 6. The much harder case: partially dependent evidence

Reality is rarely as simple as complete independence or complete duplication.

Let's imagine two different security products.

Both examine authentication activity, but one also uses some information about workstation behaviour.

The second detector therefore has access to some new evidence, but it shares much of its information with the first.

Suppose we establish that:

| Given that Alert A has already occurred | Probability of Alert B |
|---|---:|
| Account is compromised | 80% |
| Account is legitimate | 40% |

The likelihood ratio contributed by the second alert is now:

\[
LR_{B\mid A}=\frac{0.8}{0.4}=2
\]

Not nine.

Two.

Our first alert changed the odds from 1:99 to 9:99.

Our second alert changes them to:

\[
18:99
\]

Converting that to a probability:

\[
\frac{18}{18+99}\approx15.38\%
\]

Compare the three possibilities:

| Relationship between two alerts | Estimated probability |
|---|---:|
| Exact duplication | 8.33% |
| Partial dependence in our example | 15.38% |
| Conditional independence with LR 9 each | 45.00% |

Same number of alerts.

Radically different conclusions.

The general rule, which does not require independence, is:

\[
\text{Updated odds}
=\text{Prior odds}\times LR_A\times LR_{B\mid A}
\]

The second piece of evidence must be evaluated **in light of what the first piece has already told us**.

This is a more sophisticated way of thinking about evidence than simply asking whether a source is reliable.

A highly reliable source can still contribute almost nothing new.

---

## 7. Why engineers worry about common causes

In safety engineering, there is a closely related problem called **common-cause failure**.

Suppose you install two redundant servers.

Each server has a 1% probability of failing during a particular period.

If their failures are independent, the probability that both fail during that period is:

\[
0.01\times0.01=0.0001
\]

That's 0.01%, or one in 10,000.

Excellent.

But now suppose both servers:

- Use the same storage array.
- Are connected to the same UPS.
- Receive the same centrally deployed configuration.
- Run the same vulnerable software version.
- Depend on the same DNS infrastructure.
- Are administered through the same privileged account.

You may have two machines without having two independent systems.

Architecture matters more than component count.

A software update that simultaneously breaks every member of a redundant cluster is not an improbable coincidence. It is a single failure propagating through multiple components.

The same principle applies to:

| Field | Apparent redundancy | Possible common cause |
|---|---|---|
| History | Five chronicles | One lost original source |
| Cybersecurity | Three security alerts | One authentication event |
| Medicine | Two diagnostic tests | Same interfering biological substance |
| Aviation | Multiple sensors | Shared environmental conditions |
| Journalism | Ten news articles | One press agency report |
| Finance | Twenty investments | Exposure to the same economic risk |
| IT infrastructure | Two domain controllers | One erroneous replicated configuration |
| Scientific research | Multiple studies | Same flawed underlying dataset |

In each case, counting components gives a misleading impression of robustness unless you understand their dependencies.

---

## 8. A real case: the 2024 CrowdStrike outage

On 19 July 2024, a defective CrowdStrike content update caused widespread crashes on Windows systems running the affected software.

Microsoft estimated that approximately 8.5 million Windows devices were affected.

The affected organisations included airlines, financial institutions, healthcare providers and other critical services.

Why is this case interesting beyond the obvious software engineering failure?

Because millions of separately owned, operated and geographically distributed computers shared a failure mechanism.

Geographical separation did not protect them.

Separate management structures did not protect them.

Different hardware did not necessarily protect them.

Even separate organisations operating in entirely different industries could experience simultaneous failures.

The common dependency was the mechanism through which the update was distributed and interpreted.

This is a useful distinction between two properties that people often confuse:

- **Distribution:** components are located in different places.
- **Independence:** failure in one component, or a cause of its failure, does not necessarily imply failure in another.

A distributed system can be extraordinarily dependent.

Conversely, two systems sitting beside each other might be relatively independent with respect to a particular failure mechanism, although vulnerable to others.

The important qualification is *with respect to a particular failure mechanism*. Independence is not an absolute property that a system either possesses or lacks.

---

## 9. Take the idea back into history

Let's revisit our hypothetical siege.

You now have the following evidence:

- Three related chronicles estimate an army of 30,000.
- Provisioning accounts suggest 12,000.
- A diplomatic letter estimates 28,000.
- Archaeological evidence suggests a camp capable of accommodating approximately 15,000 people.

Before trying to determine the army's size, you should ask another set of questions.

Could the diplomat have obtained his information from the same military report that informed the chroniclers?

Could the provisioning accounts exclude troops who supplied themselves?

Could the archaeological remains represent only one section of a larger camp?

Were the sources even estimating the same quantity — fighting men, total personnel, or everyone accompanying the army?

Notice how the problem has changed.

You're no longer merely deciding which author was more trustworthy.

You're attempting to reconstruct the **data-generating process** behind each observation.

That's a phrase worth remembering. It appears throughout statistics, econometrics and scientific modelling.

> A data-generating process is the mechanism through which the underlying reality produces the observations available to us.

In history, that mechanism includes human perception, political incentives, administrative practices, copying and document preservation.

In cybersecurity, it includes authentication protocols, logging policies, event forwarding, detection rules and retention periods.

In medicine, it includes biological mechanisms, sample collection, laboratory instruments and selection of patients for testing.

In all three fields, understanding how the evidence was produced can be more important than obtaining additional evidence of the same kind.

---

## 10. A mental tool to keep

The next time several sources appear to confirm something, mentally draw a dependency graph.

Ask yourself four questions:

1. **What underlying event am I trying to establish?**
2. **By what mechanism did each observation reach me?**
3. **Where do those mechanisms share dependencies?**
4. **What new information does each additional observation contribute, given what I already know?**

The fourth question is the most powerful.

It separates information from repetition.

It also gives you a practical way to decide what evidence to seek next.

If you already have three logs describing the same authentication, a fourth log may be less valuable than a thirty-second phone call to the employee.

If you already have six chronicles derived from one eyewitness, an obscure accounting document may be worth more than a seventh chronicle.

Sometimes the best way to increase your certainty is not to collect more evidence.

It is to collect evidence that is capable of being wrong **for a different reason**.

---

## Sources and further reading

These are sources for the underlying principles and real cases. The numerical security examples and the Livonian War scenario were constructed for this article.

### Probability and evidence

**1. Stanford Encyclopedia of Philosophy — [Bayes' Theorem](https://plato.stanford.edu/entries/bayes-theorem/)**  
A thorough treatment of Bayesian reasoning, including its mathematical foundations and philosophical implications.

**2. Deeks, J. J. & Altman, D. G. (2004) — [Diagnostic tests 4: likelihood ratios](https://www.bmj.com/content/329/7458/168), BMJ, 329, 168–169.**  
A short, practical introduction to likelihood ratios in medical diagnosis. Particularly relevant given your working environment.

**3. Penn State University — [STAT 414: Introduction to Probability Theory](https://online.stat.psu.edu/stat414/)**  
University-level material on conditional probability, independence and Bayes' theorem.

### Historical source criticism

**4. Maas, P. — [Textual Criticism](https://books.google.com/books?q=Paul+Maas+Textual+Criticism+1958)**, English translation, 1958.  
A foundational work on the reconstruction of relationships between surviving texts.

**5. Roelli, P. (ed.) (2020) — [Handbook of Stemmatology: History, Methodology, Digital Approaches](https://doi.org/10.1515/9783110684384).**  
An open-access academic handbook on reconstructing textual transmission. Particularly interesting because it connects traditional philology with computational methods and evolutionary biology.

### Engineering and cybersecurity

**6. NIST — [SP 800-160 Vol. 2 Rev. 1: Developing Cyber-Resilient Systems](https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final)**, 2021.  
Discusses redundancy, diversity and other engineering techniques for developing systems capable of surviving adverse conditions.

**7. Microsoft — [Helping our customers through the CrowdStrike outage](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/)**, 20 July 2024.  
The source of the estimate of 8.5 million affected Windows devices.

**8. CrowdStrike — [Channel File 291 Incident Root Cause Analysis](https://www.crowdstrike.com/falcon-content-update-remediation-and-guidance-hub/)**, August 2024.  
The vendor's technical investigation of the incident, available through its remediation and guidance hub.

---

## Knowledge ledger

| Concept | Status |
|---|---|
| Base rates | Introduced |
| Bayesian updating | Introduced |
| Likelihood ratios | Introduced |
| Conditional independence | Today's core concept |
| Common-cause failure | Introduced |
| Data-generating processes | Introduced |

I'll distinguish between *introduced* and *understood*. Reading an explanation isn't the same as being able to use it.

---

# Test your understanding

You can use a calculator. I'm interested in your reasoning, not your mental arithmetic. I won't give the answers until you've attempted them.

### Question 1 — Historical reasoning

A historian discovers seven documents describing the same battle.

- Documents A, B and C independently copy a single lost military dispatch.
- Documents D and E are copies of Document B.
- Document F is an independent eyewitness account.
- Document G is an independent administrative record.

Assuming the stated origins are accurate and the copies introduce no additional information, **how many distinct underlying sources of evidence are represented by the seven documents?**

### Question 2 — Bayesian updating

A particular fault occurs in 5% of computers.

A diagnostic tool:

- Correctly identifies 80% of faulty computers.
- Incorrectly flags 10% of healthy computers.

A randomly selected computer tests positive.

**What is the probability that it actually has the fault?** Give your answer to one decimal place.

### Question 3 — Conditional dependence

The same computer is examined using a second diagnostic tool.

You discover that, **among computers already flagged by the first tool**, the second tool flags:

- 75% of genuinely faulty computers.
- 50% of healthy computers.

Both tools flag the computer.

**What is the updated probability that the computer actually has the fault?** Give your answer to one decimal place.

Use the result of Question 2 as your starting point, and remember that the second tool is contributing evidence conditional on the first.

---

*Your answers to these three questions will determine where I set the mathematical difficulty of subsequent articles. You don't need to get everything right — discovering precisely where your understanding runs out is the point of the exercise.*
