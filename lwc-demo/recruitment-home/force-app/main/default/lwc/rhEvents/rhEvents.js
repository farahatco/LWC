// =====================================================================
// rhEvents.js
// "Upcoming Events": day and time on the left, name and details on the right.
// No logic needed: we just give the list to the HTML.
// =====================================================================

import { LightningElement } from 'lwc';
import { events } from 'c/recruitmentSampleData';

export default class RhEvents extends LightningElement {
    // The HTML loops over this list to draw each event.
    events = events;
}
