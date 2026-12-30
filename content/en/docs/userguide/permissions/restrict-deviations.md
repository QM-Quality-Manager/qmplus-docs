---
title: "Restrict new deviations to a team"
linkTitle: "Restrict new deviations"
description: "Put a custom role on a form and a user type. Choose who can report, then test who can find the message and open the resulting case."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Deviations","Custom permissions","User-defined roles","Form access","Entry permissions","User types","Case handling"]
preview_image: "form-roles.png"
audience: "admin"
tutorial: true
weight: 5
group: 1
search_terms: ["Restrict new deviations", "Restricted deviations"]
---

Sam and Alex normally handle the same department’s deviations. A new form, *Report a deviation*, is for a smaller team. Sam belongs to that team. Alex should still handle ordinary deviations but should be unable to open the new team’s cases.

Use **one custom role**, *Restricted deviations*, in the form and on the [*Deviation team* user type](../../user-types/create/). The form sets the access requirement. The user type gives team members the matching role. Keep the team’s usual system permissions for finding and processing messages.

## Decide who should be able to report {#choose}

| Who can report? | On the form | On new reports |
| --- | --- | --- |
| Team members only | Select *Restricted deviations*. | Turn on the switch and select *Restricted deviations*. |
| Other staff too | Keep the usual reporting access. | Turn on the switch and select *Restricted deviations*. |

