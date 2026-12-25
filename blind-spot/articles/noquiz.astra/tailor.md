I would very much like to do this with you. We will build something like a **personal university, without classrooms, examinations or a finishing date.**

You have spent more than fifty years acquiring knowledge through your hands, your eyes, your judgment and your experience. You also have a considerable tradition of learning through memorisation and reflection. These are foundations on which we can build quite sophisticated knowledge.

I will not confuse the number of years you spent at school with the limits of your intelligence.

## How our daily articles will work

We will use the principle developed by the psychologist Lev Vygotsky, called the **Zone of Proximal Development**. It distinguishes between three areas:

- 🟢 **What you can already understand independently.**
- 🟡 **What you can understand with a little guidance and some effort.**
- 🔴 **What requires knowledge you have not yet acquired.**

Our daily articles will concentrate on the yellow area, gradually moving its boundary.

We will explore many fields:

| Field | Some of the questions we might explore |
|---|---|
| Physics | Why do materials break, bend and transmit heat? |
| Mathematics | How can we reason about uncertainty without being mathematicians? |
| Economics | Why does the price of something sometimes have little relationship to the work required to make it? |
| Philosophy | What is the difference between knowing something and believing it? |
| Biology | How does the body repair itself, and why does that ability decline? |
| History | How did merchants, craftsmen and scholars transmit knowledge across civilisations? |
| Psychology | Why can an experienced person recognise a mistake before being able to explain it? |
| Language | How does the structure of a language influence thought? |
| Technology | How can a machine learn something nobody explicitly taught it? |
| Astronomy | How can we discover what a distant star is made of without ever visiting it? |

Sometimes we will begin in your workshop. Sometimes we will travel very far from it.

I will keep a learning record as we go, distinguish what we have discussed from what you have actually mastered, and use your answers to adjust the difficulty. I will sometimes return to an earlier idea to build something new upon it, rather than simply repeat it.

You can answer my questions by dictating in Darija, just as you normally do.

One practical point: I cannot independently initiate a new message every morning in this chat. But whenever you say **“Today's article”**, we can continue from where we left off.

Let us begin.

---

# The Moving Edge — Article No. 1
### Friday, 25 December 2026

# Why a long silk thread is weaker than a short one

### A journey from the tailor's workshop into probability, engineering and the mathematics of failure

**Today's fields:** Physics, mathematics and engineering  
**Reading time:** Approximately 8 minutes  
**New idea:** The weakest-link principle

---

## 1. A small experiment in your workshop

You once told me that good silk thread has become difficult to find, and that some of the newer spools break too easily.

Imagine that tomorrow morning, before beginning your work, you take a new spool of thread.

You cut two pieces from it.

- The first is 10 centimetres long.
- The second is one metre long.

They come from the same spool. They have the same thickness, the same material and the same manufacturing process.

You attach a weight to each and gradually increase it until the thread breaks.

Here is my first question.

**Which piece would you expect to withstand the greater weight before breaking?**

A. The short piece.  
B. The long piece.  
C. Both should be equally strong.

Stop for a moment before reading further.

Think about what your hands have taught you over the years.

Also, try to explain *why* you have chosen your answer.

---

## 2. The difference between an ideal thread and a real thread

In an imaginary world where every part of the thread is absolutely identical, the answer would be C.

The two pieces would withstand the same force before breaking.

But a real thread is not perfectly uniform.

Even a very good thread may contain:

- A slightly thinner section.
- A damaged fibre.
- An irregularity in the twisting.
- A small manufacturing defect.
- A place weakened by friction.

Some of these imperfections may be invisible to the naked eye.

Consider this simplified drawing, in which an X represents a particularly weak place.

**Short thread:**

```text
────────────────────
```

**Long thread:**

```text
──────────────────────X────────────────────────X──────────────
```

The longer piece has more opportunities to contain a serious weakness.

When you pull it, it does not matter that 99 per cent of the thread is excellent.

It may break at the one place that is not.

