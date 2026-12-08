/**
 * recruitmentSampleData.js
 * ------------------------------------------------------------------
 * Static sample data for the Recruitment Home dashboard (LWC).
 *
 * WHY THIS FILE EXISTS
 *   Lets us build and style every dashboard card BEFORE any Apex or
 *   custom objects exist. Each card imports only the part it needs:
 *
 *       import { kpis } from 'c/recruitmentSampleData';
 *
 *   Later, each export is replaced by an Apex call that returns the
 *   SAME SHAPE, so the HTML of the cards does not have to change.
 *
 * HOW TO CHANGE THE DEMO
 *   Just edit the values below (names, numbers, labels) and deploy again.
 *   Every list is written out in full, one item per block, on purpose.
 *
 * HOW TO USE IN SALESFORCE
 *   Create an LWC named "recruitmentSampleData" that has only this
 *   JS file (plus its .js-meta.xml with isExposed=false).
 *
 * All values below match screenshot IMG_6588 unless a comment says
 * "INVENTED" (extra rows so the other tabs are not empty).
 * ------------------------------------------------------------------
 */

// Small helper: gives the date N days from today, as text 'YYYY-MM-DD'.
// Example: if today is 2026-12-08, daysFromToday(18) gives '2026-12-26'.
// We use it so the sample dates are always "fresh", whatever day you run the demo.
function daysFromToday(numberOfDays) {
    let date = new Date();                          // today
    date.setDate(date.getDate() + numberOfDays);    // move forward (or back if negative)
    let text = date.toISOString();                  // e.g. '2026-12-26T10:15:00.000Z'
    return text.substring(0, 10);                   // keep only '2026-12-26'
}

/* ================================================================
 * 1. HEADER BANNER (greeting + KPI tiles)
 * ================================================================ */

// The logged-in recruiter. Later: from the User record.
export const recruiter = {
    firstName: 'Jordan',
    territory: 'North Texas',
    segment: 'Graduate Domestic',
    term: 'Fall 2027',
    cutoffDate: daysFromToday(18) // screenshot: "Fall 2027 cutoff in 18 days"
};

// KPI tiles, left to right.
// isAlert = true -> white tile with red number (needs attention).
export const kpis = [
    { key: 'newLeads', value: 42, label: 'New leads (7 days)', isAlert: false },
    { key: 'notContacted', value: 17, label: 'Leads not contacted > 48 hrs', isAlert: true },
    { key: 'awaitingDocs', value: 63, label: 'Apps awaiting docs', isAlert: false },
    { key: 'stale', value: 9, label: 'Stale > 30 days', isAlert: true },
    { key: 'tasksToday', value: 12, label: 'Tasks due today', isAlert: false }
];

/* ================================================================
 * 2. QUICK ACTIONS
 * ================================================================ */

// iconName uses Salesforce SLDS icons (https://www.lightningdesignsystem.com/icons/)
// actionName is what the component checks in its click handler.
export const quickActions = [
    { actionName: 'newLead', label: 'New Lead', iconName: 'utility:user' },
    { actionName: 'sendEmail', label: 'Send Email', iconName: 'utility:email' },
    { actionName: 'scheduleVisit', label: 'Schedule Visit', iconName: 'utility:event' },
    { actionName: 'requestDocs', label: 'Request Missing Docs', iconName: 'utility:file' },
    { actionName: 'registerEvent', label: 'Register for Event', iconName: 'utility:education' }
];

/* ================================================================
 * 3. MY LIST VIEWS
 * ================================================================ */

// objectApiName + listViewApiName are used to open the real list view.
// ASSUMPTION: list view API names below must exist in the org.
// TargetX object names: see DATA_MODEL.md (events object name not confirmed yet).
export const listViews = [
    { label: 'My Open Leads', count: 214, objectApiName: 'Lead', listViewApiName: 'My_Open_Leads' },
    { label: 'Hot Leads – Inquired this Week', count: 42, objectApiName: 'Lead', listViewApiName: 'Hot_Leads_This_Week' },
    { label: 'Apps Started, Not Submitted', count: 28, objectApiName: 'TargetX_SRMb__Application__c', listViewApiName: 'Started_Not_Submitted' },
    { label: 'Submitted – Awaiting Documents', count: 63, objectApiName: 'TargetX_SRMb__Application__c', listViewApiName: 'Awaiting_Documents' },
    { label: 'Complete – Awaiting Decision', count: 19, objectApiName: 'TargetX_SRMb__Application__c', listViewApiName: 'Awaiting_Decision' },
    { label: 'Admitted – Not Yet Deposited', count: 11, objectApiName: 'TargetX_SRMb__Application__c', listViewApiName: 'Admitted_Not_Deposited' },
    { label: 'Event RSVPs – Next 14 Days', count: 36, objectApiName: 'TargetX_Eventsb__ContactScheduleItem__c', listViewApiName: 'RSVPs_Next_14_Days' }
];

