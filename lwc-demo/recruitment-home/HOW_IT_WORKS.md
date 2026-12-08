# How the code works – simple version

The whole dashboard is **one component**: `recruitmentHome`. It has 4 files:

| File | What's in it |
|---|---|
| `recruitmentHome.html` | **Everything you see.** All text and numbers are typed here directly. |
| `recruitmentHome.css` | **The look.** Colours, sizes, spacing. |
| `recruitmentHome.js` | **One small job:** shows a "Demo" message when you click a button or link. |
| `recruitmentHome.js-meta.xml` | **Settings:** lets you add it to a page in Lightning App Builder. |

## The HTML file

It's normal HTML, split into sections with big comments:

```
1. PURPLE HEADER
2. THREE COLUMNS
   LEFT COLUMN   -> Quick Actions, My List Views, Helpful Links
   MIDDLE COLUMN -> Action Items, My Funnel
   RIGHT COLUMN  -> My Tasks, Upcoming Events, Announcements
```

**To change something, find the text and type over it.** For example, to change 42 new leads to 50:
```html
<div class="rh-tile-number">42</div>     <!-- change 42 to 50 -->
```

**To add a row**, copy an existing row and change the text. For example, a list view:
```html
<div class="rh-list-row">
    <a href="#" data-label="My Open Leads" onclick={handleClick}>My Open Leads</a>
    <span class="rh-count">214</span>
</div>
```

**Funnel bars**: the bar length is the `width` number (100% = full width):
```html
<div class="rh-bar-purple" style="width: 38%"></div>
```

Two Salesforce tags are used:
- `<lightning-tabset>` and `<lightning-tab label="...">` make the tabs in Action Items.
- `<lightning-icon icon-name="utility:email">` shows a Salesforce icon.

## The JS file

```js
handleClick(event) {
    event.preventDefault();                              // stop links jumping to "#"
    let label = event.currentTarget.dataset.label;       // read data-label="..." from the HTML
    let message = new ShowToastEvent({ title: label, message: 'Demo: this is not connected yet.', variant: 'info' });
    this.dispatchEvent(message);                         // show the message
}
```
Any button or link with `onclick={handleClick}` and `data-label="Something"` shows the message "Something – Demo: this is not connected yet."

## The CSS file

Each class starts with `rh-` (so it never clashes with Salesforce styles) and is grouped by section, the same order as the HTML. Example:
```css
.rh-header {
    background-color: #5b2c8c;   /* purple: change this to change the header colour */
}
```
