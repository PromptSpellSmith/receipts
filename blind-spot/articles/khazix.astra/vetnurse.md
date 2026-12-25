I love this idea. Let's make it an ongoing, personalised education rather than a collection of interesting facts.

I'm going to call it **The Moving Edge**.

The idea behind Vygotsky's *zone of proximal development* is that there is a space between what you can already do independently and what you can't yet do, even with assistance. In that space are things you can learn with the right scaffolding. As you become competent, the scaffolding comes away, and the edge moves.

That's where I want these articles to live.

### How I'll approach your education

Based on what I know about you, I've got a useful starting point. You're a qualified veterinary nurse with practical clinical experience, not a student who needs the fundamentals explained again. You're comfortable with anaesthetic monitoring and catheter placement in small animals, and working in mixed practice gives you exposure to a considerably broader range of biology than many people get.

But I don't want to limit your education to veterinary medicine.

We'll use what you already understand as a bridge into other fields.

| Starting with something familiar | Moving towards something less familiar |
|---|---|
| Anaesthetic monitoring | Respiratory physics, haemodynamics and mathematical modelling |
| Animal behaviour | Neuroscience, evolutionary biology and psychology |
| Running | Cellular metabolism, biomechanics and adaptation |
| Saving for a ute | Financial mathematics, economics and decision theory |
| Difficult client conversations | Behavioural science, ethics and negotiation |
| Mixed veterinary practice | Ecology, epidemiology and agricultural economics |
| James Herriot's writing | Narrative structure, social history and the philosophy of medicine |

We'll also venture into subjects that have no obvious connection to your existing interests.

Each article will:

- **Build from established knowledge** rather than reteach things you've mastered.
- Introduce a genuinely challenging central idea.
- Use cases, thought experiments and connections between disciplines.
- Give you opportunities to reason something out before I explain it.
- Include credible, checkable sources.
- Finish with three objectively assessable questions.
- Inform the difficulty and direction of subsequent articles based on your answers.

I'll maintain a learning record as we go, distinguishing between material you've encountered, understood and demonstrated mastery of. I'll avoid repeating previous lessons, although I may ask you to apply an old principle in an unfamiliar situation.

One practical limitation: I can't independently initiate a conversation or send a scheduled article from this chat. But if you return to this conversation each day and say **“Today's edge”**, we can continue the series with its history intact.

Let's begin.

---

# The Moving Edge — Day 1
### Friday, 25 December 2026

# The dog whose CO₂ was falling for entirely the wrong reason

*Veterinary anaesthesia, cardiovascular physiology, mathematical reasoning and the science of measurement.*

**Reading time:** 9–12 minutes  
**Difficulty:** 6/10 — initial calibration  
**Prerequisite knowledge:** Routine small-animal anaesthetic monitoring  
**New intellectual territory:** Understanding what a measurement actually represents, and when it stops representing what you think it does.

---

## 1. A patient on your table

You're monitoring a 28 kg, seven-year-old Labrador undergoing an exploratory laparotomy.

The dog is intubated, mechanically ventilated and maintained on isoflurane. The procedure has been underway for approximately 35 minutes.

Everything has been reasonably uneventful.

| Parameter | Reading |
|---|---:|
| Heart rate | 92 bpm |
| SpO₂ | 99% |
| ETCO₂ | 39 mmHg |
| Mean arterial pressure | 76 mmHg |
| Respiratory rate | 12 breaths/min |
| Temperature | 37.4°C |

Over the next two minutes, you notice a change.

| Parameter | Reading |
|---|---:|
| Heart rate | 132 bpm |
| SpO₂ | 99% |
| ETCO₂ | 24 mmHg |
| Mean arterial pressure | 47 mmHg |
| Respiratory rate | 12 breaths/min |
| Temperature | 37.4°C |

The ventilator settings haven't changed. Delivered tidal volumes appear unchanged. The capnogram still has a recognisable, consistent waveform, but its height has decreased.

The surgeon is working around the spleen.

