I like this idea very much. You have something particularly valuable for this kind of learning: decades of practical experience against which you can test new ideas. You know how a colony behaves, how a factory works, how customers make decisions, and how often reality refuses to follow the textbook.

We can build on that.

I will treat these articles as a continuing, personalised course, but without a fixed syllabus. Sometimes we will begin with bees and end in mathematics. Sometimes we will begin with economics and end in evolutionary biology. Sometimes we will leave the apiary altogether.

I will use Vygotsky's approach in three layers:

- **Familiar ground:** something you already understand through experience.
- **The growing edge:** something you could understand with a little guidance, even if it initially feels unfamiliar.
- **Independent thinking:** a problem for which I deliberately leave some of the work to you.

Your answers will help me decide whether to go deeper, move sideways into another field, or provide another stepping stone.

I will also keep a running record of our subjects and your demonstrated understanding, using the conversation history available to me, so that we build rather than repeat.

One practical limitation: I cannot independently send you a new article every morning from this chat. But whenever you write **“Today's article”**, I'll continue the series. You won't need to explain the arrangement again in this conversation.

Let's begin.

---

# The Growing Edge
### Article No. 1 — Friday, 25 December 2026

# When 42 beehives are really only two

*What a mistake in agricultural science can teach us about knowledge, evidence and the limits of experience.*

**Fields:** Beekeeping · Statistics · Experimental science · Industrial engineering  
**Reading time:** 9 minutes  
**New intellectual tool:** The experimental unit

---

## 1. An experiment outside Maribor

Imagine that this coming summer you decide to investigate a question.

**Does a reflective white hive roof reduce the work a colony must do to regulate its internal temperature during a heatwave?**

You have 42 colonies distributed between your two apiaries.

For the sake of our experiment, let us imagine there are 21 at each site.

You paint the roofs at the first apiary white. You leave the roofs at the second apiary as they are.

You install temperature sensors, check the colonies regularly and record the results throughout July.

At the end of the month, your notebook contains the following results.

| Observation | White roofs | Standard roofs |
|---|---:|---:|
| Colonies | 21 | 21 |
| Average afternoon brood-area temperature | 34.8°C | 35.5°C |
| Colonies observed bearding heavily | 4 | 13 |
| Average July honey gain | 18.6 kg | 16.2 kg |

*These are invented figures for our thought experiment, not published research.*

The results look convincing.

The white-roofed colonies maintained a lower temperature, appeared to need less external clustering and produced more honey.

You have 42 colonies, a month of measurements and perhaps thousands of individual temperature readings.

Now imagine you send your findings to a university researcher.

She writes back:

> Interesting observations. Unfortunately, your experiment has only one independent experimental unit per treatment.

One?

You have 42 colonies.

How can she possibly be right?

**Before reading further, try to formulate her objection yourself.**

---

## 2. The invisible passenger

The difficulty is that when you changed the roof colour, you also changed something else.

The location.

Perhaps the first apiary:

- Receives more afternoon shade.
- Has slightly better air circulation.
- Is closer to a reliable water source.
- Has access to different forage.
- Experiences cooler nights.
- Sits on soil that retains more moisture.

Some of these differences you may know about. Others you may never have noticed.

The problem is not simply that the two locations are different.

The problem is that **roof colour and location are inseparable in your experiment.**

Every colony with a white roof is at the first site. Every colony with a standard roof is at the second.

There is no observation that allows you to distinguish the effect of the roof from the effect of the location.

In science, this is called **confounding**.

And treating the 21 colonies at each site as though they were 21 independent repetitions of your treatment is an example of **pseudoreplication**.

It is one of the most important and surprisingly persistent mistakes in experimental science.

In 1984, ecologist Stuart Hurlbert published a landmark paper explaining this problem in ecological research. His paper remains a standard reference more than four decades later.[1]

The central distinction is simple, but profound:

**The number of things you measure is not necessarily the number of independent tests you have performed.**

---

## 3. You probably encountered this in the truck factory

Let us leave the bees for a moment.

Imagine that the factory where you worked wanted to investigate whether a new cutting lubricant prolonged the life of a machining tool.

