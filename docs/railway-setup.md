# Railway setup

One project, three services.

## Services

### 1. Postgres
Railway's Postgres plugin. Exposes `DATABASE_URL`.

### 2. `cms`: Strapi 5
- Root directory: `apps/cms`
- **Volume mounted at `/app/public/uploads`.** This is what makes uploaded
  media survive a redeploy. Mount it *before* uploading anything.
- Public domain enabled, for the admin panel and for image URLs.

Variables:

```
DATABASE_CLIENT=postgres
DATABASE_URL=${{Postgres.DATABASE_URL}}
DATABASE_SSL=false
NODE_OPTIONS=--max-old-space-size=2048
APP_KEYS=<4 comma-separated random base64 strings>
API_TOKEN_SALT=<random>
ADMIN_JWT_SECRET=<random>
TRANSFER_TOKEN_SALT=<random>
JWT_SECRET=<random>
ENCRYPTION_KEY=<random>
NODE_ENV=production
HOST=0.0.0.0
PORT=1337
```

### 3. `web`: Next.js
- Root directory: `apps/web`
- Public domain enabled. This is the site's address.

Variables:

```
STRAPI_INTERNAL_URL=http://${{cms.RAILWAY_PRIVATE_DOMAIN}}:1337
NEXT_PUBLIC_STRAPI_URL=https://<cms public domain>
STRAPI_API_TOKEN=<read-only token from Strapi admin>
REVALIDATE_SECRET=<random>
```

## Networking

Server-side fetches go over Railway's **private network**
(`cms.railway.internal`), so CMS traffic never leaves the project, costs no
egress, and the CMS needs no public exposure for the site to render. The
**public** CMS domain is used for two things only: the admin panel, and the
image URLs the browser resolves. 

Use **reference variables** (`${{Postgres.DATABASE_URL}}`,
`${{cms.RAILWAY_PRIVATE_DOMAIN}}`) instead of pasted values, so the
services are actually wired together rather than copy-pasted.

## Order of operations

1. Postgres first.
2. `cms` second: deploy, confirm the admin panel loads, create the admin user,
   then mount the volume and check that an upload survives a redeploy.
3. `web` last: confirm it can reach `cms` over the private domain.

## After a deploy

- An upload survives a redeploy (test it, don't assume).
- Publishing a change in Strapi updates the live site without a deploy. The
  webhook is Settings, Webhooks, on publish of Homepage and Site Settings,
  `POST https://<web domain>/api/revalidate` with header
  `x-revalidate-secret: <REVALIDATE_SECRET>`.
