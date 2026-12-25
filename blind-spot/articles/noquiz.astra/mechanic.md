I really like this idea. We're going to build something like a personal, evolving textbook, except that **you are the curriculum.**

I'll use Vygotsky's [zone of proximal development](https://www.simplypsychology.org/zone-of-proximal-development.html) as the guiding principle. That means working in the space between what you can already do independently and what you can't quite do yet without some help.

Based on what I know about you, I think your practical mechanical understanding is a particularly good starting point. You can already strip a carburettor, you've read your Jawa's workshop manual, and you're getting hands-on experience at school. That gives us opportunities to explore surprisingly advanced ideas without starting from scratch.

But we won't stick to mechanics. We'll branch into physics, mathematics, psychology, economics, biology, engineering, philosophy, history and other subjects, often through connections you might not expect.

### How our daily articles will work

- **One main idea** that's just beyond your current understanding.
- **A real-world case** that makes the idea worth learning.
- **Connections between subjects**, so your knowledge becomes a network rather than a collection of facts.
- **Thinking challenges** that require reasoning rather than memorisation.
- **Checkable sources** for the important claims.
- **Adaptive difficulty** based on your answers, including where you struggle and where you surprise me.

I'll keep a running record of what we've covered and what you've demonstrated you understand, using the conversation and memory available to me. We won't repeat lessons unnecessarily, although we will reuse knowledge in new situations.

One practical limitation: I can't independently initiate a new conversation or deliver an article automatically each morning from here. But whenever you come back, even if you just write **“Today's article”**, we can continue the series.

Let's begin.

---

# The Moving Edge — Day 1
## Why ten minutes can tell you more than a workshop manual

**Friday, 25 December 2026**

*Fields: Mechanical engineering · Physics · Mathematics · Scientific reasoning*

**Reading time:** 8 minutes  
**Difficulty:** 🟩🟩🟩⬜⬜  
**Today's new concept:** Dynamic equilibrium and the diagnosis of hidden variables.

---

## 1. A familiar problem, viewed differently

You once asked me why your grandfather's 1978 Jawa 50 starts when cold but dies after approximately ten minutes.

Today, we're going to use that problem to learn something considerably bigger than how to repair a moped.

Imagine two mechanics examining the same machine.

**Mechanic A says:**

> “It's probably the carburettor. Let's clean it and see what happens.”

**Mechanic B asks:**

> “What physical quantity is changing during those ten minutes?”

That second question is extraordinarily powerful.

The engine works initially. Something then changes. Eventually, that change becomes significant enough to prevent the engine from running.

What could be changing?

- The temperature of the ignition coil.
- The electrical resistance of a component.
- The pressure inside the fuel tank.
- The quantity of petrol in the float chamber.
- The clearance between two expanding metal components.
- The temperature of the cylinder.

Notice that **time itself isn't necessarily causing the failure.**

Time is allowing something else to change.

That distinction is the beginning of a powerful form of scientific reasoning.

---

## 2. The invisible problem inside a fuel tank

Let's examine one possible explanation: a restricted fuel tank vent.

This is an illustration, not a conclusion about what's actually wrong with your Jawa.

You already understand how a carburettor works mechanically. So let's look at something you can't see while dismantling one: pressure.

Imagine your fuel system simplified like this:

```text
             Outside air
                  ↓
             Tank vent
          ┌───────┴───────┐
          │      AIR      │
          │               │
          │~~~~~~~~~~~~~~~│
          │    PETROL     │
          └───────┬───────┘
                  │
               Fuel tap
                  │
                  ↓
          ┌───────────────┐
          │ Float chamber │
          └───────┬───────┘
                  ↓
                Engine
```

As petrol leaves the tank, something must replace the volume it occupied.

Normally, outside air enters through the tank's ventilation system.

But what happens if that ventilation becomes blocked?

As petrol leaves, the trapped air above it expands. Its pressure decreases, assuming approximately constant temperature and ignoring petrol vapour effects for the moment.

Eventually, the lower pressure inside the tank opposes the pressure created by the weight of the petrol.

Fuel flow slows down.

The engine may continue running for a while because there's still petrol in the carburettor's float chamber.

Then it begins to hesitate.

Then it dies.

After standing for a while, a partially restricted vent might allow enough air to enter for the engine to start again.

All this could happen with a perfectly clean carburettor.

### The surprising part

It doesn't take an enormous pressure difference to interfere with gravity-fed fuel delivery.

We can calculate approximately how little is required.

---

## 3. A little physics that could make you a better mechanic

There's an equation for the pressure produced by a column of liquid:

\[
P=\rho gh
\]

Where:

| Symbol | Meaning | Example value |
|---|---|---:|
| \(P\) | Pressure | What we're finding |
| \(\rho\) | Density of petrol | 740 kg/m³ |
| \(g\) | Gravitational acceleration | 9.81 m/s² |
| \(h\) | Vertical height of fuel above the outlet | 0.25 m |

Let's suppose the fuel surface is 25 centimetres above the carburettor inlet.

These are illustrative values, not measured Jawa specifications.

We get:

\[
P=740\times9.81\times0.25
\]

\[
P\approx1815\text{ Pa}
\]

That is approximately **1.8 kilopascals**.

Normal atmospheric pressure at sea level is approximately 101.3 kilopascals.

Now let's use those percentages you were working on for your maths test.

\[
\frac{1.815}{101.3}\times100\approx1.79\%
\]

A pressure reduction inside the fuel tank of less than **2% of atmospheric pressure** could theoretically cancel the entire gravity-driven pressure difference in this example.

That's all.

Not a powerful vacuum. Not something that would visibly crush the tank.

Just a small pressure difference.

Real fuel systems also involve flow resistance, fuel vapour, changing fuel levels and other complications, but the underlying physics remains.

**You've just used school percentages to understand a potential engine failure.**

### Stop and think

Suppose the fuel tank is nearly empty and the vertical distance between the remaining fuel surface and the carburettor inlet is only half as large.

Would a blocked vent become more or less capable of interrupting fuel delivery through the pressure mechanism we just examined?

Try to explain why before reading further.

---

## 4. The mathematics of things running out

Now we're going to introduce today's most important idea.

Imagine that the float chamber contains 20 millilitres of usable petrol.

The engine consumes 30 millilitres per minute.

Because of a restriction, the fuel system supplies only 28 millilitres per minute.

Will the engine run?

Yes.

Will it continue running indefinitely?

No.

Every minute, it loses a net quantity of:

\[
30-28=2\text{ ml}
\]

So the available fuel changes like this:

| Time | Usable fuel remaining |
|---:|---:|
| 0 minutes | 20 ml |
| 1 minute | 18 ml |
| 2 minutes | 16 ml |
| 4 minutes | 12 ml |
| 6 minutes | 8 ml |
| 8 minutes | 4 ml |
| 10 minutes | 0 ml |

And there's our ten-minute failure.

These are invented figures for demonstrating the principle, not the measured consumption or float-chamber capacity of your Jawa. An actual engine could begin running poorly before the chamber was empty.

But look at the important discovery:

**The underlying problem existed from the very first second. The symptoms appeared ten minutes later.**

This is called a **stock-and-flow model**.

A *stock* is an accumulated quantity.

A *flow* is something that increases or decreases that quantity over time.

```text
       INFLOW                 OUTFLOW

      28 ml/min              30 ml/min
          │                      ↑
          ↓                      │
       ┌────────────────────────────┐
       │                            │
       │       STOCK: 20 ml         │
       │                            │
       └────────────────────────────┘

           Net change: −2 ml/min
```

The general rule is:

\[
\text{Rate of change}=\text{Inflow}-\text{Outflow}
\]

If inflow and outflow are equal, the quantity remains constant even though material is constantly moving through the system.

This is a form of **dynamic equilibrium**, or more precisely in this engineering example, a steady state.

It's one of the most useful ideas in science.

And you've just taken your first step towards understanding differential equations, a branch of mathematics used extensively by engineers and scientists.

You don't need to know calculus yet to understand what those equations describe.

---

## 5. A carburettor, a bank account and your body have something in common

The boundaries between school subjects are more artificial than you might think.

Consider these systems:

| System | Stock | Inflow | Outflow |
|---|---|---|---|
| Carburettor | Petrol | Fuel supply | Engine consumption |
| Bank account | Money | Income | Spending |
| Battery | Stored charge | Charging current | Discharging current |
| Human body | Stored energy | Food energy | Energy expenditure |
| Reservoir | Water | Rivers and rain | Drainage and evaporation |
| Engine | Thermal energy | Heat generated | Heat dissipated |
| Workshop | Unfinished repairs | Incoming jobs | Completed jobs |

The systems look completely different.

Their underlying mathematics can be remarkably similar.

Take an engine cooling system.

An engine generates heat while operating. At the beginning, when it's cold, it usually generates heat faster than it loses it.

Its temperature rises.

As the temperature difference between the engine and its surroundings increases, it generally becomes better at transferring heat away.

Eventually, under stable operating conditions, heat generation and heat loss may balance.

The engine reaches a steady operating temperature.

```text
Temperature
    ↑
    │                   ───────────
    │              ─────
    │          ────
    │       ───
    │     ──
    │   ──
    │ ──
    └──────────────────────────────→ Time
```

The engine hasn't stopped generating heat.

It's losing heat at approximately the same rate as it's generating it.

Now consider what happens when dirt blocks cooling fins or airflow is reduced.

You haven't necessarily increased the amount of heat being generated. You've reduced one of the outflows.

The new equilibrium temperature might be dangerously high.

Or the engine might suffer damage before it reaches equilibrium at all.

### A connection to floorball

Think about yourself as a goalkeeper during an intense match.

Your muscles produce heat continuously. Your body transfers heat to the environment through several mechanisms, including sweat evaporation.

Goalkeeper equipment can restrict some of those mechanisms.

You and an air-cooled Jawa have a surprisingly similar engineering problem: generating useful mechanical activity while preventing excessive accumulation of thermal energy.

The biology is more complicated, of course. Your body actively regulates itself.

But the energy accounting still applies.

---

## 6. How scientists distinguish between competing explanations

Let's return to the Jawa.

We have several possible explanations for an engine that dies after warming up.

| Hypothesis | Hidden quantity changing |
|---|---|
| Restricted tank ventilation | Tank pressure |
| Restricted fuel supply | Float-chamber fuel level |
| Heat-sensitive ignition fault | Temperature and electrical behaviour |
| Mechanical expansion problem | Component dimensions and clearances |
| Excessive heating | Thermal energy |

All of these could potentially produce similar symptoms.

So how do we choose between them?

Not by choosing whichever explanation sounds most convincing.

We design an observation or experiment for which the explanations predict **different results**.

This is known as discriminating between hypotheses.

For example:

| Observation | What it might suggest |
|---|---|
| The failure appears sooner under greater engine load | Fuel demand or heat generation may be involved |
| Fuel flow gradually decreases during a controlled workshop test | A fuel supply restriction becomes more plausible |
| A suitable ignition tester shows loss of spark when hot | A heat-sensitive ignition fault becomes more plausible |
| The engine restarts only after significant cooling | A temperature-dependent fault becomes more plausible |
| The fault occurs much sooner when the engine is already warm | Temperature becomes a stronger candidate |

None of these observations necessarily proves a diagnosis by itself.

The skill is learning how evidence changes the relative likelihood of competing explanations.

For any actual testing involving petrol, ignition or a hot engine, use the correct workshop procedures and appropriate supervision. Never open a hot fuel tank or conduct improvised spark tests near petrol vapour.

### The deeper lesson

A beginner often asks:

> What component is broken?

A more experienced diagnostic technician asks:

> What observation would distinguish between these possible faults?

A scientist asks essentially the same question.

---

# 7. Your challenges

These are the most important part of today's article. They will also help me decide what should come next.

Don't worry about getting everything right. I'm much more interested in your reasoning than your final answers.

### 🟢 Challenge 1 — The fuel shortage

A float chamber has 24 ml of usable fuel.

The engine consumes 35 ml/min, but a partially blocked fuel filter allows only 32 ml/min through.

**How long will the engine theoretically run before using up the available fuel?**

Then suppose you reduce the throttle and consumption falls to 29 ml/min.

**What happens to the fuel level now? What eventually prevents the chamber from overflowing?**

---

### 🟡 Challenge 2 — The electrical connection

A car has a battery with 40 ampere-hours of available charge.

While driving, the car's electrical systems consume 25 amperes, but a faulty alternator supplies only 20 amperes.

Assume constant currents and ideal battery behaviour.

**A.** Is the battery charging or discharging?

**B.** How long would it theoretically take to exhaust those 40 ampere-hours?

**C.** Why might switching on the headlights make the car fail sooner, even though there's nothing wrong with the headlights?

**D.** What real-world assumptions make this calculation too optimistic?

---

### 🟠 Challenge 3 — Become the diagnostician

Imagine I give you two identical mopeds with apparently identical symptoms.

- **Moped A** has a restricted fuel supply.
- **Moped B** has an ignition component that fails when it reaches a particular temperature.

Both start normally when cold.

Both stop after ten minutes.

Both restart after being left alone.

You're not allowed to replace any parts simply to see what happens.

**What observations or controlled workshop tests would you use to distinguish between them?**

Try to come up with at least two, and explain what findings you would expect for each moped.

---

### 🔴 Challenge 4 — The engineer's question

This one is deliberately harder.

An engine produces 500 watts of waste heat.

When the engine is at 60°C, it loses 300 watts to its surroundings.

When it's at 100°C, it loses 500 watts.

When it's at 140°C, it loses 700 watts.

Assume the surrounding conditions stay constant.

1. What temperature will the engine eventually approach?
2. What happens if it starts at 140°C?
3. What happens if its heat production suddenly increases to 600 watts?
4. Can you estimate its new equilibrium temperature, assuming heat loss changes linearly with temperature?
5. Why does the engine naturally tend towards that equilibrium rather than away from it?

That final question leads into an important concept called **negative feedback**, which we'll explore properly in a future article.

---

# 8. Sources and further reading

These are real educational and technical resources you can use to check today's ideas or explore them further.

### Physics and fluid mechanics

- **[OpenStax — Fluids, Density, and Pressure](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure)**  
  The physical principles behind \(P=\rho gh\), liquid pressure and density.

- **[OpenStax — Measuring Pressure](https://openstax.org/books/university-physics-volume-1/pages/14-2-measuring-pressure)**  
  Atmospheric pressure, absolute pressure and pressure differences.

- **[OpenStax — Fluid Dynamics](https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics)**  
  Flow rates, conservation of mass and the continuity equation.

- **[OpenStax — Relating Pressure, Volume, Amount, and Temperature: The Ideal Gas Law](https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law)**  
  The relationship between gas volume and pressure, including Boyle's law.

### Engineering and systems thinking

- **[MIT OpenCourseWare — Introduction to System Dynamics](https://ocw.mit.edu/courses/15-871-introduction-to-system-dynamics-fall-2013/)**  
  University-level material covering stocks, flows, feedback and dynamic behaviour. Don't worry if parts seem advanced. We've already introduced one of its central ideas today.

- **[OpenStax — Mechanisms of Heat Transfer](https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer)**  
  Conduction, convection and radiation, with the physics behind cooling and heating.

### Scientific reasoning

- **[Stanford Encyclopedia of Philosophy — Scientific Method](https://plato.stanford.edu/entries/scientific-method/)**  
  A deeper exploration of experiments, hypotheses, evidence and how scientific knowledge is established.

You don't need to read all of these. They're there so you can investigate rather than simply trust me.

---

# 9. Your developing knowledge map

I'll use a distinction between **knowledge introduced** and **knowledge demonstrated**. Reading something once isn't the same as mastering it.

| Knowledge or skill | Current assessment |
|---|---|
| Carburettor dismantling and cleaning | Independently demonstrated through your experience |
| Using technical workshop documentation | Established familiarity |
| Basic percentages | Previously practised |
| Hydrostatic pressure | Introduced today |
| Net flow and accumulation | Introduced today |
| Dynamic equilibrium | Introduced today |
| Distinguishing competing hypotheses | Introduced today |
| Mathematical modelling of physical systems | Introduced today |
| Negative feedback | Previewed |
| Differential equations | Future territory |

Your answers will help me update this rather than assuming you've mastered everything I've explained.

---

## One idea to take away today

If you remember only one thing from this article, make it this:

> **When a problem appears after a delay, look for something that has been accumulating, disappearing or changing during that delay.**

Sometimes it's heat. Sometimes it's pressure. Sometimes it's electrical charge, mechanical wear, debt, fatigue or even stress.

The visible failure may be the final moment of a process that began much earlier.

Once you start looking at the world this way, you'll notice these processes everywhere.

---

**For your reply, I'd like you to attempt the four challenges in your own words, even if some answers are guesses.** You can use a calculator. If you're stuck, tell me exactly where your reasoning stops rather than looking up the answer.

That point where your reasoning stops is particularly valuable to me.

It's the edge we're trying to move.
