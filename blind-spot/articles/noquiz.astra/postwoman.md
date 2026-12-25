I love this idea. I think we can make something quite worthwhile out of it, especially because you already have a considerable amount of knowledge acquired through experience, observation, reading and curiosity.

I'm going to treat this as a long-term intellectual apprenticeship, rather than a series of interesting facts.

Vygotsky's **zone of proximal development** is the space between what you can already understand independently and what you can understand with just enough assistance. That's where I want us to work. Not comfortably inside what you know, but not so far outside it that you're struggling to find a foothold.

### How our daily articles will work

I'll build on several things I know about you:

- **Ornithology:** With 212 species on your list and your ability to identify most Quebec birds by song, you're well beyond introductory birdwatching. We can explore behavioural ecology, evolutionary biology, bioacoustics and scientific research methods.
- **Your working life:** Twenty-seven years of delivering mail on foot have given you an extraordinary opportunity to observe geography, human behaviour, neighbourhoods, weather and seasonal change. We'll connect that experience to fields such as urban planning, physiology and mathematics.
- **Language:** Your experience moving between French and English opens doors into linguistics, cognition, history and the psychology of language.
- **Literature:** Having read all of Louise Penny's Gamache novels gives us common ground for exploring moral philosophy, psychology, narrative structure and the nature of evidence.
- **Your approaching retirement:** We can investigate identity, the perception of time, neuroscience, economics and the philosophy of a meaningful life.

But I won't confine you to those subjects. They're starting points, not boundaries.

Each article will include:

- A connection to something you already understand.
- A genuinely new intellectual concept.
- A case or problem for you to work through.
- Connections between seemingly unrelated disciplines.
- Questions that require reasoning rather than recall.
- Real, checkable sources.
- An opportunity for you to demonstrate your understanding in your own words.

I'll maintain a learning record in this conversation so we can avoid unnecessary repetition and gradually increase the difficulty. Your answers will influence what comes next.

I can't independently send you a message every morning from this chat, but whenever you return, even if you simply write **“Today's article”**, we can continue the series. Keeping this conversation will help preserve our progress.

Let's begin.

---

# THE MOVING EDGE
### Article No. 1 — December 25, 2026
## The birds that are there but aren't there

*What an experienced birdwatcher, a wildlife biologist and a detective can teach one another about the nature of evidence.*

**Fields:** Ornithology · Statistics · Epistemology  
**Reading time:** Approximately 10 minutes  
**Today's new concept:** Imperfect detection

---

## 1. A question about your own experience

Imagine that for several years, during the breeding season, you've regularly heard a Wood Thrush (*Grive des bois*) singing from a particular wooded area along your mail route.

You know its song intimately. You wouldn't confuse it with another species.

Then, one spring, you stop hearing it.

You pass the same place every working day. May becomes June. June becomes July.

Nothing.

What has happened?

Your first thoughts might include:

- The bird died.
- It failed to return from migration.
- Its breeding territory changed.
- Something disturbed its habitat.
- It is still there but no longer singing when you pass.
- Changes in background noise are interfering with your ability to hear it.

All perfectly reasonable explanations.

But here's the more difficult question:

**At what point does your failure to detect the bird become convincing evidence that the bird is no longer there?**

Take a moment to consider that before reading further.

Would five unsuccessful visits convince you? Twenty? Fifty?

And would your answer change if the species were a Ruffed Grouse rather than a Wood Thrush?

You have just encountered a fundamental problem in modern ecological science.

---

## 2. The difference between reality and our observation of reality

For a long time, wildlife surveys often relied on a seemingly straightforward approach.

Visit a location. Record the species observed. Compare the results with other locations or previous years.

The difficulty is that an animal can be present without being detected.

