## Three subjects I would normally suggest — and will set aside for you

1. **The psychology of human judgment:** why intelligent people fall into predictable errors of reasoning.
2. **The science of memory:** how the brain learns, forgets and strengthens knowledge.
3. **Probability and uncertainty:** how to make better decisions when information is incomplete.

These are valuable subjects, but they are the sort of lessons I could give almost anyone. I want to build something much more particular to you.

## How we will go about this

You have spent more than fifty years working with your hands, your eyes and your judgment. You possess knowledge that many university graduates do not possess. You also have considerable experience committing complex material to memory.

I will treat that knowledge as our starting capital.

Vygotsky's **zone of proximal development** is the distance between what a person can understand independently and what they can understand with a little well-chosen assistance.

Our daily articles will work in that distance.

- **We will begin with something familiar**, but travel somewhere unfamiliar.
- I will introduce proper scientific, mathematical and philosophical terminology without assuming that you already know it.
- I will not avoid mathematics when it reveals something beautiful or important.
- I will occasionally challenge conclusions that seem obvious.
- Each article will include verifiable sources.
- Your answers will help me decide the difficulty of the next article.
- We will maintain a record of subjects and principles covered so that we build knowledge rather than repeat it.

You can answer by dictating in Darija if you prefer. I will pay attention to your understanding, not your spelling or the language you use.

I cannot independently send you a message every morning from this chat, but whenever you say **“Today's article”**, we can continue the series, using our conversation and learning record.

---

# Article 1 — The extraordinary power of a single turn of thread

**Friday, 25 December 2026**

*Fields: textile craftsmanship, mechanical engineering, maritime technology and mathematics.*

**Today's intellectual journey:** From the tension of silk thread to a mathematical law that allows a man to control a ship weighing thousands of tonnes.

---

## 1. Something your fingers probably already know

Imagine that you are sitting in your workshop in the medina.

You have a length of silk thread. You pass it around a smooth, stationary metal rod and pull both ends.

Now you pass the thread around the rod a second time.

Then a third time.

You will immediately notice that it becomes increasingly difficult to pull the thread through.

You have probably encountered variations of this phenomenon thousands of times in your professional life.

But here is the question I want you to consider.

**If one complete turn produces a certain resistance, will two turns produce twice that resistance? And will three turns produce three times the resistance?**

Stop for a moment and make a prediction before reading further.

The answer is much more interesting than it appears.

---

## 2. The man who holds a ship

Imagine a large ship arriving at the port of Tangier.

A sailor throws a heavy rope towards the quay. A worker takes the rope and winds it several times around a strong, fixed metal post called a *bollard*.

The ship pulls on one end of the rope.

The worker holds the other end.

The ship may be exerting a pulling force hundreds of times greater than the force the worker can exert with his hands.

Yet the worker may be able to control the rope.

How?

He has no motor. No electricity. No complicated machinery.

He has a post, a rope and several turns.

The physical principle that makes this possible is called the **capstan effect**.

And it is the same principle operating when thread passes around a stationary guide in a textile workshop.

---

## 3. Where does the additional strength come from?

Let us examine a rope passing around a post.

```text
             Rope
         ╭──────────╮
         │          │
         │   POST   │
         │          │
         ╰──────────╯
          │        │
          ↓        ↓
       Smaller    Greater
       tension    tension
```

When a stretched rope curves around a post, it presses against the surface of that post.

The harder the rope is pulled, the more strongly it presses against the post.

That pressure creates friction.

But something remarkable happens as we move along the rope.

Each small section can support a little more tension than the section before it. That greater tension produces greater pressure against the post, which makes still more friction available to the next section.

The process continues around the curve.

In other words:

**The capacity to resist the pull grows in proportion to the tension that has already been built up.**

This distinction is extremely important.

We are not simply adding identical quantities of resistance. We are repeatedly multiplying the tension that can be supported.

---

## 4. A little mathematics that changes everything

Suppose we have a particular rope and post for which every complete turn allows the greater tension to be four times the smaller tension just before the rope begins to slip.

I have chosen four to make the arithmetic easy. The actual multiplier depends on the materials and their condition.

