# Aman Sandhu Boutique

Vite + React single-page digital lookbook for Aman Sandhu Boutique.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Deploy to Cloudflare Pages

In the Pages project settings, use:

| Setting | Value |
| --- | --- |
| Root directory | `app` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `22.12.0` or newer, using `NODE_VERSION=22.12.0` |

Configure the optional `VITE_*` boutique contact variables in the Pages build
environment to override the defaults in `src/data/boutique.ts`. These values
are public because Vite embeds them in the browser bundle; do not add secrets.
There is no server-side API or Cloudflare Worker required.

The `public/_redirects` file provides the SPA fallback for direct route requests.
