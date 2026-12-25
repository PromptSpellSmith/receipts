I like this idea. Let's make it a long-term intellectual project rather than a collection of interesting facts.

You already have a good foundation in applied mathematics, spatial reasoning, measurement and engineering. I'll use that as a foothold into subjects you might not otherwise encounter, then gradually remove the scaffolding as your understanding develops.

We'll move between fields such as:

- **Physics and mathematics:** inverse problems, information theory, nonlinear systems and uncertainty.
- **Earth sciences:** tectonics, hydrology, satellite observation and geological time.
- **Engineering and technology:** structural failure, algorithms, sensing and materials science.
- **Economics and society:** land ownership, urban development, institutions and game theory.
- **Biology and medicine:** biomechanics, adaptation, neuroscience and complex systems.
- **Philosophy and history:** how knowledge is established, how civilizations develop and why intelligent people reach different conclusions.

Some articles will build directly on previous ones. Others will appear unrelated until you discover the underlying connection.

### How we'll do it

- Each article will take approximately 8–12 minutes to read.
- Every article will introduce a transferable intellectual principle, not just information.
- I'll use real cases, thought experiments and occasional mathematics.
- I'll provide credible, checkable sources.
- I'll finish with exactly three objectively answerable questions.
- Your answers will help me calibrate subsequent articles and identify gaps in your understanding.
- I'll maintain a running learning record in this conversation so we can avoid unnecessary repetition.

One practical limitation: I can't independently initiate a message every day from this chat. But whenever you return and say **“Today's article,”** I'll continue the series. Keeping it in this conversation will help preserve our learning history.

Let's begin.

---

# THE MOVING EDGE — 001
## How a satellite can measure a sinking city from 700 kilometres away

**25 December 2026 · 9-minute read**

**Fields:** Geodesy × Physics × Mathematics × Groundwater engineering  
**Difficulty:** 6/10  
**Central principle:** The inverse problem — understanding what measurements can and cannot tell you.

---

## 1. The surveying job nobody would accept

Imagine you're given the following assignment.

You need to monitor a region measuring 100 km by 100 km. The client suspects that groundwater extraction is causing the ground to sink.

They want:

- Measurements at hundreds of thousands of locations.
- Millimetre-to-centimetre sensitivity.
- Repeated observations throughout the year.
- Coverage of agricultural fields, buildings, roads and inaccessible terrain.
- No permanent installation of conventional survey instruments throughout the region.

And there's one more complication.

They want you to investigate whether the ground was already sinking five years before they hired you.

With conventional surveying, that last requirement is particularly difficult. You cannot travel back in time and establish a levelling network.

Yet, under suitable conditions, all of this is possible using data collected by satellites orbiting hundreds of kilometres above Earth.

The technique is called **Interferometric Synthetic Aperture Radar**, or **InSAR**.

But the most interesting part is not that satellites can measure such small movements.

It's that they can measure them incredibly precisely while remaining fundamentally uncertain about **which direction the ground actually moved**.

Understanding why introduces you to one of the most important problems in modern science.

---

## 2. A city that is disappearing into the ground

Mexico City was built partly over the sediments of an ancient lake.

As groundwater is extracted from the underlying aquifer system, water pressure decreases in compressible geological layers. Some of those layers compact, and the land above them subsides.

In parts of Mexico City, researchers have measured subsidence rates approaching **50 centimetres per year**.

That's approximately the height of a typical chair seat, every year.

A 2021 study combined more than a century of levelling observations, satellite radar measurements and GPS data to investigate the process.

One of its particularly worrying conclusions was that much of the compaction is effectively irreversible on human timescales.

Even if groundwater levels recover, the land may not return to its original elevation.

