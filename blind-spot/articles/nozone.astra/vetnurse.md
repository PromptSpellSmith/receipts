I love this idea. I want to make this a sort of **personal, evolving education that sits just beyond the boundaries of what you already know.** Not a collection of interesting facts, and not a textbook delivered in instalments.

You've already got a good foundation in applied biology, clinical observation, practical problem-solving and working under pressure. You're comfortable with anaesthetic monitoring and catheter placement, for instance, so there's little value in teaching you how to take a pulse or what a normal canine heart rate is.

What interests me is what you could understand *one or two layers beneath* those things.

And I don't want to restrict your education to veterinary medicine, either.

## How we'll approach this

I'll draw from subjects including:

- **Medicine and physiology** — understanding mechanisms rather than memorising normal values.
- **Physics and engineering** — understanding how things work, from anaesthetic machines to diesel engines.
- **Economics and finance** — developing an intuition for money, risk, incentives and decision-making.
- **Psychology and neuroscience** — understanding yourself, animals and other people.
- **Mathematics and statistics** — using numbers to see things that intuition misses.
- **Ecology and evolution** — understanding the systems that produced the animals you work with.
- **History, philosophy and literature** — exploring how people have understood and shaped the world.

I'll deliberately build bridges between these subjects. Something you learn about fluid dynamics might later help you understand an economic crisis. Something you learn about animal behaviour might change how you think about human relationships.

Each article will have:

- A central idea worth understanding.
- A realistic case, problem or thought experiment.
- Opportunities to make predictions before I explain something.
- Connections to knowledge you already possess.
- Credible, linked sources for further investigation.
- Exactly three specific comprehension questions.

I'll use your answers to calibrate the difficulty, keep track of concepts we've covered within our ongoing conversation, and distinguish between things you've encountered and things you've actually mastered.

**One practical limitation:** I can't independently send you an article each morning from this chat. But whenever you come back, even if you just say *“Today's article”*, we can pick up where we left off. Keeping this conversation together will help me maintain the learning history.

Let's begin somewhere familiar and see how quickly we can get somewhere unfamiliar.

---

# The Moving Edge · Day 1
## The dog with 100% oxygen saturation that's still suffocating

**Friday, 25 December 2026**

*Physiology · Physics · Critical thinking*  
**Reading time:** 8–10 minutes  
**Difficulty:** ★★★☆☆ — Starting calibration

> Today's central idea: A measurement can be perfectly accurate and still give you a dangerously incomplete picture of reality.

---

## 1. Three dogs on three tables

Imagine you're working in a particularly well-equipped emergency hospital.

You have three anaesthetised dogs of identical body weight. All three are receiving supplemental oxygen.

You glance at their monitors and blood results.

| Measurement | Dog A | Dog B | Dog C |
|---|---:|---:|---:|
| SpO₂ | 98% | 100% | 90% |
| Heart rate | 90 | 110 | 95 |
| MAP | 80 mmHg | 75 mmHg | 80 mmHg |
| Haemoglobin | 150 g/L | 50 g/L | 150 g/L |

Dog A is undergoing an uncomplicated elective procedure.

Dog B presented with severe anaemia following blood loss.

Dog C has a pulmonary complication affecting gas exchange.

**Before you read further, make a prediction.**

Which dog has the least oxygen available in its arterial blood?

Which dog's tissues are potentially in the greatest danger from inadequate oxygen delivery?

And which monitor reading would most immediately attract your attention?

Those aren't necessarily the same dog.

The reason lies in a distinction between four different things that are remarkably easy to conflate:

- Oxygen saturation.
- Oxygen partial pressure.
- Oxygen content.
- Oxygen delivery.

You probably already understand the first two reasonably well.

Today, we're going to build the other two on top of them.

---

## 2. What your pulse oximeter actually knows

A pulse oximeter uses the different light absorption properties of oxygenated and deoxygenated haemoglobin to estimate arterial oxygen saturation.

But consider what that percentage represents.

It is essentially an estimate of the proportion of available haemoglobin oxygen-binding sites occupied by oxygen, under ordinary measurement conditions.

It is **not** a measurement of how much haemoglobin exists.

Imagine two buses.

```text
BUS A — 40 seats

● ● ● ● ● ● ● ● ● ●
● ● ● ● ● ● ● ● ● ●
● ● ● ● ● ● ● ● ● ●
● ● ● ● ● ● ● ● ● ●

Occupancy: 100%
Passengers: 40


BUS B — 10 seats

● ● ● ● ● ● ● ● ● ●

Occupancy: 100%
Passengers: 10
```

Both buses are full.

