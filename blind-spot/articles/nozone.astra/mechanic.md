I like this idea. Let's make it a long-term project: **one article a day, always slightly beyond what you already know.**

I'll build on your experience with mechanics, your Jawa, your school subjects and even floorball, but we won't stay within those areas. We'll explore physics, engineering, psychology, economics, biology, history, technology, mathematics and other fields — particularly where they unexpectedly connect.

I'll use your answers to judge when to increase the difficulty, when to revisit a misunderstanding from a different angle and when you're ready for something entirely new.

Each article will have:
- A real-world problem or surprising observation.
- An explanation that goes beyond memorising facts.
- Questions that encourage you to reason independently.
- Connections to other fields.
- Checkable sources.
- Three specific comprehension questions.

I'll keep track of the topics we've covered in this conversation to avoid repeating them. I can't independently send you a message every morning from here, but whenever you come back and say **“Today's article”**, we'll continue.

Let's begin.

---

# Article #001 — The electrical fault that a multimeter can miss

**25 December 2026 · Physics × Mechanics × Diagnostic reasoning**

**Difficulty:** ★★☆☆☆  
**Reading time:** 6 minutes  
**Today's principle:** A system can appear perfectly healthy until you ask it to do some work.

---

## 1. A car arrives at your workshop

Imagine that a customer brings in a petrol car with the following problem:

> “Sometimes it starts normally. Sometimes I turn the key, hear a click, and nothing happens. I've already replaced the battery.”

You begin investigating.

| Test | Result |
|---|---:|
| Battery voltage with engine off | 12.6 V |
| Battery condition test | Good |
| Starter motor tested separately | Good |
| Starter relay | Good |
| Ground cable continuity | Good |
| Visible cable damage | None |

And yet the starter barely turns.

Here's your first challenge.

**How can electricity pass through a cable during a test, but fail to pass through it properly when the engine needs to start?**

Think about that before continuing.

The answer is hidden in something that many beginner mechanics underestimate: extremely small electrical resistance.

---

## 2. The resistance that looks like nothing

You've probably encountered Ohm's law:

\[
U=I\times R
\]

Where:

- **U** = voltage, measured in volts (V)
- **I** = current, measured in amperes (A)
- **R** = resistance, measured in ohms (Ω)

Knowing the formula is useful. Understanding its consequences is considerably more powerful.

Imagine that corrosion between the engine block and its ground cable creates a resistance of:

\[
R=0.02\ \Omega
\]

That's just two hundredths of an ohm.

It sounds insignificant. An ordinary workshop multimeter may struggle to distinguish it from the resistance of its own test leads.

Now let's see what happens when different amounts of current pass through that connection.

| Current | Voltage lost across the connection |
|---:|---:|
| 0.01 A | 0.0002 V |
| 1 A | 0.02 V |
| 5 A | 0.1 V |
| 20 A | 0.4 V |
| 100 A | 2 V |
| 200 A | 4 V |

At a starter current of 200 A:

\[
U=200\times0.02=\boxed{4\text{ V}}
\]

Four volts are lost across a single bad connection.

If the battery terminals are supplying 12 V under load, and we ignore other losses, the starter receives only 8 V.

That's a third of the available voltage gone because of a resistance so small that you might have dismissed it.

**The connection hasn't completely failed. It has become inadequate for the job it needs to perform.**

That distinction is fundamental to good diagnostics.

---

## 3. Why the continuity test fooled you

When you put a multimeter into continuity mode, it sends a small test current through the circuit.

If the resistance is below the meter's specified threshold, it beeps.

The multimeter is answering a particular question:

> Is there an electrically conductive path between these two points?

But what you actually need to know is:

> Can this path carry hundreds of amperes without losing an unacceptable amount of voltage?

Those are two different questions.

Imagine a bridge across a river.

You walk across it successfully. Does that prove that a fully loaded 40-tonne truck can cross it?

Of course not.

A continuity test is like walking across the bridge. Starting the engine is like sending the truck across it.

### A good mechanic tests the property that matters

This is one reason professional automotive electricians use **voltage drop testing**.

Instead of measuring the resistance of a disconnected cable, they measure how much voltage is lost across it while the circuit is doing its actual job.

---

## 4. How to find the fault in a workshop

Imagine this simplified starter circuit:

```text
        BATTERY (+)
             │
             │  Positive cable
             │
       ┌───────────┐
       │  STARTER  │
       └───────────┘
             │
        ENGINE BLOCK
             │
             X  Corroded connection
             │
         Ground cable
             │
        BATTERY (−)
```

You want to test the ground side.

With the vehicle secured against movement, following workshop safety procedures and under appropriate supervision:

1. Set the multimeter to DC voltage.
2. Connect the black probe to the battery's negative post.
3. Connect the red probe to a clean point on the starter housing or engine block.
4. Have someone operate the starter.
5. Observe the voltage while the starter is attempting to turn.

You might obtain these results:

| Reading during cranking | Interpretation |
|---:|---|
| 0.00 V | Ideally no measurable loss, assuming current is flowing |
| 0.08 V | Very small loss |
| 0.20 V | Compare with the manufacturer's specification |
| 1.50 V | Significant unwanted resistance |
| 4.00 V | Severe voltage loss |

Exact acceptable limits depend on the vehicle and test points.

Now here's something slightly counterintuitive.

**You are measuring between two points that are both supposed to be ground.**

In an ideal circuit, those points have exactly the same electrical potential. In a real circuit, resistance creates a difference between them when current flows.

That difference is precisely what you're looking for.

You can then move one probe progressively along the ground path to isolate the bad connection.

You are no longer guessing which component might be defective. You are locating where electrical energy is being lost.

*Safety note: Never connect an ordinary multimeter in current-measuring mode directly across a car battery or in series with a starter circuit. Starter currents can greatly exceed the meter's rating.*

---

## 5. Where did those four volts go?

Actually, that question is slightly misleading.

Voltage isn't a substance that disappears. It represents energy transferred per unit of electric charge.

So a better question is:

**What happened to the electrical energy at that corroded connection?**

It was mostly converted into heat.

Electrical power is calculated using:

\[
P=U\times I
\]

Since Ohm's law tells us that \(U=IR\), we can substitute it into the power equation:

\[
\boxed{P=I^2R}
\]

This is known as **Joule heating**.

Let's return to our corroded connection.

\[
P=200^2\times0.02
\]

\[
P=40\,000\times0.02
\]

\[
\boxed{P=800\text{ W}}
\]

An 800-watt heater.

At a tiny electrical connection.

For as long as those assumed current and resistance values persist, the connection is converting electrical energy into heat at roughly the same rate as a small electric heater.

If the starter operates for three seconds, the energy released there is:

\[
E=P\times t
\]

\[
E=800\times3=2\,400\text{ J}
\]

That helps explain why damaged battery terminals can become extremely hot, why insulation can melt and why poor electrical connections can cause fires.

### Notice the squared current

This is the part I particularly want you to remember.

| Current | Heat generated at 0.02 Ω |
|---:|---:|
| 25 A | 12.5 W |
| 50 A | 50 W |
| 100 A | 200 W |
| 200 A | 800 W |
| 400 A | 3,200 W |

Double the current and you generate **four times as much heat**, assuming resistance stays constant.

Triple the current and you generate nine times as much heat.

This is a nonlinear relationship. You'll encounter relationships like this throughout science and engineering.

---

## 6. From your Jawa to an electric Porsche

Now let's connect this to something seemingly distant: modern electric cars.

Why do some electric vehicles, such as the Porsche Taycan, use an approximately 800-volt electrical architecture rather than the more common 400-volt architecture?

One important reason is the principle you've just learned.

Imagine two electric cars delivering exactly the same electrical power:

\[
P=200\,000\text{ W}
\]

### Car A — 400 V architecture

\[
I=\frac{200\,000}{400}=500\text{ A}
\]

### Car B — 800 V architecture

\[
I=\frac{200\,000}{800}=250\text{ A}
\]

Now suppose both have an identical total cable resistance of 0.01 Ω.

| | 400 V car | 800 V car |
|---|---:|---:|
| Electrical power delivered | 200 kW | 200 kW |
| Current | 500 A | 250 A |
| Cable resistance | 0.01 Ω | 0.01 Ω |
| Resistive heat loss | 2,500 W | 625 W |

By doubling voltage while maintaining the same power, the engineers have reduced resistive cable losses by **75%**.

In practice, engineers can also use this advantage to reduce cable thickness, copper consumption and vehicle weight, while balancing insulation, safety and component requirements.

The same principle explains why electricity is transmitted across countries at hundreds of thousands of volts.

A rusty ground connection, an electric sports car and an international power grid are all governed by the same equation.

That's the beauty of physics. You don't need to learn three unrelated explanations.

---

## 7. What this means for your Jawa 50

Your 1978 Jawa has a much simpler electrical system than a modern car, but that doesn't make the physics any different.

Consider a hypothetical 6 V lighting circuit with a 30 W electrical load.

\[
I=\frac{30}{6}=5\text{ A}
\]

Suppose an oxidised connection introduces 0.2 Ω of resistance.

