The three subjects I would give almost anyone making this request are:

1. **Bayesian reasoning** — how to update your beliefs when presented with new evidence.
2. **Second-order thinking** — how to anticipate the consequences of consequences.
3. **The Feynman technique** — how explaining something exposes gaps in your understanding.

I'm excluding all three, including their close relatives.

## How we'll approach this

You have an interesting combination of existing knowledge: practical systems administration, historical scholarship, musicianship and the everyday engineering problems that come with maintaining a stove-heated wooden home.

That gives us several unusually good entry points into more advanced subjects. I don't need to teach you what an authentication system is before introducing distributed trust, or what a primary source is before exploring the mathematics of historical reconstruction.

I'll use Vygotsky's **zone of proximal development** as a design principle: the territory between what you can already accomplish independently and what you can accomplish with appropriate assistance. The assistance should gradually become unnecessary.

Each article will contain:

- **A foothold:** something you already understand.
- **A stretch:** a concept I suspect you haven't yet mastered.
- **A worked case:** where the concept becomes tangible.
- **A transfer:** applying the principle somewhere unexpected.
- **Three diagnostic questions:** with definite, checkable answers, testing understanding rather than recollection.
- **Sources:** real material for further investigation.

I'll use your answers to calibrate subsequent articles. I'll also maintain a learning record within our available conversation history so that we progress rather than recycle subjects.

One practical limitation: I can't initiate daily messages automatically from this chat. Come back each day and say **“Today's article”**, and we'll continue the sequence. Keeping this conversation going will help preserve our learning record.

---

# The Moving Edge — No. 1
### Friday, 25 December 2026

# Why a perfectly tuned bass can play an out-of-tune chord

*Acoustics · Mathematics · Music theory · Engineering*

**Estimated reading time:** 10 minutes  
**Starting point:** Your experience playing bass  
**Target:** Understanding why tuning is a mathematically unavoidable engineering compromise, and learning to hear that compromise directly.

---

Imagine you're at Wednesday rehearsal.

You've tuned your bass carefully. Your guitarist has done the same. The keyboard is digital, so its tuning is practically beyond dispute.

Everyone plays an A major chord.

Something about it sounds slightly restless. There's a faint movement inside the sound. Not enough to make anyone stop playing, but enough that you might instinctively adjust the pressure of your fretting hand.

You check your tuner.

Everything is correct.

Here is the interesting possibility:

**The chord sounds slightly out of tune precisely because everyone has tuned their instruments correctly.**

To understand why, we need to look underneath the musical notes.

## 1. A note is not a frequency

You probably know that the open A string on a standard four-string bass produces a fundamental frequency of 55 Hz.

But when you pluck that string, it doesn't simply vibrate back and forth 55 times per second.

It vibrates in several different modes simultaneously.

In an ideal string, those modes contribute the following frequencies:

| Harmonic | Frequency | Approximate musical note |
|---|---:|---|
| 1st | 55 Hz | A1 |
| 2nd | 110 Hz | A2 |
| 3rd | 165 Hz | E3 |
| 4th | 220 Hz | A3 |
| 5th | 275 Hz | C♯4 |
| 6th | 330 Hz | E4 |
| 7th | 385 Hz | A rather flat G4 |
| 8th | 440 Hz | A4 |

These frequencies are called **harmonics**.

When you play a natural harmonic over the twelfth fret, you're exploiting this physical behaviour by suppressing vibration modes that cannot accommodate a stationary point there.

Different instruments produce different relative strengths of these harmonics. That's an important reason why a bass, a piano and a trombone playing the same note sound different.

But look again at the table.

A, C♯ and E are all present.

**The harmonic series of a single A string already contains the ingredients of an A major chord.**

And importantly, it contains them in very particular mathematical relationships.

### Pause and think

If the string naturally produces a C♯ at exactly 275 Hz, what frequency should a lower C♯ have if we want its harmonics to coincide perfectly with those of the A string?

Try to work it out before continuing.

---

## 2. Nature's preferred major third

An octave is a doubling of frequency.

Consequently, we can move our 275 Hz C♯ down two octaves by dividing twice by two.

\[
\frac{275}{2 \times 2}=68.75\text{ Hz}
\]

Compare that with our original A:

\[
\frac{68.75}{55}=\frac54
\]

This is the frequency ratio of a **pure major third**.

Similarly, the third harmonic of A is 165 Hz. Bring it down an octave:

\[
\frac{165}{2}=82.5\text{ Hz}
\]

And compare:

\[
\frac{82.5}{55}=\frac32
\]

That's a pure perfect fifth.

We now have a beautifully simple A major chord.

| Note | Frequency | Ratio to root |
|---|---:|---:|
| A | 55 Hz | 1:1 |
| C♯ | 68.75 Hz | 5:4 |
| E | 82.50 Hz | 3:2 |

