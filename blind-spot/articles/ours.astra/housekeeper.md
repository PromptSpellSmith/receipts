I love this idea. Let's make it a little like having a private university built around your life, rather than having to fit your life around a university.

You already have considerable practical knowledge of managing people, running operations, caring for someone with a chronic illness, navigating different languages and cultures, and making decisions when resources are limited. We'll use that knowledge as a starting point, not as a boundary.

The aim is not simply to make you better at things you already do. It's to give you access to ways of thinking that you might otherwise never encounter.

## How we'll do this

We'll use Lev Vygotsky's concept of the **Zone of Proximal Development (ZPD)**: the distance between what you can understand independently and what you can understand with some well-placed guidance.

Each article will include:

- **A familiar foothold:** something you already understand through experience.
- **An intellectual stretch:** an unfamiliar concept, theory or discovery.
- **A bridge between disciplines:** connections you might not have made yourself.
- **A thinking exercise:** somewhere you have to do some of the intellectual work.
- **Verifiable sources:** real research, books and institutions, with links.
- **Three diagnostic questions:** with definite answers, so we can measure understanding rather than agreement.

I'll keep a learning record in our conversation and use your answers to adjust the level. If something comes easily, we'll move faster. If something proves difficult, we'll approach it from another direction rather than simply repeat it.

One practical limitation: I can't independently initiate a message every morning from this chat. But when you come back, simply say **“Today's article”**, and we'll continue. I'll use the learning history available to me to avoid repetition.

## First, the three subjects I'm ruling out

Before choosing today's subject, these are the three I would probably offer almost anyone making this request:

1. **Cognitive biases:** why intelligent people make irrational decisions.
2. **Neuroplasticity:** how the brain changes through learning.
3. **Compound growth:** how small improvements accumulate into large results.

I'm excluding all three, along with their close relatives.

Now let's begin somewhere much more interesting.

---

# At the Edge of What You Know
### Article No. 01 · Friday, 25 December 2026

# The mathematics of waiting: Why a perfectly busy hotel can be a badly managed hotel

*Operations research · Mathematics · Healthcare · Economics*

**Reading time:** 10–12 minutes  
**Difficulty:** 3/10, provisionally  
**New territory:** Queueing theory, variability and the hidden value of unused capacity

---

## 1. A disagreement between two hotel managers

Imagine you are attending a meeting with the general manager of a hotel very much like yours.

He has been looking at the housekeeping figures.

> “We pay fourteen room attendants for eight hours each. That's 112 hours of labour. I want to see 112 hours of productive work. If somebody finishes early or has time to spare, we're wasting money.”

He puts a spreadsheet in front of you. Every hour of every person's working day has been assigned to a task.

There are no gaps.

On paper, it is beautiful.

But something about it makes you uncomfortable.

You know that tomorrow:

- A guest might leave considerably later than expected.
- One room might require twice its usual cleaning time.
- Somebody might discover a broken shower.
- The laundry delivery might arrive late.
- A family might request three additional beds.
- Reception might suddenly need five particular rooms ready immediately.

You have probably experienced every one of these situations.

You know instinctively that a schedule with no room for surprises is dangerous.

But suppose the manager asks you to **prove it mathematically**.

Could you?

By the end of today's article, you'll understand why his apparently efficient plan contains a mathematical weakness.

And why the same weakness can cause patients to wait hours in emergency departments, ships to wait outside ports, and computers to become painfully slow.

---

## 2. A curious discovery in Copenhagen

In the early twentieth century, a Danish mathematician named **Agner Krarup Erlang** was working for the Copenhagen Telephone Company.

The company faced an expensive problem.

If it installed too few telephone connections, customers could not get through when they wanted to make calls.

If it installed too many, expensive equipment sat unused.

How many connections should it build?

The obvious answer was to calculate average demand and install enough capacity to meet it.

But there was a problem.

People did not make telephone calls at evenly spaced intervals.

Sometimes practically nobody called. Sometimes many people called at once.

In 1909, Erlang published a foundational paper on the mathematical relationship between probability and telephone conversations. His work helped establish an entire field of mathematics now called **queueing theory**.

