I love this idea. I want to make this more than a series of interesting articles. I want it to become a **personal curriculum that evolves with the way you think.**

Vygotsky's *zone of proximal development* (ZPD) is the distance between what you can accomplish independently and what you can accomplish with appropriate guidance. That's the territory we're going to explore.

I'll use what I know about you to find a familiar starting point, then introduce something unfamiliar enough to require genuine mental effort. Gradually, I'll remove the scaffolding.

Sometimes we'll explore mathematics. Sometimes psychology, linguistics, economics, biology, philosophy, engineering, history or computer science. Occasionally, you'll discover that something you understand from doing payroll gives you an unexpected advantage in understanding something seemingly unrelated.

### How we'll do this

- **Personalisation:** I'll distinguish between what you've demonstrated you know and what I'm merely assuming you know.
- **Difficulty:** Your answers will help me decide whether to increase the conceptual difficulty, introduce more abstraction or approach a concept from another direction.
- **Continuity:** I'll maintain a learning record within our available conversation history to avoid repeating lessons and to build connections between them.
- **Sources:** I'll provide verifiable references, favouring primary research, universities, textbooks and authoritative institutions.
- **Assessment:** Every article will end with three objectively answerable questions. I won't give away the answers until you've attempted them.
- **Independence:** Eventually, you should be able to recognise and apply a principle in circumstances quite different from the ones in which you learned it.

One practical limitation: I can't independently initiate a new message every morning from this chat. But whenever you return and say **“Today's article”**, I'll continue the curriculum from where we left off, using the learning history available to me.

## First, the three subjects I'm deliberately rejecting

If almost anyone had sent me your request, my natural starting points would have been:

1. **Bayesian reasoning** — how to update your beliefs when presented with new evidence.
2. **Spaced repetition and the science of memory** — how to retain what you learn.
3. **Compound growth and exponential thinking** — why human intuition struggles with accumulating change.

All useful. All relatively predictable. All excluded, along with their close relatives, from today's selection.

Instead, I'm going to start with something that connects a spreadsheet problem you've encountered, supermarket barcodes, telecommunications, an elementary branch of number theory and the mathematics of catching human mistakes.

---

# THE MOVING EDGE
### Article 001 · Friday, 25 December 2026
# How a number can know that you've typed it wrong

*The hidden mathematics of error detection, and why some mistakes are fundamentally invisible.*

**Reading time:** 10–12 minutes  
**Fields:** Number theory · Information theory · Computer science · Human error  
**Starting difficulty:** 3/5 — provisional  
**New intellectual tool:** Modular arithmetic and error-detecting codes

---

## 1. A small mystery in the payroll department

Imagine that one of your hotels sends you its final payroll adjustments.

Among the entries is an employee number:

`96385074`

Someone manually enters it into another system as:

`96835074`

Two adjacent digits have changed places.

Unfortunately, both numbers belong to real employees.

Your lookup formula works perfectly. There is no `#N/A` error. The employee exists. The spreadsheet returns a name, a department and a salary.

Everything appears technically correct.

Except that the wrong person is about to receive an adjustment.

You've already encountered a related problem with employee numbers containing leading zeros. That was a problem of how a computer *represents* information.

Today's problem is more fundamental.

**Can we design the information itself so that it carries evidence of whether it has been corrupted?**

Not by checking it against another spreadsheet.

Not by asking another person to verify it.

Not even by having access to the original number.

Just by examining the number itself.

It sounds almost impossible. And yet you probably encounter systems that do exactly this every day.

Look at a supermarket barcode.

---

## 2. The digit that doesn't identify anything new

Consider this eight-digit barcode number:

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Digit | 9 | 6 | 3 | 8 | 5 | 0 | 7 | **4** |

In the GS1 identification system, which is used for retail products around the world, the final digit of a GTIN-8 is a **check digit**.

The first seven digits determine the eighth.

The company assigning the identifier doesn't get to freely choose that final digit. Mathematics chooses it.

That means the final digit contributes no independent identifying information.

So why include it?

Because it gives us something extremely valuable: a way to test whether the other digits are internally consistent.

Let's calculate it ourselves.

For a GTIN-8, multiply the first seven digits by alternating weights of 3 and 1.

| Digit | Weight | Result |
|---:|---:|---:|
| 9 | ×3 | 27 |
| 6 | ×1 | 6 |
| 3 | ×3 | 9 |
| 8 | ×1 | 8 |
| 5 | ×3 | 15 |
| 0 | ×1 | 0 |
| 7 | ×3 | 21 |
| | **Total** | **86** |

