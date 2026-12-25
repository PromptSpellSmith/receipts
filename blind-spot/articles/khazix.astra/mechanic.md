I like this idea. Let's make it a long-term project called **The Moving Edge** — a daily article designed to make you a little more capable of understanding the world than you were yesterday.

I'll use Vygotsky's *zone of proximal development* as the guiding principle: the space between what you can already do independently and what you can do with a little guidance.

From what I know about you, you're already comfortable with practical mechanical work. You can strip and clean a carburettor, you've read your Jawa's workshop manual cover to cover, and you're developing your mathematical skills. That gives us an excellent starting point for exploring more advanced ideas.

We won't stick exclusively to mechanics. We'll gradually explore physics, psychology, engineering, economics, biology, mathematics, history, philosophy and other fields, building connections between them.

### How our daily articles will work

- **Start with something familiar** and introduce something just beyond it.
- **Use real situations** rather than isolated textbook definitions.
- **Make you think before revealing explanations.**
- **Connect different fields** so you can transfer knowledge between them.
- **Provide genuine, checkable sources** for the key ideas.
- **Finish with three diagnostic questions** with definite answers.
- **Adapt future articles** according to your answers and demonstrated understanding.

I'll keep track of the ground we've covered in our conversation and avoid repeating lessons you've mastered.

One practical limitation: I can't independently send you a message every morning from this chat. But whenever you come back, just say **“Today's article”**, and we'll continue from where we left off.

Let's begin.

---

# THE MOVING EDGE — DAY 1
## Why a machine can work perfectly for ten minutes before failing

*25 December 2026 · 7-minute read*

**Fields:** Mechanical engineering, mathematics, systems thinking, medicine  
**Difficulty:** ★★☆☆☆ — familiar territory with a new layer of thinking  
**New concept:** Stocks, flows and delayed failure

---

### 1. A mystery in your workshop

Let's return to something you've encountered with your grandfather's 1978 Jawa 50.

You start the engine cold.

It runs.

Five minutes pass. Everything seems fine.

Eight minutes. Still running.

Ten minutes. The engine begins losing power and eventually dies.

You leave it alone for a while. It starts again.

Your instinct might be to investigate something that changes as the engine warms up:

- An ignition coil failing when hot.
- A faulty condenser.
- An incorrect fuel mixture.
- A developing air leak.

These are reasonable hypotheses.

But here's something worth thinking about.

**Could a fault that exists from the very first second produce absolutely no noticeable symptoms until ten minutes later?**

Even if the faulty component itself doesn't change at all?

The answer is yes.

Understanding why will introduce you to a principle used by engineers, doctors, economists and scientists studying climate change.

---

## 2. The invisible countdown inside a carburettor

You already know what a float chamber does, so we won't spend time going through the basic construction of a carburettor.

Instead, imagine we've measured the following on a hypothetical engine:

| Measurement | Value |
|---|---:|
| Usable fuel in the float chamber before starvation | 20 ml |
| Maximum fuel supply from the tank | 18 ml/min |
| Fuel consumption while riding | 20 ml/min |

These are illustrative numbers, not factory specifications for your Jawa.

Perhaps the fuel tap is partially obstructed, the fuel filter is restricted or there's a problem with tank ventilation.

Whatever the cause, fuel is arriving slightly more slowly than the engine is consuming it.

```text
          FUEL TANK
              │
              │ 18 ml/min
              ▼
       ┌──────────────┐
       │              │
       │ FLOAT BOWL   │
       │    20 ml     │
       │              │
       └──────────────┘
              │
              │ 20 ml/min
              ▼
            ENGINE
```

Before reading further, try to calculate how long the engine can run before exhausting that usable reserve.

Don't overcomplicate it.

### The calculation

Every minute:

- 18 ml enters the chamber.
- 20 ml leaves the chamber.
- The chamber loses 2 ml.

Therefore:

\[
\text{Time until starvation}=\frac{20}{20-18}
\]

\[
=\boxed{10\text{ minutes}}
\]

Here's what happens inside the chamber in our simplified model:

| Time | Usable fuel remaining |
|---:|---:|
| 0 minutes | 20 ml |
| 2 minutes | 16 ml |
| 4 minutes | 12 ml |
| 6 minutes | 8 ml |
| 8 minutes | 4 ml |
| 10 minutes | 0 ml |

The important discovery is that **the fault was present from the beginning. The symptoms were delayed because the system contained a reserve.**

The engine didn't necessarily develop a fault after ten minutes.

It might have spent ten minutes using up its ability to compensate for an existing fault.

Real carburettors are more complicated: falling fuel levels can affect the mixture before the usable reserve is exhausted. Nevertheless, the underlying principle remains valid.

---

## 3. You've just discovered a fundamental law of systems

In a field called **systems thinking**, we distinguish between two things.

### A stock

An accumulated quantity of something at a particular moment.

Examples:

- Fuel inside a float chamber.
- Money in a bank account.
- Energy stored in a battery.
- Water in a reservoir.
- Carbon dioxide in the atmosphere.

