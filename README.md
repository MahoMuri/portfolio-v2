# Portfolio v2

Personal portfolio of **Paolo Santos** — a front-end engineer at Samsung Electronics Philippines and OSSPH community maintainer. A server-first [Next.js](https://nextjs.org) App Router rebuild with a token-driven design system, a WebGL particle backdrop, and one orchestrated page-load animation instead of five.

## Tech Stack

| Layer           | Choice                                                                                                                                                                                       |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework       | [Next.js 16](https://nextjs.org) (App Router) + [React 19](https://react.dev)                                                                                                                |
| Language        | [TypeScript](https://www.typescriptlang.org) 5.8, strict mode                                                                                                                                |
| Styling         | [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) primitives                                                                                                    |
| Motion          | [Framer Motion](https://www.framer.com/motion), [@react-spring/web](https://react-spring.io), React Bits ([Particles](https://reactbits.dev/backgrounds/particles), SplitText, RotatingText) |
| Backdrop        | [OGL](https://ogl.guide) WebGL particles                                                                                                                                                     |
| Theming         | [next-themes](https://github.com/pacocoursey/next-themes) — dark/light + system                                                                                                              |
| Fonts           | Poppins + IBM Plex Mono via `next/font`                                                                                                                                                      |
| Package manager | [Yarn 4](https://yarnpkg.com) (Berry, via Corepack)                                                                                                                                          |

## Getting Started

Prerequisites: **Node.js ≥ 20.9** (Next.js 16 minimum) and Yarn 4 enabled through Corepack.

```bash
corepack enable   # first time only — activates the pinned Yarn 4 version
yarn install
```

Run the development server (Turbopack, on port **3300**):

```bash
yarn dev
```

Open [http://localhost:3300](http://localhost:3300). The home page is built from `src/app/(home)/page.tsx` and hot-reloads as you edit.

### Scripts

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `yarn dev`          | Start the dev server on port 3300 (Turbopack) |
| `yarn build`        | Create an optimized production build          |
| `yarn start`        | Serve the production build                    |
| `yarn lint`         | Run ESLint                                    |
| `yarn format`       | Format the whole repo with Prettier           |
| `yarn format:check` | Verify formatting without writing             |
| `yarn shadcn`       | Add or manage shadcn/ui components            |

## Project Structure

```
src/
├── app/
│   ├── (home)/            Home route group
│   │   ├── page.tsx       Section order; the only layout on the page
│   │   └── layout.tsx     Particle backdrop + rubber-band overscroll spring
│   ├── layout.tsx         Root layout: fonts, ThemeProvider, Navbar, metadata
│   └── globals.css        Design tokens (shadcn + brand colours) and keyframes
├── components/
│   ├── home/              Hero, About, Career, Skills, Projects, Contact sections
│   ├── ui/                shadcn/ui primitives (button, card, badge, …)
│   ├── text-animations/   React Bits SplitText + RotatingText
│   ├── backgrounds/       React Bits WebGL Particles
│   ├── navbar.tsx              Top navigation + theme toggle
│   ├── particles-backdrop.tsx  Tuned WebGL backdrop wrapper
│   └── overscroll-spring.tsx   Touch overscroll rubber-band effect
├── data/
│   └── portfolio.ts       ★ All site copy lives here — no component edits needed
├── hooks/                 use-mobile, use-observer, use-prefers-reduced-motion
└── lib/
    └── utils.ts           cn() class-merge helper
```

## Editing Your Content

Every string on the home page lives in `src/data/portfolio.ts` — components never hard-code copy. To update the site, edit that one file:

- `profile` — name, rotating roles, bio, location, email, résumé link
- `about` — intro line, paragraphs, and quick facts (add `href` to a fact to link it)
- `career` — timeline entries with role, company, summary, and stack
- `skills` — name, descriptor, brand-colour token, and icon
- `projects` — cards with summary and stack (add `href` to make the card a link)
- `socials` — footer/contact links

## Customization

- **Design system** — tokens live in `src/app/globals.css`. Skill bars draw from custom colour tokens (`--ts`, `--js`, `--react`, …) defined there.
- **Hero animation** — pure CSS entrance choreography (the `hero-*` keyframes in `globals.css`), intentionally not JS: it never leaves the hero blank while the bundle loads and respects `prefers-reduced-motion` for free.
- **Next.js cache components** — `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts` for a faster page-load animation.

## Deployment

The site is a standard App Router build and deploys as-is to [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme):

```bash
yarn build
```

See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for other platforms.
