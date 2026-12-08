// =====================================================================
// rhListViews.js
// "My List Views": links with a record count on the right.
//
// DEMO: clicking shows a message. In the real version it opens the list
// view. To switch, change OPEN_REAL_LIST_VIEWS to true.
// =====================================================================

import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { listViews } from 'c/recruitmentSampleData';

// false = demo (show message), true = open the real list view.
const OPEN_REAL_LIST_VIEWS = false;

export default class RhListViews extends NavigationMixin(LightningElement) {
    // The HTML loops over this list.
    views = listViews;

    // Runs when a list view link is clicked.
    handleClick(event) {
        // Stop the link from jumping to "#".
        event.preventDefault();

        // Read the values we stored on the link with data-... in the HTML.
        let objectName = event.currentTarget.dataset.object;      // e.g. "Lead"
        let listViewName = event.currentTarget.dataset.listview;  // e.g. "My_Open_Leads"
        let label = event.currentTarget.dataset.label;            // e.g. "My Open Leads"

        if (OPEN_REAL_LIST_VIEWS === false) {
            // Demo: just show a message.
            let message = new ShowToastEvent({
                title: label,
                message: 'Demo: this opens the list view.',
                variant: 'info'
            });
            this.dispatchEvent(message);
        } else {
            // Real: open the list view.
            this[NavigationMixin.Navigate]({
                type: 'standard__objectPage',
                attributes: {
                    objectApiName: objectName,
                    actionName: 'list'
                },
                state: {
                    filterName: listViewName
                }
            });
        }
    }
}