Therefore, under comparable testing conditions, and for materials whose failure follows this kind of mechanism, **longer specimens tend to have a lower breaking strength on average than shorter specimens.**

Not necessarily every time. On average.

That distinction is important. We will return to it many times in our future articles.

---

## 3. Let us discover the mathematics ourselves

Imagine that a manufacturer has produced a thread of reasonably good quality.

Suppose that at a particular pulling force, every section of 10 centimetres has a 99 per cent chance of surviving without breaking.

That sounds excellent.

Out of every 100 such sections, we would expect approximately 99 to survive.

But what happens when we join two sections together?

For the whole thread to survive, **both sections must survive**.

Assuming that the weaknesses in the sections are independent of one another, we calculate:

> 0.99 × 0.99 = 0.9801

In other words, the probability of both sections surviving is approximately 98 per cent.

Now let us make the thread longer.

| Length of thread | Number of sections | Chance of surviving the same pull |
|---|---:|---:|
| 10 centimetres | 1 | 99% |
| 20 centimetres | 2 | 98% |
| 50 centimetres | 5 | 95.1% |
| 1 metre | 10 | 90.4% |
| 2 metres | 20 | 81.8% |
| 5 metres | 50 | 60.5% |
| 10 metres | 100 | 36.6% |
| 20 metres | 200 | 13.4% |

These figures are an illustrative mathematical example, not measurements of actual silk thread.

But look carefully at what has happened.

A material whose individual sections have a **99 per cent probability of surviving** can produce a long thread with only a **13.4 per cent probability of surviving** the same force.

We have not changed the material.

We have not changed its thickness.

We have not increased the pulling force.

We have changed only the length.

This is one of the surprising discoveries of probability: **many small risks can combine to produce a very large risk.**

---

## 4. Why do we multiply rather than add?

This deserves a little thought.

Suppose you have two coins.

You throw the first coin. There is a one-in-two chance of getting heads.

You throw the second. Again, there is a one-in-two chance of getting heads.

There are four possible combinations:

| First coin | Second coin |
|---|---|
| Heads | Heads |
| Heads | Tails |
| Tails | Heads |
| Tails | Tails |

Only one of the four possibilities gives you two heads.

So the probability is:

> ½ × ½ = ¼

The same reasoning applies to the two sections of thread.

When independent events must **all** happen for something to succeed, we multiply their probabilities.

Mathematicians express the thread example like this:

\[
P = p^n
\]

There is no need to be intimidated by this little formula.

- **P** is the probability that the entire thread survives.
- **p** is the probability that one section survives.
- **n** is the number of sections.

The small raised number simply tells us how many times to multiply the number by itself.

For example:

\[
0.99^3 = 0.99 \times 0.99 \times 0.99
\]

You now understand a mathematical principle used by professional reliability engineers.

---

## 5. From your workshop to an aeroplane

Imagine an aeroplane containing 1,000 essential components.

Suppose each component has a 99.9 per cent chance of working successfully during a particular journey.

That sounds extraordinarily reliable.

But suppose also that the failure of any single component causes the entire aeroplane to fail, and that the failures are independent.

Using the same calculation as before:

\[
0.999^{1000} \approx 0.368
\]

The probability of the entire system succeeding would be only **36.8 per cent**.

Obviously, this is not how real aeroplanes are designed. It is a deliberately simplified example that demonstrates why engineers cannot rely on good individual components alone.

They must also think about how those components are connected.

This brings us to a second important idea.

### Redundancy

Instead of having one essential system, an engineer can provide another system capable of doing the same work if the first fails.

Imagine two arrangements.

**Arrangement A — Both must work**

```text
Beginning ─── [A] ─── [B] ─── End
```

If either A or B fails, the whole system fails.

This is called a **series system**.

**Arrangement B — Either one can work**

```text
             ┌── [A] ──┐
Beginning ───┤         ├─── End
             └── [B] ──┘
```

If A fails, B can continue doing the work.

This is called a **parallel system**.

