# Content model

Everything a visitor reads on the page comes from the CMS, so someone who never
opens the code can reword it, reorder it or drop a section. The React
components hold layout, class names and screen reader labels, nothing else.

The schema is TypeScript in `src/payload/`. Payload generates
`src/payload-types.ts` from it (`npm run generate:types`), and `src/lib/types.ts`
derives every type the components use from that file, so a schema change that
breaks a component is a type error rather than a blank section.

## Page (global `keyboard`)

| Field | Type |
|---|---|
| `seo` | group: page title, description, share image path, hide from search |
| `sections` | blocks: the eight section types below |

Blocks are what let an editor reorder the page. `SectionRenderer` turns each
one into its React component by `blockType`, so a new kind of section means
one block config, one React file and one line in the renderer.

Every section has an optional `anchorId`, which becomes the section's `id`. The
header links point at these (`#specs` and so on), so renaming or moving a
section doesn't break the nav.

### Sections

| Block | Fields | Notes |
|---|---|---|
| `intro` | `eyebrow`, `heading`, `intro`, `scrollHint` | Split the heading in two with a line break: the lines sit either side of the video and part as it opens. |
| `statement` | `text` | One paragraph, filled in letter by letter. Capped at 260 characters so it fits a screen. |
| `layers` | `heading`, `intro`, `layers[]` | The exploded view, top layer first. Each has a name, a note and a `part` (keycaps, switches, plate, foam, pcb or case) that picks its drawing. 2 to 6. |
| `typetest` | `heading`, `intro`, `sample`, `prompt`, `switches[]` | `sample` is the line to type. Each switch has a name, a note and a `feel`: linear, tactile or clicky, which sets the sound. Up to 3. |
| `numbers` | `heading`, `stats[]` | Each stat is a `value`, a `unit`, a label and a note. Decimals are kept as typed. 2 to 5. |
| `day` | `heading`, `moments[]` | Each moment has a `time`, a title, a body and a `shot`: hands, keys or late, which picks its clip. Up to 3. |
| `specs` | `heading`, `groups[]` | Groups of label and value rows. |
| `closing` | `ticker`, `heading`, `body`, `buttonLabel` | The ticker loops across the top. The button opens the waitlist. |

Parts, feels and shots are select fields rather than free text, so the editor
can only pick something there's a drawing, a sound or a clip for.

Earlier versions of the page are still in the database, untouched: the desk
timer in the global `homepage` and the headphones in `page` (with their header
and footer in `site-settings` and `site`). Going back to either is a revert of
the code rather than a restore of content.

## Header, footer and waitlist (global `keyboard-site`)

`brandName` (the wordmark), `headerLinks`, `ctaLabel` (the header button), a
`waitlist` group with all of the dialog's copy including its error messages,
the footer tagline and links, `copyright` and `credits`.

## Collections

- `subscribers`: waitlist signups. `email` is unique. The public API can't
  read or create them; signups come in through `/api/subscribe`, which
  validates the email, drops bots that fill the hidden field, and treats a
  repeat signup as success. Only signed-in admins see the list.
- `users`: people who can sign in to `/admin`.
