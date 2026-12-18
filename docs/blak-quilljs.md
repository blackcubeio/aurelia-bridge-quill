# `blak-quilljs`

A field of HTML edited with Quill, its HTML posted by the form.

## The markup rendered by PHP

`blackcube/bleet`: the `Elastic` field of format `wysiwyg`.

```html
<div blak-quilljs>
    <input type="hidden" id="page-body" name="Page[body]" value="&lt;p&gt;Current HTML&lt;/p&gt;" data-quilljs="value">
    <div data-quilljs="editor"></div>
</div>
```

With other Quill options, the attribute is bound to them (JSON written by PHP):

```html
<div blak-quilljs.bind='{"modules":{"toolbar":[["bold","italic"]]},"formats":["bold","italic"]}'>
    …
</div>
```

| Element | Role |
|---|---|
| `[data-quilljs=value]` | the hidden input holding the HTML: its `value` fills the editor on attach, and receives the HTML of the editor at each change, so the form posts it |
| `[data-quilljs=editor]` | becomes the Quill editor |
| attribute value (`.bind`) | the Quill options; default: a toolbar of bold, italic, underline, bullet list and link, those formats only |

## Options

The bound options REPLACE the default ones, they are not merged: options that give a toolbar give its `formats` too.
The theme is always `snow`, whatever the options say.

## Links

The link format of the bridge replaces the one of Quill, for every editor of the page:

- `http://`, `https://` and `://` links keep the `target="_blank"` Quill gives them: they open another tab;
- the other links (`/docs`, `#part`, `mailto:`…) lose it: they open in the page.

Quill keeps its own rules: `rel="noopener noreferrer"` on every link, and a link whose protocol is not `http`,
`https`, `mailto`, `tel` or `sms` becomes `about:blank`.

## Behavior

- On attach, the HTML of `[data-quilljs=value]` becomes the content of `[data-quilljs=editor]`, then the editor is
  made: Quill reads that HTML and keeps what its formats allow. Without both targets, nothing happens.
- At each text change, the hidden input receives the HTML of `.ql-editor` and dispatches a `change` event that
  bubbles.
- Bullet lists come out of Quill 2 as `<ol><li data-list="bullet">`: the HTML is shown elsewhere (page, PDF) after the
  server side conversion `Blackcube\Ssr\Helpers\Quill::cleanHtml()` (`blackcube/ssr`), which turns them into `<ul>`.
- Once detached, a change of the editor is no longer written to the field.