In 2002, ecologist Darryl MacKenzie and his colleagues published a particularly influential paper addressing this problem. Their work helped establish a statistical framework known as **occupancy modelling** (*modélisation de l'occupation des sites*).

The essential insight is that two different processes are taking place whenever we conduct a wildlife survey.

| The ecological process | The observation process |
|---|---|
| Is the bird actually there? | Will we detect it if it is there? |
| Influenced by habitat | Influenced by wind |
| Influenced by food availability | Influenced by background noise |
| Influenced by competition | Influenced by observer experience |
| Influenced by survival and migration | Influenced by time of day |

These processes interact, but they are not the same thing.

Scientists represent them using two different probabilities:

- **ψ (psi):** The probability that a site is occupied by the species.
- **p:** The probability of detecting the species during a survey, **given that it is present**.

That last qualification is crucial.

A species might occupy almost every suitable patch of forest and still be recorded surprisingly infrequently.

Conversely, a very conspicuous species might be detected almost every time it is present, despite occupying relatively few locations.

Our observations are not a transparent window onto reality. They are filtered through a second process.

That seemingly simple distinction changes almost everything.

---

## 3. An experiment involving your mail route

Let's imagine that I recruit you to participate in a Quebec bird population study.

We identify 100 suitable woodland sites. During the breeding season, you survey each site twice under comparable conditions.

You are looking for one particular species.

These are our hypothetical results:

| Observation | Number of sites |
|---|---:|
| Detected on both visits | 20 |
| Detected only on the first visit | 20 |
| Detected only on the second visit | 20 |
| Not detected on either visit | 40 |
| **Total** | **100** |

The obvious conclusion is that the species occupies 60% of the sites.

After all, we have confirmed its presence at 60 locations.

But I want you to look more carefully at those numbers.

### Stop here and think

On the first visit, you detected the species at 40 sites.

When you returned to those 40 sites, how many times did you detect it again?

Twenty.

Assuming the birds remained present, what does that suggest about your ability to detect the species during any individual visit?

It suggests a detection probability of approximately 50%.

Now we have something interesting to work with.

---

## 4. Finding the invisible birds

Suppose the species is present at a particular site, but you have only a 50% chance of detecting it during each independent visit.

The probability of missing it once is:

**½**

The probability of missing it twice is:

**½ × ½ = ¼**

Therefore, even after two visits, you would expect to miss the species at approximately one-quarter of the sites it actually occupies.

Put another way, two visits would reveal approximately 75% of occupied sites.

But we detected it at 60 sites.

If 60 represents 75% of the occupied sites, how many sites are actually occupied?

**60 ÷ 0.75 = 80**

Our estimated occupancy is therefore **80%, not 60%.**

Under our simplified assumptions, approximately 20 of the 40 apparently empty sites are likely to be occupied.

We have inferred the existence of birds we never detected.

Not through guesswork, but through the mathematical structure of our observations.

### What the survey appears to show

```text
Detected presence      ████████████          60
Apparent absence       ████████              40
```

### What the model estimates

```text
Detected presence      ████████████          60
Undetected presence    ████                  20
Actual absence         ████                  20
```

*Each block represents five sites.*

We haven't established which particular sites contain those undetected birds. Nor have we proven that exactly 80 sites are occupied. Real research would calculate uncertainty around the estimate.

But we have extracted information from our failures to observe something.

That is a rather beautiful intellectual achievement.

---

## 5. When does absence become convincing evidence?

Let's return to your missing Wood Thrush.

Suppose that, when it is present, you have an 80% chance of detecting it during a suitable visit.

Here is the probability of missing it repeatedly, assuming independent visits and a constant detection probability.

| Consecutive visits | Probability of missing a present bird every time |
|---:|---:|
| 1 | 20% |
| 2 | 4% |
| 3 | 0.8% |
| 4 | 0.16% |
| 5 | 0.032% |

After five unsuccessful visits, its continued presence becomes increasingly difficult to reconcile with your observations.

Now consider a much more elusive species, with a detection probability of only 10%.

| Consecutive visits | Probability of missing a present bird every time |
|---:|---:|
| 1 | 90% |
| 2 | 81% |
| 3 | 72.9% |
| 5 | 59% |
| 10 | 34.9% |
| 20 | 12.2% |
| 30 | 4.2% |

You could visit twenty times without detecting the bird, and that wouldn't be particularly extraordinary even if it were present throughout.

The general mathematical relationship is:

\[
P(\text{missing every time}\mid\text{present})=(1-p)^n
\]

Where:

- **p** is your probability of detection.
- **n** is the number of independent visits.

You don't need to memorize the formula. I want you to understand the relationship it describes.

**The evidential value of an absence depends on how likely you would have been to observe a presence.**

There is another subtlety here: the probability of missing a bird that is present is not the same as the probability that a bird is present after you have missed it. To calculate the latter, we also need some knowledge of how likely it was to be present in the first place.

That distinction will eventually take us into Bayesian reasoning.

---

## 6. Now let's introduce a complication

I'm going to challenge the model we've just constructed.

Suppose you pass the woodland every morning at approximately 10:45.

You do this for twenty consecutive working days.

You never hear the bird.

Another observer visits the same woodland on five mornings at sunrise and hears it four times.

Who has collected the better evidence?

You have four times as many observations.

But the other observer may have gathered considerably more useful information.

Our earlier calculation depended on assumptions that might not hold in real life:

- The visits provide sufficiently independent opportunities for detection.
- The bird remains present or absent throughout the survey period.
- Detection probability is reasonably stable, or its variation is accounted for.
- The species is correctly identified when detected.

Your twenty visits might repeatedly reproduce the same unfavourable observation conditions.

This is related to a distinction scientists make between **random error and systematic bias**.

Random error can often be reduced by collecting more observations.

Systematic bias may persist regardless of how many observations we collect.

Imagine a bathroom scale that consistently adds three kilograms to your weight.

Weighing yourself one hundred times will give you a very precise estimate of the wrong answer.

This gives us our second major insight:

> More evidence is not necessarily better evidence if all of it is collected through the same distortion.

---

## 7. What Chief Inspector Gamache would understand

Let's move from ornithology to criminal investigation.

Imagine that Gamache is investigating a disappearance in Three Pines.

A witness claims:

> “I sat in the café for three hours. I never saw her walk past.”

How valuable is that statement?

It depends.

Was the witness sitting beside the window or facing away from it?

Was there another entrance?

Was the street crowded?

Was the witness reading?

Would the witness have recognized the missing woman in different clothing?

Would she necessarily have passed the café to reach her destination?

Gamache would need to evaluate the witness's effective detection probability before interpreting the absence of an observation.

The underlying reasoning is precisely what we encountered in the forest.

| Ornithology | Criminal investigation |
|---|---|
| Bird present | Person passed the café |
| Bird observation | Eyewitness sighting |
| Dense vegetation | Obstructed window |
| Background noise | Distracted witness |
| Repeated surveys | Multiple accounts |
| Detection probability | Probability of noticing and recognizing |

Now consider three witnesses who all say they saw nothing.

That sounds more convincing.

But what if all three were sitting at the same table, facing away from the window?

Their observations are not independent in the way we might initially assume.

Three witnesses may contribute barely more information than one.

This is where statistics becomes something much broader than arithmetic. It becomes a discipline concerned with **how we justify our beliefs about reality**.

Philosophers call that field *epistemology* — *l'épistémologie*.

---

## 8. A real problem in bird conservation

Imagine that a municipality conducts bird surveys before and after constructing a busy road through a wooded area.

The results show a 30% reduction in recorded birdsong.

Newspaper headlines announce:

**Local bird population falls by 30% following road construction.**

Is that conclusion justified?

Not necessarily.

Several things might have happened:

1. The road genuinely reduced bird abundance.
2. Birds moved farther from the road.
3. Traffic noise masked some of their songs.
4. Birds changed when or how they sang.
5. Several of these processes occurred simultaneously.

Research has demonstrated that background noise and vegetation can affect the probability of detecting birds during auditory surveys. Research has also shown that traffic noise itself can influence the distribution of birds.

This creates a particularly difficult scientific problem.

**The same environmental factor can alter both the reality we are studying and our ability to observe that reality.**

A road may reduce the number of birds while also making the remaining birds harder to count.

Separating those effects requires carefully designed research.

Simply counting more birds, on more mornings, using exactly the same method, may not resolve the problem.

---

## 9. Your intellectual challenge

I want you to try these without looking anything up. I am more interested in your reasoning than in whether you arrive at the expected answer.

### Question 1 — The field observer

You survey two woodlands of equal size.

| | Woodland A | Woodland B |
|---|---:|---:|
| Birds detected | 30 | 20 |
| Estimated individual detection probability | 75% | 40% |

Assuming each bird has one opportunity to be detected and isn't counted twice, which woodland would you estimate contains more birds?

Can you explain why?

This is a related abundance problem rather than a site-occupancy problem. See whether you can transfer today's reasoning to it.

### Question 2 — The research designer

Imagine that you are responsible for monitoring the birds along your 14-kilometre mail route.

You have the benefit of passing through the same neighbourhoods repeatedly, something many visiting researchers cannot do.

But your working routine also imposes limitations.

**What three changes would you make to turn your ordinary bird observations into more scientifically reliable evidence of population changes?**

Think about what you would record, when you would observe and what might interfere with your observations.

### Question 3 — The critical thinker

Consider these two statements:

> Absence of evidence is not evidence of absence.

And:

> If something were there, we almost certainly would have found it.

Can both statements be reasonable?

Under what circumstances does the first become misleading?

### Question 4 — The transfer of knowledge

Think of an example from outside ornithology where someone might wrongly conclude that something doesn't exist simply because they have failed to detect it.

It could come from medicine, your working life, family relationships, history, politics or everyday experience.

Try to identify:

- The underlying reality.
- The observation process.
- The factor that interferes with detection.
- A better way of investigating it.

This last question is particularly important. Being able to apply an idea in an unfamiliar field is one of the strongest demonstrations that you have begun to make it your own.

---

## 10. Sources and further reading

These are actual research papers and scientific resources underlying today's article. The numerical survey examples above are my own hypothetical teaching examples.

### 1. The foundational research

**MacKenzie, D. I., et al. (2002).** *Estimating Site Occupancy Rates When Detection Probabilities Are Less Than One.* Ecology, 83(8), 2248–2255.

The foundational paper for the occupancy modelling framework discussed today.

[Read the original paper — Ecology](https://doi.org/10.1890/0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2)

### 2. How background noise affects bird surveys

**Pacifici, K., Simons, T. R., & Pollock, K. H. (2008).** *Effects of Vegetation and Background Noise on the Detection Process in Auditory Avian Point-Count Surveys.* The Auk, 125(3), 600–607.

An experimental investigation of how environmental conditions affect auditory bird detection.

[Read the research — The Auk](https://doi.org/10.1525/auk.2008.07078)

### 3. How traffic noise affects birds themselves

**McClure, C. J. W., et al. (2013).** *An Experimental Investigation into the Effects of Traffic Noise on Distributions of Birds: Avoiding the Phantom Road.* Proceedings of the Royal Society B.

A particularly interesting experiment in which researchers created a simulated road using recorded traffic noise, allowing them to investigate noise separately from the physical presence of a road.

[Read the phantom road experiment](https://doi.org/10.1098/rspb.2013.2290)

### 4. Why complete bird checklists matter

**Cornell Lab of Ornithology — eBird.**

An accessible explanation of good observation practices and the importance of recording survey effort and complete species lists.

[eBird Rules and Best Practices](https://support.ebird.org/en/support/solutions/articles/48000795623-ebird-rules-and-best-practices)

### 5. If you want to peek under the mathematical bonnet

**Unmarked — Occupancy modelling documentation.**

This is a statistical tool used by researchers. Don't worry about understanding the computer code. Look at the distinction between variables influencing occupancy and variables influencing detection.

[Occupancy models for single-season data](https://rbchan.github.io/unmarked/reference/occu.html)

---

## Your learning record

I'll use this as the beginning of our intellectual map.

| Concept | Status |
|---|---|
| Bird identification by sound | Existing strength |
| Longitudinal observation in familiar environments | Existing experience |
| Imperfect detection | Introduced today |
| Occupancy modelling | Introduced today |
| Conditional probability | Introduced today |
| Independence of observations | Introduced today |
| Systematic bias versus random error | Introduced today |
| Epistemology | Introduced today |
| Bayesian reasoning | Future exploration |

I won't mark something as mastered simply because you've read about it. Your reasoning will tell me whether we should consolidate it, extend it or move into more difficult territory.

---

### A thought to carry with you tomorrow

The next time you're walking along your route and notice the unexpected silence of a familiar bird, consider that there are really two mysteries before you.

The first is what is happening in the world.

The second is what is happening between the world and your perception of it.

Science advances by learning to investigate both.

---

**Now it's your turn.** I'd particularly like to hear your answers to Questions 2 and 3, although you're welcome to tackle all four.

And tell me honestly whether today's article was **too easy, comfortably challenging, a real stretch, or too difficult**. If you were already familiar with occupancy modelling, tell me that too.

I'm not testing your intelligence. I'm trying to locate its growing edge.