In a real clinical setting, this combination warrants immediate communication with the veterinarian and assessment of the patient, circulation, surgical field, airway and equipment. But for our purposes, let's freeze time.

**Before reading further, think about these questions.**

- Is the dog necessarily hypocapnic?
- Would reducing the ventilation rate be an appropriate response to that ETCO₂ reading alone?
- Could the dog's arterial CO₂ actually be increasing while its end-tidal CO₂ is decreasing?

That last possibility is the subject of today's article.

---

## 2. The hidden assumption behind capnography

You already know that capnography measures carbon dioxide in exhaled gas.

You probably also use ETCO₂ as a practical indication of whether a patient is ventilating adequately.

That's a useful clinical approximation.

But buried inside it is an assumption: **the lungs are receiving enough blood to deliver carbon dioxide to the alveoli being ventilated.**

Consider the journey of a single molecule of carbon dioxide.

```text
Cellular metabolism
        ↓
Carbon dioxide production
        ↓
Transport in venous blood
        ↓
Right side of the heart
        ↓
Pulmonary circulation
        ↓
Diffusion into alveoli
        ↓
Exhalation
        ↓
Capnograph
```

The capnograph sits at the very end of that chain.

It doesn't directly measure cellular CO₂ production, arterial CO₂ concentration or cardiac output.

It measures the result of several interacting processes.

Broadly, three things determine how much CO₂ reaches your monitor:

1. **Metabolism:** How much CO₂ is being produced.
2. **Perfusion:** How much CO₂ is being delivered to the lungs.
3. **Ventilation:** How effectively CO₂ is being removed from the lungs.

This means a change in ETCO₂ can be caused by a change in any of those three processes, as well as by problems with the airway, breathing system or measurement equipment.

A capnograph is therefore not exclusively a respiratory monitor.

**Under the right conditions, it is also a cardiovascular monitor.**

---

## 3. Imagine the lungs are a collection of tiny factories

Let's simplify pulmonary physiology.

Imagine a lung containing ten identical alveoli. Each receives the same amount of fresh gas and the same amount of blood.

Each alveolus is performing useful gas exchange.

```text
              Air       Blood

Alveolus 1     ↓          →
Alveolus 2     ↓          →
Alveolus 3     ↓          →
Alveolus 4     ↓          →
Alveolus 5     ↓          →
Alveolus 6     ↓          →
Alveolus 7     ↓          →
Alveolus 8     ↓          →
Alveolus 9     ↓          →
Alveolus 10    ↓          →
```

Now imagine that blood flow to several of these alveoli is severely reduced, but ventilation continues.

```text
              Air       Blood

Alveolus 1     ↓          →
Alveolus 2     ↓          →
Alveolus 3     ↓          →
Alveolus 4     ↓          →
Alveolus 5     ↓          →
Alveolus 6     ↓          →
Alveolus 7     ↓          ✕
Alveolus 8     ↓          ✕
Alveolus 9     ↓          ✕
Alveolus 10    ↓          ✕
```

The last four alveoli are still receiving air.

They are still participating in the physical movement of gas.

But without blood arriving, they receive virtually no new CO₂ from the body.

The gas leaving them consequently contains very little CO₂.

This is an example of **alveolar dead space**.

The alveoli aren't necessarily damaged. They may be perfectly capable of exchanging gases. They simply aren't receiving the blood necessary to do their job.

When gas from these regions mixes with gas from properly perfused regions, expired CO₂ can fall substantially.

The exact effect on ETCO₂ depends on how the different lung regions empty and how ventilation and perfusion are distributed. Our ten-alveolus model is deliberately simplified, but it illustrates the central mechanism.

### The important distinction

There are several forms of dead space:

| Type | Meaning |
|---|---|
| Anatomical dead space | Conducting airways where gas exchange does not occur |
| Alveolar dead space | Ventilated alveoli receiving insufficient perfusion for effective gas exchange |
| Physiological dead space | Anatomical and alveolar dead space combined |
| Apparatus dead space | External equipment volume in which previously exhaled gas may be rebreathed |

