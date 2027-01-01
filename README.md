# Ethereal Lens

![Six screens from Ethereal Lens on desktop and mobile: the homepage, photo sections and pages in different colours, and the grid of all photographs](docs/screenshot.webp)

A photography portfolio for a fictional studio, built with Astro and Tailwind CSS. Every photograph sets the colours of the page around it.

**[View the live demo](https://finnmidd.github.io/astro-photography/)**

## Features

- Featured photos shown near full screen, each in colours based on the photo
- Titles that are expanded for wide photos and condensed for tall ones
- A grid of every photo, with previous and next links between them
- A header that stays visible and matches the section beneath it
- A page for each photo, built from Markdown with a validated schema
- Responsive WebP images, resized at build time
- Visible focus states and reduced-motion support
- Per-page metadata and link previews

## Technical decisions

- **Static first.** Astro renders every page to HTML. JavaScript only recolours the header, leaves the trail of photos in the footer and picks the photo to animate, and everything else works without it.
- **Motion in CSS.** Photos grow into their own pages with cross-document view transitions. Browsers without support load the page as usual.
- **Checked colours.** Each photo sets a `ground` and an `ink` colour in its frontmatter. The build fails if their contrast ratio is below 4.5.
- **Typed content.** Photos live in `src/content/photos` and are checked against the schema in `src/content.config.ts`. Invalid frontmatter fails the build, and drafts only appear in development.
- **Base path in one place.** The site is served from a subdirectory on GitHub Pages, so internal links go through the `withBase` helper in `src/utils/url.ts`.

## Getting started

Requires [Node.js](https://nodejs.org/) 22.22 or later.

```bash
git clone https://github.com/FinnMidd/astro-photography.git
cd astro-photography
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Type check the project |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Preview the built site |

The build downloads images from Unsplash, so it needs an internet connection.

## Deployment

Pushing to `main` type checks, builds and deploys the site to GitHub Pages. To deploy a fork, change `site` and `base` in `astro.config.mjs`.

## Credits and licence

The photographs come from [Unsplash](https://unsplash.com) and are not my work. Camera details and dates are sample data.

The code is available under the [MIT licence](LICENSE), which does not cover the photographs.
