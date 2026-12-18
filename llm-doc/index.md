# @blackcube/aurelia-bridge-quill — LLM index

**Role:** the Quill bridge of an Aurelia 2 application: the `blak-quilljs` custom attribute makes a Quill editor on
`[data-quilljs=editor]` with the HTML of the hidden input `[data-quilljs=value]`, and writes the HTML of the editor back
to that input at each text change (a bubbling `change`), so the form posts it. The markup comes from PHP
(`blackcube/bleet`, the `Elastic` field of format `wysiwyg`); the styles are the Quill theme, imported by the
application.

## Package card

| | |
|---|---|
| Package | `@blackcube/aurelia-bridge-quill` |
| Entry | the package root only; ES module only (`dist/index.es.js`); 2 runtime exports (`src/index.ts:4-12`) |
| Configuration | `QuillConfiguration`, registers `BlakQuilljsCustomAttribute` (`src/index.ts:8-12`) |
| Attribute | `blak-quilljs`, default property `options` (`src/attributes/quilljs.ts:25`) |
| Bindables | `options: QuillOptions`, default `snow`, toolbar bold/italic/underline, bullet list, link, those formats (`:31-41`) |
| Global effect | the link format `BlackcubeLink` replaces Quill's for every editor of the page (`:5-18`) |
| Requires | peers `aurelia` `^2.0.0-rc.2`, `quill` `^2.0.3` (`package.json:31-34`) |
| Server side | `blackcube/bleet` (`Elastic` field, format `wysiwyg`) renders the markup; `blackcube/ssr` (`Quill::cleanHtml()`) converts the HTML for display |
| License | BSD-3-Clause |

## Rules

- The targets are read at `attached` (`src/attributes/quilljs.ts:51-52`); without both, nothing (`:53`).
- The value of the field becomes the `innerHTML` of the editor element before Quill is made (`:54`); Quill converts it
  through its clipboard, keeping what its formats allow (`quill/core/quill.js:107-109`, `:161-166`).
- Bound options REPLACE the default ones (no merge); the theme is forced to `snow`, on the bound object itself (`:55`).
- At each `text-change`: hidden input value = `innerHTML` of `.ql-editor`, then `change` with `bubbles: true` (`:61-67`).
- Links: `BlackcubeLink.create` keeps the `target="_blank"` of Quill when the URL starts with `https://`, `http://` or
  `://`, removes it otherwise (`:7-16`); Quill sets `rel="noopener noreferrer"` and turns a protocol outside `http`,
  `https`, `mailto`, `tel`, `sms` into `about:blank` (`quill/formats/link.js:5-18`).
- `detaching` removes the `text-change` listener only (`:69-72`): the Quill instance and its toolbar stay in the DOM.
- No CSS: the application imports `quill/dist/quill.snow.css`.

## Parts

| File | Content | Read when |
|---|---|---|
| `blak-quilljs.md` | The markup, the targets, the options, the links, each behavior with its line. | before writing the markup or the options |
| `integration.md` | Installation, configuration, styles, build, tests. | before plugging the package in |
| `extension.md` | Overridable points, what does not extend. | before extending |