The one we're particularly interested in today is alveolar dead space.

Unlike the physical volume of an endotracheal tube connector, it can change significantly during an anaesthetic without anyone touching the airway.

---

## 4. The mathematics of wasted breathing

Here's where we'll move slightly beyond routine monitoring.

You may already be familiar with minute ventilation:

\[
\dot V_E = V_T \times f
\]

Where:

- \(\dot V_E\) = minute ventilation
- \(V_T\) = tidal volume
- \(f\) = respiratory frequency

But moving gas in and out of the respiratory system is not equivalent to achieving useful ventilation.

Effective alveolar ventilation can be represented as:

\[
\dot V_A = (V_T-V_D)\times f
\]

Where \(V_D\) is physiological dead-space volume per breath.

Let's give our Labrador some illustrative numbers.

### Before the cardiovascular disturbance

- Tidal volume: 280 mL
- Respiratory rate: 12 breaths/min
- Physiological dead space: 80 mL per breath

Minute ventilation:

\[
280\times12=3,360\text{ mL/min}
\]

Effective alveolar ventilation:

\[
(280-80)\times12=2,400\text{ mL/min}
\]

### After the cardiovascular disturbance

Suppose physiological dead space increases to 160 mL per breath because pulmonary perfusion has deteriorated.

The ventilator is still delivering exactly the same tidal volume and respiratory rate.

Minute ventilation:

\[
280\times12=3,360\text{ mL/min}
\]

Effective alveolar ventilation:

\[
(280-160)\times12=1,440\text{ mL/min}
\]

| Measurement | Before | After |
|---|---:|---:|
| Minute ventilation | 3,360 mL/min | 3,360 mL/min |
| Effective alveolar ventilation | 2,400 mL/min | 1,440 mL/min |
| Wasted fraction of each breath | 28.6% | 57.1% |

**The ventilator is doing exactly the same amount of work, but effective ventilation has fallen by 40%.**

Nothing about the respiratory rate alone would tell you that.

Neither would the delivered tidal volume alone.

This is one of the most useful distinctions in physiology: the difference between the quantity of an activity and the quantity of useful work it achieves.

---

## 5. Two CO₂ measurements that can move in opposite directions

There are two measurements we need to distinguish.

**PaCO₂** is the partial pressure of carbon dioxide in arterial blood, measured through arterial blood gas analysis.

**ETCO₂** is the partial pressure of carbon dioxide measured towards the end of expiration.

In a patient with reasonably normal pulmonary function and perfusion, ETCO₂ is commonly a few mmHg lower than PaCO₂.

For example:

| Measurement | Value |
|---|---:|
| PaCO₂ | 42 mmHg |
| ETCO₂ | 39 mmHg |
| Difference | 3 mmHg |

This difference is called the **arterial-to-end-tidal CO₂ gradient**.

\[
P(a-ET)CO_2=PaCO_2-ETCO_2
\]

Now consider a patient with substantial ventilation-perfusion abnormalities.

| Measurement | Value |
|---|---:|
| PaCO₂ | 51 mmHg |
| ETCO₂ | 24 mmHg |
| Difference | 27 mmHg |

These are illustrative values, but this type of divergence is physiologically possible.

The patient has arterial hypercapnia while the capnograph appears to suggest hypocapnia.

Why?

Because the capnograph is sampling gas from ventilated lung regions, including regions that are receiving insufficient blood flow. Meanwhile, CO₂ elimination from the body may be inadequate.

The blood and the exhaled gas are no longer telling the same story.

The usual approximation has broken down.

A larger gradient can indicate increased alveolar dead space or other ventilation-perfusion abnormalities, although it is not a precise standalone measurement of either. It can also be influenced by factors such as tidal volume, sampling, lung disease and the pattern of alveolar emptying.

### A small but important piece of reasoning

If someone saw the ETCO₂ of 24 mmHg and immediately reduced the ventilation rate because they assumed the dog was being hyperventilated, what might happen?