**Source:** [Chaussard et al. (2021) — Over a Century of Sinking in Mexico City: No Hope for Significant Elevation and Storage Capacity Recovery, JGR: Solid Earth](https://doi.org/10.1029/2020JB020648)

### Think about this as a surveyor

Suppose you establish a benchmark on a substantial concrete structure and, ten years later, find that a nearby road has risen 12 cm relative to it.

Has the road risen?

Possibly.

But perhaps:

- The benchmark sank 12 cm.
- The benchmark sank 20 cm and the road sank 8 cm.
- Both experienced some combination of vertical movement.

Your observation establishes a **difference**, not necessarily the individual movements.

You already understand this intuitively from levelling.

Keep that thought. It will become important later.

---

## 3. Measuring distance without measuring distance directly

A conventional total station can measure distance by analysing electromagnetic signals reflected from a target. Radar satellites exploit related physical principles.

The European Space Agency's Sentinel-1 satellites operate at a nominal orbital altitude of approximately 693 km and use C-band radar with a wavelength of about 5.55 cm.

They transmit electromagnetic waves toward Earth's surface and record the returning signals.

Unlike ordinary optical cameras, radar can operate at night and through most cloud cover.

But there is something else in the returning signal that makes interferometry possible: **phase**.

**Source:** [European Space Agency — Sentinel-1 mission](https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1)

### What is phase?

Imagine a perfectly regular wave.

```text
           ______
          /      \
         /        \
--------/----------\--------/--------
       /            \      /
      /              \____/

        One complete wavelength
```

Phase describes where you are within the repeating cycle.

A complete cycle corresponds to:

- 360 degrees, or
- \(2\pi\) radians.

Now imagine that a satellite observes the same road surface on two separate dates.

Between those dates, the road moves slightly toward the satellite.

The radar signal now travels a slightly shorter distance.

That changes the phase of the returning wave.

By comparing the phases of the two observations, we can infer a change in distance.

The idealized relationship, expressed in magnitudes, is:

\[
|\Delta d|=\frac{\lambda|\Delta\phi|}{4\pi}
\]

Where:

- \(\Delta d\) is the change in satellite-to-ground distance.
- \(\lambda\) is the radar wavelength.
- \(\Delta\phi\) is the unwrapped phase change in radians.

### Why \(4\pi\) instead of \(2\pi\)?

Pause before reading the explanation.

If one complete wavelength corresponds to \(2\pi\), where does the extra factor of two come from?

It's because the radar signal makes a **round trip**.

If the ground moves 1 cm toward the satellite, the outgoing journey becomes 1 cm shorter, and the returning journey also becomes 1 cm shorter.

The total signal path changes by 2 cm.

Consequently, one complete phase cycle corresponds to a ground displacement along the radar line of sight of half a wavelength.

For Sentinel-1:

\[
\frac{55.5}{2}=27.75\text{ mm}
\]

A quarter of a phase cycle therefore corresponds to approximately:

\[
\frac{27.75}{4}=6.94\text{ mm}
\]

This is how a satellite hundreds of kilometres away can detect movements of only a few millimetres under favourable conditions.

It's not necessary to determine its entire distance from the surface to millimetre accuracy in an absolute sense.

Instead, we're exploiting extremely small **changes in phase**.

That distinction is fundamental.

---

## 4. The problem of the clock with no hour hand

There is a serious complication.

Suppose I show you a clock with only a minute hand.

At the first observation, the hand points to 12.

At the second observation, it points to 3.

How much time has passed?

You might answer 15 minutes.

But it could also be:

- 75 minutes.
- 135 minutes.
- 195 minutes.
- Any additional number of complete hours plus 15 minutes.

The clock provides accurate information about part of the answer, but not the number of complete cycles.

Radar phase has exactly this problem.

A measured phase difference of 90° could represent a displacement of:

| Possible displacement magnitude | Phase including complete cycles |
|---:|---:|
| 6.94 mm | 90° |
| 34.69 mm | 450° |
| 62.44 mm | 810° |
| 90.19 mm | 1,170° |

All four can produce the same observed wrapped phase.

This is known as **phase ambiguity**.

Recovering the missing number of complete cycles is called **phase unwrapping**.

An algorithm can examine neighbouring pixels, previous observations and expected spatial continuity to determine the most plausible number of cycles.

But if movement changes too abruptly between neighbouring locations, or the radar signal becomes inconsistent, the algorithm may select the wrong number.

### A connection you may recognize

GNSS carrier-phase positioning faces a related problem.

A GNSS receiver can measure the fractional phase of a carrier wave extremely precisely, but initially does not know the integer number of wavelengths separating the antenna and satellite.

Resolving those integer ambiguities is central to high-precision RTK positioning.

Two different technologies encounter a remarkably similar mathematical obstacle.

**Source:** [European Space Agency — InSAR Principles: Guidelines for SAR Interferometry Processing and Interpretation, Part A (PDF)](https://www.esa.int/esapub/tm/tm19/TM-19_ptA.pdf)

---

## 5. The satellite's blind spot

Now we reach the central idea of today's article.

Imagine a satellite looking at a point on the ground from an inclined angle.

```text
                    Satellite
                        ●
                       /
                      /
                     /  Radar line of sight
                    /
                   /
                  ● Ground point
                  ↑
                  │ Vertical movement
                  │
──────────────────┴──────────────── Ground
```

Suppose the ground point moves 10 mm vertically upward.

Will the satellite measure a 10 mm reduction in distance?

Not unless its viewing direction is exactly vertical.

It measures only the component of movement parallel to its line of sight.

This is a vector projection.

If the radar viewing direction is 35° away from vertical:

\[
d_{\text{LOS}}=10\cos(35^\circ)
\]

\[
d_{\text{LOS}}\approx8.19\text{ mm}
\]

So a vertical movement of 10 mm produces a measured movement of approximately 8.19 mm toward the satellite.

That seems straightforward.

But let's reverse the problem.

The satellite measures 8.19 mm of movement toward itself.

**Can you conclude that the ground moved vertically upward by 10 mm?**

No.

The ground might have moved horizontally toward the satellite.

Or it might have moved diagonally.

Or it might even have moved downward while moving sufficiently far horizontally toward the satellite.

All could produce exactly the same observation.

The satellite could be measuring the distance change perfectly, and you could still misunderstand the physical movement.

This is not an instrument accuracy problem.

It is an information problem.

---

## 6. Welcome to the inverse problem

In mathematics and science, there is an important distinction between forward and inverse problems.

### The forward problem

You know the cause and calculate the observation.

For example:

> Given a ground displacement of 10 mm upward and a radar viewing angle of 35°, what displacement will the satellite observe?

There is a straightforward answer.

### The inverse problem

You know the observation and attempt to reconstruct the cause.

For example:

> Given a radar observation of 8.19 mm, how did the ground actually move?

There may be infinitely many answers.

This is called a **non-unique inverse problem**.

Let's express it mathematically.

The true displacement of a ground point has three components:

\[
\mathbf{d}=
\begin{bmatrix}
E\\
N\\
U
\end{bmatrix}
\]

Where:

- \(E\) = eastward displacement.
- \(N\) = northward displacement.
- \(U\) = upward displacement.

A radar observation provides a single equation:

\[
d_{\text{LOS}}=aE+bN+cU
\]

The coefficients \(a,b,c\) are determined by the satellite's viewing geometry.

You have:

- One equation.
- Three unknowns.

No improvement in numerical precision can change that fact.

Even if the radar measurement were accurate to one billionth of a millimetre, you would still have insufficient information to reconstruct all three displacement components independently.

This is something worth remembering throughout your career:

> **Measurement precision and information completeness are different properties.**

You can know one thing extremely precisely while knowing very little about the thing you're actually interested in.

---

## 7. Can we solve it using two satellites?

We can improve the situation by observing the same location from different directions.

Radar satellites can acquire images during ascending and descending orbital passes.

Their different viewing geometries allow us to separate some displacement components.

Let's use a simplified example, assuming negligible north-south displacement.

Suppose the observations are:

\[
A=0.6E+0.8U
\]

\[
D=-0.6E+0.8U
\]

Where positive observations indicate movement toward the respective satellite.

Now suppose:

\[
A=-14\text{ mm}
\]

\[
D=-2\text{ mm}
\]

We can calculate the vertical displacement by adding the equations:

\[
-16=1.6U
\]

Therefore:

\[
U=-10\text{ mm}
\]

And by subtracting them:

\[
-12=1.2E
\]

Therefore:

\[
E=-10\text{ mm}
\]

The ground moved:

- **10 mm downward.**
- **10 mm westward.**

Neither individual satellite observation directly reported either of those values.

We reconstructed them from complementary observations.

But there's still a catch.

What happened to the north-south component?

We assumed it was negligible.

Real near-polar radar satellite geometries generally have relatively weak sensitivity to north-south displacement. Combining ascending and descending observations alone does not normally give a unique, unconstrained three-dimensional displacement vector.

We might need additional information from:

- GNSS stations.
- Other radar viewing geometries.
- Optical image correlation.
- Geological models.
- Independent field surveying.

This is why conventional geodetic measurements remain incredibly valuable despite advances in satellite technology.

**Source:** [Wright, Parsons & Lu (2004) — Toward Mapping Surface Deformation in Three Dimensions Using InSAR, Geophysical Research Letters](https://doi.org/10.1029/2003GL018827)

---

## 8. Why groundwater extraction makes land sink

Let's connect the mathematics to the actual physical phenomenon.

Imagine a saturated underground layer of compressible sediment.

Some of the total stress is supported by the water pressure within its pores. The remaining stress is carried by the sediment's solid skeleton.

A simplified form of Terzaghi's effective stress principle is:

\[
\sigma'=\sigma-u
\]

Where:

- \(\sigma'\) = effective stress carried by the soil skeleton.
- \(\sigma\) = total stress.
- \(u\) = pore water pressure.

Suppose:

\[
\sigma=500\text{ kPa}
\]

\[
u=300\text{ kPa}
\]

Then:

\[
\sigma'=200\text{ kPa}
\]

Now groundwater extraction reduces the pore water pressure to 200 kPa, while total stress remains approximately unchanged.

The new effective stress becomes:

\[
\sigma'=500-200
\]

\[
\sigma'=300\text{ kPa}
\]

The soil skeleton now carries **50% more effective stress**.

Compressible layers can compact under that increased stress, causing the surface above them to descend.

If the stress exceeds the sediment's previous maximum effective stress, substantial irreversible compaction may occur.

This is one reason why replenishing groundwater does not necessarily restore lost ground elevation.

**Source:** [US Geological Survey — Land Subsidence in the United States, Circular 1182](https://pubs.usgs.gov/circ/circ1182/)

### Now consider Jordan

Imagine applying this technique to a heavily pumped groundwater basin in Jordan.

You could investigate whether particular agricultural areas exhibit long-term subsidence and compare the displacement patterns against:

- Groundwater extraction records.
- Well-water levels.
- Geological formations.
- Locations of agricultural expansion.
- Fractures and faults.
- Changes in road elevations.

But would a correlation between agricultural activity and subsidence prove that pumping caused the movement?

No.

You would still need to distinguish between possible mechanisms, validate the measurements and account for factors such as geology, tectonic movement, construction loading and atmospheric interference.

Notice what just happened.

Even after solving one inverse problem — converting radar measurements into ground displacement — you encounter another:

**What physical process caused that displacement?**

Science is often a sequence of inverse problems nested inside one another.

---

## 9. The same problem appears in completely different fields

The reason I chose this subject for your first article is that inverse problems appear almost everywhere.

| Field | What we observe | What we want to reconstruct |
|---|---|---|
| Surveying | Angles and distances | Coordinates |
| Medicine | X-ray attenuation from multiple directions | Internal body structures |
| Seismology | Recorded seismic waves | Earth's internal structure |
| Astronomy | Light from distant objects | Their composition and movement |
| Economics | Prices and purchasing behaviour | Consumer preferences |
| Neuroscience | Electrical signals on the scalp | Activity inside the brain |
| Hydrology | Water levels in wells | Underground hydraulic properties |
| Structural engineering | Deflections and vibrations | Hidden damage or material properties |

Consider your brother's field of medicine.

A CT scanner does not directly photograph a three-dimensional organ.

It collects measurements of how X-rays are attenuated along many different paths through the body. A mathematical reconstruction algorithm uses those measurements to estimate the internal distribution of tissue density-related properties.

In a deep mathematical sense, CT reconstruction and satellite deformation monitoring belong to the same family of problems.

Both attempt to reconstruct something inaccessible from indirect observations.

The underlying mathematics differs, but the intellectual challenge is shared.

**Further reading:** [Kak & Slaney — Principles of Computerized Tomographic Imaging, freely available textbook](https://www.slaney.org/pct/)

---

## 10. A thought experiment for your next surveying job

Imagine that you're monitoring a retaining wall beside a new road.

You have measured the distance from a fixed total station to a prism attached to the wall.

After three months, the distance has increased by exactly 6 mm.

Your instrument is exceptionally precise. You've accounted for atmospheric corrections, instrument calibration, centring and temperature effects.

Can you conclude that the wall moved 6 mm away from the road?

Not necessarily.

Even assuming the instrument station is perfectly stable, the prism could have moved along a combination of directions producing that same distance change.

You might need:

- Angular observations.
- Measurements from a second station.
- Precise levelling.
- Additional prisms at different elevations.
- A model of how the retaining wall is likely to deform.

And if you measure several prisms, you may be able to distinguish between translation, rotation, bending and settlement.

You are no longer simply collecting measurements.

You are **designing an observation system capable of distinguishing competing explanations**.

That is a higher level of engineering thinking.

Before selecting your instrument, you should be asking:

> If two completely different physical situations could produce the same measurements, what additional observation would allow me to distinguish between them?

This question is useful far beyond surveying.

It is useful when reading scientific papers, evaluating economic claims, interpreting medical test results and investigating engineering failures.

---

## The idea to take away

There are three separate questions an engineer or scientist should ask about any measurement system:

1. **Precision:** How consistently and finely can I measure something?
2. **Accuracy:** How close is the measurement to its true value?
3. **Identifiability:** Can the quantity I actually care about be uniquely determined from these measurements?

You are probably already familiar with the first two.

The third is today's addition to your intellectual toolkit.

Some problems cannot be solved by purchasing a better instrument, collecting more measurements of exactly the same kind, or adding more decimal places.

Sometimes, you need an entirely different kind of observation.

---

## Sources and further exploration

If you only have time for one additional resource, I recommend the ESA interferometry guide.

| Resource | What to explore |
|---|---|
| [ESA — InSAR Principles, Part A](https://www.esa.int/esapub/tm/tm19/TM-19_ptA.pdf) | Radar phase, interference and displacement measurement |
| [ESA — Sentinel-1](https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1) | Satellite specifications and applications |
| [Chaussard et al., 2021](https://doi.org/10.1029/2020JB020648) | Mexico City's subsidence and irreversible compaction |
| [Wright et al., 2004](https://doi.org/10.1029/2003GL018827) | Reconstructing three-dimensional deformation |
| [USGS Circular 1182](https://pubs.usgs.gov/circ/circ1182/) | Groundwater extraction and land subsidence |
| [Principles of Computerized Tomographic Imaging](https://www.slaney.org/pct/) | How inverse problems appear in medical imaging |
| [European Ground Motion Service](https://egms.land.copernicus.eu/) | Explore actual satellite-derived ground motion data across Europe |

---

### Learning record — Day 001

| Concept | Status |
|---|---|
| Radar interferometry | Introduced |
| Phase ambiguity and unwrapping | Introduced |
| Line-of-sight displacement | Introduced |
| Forward and inverse problems | Introduced |
| Mathematical identifiability | Introduced |
| Effective stress and subsidence | Introduced |
| Understanding demonstrated | Awaiting your answers |

**Potential future connections:** least-squares adjustment, Bayesian inference, the mathematics of medical imaging, groundwater management, regularization and the limits of scientific knowledge.

---

# Test your understanding

Try answering without looking back at the article. A calculator is fine.

### Question 1 — The physics

A radar satellite uses a wavelength of exactly 60 mm.

Between two observations, the ground moves directly toward the satellite, producing an **unwrapped phase change of 120°** in magnitude.

How many millimetres did the ground move?

### Question 2 — The mathematics

Two satellite observations of the same ground point produce the following equations, with all displacement values in millimetres:

\[
0.6E+0.8U=2
\]

\[
-0.6E+0.8U=-14
\]

Assume there is no north-south movement.

What are the eastward and vertical displacement components, including their signs?

### Question 3 — The core principle

A satellite observes a ground point 100,000 times from exactly the same viewing direction.

Assume the displacement vector remains constant throughout the measurement campaign, and averaging reduces the measurement uncertainty to practically zero.

Can these observations alone uniquely determine the three-dimensional displacement vector?

**A.** Yes, because random measurement errors have effectively disappeared.

**B.** Yes, because there are now more observations than unknowns.

**C.** No, because repeated observations from the same direction do not provide independent geometric constraints.

**D.** No, but increasing the radar frequency would necessarily resolve the problem.