Multiply all the ratios by four and you get:

\[
4:5:6
\]

Three small integers describe the entire chord.

This approach to tuning, using simple whole-number frequency ratios, is called **just intonation**.

Part of what makes such intervals perceptually smooth is that many of their harmonics coincide exactly. Other factors also contribute to our perception of consonance, including timbre, familiarity and auditory processing.

There is, however, a problem.

Your bass isn't designed to produce those exact ratios.

---

## 3. The compromise hiding in your fretboard

A conventional modern bass is designed around **twelve-tone equal temperament**, usually abbreviated 12-TET.

There are twelve semitones in an octave. Each semitone must increase the frequency by the same proportion, and after twelve such increases we must arrive at exactly twice the original frequency.

If we call that proportion \(r\):

\[
r^{12}=2
\]

Therefore:

\[
r=\sqrt[12]{2}\approx1.059463
\]

Every time you move up one fret, the intended frequency increases by approximately 5.9463%.

A major third is four semitones.

Therefore, the equal-tempered C♯ above your open A is:

\[
55\times2^{4/12}=69.2957\text{ Hz}
\]

Compare the two tuning systems.

| Interval | Just intonation | Equal temperament |
|---|---:|---:|
| Root | 55.000 Hz | 55.000 Hz |
| Major third | 68.750 Hz | 69.296 Hz |
| Perfect fifth | 82.500 Hz | 82.407 Hz |
| Octave | 110.000 Hz | 110.000 Hz |

The major third is approximately 0.546 Hz sharper than its pure equivalent.

That doesn't sound like much.

But your ear has a surprisingly effective way of detecting this discrepancy.

It isn't necessarily listening to the fundamental frequencies.

It's listening to their harmonics interacting.

---

## 4. How to hear mathematics happening

When two nearby frequencies sound simultaneously, their waves alternately reinforce and oppose one another.

This produces a fluctuation in loudness known as **beating**.

The rate of beating is the absolute difference between the two frequencies:

\[
f_{\text{beat}}=|f_1-f_2|
\]

Two tones at 440 Hz and 443 Hz produce three beats per second.

This is what you're listening for when tuning one string against another by ear.

Now return to our A and C♯.

The fifth harmonic of the open A is:

\[
55\times5=275\text{ Hz}
\]

The fourth harmonic of our equal-tempered C♯ is:

\[
69.2957\times4=277.1828\text{ Hz}
\]

These two harmonics would coincide in just intonation.

Instead, they differ by:

\[
277.1828-275=2.1828\text{ Hz}
\]

**An ideally equal-tempered major third above your open A contains a pair of harmonics beating approximately 2.18 times per second.**

That's the consequence of a tuning decision made centuries before your bass was manufactured.

It is measurable with a microphone.

It is predictable with elementary mathematics.

And under suitable conditions, you can hear it.

### A small experiment for your next rehearsal

If you have access to your bass and an amplifier, try this:

1. Tune your open A string accurately.
2. Play the C♯ at the ninth fret of your E string.
3. Allow both notes to ring together.
4. Listen for a slow pulsation inside the combined sound.
5. Try the same experiment an octave higher, with the A at the second fret of the G string and the C♯ at the eleventh fret of the D string.

In the second case, all the relevant frequencies are doubled, so the expected beating rate is approximately **4.37 times per second**.

Use a clean, harmonically rich tone without chorus or other modulation effects.

Real strings have stiffness, imperfect intonation and other complications, so don't expect laboratory precision. The individual harmonics may also be too weak to make the effect obvious. A pair of sine-wave generators at 275 Hz and 277.18 Hz will demonstrate the underlying phenomenon much more clearly.

Here's a [browser-based tone generator](https://www.szynalski.com/tone-generator/) you can open in two tabs to try it.

---

## 5. Why didn't instrument makers simply fix this?

This is where the subject becomes considerably more interesting.

Suppose you built a bass with a fretboard optimised for pure intervals in A major.

It would be possible to make that particular key sound wonderfully settled.

But now your guitarist wants to play in B♭.

Or the singer wants to transpose the song.

Or the song changes key halfway through.

You discover that the frequency relationships which were correct in one musical context are no longer necessarily correct in another.

This isn't primarily a manufacturing problem.

**It is a mathematical impossibility.**

Consider what happens if we build a tuning system entirely out of pure perfect fifths.

Each fifth multiplies a frequency by \(3/2\).

Follow the circle of fifths:

> C → G → D → A → E → B → F♯ → C♯ → G♯ → D♯ → A♯ → E♯ → B♯

On a piano, B♯ is represented by the same key as C.

After twelve fifths, we should therefore have returned to our starting pitch class, seven octaves higher.

Let's check.

Twelve pure fifths:

\[
\left(\frac32\right)^{12}
=129.7463379
\]

Seven pure octaves:

\[
2^7=128
\]

They are not equal.

The ratio between them is:

\[
\frac{531441}{524288}
\approx1.013643
\]

This discrepancy is called the **Pythagorean comma**.

It amounts to approximately 23.46 cents, where a semitone contains 100 cents.

Almost a quarter of a semitone.

### Why this can never be solved exactly

We can express the required equality more generally.

Suppose some number of pure fifths could eventually equal some number of pure octaves:

\[
\left(\frac32\right)^n=2^m
\]

Rearranging:

\[
3^n=2^{m+n}
\]

But the left side is a power of three and the right side is a power of two.

For positive integers, they can never be equal. One is always odd; the other is always even.

We have just proved, without needing any advanced mathematics, that **no positive number of pure fifths will ever produce an exact whole number of octaves**.

Not twelve fifths.

Not twelve million.

Not a billion years' worth of fifths.

The problem isn't that instrument makers haven't found the right solution yet.

There is no exact solution under those constraints.

---

## 6. Equal temperament is an error-distribution algorithm

There are several possible responses to this impossibility.

You could:

- Preserve selected pure intervals and make other intervals substantially worse.
- Give different keys different tuning characteristics.
- Provide additional notes between the conventional twelve.
- Adjust pitches dynamically according to the chord being played.
- Distribute the discrepancy systematically across the entire instrument.

Equal temperament takes the last approach.

Rather than allowing twelve pure fifths to overshoot seven octaves, it makes each fifth slightly narrower.

| Interval | Pure interval | Equal-tempered interval | Error |
|---|---:|---:|---:|
| Octave | 1200 cents | 1200 cents | 0 |
| Perfect fifth | 701.955 cents | 700 cents | −1.955 cents |
| Perfect fourth | 498.045 cents | 500 cents | +1.955 cents |
| Major third | 386.314 cents | 400 cents | +13.686 cents |
| Minor third | 315.641 cents | 300 cents | −15.641 cents |

Notice that the fifth is extremely close to pure. The major third is considerably further away.

This is one reason a heavily distorted electric guitar playing root-and-fifth power chords can sound much cleaner than one playing complete major or minor chords. Distortion introduces additional spectral components and intermodulation products, making interval relationships particularly consequential.

Equal temperament doesn't eliminate the incompatibility.

It makes the consequences predictable and independent of key.

And that is something you already understand from another field.

---

## 7. Your fretboard is solving a familiar IT problem

Imagine you're designing a distributed system for a hospital.

You have several requirements:

- Every workstation should always see the latest patient information.
- Every workstation should remain usable during a network partition.
- The system must continue operating despite communication failures.

During a genuine network partition, you cannot guarantee both immediate consistency and availability in the formal senses used by the CAP theorem.

This isn't something you can overcome merely by employing better programmers.

The requirements themselves conflict.

Your responsibility as an engineer is to determine which guarantees can be relaxed, under which circumstances, and at what cost.

Now compare the two systems.

| Musical tuning | Distributed computing |
|---|---|
| Pure interval relationships | Strict correctness guarantees |
| Ability to transpose freely | Uniform behaviour across contexts |
| Fixed set of twelve pitches | Architectural constraints |
| Tempering intervals | Relaxing selected guarantees |
| Audible beating | Observable consequences of compromise |
| Alternative temperaments | Alternative system architectures |

The mathematics of the two problems is different. The engineering lesson is shared.

**When a set of desirable properties is mutually incompatible, further optimisation cannot deliver all of them. Design becomes the deliberate allocation of imperfection.**

That is the principle I want you to take away today.

A novice engineer encountering an imperfection asks:

> How can I eliminate this error?

A more experienced engineer first asks:

> Is this error contingent on the implementation, or is it a necessary consequence of the constraints?

Those questions lead to very different investigations.

In one case, you need a better implementation.

In the other, you need to renegotiate the requirements.

---

## 8. A historical complication worth knowing

Given your interest in history, there's another dimension to this.

You may have encountered the claim that Johann Sebastian Bach's *The Well-Tempered Clavier*, whose first book appeared in 1722, established modern equal temperament.

That's an oversimplification.

**Well temperament and equal temperament are not synonymous.**

Various historical well temperaments allowed musicians to play in all major and minor keys while retaining unequal interval sizes. Each key could consequently have its own acoustical character.

Equal temperament removes those systematic differences between keys.

The precise temperament Bach intended remains disputed.

This matters when reading historical descriptions of particular keys as possessing distinct emotional qualities.

An eighteenth-century writer describing one key as sweet and another as harsh might not have been referring exclusively to cultural associations or subjective impressions.

Depending on the instrument's temperament, the intervals involved could have been physically different.

A historian investigating such a claim should therefore establish the technological conditions under which the observation was made.

That introduces a useful question for historical research generally:

