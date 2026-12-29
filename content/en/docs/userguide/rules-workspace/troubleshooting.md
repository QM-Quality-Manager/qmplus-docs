---
title: "Troubleshoot unexpected results"
linkTitle: "Troubleshooting"
description: "Work out why a rule is missing, a person appears twice or a change did not take effect."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Rules", "Troubleshooting", "Simulation", "Case handling"]
preview_image: empty.png
weight: 9
group: 3
---

Start with one case you understand. Write down its case type, form, department, category and priority. Identify the specific rule and person you expected to see. Change one value at a time.

## The rule is missing or unavailable

| Symptom | Check first |
| --- | --- |
| The create button is missing | Switch from **Test rules** to **Workflow rules** or **Notification rules**. |
| A rule is missing from the list | Clear the filters, then choose **All**. Check the other tab if it sends a notification. |
| **Rule type** is grey or the choice is missing | Select **Case type** first. **Approve action** is available for **Action**. The status override is available for **Message**. |
| An overdue option appears only in testing | The notification editor offers creation and closure. An option in the simulator alone does not establish that you can create that rule. |
| A saved rule has a warning | Open it and check the referenced users, departments, forms, category groups and priorities. Replace any obsolete selections and test again. |

## The test returns unexpected people

**No results.** Check that the rule is active and the selected event matches. Fill in every property the rule specifies. Try the [two order-form tests](../simulate/#orders). For a handler or recipient rule, also check that the named user is active.

**Too many results.** Open each matching rule and compare its filters. A rule with no department filter can match several departments. The same person can appear on multiple rows. Compare the rule names before removing anyone.

**Right person in the test, missing on the form.** Check the case-handler field on the actual form. [Early and extra handlers](../rule-types/) can be offered at different stages.

**Right recipient, no notice.** Confirm the event on the real case and check the recipient's notification settings. A simulation sends nothing.

## Save did not confirm the change {#status}

For a handler or notification rule, check the title, case type, rule type and at least one selected user. Review any other title languages you added. A role on its own leaves **Users** empty.

For a **category-based starting status**, check the published form, its workflow, the selected status and at least one individual category. The editor can check for users even when this particular screen has no **Users** field. If saving gives no confirmation, note the selections before leaving. Reopen the rule list and verify the saved values. If the change is missing, report the form, status and category to support. Leave unrelated user assignments unchanged.
