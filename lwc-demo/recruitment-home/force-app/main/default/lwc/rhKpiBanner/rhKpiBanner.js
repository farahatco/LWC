// =====================================================================
// rhKpiBanner.js
// The purple header: "Good morning, Jordan", territory line, 5 KPI tiles.
// =====================================================================

// Every LWC needs LightningElement.
import { LightningElement } from 'lwc';

// Get the sample data we need from our data file.
import { recruiter, kpis } from 'c/recruitmentSampleData';

export default class RhKpiBanner extends LightningElement {
    // ---- Properties: the HTML can show these with {propertyName} ----
    greeting = '';        // "Good morning" / "Good afternoon" / "Good evening"
    firstName = '';       // "Jordan"
    territory = '';       // "North Texas"
    segment = '';         // "Graduate Domestic"
    term = '';            // "Fall 2027"
    daysToCutoff = 0;     // number of days until the cutoff date
    tiles = [];           // the 5 KPI tiles

    // connectedCallback runs ONE time, when the card is shown on the page.
    // We use it to prepare all the values the HTML needs.
    connectedCallback() {
        // 1. Copy the recruiter details into our properties.
        this.firstName = recruiter.firstName;
        this.territory = recruiter.territory;
        this.segment = recruiter.segment;
        this.term = recruiter.term;

        // 2. Pick the greeting from the current hour (0 to 23).
        let hour = new Date().getHours();
        if (hour < 12) {
            this.greeting = 'Good morning';
        } else if (hour < 18) {
            this.greeting = 'Good afternoon';
        } else {
            this.greeting = 'Good evening';
        }

        // 3. Count the days from today until the cutoff date.
        let today = new Date();                                   // now
        today.setHours(0, 0, 0, 0);                               // set time to midnight
        let cutoff = new Date(recruiter.cutoffDate + 'T00:00:00'); // cutoff date at midnight
        let millisecondsInOneDay = 1000 * 60 * 60 * 24;           // 86,400,000
        let difference = cutoff.getTime() - today.getTime();      // difference in milliseconds
        this.daysToCutoff = Math.round(difference / millisecondsInOneDay);

        // 4. Build the tiles list, one tile at a time.
        let newTiles = [];                                        // start with an empty list
        for (let i = 0; i < kpis.length; i++) {
            let kpi = kpis[i];                                    // the current KPI from the data

            // Alert tiles are white with a red number; normal tiles are purple.
            let cssClass = 'rh-tile';
            if (kpi.isAlert === true) {
                cssClass = 'rh-tile rh-tile_alert';
            }

            // Add a new tile object to the list.
            newTiles.push({
                key: kpi.key,           // unique id (the HTML loop needs it)
                value: kpi.value,       // the big number, e.g. 42
                label: kpi.label,       // the small text, e.g. "New leads (7 days)"
                cssClass: cssClass      // which CSS classes to use
            });
        }
        this.tiles = newTiles;                                    // save the finished list
    }
}
