# Content model

Everything a visitor reads on the page comes from Strapi, so someone who never
opens the code can reword it, reorder it or drop a section. The only things in
the React components are layout, class names and screen reader labels.

## `homepage` (single type)

| Field | Type |
|---|---|
| `seo` | component `shared.seo` |
| `sections` | dynamic zone of the seven section components below |

The dynamic zone is what lets an editor reorder the page. `SectionRenderer`
turns each entry into its React component by `__component`, so adding a new
kind of section means one schema file, one React file and one line in the
renderer.

Two things cross sections, on purpose:

- The 3D object across the page wears the first finish listed under Finishes.
  Drag a different finish to the top and the whole page changes colour.
- How it works turns the dial to the same minutes as the Hero, so the two never
  disagree.

Every section has an optional `anchorId`, which becomes the section's `id`. The
header links point at these (`#specs` and so on), so renaming or moving a
section doesn't break the nav.

### Sections

| Component | Fields | What the editor controls |
|---|---|---|
| `sections.hero` | `heading`, `intro`, `dialMinutes`, `dialUnit`, `scrollHint` | A line break in the heading is kept. `dialMinutes` (1 to 90) is how far the dial turns as you scroll. |
| `sections.statement` | `text` | One paragraph, filled in letter by letter. |
| `sections.steps` | `heading`, `steps[]` | Each step has a title, body and a `pose`: twist, run or flip. Up to 4. |
| `sections.details` | `heading`, `details[]` | Each detail has a title, body and a `focus`: dial, ring, base or port. The camera visits them in list order. |
| `sections.specs` | `heading`, `groups[]` | Groups of plain text lines (`spec.group`, `spec.item`). |
| `sections.finishes` | `heading`, `intro`, `finishes[]` | Name, note and three colours. The colour fields only accept `#rrggbb`, because the 3D renderer uses them directly. |
| `sections.closing` | `heading`, `body`, `buttonLabel` | The button opens the waitlist. |

Poses and focus points are enumerations rather than free text, so the editor
picks from what the renderer can actually do.

## `site-setting` (single type)

The parts every page shares: `brandName` (the wordmark), `headerLinks`, `cta`
(the header button's label), `orderModal` (all the waitlist dialog's copy,
including its error messages), the footer tagline and links, `copyright` and
`credits`.

## `subscriber` (collection type)

Waitlist signups. `email` is unique, so a repeat signup is caught by the
database and the site tells that person they're already on the list rather
than showing an error. Draft and publish is off, since a signup isn't a draft.

## Permissions

- Public role: `create` on `subscriber` only. Never `find`, or anyone could
  download the list.
- The site reads content with a read-only API token, held server-side in
  `STRAPI_API_TOKEN`. It never reaches the browser.
