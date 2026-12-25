I like this idea very much. I'd like to make this something rather different from a daily delivery of interesting facts. Think of it as a **personal, interdisciplinary course of study, with a curriculum that emerges as we go.**

Vygotsky's *zone of proximal development* is particularly useful here. It's the territory between what you can accomplish independently and what you can accomplish with appropriate assistance. The interesting teaching happens in that territory — and the assistance should gradually become unnecessary.

I'll make a few starting assumptions about you, which we'll revise as we go.

- You have considerable literary, linguistic and interpretive sophistication. There's little point in giving you introductory literary criticism.
- Your work gives you a substantial practical understanding of how people acquire knowledge, even if you haven't studied all the theoretical frameworks that explain it.
- You are accustomed to evaluating sources, making connections and exercising professional judgement.
- Your musical life gives us another route into subjects such as mathematics, neuroscience, acoustics and the philosophy of perception.
- You may have less formal grounding in some areas of statistics, cognitive science, economics, evolutionary biology, systems theory and the philosophy of science. These are possibilities to explore, not assumptions about your limitations.

I'll use what you know as a bridge into what you don't. Sometimes we'll begin with a book, sometimes a scientific puzzle, a musical phenomenon, a historical event or an apparently ordinary observation.

Each article will have an intellectual destination, genuine sources, opportunities to reason things out before I supply the explanation, and a question that helps me judge where to take you next.

I'll also maintain a learning ledger in our conversation, distinguishing what we've encountered from what you've demonstrated you understand. I won't assume that reading something once constitutes mastery.

One practical limitation: I can't initiate a new message each morning from this chat. But if you return here each day and simply say **“Today's article”**, we can continue the programme, using our accumulated conversation to avoid repetition and calibrate the difficulty.

Let's begin.

---

# The Moving Edge
### No. 1 · Friday, 25 December 2026
# The books that never made it onto the shelf

*How the act of choosing what deserves our attention can manufacture relationships that don't exist.*

**Fields:** Probability · Publishing · Philosophy of science · Education  
**Reading time:** 9–12 minutes  
**Today's intellectual tool:** Collider bias

---

## 1. A literary puzzle

Imagine that, after thirty years of reading children's fiction, you've arrived at an observation.

> The more original a children's novel is, the less likely it is to have a really compelling plot. Conversely, the books that children find absolutely unputdownable are seldom particularly original.

You can think of exceptions, of course. But the general tendency seems sufficiently strong to deserve an explanation.

Perhaps originality requires an author to abandon familiar narrative structures, and those structures are familiar precisely because they work.

Perhaps writers have finite creative resources and must distribute them between invention and storytelling.

Perhaps publishers encourage authors with unusual ideas to retain conventional plots, but those authors resist.

These are all plausible literary hypotheses. With your background, you could probably construct several more interesting ones.

But I want to propose an altogether different possibility.

**There may be no relationship whatsoever between originality and narrative momentum in the manuscripts that people write.**

And yet, after reading thousands of published books, you might have quite correctly detected a negative relationship between them.

Both things could be true.

Before reading further, consider how.

What has happened to a manuscript between the moment its author finished writing it and the moment you encountered it?

---

## 2. The invisible population

Let's invent a publishing house.

It receives 400 manuscripts in a year. For the purposes of our thought experiment, we'll make two rather brutal distinctions: a manuscript is either highly original or fairly conventional, and it either has a gripping plot or it doesn't.

Suppose the manuscripts are distributed like this:

| | Gripping plot | Less gripping plot | Total |
|---|---:|---:|---:|
| Highly original | 100 | 100 | 200 |
| Conventional | 100 | 100 | 200 |
| **Total** | **200** | **200** | **400** |

Notice that originality and narrative momentum are entirely independent.

Half the highly original manuscripts have gripping plots.

Half the conventional manuscripts have gripping plots.

Knowing how original a manuscript is tells you absolutely nothing about its narrative momentum.

Now imagine that the publisher has a reasonably generous acquisitions policy:

> We will publish a manuscript if it is exceptionally original **or** has a gripping plot. Ideally, of course, it will have both.

Here is what reaches the bookshops.

| | Gripping plot | Less gripping plot |
|---|---:|---:|
| Highly original | 100 | 100 |
| Conventional | 100 | — |

The hundred manuscripts that had neither quality have disappeared from view.

Now ask the same questions again.

- What proportion of the highly original published books have gripping plots? **50%.**
- What proportion of the conventional published books have gripping plots? **100%.**

