# Content model

Everything a visitor reads on the page comes from the CMS, so someone who never
opens the code can reword it, reorder it or drop a section. The React
components hold layout, class names and screen reader labels, nothing else.

The schema is TypeScript in `src/payload/`. Payload generates
`src/payload-types.ts` from it (`npm run generate:types`), and `src/lib/types.ts`
derives every type the components use from that file, so a schema change that
breaks a component is a type error rather than a blank section.

## Page (global `page`)

| Field | Type |
|---|---|
| `seo` | group: page title, description, share image path, hide from search |
| `sections` | blocks: the six section types below |

Blocks are what let an editor reorder the page. `SectionRenderer` turns each
one into its React component by `blockType`, so a new kind of section means
one block config, one React file and one line in the renderer.

Every section has an optional `anchorId`, which becomes the section's `id`. The
header links point at these (`#specs` and so on), so renaming or moving a
section doesn't break the nav.

### Sections

| Block | Fields | Notes |
|---|---|---|
| `hero` | `heading`, `intro`, `countTo`, `countUnit`, `scrollHint` | A line break in the heading is kept. `countTo` (1 to 99) is the number the corner counts up to as you scroll. |
| `statement` | `text` | One paragraph, filled in letter by letter. Capped at 260 characters so it fits a screen. |
| `steps` | `heading`, `steps[]` | Each step has a title, body and a `pose`: put-on, close-off or stay, which picks its clip. Up to 4. |
| `specs` | `heading`, `groups[]` | Groups of plain text lines. |
| `listen` | `heading`, `intro`, `modes[]` | Each mode has a name, a note and a `level`: quiet, aware or open, which sets the readout and the sound. |
| `closing` | `heading`, `body`, `buttonLabel` | The button opens the waitlist. |

Poses and levels are select fields rather than free text, so the editor can
only pick something there's a clip or a sound for.

The page used to live in a global called `homepage` (the desk timer). That
document is still in the database, untouched, so going back is a revert of the
code rather than a restore of content.

## Header, footer and waitlist (global `site`)

`brandName` (the wordmark), `headerLinks`, `ctaLabel` (the header button), a
`waitlist` group with all of the dialog's copy including its error messages,
the footer tagline and links, `copyright` and `credits`.

## Collections

- `subscribers`: waitlist signups. `email` is unique. The public API can't
  read or create them; signups come in through `/api/subscribe`, which
  validates the email, drops bots that fill the hidden field, and treats a
  repeat signup as success. Only signed-in admins see the list.
- `users`: people who can sign in to `/admin`.