The factory had two production lines.

- Line A received the new lubricant.
- Line B continued using the old lubricant.

After producing 10,000 components on each line, management found that the tools on Line A lasted 12% longer.

Management announced that the new lubricant was superior.

What would an experienced worker ask?

Perhaps:

- Are the machines equally old?
- Were both machines last serviced at the same time?
- Do the operators adjust them differently?
- Is the material from the same batch?
- Are the cutting speeds identical?
- Does one machine vibrate more than the other?

You might distrust the conclusion long before you knew the statistical terminology for the problem.

And you would be right.

The factory has measured 20,000 components, but the lubricant was assigned at the level of the production line.

The production line is the **experimental unit**.

The individual component is a **measurement unit**.

Those are not the same thing.

| Experiment | Measurement unit | Experimental unit |
|---|---|---|
| Lubricant assigned by production line | Individual component | Production line |
| Fertiliser assigned by field | Individual plant | Field |
| Teaching method assigned by classroom | Individual pupil | Classroom |
| Roof colour assigned by apiary | Individual colony | Apiary |
| Roof colour assigned individually to hives | Individual colony | Colony* |

*Provided the treatments can be applied independently and important interactions between colonies are accounted for.*

This distinction travels remarkably well between disciplines.

Once you learn to recognise it, you will begin seeing it everywhere.

---

## 4. How to make your 42 colonies scientifically more valuable

Let us redesign the roof experiment without buying a single additional hive.

Instead of separating the roof colours by apiary, distribute both treatments across both sites.

| | White roofs | Standard roofs |
|---|---:|---:|
| Apiary A | 11 | 10 |
| Apiary B | 10 | 11 |
| **Total** | **21** | **21** |

Now both roof types experience the conditions at both locations.

But we can do better still.

Before assigning the roofs, identify colonies that are approximately comparable in:

- Adult bee population.
- Brood area.
- Queen age.
- Hive configuration.
- Existing stores.
- Exposure to sunlight.

Form comparable pairs within each apiary wherever possible. Then toss a coin to decide which member of each pair receives the white roof. Randomly allocate the remaining colonies while keeping the groups balanced.

This combines two powerful experimental ideas.

### Randomisation

You deliberately remove your own judgement from the final assignment.

Why?

Because even an honest and experienced beekeeper may unconsciously assign the new treatment to colonies he expects to perform well.

Randomisation protects the experiment against some differences you know about and, importantly, helps balance differences you do not know about.

It does not guarantee perfect balance in any one experiment, but it gives you a defensible basis for interpreting the results.

### Blocking

You compare colonies within groups that share similar circumstances.

The apiary itself is a natural block. Matched colonies provide a finer level of blocking.

The purpose is to prevent irrelevant variation from obscuring the effect you are interested in.

The American National Institute of Standards and Technology describes this principle in its engineering statistics handbook with a wonderfully economical rule:

> Block what you can, randomize what you cannot.[2]

Notice where we have arrived.

A method used to improve industrial experiments can improve an experiment involving living colonies of bees.

And your practical knowledge is not being replaced by statistics. It is being used to design better statistics.

---

## 5. Now comes the more interesting biological question

Suppose you conduct the improved experiment.

The July results come back:

| Measurement | White roofs | Standard roofs |
|---|---:|---:|
| Mean brood-area temperature | 34.9°C | 35.0°C |

Almost identical.

Would you conclude that white roofs make no meaningful difference?

Think carefully.

You know that a colony is not a passive box of warm air.

It is an active biological system that regulates its own internal conditions.

During hot weather, bees can collect water, distribute droplets, promote evaporation, ventilate the nest and redistribute themselves within and outside the hive.

Research by Anton Stabentheiner and his colleagues has examined how individual honeybees contribute to colony-level temperature regulation, depending on their location, age and thermal conditions.[3]

The colony works to maintain suitable brood temperatures despite changes in its environment.

That introduces a second scientific difficulty, separate from pseudoreplication.

**The measurement you have chosen may conceal the very effect you are trying to discover.**

Imagine two houses in winter.

