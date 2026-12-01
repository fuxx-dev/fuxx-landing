<h1 align="center">fuxx-landing</h1>

<p align="center">
  The landing site for <a href="https://github.com/fitzfitz/fuxx-cli">fuxx</a>, the terminal for people who run AI coding agents.<br>
  <a href="https://fuxx.fitzfitz.site"><strong>fuxx.fitzfitz.site</strong></a>
</p>

TanStack Start (React) on Vite 8 with the Cloudflare Vite plugin: the page is prerendered to static HTML and served
from a Cloudflare Worker. GSAP drives the scroll choreography; the hero is a lazily loaded three.js scene with a
static SVG fallback (no WebGL, or reduced motion).

## Develop

```sh
pnpm install
pnpm dev          # local dev server
pnpm test         # unit and component tests (vitest)
pnpm typecheck
pnpm build        # fetches the latest fuxx release, then prerenders into dist/
pnpm test:build   # checks the prerendered page (titles, links, image attributes)
```

## Screenshots

The images in `public/shots/` are fuxx's own off-screen renders. After a fuxx release:

```sh
(cd ../fuxx-cli && scripts/ui-shots.sh --png)   # renders every screen into fuxx-cli/target/ui-shots/
pnpm sync-shots                                  # picks the ones in shots.manifest.json → AVIF + WebP ≤ 120 KB
```

`shots.manifest.json` maps a render to a site image (with alt text, display width and an optional crop). Look at
every image before committing: renders must not show personal paths or real repository history.

## Content

Every capability the page claims lives in `src/content/inventory.ts`; `tests/coverage.test.ts` fails if one isn't
shown, or if the page shows one that isn't listed.

## Deploy

```sh
pnpm ship         # build + wrangler deploy (not `pnpm deploy`: that's a built-in pnpm command) (Worker "fuxx-landing", custom domain fuxx.fitzfitz.site)
```
