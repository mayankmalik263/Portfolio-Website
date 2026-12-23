# How to work in this repository

- **Pages** are in `src/app` (Next.js 14, App Router). The parts of the notebook look are in `src/components/notebook`. Shared logic is in `src/lib`. All texts are in `src/data`.
- **Commands:** `npm run dev` (port 3001), `npm run lint`, `npm run format`, `npm run build`. Do not run a build while the dev server runs: both use `.next`.
- **Style:** TypeScript. Use a server component unless the part needs the browser. Name components in PascalCase and functions in camelCase. Prettier sets the format.
- **Check before a push:** `npx tsc --noEmit`, lint, a production build, and each changed page at 1440 and 390 px.
- **Secrets:** never commit a `.env` file.