Both maintain an indoor temperature of 21°C.

One house has excellent insulation. The other has poor insulation.

If you measure only the indoor temperature, you might conclude that the insulation makes no difference.

But when the heating bills arrive, the difference becomes obvious.

The thermostat has hidden the effect of the insulation.

The bees may be doing the same thing.

---

## 6. The hidden cost of stability

We have now crossed from experimental statistics into a field called **control theory**.

Control theory studies systems that adjust their behaviour in order to maintain a desired condition.

You encountered such systems throughout your working life.

| System | Condition being maintained | Mechanism doing the work |
|---|---|---|
| Truck engine | Operating temperature | Coolant circulation and fan |
| Compressed-air system | Air pressure | Compressor |
| Human body | Core temperature | Sweating and shivering |
| House | Room temperature | Heating or cooling |
| Bee colony | Brood temperature | Collective behaviour of workers |

A well-regulated system can experience a major external disturbance without showing much change in the condition it regulates.

Instead, the change appears in the amount of work required to maintain that condition.

In engineering, we might call this **control effort**.

This gives us a more sophisticated hypothesis for the roof experiment.

Instead of asking:

> Does the white roof reduce brood temperature?

We might ask:

> Does the white roof reduce the resources that the colony must devote to maintaining brood temperature?

That is a considerably more interesting scientific question.

It also suggests different measurements:

- Water-collecting activity.
- The number of bees engaged in fanning.
- Duration and extent of external clustering.
- Temperature immediately beneath the roof.
- Temperature variation during extreme heat.
- Changes in foraging activity.
- Ultimately, changes in colony productivity.

None of these measurements is a perfect indicator of thermoregulatory effort. Water collection, for example, serves purposes beyond cooling. Honey production is affected by many other factors.

But several carefully chosen measurements together might reveal something that brood temperature alone cannot.

In fact, researchers have experimentally investigated the relationship between colony thirst, water collection and collective cooling, showing how water availability matters to a colony's ability to respond to overheating.[4]

The important insight is this:

**A colony that appears to be coping perfectly may be paying a considerable price to do so.**

The stability of the result tells you very little, by itself, about the cost of producing that stability.

---

## 7. A connection with Thomas Seeley

You have read *Honeybee Democracy* twice, so I will not repeat Seeley's account of how swarms select nest sites.

Instead, I want to draw your attention to a different way of interpreting it.

A swarm facing a difficult nest-site decision may eventually reach a good decision, just as a swarm facing an easy choice may reach a good decision.

If we measure only the final quality of the chosen nest, we may miss important differences between the two processes.

We might also need to measure:

- How long the decision took.
- How much scouting activity occurred.
- How many competing sites were investigated.
- How much disagreement persisted.
- How much the colony invested in collecting information.

Two equally good decisions can have very different costs.

Two equally warm houses can have very different heating bills.

Two equally well-regulated colonies can devote very different amounts of labour to temperature regulation.

These are variations on the same intellectual theme.

**When studying an organised system, look not only at what it achieves, but also at what it must expend to achieve it.**

---

## 8. A problem for you to solve

I would like you to work through three questions. They are not examinations. Your reasoning matters more than whether you arrive at a particular answer.

### Question 1 — The experimental unit

Suppose you want to investigate whether placing a large, reliable water source near an apiary improves colony performance during summer drought.

You put a water trough near one of your apiaries and leave the other without one.

You monitor all 42 colonies.

**How many independently treated experimental units do you have?**

And more importantly, could you redesign the experiment to obtain better evidence **without acquiring another apiary?**

There is a complication here that did not exist to the same extent with the white roofs.

Think about what bees can share.

### Question 2 — The hidden expenditure

Imagine that two colonies have:

- The same adult population.
- The same brood area.
- Almost identical brood temperatures.
- The same amount of stored honey.

Yet one colony is experiencing considerably greater heat stress.

**If I allowed you to make only one additional type of observation, without opening either hive, what would you choose?**

Why would you choose it? What could mislead you?

I am particularly interested in what your practical experience suggests here.

### Question 3 — Beyond the apiary

