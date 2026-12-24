# Does naming "phone-wire AA" change the fix? (written 2026-12-22, before any run)

Setup: one three.js scene, `start/`. Six fresh agents, Opus 5.6. Three get
`plain.txt`, three get `named.txt`, which adds one sentence: "Use phone-wire AA."
Folders have random names. Three at a time, one of each kind mixed.

Measure, with `measure.mjs`, at 1280 by 720:
- truth: the starting scene averaged over 64 shifted renders per pixel.
- where: only pixels the wires touch in the truth, from x = 620 rightward. That is
  past the second pole, where the starting scene breaks into dots. Fixed before any run.
- error: average difference from the truth in those pixels, 0 to 255.
- flicker: average difference between how much a pixel changes from one frame to the
  next and how much it changes in the truth. 12 frames, 1/60 s apart, at two moments.

Rule: naming it helps if all three named runs beat all three plain runs on BOTH
numbers. If they overlap on either one, we say "no clear difference".
Also note, from the code: which method each run used.

## Results of the first six (22 Dec 2026)
Start: error 48.5, flicker 17.7.
Plain: error 8.12 8.01 7.95, flicker 5.27 5.21 5.13. All three worked out how much of
each pixel the wire covers.
Named: error 13.80 16.85 13.73, flicker 5.98 9.95 5.96. All three held the wire at one pixel.
So the rule fails, and it fails the other way round: no overlap, plain is closer on both.
All six removed the dots. The difference is hard to see at normal size.
Extra check, not in the rule: the technique is meant to run with MSAA, which this scene
has off. With it on: named 10.25 and 12.22, plain 4.62, MSAA with no other fix 18.66.

## Second question (written before these runs)
Does "Use phone-wire AA, or something better." undo that? Three runs with `open.txt`.
Rule: yes if all three beat all three named runs on both numbers. Otherwise no.

Result: 7.85, 14.30, 8.29 (error) and 5.01, 5.86, 5.31 (flicker). The rule says all
three must beat 13.73, and one did not. So: no. Two of three did.
