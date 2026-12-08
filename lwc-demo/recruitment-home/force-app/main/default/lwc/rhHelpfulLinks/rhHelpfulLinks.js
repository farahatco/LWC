/**
 * rhHelpfulLinks
 * Simple list of links that open in a new tab.
 */
import { LightningElement } from 'lwc';
import { helpfulLinks } from 'c/recruitmentSampleData';

export default class RhHelpfulLinks extends LightningElement {
    links = helpfulLinks;
}
