# QMPlus documentation

## Bilingual documentation site

Use [the authoring and review workflow](README.md) for this Hugo site.
The matching files in `content/en/` and `content/no/` are the editable
sources. The earlier Astro comparison is in
[the local inventory](planning/site-consolidation.html). Its migration
script copies in the opposite direction and clears generated content.

- The Q logo in `static/q-logo.svg` comes from the QMPlus repository at
  `applications/homepage/public/assets/logos/q-logo.svg`. Keep the header,
  drawer, footer, icons and default share images aligned with that source.
- Use `layouts/partials/ui/areas.html` for visible handbook and chapter counts.
  The four sections currently excluded in Hugo config stay out of navigation,
  search and sitemaps in both languages.
- Preserve underscores in Help URLs, the explicit feature-log paths and
  the two language roots. Update `data/permissionBookmarks.yaml` alongside
  group changes. Test the previous anchor and the current group or role ID.
- Verify the local output against the 92 Astro URLs, 56 distinct app Help
  targets and 454 additional guide paths in the original comparison.
  Test the app’s separate English entry at `/en/` and Norwegian at `/no/`.
  The compatibility sitemap and domain file live under `static/`.
- Use the leader chapters for the localized Reading Lists videos. Update
  the transcript, poster, captions and downloadable subtitles together.
  Check playback and seeking without changing the user’s system volume.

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
| Page routing and image rendering | `layouts/handbook/` |
| Landing pages, chapters and navigation | `layouts/partials/ui/` |
| Site and guide styles | `assets/css/docs.css` |
| Crawler and social metadata | `layouts/partials/head/handbook.html` |
| Language-specific search indexes | `assets/js/index.js` and `layouts/partials/footer/script-footer.html` |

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

## Rules guide

The two Rules editions were created and compared with Demokommune on
**2026-12-28**. Use `content/{en,no}/docs/userguide/rules-workspace/` for the
nine chapters and landing pages. Use `assets/images/rules-workspace/{en,no}/`
for the fourteen screenshots per language. The existing `rules.md` pages point
to these guides. Keep both incoming links working.

