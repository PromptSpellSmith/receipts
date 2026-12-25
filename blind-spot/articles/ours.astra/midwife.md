I'd like to build this as a continuing intellectual apprenticeship, rather than a collection of interesting facts.

You already have considerable expertise in making decisions under uncertainty, observing biological processes, communicating across languages, and working within the constraints of geography. Those are foundations from which we can reach surprisingly far into other disciplines.

I'll use Vygotsky's **zone of proximal development** in a fairly strict sense: the space between what you can understand independently and what you can understand with a little well-placed assistance. As you master something, I'll gradually remove that assistance.

I'll also keep a learning record within our ongoing conversation, using your answers to distinguish between things you've encountered, things you've understood, and things you can independently apply.

One practical limitation: I can't initiate a new message every day from this chat, but whenever you return, even if you simply say **“Today's article,”** we can continue the sequence.

## Three subjects I would ordinarily choose — and am excluding

Before choosing your first subject, these are the three I would probably offer almost anyone making this request:

1. **Bayesian reasoning:** How to update your beliefs when new evidence arrives.
2. **Cognitive biases:** Why intelligent people make systematic errors in judgment.
3. **Systems thinking:** How feedback loops produce unexpected consequences.

I'm setting aside all three, including their close relatives.

Instead, we're going to begin beside a river.

---

# Day 1 — A river remembers what happened to it

### Why two apparently identical rivers can be carrying completely different amounts of earth

**Friday, 25 December 2026**  
**Fields:** Hydrology · Geomorphology · Physics · Agronomy  
**Reading time:** 10–12 minutes  
**Concept to master:** Hysteresis

---

## 1. A question at a bridge

Imagine that you're travelling by motorbike between two villages. It has been raining heavily in the mountains.

At eight in the morning, you stop at a bridge. The river below is rising, carrying thick brown water. Someone from a hydrological monitoring team tells you that the discharge is 40 cubic metres per second.

You continue to your home visits.

At four in the afternoon, you return by the same bridge. The river has risen considerably during your absence and is now falling.

Its discharge is once again exactly 40 cubic metres per second.

Same river. Same location. Same volume of water passing every second.

**Would you expect the water to contain the same amount of suspended earth?**

Pause here and make a prediction.

There is a good reason to expect that it might not.

In fact, the difference could be severalfold.

And the explanation gives us access to a fundamental scientific concept that appears in rivers, agricultural soils, human lungs and even magnetic materials.

---

## 2. What the river carried away first

Imagine a dry period lasting several weeks.

During that time, loose material accumulates throughout the catchment:

- Fine particles on unpaved roads.
- Soil loosened by cultivation.
- Dust deposited beside streams.
- Sediment left along riverbanks.
- Material disturbed by animals crossing shallow water.
- Loose particles in smaller tributaries.

Then the rain begins.

The first substantial runoff encounters an abundance of readily available material. Water picks it up and carries it into the river.

As the rainfall continues, the river becomes more powerful. But something else is happening simultaneously.

**The supply of easily transported sediment is being depleted.**

By the afternoon, much of the loose material close to the river may already have travelled downstream.

The river can still transport sediment. It simply may not have as much accessible sediment left to transport.

This distinction is important enough to give two separate names.

| Concept | Meaning |
|---|---|
| **Transport capacity** | How much sediment the flowing water is capable of transporting under given conditions. |
| **Sediment supply** | How much sediment is available to be picked up and transported. |

A powerful river can carry relatively little sediment if the accessible supply is exhausted.

A less powerful river can carry considerable sediment if fresh material is abundant.

The strength of the transporting mechanism and the availability of what it transports are different things.

---

## 3. Let's become hydrologists for five minutes

Consider the following **hypothetical but physically plausible** measurements collected during a storm.

| Time | Discharge (m³/s) | Suspended sediment (mg/L) |
|---|---:|---:|
| 06:00 | 10 | 50 |
| 07:00 | 20 | 300 |
| 08:00 | 40 | 900 |
| 09:00 | 60 | 1,200 |
| 10:00 | 80 | 1,000 |
| 12:00 | 60 | 500 |
| 16:00 | 40 | 200 |
| 19:00 | 20 | 80 |
| 22:00 | 10 | 50 |

Look carefully at the table.

The maximum sediment concentration occurs at 09:00.

The maximum water discharge occurs at 10:00.

The sediment peak arrives **before** the water peak.

Now compare only the two observations at 40 m³/s.

| | Morning | Afternoon |
|---|---:|---:|
| Water discharge | 40 m³/s | 40 m³/s |
| Sediment concentration | 900 mg/L | 200 mg/L |
| Direction of change | Rising | Falling |

The morning water contains **4.5 times as much suspended sediment** as the afternoon water.

