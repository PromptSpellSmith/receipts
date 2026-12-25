Before choosing your first subject, here are the three I would probably give almost anyone making this request:

1. **Cognitive biases** — why intelligent people make systematically bad decisions.
2. **Compound growth** — how small changes accumulate into surprisingly large outcomes.
3. **Learning how to learn** — how memory, retrieval practice and spaced repetition work.

I'm excluding all three, including closely related subjects.

## How we'll do this

Vygotsky's *zone of proximal development* is the territory between what you can already accomplish independently and what you can accomplish with suitable guidance. The interesting part is that the territory moves.

I'll use what I know about you as a starting point, not a ceiling. You have considerable practical experience with machinery, spatial reasoning, changing physical conditions and consequential decisions. Your interest in baseball statistics also gives us an entry point into some fairly sophisticated mathematics.

I won't mistake your formal education for the limits of your intelligence.

Our daily articles will follow a few rules:

- **Start somewhere familiar, finish somewhere unfamiliar.**
- Introduce genuine technical vocabulary rather than permanently simplifying it away.
- Use questions throughout the article to make you construct part of the explanation yourself.
- Connect fields that don't obviously belong together.
- Provide checkable sources, including original research where appropriate.
- Finish with three objectively answerable comprehension questions.
- Use your answers to determine the difficulty and direction of subsequent articles.

I'll also maintain a learning record in this conversation so we don't unnecessarily revisit things you've mastered.

One practical limitation: I can't independently send you a new article every morning from this chat. But if you come back each day and say **“Today's article”**, I'll continue the sequence using the history available to me.

Let's begin.

---

# Day 1 — Friday, 25 December 2026
# How to cancel a movement before it happens

### From tower cranes to spacecraft, and the mathematics of controlling the future

**Fields:** Mechanical engineering · Applied mathematics · Aerospace engineering  
**Reading time:** 9 minutes  
**New concepts:** Natural frequency, phase, superposition, input shaping

---

## 1. Something your hands might already understand

Imagine watching two crane operators moving identical suspended loads across identical distances under identical conditions.

The first operator reaches the destination quickly but leaves the load swinging. He spends additional time settling it.

The second operator makes a movement that looks slightly unusual to an inexperienced observer. The load arrives almost motionless.

Both operators understand the machine. Both understand the consequences of momentum.

But suppose the second operator is doing something, perhaps without consciously knowing it, that aerospace engineers use to prevent spacecraft from vibrating.

And suppose that what looks like exceptional manual skill can actually be expressed as a mathematical operation.

That's what we're going to investigate today.

This isn't an operating lesson. We'll work with idealised physical models, not procedures to experiment with on a working crane.

## 2. The invisible clock inside a suspended load

Imagine a weight suspended from a rope in a physics laboratory.

Pull it slightly sideways and release it.

It swings away, returns, travels to the other side and eventually completes one full cycle.

The time required for that complete cycle is called its **period**, represented by the letter \(T\).

For an ideal pendulum swinging through a small angle:

\[
T=2\pi\sqrt{\frac{L}{g}}
\]

Where:

- \(T\) is the period in seconds.
- \(L\) is the pendulum length in metres.
- \(g\) is gravitational acceleration, approximately 9.81 m/s².
- \(\pi\) is approximately 3.142.

Before worrying about the calculation, look carefully at what's **missing** from the equation.

The mass of the suspended object.

Under the assumptions of this model, a 50-kilogram weight and a 5,000-kilogram weight suspended at the same length have the same natural period.

Their forces and energies are very different. Their natural timing is not.

Here are some calculated examples:

| Pendulum length | Time for one complete swing cycle |
|---:|---:|
| 1 m | 2.01 seconds |
| 4 m | 4.01 seconds |
| 9 m | 6.02 seconds |
| 16 m | 8.02 seconds |
| 25 m | 10.03 seconds |
| 36 m | 12.04 seconds |
| 49 m | 14.04 seconds |
| 64 m | 16.05 seconds |

There's a mathematical pattern hiding in this table.

Look at the lengths: 1, 4, 9, 16, 25, 36...

They're square numbers.

The corresponding periods increase almost exactly two seconds at a time.

That happens because the period depends on the **square root** of length.

Consequently:

- Double the length and the period increases by approximately 41%.
- Quadruple the length and the period doubles.
- Multiply the length by nine and the period triples.

### Stop and think

