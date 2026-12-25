I love this idea. I'd like to make this an ongoing, personalised education rather than a daily collection of interesting facts. Something that, a year from now, will have noticeably changed how you think, what you notice and the connections you're capable of making.

## First, the three subjects I'm ruling out

If almost anyone gave me this prompt, my first three choices would probably be:

1. **Cognitive biases and the fallibility of human judgement.**
2. **Neuroplasticity, memory and the science of learning.**
3. **Compound interest and the mathematics of exponential growth.**

They're accessible, broadly applicable and lend themselves to interesting thought experiments. They're also fairly predictable. I'm excluding those subjects and their immediate neighbours from your curriculum.

## How I'll calibrate this for you

Vygotsky's [zone of proximal development](https://www.simplypsychology.org/zone-of-proximal-development.html) describes the distance between what someone can accomplish independently and what they can accomplish with appropriate guidance.

The important part is that the guidance should eventually become unnecessary.

You already have a substantial foundation in applied biological science. You've completed your Cert IV in Veterinary Nursing, have a couple of years of post-qualification experience, work across species and are confident with anaesthetic monitoring and catheter placement.

That gives me some excellent starting points for teaching you things that might otherwise require a considerable amount of preliminary explanation.

I'll use that foundation without confining you to it. We'll venture into physiology, engineering, ecology, mathematics, philosophy, economics, history, chemistry, animal behaviour and other fields, often through unexpected connections.

I'll aim for roughly:

- **60% familiar territory** — knowledge you can use as a foothold.
- **30% intellectual stretch** — concepts you can grasp with guidance.
- **10% frontier** — something you might need to sit with for a while.

That's my working teaching framework, not a scientifically established ratio.

I'll keep a running curriculum record in this conversation, use your answers to adjust the difficulty, and distinguish between things you've encountered and things you've demonstrated that you understand. I won't treat a subject as mastered simply because I've explained it once.

One practical limitation: I can't independently initiate a new message every morning from this chat. But if you return each day and say **“Today's article”**, I'll continue the series. Keeping it in this conversation will also help me avoid repetition.

Let's begin.

---

# The Moving Edge
### Day 1 · Friday, 25 December 2026
## The dog with perfect oxygen saturation that's quietly starving of oxygen

*Fields: Veterinary anaesthesia, cardiovascular physiology, physics and transport engineering*

**Reading time:** 10–12 minutes  
**Difficulty:** 6/10 — initial calibration  
**Central concept:** The distinction between oxygen saturation, oxygen content and oxygen delivery.

---

### A case from your hypothetical next shift

You're monitoring a 28 kg Labrador undergoing an emergency splenectomy following a significant abdominal haemorrhage.

The dog has been stabilised sufficiently to undergo surgery. It's intubated, receiving oxygen and maintained under general anaesthesia.

You record the following:

| Parameter | Reading |
|---|---:|
| Heart rate | 118 bpm |
| SpO₂ | 100% |
| ETCO₂ | 38 mmHg |
| Mean arterial pressure | 72 mmHg |
| Temperature | 37.4°C |
| Haemoglobin | 5 g/dL |

The pulse oximeter has a lovely, consistent waveform.

A second dog of the same weight is undergoing an elective procedure in the other theatre. Its haemoglobin is 15 g/dL, but its oxygen saturation is only 96%.

**Which dog is carrying more oxygen in its arterial blood?**

I suspect you'll correctly choose the second dog.

But here's the more interesting question:

**How much more oxygen is it carrying? And could increasing the first dog's oxygen supply compensate for the difference?**

Don't rush past that second question. Make a prediction before reading on.

---

## 1. What your pulse oximeter isn't telling you

You're already familiar with the practical limitations of pulse oximetry: movement, poor peripheral perfusion, probe placement and so on.

But today we're going to assume the equipment is working perfectly.

The problem isn't an inaccurate measurement.

It's that the measurement answers a much narrower question than we might intuitively think.

A pulse oximeter estimates the proportion of available haemoglobin oxygen-binding sites occupied by oxygen, under the usual assumptions about haemoglobin species.

It does not tell you:

- How much haemoglobin is present.
- How much oxygen is contained in a given volume of blood.
- How much blood is circulating each minute.
- Whether individual tissues are receiving sufficient oxygen.
- Whether those tissues can use the oxygen they receive.

A perfectly accurate SpO₂ reading can therefore coexist with dangerously inadequate tissue oxygen delivery.

To understand why, imagine two rural transport companies.

### Company A

- 100 livestock trucks.
- Every truck is full.
- Each truck carries 40 sheep.

### Company B

- 300 livestock trucks.
- Each truck is 96% full.
- Each truck carries 40 sheep at capacity.

Company A has the better occupancy rate.

Company B moves nearly three times as many sheep per trip.

A pulse oximeter is effectively reporting the occupancy rate of the trucks. It isn't counting the trucks.

| Transport system | Circulatory system |
|---|---|
| Number of trucks per kilometre of road | Haemoglobin concentration |
| Percentage of occupied spaces | Oxygen saturation |
| Total cargo per kilometre | Oxygen content |
| Traffic speed | Blood flow velocity |
| Cargo arriving per minute | Oxygen delivery |

This distinction between **the proportion of capacity being used** and **the absolute quantity being transported** is the first idea I want you to take away.

It appears in engineering, logistics, ecology and economics as readily as it does in medicine.

---

## 2. Let's calculate what's actually in the blood

Oxygen travels in blood in two principal forms:

- Bound to haemoglobin.
- Physically dissolved in plasma and the fluid component of blood.

Under ordinary physiological circumstances, haemoglobin does the overwhelming majority of the work.

One gram of haemoglobin can carry approximately **1.34 mL of oxygen** when fully saturated.

That gives us an equation that is enormously useful in critical-care physiology:

\[
\boxed{CaO_2=(1.34\times Hb\times SaO_2)+(0.003\times PaO_2)}
\]

Where:

| Symbol | Meaning | Units |
|---|---|---|
| CaO₂ | Arterial oxygen content | mL O₂/dL blood |
| Hb | Haemoglobin concentration | g/dL |
| SaO₂ | Arterial oxygen saturation | Fraction, e.g. 0.98 |
| PaO₂ | Arterial oxygen partial pressure | mmHg |
| 1.34 | Approximate oxygen-binding capacity of haemoglobin | mL O₂/g Hb |
| 0.003 | Approximate solubility coefficient of oxygen in blood | mL O₂/dL/mmHg |

Strictly speaking, SpO₂ is a non-invasive estimate of SaO₂. For today's calculations, we'll assume they agree.

Don't worry about memorising the equation yet. I want you to understand why it has that shape.

The first half calculates the oxygen on the trucks.

The second half calculates the oxygen travelling without trucks.

### Let's return to our two dogs

Suppose arterial blood gas analysis provides the following additional information:

| | Dog A: Haemorrhage | Dog B: Elective |
|---|---:|---:|
| Hb | 5 g/dL | 15 g/dL |
| SaO₂ | 100% | 96% |
| PaO₂ | 500 mmHg | 90 mmHg |

Dog A is receiving a high inspired oxygen concentration. Dog B is receiving a lower one.

### Dog A

Oxygen bound to haemoglobin:

\[
1.34\times5\times1.00=6.70
\]

Dissolved oxygen:

\[
0.003\times500=1.50
\]

Total:

\[
\boxed{CaO_2=8.20\text{ mL/dL}}
\]

### Dog B

Oxygen bound to haemoglobin:

\[
1.34\times15\times0.96=19.30
\]

Dissolved oxygen:

\[
0.003\times90=0.27
\]

Total:

\[
\boxed{CaO_2=19.57\text{ mL/dL}}
\]

### The result

| | Oxygen saturation | Oxygen content |
|---|---:|---:|
| Dog A | 100% | 8.20 mL/dL |
| Dog B | 96% | 19.57 mL/dL |

Despite having a lower saturation and a dramatically lower arterial oxygen partial pressure, **Dog B carries approximately 2.4 times as much oxygen per unit of blood.**

Here's a visual representation:

```text
Arterial oxygen content (mL/dL)

Dog A  ███████░░             8.20
Dog B  ███████████████████░  19.57

█ Haemoglobin-bound oxygen
░ Dissolved oxygen
```

