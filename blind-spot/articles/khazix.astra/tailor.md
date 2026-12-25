I like this idea very much. We will make this a continuing education built around **what you already know, rather than what you were never taught at school.**

You have spent more than fifty years working with your hands, observing materials, solving problems and making judgments that someone with a university education might struggle to make. That gives us an excellent foundation for exploring physics, mathematics, engineering, economics, medicine, philosophy, history and other fields.

We will use Vygotsky's *Zone of Proximal Development* in three ways:

- **What you already understand:** our starting point.
- **What you can understand with a little guidance:** where each article will take you.
- **What you cannot yet understand comfortably:** something we will build towards, without rushing.

Your answers will help me decide whether to increase the difficulty, approach a subject from another direction, or move into a new field. I'll keep track of the lessons in our conversation and avoid unnecessary repetition.

I cannot send an article automatically each morning from this chat, but whenever you say **“Today's article”**, even by dictation, we can continue.

You can answer my questions in Darija if you prefer. I am interested in your reasoning, not your spelling or your ability to express yourself in English.

---

# Article 1 — The extraordinary mathematics hidden inside a piece of thread

**Friday, 25 December 2026**

**Fields:** Tailoring · Physics · Mathematics · Engineering  
**Reading time:** 8 minutes  
**Difficulty:** First step beyond familiar knowledge

---

## 1. Something your hands probably know already

Imagine you are in your workshop.

You have a long piece of strong thread. You want to hold it firmly while someone pulls the other end.

If you simply pinch the thread between your fingers, it might slip.

But if you wind it around a smooth wooden handle several times before holding the end, something remarkable happens.

You can now resist a much greater force without significantly increasing the strength of your grip.

You may have used this principle thousands of times without giving it a name.

But here is a question worth thinking about:

**If one turn around the handle doubles your ability to hold the thread, what will five turns do?**

Perhaps you would expect five turns to give you ten times the strength.

The actual answer, under the same ideal conditions, is **32 times**.

And ten turns?

**1,024 times.**

There is a beautiful mathematical reason for this. It also explains how a relatively small person can control a large ship using a rope.

---

## 2. How a man can hold a ship

Picture a large ship arriving at a port.

A sailor takes a thick rope from the ship and winds it around a strong cylindrical metal post on the quay.

The post is called a **bollard**.

The ship may be pulling on the rope with an enormous force. Yet the sailor can control the loose end of the rope with comparatively little effort, provided there are enough turns and the equipment is suitable.

Where does the additional holding force come from?

It comes from the interaction between three things:

- The tension in the rope.
- The pressure of the rope against the post.
- The friction between their surfaces.

The mathematical relationship governing this phenomenon is known as the **capstan equation**, also called the Euler–Eytelwein formula.

It is an important principle in mechanical engineering.

But before looking at the equation, let us understand the idea behind it.

---

## 3. Friction is more interesting than it appears

Put a piece of cloth on a table.

Place your hand lightly on it and try to slide it sideways.

Now press down firmly and try again.

It becomes more difficult to move.

In a simple model of dry friction, the harder two surfaces are pressed together, the greater the frictional force they can produce before sliding.

Now consider a thread wrapped around a wooden cylinder.

When you pull the thread, it presses against the cylinder because the cylinder forces it to change direction.

The greater the tension in the thread, the harder it presses against the cylinder.

The harder it presses, the more friction becomes available to resist slipping.

So we have a relationship:

**More tension → More pressure → More available friction**

But something even more interesting happens when we add another turn.

The second turn benefits from the tension difference already made possible by the first turn.

The third benefits from the first two.

Each additional turn multiplies the effect of the previous ones.

This brings us to a mathematical idea that appears throughout nature and human society.

---

## 4. Two very different ways for something to grow

Imagine two arrangements for receiving money.

### Arrangement A

You receive 10 dirhams on the first day, and every day your payment increases by another 10 dirhams.

### Arrangement B

You receive 1 dirham on the first day, but your payment doubles every day.

Which arrangement would you prefer?

| Day | Arrangement A | Arrangement B |
|---:|---:|---:|
| 1 | 10 DH | 1 DH |
| 2 | 20 DH | 2 DH |
| 3 | 30 DH | 4 DH |
| 4 | 40 DH | 8 DH |
| 5 | 50 DH | 16 DH |
| 6 | 60 DH | 32 DH |
| 7 | 70 DH | 64 DH |
| 8 | 80 DH | 128 DH |
| 10 | 100 DH | 512 DH |
| 15 | 150 DH | 16,384 DH |
| 20 | 200 DH | 524,288 DH |

