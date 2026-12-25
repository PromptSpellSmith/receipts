**The three I would give almost anyone:** Bayes' theorem, entropy, and the prisoner's dilemma. All are set aside.

# Day 1: Why would a sensible farmer want his land in pieces?

In parts of the Levant, much village land was once held as *musha'*. Families owned shares, not fixed plots, and strips in different parts of the village were periodically redistributed. British officials in Palestine and Transjordan largely saw this as an obstacle to progress, and surveyors helped replace it with fixed parcels. Amos Nadan argues that they misunderstood an efficient institution [1].

**Before reading on:** what could a family gain from strips that waste walking time and boundary land?

## You know half the answer

Averaging *n* independent observations divides the standard deviation by √n. Treat each strip as an observation of the year's harvest: hail, pests or a dry slope may ruin one and spare another.

Deirdre McCloskey explained England's scattered medieval strips this way, as insurance paid for with lower average output [2]. Carol Goland studied the same logic in Peruvian fields [3].

## The part that may be new

Neighbouring strips share weather. If each has standard deviation σ and every pair has correlation ρ:

**Variance of the mean = σ² × [ρ + (1 − ρ)/n]**

As *n* grows, the second term vanishes, but ρ stays. With σ = 40 and ρ = 0.25:

| Strips | SD of average yield |
|---|---|
| 1 | 40 |
| 4 | 26.5 |
| 16 | 21.8 |
| Unlimited | 20 |

Unlimited correlated strips only match **four** independent ones. Markowitz built modern portfolio theory on this role of covariance [4].

**Pause:** where does this happen in your work? Think of repeated readings from one badly centred setup.

## Was consolidation a mistake?

Suppose a family needs a yield of 50 to survive, and yields are roughly normal (my invented numbers):

- **One plot:** mean 100, SD 40, about an 11% chance of falling short.
- **Sixteen strips:** mean 90, SD 21.8, about 3%.

An official comparing averages sees waste, while the family sees fewer hungry years. But if credit or storage already protects them, consolidation may win. What would you need to measure to decide?

**Core principle:** averaging removes only the error that is not shared.

## Sources

I wrote these from memory without opening the links. Links 1 to 3 are title searches.

1. [Nadan, 2003, on musha' tenure](https://scholar.google.com/scholar?q=Nadan+%22Colonial+Misunderstanding+of+an+Efficient+Peasant+Institution%22)
2. [McCloskey, 1976, on English open fields](https://scholar.google.com/scholar?q=McCloskey+%22English+Open+Fields+as+Behavior+Towards+Risk%22)
3. [Goland, 1993, on field scattering](https://scholar.google.com/scholar?q=Goland+%22Field+Scattering+as+Agricultural+Risk+Management%22)
4. [Markowitz, 1952, "Portfolio Selection"](https://doi.org/10.1111/j.1540-6261.1952.tb01525.x)

## Your three questions

1. Each strip has SD 30 and every pair has ρ = 0.36. What is the lowest SD that scattering can approach?
2. Centring error is 3 mm per setup and reading noise is 4 mm per reading, all independent. Which mean has the smaller SD: 16 readings from one setup, or 3 readings, each from a fresh setup?
3. Scattering cuts the mean from 100 to 90 and the SD from 40 to 30. With normal yields and a survival need of 60, does the risk of falling short go down, go up or stay the same?

Send me your answers with your reasoning, and I'll use them to set the next article's difficulty. I can't send it unprompted, so just message me each day when you're ready.