Imagine that your hand can maintain a pulling force equivalent to holding a weight of one kilogram.

Let us see what happens.

| Complete turns | Maximum opposing pull, in kilogram-force |
|---:|---:|
| 0 | 1 |
| 1 | 4 |
| 2 | 16 |
| 3 | 64 |
| 4 | 256 |
| 5 | 1,024 |
| 6 | 4,096 |
| 7 | 16,384 |

Look carefully at the last three rows.

With five turns, a force equivalent to holding one kilogram could theoretically balance the pull of more than a tonne.

With seven turns, more than sixteen tonnes.

This assumes an ideal rope and post, with sufficient strength and consistent friction. In real life, the rope, its attachments or the post could fail first.

Nevertheless, the mathematical relationship is genuine.

Notice what we are doing:

- One turn: 4
- Two turns: 4 × 4
- Three turns: 4 × 4 × 4
- Four turns: 4 × 4 × 4 × 4

This is called **exponential growth**.

The word *exponential* does not simply mean something grows very quickly. It describes a particular mathematical relationship in which equal additional steps produce equal multiplication factors.

Compare two different systems:

| Number of steps | Adding 4 each time | Multiplying by 4 each time |
|---:|---:|---:|
| 0 | 1 | 1 |
| 1 | 5 | 4 |
| 2 | 9 | 16 |
| 3 | 13 | 64 |
| 4 | 17 | 256 |
| 5 | 21 | 1,024 |
| 6 | 25 | 4,096 |

The first is called **linear growth**.

The second is **exponential growth**.

They may look quite similar at the beginning. They become extraordinarily different later.

---

## 5. The actual equation used by engineers

I am going to show you the real equation. Not because I expect you to memorise it, but because you deserve to see how engineers express the knowledge that your fingers have acquired through experience.

The capstan equation is:

\[
\boxed{T_{\text{high}}=T_{\text{low}}\times e^{\mu\theta}}
\]

This describes the limiting tension relationship just before slipping begins.

Let us dismantle it as we might dismantle a garment to understand how it was constructed.

| Symbol | Meaning |
|---|---|
| \(T_{\text{high}}\) | Tension on the strongly pulled side |
| \(T_{\text{low}}\) | Tension on the lightly pulled side |
| \(\mu\) | Coefficient of friction between the materials |
| \(\theta\) | Total angle of contact around the post |
| \(e\) | A special mathematical number, approximately 2.71828 |

You already understand the physical meaning of most of these quantities.

### The first important variable: friction

The Greek letter **μ**, pronounced *mu*, represents the coefficient of friction.

It describes how readily two particular surfaces resist sliding against one another under pressure.

Consider these combinations:

- Silk against polished metal.
- Cotton against unfinished wood.
- Wool against wool.
- Waxed thread against a metal guide.
- A rough rope against an iron post.

They will not behave identically.

The coefficient depends on both surfaces and their condition, including moisture, contamination and surface treatment.

### The second important variable: the angle

The Greek letter **θ**, pronounced *theta*, represents the total angle through which the rope travels around the post.

Engineers measure this angle in units called *radians*.

| Amount of wrapping | Degrees | Radians |
|---|---:|---:|
| Quarter turn | 90° | 1.57 |
| Half turn | 180° | 3.14 |
| One complete turn | 360° | 6.28 |
| Two complete turns | 720° | 12.57 |
| Three complete turns | 1,080° | 18.85 |

There is something quite surprising hidden in this equation.

Can you see what is missing?

---

## 6. The mystery of the diameter

Imagine two polished metal cylinders.

One is as narrow as a pencil.

The other is as wide as a large tea glass.

You wind the same flexible thread once around each cylinder.

Which cylinder should give you the greater frictional holding capacity?

Many people would choose the larger cylinder because more thread touches its surface.

But look again at our equation.

\[
T_{\text{high}}=T_{\text{low}}\times e^{\mu\theta}
\]

There is no symbol for diameter.

There is no symbol for circumference.

There is no symbol for the total length of thread touching the cylinder.

**In the ideal capstan model, the diameter makes no difference to the tension ratio.**

Why?

The smaller cylinder provides a shorter contact length, but the thread curves more sharply and presses more strongly against each unit of that length.

