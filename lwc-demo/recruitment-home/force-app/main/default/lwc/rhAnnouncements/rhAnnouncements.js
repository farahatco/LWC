/**
 * rhAnnouncements
 * Short news items: bold title, text, then "source · when".
 */
import { LightningElement } from 'lwc';
import { announcements } from 'c/recruitmentSampleData';

export default class RhAnnouncements extends LightningElement {
    get items() {
        return announcements.map((item) => ({
            ...item,
            footer: `${item.source} · ${item.postedLabel}`
        }));
    }
}