The discrepancy is substantial.

And we're only halfway through the problem.

---

## 3. Why can't we simply administer more oxygen?

Imagine you increase Dog A's arterial oxygen partial pressure from 100 mmHg to 500 mmHg, keeping its haemoglobin concentration and saturation effectively unchanged.

That is a fivefold increase in partial pressure.

It sounds extraordinary.

But let's calculate the additional dissolved oxygen:

\[
0.003\times(500-100)=1.2\text{ mL/dL}
\]

You've gained just 1.2 mL of oxygen per decilitre of blood.

Now imagine increasing the dog's haemoglobin concentration from 5 to 10 g/dL while maintaining full saturation.

The additional oxygen carrying capacity is:

\[
1.34\times(10-5)=6.7\text{ mL/dL}
\]

These hypothetical changes have dramatically different effects.

| Change | Additional arterial oxygen content |
|---|---:|
| Increase PaO₂ from 100 to 500 mmHg | 1.2 mL/dL |
| Increase Hb from 5 to 10 g/dL | 6.7 mL/dL |

This is not to suggest that supplemental oxygen is unimportant in severe anaemia. It can provide a meaningful increase in dissolved oxygen, particularly when haemoglobin concentration is very low.

Rather, it explains why oxygen supplementation cannot ordinarily replace lost red-cell carrying capacity.

**Once the trucks are full, making more sheep available at the loading yard doesn't solve a shortage of trucks.**

### A connection to physics: Henry's law

The dissolved component of that equation comes from a physical principle called **Henry's law**.

At a constant temperature, the concentration of a gas dissolved in a liquid is proportional to its partial pressure above that liquid, within the conditions where the law applies.

It's also why:

- A bottle of soft drink retains more dissolved carbon dioxide before you open it.
- Scuba divers accumulate dissolved nitrogen at depth.
- Rapid decompression can cause nitrogen bubbles to form in tissues.
- Hyperbaric oxygen therapy can achieve unusually high concentrations of dissolved oxygen.

The same physical principle connects a Labrador undergoing a splenectomy, a can of lemonade and a diver ascending from a reef.

That isn't a loose analogy. It's the same underlying physical relationship.

---

## 4. The second trap: oxygen content isn't oxygen delivery

Let's make the case harder.

Suppose Dog A and Dog B somehow have identical arterial oxygen content.

Would that mean their tissues receive identical amounts of oxygen?

Not necessarily.

We've counted the trucks and determined how full they are.

We haven't established how many trucks reach their destination every minute.

That's where cardiac output enters the picture.

Cardiac output is the volume of blood pumped by the heart per minute:

\[
CO=HR\times SV
\]

Where:

- **HR** = heart rate.
- **SV** = stroke volume.

We can use it to calculate systemic oxygen delivery:

\[
\boxed{DO_2=CO\times CaO_2\times10}
\]

The multiplication by 10 is simply a unit conversion, because cardiac output is generally expressed in litres per minute and oxygen content in decilitres.

Let's give our two dogs hypothetical cardiac outputs.

| | Dog A | Dog B |
|---|---:|---:|
| Oxygen content | 8.20 mL/dL | 19.57 mL/dL |
| Cardiac output | 4 L/min | 3 L/min |

Dog A is compensating to some extent with increased cardiac output.

### Dog A

\[
4\times8.20\times10=328
\]

### Dog B

\[
3\times19.57\times10=587.1
\]

| | Systemic oxygen delivery |
|---|---:|
| Dog A | 328 mL O₂/min |
| Dog B | 587 mL O₂/min |

Even with greater cardiac output, Dog A delivers only about 56% as much oxygen as Dog B.

Now think about a severely anaemic patient before anaesthesia.

It may be maintaining acceptable oxygen delivery partly through an increase in cardiac output. Its cardiovascular system is compensating for its reduced oxygen content.

What could happen if an anaesthetic intervention reduces that cardiac output?

The haemoglobin concentration hasn't changed.

The saturation hasn't changed.

The inspired oxygen concentration hasn't changed.

And yet tissue oxygen delivery could deteriorate substantially.

