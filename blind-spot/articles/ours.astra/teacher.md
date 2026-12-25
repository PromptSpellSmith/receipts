# The Moving Edge — Day 1
**Friday, 25 December 2026**

I would love to make this a continuing intellectual journey with you. Not a collection of interesting facts, but a kind of personal university in which the syllabus develops as you develop.

We will use Vygotsky's **Zone of Proximal Development (ZPD)** as our guiding principle: the distance between what you can understand independently and what you can understand with appropriate assistance.

I will gradually withdraw that assistance as you become more capable.

### First, three subjects I would give almost anyone

Before choosing today's subject, these are the three I would ordinarily consider:

1. **Cognitive biases:** Why intelligent people sometimes make irrational decisions.
2. **The science of learning:** How retrieval practice and spaced repetition improve memory.
3. **Probability and uncertainty:** Why our intuition often misjudges risk.

I am putting all three aside, including their close relatives.

### How I will design your curriculum

From what I know about you, you already have several intellectual resources that we can build upon:

- Your teaching experience gives you practical knowledge of how people think and understand.
- Your multilingualism gives you access to different ways of organising meaning.
- Your experience singing alto gives you an intuitive understanding of relationships between sounds.
- Your familiarity with literature gives you experience interpreting things beyond their literal meaning.
- Your degree studies give you experience working with abstract ideas.

I will use these as **entry points, not boundaries**. We will venture into physics, philosophy, economics, linguistics, mathematics, biology, law, anthropology, engineering and other fields.

I will not assume that something is beyond you simply because you have not formally studied it.

Each article will include:

- A new intellectual territory.
- A bridge from something you already know.
- A case or puzzle.
- Guided reasoning.
- Connections between disciplines.
- Verifiable sources.
- Three diagnostic questions.

Your answers will help determine the difficulty of subsequent articles. I will also keep a running record of topics covered in our conversation to avoid unnecessary repetition.

One practical limitation: I cannot independently send you a message every morning from this chat. But whenever you write **“Today's article”**, we can continue from where we stopped.

---

# ARTICLE 001

# The Third Sound That Nobody Sang

### How two voices can produce a rhythm, and how that rhythm reveals a hidden mathematical relationship

**Fields:** Acoustics, mathematics, music and engineering  
**Reading time:** 10–12 minutes  
**Difficulty:** Introductory university level, with guidance  
**Central concept:** Superposition and beat frequency

---

## 1. Something unusual in the choir

Imagine that you and another alto singer are rehearsing before a church service.

The choir director asks both of you to sustain the same note.

You sing:

**Aaaaaaaaaaaaaaaaaa**

Your neighbour sings:

**Aaaaaaaaaaaaaaaaaa**

Neither of you deliberately changes the volume of your voice.

Yet, when the two voices sound together, you hear something like:

**AAAAaaaAAAAaaaAAAAaaaAAAA**

The combined sound seems to grow louder and softer repeatedly.

Neither singer is deliberately producing this rhythm.

So where is it coming from?

Before continuing, consider three possible explanations:

- One singer is unconsciously changing her breathing.
- The room is creating an echo.
- The interaction between the two sounds is creating something that neither singer produces individually.

The third explanation introduces us to a beautiful principle of physics.

**Two steady sounds can combine to produce an unsteady sound.**

And, remarkably, we can calculate exactly how often that sound will rise and fall.

---

## 2. What is actually travelling from your mouth to another person's ear?

When you sing, your vocal folds vibrate.

These vibrations create repeated changes in air pressure, which travel through the surrounding air as sound waves.

A simplified representation looks like this:

```text
     /\        /\        /\        /\
    /  \      /  \      /  \      /  \
---/----\----/----\----/----\----/----\---
         \  /      \  /      \  /
          \/        \/        \/
```

The diagram represents changes in air pressure over time, not air physically travelling up and down.

There are two properties of sound that we need today.

| Property | Physical meaning | What we perceive |
|---|---|---|
| Frequency | Number of vibrations per second | Pitch |
| Amplitude | Size of the pressure variations | Related to loudness |

Frequency is measured in **hertz (Hz)**.

If a sound has a frequency of 220 Hz, it completes 220 cycles every second.

A sound of 440 Hz completes 440 cycles every second.

Interestingly, musicians recognise these two frequencies as the same named musical note, A, separated by one octave.

| Musical note | Frequency |
|---|---:|
| A2 | 110 Hz |
| A3 | 220 Hz |
| A4 | 440 Hz |
| A5 | 880 Hz |

Notice the mathematical relationship.

