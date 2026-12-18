# Stint

A product page for Stint, a pair of noise-cancelling headphones built around
one idea: put them on and the room goes quiet. One dial on the right cup sets
how much of the room gets in, and that's the only control.

Stint is a concept. The page is real, though. Every word on it is edited in
Payload CMS at `/admin`, and saving a change updates the live page without a
redeploy.

The footage is stock video from Pexels, cut into frames that scrub as you
scroll (sources in [CREDITS.md](CREDITS.md)). The sound is made in the browser
with Web Audio, so there are no audio files, and it stays off until you press
the sound button in the header.

```
src/app/(frontend)   the page, Next.js 16 App Router
src/app/(payload)    the admin panel and Payload's API
src/payload          content schema, starting content, cache hook
src/components       sections, the frame player and the sound button
src/lib/sound.ts     the café, the quiet and the clicks
public/shots         frames cut from the clips by scripts/media.sh
docs/                content model and hosting
```

Next.js on Vercel, content in MongoDB Atlas. The CMS runs inside the same app,
so it's one deploy and one database.

## What happens as you scroll

- **Hero.** The clip plays as you scroll and the number counts up to 35 dB of
  noise gone. With sound on, a café fades out under it until it's quiet.
- **Statement.** One paragraph fills in letter by letter.
- **How it works.** Three steps, each with its own clip: putting them on,
  closing the room off, and staying there.
- **Listen.** Quiet, Aware or Open. The picture and the dB readout change, and
  with sound on you hear what each one lets through.
- **Waitlist.** A native `<dialog>` with one email field, validated by the same
  zod schema in the browser and on the server.

Each scroll section is a tall block with a screen-height `position: sticky`
child. One passive scroll listener per section writes progress to a CSS
variable, and CSS does the rest. The hero draws its frames to a canvas and
only redraws when the frame changes. Nothing is pinned with JavaScript and
React never re-renders while you scroll.

With reduced motion turned on, the sections collapse to normal height, the hero
shows its last frame and every step is listed at once.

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

## Footage

`src/lib/media.json` lists each clip, where it starts and how many frames to
cut. `scripts/media.sh` downloads them and writes the WebP frames with ffmpeg
and cwebp. A GitHub Action runs it whenever that file changes and commits the
frames, so you don't need ffmpeg locally.

## Content model

One global for the page, whose `sections` field is a list of six block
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
- Clips as CMS uploads (on Vercel Blob) instead of files picked by name, so a
  new step can bring its own footage without a deploy.
- Real product shots, if Stint ever gets made.
