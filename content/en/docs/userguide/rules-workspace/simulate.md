---
title: "Test which rules and users match"
linkTitle: "Run a simulation"
description: "Reproduce a case without submitting it. Change one value and compare the rules, people and warnings."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Rules", "Simulation", "Testing", "Troubleshooting"]
preview_image: simulate.png
weight: 7
group: 3
---

Use **Test rules → Simulate Message Entry** to check active, saved rules. Running a simulation does not register a case, assign work or send notifications. The simulator cannot see changes that are still open in an unsaved editor.

## Try the high-priority message

1. In **Simulation criteria**, choose **Extra case handlers** under **Rule type**. Select this first because changing it clears the other criteria.
2. Choose **Message** as **Case type**, then **High** as **Priority**. If your rule also specifies a form, department or category, supply those values as well.
3. Choose **Run simulation**. Find the rule by name and check the matching users.
4. Change only the priority to **Low** and run it again. The high-priority rule should disappear if you saved it as described in [your first rule](../first-rule/).

![Simulation criteria showing Extra case handlers, Message and High](simulate.png "A blank criterion in the simulator can leave a required condition unmet. Use the same values a real report would contain.")

## Trace a missing match {#orders}

In the demo, the existing rule *Bestillingsansvarlig* identifies an early case handler for orders. To try the same comparison in your organization, pick a saved rule that names both a form and a department.

**First test.** Select **Early case handlers**, **Message** and the *Ordering* form. Leave **Department** empty and run the test.

![Zero matching rules, zero matching users and zero warnings](empty.png "The demo returned no matches. Zero warnings does not mean that all the conditions were supplied.")

**Second test.** Keep the same form and choose *Demokommune* in **Department**. Check **Message** is selected and run the simulation again.

![Ordering form and Demokommune department in the early case handler test](order.png "Use the department where the case is registered. The department was the missing condition.")

![One matching rule, one matching user and no warnings](result.png "After adding the department the test found one rule and one user. Your own data will give different counts.")

## Read the results

| Result | What to look for |
| --- | --- |
| **Matching rules** | Find the intended rule by name. Open it to compare the values behind the **Conditions** column. |
| **Matching users** | Check the person and the rule that produced the row. The same person can appear through several rules. |
| **Rule warnings** | Review flagged references in the rule list. An old form, department or user may need attention. |

A condition marked **not evaluated** was outside the rule's criteria. When testing a [starting status](../initial-status/), check the status itself. When testing escalation, the department hierarchy can supply a person even if there is no matching escalation rule.
