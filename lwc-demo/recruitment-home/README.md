# Recruitment Home – demo version (simple, one component)

One Lightning Web Component, `recruitmentHome`, that looks like screenshot IMG_6588.
All demo text and numbers are written directly in `recruitmentHome.html`.
No Apex, no custom objects, no TargetX needed, so it deploys to any org.

Read `HOW_IT_WORKS.md` for a short explanation of the 4 files.

## Deploy with Workbench (no CLI needed)

Use `recruitment-home-workbench.zip` (it has `package.xml` at the top level).

1. Go to https://workbench.developerforce.com and log in to your org.
2. Menu **migration** > **Deploy**.
3. Choose `recruitment-home-workbench.zip`. Tick **Single Package**.
4. **Next** > **Deploy**. Wait for **Succeeded**.

Do not unzip it first.

## Deploy with the Salesforce CLI

```bash
cd recruitment-home
sf project deploy start --source-dir force-app --target-org <your-org-alias>
```

## Put it on a page

1. Setup > **Lightning App Builder** > **New** > **App Page** > template **One Region**.
2. Drag **Recruitment Home** from Custom components onto the page.
3. **Save** > **Activate**.

If you deployed an earlier version, the old `rh...` and `recruitmentSampleData`
components are still in the org. They are no longer used; you can delete them
in Setup > Lightning Components if you want.

## Next step (after the demo)

Replace the typed-in numbers with real data from Salesforce (see
`sample-data/DATA_MODEL.md` at the top of the project).
