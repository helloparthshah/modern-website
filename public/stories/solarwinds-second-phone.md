---
date: 12/24/2026
batch: 2
title: The Second Phone
tags:
- Espionage
- "2020"
- Famous
authors:
  - Compiled with Claude
image: /images/stories/solarwinds-second-phone.svg
description: A security firm noticed one employee with two phones. Pulling on that thread exposed a breach of the United States government.
---
**First clue:** In November 2020, the security company FireEye got a routine alert. An employee's account had just registered a second phone for login codes. Someone called the employee to ask. It wasn't theirs.

**The trace:** The intruder was logging in with real passwords and leaving almost nothing behind. More than 100 people worked on finding the way in. The earliest trace always led to one server running Orion, a network monitoring tool from SolarWinds. With no other explanation left, the team took the software itself apart. Inside a genuine, signed update they found thousands of lines of code that did not belong.

**The mistake:** To keep access, the spies had to add a phone of their own. That created a small, visible event tied to a real person, and somebody checked it with that person.

**The outcome:** FireEye told SolarWinds on December 12, 2020, and the public a day later. Around 18,000 customers had downloaded a tainted update, though far fewer were actually broken into. The Treasury and Commerce departments were among them. The United States blamed Russia's foreign intelligence service in 2021. No one has stood trial for the break-in.

**Disputed:** Russia denies it. Blame inside the company was fought over too: American regulators sued SolarWinds and its security chief, then dropped the case in November 2025.

**Lesson:** Ask the person. A log can say an account added a phone, but only its owner can say "that wasn't me." One short call did what the expensive tools had not.

Sources:

- [Dark Reading on the alert that started it](https://www.darkreading.com/threat-intelligence/fireeyes-mandia-severity-zero-alert-led-to-discovery-of-solarwinds-attack/d/d-id/1339851)
- [Kevin Mandia's testimony to the Senate, 2021](https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-documents-os-kmandia-022321.pdf)
- [SEC notice dropping the SolarWinds case](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26423)
- [Wikipedia, 2020 United States federal government data breach](https://en.wikipedia.org/wiki/2020_United_States_federal_government_data_breach)
