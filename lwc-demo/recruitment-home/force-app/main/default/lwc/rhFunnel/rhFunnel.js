// =====================================================================
// rhFunnel.js
// "My Funnel – Fall 2027"
//   Left side : one bar per stage (Inquiries, Applications started, ...)
//   Right side: admit goal, same time last year, median days, top blocker
// =====================================================================

import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { funnel } from 'c/recruitmentSampleData';

export default class RhFunnel extends LightningElement {
    // ---- Properties shown in the HTML ----
    title = '';                     // "My Funnel – Fall 2027"
    stages = [];                    // the bars on the left
    goalLabel = '';                 // "Goal: 60 admits"
    goalPercent = 0;                // 52
    goalBarStyle = '';              // "width: 52%"
    admitsLastYear = 0;             // 27
    changeLabel = '';               // "+15% admits vs. last Fall at this point."
    medianDays = 0;                 // 19
    topBlocker = '';                // "Transcript"

    // Runs one time when the card is shown.
    connectedCallback() {
        // 1. Card title.
        this.title = 'My Funnel – ' + funnel.term;

        // 2. The bars. The first stage (Inquiries) is the biggest = 100% wide.
        let biggestValue = funnel.stages[0].value;               // 412

        let newStages = [];                                      // empty list to fill
        for (let i = 0; i < funnel.stages.length; i++) {
            let stage = funnel.stages[i];                        // current stage

            // How wide is this bar compared to the biggest one? (0 to 100)
            let percent = Math.round((stage.value / biggestValue) * 100);

            newStages.push({
                label: stage.label,                              // "Submitted"
                value: stage.value,                              // 118
                barStyle: 'width: ' + percent + '%'              // "width: 29%"
            });
        }
        this.stages = newStages;                                 // save the list

        // 3. Admit goal. "Admitted" is the LAST stage in the list.
        let lastIndex = funnel.stages.length - 1;                // position of the last stage
        let admitted = funnel.stages[lastIndex].value;           // 31
        this.goalLabel = 'Goal: ' + funnel.admitGoal + ' admits';
        this.goalPercent = Math.round((admitted / funnel.admitGoal) * 100);   // 31 / 60 = 52

        // The bar can't be wider than 100%.
        let goalBarWidth = this.goalPercent;
        if (goalBarWidth > 100) {
            goalBarWidth = 100;
        }
        this.goalBarStyle = 'width: ' + goalBarWidth + '%';

        // 4. The other numbers on the right side.
        this.admitsLastYear = funnel.admitsSameTimeLastYear;
        this.changeLabel = '+' + funnel.changeVsLastYearPct + '% admits vs. last Fall at this point.';
        this.medianDays = funnel.medianSubmitToCompleteDays;
        this.topBlocker = funnel.topBlocker;
    }

    // Runs when "Open dashboard" is clicked.
    handleOpenDashboard(event) {
        event.preventDefault();                                  // stop the link from jumping
        let message = new ShowToastEvent({
            title: 'Open dashboard',
            message: 'Demo: this opens the funnel dashboard.',
            variant: 'info'
        });
        this.dispatchEvent(message);
    }
}
