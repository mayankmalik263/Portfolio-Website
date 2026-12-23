# Repository Guidelines

## Project Structure & Module Organization

The site runs on Next.js 14 App Router. Pages, layouts, and route handlers live under `src/app` (e.g., `about`, `projects`, `work`). Shared UI and Radix-based primitives are in `src/components`, while cross-cutting logic sits in `src/lib`, data constants in `src/data`, and React contexts in `src/contexts`. Static assets belong in `public/`, and automation scripts reside in `scripts/` (run them with `node`).

## Build, Test, and Development Commands

Use `npm run dev` for a hot-reloading local server on all interfaces. `npm run build` compiles the production bundle. `npm run lint` enforces Next.js/ESLint rules, and `npm run format` applies Prettier with the Tailwind plugin. Call `npm run start` to serve the optimized build.

## Coding Style & Naming Conventions

TypeScript is required; favor server components unless interactivity demands `"use client"`. Follow functional component patterns, camelCase for functions/variables, and PascalCase for components and context providers. Tailwind classes should be organized with `clsx`/`cva` helpers; extract reusable variants into `src/lib`. Two-space indentation and trailing commas come from Prettier—do not hand-format files. Keep MDX frontmatter keys lowercase and kebab-case slugs.

## Secrets

Never commit `.env*` files.