One is transporting four times as many people.

Haemoglobin is your seating capacity. Oxygen molecules are your passengers. Saturation is your occupancy rate.

A severely anaemic animal can have virtually every available haemoglobin binding site occupied and still be transporting catastrophically little oxygen.

The pulse oximeter isn't necessarily malfunctioning.

**It's answering a different question from the one you ultimately care about.**

That's a distinction we'll return to throughout this series, including outside medicine.

---

## 3. How much oxygen is actually in blood?

There are two principal ways oxygen travels in arterial blood:

1. Bound to haemoglobin within red blood cells.
2. Physically dissolved in the liquid component of blood.

We can calculate their combined contribution using the arterial oxygen content equation.

### The equation worth learning today

\[
\boxed{CaO_2=(1.34\times Hb\times SaO_2)+(0.003\times PaO_2)}
\]

Don't try to memorise it yet. Let's dismantle it.

| Symbol | Meaning |
|---|---|
| CaO₂ | Arterial oxygen content, in mL O₂ per dL of blood |
| Hb | Haemoglobin concentration, in g/dL |
| SaO₂ | Arterial haemoglobin oxygen saturation, expressed as a decimal |
| PaO₂ | Arterial oxygen partial pressure, in mmHg |
| 1.34 | Approximate mL of oxygen carried by each gram of fully saturated functional haemoglobin |
| 0.003 | Approximate oxygen solubility coefficient in blood at body temperature |

These are conventional approximate physiological coefficients; slightly different values appear in different references.

If your clinic's analyser reports haemoglobin in g/L, divide by ten to obtain g/dL.

The equation is really just saying:

\[
\text{Total oxygen} =
\text{Haemoglobin-bound oxygen}+
\text{Dissolved oxygen}
\]

Nothing particularly mysterious.

Let's apply it.

### Dog A — Normal haemoglobin

Suppose:

- Hb = 15 g/dL
- SaO₂ = 98%
- PaO₂ = 100 mmHg

**Oxygen carried by haemoglobin:**

\[
1.34\times15\times0.98=19.698
\]

**Oxygen dissolved in plasma:**

\[
0.003\times100=0.3
\]

**Total arterial oxygen content:**

\[
CaO_2\approx20.0\text{ mL/dL}
\]

Now notice something extraordinary.

Of the approximately 20 mL of oxygen contained in every 100 mL of arterial blood, just 0.3 mL is dissolved.

**About 98.5% is being carried by haemoglobin in this example.**

That's how dependent mammals are on this particular protein.

---

## 4. Now give Dog B all the oxygen you can

Dog B is severely anaemic but has well-functioning lungs and is receiving a high inspired oxygen concentration.

Suppose its arterial blood gas reveals:

- Hb = 5 g/dL
- SaO₂ = 100%
- PaO₂ = 500 mmHg

That's an impressively high arterial oxygen partial pressure.

Let's calculate its oxygen content.

**Haemoglobin-bound oxygen:**

\[
1.34\times5\times1=6.7
\]

**Dissolved oxygen:**

\[
0.003\times500=1.5
\]

**Total:**

\[
CaO_2=8.2\text{ mL/dL}
\]

Now compare the two.

| | Dog A | Dog B |
|---|---:|---:|
| Saturation | 98% | 100% |
| PaO₂ | 100 mmHg | 500 mmHg |
| Oxygen content | 20.0 mL/dL | 8.2 mL/dL |
| Relative oxygen content | 100% | 41% |

Dog B has five times the arterial oxygen partial pressure of Dog A.

It has a better saturation reading.

**Yet its arterial blood contains approximately 59% less oxygen.**

And what about Dog C?

If its SaO₂ is 90%, its Hb is 15 g/dL and its PaO₂ is 60 mmHg:

\[
CaO_2=(1.34\times15\times0.90)+(0.003\times60)
\]

\[
CaO_2\approx18.3\text{ mL/dL}
\]

Here's the comparison visually.

```text
Arterial oxygen content (mL/dL)

Dog A  ████████████████████  20.0

Dog B  ████████               8.2

Dog C  ██████████████████    18.3
```

The dog with the most reassuring saturation has by far the lowest arterial oxygen content.

This doesn't mean Dog C's hypoxaemia is unimportant. It warrants prompt investigation, particularly under anaesthesia. Nor does it mean supplemental oxygen is useless in severe anaemia — it can provide a meaningful additional contribution.

It means that increasing oxygen concentration cannot normally compensate fully for losing most of your oxygen-carrying capacity.

You cannot solve every transport problem by filling the remaining buses more thoroughly.

