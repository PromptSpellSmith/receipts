Three subjects I would ordinarily consider for someone making this request:

1. **Bayesian thinking:** how to revise your beliefs in the light of new evidence.
2. **Cognitive biases:** why intelligent people make systematically poor judgements.
3. **Systems thinking:** how feedback loops produce unexpected consequences.

I'm putting all three aside, along with their near neighbours.

## How we'll do this

I'm going to treat your existing knowledge as a collection of launching places rather than a list of subjects to write about. Your familiarity with literature, language, libraries, children, music and the practicalities of looking after people gives us several unusually interesting routes into other disciplines.

I won't assume that because you're knowledgeable about literature you need another article about literature. Nor will I assume that because you haven't studied a particular discipline formally, you need to start at the beginning of it.

I'll use Vygotsky's *zone of proximal development* as a design principle: the distance between what you can understand independently and what you can understand with appropriate assistance. As your understanding develops, I'll withdraw some of that assistance.

Each article will have:
- A genuine intellectual problem worth resolving.
- A foothold in something you already understand.
- A concept from a field you may not have explored.
- Opportunities to reason something out before being told.
- Connections that allow you to use the knowledge elsewhere.
- Checkable sources, including original research where appropriate.
- Three diagnostic questions whose answers will help me pitch the next article.

I'll keep a running record of what we've covered and what your answers demonstrate, using the conversation history available to me. I'll distinguish between something I've *introduced* and something you've *mastered*.

One practical limitation: I can't independently initiate a new conversation each morning here. But if you return to this conversation and write **“Today's article”**, we can pick up the sequence without your having to repeat these instructions.

Now, something I suspect is just beyond the edge of what you already know.

---

# The Moving Edge | No. 1
### Friday, 25 December 2026

# How a choir can sing every chord perfectly in tune and finish in the wrong key

*Acoustics · Mathematics · Music theory*

**Reading time:** 9 minutes  
**The intellectual move:** From understanding harmony by ear to understanding the mathematical impossibility concealed within it.

---

Imagine it's a Tuesday evening at choir.

The accompanist gives you your starting notes. You sing an unaccompanied piece. The basses are unusually dependable. The sopranos are restrained. The tenors have apparently been practising. You and your fellow altos are listening carefully to one another.

The chords are glorious. Occasionally there is that lovely sensation of a chord settling into place, almost as though the sound has acquired a physical solidity.

You finish.

The accompanist plays the final chord on the piano.

You're flat.

The conductor sighs and suggests better breath support.

Here's the question:

**Is it possible that nobody made a mistake?**

Not merely that everybody made such small mistakes that it would be unkind to single anyone out. Could the choir have sung a succession of mathematically perfect chords and, precisely *because* those chords were perfect, ended up flat?

The answer is yes.

And the explanation takes us into a problem that has occupied mathematicians, musicians and instrument makers for more than two thousand years.

## 1. What does it mean for two notes to fit together?

We'll begin with something your ears already know, but express it in a language they don't ordinarily use.

A musical note has a fundamental frequency: a number of vibrations per second.

Suppose someone sings a note at 240 vibrations per second, or 240 hertz. Another singer sings at 480 Hz.

The second singer is an octave higher.

What's interesting is not the difference of 240, but the **ratio of 2:1**.

Double almost any musical frequency within our useful hearing range and we recognise the resulting note as belonging to the same pitch class, an octave higher.

Other familiar intervals also have particularly simple frequency ratios.

| Musical interval | Pure frequency ratio | If the lower note is 240 Hz |
|---|---:|---:|
| Unison | 1:1 | 240 Hz |
| Major third | 5:4 | 300 Hz |
| Perfect fourth | 4:3 | 320 Hz |
| Perfect fifth | 3:2 | 360 Hz |
| Octave | 2:1 | 480 Hz |

These are intervals in a system called **just intonation**.

Why should simple ratios matter?

A sung note isn't generally a single frequency. It contains a fundamental and a series of higher frequencies called harmonics.

A note with a fundamental of 240 Hz has harmonics at:

> 240, 480, **720**, 960, 1200, **1440** …

A note at 360 Hz has harmonics at:

> 360, **720**, 1080, **1440** …

Notice the coincidences.

When you sing a perfectly tuned fifth, several of the higher-frequency components of the two voices coincide. When the interval is very slightly out, nearby harmonics can interfere with one another, producing audible fluctuations known as *beats*.

That helps explain the experience of adjusting your pitch very slightly until a chord seems to come into focus.

