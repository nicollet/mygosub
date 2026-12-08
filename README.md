# MyGoSub Xavier Nicollet's blog

A Hugo blog using the [PaperMod](https://github.com/adityatelange/hugo-PaperMod)
theme. No CSS build step: PaperMod ships its own stylesheets, and site tweaks live in
`assets/css/extended/`.

## Local development

Requirements:

- Hugo `0.171.2` (or newer; PaperMod needs >= `0.158.0`)
- Node.js 22 (see `.nvmrc`) — only for `wrangler` deploys, not for building the site

```sh
npm run dev     # hugo server --buildDrafts --renderToMemory
```

`--renderToMemory` matters: without it the dev server writes into `public/`, so a
running dev server can leave `http://localhost:1313/...` URLs (and unminified
output) in the directory that `npm run deploy` uploads.

The theme is a git submodule. After a fresh clone:

```sh
git submodule update --init --recursive
```

### Site customisations (all outside the theme)

- `hugo.toml` — menus, social icons, `mainSections = ["posts"]`, favicon/og images
- `assets/css/extended/theme.css` — dark palette (`#1c2b33` teal)
- `assets/css/extended/fonts.css` + `static/fonts/` — Google Sans, Stack Sans Headline, Paper Mono
- `assets/css/extended/about.css` — `/about/` identity block
- `static/_redirects` — old Henry URLs (`/blog/*`, `/letter/*`, `/feed.xml`) → new ones

## Deploying to Cloudflare Pages

The site is configured for a Pages project named `mygosub`, which gives the URL
<https://mygosub.pages.dev>.

### Option 1: Git integration (recommended)

1. Push this repository to GitHub/GitLab.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages →
   Connect to Git**, and select the repository.
3. Use these build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `public`
   - **Root directory:** `/` (repository root)
4. Add these environment variables (Production and Preview):
   - `HUGO_VERSION` = `0.171.2`
   - `NODE_VERSION` = `22`
5. Set the project name to `mygosub` and deploy.

`npm run build` initializes the theme submodule and runs a minified Hugo build.

### Option 2: Direct upload

```sh
npm ci
npx wrangler login
npm run deploy
```

This builds the site and uploads `public/` to the `mygosub` Pages project.

### Custom domain

To use `mygosub.com` instead of `mygosub.pages.dev`, add the domain under the
Pages project's **Custom domains** tab, then change `baseURL` in `hugo.toml`
(and the author URL) to `https://mygosub.com/`.

## License

The site's own code and prose are MIT licensed — see [LICENSE](LICENSE).

Third-party assets keep their own licenses:

- [PaperMod](https://github.com/adityatelange/hugo-PaperMod) — MIT (vendored as a
  git submodule; its `LICENSE` lives in `themes/PaperMod/`)
- Google Sans, Stack Sans Headline, Paper Mono — SIL Open Font License 1.1
  (see `static/fonts/*.txt`)

## Deploy troubleshooting

**`[WARNING] It seems that you have run `wrangler deploy` on a Pages project` /
`[ERROR] Missing entry-point to Worker script or to assets directory`**

Something is running the *Workers* command against this Pages project.
`wrangler deploy` looks for a Worker entry point (`main`) or an `[assets]` block,
neither of which a Pages project has. Fix it by using the Pages command:

- Local: `npm run deploy` (runs `wrangler pages deploy public --project-name mygosub`).
- Dashboard: **Workers & Pages → mygosub → Settings → Build**, then
  - Build command: `npm run build`
  - Build output directory: `public`
  - Deploy command: `npx wrangler pages deploy` (or leave it empty — Pages uploads the
    output directory itself). Do **not** leave `npx wrangler deploy` there.

`CF_PAGES_URL` is set automatically on Pages builds, but it is the URL of *that
deployment* (`https://<hash>.mygosub.pages.dev`), not your production domain.
Don't feed it into `baseURL`: canonical links, `og:url`, the sitemap and the RSS
feed would all point at a different hash domain on every deploy. Keep a stable
`baseURL` in `hugo.toml` instead.
