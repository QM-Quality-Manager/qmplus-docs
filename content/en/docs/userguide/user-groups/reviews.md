---
title: "Choose participants for a hearing or audit"
linkTitle: "Hearings and audits"
description: "Preview a group, decide who should participate and check email notifications before creating the case."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User groups","Documents","Membership","Hearings","Audits"]
preview_image: "hearings-dialog.png"
weight: 6
group: 1
---

## Start from a document case {#start}

Open the document case for *Safety procedures* in [Cases → Documents](https://qmplus.app/module/case/document). Work with the latest version. Choose the action that matches your task.

| To do this | Open |
| --- | --- |
| Gather feedback on a proposed procedure | **Hearing → New hearing** |
| Start a formal review of the document | **Audit → New audit** |

![Hearing tab with the New hearing button and current hearing status](hearings.png "If a hearing is already active, open it to follow the discussion.")

The new action depends on the corresponding workflow and whether a review of that kind is already active. If the tab is missing, check your case access and the document’s workflow with its administrator.

## Choose and preview one group {#preview}

1. Enter a title and, if helpful, a description. Check the target department, case handler and approver. These assignments are separate from the participants.
2. In the participant area choose **Select user group**. Search for *Safety coordinators* and check the description. If the tab is missing, check whether there is an active group available from your current department.
3. Choose **Preview**. Check the group name, criteria and **Selected Users**. Load more names when offered. Close the preview to return to the form.
4. To choose people individually, switch to **Select users** and select them there. Only the active participant tab supplies the list. The two tabs do not combine.

![Hearing form with Safety coordinators selected and the email option checked](hearings-dialog.png "Check the selected participant tab and the email option before creating the case.")

![Group preview with the coordinator type and department above the two matching users](preview.png "The preview lists current members. A group administrator appears only if they also qualify as a member.")

## When the recipient list must be exact {#recipients}

**Preview shows group membership. The participant list can differ.** When creating a hearing or audit, QM+ copies the named users or looks up people from the query. A query combining department and user type looks for that type in that department when choosing participants. The [group preview](../query/#match) can match them across two assignments.

For example, someone employed at North School who coordinates safety only at South School may appear in the preview for North School but be left out of the hearing. Conversely, when both user type and permission are selected, the participant lookup can include someone with the selected type who lacks the specified permission.

For a fixed audience, use **Select users** and check the names before you create the case. Adding someone to a hearing or audit does not make them a member of a folder group. Check [document access](../access/) separately.

## Check the notification and create {#send}

**Send participants email notification** is checked initially. Review it before choosing **Create**. If you only wanted to inspect the group, choose **Cancel**. For an audit, check the case handler as well. If you leave it empty, QM+ checks the person responsible for the audit before using case handler rules.

![Audit form with the handler guidance and participant group](audits-dialog.png "An audit uses the same group picker and has its own case handler settings.")

Open the new case and verify the participants. If a team member changes later, review the participants in the case itself. Editing the group does not update a hearing or audit already created.