Now ask:

*What is the smallest non-negative number we can add to 86 to make it divisible by 10?*

Four.

Therefore, our complete identifier is:

**96385074**

And its weighted total is:

86 + 4 = **90**

A valid number must produce a weighted total divisible by 10.

You can verify this yourself using the official [GS1 check digit calculator](https://www.gs1.org/services/check-digit-calculator).

But understanding the calculation isn't our objective today.

Understanding *why it works, where it fails and what that reveals about information* is.

---

## 3. Meet modular arithmetic, the mathematics of clocks

You already use modular arithmetic without necessarily thinking of it as mathematics.

Imagine it's 9 a.m.

What time will it be 17 hours later?

2 a.m.

You don't need a clock displaying 26 o'clock. You simply wrap around after completing a cycle.

Modular arithmetic formalises this idea.

Instead of caring about the entire result of a calculation, we care about the remainder after division by a particular number.

For example:

| Number | Remainder after division by 10 |
|---:|---:|
| 16 | 6 |
| 26 | 6 |
| 86 | 6 |
| 106 | 6 |
| 1,000,006 | 6 |

In modular arithmetic, these numbers are equivalent **with respect to 10**.

A mathematician might write:

\[
86 \equiv 6 \pmod{10}
\]

Read that as:

> Eighty-six is congruent to six modulo ten.

You've probably seen the spreadsheet version of this:

```excel
=MOD(86,10)
```

Which returns:

```text
6
```

Here's the conceptual leap.

Ordinary arithmetic treats 90 and 100 as different numbers.

Arithmetic modulo 10 treats them as equivalent because they leave the same remainder.

That deliberate loss of information is going to explain both the power and the weakness of our barcode system.

---

## 4. Why a single typing mistake cannot escape

Let's return to our original identifier.

`96385074`

Its weighted total is 90.

Suppose somebody accidentally changes the third digit from 3 to 7.

`96785074`

That digit occupies a position with a weight of 3.

The change in the weighted total is therefore:

\[
(7-3)\times3=12
\]

Our previous total was 90.

Our new total is:

\[
90+12=102
\]

And:

\[
102\bmod10=2
\]

The identifier is invalid.

We've detected the mistake without knowing what the original number was.

But perhaps we were lucky.

What if the person had entered a different incorrect digit?

Let's examine every possible positive difference between two decimal digits.

| Difference between digits | Weighted change (×3) | Remainder modulo 10 |
|---:|---:|---:|
| 1 | 3 | 3 |
| 2 | 6 | 6 |
| 3 | 9 | 9 |
| 4 | 12 | 2 |
| 5 | 15 | 5 |
| 6 | 18 | 8 |
| 7 | 21 | 1 |
| 8 | 24 | 4 |
| 9 | 27 | 7 |

Notice something beautiful.

**None of the remainders is zero.**

A negative difference will likewise never produce a multiple of 10. And in positions weighted by 1, changing one digit can only change the total by a magnitude of 1 through 9.

Consequently, every possible single-digit substitution is detectable, including a substitution of the check digit itself.

Not most of them.

Not 99.99%.

Every one of them.

This is an important distinction between something that has been tested extensively and something that has been mathematically proven.

We don't need to test millions of barcode numbers. We've established a property that applies to all of them.

### Pause and think

Why do you suppose the designers used a weight of 3 rather than 2?

Consider a digit changing from 1 to 6 in a position weighted by 2.

The change would be:

\[
(6-1)\times2=10
\]

Ten is divisible by ten.

The error would disappear into our arithmetic.

The choice of 3 is not arbitrary.

Three and ten have no common positive divisor other than 1. Mathematicians call such numbers **coprime**.

That relationship is what prevents a nonzero single-digit change from becoming invisible when multiplied by 3 modulo 10.

You've just used a principle from number theory to understand a design decision in a global commercial identification system.

---

## 5. The crime that mathematics cannot see

Now let's revisit the mystery I gave you at the beginning.

The original number:

`96385074`

The mistyped number:

`96835074`

The digits 3 and 8 have exchanged places.

Let's investigate what happens.

### Before the mistake

| Digit | Weight | Contribution |
|---:|---:|---:|
| 3 | 3 | 9 |
| 8 | 1 | 8 |
| | Total | **17** |

### After the mistake

| Digit | Weight | Contribution |
|---:|---:|---:|
| 8 | 3 | 24 |
| 3 | 1 | 3 |
| | Total | **27** |

The weighted contribution has increased by exactly 10.

Our original total was 90.

Our new total is 100.

Both are divisible by 10.

**The incorrect number passes the check.**

The mathematical system we just proved could detect every single-digit substitution has failed to detect this relatively ordinary human mistake.

And now we can go one step further than simply observing the failure.

We can discover precisely which adjacent digit swaps will escape detection.

### A little algebra — stay with me

Imagine two adjacent digits, represented by \(a\) and \(b\).

Their original contribution is:

\[
3a+b
\]

After swapping them:

\[
3b+a
\]

The difference between the two contributions is:

\[
(3b+a)-(3a+b)
\]

Simplify it:

\[
=2b-2a
\]

Or:

\[
=2(b-a)
\]

For the mistake to escape detection, this difference must be divisible by 10.

For two distinct decimal digits, this happens precisely when the digits differ by 5.

It doesn't matter which of the two positions carries the weight of 3; reversing the weights changes the sign of the difference, not its divisibility.

That gives us an entire family of invisible adjacent transpositions.

| Digits exchanged | Difference | Detectable by this check? |
|---|---:|---|
| 0 ↔ 5 | 5 | No |
| 1 ↔ 6 | 5 | No |
| 2 ↔ 7 | 5 | No |
| 3 ↔ 8 | 5 | No |
| 4 ↔ 9 | 5 | No |
| 2 ↔ 9 | 7 | Yes |
| 4 ↔ 6 | 2 | Yes |
| 1 ↔ 9 | 8 | Yes |

This isn't a coincidence.

It's a structural weakness of the algorithm.

And there is another weakness worth noticing: exchanging any two digits that carry the same weight leaves the weighted sum completely unchanged.

A system can be excellent at detecting one class of mistakes and completely blind to another.

Remember that sentence. It travels far beyond mathematics.

---

## 6. What Miss Marple understands about information

Think about the way Miss Marple approaches a mystery.

A suspect claims to have been somewhere at a particular time.

A train timetable supports the claim.

A witness remembers seeing the suspect.

A receipt appears to confirm a purchase.

It seems like overwhelming corroboration.

But imagine that all three pieces of evidence ultimately depend on the same incorrect assumption about when a clock was set.

They are consistent with one another.

They are not necessarily consistent with reality.

A check digit has a similar limitation.

It can establish that an identifier satisfies a mathematical relationship. It cannot establish that the identifier belongs to the right employee, the right product or even an existing person.

We need to distinguish three things:

| Property | Question it answers |
|---|---|
| **Format validity** | Is the information written in an acceptable form? |
| **Internal consistency** | Do the different parts of the information agree with one another? |
| **Real-world correctness** | Does the information represent what actually happened? |

These are different layers of knowledge.

A spreadsheet can pass every internal validation rule you've written and still describe the wrong reality.

That is not necessarily a failure of the spreadsheet. It may be a failure to ask what kind of evidence the spreadsheet is capable of providing.

---

## 7. The surprising value of redundant information

Let's step back from barcodes.

Suppose you want to create a system of eight-digit employee identifiers, allowing leading zeros.

There are:

\[
10^8=100,000,000
\]

possible eight-digit strings.

If every possible string is permitted, how can your system recognise a typing mistake simply by examining the resulting string?

It can't.

Every mistake that produces another eight-digit string produces something acceptable.

Now reserve the last digit as a check digit.

You have seven freely chosen digits and one mathematically determined digit.

You now have:

\[
10^7=10,000,000
\]

valid identifiers.

| System | Possible strings | Valid strings |
|---|---:|---:|
| Without a check digit | 100 million | 100 million |
| With a check digit | 100 million | 10 million |

You've deliberately surrendered 90% of the available combinations.

In exchange, a uniformly random eight-digit string has only a 10% chance of satisfying the check-digit rule.

That doesn't mean precisely 90% of real typing mistakes will be caught; real mistakes are not uniformly random. As we discovered, some patterns are always detected, while others are always missed.

But the larger principle is profound:

> To make errors detectable, you can deliberately restrict what counts as a valid message.

This is called **redundancy**.

In everyday business language, redundancy often sounds undesirable. Something redundant is unnecessary, wasteful or duplicated.

In information theory, carefully designed redundancy can be the very thing that makes reliable communication possible.

The extra information doesn't tell us something new about the original message.

It tells us something about whether the message has survived its journey intact.

---

## 8. From your spreadsheet to the mathematics of space communication

In 1950, an American mathematician named Richard Hamming published a paper called *Error Detecting and Error Correcting Codes*.

Hamming had been working with computers that could detect certain errors but could not automatically correct them.

He asked a more ambitious question.

What if we could construct information in such a way that the received message itself could reveal not only that an error had occurred, but also **where it had occurred**?

To appreciate the difference, consider an extremely simple communication system.

Suppose we need to transmit only two possible instructions.

| Meaning | Encoded message |
|---|---|
| No | 000 |
| Yes | 111 |

We transmit:

`111`

But the receiver gets:

`101`

The received message is invalid.

However, something else is apparent.

- It differs from `111` in one position.
- It differs from `000` in two positions.

If we know that at most one bit has been corrupted, then the intended message must have been `111`.

We've corrected an error without asking the sender to transmit the message again.

The number of positions in which two equal-length strings differ is called their **Hamming distance**.

For example:

```text
101101
100001
  ↑↑
```

These strings have a Hamming distance of 2.

The distance between `000` and `111` is 3.

Mathematicians discovered a remarkably useful general rule for substitution errors:

| Minimum distance between valid messages | Guaranteed capability |
|---:|---|
| 1 | No guaranteed error detection |
| 2 | Detect any one error |
| 3 | Detect up to two errors, or correct one |
| 4 | Detect up to three errors, or correct one |
| 5 | Detect up to four errors, or correct two |

The greater the distance between valid messages, the more room there is for a message to be damaged without becoming indistinguishable from another one.

Sophisticated descendants of these ideas are used in digital storage, telecommunications and deep-space communication.

When information travels through a noisy environment, mathematical structure helps protect it.

And the underlying intellectual move is the same one we made with your hypothetical employee numbers.

**We deliberately make some messages impossible so that we can recognise when something has gone wrong.**

---

## 9. Bring the idea back to your own work

Imagine you're designing a new payroll control.

Your existing system checks that:

- Every employee number exists.
- Every adjustment has an amount.
- Every department code is valid.
- The total adjustments match the approved total.

All sensible controls.

But suppose two employees' adjustment amounts are accidentally exchanged.

| Employee | Approved adjustment | Entered adjustment |
|---|---:|---:|
| Employee A | ₱1,500 | ₱3,000 |
| Employee B | ₱3,000 | ₱1,500 |
| **Total** | **₱4,500** | **₱4,500** |

Every control above could pass.

The total is mathematically insensitive to the order in which the amounts appear.

This is closely related to what happened when we exchanged two barcode digits with identical weights.

The operation changed the underlying information but preserved the property we were checking.

There's a mathematical term for a property that remains unchanged under a particular transformation:

**An invariant.**

The sum of a collection of numbers is invariant under rearrangement.

That's why reconciling totals is excellent for detecting some failures but inadequate for detecting certain allocation mistakes.

An additional control might compare each employee's entered adjustment against an independently approved employee-and-amount record, rather than relying solely on the aggregate total.

The deeper lesson isn't that you need another particular spreadsheet formula.

It's that when designing a control, you should ask:

> **What could go wrong while leaving every measurement I'm checking unchanged?**

That question belongs just as much in auditing, engineering, experimental science and cybersecurity as it does in payroll.

It is a question about the limits of knowledge.

And I suspect it's one you'll find yourself using.

---

## 10. An optional five-minute spreadsheet experiment

If you want to make today's mathematics tangible, you can build a GS1-style eight-digit validator in Excel.

Enter this number in cell A2 as **text**, so that leading zeros are preserved:

```text
96385074
```

In B2, enter:

```excel
=IFERROR(AND(LEN(A2)=8,MOD(SUMPRODUCT(--MID(A2,{1,2,3,4,5,6,7,8},1),{3,1,3,1,3,1,3,1}),10)=0),FALSE)
```

Then try these numbers:

| Number | Expected result |
|---|---|
| `96385074` | TRUE |
| `96785074` | FALSE |
| `96835074` | TRUE |
| `93685074` | FALSE |

The third result should now feel particularly satisfying.

If you had encountered it before reading today's article, you might reasonably have suspected a bug in the formula.

Now you know that the formula is working correctly.

It is the mathematical design that has a blind spot.

That's a much deeper level of understanding than simply being able to write the formula.

---

# What I want you to take away

If you forget every calculation in today's article, retain these four ideas:

1. **Information can be designed to reveal its own corruption.**
2. **Redundancy can increase reliability, even when it adds no new independent content.**
3. **A validation rule can only detect errors that change the property it measures.**
4. **Internal consistency is not the same thing as truth.**

The third is the central principle of today's lesson.

The vocabulary we've added to your intellectual toolkit is:

| Concept | Meaning |
|---|---|
| Modular arithmetic | Arithmetic concerned with remainders and cycles |
| Coprime numbers | Numbers whose only common positive divisor is 1 |
| Check digit | A digit calculated from other digits to detect certain errors |
| Redundancy | Deliberately included information that can improve reliability |
| Hamming distance | The number of positions in which two equal-length strings differ |
| Invariant | A property unchanged by a particular transformation |

---

# Sources and further reading

These are real sources you can use to check the important claims or investigate further.

### 1. GS1 — Official check digit calculation

[How to calculate a check digit manually](https://www.gs1.org/services/how-calculate-check-digit-manually)

The official international standards organisation's explanation of the alternating-weight calculation used in today's example.

[Interactive check digit calculator](https://www.gs1.org/services/check-digit-calculator)

### 2. MIT — Mathematics for Computer Science

[Mathematics for Computer Science — Lehman, Leighton and Meyer (PDF)](https://courses.csail.mit.edu/6.042/spring18/mcs.pdf)

An excellent university-level textbook covering number theory, modular arithmetic, divisibility and mathematical proof.

### 3. Richard W. Hamming, 1950 — Original research paper

[Error Detecting and Error Correcting Codes](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)  
*Bell System Technical Journal*, 29(2), 147–160.

The foundational paper behind the discussion of minimum distance and error correction.

### 4. David J. C. MacKay — Information Theory, Inference, and Learning Algorithms

[Free textbook hosted by the University of Cambridge](https://www.inference.org.uk/itprnn/book.html)

Published by Cambridge University Press. The introductory chapters explore noisy communication, repetition codes and why redundancy can improve reliability.

### 5. Claude Shannon, 1948 — The foundations of information theory

[A Mathematical Theory of Communication](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)

A landmark paper in the history of mathematics and communication. You don't need to understand the whole paper yet. For now, the introduction is worth reading.

### 6. Microsoft — Excel MOD function

[MOD function documentation](https://support.microsoft.com/en-us/office/mod-function-9b6cd169-b6ee-406a-a97b-edf2a4dc7e3b)

The spreadsheet implementation of the remainder operation we explored.

---

## Your learning record — Day 001

| Dimension | Current status |
|---|---|
| Established starting point | Spreadsheet logic, numerical reconciliation, structured identifiers |
| Familiar knowledge used as scaffolding | Lookup errors, leading zeros, payroll controls |
| New mathematical territory | Modular arithmetic, coprimality, invariants |
| New scientific territory | Information theory and error-detecting codes |
| Conceptual stretch | Moving from performing a calculation to proving its limitations |
| Mastery | Awaiting assessment |
| Next difficulty adjustment | Based on your answers below |

I won't assume that reading an explanation means you've mastered it. Your answers will tell me much more than that.

---

# Your three questions

Try answering without scrolling back. A calculator or spreadsheet is fine. I'm testing your reasoning, not your mental arithmetic.

### Question 1 — Application

A new eight-digit identifier uses the same check-digit system as today's barcode.

Its first seven digits are:

`0426153`

Using alternating weights of 3 and 1, beginning with 3, **what must the eighth digit be?**

### Question 2 — Understanding the mechanism

A designer proposes replacing the alternating weights of 3 and 1 with alternating weights of **5 and 1**, while continuing to use modulo 10.

In a position weighted by 5, someone accidentally replaces a 2 with a 4.

**Will the system detect this mistake? What is the change in the weighted total, and what is its remainder modulo 10?**

### Question 3 — Transfer to an unfamiliar situation

A hospital designs a system that permits only the following two five-bit messages:

```text
00000
11111
```

During transmission, the hospital receives:

```text
10101
```

The system guarantees that no more than two bits have been corrupted.

**What was the original message, what is the Hamming distance from the received message to each of the two valid messages, and can the original message be determined with certainty?**
