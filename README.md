# Stint

A product page for Stint, a desk timer I designed: a palm-sized aluminium puck
with one dial and a ring of 60 lights. You twist it to the minutes you want and
the ring counts them down. There's no app.

Stint is a concept. The page is real, though. Every word on it is edited in
Payload CMS at `/admin`, and saving a change updates the live page without a
redeploy.

The product shots are studio renders I made in Blender. The page shows them as
ordinary images and one scroll-driven image sequence, so nothing is drawn in 3D
in the browser.

```
src/app/(frontend)   the page, Next.js 16 App Router
src/app/(payload)    the admin panel and Payload's API
src/payload          content schema, starting content, cache hook
src/components       sections and the hero's frame sequence
public/shots         the product photos and the 40 hero frames
docs/                content model and hosting
```

Next.js on Vercel, content in MongoDB Atlas. The CMS runs inside the same app,
so it's one deploy and one database.

## What happens as you scroll

- **Hero.** Scrolling plays a 40-frame sequence of the dial turning from 0 to
  25 while the ring fills, and the number in the corner counts along.
- **Statement.** One paragraph fills in letter by letter.
- **How it works.** Three steps, each with its own photo: the dial from above,
  the ring part-drained, then the timer face down to pause.
- **Details.** Close-ups of the dial, the light ring, the base and the port, in
  whatever order the CMS lists them.
- **Finishes.** Pick Graphite, Silver or Sage and that photo fades in, with the
  background glow taking the finish's colour.
- **Waitlist.** A native `<dialog>` with one email field, validated by the same
  zod schema in the browser and on the server.

Each scroll section is a tall block with a screen-height `position: sticky`
child. One passive scroll listener per section writes progress to a CSS
variable, and CSS does the rest. The hero draws its frames to a canvas and
only redraws when the frame changes. Nothing is pinned with JavaScript and
React never re-renders while you scroll.

With reduced motion turned on, the sections collapse to normal height, the hero
shows its last frame and every step and detail is listed at once.

## Run it locally

You need Node 22 and a MongoDB. Docker is the quickest way to get one:

```bash
docker run -d --name stint-mongo -p 27017:27017 mongo:8

cp .env.example .env
# MONGODB_URI=mongodb://127.0.0.1:27017/stint
# PAYLOAD_SECRET=<any long random string>

npm install
npm run dev            # http://localhost:3000, admin at /admin
```

The first start against an empty database loads the starting content, so the
page is complete straight away. Open `/admin` to create your user and edit
anything.

After changing the schema in `src/payload/`, run `npm run generate:types` and
`npm run generate:importmap`.

## Content model

One global for the page, whose `sections` field is a list of seven block
types. An editor can reorder, remove or repeat sections, and each block maps
to a React component in `SectionRenderer`. A second global holds the header,
footer and waitlist copy, and a `subscribers` collection stores signups.
Details are in [docs/content-model.md](docs/content-model.md).

## Hosting

Vercel for the app, MongoDB Atlas for the data. The page is static HTML built
from the database; saving in the admin calls `revalidatePath('/')`, so the next
visit gets the new version. Setup and the two environment variables are in
[docs/hosting.md](docs/hosting.md).

## What I'd do next

- Tests for the two things that would break quietly: a save reaching the live
  page, and the waitlist accepting a repeat email.
- Photos as CMS uploads (on Vercel Blob) instead of files picked by name, so a
  new finish can bring its own photo without a deploy.
- Real product photos, if Stint ever gets made.
