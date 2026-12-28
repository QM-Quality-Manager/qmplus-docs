# QM+ documentation

## Workflow designer guide

The guide helps an administrator build, check and maintain a workflow in QM+.
The two editions share 16 chapters and one worked example. A school receives a
report of a loose handrail. The case handler can investigate it, reject a duplicate,
order a repair, check the result and reopen a closed case.

The first edition was created and reviewed on **2026-12-28**. Each page carries
its own dates. The original review used the Norwegian and English designer in
Demokommune and a local source inspection. The example was assembled in an
unsaved workflow. Registration, real notifications and changes to existing
tenant workflows were outside that review.

### Where to work

| Material | Path |
| --- | --- |
| English pages | `content/en/docs/userguide/workflow-designer/` |
| Norwegian Bokmål pages | `content/no/docs/userguide/workflow-designer/` |
| Screenshot originals | `assets/images/workflow-designer/{en,no}/` |
| Landing page, chapter layout and image rendering | `layouts/workflow-designer/` |
| Guide styles | `assets/css/workflow-designer.css` |
| Crawler and social metadata | `layouts/partials/head/workflow-designer.html` |
| Language-specific search indexes | `layouts/partials/footer/script-footer.html` |

The landing page is `_index.md`. Its group names and short workflow diagram are
localized. Each chapter uses the same filename, `weight` (chapter number) and
`group` (zero-based section number) in both languages. Hugo pairs translations
by path. Relative chapter links work in both editions. Keep explicit fragment
IDs such as `#reopen` stable when changing a heading.

### Decide what needs another review

Use the last review of each chapter as a starting point. The initial local QM+
source reference was `7337afe2e9cbd70f6bea579fa41d190e6d6596eb`. The two locale
files also had local edits. This revision identifies the checkout. The
version running in Demokommune may differ. Compare the current application with the
screenshots and instructions as well as the source history.

From the sibling QM+ checkout, inspect changes since that reference with
`git log --oneline 7337afe2..HEAD -- frontend/main/js/src/Services/Workflow frontend/main/js/src/Services/WorkflowHub`.
Check local changes with `git status --short`. Look at these other areas as
appropriate. The paths in the table are relative to `frontend/main/js/src/`.

| What changed | Where to check | Chapters to revisit |
| --- | --- | --- |
| Navigation, language controls or saving | `Services/WorkflowHub`, `Services/Workflow/Listing`, `Services/Workflow/Overview` | 1–4, 13, 15 |
| Status groups, transitions, dialogs or diagram | `Services/Workflow/Overview/{TableTab,Sidebars,GraphTab}` | 3, 5–8, 12, 14–16 |
| Notifications, assignments or escalation | `Services/Workflow/Overview/NotificationSettingsTab`, `Services/FormsNewStateController/Builder/CaseSettingsPage` | 4, 9–10, 15 |
| Document defaults or publishing options | `Services/Workflow/Overview/{GeneralTab,TemplateOptionsTab}` | 11–12 |
| Form type selection or case handling | `Services/FormsType/Builder`, `Services/FormsNewStateController`, `Services/Cases` | 3, 7, 12–15 |
| Labels and terminology | `locals/en.ts`, `locals/no.ts` | Affected chapters and glossary |

Compare behavior with the workflow controllers under `src/main/` when a change
affects what happens after saving or submitting a case. Refresh the chapters
whose steps, labels, available options, outcomes or illustrations have changed.
Review the whole example if a change affects several paths. An old date alone
can prompt a check. Confirm the change before rewriting the page.

### Maintain the page metadata

- `date` records original creation in YYYY-MM-DD format. Preserve it when revising a page.
- `lastmod` records the most recent substantive edit to the page or its screenshots. Hugo uses it for the sitemap.
- `last_reviewed` records the most recent comparison with the product. Use a quoted ISO date. A review with no content changes can update this field alone. A site build does not count as a review.
- `title`, `linkTitle` and `description` explain the task in the reader's language. Write a specific description that also works in search results.
- `tags` contains localized topics, including the guide name. Reuse an existing topic where it fits. Hugo generates tag pages from these values.
- `preview_image` names a PNG in the matching language folder. The head template uses it for sharing and structured data.
- Update the landing page dates when its contents or review change. Keep the date history of chapters that were not affected.

### Write and illustrate the steps

Start with the administrator's goal, give the exact menu path, then describe
what the reader should see. Use bold for visible controls and italics for names
the reader enters. Follow the actual interface in each language. For example,
the English workflow list uses **Create** and the Norwegian list uses **Ny**.
The flag inside the designer selects the language for workflow content.

Use the authenticated demo tab provided for the task when available. Capture
the designer with fictional examples and keep names of real users, personal
data, session details and unrelated content out of the images. Unsaved new
workflows are useful for walkthroughs. In existing workflows, saving a side
panel can persist an item immediately. Restore the original view and language
after capture.

Use matching filenames and localized alt text and captions. For example,
`![Reject with its required reason](attach.png "Only Reject uses this dialog.")`
resolves to the image for the current language. The image template places
three numbered markers on `header.png` for the workspace chapter. Check their
positions when replacing the screenshot.

### Review locally

The project pins Hugo Extended in `package.json`. Check the package scripts and
hooks before running them. With the local dependencies present, use the existing
commands from the documentation repository.

```sh
./node_modules/.bin/markdownlint-cli2 "AGENTS.md" "content/{no,en}/docs/userguide/workflow-designer/*.md"
./node_modules/.bin/stylelint assets/css/workflow-designer.css
./node_modules/.bin/hugo/hugo server --bind 127.0.0.1 --port 1387 --baseURL http://127.0.0.1:1387/ --disableFastRender --noHTTPCache
```

Open `/docs/userguide/workflow-designer/` and
`/no/docs/userguide/workflow-designer/`. Check chapter order, navigation,
screenshots, language switching, and small screens. Search for *rejection* and
*avvisning* in the corresponding editions. Inspect a local production-mode
build for canonical URLs, language alternates, valid JSON-LD, dates, preview
images and entries in both language sitemaps. Preview robots rules differ from
the production build.

Source changes belong in this repository. Leave generated site output, local
review copies and dependencies out of commits. Follow the operator's standing
deployment policy. Do not deploy, trigger a deployment, or push to a branch that
automatically deploys. The separate publishing repository is outside this task.
