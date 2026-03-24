# Personal Website

A bold, editorial, animation-rich personal website built with Astro.

## Stack

- Astro + TypeScript
- Astro Content Collections (projects + writings)
- MDX-ready content pipeline
- RSS + Sitemap + Open Graph metadata

## Routes

- `/` Home (includes "Now" section)
- `/about`
- `/projects`
- `/writings`
- `/writings/[slug]`
- `/rss.xml`

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Content editing

- Writings: `src/content/writings/*.md`
- Projects: `src/content/projects/*.md`
- Site identity/contact/socials: `src/config/site.ts`

## Deployment

See `DEPLOYMENT.md` for Dokku + GitHub Actions setup.