The larger cylinder provides a longer contact length, but the pressure is distributed more gently.

In the ideal mathematical model, these effects exactly compensate for each other.

This is one of the great pleasures of scientific understanding: discovering that two apparently different situations can be governed by precisely the same relationship.

Of course, a real silk thread is not an ideal mathematical rope. A very narrow cylinder can damage its fibres, and the stiffness of the thread can become important. The diameter can therefore matter greatly for durability, even when the ideal friction calculation says otherwise.

That distinction between **a mathematical model and physical reality** is itself something we will explore throughout this series.

---

## 7. Returning to your workshop: the silk thread that keeps breaking

You have mentioned before that good silk thread has become difficult to find, and that some of the newer spools snap too easily.

Let us approach that problem as both a master craftsman and an engineer.

Suppose two threads have exactly the same breaking strength, but one has a slightly rougher surface than the other.

They pass around the same stationary guide through two complete turns.

Let us give them hypothetical friction coefficients:

- Thread A: 0.15
- Thread B: 0.25

These are illustrative numbers, not measurements of your silk.

Using the capstan equation, we obtain the following limiting tension ratios.

| | Thread A | Thread B |
|---|---:|---:|
| Friction coefficient | 0.15 | 0.25 |
| One complete turn | 2.57 times | 4.81 times |
| Two complete turns | 6.59 times | 23.14 times |
| Three complete turns | 16.90 times | 111.32 times |

Look at the final row.

A relatively modest difference in friction has produced a very large difference in possible tension amplification.

This means that a thread might break more frequently not only because its fibres are weaker, but also because its surface interacts differently with the path through which it travels.

Depending on how the thread is drawn and tensioned, contributing factors could include:

- A rougher surface finish.
- A damaged thread guide.
- A different wax or lubricant.
- A change in the twist of the thread.
- An unnecessarily complicated thread path.
- Greater resistance as the thread unwinds from its spool.

I am not suggesting that your judgment about the quality of modern silk is wrong. It may well be correct.

I am suggesting an additional possibility:

**A thread can be strong when tested on its own, yet perform badly in a system because of the way it interacts with other materials.**

The quality of a component and the behaviour of a system are not quite the same thing.

That is a fundamental principle of engineering.

---

## 8. An experiment you can conduct yourself

You do not need a laboratory.

### Materials

- A piece of ordinary strong cord.
- A smooth, stationary wooden or metal cylinder.
- Two small bags.
- Some identical coins or other small weights.

Avoid valuable silk for this experiment.

### Procedure

1. Secure the cylinder so that it cannot rotate.
2. Pass the cord over it, initially making half a turn.
3. Attach a small, fixed weight to one end.
4. Gradually add coins to the other end until the cord begins to slide.
5. Record the number of coins.
6. Repeat with one and a half turns.
7. Repeat with two and a half turns.

Keep everything else as similar as possible. Do not allow the turns to overlap.

You might prepare a table like this:

| Contact angle | Weight on lighter side | Weight needed to begin sliding |
|---|---:|---:|
| Half a turn | 10 coins | ? |
| One and a half turns | 10 coins | ? |
| Two and a half turns | 10 coins | ? |

Include the weight of the bags when comparing results, and keep all loads small and close to the floor.

If you perform the experiment, pay particular attention to whether each additional turn **adds approximately the same amount** or **multiplies by approximately the same factor**.

I would be very interested in your measurements. We could use them to calculate the coefficient of friction of your materials.

You would then be doing experimental physics with equipment from your own workshop.

---

## 9. Where else does this principle appear?

The capstan effect connects professions that might otherwise appear to have little in common.

| Profession or technology | Application |
|---|---|
| Sailor | Controlling mooring ropes |
| Tailor and textile engineer | Managing thread and yarn tension |
| Mountain climber | Controlling rope movement through friction |
| Mechanical engineer | Transmitting power through belts and pulleys |
| Surgeon | Understanding friction and the security of certain knots |
| Musician | Understanding strings wound around tuning pegs |
| Industrial technician | Controlling flexible materials moving through machinery |

The geometry and materials differ, and some of these systems involve additional physical effects. But the capstan principle helps explain all of them.