Knowing the discharge alone is insufficient to predict the sediment concentration.

You also need to know something about the river's recent history.

That is the doorway into today's central concept.

---

## 4. Hysteresis: when the present depends on the path taken

The word *hysteresis* comes from a Greek word meaning a coming late or falling behind.

In science, it describes a phenomenon in which the relationship between two quantities depends on the history of the system, not merely on its present measured condition.

In our river, the relationship between discharge and sediment concentration depends partly on what happened earlier in the storm.

Let's make a different kind of graph.

Ordinarily, you might put time along the horizontal axis. Instead, put water discharge there. Put sediment concentration on the vertical axis.

```text
Suspended sediment
concentration
(mg/L)

1200 │                         ●
     │                      ↗      ↘
1000 │                  ↗              ●
 900 │                ●                  ↙
     │              ↗                 ↙
 700 │            ╱                ╱
     │          ╱                ╱
 500 │        ╱                 ●
     │      ╱                ↙
 300 │      ●             ╱
 200 │    ↗           ●
     │  ╱         ↙
  50 │ ●───────←
     └────────────────────────────────────
       10    20      40        60      80

                 Discharge (m³/s)
```

*Illustrative sketch; the numerical table above is the precise dataset.*

Follow the arrows.

Instead of travelling out and back along the same line, the river traces a loop.

Hydrologists call this a **clockwise hysteresis loop**.

At the same discharge, sediment concentration is higher on the rising portion of the flood than on the falling portion.

The loop records something about the history of the storm that a single measurement cannot reveal.

In 1989, hydrologist Garnett Williams published an influential classification of these sediment–discharge relationships during individual river floods, identifying several different patterns.

