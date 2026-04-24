# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Brûlée — Artisan Café is a static digital menu website for a Rotterdam café. Pure vanilla HTML/CSS/JS with zero dependencies, no build system, and no package manager.

## Development

No build step required. Open `index.html` directly in a browser, or serve with any static file server.

- **No linting, testing, or bundling** configured
- **No npm/yarn** — the project uses no dependencies beyond Google Fonts

## Architecture

Single-page site with anchor-based navigation across four menu sections: Coffee, Cold Drinks, Desserts, Snacks.

### File Structure

- `index.html` — Full page markup, hero section, all menu cards (hardcoded content), desktop + mobile nav
- `css/style.css` — All styling, themes, animations, responsive breakpoints
- `js/main.js` — Theme toggle, scroll progress bar, active nav highlighting, smooth scroll, card reveal via Intersection Observer

### Key Patterns

- **Theming**: CSS custom properties on `:root` (light) and `[data-theme="dark"]`. Theme state persisted in `localStorage` under key `brulee-theme`.
- **Responsive**: Mobile-first with breakpoints at 768px, 480px, 360px. Desktop uses sticky top nav; mobile uses a fixed bottom nav bar.
- **Animations**: Intersection Observer triggers staggered `.card` reveal (`visible` class). Respects `prefers-reduced-motion`.
- **Typography**: `Cormorant Garamond` (display/headings) + `DM Sans` (body) via Google Fonts.
- **Color palette**: Coffee-inspired — cream, espresso, caramel, mocha, gold, blush.

### Adding Menu Items

Menu items are hardcoded HTML cards inside their section (`#coffee`, `#cold`, `#desserts`, `#snacks`). Featured items use the `.featured` class for special styling. Prices are in Euros.
