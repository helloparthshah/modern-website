---
date: 12/24/2026
title: The Half-Second That Saved Linux
tags:
- Supply chain
- "2024"
- Unsolved
authors:
  - Compiled with Claude
image: /images/stories/xz-backdoor.svg
description: A login took 0.8 seconds instead of 0.3. One engineer wanted to know why.
---
**First clue:** In March 2024, software engineer Andres Freund noticed that remote logins to his Debian Linux system were slow. They took about 0.8 seconds instead of 0.3 and used too much processor time. A memory-checking tool was also throwing odd errors.

**The trace:** Freund followed the wasted time into a small compression library called xz, which almost every Linux system carries. Inside the two newest releases he found a hidden backdoor to the login service. The harmful code was disguised as test files. The script that switched it on was only in the packaged downloads, not in the public source code where reviewers would look.

**The mistake:** The backdoor was clever but slow, and it caused errors. A second version tried to hide those errors, but the delay was still there.

**The outcome:** Freund warned the world on March 29, 2024. Linux distributions quickly pulled the bad versions, which had only reached test editions such as Debian's unstable branch and the Fedora 40 beta. The code came from "Jia Tan", a volunteer who had spent more than two years earning trust. Other accounts, now thought to be fake, had pressed the project's maintainer to accept help.

**Disputed:** Nobody knows who Jia Tan is. Some experts suspect a government team because of the patience involved, and one has named a Russian group, but no proof has been made public. We found no record of any arrest or charge.

**Lesson:** Be curious about small things that got worse. "Why is this slower than yesterday?" is a real investigative question.

Sources:

- [Andres Freund's original warning on oss-security, 2024](https://openwall.com/lists/oss-security/2024/03/29/4)
- [Russ Cox, Timeline of the xz open source attack](https://research.swtch.com/xz-timeline)
- [CyberScoop on what the case says about open source, 2024](https://cyberscoop.com/xz-utils-open-source/)
- [Wikipedia, XZ Utils backdoor](https://en.wikipedia.org/wiki/XZ_Utils_backdoor)
