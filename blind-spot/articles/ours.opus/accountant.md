**Three I'd give almost anyone, so they're out:** compound interest, cognitive biases, and Bayes' theorem with medical tests.

# How can a number know it's wrong?

Suppose your 740 employees are numbered 0001 to 0740. Someone types 0421 instead of 0412. Both are real people, so the lookup works and the pay total still balances. The right amount goes to the wrong person.

**Pause:** what would have to be true of the numbers themselves for this typo to be visible?

## Attempt 1: add the digits
Put the last digit of the sum at the end: 0412 sums to 7, so it becomes 0412**7**. Changing any one digit shifts the sum by 1 to 9, so it always shows. But 0421 also sums to 7, so the swap slips through.

## Attempt 2: make position matter
Multiply the digits by 1, 3, 1, 3, then add whatever reaches the next multiple of 10. ISBN-13 book numbers use the same alternating weights.

- 0412: 0 + 12 + 1 + 6 = 19, check digit **1**
- 0421: 0 + 12 + 2 + 3 = 17, check digit **3**

The swap is caught. Now try 0416 and 0461: both give **9**. Swapping neighbours changes the total by twice their difference, so digits 5 apart shift it by exactly 10, which is invisible.

**Pause:** would a weight of 2 instead of 3 help? Test it by changing a single 1 to a 6.

## The principle
A check digit adds no information about the employee. It makes most possible numbers *invalid*, so a mistake has somewhere to land that isn't a person. Richard Hamming formalised this as distance: if valid codes differ in at least two places, any single error is detectable; with three, it is correctable.

Miss Marple works similarly: an oddity stands out only because she knows the village pattern.

The limit is that a valid number can still be the wrong person's.

## Sources
I'm linking these from memory and haven't opened them today:
- [Hamming's 1950 paper](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x): distance, detection and correction
- [Luhn's patent](https://patents.google.com/patent/US2950048A/en): an early check-digit device
- [ISBN Users' Manual](https://www.isbn-international.org/content/isbn-users-manual): the 1 and 3 weights

## Your three questions
Use the 1, 3, 1, 3 scheme for the first two.

1. What is the check digit for 0528?
2. Which swap goes undetected: 0528 to 0582, or 0527 to 0572?
3. A company issues every number from 00000 to 99999. How many single-digit typos can be detected from the number alone?

Send me your answers with a line of reasoning, and I'll set the next level from them. I can't send articles on my own from here, so just message me each day for the next one.
