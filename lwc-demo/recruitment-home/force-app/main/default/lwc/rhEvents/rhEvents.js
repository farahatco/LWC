/**
 * rhEvents
 * Next recruitment events: day/time on the left, name and details on the right.
 */
import { LightningElement } from 'lwc';
import { events } from 'c/recruitmentSampleData';

export default class RhEvents extends LightningElement {
    events = events;
}