/* ================================================================
 * 4. ACTION ITEMS – PRIORITIZED FOR YOU (tabs + table)
 * ================================================================ */

// "View all (38)" link in the card header.
export const actionItemsTotal = 38;

// Tabs. 'value' links a tab to the rows below (row.tab).
export const actionItemTabs = [
    { value: 'followUp', label: 'Needs Follow-up', count: 17 },
    { value: 'missingDocs', label: 'Missing Docs', count: 63 },
    { value: 'readyToDecide', label: 'Ready to Decide', count: 19 },
    { value: 'admitYield', label: 'Admit Yield', count: 11 }
];

// One row per person.
//   recordType   -> small grey text under the name ("Lead · EAB Inquiry")
//   badge        -> coloured pill in "Why it's here"
//                   badgeType: 'error' | 'warning' | 'info' | 'yield' | 'success'
//   reason       -> text next to the badge
//   ageDays      -> "AGE" column
//   action       -> button in the last column
export const actionItems = [
    // ---- Needs Follow-up (rows shown in the screenshot) ----
    {
        id: 'AI-001', tab: 'followUp',
        name: 'Maria Gonzalez', recordType: 'Lead · EAB Inquiry', program: 'MS Nursing',
        badge: 'No contact', badgeType: 'error', reason: 'Inquired, never reached',
        ageDays: 4, actionLabel: 'Email', actionIcon: 'utility:email'
    },
    {
        id: 'AI-002', tab: 'followUp',
        name: 'David Chen', recordType: 'Applicant', program: 'MBA',
        badge: 'Missing', badgeType: 'warning', reason: 'Transcript ×2, Recommendation',
        ageDays: 34, actionLabel: 'Nudge', actionIcon: 'utility:email'
    },
    {
        id: 'AI-003', tab: 'followUp',
        name: 'Aisha Patel', recordType: 'Applicant', program: 'MS Kinesiology',
        badge: 'Started', badgeType: 'warning', reason: 'App 80% done, deadline in 18 d',
        ageDays: 9, actionLabel: 'Remind', actionIcon: 'utility:email'
    },
    {
        id: 'AI-004', tab: 'followUp',
        name: "Liam O'Brien", recordType: 'Applicant · Intl', program: 'MS Data Science',
        badge: 'Missing', badgeType: 'warning', reason: 'Foreign credential eval',
        ageDays: 27, actionLabel: 'Request', actionIcon: 'utility:file'
    },
    {
        id: 'AI-005', tab: 'followUp',
        name: 'Grace Kim', recordType: 'Admit', program: 'MEd Counseling',
        badge: 'Yield', badgeType: 'yield', reason: 'Admitted, no deposit',
        ageDays: 12, actionLabel: 'Email', actionIcon: 'utility:email'
    },
    {
        id: 'AI-006', tab: 'followUp',
        name: 'Noah Williams', recordType: 'Lead · Event', program: 'MS Nutrition',
        badge: 'Hot', badgeType: 'success', reason: 'Attended open house yesterday',
        ageDays: 1, actionLabel: 'Follow up', actionIcon: 'utility:email'
    },

    // ---- Missing Docs (INVENTED) ----
    {
        id: 'AI-101', tab: 'missingDocs',
        name: 'Sofia Martinez', recordType: 'Applicant', program: 'MS Nursing',
        badge: 'Missing', badgeType: 'warning', reason: 'Resume, Recommendation',
        ageDays: 15, actionLabel: 'Request', actionIcon: 'utility:file'
    },
    {
        id: 'AI-102', tab: 'missingDocs',
        name: 'Ethan Brooks', recordType: 'Applicant', program: 'MBA',
        badge: 'Missing', badgeType: 'warning', reason: 'GMAT scores',
        ageDays: 8, actionLabel: 'Request', actionIcon: 'utility:file'
    },

    // ---- Ready to Decide (INVENTED) ----
    {
        id: 'AI-201', tab: 'readyToDecide',
        name: 'Hannah Lee', recordType: 'Applicant', program: 'MS Data Science',
        badge: 'Complete', badgeType: 'info', reason: 'All docs received, ready for review',
        ageDays: 5, actionLabel: 'Review', actionIcon: 'utility:preview'
    },
    {
        id: 'AI-202', tab: 'readyToDecide',
        name: 'Omar Haddad', recordType: 'Applicant · Intl', program: 'MS Kinesiology',
        badge: 'Complete', badgeType: 'info', reason: 'Interview done, awaiting committee',
        ageDays: 11, actionLabel: 'Review', actionIcon: 'utility:preview'
    },

    // ---- Admit Yield (INVENTED, plus Grace Kim style) ----
    {
        id: 'AI-301', tab: 'admitYield',
        name: 'Chloe Nguyen', recordType: 'Admit', program: 'MS Nutrition',
        badge: 'Yield', badgeType: 'yield', reason: 'Admitted, no deposit',
        ageDays: 20, actionLabel: 'Email', actionIcon: 'utility:email'
    },
    {
        id: 'AI-302', tab: 'admitYield',
        name: 'Marcus Johnson', recordType: 'Admit', program: 'MBA',
        badge: 'Yield', badgeType: 'yield', reason: 'Asked about scholarship',
        ageDays: 6, actionLabel: 'Email', actionIcon: 'utility:email'
    }
];

