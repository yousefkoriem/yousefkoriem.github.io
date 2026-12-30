# Yousef Koriem — Portfolio

Personal portfolio website for **Yousef Koriem** (Machine Learning Engineer), built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS v4**, and automatically deployed to **GitHub Pages** via **GitHub Actions**.

Live site: [https://yousefkoriem.is-a.dev](https://yousefkoriem.is-a.dev)

## Project Structure

- `src/data/portfolio.ts` — Centralized profile, education, services, projects, skills, and contact data
- `src/components/` — Modular responsive React components:
  - `Navbar.tsx` — Sticky header with active section tracking and mobile drawer
  - `Hero.tsx` — Hero intro, calls to action, social links, and GitHub profile avatar card
  - `EducationSection.tsx` — Academic background (DEPI & FCAI)
  - `ServicesSection.tsx` — Machine learning and data analysis services
  - `ProjectsSection.tsx` & `GitHubReposGrid.tsx` — Filterable featured projects plus public repositories synced automatically from `@yousefkoriem` on GitHub
  - `src/lib/github.ts` — Build-time GitHub REST API fetcher with offline fallback
  - `SkillsSection.tsx` — Categorized technical stack and soft skills
  - `ContactSection.tsx` — Direct email, copy-to-clipboard button, and blog card
  - `Footer.tsx` — Footer with social links and back-to-top anchor
  - `SectionHeading.tsx` & `icons/BrandIcons.tsx` — Shared UI primitives
- `public/img/` — Portfolio images and favicon
- `public/.well-known/` — Domain verification files
- `.github/workflows/deploy.yml` — GitHub Actions workflow for building and deploying static export (`out/`) to GitHub Pages

## Development

```bash
npm install
npm run dev
```

## Static Production Build

```bash
npm run lint
npm run build
```

The static site is exported to `out/` and deployed automatically on every push to `main`.
