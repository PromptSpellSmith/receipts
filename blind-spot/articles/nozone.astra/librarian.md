I love this idea. Let's make it a continuing, personalised education — something between a private tutorial, a very good literary magazine and a university course with no particular obligation to stay within one faculty.

You already have considerable expertise in language, literature, libraries and the ways people encounter knowledge. I'll use those as occasional bridges into less familiar territory, rather than continually teaching you things within your existing specialities.

We'll venture into statistics, philosophy, biology, economics, cognitive science, archaeology, physics, linguistics, the history of ideas and other fields. Sometimes the connection between successive articles will be quite unexpected.

### How we'll do it

- **One substantial article a day**, generally taking 8–12 minutes to read.
- **A deliberately chosen intellectual challenge.** Something just beyond what I think you already understand, without assuming specialist training.
- **Real, checkable sources**, including original research where appropriate.
- **Questions and little thought experiments** throughout, so that you're actively constructing an understanding.
- **Three diagnostic questions at the end**, with definite answers. I'll withhold the answers until you've had a go.
- **Adaptive difficulty.** Your answers will help me distinguish between a concept you've grasped, one you've partially grasped and one you're ready to take considerably further.

I'll keep a running curriculum within our conversation, distinguishing what we've covered from what you've demonstrated you understand. I'll revisit ideas when they unlock something new, rather than simply repeating them.

One practical limitation: I can't independently initiate a message each morning from here. But whenever you say **“Today's article”**, I'll continue the sequence. Keeping it in this conversation will help me maintain the most reliable record of our progress.

Let's begin.

---

# The Moving Edge
### No. 1 · Friday, 25 December 2026
## Why the books on loan are lying to you

*How an almost invisible mathematical bias distorts what we know about everything from public transport to cancer survival.*

**Fields:** Probability · Epidemiology · Sociology  
**Reading time:** 9 minutes  
**Difficulty:** 3/5 — conceptually challenging, mathematically accessible  
**Central idea:** The act of observing something can systematically change the kind of thing you are likely to observe.

---

### 1. A small mystery in your library

Imagine that you have decided to investigate how long pupils actually keep the books they borrow.

Your library management system is temporarily unable to produce historical circulation reports. It can, however, give you a list of every book currently out on loan.

You take that list on a randomly chosen school day. You subsequently follow up each of those loans until the book is returned, recording the total number of days each book was held.

You have hundreds of observations. Your measurements are accurate. You haven't deliberately selected particular pupils, year groups or kinds of books.

You calculate the average.

**Would you expect your result to be a reasonable estimate of the average length of a borrowing transaction?**

Stop for a moment before reading on.

There is a rather beautiful reason why the answer is no.

And it has nothing to do with forgetful children, overdue notices or the reliability of your library software.

It is a mathematical consequence of how you encountered the loans in the first place.

### 2. The extraordinary advantage of lasting longer

Let's simplify your library.

Suppose every borrowing transaction is one of two kinds:

- A short loan, lasting exactly **7 days**.
- A long loan, lasting exactly **21 days**.

Suppose that exactly half of all borrowing transactions are short and half are long.

The average duration of a loan is therefore:

\[
\frac{7+21}{2}=14\text{ days}
\]

Now imagine that 100 borrowing transactions begin every day, with 50 of each kind. We'll ignore weekends and holidays.

Once this pattern has been running for several weeks, how many loans of each kind will be active on any particular day?

| | Short loans | Long loans |
|---|---:|---:|
| New loans each day | 50 | 50 |
| Duration | 7 days | 21 days |
| Loans currently active | 350 | 1,050 |
| Share of active loans | 25% | 75% |

Although only half the borrowing transactions are long ones, three-quarters of the books currently out are on long loans.

Why?

Because every long loan has **three times as many opportunities to be observed**.

When you calculate the average duration of the loans in your snapshot, you get:

\[
(0.25\times7)+(0.75\times21)=17.5\text{ days}
\]

The true average is 14 days.

Your carefully conducted investigation has overestimated it by 25%.

And here's the particularly important part:

**Taking a much larger sample will not solve the problem.**

You could repeat your investigation across a thousand schools, collect a million observations and employ a team of exceptionally conscientious research assistants. Given the same underlying borrowing patterns and sampling method, your estimate would settle ever more confidently around the wrong figure.

You have encountered what statisticians call **length-biased sampling**, a form of selection bias closely associated with the *inspection paradox*.

### 3. Two apparently identical questions

Consider these two questions:

1. How long does the average borrowing transaction last?
2. How long does the average borrowing transaction that is currently in progress last?

At first glance, the second looks like a practical way of answering the first.

Mathematically, they are different questions.

The first gives every borrowing transaction an equal vote.

The second effectively gives every **day of every borrowing transaction** an equal vote.

