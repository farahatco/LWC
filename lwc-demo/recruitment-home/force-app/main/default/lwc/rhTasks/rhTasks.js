/**
 * rhTasks
 * Checklist of today's tasks. Ticking a task crosses it out.
 * DEMO VERSION: ticks are only kept on screen, nothing is saved.
 */
import { LightningElement } from 'lwc';
import { tasks } from 'c/recruitmentSampleData';

export default class RhTasks extends LightningElement {
    // Copy the sample tasks so we can change isDone on screen.
    taskList = tasks.map((task) => ({ ...task }));

    // Add display text and CSS class to each task.
    get displayTasks() {
        return this.taskList.map((task) => ({
            ...task,
            subtitle: task.relatedTo ? `${task.dueLabel} · ${task.relatedTo}` : task.dueLabel,
            subjectClass: task.isDone ? 'rh-subject rh-subject_done' : 'rh-subject'
        }));
    }

    handleToggle(event) {
        const taskId = event.target.dataset.id;
        const checked = event.target.checked;

        // Replace the list so the template re-renders.
        this.taskList = this.taskList.map((task) =>
            task.id === taskId ? { ...task, isDone: checked } : task
        );
    }
}