### A flow

The rate at which something enters or leaves a stock.

Examples:

- Millilitres per minute.
- Crowns per month.
- Litres per second.
- Tonnes per year.

The distinction matters enormously.

A stock tells you **where you are**.

A flow tells you **where you're heading**.

The fundamental relationship is:

\[
\boxed{\text{Rate of change}=\text{Inflow}-\text{Outflow}}
\]

Or, when the rates are constant:

\[
\text{New stock}=\text{Old stock}+(\text{Inflow}-\text{Outflow})\times\text{Time}
\]

This is one of the ideas underlying calculus — a branch of mathematics you may encounter later in your education.

And you've just understood its foundation using a carburettor.

---

## 4. Why a 5% improvement can double the operating time

Let's make things more interesting.

Imagine you clean a partially blocked fuel tap.

You've improved the fuel supply from 18 ml/min to 19 ml/min.

That's an improvement of only:

\[
\frac{19-18}{18}\times100\approx5.56\%
\]

Not particularly impressive, right?

Now calculate the new running time.

\[
\frac{20}{20-19}=20\text{ minutes}
\]

**A 5.56% improvement in fuel supply has produced a 100% increase in running time.**

Look at what happens as we approach the required fuel supply.

| Maximum fuel supply | Fuel deficit per minute | Time until starvation |
|---:|---:|---:|
| 10 ml/min | 10 ml | 2 min |
| 15 ml/min | 5 ml | 4 min |
| 16 ml/min | 4 ml | 5 min |
| 18 ml/min | 2 ml | 10 min |
| 19 ml/min | 1 ml | 20 min |
| 19.5 ml/min | 0.5 ml | 40 min |
| 19.9 ml/min | 0.1 ml | 200 min |
| 20 ml/min | 0 ml | No starvation from this cause |

Notice something strange?

The closer the supply gets to the consumption rate, the more dramatically the operating time increases.

This is an example of a **nonlinear relationship**.

In a linear relationship, doubling an input doubles the output, assuming direct proportionality.

Here, running time is inversely proportional to the fuel deficit.

That means small changes near a critical boundary can have enormous consequences.

This is one reason why real machines sometimes behave in ways that seem completely disproportionate to the repairs you've made.

---

## 5. Now imagine you're a doctor

Let's leave the workshop.

A patient has an internal injury and is losing blood. Initially, their blood pressure appears relatively normal.

Does that mean everything is fine?

No.

The human body has compensating mechanisms. It can increase heart rate and constrict blood vessels to help maintain blood pressure despite blood loss.

For a while, those mechanisms may conceal the seriousness of the situation.

Eventually, compensation becomes insufficient, and the patient's condition can deteriorate rapidly.

The medical term for this kind of circulatory failure due to blood loss is **haemorrhagic shock**.

Compare the two systems:

| Motorcycle | Human body |
|---|---|
| Fuel reserve | Circulating blood volume |
| Insufficient fuel supply | Blood loss exceeding replacement |
| Engine initially runs normally | Blood pressure may initially appear normal |
| Reserve becomes insufficient | Compensation becomes insufficient |
| Engine loses power | Circulation becomes inadequate |

The mechanisms are different, and human physiology is considerably more complicated than our fuel model. But the underlying pattern is similar.

**A system can appear healthy while moving steadily towards failure.**

That's an idea worth remembering throughout your life.

---

## 6. Now imagine you're running a business

Suppose that one day you own a small vehicle repair workshop.

You have 120,000 Kč in your business account.

Every month:

- Customers pay you 85,000 Kč.
- Premises, equipment, wages, parts and other expenses cost you 90,000 Kč.

You still have plenty of money in the account.

You can pay everyone's wages. You can buy replacement parts. You can keep the lights on.

But are you running a financially sustainable business?

Let's calculate your monthly deficit.

\[
90,000-85,000=5,000\text{ Kč}
\]

And your financial survival time:

\[
\frac{120,000}{5,000}=24\text{ months}
\]

In business, this is called **cash runway**.

You've essentially used the same calculation three times now, despite moving from a motorcycle to systems mathematics and then to business finance.

The ability to recognise the same underlying structure in completely different situations is called **transfer of learning**.

It's one of the most valuable intellectual skills you can develop.

---

## 7. Back to your Jawa: think like a diagnostic engineer

Let's use this new knowledge to improve how you diagnose a fault.

You have two competing hypotheses:

- **Hypothesis A:** A component in the ignition system fails when it reaches a particular temperature.
- **Hypothesis B:** The float chamber gradually loses fuel because the maximum supply rate is insufficient.

Both hypotheses could explain an engine that runs for ten minutes before stopping.

So how could we distinguish between them?

Instead of immediately replacing components, we make predictions.