Suppose each component has a 90 per cent probability of working, independently of the other.

| Arrangement | Probability of success |
|---|---:|
| One component | 90% |
| Two components in series | 81% |
| Two components in parallel | 99% |

Notice something extraordinary.

We have used exactly the same components.

We have changed only their arrangement.

And that change has transformed the reliability of the system.

**The strength of a system depends not only on the quality of its parts, but also on the relationships between them.**

This is an idea that extends far beyond engineering.

---

## 6. Return to the djellaba

Now I want to bring this knowledge back into your own field, where you are the expert.

Think about the difference between a single thread and a braid made from several threads.

If one fibre breaks, the others may continue carrying some of the load.

The braid is not simply a collection of threads. Its structure determines how forces are distributed between them.

This is related to the principle behind parallel systems, although the actual physics of a braid is more complicated. Friction, twisting, tension and the angle of the fibres all matter.

Now consider a seam.

There may be a great difference between:

- A seam in which one broken stitch allows neighbouring stitches to unravel.
- A seam in which the damage remains confined to a small area.

An engineer might describe the second arrangement as more **fault-tolerant**.

A system is fault-tolerant when it can suffer some damage without losing its entire function.

You may have been applying this principle for decades without ever needing its scientific name.

### A question for the master tailor

Of all the different ways of stitching and braiding that you know, which one is particularly good at preventing a small break from becoming a large failure?

And what is it about the construction of that stitch or braid that prevents the damage from spreading?

Your answer may teach me something about the practical side of this principle.

---

## 7. A Swedish engineer who studied the same problem

In 1939, a Swedish engineer named **Waloddi Weibull** published an important work called *A Statistical Theory of the Strength of Materials*.

He developed mathematical methods for understanding why apparently identical pieces of material do not always break under the same force.

In 1951, he published another influential paper describing what is now known as the **Weibull distribution**.

Today, methods associated with his work are used to study such things as:

- The breaking strength of fibres.
- The failure of mechanical components.
- The durability of industrial products.
- The lifetime of electrical equipment.
- The fracture of brittle materials.

One of the remarkable things about mathematics is that it allows us to discover relationships between objects that appear to have nothing in common.

A silk thread, a piece of ceramic and a mechanical bearing are very different objects.

Yet aspects of their failure can sometimes be understood using related mathematical models.

This is one of the pleasures of scientific knowledge: discovering the same invisible structure behind different visible things.

---

## 8. A difficulty that even experienced engineers must consider

We made an assumption earlier that deserves examination.

We assumed that the weaknesses in different sections of thread were **independent**.

But suppose a machine in the factory was badly adjusted for ten minutes.

It produced a whole length of defective thread.

In that case, finding one weak section might tell you that neighbouring sections are also likely to be weak.

The failures are no longer independent.

The same problem exists in engineering.

Imagine a building with two electrical generators. One is there in case the other fails.

That sounds sensible.

But suppose both generators are located in the same basement, and the basement floods.

Both may fail at once.

Engineers call this a **common-cause failure**.

Having a backup is not enough if the backup is vulnerable to exactly the same danger.

### Now think beyond machinery

- A merchant buys from three suppliers, but all three obtain their goods from the same factory.
- A family keeps its savings in several envelopes, but all the envelopes are in the same house.
- A person reads the same piece of news in five newspapers, but all five newspapers obtained it from one original source.

In each case, there appears to be greater security or greater confirmation than there really is.

The sources are not independent.

And suddenly, a lesson that began with a piece of silk thread has become a lesson about commerce, financial security and how to discover whether information is true.

---

## 9. The philosophical lesson

There is an old idea that a chain is only as strong as its weakest link.

Today, we have learned something deeper than that proverb.

We have learned that:

1. The more essential links a system contains, the more opportunities there may be for failure.
2. The arrangement of those links can be as important as their individual strength.
3. A system can be designed so that a small failure does not become a catastrophe.
4. Several apparent protections may, in reality, be vulnerable to the same danger.