At 5 A, that connection would lose:

\[
U=5\times0.2=1\text{ V}
\]

That's approximately **16.7% of the nominal system voltage**.

The actual current will change as the voltage reaching the load changes, but the calculation illustrates the scale of the problem.

Low-voltage electrical systems can be particularly sensitive to poor connections because even a small voltage loss represents a large percentage of the available voltage.

This is why, when restoring an old motorcycle, cleaning electrical contact surfaces and establishing reliable grounds can be just as important as replacing electrical components.

A component can be perfectly functional and still perform badly because of the circuit surrounding it.

That doesn't establish the cause of your Jawa's warm-engine stalling problem, but it gives you another diagnostic principle to use when investigating electrical faults, especially intermittent ones.

---

## 8. The deeper lesson — testing under realistic conditions

Let's leave electricity behind for a moment.

Imagine these situations:

| System | Misleading test | More informative test |
|---|---|---|
| Car battery | Measuring resting voltage | Testing under electrical load |
| Engine | Running at idle | Testing under controlled working load |
| Fuel supply | Checking that fuel drips out | Measuring sufficient flow over time |
| Computer | Opening the desktop | Running a demanding workload |
| Bridge | Supporting one person | Controlled structural load testing |
| Floorball goalkeeper | Saving predictable shots | Reacting to screened, unpredictable shots |

Think about your own goalkeeping.

You could save twenty shots in a row when you know where the shooter is aiming. Then, during a match, a weaker shot gets past you because another player blocked your view until the last moment.

The training drill wasn't necessarily useless.

It simply didn't test every ability required during the match.

The same mistake happens in workshops.

A mechanic checks a component under easy conditions, receives a good result and concludes that the component cannot be responsible for the fault.

An excellent diagnostician asks:

> **Under what conditions does the fault actually occur, and does my test reproduce those conditions?**

That's the most valuable idea in today's article.

It applies far beyond cars.

---

## 9. Sources and further reading

These are real technical and educational sources you can use to check today's key ideas.

1. **OpenStax — University Physics Volume 2: Resistivity and Resistance**  
   Explains electrical resistance, conductor dimensions, materials and temperature dependence.  
   [Read section 9.3](https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance)

2. **OpenStax — Ohm's Law**  
   The physical relationship between current, voltage and resistance.  
   [Read section 9.4](https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law)

3. **OpenStax — Electrical Energy and Power**  
   Derives the equations for electrical power and resistive heating, including \(P=I^2R\).  
   [Read section 9.5](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power)

4. **Fluke — Diagnosing voltage drop: electrical automotive troubleshooting**  
   Practical automotive diagnostic techniques from a professional measuring-equipment manufacturer.  
   [Read the technical article](https://www.fluke.com/en-us/learn/blog/automotive/electrical-automotive-troubleshooting)

5. **OpenStax — Transformers**  
   Explains why high voltages are used to transmit electrical power over long distances.  
   [Read section 15.6](https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers)

---

## Today's knowledge card

| Concept | What to remember |
|---|---|
| Ohm's law | \(U=IR\) |
| Electrical power | \(P=UI\) |
| Resistive heating | \(P=I^2R\) |
| Voltage drop testing | Measure voltage lost across a connection while current flows |
| Nonlinear relationship | Twice the current means four times the resistive heating at constant resistance |
| Diagnostic reasoning | Test a system under the conditions in which it fails |

**The single sentence worth remembering:**

> A successful test proves only what that test was actually capable of testing.

---

# Your three questions

Try answering without scrolling back up. You can use a calculator. I'm interested in whether you understand the relationships, not whether you can multiply large numbers in your head.

### Question 1 — Workshop calculation

A starter motor draws 150 A. A damaged ground connection has a resistance of 0.02 Ω.

**How many volts are lost across the damaged connection, and how many watts of heat does it generate at that moment?**

### Question 2 — Engineering reasoning

An electric vehicle changes from a 400 V system to an 800 V system. It delivers the same power as before, and the cable resistance remains unchanged.

**By what percentage does the current decrease, and by what percentage does resistive heating decrease?**

### Question 3 — Diagnostic thinking

A mechanic suspects that a battery ground cable is causing slow cranking. Which of the following tests provides the strongest direct evidence of excessive resistance in that ground path?

- **A)** Checking whether the continuity tester beeps with the engine off.
- **B)** Measuring the battery voltage with the ignition switched off.
- **C)** Measuring the voltage between the battery's negative post and the engine block while the starter is cranking.
- **D)** Measuring the voltage between the battery's positive and negative posts after the engine starts.

**Choose one answer and explain in one sentence why it is more informative than A.**
