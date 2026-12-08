# Recruitment Home Dashboard – Data Model & Sample Data (v2, TargetX)

Based on screenshot `IMG_6588`. v2 uses the **TargetX (Liaison) managed package** objects instead of new custom objects. The dashboard only **reads** TargetX objects and never changes the package itself.

## How sure are the names?

- ✅ **Confirmed** = found in Liaison's TargetX help docs (links at the bottom).
- ⚠️ **To confirm** = my best guess. Please run the "Check your org" queries below and send me the result, and I'll fix the names.

The Salesforce org connected to this project (a Developer Edition org) does **not** have TargetX installed, so I could not check the real field names there.

## Files

| File | What it is |
|---|---|
| `../lwc-demo/recruitment-home/force-app/main/default/lwc/recruitmentSampleData/recruitmentSampleData.js` | Static data for every dashboard card (used by the demo LWC). |
| `seedSampleData.apex` | Anonymous Apex that creates sample records in a **sandbox with TargetX installed**. Lines marked `// CHECK` use ⚠️ names. Not run yet. |
| `DATA_MODEL.md` | This file. |

## Card → data source

| # | Card | v1 (static) export | Real source later |
|---|---|---|---|
| 1 | Header greeting + KPIs | `recruiter`, `kpis` | User record + 5 SOQL `COUNT()` queries (see below) |
| 2 | Quick Actions | `quickActions` | No data. 5 buttons ("Log a Call" removed on request). Buttons open standard actions / Flows |
| 3 | My List Views | `listViews` | Existing list views on Lead, TargetX Application, Contact Schedule Item |
| 4 | Action Items (tabs) | `actionItemTabs`, `actionItems` | Lead + TargetX Application + Checklist Items |
| 5 | My Funnel | `funnel` | Counts of Lead and TargetX Application by stage; goal from Custom Metadata |
| 6 | My Tasks | `tasks` | Standard **Task** |
| 7 | Upcoming Events | `events` | **TargetX Events**: Organization Event |
| 8 | Announcements | `announcements` | New small custom object **Announcement__c** (TargetX has none) |
| 9 | Helpful Links | `helpfulLinks` | New Custom Metadata **Helpful_Link__mdt** |

## Objects and fields

### Lead (standard) = inquiry
The screenshot says "My Leads", "Lead · EAB Inquiry" and "Lead Import Tool (LeadsManagement)", so I assume inquiries arrive as standard **Lead** and become a **Contact** (student) when converted.
Fields: `FirstName`, `LastName`, `Email`, `Status`, `LeadSource`, `CreatedDate`, `OwnerId`, `Company`, plus your program-of-interest and term fields ⚠️ (names unknown).

> Question: does your org really use Lead, or are inquiries already **Contacts** with a TargetX status of "Inquiry"? If the second, the dashboard uses Contact only.

### Contact (standard + TargetX field) = student
| Field | Status | Use |
|---|---|---|
| `TargetX_SRMb__Status__c` | ✅ (TargetX updates it when an application is inserted) | Student stage, e.g. Inquiry / Applicant / Admit (⚠️ values) |
| `OwnerId` | standard | Recruiter = owner (assumed) |

### TargetX_SRMb__Application__c ✅ = one application
| Field | Status | Use |
|---|---|---|
| `TargetX_SRMb__Contact__c` | ✅ required lookup to Contact | Applicant |
| `TargetX_SRMb__Possible_Academic_Major__c` | ✅ | Program column ("MS Nursing") |
| `TargetX_SRMb__Start_Term_and_Year__c` | ✅ | "Fall 2027" |
| `TargetX_SRMb__Level__c` | ✅ | Graduate / Undergraduate |
| `TargetX_SRMb__Stage__c` | ⚠️ docs say "Application Stage" | Funnel: Started, Submitted, Complete, Admitted, Deposited |
| `TargetX_SRMb__Status__c` | ⚠️ docs say "Application Status" | Detail status, e.g. Submitted |
| `TargetX_SRMb__Application_Submitted_Date__c` | ⚠️ docs say "Application Submitted Date" | Median submit → complete |
| `TargetX_SRMb__Application_Decision__c` | ⚠️ | Admitted / Denied |

### TargetX_SRMb__Checklist_Item__c ✅ = required documents
| Field | Status | Use |
|---|---|---|
| `TargetX_SRMb__Application__c` | ✅ | Parent application |
| `Name` | ✅ | "Transcript", "Recommendation" |
| `TargetX_SRMb__Status__c` | ⚠️ | Received / Missing |

"Apps awaiting docs" = applications with at least one checklist item not received. The "Missing" text in Action Items = names of those items joined with commas.

