# Yuliia Tkachenko — Portfolio

A personal portfolio site for Yuliia Tkachenko, a software developer. It is a single animated page with a summary, tech stack, work experience, education, and a portfolio of front-end and UI/UX projects. Each project has a video preview and links to the live demo and source code.

**Live:** [yuliia-tkachenko.dev](https://www.yuliia-tkachenko.dev/)

![Hero section](docs/screenshots/desktop-top.webp)

## Screenshots

| Tech stack | Experience |
| --- | --- |
| ![Skills section](docs/screenshots/desktop-skills.webp) | ![Experience section](docs/screenshots/desktop-experience.webp) |

| Portfolio | Mobile |
| --- | --- |
| ![Portfolio section](docs/screenshots/desktop-portfolio.webp) | <img src="docs/screenshots/mobile-top.webp" alt="Mobile view" width="260"> |

## Features

- Scroll-triggered reveal, text and parallax animations built with GSAP and SplitType
- A color scheme that changes automatically every 12 seconds
- A sticky header that highlights the section in view, plus a mobile menu
- Project videos that load only when they scroll into view, with poster images
- A downloadable PDF resume
- A responsive layout, with Open Graph and Twitter Card metadata

## Tech stack

- [Next.js 16](https://nextjs.org/) (Pages Router, Turbopack) and React 19
- TypeScript
- Tailwind CSS 3 with `tailwind-merge` and `classnames`
- GSAP and ScrollTrigger, SplitType, and `react-intersection-observer`
- Font Awesome icons
- ESLint 9 and Prettier

## Getting started

### Prerequisites

- **Node.js 20.9 or newer** (required by Next.js 16)
- npm

### Install and run locally

```bash
git clone https://github.com/ecspetra/yuliia-tkachenko-front-end-developer.git
cd yuliia-tkachenko-front-end-developer
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Use `npm run dev -- -p 4000` to run on a different port.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the static site into `out/` |
| `npm run start` | Serves `out/` locally with [`serve`](https://github.com/vercel/serve) to preview the production build (run `build` first; `npm start -- -l 4000` changes the port) |
| `npm run lint` | Runs ESLint on the project |

No environment variables are needed.

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js on its own, so the default settings work.
3. Optionally, add a custom domain in **Project → Settings → Domains**.

Each push to the main branch triggers a new deployment.

### Any static host

The project is built as a static export (`output: 'export'` in `next.config.js`), so no Node.js server is needed:

```bash
npm ci
npm run build            # writes the site to out/
```

Upload the contents of `out/` to any static host (GitHub Pages, Netlify, Cloudflare Pages, S3, nginx, and so on).

## Project structure

```
public/
  assets/images/      # Static images (banners, project previews, OG image)
  assets/videos/      # Project preview videos and their posters
  favicon/            # Favicons and web manifest
  resume/             # Downloadable resume PDF
src/
  pages/              # Next.js entry: index, _app, _document (meta tags)
  app/components/     # Shared UI: Header, Footer, Button, Section, Title…
  app/assets/         # SVG shapes and background animations as components
  components/         # Page sections: TopBanner, Summary, Skills, Experience,
                      # Education, Portfolio, BottomBanner
  constants/          # Content and config: projects, experience, skills,
                      # contacts, links, color schemes, section anchors
  context/            # Color scheme context
  hooks/              # useScrollReveal, useParallax, useActiveSection…
  lib/                # GSAP setup, cn() class helper
  styles/globals.css  # Tailwind layers and CSS variables for color schemes
```

## Updating content

Most of the content lives in `src/constants/`, so you can change it without touching any components:

- `projectsList.ts`: portfolio projects (title, stack, description, links, video and poster)
- `experienceList.ts`: work history
- `skillsList.ts`: the tech stack list
- `contactsList.ts` and `links.ts`: contacts, social profiles, and the resume file name

Put new images and videos in `public/assets/`, and replace the resume in `public/resume/`. If you rename the resume file, also update `RESUME_FILE_NAME` in `links.ts`.

## Author

**Yuliia Tkachenko**: [GitHub](https://github.com/ecspetra) · [LinkedIn](https://www.linkedin.com/in/tkachenko-yuliia-v)
