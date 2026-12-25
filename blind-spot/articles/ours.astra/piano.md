I rather like the idea of this. Let's make it a continuing private education, rather than a succession of interesting facts.

I'll use Vygotsky's *zone of proximal development* quite deliberately: the territory between what you can understand independently and what you cannot yet understand, but can reach with a little intellectual scaffolding. As you become comfortable with something, I'll gradually remove the scaffolding.

I'll also distinguish between **what you know through experience, what you know explicitly, and what you might never have had occasion to investigate.** After 37 years of tuning pianos, for example, you probably have an extraordinarily sophisticated intuitive understanding of certain physical phenomena without necessarily having encountered their mathematical descriptions. That gap could be fertile ground.

We'll keep a curriculum of what we've covered, your answers, and what seems to come easily or less easily to you. I'll use that to choose subsequent subjects, including subjects apparently unrelated to your profession.

One practical limitation: I can't independently initiate a conversation every morning here. But whenever you say **“Today's article”**, I'll continue the series, using our available conversation history to avoid repetition and adjust the difficulty.

## Before choosing today's subject

The three articles I would be most tempted to give almost anyone making your request are:

1. **Bayesian reasoning:** how to revise your beliefs in light of new evidence.
2. **The reconstructive nature of memory:** why remembering is not the same as retrieving a recording.
3. **Systems thinking:** how feedback loops produce unexpected consequences.

All three are now excluded, along with their immediate neighbours.

Instead, I want to begin with something you have probably done thousands of times, and which physicists took considerably longer to understand than you might imagine.

---

# The Moving Edge
### Article 1 · Friday, 25 December 2026
# The bicycle that shouldn't have stayed upright

*Mechanics, experimental reasoning and the difference between explaining something and identifying its cause.*

**Reading time:** 12 minutes  
**Difficulty:** 3/5  
**Starting point:** Your experience riding a cargo bike  
**Destination:** A surprisingly powerful distinction in experimental science

---

Imagine you're returning from your last tuning appointment of the day. You're riding alongside the Coupure, the road is dry, there's very little traffic, and your cargo bike is moving at a comfortable speed.

You momentarily relax your grip on the handlebars.

The bicycle continues upright.

At walking speed, however, the same bicycle requires considerably more attention. You find yourself making little corrections with the handlebars, some almost imperceptible.

You already know this through your body.

But suppose I asked you to explain, with sufficient precision to convince a sceptical engineer, **why a moving bicycle can remain upright without a rider actively balancing it.**

What would you say?

There are two particularly attractive explanations. Both involve genuine physical phenomena. Both have been taught for generations.

And in 2011, a group of researchers built a bicycle specifically designed to undermine both of them.

It stayed upright.

## 1. The first explanation: the spinning wheel

You may have held a spinning bicycle wheel by its axle. If you try to change its orientation, it behaves rather strangely.

A rotating wheel possesses **angular momentum**. Changing the direction of that angular momentum requires a torque.

This is the basis of gyroscopic behaviour.

It is tempting, therefore, to explain bicycle stability as follows:

- At low speed, the wheels rotate slowly.
- At higher speed, they possess more angular momentum.
- They consequently offer a greater gyroscopic response to changes in orientation.
- The bicycle becomes more stable.

There is real physics here. Gyroscopic effects do influence the behaviour of a bicycle.

But a genuine physical effect is not necessarily the indispensable explanation for the phenomenon we're interested in.

Keep that distinction in mind.

### A connection with your own work

Imagine someone observing that a piano's pitch tends to change during the heating season.

They offer an explanation: the steel strings change length with temperature.

Perfectly real physical phenomenon. Steel does expand and contract with temperature.

But you would immediately want to know what had happened to the humidity, the soundboard, its crown and the resulting string tensions.

The existence of one physically plausible mechanism does not establish that it accounts for the observed behaviour.

In fact, expertise often consists in knowing which perfectly respectable explanations deserve less weight than they initially appear to.

## 2. The second explanation: the shopping trolley

Look at the little swivelling wheels underneath a supermarket trolley.

The point where the wheel touches the floor is generally behind the vertical axis around which the wheel assembly swivels.

That geometric relationship causes a wheel being pulled along to orient itself in the direction of travel.

A bicycle has something comparable, although its steering axis is inclined rather than vertical.

Imagine extending an imaginary line through your bicycle's steering axis until it encounters the ground.

Now compare that point with the point where the front tyre touches the ground.

On an ordinary bicycle, the tyre's contact point is usually behind the first point.

The horizontal distance between them is called **trail**.

