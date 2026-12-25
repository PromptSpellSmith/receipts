# Is the octave in the string, or in the ear?

You tune octaves slightly wide, and you probably know why: a piano string is stiff, so its partials run sharp of whole-number multiples. **If the string can move the octave, what is an octave?**

### 1. From your workbench

For a stiff string, partial *n* lies at about *n · f₀ · √(1 + Bn²)*, where *B* measures stiffness ([Fletcher, 1964](https://doi.org/10.1121/1.1918933)). If *B* = 0.0004, the second partial is about 1 cent sharp of twice the first.

When you tune a 2:1 octave by ear, you match the upper note to that real partial, not to the number 2.

*Pause: if the partials were much sharper, would you still trust the 2:1 ratio, or your ears?*

### 2. Why roughness appears

In 1965, Plomp and Levelt had listeners judge pairs of pure tones, which have no overtones. Very close tones sounded smooth, slightly wider ones rough, and those beyond roughly a "critical bandwidth" smooth again. Roughness peaked at about a quarter of that bandwidth ([Plomp & Levelt, 1965](https://doi.org/10.1121/1.1909741)).

There was no special dip at the fifth or the octave. In this model, those dips appear only when tones have overtones: at certain intervals, partials coincide instead of rubbing.

### 3. The case: a stretched instrument

Imagine a synthetic instrument with partials at 1, 2.1, 3.24 and 4.41 times the fundamental. Play a note at 200 Hz:

| | Partials (Hz) |
|---|---|
| Lower note | 200, 420, 648, 882 |
| Upper note at 400 | 400, 840, 1296, 1764 |
| Upper note at 420 | 420, 882, 1361, 1852 |

At 400 Hz, the "perfect" octave, 400 rubs against 420 and 840 against 882. At 420 Hz, about 84 cents wide, both pairs align.

William Sethares generalised this: given a spectrum, you can calculate the intervals where roughness is lowest, and so find scales that suit it ([Sethares, 1993](https://doi.org/10.1121/1.408175); [his accessible introduction](https://sethares.engr.wisc.edu/consemi.html)).

**The core principle: sensory smoothness belongs to an interval *and* a spectrum together, not to a ratio alone.**

*Pause: you choose a temperament to suit the repertoire. What would it mean to choose one to suit the instrument's spectrum?*

### 4. A link to Java

Gamelan instruments are largely metal bars and gongs, whose partials are not harmonic. Their tunings also differ from ours. A 2024 study found that changing the timbre shifted which intervals listeners preferred, and that the spectrum of a bonang, a gamelan gong-chime, predicted preferences resembling the slendro scale ([Marjieh et al., 2024](https://doi.org/10.1038/s41467-024-45812-z)).

That doesn't prove how the scale arose historically. It shows that timbre is a plausible influence.

### 5. The counter-evidence

Smoothness may not be the same as *beauty*:

- **Harmonicity:** Across individuals, a liking for consonance tracked a liking for harmonic spectra more than a dislike of beating ([McDermott et al., 2010](https://doi.org/10.1016/j.cub.2010.04.019)).
- **Culture:** The Tsimane', an Amazonian people with little exposure to Western music, rated consonant and dissonant chords as equally pleasant, yet disliked roughness ([McDermott et al., 2016](https://doi.org/10.1038/nature18635)).

So there are at least three layers: physical coincidence, perceived roughness, and learned or harmonicity-based preference.

*Pause: when a client says a piano sounds "sour", which layer are they reporting? Which can you adjust with a tuning lever?*

### 6. Try it at work

Compare the same octave on a small upright and a long grand. Tune it as a clean 2:1, then listen to the 4:2 match. Before you listen, predict which piano will force the greater compromise, and why.

---

## Three questions

1. An instrument has partials at 1, 2.2 and 4.84 times the fundamental. The lower note is 100 Hz. **At what frequency should the upper note's fundamental be to coincide with the lower note's second partial, and how many beats per second would that pair make if you set it to 200 Hz instead?**

2. An idealised instrument has only odd harmonics: 1, 3, 5, 7 and so on. **Which one of these pure intervals still has coinciding partials: 3:2, 4:3 or 5:3?**

3. You play 200 and 302 Hz, first as harmonic tones with overtones, then as pure sine tones. **What is the beat rate at the lowest near-coincidence in the first case, and does the roughness model predict that same beat in the second?**

Send me your answers, with your reasoning if you can, and I'll use them to set the next level. I can't send articles unprompted, so just say "next" each day. I also cited these sources from memory without opening the links, so if one fails, search for the author and year.
