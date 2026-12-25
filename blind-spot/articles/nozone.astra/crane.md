I like this idea. Let's make it a long-running education built around you. Not a collection of interesting facts, but a way of steadily increasing the range of things you can reason about for yourself.

I'll use what you already understand — machinery, construction, baseball statistics, fishing, family life and practical problem-solving — as starting points for exploring unfamiliar territory. But I won't confine you to those subjects.

We'll venture into physics, economics, psychology, mathematics, biology, engineering, philosophy, history, medicine, computer science and beyond.

**The aim is to teach you things that change how you see the world once you've understood them.**

### How we'll do it

- **Difficulty:** Just beyond your current understanding. Challenging, but reachable through reasoning.
- **Connections:** Use familiar knowledge to unlock unfamiliar ideas, and connect apparently unrelated fields.
- **Active thinking:** Give you opportunities to work things out before revealing the explanation.
- **Evidence:** Provide real, checkable sources for the important claims.
- **Progression:** Keep track of what we've covered, build on it and avoid unnecessary repetition.
- **Assessment:** Finish every article with three objectively answerable questions. Your answers will help me calibrate the next lesson.

I'll distinguish between knowing the name of something and genuinely understanding it.

One practical limitation: I can't independently start a conversation every morning from this chat. But whenever you send **“Today's article”**, I'll continue the series. Keeping this conversation going will help preserve our learning record.

Let's begin.

---

# Day 1 — Why the World Looks Different Depending on Where You Stand

### The Inspection Paradox: How perfectly accurate observations can produce misleading conclusions

**Friday, 25 December 2026**

| | |
|---|---|
| Fields | Mathematics, statistics, engineering, everyday decision-making |
| Difficulty | ◆◆◇◇◇ |
| Reading time | 8–10 minutes |
| Central skill | Recognising hidden bias in observations |
| Mathematical requirements | Addition, multiplication and averages |

---

## 1. A strange problem at a bus stop

Imagine that you're waiting for a bus in Busan.

The bus company publishes its performance figures. According to its records, a bus arrives every 10 minutes on average.

You arrive at the bus stop at a random time, without checking the timetable.

How long should you expect to wait?

The obvious answer is five minutes.

Sometimes you'll arrive just before a bus. Sometimes you'll just miss one. On average, you should wait half the interval.

That seems completely reasonable.

**But the answer can be eight minutes and twelve seconds, even when the bus company's figures are completely accurate.**

Nobody has lied.

Nobody has made an arithmetic mistake.

You haven't been particularly unlucky.

Something deeper is happening.

Let's discover what it is.

---

## 2. Two bus companies

Imagine two companies operating the same route.

### Company A — Regular service

A bus arrives exactly every 10 minutes.

```text
Bus         Bus         Bus         Bus
 ●-----------●-----------●-----------●
    10 min      10 min      10 min
```

### Company B — Irregular service

Its buses alternate between gaps of 2 minutes and 18 minutes.

```text
Bus Bus                     Bus Bus
 ●--●-----------------------●--●
  2           18             2
```

Calculate their average intervals.

**Company A:**

(10 + 10) ÷ 2 = 10 minutes

**Company B:**

(2 + 18) ÷ 2 = 10 minutes

Both companies operate the same number of buses per hour.

Both can honestly advertise an average interval of 10 minutes.

But would you be equally happy waiting for either service?

Before reading further, consider this:

> If you arrive at a completely random moment, are you equally likely to arrive during the 2-minute gap and the 18-minute gap?

Your instinct might already be telling you something important.

---

## 3. The hidden difference

Look at a complete 20-minute cycle for Company B.

Each square represents one minute.

```text
Short gap    Long gap
🟩🟩         🟥🟥🟥🟥🟥🟥🟥🟥🟥
             🟥🟥🟥🟥🟥🟥🟥🟥🟥
```

There are two intervals.

- One short interval.
- One long interval.

If you randomly choose **an interval**, the probability of choosing either is 50%.

But if you randomly choose **a moment in time**, something changes.

| | Short gap | Long gap |
|---|---:|---:|
| Duration | 2 min | 18 min |
| Share of intervals | 50% | 50% |
| Share of total time | 10% | 90% |
| Probability of arriving during it | 10% | 90% |

You are nine times more likely to arrive during the long gap.