---

## 5. There's another problem we haven't considered

Let's go back to our buses.

Suppose you have two transport companies.

Company A operates 40-seat buses.

Company B operates 20-seat buses.

Both companies fill every seat.

Which company transports more passengers per hour?

You don't have enough information.

You need to know how frequently the buses run.

Blood is exactly the same.

Knowing how much oxygen is contained in a given volume of blood doesn't tell you how much oxygen reaches the tissues each minute.

For that, you need **cardiac output**.

### The second equation

\[
\boxed{DO_2=CO\times CaO_2\times10}
\]

Where:

- **DO₂** = systemic oxygen delivery in mL/min.
- **CO** = cardiac output in L/min.
- **CaO₂** = arterial oxygen content in mL/dL.
- **10** = conversion factor because there are ten decilitres in a litre.

Let's introduce some hypothetical cardiac outputs for our dogs.

| | Dog A | Dog B | Dog C |
|---|---:|---:|---:|
| Oxygen content | 20.0 | 8.2 | 18.3 |
| Cardiac output | 3 L/min | 4 L/min | 3 L/min |
| Oxygen delivery | 600 mL/min | 328 mL/min | 549 mL/min |

Dog B is partially compensating for its anaemia by increasing cardiac output.

But despite moving more blood per minute, it is still delivering substantially less oxygen.

To match Dog A's oxygen delivery, Dog B would need a cardiac output of approximately:

\[
CO=\frac{600}{8.2\times10}
\]

\[
CO\approx7.32\text{ L/min}
\]

More than twice Dog A's cardiac output.

This helps explain why severe anaemia can impose such an enormous burden on the cardiovascular system.

It also helps explain why compromising cardiovascular compensation through anaesthesia can be particularly consequential in these patients.

---

## 6. Why a reasonable blood pressure doesn't settle the question

This is where I want to stretch your understanding of anaesthetic monitoring a little further.

Imagine you see:

- SpO₂: 100%
- MAP: 75 mmHg
- Heart rate: 100 bpm
- ETCO₂: 38 mmHg

At first glance, everything looks fairly reassuring.

But does that necessarily mean cardiac output is adequate?

No.

Consider this simplified cardiovascular relationship:

\[
MAP-CVP\approx CO\times SVR
\]

Where:

- MAP is mean arterial pressure.
- CVP is central venous pressure.
- CO is cardiac output.
- SVR is systemic vascular resistance.

The underlying principle is closely related to **Ohm's law** from electrical physics.

\[
\text{Voltage}=\text{Current}\times\text{Resistance}
\]

Compare the two systems:

| Electrical circuit | Circulatory system |
|---|---|
| Voltage difference | Pressure difference |
| Electrical current | Blood flow |
| Electrical resistance | Vascular resistance |
| Battery | Heart, approximately |
| Conducting wires | Blood vessels |

Now imagine two simplified circulatory states, using consistent resistance units.

| | Patient 1 | Patient 2 |
|---|---:|---:|
| Cardiac output | 4 | 2 |
| Vascular resistance | 20 | 40 |
| Pressure difference | 80 | 80 |

The pressure is identical.

The flow has halved.

If arterial oxygen content is unchanged, the second patient's systemic oxygen delivery has also halved.

**Pressure is not flow.**

An animal can maintain pressure through increased vascular resistance despite a reduction in cardiac output.

This is one reason why an intervention that improves a blood pressure reading does not automatically improve oxygen delivery or tissue perfusion. The effect depends on what it does to cardiac output, vascular resistance, regional blood flow and the underlying cause.

That's not an argument against treating hypotension. It's an argument for understanding *what is producing it*.

The distinction is clinically important.

---

## 7. A connection to your running

When you were preparing for your 10 km race, you were training several components of this same oxygen transport system.

Endurance performance is related to the body's ability to deliver and utilise oxygen.

One of the central equations in exercise physiology is the **Fick principle**:

\[
\boxed{VO_2=CO\times(CaO_2-CvO_2)\times10}
\]

Here, CvO₂ represents mixed venous oxygen content.

In ordinary language:

> The amount of oxygen your body consumes is the amount delivered to your tissues minus the amount that comes back unused.

Imagine a delivery truck leaving a warehouse with 100 parcels and returning with 25.

You know it delivered 75.

Your cardiovascular system is performing a comparable calculation continuously.

Endurance training can improve performance through adaptations including:

- Increased stroke volume.
- Greater maximal cardiac output.
- Increased mitochondrial capacity.
- Increased capillary density in trained muscles.
- Improved ability to extract and utilise oxygen.

