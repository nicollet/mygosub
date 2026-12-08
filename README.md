# MyGoSub Xavier Nicollet's blog

A Hugo blog using the [Henry](https://github.com/kaushikgopal/henry-hugo) theme,
with Tailwind CSS.

## Local development

Requirements:

- Hugo `0.171.2` (or newer)
- Node.js 22 (see `.nvmrc`)

```sh
npm ci
npm run css          # generate assets/css/output.css
hugo server --buildDrafts
```

To rebuild the CSS while developing, run this in a second terminal:

```sh
npm run css:watch
```

The theme is a git submodule. After a fresh clone:

```sh
git submodule update --init --recursive
```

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

`npm run build` initializes the theme submodule, compiles Tailwind, and runs a
minified Hugo build.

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