Today, its descendants are used in hospitals, airports, manufacturing, telecommunications and computer networks.

The extraordinary thing is that this field also has something important to say about your fourteen room attendants.

**Source:** [University of St Andrews — Biography of Agner Krarup Erlang](https://mathshistory.st-andrews.ac.uk/Biographies/Erlang/)

---

## 3. Two hotels with exactly the same workload

Let's simplify your hotel considerably so we can see the underlying mechanism.

Imagine a small hotel with one room attendant.

She takes exactly 30 minutes to clean a room. She can therefore clean two rooms per hour.

Now consider two different mornings.

### Hotel A: Predictable departures

| Guest checks out | Cleaning begins | Waiting time before cleaning |
|---|---|---:|
| 8:00 | 8:00 | 0 min |
| 8:30 | 8:30 | 0 min |
| 9:00 | 9:00 | 0 min |
| 9:30 | 9:30 | 0 min |

Four rooms. Two hours of work. No room waits to begin cleaning.

### Hotel B: Unpredictable departures

| Guest checks out | Cleaning begins | Waiting time before cleaning |
|---|---|---:|
| 8:00 | 8:00 | 0 min |
| 8:05 | 8:30 | 25 min |
| 8:10 | 9:00 | 50 min |
| 9:45 | 9:45 | 0 min |

Again, four rooms. Again, two hours of work.

But now the rooms have accumulated **75 minutes of waiting** before cleaning even begins.

And the attendant has been idle for fifteen minutes between 9:30 and 9:45.

Notice something peculiar.

Hotel B experienced both:

- A period when there was too much work.
- A period when there was insufficient work.

Neither the total workload nor the attendant's speed changed.

Only the distribution of work in time changed.

### Pause and think

Suppose you were shown only the total number of rooms cleaned and the total hours worked.

Would you be able to distinguish these two mornings?

You wouldn't.

That is our first important discovery:

> **An average can describe how much work exists while concealing how difficult that work is to manage.**

The mathematical name for the feature that distinguishes these mornings is **variability**.

---

## 4. The dangerous journey from 80% to 95%

Now we're going to stretch a little further.

In operations research, there is a concept called **utilisation**.

It measures how much of a system's available processing capacity is demanded, on average.

The formula is remarkably simple:

\[
\text{Utilisation}=
\frac{\text{Average incoming workload}}
{\text{Available processing capacity}}
\]

Imagine a laundry facility capable of processing 100 sets of sheets per hour.

| Sets arriving per hour | Utilisation |
|---:|---:|
| 50 | 50% |
| 70 | 70% |
| 80 | 80% |
| 90 | 90% |
| 95 | 95% |
| 99 | 99% |

A conventional manager might look at this table and conclude that 99% is the ideal.

Almost nothing is being wasted.

But let's introduce a little randomness into the arrivals and processing times.

In one of the simplest mathematical models of a queue, known as an **M/M/1 queue**, the average waiting time before service is given by this relationship:

\[
W_q=\frac{\rho}{1-\rho}\times S
\]

Don't worry about memorising the symbols.

- \(W_q\) means average time spent waiting before processing.
- \(\rho\), the Greek letter rho, means utilisation expressed as a decimal.
- \(S\) means average time required to process one job.

This particular model assumes random independent arrivals, exponentially distributed processing times, one server, and stable demand below capacity. Real hotels are more complicated. We're using it as a mathematical microscope to isolate one effect.

Let's imagine that processing a job takes an average of ten minutes.

Here's what happens.

| Utilisation | Average waiting time |
|---:|---:|
| 30% | 4.3 minutes |
| 50% | 10 minutes |
| 60% | 15 minutes |
| 70% | 23.3 minutes |
| 80% | 40 minutes |
| 85% | 56.7 minutes |
| 90% | 90 minutes |
| 95% | 190 minutes |
| 99% | 990 minutes |

Read those last three rows again.

Increasing utilisation from 90% to 95% more than doubles the average waiting time in this model.

Increasing it from 95% to 99% increases waiting time more than fivefold.

We have not made the worker slower.

We have not made the individual jobs more difficult.

We have simply removed most of the system's ability to absorb surprises.

**Source:** [MIT OpenCourseWare — Introduction to Probability, Lecture 24: Finite-State Markov Chains and M/M/1 Queues](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/)

---

## 5. Why does waiting increase so dramatically?

Imagine that you have a bucket under a tap.

The bucket has a small hole in the bottom through which water escapes.

- Water entering represents incoming work.
- Water escaping represents completed work.
- Water collecting in the bucket represents unfinished work.

Now suppose water escapes at a rate of ten litres per minute.

If water enters at an average of five litres per minute, an unexpected extra ten litres will take approximately two minutes to disappear, assuming the ordinary inflow continues steadily.

You have five litres per minute of spare capacity.

But suppose water normally enters at nine litres per minute.

Now that same unexpected ten litres takes ten minutes to disappear.

At 9.9 litres per minute, it takes 100 minutes.

| Normal incoming water | Spare drainage capacity | Time to clear an extra 10 litres |
|---:|---:|---:|
| 5 L/min | 5 L/min | 2 minutes |
| 8 L/min | 2 L/min | 5 minutes |
| 9 L/min | 1 L/min | 10 minutes |
| 9.5 L/min | 0.5 L/min | 20 minutes |
| 9.9 L/min | 0.1 L/min | 100 minutes |

This is a simplified, steady-flow example, but it reveals the mechanism behind the queue.

**Spare capacity determines how quickly a system can recover from disruption.**

When there is almost no spare capacity, yesterday's disruption can still be affecting today's work.

And another disruption may arrive before the previous one has been resolved.

That is how backlogs become persistent.

---

## 6. Let's take this back to your hotel

You supervise fourteen room attendants in a 90-room hotel.

Let's create a hypothetical morning. These are illustrative figures, not assumptions about your actual cleaning standards.

Suppose:

- Fourteen attendants are working.
- Each has six hours available for direct room-related work, after allowing for breaks and other duties.
- The team therefore has 84 hours of direct working capacity.

Consider three possible plans.

| | Plan A | Plan B | Plan C |
|---|---:|---:|---:|
| Available hours | 84 | 84 | 84 |
| Expected scheduled work | 67.2 | 75.6 | 81.48 |
| Utilisation | 80% | 90% | 97% |
| Spare capacity | 16.8 h | 8.4 h | 2.52 h |

Now imagine that one attendant calls in sick.

You lose six hours of capacity.

Your team now has 78 hours available.

| | Plan A | Plan B | Plan C |
|---|---:|---:|---:|
| Revised utilisation | 86.2% | 96.9% | 104.5% |
| Remaining capacity | 10.8 h | 2.4 h | **−3.48 h** |

Under Plan C, even if everybody performs exactly as expected, there are already three hours and 29 minutes of work that cannot be completed within the available capacity.

And that is before a single additional problem occurs.

Now consider what often happens in workplaces operating under these conditions.

Management might attribute the resulting delays to:

- Poor organisation.
- Insufficient effort.
- Slow employees.
- Weak supervision.
- A lack of discipline.

Any of those could sometimes contribute.

But there may be something more fundamental going on.

**The system may have been designed in a way that makes failure predictable.**

This distinction matters enormously for someone responsible for other people's working conditions.

There is a difference between a person failing to meet a reasonable demand and a system making unreasonable demands of a person.

Mathematics can help distinguish them.

---

## 7. What this has to do with your daughter's future patients

Now let's leave the hotel and enter a hospital.

Imagine a hospital with 100 inpatient beds.

An administrator asks whether the hospital could become more efficient by increasing average bed occupancy from 85% to 98%.

After all, empty beds cost money.

But emergency patients do not arrive at convenient intervals. Nor can doctors always predict precisely when an existing patient will be well enough to go home.

A hospital operating with almost no vacant beds has very little capacity to absorb fluctuations.

A patient may be medically ready to leave the emergency department but unable to move to an inpatient ward because no suitable bed is available.

That patient continues occupying an emergency department treatment space.

Another patient must wait longer.

The congestion spreads backwards through the hospital.

In 1999, researchers Adrian Bagust, Michael Place and John Posnett published a study in the *British Medical Journal* using a computer simulation of emergency admissions and hospital bed availability.

Their model found that risks of bed shortages became appreciable as average occupancy rose above approximately 85%, and hospitals operating around 90% occupancy or more could expect regular shortages and periodic bed crises under the conditions modelled.

That does not mean 85% is a universal law for every hospital. The appropriate level depends on hospital size, patient population, staffing, variability and other factors.

But it demonstrates something profound.

A vacant hospital bed can have value **before anyone occupies it**.

Its availability provides the hospital with the ability to respond.

**Source:** [Bagust, Place & Posnett (1999) — Dynamics of bed use in accommodating emergency admissions, BMJ](https://www.bmj.com/content/319/7203/155)

### A connection worth keeping

The next time your daughter encounters the subject of emergency department congestion in her nursing studies, you will have a mathematical way to understand part of the problem.

Not just that hospitals need more resources, but why relatively small changes in available capacity can sometimes produce disproportionately large changes in waiting times.

You and your daughter work in very different environments.

But underneath them, some of the same mathematics is operating.

---

## 8. A more advanced idea: There are three ways to fight a queue

In 1961, a British mathematician named **John Kingman** published research that helped explain waiting times in more general systems than the simple model we examined earlier.

A widely used approximation associated with his work can be written as:

\[
W_q \approx
\underbrace{\frac{C_a^2+C_s^2}{2}}_{\text{Variability}}
\times
\underbrace{\frac{\rho}{1-\rho}}_{\text{Utilisation}}
\times
\underbrace{S}_{\text{Processing time}}
\]

You don't need to calculate this today.

I want you to notice how it is organised.

There are three main components:

1. Variability in when work arrives and how long it takes.
2. Utilisation of available capacity.
3. Average processing time.

That means there are three broad mathematical approaches to reducing waiting in this model.

### Strategy one: Reduce processing time

For example:

- Position cleaning supplies closer to where they are used.
- Eliminate unnecessary journeys to the linen room.
- Repair equipment that slows work down.
- Improve communication with maintenance.

The aim is to remove unnecessary work, not make people work at an exhausting pace.

### Strategy two: Reduce utilisation

For example:

- Bring in additional support during predictable peaks.
- Avoid scheduling nonessential deep-cleaning tasks during the busiest departure periods.
- Maintain some flexible capacity for unexpected problems.

### Strategy three: Reduce variability

This is perhaps the most intellectually interesting of the three.

For example:

- Obtain more accurate information about expected departure times.
- Arrange staggered laundry deliveries.
- Identify unusually demanding rooms before allocating work.
- Coordinate priority rooms with reception earlier.
- Spread flexible tasks across quieter periods.

Notice that the third strategy can improve performance **without increasing staffing or making anybody clean faster**.

You are changing the pattern of work rather than its total quantity.

And that is a fundamentally different kind of management.

**Sources:**

- [Kingman, J. F. C. (1961) — The Single Server Queue in Heavy Traffic, Cambridge University Press](https://doi.org/10.1017/S0305004100036094)
- [Hopp & Spearman — *Factory Physics*, an operations management textbook](https://books.google.com/books?q=Factory+Physics+Hopp+Spearman+variability+utilization)

---

## 9. A problem for you to think through

Imagine that your general manager gives you a choice between two improvements.

### Option A

A new piece of equipment that reduces average room-cleaning time by 5%.

### Option B

A new coordination procedure between reception and housekeeping that makes the arrival of cleaning work considerably more predictable.

Which should you choose?

There isn't enough information yet.

That's deliberate.

A person who understands today's article should recognise that both improvements could reduce delays, but through different mechanisms.

You would need to investigate:

- How unpredictable the workload currently is.
- How busy the team already is.
- How much the proposed procedure would reduce variability.
- Whether the equipment genuinely saves time across different kinds of rooms.
- What each improvement costs.

This is the beginning of thinking like an **operations researcher**.

Instead of asking only, “How can we work faster?” you begin asking, “Which feature of the system is producing the delay?”

Those are very different questions.

---

## 10. The deeper economic and human question

Let's finish by examining an assumption that influences much of modern working life.

> If a resource is not being used, it is being wasted.

At first, that sounds entirely reasonable.

But consider the following:

- A fire engine waiting at the station.
- An empty emergency hospital bed.
- A spare tyre in a car.
- A backup electricity generator.
- An employee available to respond when something goes wrong.

Each may appear unproductive if measured only by how frequently it is used.

Yet part of its economic value comes from being available when needed.

In economics and management, this connects to ideas about **reserve capacity**, **resilience** and the **option value of flexibility**.

Of course, unlimited spare capacity would be expensive. A hotel cannot employ thirty people to do the ordinary work of fourteen simply because something unexpected might happen.

The question is not whether spare capacity costs money.

It does.

The more sophisticated question is:

**How much does the absence of spare capacity cost?**

That cost might appear in forms that are harder to see on a spreadsheet:

- Overtime.
- Guest compensation.
- Delayed check-ins.
- Cleaning mistakes.
- Staff exhaustion.
- Absenteeism.
- Employee turnover.
- Damage to the hotel's reputation.

A good manager must consider both sides of that calculation.

The cheapest staffing arrangement on paper is not necessarily the least expensive arrangement in reality.

---

# What I want you to take away

If you remember only one idea from today's article, make it this:

> **In a system where work arrives unpredictably, unused capacity is not necessarily wasted capacity. It is also the system's ability to recover from uncertainty.**

And there are four supporting ideas I would like you to make your own.

| Concept | Meaning |
|---|---|
| **Utilisation** | The proportion of available capacity demanded by incoming work. |
| **Variability** | How much arrivals and processing times fluctuate. |
| **Nonlinear relationship** | A small change in one quantity can produce a disproportionately large change in another. |
| **Reserve capacity** | The capacity available to absorb unexpected demands and recover from disruptions. |

You don't need to remember Erlang's biography or reproduce Kingman's equation.

What matters is that you can recognise these principles operating somewhere you have never encountered them before.

That is a stronger form of knowledge than memorisation.

---

## Your learning record

| | |
|---|---|
| **Article** | 001 |
| **Field introduced** | Operations research |
| **Existing knowledge used** | Staffing, unpredictable workloads, room readiness |
| **New mathematical skill** | Reasoning with capacity ratios and nonlinear relationships |
| **Cross-disciplinary connection** | Hospital bed management and emergency care |
| **Current difficulty** | 3/10 — awaiting calibration |
| **Understanding** | Not yet assessed |

I'll use your answers below to decide how far to stretch you next time. We won't necessarily stay in mathematics or hotel management. Over time, I want us to venture into fields such as linguistics, evolutionary biology, anthropology, philosophy, physics, epidemiology, political economy and the history of knowledge.

Your experiences will be our starting points, not the limits of our curriculum.

---

# Your three questions

Try to answer without looking back at the article. You may use a calculator. These are designed to distinguish understanding from simply remembering a sentence.

### Question 1 — Applying the mathematics

A hospital laboratory can process 120 blood samples per hour. It receives an average of 102 samples per hour.

An unexpected delivery of 36 additional samples arrives.

Assuming ordinary arrivals continue at exactly 102 per hour and the laboratory maintains its full processing speed, **how many hours will it take to eliminate the additional backlog?**

### Question 2 — Understanding the mechanism

Two laundries have identical equipment, identical average processing times and identical average utilisation of 85%.

Laundry A receives deliveries at evenly spaced intervals.

Laundry B receives the same average quantity of laundry, but deliveries arrive in unpredictable clusters.

Assuming all other conditions are equal, **which laundry should have the longer average waiting time?**

- A. Laundry A
- B. Laundry B
- C. Both should have identical waiting times.

### Question 3 — Making the intellectual leap

In the simple M/M/1 model introduced earlier, a service desk takes an average of five minutes to deal with each customer.

At 80% utilisation, its average waiting time before service is 20 minutes.

Management increases utilisation to 90%, without changing the average service time.

Using the relationship

\[
\text{Waiting time}=
\frac{\text{Utilisation}}{1-\text{Utilisation}}
\times\text{Average service time},
\]

**what is the new average waiting time, and by what percentage has the waiting time increased?**
