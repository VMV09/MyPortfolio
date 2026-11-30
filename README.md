# Vishruth M V Portfolio

Personal portfolio website for Vishruth M V, built to present engineering work, AI/ML research, technical seminars, publications, achievements, and contact information in one polished web experience.

Repository: https://github.com/VMV09/MyPortfolio

## Project Overview

This project is a React single-page portfolio application powered by Vite. It includes a custom in-app routing layer for detail pages, CSS animations, responsive portfolio sections, research and academic sections, and direct email contact.

The site is structured around these major sections:

- Research-oriented hero introduction
- About, experience, seminars, achievements, and social presence
- Flagship project case study pages under `/projects/:slug`
- Event detail pages under `/events/:slug`
- Publications and research links
- Direct email and professional profile links

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- CSS animations and lightweight React typing effects
- Lucide React for icons
- Direct email contact
- ESLint for code quality checks
- Sharp for build-time responsive WebP images

## Getting Started

### Prerequisites

- Node.js 24 (see `.nvmrc` and `package.json`)
- npm

### Installation

```bash
npm ci
```

### Local Development

```bash
npm run dev
```

Vite will print the local development URL, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The optimized production output is generated in `dist/`.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Environment Variables

Set `VITE_SITE_URL` in `.env` to the production HTTPS origin when building locally. The contact section uses a direct email link.

`VITE_SITE_URL` is your final HTTPS origin, without a subpath, query, or fragment. The build also detects Netlify's `URL` or Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. Set `VITE_SITE_URL` explicitly when using a custom domain. With no origin configured, local builds still work, but canonical URLs and the sitemap are omitted; `npm run check:release` rejects that output. These values are read at build time, so rebuild after changing them.

## Repository Structure

```text
.
|-- public/                  Original media and favicon
|-- scripts/                 Image preparation, HTML metadata, build checks
|-- tests/                   Routing and production-metadata checks
|-- src/
|   |-- components/          Reusable UI components
|   |-- components/events/   Event card components
|   |-- data/                Portfolio data for events, projects, publications
|   |-- layout/              Navbar and footer
|   |-- hooks/               Browser-history navigation
|   |-- lib/                 Navigation, colors, media, metadata helpers
|   |-- pages/               Detail views for projects and events
|   |-- sections/            Main homepage sections
|   |-- App.jsx              App composition and lightweight routing
|   |-- index.css            Global styles and Tailwind theme usage
|   `-- main.jsx             React entry point
|-- index.html               HTML shell and SEO metadata
|-- vite.config.js           Vite, React, Tailwind, and alias configuration
`-- package.json             Scripts and dependencies
```

## Updating Portfolio Content

Most visible portfolio content is stored directly in React section files or small data modules:

- Flagship project detail content: `src/data/flagshipProjects.js`
- Event detail content: `src/data/events.js`
- Research contributions: `src/data/researchContributions.js`
- Featured project cards: `src/sections/Projects.jsx`
- Contact details and form behavior: `src/sections/Contact.jsx`
- Hero copy and research calls to action: `src/sections/Hero.jsx`
- SEO title, description, and published routes: `src/data/siteMetadata.js`

Images, certificates and project screenshots live in `public/`. CV downloads are hidden until an approved PDF matching the confirmed academic record is available.

Original photos stay in `public/` for editing. Before development or a build, referenced images are converted to responsive WebP variants in the ignored `.cache/portfolio-media/` directory. Components use `ResponsiveImage` to select the appropriate variant. Production includes the optimized, content-hashed variants, résumé, favicon, and share image; originals, unused media, operating-system metadata, and repository documents such as `Logging Ideas.docx` are excluded. To add media, use a literal source path in a source/data file, then restart development or rebuild to regenerate the manifest. Missing source images are reported for content review and are not replaced with unrelated images.

## Routing Notes

The app does not use `react-router`. Internal navigation is handled in `src/App.jsx` with the History API:

- `/` renders the homepage sections.
- `/events/:slug` renders an event detail page.
- `/projects/:slug` renders a flagship project detail page.

When adding new events or projects, make sure each item has a unique `slug` and that links use the matching path.

Detail-page JavaScript loads only when needed. Each published event/project receives its own HTML shell with page-specific title, description, Open Graph/social tags, and canonical URL. Client navigation updates the same metadata and restores history scroll positions. Unknown URLs render the portfolio missing-page screen; configured hosts return HTTP 404 for them.

## Deployment Notes

Netlify and Vercel configuration files are included. Both build into `dist`, serve generated detail-page URLs directly, cache hashed assets, and send unknown URLs to `404.html` with status 404. Configure the host to use Node.js 24 and set the environment variables above. Connect the Git repository and select your production branch when you are ready to deploy.

Before release, run:

```bash
npm ci
npm run lint
npm test
npm audit
npm run build
npm run check:release
```

`robots.txt`, `sitemap.xml`, and canonical URLs are generated from the production origin and published routes. Verify the final HTTPS domain, résumé download, refresh on a detail URL, missing-page status, and contact delivery on the hosting preview before publishing. The repository CI uses Node.js 24, `npm ci`, lint, tests, an audit, and build checks. Set the GitHub repository variable `PORTFOLIO_SITE_URL` to your final origin if you want canonical metadata in CI artifacts.

The current configuration assumes hosting at the domain root. A GitHub Pages repository subpath requires additional base-path and route/asset changes; deploying this configuration unchanged under `/MyPortfolio/` is not supported. `npm run preview` is for local verification, not a public production server.

When committing, include new source components and referenced media (including `ResearchPortrait.jsx` and the Cisco logo). `.cache`, `node_modules`, and `dist` are regenerated and should stay untracked.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repo |
| `npm test` | Verify routing, link behavior, and HTML metadata |
| `npm audit` | Check the complete dependency tree for advisories |
| `npm run check:build` | Verify route shells, metadata, media, and split bundles |
| `npm run check:release` | Also require a production canonical URL and sitemap |