Suppose someone tells you that doubling the length of a pendulum doubles the time it takes to swing.

Without doing any calculations, could you now explain why they're wrong?

The important thing here isn't memorising the equation. It's recognising how one physical quantity changes in relation to another.

Scientists call this a **scaling relationship**.

And this particular one is going to matter shortly.

**Source:** [OpenStax, University Physics Volume 1 — Pendulums](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums)

---

## 3. A strange way to eliminate vibration

Imagine a playground swing.

Someone is sitting on it, swinging backwards and forwards.

You want to make the swing travel higher.

You already know that pushing at the right moment helps. Pushing at the wrong moment doesn't.

But consider a different problem.

You want to stop the swing, and you're only allowed to apply a force in one direction.

Can you do it?

Think about that for a moment.

The answer is yes, provided you wait for the appropriate part of the cycle and apply the appropriate amount of force.

The reason is that the effect of a force depends not only on its direction and magnitude, but also on **when it is applied relative to an existing movement**.

This brings us to our second concept.

### Phase

Engineers describe the position within a repeating cycle using something called *phase*.

One complete cycle is represented by 360 degrees.

| Phase | Position in an ideal swing cycle |
|---:|---|
| 0° | Maximum displacement to the right |
| 90° | Passing through the centre towards the left |
| 180° | Maximum displacement to the left |
| 270° | Passing through the centre towards the right |
| 360° | Back at the starting position |

These degrees describe progress through the cycle, not the physical angle of the rope.

Two oscillations separated by half a cycle are **180 degrees out of phase**.

When one is at its positive extreme, the other is at its negative extreme.

And this creates an extraordinary possibility.

---

## 4. When movement plus movement equals stillness

Imagine two separate vibrations acting on the same ideal mechanical system.

They have equal amplitudes and frequencies, but one is half a cycle behind the other.

Their displacements might look like this:

| Time | Vibration A | Vibration B | Combined displacement |
|---:|---:|---:|---:|
| 0 seconds | +10 | −10 | 0 |
| 1 second | +7 | −7 | 0 |
| 2 seconds | 0 | 0 | 0 |
| 3 seconds | −7 | +7 | 0 |
| 4 seconds | −10 | +10 | 0 |
| 5 seconds | −7 | +7 | 0 |
| 6 seconds | 0 | 0 | 0 |
| 7 seconds | +7 | −7 | 0 |
| 8 seconds | +10 | −10 | 0 |

Neither individual contribution is zero.

Yet their combined effect is zero throughout the cycle.

This is called **destructive interference**, and the underlying mathematical principle is called **superposition**.

In a linear system, the response to multiple inputs is the sum of the responses to those inputs individually.

You can express the idea with a surprisingly short equation:

\[
\sin(x)+\sin(x+\pi)=0
\]

Here, \(\pi\) radians represents half a cycle, or 180 degrees.

You don't need to be comfortable with trigonometry yet. Just understand what the equation says:

> Two identical repeating movements, separated by exactly half a cycle, cancel each other.

This is also the basic principle behind active noise-cancelling headphones.

A microphone detects unwanted sound. Electronics generate an opposing sound wave. Under suitable conditions, the combined pressure fluctuations reaching your ear are smaller.

The headphones don't simply block sound.

They produce **more sound to create less sound**.

Now let's return to machinery.

**Source:** [OpenStax, University Physics Volume 1 — Superposition and Interference](https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves)

---

## 5. The engineer's trick: input shaping

Imagine a small laboratory trolley carrying a suspended weight.

A computer controls the trolley's motor.

The computer is instructed to produce a particular change in velocity.

An abrupt change excites the suspended weight's natural oscillation.

An engineer could install a camera, measure the resulting movement and command the motor to compensate.

That would be one solution.

But there's another.

Instead of issuing the original command all at once, the engineer mathematically divides it into two equal contributions, separated by half the natural oscillation period.

In an ideal, undamped, linear model:

- The first contribution produces an oscillation.
- Half a period later, the second contribution produces another oscillation.
- The second oscillation is opposite in phase to the first.
- The residual oscillations cancel.
- The total intended change in velocity is preserved.

The computer hasn't waited for a problem to develop and then corrected it.

It has designed the command so that the problem cancels itself.

This technique is called **input shaping**.

The simplest form is known as a **Zero Vibration (ZV) shaper**.

Conceptually, the original and shaped commands look like this:

```text
Original command

100%   █
       █
       █
       █
       └──────────────────── Time


Shaped command

100%


 50%   █          █
       █          █
       └──────────────────── Time
       0         T/2
```

The bars represent idealised mathematical impulse weights, not actual motor-control settings.

The remarkable part is that both commands have the same total impulse weight. They differ in how that input is distributed through time.

**Timing becomes an engineering tool.**

Real cranes are considerably more complicated than this model. Changing hoist length, structural flexibility, wind, rigging geometry, damping, actuator limits and multiple vibration modes all affect the result. The idealised example is not a safe operating prescription.

### The original research

In 1990, Neil Singer and Warren Seering published a landmark paper:

*Preshaping Command Inputs to Reduce System Vibration.*

They demonstrated a systematic method of modifying commands to reduce residual vibration in flexible mechanical systems.

What you have just learned is the central idea behind that research.

**Source:** [Singer & Seering (1990), Journal of Dynamic Systems, Measurement, and Control — DOI: 10.1115/1.2894142](https://doi.org/10.1115/1.2894142)

---

## 6. What does a tower crane have in common with a spacecraft?

Imagine a satellite with very long, flexible solar panels.

The satellite needs to rotate to point an instrument at a particular location on Earth.

Its attitude-control system initiates the rotation.

The main body turns, but the flexible solar panels bend slightly because of their inertia.

When the main body finishes rotating, the panels may continue vibrating.

That vibration can disturb the satellite's pointing accuracy.

This creates a problem familiar to anyone who moves suspended loads:

**Reaching the intended position is not necessarily the same as finishing the movement.**

The satellite may have to wait for the oscillations to settle before taking a precise measurement.

And waiting can be expensive.

Engineers designing systems like these have several possible approaches:

- Make the structure stiffer.
- Add damping.
- Measure the vibration and actively correct it.
- Modify the original movement command to excite less residual vibration.

That fourth approach is where input shaping becomes relevant.

Look at the relationship between these different machines.

| System | Unwanted oscillation |
|---|---|
| Tower crane | Suspended load sway |
| Spacecraft | Flexible solar panel vibration |
| Industrial robot | Flexible arm vibration |
| 3D printer | Frame and printhead vibration |
| Precision manufacturing machine | Tool or structural vibration |

They look like completely different engineering problems.

At a mathematical level, however, engineers can sometimes describe them using versions of the same equation.

That's one of the most powerful things about mathematics: it allows knowledge discovered in one industry to travel into another.

In fact, modern 3D-printing firmware uses input shaping to reduce visible surface defects associated with machine vibrations. You can read the engineering documentation yourself.

**Source:** [Klipper — Resonance Compensation and Input Shaping](https://www.klipper3d.org/Resonance_Compensation.html)

---

## 7. Two fundamentally different ways to control the world

We're now ready to move beyond mechanical engineering.

Consider two approaches to controlling a system.

### Feedback control

1. Issue a command.
2. Measure what actually happens.
3. Compare it with what you wanted.
4. Correct the difference.

A household thermostat is a simple example.

It measures the temperature, compares it with your setting and adjusts the heating accordingly.

### Feedforward control

1. Understand how the system responds.
2. Predict the consequences of a command.
3. Modify the command in advance to produce the desired result.

Input shaping is a form of feedforward control.

| | Feedback | Feedforward |
|---|---|---|
| Main information | Measured behaviour | Predicted behaviour |
| Correction | Responds to observed deviation | Anticipates a predictable effect |
| Main strength | Can handle unexpected disturbances | Can prevent predictable errors |
| Main weakness | Measurement and response delays | Depends on model accuracy |

Sophisticated machines often use both.

And so do human beings.

### Consider a baseball batter

A pitcher throws a fastball at 150 km/h.

At that speed, the ball travels approximately 41.7 metres per second.

Allowing for the pitcher's release position, it may reach the batter in roughly 0.4 seconds.

The hitter cannot simply wait to see where the ball finishes travelling and then decide how to swing.

He has to predict.

He uses information about the pitcher's release, early ball trajectory, apparent speed and his own experience to prepare a movement before all the information is available.

He can make adjustments as the ball approaches, but the available time eventually becomes too short for further visual corrections to influence the swing.

This is not an example of input shaping specifically. It's an example of the broader problem of combining prediction and feedback under severe time constraints.

The batter, the satellite controller and the crane operator all face versions of the same fundamental challenge:

> How much of the future must I predict because, by the time I can observe it, it will be too late to change it?

**Further reading:**

- [Åström & Murray — Feedback Systems: An Introduction for Scientists and Engineers](https://fbsbook.org/) — a freely available university-level control engineering textbook.
- [Bahill & LaRitz (1984) — Why Can't Batters Keep Their Eyes on the Ball?](https://doi.org/10.1511/1984.5.249) — research into the limitations of visual tracking in baseball.

---

## 8. Where the elegant solution begins to break

Now I want you to find a weakness in what you've learned.

Suppose an engineer designs an input shaper for a mechanical system whose natural period is exactly eight seconds.

The engineer's mathematical model therefore uses a four-second separation between the two contributions.

But the real system has changed.

Its natural period is now ten seconds.

Will the vibrations still cancel perfectly?

No.

Four seconds represents only 40% of the new cycle.

Expressed as phase:

\[
\frac{4}{10}\times360°=144°
\]

The two vibrations are now 144 degrees apart rather than 180 degrees apart.

Some vibration remains.

The engineer's mathematics was correct. The model was wrong for the changed conditions.

This introduces a much deeper concept in engineering.

### Robustness

A control system is described as **robust** if it continues to perform acceptably even when reality differs from the assumptions used to design it.

Engineers have developed more sophisticated input shapers, including Zero Vibration and Derivative (ZVD) shapers, that are less sensitive to certain modelling errors.

The trade-off is that greater tolerance to uncertainty often comes at the cost of additional command duration.

You can therefore build:

- A faster solution that requires a more accurate model.
- A slower solution that tolerates more uncertainty.

Which one is better?

That depends on the cost of waiting, the amount of uncertainty and the consequences of being wrong.

Notice that we've arrived at a question that applies far beyond machinery.

It's relevant to weather forecasting, financial risk, medical treatment, structural engineering and even baseball roster construction.

A strategy that performs perfectly under one exact set of assumptions may be inferior to a strategy that performs reasonably well under a wide range of conditions.

That's the beginning of **robust optimisation**, a subject we may explore separately once you've established the necessary foundations.

---

# What I want you to take away today

If you forget the equations tomorrow, I still want you to retain these four ideas:

1. **Physical systems have natural timing.** Their response depends on the relationship between an external input and that timing.
2. **Two movements can cancel each other.** Under suitable conditions, adding another input can reduce the resulting movement.
3. **Prediction and correction are different forms of control.** Good control systems often combine both.
4. **A perfect solution to an inaccurate model may be a poor solution to the real problem.** Robustness matters.

You've moved today from something you experience physically to a branch of university-level engineering known as **control theory**.

That's the kind of movement I want these articles to produce: from knowledge you've acquired through experience towards abstract principles you can apply in places you've never been.

---

## Learning record — Day 1

| Area | Status |
|---|---|
| Practical mechanical intuition | Existing foundation |
| Pendulum scaling relationships | Introduced |
| Phase and superposition | Introduced |
| Input shaping | Introduced |
| Feedforward versus feedback control | Introduced |
| Robustness | Introduced |
| Independent understanding | Awaiting your answers |

I won't mark something as mastered merely because you've read about it.

If your answers demonstrate that today's material was easy, I'll increase the mathematical and conceptual difficulty. If you understand the physical ideas but struggle with the notation, we'll develop the mathematics without holding back the ideas.

---

# Your three questions

Try answering without scrolling back. They're designed to distinguish understanding from remembering particular sentences.

### Question 1 — Scaling

An ideal pendulum with a length of 9 metres has a natural period of approximately 6 seconds.

Its length is increased to 81 metres, with everything else unchanged.

**What will its approximate natural period be?**

### Question 2 — Phase

Two vibrations have identical frequencies and amplitudes. Each completes one full cycle in 12 seconds.

The second vibration begins exactly 3 seconds after the first.

**How many degrees out of phase are they, and will they completely cancel each other?**

### Question 3 — Transfer of knowledge

An industrial robot has two vibration-reduction systems:

- **System A** uses a mathematical model of its flexible arm to modify movement commands before the arm begins moving.
- **System B** uses a vibration sensor to detect unwanted movement and automatically applies a corrective force.

The robot is fitted with a heavier tool, changing its natural vibration frequency. Neither system is recalibrated.

**Which system is feedforward, which is feedback, and which system's original vibration-cancellation prediction is now directly undermined by the changed natural frequency?**
