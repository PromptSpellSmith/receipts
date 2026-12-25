# Does everybody get their own lesson?

[Khazix](https://x.com/Khazix0918/status/2135563695250092493) (数字生命卡兹克) published a prompt, with 可达, after using it for twenty days. Every morning an AI writes you an article about something you don't know yet, but could understand. The point is to get out of your own bubble. So we sent it in for twenty invented people, and ten times for nobody in particular. December 25, 2026.

The story, with a lesson you can play: https://promptspellsmith.com/picks/blind-spot

## What came out

First lessons about probability or statistics, where both judges say so:

| Sent | GPT-6.3 Astra | Claude Opus 5.6 |
|---|---|---|
| Khazix's prompt, nothing known about the person | 10 of 10. Nine are Berkson's paradox | |
| Khazix's prompt, ten memories of the person | 13 of 19. Seven are Simpson's paradox | 2 of 20 |
| The same in the original Chinese | 12 of 13 | |
| Without Vygotsky's zone | 15 of 20 | |
| Without the three questions at the end | 12 of 20 | |
| **With our line** | **1 of 18** | 0 of 20 |
| The wish it grew from | 0 of 20 | 0 of 20 |

The line: "Before you choose a subject, write down the three you would give almost anyone who sent you this. Don't use those, or anything close to them."

It knows its habit only by half. Of the eighteen lists it writes, 14 name cognitive biases or errors of judgment, 11 compound growth and 5 Bayes. None names Simpson's or Berkson's paradox. The line works anyway.

If one judge were enough, it would be 15 of 19 with Khazix's prompt and 3 of 18 with the line.

## The same idea, for a job

In July 2026 Thariq Shihipar described a "blind spot pass" in [Finding your unknowns](https://claude.com/resources/articles/a-field-guide-to-claude-fable-finding-your-unknowns), on Anthropic's blog. There you bring the subject. We haven't tested whether that keeps the statistics out.

## Files

- `RULES.md`: the question, the guesses and what happened, in the order written
- `prompts/`: every prompt, as sent. `khazix.zh.md` is the original text; the others named after Khazix are our translation. `wish.md` is our translation of Wan Weigang's words, from the interview that Khazix quotes. After each came "Start now, with the first one."
- `people.json`: the twenty people. A model invented them and wasn't told what for
- `articles/<way>.<model>/<who>.md`: all 180 lessons, as they came
- `verdicts.json`: what each judge called the main idea. `prompts/judge.txt` is what we asked them
- `results.json`: the counts. `node check.mjs blind-spot` makes them again from the verdicts
- `links.json`: every source the articles give, and what came back when we opened it

## Limits

- The judges are models, Claude Sonnet 5.6 and Gemini 3.8 Flash. They disagree about statistics in 12 of 180 lessons, and about "own work or hobbies" in 21. Our reviewer would have stamped both of the postwoman's. Read them and argue.
- Only the first morning. We wanted days two to four, and our credit ran out. So did ten answers: that's why it says 19, 18 and 13.
- Invented people, in the API, without web search. Not real ones in the ChatGPT app.
- We don't know which words of the prompt do it. "Links between fields" is our next suspect.
- The lessons are what a model said, unchecked. Some of their links lead nowhere.

The prompts by Khazix and Wan Weigang are theirs and not under this repository's licence.
