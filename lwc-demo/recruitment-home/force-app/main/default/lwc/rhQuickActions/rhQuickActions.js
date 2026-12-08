/**
 * rhQuickActions
 * Grid of 6 shortcut buttons.
 * "New Lead" opens the standard New Lead form.
 * The others show a "coming soon" message for now (sample version).
 */
import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { quickActions } from 'c/recruitmentSampleData';

export default class RhQuickActions extends NavigationMixin(LightningElement) {
    actions = quickActions;

    handleClick(event) {
        // data-action on the button tells us which one was clicked
        const actionName = event.currentTarget.dataset.action;

        if (actionName === 'newLead') {
            this[NavigationMixin.Navigate]({
                type: 'standard__objectPage',
                attributes: { objectApiName: 'Lead', actionName: 'new' }
            });
            return;
        }

        // TODO: connect the other buttons to real actions / Flows.
        const label = event.currentTarget.dataset.label;
        this.dispatchEvent(
            new ShowToastEvent({
                title: label,
                message: 'Coming soon (sample version).',
                variant: 'info'
            })
        );
    }
}
