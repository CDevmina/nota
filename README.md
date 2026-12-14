# Stint

A product page for Stint, a desk timer I designed: a palm-sized aluminium puck
with one dial and a ring of 60 lights. You twist it to the minutes you want and
the ring counts them down. There's no app.

Stint is a concept. The page is real, though. Every word on it lives in a
self-hosted Strapi CMS, and publishing a change updates the live site without a
redeploy. The product itself is drawn in 3D in the browser with three.js, built
from code rather than a model file, so its colours come straight from the CMS
too.

```
apps/web     Next.js 15, App Router, TypeScript, three.js
apps/cms     Strapi 5 on Postgres
docs/        content model and hosting notes
```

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

You need Node 22 and Postgres 16 (Docker is easiest).

```bash
docker compose up -d                 # Postgres on 5432

cd apps/cms
cp .env.example .env                 # fill the secrets, see the file
npm install
npm run develop                      # http://localhost:1337/admin
```

Create the admin user, then an API token with full access, and load the
starting content:

```bash
STRAPI_SEED_TOKEN=<token> npm run seed -- --media scripts/seed/media
```

The seed is safe to run twice. It replaces both single types and skips images
that are already uploaded. After that, everything is edited in the admin panel
and nothing reads the seed file at runtime.

For the site, create a second token, read-only this time:

```bash
cd apps/web
cp .env.example .env.local           # STRAPI_API_TOKEN = the read-only token
npm install
npm run dev                          # http://localhost:3000
```

Signups from the waitlist need one permission: in Strapi, Settings, Users &
Permissions, Roles, Public, tick `create` on Subscriber and nothing else. The
public role can add an email but never read the list back.

## Content model

One single type for the page, `homepage`, whose `sections` field is a dynamic
zone of seven section components. An editor can reorder, remove or repeat
sections. Each one maps to a React component in `SectionRenderer`. A second
single type, `site-setting`, holds the header, footer and waitlist copy, and
`subscriber` stores signups. Details are in [docs/content-model.md](docs/content-model.md).

## Hosting

Railway, as three services: Postgres, `cms` with a volume for uploads, and
`web`. The site reads the CMS over Railway's private network, so the read token
and the CMS traffic never leave the project. A Strapi webhook calls
`/api/revalidate` on publish. See [docs/railway-setup.md](docs/railway-setup.md).

## What I'd do next

- Tests for the two things that would break quietly: publishing reaching the
  live site, and the waitlist accepting a repeat email.
- A lighter first load for the 3D. three.js is already loaded after the page
  renders, but a still image in its place until it arrives would help slow
  phones.
- Real product photos, if Stint ever gets made.
