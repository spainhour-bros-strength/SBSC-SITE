# spainhourbros.com — how to update the site

Everything you'll normally change lives in **`content.js`**: the headline, the about text, programs, apparel, prices, checkout links and the coaching form link. You don't need to touch `index.html`.

## Edit text, prices or links (no download needed)

1. In this repo, click **`content.js`**.
2. Click the **pencil icon** (✏️ "Edit this file") at the top right of the file.
3. Make your change. Only change what's inside the "quotes".
4. Click **Commit changes…** (green button) → **Commit changes**.
5. Wait 1–2 minutes and refresh spainhourbros.com. If you still see the old version, hard refresh (Ctrl+Shift+R) or open it in a private window.

## Common changes

**Change a price:** change `price: "29.99"` to the new number.

**Turn on a Buy button:** paste the checkout link between the quotes:
`link: "https://buy.stripe.com/abc123"`

**Add a program:** copy a whole program block, from `{` through `},`, paste it on the next line and change the name, tag, description and price. The cover is made automatically from the name.

**Fill in a program's page:** each program has its own page (click its card). In its block in `content.js`, fill in `length`, `days`, `level` and `equipment` for the "At a glance" boxes, plus `about` for the longer description (use `\n\n` to start a new paragraph) and `phases`. Anything left as `""` or `[ ]` is hidden.

**Remove a program:** delete its whole block, from `{` through `},`.

**Add apparel with a photo:**
1. Click **Add file → Upload files**, drag in the photo (e.g. `tee.jpg`) and commit.
2. Edit `content.js` and add a line inside `apparel: [ ]`:
   `{ name: "Logo Tee", tag: "Black · S–2XL", desc: "Heavyweight cotton tee.", price: "28.00", link: "", photo: "tee.jpg" },`

**Change a sample session:** each program page shows one real training day under "Sample session." These live in **`samples.js`**, one block per program. The `for:` name must match the program's name in `content.js`. Delete a block to hide that program's sample.

**Connect the coaching form:** paste your Formspree link into `formEndpoint: ""`.

## If something breaks

If a red bar says "Site content couldn't load," there's a typo in `content.js`. The usual culprits are a missing quote `"` or a missing comma `,` at the end of a line. To undo it:
open `content.js` → **History** (clock icon) → open the last working version → copy it back in, or just fix the typo and commit again.

## Files in this repo

| File | What it is |
|---|---|
| `content.js` | **All editable content** |
| `samples.js` | Sample session shown on each program page |
| `index.html` | Page layout and design (don't edit) |
| `logo.webp`, `logo-sm.webp`, `logo-black.webp` | Logos |
| `CNAME` | Connects the site to spainhourbros.com (don't edit or delete) |
