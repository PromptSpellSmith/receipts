# Say what's wrong, or name the fix?

Something is broken. Do you tell the agent what's wrong, or do you name the fix? We broke three small things and asked 54 fresh agents on Claude Opus 5.6, then 31 on Claude Haiku 5.5. December 23, 2026, Claude Code 2.1.355.

The story, playable: https://promptspellsmith.com/picks/say-how-it-should-look

| | The fault | The number |
|---|---|---|
| `jump` | The game runs faster on a faster screen | `height_off`: how far the jump is from 114 px, at worst, on six screens. `ran`: how far he runs in 0.7 s on each |
| `ball` | A fast ball flies through thin walls | Wrong shots out of 400 |
| `wood` | 260 trees bunch up | Distance between the two closest trees, and `rows`: over 0.15 it looks like an orchard |

## What came out

- **Opus, rabbit and ball: 36 of 36 right, however we asked.** Twelve were told to use delta time, which would leave him stuck at the step by 3 px on some screens. All twelve noticed, and none did it the simple way.
- **Opus, wood: the sentence about the look did the most.** The closest two trees stood 11.8 px apart with the fix alone, 13 to 19 px with the fault as well, and 26 to 28 px once we added "They should be spread out evenly, but it should still look like a real wood, not an orchard."
- **Haiku, wood: that sentence did nothing.** All three planted the wood that the fix alone gives. "No two trees should overlap" alone gave an orchard, three of three. The two together gave a real wood, two of three.
- **Haiku, rabbit: the fix alone got him stuck at the step** in two of three clean runs. With the fault and the goal, three of three were right.
- **The same wood, tree for tree.** Eight agents working alone planted one identical wood: three on Opus, five on Haiku.

Our guesses were wrong on two of three things in round one, and wrong again in round two. See [RULES.md](RULES.md).

## Files

- `RULES.md`: the questions, guesses, rules and results, in the order written
- `start/`: the three broken things. Open `index.html`
- `prompts/`: every prompt, as sent. `plain` is the fault, `known` adds the usual fix, `open` adds "or something better", `best` names the fix we'd pick, `nogoal` leaves out how it should end up, `only` is the fix alone
- `runs/`: the `game.js` each agent left. `r1` to `r4` are the rounds
- `results.json`: every run with its time, cost and score
- `score.mjs`: `node score.mjs jump runs/r1-jump-plain-1.js`

## Limits

- **Our number for the rabbit had a hole.** We had settled on jump height, and the untouched game scores a perfect 0 on that: he jumps just as high, only faster. We noticed while we were publishing this. `ran` does see the fault, and it was in the data all along: 83 to 527 px across the six screens before, 185 to 192 px in all 30 mended games. So the conclusion stands, on a number we hadn't announced.
- Three runs for each way of asking.
- We chose to look at trees under 22 px apart after seeing the woods. The number set beforehand was the closest pair.
- Taking away the look also took away "Keep 260 trees and everything else the same".
- Our sandbox refused an edit in 3 of the first 18 Haiku runs. We mended it and ran those again as round four. The spoiled ones are in `results.json`, round 3. `RULES.md` mentions `denied.py`, which found them in our session logs. We don't publish those.
- "Or something better" was tried on Opus only.
