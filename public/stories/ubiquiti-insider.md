---
date: 12/24/2026
batch: 2
title: The Investigator Who Was the Thief
tags:
- Insider
- "2020"
- Lesser known
authors:
  - Compiled with Claude
image: /images/stories/ubiquiti-insider.svg
description: A company put a senior engineer on the team hunting a hacker. The hacker was the engineer.
---
**First clue:** In December 2020, a technology company found that someone had copied gigabytes of its private data. A ransom note arrived in January asking for 50 bitcoin, then worth about $1.9 million. The company refused to pay and put together a team to investigate. One of its members was a senior engineer named Nickolas Sharp.

**The trace:** The thief had used a real administrator's access, hidden behind a VPN service called Surfshark. He had shortened how long logs were kept and renamed sessions so that coworkers would look guilty. But the connection records still held one address that was not the VPN's.

**The mistake:** While the files were copying, the internet at Sharp's home in Portland, Oregon, went down for a moment. When it came back, the VPN did not cover him at first, and his home address landed in the logs.

**The outcome:** The FBI searched his home in March 2021. He said he had never used Surfshark, but PayPal records showed he had bought it months earlier. He then posed as a whistleblower and fed reporters a false story, and the company's shares fell about 20 percent. He pleaded guilty in 2023 and was sentenced to six years, with about $1.6 million to repay.

**Disputed:** Sharp told the court it had begun as an "unsanctioned security drill." The judge did not accept that. Court papers never name the company, but the press identified it as Ubiquiti.

**Lesson:** Look for the one record that breaks the pattern. A hundred hidden connections tell you less than the single one that slipped.

Sources:

- [Department of Justice on the guilty plea, 2023](https://www.justice.gov/usao-sdny/pr/former-employee-technology-company-pleads-guilty-stealing-confidential-data-and)
- [Department of Justice on the sentence, 2023](https://www.justice.gov/usao-sdny/pr/former-employee-technology-company-sentenced-six-years-prison-stealing-confidential)
- [SecurityWeek on the sentence](https://www.securityweek.com/former-ubiquiti-employee-who-posed-as-hacker-sentenced-to-prison/)
- [Bloomberg Law on the security drill claim](https://news.bloomberglaw.com/white-collar-and-criminal-law/engineer-gets-6-years-after-saying-his-theft-made-ubiquiti-safer)
