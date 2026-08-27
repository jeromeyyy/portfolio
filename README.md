# Anto Jerome A Portfolio Terminal

A zero-dependency, browser-based Linux workstation portfolio. The direct-open artifact is `index.html`; it works without a server, network connection, or build step. It combines a file explorer, editor tabs, an information panel, and an interactive terminal over one shared virtual filesystem.

## Quick start

1. Open `index.html` directly in a current Chrome, Firefox, Safari, or Edge browser.
2. Type `guide` after the boot sequence.
3. Explore `projects`, `skills`, `experience`, and `contact` from the virtual filesystem.

## VS Code workflow

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

Vite treats the root `index.html` as the application entry point and writes its production build to `dist/`. The source is intentionally kept in one portable file: CSS, semantic markup, and modular JavaScript sections are embedded so the direct-open version has identical behavior.

## Architecture

- `index.html`: accessible UI, responsive styles, virtual filesystem, parser, persistence, and terminal rendering.
- `public/Anto_Jerome_A_Resume.pdf`: supplied resume used by the real `download resume` command.
- `src/components`, `src/styles`, and `src/scripts`: reserved modular extension points when the standalone artifact is later split into source modules.
- `assets` and `public`: asset locations for future additions; no external assets are required by the portable terminal.
- `package.json`: Vite development/build/preview and code-quality scripts.
- `eslint.config.js` and `.prettierrc.json`: lint and formatting configuration.

## Persistence and accessibility

Command history and files made through `mkdir`/`touch` are saved under a namespaced `localStorage` key. Use `reset` to clear saved user files and history. The terminal input is keyboard-operable, output is announced politely to assistive technology, controls carry labels, and contrast exceeds WCAG AA.

## Terminal commands

Start with `guide`. Core commands include `ls`, `cd`, `cat`, `pwd`, `history`, `neofetch`, `date`, `grep`, `download resume`, and `open github`. Project folders contain Markdown documentation, architecture/pipeline references, stack, features, challenges, and simulated scripts. `Ctrl+K` opens commands, `Ctrl+P` opens files, `Ctrl+B` toggles the explorer, and `Ctrl+J` toggles the terminal.