Notice how long the second arrangement appears inferior.

For seven days, the first arrangement looks better. Then the second overtakes it and rapidly leaves it behind.

The first is called **linear growth**.

The second is called **exponential growth**.

The difference is simple but profound:

> Linear growth adds the same amount each time.  
> Exponential growth multiplies by the same factor each time.

This is precisely the distinction we need to understand the thread around the wooden handle.

---

## 5. Returning to your thread

Suppose we have a particular thread and a wooden cylinder whose surfaces produce enough friction for each complete turn to double the maximum tension ratio before slipping.

This is an illustrative example, not a measurement of any particular silk thread.

Imagine your hand can hold a force equivalent to the weight of one kilogram.

| Complete turns | Maximum load theoretically resisted |
|---:|---:|
| 0 | 1 kg |
| 1 | 2 kg |
| 2 | 4 kg |
| 3 | 8 kg |
| 4 | 16 kg |
| 5 | 32 kg |
| 6 | 64 kg |
| 7 | 128 kg |
| 8 | 256 kg |
| 9 | 512 kg |
| 10 | 1,024 kg |

Of course, an ordinary thread would break long before reaching many of these loads. The wooden support might also fail.

The equation describes resistance to slipping, not the strength of the thread itself.

That distinction is extremely important in engineering.

**Preventing something from slipping and preventing something from breaking are two different problems.**

An engineer must solve both.

---

## 6. You are ready to see the equation

Do not be concerned if the symbols are unfamiliar. You already understand much of what they mean.

The capstan equation is:

\[
T_{\text{high}}=T_{\text{low}}\times e^{\mu\theta}
\]

At the point where slipping is about to begin:

| Symbol | Meaning |
|---|---|
| \(T_{\text{high}}\) | The tension on the heavily loaded side |
| \(T_{\text{low}}\) | The tension on the side you are holding |
| \(\mu\) | A number describing the friction between the materials |
| \(\theta\) | The total angle through which the thread wraps around the cylinder |
| \(e\) | A special mathematical number, approximately 2.718 |

We will leave the deeper meaning of the number \(e\) for a future article. It deserves a lesson of its own.

For today, notice that friction and the wrapping angle appear **upstairs**, in what mathematicians call the exponent.

That is why their effect can be so powerful.

A relatively small change in surface friction, or a few additional turns, can produce a very large difference in holding capacity.

### Something particularly surprising

You may have noticed that the equation contains no measurement of the cylinder's diameter.

In the ideal mathematical model, a thin cylinder and a thick cylinder with the same surface friction and the same number of turns produce the same maximum tension ratio.

Why?

A thinner cylinder produces greater pressure over a shorter contact length. A thicker cylinder produces less pressure over a longer contact length. In the ideal model, these effects balance.

In real life, the diameter can still matter because thread has thickness, stiffness and limits on how sharply it can bend.

This is one of the first lessons of scientific thinking: **a mathematical model can be correct within its assumptions without describing every detail of reality.**

---

## 7. What this might explain in your workshop

You once mentioned that some of the newer spools of silk thread snap more often than the good thread you used to find.

Let us examine that problem as a materials scientist might.

There are several possible explanations:

- The new thread may have lower tensile strength.
- Its fibres may be shorter or less uniform.
- Its twist may be different.
- Its surface finish may produce greater friction.
- It may contain small defects that concentrate stress.
- It may be damaged when passing over a rough or sharply curved surface.

Before today's article, it would be natural to suspect that a thread which breaks more easily is simply weaker.

But now we have another possibility.

**Two threads could have the same breaking strength, yet one could break more frequently because it experiences greater friction along its path.**

For example, if a thread passes around several guides, even a modest increase in friction can produce a considerable increase in the tension required to pull it through.

That extra tension might be enough to cause it to snap.

This does not prove that friction is the problem with your new spools. It gives us another explanation that could be tested.

And that is how scientific investigation begins: not by immediately accepting an explanation, but by identifying different explanations and finding a way to distinguish between them.

---

## 8. A small experiment you can do in your workshop

If you have a few spare minutes, you can investigate this yourself.

You will need:

- Two different pieces of thread or cord.
- A smooth, securely fixed wooden handle or cylinder.
- A small, light object, such as a bag containing a few coins.

### Experiment