Something that lasts 21 days gets 21 votes. Something that lasts seven days gets seven.

This distinction — between sampling events and sampling the time occupied by events — is one of those intellectual tools that, once acquired, begins to appear everywhere.

And it becomes considerably more interesting when we leave the library.

---

### 4. Why the bus really does take longer than it should

Imagine a bus service with an average interval of ten minutes between buses.

You arrive at the bus stop at a random time, without consulting the timetable.

How long should you expect to wait?

Five minutes seems an eminently sensible answer.

And if the buses arrive at perfectly regular ten-minute intervals, it is correct.

But suppose the buses are less reliable. They alternate between gaps of five minutes and gaps of fifteen minutes.

The average interval is still ten minutes.

Here is a stretch of the service:

```text
Bus     Bus                 Bus     Bus                 Bus
 │-------│-------------------│-------│-------------------│
    5           15              5           15
```

If you arrive at a randomly chosen moment, are you equally likely to find yourself in a five-minute gap and a fifteen-minute gap?

No.

The fifteen-minute gaps occupy three times as much time.

Consequently:

- You have a 25% chance of arriving in a short gap.
- You have a 75% chance of arriving in a long gap.

On average, you'll arrive halfway through whichever gap you encounter.

| Gap | Probability of encountering it | Average remaining wait |
|---|---:|---:|
| 5 minutes | 25% | 2.5 minutes |
| 15 minutes | 75% | 7.5 minutes |

Your expected waiting time is therefore:

\[
(0.25\times2.5)+(0.75\times7.5)
=\mathbf{6.25\ minutes}
\]

That is 25% longer than the apparently obvious answer.

The bus company can truthfully report that its buses run every ten minutes on average. Passengers can truthfully report an average wait substantially longer than five minutes.

Neither party is mistaken.

They are experiencing different statistical realities.

This is why **reliability**, independently of frequency, matters so much in public transport planning.

Two services can dispatch exactly the same number of buses per hour, yet one can provide a considerably better experience for passengers simply by spacing them more evenly.

#### Something to think about

Suppose you were responsible for improving a bus network with a severely constrained budget.

You might initially think that the only way to reduce passenger waiting times would be to purchase more buses and employ more drivers.

The mathematics suggests another possibility.

Reducing variation has value in its own right.

That insight travels well beyond public transport.

---

### 5. A little further into the mathematics

I'm going to take you one step beyond the intuitive explanation, because there's a particularly satisfying mathematical relationship hiding here.

You don't need to memorise it.

For a stable sequence of events sampled at a random point in time, the average total length of the interval you encounter is:

\[
\boxed{\text{Average encountered length}
=\mu+\frac{\sigma^2}{\mu}}
\]

Where:

- \(\mu\) is the ordinary average length.
- \(\sigma^2\) is the variance — a measure of how spread out the lengths are.

Variance is calculated by taking the average of the squared distances from the mean.

For our seven-day and 21-day loans, the mean is 14.

Both loan lengths are seven days away from the mean, so the variance is:

\[
\frac{(-7)^2+7^2}{2}=49
\]

Put that into our formula:

\[
14+\frac{49}{14}=17.5
\]

Exactly the result we obtained by counting the loans.

But look carefully at what the formula tells us.

The additional amount, the distortion caused by our sampling method, is determined by the variation in the underlying population relative to its mean.

**If every loan is the same length, there is no distortion.**

If loan lengths vary enormously, the distortion can be enormous too.

Imagine a library in which most books are returned promptly, but a small number remain out for months. Those exceptional loans could dominate a snapshot of currently borrowed books while being quite unrepresentative of ordinary borrowing behaviour.

The rare and the persistent can become disproportionately visible.

That last sentence is worth carrying into the next section.

---

### 6. The disturbing implications for cancer screening

Suppose two types of cancer exist in a hypothetical population.

They occur equally frequently.

- **Cancer A** develops slowly. It remains detectable by screening for eight years before producing symptoms.
- **Cancer B** develops rapidly. It remains detectable by screening for only two years before producing symptoms.

Imagine that a screening programme examines a large population at a particular moment.

For simplicity, assume that both types can be detected equally well during their respective detectable periods, that rates of new disease are stable, and that nobody has previously been screened.

Which type of cancer will the programme discover more frequently?

You now have the intellectual equipment to answer this.

Cancer A has an eight-year window of opportunity for detection. Cancer B has a two-year window.

Even though they arise equally frequently, the screening programme would be expected to find approximately four times as many cases of Cancer A.

| | Slow cancer | Fast cancer |
|---|---:|---:|
| Share of newly developing cases | 50% | 50% |
| Detectable period before symptoms | 8 years | 2 years |
| Expected share of screen-detected cases | 80% | 20% |