There is considerably more to the perception of consonance than harmonic coincidence — including the construction of the ear, musical experience and cultural learning — but this is one important physical component.

And it is where our trouble begins.

## 2. There are two perfectly reasonable ways of finding an E

Let's give ourselves a starting C of 240 Hz. This is a deliberately convenient number, not the frequency of middle C on a modern concert-pitch piano.

We want to find the E above it.

### Route A: Go directly there

A pure major third has a ratio of 5:4.

So we multiply:

240 × 5/4 = **300 Hz**

There's our E.

### Route B: Take the scenic route

If you know the circle of fifths, you'll recognise this journey:

**C → G → D → A → E**

We travel up four perfect fifths, each with a ratio of 3:2.

| Note | Calculation | Frequency |
|---|---|---:|
| C | Starting point | 240 Hz |
| G | 240 × 1.5 | 360 Hz |
| D | 360 × 1.5 | 540 Hz |
| A | 540 × 1.5 | 810 Hz |
| E | 810 × 1.5 | 1215 Hz |

We've travelled too high, of course. We need to bring that E down two octaves to compare it with our first E.

Divide by two, twice.

1215 ÷ 4 = **303.75 Hz**

Stop here for a moment.

We have used nothing but perfectly tuned intervals. We have made no rounding errors. We have followed two entirely legitimate musical routes from C to E.

And we have arrived at two different notes.

| | Frequency |
|---|---:|
| E reached by a pure major third | 300 Hz |
| E reached by four pure fifths | 303.75 Hz |

**Which E is correct?**

Before reading on, consider whether there is anything in the physical world that obliges the two answers to be the same.

There isn't.

It is our system of naming notes that has led us to expect it.

## 3. The tiny discrepancy with enormous consequences

Let's divide one E by the other.

303.75 ÷ 300 = 1.0125

Expressed as a fraction, that is:

**81/80**

This discrepancy has a name: the **syntonic comma**.

It is one of the most consequential little fractions in Western musical history.

Musicians and acousticians often measure small musical intervals in *cents*. There are 100 cents in an equal-tempered semitone and 1,200 in an octave.

The syntonic comma is approximately **21.51 cents**.

That's a little more than a fifth of a semitone. Certainly large enough to matter to a sensitive singer, although whether someone notices it depends on the musical circumstances.

Now we can state the problem precisely.

> You cannot construct a fixed system of pitches in which all the relevant perfect fifths and major thirds are simultaneously pure.

This isn't a limitation of nineteenth-century piano manufacturing.

It isn't a consequence of insufficient musical education.

It isn't something a sufficiently expensive electronic instrument could solve while retaining one fixed frequency per note.

It's an incompatibility in the arithmetic.

Four pure fifths, reduced by two octaves, give us a ratio of 81:64.

A pure major third gives us 5:4, which is 80:64.

And 81 will never equal 80.

## 4. How your choir can lose pitch without singing out of tune

Now for the particularly lovely part.

Imagine your choir singing this sequence of five chords:

> **C major → F major → D minor → G major → C major**

It's an entirely ordinary-looking harmonic journey.

We are going to impose two conditions on our imaginary singers.

1. Every chord must be tuned using pure intervals.
2. Whenever two successive chords share a note, the singer holding that note must keep it at exactly the same frequency.

Both seem eminently sensible, don't they?

A conductor might actively encourage both.

Watch what happens.

### Chord one: C major

We begin with our convenient C of 240 Hz.

| C | E | G |
|---:|---:|---:|
| 240 | 300 | 360 |

A beautifully tuned major chord.

### Chord two: F major

The C is common to both chords, so we retain it.

To make our calculations easier to follow, we'll allow notes to be moved by octaves without altering their musical identity.

Our F is a pure fourth above the original C, and our A is a pure major third above F.

| F | A | C |
|---:|---:|---:|
| 320 | 400 | 480 |

The C at 480 is the octave equivalent of our starting C at 240.

No trouble so far.

### Chord three: D minor

We retain the F and A.

A pure minor third has the ratio 6:5. Therefore, if F is 320 Hz, the D beneath it must be:

320 × 5/6 = **266.67 Hz**

| D | F | A |
|---:|---:|---:|
| 266.67 | 320 | 400 |

Everything fits.

### Chord four: G major

We retain the D.

To find the G a perfect fourth above it, multiply by 4/3.

266.67 × 4/3 = **355.56 Hz** (approximately)

Now, before going any further, look back at the first chord.

What was the frequency of our original G?

**360 Hz.**

Something has happened.

Nobody has deliberately lowered the pitch. Nobody has broken our rules. And yet G has quietly changed its address.

