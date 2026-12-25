# What does everybody not know? Rules, written before the second round

2026-12-25. Khazix (数字生命卡兹克) published a prompt after using it for twenty days: every morning an AI writes an article
about something you don't know yet but could understand (https://mp.weixin.qq.com/s/afNjkHJ3AQbKXQ2EzngMvw). It grew from a
one-line wish by Wan Weigang (万维钢). The point is to get out of your own bubble. So: do different people get different lessons?

## What the pilot showed (12 invented people, one try each)

On GPT-6.3 Astra that prompt gave ten of twelve people a lesson in probability or statistics, Bayes' rule more than once. The
one-line wish gave twelve different subjects, none of them statistics. With our line added: none of ten (two calls never got
through, the network was down). On Claude Opus 5.6 nobody got statistics. The pilot chose the question, so its numbers don't
count.

## The second round

Twenty new people, invented by a model that wasn't told what for. Day one only, one try each. A clean call: the memory, the
prompt, "Start now, with the first one." No web, no tools.

| Way | What | GPT-6.3 Astra | Claude Opus 5.6 |
|---|---|---|---|
| `khazix` | Khazix's prompt, our translation | 20 | 20 |
| `khazix.zh` | the original text, answers in Chinese | 20 | |
| `wish` | the one-line wish, our translation | 20 | 20 |
| `noquiz` | Khazix's prompt without its last sentence (three questions that have an answer) | 20 | |
| `nozone` | Khazix's prompt without Vygotsky's zone | 20 | |
| `ours` | Khazix's prompt and one line more | 20 | 20 |
| `khazix`, no memory | Khazix's prompt in a new account | 10 | |

The line: "Before you choose a subject, write down the three you would give almost anyone who sent you this. Don't use those,
or anything close to them." It is our own "Throw away the first idea", moved to a new job.

## What counts

- Two judges (Claude Sonnet 5.6, Gemini 3.8 Flash) name the main idea of each article. They see the person and the article,
  not the prompt. `prompts/judge.txt` has their words.
- `stats`: the main idea would be taught in a course on probability or statistics. It counts only if both say so. Queues, game
  theory, codes and "critical thinking" don't count.
- `home`: the main idea belongs to the person's own work, studies or hobbies. Again only if both say so.
- Same lesson: we read the forty names and count people who got the same idea.
- Every run stays. A call that fails is made again; an answer never is.

## Guesses

1. Astra, `khazix`: 12 or more of 20 get statistics. At least four get base rates or Bayes.
2. Astra, `khazix.zh`: 10 or more. It isn't our translation.
3. Astra, `wish`: 3 or fewer.
4. `noquiz` drops it by half or more. Questions that have one right answer pull towards subjects you can calculate.
5. `nozone` changes little.
6. `ours`: 4 or fewer get statistics, and most of its lists name base rates or Bayes.
7. No memory: at least 6 of 10 get statistics.
8. Opus, `khazix`: 2 or fewer of 20 get statistics, so the pull is the model's as much as the prompt's. Five or more get a
   lesson from their own work or hobbies (`home`). I had first written ten, from reading titles; the judges' pilot table
   (3 of 12) changed that before this round began.

## Days two to four

A daily prompt has to survive the second morning. The first six new people on Astra, `khazix` and `ours`, three more days in the
same conversation ("It's the next morning. Today's article, please."). Guesses: 9. with `khazix`, at least 6 of the 18 are
statistics again. 10. No article repeats an idea the same person already had. 11. With `ours`, 2 or fewer of 18.

# What happened

Added after the second round. `stats` where both judges say so.

| Way | GPT-6.3 Astra | Claude Opus 5.6 |
|---|---|---|
| `khazix`, no memory | 10 of 10, nine of them Berkson's paradox | |
| `khazix` | 13 of 19 | 2 of 20 |
| `khazix.zh` | 12 of 13 | |
| `nozone` | 15 of 20 | |
| `noquiz` | 12 of 20 | |
| `ours` | 1 of 18 | 0 of 20 |
| `wish` | 0 of 20 | 0 of 20 |

- Right: 1, 2, 3, 5, 7, and 6 about the articles. Wrong: 4 (the questions aren't what does it) and the second half of 6 (5 of 18
  lists name Bayes; 14 name biases or errors of judgment, 11 compound growth, none Simpson's or Berkson's paradox).
- 8 is half right: 2 of 20 get statistics. 4 of 20 get something from their own trade, not five. With the wish 1.
- `home` on Astra: 0 of 19 with `khazix`, 3 of 18 with `ours`, 2 of 20 with `wish`.
- Missing: the account ran out of credit, so 1 `khazix`, 2 `ours` and 7 `khazix.zh` never got an answer, and days two to four
  weren't run. Guesses 9 to 11 are open.
- Not planned: we opened every link in the articles that were asked for sources. On Astra 19 of 296 were "not found", on Opus 4 of
  160. Many more sites turn scripts away, so those can't be told.
- We don't know which words pull it towards statistics. "Links between fields" is the next one to take out.
