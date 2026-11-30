# Portfolio

Personal site + blog built with [Jekyll](https://jekyllrb.com) and hosted on GitHub Pages.

Live at **https://oliveiramnando.github.io/portfolio/** (once Pages is enabled).

## Where to edit things

| What | File |
|---|---|
| Name, tagline, location, social links | `_config.yml` |
| Intro paragraph | `index.html` (hero section) |
| Projects (set `featured: true` to show on home) | `_data/projects.yml` |
| Profile photo | drop a file in `assets/img/` and point `author.avatar` at it |
| Colors / fonts | top of `assets/css/style.css` (`--accent`, etc.) |
| Blog posts | `_posts/YYYY-MM-DD-title.md` (template in `_drafts/`) |

## Deploy to GitHub Pages

1. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Initial portfolio site"
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**,
   branch **main**, folder **/ (root)** → Save.
3. Wait ~1 minute; the site appears at `https://oliveiramnando.github.io/portfolio/`.

**Want the shorter URL `https://oliveiramnando.github.io`?** Rename the repo to
`oliveiramnando.github.io` and set `baseurl: ""` in `_config.yml`.

## Run locally (optional)

Requires Ruby (on Windows: [RubyInstaller](https://rubyinstaller.org) with DevKit).

```bash
bundle install
bundle exec jekyll serve --livereload
# open http://localhost:4000/portfolio/
```

Add `--drafts` to preview posts in `_drafts/`.