Every time we move up one octave, the frequency doubles.

Something musicians recognise with their ears has a precise mathematical structure.

But we are going somewhere more surprising.

---

## 3. When waves meet, they do not behave like people

Imagine two pupils running towards each other in a narrow corridor.

If they collide, they may stop, fall or change direction.

Waves behave differently.

Under ordinary conditions, sound waves can pass through one another. While they overlap, their pressure variations add together.

Physicists call this the **principle of superposition**.

Let us temporarily replace sound waves with numbers.

Suppose two sound waves produce the following pressure changes at your ear at a particular instant.

| Wave A | Wave B | Combined result |
|---:|---:|---:|
| +4 | +4 | +8 |
| +3 | +2 | +5 |
| +4 | −4 | 0 |
| −3 | −3 | −6 |
| +5 | −2 | +3 |

The numbers are in arbitrary units.

Notice particularly the third row.

Two waves are present.

Both are producing pressure changes.

Yet their combined pressure change at that instant is zero.

This gives us two important concepts.

### Constructive interference

When the pressure changes reinforce each other, the combined variation becomes larger.

```text
Wave A:       /\       /\
             /  \     /  \

Wave B:       /\       /\
             /  \     /  \

Together:     /\       /\
             /  \     /  \
            /    \   /    \
```

### Destructive interference

When one pressure change opposes another, they partially or completely cancel.

```text
Wave A:       /\       /\
             /  \     /  \

Wave B:      \  /     \  /
              \/       \/

Together:  -----------------
```

These are simplified illustrations.

Here is the intellectually difficult part:

**Adding a second sound can sometimes make the resulting sound quieter.**

In ordinary arithmetic, we tend to associate adding something with getting more. But when quantities have opposite signs, addition can produce less.

That is one reason why mathematics is such a powerful language for physics.

---

## 4. Returning to the two alto singers

Suppose you are singing a note at exactly:

**220 Hz**

Your neighbour is trying to sing the same note but is producing:

**222 Hz**

The difference is very small.

You might not immediately distinguish the two pitches when they are sung separately.

However, when you sing together, something happens.

Your neighbour's vocal folds complete two more cycles than yours every second.

At first, the two waves may be aligned.

Then they gradually move out of alignment.

Then they become opposed.

Then they move back into alignment.

This process repeats.

Assuming the waves begin aligned, here is what happens:

| Time | Your cycles | Neighbour's cycles | Relationship |
|---|---:|---:|---|
| 0 seconds | 0 | 0 | Aligned |
| 0.25 seconds | 55 | 55.5 | Opposed |
| 0.50 seconds | 110 | 111 | Aligned |
| 0.75 seconds | 165 | 166.5 | Opposed |
| 1 second | 220 | 222 | Aligned |

A difference of half a cycle puts the waves in opposition. A difference of a whole cycle brings them back into alignment.

Consequently, the combined sound grows louder and softer **twice every second**.

This phenomenon is called **acoustic beating**.

The repeated changes in loudness are called **beats**.

And here is the formula:

\[
\boxed{f_{\text{beat}}=|f_1-f_2|}
\]

Where:

- \(f_1\) is the first sound's frequency.
- \(f_2\) is the second sound's frequency.
- The vertical lines mean we take the positive magnitude of the difference.

In our example:

\[
f_{\text{beat}}=|222-220|
\]

\[
\boxed{f_{\text{beat}}=2\text{ Hz}}
\]

You will hear two rises in loudness every second.

The rhythm is not being sung independently by either person. It arises from the interaction between the two sounds.

Strictly speaking, the 2 Hz beat is a fluctuation in loudness, not a third musical pitch of 2 Hz.

Real human voices contain several frequencies, harmonics and natural variations, so the effect is usually cleaner with tuning forks or electronic tones. Nevertheless, the underlying principle applies to voices too.

---

## 5. Pause and reason

Consider these four pairs of sounds.

| Pair | First frequency | Second frequency |
|---|---:|---:|
| A | 220 Hz | 221 Hz |
| B | 220 Hz | 225 Hz |
| C | 440 Hz | 441 Hz |
| D | 440 Hz | 440 Hz |

Before reading further, try to determine:

- Which pair produces the fastest beating?
- Which two pairs produce the same beat rate?
- Which pair produces no periodic beating?

Now check your reasoning.

| Pair | Beat frequency |
|---|---:|
| A | 1 beat per second |
| B | 5 beats per second |
| C | 1 beat per second |
| D | 0 beats per second |

Pairs A and C are particularly interesting.

Although their musical pitches are quite different, they produce the same number of beats per second.