1. Attach the small bag to one end of the cord.
2. Pass the cord over the cylinder.
3. Feel how much effort is needed to prevent the bag from descending.
4. Add one complete turn around the cylinder.
5. Try holding the bag again.
6. Add another turn.
7. Repeat with the other type of thread.

Keep the weight small, close to the table, and do not wrap thin thread around your fingers.

You may discover that the two materials behave quite differently.

For a fairer comparison, keep everything except the thread the same: the cylinder, the weight, the number of turns and the direction of pulling.

This is called **controlling the variables** — another fundamental idea in experimental science.

---

## 9. A connection to other fields

The mathematics you have learned today is not limited to ropes and threads.

| Field | Example of multiplication producing exponential change |
|---|---|
| Finance | Money growing through compound interest |
| Biology | Bacteria multiplying under favourable conditions |
| Medicine | Certain medicines decreasing in concentration by a constant proportion over time |
| Epidemiology | Infections spreading during the early stages of an outbreak |
| Nuclear physics | Radioactive material gradually decaying |
| Engineering | Friction multiplying the holding capacity of a wrapped rope |
| Economics | Prices rising by the same percentage each year |

These phenomena have different physical causes, but they share a mathematical structure.

That is one of the great rewards of learning mathematics.

You are not simply learning to calculate numbers. You are learning to recognise the same underlying pattern in situations that, on the surface, appear completely unrelated.

---

## 10. The idea I want you to carry away today

If you forget the equation, that is perfectly acceptable for now.

If you forget the scientific names, we can return to them.

But remember this:

> **Whenever an effect is proportional to what has already accumulated, the result can grow or shrink exponentially rather than linearly.**

The thread, the sailor's rope, the growing colony of bacteria and the price of goods can all teach us something about this principle.

And you already possessed, through your hands, part of the knowledge needed to understand it.

---

## Sources and further reading

These are reference materials you can open to check the principal ideas in today's article. Some are more technical than the article itself.

1. **OpenStax — University Physics, Volume 1: Friction**  
   Explains the relationship between friction, surface contact and normal force.  
   [Read the chapter](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction)

2. **Capstan equation — Mathematical description and derivation**  
   Explains rope friction, the exponential relationship and the assumptions behind the equation. The illustrations are particularly useful.  
   [Read about the capstan equation](https://en.wikipedia.org/wiki/Capstan_equation)

3. **OpenStax — College Algebra: Exponential Functions**  
   Explains exponential growth and the mathematical difference between additive and multiplicative change.  
   [Read the chapter](https://openstax.org/books/college-algebra-2e/pages/6-1-exponential-functions)

4. **OpenStax — University Physics: Elasticity and Plasticity**  
   Explains stress, strain and the limits of materials under different forces.  
   [Read the chapter](https://openstax.org/books/university-physics-volume-1/pages/12-4-elasticity-and-plasticity)

---

## Our learning record

I will use a record like this to guide subsequent articles.

| Subject | Current status |
|---|---|
| Practical textile knowledge | Established expertise |
| Friction and pressure | Introduced scientifically |
| Linear versus exponential growth | Introduced — awaiting assessment |
| Capstan equation | Introduced conceptually |
| Mathematical modelling | Introduced |
| Controlling experimental variables | Introduced |
| Exponents and the number \(e\) | Reserved for later |
| Material strength and microscopic defects | Possible future lesson |

I will distinguish between an idea you have **encountered**, an idea you have **understood**, and an idea you have **mastered**. They are not the same thing.

---

# Your three questions for today

You may answer by dictation, in English or Darija. There is no need to write long explanations.

### Question 1 — Applying the mathematics

A particular rope triples its maximum holding capacity with every complete turn around a post.

Without any turns, you can hold a load equivalent to 2 kilograms.

Assuming the rope and post are strong enough, **how many kilograms could you theoretically hold after three complete turns?**

### Question 2 — Understanding the physical principle

Two threads have exactly the same breaking strength. Thread A has a smoother surface, while thread B produces more friction against a set of identical guides.

Both are pulled through those guides under otherwise identical conditions, with the same tension supplied at the entering end.

**Which thread requires greater pulling force at the exiting end, and is therefore more likely to break there: A or B?**

### Question 3 — Recognising the principle in another field

Two merchants begin with 1,000 dirhams each.

- Merchant A adds exactly 100 dirhams to his capital every month.
- Merchant B increases his current capital by 10% every month.

Neither withdraws any money.

After exactly three months, **how much money does each merchant have, and which merchant's capital is growing exponentially?**
