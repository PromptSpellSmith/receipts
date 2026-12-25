# 1. When "higher" doesn't mean "uphill"

You know levelling, so let's start there and break it.

**A case**

Imagine a perfectly still lake, 100 km long from south to north, near latitude 30° and about 1,000 m above sea level. Your level has zero error. Are both ends of the lake at the same height?

*Decide before reading on.*

In orthometric height, no: the north end is roughly 7 cm lower. Yet no water flows.

**Why**

Still water settles along a surface of equal gravity potential. Moving between two such surfaces takes a fixed amount of energy per kilogram:

ΔC ≈ g × ΔH

Gravity strengthens towards the poles, from about 9.780 m/s² at the equator to 9.832 at sea level. If g is larger, the same energy step needs fewer metres, so level surfaces converge polewards.

My lake figure is an estimate: over those 100 km, normal gravity rises by about 0.007%, and 0.007% of 1,000 m is about 7 cm.

**What this does to your loop**

Climb 1,000 m in the south, then level north along the lake. Now go back by descending in the north and returning at sea level. What is the misclosure with perfect readings?

About 7 cm. Raw levelled height differences depend on the route. Multiply each one by local gravity and the sum closes, because energy does not depend on the route. This gives the **geopotential number, C**. Orthometric height is C divided by mean gravity along the plumb line.

*Pause: why have you probably never needed this on a housing plot?* Consider which two quantities in the lake estimate become tiny.

**The leap: levelling with a clock**

In general relativity, a clock at higher potential ticks faster:

Δf/f ≈ ΔC/c²

Near the ground, that is about 1.1 × 10⁻¹⁶ per metre, or 10⁻¹⁸ per centimetre. This has been measured:

- In 2010, researchers detected the effect from raising a clock by about 33 cm.
- In 2020, a team compared transportable clocks at the bottom and top of Tokyo Skytree, about 450 m apart.

So a clock can act as a levelling instrument with no line of sight. But it senses *potential*, not metres. At the two ends of our lake, the clocks agree, even though the orthometric heights differ.

**The link to keep**

A voltmeter reads a difference in electrical potential, whichever way the wires run. Levelling, water and clocks share that logic. "Height" is a label we derive from potential, and different definitions give different labels.

*Where else in your work might two correct numbers disagree because their definitions differ?*

**Sources**

I can't open links here, so these are from memory. Please check that they resolve.

- Potential, geopotential numbers and heights: Hofmann-Wellenhof & Moritz, [*Physical Geodesy*](https://doi.org/10.1007/978-3-211-33545-1)
- The 33 cm experiment: Chou et al., 2010, [*Science*](https://doi.org/10.1126/science.1192720)
- Tokyo Skytree: Takamoto et al., 2020, [*Nature Photonics*](https://doi.org/10.1038/s41566-020-0619-8)
- Clocks for centimetre-level geodesy: McGrew et al., 2018, [*Nature*](https://doi.org/10.1038/s41586-018-0738-2)

## Your three questions

1. Point A has H = 1500.00 m and mean gravity 9.790 m/s². Point B has H = 1499.50 m and mean gravity 9.796 m/s². If a water-filled pipe joins them, open at both ends, which way does the water flow?
2. Which of those two points has the faster clock, and by roughly what fraction?
3. Two nearby points have the same GNSS ellipsoidal height. The geoid undulation is 20.0 m at P and 18.5 m at Q. Treating gravity as equal at both, which way would water flow?

Send me your answers with one line of reasoning each, and I'll use them to set the next level. I can't send articles on my own, so just say "next" each day.