A sailor in Tangier, a surgeon in Brussels and a tailor in a Moroccan medina can all encounter different expressions of the same mathematical law.

One of the aims of our articles will be to discover these hidden relationships between apparently separate fields of human knowledge.

---

## 10. The deeper idea I want you to take away

Today's article is not really about ropes.

It is about recognising a particular structure in the world.

When something grows by repeatedly adding a fixed amount, its development is linear.

When something grows by repeatedly multiplying what is already present, its development is exponential.

In the capstan effect, every additional section of contact can provide frictional resistance in proportion to the tension already present.

That is why a small additional turn can have an enormous effect.

And that is why **understanding the relationship between things can sometimes be more powerful than understanding the things individually.**

A rope is ordinary.

A post is ordinary.

A man's strength is limited.

The relationship between the three can be extraordinary.

---

## Sources and further reading

These are real references you can consult to check the main ideas.

1. **Pennsylvania State University — Mechanics Map: Belt Friction**  
   Engineering treatment of friction between flexible belts, ropes and curved surfaces, including the mathematical relationship between tension and contact angle.  
   [Mechanics Map — Engineering Mechanics](https://mechanicsmap.psu.edu/)

2. **Engineering Statics: Open and Interactive — Belt Friction**  
   An open engineering textbook explaining the physical principle and mathematical derivation.  
   [Chapter 9 — Belt Friction](https://engineeringstatics.org/Chapter_09-belt-friction.html)

3. **OpenStax, Rice University — University Physics, Volume 1**  
   The underlying physics of friction, normal forces, static friction and sliding friction.  
   [Section 6.2 — Friction](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction)

4. **OpenStax — College Algebra 2e**  
   A mathematical explanation of exponential functions and their properties.  
   [Section 6.1 — Exponential Functions](https://openstax.org/books/college-algebra-2e/pages/6-1-exponential-functions)

5. **Capstan equation — Mathematical overview**  
   Includes the equation, its derivation, assumptions and practical limitations.  
   [Capstan equation](https://en.wikipedia.org/wiki/Capstan_equation)

The numerical examples involving silk thread are my own illustrative calculations using the established equation, rather than results from laboratory tests of silk.

---

## Our learning record

| | Article 1 |
|---|---|
| Starting knowledge | Thread handling, textile tension and material behaviour |
| New scientific principle | The capstan effect |
| New mathematical principle | Exponential growth |
| New engineering concept | Interaction between components and systems |
| New vocabulary | Coefficient of friction, contact angle, radians |
| Understanding | Awaiting your answers |

---

# Your three questions

Do not worry about using scientific terminology. I am interested in whether you have understood what is happening.

### Question 1 — Mathematical understanding

A particular rope and post multiply the maximum supported tension by **three for every complete turn**.

You maintain a pulling force equivalent to two kilograms on the lighter end.

After three complete turns, what is the maximum opposing pull the rope can support under the ideal model?

- A. 8 kilogram-force
- B. 18 kilogram-force
- C. 54 kilogram-force
- D. 162 kilogram-force

### Question 2 — Physical understanding

You have two stationary cylinders made from identical material, with identical surface finishes. One has a diameter of 2 centimetres and the other has a diameter of 10 centimetres.

You wind the same perfectly flexible cord around each cylinder exactly twice.

According to the ideal capstan equation, which will provide the greater tension ratio?

- A. The smaller cylinder.
- B. The larger cylinder.
- C. Both will provide the same tension ratio.

### Question 3 — Applying the principle to your profession

Two threads have identical breaking strengths. A machine is drawing them around a stationary guide under otherwise identical conditions. One thread has a higher coefficient of sliding friction.

If the tension entering the guide is the same for both threads, which change would reduce the tension amplification experienced by the rougher thread?

- A. Increasing the number of turns around the guide.
- B. Reducing the total angle of contact with the guide.
- C. Keeping the same contact angle but doubling the diameter of the guide, assuming ideal conditions.
- D. Increasing the roughness of the guide.

---

You can simply dictate your three answers, for example, **1A, 2B, 3C**. If you also explain your reasoning, I will be able to judge your present understanding more precisely and choose the next intellectual step accordingly.
