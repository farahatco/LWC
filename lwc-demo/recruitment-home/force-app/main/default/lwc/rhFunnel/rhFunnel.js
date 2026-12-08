/**
 * rhFunnel
 * Left: one bar per funnel stage (width = stage / first stage).
 * Right: admit goal progress and comparison with last year.
 */
import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { funnel } from 'c/recruitmentSampleData';

export default class RhFunnel extends LightningElement {
    funnel = funnel;

    get title() {
        return `My Funnel – ${this.funnel.term}`;
    }

    // Add a width style to each stage so the bar length matches its value.
    get stages() {
        const biggest = this.funnel.stages[0].value;
        return this.funnel.stages.map((stage) => ({
            ...stage,
            barStyle: `width: ${Math.round((stage.value / biggest) * 100)}%`
        }));
    }

    // Admitted = last stage in the list.
    get admitted() {
        const stages = this.funnel.stages;
        return stages[stages.length - 1].value;
    }

    get goalPercent() {
        return Math.round((this.admitted / this.funnel.admitGoal) * 100);
    }

    get goalBarStyle() {
        return `width: ${Math.min(this.goalPercent, 100)}%`;
    }

    get goalLabel() {
        return `Goal: ${this.funnel.admitGoal} admits`;
    }

    get changeLabel() {
        return `+${this.funnel.changeVsLastYearPct}% admits vs. last Fall at this point.`;
    }

    handleOpenDashboard(event) {
        event.preventDefault();
        this.dispatchEvent(
            new ShowToastEvent({ title: 'Open dashboard', message: 'Demo: this opens the funnel dashboard.', variant: 'info' })
        );
    }
}
