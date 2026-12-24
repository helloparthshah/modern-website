---
date: 12/24/2026
batch: 2
title: The Worm That Kept a Diary
tags:
- Infrastructure
- "2010"
- Famous
authors:
  - Compiled with Claude
image: /images/stories/stuxnet.svg
description: Computers in Iran kept rebooting. The file behind it was built to break machines, and it wrote down everywhere it had been.
---
**First clue:** In June 2010, a small antivirus firm in Belarus was asked why computers in Iran kept crashing and rebooting. Its analysts found a worm that used a hole in Windows nobody knew about. Its drivers were signed with certificates stolen from two real hardware companies, so Windows trusted them.

**The trace:** Researchers around the world took the code apart. It used four unknown Windows flaws, yet did almost nothing on an ordinary PC. It was hunting for one setup: Siemens software driving the kind of motors that spin uranium centrifuges. There it changed their speed while showing operators normal readings. Better still, each copy kept a log of the machines it had passed through. Symantec followed those logs back to five companies in Iran, the first infected in June 2009.

**The mistake:** It spread too well. A weapon meant for one plant reached machines all over the world, and one of those kept crashing in front of someone who asked for help.

**The outcome:** One outside estimate says up to 1,000 centrifuges at Natanz were destroyed. Nobody has been charged with building it. In 2012 The New York Times reported that it was a joint United States and Israeli operation. Neither government has officially claimed it.

**Disputed:** How it got out. Some officials blamed a programming error that let it escape from Natanz. The logs suggest it started at outside companies and traveled in. The real damage is also unclear.

**Lesson:** Check whether the evidence keeps its own records. Malware can carry a travel history its author forgot about, or never expected you to read.

Sources:

- [IEEE Spectrum, The Real Story of Stuxnet](https://spectrum.ieee.org/the-real-story-of-stuxnet)
- [Virus Bulletin on the first five targets, 2014](https://www.virusbulletin.com/blog/2014/11/stuxnet-infected-natanz-plant-carefully-selected-targets-rather-escape-it/)
- [Kim Zetter on how the worm was found, excerpt](https://homepages.uc.edu/~thomam/Implications_IT/pdf/ch5/stuxnet.pdf)
- [Wikipedia, Stuxnet](https://en.wikipedia.org/wiki/Stuxnet)
