// =====================================================================
// rhTasks.js
// "My Tasks": a checklist. Ticking a task crosses it out.
// DEMO: the ticks are only on screen, nothing is saved.
// =====================================================================

import { LightningElement } from 'lwc';
import { tasks } from 'c/recruitmentSampleData';

export default class RhTasks extends LightningElement {
    // The list the HTML shows.
    taskList = [];

    // Runs one time when the card is shown.
    connectedCallback() {
        let newList = [];                                        // empty list to fill
        for (let i = 0; i < tasks.length; i++) {
            let task = tasks[i];                                 // current task from the data

            // Grey line under the task, e.g. "Due today · Application".
            // Some tasks have no "relatedTo", then we only show the due text.
            let subtitle = task.dueLabel;
            if (task.relatedTo !== '') {
                subtitle = task.dueLabel + ' · ' + task.relatedTo;
            }

            newList.push({
                id: task.id,                                     // unique id
                subject: task.subject,                           // "Review transcript upload – D. Chen"
                subtitle: subtitle,                              // grey line
                isDone: false,                                   // not ticked yet
                subjectClass: 'rh-subject'                       // normal text style
            });
        }
        this.taskList = newList;                                 // save the list
    }

    // Runs when a checkbox is ticked or unticked.
    handleToggle(event) {
        let clickedId = event.target.dataset.id;                 // which task (from data-id)
        let isChecked = event.target.checked;                    // true = ticked

        // Build a NEW list. LWC only redraws the screen when the property
        // gets a new list, so we copy every task into a new list.
        let newList = [];
        for (let i = 0; i < this.taskList.length; i++) {
            let task = this.taskList[i];

            // Start with the task as it is now.
            let isDone = task.isDone;
            // If this is the task that was clicked, use the new checkbox value.
            if (task.id === clickedId) {
                isDone = isChecked;
            }

            // Done tasks get the "crossed out" style.
            let subjectClass = 'rh-subject';
            if (isDone === true) {
                subjectClass = 'rh-subject rh-subject_done';
            }

            newList.push({
                id: task.id,
                subject: task.subject,
                subtitle: task.subtitle,
                isDone: isDone,
                subjectClass: subjectClass
            });
        }
        this.taskList = newList;                                 // screen redraws here
    }
}
