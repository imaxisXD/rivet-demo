# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Repository overview
- Framework: Next.js (App Router)
- Language: TypeScript
- Package manager: npm (package-lock.json is present)
- Styling: Tailwind CSS v4 via PostCSS
- Lint/Format: Biome

Common commands
- Install dependencies
  - npm install
- Run the dev server (Turbopack)
  - npm run dev
  - App serves on http://localhost:3000 by default
- Build (Turbopack)
  - npm run build
- Start production server (after build)
  - npm start
- Lint (Biome)
  - npm run lint
- Format (Biome)
  - npm run format
- Tests
  - No test runner is configured in package.json. There are no jest/vitest configs or *.test.* files at this time.

Architecture and structure
- App Router entrypoints (app/)
  - app/layout.tsx
    - Declares Metadata, loads Google fonts via next/font (Geist, Geist_Mono)
    - Imports global styles from app/globals.css
  - app/page.tsx
    - Home page. Uses Next Image and Tailwind utility classes
- Global styling
  - app/globals.css
    - Imports Tailwind via @import "tailwindcss"
    - Defines CSS custom properties for light/dark themes
    - Uses @theme inline tokens to map fonts/colors (Tailwind v4 style)
  - postcss.config.mjs
    - Plugins: ["@tailwindcss/postcss"] to enable Tailwind v4
- Configuration
  - package.json
    - scripts: dev (next dev --turbopack), build (next build --turbopack), start (next start), lint (biome check), format (biome format --write)
    - deps include next@15, react@19; devDeps include @biomejs/biome and tailwindcss@^4
  - tsconfig.json
    - Strict TS, moduleResolution: bundler, path alias: @/* -> ./*
  - next.config.ts
    - Default, no custom options
  - biome.json
    - Linter and formatter enabled
    - Rules: recommended; domains: next/react set to recommended
    - Suspicious.noUnknownAtRules disabled (to allow Tailwind at-rules)
- Assets
  - public/ contains static SVGs used by the template

Notes from README
- To start developing: npm run dev, then open http://localhost:3000
- This is the standard create-next-app (App Router) template

Additional repository notes
- Dependencies @rivetkit/actor, @rivetkit/next-js, and excalibur are declared but not yet imported in app code. If you begin integrating them, colocate domain logic under app/ route segments or a new lib/ folder, and update this file to reflect the architecture.