```text
                              Direction of travel →

                 Steering axis
                       \
                        \
                         \       Front wheel
                          \         ___
                           \      /     \
                            \    |   ●   |
                             \    \ ___ /
──────────────────────────────C───────A──────── Ground
                              |       |
                              └───────┘
                                Trail

C = tyre's contact point
A = intersection of steering axis with ground

(Schematic, not to scale)
```

Positive trail can contribute to a self-aligning steering tendency.

This gives us another wonderfully satisfying explanation of why bicycles can stabilise themselves. The front wheel, like a trolley wheel, has a geometry that encourages it to steer appropriately as the bicycle moves.

Once again, this is genuine physics.

But is it necessary?

Before reading on, spend a moment designing an experiment in your head.

**How would you establish whether either of these two mechanisms is indispensable to bicycle stability?**

Not whether they exist. Not whether they matter. Whether they are indispensable.

That is a much more demanding question.

## 3. The Dutch-American experiment

In April 2011, five researchers — J. D. G. Kooijman, J. P. Meijaard, Jim M. Papadopoulos, Andy Ruina and A. L. Schwab — published a paper in *Science* with a remarkably direct title:

> A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects

They constructed an experimental bicycle with two rather peculiar characteristics.

### First, they cancelled the gyroscopic effect

Each road wheel was accompanied by an additional wheel rotating in the opposite direction.

These counter-rotating wheels were designed to cancel the angular momentum of the road wheels, leaving essentially no net gyroscopic effect from the spinning wheels.

Imagine two identical flywheels, one turning clockwise and the other anticlockwise at the same speed.

The individual wheels still possess angular momentum, but their angular momenta sum to zero.

### Then they reversed the trail

Instead of giving the bicycle conventional positive trail, the researchers gave it slightly **negative trail**.

The front wheel's contact point was now ahead of the point where the steering axis intersected the ground.

They had not merely weakened the usual shopping-trolley explanation. They had reversed the relevant geometry.

The bicycle had no rider.

It had no electronic stabilisation.

And when pushed forward at an appropriate speed, it remained upright and could recover from small lateral disturbances.