Suddenly, conventional books are twice as likely to have gripping plots.

We haven't changed a single word of a single manuscript. We haven't introduced any psychological conflict into the creative process. We haven't discovered anything about the nature of storytelling.

We have simply removed some books.

And in doing so, we have produced a genuine statistical association between two previously independent characteristics.

This phenomenon has a name: **collider bias**.

The numbers are invented, of course. I'm not making an empirical claim about children's publishing. The statistical phenomenon, however, is very real.

---

## 3. A small excursion into causal reasoning

One of the most influential developments in modern statistics has been the attempt to represent causal relationships visually.

Rather than beginning with equations, we can begin with arrows.

In our publishing example, the causal structure looks like this:

```text
Originality                 Narrative momentum
      \                           /
       \                         /
        ↘                       ↙
               Publication
```

Originality influences the likelihood of publication.

Narrative momentum also influences the likelihood of publication.

Publication is therefore a **common effect** of the two characteristics.

In the language of causal diagrams, it is a *collider*, because the two arrows collide at it.

Now comes the important part.

If we restrict our observations to published books, we are doing what statisticians call *conditioning on the collider*.

That sounds forbidding, but conditioning simply means that we are considering only cases in which a particular condition holds.

We are asking:

> Among books that have been published, what is the relationship between originality and narrative momentum?

That is a perfectly legitimate question. It is simply not the same question as:

> Among books that have been written, what is the relationship between originality and narrative momentum?

The mistake is to answer the second question with evidence gathered exclusively for the first.

### Why does this happen?

Imagine I hand you a book from our fictional publisher.

You know nothing about it except that it has been published.

I then tell you that it is astonishingly conventional.

What can you now infer?

It must have a gripping plot. Otherwise, under our publisher's rules, it wouldn't have been published.

Learning something about one characteristic has suddenly given you information about the other.

But only because you already knew the outcome of the selection process.

There is something rather beautiful about this. **Knowing an outcome can make its otherwise independent possible causes informative about one another.**

In causal inference, a related phenomenon is sometimes called *explaining away*.

Once one explanation for an outcome becomes less plausible, another may become more plausible.

---

## 4. From the publishing house to the hospital

This is not merely a clever statistical parlour trick.

In 1946, an American statistician named Joseph Berkson published a paper examining the difficulties of using hospital patients to investigate relationships between diseases.

Imagine two diseases, A and B, which occur independently in the general population.

Either disease can be serious enough to result in hospital admission.

A researcher studying hospital records might discover that patients with disease A appear less likely to have disease B than patients without A.

Could disease A somehow protect people against disease B?

Possibly. But there is another explanation.

A patient without disease A needs some other reason to be in hospital. Disease B may supply it.

A patient with disease A already has a reason to be there.

The hospital population has been selected through a process influenced by both diseases.

```text
Disease A                     Disease B
     \                            /
      ↘                          ↙
             Hospital admission
```

The researcher could observe an association within the hospital population that does not exist in the wider population.

This became known as **Berkson's paradox**, a classic form of selection bias.

Notice that the researcher could be exceptionally conscientious. The medical records could be accurate. The diagnoses could be correct. The sample could be enormous.

The conclusion could still be wrong.

A larger sample would simply allow the researcher to estimate the misleading association with greater precision.

That last point deserves a little thought.

We are accustomed to thinking that the remedy for inadequate knowledge is more information. Sometimes the remedy is an understanding of **how the information came to be available to us in the first place**.

---

## 5. An uncomfortable application to education

Let's bring this a little closer to your working life.

Imagine a school running a specialist literacy programme.

Pupils may be referred because they have:

- significant difficulty decoding written words; or
- very low motivation to read independently.

Some have both difficulties.

After several years, the literacy specialist notices something interesting.

Among the pupils attending the programme, those with the most serious decoding difficulties often seem more motivated to read than those whose decoding skills are relatively sound.

The specialist develops a theory:

> Children who have to work particularly hard at decoding sometimes develop a greater determination to master reading. Children who can decode readily may be more inclined to take reading for granted.

It's an attractive theory. It might even be true.

But before accepting it, what would you want to know?

Try drawing the three-part diagram for yourself before continuing.

You need:

- two characteristics;
- one outcome that both characteristics influence.

The diagram would look something like this:

```text
Decoding difficulty           Low reading motivation
          \                           /
           ↘                         ↙
             Referral to programme
```

