/**
 * rhListViews
 * Links to saved list views, with a record count on the right.
 *
 * DEMO VERSION: clicking shows a message instead of opening the list
 * view, because the list views / TargetX objects may not exist in the
 * demo org. To open the real list view later, set OPEN_REAL_LIST_VIEWS
 * to true.
 */
import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { listViews } from 'c/recruitmentSampleData';

const OPEN_REAL_LIST_VIEWS = false;

export default class RhListViews extends NavigationMixin(LightningElement) {
    views = listViews;

    handleClick(event) {
        event.preventDefault();
        const { object, listview, label } = event.currentTarget.dataset;

        if (!OPEN_REAL_LIST_VIEWS) {
            this.dispatchEvent(
                new ShowToastEvent({ title: label, message: 'Demo: this opens the list view.', variant: 'info' })
            );
            return;
        }

        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: { objectApiName: object, actionName: 'list' },
            state: { filterName: listview }
        });
    }
}
