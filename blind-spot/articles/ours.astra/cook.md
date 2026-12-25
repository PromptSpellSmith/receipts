I love this idea. Let's make this a continuing, personalised education rather than a collection of interesting articles.

You already have several substantial bodies of knowledge: music theory, practical cooking on an industrial scale, Georgian culinary traditions, gardening, food preservation, managing a demanding working environment, and raising a teenager. You also have experience teaching, even if that hasn't been your profession for many years.

What interests me particularly is the knowledge that lies **between the things you already know.** That's where I think we can make some surprising discoveries.

## How your daily education will work

I'll use Vygotsky's *Zone of Proximal Development* (ZPD) as a guiding principle. It is the distance between what someone can accomplish independently and what they can accomplish with appropriate guidance.

For you, that means:

- **Not too easy:** I won't explain elementary concepts in subjects you already know well.
- **Not too difficult:** I won't throw you into advanced mathematics or scientific terminology without building a bridge to it.
- **Productively difficult:** There should be moments when you need to stop reading and think.
- **Connected:** We'll move between disciplines, using knowledge from one to unlock another.
- **Cumulative:** I'll keep a learning record in our conversation so that subsequent articles build on what you've demonstrated rather than simply what I've told you.
- **Adaptive:** Your answers will determine whether we move deeper, sideways into another discipline, or strengthen a missing foundation.
- **Verifiable:** I'll include sources for the main scientific and intellectual claims.

At the end of each article, you'll receive exactly three questions with definite answers. I won't give away the answers until you've attempted them.

I can continue this series whenever you return, although I can't independently initiate a daily message from this chat. You can simply write **“Today's article”** and we'll continue from where we left off.

## First, the three subjects I'm deliberately rejecting

If almost anyone had made this request, my first three suggestions would probably have been:

1. **Cognitive biases:** How our brains systematically misinterpret reality.
2. **The science of habit formation:** Why establishing good habits is so difficult.
3. **Compound growth:** How small changes accumulate into enormous differences over time.

All three are useful. All three are predictable. None of them is sufficiently personal to you.

We won't use them or their close relatives.

Instead, let's begin somewhere you have spent thousands of hours without necessarily examining the physical principles underneath it.

---

# Day 1 — Why a perfectly tuned piano must be slightly out of tune

### The mathematical impossibility hidden inside Western music

**Friday, 25 December 2026**

**Fields:** Music theory · Physics · Mathematics · Engineering  
**Reading time:** 12–15 minutes  
**Starting knowledge:** Intervals, harmony, octaves and the circle of fifths  
**New territory:** Acoustic interference, frequency ratios, logarithmic thinking and mathematical compromise

---

## 1. An impossible assignment

Imagine that you are given a piano and asked to tune it according to three rules:

- Every octave must be acoustically perfect.
- Every perfect fifth must be acoustically perfect.
- Every key must be equally usable, so that you can transpose any composition without changing the quality of its intervals.

You have excellent hearing. Your instruments are precise. You have unlimited time.

Can you do it?

**No.**

Not because your hearing is imperfect. Not because the piano is poorly constructed. Not even because of the physical properties of piano strings.

You cannot do it because mathematics forbids it.

And the reason why is one of the most beautiful connections between music and number theory.

## 2. What does a perfect fifth actually mean?

You know a perfect fifth as an interval containing seven semitones.

But nature doesn't know what a semitone is.

Nature knows vibration.

Suppose a string vibrates 200 times per second. We describe its frequency as 200 hertz (Hz).

Now imagine another string vibrating at 300 Hz.

Their frequencies have the ratio:

\[
\frac{300}{200}=\frac{3}{2}
\]

This is an acoustically pure perfect fifth.

The octave has an even simpler relationship:

\[
\frac{400}{200}=\frac{2}{1}
\]

Other pure intervals also have simple frequency ratios.

| Interval | Frequency ratio | If the lower note is 200 Hz |
|---|---:|---:|
| Unison | 1:1 | 200 Hz |
| Minor third | 6:5 | 240 Hz |
| Major third | 5:4 | 250 Hz |
| Perfect fourth | 4:3 | 266.67 Hz |
| Perfect fifth | 3:2 | 300 Hz |
| Octave | 2:1 | 400 Hz |