Not because the long gaps occur more frequently.

Because they give you nine times as much opportunity to encounter them.

**Longer events are more likely to be observed when you sample at a random moment.**

This phenomenon is called the **inspection paradox**, a form of length-biased sampling.

It is a fundamental idea in probability theory.

---

## 4. Let's calculate your actual waiting time

If you arrive somewhere within a 2-minute gap, your average remaining wait is one minute.

If you arrive somewhere within an 18-minute gap, your average remaining wait is nine minutes.

But those two situations don't occur equally often from your perspective.

| Situation | Probability | Average wait | Contribution |
|---|---:|---:|---:|
| Short gap | 10% | 1 min | 0.1 min |
| Long gap | 90% | 9 min | 8.1 min |
| **Total** | | | **8.2 min** |

Therefore:

\[
(0.1\times1)+(0.9\times9)=8.2
\]

Your expected waiting time is **8 minutes and 12 seconds**.

Compare the companies:

| | Company A | Company B |
|---|---:|---:|
| Average bus interval | 10 min | 10 min |
| Buses per hour | 6 | 6 |
| Average passenger wait | 5 min | 8.2 min |
| Increase in waiting time | — | **64%** |

Company B makes its passengers wait 64% longer, despite operating exactly as many buses.

We've just discovered something with important economic and engineering consequences:

> **Improving consistency can improve performance without increasing capacity.**

You don't necessarily need more buses. Sometimes you need better spacing.

---

## 5. What this has to do with your crane

Let's move from public transport to construction.

Imagine a hypothetical construction site where a particular lifting operation experiences ten interruptions during a shift.

Nine of them last one minute each.

One lasts 21 minutes.

| Type of interruption | Number | Duration each | Total lost time |
|---|---:|---:|---:|
| Minor | 9 | 1 min | 9 min |
| Major | 1 | 21 min | 21 min |
| **Total** | **10** | | **30 min** |

The site manager reviews the incident log.

He concludes:

> “Ninety percent of our interruptions are minor. We should concentrate on preventing those.”

Meanwhile, another manager occasionally observes the operation at randomly chosen times.

Whenever he happens to observe an interruption, there's a 70% probability that he's witnessing the major one.

He concludes:

> “The long interruptions dominate our downtime.”

Which manager is right?

Both.

But they're answering different questions.

The first manager is measuring the **frequency of interruptions**.

The second is measuring the **distribution of lost time**.

If the objective is to recover productive time, eliminating that single 21-minute interruption would recover more time than eliminating all nine minor interruptions combined, assuming equal feasibility and no other consequences.

Of course, actual safety priorities must also account for severity and risk, not just lost production time.

The broader lesson is that the way you collect information determines which part of reality becomes visible.

### Three different questions, three different answers

| Question | Answer |
|---|---:|
| What percentage of interruptions are major? | 10% |
| What percentage of interrupted time comes from major interruptions? | 70% |
| What is the average duration per interruption? | 3 minutes |

Every number is correct.

Each describes something different.

A person who doesn't understand the distinction can make a poor decision using entirely accurate data.

---

## 6. Now let's take it into baseball

Since you've spent years reading Lotte Giants statistics, consider a slightly different problem.

Imagine a simplified professional baseball league.

Over a long period, players entering the league fall into two groups:

- 80% have professional careers lasting one season.
- 20% have professional careers lasting ten seasons.

Assume the same number of new players enter every year, and the league has been operating long enough to reach a stable population.

If you randomly select someone who has just entered professional baseball, what is the probability that he'll have a ten-season career?

Obviously, 20%.

But suppose you randomly select someone from the league's **currently active players**.

Is the answer still 20%?

Think about it before continuing.

### Imagine 100 new players entering every year

| Career type | New players per year | Seasons played | Active player-seasons generated |
|---|---:|---:|---:|
| Short career | 80 | 1 | 80 |
| Long career | 20 | 10 | 200 |
| **Total** | **100** | | **280** |

The long-career players occupy 200 of the 280 active playing positions in this simplified steady-state model.

\[
\frac{200}{280}\approx71.4\%
\]

Although only 20% of incoming players will have long careers, approximately 71.4% of the players you encounter in a snapshot of the league will belong to that group.

This is the bus problem again.

Except:

- Bus intervals have become baseball careers.
- Minutes have become seasons.
- The random passenger has become the person examining today's roster.

Long careers offer more opportunities to be observed.

### Why this matters

Suppose someone studies only the people currently playing professional baseball and uses their completed career lengths, once known, to estimate the career prospects of a new rookie.

They could dramatically overestimate the rookie's prospects.

They've selected a population in which longevity itself increases the chance of inclusion.

This is related to **survivorship bias**, although the more precise mechanism in this example is length-biased sampling.

And now we've reached a more general principle.

**The population you can currently see might be very different from the population that originally entered.**

---

## 7. The same mathematics appears in medicine

Imagine two illnesses.

- Illness A lasts one month.
- Illness B lasts twelve months.

Suppose exactly 1,000 people develop each illness every month, and the rate remains stable over time.

A researcher visits hospitals on one particular day and counts existing cases, assuming all cases are detectable and included.

What will they find?

| | Illness A | Illness B |
|---|---:|---:|
| New cases per month | 1,000 | 1,000 |
| Duration | 1 month | 12 months |
| Existing cases | 1,000 | 12,000 |

Illness B appears twelve times as common among existing patients.

Yet people develop both illnesses at exactly the same rate.

Medicine distinguishes between these two measurements:

- **Incidence:** How frequently new cases arise.
- **Prevalence:** How many people currently have the condition.

Under appropriate steady-state conditions, the relationship is approximately:

\[
\text{Prevalence}
\approx
\text{Incidence rate}\times\text{Average duration}
\]

This also helps explain why medical screening programmes can disproportionately detect slower-progressing diseases.

A disease that remains detectable for a long time has more opportunities to be discovered during routine screening than a rapidly progressing one.

This is known in epidemiology as **length-time bias**.

It is one reason why longer survival among people diagnosed through screening does not, by itself, prove that screening has prevented deaths.

You need additional evidence.

Notice how far we've travelled from a bus stop without changing the fundamental mathematics.

---

## 8. A step beyond: Why variation itself has a cost

Now we're going to push slightly beyond the basic concept.

You don't need to memorise the following equation. I want you to understand what it reveals.

For a repeating or stationary bus service, assuming passengers arrive independently at random times, the expected waiting time can be written as:

\[
\boxed{
E[W]=\frac{\mu}{2}+\frac{\sigma^2}{2\mu}
}
\]

Where:

- \(E[W]\) = expected waiting time.
- \(\mu\) = average interval between buses.
- \(\sigma^2\) = variance of those intervals.

Variance is a mathematical measure of how spread out the values are around their average.

The equation contains two parts.

### Part one: The unavoidable average wait

\[
\frac{\mu}{2}
\]

If buses arrive every ten minutes with perfect regularity:

\[
10\div2=5
\]

Five minutes of average waiting.

### Part two: The penalty for inconsistency

\[
\frac{\sigma^2}{2\mu}
\]

This is the extra waiting caused by irregularity.

For Company B, its intervals are 2 and 18 minutes.

Both differ from the average of 10 by eight minutes.

The variance is:

\[
\frac{(2-10)^2+(18-10)^2}{2}=64
\]

Therefore, the additional waiting is:

\[
\frac{64}{2\times10}=3.2
\]

Add the two parts:

\[
5+3.2=8.2
\]

Exactly the answer we calculated earlier.

But here's the important discovery.

**Because variance cannot be negative, irregular spacing cannot improve the average wait of randomly arriving passengers when the average interval stays fixed.**

Let's compare several services.

| Alternating bus intervals | Average interval | Average passenger wait |
|---|---:|---:|
| 10 and 10 minutes | 10 min | 5.0 min |
| 8 and 12 minutes | 10 min | 5.2 min |
| 6 and 14 minutes | 10 min | 5.8 min |
| 4 and 16 minutes | 10 min | 6.8 min |
| 2 and 18 minutes | 10 min | 8.2 min |
| 1 and 19 minutes | 10 min | 9.05 min |

Notice that the penalty grows increasingly quickly.

The deviations are squared.

Doubling the size of the deviations quadruples the extra waiting time in these examples.

This is a doorway into an entire field of mathematics called **queueing theory**, which studies how waiting, congestion, capacity and randomness interact.

It is used in:

- Construction logistics
- Container ports
- Hospital emergency departments
- Manufacturing
- Internet infrastructure
- Traffic engineering
- Airport operations
- Supply-chain management

Later in this series, we'll explore why running a resource at nearly 100% utilisation can cause waiting times to explode, even when its average capacity appears sufficient.

---

## 9. A practical mental tool to keep

Whenever someone presents you with an average, a survey result, an observation or a statistic, ask yourself three things.

### ① What exactly was selected?

Was it an event, a person, a moment in time, a completed operation or something currently in progress?

### ② Did every item have an equal chance of being selected?

Could something lasting longer, occurring more visibly or remaining available longer have had more opportunities to enter the sample?

### ③ Does the measurement answer the question being asked?

Are we measuring frequency when we actually care about time? Are we examining existing members when we want to understand newcomers?

These questions will help you recognise misleading statistics even when the calculations themselves are correct.

A statistic can be accurate.

The person presenting it can be honest.

And the conclusion can still be wrong.

---

## The one idea I want you to remember

> **When you observe the world at a random moment, you are more likely to encounter things that last longer. What you encounter frequently is not necessarily what begins frequently.**

That principle connects bus schedules, crane interruptions, baseball careers and medical diagnoses.

Once you recognise the underlying structure, you no longer need to learn each example separately.

That's what it means to acquire a transferable mental model.

---

## Sources and further reading

These are real sources you can use to check today's central ideas.

### 1. Jake VanderPlas — *The Waiting Time Paradox*

A detailed mathematical and computational exploration of why actual bus waiting times can exceed what simple averages suggest.

[Read the article — Pythonic Perambulations](https://jakevdp.github.io/blog/2018/09/13/waiting-time-paradox/)

**Recommended starting point.** You can skip the computer programming sections and concentrate on the explanations and graphs.

### 2. Allen B. Downey — *The Inspection Paradox Is Everywhere*

A discussion of how inspection bias appears across everyday experiences, including transportation and education.

[Read the article — Probably Overthinking It](https://allendowney.blogspot.com/2015/08/the-inspection-paradox-is-everywhere.html)

### 3. National Cancer Institute — *Cancer Screening Overview*

An authoritative medical explanation of screening biases, including length bias and lead-time bias, and why survival statistics must be interpreted carefully.

[Read the professional reference — National Cancer Institute](https://www.cancer.gov/about-cancer/screening/hp-screening-overview-pdq)

### 4. CDC — *Principles of Epidemiology: Measures of Risk*

An introduction to incidence, prevalence and the difference between measuring new cases and existing cases.

[Read the reference — Centers for Disease Control and Prevention](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html)

*The construction and baseball examples in today's article are hypothetical illustrations I constructed using the same mathematical principles, not reported site or KBO statistics.*

---

## Your learning record

| Day | Concept | Status |
|---|---|---|
| 1 | Inspection paradox | Introduced |
| 1 | Length-biased sampling | Introduced |
| 1 | Weighted averages | Applied |
| 1 | Variance and waiting time | Introduced |
| 1 | Incidence versus prevalence | Introduced |

I'll update the status based on your answers rather than assume that reading something means you've mastered it.

---

# Today's three questions

Try to answer without looking back at the article. A calculator is fine. I'm testing your reasoning, not your mental arithmetic.

### Question 1 — Understanding the principle

A factory experiences two types of machine stoppages.

- Eight stoppages lasting 3 minutes each.
- Two stoppages lasting 18 minutes each.

An inspector visits at a randomly selected moment and happens to find the machine stopped.

**What is the probability, as a percentage, that the inspector is witnessing one of the 18-minute stoppages?**

### Question 2 — Applying it to a different field

Every year, a fishing club accepts 100 new members.

- 90 members remain for exactly one year.
- 10 members remain for exactly nine years.

The club has operated this way for 30 years, with membership renewed and replaced annually at the same time.

You randomly select one currently active member.

**What is the probability that this person belongs to the nine-year membership group?**

### Question 3 — Transferring the knowledge

Two ferry companies operate routes of equal journey duration.

- Ferry A departs exactly every 12 minutes.
- Ferry B alternates between departure intervals of 5 minutes and 15 minutes.

You arrive at a random time without consulting either timetable.

**Which ferry company gives you the shorter expected waiting time, and by how many seconds?**