They could reduce effective CO₂ elimination even further.

They would be attempting to correct the displayed number without first establishing whether that number still represented the physiological variable they were trying to control.

---

## 6. Return to the Labrador

Let's unfreeze our original case.

We have:

- Falling ETCO₂.
- Falling arterial pressure.
- Increasing heart rate.
- Unchanged ventilator settings.
- Apparently unchanged delivered tidal volumes.
- A consistent capnogram shape.
- Abdominal surgery involving the spleen.

Suppose the surgeon identifies significant haemorrhage.

A plausible sequence of events would be:

```text
Haemorrhage
     ↓
Reduced circulating blood volume
     ↓
Reduced venous return
     ↓
Reduced ventricular filling
     ↓
Reduced stroke volume
     ↓
Reduced cardiac output
     ↓
Reduced pulmonary blood flow
     ↓
Less CO₂ delivered to ventilated alveoli
     ↓
Falling ETCO₂
```

The tachycardia may be a compensatory response, although anaesthetic drugs and other factors can alter that response.

Notice that the respiratory system does not have to be the original source of the problem.

The lungs may be functioning reasonably well as organs. The ventilator may be functioning perfectly.

The problem is that the cardiovascular system is no longer delivering enough blood to them.

Haemorrhage isn't the only possible explanation. Other causes of a sudden ETCO₂ decline include severe reductions in cardiac output from other causes, pulmonary thromboembolism, circuit leaks, disconnection, airway problems, sampling faults and changes in ventilation or metabolism.

The pattern directs your investigation; it doesn't establish a diagnosis by itself.

---

## 7. Why is the SpO₂ still 99%?

This is another opportunity to stretch your understanding.

It's tempting to feel reassured by an oxygen saturation of 99%.

But oxygen saturation and oxygen delivery are different things.

Imagine two delivery companies.

- Company A has 100 trucks, each 99% full.
- Company B has 20 trucks, each 99% full.

Both companies can truthfully report that their trucks are 99% full.

They are not delivering the same amount of cargo.

In physiology, systemic oxygen delivery depends on cardiac output and arterial oxygen content.

\[
DO_2=CO\times CaO_2\times10
\]

Where:

- \(DO_2\) = oxygen delivery in mL/min
- \(CO\) = cardiac output in L/min
- \(CaO_2\) = arterial oxygen content in mL/dL
- 10 converts litres to decilitres

Arterial oxygen content itself depends heavily on haemoglobin concentration and haemoglobin saturation.

Imagine our Labrador initially has:

- Cardiac output: 3 L/min
- Arterial oxygen content: 20 mL/dL

Oxygen delivery is:

\[
3\times20\times10=600\text{ mL/min}
\]

Now cardiac output falls to 1.5 L/min, while arterial oxygen content initially remains unchanged.

\[
1.5\times20\times10=300\text{ mL/min}
\]

Oxygen delivery has halved.

SpO₂ could still be 99%, particularly in a patient receiving supplemental oxygen, provided the pulse oximeter is obtaining a reliable signal.

And if haemoglobin concentration subsequently falls, oxygen content may decrease as well.

This is why a patient can have an excellent oxygen saturation and still suffer inadequate tissue oxygen delivery.

It is also why a normal SpO₂ cannot rule out circulatory shock.

**Saturation describes how full the available oxygen carriers are. It does not tell you how many carriers exist or how quickly they are moving.**

---

## 8. A connection to emergency medicine: why capnography is useful during CPR

Now let's transfer what you've just learned into another situation.

Imagine an intubated dog undergoing cardiopulmonary resuscitation.

Ventilation is being maintained at a consistent rate.

During chest compressions, the ETCO₂ is 9 mmHg.

The person performing compressions changes. The new compressor achieves better compression depth and recoil.

ETCO₂ increases to 17 mmHg.

Why might that happen?

Because effective chest compressions generate blood flow.

More blood moves through the pulmonary circulation. More metabolically produced CO₂ reaches the lungs. More CO₂ becomes available for exhalation.

