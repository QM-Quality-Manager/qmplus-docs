---
title: "Build a mandatory reading list for a school team"
linkTitle: "Create mandatory reading"
description: "As a leader, assign two procedures and one optional handbook to the right employees. Check the audience and set a seven-day deadline."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Reading lists", "School", "Team leader", "Required reading"]
search_terms: ["Build a reading list", "Spring reading", "Mandatory procedures"]
preview_image: "builder.png"
audience: "admin"
weight: 14
group: 4
tutorial: true
---

Kim leads North School. For the spring term, Alex and Sam need to read two procedures within a week. They should also be able to open the staff handbook without being chased for a third confirmation.

**Your target** is a preview with two readers and two required documents each. Use the same steps with your own published documents. If you are practising, stop at the impact check. Publishing a real list can assign work and trigger emails.

## 1. Create the spring list {#create}

Check the [leader permissions](../permissions/#test) for this department. Confirm that your three documents are available in their [published versions](../../document-lifecycle/read/).

1. Open **Admin → [Reading lists](https://qmplus.app/module/admin/reading-lists)**. Search for *Spring 2027* to avoid creating a second list.
2. Choose **Create reading list**. Name it *Mandatory reading – Spring 2027*. In the description write *Read the two procedures before the start of term.*
3. Select *North School*, limit visibility to that department and choose **Create reading list**. Kim is the content owner in this example.

![Create reading list for North School with a name and a short description](create.png "The department sets the list’s scope. The next steps decide which employees will receive it.")

## 2. Add the three documents {#content}

Choose **Add section**, enter the first heading below and confirm. Use **Documents** inside that section to select its published procedure. Repeat for the other two rows.

| Section | Document | Required reading |
| --- | --- | --- |
| Emergency preparedness | Evacuation procedure | Yes |
| Health and safety | Reporting accidents and near misses | Yes |
| Additional information | Employee handbook | No |

Choose **Edit** beside the handbook, clear **Required reading** and choose **Done**. Check the two procedures in the same way, keeping the checkbox selected. Drag the sections into the order shown and choose **Save draft**.

![Spring list with three named sections and the handbook marked optional](builder.png "Check the labels under the three titles. You should see two required items and one optional item.")

## 3. Select the employees at this school {#readers}

1. Open **Choose readers → Advanced matching rules**. Under **Enrollment**, select **Dynamic** so future eligible employees can join.
2. Choose **Add recipient rule**. In the same rule, select *Employee* under **User types**, enable **Limit this rule by department** and select *North School* alone.
3. Leave **Everyone within list visibility** clear. Check that there is no separate rule for the whole school. Choose **Done**.

![One combined rule matching Employee and North School](audience.png "Alex and Sam have the Employee type at North School. Kim only has the leader type here.")

If Kim also appears, inspect each [recipient rule](../readers/#combine). A separate school-wide rule includes people who do not have the Employee type.

## 4. Set the deadline and reminders {#deadline}

Under **Reading deadline**, choose **Days after assignment** and enter **7** calendar days. With an assignment on 5 January, the due date is 12 January. In **More settings**, check the time zone, keep renewal for substantive changes and enable scheduled email follow-up at seven-day intervals for this example. Choose **Done** and save.

The reminder interval and deadline are separate. If the team prefers individual reminders, leave scheduled follow-up off and use [manual follow-up](../follow-up/#preview).

## 5. Check before publishing {#test}

Choose **Preview → Preview as a reader**. Select the school and Alex. Confirm all three titles and the two required labels. Repeat for Sam. Check that Kim falls outside this rule. If a reader sees fewer documents, [check access](../troubleshooting/#missing) before changing the audience.

Return to the content and select **Review & publish → Check reader impact**.

![Publication impact with Alex and Sam added and two required documents each](impact.png "For a new list each person goes from zero to two required documents. Four confirmations are expected in total.")

**Practice complete.** The preview should show Alex and Sam with two required documents each. If it differs, correct the draft and open the preview again. Leave the list unpublished. You can now [follow Alex in the screenshots](../employee/) or [read Kim’s report](../leader/). The draft creates no reading queue for them.

**For a real list**, choose **Publish** when the recipients and counts are correct. Open **Reading status** on the published row and [check the assignments after the next scan](../status/).
