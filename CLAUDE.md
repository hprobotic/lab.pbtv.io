# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 13 application built with the IBM Carbon Design System, following the [Carbon Tutorial for Next.js](https://carbondesignsystem.com/developing/react-tutorial/overview/). The project uses the App Router pattern and Carbon React components for UI.

## Development Commands

### Core Development
```bash
yarn dev          # Start development server on http://localhost:3000
yarn build        # Build for production
yarn start        # Start production server
yarn lint         # Run ESLint
```

### Code Quality
```bash
yarn format           # Format all JS, MD, and SCSS files with Prettier
yarn format:diff      # Check formatting without changing files
yarn ci-check         # Run CI formatting check (alias for format:diff)
yarn clean            # Clear yarn cache and reinstall dependencies
```

## Architecture

### Client/Server Component Pattern

This codebase follows Next.js 13 App Router conventions with explicit client/server boundaries:

- **Server Components (default)**: `src/app/layout.js` - handles metadata and root layout
- **Client Components**: Must use `'use client'` directive at the top
  - `src/app/providers.js` - wraps app in Carbon Theme and Content providers
  - `src/app/components/MainHeader/MainHeader.js` - interactive header navigation
  - All page components in `src/app/home/` and `src/app/repos/`

### Component Structure

The app uses a provider pattern where:
1. Root `layout.js` imports `Providers` component
2. `Providers` wraps children with Carbon's `<Theme>` and `<Content>` components
3. `MainHeader` is rendered globally via `Providers`, not per-page
4. Page routes are defined by directory structure: `/` → `home/page.js`, `/repos` → `repos/page.js`

### Styling Architecture

SCSS is used throughout with Carbon's design tokens:

- **Global styles**: `src/app/globals.scss` imports Carbon React and component styles
- **Component styles**: Each component has a co-located SCSS file (e.g., `_main-header.scss`)
- **Module styles**: Some components use CSS modules (e.g., `Homepage.module.scss`)
- **Path aliases**: Use `@/app/*` to reference app directory (configured in `jsconfig.json`)

Key pattern: Partial SCSS files (prefixed with `_`) are imported into `globals.scss` for component-specific styles, while `.module.scss` files provide scoped styles.

### Carbon Integration

- Carbon components are imported from `@carbon/react`
- Icons from `@carbon/icons-react`
- Pictograms from `@carbon/pictograms-react`
- Some legacy Gatsby Theme Carbon components are used in `home/page.js` for compatibility with Carbon Design System patterns

### Next.js Configuration

- **Path aliases**: `@/*` maps to `./src/*` (jsconfig.json)
- Standard Next.js 13 config with no custom webpack or special configuration
- App Router (not Pages Router)

## Git Workflow

This project uses:
- **Commitlint**: Enforces conventional commit format (type(scope): message)
- **Husky**: Git hooks for pre-commit and commit-msg
- **Lint-staged**: Auto-formats staged files before commit
  - JS files: Prettier formatting
  - SCSS/CSS files: Prettier formatting
  - MD files: Prettier formatting

Commit messages must follow conventional commits format or they will be rejected.

## Key Files

- `src/app/layout.js` - Root layout with metadata
- `src/app/providers.js` - Client-side Carbon providers wrapper
- `src/app/components/MainHeader/MainHeader.js` - Global navigation header
- `src/app/globals.scss` - Global styles entry point
- `src/app/home/page.js` - Homepage using Gatsby Theme Carbon components
- `src/app/repos/page.js` - Repositories page (stub)