*Could a statement that appears to describe a cultural belief actually be reporting a physical property of a technology no longer in ordinary use?*

You might find that question productive well beyond music history.

---

## 9. The edge beyond today's lesson

We've established that an equal-tempered instrument sacrifices interval purity to achieve unrestricted transposition.

But a fretless bass player isn't bound by fixed fret positions.

Neither is a violinist. Neither is an unaccompanied choir.

Such musicians can, consciously or unconsciously, adapt their pitches to the harmonic context.

This creates a fascinating new problem.

If a choir continuously adjusts its notes to produce pure chords, can it sing through a sequence of chords, return to the original chord, and discover that the entire choir has gradually shifted in pitch?

**Yes.**

This phenomenon is associated with *comma drift*, and understanding it requires distinguishing the Pythagorean comma we encountered today from another discrepancy called the *syntonic comma*.

We'll leave that door open rather than walk through it immediately.

---

## Sources and further reading

### Acoustics and harmonic relationships

1. **Joe Wolfe, University of New South Wales — [Strings, standing waves and harmonics](https://www.phys.unsw.edu.au/jw/strings.html)**  
   The physical behaviour of strings, vibration modes and harmonic frequencies.

2. **University of New South Wales — [Note frequencies, wavelengths and the speed of sound](https://www.phys.unsw.edu.au/jw/notes.html)**  
   Frequency calculations, musical intervals and equal temperament.

3. **OpenStax, University Physics Volume 1 — [17.6: Beats](https://openstax.org/books/university-physics-volume-1/pages/17-6-beats)**  
   The mathematical derivation of the beat-frequency relationship.

### Tuning systems and history

4. **Encyclopaedia Britannica — [Just intonation](https://www.britannica.com/art/just-intonation)**  
   The use of simple numerical ratios in tuning.

5. **Encyclopaedia Britannica — [Equal temperament](https://www.britannica.com/art/equal-temperament)**  
   The development and mathematical basis of equal temperament.

6. **J. Murray Barbour — [Tuning and Temperament: A Historical Survey](https://archive.org/search?query=J.+Murray+Barbour+Tuning+and+Temperament)** (1951).  
   A substantial historical treatment of competing tuning systems. Particularly relevant if you want to explore the historical evidence behind the modern compromise.

7. **William A. Sethares — [Tuning, Timbre, Spectrum, Scale](https://sethares.engr.wisc.edu/ttss.html)**  
   A deeper investigation of how instrumental spectra relate to consonance, dissonance and the construction of scales.

### The engineering connection

8. **Seth Gilbert and Nancy Lynch — [Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services](https://doi.org/10.1145/564585.564601)** (2002).  
   The formal treatment of the distributed-systems impossibility result used in today's analogy.

### Our learning method

9. **Lev Vygotsky — [Mind in Society: The Development of Higher Psychological Processes](https://www.hup.harvard.edu/books/9780674576292)** (1978), particularly Chapter 6, *Interaction Between Learning and Development*.

---

## Learning record — Day 1

| Area | Status |
|---|---|
| Practical musicianship | Existing foundation |
| Harmonic series and coincident partials | Introduced |
| Just intonation | Introduced |
| Beat-frequency calculation | Awaiting assessment |
| Equal temperament | Awaiting assessment |
| Pythagorean comma | Awaiting assessment |
| Mathematical impossibility in engineering design | Awaiting assessment |
| Adaptive tuning and comma drift | Reserved for future development |

I'll distinguish between **introduced**, **understood**, and **independently transferable**. Reading about something doesn't automatically move it into the last two categories.

For tomorrow's article, I'll use your performance to judge whether to increase the mathematical difficulty, reduce the scaffolding, or approach an equally challenging subject through another field.

---

# Three questions to test your understanding

Use a calculator if you like. The arithmetic isn't what I'm testing.

### 1. Predicting an audible phenomenon

A lower note has a fundamental frequency of **120 Hz**. A second note, intended to form a major third above it, has a frequency of **151 Hz**.

Consider the fifth harmonic of the lower note and the fourth harmonic of the upper note.

**How many beats per second will those two harmonics produce, and to what fundamental frequency should you retune the upper note to eliminate that beating?**

### 2. Recognising the mathematical constraint

An instrument maker proposes dividing the octave into 120 equal steps instead of twelve.

He claims that with sufficiently many equally spaced steps, he can eventually make both octaves and all perfect fifths mathematically pure.

**Is his claim correct or incorrect? What specific mathematical relationship from today's article establishes the answer?**

### 3. Transferring the principle

A hypothetical tuning system contains twelve fifths forming a closed circle of exactly seven octaves.

Eleven of its fifths are perfectly pure, each measuring 701.955 cents.

The remaining fifth must absorb the entire discrepancy.

**How many cents wide must that remaining fifth be, and is it wider or narrower than a conventional equal-tempered fifth?**
