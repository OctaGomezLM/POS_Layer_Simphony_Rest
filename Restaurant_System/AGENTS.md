# Repository Guidelines

## Project Structure & Module Organization

This repository contains a browser-based restaurant POS prototype. Keep top-level application pages near the root while reusable browser code and styles live in `src/`. Place static assets in `assets/` and tests in `tests/` when they are added.

Suggested layout:

```text
prueba.html
src/
  app.js
  styles.css
assets/
tests/
```

`prueba.html` should contain page structure and references to external assets. Keep application behavior in `src/app.js` and visual styling in `src/styles.css`.

## Build, Test, and Development Commands

No package manager or build tooling is currently configured. Open `prueba.html` directly in a browser for manual testing. The page loads `src/styles.css` and `src/app.js` through relative paths, so keep those paths valid when moving files.

Useful Git commands:

```powershell
git status
git diff
git log --oneline -5
```

Use `git status` before editing to see local changes, `git diff` to review your work, and `git log --oneline -5` to inspect recent commit style.

## Coding Style & Naming Conventions

Use two-space indentation for HTML, CSS, and JavaScript. Keep element structure readable and avoid deeply nested markup when a simpler layout works. Use lowercase, hyphenated file names for web assets, for example `menu-page.html`, `order-form.js`, or `table-status.css`. Prefer descriptive class names such as `.order-summary` over abbreviations.

Keep DOM selectors near the behavior they support and use `camelCase` for variables and functions. Keep user-facing text in Spanish if the existing interface is Spanish. Avoid returning large inline `<style>` or `<script>` blocks to `prueba.html`; update `src/styles.css` and `src/app.js` instead.

## Testing Guidelines

There is no automated test framework configured yet. For now, manually verify pages in a browser after each change, including layout, form behavior, and console errors. When adding tests later, place them under `tests/` and name them after the feature being checked, such as `tests/order-form.test.js`.

## Commit & Pull Request Guidelines

The current history uses a short Spanish commit message: `Primer commit`. Continue with concise, imperative messages in Spanish or English, but be consistent within a branch. Examples: `Agrega formulario de pedidos` or `Fix table status layout`.

Pull requests should include a short description, screenshots for visual UI changes, manual test notes, and any linked issue or task. Mention any missing tests or known limitations clearly.

## Agent-Specific Instructions

Do not overwrite existing user work. Check `git status` before modifying files, and keep changes scoped to the requested task.

Keep this `AGENTS.md` file updated whenever a change makes its guidance inaccurate or incomplete. This includes changes to project structure, development commands, testing approach, coding conventions, or agent-specific workflow rules.
