/**
 * rhActionItems
 * Tabbed table of people who need attention.
 * Each tab shows the rows whose "tab" value matches the tab.
 */
import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { actionItemTabs, actionItems, actionItemsTotal } from 'c/recruitmentSampleData';

export default class RhActionItems extends LightningElement {
    total = actionItemsTotal;

    // Build one object per tab, with its label ("Needs Follow-up (17)")
    // and the rows that belong to it. Templates can't filter lists,
    // so we prepare everything here.
    get tabs() {
        return actionItemTabs.map((tab) => ({
            ...tab,
            tabLabel: `${tab.label} (${tab.count})`,
            rows: actionItems
                .filter((item) => item.tab === tab.value)
                .map((item) => ({
                    ...item,
                    badgeClass: 'rh-badge rh-badge_' + item.badgeType,
                    ageLabel: item.ageDays + ' d'
                }))
        }));
    }

    get viewAllLabel() {
        return `View all (${this.total})`;
    }

    handleViewAll(event) {
        event.preventDefault();
        this.showToast('View all', 'Demo: this opens the full action items list.');
    }

    handleRowAction(event) {
        const { name, action } = event.currentTarget.dataset;
        this.showToast(`${action}: ${name}`, 'Demo: this action is not connected yet.');
    }

    showToast(title, message) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant: 'info' }));
    }
}