| Observation | Restricted fuel supply | Heat-related ignition failure |
|---|---|---|
| Engine lasts longer at low fuel demand | Expected | Possible, but less directly |
| Engine dies sooner under heavy load | Expected | Also possible |
| Fuel level in chamber becomes unusually low | Expected | Not directly explained |
| Spark disappears immediately after failure | Not directly explained | Expected for some ignition faults |
| Engine recovers after a short pause | Possible | Possible |
| Measured fuel delivery is below demand | Strong supporting evidence | Not directly explained |

Notice why the fact that the engine restarts after a pause isn't enough to diagnose it.

During that pause, two things might happen:

1. An electrical component cools down.
2. The float chamber refills.

The same observation is compatible with both explanations.

A good diagnostic test is one that produces **different predicted results depending on which hypothesis is correct**.

That is also how scientists design experiments.

If you investigate this on the actual Jawa, use appropriate workshop procedures and supervision, particularly around petrol, hot engine components and ignition sparks. Never perform an exposed spark test near fuel or fuel vapour.

---

## 8. The idea I want you to remember

Imagine a mechanic who only looks at the present condition of a machine.

He sees an engine running and concludes that everything is working.

A more advanced mechanic asks:

> Is the machine operating sustainably, or is it temporarily consuming a reserve?

That's a much more powerful question.

You can ask it about:

- An alternator that isn't fully charging a battery.
- An engine producing heat faster than its cooling system can remove it.
- A compressed-air tank with a small leak.
- Your personal savings.
- A town's drinking-water supply.
- Your physical recovery between floorball training sessions.
- A country's natural resources.

Whenever you encounter a system that appears stable, try identifying four things:

1. **What is being stored?**
2. **What replenishes it?**
3. **What consumes it?**
4. **What happens when the reserve becomes insufficient?**

You now have a mental tool that can travel far beyond the workshop.

---

## Sources and further reading

These are real sources you can use to check and explore today's concepts.

**1. Encyclopaedia Britannica — Carburetor**  
The operating principle of a carburettor, including fuel delivery and mixture formation.  
[Read the source](https://www.britannica.com/technology/carburetor)

**2. Donella Meadows — Thinking in Systems: A Primer**  
A foundational introduction to stocks, flows, feedback loops, delays and the behaviour of complex systems.  
[Book and author information — The Sustainability Institute archive](https://donellameadows.org/systems-thinking-resources/)

**3. OpenStax — Calculus Volume 1, Section 5.4: Integration Formulas and the Net Change Theorem**  
The formal mathematics behind calculating accumulated quantities from rates of change. Don't worry if some of the mathematical notation is unfamiliar yet.  
[Read the free textbook chapter](https://openstax.org/books/calculus-volume-1/pages/5-4-integration-formulas-and-the-net-change-theorem)

**4. National Library of Medicine — Haemorrhagic Shock**  
A medical explanation of blood loss, compensatory mechanisms and circulatory failure.  
[Read the medical reference](https://www.ncbi.nlm.nih.gov/books/NBK470382/)

**5. National Academies — How People Learn: Learning and Transfer**  
Research into how people apply knowledge learned in one situation to a different situation.  
[Read the chapter](https://www.nationalacademies.org/read/9853/chapter/6)

**6. Lev Vygotsky — Mind in Society (1978)**  
The educational theory behind this daily project, particularly Chapter 6, which discusses the zone of proximal development.  
[Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

---

## Your learning record — Day 1

| Concept | Status |
|---|---|
| Carburettor construction and cleaning | Previously demonstrated |
| Stocks and flows | Introduced today |
| Delayed failure | Introduced today |
| Nonlinear relationships | Introduced today |
| Compensating mechanisms | Introduced today |
| Hypothesis-based diagnosis | Introduced today |
| Transfer of learning | Introduced today |

I'll use your answers below to decide which concepts you've understood and which ones need another layer of guidance. Future articles will move into new territory rather than simply explaining these concepts again.

---

# Your three questions

Try answering without looking back through the article. Show your calculations where appropriate so I can understand how you're thinking, not just whether you got the right number.

### Question 1 — Applying the principle

A motorcycle has 30 ml of usable fuel in its float chamber. The engine consumes 24 ml/min, but a partially blocked fuel tap can deliver only 21.5 ml/min.

**After exactly how many minutes will the usable fuel reserve be exhausted?**

### Question 2 — Understanding nonlinearity

An engine consumes 30 ml/min and has a usable fuel reserve of 40 ml.

Initially, its fuel supply is 26 ml/min.

After a repair, the fuel supply increases to 29 ml/min.

Assuming constant rates, **by what percentage has the engine's running time before fuel starvation increased?**

### Question 3 — Transferring your knowledge

A factory has a compressed-air reservoir containing 180 litres of usable air, measured as equivalent free-air volume.

Its compressor supplies 45 litres per minute.

A pneumatic tool consumes 60 litres per minute for four minutes, followed by one minute during which it consumes nothing. This five-minute cycle repeats continuously. The compressor runs throughout, and the reservoir cannot store more than its initial capacity.

**At exactly what elapsed time, in minutes, will the reservoir first run out of usable air?**
