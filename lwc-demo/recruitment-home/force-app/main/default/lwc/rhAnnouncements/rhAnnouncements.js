// =====================================================================
// rhAnnouncements.js
// News items: bold title + text, then a grey line "Source · When".
// =====================================================================

import { LightningElement } from 'lwc';
import { announcements } from 'c/recruitmentSampleData';

export default class RhAnnouncements extends LightningElement {
    // The list the HTML shows. We fill it in connectedCallback.
    items = [];

    // Runs one time when the card is shown.
    connectedCallback() {
        let newItems = [];                                   // empty list to fill
        for (let i = 0; i < announcements.length; i++) {
            let announcement = announcements[i];             // current announcement

            // Build the grey line, e.g. "Admissions Ops · 2 d ago".
            let footer = announcement.source + ' · ' + announcement.postedLabel;

            newItems.push({
                id: announcement.id,          // unique id for the HTML loop
                title: announcement.title,    // bold part
                body: announcement.body,      // normal text after the title
                footer: footer                // grey line
            });
        }
        this.items = newItems;                               // save the list
    }
}
