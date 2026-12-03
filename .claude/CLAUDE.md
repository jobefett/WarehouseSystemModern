# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Angular 22 standalone app ("Warehouse") for listing, searching, adding and editing products, filtered by floor and section. No backend: data lives in memory and resets on reload.

## Commands

```bash
npm start                 # ng serve, dev server at http://localhost:4200
npm run build             # production build to dist/ (has size budgets, see below)
npm test                  # Vitest, single run with coverage (fails under 80% line coverage)
npm run test:watch        # Vitest in watch mode
npx ng test --include src/app/product-form.spec.ts   # run one spec file
npm run lint              # ESLint for src/**/*.ts and src/**/*.html
npm run lint:styles       # Stylelint for CSS/SCSS (lint:styles:fix to autofix)
npm run format            # Prettier write (format:check to verify)
```

CI (`.github/workflows/code-quality.yml`, Node 24) runs, in order: `format:check`, `lint`, `lint:styles`, `test:coverage`, `build`. All must pass. Run them locally before pushing.

## Architecture

- **Bootstrapping:** `src/main.ts` → `bootstrapApplication(App, appConfig)`. No router and no NgModules. Everything is a standalone component.
- **State uses signals, not RxJS stores.** `App` (`src/app/app.ts`) holds filter state (`search`, `floor`, `section`) and form state (`formOpen`, `editing`) as signals. The visible list is a `computed` over `ProductService.products`.
- **`ProductService`** simulates a backend. It keeps a private writable signal and exposes it read-only as `products`. `add`/`update` return `Observable`s with a 300 ms `delay`, shaped like `HttpClient`, so they can later be swapped for real HTTP calls without changing components. `add` errors if the product code already exists. Products are identified by `code`.
- **`ProductForm`** is one modal component for both add and edit. If the `product` input is set it is edit mode: the form is prefilled and the `code` control is disabled, so submission uses `getRawValue()`. It emits `saved`/`cancelled`, and `App` closes the modal on either.
- **`src/app/product.ts`** is the single source of truth for the `Product` model, the `FLOORS`/`SECTIONS` lists (change counts only here) and `CODE_PATTERN` (2–4 uppercase letters, a space, 4–6 digits).
- **Theming:** `ThemeService` sets `data-theme` on `<html>` and saves the choice to `localStorage` (falling back to `prefers-color-scheme`). All colours are CSS custom properties defined in `src/styles.css` for `:root` and `:root[data-theme='dark']`. Component CSS should use these `--color-*` tokens, not hard-coded colours.

## Conventions

- Components use `ChangeDetectionStrategy.OnPush`, `inject()` instead of constructor injection, and signal `input()`/`output()`. Templates use built-in control flow (`@if`, `@for`).
- Component selectors must be `app-` kebab-case and directive selectors `app` camelCase (ESLint enforced). Template accessibility lint rules are on.
- Prettier: single quotes, 100-char lines, trailing commas.
- Build budgets: each component stylesheet warns at 4 kB and fails at 8 kB. The initial bundle warns at 500 kB and fails at 1 MB.
- Tests are Vitest via `@angular/build:unit-test` with jsdom. Specs mock `ProductService` with `vi.fn()` through TestBed providers.
- Code comments are often in Serbian. Keep the existing language of a file's comments when editing it.