### TargetX Events = Upcoming Events + "Register for Event"
| Object | Status | Use |
|---|---|---|
| Organization Event (`TargetX_Eventsb__OrgEvent__c`) | ⚠️ API name | Event name, start date/time, registrant count (rollup) |
| Contact Schedule Item (`TargetX_Eventsb__ContactScheduleItem__c`) | ⚠️ API name | One registration (Contact ↔ event): registered / attended / cancelled |

The docs confirm both objects and that Organization Event has rollups for total registrants and attendees, but not their API names.

### Task (standard) – My Tasks
`Subject`, `ActivityDate`, `Status`, `WhoId` (Lead/Contact), `WhatId` (Application or Event). No new fields.

### New, small, non-TargetX items
- `Announcement__c`: `Name` (bold title), `Body__c`, `Source__c`, `Posted_Date__c`, `Is_Active__c`
- `Helpful_Link__mdt` (Custom Metadata): `Label`, `URL__c`, `Sort_Order__c`
- `Recruitment_Goal__mdt` (Custom Metadata): `Term__c`, `Admit_Goal__c` (60), `Cutoff_Date__c`, `Territory__c`

## KPI definitions (proposed)

| KPI | Rule |
|---|---|
| New leads (7 days) | Lead, OwnerId = me, `CreatedDate = LAST_N_DAYS:7` |
| Leads not contacted > 48 hrs | Lead, OwnerId = me, Status = 'Open - Not Contacted', CreatedDate older than 48 h |
| Apps awaiting docs | Application, Stage = Submitted, has a checklist item not received |
| Stale > 30 days | Open Lead or Application with no activity (`LastActivityDate`) in 30 days |
| Tasks due today | Task, OwnerId = me, open, `ActivityDate = TODAY` |

## Check your org (please run and send me the output)

In your TargetX **sandbox**: Developer Console > Query Editor > tick **Use Tooling API**, then run:

```sql
SELECT NamespacePrefix, DeveloperName FROM CustomObject WHERE NamespacePrefix LIKE 'TargetX%' ORDER BY DeveloperName
```

Then send a screenshot (or export) of **Setup > Object Manager > Fields & Relationships** for: **Application**, **Checklist Item**, **Organization Event**, **Contact Schedule Item**, plus the picklist values of Application Stage/Status.

Or connect your TargetX sandbox to the Salesforce connector and I can read the names myself (read-only).

## Open questions (waiting on you)
1. **Real TargetX field names** for everything marked ⚠️ (see "Check your org" above).
2. **Leads vs Contacts:** do inquiries arrive as standard Leads, or as Contacts with an Inquiry status?
3. Real URLs for Helpful Links.

## Decisions so far
- Org uses **TargetX**; read TargetX objects, don't add fields to them unless needed.
- **No phone-call actions** in the dashboard (Log a Call removed, "Call" buttons became "Email").
- Demo version runs on static sample data only (no Apex, no TargetX) so it deploys anywhere.

## Assumptions
1. Recruiter = record owner. Territory text comes from Custom Metadata for now.
2. "View all (38)" is its own de-duplicated total, not the sum of the tabs.
3. Helpful link URLs are unknown (`#` placeholders).
4. Rows marked INVENTED in the JS file are extra examples so the other tabs are not empty.

## Suggestions
- One parent `recruitmentHome` + one small child LWC per card. Each child is short and easy to change alone.
- Use Lightning base components (`lightning-card`, `lightning-tabset`, `lightning-icon`) and SLDS classes, so CSS stays small.
- Swap static data for Apex one card at a time, keeping the same data shape.
- Avoid adding fields to TargetX objects unless needed; it keeps package upgrades easy.

## Sources
- [Recruitment Manager Triggers (Liaison)](https://help.liaisonedu.com/TargetX_Help_Center/Recruitment_Suite/Recruitment_Manager_Triggers/Recruitment_Manager_Triggers)
- [Customizing the Application Tracker page (Liaison)](https://help.liaisonedu.com/TargetX/TargetX_Online_Application/Using_Application_Tracker/Customizing_the_Student_Facing_Application_Tracker_Page)
- [Flow to update the App Dashboard label (Liaison)](https://help.liaisonedu.com/TargetX/TargetX_Online_Application/Using_Applicant_Dashboard/Implementing_Applicant_Dashboard/Creating_a_Flow_to_update_the_App_Dashboard_Application_Label)
- [Events Terminology (Liaison)](https://help.liaisonedu.com/TargetX/TargetX_Events/Getting_Started/Events_Terminology)