Why?

Because beat frequency depends on the **difference between the frequencies**, not their absolute values.

This is a distinction worth remembering. Sometimes the most important information about two things is not contained in either thing individually, but in the relationship between them.

---

## 6. How an instrument tuner uses this knowledge

Imagine that you have been given a tuning fork producing exactly 440 Hz.

You are trying to tune a musical instrument to match it.

When you play the instrument alongside the tuning fork, you hear four beats every second.

What is the instrument's frequency?

You might immediately answer:

\[
440+4=444\text{ Hz}
\]

But there is another possibility.

\[
440-4=436\text{ Hz}
\]

Both answers are consistent with your observation.

The instrument may be too high or too low.

### Here is where scientific reasoning becomes interesting.

You slightly increase the instrument's frequency.

The beating slows from four beats per second to three beats per second.

Can you now determine which of the original possibilities was correct?

Think about it before reading on.

If the instrument had originally been at 444 Hz and you increased its frequency, it would move further away from 440 Hz.

The beating would become faster.

But the beating became slower.

Therefore, the instrument must originally have been at **436 Hz**, and you moved it closer to 440 Hz.

Notice what you have just done.

You have:

1. Observed a phenomenon.
2. Identified two possible explanations.
3. Made a controlled change.
4. Predicted how each explanation would respond.
5. Used the result to eliminate one explanation.

You have not merely calculated an answer. You have conducted a small scientific investigation.

---

## 7. From the church choir to engineering

The principle we have learned is not confined to music.

### A. Noise-cancelling headphones

Noise-cancelling headphones use microphones to detect surrounding sound.

Their electronic systems generate additional sound designed to oppose the unwanted sound near your ears.

Through destructive interference, the resulting noise can be reduced.

In other words, engineers fight sound with sound.

The technique works particularly well against relatively predictable, continuous, low-frequency noises, such as an aircraft engine.

Sudden and irregular sounds are more difficult to cancel effectively.

### B. Radio communication

Radio engineers use a related technique called **heterodyning**.

Signals of different frequencies are combined through an electronic mixing process to produce new frequency components, including one corresponding to the difference between the original frequencies.

For example:

\[
1,000,000-990,000=10,000\text{ Hz}
\]

This allows engineers to translate signals from one frequency range into another that is more convenient to process.

There is an important technical distinction: electronic mixing involves a nonlinear operation, unlike the simple addition of two acoustic waves. But both applications exploit the mathematical relationship between frequencies.

### C. Mechanical engineering

Engineers can also investigate machinery by examining vibrations.

Suppose two rotating components are operating at almost identical speeds. Their vibrations may combine to produce periodic increases and decreases in vibration amplitude.

Recognising the pattern can help engineers investigate the source of a machine's unusual behaviour.

The same physics that helps a choir member recognise imperfect tuning can therefore help an engineer understand a vibrating machine.

---

## 8. A connection with your classroom

Let us temporarily leave physics.

You have 58 pupils.

Suppose two pupils are individually capable, cooperative and hardworking.

When placed together, however, their performance deteriorates.

Alternatively, two pupils of quite ordinary individual ability might produce exceptional work when paired.

It would be a mistake to assume that the combined performance of two pupils must always equal the sum of their individual performances.

Their relationship matters.

This is not literally acoustic interference. Human beings do not behave according to the equation for sound waves.

But the analogy introduces a broader intellectual concept called **emergence**.

Emergence describes situations in which the interaction of components produces a pattern or property that is not apparent when examining the components separately.

Consider:

| Individual components | Collective phenomenon |
|---|---|
| Individual water molecules | Waves |
| Individual vehicles | Traffic jams |
| Individual neurons | Coordinated brain activity |
| Individual birds | Flocking patterns |
| Two nearby sound frequencies | Acoustic beats |
| Individual speakers | The development of language conventions |

The mechanisms differ in each case.

However, they invite a common intellectual habit.

Instead of asking only:

> What are the characteristics of the individual parts?

We should also ask:

> What patterns are created by the relationships between those parts?

That second question opens the door to systems science, an entire field of intellectual investigation.

---

## 9. A small experiment you can conduct

You do not need laboratory equipment.

If you can access two devices, or one device capable of playing two browser tabs simultaneously, try this experiment when convenient.

Use a free online tone generator:

