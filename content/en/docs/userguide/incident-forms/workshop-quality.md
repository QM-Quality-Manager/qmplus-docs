---
title: "Build a quality assurance form for a vehicle repair shop"
linkTitle: "Workshop final check"
description: "Build a final inspection form for a repair order. Record what was checked, ask for a correction when work is incomplete and test both outcomes."
date: "2026-12-30"
lastmod: "2026-12-30"
last_reviewed: "2026-12-30"
tags: ["Forms", "Quality assurance", "Vehicle repair shop", "Final inspection", "Work order", "Rework", "Dependencies"]
search_terms: ["garage", "vehicle repair", "quality control", "workshop checklist", "QA"]
preview_image: "garage-rework.png"
audience: "admin"
tutorial: true
weight: 9
group: 3
---

The rear door lock on vehicle *V-037* has been replaced. The work matches order *WO-4821*, but the technician cannot find the test record. Build a form that records both facts and asks **What must be corrected?** only when the inspector selects **Rework required**.

This example records the outcome of your workshop’s checks. Use your own inspection procedure to decide what to check and who can approve handover.

## Prepare three single-choice questions {#choices}

Open [Admin → Forms & Data → Categories](https://qmplus.app/module/admin/forms-hub/categories). Look for the groups below in the workshop’s department. If a group is missing, choose **Create**, enter its name, set **Single choice** and check department visibility. Add each answer as a category in the group and save. [See how to add categories](../categories/).

| Category group | Answers |
| --- | --- |
| Work matches the order | Yes, No |
| Checks documented | Yes, No |
| Final result | Passed, Rework required |

Use separate groups for the two yes/no questions. The inspector can then confirm the repair and still record a missing test. **Final result** is the inspector’s decision. The two answers do not calculate it automatically.

## Create the workshop form {#setup}

1. In [Forms](https://qmplus.app/module/admin/forms-hub/forms), choose **Create**. In **Overview**, name the form *Workshop final check*. Check the button text people will see when registering a message. Fill in the selected languages using the flag.
2. Select a [form type](../form-types/) connected to the workflow that handles workshop checks. We use *Workshop quality* as an example. Choose the type before arranging fields. Changing it can reload the template.
3. Choose the workshop department, check visibility and choose **Not anonymous** for this example. In the description, tell the inspector when to use the form. For example, *Complete one check per repair order before handover.*
4. Open **Layout**. Choose the two-column icon above the grid. Enter *Work order and checks* and *Result and follow-up* in the two column headings.

## Build the two columns {#layout}

Keep the template’s occurrence date and description. For additional fields, choose **Add field to form → Add Existing Field or Category group**. Pick **Text field**, **File** or **Category group**. For each group, select both answers and save the selection. Back on the grid, use **⋮ → Edit** on the group to choose **Radio buttons** and **Mandatory**. Drag each field to its position.

| Work order and checks | Result and follow-up |
| --- | --- |
| **Check date and time** · Rename the template’s **Occurrence Date/Time**. | **Final result** · Add the third category group. |
| **Work order number** · Text field. Keep letters and leading zeros. | **Work checked** · Rename the main description and ask what the technician verified. |
| **Vehicle ID** · Text field for the workshop’s vehicle reference. | **What must be corrected?** · Text field. Add the condition in the next step. |
| **Work matches the order** · Category group. | **Evidence** · Optional file for a test record or photo. |
| **Checks documented** · Category group. | |

![Workshop layout showing the work order and two checks on the left and the final result and correction note on the right](garage-design.png "Put the final result before the correction note. The inspector can see what triggered the question.")

For a text field, choose **⋮ → Edit**. Set **Label** and **Instructions**, then **Save changes**. For this example, make all the listed fields except *Evidence* **Mandatory**. Select **Visible on mobile** for fields technicians need on a phone. Keep **Only visible for case handler** off for questions the inspector answers.

![Text field settings for the required correction note with mobile visibility and instructions](garage-field.png "Ask for an action the next person can verify. Here the instruction reads “Describe the missing check or repair and how to verify it.”")

If a group is missing, check that it is active and visible in your current department. If the template includes other questions, check whether your workflow uses them before removing any from this form.

## Show the correction note only for rework {#condition}

1. Open **Dependencies → Fields → Add Field**. Under **Select Form Field**, pick *What must be corrected?* and choose **Create**. If the field is already listed, go straight to its pencil icon.
2. Select the pencil beside **Field**, then **Add dependency**. In **Category**, select the answer *Rework required* under *Final result*. Leave *Passed* unselected.
3. Choose **And** for this single condition, then **Create**. Check the row and choose **Save changes**.

![Dependency dialog for What must be corrected showing Rework required in the Final result group](garage-condition.png "Read the row across. The answer is Rework required, the group is Final result and the condition is And.")

## Test the same repair twice {#test}

Use the eye icon in the header and choose **During registration**. In this preview, **Register** validates the answers without creating a message or uploading a file.

1. Enter *WO-4821* and *V-037*. Check the date and time. For *Work checked*, enter *Rear door lock replaced. Check recorded.* Select **Yes** for both checks and **Passed**. The correction question should be absent. Choose **Register** and look for the valid preview confirmation.
2. Change **Checks documented** to **No**. Update the description to *Rear door lock replaced. Test record missing.* Choose **Rework required**. Leave the new question blank and select **Register**. It should show **Required field**.

   ![Preview of a failed workshop check with Required field beside the empty correction question](garage-required.png "The inspector has identified the missing record. The required note still needs to explain what to do next.")

3. Enter *Record the function check on WO-4821.* Choose **Register** again. The preview should now confirm that the form is valid. The result remains **Rework required**. The confirmation means the report is complete.
4. Switch back to **Passed** to check that the question disappears. If it stays visible, check that the dependency names the specific answer. If it never appears, check the question’s visibility and the selected category.

![Completed preview for WO-4821 showing the rework result, correction note and validation confirmation](garage-rework.png "The inspector can record a complete report even though the missing test record still needs follow-up.")

## Save and plan the recheck {#save}

Return to the editor and select **Save** in the header. Check the saved version and publication status in the forms list. Reopen it and confirm the condition is still present.

If a supervisor needs a task, [create a task template](../tasks/) with *Verify the correction against the work order*. Filter that task by *Rework required* and select the template in **Overview**. With fictional test reports and test recipients, check that only the rework case receives this task. Preview alone cannot show whether a task was created.

For a workplace hazard or near miss, use the [health and safety deviation form](../health-safety-deviation/) to record what happened and any immediate action.
