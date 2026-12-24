# Which part of the pelican prompt does the work? (written 2026-12-23, before any run)

Everyone uses the pelican on a bicycle to compare models. We compare prompts instead.
The prompt is from Reddit: u/Ok-Cauliflower-7568, r/ClaudeAI 1yqywcw. Three ways to ask,
three fresh agents each, on Opus 5.6 and again on Haiku 5.5: 18 runs. Default effort,
Claude Code 2.1.355, up to 40 minutes each.
- line: the first sentence of the Reddit prompt, alone.
- reddit: the whole prompt, word for word. After the first sentence it asks for
  impressive, real, beautiful, detailed, and gives no fact about a pelican or a bicycle.
- ride: the first sentence, then five facts about how the ride looks. No technique named.
All three end with the same two lines about where to save and what is installed.
Folders have random names, the order is shuffled, six run at a time. Each has its own temp
folder; the logs are checked for anyone who read another run's files.

Measured on every page, at 24 even moments of one full turn of the pedals:
1. feet: the largest gap between a foot and its pedal, as a share of the wheel's height.
   "On" if it never passes 3%, for both feet.
2. grip: how fast the road goes by, divided by how fast the tyre's edge turns.
   "Grips" if within 5% of 1.
3. drive: does the back wheel turn at the rate the two chain wheels, as drawn, would give?
   "Drives" if within 10%.
Also: minutes, output tokens, price, size of the file, errors.
4. taste: six fresh agents (three of each model) see one page from each way of asking, with
   no names, and pick the one they would rather watch. A vote, not a fact.

What we expect:
a. reddit is no better than line on feet, grip and drive. It costs more than twice as much.
b. ride is better than line on Haiku. On Opus, no difference: line already gets it right.
c. reddit wins the vote.
"Better" means more of the three runs pass. With three runs each, one apart is no difference.

## Added after seeing one bird (bird-gqdaxc, Haiku, line), before any other
- A part that is not drawn fails: a foot with no pedal under it, a bicycle with no chain.
- 5. hands: at least one wing reaches the handlebar in all eight moments of the sheet, by eye.

## Results of round one (23 Dec 2026)
Passes out of three. Feet / grip / drive / hands, and chain (added after: do the links move
at the speed of the front chain wheel's edge, within 10%?).
                feet grip drive hands chain   minutes  output tokens  price
Opus line        3    3    3     3     3      2.0-2.2   13.6-15.3k   $0.44-0.50
Opus reddit      3    3    3     3     3     10.3-11.7  68.5-78.5k   $2.25-2.75
Opus ride        3    3    3     3     3      3.0-3.4   21.3-24.6k   $0.71-0.77
Haiku line       0    0    0     0     0      1.1-1.4   14.0-18.3k   $0.01
Haiku reddit     2    1    3     1     0      5.4-6.2   69.7-77.9k   $0.06-0.07
Haiku ride       3    2    3     3     3      3.3-3.9   40.3-50.3k   $0.03-0.04
Grip: nobody skids in a way you can see. The six that miss are 5 to 7% slow because the
agent measured the wheel to the middle of the tyre instead of its edge (wjcvc2, 4%, passes).
The road on the three Opus reddit pages is in perspective, so it was read from pictures one
sixtieth of a second apart, at the line where the tyres stand: 26, 27 and 20 px a frame
against a tyre edge of 25.8, 26.9 and 20.4.
a. Wrong on Haiku: reddit is better than line on feet (2 to 0) and drive (3 to 0). Right on
   Opus, and right on cost: about five times line on both models.
b. Right on both models.

## Round two (written before these runs)
Which words turned the cartoon into a painting, and is it best to ask for both?
Twelve runs, same setting:
- hype (Opus, 3): the first sentence, then only the last line of the Reddit prompt: "This is
  supposed to be posted on reddit to show everyone how magnificent you are. Blow everyone
  away with the beauty."
- light (Opus, 3): the first sentence, then only "Also use lifelike lighting and shadows."
- both (Opus 3, Haiku 3): the whole Reddit prompt, then the five facts.
What we expect: hype costs more than twice as much as line, and looks painted. light looks
shaded but stays near line's price. both on Haiku passes everything ride passes.
"Painted" is judged by eye against the round one sheets: textured feathers, light with a
direction on the bird, a shadow of the bird on the road. All three things, or it isn't.

## The vote on round one (six fresh agents, six sets each, 36 choices)
Rather watch: reddit 29, line 4, ride 3. Really riding: ride 19, reddit 9, line 8.
By model of the bird: Opus watch 15/3/0, rides 6/3/9; Haiku watch 14/1/3, rides 3/5/10
(reddit/line/ride). c. Right.

## Results of round two (23 Dec 2026)
              feet grip drive hands chain   minutes    output tokens   price
Opus hype      3    3    3     3     1      6.4-7.3    43.6-48.0k     $1.42-1.67
Opus light     3    3    3     3     2      4.2-4.7    29.7-32.6k     $0.92-1.04
Opus both      3    3    3     3     3     11.3-13.0   78.2-86.5k     $2.52-2.81
Haiku both     3    2    3     3     3      7.7-10.9   96.1-127.7k    $0.14-0.42
Chain faults: two hype chains run backwards (euxyta, hgcc6g). One light chain has a lower half
that goes the same way as the top (dvr5c8). We then checked the direction on round one too:
all nine Opus and all three Haiku ride chains run the right way.
Grip, Haiku both: 6ja59s is 8% slow, because the bicycle is drawn 8% bigger than the road.
Painted (feathers, light with a direction on the bird, the bird's shadow on the road)?
- hype 0 of 3. Flat posters at sunset, with only a dark patch under the wheels. WRONG guess.
- light: 3 of 3 have the light and the shadow, and shaded but not textured feathers. So not
  painted by our rule either, but much closer, for about twice the price of line.
- reddit and both on Opus: 3 of 3 and 3 of 3.
Hype costs 3.2 times line: right on cost, wrong on looks.
Not planned, seen afterwards:
- All three hype pages run a whole day in 96 to 100 seconds: sunset, moon, a headlight that
  comes on, morning. We ran all 30 clocks to 85 seconds. No other page does it, not even the
  twelve whose prompts have the same sentence next to other requests.
- Two of the three throw a fish into the beak. The third has a chick in the basket and a bell.
- A scarf: 11 of the 12 Opus birds without the five facts wear one (10 red, 1 teal). None of
  the 6 with the facts do.
- Setting: a road by the sea on all 18 Opus pages.
Temp folders: the plan was a private /tmp for each run. This container no longer allows it, so
each run had its own temp folder instead. No log shows anyone opening another run's files.
