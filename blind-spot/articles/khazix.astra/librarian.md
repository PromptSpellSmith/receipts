I think this could be a particularly rewarding thing to do together. I have enough of a sense of your intellectual background to start somewhere interesting, rather than simply offering you a succession of curious facts.

You have considerable expertise in language, literature, information organisation, reading and the intellectual development of children. You also have practical experience of running an institution with limited resources, making judgements about people, caring for an older person and making music collectively. Those are all potential bridges into quite different bodies of knowledge.

I'll use them as **points of departure, not boundaries**.

## How we'll approach this

I'll draw on Vygotsky's concept of the [zone of proximal development](https://www.hup.harvard.edu/books/9780674576292/mind-in-society): the distance between what a learner can accomplish independently and what they can accomplish with appropriate assistance.

In practice:

- **Each article will introduce a substantial intellectual idea**, rather than simply a new subject.
- **We'll begin with something familiar**, then gradually remove the supports that make the unfamiliar idea accessible.
- **I'll make connections between disciplines** — mathematics and literature, biology and economics, linguistics and philosophy, physics and music, for example.
- **I'll distinguish established knowledge from contested interpretations.**
- **I'll provide real, checkable sources**, including original research where practical.
- **I'll finish with three diagnostic questions.** Your answers will help me decide whether to move on, go deeper or approach a difficulty from another direction.

I'll keep a running record in this conversation of the concepts we've covered and the understanding you've demonstrated. We may revisit an idea to use it as a tool, but I won't teach it again as though it were new.

One practical limitation: I can't independently initiate a message each morning from this chat. If you return here and say **“Today's article”**, we can continue the sequence. Keeping it in this conversation will also help me maintain continuity.

Let's begin.

---

# The Moving Edge
### Article 1 · Friday, 25 December 2026

# When getting more things right doesn't mean you're getting any better

*Signal detection theory, the psychology of judgement, and the hidden mathematics of making mistakes.*

**Fields:** Cognitive psychology · Statistics · Information science · Medicine  
**Reading time:** 10–12 minutes  
**The intellectual move:** Learning to separate the ability to discriminate from the willingness to decide.

---

## 1. A deceptively simple library problem

Imagine that your school has acquired a rather sophisticated new piece of catalogue software.

Among its functions is the ability to identify books likely to appeal to reluctant readers aged between 11 and 13.

You are sceptical, quite reasonably. You decide to test it.

You assemble 200 books. Through a combination of borrowing histories, pupil interviews and your own professional judgement, you establish a benchmark:

- 100 books are likely to appeal to these particular readers.
- 100 are unlikely to appeal to them.

For the purposes of our experiment, assume that your classification is correct.

You test two versions of the software.

| | Version A | Version B |
|---|---:|---:|
| Appealing books correctly identified | 84 | 50 |
| Appealing books overlooked | 16 | 50 |
| Unappealing books incorrectly recommended | 50 | 16 |
| Unappealing books correctly rejected | 50 | 84 |

Which version is better?

Version A finds considerably more of the books you want. Version B wastes considerably less of your time.

You will probably recognise something here from your library studies: the tension between **recall and precision** in information retrieval.

But I want to take you somewhere slightly different.

Suppose I tell you that these two versions of the software have, to a very close approximation, **exactly the same underlying ability to distinguish an appealing book from an unappealing one**, according to a standard psychological model.

Not merely that their advantages and disadvantages happen to balance out.

Their discriminatory ability is the same.

They differ in something else entirely.

---

## 2. The problem that radar operators faced

During the middle of the twentieth century, researchers working on radar and communications confronted a difficult problem.

A radar operator looking at a screen might detect a faint indication of an approaching aircraft. Unfortunately, electrical interference and other forms of background noise could produce remarkably similar indications.

The operator had to decide whether a signal was present.

There were four possible outcomes.

| | Aircraft present | Aircraft absent |
|---|---|---|
| **Operator reports aircraft** | Hit | False alarm |
| **Operator reports no aircraft** | Miss | Correct rejection |

Now imagine two operators.

Margaret reports almost every suspicious indication. She detects nearly every aircraft but raises a great many false alarms.

Elizabeth is much more cautious. She rarely raises a false alarm but misses some aircraft.

Which has better eyesight? Which is better at distinguishing a meaningful signal from background noise?

**We cannot tell simply by counting the aircraft they detect.**

Margaret may be exceptionally perceptive.

Or she may simply be exceptionally willing to say yes.

Indeed, an operator who continuously reports the presence of aircraft will eventually achieve a perfect detection rate.

She need not even look at the screen.

This was the problem from which signal detection theory emerged. Its application to human perception was developed particularly influentially by Wilson Tanner and John Swets in 1954.

The theory made a profoundly useful distinction between two properties of judgement:

1. **Sensitivity:** How well can you distinguish one state of the world from another?
2. **Decision criterion:** How much evidence do you require before you are prepared to say that something is present?

These properties can vary independently.

That is the central idea of today's article.

---

## 3. Imagine an invisible scale of evidence

Let's return to the library.

Imagine that the software assigns every book an internal score representing its apparent suitability for reluctant readers.

It considers things such as:

- Vocabulary and sentence structure.
- Subject matter.
- Narrative pace.
- Length.
- Illustrations.
- Previous borrowing patterns.
- Similarities to other successful books.

The score is not infallible.

Some wonderful books for reluctant readers will receive surprisingly low scores. Some entirely unsuitable books will receive high ones.

Imagine plotting those scores.

```text
Number
of books
  │
  │        ░░░░░                 █████
  │      ░░░░░░░░░             █████████
  │    ░░░░░░░░░░░░░         █████████████
  │  ░░░░░░░░░░░░░░░░░     █████████████████
  │░░░░░░░░░░░░░░░░░░░░░░█████████████████████
  └──────────────────────────────────────────────
       Low        Evidence of suitability    High

       ░ Unappealing books
       █ Appealing books
```

The important feature is the overlap. In a realistic distribution, the two populations overlap substantially.

There are books whose evidence of suitability is genuinely ambiguous.

Now the software needs a rule.

> Recommend any book whose score exceeds a particular threshold.

Put that threshold towards the left and it will recommend a great many books. It will find most of the suitable ones but also recommend plenty of unsuitable ones.

Move the threshold towards the right and it will become much more selective. It will recommend fewer unsuitable books but overlook some excellent possibilities.

Notice what has **not** happened.

The software hasn't learned anything.

It hasn't acquired a better understanding of children, literature or language. It hasn't become more intelligent. Its internal evidence hasn't improved.

Only its willingness to recommend a book has changed.

That is a change in criterion.

A genuine improvement in sensitivity, by contrast, would mean that the scores for the two populations became more distinguishable. The distributions would overlap less.

**Moving the threshold changes how we act on evidence. Separating the distributions improves the evidence itself.**

Pause here for a moment.

Think of a professional judgement you make regularly. How confident are you that you could distinguish an improvement in your ability to make that judgement from a change in your willingness to make it?

---

## 4. The mathematics that makes the distinction possible

This is where I want to stretch you a little.

You needn't have studied advanced mathematics to follow this, but you will need to tolerate an unfamiliar piece of notation.

Signal detection theory has a measure of sensitivity called **d-prime**, written as \(d'\).

Under the conventional equal-variance normal-distribution model, it is calculated like this:

\[
d' = Z(H)-Z(F)
\]

Where:

- \(H\) is the hit rate.
- \(F\) is the false-alarm rate.
- \(Z\) converts a proportion into its corresponding position on a standard normal distribution.

Let's unpack that last part.

You are probably familiar with the bell curve and the idea of a standard deviation.

The middle of a standard normal distribution is zero. Approximately 84% of observations fall below a point one standard deviation above the mean.

Approximately 16% fall below a point one standard deviation beneath it.

Consequently:

| Proportion | Approximate Z-score |
|---:|---:|
| 2.3% | −2 |
| 16% | −1 |
| 50% | 0 |
| 84% | +1 |
| 97.7% | +2 |

You don't need to calculate these conversions yourself. For now, think of them as a translation from percentages into distances along a common scale.

Let's apply them to our two pieces of catalogue software.

### Version A

Hit rate: 84%  
False-alarm rate: 50%

\[
d' = Z(0.84)-Z(0.50)
\]

\[
d' \approx 1-0=\boxed{1}
\]

### Version B

Hit rate: 50%  
False-alarm rate: 16%

\[
d' = Z(0.50)-Z(0.16)
\]

\[
d' \approx 0-(-1)=\boxed{1}
\]

There it is.

Both versions have essentially identical sensitivity under this model, despite their remarkably different behaviour.

Version A has a relatively permissive criterion. Version B has a relatively conservative criterion.

Now consider a third version.

### Version C

Hit rate: 84%  
False-alarm rate: 16%

\[
d' \approx 1-(-1)=\boxed{2}
\]

This version really is better at discriminating between the two kinds of books.

It retains Version A's ability to find suitable books while achieving Version B's ability to reject unsuitable ones.

It has done something more intellectually impressive than simply moving a threshold.

### What does the number actually mean?

Within this model, \(d'\) describes the distance between the centres of the two underlying evidence distributions, measured in standard deviations.

| \(d'\) | Interpretation |
|---:|---|
| 0 | No ability to discriminate |
| 0.5 | Considerable overlap |
| 1 | Moderate separation |
| 2 | Substantial separation |
| 3 | Very substantial separation |

These are illustrative descriptions, not universal standards of acceptable performance.

There is also a second measure, called **criterion**, which estimates how conservative or permissive a decision-maker is. We'll leave its calculation aside for now.

The important thing is that something apparently indivisible — the quality of a person's judgement — turns out to contain at least two separately measurable components.

---

## 5. What this means for a teacher identifying struggling readers

Consider two teachers who each have 100 pupils distributed across several classes.

Each group contains 20 children who genuinely need additional reading support, as established by a sufficiently reliable independent assessment.

The teachers are asked to identify those pupils before seeing the assessment results.

| | Teacher A | Teacher B |
|---|---:|---:|
| Children needing support correctly identified | 18 | 14 |
| Children needing support missed | 2 | 6 |
| Children unnecessarily referred | 24 | 8 |
| Children correctly not referred | 56 | 72 |

Teacher A identifies 90% of the children who need help.

Teacher B identifies only 70%.

A school leader might be tempted to conclude that Teacher A is considerably better at recognising reading difficulties.

But let's look at both rates.

| | Teacher A | Teacher B |
|---|---:|---:|
| Hit rate | 90% | 70% |
| False-alarm rate | 30% | 10% |
| Approximate \(d'\) | 1.81 | 1.81 |

Again, the teachers have essentially identical estimated sensitivity.

What differs is their threshold for referral.

Now comes a more difficult question.

**Which teacher is making better decisions?**

Signal detection theory cannot answer that question using sensitivity alone.

We need to know:

- What happens to a child whose difficulty goes unnoticed?
- What happens to a child who is unnecessarily referred?
- How scarce are specialist assessment resources?
- Does referral carry any stigma?
- Is the intervention itself beneficial even for some children who don't strictly need it?
- Is there an opportunity to reconsider the decision later?

If missing a struggling reader is enormously costly and assessment is inexpensive, Teacher A's criterion may be entirely appropriate.

If assessments are extremely scarce, unnecessary referrals may delay help for other children.

The optimal criterion depends partly on the consequences of being wrong.

This is where cognitive psychology begins to meet economics and ethics.

> Sensitivity is a question about the quality of discrimination. The appropriate criterion is partly a question about what we value.

---

## 6. An unexpected excursion into literary criticism

Imagine a literary scholar who specialises in detecting biblical allusions in twentieth-century New Zealand fiction.

She reads a passage containing:

- A garden.
- A separation between two people.
- A forbidden action.
- An irreversible loss of innocence.

She identifies an allusion to Genesis.

Another scholar objects. Gardens, transgression and lost innocence are sufficiently common literary materials that their presence does not necessarily establish a biblical allusion.

As the first scholar becomes increasingly immersed in biblical imagery, she begins to detect allusions that other readers overlook.

Has she become a more perceptive literary critic?

Possibly.

But there is another possibility.

Her criterion for identifying an allusion may have become more permissive.

She may be finding more genuine allusions **and** more spurious ones.

Those two developments can feel remarkably similar from the inside.

This is not an argument against literary interpretation. Nor am I suggesting that literary meaning can ordinarily be reduced to a set of objectively correct classifications.

Indeed, literary interpretation exposes a limitation of signal detection theory: it is often difficult, and sometimes impossible, to establish an independent ground truth against which interpretations can be tested.

But the theory gives us an exceptionally useful question to bring to criticism:

**What evidence would persuade me that I am detecting a pattern more accurately, rather than simply becoming more disposed to perceive it?**

That question applies to historians, conspiracy theorists, diagnosticians, intelligence analysts and literary scholars alike.

It also applies to anyone who has recently learned a powerful new intellectual theory and begins to see examples of it everywhere.

Including, quite possibly, you and me after today's article.

---

## 7. The distinction between expertise and confidence

There is a further consequence that I find particularly interesting.

Imagine two doctors examining scans for evidence of disease.

One doctor rarely diagnoses a disease incorrectly. She is held in high regard for her caution and accuracy.

But suppose she achieves this by diagnosing only the most obvious cases.

Another doctor diagnoses more patients correctly but also makes more false-positive diagnoses.

The second doctor's errors may be much more visible.

Patients who undergo unnecessary further testing may complain. False alarms are often recorded and investigated.

But missed diagnoses may not be discovered for months, may be attributed to subsequent developments, or may never become known to the original doctor.

An institution that punishes visible errors more severely than invisible ones can gradually shift everyone's decision criteria without improving anyone's expertise.

Consider the implications for:

- Social workers deciding whether to intervene.
- Publishers deciding whether to accept a manuscript.
- Schools deciding whether a pupil requires additional support.
- Librarians deciding whether a book is suitable for inclusion.
- Parole boards assessing risk.
- Algorithms identifying potentially harmful online content.

In each case, the institution may celebrate a reduction in one kind of error while failing to notice an increase in another.

Sometimes what appears to be an improvement in professional standards is actually a redistribution of mistakes.

---

## 8. Why a perfect success rate can be almost meaningless

Let's finish the main discussion with a small intellectual trap.

A medical condition affects one person in every thousand.

I invent a diagnostic machine which is 99.9% accurate.

Would you be impressed?

You shouldn't be. Or at least, not yet.

My machine consists of a cardboard box containing a printed card that says:

> **You do not have the condition.**

For every thousand people tested, it will ordinarily be correct about 999.

It has excellent overall accuracy.

It has absolutely no ability to discriminate.

It misses every affected person.

This introduces a further complication: the frequency with which the thing we are looking for actually occurs, known as its **base rate**.

We'll explore the mathematics of that on another occasion. It deserves an article of its own, because understanding it properly changes how one interprets medical screening, criminal evidence, economic predictions and even apparently astonishing coincidences.

For today, simply notice that accuracy, sensitivity and good decision-making are not interchangeable concepts.

---

## 9. A tool to take away

The next time someone tells you that a person, system or institution has become better at identifying something, try mentally asking four questions.

1. **What are the hits?**
2. **What are the false alarms?**
3. **Has discriminatory ability improved, or has the decision threshold merely moved?**
4. **Who bears the consequences of each kind of mistake?**

The first two are empirical questions.

The third is an analytical question.

The fourth is an ethical and political question.

A surprising amount of sophisticated thinking consists of knowing that these are different questions.

---

## Sources and further reading

I've selected sources at different levels of difficulty, so you can pursue whichever part of the article interests you most.

### 1. The foundational research

Tanner, W. P., Jr., & Swets, J. A. (1954). **A decision-making theory of visual detection.** *Psychological Review, 61*(6), 401–409.

[Read the original paper via DOI](https://doi.org/10.1037/h0058700)

One of the foundational papers applying statistical decision theory to human perception. Historically important, although considerably more technical than today's article.

### 2. The best next reading for the mathematics

Stanislaw, H., & Todorov, N. (1999). **Calculation of signal detection theory measures.** *Behavior Research Methods, Instruments, & Computers, 31*, 137–149.

[Read the article via Springer](https://doi.org/10.3758/BF03207704)

An excellent account of the measures, their calculation and their limitations. It includes the formulas for sensitivity and decision criterion.

### 3. An accessible explanation with diagrams

Heeger, D. J. **Signal Detection Theory.** New York University.

[Read the teaching material](https://www.cns.nyu.edu/~david/handouts/sdt/sdt.html)

Particularly useful for visualising the overlapping distributions and understanding the consequences of moving a decision threshold.

### 4. The connection to your own discipline

Manning, C. D., Raghavan, P., & Schütze, H. (2008). **Evaluation of unranked retrieval sets.** In *Introduction to Information Retrieval*. Cambridge University Press.

[Read the relevant section free via Stanford University](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-unranked-retrieval-sets-1.html)

This provides the information-retrieval perspective on precision, recall and the limitations of accuracy. Note that precision is not the same measure as one minus the false-alarm rate — their denominators differ.

### 5. For a deeper investigation

Macmillan, N. A., & Creelman, C. D. (2005). **Detection Theory: A User's Guide** (2nd ed.). Lawrence Erlbaum Associates.

[Book details and digital edition](https://doi.org/10.4324/9781410611147)

A substantial treatment of the theory across experimental psychology and related disciplines.

*The library and teacher datasets in today's article are constructed teaching examples, not reported research findings. Their numerical relationships are calculated using the equal-variance Gaussian signal detection model. Real-world data do not always satisfy that model's assumptions.*

---

## Your learning record

| | |
|---|---|
| **Article** | 001 |
| **Core concept introduced** | Signal detection theory |
| **Supporting concepts** | Decision criterion, false-alarm rate, standard scores, discriminatory sensitivity |
| **Mathematical level** | Introductory probability distributions and Z-scores |
| **Existing knowledge used as a bridge** | Information retrieval, literary interpretation, educational assessment |
| **Understanding** | Awaiting your responses |
| **Possible subsequent territory** | Bayesian reasoning, base rates, decision theory, epistemology |

---

# Three questions for you

These aren't intended to test your memory of terminology. They are intended to establish whether you can transfer the underlying principle to a situation you haven't encountered in the article.

You may use the article and the conversion table. There is no advantage in doing this from memory.

### Question 1 — The underlying distinction

A publisher changes its manuscript assessment policy. Editors are instructed to send more manuscripts for a second reading, even when the evidence of literary merit is relatively weak.

As a result, they identify more genuinely promising manuscripts, but they also send more poor manuscripts for a second reading.

Assuming nothing else has changed, which of the following has occurred?

**A.** Sensitivity has increased.  
**B.** Sensitivity has decreased.  
**C.** The decision criterion has become more permissive.  
**D.** The decision criterion has become more conservative.

### Question 2 — The mathematics

Two trained listeners are asked to detect a faint musical tone embedded in background noise.

| | Listener A | Listener B |
|---|---:|---:|
| Hit rate | 84% | 97.7% |
| False-alarm rate | 16% | 50% |

Using these approximate conversions:

| Proportion | Z-score |
|---:|---:|
| 16% | −1 |
| 50% | 0 |
| 84% | +1 |
| 97.7% | +2 |

Calculate \(d'\) for each listener.

**Which listener has greater discriminatory sensitivity, or are they equally sensitive?**

### Question 3 — The consequences of error

A hospital introduces a screening procedure for a serious but treatable condition.

A missed case has an estimated cost of 100 units of harm. A false alarm, including the inconvenience and anxiety of further testing, has an estimated cost of 2 units of harm.

Two possible decision thresholds produce the following results in the same population:

| | Threshold A | Threshold B |
|---|---:|---:|
| Missed cases | 4 | 9 |
| False alarms | 180 | 30 |

Assume these are the only relevant harms and that they are additive.

**Which threshold produces the lower total harm, and by how many units?**