/* ================================================================
 * 5. MY FUNNEL – FALL 2027
 * ================================================================ */

// Bars are drawn as: width % = value / first stage value * 100
export const funnel = {
    term: 'Fall 2027',
    stages: [
        { label: 'Inquiries', value: 412 },
        { label: 'Applications started', value: 156 },
        { label: 'Submitted', value: 118 },
        { label: 'Complete', value: 55 },
        { label: 'Admitted', value: 31 }
    ],
    admitGoal: 60,               // "Goal: 60 admits" -> 31 / 60 = 52 %
    admitsSameTimeLastYear: 27,  // "Same time last year: 27 admits"
    changeVsLastYearPct: 15,     // "+15% admits vs. last Fall at this point"
    medianSubmitToCompleteDays: 19,
    topBlocker: 'Transcript'
};

/* ================================================================
 * 6. MY TASKS
 * ================================================================ */

// dueLabel is pre-formatted text for the first version.
// relatedTo = what the task is about (Lead, Application, Campaign).
export const tasks = [
    { id: 'T-1', subject: 'Follow up with Maria Gonzalez', dueDate: daysFromToday(0), dueLabel: 'Due 10:00 AM', relatedTo: 'Lead', isDone: false },
    { id: 'T-2', subject: 'Review transcript upload – D. Chen', dueDate: daysFromToday(0), dueLabel: 'Due today', relatedTo: 'Application', isDone: false },
    { id: 'T-3', subject: 'Send Fall deadline reminder (bulk, 28)', dueDate: daysFromToday(0), dueLabel: 'Due today', relatedTo: 'Campaign', isDone: false },
    { id: 'T-4', subject: 'Prep slides for Dallas grad fair', dueDate: daysFromToday(1), dueLabel: 'Due tomorrow', relatedTo: '', isDone: false }
];

/* ================================================================
 * 7. UPCOMING EVENTS
 * ================================================================ */

// dayLabel/timeLabel are pre-formatted for the first version.
// ASSUMPTION: "Thu" and "Sat" are the next Thursday / Saturday.
export const events = [
    { id: 'E-1', title: 'Virtual Info Session – Nursing', dayLabel: 'Today', timeLabel: '2:00', detail: '24 registered' },
    { id: 'E-2', title: 'Dallas Graduate Fair', dayLabel: 'Thu', timeLabel: '9:00', detail: 'Booth 14 · 3 appts' },
    { id: 'E-3', title: 'Campus Open House', dayLabel: 'Sat', timeLabel: '10:00', detail: '36 RSVPs' }
];

/* ================================================================
 * 8. ANNOUNCEMENTS
 * ================================================================ */

// title is shown in bold, body right after it in normal text.
export const announcements = [
    { id: 'A-1', title: 'Fall 2027 priority deadline', body: 'moved to Mar 1.', source: 'Admissions Ops', postedLabel: '2 d ago' },
    { id: 'A-2', title: 'New:', body: 'EAB inquiry file imported (1,204 leads) – check your territory.', source: 'Lead Import', postedLabel: 'Today' }
];

/* ================================================================
 * 9. HELPFUL LINKS
 * ================================================================ */

// ASSUMPTION: real URLs are unknown, '#' is a placeholder.
export const helpfulLinks = [
    { id: 'L-1', label: 'Lead Import Tool (LeadsManagement)', url: '#' },
    { id: 'L-2', label: 'Grad App Lead Time & Staffing', url: '#' },
    { id: 'L-3', label: 'Territory & ZIP Assignments', url: '#' },
    { id: 'L-4', label: 'Program Deadlines Calendar', url: '#' },
    { id: 'L-5', label: 'Counselor Playbook / KB', url: '#' }
];
