// =====================================================================
// rhHelpfulLinks.js
// A simple list of links. Each link opens in a new browser tab.
// No logic needed: we just give the list to the HTML.
// =====================================================================

import { LightningElement } from 'lwc';
import { helpfulLinks } from 'c/recruitmentSampleData';

export default class RhHelpfulLinks extends LightningElement {
    // The HTML loops over this list to draw the links.
    links = helpfulLinks;
}
