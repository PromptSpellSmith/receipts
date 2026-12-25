I love this idea. We're going to build you a kind of **personal education that grows with you**, rather than following a school curriculum.

We'll use Vygotsky's **Zone of Proximal Development (ZPD)** — the space between what you can already understand independently and what you could understand with a little guidance. That's where we'll aim each article.

I know you're already developing practical skills in hairdressing, you've been learning colour theory, you play camogie, and you're saving towards Lisbon. Those are all starting points for exploring much bigger subjects.

We'll gradually venture into:

- **Chemistry and biology** — from hair colour to molecular structures, genetics and medicine.
- **Psychology** — how people think, learn, make decisions and influence one another.
- **Mathematics and statistics** — understanding patterns, probability, risk and misleading information.
- **Economics** — money, businesses, markets and how wealth works.
- **Philosophy** — knowledge, morality, identity and difficult questions about life.
- **Physics** — movement, light, energy and the physical world.
- **History, politics and society** — understanding why the world works the way it does.

I'll use your answers to judge when to increase the difficulty, when to introduce a related concept and when something needs a different explanation. We'll revisit an idea only when we're building something new on top of it.

One practical thing: I can't independently send you a message every morning from this chat, but whenever you come back and say **“Today's article”**, we'll continue the series. I'll keep track of what we've covered using our available conversation history so we avoid repeating lessons.

Let's start with something that might genuinely change how you look at information.

---

# The Moving Edge — Day 1
## How two true statistics can tell completely opposite stories

**Fields:** Mathematics · Psychology · Business · Critical thinking  
**Reading time:** 7 minutes  
**Difficulty:** 2/5 — our starting calibration  
**New concept:** Simpson's paradox

---

### 1. Imagine you're running your own salon

It's a few years from now. You're fully qualified, you've opened your own salon, and you employ two colourists, Aoife and Niamh.

You're deciding which of them should become your senior colourist.

You've been keeping records of every colour appointment, including whether the client was happy with the result without needing a correction.

At the end of the year, you get these figures:

| Colourist | Clients | Successful results | Success rate |
|---|---:|---:|---:|
| Aoife | 100 | 63 | 63% |
| Niamh | 100 | 77 | 77% |

Seems fairly straightforward.

Niamh has a considerably higher success rate. She's achieved 14 more successful results from the same number of appointments.

**Who would you promote based on this information?**

Most people would probably choose Niamh.

But what if I told you that Aoife actually has a better success rate than Niamh at *every type of colour appointment they do*?

That sounds mathematically impossible.

It isn't.

### 2. The information you weren't given

Suppose we separate their appointments into two categories:

- **Routine colours:** straightforward root applications, uncomplicated refreshes and similar services.
- **Complex colours:** major colour corrections, uneven previous colour, difficult lifting and other challenging services.

These are fictional figures, but the mathematics is real.

#### Routine colours

| Colourist | Successful | Total | Success rate |
|---|---:|---:|---:|
| Aoife | 9 | 10 | **90%** |
| Niamh | 72 | 90 | 80% |

Aoife performs better.

#### Complex colours

| Colourist | Successful | Total | Success rate |
|---|---:|---:|---:|
| Aoife | 54 | 90 | **60%** |
| Niamh | 5 | 10 | 50% |

Aoife performs better again.

Now put everything together:

| Colourist | Routine | Complex | Overall |
|---|---:|---:|---:|
| Aoife | **90%** | **60%** | 63% |
| Niamh | 80% | 50% | **77%** |

Look carefully at that table.

Aoife is 10 percentage points better in both categories.

Yet Niamh is 14 percentage points better overall.

None of the numbers is wrong. Nobody has falsified the records.

**How can combining the information reverse the conclusion?**

Take a moment to work it out before continuing.

---

### 3. The hidden power of weighting

The answer lies in something called a **weighted average**.

You probably already understand an ordinary average. If you scored 80% in one assessment and 60% in another, and they were equally important, your average would be 70%.

But imagine one assessment was worth 90% of your qualification and the other was worth only 10%.

Suddenly, which assessment you performed better in matters enormously.

That's weighting.

Let's look at the two colourists' workloads.

**Aoife's appointments**

🟩🟥🟥🟥🟥🟥🟥🟥🟥🟥

**Niamh's appointments**

🟩🟩🟩🟩🟩🟩🟩🟩🟩🟥

🟩 Routine colour — 🟥 Complex colour  
Each square represents ten appointments.

Aoife spends almost all her time doing the difficult work. Niamh spends almost all her time doing the easier work.

Their overall success rates are therefore heavily influenced by the kinds of appointments they're given.

Here's how the mathematics works.