You can see the experimental machine and accompanying material on the [researchers' website at Delft University of Technology](https://bicycle.tudelft.nl/stablebicycle/).

I particularly recommend looking at the machine before continuing. Its rather ungainly appearance makes the result more impressive.

## 4. So what actually keeps it upright?

Here we need to abandon the idea that the central problem is preventing a bicycle from leaning.

Instead, consider where the bicycle's wheels need to be relative to its falling mass.

Try balancing a broom vertically on the palm of your hand, with the heavy brush end uppermost.

When the broom begins falling to your left, what do you do?

You move your hand to the left.

You move the support underneath the falling mass.

You don't primarily prevent the broom from tilting. You continually reposition its support.

A moving bicycle can accomplish something analogous.

When it begins leaning to the left, an appropriate steering movement to the left causes its wheels to follow a curved path, helping bring the support back underneath the falling bicycle. The resulting lateral acceleration also contributes to the restoring motion.

The really interesting question, therefore, is not simply:

> What stops the bicycle from falling?

It is:

> What causes the front assembly to steer into a developing fall, in the right amount and at the right time?

That is a considerably more sophisticated mechanical problem.

### The importance of where the mass is

The researchers exploited the distribution of mass within the bicycle, particularly the position of the centre of mass of the front assembly relative to the steering axis and the rest of the bicycle.

When the bicycle began to lean, gravitational and inertial effects acting on this particular arrangement of masses encouraged an appropriate steering response.

The front and rear assemblies did not simply fall together as one rigid object. Their ability to move relative to one another around the steering axis was essential to the behaviour of the experimental design.

With the right combination of geometry, mass distribution and forward speed, the bicycle could recover from a small disturbance.

Neither conventional positive trail nor spinning-wheel gyroscopic effects were indispensable.

This doesn't mean that mass distribution is the *one true explanation* of bicycle stability, either. The researchers' broader conclusion was that several mechanical properties interact, and that different combinations of them can produce self-stability.

There need not be a single universal ingredient.

## 5. A little mathematics you can put on your own bicycle

Let's make the geometry of trail concrete.

For a conventional bicycle, geometric trail can be calculated using:

\[
t=\frac{R\cos\theta-f}{\sin\theta}
\]

Where:

| Symbol | Meaning |
|---|---|
| \(t\) | Geometric trail |
| \(R\) | Front wheel radius |
| \(\theta\) | Steering-axis angle measured from the horizontal |
| \(f\) | Fork offset, measured perpendicular to the steering axis |

Suppose a bicycle has:

- A front wheel radius of 350 mm
- A steering angle of 72°
- A fork offset of 45 mm

Since the cosine of 72° is approximately 0.309, and its sine is approximately 0.951:

\[
t=\frac{350(0.309)-45}{0.951}
\]

\[
t\approx66.4\text{ mm}
\]

That bicycle has approximately 66 mm of positive trail.

Now imagine replacing the front wheel with one of considerably smaller radius, while preserving the steering angle and fork offset in our hypothetical design.

Let's say its radius is 200 mm.

\[
t=\frac{200(0.309)-45}{0.951}
\]

\[
t\approx17.7\text{ mm}
\]

We have lost nearly three-quarters of the trail.

This is one reason why a bicycle designer cannot simply shrink a conventional front wheel when designing a cargo bike without considering the rest of the geometry.

And notice something else: the equation doesn't contain the weight of the cargo.

Loading the bicycle differently can change its handling substantially without changing its nominal geometric trail at all.

Geometry is only part of the explanation.

## 6. Your cargo bike as a little physics laboratory

I don't know the precise configuration of your cargo bike, so consider two hypothetical versions.

### Bicycle A

A 12 kg case of piano-tuning equipment is secured to a carrier attached to the main frame. When the handlebars turn, the case does not turn with them.

### Bicycle B

The identical case is secured to a carrier attached to the front fork. When the handlebars turn, the case turns with them.

The overall weight of the bicycles is identical. We could even arrange for their overall centres of mass to be nearly identical when travelling in a straight line.

Would they handle identically?

Almost certainly not.

On Bicycle B, the load contributes to the **moment of inertia of the steering assembly**.

Moment of inertia is, loosely, the rotational equivalent of mass. It describes how strongly an object resists a change in its rotational motion.

For a concentrated mass, the relationship is:

\[
I=mr^2
\]

Where \(r\) is the perpendicular distance from the axis of rotation.

The square is important.

If you move a weight twice as far from the steering axis, its contribution to rotational inertia becomes four times as great.

Not twice.

Four times.

For a 12 kg case:

| Distance from steering axis | Contribution to steering inertia |
|---|---:|
| 10 cm | 0.12 kg·m² |
| 20 cm | 0.48 kg·m² |
| 30 cm | 1.08 kg·m² |
| 40 cm | 1.92 kg·m² |

Although real luggage has its own dimensions and mass distribution, the principle remains.

This doesn't tell us unconditionally which bicycle will be more stable. It tells us why the bicycles can respond very differently to the same steering torque, despite carrying precisely the same weight.

And here we arrive somewhere quite familiar to you.

### The piano hammer

Think of a piano hammer rotating around its flange centre.

A small increase in hammer-head mass, relatively far from the pivot, has a disproportionate effect on the rotational inertia of the assembly.

The same quantity of additional mass much closer to the pivot would have a substantially smaller effect.

You may already understand this extremely well through experience of action regulation, touchweight, replacement hammers and balancing.

But the mathematical principle is exactly the same as the one governing the case attached to the front fork of a cargo bicycle.

And it helps explain why **static balance and dynamic behaviour are not interchangeable concepts**.

Two mechanisms can be arranged to have similar static balancing properties while possessing different rotational inertias and therefore responding differently to acceleration.

Indeed, this could eventually lead us to an entire article about why two piano actions with the same measured downweight need not feel remotely alike.

But that is for another day.

## 7. The most important thing to take away

Today's article is only partly about bicycles.

Its deeper subject is the distinction between three kinds of causal claim.

| Claim | Meaning |
|---|---|
| **Contributory** | The mechanism can influence the outcome. |
| **Necessary** | The outcome cannot occur without the mechanism. |
| **Sufficient** | The presence of the mechanism, under the stated conditions, guarantees the outcome. |

These are surprisingly easy to confuse.

The 2011 experimental bicycle demonstrated that:

- Gyroscopic effects from rotating wheels are **not necessary** for bicycle self-stability.
- Positive trail is **not necessary** for bicycle self-stability.
- Even their combination is **not necessary**.

It did **not** demonstrate that:

- Gyroscopic effects are irrelevant to ordinary bicycles.
- Trail has no influence on bicycle handling.
- Negative trail is generally preferable.
- Every bicycle with a particular mass distribution will be stable.

This is a beautiful example of what a well-designed experiment can and cannot establish.

A single successful counterexample can demolish a universal claim of necessity.

A thousand ordinary examples in which two things occur together cannot establish that necessity.

### A small excursion back into law

You once studied law. Consider the distinction between establishing that a particular action contributed to an event and establishing that the event could not have occurred without that action.

The latter resembles what lawyers call a *but-for* test of factual causation, or *conditio sine qua non*.

There are considerable complications when several causes are involved, both in law and in science. But the intellectual operation is recognisable.

Remove the proposed cause, preserve the relevant conditions as far as possible, and investigate whether the outcome can still occur.

The experimental bicycle was, in a sense, a beautifully constructed physical counterargument.

---

## Sources and further reading

I've selected sources that allow you to check the principal claims rather than simply accepting my account of them.

### 1. The original experiment

Kooijman, J. D. G., Meijaard, J. P., Papadopoulos, J. M., Ruina, A. & Schwab, A. L. (2011). *A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects*. **Science**, 332(6027), 339–342.

- [Original paper in Science — DOI](https://doi.org/10.1126/science.1201959)
- [Delft University research page, with experimental material](https://bicycle.tudelft.nl/stablebicycle/)

The central source for today's article.

### 2. The underlying mathematical model

Meijaard, J. P., Papadopoulos, J. M., Ruina, A. & Schwab, A. L. (2007). *Linearized dynamics equations for the balance and steer of a bicycle: a benchmark and review*. **Proceedings of the Royal Society A**, 463, 1955–1982.

- [Full publication at the Royal Society](https://doi.org/10.1098/rspa.2007.1857)

Considerably more demanding mathematically. Don't feel obliged to understand all the equations. Look particularly at how many physical parameters enter the model of a seemingly simple machine.

### 3. Trail and bicycle geometry

- [Bicycle and motorcycle geometry — Trail](https://en.wikipedia.org/wiki/Bicycle_and_motorcycle_geometry#Trail)

A useful illustrated reference for the geometry and formula used above.

### 4. Rotational inertia

OpenStax, *University Physics Volume 1*.

- [10.4 — Moment of Inertia and Rotational Kinetic Energy](https://openstax.org/books/university-physics-volume-1/pages/10-4-moment-of-inertia-and-rotational-kinetic-energy)
- [10.5 — Calculating Moments of Inertia](https://openstax.org/books/university-physics-volume-1/pages/10-5-calculating-moments-of-inertia)

Accessible undergraduate physics, with worked examples.

### 5. Causation in law

- [Stanford Encyclopedia of Philosophy — Causation in the Law](https://plato.stanford.edu/entries/causation-law/)

Worth exploring if you find yourself drawn more towards the logical implications of today's article than towards its mechanics.

---

## Our learning record

| | Article 1 |
|---|---|
| **Familiar territory** | Cycling, piano mechanisms, practical diagnosis |
| **New territory** | Passive mechanical self-stability, steering geometry |
| **Mathematical tool** | Moment of inertia and the square-distance relationship |
| **Transferable intellectual tool** | Distinguishing necessary, sufficient and contributory causes |
| **Difficulty** | Provisional, pending your answers |
| **Previously covered material** | None |

I won't assume that answering correctly means you have completely mastered a subject. Your reasoning will help me judge whether to increase the mathematical difficulty, introduce more abstraction, or make the next intellectual step smaller.

Nor will I assume that every article should concern physics. Your familiarity with French literature, your abandoned legal education, your manual expertise, your independence as a tradesman and your knowledge of musical temperament offer very different points of departure.

The aim is eventually to build connections between things that you would never have thought belonged to the same education.

---

## Three questions to test your understanding

Try answering without looking back. A sentence or two for each is sufficient, although I'd be interested in seeing your reasoning.

**1. Experimental reasoning**

An engineer constructs a second self-stable bicycle with conventional positive trail but completely cancelled wheel gyroscopic effects.

Which conclusion does this second experiment, considered **on its own**, establish?

- A. Positive trail is necessary for self-stability.
- B. Wheel gyroscopic effects are not necessary for self-stability.
- C. Positive trail is sufficient for self-stability.
- D. Wheel gyroscopic effects have no influence on bicycle stability.

**2. Transferring the mathematics**

A piano technician attaches a small 2 g weight to a rotating component, 12 cm from its pivot. He then decides to attach a weight only 6 cm from the pivot instead.

How many grams must the second weight have to produce exactly the same additional moment of inertia? Treat the weights as point masses.

**3. Understanding the mechanism**

An experimental bicycle is travelling straight ahead when a small disturbance causes it to begin leaning to the right. It has neither positive trail nor significant net wheel gyroscopic effects.

For the particular self-correcting mechanism described in today's article to bring its support back underneath the falling mass, in which direction must the front wheel initially steer in response to that lean: **left, right, or remain straight ahead?**
