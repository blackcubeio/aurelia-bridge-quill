# @blackcube/aurelia-bridge-quill

Aurelia 2 bridge for [Quill](https://quilljs.com/): the `bleet-quilljs` attribute that turns the wysiwyg field
of `blackcube/bleet` (the `Elastic` field, format `wysiwyg`) into a Quill editor.

The bridge holds behavior only: the markup comes from PHP, the styles from the Quill theme CSS imported by the
application.

## Installation

```bash
npm install @blackcube/aurelia-bridge-quill quill
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `quill` `^2.0.3`.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { BleetConfiguration } from '@blackcube/aurelia-kit';
import { QuillConfiguration } from '@blackcube/aurelia-bridge-quill';

const au = new Aurelia();
au.register(BleetConfiguration, QuillConfiguration);
au.enhance({ host: document.body, component: {} });
```

The application imports the Quill theme stylesheet (`quill/dist/quill.snow.css`) in its own CSS.

## `bleet-quilljs`

Markup rendered by PHP (`blackcube/bleet`, `Elastic` field with format `wysiwyg`):

```html
<div bleet-quilljs>
    <input type="hidden" id="page-body" name="Page[body]" value="&lt;p&gt;Current HTML&lt;/p&gt;" data-quilljs="value">
    <div data-quilljs="editor"></div>
</div>
```

With custom Quill options, the attribute is bound to them (JSON written by PHP):

```html
<div bleet-quilljs.bind='{"theme":"snow","modules":{"toolbar":[["bold","italic"]]},"formats":["bold","italic"]}'>
    …
</div>
```

| Element | Role |
|---|---|
| `[data-quilljs=value]` | the hidden input holding the HTML: its `value` fills the editor on attach, and receives the editor HTML on each change, so the form posts it |
| `[data-quilljs=editor]` | becomes the Quill editor |
| attribute value (`.bind`) | Quill options; default: `snow` theme, bold / italic / underline / bullet list / link |

Behavior:

- On attach, the editor is created on `[data-quilljs=editor]` with the value of `[data-quilljs=value]` as content;
  without both targets, nothing happens.
- On each text change, the hidden input receives the `.ql-editor` HTML and dispatches a bubbling `change` event.
- Bullet lists come out of Quill 2 as `<ol><li data-list="bullet">`: the HTML is shown elsewhere (page, PDF) after the
  server side conversion `Blackcube\Ssr\Helpers\Quill::cleanHtml()` (`blackcube/ssr`), which turns them into `<ul>`.
- Links: `http://`, `https://` and `://` links keep their target; other links lose it.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