The capnograph is providing indirect information about the circulation generated by chest compressions.

Now suppose ETCO₂ abruptly and persistently increases from 17 to 38 mmHg without a change in ventilation.

One important possibility is that spontaneous circulation has returned.

That doesn't prove return of spontaneous circulation on its own, nor should a number be used in isolation to determine resuscitation decisions. But the physiological reasoning explains why capnography is included in veterinary CPR monitoring recommendations.

You don't have to memorise these as two unrelated facts:

- ETCO₂ can fall during severe haemorrhage.
- ETCO₂ can increase when circulation improves during CPR.

They are applications of the same underlying principle.

**Blood flow transports CO₂ to the lungs.**

Once you understand the mechanism, you can predict what might happen in situations you've never encountered before.

That's a much more powerful form of knowledge than remembering a list of monitor abnormalities.

---

## 9. Beyond veterinary medicine: the inverse problem

Here's the interdisciplinary part of today's article.

What we've been exploring is an example of something mathematicians, physicists and engineers call an **inverse problem**.

A forward problem starts with a cause and predicts an observation.

For example:

> If pulmonary blood flow falls substantially while ventilation remains unchanged, what might happen to ETCO₂?

An inverse problem starts with an observation and tries to reconstruct its cause.

> ETCO₂ has fallen substantially. What happened inside the patient?

The second question is much harder.

That's because multiple different causes can produce the same observation.

| Observation | Possible underlying cause |
|---|---|
| Falling ETCO₂ | Increased ventilation |
| Falling ETCO₂ | Reduced cardiac output |
| Falling ETCO₂ | Increased alveolar dead space |
| Falling ETCO₂ | Reduced metabolic CO₂ production |
| Falling ETCO₂ | Breathing-system leak |
| Falling ETCO₂ | Sampling-line problem |

A single observation does not uniquely identify its cause.

This same difficulty exists in:

- **Astronomy:** Inferring the composition of a distant star from its light.
- **Geology:** Inferring the internal structure of Earth from seismic waves.
- **Economics:** Inferring why consumer spending has declined.
- **Psychology:** Inferring someone's emotional state from their behaviour.
- **Medical imaging:** Reconstructing internal anatomy from measurements taken outside the body.

In all of these fields, the investigator must combine observations with an understanding of the mechanisms that generate them.

That's exactly what an experienced veterinary nurse does when interpreting a collection of monitor readings.

You aren't simply observing numbers.

You're reconstructing an invisible physiological state from incomplete evidence.

That is a sophisticated intellectual task.

---

## 10. The thinking tool I want you to keep

Whenever you encounter an abnormal measurement, in veterinary medicine or elsewhere, ask yourself four questions.

1. **What does this instrument actually measure?**
2. **What am I using that measurement to infer?**
3. **What assumptions must be true for that inference to work?**
4. **What could have changed that would invalidate those assumptions?**

Apply it to today's case:

| Question | Answer |
|---|---|
| What is actually measured? | CO₂ in gas towards the end of expiration. |
| What am I inferring? | The adequacy of ventilation and, indirectly, arterial CO₂. |
| What assumptions am I making? | That pulmonary perfusion and ventilation-perfusion matching are adequate, and the measurement is reliable. |
| What could invalidate them? | Haemorrhage, poor cardiac output, increased dead space or equipment problems. |

This is the deeper lesson I want you to take away today.

> **A measurement is not necessarily the thing you care about. It is evidence about the thing you care about, interpreted through a model of how the world works.**

When the conditions supporting that model change, the interpretation must change too.

---

## Sources and further reading

I've selected sources that let you check the clinical material and explore the underlying science at different levels of depth.

### 1. Veterinary anaesthetic monitoring

Grubb, T. et al. (2020). *2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats*. Journal of the American Animal Hospital Association, 56(2), 59–82.

Covers veterinary anaesthetic management, monitoring, ventilation and recognition of cardiovascular complications.

