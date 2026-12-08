# Recruitment Home Dashboard (Salesforce LWC)

A recruitment home page for Salesforce, built from screenshot IMG_6588
(header KPIs, quick actions, list views, action items, funnel, tasks,
events, announcements, helpful links). The org uses the **TargetX** package.

## Current status (checkpoint)

- ✅ **Demo version** works on static sample data only (no Apex, no TargetX), so it deploys to any org.
- ✅ Phone-call options removed (no "Log a Call", "Call" buttons are now "Email").
- ✅ **Simplest version (current):** one component, all demo text typed directly in the HTML, a tiny JS with one click handler. Earlier versions are in git history: commit 1 = modern multi-component, commit 2 = beginner multi-component.
- ✅ All custom CSS classes start with `rh-`, so they don't clash with Salesforce page styles (this fixed the broken funnel card).
- ⏳ Waiting on: real TargetX field names, and Leads vs Contacts for inquiries (see `sample-data/DATA_MODEL.md`).
- ⏭ Next: replace the sample data with Apex, one card at a time.

## Folders

| Path | What it is |
|---|---|
| `lwc-demo/recruitment-home/` | The Salesforce DX project (the code). Start with its `README.md`. |
| `lwc-demo/recruitment-home/HOW_IT_WORKS.md` | Beginner guide to the JS and HTML files. |
| `lwc-demo/recruitment-home.zip` | The project zipped, for the Salesforce CLI. |
| `lwc-demo/recruitment-home-workbench.zip` | Metadata zip with `package.xml` for **Workbench > migration > Deploy** (tick Single Package). |
| `sample-data/DATA_MODEL.md` | TargetX data model, KPI rules, open questions. |
| `sample-data/seedSampleData.apex` | Script to create sample records in a TargetX sandbox (not run yet). |

## Deploy

- **CLI:** `sf project deploy start --source-dir force-app --target-org <alias>` from `lwc-demo/recruitment-home`.
- **Workbench:** upload `recruitment-home-workbench.zip`, tick **Single Package**, Deploy.

Then add the **Recruitment Home** component to an App Page (One Region) in Lightning App Builder.

The zips are rebuilt from `lwc-demo/recruitment-home/` (Workbench zip = `lwc-demo/workbench-package.xml` renamed to `package.xml` + the `lwc` folder) and are not tracked in git.
