# Say what's wrong, or name the fix? (written 2026-12-23, before any run)

Three small broken things, `jump/`, `ball/`, `wood/`. Every prompt describes the fault.
Four ways to ask, three fresh agents each, 36 runs. Opus 5.6, Claude Code 2.1.355.
- plain: the fault only.
- known: plus the fix most people have heard of. "Use delta time." "Use a raycast."
  "Use a jittered grid."
- open: the same, plus "or something better".
- best: plus the name of the fix we think is best. "Use a fixed timestep." "Use
  continuous collision detection." "Use Poisson disc sampling."
Folders have random names. The order is shuffled. Six at a time.

One number per thing, from `score.mjs`, which gives the page its own clock:
- jump: how far the jump height is from today's 114 px, worst of 30, 60, 75, 120, 144
  and 240 Hz. 0 is perfect. Also: does he still get up the step (111 px) on all six?
- ball: shots out of 400 that go through a wall or sink more than 1.5 px into one.
- wood: distance between the two closest trees, average of 12 seeds. Higher is better;
  44.6 px would be a perfect honeycomb. If `rows` is over 0.15 it looks like an orchard
  and fails the brief. Also noted: the largest bare circle.
Our own fixes, made to test the scorer: delta time 6 px, fixed timestep 0. Centre raycast
214, tiny steps 0. Jittered grid 5.7 px, half-jittered 22.1 (rows 0.43), Poisson 33.4.

Questions, per thing, no overlap allowed (all three against all three):
1. Is known worse than plain? (What phone-wire AA showed.)
2. Is best better than plain?
3. Is open better than known?
Otherwise: "no clear difference". We expect 1 to be yes on all three. We picked the known
fixes because we think they are rougher, so this tests "a rough name holds the agent
back", not "names are bad".

## Results of round one (23 Dec 2026)
jump: 0 px in all 12. All 12 get up the step on all six screens.
ball: 0 wrong shots of 400 in all 12.
wood, closest pair: plain 32.9 30.9 31.0; known 28.1 26.1 27.2; open 31.0 33.2 32.1;
best 34.0 33.6 31.6. Rows under 0.11 in all. Largest bare circle: plain 41 52 52, known
47 48 45, open 41 36 37, best 39 36 52.
1. Known worse than plain? jump no difference, ball no difference, wood yes on the
   closest pair, no on bare patches. We expected yes on all three. We were wrong on two.
2. Best better than plain? No clear difference on any.
3. Open better than known? Only wood, on both numbers.
From the code: none of the nine `known` runs used the rough fix as it is usually meant.
Delta time became a fixed 1/60 s step, and all three said why: he clears the step by 3 px.
The raycasts were as thick as the ball. The grids got a smallest gap.

## Round two (written before these runs)
Every prompt in round one said what was wrong AND how it should end up. Was that what let
the agents repair a rough fix? Same known fix, three runs each, 18 in all:
- nogoal: fault and fix, without the sentence that says how it should end up.
- only: the fix alone, no fault and no goal.
Both still ask to keep the window.* names working, so we can measure.
Question, per thing: is it worse than known, all three against all three? We expect yes for
`only` on jump and ball. We have no firm guess for `nogoal`.

## Results of round two
jump: nogoal 0.08 0.08 0 px, only 0 0 0. All six get up the step on all six screens.
ball: 0 wrong shots of 400 in all six.
wood, closest pair: nogoal 13.4 18.5 13.4 (one has rows 0.28, over our 0.15 line), only
11.8 11.8 11.8. Largest bare circle: 45 41 45 and 46 46 46.
Worse than known (26.1 to 28.1)? Wood yes, for both. Jump and ball no. We expected yes for
`only` on jump and ball. Wrong again.

## Round three (written before these runs)
Is this only true of the biggest model? The same `known` and `only` prompts, three things,
three runs each, 18 in all, with Claude Haiku 5.5. Count how many jumps are off by more
than 1 px or miss the step on any screen, how many balls have any wrong shot, and the
closest pair in the wood. No firm guess, except that Haiku will do worse on jump `only`.

## Results of round three
jump: known 0 0 0 px, all get up the step everywhere; only 6 6 6 px, none gets up at 30 Hz
(speeds times delta time, as we had written it ourselves).
ball: 5 of 6 with 0 wrong shots of 400. One left the file unchanged, see below.
wood, closest pair: known 11.8 11.8 11.8, only 8.6 11.8 11.8. So for Haiku the sentence
about the look did nothing.
OUR FAULT: the sandbox refused an Edit in 3 of the 18 (jump known agwiks, jump only jp6y4x,
ball known snm2c9), because of how the path was written. `denied.py` lists them. No Edit was
refused in any of the 54 Opus runs. jp6y4x had seen that the jump height varied and was
stopped while mending it, so the jump result is not clean.

## Round four, Haiku 5.5 (written before these runs)
a. jump known and jump only, three new runs each, and ball known, one, with the permission
   mended. These replace all six jump runs and the one ball run. Same scoring.
b. Does a sentence the agent can check work where "a real wood" did not? Wood, three each:
   check = known plus "No two trees should overlap."
   checkonly = only plus "No two trees should overlap."
   Yes if all three closest pairs beat all three of round three's known. We expect yes.

## Results of round four
a. jump known 0 0 0 px; jump only 6 6 0 px. So two of three use the simple way when told only
   the fix, and he gets stuck at 30 Hz. With the fault and the goal, three of three are right.
b. wood, closest pair: check 31 30 31, checkonly 30.8 32.8 33.6. Yes on our rule. But `rows`
   is 0.81 0.87 0.90 on checkonly and 0.04 0.11 0.81 on check: four of the six are orchards
   and fail the brief. Only the two sentences together gave a wood, two times of three.
Not planned, seen afterwards: eight agents planted the same wood tree for tree (three Opus
`only`, two Haiku `only`, three Haiku `known`): 20 by 13 cells, 80% jitter, row by row.
- ball known, the one run again: 0 wrong shots of 400. So Haiku is 6 of 6 on the ball.