[Read the guidelines — AAHA](https://www.aaha.org/resources/2020-aaha-anesthesia-and-monitoring-guidelines-for-dogs-and-cats/) · [Journal DOI](https://doi.org/10.5326/JAAHA-MS-7055)

### 2. Dead space and the physiology of capnography

Verscheure, S. et al. (2016). *Volumetric capnography: lessons from the past and current clinical applications*. Critical Care, 20, 184.

A more advanced, open-access explanation of dead space, CO₂ elimination and the relationship between ventilation and perfusion. It is human critical-care literature, but the underlying respiratory physiology is directly relevant to mammalian patients.

[Read the full paper](https://doi.org/10.1186/s13054-016-1377-3)

### 3. Veterinary cardiopulmonary resuscitation

RECOVER Initiative. *2024 RECOVER Guidelines: Updated treatment recommendations for CPR in dogs and cats.*

Veterinary-specific evidence and recommendations concerning CPR, including monitoring and capnography.

[Explore the RECOVER guidelines](https://recoverinitiative.org/)

### 4. Oxygen transport and delivery

Pittman, R. N. (2011). *Regulation of Tissue Oxygenation*. Morgan & Claypool Life Sciences.

A detailed physiological treatment of oxygen transport, haemoglobin, blood flow and tissue oxygenation.

[Read the book free through NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/NBK54112/)

### 5. The mathematics of inverse problems

Tarantola, A. (2005). *Inverse Problem Theory and Methods for Model Parameter Estimation*. Society for Industrial and Applied Mathematics.

You certainly don't need to work through the mathematics at this stage, but this is the formal intellectual territory behind the final section of today's article.

[View the book and its contents](https://doi.org/10.1137/1.9780898717921)

---

## Your learning record

**Day 1 — Initial calibration**

| Concept | Current status |
|---|---|
| Routine small-animal anaesthetic monitoring | Established prior knowledge |
| Alveolar versus anatomical dead space | Introduced |
| Effective alveolar ventilation calculations | Introduced |
| Arterial-to-end-tidal CO₂ gradient | Introduced |
| Perfusion-dependent capnography | Introduced |
| Oxygen saturation versus systemic oxygen delivery | Introduced |
| Inverse problems and measurement assumptions | Introduced |

I'll use your answers below to establish which of these you can already apply independently. If you find today's material straightforward, we'll move considerably further out next time. If one particular concept proves difficult, we'll approach it through a different application rather than simply repeating the explanation.

---

# Your three questions

Try to answer these without scrolling back through the article. A calculator is absolutely fine. I'm testing your understanding, not your mental arithmetic.

### Question 1 — Quantitative understanding

An anaesthetised dog is receiving a tidal volume of 300 mL at a respiratory rate of 14 breaths per minute.

Its physiological dead space increases from 90 mL to 150 mL per breath, with no change to the ventilator settings.

**What is the percentage reduction in effective alveolar ventilation, rounded to one decimal place?**

### Question 2 — Clinical interpretation

An anaesthetised dog has the following simultaneous measurements:

- PaCO₂: 58 mmHg
- ETCO₂: 29 mmHg
- MAP: 43 mmHg
- SpO₂: 100%

**Which ONE interpretation is best supported by these measurements?**

A. The patient is hypocapnic and requires a reduction in ventilation.

B. The patient is hypercapnic, with an abnormally large arterial-to-end-tidal CO₂ gradient consistent with significant ventilation-perfusion abnormalities.

C. The patient's oxygen saturation excludes clinically important circulatory compromise.

D. The patient must have an obstructed endotracheal tube.

### Question 3 — Transfer of knowledge

Two anaesthetised dogs have identical haemoglobin concentrations, arterial oxygen saturations and arterial oxygen partial pressures.

Dog A has a cardiac output of 4.2 L/min.

Dog B has a cardiac output of 2.8 L/min.

**What percentage of Dog A's systemic oxygen delivery is Dog B receiving, rounded to the nearest whole percentage?**