This is one reason the physiological consequences of anaesthesia depend so heavily on the patient's pre-existing compensatory mechanisms.

---

## 5. Why a respectable blood pressure can be misleading

Let's add another complication.

You already know that hypotension under anaesthesia is concerning. But what exactly are you measuring when you measure blood pressure?

Pressure is not flow.

A simplified relationship in cardiovascular physiology is:

\[
MAP-CVP\approx CO\times SVR
\]

Where:

- **MAP** = mean arterial pressure.
- **CVP** = central venous pressure.
- **CO** = cardiac output.
- **SVR** = systemic vascular resistance.

For a simplified thought experiment, we'll neglect CVP.

Imagine two circulatory systems:

| | System A | System B |
|---|---:|---:|
| Cardiac output | 4 L/min | 2 L/min |
| Vascular resistance* | 20 | 40 |
| MAP | 80 mmHg | 80 mmHg |

*Resistance expressed here in mmHg·min/L.

Both have identical mean arterial pressure.

One has half the flow.

Assuming identical oxygen content, one consequently has half the systemic oxygen delivery.

This is the circulatory equivalent of a relationship you might recognise from electrical engineering:

\[
V=I\times R
\]

Ohm's law.

| Electrical circuit | Circulatory system |
|---|---|
| Voltage difference | Pressure difference |
| Current | Blood flow |
| Resistance | Vascular resistance |

A healthy circulatory system is considerably more complicated than a simple electrical circuit, but the underlying relationship provides a useful model.

You can increase pressure by increasing flow.

You can also increase pressure by increasing resistance.

Those are not physiologically interchangeable outcomes.

This doesn't mean that maintaining adequate blood pressure is unimportant, or that vasopressors are inherently detrimental. Adequate organ perfusion pressure is essential, and the effects depend on the patient's condition and the intervention.

It means that **restoring a number on a monitor and restoring the physiological function represented by that number are not necessarily the same achievement.**

That's a distinction worth carrying into every theatre you work in.

---

## 6. How do tissues cope when oxygen delivery falls?

Here's where we're going to push slightly beyond the usual scope of anaesthetic monitoring.

At rest, tissues don't normally extract every available molecule of oxygen from arterial blood.

Venous blood still contains considerable oxygen.

The proportion of delivered oxygen that tissues extract is called the **oxygen extraction ratio**, or O₂ER.

\[
O_2ER=\frac{VO_2}{DO_2}
\]

Where:

- **VO₂** = oxygen consumption.
- **DO₂** = oxygen delivery.

Suppose an animal has the following simplified values:

- Oxygen delivery: 600 mL/min.
- Oxygen consumption: 150 mL/min.

Its extraction ratio is:

\[
150\div600=0.25
\]

It extracts 25% of the oxygen delivered.

Now imagine oxygen delivery falls while metabolic demand remains constant.

| Oxygen delivery | Oxygen consumption required | Extraction required |
|---:|---:|---:|
| 600 mL/min | 150 mL/min | 25% |
| 500 mL/min | 150 mL/min | 30% |
| 400 mL/min | 150 mL/min | 37.5% |
| 300 mL/min | 150 mL/min | 50% |
| 250 mL/min | 150 mL/min | 60% |

Initially, tissues can compensate by extracting a greater proportion of the available oxygen.

But extraction cannot increase indefinitely.

There comes a point at which the patient cannot extract enough oxygen to sustain its metabolic requirements. This is known as **critical oxygen delivery**, often written as DO₂crit.

Below this point, oxygen consumption becomes increasingly dependent on oxygen supply.

A simplified graph looks like this:

```text
Oxygen
consumption
    ↑
    │              ┌─────────────────
    │            ╱
    │          ╱
    │        ╱
    │      ╱
    │    ╱
    │  ╱
    └──────────────┬──────────────────→
                 DO₂crit         Oxygen delivery

       Supply-dependent    Supply-independent
```

To the right, oxygen consumption can remain relatively constant despite changes in delivery.

To the left, the tissues can no longer maintain consumption as delivery falls.

The precise threshold varies between patients, organs and clinical circumstances. It isn't a universal number you can memorise.

When oxygen-dependent energy production becomes inadequate, cellular dysfunction can follow. Anaerobic glycolysis may increase, and lactate may accumulate, although elevated lactate has other causes too.