Start at [Rules in QM+](https://qmplus.app/module/admin/workflow-hub/rules).
Distinguish the three tabs. A workflow rule can identify case handlers, an
approver or a starting status. A notification rule identifies recipients. A
simulation compares a scenario with active saved rules. The two examples
serve different purposes.

- The loose handrail example illustrates a new high-priority message rule.
  The original review used unsaved editors, including the category-based
  status and notification examples. A new rule becomes active when saved.
- The order example uses an existing early-handler rule. In the first review,
  Message and the Ordering form alone gave zero matches. Adding Demokommune
  gave one rule and one user. Recheck both results before reusing those counts.
  Keep user names out of screenshots. Running the simulation leaves the case
  data unchanged. Removing a user from the lookup results changes a saved rule.

Use the same QM+ source reference and date conventions as the designer guide.
Check these locations when comparing revisions.

| Chapters | Source under the QM+ checkout |
| --- | --- |
| 1, 7–9 | `frontend/main/js/src/Services/Rules/Listing/`, `Services/WorkflowHub/` within the same source tree |
| 2–6 | `frontend/main/js/src/Services/Rules/Builder/`, `Services/Rules/model.ts`, `Components/ExpressionBuilder/` |
| 2, 6–9 | `src/main/kotlin/com/qmplus/web/ws/controllers/definition/DefinitionController.kt` and nearby definition requests |
| 3, 4, 7 | `shared/kotlin/core/src/main/kotlin/com/qmplus/shared/service/process/definitions/shared.kt` and the case handler selectors |
| All | `frontend/main/js/src/locals/{en,no}.ts` and the corresponding screens |

Pay special attention to the status override. During the original inspection,
the status editor omitted Users but the common client validator still checked
for a user. The server validates this rule type separately. Review the form,
status and category fields and the save result when those paths change.
No status override was persisted in the demo during documentation.

## Security hub guides

The Tokens and Security guides were created and reviewed on **2026-12-29**
using the same QM+ source reference as the workflow designer. Both start at
[Security in QM+](https://qmplus.app/module/admin/security-hub/overview).
For each guide, use `content/{en,no}/docs/userguide/<folder>/` and
`assets/images/<folder>/{en,no}/`. Tokens has eight images per language and Security has seven.

| Folder | Scope | Source under `frontend/main/js/src/Services/` |
| --- | --- | --- |
| `tokens-workspace` | Five chapters on API tokens, connections, replacement, revocation and mobile sessions | `SecurityHub/`, `Tokens/`, `Users/UserSelectSidebar/`, `Preferences/SecurityTab/`, `Preferences/IntegrationsTab/` |
| `security` | Four chapters on searching, login context, the map, provider details and missing results | `SecurityHub/`, `SecurityView/`, `Users/Builder/` |

The previous `tokens.md` page links to both guides. Keep that URL working.
Check navigation in `Pages/RootApplication/menu.tsx` and translations in
`locals/{en,no}.ts`. The English menu reads **Admin**. The Norwegian
**Tokener** tab opens **Nøkler**. Use the actual interface labels as shown.

Review search fields, expiry and authorization against
`src/main/kotlin/com/qmplus/web/ws/controllers/token/TokensController.kt` and
`administrator/UserLoginHistoryController.kt` under the same controller tree.
The models `AuthToken.kt` and `UserLoginHistory.kt` in `shared/kotlin/core/`
define searchable text and department scope. Check the treatment of unassigned
login attempts, the difference between the hub and an individual user's history,
and the difference between single-row confirmation and bulk deletion.

The original screenshots use the Demokommune UI with fictional rows supplied
in the browser in place of token and history responses. Sam Demo, the weekly
report, the role, the two logins, the example IP and the support reference are
illustrative. No credential was issued or copied, no session ended and no
account or tenant setting changed. The credentials screen, deletion behavior
and search semantics were verified in source. Use synthetic data for future
screenshots. Keep keys, bearer values, tenant IDs, real login events and
personal information out of captures. Preserve the map attribution.
Restore the original view and language after capture.

## Users and departments guides

Created and reviewed on **2026-12-29** against the
[Users and departments overview](https://qmplus.app/module/admin/user-management/overview)
in Demokommune and the QM+ checkout referenced above. The account used for the
review had four cards. Check the visible cards again when menu access changes.
The separate Groups guide uses a local session with the group permission enabled.
The local role picker and locale files had uncommitted changes at review time.

| Guide folder | Earlier article | Sources under `frontend/main/js/src/Services/` |
| --- | --- | --- |
| `users` | `user.md` | `Users/Listing`, `Users/Builder`, `UserSubstitutes`, `UserGroups` |
| `user-groups` | Groups note in `users/substitutes.md` | `UserGroups`, `DocumentsManager/FolderAccessFields.tsx`, `Cases/Document/Overview` |
| `user-types` | `usertypes.md` | `UserTypes/Listing`, `UserTypes/Builder` including the assignment policy and dashboard editors |
| `permissions` | `roles.md` | `UserPermissions/Listing`, `Components/NewPermissionSidebar`, `RoleAssociationsModal` and `RoleSelectionModal` under `UserPermissions/` |
| `departments` | `department.md` | `Department/Overview`, `Department/Components/CreateDepartmentSidebar` |

Compare `UserManagement/Hub` and `UserManagement/access.ts` with the localized
menu and the links on all five landing pages. Review account validation in
`Models/User.ts`, type settings in `Models/UserType.ts` and both locale files.
When a role changes, trace the example through all three relevant guides.
Sam Demo receives Monthly reports through Report reader. Alex Example has
a direct assignment and covers for Sam temporarily. North School is a proposed
child department. Use the same names in Bokmål with Månedsrapporter,
Rapportleser and Nord skole.

These screenshots use fictional responses for people, substitutions, user
types, custom roles and associations in the browser. The new record editors
were left unsaved. No accounts, permissions, departments or settings were
changed. The source review covered saving, moving, activation, substitutions
and bulk processing. Check when each action persists, especially parent changes
and the department tool. Keep personal details and directory IDs out of captures.
Earlier articles retain their URLs and point to the matching guide.
Use `hub: people` on these landing pages for their shared homepage section.

## User groups guide

Created and reviewed **2026-12-29** against the local application and source.
Keep the seven chapters under `content/{en,no}/docs/userguide/user-groups/`
and screenshots in `assets/images/user-groups/{en,no}/`. Use a headless local
session and fictional groups. The examples are *Safety team* (*HMS-gruppen*)
and *Safety coordinators* (*HMS-koordinatorer*). Leave tenant data untouched.

1. Check both `/module/admin/user/groups` and the Groups tab in Users & Departments. Compare the direct route, hub access, permission 11200 and the protected row controls with `UserGroupAccess` and `UserGroupCommandService` in the web service. Verify the saved payload after clearing query criteria.
2. Check new and existing folders in Documents Manager, including inherited requirements. Compare `FolderGroupAssignmentAccess` with `DocumentFolderAccessPolicy` in shared Kotlin. Distinguish group administration, assigning groups, membership, folder reading and access to a document in multiple locations.
3. Compare `Components/UserGroupSelect` and `UserGroupMembershipReadService` with both `CreateHearingPopup` and `CreateAuditPopup`, `ActivityController.getParticipants` and `User.findByContext`. Recheck a person with assignments in two departments and a query combining a role and user type. Update the recipient warning if the implementations converge. Check the email default without sending notifications.
4. Search the code for other group pickers and saved group references. Confirm feature lifecycle in `Feature.kt` before adding examples. Reading Lists is documented for enabled organisations following the 30 December review. Keep other experimental features out of this guide. Check MCP group operations and directory scopes before revising the integration note.
5. Verify the guide card, badge, search for *Groups* and *Grupper*, links from Users and document guides, and the folder access matrix on narrow screens in both languages.

## System permissions reference

The reference keeps the original `/docs/references/permissions/` URL and its
2020 creation date. Both editions were rewritten and reviewed on **2026-12-29**.
The procedure is chapter 3 of Permissions. The online reference, filters and
search results share `data/privileges.json`. Its group keys match the role picker
apart from the final group of reserved roles. Stable anchors use `#role-<id>`.
The partial in `layouts/partials/ui/permissions.html` renders all entries as HTML.
The guide uses both languages of the same filtered, unsaved user type example.

Explain that some modules require activation by the QM+ team for the organization.
Assigning a role to a user or user type does not activate a module. Keep the
`#modules` section in both assignment chapters linked from the reference and
from entries with a named dependency. Distinguish activation from any local
integration settings. A visible role alone does not confirm module availability.

To review a change, start with the live files in the sibling QM+ checkout.
The original review used the workflow guide's source revision with local edits.

1. Compare every active enum entry in `shared/kotlin/core/src/main/kotlin/com/qmplus/shared/common/ApplicationPrivilege.kt` by its **value** and Kotlin constant. Include indented and multiline declarations. Check for duplicate IDs and changes to titles, scope and restriction flags.
2. In the same Kotlin source tree, check `com/qmplus/web/model/odm/tenant/Feature.kt` for lifecycle and dependencies and `com/qmplus/web/model/odm/utilities.kt` for the server role filter. Compare the picker in `frontend/main/js/src/Services/UserPermissions/RoleSelectionModal/`, especially `featureRoles.ts`, `index.tsx` and `roleCategories.ts`. Check navigation and product access separately for module labels. For AI chart and dashboard permissions, compare the default requirements in the chart, component and dashboard executors under `applications/chat-server/src/main/kotlin/com/qmplus/chat/commands/agent/executors/` and the tenant settings in `AgentAccessControl.kt` one directory up.
3. Match IDs in `Models/SystemRole.ts` and display names and effects in `locals/{en,no}.ts`. Preserve the exact picker wording even when the explanation needs to clarify it. Check aliases for IDs 170, 304 and 1900. Distinguish duplicate labels for 243 and 244 in British English and 1103 and 1104 in Bokmål. Write cross-references as `ID 1904` so they link to the correct entry. The direct user editor also has department controls for 50–52. SCIM availability and the Provisioning settings check are distinct.
4. Exclude experimental privileges except for the explicitly requested Reading Lists guide. Include 11100–11107 with the READING_LISTS feature and mark 11103–11107 for department and children. The 213 documented entries include two reserved entries (0 and 380), two restrictions (238 and 10800) and six department-and-children scopes (10402 and 11103–11107). Recheck the Kotlin source when the feature lifecycle changes. The other 34 exclusions are 400–401, 901, 1604–1605, 1800, 10300–10321, 10900–10902 and 11001–11003.
5. Compare the rendered IDs in both editions with the expected set. Check the feature and group filters, zero results, reset, deep links, language switching, global search, dark mode and a phone viewport. Test 1904, 10800, 10109, 1300, 0 and 99999. The MCP example is a lookup only. No roles were saved or access changed.

## Calendars guide

Created and reviewed on **2026-12-29** against
[Admin → Calendars](https://qmplus.app/module/admin/calendar) in Demokommune
and the local QM+ checkout at `7337afe2e9` with local edits. Both editions have
five chapters under `content/{en,no}/docs/userguide/calendars/` and nine images
per language under `assets/images/calendars/{en,no}/`. The Administration
section links to the guide. Keep the links from `activity_plan.md` and the
permission entries for IDs 15 and 66 working in both languages.

Use the fictional calendar *Safety rounds* (*Vernerunder*) owned by
*Demokommune*. *North School* (*Nord skole*) and *Facilities* (*Drift*)
illustrate two levels of descendants. The screenshot set was captured from
the local application build with isolated, fictional responses for both
languages. No tenant calendar or user setting was changed. Save, activation
and deletion effects were reviewed in code.

- Check `frontend/main/js/src/Services/Calendar_v2/` including Listing,
  CreateCalendarSidebar, ConfigureCalendarsSidebar, Overview, model.ts and
  DeleteCalendarModal. Review both locale files, the color picker, the
  language selector, the table controls and the department visibility filter.
- Compare `CalendarsController.kt`, `MongoApiBaseController.kt` and
  `service/activitiescalendar/Calendar.kt` under the web package with
  `ActivitiesCalendar.kt` and `getHierarchyDepartmentsIds.kt` in shared core.
  Verify the role for opening details separately from the administration role.
  Recheck whether the parent query includes `DIRECT_CHILDREN` and whether
  deleting a nonempty calendar still removes its activities.
- Keep personal display switches distinct from the shared activation button.
  Check the filter and the saved visibility field separately. In both languages
  try a search for the calendar guide, link from Activity plan, switch language
  on a chapter, and check the screenshots and visibility table at phone width.

## Activities guide

Created and reviewed on **2026-12-29** against the local QM+ web application
at `7337afe2e9` with local edits. Both editions have six chapters in
`content/{en,no}/docs/userguide/activities/` and twelve screenshots each in
`assets/images/activities/{en,no}/`. Keep the separate create and update
links from Activity plan and Calendars. The guide is in Everyday tasks.

Use the fictional *North School inspection* (*Vernerunde på Nord skole*) in
*Safety rounds* (*Vernerunder*). The four Tuesdays are 5, 12, 19 and 26 January
2027 at 09:00–10:00 Oslo time. Move only 12 January to 10:00–11:00. If you
change the example, update the reminder date and verify the weekdays, counts,
search rows, original date in the scope dialog and neighbouring dates together.

- Review `frontend/main/js/src/Services/Calendar_v2/` in QM+. Compare Overview,
  SearchActivitiesTab, OpenActivityPopup, ActivityOverview, Builder and its
  update dialog, model.ts, schedule tests and both locale files. Verify access
  separately for Activity plan (15) and New activity and Edit (66).
- Review the save flows in ActivityController.kt, Activity.kt, ActivityEntry.kt
  and the activity reminder and notification jobs. Check which fields are
  shared across dates, which date each scope starts from, how earlier dates
  count and what happens to entries with responses. Check the actual Bokmål
  labels, including the English Save and Cancel buttons in the last dialog.
- Use isolated headless capture and fictional records. The initial review
  intercepted create and update requests locally. No tenant records or
  settings changed and no email was sent. Recheck immediate email separately
  from scheduled reminders. Check search, chapter links, image enlargement,
  language switching and the scope table at phone width in both editions.

## Dashboard guides

Created and checked **2026-12-29** against the local QM+ application. Maintain
both languages under `content/{en,no}/docs/userguide/` and matching screenshots
under `assets/images/<guide>/{en,no}/`. The three guides share the Dashboards
menu group. The earlier articles retain their original URLs.

- `user-type-dashboards` covers the saved user type editor and the shared component catalog. Check `UserTypes/Builder/DashboardTab`, `Dashboard/utils.ts`, the editable header and chart hooks, and each component editor in `frontend/main/js/src/Services/`. Verify the list in the actual picker in both languages. Keep links and anchors aligned for all 21 components including Reading Lists where enabled and recheck the 14 chart choices. Wiki depends on module availability. Check tenant feature lifecycle before adding options.
- `document-dashboards` follows a handbook from Documents administration to the reader view. Check `DocumentsManager/Hub`, `DocumentsDashboards/Builder`, its component picker, layout saves, preview and history. Recheck user type audience and department filtering on the server. Restoring a saved configuration restores its audience and displays currently accessible content.
- `private-dashboards` uses the ordinary Dashboard menu. Keep the user audience label. Check `Dashboard/index.tsx` and `Dashboard/Dashboard/Dropdown`. Test editing, the shared badge and the personal actions menu. Check the user and active user type in the dashboard controller before revising visibility advice.

Use isolated headless local captures with fictional records only. The examples
are *Safety follow-up*, *Safety handbook* and *My day* in English, and
*HMS-oppfølging*, *HMS-håndbok* and *Min dag* in Bokmål. Avoid changing
shared dashboards for screenshots. After updates, test every catalog link,
the reader and administration paths, search, language switching, menu badges
and image previews on desktop and phone layouts.

## General preferences guide

The two editions cover [General in QM+](https://qmplus.app/module/admin/preferences/general)
as reviewed on **2026-12-29** at QM+ checkout `7337afe2e9` with local edits.
Keep the landing page and seven chapters in
`content/{en,no}/docs/userguide/general-preferences/` paired by path.
The 18 images per language live in `assets/images/general-preferences/{en,no}/`.
Keep the existing General anchors on `preferences.md` and the links from
personal preferences and group member selection. Other Preferences tabs have
separate responsibilities.

Use a local build of the web app with fictional responses and an isolated
headless browser. The examples use *demokommune*, the proposed login name
*demoby* and the display name *Demokommune*. Intercept saves, validation
errors, partial saves and refreshes locally. Leave shared settings, live
sign-in names, real accounts and outgoing mail untouched.

| Chapters | Where to check in QM+ |
| --- | --- |
| Access and saving | In `frontend/main/js/src/`, compare `Pages/RootApplication/menu.tsx`, `Services/Preferences/index.tsx`, `saveError.ts` and `SecurityTab/ApiTokenPolicySection.tsx`. Compare menu role 33 with the update check for role 9 in `TenantSettingsController.kt`. |
| Company and sign-in | Compare `GeneralTab/TenantIdentitySettings.tsx`, `TenantIdentityService.kt`, `TenantDetailsDTO.kt` and `AuthenticationController.kt`. Check the organisation prompt and both headings in `Pages/Auth/SelectTenant` and `Pages/Auth/Login`. Check the lock and the saved value separately. |
| Search | Check `UserSearchScopeSettings.tsx`, `Services/Users/useUserSearchDefault.ts` and `UserSelectSidebar` with both a local and organisation-wide starting point. Verify that a restricted department remains restricted. |
| Time zone | Compare the time zone selector, `DocumentExportContextBuilder.kt` and `CaseAccessNotificationContent.kt`. Use a timestamp near midnight and check recipient precedence. |
| Outgoing email | Compare `EmailJobWorker.kt`, `emailUtilities.kt`, `send_email_password.kt` and `send_two_factor_email.kt` for routine reminders and account messages. |
| Recovery and MCP | Check conflict and partial-save paths in `TenantSettingsController.kt`, then `TenantPreferenceCatalog.kt` and `TenantSettingsTools.kt` for supported fields. |

Recheck labels against `locals/en.ts` and `locals/no.ts`. Check the guide in
Administration in both languages and search for *Login title* and
*Innloggingstittel*. Test the links to the permissions reference, screenshot
viewer, translated chapters and narrow tables after refreshing the pages.

## Demokommune review of 29 December 2026

Use the connected Demokommune session in Vivaldi through the local Playwriter
proxy for product checks. Compare the interface with the current source.
An available route in the checkout may still open an overview in the tenant.
Use a separate background tab when possible, avoid bringing the window to
the front and leave the original tab and language in place. Use local examples
for public screenshots with fictional records, save and recovery tests.

This pass compared the Norwegian interface with all fifteen guides. English
labels were checked against the English locale and local examples. The
following table records the live coverage for the next review.

| Guides | Checked in Vivaldi |
| --- | --- |
| Workflow designer and Rules | Workflow list, new editor, saved workflow and Structure tabs, rule lists, workflow rule form and simulation criteria. |
| Tokens and Security | API and mobile tabs, blank token form with MCP, the MCP server entry under Preferences, token lifetime and the login filter panel. |
| Users, User types, Permissions and Departments | Account, substitute and user type forms, fine-grained permissions, custom permission dialog and add-department panel. |
| User groups | The direct Groups screen, creation dialog and New folder group restrictions. The alternative hub URL showed the overview without a Groups tab. Keep the direct link as the primary route. |
| Calendars and Activities | Calendar creation panel, activity overview, activity search, new activity and the tasks and participants tabs. |
| User type, document and private dashboards | A saved user type with no dashboards, the single-name dashboard dialog, document administration, saved editor tabs, reader view and the private dashboard selector and creation form. |
| General preferences | All seven controls, login name lock, shared save button and the extra tabs available to this tenant. |

The pass did not save, send notifications, issue tokens, restore versions,
change language or test other accounts. Examples of saved outcomes and
unavailable states rely on the code and isolated local checks. Keep the existing
chapter dates for checks limited to menu paths.

### Screenshot follow-up

The Norwegian Groups menu (`group-menu.png`), Groups toolbar (`group-tabs.png`)
and MCP server card (`mcp.png`) came directly from Vivaldi. When background
capture timed out, the English versions and both editions of the empty user
type dashboard (`empty.png`) and General settings (`defaults.png`) were
rendered offscreen from the same live controls and computed styles, using
local app fonts. English labels came from the app's English locale in a
temporary tab. The account language stayed unchanged.

When refreshing these images, keep the Groups list, credentials, server
address and company details outside the frame. Check that the selected
tab, switches and field labels match the interface in each language.

## Web app coverage and review

The four batches in [the local coverage map](planning/web-app-coverage.html)
added 19 handbook pairs and 96 chapter pairs on 29 December 2026. Its
status filters preserve the starting inventory. Open the draft links for
current English and Bokmål chapters. Older guides remain at their original URLs.

- Follow a loose handrail from `incident-forms` through `case-preferences` and `case-handling`. Check the reporter and handler views independently.
- Verify reader tasks in `daily-work`, `document-lifecycle`, `survey-guide` and `activity-follow-up`.
- Check `organisation-settings`, `risk-assessment`, `reports-guide` and `admin-tools` against current preferences, roles and department scope.
- For `connections`, `email-inbox`, `search-ai`, `routine-guide`, `quality-guide`, `packages`, `collaboration` and `crm-guide`, confirm the available modules and actions for the intended role. Keep experimental features out of the public instructions.

This writing pass used frontend routes, translations, feature and permission
definitions and selected read-only views in Demokommune. The review date
records this comparison. Conditional flows and state-changing operations
still need end-to-end checks with suitable test data. Verify the wording in
both interfaces and add paired, non-identifying screenshots as available.
Some figures show a related control from an existing handbook. Check the
caption before replacing them. Recheck the Certifications placeholder and
the incomplete Forum controls when those screens change.

## Goal-driven tutorials

The [tutorial plan](planning/goal-driven-tutorials.html) records the 30 December
2026 investigation, fourteen worked examples and nine proposed scenarios. Open
it locally with the documentation preview running on port 1387. The plan
separates checks in the Norwegian web app from examples reproduced in both
languages with fictional data. Priorities reflect editorial judgment.

The first examples use the existing handbook chapters
`activity-follow-up/status-activities`, `case-handling/archive` and
`reports-guide/action-review`. Setting `tutorial: true` in both editions
also lists a chapter under Tutorials and Opplæring. The two directories,
navigation, Updated badge and return link read that field. Use the existing
chapter URL for links and search. Preserve the creation date when expanding a
chapter and record the new modification and review dates.

For the next example, start with a question a reader would ask during a task.
Show one worked case, one decision that changes the result, how to recover
and the evidence the reader should see. Capture the full window at the
decision and the result with matching fictional data in both languages.
Compare the same role and department before changing one condition.

The first pass reached the selection controls in Demokommune without saving.
Local checks reproduced three completed inspections out of four, the two
archive dates and the two selected repairs in an unsaved review. Future
checks can cover the fourth submission and resulting percentage, a real
handover between two fictional departments and the saved review timeline
in an isolated example. Recheck the date defaults, date field used for
selection and role-specific controls when the product changes.

The paired tutorials `user-types/create` and `permissions/restrict-deviations`
use Deviation team / Avviksteam and Restricted deviations / Skjermede avvik.
On 30 December 2026 the Norwegian Playwriter check reached the new type,
custom permission editor and both form selectors without saving. The local
screens show three system roles, then a fourth custom role. Compare the upper
and lower sections in `form-roles.png` and `entry-only.png` in both languages.
Recheck `resolveFormEntryCaseRoleIds`, `initialCaseRoleIds`,
`roleIdValidations.kt`, `MessageEntryAccess.kt` and `CaseReadAccess.kt` if
defaults or routing change. The two-handler check is a procedure for the
reader. Saved access was not tested in Demokommune. Compare a newly routed
case with an ordinary case in the same department, including the archive,
original message and direct case link. Keep reporter and sharing exceptions
separate from handler access.

The form handbook keeps its `incident-forms` URL and covers quality checks
and incidents. For `workshop-quality` and `health-safety-deviation`, compare
Layout, the field settings and Dependencies → Fields. The 30 December 2026
Playwriter check opened the Norwegian layout and dependency controls.
In both languages the local form previews used fictional records. Recheck
Passed → Rework required and Unsafe condition → Near miss. Each second
answer should reveal a mandatory text field. Try registration with that field
empty and again after filling it in, then change the answer back. Check the
preview confirmation and keep full-window screenshots under `garage-*` and
`hse-*`. Recheck template resets, options, visibility and preview validation
in `FormsNewStateController`. No live forms, groups, tasks or reports were
saved. Preview cannot confirm case routing, notifications or generated tasks.

The four role tutorials link `user-type-dashboards/employee` and
`user-type-dashboards/leader` to daily tasks and department follow-up.
Keep the leader's one response out of two on 15 December consistent with
the two-date example in `activity-follow-up/status-activities`. For
`user-types/document-editor`, check IDs 14, 7, 12, 10600, 234, 163 and 123
against the role picker and permission reference. Publication is a separate
decision. In `user-type-dashboards/document-editor`, Alex edits Stair inspection
and is the revision contact for Evacuation plan. Verify the Editors field,
the case deadline and the next revision date independently. The editor filter
is Kun meg in Norwegian and the revision filter is Bare mine. The user type
and dashboard entry points were inspected through Playwriter. The screenshots
show fictional data in the local QM+ build. No live role assignment, workflow
transition or publication was tested.

## Reading Lists guide

The bilingual `reading-lists` handbook has 13 reference chapters and three
tutorials. North School assigns two procedures to Alex and Sam on 5 January
2027 with seven calendar days to complete them. The employee handbook is
optional. The 14 January report has three confirmations out of four and one
of two people complete. Sam opened the second procedure without confirming.
Compare the same dates, titles and assignments in both languages.

Reviewed 2026-12-30 against QM+ checkout `b62ab8a510`. Playwriter showed the
Norwegian administration, creation dialog, status report and empty personal
reading view after activation in Demokommune. The tenant feature remains
experimental in source. The operator requested coverage for enabled tenants.
Check `Services/ReadingLists`, both dashboard component pickers, the role
categories and `ReadingPolicy.kt` when revising. The administration review tab
is hidden in this version. Use individual simulations to verify audience rules
and document access. The dashboard component preview uses the current reader.

The 33 full-window images per language use the isolated local QM+ web client
and fictional responses. The examples demonstrate draft editing, confirmation,
status and a reminder preview. Live publication, delivery, exports, access
enforcement and scheduling were not exercised. Check links from the role
reference, group and document guides and both shared dashboard tutorials.
Verify IDs 11100–11107, the Reading Lists feature filter and scope badges.
Compare the role picker with `ReadingAccessPolicy.own` and `canConfirmOwn`
each time. The current personal reader uses the signed-in identity and
impersonation checks independently of entries 11101 and 11102. Check
`ReadingListService.publish` for reminder permissions and `ReadingMaintenance`
for export checks.

## Shared handbook conventions

All 35 guides use Hugo type and layout `handbook`. The section folder name maps
to its screenshot folder. The section sets `first_chapter` to the destination
of its primary button. Its groups are ordered from zero. The image hook, CSS,
metadata and table of contents are shared, so check every guide after a
template change. Each language should show the matching chapter when switched.

### Match the article to the reader’s question

Use [Diátaxis](https://diataxis.fr/) when choosing the main purpose of a page.
Keep existing handbook addresses and link between the four kinds of help.

- **Tutorials** teach through practice. State the starting records and role, an observable result and where practice ends. Where publishing or sending messages would affect others, show how to continue with the supplied examples. The site and Q Help use the same `tutorial: true` flag. The older examples carry `earlier: true`.
- **How-to guides** start with a task. Link to the relevant action or heading from `data/directories.yaml`. Paths there are relative to `docs/`. Both languages use the same anchor.
- **Reference** gives definitions, settings and their effects. Include handbook tables in the reference directory from the same data file. Keep definitions next to the relevant settings and link to worked examples.
- **Explanations** answer a “why” question in `content/{en,no}/docs/explanation/`. Use one situation to explain cause and effect. Link to the task, lookup or lesson where readers can apply it.

For a directory change compare both home page counts with the visible links
and the exported articles. Check natural questions as well as exact labels,
for example “How do I create a workflow?” and “Hvordan oppretter jeg en arbeidsflyt?”.

### Keep the site consistent

The home page, directories, earlier articles and handbooks use one site layout.
Update shared elements in `layouts/partials/ui/`. In particular, `guide.html`
renders each handbook overview, `article.html` renders individual articles and
`chapters.html` provides chapter links for the desktop and mobile menus.
The handbook landing page sets `icon` and `summary_short` for the home page.
Use the color variables in `assets/css/docs.css` for both themes.

- Edit `data/navigation.yaml` for the order and grouping of user guides. Paths are relative to the user guide directory.
- The sidebar, mobile menu and directory use `layouts/partials/ui/guide-badge.html` to mark handbooks, lessons, explanations, articles with `updated: true` and the system permissions reference as Updated or Oppdatert. New handbooks inherit this automatically. Small edits to earlier articles leave them unmarked.
- Use `data/labels.yaml` for shorter titles of earlier guides and `data/topics.yaml` for home page topics. Quote the key `"no"` so it stays a language code in YAML.
- Use the line icons in `data/icons.yaml`. The image viewer, page contents highlighting and navigation drawer are handled in `assets/js/app.js`.
- Search uses the current language's documentation pages and release notes. Handbook titles, tutorial titles and tutorial menu labels take priority for exact matches, along with their localized `search_terms`. Rebuild the site or restart your local preview after editing the search template or index data.

### Maintain the page metadata

- `date` records original creation in YYYY-MM-DD format. Preserve it when revising a page.
- `lastmod` records the most recent substantive edit to the page or its screenshots. Hugo uses it for the sitemap.
- `last_reviewed` records the most recent comparison with the product. Use a quoted ISO date. A review with no content changes can update this field alone. A site build does not count as a review.
- `title`, `linkTitle` and `description` explain the task in the reader's language. Write a specific description that also works in search results.
- `tags` contains localized topics, including the guide name. Reuse an existing topic where it fits. Hugo generates tag pages from these values.
- `preview_image` names a PNG in the matching language folder. The head template uses it for sharing and structured data.
- Update the landing page dates when its contents or review change. Keep the date history of chapters that were not affected.

### Full-screen examples

The 29 December 2026 screenshot pass added 82 full views in each language
across the 34 handbooks. Each image is a direct capture of the local QM+
web app at a 1440 × 910 viewport and 1.25 pixel ratio. The isolated browser
used fictional data and simulated service responses. The examples show
possible interface states. Menus and available modules vary by customer.
Some labels in the Bokmål interface appear in English in the application.

Start a task with the full application view so readers can find the menu,
active tab and controls. Keep a close-up as a second figure when it explains
a small control. Capture the matching view in both languages and explain
where to look in the caption. Check the rendered article at desktop and
phone widths. Try Enlarge, Full size, Fit to screen and Escape. Keep the
original source image available behind the preview.

### Write and illustrate the steps

Start with the administrator's goal, give the exact menu path, then describe
what the reader should see. Use bold for visible controls and italics for names
the reader enters. Follow the actual interface in each language. For example,
the English workflow list uses **Create** and the Norwegian list uses **Ny**.
The flag inside the designer selects the language for workflow content.

Verify live navigation and available controls in Vivaldi using the Playwriter
proxy. Keep local previews and fictional screenshots in the background.
Provide review links in chat. Capture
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
./node_modules/.bin/markdownlint-cli2 "AGENTS.md" "content/{no,en}/docs/references/permissions.md" "content/{no,en}/docs/userguide/{workflow-designer,rules-workspace,tokens-workspace,security,users,user-groups,user-types,permissions,departments,calendars,activities,user-type-dashboards,document-dashboards,private-dashboards,general-preferences,incident-forms,case-handling,case-preferences,daily-work,document-lifecycle,survey-guide,activity-follow-up,organisation-settings,risk-assessment,reports-guide,admin-tools,connections,email-inbox,routine-guide,quality-guide,packages,search-ai,collaboration,crm-guide}/*.md"
./node_modules/.bin/stylelint assets/css/docs.css
./node_modules/.bin/hugo/hugo server --bind 127.0.0.1 --port 1387 --baseURL http://127.0.0.1:1387/ --disableFastRender --noHTTPCache
```

Check both home pages, an earlier article, the guide directory and a chapter
in light and dark mode. Try the navigation drawer and the page contents list
at phone width. Open search with Ctrl+K or Command+K and check that Escape
closes it with a query entered. Open a screenshot and check zoom and dismissal.

Open `/docs/userguide/` and follow each guide under Workflows & rules and
Security & access, then check all five guides under Users & departments.
Search for *user types*, *permissions*, *brukertyper* and *tillatelser*.
Check links from the earlier articles, including Tokens.
Repeat with the `/no/` prefix. Check chapter order, navigation,
screenshots, language switching, and small screens. Search for *rejection* and
*avvisning* for the designer. Try *Simulation criteria* and
*Simuleringskriterier* for Rules. Search for *mobile sessions* and *mobiløkter*
for Tokens, then *login history* and *påloggingshistorikk* for Security.
Inspect a local production-mode
build for canonical URLs, language alternates, valid JSON-LD, dates, preview
images and entries in both language sitemaps. Preview robots rules differ from
the production build.

Source changes belong in this repository. Leave generated site output, local
review copies and dependencies out of commits. Follow the operator's standing
deployment policy. Do not deploy, trigger a deployment, or push to a branch that
automatically deploys. The separate publishing repository is outside this task.
