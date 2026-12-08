// =====================================================================
// recruitmentHome.js
// The whole dashboard is ONE component. All the text and numbers are
// written directly in recruitmentHome.html, so this file is very short.
//
// It only does one thing: when you click a button or link, it shows a
// small message box at the top of the screen ("Demo: ...").
// =====================================================================

// Every LWC needs LightningElement.
import { LightningElement } from 'lwc';

// ShowToastEvent = the small message box at the top of the screen.
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RecruitmentHome extends LightningElement {

    // This runs when ANY button or link with onclick={handleClick} is clicked.
    handleClick(event) {
        // Stop links from jumping to "#".
        event.preventDefault();

        // Every button/link in the HTML has data-label="...".
        // We read it here, so we know which one was clicked.
        let label = event.currentTarget.dataset.label;

        // Create the message box.
        let message = new ShowToastEvent({
            title: label,
            message: 'Demo: this is not connected yet.',
            variant: 'info'
        });

        // Show it.
        this.dispatchEvent(message);
    }
}