### Chord five: C major

We retain the new G.

Since G is a perfect fifth above C, we divide its frequency by 1.5.

355.56 ÷ 1.5 = **237.04 Hz** (approximately)

We're home again.

Except that we're not.

| | Beginning | End |
|---|---:|---:|
| C | 240 Hz | 237.04 Hz |
| E | 300 Hz | 296.30 Hz |
| G | 360 Hz | 355.56 Hz |

Every note of our final chord is lower by precisely the same proportion.

That proportion is **80/81**.

We have descended by exactly one syntonic comma.

The very discrepancy we discovered by taking two different routes to E has turned up again, this time as a change in the pitch of an entire choir.

This kind of progression is sometimes called a **comma pump**. Repeat it under the same conditions and the pitch continues to move.

After five repetitions, you'd be more than a semitone flat.

In real choirs, singers don't adhere mechanically to these rules. They make compromises, remember earlier pitches, respond to melodic direction and adjust to one another. Nevertheless, pitch drift associated with the tuning of successive chords is a genuine subject of experimental research.

It is not merely a mathematical parlour trick.

## 5. The piano is deliberately out of tune

Or, more accurately, the ordinary modern piano uses a different definition of being in tune.

The predominant Western system today is called **twelve-tone equal temperament**.

It divides the octave into twelve equal *ratios*, rather than twelve equal differences in frequency.

The ratio between adjacent semitones is the twelfth root of two, approximately 1.059463.

This arrangement gives us a wonderfully useful compromise.

| Interval | Pure tuning | Equal temperament |
|---|---:|---:|
| Perfect fifth | 701.96 cents | 700 cents |
| Major third | 386.31 cents | 400 cents |
| Minor third | 315.64 cents | 300 cents |
| Octave | 1,200 cents | 1,200 cents |

Look particularly closely at the major third.

A piano's equal-tempered major third is nearly fourteen cents sharper than a pure major third.

So if your choir is singing a sustained, unaccompanied major chord and an alto is supplying the third, she may improve the acoustic fit of that chord by singing the note a little *flatter* than the piano would play it.

The fifth requires a much smaller adjustment in the other direction.

Equal temperament sacrifices the purity of individual intervals in exchange for the ability to move freely between keys while retaining a consistent set of notes.

It solves one problem by accepting another.

And that brings us to the idea I particularly want you to take away from today's article.

## 6. The difference between local perfection and global consistency

We have been considering a problem in music. But there is a more general mathematical structure underneath it.

**A collection of relationships can be individually impeccable and collectively incompatible.**

Our choir tried to satisfy two perfectly reasonable requirements:

- Make each chord as internally harmonious as possible.
- Maintain the identity of notes across the whole piece.

It couldn't always satisfy both.

The first is a requirement for *local* perfection. The second is a requirement for *global* consistency.

When you're dealing with an individual chord, there is no apparent difficulty. The difficulty becomes visible only when you complete a circuit.

This idea takes us towards a fascinating mathematical concept called **holonomy**.

Imagine standing on the equator with an arrow pointing north.

You travel due north towards the North Pole, carrying the arrow in such a way that you don't turn it relative to the surface as you travel. At the pole, you change your direction of travel and return to the equator along a meridian 90 degrees away. You then travel along the equator back to your starting point, still transporting the arrow without locally rotating it.

When you arrive home, the arrow points in a different direction from the one in which it began.

It has turned through 90 degrees.

You haven't twisted it. You've followed the appropriate local rule throughout the journey. But the curvature of the surface means that following that rule around a closed circuit doesn't restore the original orientation.

This is an example of **parallel transport on a curved surface**.

The mathematics of musical tuning and spherical geometry isn't identical, but the structural resemblance is striking:

| Musical tuning | Spherical geometry |
|---|---|
| Begin on a particular pitch | Begin with a particular orientation |
| Maintain pure interval relationships | Maintain parallel transport |
| Travel through a sequence of chords | Travel around a spherical triangle |
| Return to the original named chord | Return to the original location |
| Discover that the pitch has changed | Discover that the orientation has changed |

In both cases, the destination alone doesn't tell you everything about the result.

**The path matters.**

That is a substantial mathematical idea, and one which your experience of singing has given us a surprisingly accessible way into.

## 7. A small experiment for your next choir rehearsal

If you have access to three willing singers and a piano, try this.

1. Play a C major chord.
2. Have one singer sustain the C and another the G, without the piano.
3. Have the third singer enter on the E.
4. Ask that singer to adjust the pitch very slowly, listening for the point at which the chord seems to settle.
5. While the singers sustain their notes, play the piano's E again.

