# Seán White

Source for my personal academic website: **https://seanwhite674.github.io/**

I'm a PhD student in the StatML CDT at Imperial College London and the University of Oxford.

Built with [Astro](https://astro.build/) from the [Academic Portfolio Astro](https://github.com/rubzip/academic-portfolio-astro) template by Rubén Gijón (MIT licence).

## Running locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open **http://localhost:4321/**. Pages reload as you save.

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Local development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Deploying

Pushing to `main` builds and publishes the site to GitHub Pages automatically (see [.github/workflows/deploy.yml](.github/workflows/deploy.yml)).

The site is served from the root of `seanwhite674.github.io` (`base: '/'` in [astro.config.mjs](astro.config.mjs)). Internal links are built with `withBase()`, so if the site ever moves to a sub-path, changing `base` is all that is needed.

## Where to edit things

All content is Markdown in [src/content/](src/content/); settings are in [src/config/](src/config/).

| To change… | Edit |
| :--- | :--- |
| About page and sidebar (name, photo, short bio) | [src/content/bio.md](src/content/bio.md) |
| CV page (experience, education, skills) | [src/content/cv.md](src/content/cv.md) |
| Teaching | [src/content/teaching/](src/content/teaching/) (one file per course) |
| Projects | [src/content/projects/](src/content/projects/) |
| Blog posts | [src/content/posts/](src/content/posts/) |
| Publications and talks | [src/content/publications/](src/content/publications/), [src/content/talks/](src/content/talks/) |
| Sidebar links (GitHub, email, ORCID, LinkedIn…) | [src/config/social.ts](src/config/social.ts) |
| Site name, description, footer name | [src/config/site.ts](src/config/site.ts) |
| Page headings, and showing or hiding a section | [src/config/pages.ts](src/config/pages.ts) |
| Navbar labels | [src/config/navigation.ts](src/config/navigation.ts) |
| Profile photo | replace [public/avatar.jpg](public/avatar.jpg) |

### Adding an entry

Each content folder has a `_template.md`. Copy it to a new file **without** the leading `_` (e.g. `my-project.md`), fill it in, and it appears on the site. The file name becomes the page URL. Files starting with `_` are ignored.

Markdown supports LaTeX maths (`$...$` and `$$...$$`) and syntax-highlighted code blocks.

### Showing or hiding a section

Publications and Talks are currently hidden. To turn one on, add an entry and set `isActive: true` for it in [src/config/pages.ts](src/config/pages.ts). The navbar tab, pages, tags, RSS feed and sitemap all follow that switch.

### Troubleshooting

If a deleted post or page still shows up locally, Astro's content cache is stale: delete `.astro/data-store.json` and restart `npm run dev`. The deployed site always builds fresh.

## Licence

The site template is © Rubén Gijón, under the MIT licence; see [LICENSE](LICENSE). The written content and images are my own.