In both setups, the team handles the deviations. The steps below start with a team-only form. For wider reporting, use the [staff setup](#staff).

## Create the role once {#role}

1. Open [Admin → Users & Departments → Permissions](https://qmplus.app/module/admin/user-management/permissions). Under **Custom permissions**, search for *Restricted deviations*. For an existing role, [check who already has it](../associations/) before reusing it.
2. Choose **Create** for a new role. Enter *Restricted deviations* under **Permission name**. For Norwegian, use *Skjermede avvik* on the same role.
3. Under **Department and Visibility**, choose the department. Use the small selector beside it to decide whether to include child departments.
4. Choose **Create New Permission** and find the role under **Active**. At this point the new role has no members.

![New permission named Restricted deviations with its visibility control beside the department](restricted-role.png "Visibility determines where the role is available. You will assign it to the team separately.")

## Set the role in both places on the form {#form}

Open [Forms](https://qmplus.app/module/admin/forms-hub/forms) and select *Report a deviation*. If you need a new form, [build the incident form](../../incident-forms/forms/) first. On **Overview**, scroll down to **Permissions**. The two **Configure permissions** buttons affect different things.

1. Next to **Form access roles**, choose **Configure permissions → Custom**. Select *Restricted deviations* and choose **Save (1 selected)**. This example starts with an empty list. On an existing form, review any other roles before changing who can report.
2. Under **Entry Permissions**, turn on **Add roles to form entries on creation**. This enables the lower button.
3. Beside **Custom roles for new entries**, choose **Configure permissions**. Select the same *Restricted deviations* role and save the selection.
4. Open **Custom** in the upper section. Check that the role appears there and below the switch. Choose **Save** in the header. Check the version and publication status in the forms list, then reopen the form.

![Restricted deviations shown under both Form access roles and Custom roles for new entries with the switch on](form-roles.png "For team-only submission, look for the same name twice. The upper role controls use of the form. The lower role goes on new reports.")

**What if the switch is off?** By default, new reports inherit the form’s access roles. Turning the switch on replaces that default with the lower list. If the switch is on and the list is empty, the form supplies no default role for the new report. Changing this setting does not rewrite the roles on earlier reports. Check an older case separately, since current form permissions can also affect who can open it.

## Give the role to the team {#type}

1. Open [User Types](https://qmplus.app/module/admin/user-management/usertypes) and select *Deviation team*. Check that everyone using this type should have the role. If only a subset should have it, [create a separate user type](../../user-types/create/).
2. In **Overview**, choose **Configure permissions → Custom**. Clear any previous search. Tick *Restricted deviations*. Keep the team’s existing system permissions.
3. Save the selection, then **Save** the user type. [Assign it to Sam in the right department](../../users/access/#assign). Leave Alex on the ordinary handler type.

![Restricted deviations ticked on the Custom tab of the user type with four roles selected overall](assign-role.png "The total includes the three system permissions from the user type tutorial and the new custom role.")

In [Permissions](https://qmplus.app/module/admin/user-management/permissions), open **Info** for *Restricted deviations*. In **Role associations**, check **Forms** for *New-entry role default* and, for team-only submission, *Form permission*. Check **User types** for *Deviation team*. Under **Users**, Sam should appear **Via user type**. Check Alex for a **Direct assignment** or another type granting the same role.

**Check the routing rule too.** Giving the team access does not assign a handler. If a matching [case handler rule](../../rules-workspace/rule-types/#roles) supplies its own roles, those can replace the form’s defaults. A rule with no roles keeps the inherited roles.

## Check the result with two handlers {#verify}

Use fictional data before entering anything sensitive. Have a third person with permission to submit send a **new** report called *Test A – loose handrail*. Record its number and case link after routing. A preview creates no message. Use an ordinary deviation, *Test B*, in the same department as a comparison.

Use two ordinary handlers who can both open *Test B*. Keep their department, system permissions and filters alike. Only Sam’s active type should include the custom role. Neither handler should be the reporter, a follower or covered by internal sharing.

| Check | Sam, with the role | Alex, without the role |
| --- | --- | --- |
| Open the form | Can report | Cannot use the team-only form. Can report in the staff setup if otherwise eligible. |
| Find *Test B* in [Archive → Messages](https://qmplus.app/module/case/message) and open it | Can open it | Can open it |
| Search for *Test A* by number | Should find the message | Should not find the message through ordinary handler access |
| Open the direct link to the routed case for *Test A* | Should open the case | Should be denied access |

If either person cannot open *Test B*, fix the [archive filters and department](../../case-handling/archive/) first. An empty search alone cannot prove that a case is protected.

## Let other staff report if needed {#staff}

If a teacher should report a deviation for Sam to handle, keep the teacher’s usual access in **Form access roles**. Leave *Restricted deviations* out of that section. Keep the switch on and the role selected in **Entry Permissions**. Save the form. Try it with a reporter outside the team and check separately what that person can see of their own report.

![Form with no extra role in the upper section and Restricted deviations selected for new entries](entry-only.png "Here the form has no additional role requirement. Ordinary form and department permissions still apply. The team role appears only below the switch.")

[Give the role to the team](#type) and [run the two-handler check](#verify) with a new report from the teacher.

## When access differs from the table {#troubleshoot}

- **Sam cannot open the case.** Check the active type, department, form access roles, [case filters](../../user-types/filters/#cases) and every role on the case. Ordinary handlers need all the roles required by the case.
- **The result changes after routing.** [Check which rule matched](../../rules-workspace/simulate/), inspect its roles and repeat the test with a fresh report.
- **Alex sees a message or attachment.** Check whether Alex submitted the report, someone submitted it on Alex’s behalf, or Alex follows the case. Internal sharing can also give access within the relevant departments. Review [See all messages · 57](../../../references/permissions/#role-57) and [See other users cases · 88](../../../references/permissions/#role-88). The archive, original message and full case have separate access checks. Test the case link as well. A QM+ superadministrator can bypass the case role check.
- **Someone leaves the team.** Check [all sources of the role](../associations/#users) on their profile, including direct assignments. Removing it from the shared user type affects the whole team. [Deactivating the role](../custom/#status) leaves existing content restrictions in place.

[Why can a teacher report a deviation while a smaller team handles it?](../../../explanation/form-and-case-access/) [Compare the switch settings](../../../references/custom_permissions/#overview).
