/**
 * rhKpiBanner
 * Purple header: greeting, territory line and the 5 KPI tiles.
 * Data: recruiter + kpis from c/recruitmentSampleData.
 */
import { LightningElement } from 'lwc';
import { recruiter, kpis } from 'c/recruitmentSampleData';

export default class RhKpiBanner extends LightningElement {
    recruiter = recruiter;

    // "Good morning" / "Good afternoon" / "Good evening" based on the clock.
    get greeting() {
        const hour = new Date().getHours();
        if (hour < 12) {
            return 'Good morning';
        }
        if (hour < 18) {
            return 'Good afternoon';
        }
        return 'Good evening';
    }

    // Days left until the term cutoff date.
    get daysToCutoff() {
        const msPerDay = 1000 * 60 * 60 * 24;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const cutoff = new Date(this.recruiter.cutoffDate + 'T00:00:00');
        return Math.round((cutoff - today) / msPerDay);
    }

    // Add a CSS class to each tile: alert tiles are white with a red number.
    get tiles() {
        return kpis.map((kpi) => ({
            ...kpi,
            cssClass: kpi.isAlert ? 'rh-tile rh-tile_alert' : 'rh-tile'
        }));
    }
}
