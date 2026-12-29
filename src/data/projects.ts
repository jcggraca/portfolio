import bookhavenadmin from "@assets/projects/bookhavenadmin.avif";
import hardwareinfo from "@assets/projects/hardwareinfo.avif";
import balance from "@assets/projects/balance.avif";
import bookhaven from "@assets/projects/bookhaven.avif";
import cak from "@assets/projects/cak.avif";
import lexiwordle from "@assets/projects/lexiwordle.avif";
import resumemaker from "@assets/projects/resumemaker.avif";
import portfolio from "@assets/projects/portfolio.avif";

export const projects = [
  {
    name: "Cards Against Key",
    description: "A fill-in-the-blank card game to play online with friends.",
    url: "https://cak.jgraca.xyz/",
    repo: "https://github.com/jcggraca/cards-against-key",
    featured: true,
    tech: ["SolidJS 2", "TypeScript", "Vite", "Vitest"],
    host: "Self-host",
    screenshot: cak,
    screenshotAlt: "Cards Against Key start screen",
  },
  {
    name: "Lexiwordle",
    description:
      "A Wordle-style game played on two boards at once: every guess counts towards both a Portuguese word and an English one.",
    url: "https://lexiwordle.jgraca.xyz/",
    repo: "https://github.com/jcggraca/lexiwordle",
    featured: true,
    tech: ["SolidJS 2", "TypeScript", "Vite", "Vitest", "SQLite"],
    host: "Self-host",
    screenshot: lexiwordle,
    screenshotAlt: "Finished Lexiwordle game",
  },
  {
    name: "Portfolio",
    description:
      "This site: a small static portfolio with a starfield drawn on canvas, built to load fast and work well with a keyboard or screen reader.",
    url: "https://joaograca.dev",
    repo: "https://gitlab.com/jcggraca/portfolio",
    featured: false,
    tech: ["Astro", "TypeScript", "Tailwind CSS"],
    host: "Vercel",
    screenshot: portfolio,
    screenshotAlt: "Portfolio homepage",
  },
  {
    name: "Resume Maker",
    description:
      "Fill in a form and watch your resume take shape beside it, then download it as a PDF. Everything stays in your browser and is never uploaded.",
    url: "https://resumemaker.joaograca.dev",
    repo: "https://gitlab.com/jcggraca/resume-maker",
    featured: true,
    tech: ["TypeScript", "React", "Vite", "Vitest"],
    host: "Vercel",
    screenshot: resumemaker,
    screenshotAlt: "Resume Maker editor",
  },
  {
    name: "Book Haven Store (WIP)",
    description:
      "A self-hostable online bookstore with Stripe checkout. It shares one full-stack monorepo with its admin dashboard.",
    url: "https://bookhaven.jgraca.xyz/",
    repo: "https://gitlab.com/jcggraca/mono-book-store",
    featured: false,
    tech: [
      "TypeScript",
      "React",
      "Vite",
      "Fastify",
      "Drizzle ORM",
      "Vitest",
      "Turborepo",
    ],
    host: "Self-host",
    screenshot: bookhaven,
    screenshotAlt: "Book Haven storefront",
  },
  {
    name: "Book Haven Admin (WIP)",
    description:
      "The back office for Book Haven: one place to manage books, authors, categories and orders.",
    url: "https://bookhavenadmin.jgraca.xyz/",
    repo: "https://gitlab.com/jcggraca/mono-book-store",
    featured: false,
    tech: ["TypeScript", "React", "Vite", "Drizzle ORM", "Turborepo", "Vitest"],
    host: "Self-host",
    screenshot: bookhavenadmin,
    screenshotAlt: "Book Haven Admin book list",
  },
  {
    name: "Balance",
    description:
      "A personal finance app you can install on your phone or computer. Track your expenses, see where each month’s money goes by category, and keep every transaction in one place.",
    url: "https://balance.joaograca.dev",
    repo: "https://gitlab.com/jcggraca/balance",
    featured: true,
    tech: ["PWA", "TypeScript", "React", "Vite", "Vitest"],
    host: "Vercel",
    screenshot: balance,
    screenshotAlt: "Balance dashboard",
  },
  {
    name: "Hardware Info",
    description:
      "A desktop app that shows CPU, memory, storage and battery use in real time, on Linux and Windows.",
    url: false,
    repo: "https://gitlab.com/jcggraca/hardware-info",
    featured: false,
    tech: ["Electron", "TypeScript", "Vite", "React", "Playwright", "Vitest"],
    host: false,
    screenshot: hardwareinfo,
    screenshotAlt: "Hardware Info CPU view",
  },
];
