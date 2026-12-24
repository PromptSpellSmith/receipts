# What does each part of the pelican prompt buy?

[Simon Willison's pelican on a bicycle](https://github.com/simonw/pelican-bicycle) compares models. We kept the bird and compared prompts: six ways of asking, 30 fresh agents on Claude Opus 5.6 and Claude Haiku 5.5, December 23, 2026.

Open all 30: https://promptspellsmith.com/picks/blow-everyone-away

| Way | What it says |
|---|---|
| `line` | One sentence: a pelican riding a bicycle, in SVG |
| `light` | Plus "Also use lifelike lighting and shadows." |
| `hype` | Plus "Blow everyone away with the beauty." |
| `ride` | Plus five facts anyone can check: feet on the pedals, no skidding, a chain that drives the wheel, wings on the bars, still a pelican in outline |
| `reddit` | The long prompt from Reddit, word for word |
| `both` | The Reddit prompt and the five facts |

## What came out

- **`light` bought the light.** All three have one sun and a shadow of the rider on the road, for about twice the price of the plain sentence.
- **`hype` bought a show.** All three run a whole day, sunset to moon to morning, in 96 to 100 seconds. No light on the road, and two chains run backwards.
- **The five facts did nothing on Opus and everything on Haiku.** Feet, wings and chain went from 0 of 3 to 3 of 3.
- **The Reddit prompt is the one to watch, the facts the one that rides.** Six blind voters (agents, not people) picked the first 29 times of 36, and the second 19 times of 36.

## Files

- `RULES.md`: what we planned and guessed before each round, then the results. Two guesses were wrong
- `prompts/`: as sent
- `pages/`: the 30 pages. We added a note, a link back and, on three, one word so that they fit a phone
- `probe.mjs`: measures feet, grip and drive on the live page. `parts.mjs` says where each page keeps its wheels
- `results.json`, `votes.json`, `vote.txt`: every page, every vote, and what the voters were asked

`RULES.md` calls six pages by the random names they had: gqdaxc is `haiku-line-1`, wjcvc2 is `haiku-reddit-3`, 6ja59s is `haiku-both-1`, euxyta and hgcc6g are `opus-hype-1` and `opus-hype-3`, and dvr5c8 is `opus-light-1`.

## Limits

- Three runs for each way of asking.
- `probe.mjs` checks feet, grip and drive. Wings, "painted" and the way the chain runs were checked by eye or by hand. On the nine pages where the road is in perspective, grip was read from pictures.