**Aoife:**

- 10% of her appointments have a 90% success rate.
- 90% of her appointments have a 60% success rate.

(0.10 × 90) + (0.90 × 60) = **63%**

**Niamh:**

- 90% of her appointments have an 80% success rate.
- 10% of her appointments have a 50% success rate.

(0.90 × 80) + (0.10 × 50) = **77%**

The overall figures measure two things at once:

1. How successfully each colourist performs.
2. How difficult their workload is.

We thought we were measuring only the first.

That's our mistake.

---

### 4. You've just discovered Simpson's paradox

**Simpson's paradox** is a statistical phenomenon in which a relationship appearing within separate groups disappears or reverses when those groups are combined.

It's named after British statistician Edward H. Simpson, who discussed the phenomenon in a paper published in 1951, although earlier statisticians had also identified it.

It isn't just an amusing mathematical trick. It has serious consequences for how people interpret evidence.

It can affect decisions about:

- Which medical treatment works better.
- Which school provides a better education.
- Whether a company discriminates against applicants.
- Which employee deserves a promotion.
- Which sports player performs better.
- Whether a government policy is working.

And the really unsettling part?

**Someone can give you completely accurate figures and still lead you towards a badly mistaken conclusion.**

They might not even realise they're doing it.

---

### 5. A real example involving surgery

In 1986, researchers published a study in the *British Medical Journal* comparing treatments for kidney stones.

Two of the treatments were open surgery and a less invasive procedure called percutaneous nephrolithotomy, or PCNL.

Here are figures from that study.

| Treatment | Successful treatments | Overall success |
|---|---:|---:|
| Open surgery | 273 of 350 | 78% |
| PCNL | 289 of 350 | **83%** |

Looking at those figures alone, you might conclude that PCNL was more successful.

But the researchers could also separate patients according to the size of their kidney stones.

| Treatment | Small stones | Large stones |
|---|---:|---:|
| Open surgery | **93%** | **73%** |
| PCNL | 87% | 69% |

Open surgery had a higher observed success rate in **both** categories.

So why did it have a lower overall success rate?

Because open surgery was used much more frequently on patients with large stones, which were generally harder to treat.

Sound familiar?

The surgeons were in much the same statistical position as Aoife.

This doesn't establish that open surgery was necessarily the better treatment for each patient, or that it would be preferable today. Medical decisions involve other factors, including complications, patient selection and recovery. But it demonstrates why comparing overall success rates can be dangerous.

