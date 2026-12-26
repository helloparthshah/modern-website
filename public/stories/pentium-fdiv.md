---
date: 12/25/2026
batch: 4
title: The Professor Who Caught a Chip Lying
tags:
- Tech
- "1994"
- Famous
authors:
  - Compiled with Claude
image: /images/stories/pentium-fdiv.svg
description: A mathematician's sums came out slightly wrong. He blamed everything else before he blamed the processor.
---
**First clue:** In 1994, Thomas Nicely, a mathematics professor in Virginia, was adding up fractions made from pairs of prime numbers. He ran the same work on different computers as a check. The new machine, with an Intel Pentium chip, disagreed with the older one by far more than rounding could explain.

**The trace:** Nicely assumed the fault was his. He cut the problem in half again and again until one number was left: 824,633,702,441. Dividing 1 by it gave the wrong answer. Then he removed suspects one at a time. He turned off compiler settings, tried other programs and tested other computers. Older chips were right. Three different Pentiums were wrong, including one in an office supply store.

**The mistake:** The Pentium divided quickly by looking up steps in a built-in table, and some entries were missing. Intel had already found the flaw in its own tests but told no customers. Nicely called on October 24 and got no real answer. Six days later he emailed other users, and one posted the message online.

**The outcome:** Intel first offered new chips only to people who could show that they needed one. After weeks of bad press, it agreed in December to replace any flawed chip on request. The bill was $475 million.

**Disputed:** Intel said a typical user would see an error once in 27,000 years. IBM said it could be every few days. Later analysis finds IBM's examples contrived. Intel blamed five missing entries, but an engineer who studied the chip in 2024 counted 16, of which only five cause errors.

**Lesson:** Change one thing at a time, and write down what you ruled out. That list is what makes people believe you.

Sources:

- [Thomas Nicely's own account](https://faculty.lynchburg.edu/~nicely/pentbug/pentbug.html)
- [Ken Shirriff's study of the chip, 2024](https://righto.com/2024/12/this-die-photo-of-pentium-shows.html)
- [Cleve Moler of MathWorks, who took part](https://blogs.mathworks.com/cleve/?p=589)
- [Wikipedia, Pentium FDIV bug](https://en.wikipedia.org/wiki/Pentium_FDIV_bug)
