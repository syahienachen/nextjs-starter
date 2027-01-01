export const siteConfig = {
  name: "Next.js Starter",
  description:
    "A production-ready Next.js starter with TypeScript, Tailwind CSS, ESLint, Prettier, Vitest and GitHub Actions CI.",
  author: {
    name: "Putra Syahiena",
    url: "https://putrasyahiena.vercel.app",
  },
  links: {
    github: "https://github.com/syahienachen/nextjs-starter",
    template: "https://github.com/syahienachen/nextjs-starter/generate",
  },
} as const;

export type SiteConfig = typeof siteConfig;