### Now reconsider the original case

Dog A could have:

- A perfect saturation.
- A reasonable blood pressure.
- An acceptable ETCO₂.
- A measurable pulse.
- A dangerously reduced reserve for maintaining aerobic metabolism.

We cannot conclude from the original observations alone that the dog has crossed its critical oxygen delivery threshold.

But nor can those reassuring monitor readings establish that it hasn't.

That uncertainty is clinically significant.

---

## 7. An unexpected connection to your 10 km running training

You've previously worked towards running 10 km, which gives us another way into this physiology.

When you exercise, your muscles' oxygen requirements rise.

Your body responds through several mechanisms, including:

- Increasing heart rate.
- Increasing stroke volume.
- Redistributing blood flow.
- Increasing oxygen extraction by active tissues.

Exercise physiologists describe oxygen consumption using the **Fick principle**:

\[
\boxed{VO_2=CO\times(CaO_2-CvO_2)\times10}
\]

Where CvO₂ is mixed venous oxygen content, with the same unit convention we used earlier.

Think about what the equation says.

Your body consumes the oxygen that enters the systemic circulation minus the oxygen that returns, multiplied by the amount of blood moving each minute.

That's essentially an inventory calculation.

Oxygen in, minus oxygen out, equals oxygen used.

It's also one reason an iron-deficient endurance runner can experience reduced performance despite having a resting SpO₂ of 99%.

Their lungs may be oxygenating the available haemoglobin perfectly well. If iron deficiency has progressed to anaemia, however, they have less haemoglobin with which to transport oxygen.

They may reach the limits of their compensatory capacity at a lower running intensity.

The physiology behind exercise intolerance in an anaemic runner and cardiovascular compensation in a haemorrhaging dog overlaps substantially.

The circumstances differ. The governing relationships don't.

---

## 8. The deeper principle I want you to own

Forget the equations for a moment.

There are five different questions hidden inside the apparently simple question:

*Is this animal getting enough oxygen?*

| Question | Relevant concept |
|---|---|
| Is oxygen reaching the arterial blood from the lungs? | Oxygenation |
| What proportion of haemoglobin binding sites are occupied? | Saturation |
| How much oxygen does each volume of blood contain? | Oxygen content |
| How much oxygen reaches the systemic circulation each minute? | Oxygen delivery |
| Can the tissues extract and use enough of it? | Oxygen utilisation |

These are related, but they are not interchangeable.

A useful mental model is:

```text
          LUNGS
             │
             ▼
    Arterial oxygenation
             │
             ▼
 Haemoglobin concentration
       + saturation
       + dissolved O₂
             │
             ▼
      Oxygen content
             │
       × cardiac output
             │
             ▼
      Oxygen delivery
             │
       × extraction
             │
             ▼
     Oxygen consumption
             │
             ▼
  Aerobic energy production
```

At any point along that chain, a problem can occur independently of the preceding measurement.

And that leads to today's most transferable lesson:

> **In any transport system, distinguish concentration from capacity, capacity from flow, and delivery from consumption.**

You can apply that principle to oxygen transport, intravenous fluid administration, livestock nutrition, river ecology, freight distribution and even the supply of electricity to a city.

Once you understand the structure of the problem, you don't have to learn every application from scratch.

---

## What to notice on your next shift

Without changing anything about how you manage a patient, try a small mental exercise the next time you're monitoring an anaesthetic.

Look at each number on the monitor and mentally complete these two sentences:

- *This measurement gives me information about…*
- *Even if this measurement is normal, it cannot exclude…*

Then try to construct a physiological picture of the patient rather than a collection of acceptable numbers.

You're moving from **monitor interpretation** towards **physiological modelling**.

That is the particular edge of your knowledge I'm trying to widen today.

---

## Sources and further reading

I've deliberately included both veterinary and human physiology references. The fundamental oxygen transport relationships are shared across mammals, although species-specific clinical thresholds and treatment decisions must come from appropriate veterinary guidance.

### 1. Oxygen delivery, consumption and extraction

