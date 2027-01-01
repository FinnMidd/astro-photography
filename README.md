# Ethereal Lens

A photography portfolio for a fictional studio, built with Astro, Tailwind CSS and GSAP.

**[View the live demo](https://finnmidd.github.io/astro-photography/)**

![Ethereal Lens homepage, showing the hero and photo gallery](docs/screenshot.png)

## Features

- Filterable gallery, with categories generated from the content
- A page for each photo, built from Markdown with a validated schema
- Responsive WebP images, resized at build time
- Accessible mobile menu, visible focus states and reduced-motion support
- Per-page metadata and link previews

## Technical decisions

- **Static first.** Astro renders every page to HTML. JavaScript is only used for the menu, filters and scroll animations, and the content is readable without it.
- **CSS for the hero, GSAP for scroll.** The hero entrance is a CSS animation, so the first thing visitors see never waits for a script or image. GSAP handles the scroll-linked effects.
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