Now suppose researchers discover that people whose cancers are diagnosed through screening tend to live considerably longer after diagnosis than people whose cancers are diagnosed following symptoms.

Does that establish that screening is saving lives?

**Not by itself.**

Screening may have preferentially identified slower-developing cancers, which may already have had a better prognosis.

The patients in the two groups may have differed systematically before any treatment took place.

This is known in epidemiology as **length-time bias**.

It is one of the reasons that evaluating the effectiveness of cancer screening is much more difficult than simply comparing survival rates after diagnosis.

There is a second, related problem called *lead-time bias*.

Suppose a person develops cancer, experiences symptoms at 70 and dies at 75.

Without screening:

```text
Age 70: Diagnosis ─────────── Age 75: Death
              5-year survival
```

With screening:

```text
Age 65: Diagnosis ───────────────────── Age 75: Death
                     10-year survival
```

Survival following diagnosis has doubled.

The person's life has not been extended by a single day.

These are two distinct biases:

| Bias | What produces the apparent improvement? |
|---|---|
| Length-time bias | Screening disproportionately finds slower-developing disease. |
| Lead-time bias | Screening starts the survival clock earlier. |

Neither means that screening is ineffective. Many screening programmes have demonstrated real benefits.

They mean that researchers need evidence capable of distinguishing genuine improvements in health outcomes from improvements produced by the way outcomes are measured.

For this reason, well-designed randomised trials examining deaths from the relevant cancer among groups invited and not invited to screening are particularly valuable.

The question is not simply whether people live longer **after diagnosis**.

It is whether offering screening reduces their risk of dying from the disease.

That distinction has profound consequences for public health.

---

### 7. What a prison population cannot tell you

Let's move into sociology.

Suppose a journalist is investigating sentencing practices. She visits a prison, obtains permission to examine the records of all its current inmates and calculates the distribution of their original sentences.

She discovers that most prisoners are serving lengthy sentences.

She concludes that most people sentenced to imprisonment receive lengthy sentences.

What has she overlooked?

Imagine a simplified justice system in which:

- 90 people each year receive sentences of one year.
- 10 people each year receive sentences of ten years.

Assume everyone serves their full sentence and the pattern has been stable for many years.

At any given time, the prison will contain approximately:

- 90 people serving one-year sentences.
- 100 people serving ten-year sentences.

A majority of the prison population will be serving ten-year sentences, although only 10% of people entering prison receive them.

The journalist has confused the composition of the people **entering** a system with the composition of the people **occupying** it.

Economists and demographers have useful terminology for this distinction.

A **flow** is something measured over a period of time.

A **stock** is something measured at a particular moment.

| Flow | Stock |
|---|---|
| People becoming unemployed | People currently unemployed |
| New borrowing transactions | Books currently on loan |
| Patients admitted to hospital | Patients occupying hospital beds |
| New cases of a disease | People currently living with the disease |
| People entering prison | People currently imprisoned |

Stocks accumulate the consequences of flows, but their composition also depends on how long things remain in the system.

In epidemiology, the analogous distinction between new cases and existing cases is called **incidence** and **prevalence**.

A disease can become more prevalent even while its incidence remains unchanged, simply because people with it are living longer.

Which means that, under some circumstances, an increase in the number of people living with a disease can be evidence of medical progress.

---

### 8. A literary application: the illusion of the past

Now for a more speculative connection.

Imagine a future literary historian attempting to understand what New Zealanders were reading in the early twenty-first century.

She has access to surviving public and school library collections, but almost no circulation records.

What might she conclude?

She might find disproportionately large numbers of:

- Books regarded as culturally significant.
- Books made from particularly durable materials.
- Books by authors whose reputations endured.
- Books that were purchased but seldom handled.
- Books retained because librarians considered them important.

Meanwhile, some of the most enthusiastically read books might have disappeared precisely because they were loved to destruction.

Others might have been weeded because their intense popularity was relatively brief.

The surviving collection would tell her something extremely interesting. But it would not necessarily tell her what people most frequently read.

Here we are moving into the related territory of **survivorship bias** and the historical problem of archival survival.

The mathematics is not identical to that of the bus timetable. A book's probability of survival may depend on several interacting causes rather than simply its duration. But the deeper intellectual problem is closely related.

The evidence available to us is shaped by the processes that allowed it to remain available.

Consider what this might mean for our understanding of ancient literature, women's writing, working-class reading habits, oral traditions, ephemeral publishing and children's literature.

A canon is not merely a collection of works that were created.

It is also the outcome of centuries of selection, preservation, reproduction, institutional preference, accident and loss.

In a sense, every archive is the result of an experiment whose selection procedures we have only partially documented.

---

### 9. The intellectual habit to take away

