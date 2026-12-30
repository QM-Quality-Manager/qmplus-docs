---
title: "Build a health and safety deviation form"
linkTitle: "Health and safety deviations"
description: "Build a form for unsafe conditions, near misses and injuries. Add a follow-up question for near misses, test the answers and check who receives the case."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Forms", "Health and safety", "Deviations", "Near miss", "Unsafe condition", "Incident reporting", "Dependencies"]
search_terms: ["HMS", "HSE", "workplace safety", "safety incident", "near accident", "report a hazard"]
preview_image: "hse-near-miss.png"
audience: "admin"
tutorial: true
weight: 10
group: 3
---

A colleague sees a carton sticking out over a stockroom aisle. Later, a carton falls just after someone walks past. Build one form that can record either observation. For the near miss, ask **What could have happened?** as a separate question so the reader can distinguish what happened from the possible consequences.

## Give the reporter three choices {#choices}

In [Admin → Forms & Data → Categories](https://qmplus.app/module/admin/forms-hub/categories), look for an existing group with suitable choices. To make the example, choose **Create**, name the group *What are you reporting?*, select **Single choice** and set its department and visibility. Add the three answers as [categories](../categories/) and save.

| Answer | Example for this form |
| --- | --- |
| Unsafe condition | A carton sticks out over the aisle. |
| Near miss | A carton fell and narrowly missed a colleague. |
| Injury | A colleague was hurt when a carton fell. |

These are example reporting choices. Use the terms and reporting procedures your organization has adopted. A single-choice question records one main event type. If you also need a cause, give it a separate group.

## Create the form and choose who can report {#setup}

1. Open [Forms](https://qmplus.app/module/admin/forms-hub/forms) and choose **Create**. In **Overview**, enter *Report a health and safety deviation*. Check the button text and the selected languages. Use a short description such as *Tell us where and when it happened, what you observed and what has already been done.*
2. Choose the [form type](../form-types/) that uses your incident workflow. We use *Health and safety*. Select this before editing fields because changing the type can reload the template. Set the department and check availability on the web and mobile.
3. Choose the **Anonymity** setting that matches your reporting process. This example uses **Not anonymous**. Ask for the facts the handler needs. Avoid unnecessary personal details in free text or attachments.
4. If staff should report and a smaller team should handle the cases, keep staff access under **Form access roles**. Follow [the team role example](../../permissions/restrict-deviations/#staff) to set **Entry Permissions** for new reports and check the matching user type. A field condition only changes which question appears.

## Arrange the questions {#layout}

Open **Layout** and select the two-column icon. Name the columns *Time, place and type* and *Event and response*. Reuse the occurrence date and main description from the template. Drag them into position. To add other fields, choose **Add field to form → Add Existing Field or Category group**.

| Field | How to set it up |
| --- | --- |
| When did it happen? | Rename **Occurrence Date/Time**. Make it mandatory. Use the time of the event even when the report is entered later. |
| Exact location | Mandatory **Text field**. Ask for building, room or aisle and a reference such as a shelf number. |
| What are you reporting? | Add the **Category group** and include all three answers. Save the selection. Use **⋮ → Edit** on the group in the layout to choose **Radio buttons** and **Mandatory**. |
| What happened? | Rename the main description. Make it mandatory and ask for the sequence of events in the reporter’s own words. |
| What could have happened? | Add a mandatory **Text field**. The condition below shows it only for a near miss. |
| Immediate action taken | Optional **Text field** for what someone has already done, such as informing the shift lead. |
| Photo or sketch | Optional **File**. A reporter without a picture can still complete the form. |

![Health and safety form layout with time, location and event type on the left and four response fields on the right](hse-design.png "Place the first three questions on the left. Keep the factual description and the possible consequence in separate fields on the right.")

For each text field, use **⋮ → Edit**. Under **Label** and **Instructions**, enter the question and a short prompt. Select **Mandatory** as indicated above. Check **Visible on mobile** for mobile reporters. Leave **Only visible for case handler** off for these questions. Choose **Save changes** in the field panel.

![Settings for the question What could have happened with a prompt to describe the possible outcome without naming anyone](hse-field.png "The field is mandatory when shown. Set the condition in Dependencies.")

## Ask about possible consequences for a near miss {#condition}

1. Choose **Dependencies → Fields → Add Field**. In **Select Form Field**, select *What could have happened?* and choose **Create**. If the question is already listed, edit its row.
2. Select the pencil beside **Field**, then **Add dependency**. In **Category**, select *Near miss* from *What are you reporting?*. Choose the answer itself. Leave the other answers unselected.
3. Choose **And** for this one condition and select **Create**. Check the answer and group in the row, then choose **Save changes**.

![Dependency linking What could have happened to Near miss in the event type group](hse-condition.png "The heading names the question that will appear. The row names the answer that makes it appear.")

## Compare two reports from the same aisle {#test}

Choose the eye icon and **During registration**. In this preview, **Register** checks the answers without sending a report or uploading a file.

### Report an unsafe condition {#unsafe}

Check the date and time. Enter *Stockroom, aisle B, shelf 3* and select **Unsafe condition**. Enter *A carton is sticking out over the aisle.* Under **Immediate action taken**, enter *The shift lead was informed.* Leave the file empty and choose **Register**. The form should validate without asking what could have happened.

![Valid preview for an unsafe condition with no potential consequence question or attachment](hse-unsafe.png "The description goes straight to Immediate action taken. No photo is needed for this example.")

### Change the report to a near miss {#near-miss}

1. Keep the location and choose **Near miss**. Replace the description with *A carton fell into the aisle just after a colleague walked past.*
2. Leave **What could have happened?** empty and choose **Register**. Check that the warning appears beside this question.
3. Enter *The carton could have hit the colleague.* Choose **Register** again. The preview should now confirm that the form is valid.
4. Switch back to **Unsafe condition**. The extra question should disappear. If it stays visible, check which category the dependency uses. If it never appeared, check the selected group and field visibility.

![Valid near miss preview showing the fallen carton and a separate answer describing who it could have hit](hse-near-miss.png "The handler can read the event, the possible consequence and the action already taken separately.")

## Check the handover to the safety team {#save}

1. Compare **During case handling** with **During registration**. Check that the handler can distinguish the location, actual event, possible consequence and immediate action.
2. In the editor, check **Processing** for deadlines and **Notifications** for events. Choose **Save** in the header. Check the saved version and publication status in the forms list.
3. [Simulate the handler rule](../../rules-workspace/simulate/) using the form, reporting department and the same category where applicable. If nobody matches, check the department and the rule’s criteria. A correct simulation tells you who matches. It does not confirm that the handler can open the saved case.
4. To check delivery and access, use fictional data and test recipients in a test environment. [Submit a test report](../../case-handling/register/), note the message number and have the intended handler open the case. If access is restricted, [compare two handlers](../../permissions/restrict-deviations/#verify). Preview does not test routing, notifications or permissions on a saved case.

For a repair order with incomplete documentation, use the [workshop final check](../workshop-quality/) instead.