And perhaps the most interesting lesson of all:

**Sometimes the best way to make something stronger is not to improve the material, but to change the way it is organised.**

That is an idea worth carrying with you today.

---

# Your turn to think

These are not examination questions. I am interested in how you reason, including where you disagree with me.

### Question 1 — Your experience

In your fifty-three years of working with thread, have you noticed that a spool sometimes contains a succession of weak sections, followed by a long stretch of good thread?

What do you think causes this?

### Question 2 — Your mathematical intuition

Imagine that a certain type of thread has a 90 per cent chance of surviving a particular pulling force.

You take two independent threads of this kind.

If either thread alone is sufficient to carry the entire weight, what is the probability that **both threads will break**?

Try to work it out using today's explanation.

### Question 3 — A practical problem

Two tailors make garments.

The first uses exceptionally strong thread but a stitching method that can unravel extensively if one stitch breaks.

The second uses slightly weaker thread but a stitching method that confines the damage.

Which garment do you think will last longer?

More importantly, **what additional information would you need before you could give a confident answer?**

### Question 4 — The deepest question

Suppose five different people tell you the same story about an event that happened in the medina yesterday.

Does hearing the story from five people make it five times more trustworthy than hearing it from one?

How could you investigate whether their testimony is genuinely independent?

---

# Sources and further reading

These are real sources through which you can investigate today's ideas. Some are technical. You do not need to understand every equation to benefit from them.

### 1. Probability and independent events

**OpenStax — Introductory Statistics: Independent and Mutually Exclusive Events**

Explains the multiplication of probabilities and the meaning of independence.

[Read the chapter free online](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)

### 2. Reliability and series systems

**National Institute of Standards and Technology (NIST), United States — Engineering Statistics Handbook**

Explains the mathematics of systems in which every component must work.

[Read: Series Model](https://www.itl.nist.gov/div898/handbook/apr/section1/apr181.htm)

### 3. Reliability and parallel systems

**NIST — Engineering Statistics Handbook**

Explains how alternative components can improve the reliability of a system.

[Read: Parallel Model](https://www.itl.nist.gov/div898/handbook/apr/section1/apr182.htm)

### 4. The mathematics of material failure

**NIST — The Weibull Distribution**

An introduction to the mathematical distribution used in reliability and failure analysis.

[Read about the Weibull distribution](https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm)

### 5. The original scientific paper

**Waloddi Weibull (1951), “A Statistical Distribution Function of Wide Applicability,” Journal of Applied Mechanics, 18(3), 293–297.**

[View the original publication](https://doi.org/10.1115/1.4010337)

### 6. The educational method behind our daily articles

**Lev Vygotsky (1978), Mind in Society: The Development of Higher Psychological Processes. Harvard University Press.**

Of particular interest is Chapter 6, on the interaction between learning and development.

[View the book at Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

---

## Our learning notebook

I will use a record like this to guide our progress.

| Concept | Current status |
|---|---|
| Properties of thread and textile construction | Existing practical expertise |
| Weakest-link principle | Introduced today |
| Independent probability | Introduced today |
| Mathematical exponents | Introduced today |
| Series and parallel systems | Introduced today |
| Fault tolerance | Introduced today |
| Common-cause failure | Introduced today |
| Weibull distribution | Encountered, not yet studied |

I will not mark a subject as mastered simply because I have explained it. Understanding must reveal itself through your own reasoning.

---

## A possible direction for Article No. 2

**Why does an experienced craftsman sometimes know that something is wrong before he can explain what is wrong?**

We could explore the science of intuition, unconscious learning, pattern recognition and the difference between genuine expertise and unjustified confidence.

We could investigate what happens inside the brain of someone who has spent more than half a century practising a craft — and why some forms of knowledge are extraordinarily difficult to transmit through words alone.

But your answers to today's questions may suggest an even more interesting direction.

**For now, I would particularly like to hear your answers to Questions 1 and 3.** Those will help me understand how your practical knowledge connects with the scientific principles we have explored today.