These are examples of intervals in *just intonation*.

There is an important distinction here. The interval you have been taught to identify as a perfect fifth is a musical category. The ratio 3:2 is a particular physical realisation of that category.

They are not necessarily identical.

### Why do simple ratios matter?

A vibrating musical string doesn't normally produce only one frequency. It also produces a series of higher frequencies called partials, which, in an ideal string, form the harmonic series.

For a fundamental frequency of 200 Hz, these are:

200, 400, 600, 800, 1,000, 1,200 Hz…

For a fundamental frequency of 300 Hz:

300, 600, 900, 1,200, 1,500, 1,800 Hz…

Look at what happens when we put them together.

| Harmonic number | Lower note | Upper note |
|---|---:|---:|
| 1 | 200 | 300 |
| 2 | 400 | **600** |
| 3 | **600** | 900 |
| 4 | 800 | **1,200** |
| 5 | 1,000 | 1,500 |
| 6 | **1,200** | 1,800 |

The third harmonic of the lower note coincides exactly with the second harmonic of the upper note.

Their higher harmonics also coincide at regular intervals.

This coincidence is one important physical contributor to the distinctive sound of consonant intervals, although human perception of consonance also involves auditory processing, musical experience and culture.

**Source:** University of New South Wales, Acoustics Laboratory — [Music, scales and temperament](https://www.phys.unsw.edu.au/jw/notes.html).

---

## 3. The circle of fifths is not really a circle

This is where your musical education becomes particularly useful.

You already know the circle of fifths:

C → G → D → A → E → B → F♯ → C♯ → G♯ → D♯ → A♯ → E♯ → B♯

Under the usual piano system, B♯ brings us back to C, seven octaves above where we started.

Twelve fifths produce seven octaves.

At least, that's what the keyboard tells us.

Let's ask mathematics.

Every time we ascend a pure fifth, we multiply the frequency by 1.5.

After twelve fifths, we have:

\[
\left(\frac{3}{2}\right)^{12}
=129.7463379
\]

Every time we ascend an octave, we multiply the frequency by 2.

After seven octaves, we have:

\[
2^7=128
\]

But:

\[
129.7463379\neq128
\]

The two paths do not arrive at the same frequency.

Imagine starting with a hypothetical frequency of 100 Hz.

| Route | Final frequency |
|---|---:|
| Twelve pure fifths | 12,974.63 Hz |
| Seven pure octaves | 12,800 Hz |
| Difference | 174.63 Hz |

The relative discrepancy is approximately 1.36%.

Musicians have a name for this discrepancy:

### The Pythagorean comma

It is approximately **23.46 cents**, where one equal-tempered semitone contains 100 cents.

That's almost a quarter of a semitone.

Not an insignificant difference.

If we bring both notes back down into the same octave, we still have the proportional disagreement.

**The natural circle of fifths is actually a spiral.**

Every complete journey around it leaves you slightly displaced from your starting pitch.

### Stop and think

Suppose we expanded the keyboard and added more black keys.

Could we eventually find some number of perfectly pure fifths that would coincide exactly with some number of perfectly pure octaves?

Think about it before continuing.

---

## 4. Why no number of additional keys can solve the problem

Here is where we enter number theory.

Suppose some number of pure fifths, which we'll call \(n\), coincides exactly with some number of octaves, which we'll call \(m\).

Then:

\[
\left(\frac{3}{2}\right)^n=2^m
\]

Multiply both sides by \(2^n\):

\[
3^n=2^{m+n}
\]

Now you don't need advanced mathematics.

You only need to remember something Luka probably learned several years ago.

What happens when you multiply an odd number by itself, any positive whole number of times?

You always get an odd number.

What happens when you multiply an even number by itself?

You always get an even number.

Therefore, the equation is demanding that an odd number be exactly equal to an even number.

Impossible.

Not just with twelve fifths.

Not with fifty-three fifths.

Not with a million fifths.

**There is no positive whole number of pure fifths that will ever equal a positive whole number of pure octaves.**

We have just used elementary arithmetic to prove a permanent limitation of a musical system.

This is an example of a mathematical *impossibility proof*. Instead of trying every possible solution and failing, we establish that no solution can exist.

That distinction is valuable far beyond music.

---

## 5. How humanity solved an unsolvable problem

Musicians and instrument makers had to make a decision.

If perfection was mathematically impossible, where should they put the imperfection?

Historically, different tuning systems answered this differently.

| Tuning system | What it prioritises | What it sacrifices |
|---|---|---|
| Pythagorean tuning | Pure fifths | More harmonious thirds and unrestricted modulation |
| Just intonation | Pure relationships within a tonal context | Freedom to change keys without retuning |
| Meantone temperament | Particularly good major thirds | Certain fifths and remote keys |
| Well temperament | Usability across keys | Identical interval sizes in every key |
| Equal temperament | Consistency across all keys | Exact purity of most intervals |

A historical point you may find interesting as a music teacher: Bach's *Well-Tempered Clavier* does not necessarily demonstrate modern equal temperament. Well temperament and equal temperament are not synonymous. The precise tuning system Bach intended remains a subject of scholarly debate.

Modern twelve-tone equal temperament distributes the discrepancy evenly across the twelve fifths, measured logarithmically.

Instead of making eleven fifths perfect and leaving one seriously damaged, we make all twelve slightly imperfect.

Each ideal equal-tempered fifth is approximately 1.955 cents narrower than a pure fifth.

Small enough to be acceptable in many musical contexts, but large enough to solve the problem of closure.

**Source:** Encyclopaedia Britannica — [Temperament in music](https://www.britannica.com/art/temperament-music).

---

## 6. The hidden mathematics of the piano keyboard

Now I want you to imagine the keyboard differently.

Suppose a note has a frequency of 200 Hz. Its octave is 400 Hz.

There are twelve semitone steps between them.

A perfectly reasonable approach might be to divide the difference into twelve equal parts:

\[
\frac{400-200}{12}=16.67
\]

Then simply add 16.67 Hz at each step.

But that would produce a dreadful musical scale.

Why?

Because pitch intervals depend on **ratios, not differences**.

Consider these two pairs of notes:

| Lower frequency | Upper frequency | Difference | Musical interval |
|---:|---:|---:|---|
| 200 Hz | 300 Hz | 100 Hz | Perfect fifth |
| 400 Hz | 500 Hz | 100 Hz | Major third |

The same numerical increase creates two different musical intervals.

Conversely:

| Lower frequency | Upper frequency | Difference | Musical interval |
|---:|---:|---:|---|
| 100 Hz | 150 Hz | 50 Hz | Perfect fifth |
| 200 Hz | 300 Hz | 100 Hz | Perfect fifth |
| 400 Hz | 600 Hz | 200 Hz | Perfect fifth |
| 800 Hz | 1,200 Hz | 400 Hz | Perfect fifth |

Different numerical increases produce the same musical interval.

Therefore, to divide an octave equally, we need a number that, when multiplied by itself twelve times, produces 2.

That number is:

\[
\sqrt[12]{2}=1.059463...
\]

Each successive equal-tempered semitone increases frequency by approximately 5.9463%.

Starting from concert A:

| Note | Frequency |
|---|---:|
| A4 | 440.00 Hz |
| A♯4 | 466.16 Hz |
| B4 | 493.88 Hz |
| C5 | 523.25 Hz |
| C♯5 | 554.37 Hz |
| D5 | 587.33 Hz |
| D♯5 | 622.25 Hz |
| E5 | 659.26 Hz |
| F5 | 698.46 Hz |
| F♯5 | 739.99 Hz |
| G5 | 783.99 Hz |
| G♯5 | 830.61 Hz |
| A5 | 880.00 Hz |

Look closely.

The distance between adjacent piano keys is physically constant, but the difference in frequency keeps increasing.

The keyboard is, in effect, a **logarithmic ruler for frequency**.

You have been using logarithms with your fingers for years, whether or not you have thought of them that way.

**Source:** Michigan Technological University, Department of Physics — [Physics of Music: Frequencies of Musical Notes](https://pages.mtu.edu/~suits/notefreqs.html).

---

## 7. A connection to your kitchen

Imagine that you are preparing soup for 300 patients.

You have three quantities of salt:

- 50 grams
- 100 grams
- 150 grams

The numerical increase is 50 grams each time.

But the first increase doubles the amount of salt. The second increases it by only half.

Now consider:

- 50 grams
- 100 grams
- 200 grams
- 400 grams

The numerical increases are different, but the proportional relationship is identical.

Every step doubles the quantity.

Mathematically, the second sequence behaves like a series of musical octaves.

| Kitchen quantity | Musical frequency |
|---:|---:|
| 50 g | 110 Hz |
| 100 g | 220 Hz |
| 200 g | 440 Hz |
| 400 g | 880 Hz |

This isn't to suggest that perceived saltiness behaves exactly like musical pitch. It doesn't. Taste involves other complex physiological mechanisms.

The connection is the underlying mathematical structure.

There are two fundamentally different ways of thinking about change:

- **Additive thinking:** How much more?
- **Multiplicative thinking:** How many times as much?

Many people instinctively use additive thinking even when the phenomenon they are examining is multiplicative.

A logarithm provides a way of translating multiplicative relationships into additive ones.

In music:

- Multiplying frequency by 2 becomes adding 12 semitones.
- Multiplying frequency by 4 becomes adding 24 semitones.
- Multiplying frequency by 8 becomes adding 36 semitones.

Something that looks increasingly complicated on one scale becomes beautifully simple on another.

This is also why logarithmic scales appear in chemistry, acoustics and seismology.

We'll return to this mathematical tool in a different context when you're ready.

---

## 8. Can you actually hear mathematical imperfection?

Yes. And you can conduct an experiment.

Imagine playing two frequencies simultaneously:

- 440 Hz
- 441 Hz

They are extremely close together.

Instead of hearing two clearly distinguishable pitches, you may hear a fluctuation in loudness — a regular swelling and fading of the sound.

This phenomenon is called **beating**.

The beat frequency is the absolute difference between the two frequencies.

\[
f_{\text{beat}}=|f_1-f_2|
\]

Therefore:

| Frequencies | Beats per second |
|---|---:|
| 440 and 441 Hz | 1 |
| 440 and 442 Hz | 2 |
| 440 and 445 Hz | 5 |

The waves periodically reinforce each other and interfere destructively with each other.

Piano tuners use this phenomenon to help them tune intervals.

But here is the particularly interesting part.

### You can hear beating between notes that are hundreds of hertz apart.

Remember the harmonics we discussed earlier?

Take A4 at 440 Hz.

Its third harmonic is:

\[
440\times3=1320\text{ Hz}
\]

A pure fifth above A4 would be E5 at:

\[
440\times1.5=660\text{ Hz}
\]

Its second harmonic would be:

\[
660\times2=1320\text{ Hz}
\]

The harmonics coincide exactly.

But an equal-tempered E5 is approximately 659.255 Hz.

Its second harmonic is:

\[
659.255\times2=1318.51\text{ Hz}
\]

Now compare the two harmonics:

\[
1320-1318.51=1.49
\]

Therefore, with ideal harmonic tones, the equal-tempered fifth A4–E5 produces beating between these partials at approximately **1.49 times per second**.

A professional tuner can use the presence of a carefully controlled imperfection as evidence that an interval is correctly tuned.

Isn't that a wonderful reversal of intuition?

**In equal temperament, the absence of beating in this fifth would indicate that something was wrong.**

Real acoustic pianos introduce an additional complication called *inharmonicity*, caused principally by string stiffness. Their partials deviate from exact whole-number multiples, which is one reason professional piano tuning involves stretched octaves. We'll leave that for another day.

**Source:** OpenStax, University Physics Volume 1 — [17.6: Beats](https://openstax.org/books/university-physics-volume-1/pages/17-6-beats).

---

## 9. An experiment for you

You can try this using the [Online Tone Generator](https://onlinetonegenerator.com/) in two browser tabs.

Keep the volume low and comfortable.

### Experiment A — Hearing interference

1. Set one tab to 440 Hz.
2. Set the other to 442 Hz.
3. Play both simultaneously.
4. Listen for the regular pulses in loudness.
5. Change the second frequency to 444 Hz.

Notice how the pulses become faster.

### Experiment B — Hearing temperament

Using a tone generator that offers a sawtooth waveform, which contains higher harmonics:

1. Play 440 Hz in one tab.
2. Play 660 Hz in another.
3. Listen to the stability of the interval.
4. Change 660 Hz to 659.26 Hz.
5. Listen particularly for a slow movement inside the sound.

Use headphones at a low volume if your speakers make the difference difficult to hear.

A sine wave alone will not demonstrate the relevant harmonic interaction in the second experiment, because an ideal sine wave does not contain higher harmonics.

You are no longer simply listening as a musician.

You are listening as an experimental physicist.

---

## 10. The principle worth taking away

Today's article is ultimately about something larger than piano tuning.

It is about **the difference between local perfection and global consistency.**

A pure fifth is locally perfect.

But if we construct an entire twelve-note system out of pure fifths, the system cannot close correctly.

Equal temperament gives up a small amount of local perfection in exchange for a globally consistent structure.

This is a problem engineers encounter when designing machinery, cartographers encounter when projecting the surface of the Earth onto a flat map, and mathematicians encounter when trying to satisfy incompatible constraints.

Sometimes the correct intellectual response to a difficult problem is not to search harder for a perfect solution.

It is to establish:

1. Which requirements are incompatible?
2. Which requirements are indispensable?
3. Which imperfections can be tolerated?
4. How should those imperfections be distributed?

You have probably encountered versions of this problem when coordinating hundreds of hospital meals with different dietary requirements, limited equipment, staffing constraints and fixed serving times.

Yet music gives us something particularly valuable: a case in which we can actually **prove** that simultaneous perfection is impossible and calculate precisely how much compromise is necessary.

---

## Sources and further reading

| Source | What you can verify |
|---|---|
| [University of New South Wales — Music, scales and temperament](https://www.phys.unsw.edu.au/jw/notes.html) | Frequency relationships, tuning systems and musical acoustics |
| [Britannica — Temperament](https://www.britannica.com/art/temperament-music) | Historical tuning systems and their compromises |
| [Michigan Technological University — Frequencies of Musical Notes](https://pages.mtu.edu/~suits/notefreqs.html) | Equal-tempered note frequencies |
| [Michigan Technological University — Mathematics of Musical Scales](https://pages.mtu.edu/~suits/NoteFreqCalcs.html) | Mathematical calculation of frequencies |
| [OpenStax — University Physics: Beats](https://openstax.org/books/university-physics-volume-1/pages/17-6-beats) | Interference and beat frequencies |
| [Vygotsky — Mind in Society, Harvard University Press](https://www.hup.harvard.edu/books/9780674576292) | The educational theory guiding our series |

---

## Your learning record — Day 1

| Concept | Status |
|---|---|
| Musical intervals and harmony | Established prior knowledge |
| Harmonic series | Introduced as a bridge to physics |
| Frequency ratios | Introduced |
| Pythagorean comma | Introduced |
| Mathematical impossibility proofs | Introduced |
| Logarithmic representation | Introduced |
| Acoustic interference and beating | Introduced |
| Optimisation under incompatible constraints | Introduced |
| Independent understanding | Awaiting your answers |

I'm deliberately distinguishing **introduced** from **mastered**. Reading something and understanding it independently are not the same achievement.

Your answers will help me locate the next edge of your knowledge.

# Today's three questions

You may use a calculator. I'm testing your reasoning, not your mental arithmetic. Try to include a sentence explaining your calculation or conclusion.

### Question 1 — Applying the physics

A lower note has a frequency of 300 Hz. The upper note of a slightly mistuned perfect fifth has a frequency of 449 Hz.

Using the third harmonic of the lower note and the second harmonic of the upper note:

**How many beats per second will you hear between those harmonics, and must you raise or lower the upper note to eliminate the beating?**

### Question 2 — Transferring the mathematics

Imagine an unfamiliar musical culture that divides the octave into **six equal intervals** instead of twelve.

Its starting note is 200 Hz, and its octave is 400 Hz.

**What is the frequency of the note exactly three steps above the starting note?** Give your answer to the nearest whole hertz.

### Question 3 — Understanding the underlying impossibility

An instrument maker claims to have solved the Pythagorean comma problem by constructing a keyboard with 53 notes per octave. He claims that 53 acoustically pure fifths will coincide *exactly* with 31 acoustically pure octaves.

**Is his claim mathematically possible? Explain why or why not using the properties of odd and even numbers, without calculating the enormous powers involved.**
