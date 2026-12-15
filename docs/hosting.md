# Hosting

One Vercel project and one MongoDB database. The CMS runs inside the same
Next.js app as the site, so there is nothing else to deploy.

## MongoDB Atlas

The existing `Cluster0`, with a database of its own called `stint`.

- **Database user:** `stint-app`, with read and write on the `stint` database
  only, so a mistake here can't touch the other databases on the cluster.
- **Network access:** `0.0.0.0/0`. Vercel functions don't have fixed IP
  addresses, so there is no smaller list to allow. The user's password is what
  keeps the database closed.

## Vercel

Project `stint`, connected to this repo. Pushes to `main` deploy to
production; every other branch gets a preview.

Environment variables (Settings, Environment Variables):

| Name | What it is |
|---|---|
| `MONGODB_URI` | The Atlas connection string, with the database name `stint` in the path. |
| `PAYLOAD_SECRET` | A long random string that signs admin sessions. Changing it signs everyone out. |

Both are needed at build time as well as at run time, because the page is
built from the database during the deploy.

## First deploy

On its first start against an empty database the app loads the starting
content from `src/payload/seed-content.ts`, so the page is complete straight
away. It never runs again once the page has sections.

Then open `/admin` and create the first user. Until that user exists, anyone
who opens `/admin` can create it, so do it straight after the first deploy.
After that only a signed-in user can add others.

## How a change goes live

Saving in `/admin` calls `revalidatePath('/')`. The next visitor gets a fresh
build of the page and everyone after them gets that cached copy. No deploy,
no webhook.
