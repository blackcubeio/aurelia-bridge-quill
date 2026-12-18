# @blackcube/aurelia-bridge-quill

Aurelia 2 bridge for [Quill](https://quilljs.com/): the `blak-quilljs` attribute that turns the wysiwyg field of
`blackcube/bleet` (the `Elastic` field, format `wysiwyg`) into a Quill editor whose HTML the form posts.

The bridge holds behavior only: the markup comes from PHP, the styles from the Quill theme stylesheet imported by the
application.

Documentation: [docs/](docs/index.md) for developers, [llm-doc/](llm-doc/index.md) for LLMs — both shipped in the
package.

## Installation

```bash
npm install @blackcube/aurelia-bridge-quill quill
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `quill` `^2.0.3`. ESM only.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { QuillConfiguration } from '@blackcube/aurelia-bridge-quill';

const au = new Aurelia();
au.register(QuillConfiguration);
au.enhance({ host: document.body, component: {} });
```

The application imports `quill/dist/quill.snow.css` in its own CSS. See [docs/installation.md](docs/installation.md).

## `blak-quilljs`

```html
<div blak-quilljs>
    <input type="hidden" name="Page[body]" value="&lt;p&gt;Current HTML&lt;/p&gt;" data-quilljs="value">
    <div data-quilljs="editor"></div>
</div>
```

`[data-quilljs=editor]` becomes the editor, with the HTML of `[data-quilljs=value]`; each change writes the HTML back
to that field, which dispatches a bubbling `change`. Options bound by PHP (`blak-quilljs.bind='{…}'`) replace the
default toolbar. See [docs/blak-quilljs.md](docs/blak-quilljs.md).

## Tests

`npm test`: Vitest in Chromium (Playwright), the markup of the contract with the real Quill and the real keyboard.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
