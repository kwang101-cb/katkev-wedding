# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single-page wedding website built with React 19, TypeScript, and Vite. The site is designed to be easily customizable via a centralized configuration file without needing to modify component code.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server with hot module replacement
npm run dev

# Type-check and build for production
npm run build

# Lint the codebase
npm run lint

# Preview production build locally
npm run preview
```

## Architecture

### Configuration-Driven Design

The entire site is controlled through `src/siteConfig.ts`, which exports a strongly-typed `SiteConfig` object containing:
- **Theme**: colors, fonts (backgroundColor, textColor, accentColor, headingFont, bodyFont)
- **Images**: hero banner, gallery array, optional logoFlower
- **Content**: couple names, wedding date, location, welcome message, monogram initials

This configuration-first approach means customization happens in one place without touching React components.

### Routing Structure

The app uses `react-router-dom` with a flexible routing strategy in `src/App.tsx`:
- `/` → `HomePage.tsx` (hero section + gallery)
- `/:pageId` → `GenericPage.tsx` (catch-all for `/details`, `/rsvp`, `/travel`, etc.)
- `*` → `GenericPage.tsx` (404 fallback)

`GenericPage.tsx` contains a `friendlyTitles` mapping that renders placeholder pages for common routes (details, rsvp, travel, registry). To implement a custom page, create a new component in `src/pages/` and add an explicit `<Route>` in `App.tsx`.

### Component Architecture

- **App.tsx**: Top-level component that applies theme styling globally via CSS custom properties, sets up the router, and renders header/footer layout
- **HomePage.tsx**: Displays hero section (background image with overlay card), welcome message, and photo gallery grid
- **GenericPage.tsx**: Generic placeholder page that displays friendly titles based on route parameter
- **MonogramLogo.tsx**: SVG-based logo component that renders couple initials in a circle with optional flower decoration

### Styling Approach

The codebase uses inline styles rather than CSS modules or styled-components. Theme values from `siteConfig` are injected as inline style objects throughout components. This keeps all visual customization tied to the config file.

### Public Assets

Images referenced in `siteConfig.ts` must be placed in the `public/` directory and referenced with a leading slash (e.g., `"/hero.jpg"`). Vite serves these assets directly without bundling.

## TypeScript Configuration

- Uses strict mode with additional linting rules (noUnusedLocals, noUnusedParameters)
- Target: ES2022 with DOM libraries
- JSX mode: react-jsx (automatic runtime)
- Two tsconfig files: `tsconfig.app.json` (app code) and `tsconfig.node.json` (build config)

## Deployment

Build output goes to `dist/` directory. The README documents deployment to AWS S3 + CloudFront with specific configurations:
- S3 bucket configured for static website hosting
- CloudFront error responses should map 404/403 to `/index.html` with 200 status to support client-side routing
- Deploy command: `aws s3 sync dist/ s3://bucket-name --delete`
