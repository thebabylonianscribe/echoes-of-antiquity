# Echoes of Antiquity — MVP

Static Jekyll site with a browser-side Sumerian sign and word lookup prototype.

## Deploy on GitHub Pages (recommended: GitHub Actions)

1. Create a GitHub repository. For a project site, note its exact repository name.
2. Upload the **contents** of this folder to the repository root (so `_config.yml` is at the root).
3. In `_config.yml`, set `baseurl: "/YOUR-REPOSITORY-NAME"` for a project site. If the repository is named `YOUR-USERNAME.github.io`, use `baseurl: ""`.
4. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
5. Push to the `main` branch. The workflow in `.github/workflows/pages.yml` builds and deploys the site.
6. Watch **Actions** until the Pages deployment finishes. GitHub will show the published URL in **Settings → Pages**.

The translator loads JSON from paths that respect `baseurl`, so it works on both project and user/organization sites.

## Test locally

Install Ruby and Bundler, then run:

```sh
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`. For local root testing, temporarily set `baseurl: ""` or run Jekyll with an override.

## Important content note

The small included dataset is illustrative and not a scholarly dictionary. Verify readings, glosses, citations, and reuse permissions before expanding or presenting entries as authoritative.
