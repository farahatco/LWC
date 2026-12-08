# How the code works (JS + HTML) – beginner version

Every card is a folder with 4 files:

| File | Job |
|---|---|
| `rhFunnel.js` | **The brain.** Gets the data and prepares it (calculations, labels). |
| `rhFunnel.html` | **The layout.** Shows what the JS prepared. No calculations here. |
| `rhFunnel.css` | **The look.** Colours, spacing, sizes. Only affects this card. |
| `rhFunnel.js-meta.xml` | **The settings.** API version, and if it appears in App Builder. |

**Golden rule:** the HTML can only *show* values. All logic goes in the JS.

Every JS file follows the same 4 steps:

1. **Import** the data.
2. **Declare properties** (empty at first).
3. **Fill the properties** in `connectedCallback()`, using simple `for` loops and `if`.
4. **Handle clicks** in methods like `handleClick(event)`.

---

## 1. Where the data comes from: `recruitmentSampleData.js`

A plain file with the demo data written out in full. `export` makes each part usable by the cards.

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
To change what the demo shows, edit this file only.

---

## 2. The JS file, step by step (example: `rhFunnel.js`)

### Step 1 – Import
```js
import { LightningElement } from 'lwc';                           // every LWC needs this
import { ShowToastEvent } from 'lightning/platformShowToastEvent'; // the small message box
import { funnel } from 'c/recruitmentSampleData';                // our demo data
```

### Step 2 – Declare properties
```js
export default class RhFunnel extends LightningElement {
    title = '';          // will become "My Funnel – Fall 2027"
    stages = [];         // will become the list of bars
    goalPercent = 0;     // will become 52
```
A property is a named value. The HTML can show it with `{title}`, `{goalPercent}`, and so on.

### Step 3 – Fill the properties in `connectedCallback()`
`connectedCallback()` runs **one time**, when the card appears on the page.

```js
connectedCallback() {
    // Card title: join text with +
    this.title = 'My Funnel – ' + funnel.term;

    // The bars: go through the stages one by one
    let biggestValue = funnel.stages[0].value;          // 412

    let newStages = [];                                 // empty list
    for (let i = 0; i < funnel.stages.length; i++) {   // i = 0, 1, 2, 3, 4
        let stage = funnel.stages[i];                   // current stage

        let percent = Math.round((stage.value / biggestValue) * 100);

        newStages.push({                                // add one item to the list
            label: stage.label,
            value: stage.value,
            barStyle: 'width: ' + percent + '%'         // e.g. "width: 29%"
        });
    }
    this.stages = newStages;                            // save the list
}
```
- `this.` means "the property of this card".
- `let` creates a temporary variable that is only used inside the method.
- `for (let i = 0; i < list.length; i++)` repeats once for each item in the list.
- `list.push({...})` adds an item to the end of a list.

### Step 4 – Handle a click
```js
handleOpenDashboard(event) {
    event.preventDefault();                             // stop the link from jumping
    let message = new ShowToastEvent({
        title: 'Open dashboard',
        message: 'Demo: this opens the funnel dashboard.',
        variant: 'info'
    });
    this.dispatchEvent(message);                        // show the message
}
```

---

## 3. The HTML file (example: `rhFunnel.html`)

### Show a value: `{property}`
```html
<lightning-card title={title} icon-name="standard:dashboard">
```
No quotes around `{...}`.

### Repeat for each item: `for:each`
```html
<template for:each={stages} for:item="stage">
    <div key={stage.label} class="rh-stage">
        <span>{stage.label}</span>
        <b>{stage.value}</b>
        <div class="rh-bar rh-bar_purple" style={stage.barStyle}></div>
    </div>
</template>
```
- `for:each={stages}` = loop over the `stages` list from the JS.
- `for:item="stage"` = the name of the current item inside the loop.
- `key={...}` is **required**: a value that's different for every row.

### Connect a click: `onclick={methodName}`
```html
<a slot="actions" href="#" onclick={handleOpenDashboard}>Open dashboard</a>
```
No `()` after the method name. `slot="actions"` puts the link in the card's top-right corner.

### Show/hide (not used yet, good to know)
```html
<template lwc:if={hasTasks}> ...shown only when hasTasks is true... </template>
<template lwc:else> <p>No tasks today</p> </template>
```

---

## 4. Sending info from a button to the JS: `data-...`

HTML (`rhActionItems.html`):
```html
<lightning-button label={row.actionLabel} data-name={row.name} data-action={row.actionLabel}
                  onclick={handleRowAction}></lightning-button>
```
JS:
```js
handleRowAction(event) {
    let personName = event.currentTarget.dataset.name;      // "Maria Gonzalez"
    let actionLabel = event.currentTarget.dataset.action;   // "Email"
}
```
`data-name` in HTML becomes `dataset.name` in JS.

---

## 5. Changing the screen after a click (example: `rhTasks.js`)

LWC redraws the screen when a property gets a **new** value. So when a task is ticked, we build a new list with a `for` loop and save it:
```js
let newList = [];
for (let i = 0; i < this.taskList.length; i++) {
    ...copy each task, change the clicked one...
    newList.push({ ... });
}
this.taskList = newList;      // the screen redraws here
```

---

## 6. The main page: `recruitmentHome`

No logic, it only places the cards in 3 columns:
```html
<c-rh-funnel></c-rh-funnel>
```
Component `rhFunnel` is written `<c-rh-funnel>` in HTML: add `c-`, and every capital letter becomes `-` + lowercase.

---

## Cheat sheet

| I want to… | Do this |
|---|---|
| Change a number or name | Edit `recruitmentSampleData.js` |
| Show a value | Property in JS, `{name}` in HTML |
| Calculate something | In `connectedCallback()` in JS (never in HTML) |
| Repeat rows | `for` loop in JS to build the list, `for:each` + `key` in HTML |
| React to a click | `onclick={methodName}` in HTML + method in JS |
| Change colours/spacing | The card's `.css` file (classes start with `rh-`) |