Ideally, use a comfortable register and fairly steady vowels with minimal vibrato.

You may discover that the E the singers prefer is lower than the piano's E. There are several reasons why the experiment might not produce a clear result, including the tuning of the piano, the singers' vibrato, the balance of voices and the acoustics of the room.

But you now know what you're listening for, and why it might happen.

And next time your conductor complains that the choir has gone flat, you have an intellectually respectable alternative hypothesis.

I would, however, recommend ruling out breath support before mentioning the syntonic comma.

---

## Sources and further exploration

I've arranged these in roughly increasing order of technical difficulty.

**1. University of New South Wales — Music Acoustics**  
[Musical scales and tuning](https://www.phys.unsw.edu.au/jw/notes.html)  
The physics of musical notes, frequency ratios and the construction of scales. A useful resource for connecting musical experience with underlying acoustics.

**2. Georgia State University — HyperPhysics**  
[Musical scales](http://hyperphysics.phy-astr.gsu.edu/hbase/Music/mussca.html)  
A reference for interval ratios, tuning systems and the mathematical relationships between notes.

**3. Syntonic comma**  
[Definition, derivation and musical examples](https://en.wikipedia.org/wiki/Syntonic_comma)  
Particularly useful for checking the arithmetic in today's article and exploring the history of the discrepancy.

**4. David M. Howard (2007) — “Intonation drift in a capella soprano, alto, tenor, bass quartet singing with key modulation.”**  
*Journal of Voice*, 21(3), 300–315.  
[Find the original paper on PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=Howard+intonation+drift+quartet+singing+key+modulation)  
This is the empirical research I'd particularly like you to look at if you have time. Howard investigates the relationship between tuning and pitch drift in actual unaccompanied quartet singing. The abstract alone is worth reading.

**5. Ross W. Duffin (2007) — *How Equal Temperament Ruined Harmony (and Why You Should Care)*.**  
[Find the book on WorldCat](https://search.worldcat.org/search?q=How+Equal+Temperament+Ruined+Harmony+Duffin)  
An accessible, deliberately provocative account of the history of tuning. The title signals the author's position rather than a universal scientific consensus.

**6. Parallel transport**  
[Geometrical explanation and illustrative diagrams](https://en.wikipedia.org/wiki/Parallel_transport)  
Look particularly at the illustrations involving a sphere. You needn't tackle the formal differential geometry yet. The visual understanding is enough for our present purposes.

---

## Your learning record

| | |
|---|---|
| **Starting foothold** | Practical experience of singing in harmony |
| **New territory** | Acoustics, tuning theory and multiplicative relationships |
| **Core concept** | Local consistency does not guarantee global consistency |
| **New vocabulary** | Just intonation, syntonic comma, equal temperament, comma pump, holonomy |
| **Mathematical skill introduced** | Reasoning with frequency ratios rather than differences |
| **Possible future bridge** | Curvature, path dependence and the geometry of space |
| **Mastery** | Awaiting your answers |

---

# Three questions for you

These aren't intended to test whether you can remember a number from the article. They're intended to establish whether you can apply the underlying principle to a situation you haven't been shown.

### 1. The unfamiliar note

A singer sustains a note at 200 Hz. A second singer produces a perfectly tuned major third above it.

A third singer starts at the same 200 Hz, travels upwards through four pure perfect fifths, and then descends two octaves.

What frequencies will the second and third singers arrive at? Which will be higher?

### 2. The conductor's dilemma

A conductor insists on all three of the following conditions for every possible chord progression:

- Every major third must be acoustically pure.
- Every perfect fifth must be acoustically pure.
- Every named note must retain the same frequency whenever it reappears in the same octave.

Is there a tuning system that can satisfy all three conditions simultaneously? Give the mathematical reason for your answer in one or two sentences.

### 3. The journey home

Our imaginary choir followed the progression:

**C major → F major → D minor → G major → C major**

It finished one syntonic comma flat.

Suppose it now sings the progression in the opposite direction, starting afresh at its original pitch, preserving the same common notes and tuning every chord according to exactly the same rules:

**C major → G major → D minor → F major → C major**

Will it finish:

- **A.** One syntonic comma flat
- **B.** At precisely its starting pitch
- **C.** One syntonic comma sharp
- **D.** Two syntonic commas flat

And what is the mathematical reason for your choice?

---

I'll use your answers, including *how* you arrive at them, to decide how much intellectual scaffolding you need next time.
