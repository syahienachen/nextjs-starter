# Next.js Starter

[![CI](https://github.com/syahienachen/nextjs-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/syahienachen/nextjs-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A production-ready starter for Next.js apps. It comes with the tooling I use on real projects, so a new app starts with linting, formatting, tests and CI already working.

## What's inside

| Area         | Tooling                                                                             |
| ------------ | ----------------------------------------------------------------------------------- |
| Framework    | [Next.js 16](https://nextjs.org) App Router, React 19                               |
| Language     | TypeScript in strict mode, `@/*` path alias                                         |
| Styling      | [Tailwind CSS v4](https://tailwindcss.com) with light and dark themes               |
| Code quality | ESLint (Next.js rules) and Prettier with Tailwind class sorting                     |
| Testing      | [Vitest](https://vitest.dev) and Testing Library, 80% coverage threshold            |
| CI           | GitHub Actions: lint, format check, typecheck, tests and build on every push and PR |
| Maintenance  | Dependabot for npm packages and GitHub Actions                                      |

## Use this template

1. Click **Use this template** at the top of this page, then **Create a new repository**.
2. Clone your new repository and install dependencies:

   ```bash
   git clone https://github.com/<your-username>/<your-repo>.git
   cd <your-repo>
   npm install
   ```

3. Start the dev server and open http://localhost:3000:

   ```bash
   npm run dev
   ```

4. Update the name, description and links in `src/config/site.ts`, and the author in `LICENSE`.

Prefer the command line? With the [GitHub CLI](https://cli.github.com):

```bash
gh repo create my-app --template syahienachen/nextjs-starter --clone --private
```

## Scripts

| Command                 | What it does                                                          |
| ----------------------- | --------------------------------------------------------------------- |
| `npm run dev`           | Start the dev server                                                  |
| `npm run build`         | Build for production                                                  |
| `npm start`             | Run the production build                                              |
| `npm run lint`          | Lint with ESLint                                                      |
| `npm run format`        | Format every file with Prettier                                       |
| `npm run format:check`  | Check formatting without changing files                               |
| `npm run typecheck`     | Generate route types and run the TypeScript compiler                  |
| `npm test`              | Run the tests once                                                    |
| `npm run test:watch`    | Run the tests in watch mode                                           |
| `npm run test:coverage` | Run the tests with a coverage report                                  |
| `npm run check`         | Run lint, format check, typecheck and coverage, the same checks as CI |

## Project structure

```text
src/
├── app/            # Routes, layouts and pages (App Router)
├── components/     # Reusable UI components, each with its own test
├── config/         # Site name, description and links
└── lib/            # Helpers and data
.github/
├── workflows/ci.yml
└── dependabot.yml
```

Tests live next to the code they cover, as `*.test.ts` or `*.test.tsx`.

## Deploy

The fastest way to deploy is [Vercel](https://vercel.com/new): import your repository and it detects Next.js with no extra settings. Any host that runs Node.js 20.9 or newer works too, with `npm run build` and `npm start`.

## Requirements

Node.js 20.9 or newer (the repo pins 22 in `.nvmrc`).

## License

[MIT](LICENSE) © [Putra Syahiena](https://putrasyahiena.vercel.app)