This also explains why an iron-deficient runner can struggle despite having perfectly healthy lungs and an SpO₂ of 99%.

If iron deficiency progresses to anaemia, oxygen-carrying capacity falls.

The runner can be breathing all the oxygen they need and still be unable to transport enough of it to working muscles.

It's fundamentally the same transport problem as Dog B's.

Different circumstances. Different severity. Same underlying physiology.

---

## 8. The body's emergency reserve

There's one last layer to understand.

Tissues don't normally consume every molecule of oxygen delivered to them.

At rest, a typical healthy human extracts roughly 25% of systemically delivered oxygen. Extraction varies considerably between organs, species and physiological states.

The relationship is expressed as the oxygen extraction ratio:

\[
OER=\frac{VO_2}{DO_2}
\]

Consider a hypothetical patient whose tissues require 150 mL of oxygen per minute.

| Oxygen delivery | Oxygen consumed | Extraction required |
|---:|---:|---:|
| 600 mL/min | 150 mL/min | 25% |
| 500 mL/min | 150 mL/min | 30% |
| 400 mL/min | 150 mL/min | 37.5% |
| 300 mL/min | 150 mL/min | 50% |
| 200 mL/min | 150 mL/min | 75% |

Initially, as oxygen delivery declines, tissues can compensate by extracting more oxygen from each unit of blood.

But that compensation has limits. There is no universal maximum extraction percentage applicable to every patient.

Eventually, oxygen delivery becomes so low that extraction can no longer compensate. Oxygen consumption becomes dependent on supply.

This is known as reaching **critical oxygen delivery**, or \(DO_{2crit}\).

```text
Oxygen
consumption
    ↑
    │                  ─────────────────
    │                /
    │              /
    │            /
    │          /
    │        /
    │      /
    └──────────────────────────────────→
                   ↑       Oxygen delivery
             Critical DO₂
```

To the right of the critical point, oxygen delivery can decrease without necessarily reducing oxygen consumption.

To the left, further reductions in delivery compromise the body's ability to sustain oxygen-dependent metabolism.

Cellular energy production is threatened. Anaerobic metabolism may increase, and lactate can accumulate, although elevated lactate also has causes unrelated to inadequate oxygen delivery.

### Why this matters

A patient can be deteriorating physiologically while maintaining apparently adequate oxygen consumption through compensation.

Then that compensatory reserve runs out.

What appears to be a sudden collapse may actually be the final visible stage of a process that has been developing for some time.

This is a fundamental biological principle:

**Compensation can conceal deterioration.**

It applies to renal disease, cardiac disease, haemorrhage, endocrine disorders and even ecosystems.

A system can appear stable right up until it crosses the limits of its adaptive capacity.

---

## 9. The deeper lesson: don't mistake the indicator for the objective

There is a concept in economics and social science called **Goodhart's law**.

A popular formulation is:

> When a measure becomes a target, it ceases to be a good measure.

Suppose a veterinary hospital judges the quality of its anaesthetic management solely by the percentage of time patients spend with an SpO₂ above 95%.

Staff could achieve extraordinarily good results on that particular metric while overlooking significant problems with:

- Anaemia.
- Hypoventilation masked by supplemental oxygen.
- Low cardiac output.
- Inadequate tissue perfusion.
- Impaired cellular oxygen utilisation.

The metric is useful. The problem is treating it as the entire objective.

You can see similar failures in other fields.

| Field | Easily measured indicator | More important underlying objective |
|---|---|---|
| Veterinary medicine | Oxygen saturation | Adequate tissue oxygenation |
| Education | Examination marks | Durable understanding |
| Personal finance | Account balance | Financial security |
| Fitness | Body weight | Health and physical capacity |
| Business | Revenue | Sustainable profitability |
| Animal welfare | Absence of visible injury | Overall physical and psychological wellbeing |

A useful intellectual habit is to ask:

**What exactly does this number measure, and what am I assuming it represents?**

That's a question I hope you start asking more often, not just at work.

---

## 10. What I want you to take into your next shift

The next time you're monitoring an anaesthetic, mentally separate these five stages.

```text
           VENTILATION
       Is air moving adequately?
                  ↓
           OXYGENATION
     Is oxygen entering the blood?
                  ↓
        OXYGEN-CARRYING CAPACITY
    Is there enough haemoglobin?
                  ↓
            OXYGEN DELIVERY
    Is enough blood reaching tissues?
                  ↓
           OXYGEN UTILISATION
       Can cells use the oxygen?
```

Each stage can fail independently.

Each requires different information to assess.

And no single routine anaesthetic monitor can tell you that all five are functioning adequately.

