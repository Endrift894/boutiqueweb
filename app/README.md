# Aman Sandhu Boutique

Vite + React single-page digital lookbook for Aman Sandhu Boutique.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Deploy to Cloudflare Workers

This project deploys as a Cloudflare Worker with static assets. Keep the
GitHub-connected Workers deployment enabled and configure the build settings:

| Setting | Value |
| --- | --- |
| Root directory | `app` |
| Build command | `npm run build` |
| Node.js version | `22.12.0` or newer |

`wrangler.jsonc` configures the Worker to publish `./dist` as static assets and
serve `index.html` for unmatched routes. There is no separate output-directory
setting for Workers Builds: Wrangler reads the assets directory from this
configuration. Do not configure the project as Cloudflare Pages or point it at
the repository's source `index.html`.

Vite builds the production HTML entry and rewrites its development
`/src/main.tsx` entry to hashed JavaScript and CSS bundles in `dist/assets/`.
Cloudflare Workers static assets serve those files with their correct MIME
types. The `public/_redirects` file is retained for compatibility with Pages
but SPA routing on Workers is configured in `wrangler.jsonc`.

Configure optional `VITE_*` boutique contact variables in the Workers build
environment to override defaults in `src/data/boutique.ts`. These values are
public because Vite embeds them in the browser bundle; do not add secrets.
