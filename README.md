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

## Deploying to Cloudflare Workers (Static Assets)

The site is a static Hugo build deployed as a **Worker with Static Assets**
(`wrangler.toml` → `[assets] directory = "./public"`, no Worker script). It is
served from <https://mygosub.xnicollet.workers.dev>.

```sh
npx wrangler login        # once, opens a browser
npm run deploy            # build + wrangler deploy
```

`npm run deploy` runs a minified Hugo build and uploads `public/` as the Worker's
assets. `npm run preview` does the same but serves it locally through
`wrangler dev`, so `_headers`/`_redirects` behave like production.

### Dashboard (Git-connected) deploys

**Workers & Pages → mygosub → Settings → Build:**

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Environment variables: `HUGO_VERSION=0.171.2`, `NODE_VERSION=22`

`public/` must not be published as an output directory — the Worker config uploads
the assets itself.

### Custom domain

Attach `mygosub.com` under **Workers → mygosub → Settings → Domains & Routes →
Add custom domain**, then change `baseURL` in `hugo.toml` (and the author URL in
`params.authors`) to `https://mygosub.com/` and redeploy.

## License

The site's own code and prose are MIT licensed — see [LICENSE](LICENSE).

Third-party assets keep their own licenses:

- [PaperMod](https://github.com/adityatelange/hugo-PaperMod) — MIT (vendored as a
  git submodule; its `LICENSE` lives in `themes/PaperMod/`)
- Google Sans, Stack Sans Headline, Paper Mono — SIL Open Font License 1.1
  (see `static/fonts/*.txt`)

## Deploy troubleshooting

**`It seems that you have run `wrangler deploy` on a Pages project`**

Something is telling wrangler this is a Pages project. For this repo that can only
be `pages_build_output_dir` in `wrangler.toml` (or a leftover Deploy command of
`wrangler pages deploy`). The Worker setup uses `[assets] directory = "./public"`
instead — the two markers are mutually exclusive.

**`Missing entry-point to Worker script or to assets directory`**

Wrangler found neither a `main` script nor an `[assets]` block. Check that
`wrangler.toml` still has the `[assets]` section and that `public/` exists (run
`npm run build` first).

**`error code: 1042` when loading the workers.dev URL**

Per Cloudflare's docs that means no Worker is serving that hostname — the Worker
has not been deployed yet, or its `workers.dev` route is disabled in
**Workers → mygosub → Settings → Domains & Routes**.
