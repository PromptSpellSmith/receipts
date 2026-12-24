# Does naming the technique get a better fix?

A road with power lines. Far away the wires break into dots, and the dots flicker. There is a name for the cure: phone-wire AA, by [Humus (Emil Persson)](https://www.geeks3d.com/20120626/phone-wire-anti-aliasing-dx10-demo/). We thought that telling the agent the name would help. Nine fresh agents, Claude Opus 5.6, December 22, 2026.

| What we said | Error, three runs | Flicker |
|---|---|---|
| Only what's wrong (`plain`) | 8.12, 8.01, 7.95 | 5.27, 5.21, 5.13 |
| Plus "Use phone-wire AA." (`named`) | 13.80, 16.85, 13.73 | 5.98, 9.95, 5.96 |
| Plus "Use phone-wire AA, or something better." (`open`) | 7.85, 14.30, 8.29 | 5.01, 5.86, 5.31 |
| Nothing done | 48.5 | 17.7 |

All nine got rid of the dots. But the three who were given the name did what the name says: never thinner than one pixel, then fade. The three who weren't worked out how much of each pixel the wire covers, which is better.

Try it: https://promptspellsmith.com/words/phone-wire-aa

## Files

- `RULES.md`: the rules, written before any run, and the results
- `prompts/`, `start/`: as sent
- `runs/`: the `main.js` each agent left. We hadn't saved these at the time. We rebuilt them by replaying the commands in the agents' logs, and all nine score exactly what we had published
- `score.mjs`: compares 24 frames with a picture drawn 64 times over
- `truth.bin.gz`: that picture. `node truth.mjs` draws it again, and it should come out the same, byte for byte

## Limits

- One scene, one model, three runs each.
- MSAA was off, and the technique is meant to run with it. With MSAA on, two of the named fixes scored 10.3 and 12.2, and a plain one 4.6.
- At normal size the difference is hard to see.