Whenever you encounter a claim based on a survey, a collection, a population or a body of evidence, try asking yourself three things.

**What is the unit being sampled?**

A person? An event? A day? A surviving object? A person currently experiencing something?

**What determines its chance of appearing in the sample?**

Does longevity increase that chance? Visibility? Frequency? Wealth? Institutional approval? Physical durability?

**Is the population being observed actually the population about which the conclusion is being drawn?**

This last question is one of the most powerful tools you can acquire as a critical reader of nonfiction.

A researcher can measure everything correctly, employ impeccable arithmetic and report every observation honestly, yet still arrive at a deeply misleading conclusion.

The error may have occurred before the first measurement was made.

It may reside in the apparently innocent decision about where to look.

---

## Further reading and sources

I've chosen these to offer different levels of engagement. You certainly needn't read all of them.

### 1. The inspection paradox

**Allen B. Downey (2015), [The Inspection Paradox Is Everywhere](https://allendowney.blogspot.com/2015/08/the-inspection-paradox-is-everywhere.html).**

An accessible discussion by a computer scientist and statistics educator, exploring how this phenomenon appears in everyday experiences. A particularly good companion to today's article.

### 2. The mathematics of waiting

**Jake VanderPlas (2018), [The Waiting Time Paradox, or, Why Is My Bus Always Late?](https://jakevdp.github.io/blog/2018/09/13/waiting-time-paradox/)**

A more mathematical treatment, incorporating simulations and real public transport data. You can skip the programming sections and still get considerable value from the discussion and graphs.

### 3. Cancer screening and statistical bias

**US National Cancer Institute, [Cancer Screening Overview (PDQ®) – Health Professional Version](https://www.cancer.gov/about-cancer/screening/hp-screening-overview-pdq).**

An authoritative explanation of the methodological problems involved in establishing whether screening works, including lead-time bias, length bias and overdiagnosis.

### 4. Incidence and prevalence

**US Centers for Disease Control and Prevention, [Principles of Epidemiology in Public Health Practice, Lesson 3: Measures of Risk](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html).**

A clear introduction to the distinction between newly occurring cases of disease and the total population living with a disease.

### 5. A genuinely challenging extension

**John D. C. Little (1961), [A Proof for the Queuing Formula: L = λW](https://doi.org/10.1287/opre.9.3.383), *Operations Research*, 9(3), 383–387.**

The original paper establishing what is now known as *Little's Law*, an important relationship between the number of things in a system, their rate of arrival and the time they spend there. It provides the mathematical foundation for the stock-and-flow calculations we used in the library and prison examples.

This one is for intellectual exploration rather than required reading.

---

## Your three questions

These are designed to test three different levels of understanding: recognition, calculation and transfer. You shouldn't need to consult any external sources.

### Question 1 — Recognition

A hospital wants to establish the average duration of a spell of hospitalisation.

It has two possible research methods:

**A.** Randomly select 500 patients admitted during the previous calendar year and establish the eventual total duration of each admission.

**B.** Randomly select 500 patients occupying hospital beds at noon on a particular Wednesday and establish the eventual total duration of each admission.

Assuming the hospital's admission patterns are stable, all patients can be followed up, and lengths of stay vary, **which method will provide an unbiased estimate of the average duration of an admission, and which will tend to overestimate it?**

### Question 2 — Calculation in reverse

An employment researcher takes a random snapshot of people currently unemployed.

She discovers that:

- 60% are experiencing spells of unemployment that ultimately last twelve months.
- 40% are experiencing spells that ultimately last four months.

Assume these are the only two possible durations and that the rate and composition of people becoming unemployed have been stable for years.

**What percentage of all newly beginning spells of unemployment are twelve-month spells?**

This is deliberately a little harder. You need to reverse the distortion rather than calculate it in the original direction.

### Question 3 — Transfer to an unfamiliar setting

Astronomers discover two types of astronomical event.

- Type A events occur twice as frequently as Type B events.
- Type A events remain visible for three days.
- Type B events remain visible for fifteen days.

An observatory photographs the entire relevant region of space at a randomly chosen moment. Both types are equally detectable while visible.

**Of all the events visible in the photograph, what proportion would you expect to be Type B?**

Give your answer as either a fraction or a percentage.

---

*When you reply, just number your answers 1, 2 and 3. I'd be particularly interested in seeing your working for the second one, because it will help me calibrate the mathematical level of future articles.*

**Curriculum record · 001**  
Introduced: length-biased sampling, the inspection paradox, variance, stocks and flows, incidence and prevalence, length-time bias, lead-time bias and survivorship bias.  
Mastery: awaiting your answers.

*The object of this series is not simply to accumulate more knowledge. It is to acquire new ways of thinking with which to examine the knowledge you already possess.*
