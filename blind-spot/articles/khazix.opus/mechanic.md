# Why your spark comes from stopping, not starting

You can already strip a carburettor, so today we go to the part you can't see: the ignition. I'm assuming your Jawa still has its original contact-breaker points.

**Think first:** does the plug fire when the points close or when they open? Decide before reading on.

## Current hates sudden change

It fires when they **open**. While they're closed, current in the coil's primary winding builds a magnetic field. When they open, the field collapses and induces a voltage. The faster the current changes, the higher the voltage [1]:

**voltage = inductance × change in current ÷ time**

Take an illustrative coil: 0.005 H, 3 A, and 100 secondary turns for every primary turn.

| Current stops in | Primary | Secondary (ideal) |
|---|---|---|
| 0.1 ms | 150 V | 15,000 V |
| 1 ms | 15 V | 1,500 V |

It's the same coil and current, with only the stopping time changed. It's like a hammer: the sudden stop creates the huge force.

## The condenser's real job

As the points open, current tries to jump the tiny gap as an arc, so it fades slowly. The condenser gives it somewhere else to go, and the current stops quickly [2].

**Your turn:** what would you expect to see on the points if the condenser were failing?

## The misleading test

You pull the plug, hold it against the engine and see a spark. Is the ignition fine? Not necessarily. Denser gas generally needs a higher voltage to break down at a normal plug gap [3], so a weak spark can jump in open air but fail under compression.

## Heat and percentages

Copper's resistance rises about 0.39% per °C [4]. From 20 °C to 100 °C, that's 80 × 0.39 ≈ 31%. At a fixed voltage, current falls to 1 ÷ 1.31 ≈ 76%, a drop of **24%, not 31%**.

That weakens the spark, but it happens in healthy coils too. Damaged insulation or a failing condenser can get much worse when hot.

**Case:** the coil measures fine in a cold garage. What has that proved about minute ten?

*For German class: die Zündspule = ignition coil, der Zündfunke = ignition spark.*

## Sources

I've given these from memory, so check that the links open.

1. [OpenStax: Self-inductance](https://openstax.org/books/university-physics-volume-2/pages/14-2-self-inductance-and-inductors)
2. [Wikipedia: Ignition system](https://en.wikipedia.org/wiki/Ignition_system)
3. [Wikipedia: Paschen's law](https://en.wikipedia.org/wiki/Paschen%27s_law)
4. [OpenStax: Resistivity and resistance](https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance)

## Three questions

1. A 0.004 H coil carries 2 A, which stops in 0.2 ms. What is the primary voltage?
2. The same current now takes four times as long to stop. By what percentage does the voltage fall?
3. The condenser fails completely and the points arc. Does the secondary voltage rise, fall or stay the same, and which quantity in the formula causes it?

Send me your answers with your reasoning, and I'll use them to set the next level. I can't send articles on my own, so just write "next" each day.
