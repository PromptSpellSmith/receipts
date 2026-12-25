# Day 1: Why a good check can be wrong most of the time

You run a check for suspicious payroll records: ghost employees, duplicates, wrong bank accounts. These figures are invented:

- 5 of your 740 records really are bad.
- The check flags 80% of bad records.
- It also wrongly flags 5% of good ones.

A record gets flagged. **How likely is it to be bad?** Write down a guess before reading on.

## Count records

| | Flagged | Not flagged | Total |
|---|---|---|---|
| Bad | 4 | 1 | 5 |
| Good | about 37 | about 698 | 735 |

About 41 records are flagged and only 4 are bad, so the answer is **roughly 10%**.

If you guessed around 80%, you swapped two questions:

- Of the bad records, how many get flagged? 80%.
- Of the flagged records, how many are bad? About 10%.

They share a numerator (4) but not a denominator (5 versus 41). *Where else in your work could someone quote a percentage with the wrong denominator?*

## You're in good company

In a [1978 study](https://doi.org/10.1056/NEJM197811022991808), staff and students at Harvard teaching hospitals got a similar question about a medical test. The most common answer was 95%; the intended answer was about 2%. [Gigerenzer and Hoffrage (1995)](https://doi.org/10.1037/0033-295X.102.4.684) found that people reason better with counts than with percentages, which is why I used a table.

The starting rate, 5 in 740, is the **base rate**. Updating it with evidence is [Bayes' theorem](https://plato.stanford.edu/entries/bayes-theorem/).

## The Marple connection

Miss Marple compares suspects with people from St. Mary Mead. I read that as base-rate thinking: she asks how often this kind of person does this kind of thing, then weighs the clue. *When could her village mislead her?*

## Go one step further

Run a second check with the same accuracy on the 41 flagged records. About 3.2 bad and 1.8 good ones remain, so the chance rises to **about 63%**.

This works only if the checks make their mistakes independently. *If both look at shared bank accounts, what happens with a married couple on staff?*

## Your three questions

A new check covers 1,000 records, 10 of them bad. It catches 90% of bad records and wrongly flags 10% of good ones.

1. What percentage of flagged records are bad?
2. If 100 of the 1,000 were bad instead, what would that percentage be?
3. Back with 10 bad records, which raises the percentage more: catching 100% of bad records, or cutting false flags to 5%?

Send me your answers and your first guess, and I'll set the next difficulty from them. I can't start a chat myself, so message me each day for the next article. I cited the sources from memory without opening the links, so tell me if one fails.
