---
title: "Four examples from a school"
linkTitle: "Worked examples"
description: "Test different outcomes for the same reported fault to check that the workflow fits the work."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Examples", "Deviation reporting", "Actions", "Testing"]
preview_image: graph.png
weight: 14
group: 3
---

An employee reports a loose handrail. Use a fresh [test report](../use/) for each example. The extended workflow has five statuses, six transitions and one dialog.

## 1. The fault has already been fixed

The caretaker has tightened the handrail. No separate action is needed.

Choose *Start review*, then *Close case*. Neither transition should ask for a reason for rejection.

> **Expected path**
> New → In review → Closed.

## 2. Two employees reported the same fault

The first report is already being handled. You want to close the duplicate without counting it as a completed repair.

Choose *Reject*. First try **Cancel**. The status should still be *New*. Choose *Reject* again, identify the report being followed up and complete the transition. [Set up the dialog](../dialogs/).

> **Expected path**
> New → Rejected. The original report continues separately.

## 3. A repair needs to be arranged

The facilities team will repair the handrail. The school wants to inspect the result.

1. Choose *Start review → Plan action*.
2. Check that the message is in *Action pending* and that a separate action has been created in its initial status, *Nytt tiltak* in the demo.
3. Close the action when the repair is done. With **Keep as reference only**, the message remains in *Action pending*.
4. Inspect the work and select *Action completed* on the message.

> **Expected path**
> New → In review → Action pending → Closed. If the report closed at step 3, check the [linked message setting](../linked-workflows/).

## 4. The fault returns

The handrail comes loose again after the case was closed.

Choose *Reopen* on the closed case. Look for *Plan action* and *Close case* in *In review*. Check that status history records both closure and reopening.

> **Expected path**
> Closed → In review. If the action is missing, [check the transition from Closed](../transitions/#reopen).

## Compare the results

Trace all four paths in **Diagram**. The diagram shows which routes exist. The test cases show which choices handlers actually get, which dialogs open and which notifications arrive.