You don't need to start calculating arterial oxygen content for every patient. What matters is developing the mental model so that you understand what each piece of clinical information can and cannot establish.

As a veterinary nurse, that model can help you recognise concerning combinations of findings, anticipate deterioration and communicate increasingly precise observations to the treating vet.

---

## Further reading and sources

These are real sources you can use to check the underlying physiology and explore it further. I'm drawing on established published material rather than a live literature search.

### 1. Oxygen transport and tissue oxygenation
**Leach, R. M. & Treacher, D. F. (2002).** *The pulmonary physician in critical care 2: Oxygen delivery and consumption in the critically ill.* Thorax, 57, 170–177.

[Read the article — BMJ Thorax](https://thorax.bmj.com/content/57/2/170)

The most directly relevant reading for today's lesson. Covers oxygen content, delivery, extraction and critical oxygen delivery.

### 2. How pulse oximeters work and their limitations
**Jubran, A. (2015).** *Pulse oximetry.* Critical Care, 19, 272.

[Read the open-access article](https://doi.org/10.1186/s13054-015-0984-8)

A particularly useful review if you want to understand the physics behind a device you use regularly, including measurement limitations and sources of error.

### 3. Veterinary anaesthetic monitoring
**Grubb, T. et al. (2020).** *2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats.* Journal of the American Animal Hospital Association, 56(2), 59–82.

[Read the clinical guidelines](https://doi.org/10.5326/JAAHA-MS-7055)

Connects these principles to actual small-animal anaesthetic management and monitoring.

### 4. Oxygen utilisation and endurance exercise
**Bassett, D. R. & Howley, E. T. (2000).** *Limiting factors for maximum oxygen uptake and determinants of endurance performance.* Medicine & Science in Sports & Exercise, 32(1), 70–84.

[Read the abstract on PubMed](https://pubmed.ncbi.nlm.nih.gov/10647532/)

A classic review explaining the relationship between oxygen transport, oxygen utilisation and endurance performance.

### 5. The wider physiology of oxygen transport
**Pittman, R. N. (2011).** *Regulation of Tissue Oxygenation.* Morgan & Claypool Life Sciences.

[Read the textbook through the US National Library of Medicine](https://www.ncbi.nlm.nih.gov/books/NBK54103/)

A more advanced resource for understanding oxygen transport at the level of blood vessels, tissues and individual cells.

---

## Your learning record

| | |
|---|---|
| **Article** | 001 |
| **Primary discipline** | Cardiovascular and respiratory physiology |
| **Secondary disciplines** | Physics, exercise science, economics |
| **Core distinction** | Saturation ≠ content ≠ delivery ≠ utilisation |
| **New mathematical tools** | Arterial oxygen content, oxygen delivery, Fick principle |
| **Transferable mental model** | Distinguishing an indicator from the underlying objective |
| **Mastery status** | Awaiting your answers |

I'll use your answers to decide whether we should move towards more demanding quantitative reasoning, spend more time on mechanisms, or increase the complexity of the connections between subjects.

You don't have to write an essay in response. Short answers are fine, although showing your working will help me understand how you're thinking.

---

# Today's three questions

Try answering without scrolling back through the article first. You're welcome to use a calculator.

### Question 1 — Conceptual understanding

Two dogs both have an arterial oxygen saturation of 100% and a PaO₂ of 100 mmHg.

- Dog X has a haemoglobin concentration of 160 g/L.
- Dog Y has a haemoglobin concentration of 80 g/L.

Approximately what percentage of Dog X's arterial oxygen content does Dog Y have?

**A.** 25%  
**B.** 50%  
**C.** 75%  
**D.** 100%

### Question 2 — Applying the principle

An anaesthetised dog has an arterial oxygen content of 18 mL/dL and a cardiac output of 3 L/min.

Following a cardiovascular disturbance, cardiac output falls to 2 L/min. Arterial oxygen content remains unchanged, and its SpO₂ remains at 100%.

**What was its original oxygen delivery in mL/min, what is its new oxygen delivery, and by what percentage has delivery fallen?**

### Question 3 — Transferring knowledge between fields

An animal's cardiac output falls by 50%. Its systemic vascular resistance simultaneously doubles. Assume central venous pressure and arterial oxygen content remain unchanged.

Which combination of changes would you expect, according to the simplified relationships we covered today?

| | Mean arterial pressure | Systemic oxygen delivery |
|---|---|---|
| **A** | Unchanged | Unchanged |
| **B** | Halved | Halved |
| **C** | Unchanged | Halved |
| **D** | Doubled | Unchanged |
