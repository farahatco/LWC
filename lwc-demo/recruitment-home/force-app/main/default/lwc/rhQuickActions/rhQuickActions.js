// =====================================================================
// rhQuickActions.js
// The grid of shortcut buttons (New Lead, Send Email, ...).
// "New Lead" opens the real New Lead form.
// The other buttons show a small "coming soon" message (demo).
// =====================================================================

import { LightningElement } from 'lwc';
// NavigationMixin lets us open Salesforce pages (like "New Lead").
import { NavigationMixin } from 'lightning/navigation';
// ShowToastEvent shows the small message box at the top of the screen.
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
// The list of buttons from our data file.
import { quickActions } from 'c/recruitmentSampleData';

// "NavigationMixin(LightningElement)" = a normal LWC that can also navigate.
export default class RhQuickActions extends NavigationMixin(LightningElement) {
    // The HTML loops over this list to draw the buttons.
    actions = quickActions;

    // Runs when ANY button is clicked.
    handleClick(event) {
        // Each button has data-action="..." and data-label="..." in the HTML.
        // We read them here to know WHICH button was clicked.
        let actionName = event.currentTarget.dataset.action;   // e.g. "newLead"
        let label = event.currentTarget.dataset.label;         // e.g. "New Lead"

        if (actionName === 'newLead') {
            // Open the standard "New Lead" form.
            this[NavigationMixin.Navigate]({
                type: 'standard__objectPage',
                attributes: {
                    objectApiName: 'Lead',
                    actionName: 'new'
                }
            });
        } else {
            // Any other button: show a message for now.
            // TODO: connect these buttons to real actions or Flows.
            let message = new ShowToastEvent({
                title: label,
                message: 'Coming soon (demo version).',
                variant: 'info'
            });
            this.dispatchEvent(message);   // show the message
        }
    }
}
