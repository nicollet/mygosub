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

### Previewing the built Worker locally

```sh
npm run preview       # build with drafts + http://localhost:8787/, then wrangler dev
npm run preview:dev   # same build, served through the password gate
```

Don't preview with the deploy build (`npm run build`): it bakes
`baseURL = https://mygosub.xnicollet.workers.dev/` into every link, so the page served
on `localhost:8787` points back at the deployed site. The home page itself is local,
but the first thing you click (post title, `Writing`, `Tags`, `About`) leaves the
preview and lands on the old deployment. `build:local` keeps `baseURL` on
`http://localhost:8787/`, so the whole preview stays local.

The local preview includes drafts (they get the DRAFT badge from
`assets/css/extended/draft.css`). To check what will actually ship, use
`npm run build` — it drops drafts and restores the production URL.

Keep the preview on port 8787: `wrangler dev` silently moves to 8788 when 8787 is
busy, and the links baked into the page would still say `:8787` (pointing at the
older, still-running session).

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

## Deploying

Two Cloudflare **Workers with Static Assets** serve the same Hugo build:

| Environment | Worker | URL | Access |
|---|---|---|---|
| production | `mygosub` | <https://mygosub.xnicollet.workers.dev> | public |
| dev | `mygosub-dev` | <https://mygosub-dev.xnicollet.workers.dev> | HTTP Basic Auth (user `dev`) |

Both are plain static Workers (`[assets] directory = "./public"`, no Pages project).
The only difference is that the dev Worker adds `dev/worker.js` in front of the
assets to check a password, and builds with the dev `baseURL` so its canonical
links / sitemap / RSS point at the dev hostname.

One-time setup per machine:

```sh
npx wrangler login
```

### Production

```sh
npm run deploy
```

Builds minified output and runs `wrangler deploy` → <https://mygosub.xnicollet.workers.dev>

### Dev (password protected)

```sh
npm run deploy:dev
```

Builds with `--baseURL https://mygosub-dev.xnicollet.workers.dev/` and runs
`wrangler deploy -c wrangler.dev.toml` → <https://mygosub-dev.xnicollet.workers.dev>

- username: `dev`
- password: stored in the Worker **secret** `DEV_PASSWORD` (never in the repo)

Every request, including static files, is checked against it: the dev Worker uses
`run_worker_first = true`, so assets cannot bypass the gate. Responses also carry
`X-Robots-Tag: noindex, nofollow`.

#### Change the dev password

```sh
printf '%s' 'the-new-password' | npx wrangler secret put DEV_PASSWORD -c wrangler.dev.toml
```

The secret is applied to a new version immediately. If the old password still
works, run `npm run deploy:dev` once. Browsers cache Basic Auth credentials per
host, so test in a private window (or restart the browser) after changing it.

### Dashboard (Git-connected) deploys

**Workers & Pages → mygosub → Settings → Build:**

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Environment variables: `HUGO_VERSION=0.171.2`, `NODE_VERSION=22`

`public/` must not be published as an output directory — the Worker config uploads
the assets itself. The dev Worker is deployed from the CLI (`npm run deploy:dev`),
not from Git, so password changes never appear in the repo.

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
