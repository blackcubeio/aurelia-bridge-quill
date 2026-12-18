# aurelia-bridge-quill — Integration

## Split

- Package: the `blak-quilljs` attribute, its default options, the link format of the page. No CSS.
- PHP (`blackcube/bleet`): renders the host, the hidden input and the editor element (the `Elastic` field of format
  `wysiwyg`), and the options when they are not the default ones. `blackcube/ssr` converts the posted HTML for display
  (`Quill::cleanHtml()`).
- Application: registers `QuillConfiguration`; imports the stylesheet of the Quill theme.

## Installation

```bash
npm install @blackcube/aurelia-bridge-quill quill
```

Peers: `aurelia` `^2.0.0-rc.2`, `quill` `^2.0.3` (`package.json:31-34`).

## Configuration

```typescript
au.register(QuillConfiguration);              // beside BlakConfiguration in an application of the kit
```

| Element | Note |
|---|---|
| `QuillConfiguration.register()` | registers `BlakQuilljsCustomAttribute` (`src/index.ts:8-12`) |
| the link format | registered when the module loads (`src/attributes/quilljs.ts:18`), before any editor |
| styles | `quill/dist/quill.snow.css` in the CSS of the application; the theme is always `snow` (`:55`) |

## Build

| Script (`package.json`) | Does |
|---|---|
| `npm run build` | `rimraf ./dist`, `vite build` (library mode, Aurelia plugin; `aurelia`, `@aurelia/*`, `quill`, `quill/*` external, `vite.config.mts`), `tsc --emitDeclarationOnly` → `dist/index.es.js`, `dist/types/` |
| `npm test` | Vitest in Chromium (Playwright) |

## Tests

- `test/quilljs.spec.ts`, run in a real Chromium (`vitest.config.mts`, `@vitest/browser-playwright`, `playwright`
  pinned to 1.64.0 — the Chromium revision installed): the markup of the contract enhanced with `QuillConfiguration`
  (`test/bench.ts`), the real Quill with its `snow` stylesheet, the real keyboard. No mock, no server.
- Quill is optimized before the run (`optimizeDeps`), or Vite would discover it during it and reload the page under
  the tests.
- A paragraph is selected with a triple click: on macOS, Home, End and Shift+Home act on the whole document in
  Chromium.
- On 2026-12-18: 6 passed.
