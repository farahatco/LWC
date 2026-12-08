// =====================================================================
// rhActionItems.js
// "Action Items – Prioritized for You": tabs, and a table in each tab.
//
// The data file has 2 separate lists:
//   actionItemTabs = the tabs (Needs Follow-up, Missing Docs, ...)
//   actionItems    = all the rows; each row says which tab it belongs to
// Here we put the right rows inside each tab, so the HTML can show them.
// =====================================================================

import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { actionItemTabs, actionItems, actionItemsTotal } from 'c/recruitmentSampleData';

export default class RhActionItems extends LightningElement {
    tabs = [];              // the tabs, each with its own rows (filled below)
    viewAllLabel = '';      // the text "View all (38)"

    // Runs one time when the card is shown.
    connectedCallback() {
        // 1. The link text in the card header.
        this.viewAllLabel = 'View all (' + actionItemsTotal + ')';

        // 2. Build the tabs list.
        let newTabs = [];                                        // empty list to fill

        for (let t = 0; t < actionItemTabs.length; t++) {        // go through each tab
            let tab = actionItemTabs[t];                         // current tab

            // 2a. Find the rows that belong to this tab.
            let rowsForThisTab = [];                             // empty list of rows
            for (let r = 0; r < actionItems.length; r++) {       // go through every row
                let item = actionItems[r];                       // current row

                if (item.tab === tab.value) {                    // does it belong to this tab?
                    rowsForThisTab.push({
                        id: item.id,                             // unique id (for the HTML loop)
                        name: item.name,                         // "Maria Gonzalez"
                        recordType: item.recordType,             // "Lead · EAB Inquiry"
                        program: item.program,                   // "MS Nursing"
                        badge: item.badge,                       // "No contact"
                        badgeClass: 'rh-badge rh-badge_' + item.badgeType,  // pill colour
                        reason: item.reason,                     // "Inquired, never reached"
                        ageLabel: item.ageDays + ' d',           // "4 d"
                        actionLabel: item.actionLabel,           // button text, e.g. "Email"
                        actionIcon: item.actionIcon              // button icon
                    });
                }
            }

            // 2b. Add the tab, with its rows, to the tabs list.
            newTabs.push({
                value: tab.value,                                // tab id, e.g. "followUp"
                tabLabel: tab.label + ' (' + tab.count + ')',    // "Needs Follow-up (17)"
                rows: rowsForThisTab                             // the rows we just found
            });
        }

        this.tabs = newTabs;                                     // save the finished list
    }

    // Runs when "View all (38)" is clicked.
    handleViewAll(event) {
        event.preventDefault();                                  // stop the link from jumping
        this.showMessage('View all', 'Demo: this opens the full action items list.');
    }

    // Runs when a button in the ACTION column is clicked.
    handleRowAction(event) {
        // Read the person's name and the button text stored with data-... in the HTML.
        let personName = event.currentTarget.dataset.name;       // "Maria Gonzalez"
        let actionLabel = event.currentTarget.dataset.action;    // "Email"
        this.showMessage(actionLabel + ': ' + personName, 'Demo: this action is not connected yet.');
    }

    // Small helper to show a message box (used by the 2 methods above).
    showMessage(title, text) {
        let message = new ShowToastEvent({
            title: title,
            message: text,
            variant: 'info'
        });
        this.dispatchEvent(message);
    }
}
