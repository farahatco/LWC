# Recruitment Home – demo version (sample data only)

A Lightning Web Component dashboard that matches screenshot IMG_6588.
**Demo version:** every number and name comes from
`lwc/recruitmentSampleData/recruitmentSampleData.js`. No Apex, no custom
objects and no TargetX package are needed, so it deploys to any org.

## What's inside

| Component | Card |
|---|---|
| `recruitmentHome` | The page. Arranges all cards in 3 columns. **This is the one you add to a page.** |
| `recruitmentSampleData` | All sample data (no UI). Change numbers/names here. |
| `rhKpiBanner` | Purple header: greeting + 5 KPI tiles |
| `rhQuickActions` | 5 shortcut buttons ("New Lead" opens the real New Lead form) |
| `rhListViews` | My List Views with counts |
| `rhHelpfulLinks` | Helpful Links |
| `rhActionItems` | Action Items tabs + table |
| `rhFunnel` | My Funnel bars + admit goal |
| `rhTasks` | My Tasks (ticking crosses out, not saved) |
| `rhEvents` | Upcoming Events |
| `rhAnnouncements` | Announcements |

`rh` = "recruitment home". All custom CSS classes also start with `rh-`, so
they never clash with Salesforce's own page styles. Each card is a small, separate component, so
you can change one without touching the others.

In the demo, buttons and links show a small "Demo: ..." message instead
of opening records, so nothing breaks in an org without TargetX.

## Deploy with Workbench (no CLI needed)

Use `recruitment-home-workbench.zip` (it has `package.xml` at the top level).

1. Go to https://workbench.developerforce.com and log in to your org
   (choose Production or Sandbox, API version 62.0 or higher).
2. Menu **migration** > **Deploy**.
3. Choose the file `recruitment-home-workbench.zip`.
4. Tick **Single Package**. Leave **Check Only** unticked (tick it first if
   you only want a test run). Leave "Rollback On Error" ticked.
5. Click **Next** > **Deploy**. Wait until the status shows **Succeeded**.

Do not unzip it or rename folders inside it.

## Deploy (Salesforce CLI)

```bash
cd recruitment-home
sf org login web --alias demo          # log in to the demo org once
sf project deploy start --source-dir force-app --target-org demo
```

(Or open the folder in VS Code with the Salesforce Extension Pack and
right-click `force-app` > **SFDX: Deploy This Source to Org**.)

## Put it on a page

1. Setup > **Lightning App Builder** > **New**.
2. Choose **App Page** > name it "Recruitment Home" > template **One Region**.
   (Or edit your Home page and use a template with a full-width region.)
3. Drag **Recruitment Home** from Custom components onto the page.
4. **Save** > **Activate** (add it to the app's navigation bar).

## Change the demo data

Open `recruitmentSampleData.js` and edit the values. Examples:
- Greeting name / territory: `recruiter`
- KPI tiles: `kpis` (`isAlert: true` = white tile with red number)
- Table rows: `actionItems` (`tab` decides which tab the row is in)

## Next step (after the demo)

Replace one export at a time with an Apex call that returns the same
shape (see `sample-data/DATA_MODEL.md` at the top of the project). The HTML of the cards does not need to change.