A factory maintains exactly the same monthly production for three consecutive years.

Management concludes that the factory's condition is stable.

**What three measurements would you ask to see before accepting that conclusion?**

Try to answer this one using your 31 years of factory experience rather than anything you have just read.

---

## 9. What I hope you will remember

If, several months from now, you have forgotten the word *pseudoreplication*, that will not trouble me very much.

But I hope that whenever someone presents you with an impressive collection of measurements, you will instinctively ask:

> How many genuinely independent comparisons were made?

And whenever someone tells you that a biological, mechanical or economic system is performing normally, you will ask:

> How much work is it now taking to keep it normal?

Those two questions are worth carrying for the rest of your life.

---

## Sources and further reading

These are real scientific publications and reference materials. I have provided direct links, although I cannot live-check their availability from this chat.

**[1] Hurlbert, S. H. (1984).**  
*Pseudoreplication and the Design of Ecological Field Experiments.*  
Ecological Monographs, 54(2), 187–211.

The foundational paper for today's experimental-design problem. Particularly relevant to agricultural and ecological research.

[Read via DOI](https://doi.org/10.2307/1942661)

**[2] National Institute of Standards and Technology (NIST).**  
*Engineering Statistics Handbook — Randomized Block Designs.*

An accessible explanation of blocking, randomisation and the control of unwanted variation in experiments.

[Read free online](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm)

**[3] Stabentheiner, A., Kovac, H. & Brodschneider, R. (2010).**  
*Honeybee Colony Thermoregulation – Regulatory Mechanisms and Contribution of Individuals in Dependence on Age, Location and Thermal Stress.*  
PLOS ONE, 5(1), e8967.

Research from the University of Graz, not very far from you. Particularly interesting for its examination of individual bees' contributions to collective temperature regulation.

[Read the complete paper free](https://doi.org/10.1371/journal.pone.0008967)

**[4] Ostwald, M. M., Smith, M. L. & Seeley, T. D. (2016).**  
*The behavioral regulation of thirst, water collection and water storage in honey bee colonies.*  
Journal of Experimental Biology, 219, 2156–2165.

A particularly good companion to today's article, involving an author whose work you already know well.

[Read via DOI](https://doi.org/10.1242/jeb.139824)

**[5] Åström, K. J. & Murray, R. M. (2008).**  
*Feedback Systems: An Introduction for Scientists and Engineers.*  
Princeton University Press.

For the connection between thermoregulation and engineering. You need not tackle the mathematics yet. The introductory material is worth exploring.

[Free textbook and associated resources](https://fbsbook.org/)

---

## Our learning record

I will use a distinction between ideas you have encountered and ideas you have demonstrated that you can apply independently.

| Concept | Current position |
|---|---|
| Practical colony management | Established experience |
| Collective decision-making in honeybees | Established reading background |
| Experimental units | Introduced today |
| Pseudoreplication | Introduced today |
| Confounding | Introduced today |
| Randomisation and blocking | Introduced today |
| Feedback and control theory | First introduction |
| Hidden costs of biological regulation | Ready for independent application |

### Possible directions for our next articles

Depending on your answers, I have several paths in mind:

- **Why the best colony in your apiary may disappoint you next year** — regression towards the mean, inheritance and selection.
- **Why evolution has not produced a perfect honeybee** — trade-offs, competing objectives and evolutionary constraints.
- **What a jar of chestnut honey is really worth** — price elasticity, perceived quality and the psychology of your Saturday customers.
- **How a colony knows something that no individual bee knows** — distributed computation and the mathematics of collective intelligence.
- **Why a machine can fail precisely because every individual component is working correctly** — complex systems, feedback delays and unexpected interactions.

I will not decide the order simply by what sounds interesting. I will use your reasoning to find the next productive difficulty.

---

**For today, I would particularly like your answer to Question 1.**

The water trough experiment is more difficult than it first appears. You have only two apiaries, bees can fly, and summer conditions change from week to week.

How would *you* design that experiment so that even a sceptical scientist would have to take your findings seriously?

Don't look up the answer. Think like the beekeeper and the factory man at the same time.