Among referred pupils, a child who has no substantial decoding difficulty is more likely to have been referred for motivational reasons.

A child with substantial decoding difficulties might have been referred regardless of motivation.

The referral process alone could generate the specialist's observation.

This doesn't establish that the specialist's theory is false. Nor does it establish that decoding and motivation are independent in real children. They may well influence one another.

It establishes that **the evidence offered does not distinguish the proposed psychological explanation from an explanation arising from selection**.

That distinction — between disproving a theory and demonstrating that its supporting evidence is insufficient — is one of the most valuable habits in scientific reasoning.

And, I suspect, one that has considerable application outside science.

---

## 6. What literary criticism might borrow from epidemiology

Let's return to literature, but on a much larger timescale.

Think about the books we use to form our understanding of the Victorian novel.

They have passed through numerous selection processes:

1. Someone had the time, education and resources to write them.
2. Someone agreed to publish them.
3. Enough copies survived.
4. Later generations considered them worth preserving.
5. Publishers continued to issue editions.
6. Critics and academics considered them worth studying.
7. Libraries acquired and retained them.
8. Readers continued to recommend them.

What we call *Victorian literature* in ordinary conversation is often a highly selected population of Victorian literature.

You will already be familiar with debates about the construction of the literary canon, whose voices are absent and the institutional power involved in determining literary value.

But collider bias introduces a slightly different question.

It is not simply:

> Whose work is missing?

It is also:

> What apparent relationships between the characteristics of the surviving works might have been produced by the processes that allowed them to survive?

Suppose novels have tended to remain in print because they possess either extraordinary literary distinction or enormous popular appeal.

Among surviving novels, we might then discover an apparent tension between literary distinction and popular appeal.

We might write learned essays about that tension.

We might develop theories about the incompatibility of aesthetic experimentation and mass readership.

We might even come to regard the tension as an enduring feature of human culture.

Yet some portion of the relationship might conceivably arise from the mechanisms of cultural preservation rather than from the nature of literature itself.

Again, this is a hypothesis to investigate, not a conclusion about literary history.

But it opens an intriguing possibility.

**The process by which a culture remembers its literature may influence what that culture comes to believe literature is.**

Italian literary scholar Franco Moretti approached a neighbouring problem in an essay called *The Slaughterhouse of Literature*. He examined the enormous body of fiction that disappears from literary history and the methodological problems created when scholars concentrate almost exclusively on the small proportion that survives.

Moretti's argument is not specifically about collider bias. But putting his work alongside modern causal inference gives us a new set of questions to ask about the literary archive.

That is precisely the sort of connection between disciplines I'd like us to cultivate.

---

## 7. A distinction worth keeping

You may already have encountered **survivorship bias**, particularly through the famous account of statistician Abraham Wald and the damage sustained by military aircraft during the Second World War.

Survivorship bias and collider bias overlap, but they are not interchangeable.

| | Survivorship bias | Collider bias |
|---|---|---|
| Central problem | We overlook cases that didn't survive a selection process. | Selection can create or distort relationships between characteristics. |
| Literary example | We overestimate the average quality of Victorian novels because we read the surviving classics. | We infer a tension between literary merit and popularity partly because either could have helped a novel survive. |
| Question to ask | What is missing? | What influenced inclusion, and what relationships might that inclusion have produced? |

The second question requires a little more intellectual machinery.

It asks us to reason not only about absent evidence but about the causal architecture of the evidence that remains.

One qualification before we finish: conditioning on a collider does not invariably produce a negative association. The direction and magnitude depend on the underlying relationships and the selection mechanism. In our simplified examples, the qualifying characteristics can compensate for one another, producing the negative association we've observed.

The general principle is that conditioning on a common effect **can introduce a misleading association**, not that it always will.

---

# Your turn

I'd like you to have a go at these without looking anything up. I'm interested in how you approach them, not simply whether you arrive at the expected answer.

### Question 1 — Recognition

A conductor observes that among the members of a particularly good auditioned choir, singers with exceptional natural vocal qualities are sometimes less proficient at sight-reading than singers with comparatively ordinary voices.

She concludes that naturally gifted singers have less incentive to develop their sight-reading.

How might collider bias offer an alternative explanation? What would you need to know about the audition process?

### Question 2 — Transfer

A researcher interviews 100 highly successful entrepreneurs and discovers that those with relatively little formal education tend to be unusually persistent and resourceful.

The researcher concludes that leaving formal education early encourages the development of persistence and resourcefulness.

