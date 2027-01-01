export type Feature = {
  title: string;
  description: string;
  icon: string;
};

export const features: Feature[] = [
  {
    title: "Next.js App Router",
    description:
      "Server Components, nested layouts and file-based routing, ready for production.",
    icon: "▲",
  },
  {
    title: "TypeScript, strict",
    description:
      "Strict mode on, path alias @/* set up, and a typecheck script that runs in CI.",
    icon: "🔷",
  },
  {
    title: "Tailwind CSS v4",
    description:
      "Utility-first styling with light and dark themes driven by CSS variables.",
    icon: "🎨",
  },
  {
    title: "ESLint + Prettier",
    description:
      "Next.js lint rules plus Prettier with automatic Tailwind class sorting.",
    icon: "✨",
  },
  {
    title: "Vitest + Testing Library",
    description:
      "Fast unit and component tests with an 80% coverage threshold enforced.",
    icon: "🧪",
  },
  {
    title: "GitHub Actions CI",
    description:
      "Every push and pull request runs lint, format check, typecheck, tests and build.",
    icon: "🚀",
  },
];
