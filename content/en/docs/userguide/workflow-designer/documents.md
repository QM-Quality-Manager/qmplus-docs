---
title: "Configure a document workflow"
linkTitle: "Document workflows"
description: "Choose where new documents appear, what authors can do and how publication affects the workflow status."
date: 2026-12-28
lastmod: 2026-12-28
last_reviewed: "2026-12-28"
tags: ["Workflow designer", "Document workflows", "Templates", "Publishing"]
preview_image: document-actions.png
weight: 11
group: 2
---

## Start a separate workflow

For a school procedure, use *Draft → In review → Published*. Create a new workflow with **Case type → Document**, or open an existing document workflow. The **Templates** tab appears.

Create the statuses in **Open**, **In progress** and **Closed** respectively. Add *Send for review* and *Publish* as transitions. Check the start and close selections in **General**. A name such as *Publish* describes the transition. Also check the publishing options below.

## Choose a position and document type

Under **Templates → Default Document Positions**, choose **Add position**. Set the department, folder, visibility and access for new documents. Add more positions if the document should appear in several places.

![Default Document Positions with Add position](positions.png "Choose where new documents using this workflow should appear.")

Choose a **Default Document Type**, for example **Wordprocessor** for authors who write the procedure in QM+.

![Document Defaults with the document type selector](default-type.png "The type is preselected when someone creates a document.")

## Decide what happens to comments and edits

![Review, change tracking and DOCX export options](review.png "These settings apply to Wordprocessor documents.")

- **Track Changes On By Default** enables tracking on new documents.
- **Require Review Resolution Before Publishing** requires authors to resolve comments and accept or reject changes before publication.
- **Remove review information when publishing** strips embedded comments and tracked changes from the published copy. Previous versions and approval history remain.
- If you choose to accept changes and remove comments automatically, inserted text stays and deleted text is removed. A requirement to complete the review takes precedence.
- **Enable Controlled DOCX Export** allows export with a metadata and change log template.

## Configure the document overview

In **General → Document metadata**, choose whether to show external links and notes. Hiding them retains the stored content.

![Document metadata switches for links and notes](metadata.png "You can change visibility without deleting existing links or notes.")

Under **Document Actions**, review direct publishing, the order of the save buttons and which actions appear in the overview.

![Document Actions with direct publishing, save buttons and return to start](document-actions.png "The preview shows the order. The last save button is the primary action.")

- **Allow direct publishing** makes **Save and publish** available in the document overview and process editor. With this off, users can save drafts from those editors.
- **Return to start status when closed** determines whether the process returns to the start or stays at the close status after publication. The document is published either way.
- For hearings and audits, check both the buttons and the [associated workflows](../linked-workflows/#documents).

Save and create a test document. Check its type, folder and available actions. Pay particular attention to which save action is highlighted for authors.
