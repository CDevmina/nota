# Stint

A product page for Stint, a desk timer I designed: a palm-sized aluminium puck
with one dial and a ring of 60 lights. You twist it to the minutes you want and
the ring counts them down. There's no app.

Stint is a concept. The page is real, though. Every word on it is edited in
Payload CMS at `/admin`, and saving a change updates the live page without a
redeploy. The product itself is drawn in 3D in the browser with three.js, built
from code rather than a model file, so its colours come straight from the CMS
too.

```
src/app/(frontend)   the page, Next.js 16 App Router
src/app/(payload)    the admin panel and Payload's API
src/payload          content schema, starting content, cache hook
src/components       sections, and stint/ for the 3D object
docs/                content model and hosting
```

Next.js on Vercel, content in MongoDB Atlas. The CMS runs inside the same app,
so it's one deploy and one database.

## What happens as you scroll

- **Hero.** Scrolling turns the dial from 0 to 25, one click per minute, and
  the big number behind it counts along. The ring fills as it turns.
- **Statement.** One paragraph fills in letter by letter.
- **How it works.** Three steps. The object acts out each one: twist, the ring
  draining, then flipping face down to pause.
- **Details.** The camera moves in on the dial, the light ring, the base and
  the port, in whatever order the CMS lists them.
- **Finishes.** Pick Graphite, Silver or Sage and the object recolours.
- **Waitlist.** A native `<dialog>` with one email field, validated by the same
  zod schema in the browser and on the server.

Each scroll section is a tall block with a screen-height `position: sticky`
child. One passive scroll listener per section writes progress to a CSS
variable, and the 3D canvases read the same progress in their own frame loop.
Nothing is pinned with JavaScript, React never re-renders while you scroll,
and each canvas stops drawing when it's off screen or when nothing has moved.

With reduced motion turned on, the sections collapse to normal height and the
object sits still in each section's final pose.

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
- A lighter first load for the 3D. three.js is already loaded after the page
  renders, but a still image in its place until it arrives would help slow
  phones.
- Real product photos, if Stint ever gets made.
