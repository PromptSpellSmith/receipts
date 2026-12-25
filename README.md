# receipts

Our tests of prompts, with what you need to prove us wrong: the rules we wrote first, the prompts as sent, what each agent left behind, and the code that scored it.

**124 agents so far. CI scores all 124 files again and fails if a number moves.**

[![check](https://github.com/PromptSpellSmith/receipts/actions/workflows/check.yml/badge.svg)](https://github.com/PromptSpellSmith/receipts/actions/workflows/check.yml)

| We asked | We guessed | What happened | Agents |
|---|---|---|---|
| [Does naming the technique get a better fix?](phone-wire) | Yes | It got a worse one. "Use phone-wire AA" left 1.8 times the error of just saying what was wrong | 9 |
| [Say what's wrong, or name the fix?](name-the-fix) | Naming a rough fix makes it worse, three times of three | Only once of three, on Opus. The other two came out right however we asked, 36 of 36. A smaller model needed to hear what was wrong, too | 85 |
| [What does each part of the pelican prompt buy?](pelican) | "Blow everyone away" makes it look painted | It bought a sunset, a moon and two chains that run backwards. Six words about light bought the light, for two thirds of the price | 30 |

One more has no code to score it, so two models read the results. CI only counts their verdicts again:

| We asked | We guessed | What happened | Lessons |
|---|---|---|---|
| [Does everybody get their own lesson?](blind-spot) | With the prompt as published, most get statistics. One more line stops it | 13 of 19 got statistics, and 1 of 18 with the line. We also bet that the quiz at the end was to blame. It wasn't | 180 |

We were wrong about something in all four. The wrong guesses are still in each `RULES.md`.

## Check us

```sh
git clone https://github.com/PromptSpellSmith/receipts && cd receipts
npm ci && npx playwright install chromium
npm run check
```

```
name-the-fix: 85 of 85 score what we published
phone-wire: 10 of 10 score what we published
pelican: 30 of 30 score what we published
blind-spot: 10 of 10 score what we published
```

(The tenth in phone-wire is the broken scene everyone started from.)

It works because the page never sees a real clock. The scorers hand it every frame and every timestamp, and no network, so a rabbit jumps exactly as high on your laptop as on ours. Start with [`name-the-fix/score.mjs`](name-the-fix/score.mjs): it fires a ball 400 times to see if it goes through a wall, and looks for rows in a wood to tell a forest from an orchard.

## Bring a model

We ran Claude Opus 5.6 and Claude Haiku 5.5. What does yours do?

```sh
node try.mjs wood plain --runs 3 --name my-model -- <your agent's command>
```

`jump`, `ball`, `wood` and `wires` all work. The prompt goes to your agent on stdin, in a fresh folder. What it leaves lands in `others/my-model/` with its score. Open a pull request with that folder and CI scores it again. That proves the number. Which model wrote the file, and whether you sent every run, we take on trust, so please send the bad ones too.

Your agent runs with whatever permissions you give it. A container is a good idea.

## How we test

1. **Guess first.** The question, the measure and what we expect go into `RULES.md` before the first run.
2. **Fresh agents.** One prompt, no second message. Folders have random names and the order is shuffled.
3. **One number for each thing,** read by a script.
4. **All three runs have to beat all three.** If they overlap, we write "no clear difference".
5. **Every run stays,** including the ones our own sandbox spoiled.

## What this can't tell you

- Three runs for each way of asking is few. It finds big differences, not small ones.
- Two models, both from Anthropic. Small files, and every agent could look at its work in a browser.
- This repository is newer than the tests, so git can't prove that these `RULES.md` came first. You have our word for them. That goes for blind-spot too: its rules were committed before the runs, but in our private notes.
- We hadn't saved the nine phone-wire files. We rebuilt them by replaying the commands in the agents' logs, and all nine score exactly what we had published.
- Phone-wire is allowed to move by 0.02. Its pixels are drawn by software 3D, and Intel and ARM don't round alike. The first run of our own CI failed on that. The gaps we report there are 0.69 and up.
- The scripts can't check everything. Six voters and our own eyes are in the pelican results too, and marked as such.

If you think a measure is unfair, [say so](https://github.com/PromptSpellSmith/receipts/issues/new/choose). An issue with a number in it goes to the top.

## The stories

- [Say how it should look](https://promptspellsmith.com/picks/say-how-it-should-look): the rabbit, the ball and the wood, playable
- [What "blow everyone away" buys](https://promptspellsmith.com/picks/blow-everyone-away): all 30 pelicans
- [Phone-wire AA](https://promptspellsmith.com/words/phone-wire-aa): a road to drive along

There are [more on the site](https://promptspellsmith.com/picks). They come here when a script can score them.

MIT, except `pelican/prompts/reddit.txt` and the parts of it in the other pelican prompts. Those are by u/Ok-Cauliflower-7568, quoted [from Reddit](https://www.reddit.com/r/ClaudeAI/comments/1yqywcw/).