**Original research:** [Charig et al. (1986), Comparison of treatment of renal calculi by operative surgery, percutaneous nephrolithotomy, and extracorporeal shock wave lithotripsy — BMJ](https://doi.org/10.1136/bmj.292.6524.879)

---

### 6. Now bring it onto the camogie pitch

Imagine your coach is comparing two corner backs.

One successfully stops 75% of the attacking players she faces.

The other successfully stops 60%.

At first glance, the first player looks like the better defender.

But suppose the second player is regularly assigned to mark the opposition's strongest forward precisely because the coach trusts her more.

She might be getting worse statistics **because she's a better player and is therefore given a harder job**.

That's an interesting reversal.

Sometimes competence changes the circumstances under which your competence is measured.

Think about how that might happen in a salon, too.

The better a colourist becomes at corrections, the more difficult corrections the boss might give her. As a result, her overall percentage of flawless results could actually fall, even while her ability improves.

This leads us towards another important idea that we'll explore properly in a future article: **selection bias**.

For now, remember that people aren't always randomly assigned to the situations we observe them in.

---

### 7. How would we make the salon comparison fairer?

Let's return to Aoife and Niamh.

What if we gave their performance in each category equal importance?

Imagine both colourists had 50 routine appointments and 50 complex appointments, and their observed success rates remained the same.

| Colourist | Routine successes | Complex successes | Total expected successes |
|---|---:|---:|---:|
| Aoife | 45 | 30 | **75** |
| Niamh | 40 | 25 | **65** |

Now Aoife comes out ahead.

We've given them the same hypothetical workload so that we're comparing their performance under more similar conditions.

This is a simple example of a statistical technique called **standardisation**.

It is closely related to how researchers compare death rates between countries with very different age distributions.

A country with a much older population might have a higher death rate simply because more of its population is elderly, even if its healthcare system is excellent. Researchers can use age-standardised rates to make a more meaningful comparison.

We've travelled from hairdressing to public health using exactly the same mathematical principle.

That's the beauty of learning an idea deeply. You don't just learn where you first encountered it. You gain a tool you can carry into other fields.

---

### 8. But there's one more complication

Should you *always* trust the separated figures rather than the overall figures?

No.

This is where we move from arithmetic towards scientific reasoning.

It depends on **what question you're actually trying to answer**.

If you're asking:

> Which colourist had the most successful appointments this year?

The answer is Niamh.

If you're asking:

> Which colourist had a higher observed success rate when dealing with comparable categories of work?

The answer is Aoife.

If you're asking:

> Which colourist would definitely be better at every future appointment?

We don't have enough evidence to know.

Some of our categories contain only ten appointments. There may also be differences in the difficulty of individual cases within those categories, and other factors we haven't measured.

A good thinker doesn't just ask whether a statistic is correct.

**A good thinker asks whether the statistic answers the question they actually care about.**

That distinction is fundamental to science, journalism, business and intelligent decision-making.

---

## Your new mental tool

From today onwards, whenever somebody presents you with a comparison, get into the habit of asking three things:

1. **What exactly is being measured?**
2. **Are the groups being compared under similar circumstances?**
3. **Could something important be hidden inside the overall average?**

Try noticing this when you're looking at TikTok claims, product reviews, news headlines, sports statistics or even advertisements for hair products.

You don't need to become suspicious of every number you see. You need to become curious about how the number was produced.

---

## New vocabulary

| Term | Meaning |
|---|---|
| **Simpson's paradox** | A relationship that disappears or reverses when separate groups are combined. |
| **Weighted average** | An average in which some values contribute more than others. |
| **Aggregate data** | Information combined into an overall figure. |
| **Confounding variable** | A factor that can distort our understanding of the relationship between two other things. |
| **Standardisation** | Adjusting comparisons to use a common reference distribution. |
| **Percentage point** | The arithmetic difference between two percentages, such as the 10-point difference between 60% and 70%. |

You don't need to memorise all six definitions today. Understanding the underlying idea matters more.

---

## Sources and further reading

These are resources you can use to check what you've learned or explore further.

- **[Encyclopaedia Britannica — Simpson's paradox](https://www.britannica.com/topic/Simpsons-paradox)**  
  An accessible explanation of the statistical phenomenon.

- **[Edward H. Simpson (1951) — The Interpretation of Interaction in Contingency Tables](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)**  
  The original academic paper after which the paradox is named. Quite technical, but worth seeing what primary research looks like.

- **[British Medical Journal (1986) — Kidney stone treatment study](https://doi.org/10.1136/bmj.292.6524.879)**  
  The real medical research behind today's example.

- **[Stanford Encyclopedia of Philosophy — Simpson's Paradox](https://plato.stanford.edu/entries/paradox-simpson/)**  
  A considerably more advanced exploration of what the paradox means for evidence, probability and causation. Don't worry if parts of this are beyond your reach for now.

- **[Simply Psychology — Vygotsky's Zone of Proximal Development](https://www.simplypsychology.org/zone-of-proximal-development.html)**  
  An introduction to the educational approach we'll be using throughout this series.

---

## Your learning record — Day 1

**Knowledge we started with:** Practical salon experience, familiarity with different levels of difficulty in colour work, everyday percentages and sporting experience.

**New territory introduced:** Statistical reasoning, weighted averages, Simpson's paradox and the problem of making fair comparisons.

**Future connections:** Causation versus correlation, probability, experimental design, cognitive biases, scientific evidence and misleading advertising.

I'll use your answers below to help calibrate the next article. Getting something wrong is useful information for me, not a bad result for you.

---

# Test your understanding

Try these without looking back at the article if you can. A calculator is absolutely fine — I'm testing your reasoning, not your mental arithmetic.

### Question 1 — Recognising the principle

A hospital has a higher overall patient survival rate than another hospital. However, when patients are separated into mildly ill and severely ill groups, the second hospital has a higher survival rate in both groups.

Which explanation could produce this result?

**A.** The first hospital treats a much greater proportion of mildly ill patients.  
**B.** The second hospital treats a much greater proportion of mildly ill patients.  
**C.** Both hospitals treat exactly the same proportion of mildly and severely ill patients.  
**D.** The statistics must contain a mathematical error.

### Question 2 — Applying the mathematics

A colourist successfully completes:

- 90% of routine appointments.
- 50% of complex appointments.

She has 80 routine appointments and 20 complex appointments.

**What is her overall success rate?**

### Question 3 — Transferring the idea to a different field

Two camogie players have the following scoring records:

| Player | Close-range shots | Long-range shots | Overall |
|---|---:|---:|---:|
| Player A | 80% | 40% | 48% |
| Player B | 70% | 30% | 62% |

Suppose both players take exactly 50 close-range shots and 50 long-range shots, maintaining their respective success rates for each distance.

**Which player would be expected to score more often, and by how many successful shots?**