[Online Tone Generator](https://www.szynalski.com/tone-generator/)

Keep the volume low and comfortable, and use speakers rather than headphones if possible.

### Experiment 1

Play these frequencies simultaneously:

- 440 Hz
- 442 Hz

Listen for the repeated swelling and fading of the sound.

You should hear approximately two beats every second.

### Experiment 2

Change the second frequency to 444 Hz.

The beating should become faster.

### Experiment 3

Change it to 441 Hz.

The beating should become slower.

### Experiment 4

Set both frequencies to 440 Hz.

The periodic beating should disappear.

You can also perform a version of this experiment with another choir member, although maintaining sufficiently steady pitches will be more challenging.

The purpose of the experiment is to turn a mathematical formula into something you can recognise with your own ears.

---

## 10. The deeper intellectual lesson

If you remember only the formula from today's article, you will have learned some physics.

If you remember the reasoning behind it, you will have acquired something more valuable.

You will have learned to recognise three different levels of understanding:

### Level 1: Description

> The sound repeatedly becomes louder and quieter.

### Level 2: Explanation

> The two sound waves move in and out of alignment, producing constructive and destructive interference.

### Level 3: Prediction

> If the difference between the frequencies is 3 Hz, the combined sound will produce three beats every second.

The ability to move from description to explanation and then to prediction is a major feature of scientific understanding.

It transforms knowledge from something you possess into something you can use.

And there is one more important lesson from today's article:

**Sometimes we can discover a property that we cannot directly measure by observing how it interacts with something we already understand.**

The instrument tuner does not need to count hundreds of vibrations per second.

By comparing an unknown frequency with a known frequency, the tuner can gain information about the unknown.

That is a remarkably powerful strategy, used across many branches of science.

---

# Sources and further reading

These are real, accessible sources through which you can independently check today's central claims.

### 1. OpenStax — University Physics, Volume 1

**[17.1 — Sound Waves](https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves)**

Covers the physical nature of sound, pressure variations, amplitude and frequency.

### 2. OpenStax — University Physics, Volume 1

**[17.5 — Sound Interference and Resonance](https://openstax.org/books/university-physics-volume-1/pages/17-5-sound-interference-and-resonance)**

Explains constructive and destructive interference and the behaviour of overlapping sound waves.

### 3. OpenStax — University Physics, Volume 1

**[17.6 — Beats](https://openstax.org/books/university-physics-volume-1/pages/17-6-beats)**

The most important reference for today's article. It covers beat frequency, the mathematical explanation and applications in tuning musical instruments.

### 4. The Physics Classroom

**[Interference and Beats](https://www.physicsclassroom.com/class/sound/Lesson-3/Interference-and-Beats)**

A more visual and accessible explanation of the phenomenon.

### 5. Georgia State University — HyperPhysics

**[Beats](http://hyperphysics.phy-astr.gsu.edu/hbase/Sound/beat.html)**

A concise scientific explanation of beats and their mathematical basis.

### 6. Vygotsky's theoretical foundation

Vygotsky, L. S. (1978). *Mind in Society: The Development of Higher Psychological Processes*. Harvard University Press. Chapter 6: Interaction Between Learning and Development.

[Harvard University Press — Mind in Society](https://www.hup.harvard.edu/books/9780674576292)

This is the theoretical foundation for how we will approach your continuing learning.

---

## Your intellectual progress record

| Area | Status |
|---|---|
| Article completed | 001 |
| Primary discipline | Physics — acoustics |
| New mathematical tool | Absolute difference |
| New scientific principle | Superposition |
| New phenomenon | Acoustic beating |
| Broader conceptual introduction | Emergence |
| Reasoning skill | Eliminating competing explanations through experimentation |
| Mastery | Awaiting assessment |

I will use your answers to distinguish between three things: whether you can remember a principle, apply it, and transfer it to an unfamiliar situation.

The third is the strongest evidence that the knowledge is becoming yours.

---

# Your three questions

Try to answer without looking back at the article. You do not need a calculator.

### Question 1 — Understanding

Two choir members sustain notes at 256 Hz and 260 Hz.

**How many complete beats will a listener hear in 15 seconds?**

### Question 2 — Application

Two sound waves have exactly the same frequency and amplitude. At a particular listening position, the waves are perfectly opposed: whenever one produces a pressure increase of a given size, the other produces an equal pressure decrease.

**What will the combined sound amplitude be at that position, assuming ideal conditions?**

### Question 3 — Transfer and scientific reasoning

A musical instrument is played alongside a reference tone of exactly 330 Hz.

Initially, you hear three beats per second.

You then lower the reference tone to 329 Hz, without changing the instrument. The beating increases to four beats per second.

**What is the instrument's exact frequency?**

Give the numerical answer and one sentence explaining how you eliminated the other possibility.
