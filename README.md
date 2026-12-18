# João Graça — Portfolio

My personal portfolio: projects and work as a Frontend Developer.

**Live:** [joaograca.dev](https://joaograca.dev)

![Portfolio screenshot](./screenshot.png)

## Tech stack

- [Astro](https://astro.build) — static site generation
- [Tailwind CSS](https://tailwindcss.com) — styling
- TypeScript

## Features

- Projects driven by a single data file, with a featured selection on the home page and a full list on `/archive`
- Tech tags, hosting badges, and live/repository links for each project
- Animated starfield background
- Responsive, minimal layout

## Getting started

Requires Node.js 18+.

```bash
pnpm install
pnpm run dev      # start the dev server at http://localhost:4321
pnpm run build    # build to ./dist
pnpm run preview  # preview the production build
```

## Adding a project

Projects are defined in `src/data/projects.ts`. Each entry looks like:

```ts
{
  name: "Lexiwordle",
  description: "A bilingual Wordle-inspired game…",
  url: "https://…",
  repo: "https://…",
  host: "Self-host",        // or "Vercel"
  tech: ["SolidJS 2", "TypeScript", "Vite"],
  featured: true,           // show on the home page
}
```

## License

[MIT](./LICENSE)