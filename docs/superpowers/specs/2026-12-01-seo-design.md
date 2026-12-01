# SEO — design (short)

**Why:** get fuxx.fitzfitz.site into search engines, found both by its name and by searches like
"terminal for AI coding agents". Approved 2026-12-01.

**Goals:** a sitemap search engines can read, a search title/description with the terms people search,
structured data that marks the page as a macOS app, and the site registered in Google Search Console and
Bing Webmaster Tools.
**Non-goals:** new pages or copy on the page itself; the visible H1 ("Your not-so-friendly neighborhood
CLI.") stays. **Anti-goals:** a claim in the meta or JSON-LD that `src/content/inventory.ts` doesn't back
(no "open source": fuxx-cli has no license file).

## Approaches
- **Static files (picked):** `public/sitemap.xml` + `public/robots.txt` with a `Sitemap:` line. One page,
  so nothing to generate. Cloudflare's managed robots.txt merges its rules into ours.
- A server route that builds the sitemap: overkill for one URL.
- Registration: Search Console **domain** property verified through Cloudflare's one-click DNS (picked)
  vs a URL-prefix property with a meta tag (needs a code from the user and a second deploy).

## The change
- `<title>`, `og:title`, `twitter:title`: **fuxx — a GPU terminal for AI coding agents on macOS**
- description (meta, og, twitter): *A native, GPU-fast macOS terminal for running Claude Code, agy, Codex
  and other AI coding agents side by side. It tells you which one needs you.*
- JSON-LD `SoftwareApplication`: name, description, url, `operatingSystem: macOS`,
  `applicationCategory: DeveloperApplication`, `offers` price 0 (builder's call: install is free),
  `downloadUrl` = the site's /install, image = og.png.
- `public/robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: https://fuxx.fitzfitz.site/sitemap.xml`.
- `public/sitemap.xml`: the one URL.
- Tests: `tests/build.test.ts` checks the title, description, JSON-LD, sitemap and robots in `dist`.

## Left to the user
Search Console (domain property, Cloudflare verify, submit the sitemap) and Bing (import from Google).
