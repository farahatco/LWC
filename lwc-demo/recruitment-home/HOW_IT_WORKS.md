# How the code works (JS + HTML)

Every card is a folder with 4 files:

| File | Job |
|---|---|
| `rhFunnel.js` | **The brain.** Gets the data and prepares it (calculations, labels). |
| `rhFunnel.html` | **The layout.** Shows what the JS prepared. No calculations allowed here. |
| `rhFunnel.css` | **The look.** Colours, spacing, sizes. Only affects this card. |
| `rhFunnel.js-meta.xml` | **The settings.** API version, and if the component appears in App Builder. |

The golden rule of LWC: **HTML can only display values. All logic goes in JS.**

---

## 1. Where the data comes from: `recruitmentSampleData.js`

A plain JS file with lists of data. The word `export` makes each list available to other components.

```js
export const funnel = {
    term: 'Fall 2027',
    stages: [
        { label: 'Inquiries', value: 412 },
        { label: 'Admitted', value: 31 }
    ],
    admitGoal: 60
};
```

To change what the demo shows, you only edit this file.

---

## 2. The JS file (example: `rhFunnel.js`)

### a) Imports: "bring in what I need"
```js
import { LightningElement } from 'lwc';                       // base class every LWC needs
import { ShowToastEvent } from 'lightning/platformShowToastEvent'; // the small pop-up message
import { funnel } from 'c/recruitmentSampleData';            // our sample data
```
`c/` means "a component in this org". `{ funnel }` picks one export from that file.

### b) The class: "this is my component"
```js
export default class RhFunnel extends LightningElement {
    funnel = funnel;   // a property: the HTML can now use {funnel...}
```
Anything written as `name = value` inside the class is a **property**. The HTML can show it.

### c) Getters: "calculated values"
A getter (`get name() { ... }`) is a property that is **calculated** every time the HTML asks for it.

```js
get title() {
    return `My Funnel – ${this.funnel.term}`;   // -> "My Funnel – Fall 2027"
}

get goalPercent() {
    return Math.round((this.admitted / this.funnel.admitGoal) * 100);   // 31 / 60 -> 52
}
```
- `this.` = "from this component".
- Backticks `` `...${x}...` `` put a value inside text.

Why getters? Because the HTML can't do maths like `31 / 60 * 100`. So the JS does it, and the HTML just shows `{goalPercent}`.

### d) Preparing a list for the HTML
```js
get stages() {
    const biggest = this.funnel.stages[0].value;          // 412 (Inquiries)
    return this.funnel.stages.map((stage) => ({
        ...stage,                                          // keep label + value
        barStyle: `width: ${Math.round((stage.value / biggest) * 100)}%`
    }));
}
```
- `.map()` goes through the list and returns a **new** list.
- `...stage` copies the existing fields (label, value).
- We add `barStyle`, e.g. `"width: 38%"`, so each bar has the right length.

### e) Event handler: "what happens on click"
```js
handleOpenDashboard(event) {
    event.preventDefault();          // stop the link from changing the page
    this.dispatchEvent(
        new ShowToastEvent({ title: 'Open dashboard', message: 'Demo: ...', variant: 'info' })
    );
}
```

---

## 3. The HTML file (example: `rhFunnel.html`)

### a) Showing a value: `{property}`
```html
<lightning-card title={title} icon-name="standard:dashboard">
```
`{title}` calls the `title` getter, so the result is "My Funnel – Fall 2027".
No quotes around `{...}`.

### b) Repeating for each item: `for:each`
```html
<template for:each={stages} for:item="stage">
    <div key={stage.label} class="rh-stage">
        <span>{stage.label}</span>
        <b>{stage.value}</b>
        <div class="rh-bar rh-bar_purple" style={stage.barStyle}></div>
    </div>
</template>
```
- `for:each={stages}` loops over the list from the `stages` getter.
- `for:item="stage"` is the name of the current item inside the loop.
- `key={...}` is **required**. It's a unique value per row, so Salesforce can track the rows.
- `style={stage.barStyle}` sets the bar width that JS calculated.

### c) Connecting a click: `onclick={handler}`
```html
<a slot="actions" href="#" onclick={handleOpenDashboard}>Open dashboard</a>
```
- `onclick={handleOpenDashboard}` runs that JS method on click (no `()`).
- `slot="actions"` places the link in the top-right corner of the card.

### d) Show/hide: `lwc:if` (not used yet, good to know)
```html
<template lwc:if={hasTasks}>
    ...shown only when hasTasks is true...
</template>
<template lwc:else>
    <p>No tasks today</p>
</template>
```
`lwc:if` is the modern version of the older `if:true`.

---

## 4. Passing info from HTML to JS on click: `data-*`

In `rhActionItems.html`, each row's button carries the person's name:
```html
<lightning-button label={row.actionLabel} data-name={row.name} data-action={row.actionLabel}
                  onclick={handleRowAction}></lightning-button>
```
In JS we read it back:
```js
handleRowAction(event) {
    const { name, action } = event.currentTarget.dataset;   // "Maria Gonzalez", "Email"
}
```

---

## 5. Changing data on screen (example: `rhTasks.js`)

LWC redraws the HTML when a property gets a **new value**. So to tick a task, we build a new list:
```js
this.taskList = this.taskList.map((task) =>
    task.id === taskId ? { ...task, isDone: checked } : task
);
```

---

## 6. The main page: `recruitmentHome`

It has no logic. It places the cards in 3 columns:
```html
<c-rh-funnel></c-rh-funnel>
```
Component `rhFunnel` is written as `<c-rh-funnel>` in HTML: add `c-`, and each capital letter becomes `-` plus a lowercase letter.

---

## Quick cheat sheet

| I want to… | Do this |
|---|---|
| Change a number or name | Edit `recruitmentSampleData.js` |
| Show a value in HTML | Property or getter in JS, then `{name}` in HTML |
| Calculate something | Add a `get` in JS (never in HTML) |
| Repeat rows | `for:each` + `for:item` + `key` |
| React to a click | `onclick={methodName}` + method in JS |
| Change colours/spacing | The card's `.css` file (classes start with `rh-`) |