**Leach, R.M. & Treacher, D.F. (2002).** *The pulmonary physician in critical care 2: Oxygen delivery and consumption in the critically ill.* Thorax, 57, 170–177.

[Read the article — Thorax](https://thorax.bmj.com/content/57/2/170)

This is my primary recommendation for today. It covers the equations, oxygen transport, compensatory extraction and critical oxygen delivery discussed in the article.

### 2. What pulse oximetry actually measures

**Jubran, A. (2015).** *Pulse oximetry.* Critical Care, 19, 272.

[Read the full open-access article](https://doi.org/10.1186/s13054-015-0984-8)

A useful exploration of the technology, its assumptions, accuracy and limitations.

### 3. Veterinary anaesthesia and monitoring

**Grubb, T. et al. (2020).** *2020 AAHA Anesthesia and Monitoring Guidelines for Dogs and Cats.* Journal of the American Animal Hospital Association, 56(2), 59–82.

[Read the AAHA guidelines](https://www.aaha.org/resources/2020-aaha-anesthesia-and-monitoring-guidelines-for-dogs-and-cats/)

Provides the veterinary clinical context for monitoring oxygenation, ventilation, circulation and anaesthetic complications.

### 4. The physics of dissolved gases

**OpenStax — Chemistry 2e, Section 11.3: Solubility.**

[Read about Henry's law](https://openstax.org/books/chemistry-2e/pages/11-3-solubility)

Particularly useful if you want to understand why increasing oxygen partial pressure increases dissolved oxygen without necessarily increasing haemoglobin-bound oxygen.

### 5. Blood pressure, blood flow and resistance

**OpenStax — Anatomy and Physiology 2e, Section 20.2: Blood Flow, Blood Pressure, and Resistance.**

[Read the textbook chapter](https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance)

Explains the physical relationships underpinning the analogy between circulation and electrical circuits.

---

## Your learning record

| Category | Current assessment |
|---|---|
| Practical veterinary nursing | Established foundation |
| Routine anaesthetic monitoring | Established foundation |
| Quantitative oxygen transport | Introduced today — untested |
| Cardiovascular modelling | Introduced today — untested |
| Critical oxygen delivery | Introduced today — untested |
| Cross-disciplinary mathematical reasoning | Awaiting calibration |

**Concepts covered today:** Henry's law, arterial oxygen content, systemic oxygen delivery, cardiac output, vascular resistance, oxygen extraction, critical oxygen delivery and the Fick principle.

I'll use these concepts as potential building blocks in future articles rather than unnecessarily teaching them again. Your answers below will help me decide whether to increase the mathematical difficulty, the conceptual complexity or both.

---

# Three questions to test your understanding

These aren't intended to test whether you remember the wording of the article. Each requires you to apply the underlying principle to a slightly different situation.

You can use a calculator. You don't need to memorise the equations.

### Question 1 — Oxygen carrying capacity

Two dogs have the following blood results:

| | Dog X | Dog Y |
|---|---:|---:|
| Haemoglobin | 8 g/dL | 12 g/dL |
| SaO₂ | 100% | 95% |
| PaO₂ | 400 mmHg | 100 mmHg |

Using:

\[
CaO_2=(1.34\times Hb\times SaO_2)+(0.003\times PaO_2)
\]

**Which dog has the higher arterial oxygen content, and by approximately how many mL of oxygen per decilitre of blood?** Round your answer to one decimal place.

### Question 2 — The haemodynamic trap

An anaesthetised dog's cardiac output decreases from 4 L/min to 2.5 L/min. Its vascular resistance increases sufficiently to maintain exactly the same mean arterial pressure.

Its haemoglobin concentration, arterial oxygen saturation and arterial oxygen partial pressure remain unchanged.

**By what percentage has its systemic oxygen delivery decreased?**

- A. 0%
- B. 25%
- C. 37.5%
- D. 60%

### Question 3 — The limit of compensation

A hypothetical patient requires 180 mL of oxygen per minute to sustain its current metabolism.

Its tissues can extract a maximum of 60% of the oxygen delivered to them.

Assume its metabolic demand remains constant.

**What is the minimum systemic oxygen delivery, in mL/min, required to meet that demand before oxygen consumption becomes supply-dependent?**