Can you construct a selection mechanism that might produce this finding even if education had no such effect?

More importantly, how would you redesign the research?

### Question 3 — The difficult one

Imagine that you have access to five years of borrowing records from your school library.

You discover that, among pupils who borrow at least twenty books a year, those who read a great deal of graphic fiction tend to borrow fewer conventional prose novels.

Someone argues that graphic fiction is displacing prose reading.

**Is this necessarily an example of collider bias?**

There are several possible explanations for the observation, including a mathematical one involving the way the data have been defined. See how many distinct explanations you can construct, and what additional evidence would help you distinguish between them.

### Question 4 — An invitation rather than a test

Can you think of a judgement you've made in your professional life, your reading life or your musical life that might be worth reconsidering in light of today's idea?

It needn't be a judgement you now think is wrong. Just one about which you would now ask a different question.

---

## Sources and further reading

These are genuine publications, with rather different levels of accessibility. I've indicated what each contributes so you can decide where to spend your time.

**1. Berkson, Joseph (1946).** ‘Limitations of the Application of Fourfold Table Analysis to Hospital Data.’ *Biometrics Bulletin*, 2(3), 47–53.  
[Original paper — DOI/JSTOR](https://doi.org/10.2307/3002000)

The historical source of Berkson's paradox. Worth seeing how the problem was originally formulated.

**2. Cole, Stephen R., et al. (2010).** ‘Illustrating bias due to conditioning on a collider.’ *International Journal of Epidemiology*, 39(2), 417–420.  
[Read the full article free](https://pmc.ncbi.nlm.nih.gov/articles/PMC2846442/)

**My recommended reading for today.** A short, relatively accessible academic explanation of the phenomenon, with diagrams and numerical examples.

**3. Elwert, Felix, and Christopher Winship (2014).** ‘Endogenous Selection Bias: The Problem of Conditioning on a Collider Variable.’ *Annual Review of Sociology*, 40, 31–53.  
[Read the full article free](https://pmc.ncbi.nlm.nih.gov/articles/PMC6089543/)

A more demanding treatment that moves beyond medicine into the social sciences. Don't worry if some of its formal terminology is unfamiliar. It would make an excellent second encounter with the subject.

**4. Moretti, Franco (2000).** ‘The Slaughterhouse of Literature.’ *Modern Language Quarterly*, 61(1), 207–227.  
[Article and publication details](https://doi.org/10.1215/00267929-61-1-207)

The literary counterpart to today's discussion. Moretti asks what literary history might look like if we took seriously the vast quantity of writing that has disappeared from the canon. Access to the complete article may require a subscription.

**5. Hernán, Miguel A., and James M. Robins (2020).** *Causal Inference: What If*. Chapman & Hall/CRC.  
[Free book and supplementary materials from Harvard](https://miguelhernan.org/whatif)

A substantial scholarly resource rather than assigned reading. Chapter 8, on selection bias, is particularly relevant. We may return to this book as your familiarity with causal reasoning develops.

### The pedagogical foundation of our series

**Vygotsky, L. S. (1978).** *Mind in Society: The Development of Higher Psychological Processes*. Harvard University Press. In particular, Chapter 6, ‘Interaction Between Learning and Development’.  
[Harvard University Press](https://www.hup.harvard.edu/books/9780674576292)

The source for the educational principle guiding this programme. We're adapting a framework Vygotsky developed in the context of children's learning to your continuing intellectual development as an adult.

---

## Learning ledger — Entry 1

| | |
|---|---|
| **Starting territory** | Literary selection, professional judgement, the construction of the canon |
| **New territory introduced** | Causal diagrams, statistical independence, conditioning, collider bias |
| **Interdisciplinary connection** | Epidemiology, education and literary history |
| **Distinction introduced** | Survivorship bias versus collider bias |
| **Mastery demonstrated** | Not yet assessed |
| **Possible next steps** | Confounding, counterfactual reasoning, Bayesian inference, cultural selection, or a departure into another discipline |

---

## One thought to carry around today

Whenever you're presented with an interesting observation about a group of people, books, institutions or events, try asking:

> **What did all these things have to do to become visible to the observer?**

It's an extraordinarily productive question.

And when you reply, I'd also like to know how much of today's article was already familiar to you. Was the statistical reasoning comfortably within reach, genuinely stretching, or rather too elementary?

That will tell me something important about where your edge actually lies — rather than where I've guessed it might be.