**Primary source:**  
Williams, G. P. (1989). [Sediment concentration versus water discharge during single hydrologic events in rivers](https://doi.org/10.1016/0022-1694(89)90254-0). *Journal of Hydrology*, 111, 89–106.

---

## 5. Now reverse the explanation

Here is where I want you to do some of the work yourself.

Imagine a different catchment.

The land immediately beside the river is well protected by vegetation. There is relatively little loose soil nearby.

However, several kilometres upstream, a large area of cultivated hillside has recently been disturbed.

Heavy rain begins.

Water levels at your bridge rise quickly, but much of the sediment from the distant hillside has not yet arrived.

By the time that sediment reaches the bridge, the local discharge is already decreasing.

**Which measurement would now be muddier: the morning measurement at 40 m³/s or the afternoon measurement at 40 m³/s?**

Think before continuing.

In this example, it would be the afternoon measurement.

You would obtain the opposite pattern:

| | Morning | Afternoon |
|---|---:|---:|
| Discharge | 40 m³/s | 40 m³/s |
| Sediment concentration | 200 mg/L | 900 mg/L |

This produces an **anticlockwise hysteresis loop**.

The delayed arrival of sediment is one possible explanation.

| Clockwise hysteresis | Anticlockwise hysteresis |
|---|---|
| More sediment during rising flow | More sediment during falling flow |
| Sediment peak often arrives earlier | Sediment peak often arrives later |
| May suggest rapid mobilisation of nearby material | May suggest delayed delivery from more distant sources |

There is a crucial scientific caution here.

**A loop is evidence about a process, not definitive proof of its cause.**

Bank erosion, tributary timing, rainfall distribution, landslides, sediment storage and differences in particle size can also influence the pattern.

A responsible hydrologist uses the loop to identify plausible explanations and then looks for independent evidence.

---

## 6. Something that might surprise you: how much earth is moving?

Let's return to the original river.

At eight in the morning:

- Discharge: 40 m³/s.
- Sediment concentration: 900 mg/L.

How many kilograms of suspended sediment pass beneath the bridge every second?

We can calculate it without advanced mathematics.

One cubic metre contains 1,000 litres.

Therefore:

\[
40\ \text{m}^3/\text{s}=40{,}000\ \text{L/s}
\]

Each litre contains 900 milligrams of sediment.

\[
40{,}000 \times 900
=36{,}000{,}000\ \text{mg/s}
\]

There are one million milligrams in a kilogram.

\[
\boxed{36\ \text{kg/s}}
\]

Every second, 36 kilograms of suspended earth pass underneath you.

If those conditions remained constant for an hour:

\[
36 \times 3{,}600=129{,}600\ \text{kg}
\]

**Almost 130 tonnes in one hour.**

Now repeat the calculation for the afternoon concentration of 200 mg/L.

The result is 8 kg/s, or 28.8 tonnes per hour.

| | Morning | Afternoon |
|---|---:|---:|
| Water volume per second | 40 m³ | 40 m³ |
| Sediment per second | 36 kg | 8 kg |
| Equivalent hourly sediment load | 129.6 tonnes | 28.8 tonnes |

The difference is more than 100 tonnes per hour, despite identical water discharge.

These calculations concern suspended sediment only. They exclude material rolling, sliding or bouncing along the riverbed.

They also assume that the measured concentration represents the water flowing through the whole cross-section.

The general equation is:

\[
\boxed{L=\frac{Q\times C}{1000}}
\]

Where:

- \(L\) = suspended sediment load in kilograms per second.
- \(Q\) = discharge in cubic metres per second.
- \(C\) = suspended sediment concentration in milligrams per litre.

The division by 1,000 converts the units.

---

## 7. What this means for an agronomist

This is where I would connect today's article with the work your eldest is studying in Lima.

Suppose an agronomist wants to determine whether a watershed is losing agricultural soil.

They collect a water sample once a day at midday.

They do this conscientiously for an entire rainy season.

Their laboratory work is excellent. Their instruments are calibrated. Their records are immaculate.

Nevertheless, their estimate of sediment transport could be seriously wrong.

Why?

Because the most important sediment movements may occur during relatively short periods on the rising limbs of floods.

A sampling schedule can be regular, precise and scientifically inadequate.

The problem is not necessarily **how accurately you measure**.

It is **when you measure**.

If you were designing a better investigation, you might arrange for samples to be collected at several stages:

1. Before substantial rainfall.
2. During the initial rise in water level.
3. During rapid increases in discharge.
4. Around maximum discharge.
5. During the falling stage.
6. After the river approaches its previous condition.

Even better, an automatic instrument could measure turbidity frequently, with physical sediment samples used to establish a suitable local calibration.

Turbidity is an optical measurement of cloudiness, however, not a direct measurement of sediment mass. Particle size, colour and composition affect the relationship.

There is another complication: sediment passing a bridge is not necessarily agricultural topsoil. It may come from riverbanks, roads, landslides or previously deposited material.

Determining *where* the sediment originated is a separate scientific problem called **sediment fingerprinting**.

We'll leave that door open for a future article.

**Further reading:**

- US Geological Survey: [Sediment and Suspended Sediment](https://www.usgs.gov/special-topics/water-science-school/science/sediment-and-suspended-sediment)
- US Geological Survey: [Turbidity and Water](https://www.usgs.gov/special-topics/water-science-school/science/turbidity-and-water)
- Rasmussen et al. (2009): [Guidelines and Procedures for Computing Time-Series Suspended-Sediment Concentrations and Loads from In-Stream Turbidity-Sensor and Streamflow Data](https://pubs.usgs.gov/tm/tm3c4/).

---

## 8. The same mathematics inside a human lung

Now let's leave the river completely.

Consider the relationship between the pressure distending a lung and its volume.

If you gradually inflate a lung, recording the pressure and volume at each stage, then gradually deflate it, the measurements do not ordinarily retrace the same curve.

At a given transpulmonary pressure, lung volume is generally greater during deflation than during inflation, particularly in a static pressure–volume manoeuvre spanning a large range of volumes.

This is called **pulmonary hysteresis**.

Among its physical causes are the behaviour of pulmonary surfactant, the opening and closing of lung units, and the mechanical properties of lung tissue.

Notice the structural similarity:

| River | Lung |
|---|---|
| Discharge | Distending pressure |
| Sediment concentration | Lung volume |
| Rising flood | Inflation |
| Falling flood | Deflation |
| Previous mobilisation of sediment matters | Previous expansion of lung units matters |
| Different values at the same discharge | Different volumes at the same pressure |

The physical mechanisms are entirely different.

The underlying form of the relationship is similar.

This is one of the pleasures of learning across disciplines: once you understand an abstract relationship deeply, you can recognise its shape in places where you have never studied it.

**Source:**  
Suki, B., Stamenović, D., & Hubmayr, R. (2011). [Lung Parenchymal Mechanics](https://pmc.ncbi.nlm.nih.gov/articles/PMC3929318/). *Comprehensive Physiology*, 1, 1317–1351.

---

## 9. The soil beneath your feet remembers, too

Perhaps the most useful connection for a conversation with your eldest is another form of hysteresis.

Agricultural soils exhibit **water-retention hysteresis**.

Imagine taking two initially identical samples of soil.

- Sample A begins saturated and is allowed to dry.
- Sample B begins dry and is gradually wetted.

Eventually, both samples reach the same matric potential — roughly speaking, the same degree of suction exerted by the soil on its water.

Would they necessarily contain the same amount of water?

No.

Typically, the drying sample retains more water at the same matric suction than the wetting sample.

One contributing mechanism is known as the **ink-bottle effect**.

Imagine a large underground pore connected to the outside through a narrow passage.

```text
          Narrow pore entrance
                 │ │
                 │ │
              ┌──┘ └──┐
             /         \
            │           │
            │   Large   │
            │   pore    │
             \         /
              └───────┘
```

The narrow entrance can make it difficult for air to enter and displace the water inside the larger cavity during drying.

During wetting, the geometry affects filling differently. Trapped air and differences between advancing and receding water contact angles also contribute.

Consequently, the soil's water content depends partly on whether it has been drying or becoming wetter.

Two fields with the same measured soil-water suction may have different water contents.

Again, the history matters.

**Foundational source:**  
Mualem, Y. (1974). [A conceptual model of hysteresis](https://doi.org/10.1029/WR010i003p00514). *Water Resources Research*, 10(3), 514–520.

---

## 10. Why I chose a river for you

You have told me that you return to José María Arguedas's *Los ríos profundos*.

Arguedas's rivers are not merely geographical features. They carry associations, histories, connections between places and experiences of the world that cannot be understood from their appearance at a single moment.

There is an interesting, if strictly metaphorical, parallel with today's science.

The river you see from a bridge is carrying physical evidence of events you did not witness.

A slope disturbed kilometres away. A road cut into a hillside. A bank collapsing during the night. Several weeks of accumulated sediment suddenly mobilised by rain.

Some of those events are still expressed in the water long after they occurred.

There is no contradiction between appreciating the river as Arguedas did and studying it quantitatively. They are different ways of becoming attentive to what cannot immediately be seen.

---

## 11. Take the scaffolding away

If you remember only one sentence from today, make it this:

> **When a relationship exhibits hysteresis, knowing the current input alone is insufficient to determine the current output; the path by which the system arrived there also matters.**

One final distinction will help you avoid a common misunderstanding.

Hysteresis does not mean that something possesses memory in a conscious sense. It means that its previous history has left a physically consequential condition that has not yet disappeared.

In the river, that condition might be depleted sediment stores.

In the lung, it might be the state of recruitment of lung units.

In soil, it might be the distribution of water and trapped air among pores.

The achievement I want from you is not simply learning the word *hysteresis*.

It is developing the ability to recognise when two measurements that appear identical might conceal two importantly different physical states.

---

## Your learning record

| Area | Status |
|---|---|
| Hysteresis and path dependence | Introduced; awaiting assessment |
| Sediment supply versus transport capacity | Introduced; awaiting assessment |
| Reading sediment–discharge loops | Introduced; awaiting assessment |
| Calculating suspended sediment loads | Introduced; awaiting assessment |
| Transferring a concept between disciplines | Awaiting assessment |

I'll use your answers below to calibrate the next article. If you demonstrate that you can apply the principle in an unfamiliar setting, we can move beyond descriptive explanations towards more demanding scientific models. If a particular step proves difficult, I'll approach it through a different example rather than simply repeating this article.

---

# Three questions to test your understanding

These are deliberately arranged in increasing order of difficulty. Each has a definite answer.

### Question 1 — Interpretation

During a flood, researchers obtain these observations:

| Stage | Discharge | Sediment concentration |
|---|---:|---:|
| Rising | 30 m³/s | 150 mg/L |
| Falling | 30 m³/s | 750 mg/L |

Which interpretation is most consistent with these observations?

- **A.** Clockwise hysteresis, possibly caused by early exhaustion of nearby sediment.
- **B.** Anticlockwise hysteresis, possibly caused by delayed sediment delivery.
- **C.** No hysteresis, because the discharge is identical.
- **D.** The measurements must be erroneous.

### Question 2 — Calculation

A river has a discharge of **25 m³/s** and a suspended sediment concentration of **600 mg/L**.

Assuming these remain constant for exactly **two hours**, how many **metric tonnes** of suspended sediment pass beneath a bridge?

Give your numerical answer.

### Question 3 — Transfer to an unfamiliar phenomenon

A researcher is studying an unfamiliar elastic material. She gradually increases the force stretching it and then gradually decreases the force.

She obtains the following results:

| Applied force | Length while increasing force | Length while decreasing force |
|---|---:|---:|
| 10 N | 12 cm | 14 cm |
| 20 N | 15 cm | 18 cm |
| 30 N | 19 cm | 21 cm |
| 40 N | 23 cm | 23 cm |

She proposes a mathematical formula that predicts the material's length using **only its current applied force**.

Assuming the measurements are accurate, which statement is correct?

- **A.** Her formula can predict all the observations if it is sufficiently complicated.
- **B.** Her formula can predict all the observations if she collects more measurements.
- **C.** No single-valued formula using current force alone can reproduce all the observations; it needs additional information about the material's state or history.
- **D.** There is no hysteresis because the two lengths agree at 40 N.
