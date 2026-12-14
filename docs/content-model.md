# Content model

Everything a visitor reads on the page comes from the CMS, so someone who never
opens the code can reword it, reorder it or drop a section. The React
components hold layout, class names and screen reader labels, nothing else.

The schema is TypeScript in `src/payload/`. Payload generates
`src/payload-types.ts` from it (`npm run generate:types`), and `src/lib/types.ts`
derives every type the components use from that file, so a schema change that
breaks a component is a type error rather than a blank section.

## Page (global `homepage`)

| Field | Type |
|---|---|
| `seo` | group: page title, description, share image path, hide from search |
| `sections` | blocks: the seven section types below |

Blocks are what let an editor reorder the page. `SectionRenderer` turns each
one into its React component by `blockType`, so a new kind of section means
one block config, one React file and one line in the renderer.

Two things cross sections, on purpose:

- The 3D object across the page wears the first finish listed under Finishes.
  Drag a different finish to the top and the whole page changes colour.
- How it works turns the dial to the same minutes as the Hero, so the two never
  disagree.

Every section has an optional `anchorId`, which becomes the section's `id`. The
header links point at these (`#specs` and so on), so renaming or moving a
section doesn't break the nav.

### Sections

| Block | Fields | Notes |
|---|---|---|
| `hero` | `heading`, `intro`, `dialMinutes`, `dialUnit`, `scrollHint` | A line break in the heading is kept. `dialMinutes` (1 to 90) is how far the dial turns as you scroll. |
| `statement` | `text` | One paragraph, filled in letter by letter. Capped at 260 characters so it fits a screen. |
| `steps` | `heading`, `steps[]` | Each step has a title, body and a `pose`: twist, run or flip. Up to 4. |
| `details` | `heading`, `details[]` | Each has a title, body and a `focus`: dial, ring, base or port. The camera visits them in list order. |
| `specs` | `heading`, `groups[]` | Groups of plain text lines. |
| `finishes` | `heading`, `intro`, `finishes[]` | Name, note and three colours. Colours only accept `#rrggbb`, because the 3D renderer uses them directly. |
| `closing` | `heading`, `body`, `buttonLabel` | The button opens the waitlist. |

Poses and focus points are select fields rather than free text, so the editor
picks from what the renderer can actually do.

## Header, footer and waitlist (global `site-settings`)

`brandName` (the wordmark), `headerLinks`, `ctaLabel` (the header button), a
`waitlist` group with all of the dialog's copy including its error messages,
the footer tagline and links, `copyright` and `credits`.

## Collections

- `subscribers`: waitlist signups. `email` is unique. The public API can't
  read or create them; signups come in through `/api/subscribe`, which
  validates the email, drops bots that fill the hidden field, and treats a
  repeat signup as success. Only signed-in admins see the list.
- `users`: people who can sign in to `/admin`.
