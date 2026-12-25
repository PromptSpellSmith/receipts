I like this idea. We'll treat this as a personal education programme running alongside your actual education — but without a fixed curriculum, grades or learning things simply because they're going to be on a test.

The aim is to make you a better thinker, not just someone who knows more facts.

## How we'll do it

Vygotsky's **Zone of Proximal Development (ZPD)** distinguishes between three areas:

- 🟢 **What you can already do independently.** We'll use this as a starting point.
- 🟡 **What you can do with some guidance.** This is where the articles will be aimed.
- 🔴 **What you aren't ready to understand yet.** We'll build towards this rather than throwing you straight into it.

The important thing is that the yellow zone moves.

[Source: Vygotsky — Mind in Society, Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

I'll use your answers to decide whether to increase the difficulty, approach something from another direction, or introduce a completely different field.

We'll explore engineering, physics, psychology, economics, biology, philosophy, statistics, history, decision-making and subjects you might never have thought you'd find interesting.

I can't independently send you a message every day from this chat, but whenever you come back, just write **"Today's article"** and we'll continue. I'll use our available conversation history to track what we've covered and avoid unnecessary repetition.

### Three subjects I would give almost anyone — and therefore won't give you

| Subject | Why it's an obvious choice |
|---|---|
| First-principles thinking | A universally useful introduction to problem-solving. |
| Cognitive biases | Accessible psychology with everyday applications. |
| Compound growth | A familiar way to connect mathematics, money and time. |

Those three, and closely related introductory topics, are off the table.

### Where I'm starting with you

You already have something many students don't: practical knowledge that you acquired because you actually wanted to understand something.

You've read an entire Jawa workshop manual, you can strip and clean a carburettor independently, and you're restoring a machine that's considerably older than you are.

That gives us a useful starting point for exploring fairly advanced science.

I don't want to teach you how a carburettor works. I want to take something you already understand mechanically and reveal a layer of reality underneath it.

---

# DAY 1 — The electricity that refuses to stop

### Why breaking an electrical circuit can produce thousands of volts

**Friday, 25 December 2026 · 9-minute read**

**Fields:** Automotive engineering · Electromagnetism · Mathematics · Fluid mechanics

**Difficulty:** 🟡🟡🟡⚪⚪

**Today's destination:** Understanding why an ignition coil produces a high voltage when you interrupt electricity rather than when you supply it.

---

## 1. A machine that apparently breaks the rules

Imagine you've got your Jawa in front of you.

You've removed the spark plug, connected it to the plug cap and grounded its metal body against the engine.

You kick the engine over.

A little blue spark jumps across the electrodes.

You've probably seen this plenty of times. But there's something deeply strange about what just happened.

A conventional ignition system can generate tens of thousands of volts, despite the rest of the motorcycle operating at comparatively tiny voltages.

Where does that enormous voltage come from?

You might answer:

> The ignition coil increases the voltage.

Correct. But that's like explaining that a gearbox increases torque because it's a gearbox.

It names the component without explaining the phenomenon.

And here's an even stranger detail:

**In a traditional breaker-point ignition system, the crucial voltage pulse is generated when the contacts OPEN.**

Not when they close.

When you interrupt the current, you create the spark.

To understand why, we need to leave the workshop for a moment.

---

## 2. Imagine a very long water pipe

Suppose you have a hundred-metre-long pipe filled with rapidly flowing water.

At the end is a valve.

You have two ways to close it:

- Close it gradually over ten seconds.
- Slam it shut almost instantaneously.

In both cases, the water eventually stops.

But the consequences are very different.

If you close it suddenly, you might hear a loud bang. The pipe might shake. Under sufficiently severe conditions, it could even rupture.

This phenomenon is called **water hammer**, or hydraulic shock.

Water has mass. Moving water therefore has momentum.

When you suddenly prevent it from moving, its momentum cannot disappear without a force acting on it. A pressure wave travels through the system as the water compresses slightly and the pipe walls deform.

The faster you try to stop the flow, the greater the pressure surge can become, up to limits determined by the system.

[Source: U.S. Department of Energy — Fundamentals Handbook: Thermodynamics, Heat Transfer and Fluid Flow](https://www.osti.gov/biblio/10150402)

Now consider this question before reading further:

**Could electricity behave in a similar way?**

Could something resist a sudden interruption of electrical current, just as moving water resists a sudden interruption of flow?

It can.

But not for quite the reason you might expect.

---

## 3. Electricity has something resembling inertia

Inside an ignition coil is a winding of copper wire.

When an electrical current flows through that winding, a magnetic field develops around it.

That magnetic field stores energy.

Here's the part worth remembering:

**A coil resists changes in the current flowing through it.**

Not current itself.

Changes in current.

There's an important difference.

A resistor opposes the flow of current. An ideal inductor opposes changes in that flow.

An ignition coil's winding behaves as both a resistance and an inductance.

| Component | What it opposes |
|---|---|
| Resistor | Electrical current |
| Inductor | Changes in electrical current |
| Capacitor | Changes in voltage |

When you try to increase the current through an inductor, it generates a voltage opposing that increase.

When you try to decrease the current, it generates a voltage that tries to keep the current flowing in its original direction.

This is called **self-induction**.

The underlying physics is described by Faraday's law of induction and Lenz's law.

[Source: OpenStax University Physics — Self-Inductance and Inductors](https://openstax.org/books/university-physics-volume-2/pages/14-2-self-inductance-and-inductors)

The water analogy is useful, but it has a limit. In the electrical circuit, the important stored energy is in the magnetic field, not primarily in the mechanical momentum of the electrons.

That difference matters.

---

## 4. Your first university-level electrical engineering equation

Don't let the notation put you off. You already understand most of the idea behind it.

The magnitude of the voltage induced in a coil can be approximated over a short interval by:

\[
|V| \approx L\frac{|\Delta I|}{\Delta t}
\]

Where:

| Symbol | Meaning | Unit |
|---|---|---|
| \(V\) | Induced voltage | Volts |
| \(L\) | Inductance of the coil | Henries |
| \(\Delta I\) | Change in current | Amperes |
| \(\Delta t\) | Time taken for that change | Seconds |

The Greek letter delta, \(\Delta\), simply means **change in**.

You can read the equation in ordinary English:

> Induced voltage equals inductance multiplied by how quickly the current changes.

Let's invent a simplified ignition coil with an inductance of 0.005 henries.

That's five millihenries.

Suppose three amperes are flowing through it.

### Experiment A — Interrupt the current slowly

The current falls from three amperes to zero in one hundredth of a second.

\[
V=0.005\times\frac{3}{0.01}
\]

\[
\boxed{V=1.5\text{ volts}}
\]

Nothing particularly impressive.

### Experiment B — Interrupt it quickly

Now suppose the same current falls to zero in one hundred-thousandth of a second.

\[
V=0.005\times\frac{3}{0.00001}
\]

\[
\boxed{V=1,500\text{ volts}}
\]

Same coil.

Same initial current.

Same initial stored energy.

**One thousand times the voltage, simply because the current changed one thousand times faster.**

These are illustrative calculations, not specifications for your Jawa. In a real ignition circuit, capacitance, resistance, magnetic coupling and electrical breakdown affect the actual voltage waveform.

But the principle is real.

And notice something about the mathematics: there is a division by time.

That means the relationship is inversely proportional.

If you halve the interruption time while keeping everything else the same, you double the induced voltage.

You've just used a mathematical relationship that appears throughout engineering.

---

## 5. Back to your Jawa

Let's look at the basic principle of a conventional breaker-point ignition system.

```text
       Current flowing
              │
              ▼
      Primary winding
        ((((((((((
              │
       Magnetic field
        stores energy
              │
              ▼
       Contacts open
              │
              ▼
       Current changes
           rapidly
              │
              ▼
      Magnetic field
         collapses
              │
              ▼
       High voltage
     in secondary winding
              │
              ▼
          SPARK PLUG
              ⚡
```

The ignition coil also behaves as a transformer.

It contains two electrically coupled windings:

- A **primary winding**, with relatively few turns of thicker wire.
- A **secondary winding**, with many more turns of thinner wire.

Both experience a changing magnetic flux through their shared magnetic core.

In a simplified ideal transformer model:

\[
\frac{V_s}{V_p}=\frac{N_s}{N_p}
\]

Where \(N\) represents the number of turns of wire.

Imagine the primary winding has 200 turns and the secondary winding has 20,000.

That's a ratio of 100 to 1.

If the changing magnetic field induces 150 volts across the primary winding, the ideal corresponding secondary voltage would be:

\[
150\times100=15,000\text{ volts}
\]

That's enough to explain how an ignition system can produce a spark across an air gap.

The real output depends on several factors, including the spark plug gap, cylinder pressure and condition of the insulation.

Your Jawa's magneto-based ignition has differences from a conventional battery-fed system, but the fundamental induction principles still apply.

[Source: OpenStax University Physics — Transformers](https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers)

[Source: HELLA Technical Information — Ignition coil testing and troubleshooting](https://www.hella.com/techworld/uk/Technical/Car-electronics-and-electrics/ignition-coil-2886/)

---

## 6. Why doesn't this create free energy?

Here's where a good mechanic should become suspicious.

If we can generate thousands of volts from a small electrical supply, why can't we use this principle to produce unlimited electricity?

Because **voltage is not energy**.

The energy stored in a magnetic field of an ideal linear inductor is:

\[
E=\frac{1}{2}LI^2
\]

Let's use our previous example.

\[
E=\frac{1}{2}\times0.005\times3^2
\]

\[
E=0.0225\text{ joules}
\]

Or 22.5 millijoules.

That's the energy available from the magnetic field in our simplified example.

Generating a higher voltage doesn't magically increase that stored energy.

Instead, it changes how the energy can be delivered.

Think of a gearbox:

| Gearbox | Ignition transformer |
|---|---|
| Can multiply torque | Can multiply voltage |
| Trades rotational speed for torque | Trades current for voltage |
| Cannot create energy | Cannot create energy |
| Has mechanical losses | Has electrical and magnetic losses |

This is a connection between mechanical and electrical engineering that I want you to keep.

A transformer is, in some respects, the electrical equivalent of a gearbox.

The analogy isn't perfect, but it gives you a useful mental model.

[Source: OpenStax University Physics — Energy in a Magnetic Field](https://openstax.org/books/university-physics-volume-2/pages/14-3-energy-in-a-magnetic-field)

---

## 7. The component that suddenly makes more sense

Now think about the little condenser fitted alongside the breaker points on an old motorcycle.

You probably already know that a faulty condenser can cause excessive sparking across the points.

But why is there sparking across them in the first place?

You now have enough knowledge to work it out.

When the points open, the primary winding resists the sudden reduction in current.

It generates a voltage.

At the very first moment of separation, the distance between the contacts is extremely small.

That voltage may therefore be enough to electrically break down the air between them.

An arc forms.

And that arc is a problem because it allows current to continue flowing through the very circuit that you are trying to interrupt.

It also damages the contact surfaces.

The condenser — an old name for a capacitor — provides a temporary alternative path for current while the contacts separate. It limits the initial rate at which voltage rises across the points and helps prevent a destructive arc.

The coil and condenser then interact electrically, helping produce the rapid magnetic-field change needed for effective ignition.

So that little component isn't merely protecting the points.

**It's part of the electrical process that creates a useful spark somewhere else.**

A spark in the wrong place can weaken the spark in the right place.

That's quite elegant engineering.

---

## 8. A connection to a problem you've actually had

You once asked me why your Jawa could start cold but die after about ten minutes.

Let's revisit that symptom from today's perspective.

Suppose an ignition coil contains damaged insulation between adjacent turns of wire.

When cold, the insulation might still perform adequately. As the coil heats up, a fault might become apparent.

An internal short between turns can affect the coil's inductance, magnetic behaviour and ability to generate sufficient secondary voltage.

Alternatively, damaged insulation might allow high voltage to escape internally.

The motorcycle could behave something like this:

| Condition | Behaviour |
|---|---|
| Cold engine | Starts normally |
| After several minutes | Occasional misfires |
| Fully warmed | Engine stops |
| Immediately afterwards | Difficult or impossible to restart |
| After cooling | Starts again |

This doesn't establish that your ignition coil is faulty. A failing condenser, a fuel supply restriction, a blocked tank vent and other faults could produce similar symptoms.

But here's the interesting diagnostic detail.

### A spark outside the cylinder doesn't necessarily mean you have a spark inside it.

Why?

Because the electrical breakdown voltage of a gas depends partly on its pressure.

Under normal engine operating conditions, a compressed air-fuel mixture generally requires a higher voltage to initiate a spark than the same plug gap exposed to atmospheric pressure.

A weakened ignition system might produce a perfectly visible spark with the plug removed but fail under compression.

That is why an apparently successful visual spark test doesn't completely eliminate ignition as the cause of a fault.

This connects today's electromagnetic theory to gas physics and practical diagnosis.

[Source: DENSO — Spark plug basic knowledge and ignition principles](https://www.denso.com/global/en/products-and-services/automotive-service-parts-and-accessories/plug/basic/)

Incidentally, ignition voltages can cause electric shock. Use an appropriate ignition tester rather than holding a plug or exposed lead, and keep sparks away from fuel vapour.

---

## 9. Where else you'll encounter today's principle

Once you understand inductance, you'll start recognising it in places that appear to have nothing to do with old motorcycles.

### Automotive relays

Many relays have a diode connected across their coil.

When the relay is switched off, its collapsing magnetic field can produce a voltage spike capable of damaging electronic components.

The diode provides a safe path for the remaining current.

It's called a **flyback diode**.

### Fuel injectors

Many fuel injectors use electromagnetic coils. Their control circuits must manage the voltage generated when the current is interrupted.

How quickly that current falls can influence how quickly an injector closes.

### Electric motors

A rotating motor generates a voltage opposing its electrical supply, known as back electromotive force.

It's another manifestation of electromagnetic induction, although the changing magnetic flux is produced by motion rather than simply interrupting current.

### Electronics

Certain electronic power converters deliberately store energy in magnetic fields and release it at a different voltage.

The same broad physical family of phenomena that makes your 1978 motorcycle fire its spark plug helps modern power supplies operate.

---

## 10. The deeper lesson

Today's article wasn't really about ignition coils.

It was about something more fundamental:

**A system can behave very differently during a transition than it does in a steady state.**

Consider these examples.

| System | Steady condition | Sudden change |
|---|---|---|
| Water pipe | Ordinary water pressure | Water hammer |
| Ignition coil | Current flowing | High-voltage pulse |
| Moving car | Constant velocity | Large forces during sudden braking |
| Loaded spring | Stored mechanical energy | Rapid release of energy |

Engineers call these temporary behaviours **transients**.

A machine might comfortably withstand years of steady operation but be destroyed by a transient lasting a fraction of a millisecond.

The next time you look at a mechanical or electrical system, don't just ask:

*"What happens when it's running?"*

Also ask:

*"What happens during the instant it starts, stops or changes?"*

That's a question that separates knowing how to operate a machine from understanding how to design one.

---

# Your knowledge test

Try to answer without scrolling back up. You don't need perfect technical vocabulary — I'm testing your understanding.

### Question 1 — Mathematical understanding

An ignition coil produces an induced voltage of 200 V when its current falls to zero in 0.004 seconds.

The same initial current now falls to zero in 0.001 seconds. The inductance remains unchanged.

**What induced voltage will it produce according to our simplified model?**

### Question 2 — Physical understanding

An ideal inductor has a steady current of 4 A flowing through it. The current is no longer increasing or decreasing, and its inductance is constant.

What voltage is being generated by self-induction at that moment?

- A) 0 V
- B) 4 V
- C) A voltage determined solely by the inductance
- D) An infinitely large voltage

### Question 3 — Practical application

A motorcycle's ignition system can produce a maximum of 8,000 V.

Its spark plug requires 4,000 V to fire in atmospheric air but 11,000 V to fire inside the compressed cylinder.

Assuming everything else is working correctly, which result would you expect?

- A) The plug sparks both inside and outside the cylinder.
- B) The plug sparks outside the cylinder but not inside it.
- C) The plug sparks inside the cylinder but not outside it.
- D) The plug doesn't spark in either condition.

---

**Reply with your three answers.** I'll use them to assess which parts have become independent knowledge and which still need scaffolding.

### Learning record — Day 1

| Area | Status |
|---|---|
| Carburettor construction and maintenance | Already independently capable |
| Practical mechanical knowledge | Established starting point |
| Electromagnetic induction | Introduced today |
| Inductance and rate of change | Awaiting assessment |
| Magnetic energy storage | Introduced today |
| Electrical and mechanical analogies | Introduced today |
| Transient behaviour | Introduced today |
| Applying physics to fault diagnosis | Awaiting assessment |

I'll keep moving between fields as we progress. You won't necessarily get another engineering article tomorrow just because you're studying mechanics.

The long-term objective is for you to be able to walk into a workshop, a laboratory, a business meeting or a discussion about an unfamiliar subject and have enough underlying knowledge to start figuring things out for yourself.
