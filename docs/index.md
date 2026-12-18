# Documentation — @blackcube/aurelia-bridge-quill

The Quill bridge of an Aurelia 2 application: the `blak-quilljs` attribute, which turns the wysiwyg field rendered by
PHP (`blackcube/bleet`, the `Elastic` field of format `wysiwyg`) into a [Quill](https://quilljs.com/) editor whose HTML
the form posts. The bridge holds the behavior only.

## What this package gives you

```
  the page rendered by PHP          the Elastic field, format wysiwyg
     <div blak-quilljs>
         <input type="hidden" name="Page[body]" value="<p>…</p>" data-quilljs="value">   ← posted by the form
         <div data-quilljs="editor"></div>                                               ← becomes the editor
            │
            │  au.enhance() with QuillConfiguration
            ▼
     new Quill(editor, options)        the HTML of the field as content
            │
            │  each text change
            ▼
     the HTML of .ql-editor → the hidden input, a change event that bubbles
```

Three parts, each owned by one side:

- **The markup** — rendered by PHP: the host carries the attribute (and the options, bound), the targets are marked
  `data-quilljs`.
- **The editor** — Quill, the `snow` theme, a toolbar of bold, italic, underline, bullet list and link by default;
  its HTML written back to the field at each change.
- **The styles** — the Quill theme stylesheet, imported by the application.

## Contents

| File | Topic |
|---|---|
| [installation.md](installation.md) | Install, register `QuillConfiguration`, the stylesheet |
| [blak-quilljs.md](blak-quilljs.md) | The attribute: the markup, its targets, the options, the links, the behavior |

## When to use what

| You want to… | Use |
|---|---|
| Edit the HTML of a field rendered by PHP | the `Elastic` field of format `wysiwyg` (`blackcube/bleet`): `blak-quilljs` on the host |
| Another toolbar, other formats | the options bound to the attribute (`blak-quilljs.bind='{…}'`), written by PHP |
| React to a change of the text | a `change` listener on the form or the field: the hidden input dispatches it |
| Show the HTML elsewhere (page, PDF) | `Blackcube\Ssr\Helpers\Quill::cleanHtml()` (`blackcube/ssr`) on the server side |
| Style the editor | `quill/dist/quill.snow.css` in the CSS of the application |

## Conventions

- **Behavior only.** The markup is PHP's, the styles are the application's (the Quill theme); the bridge reads its
  targets and writes the field.
- **The field is the truth.** Its value fills the editor on attach, the editor writes its HTML back at each change:
  the form posts the field, nothing else.
- **The targets are in the markup.** `[data-quilljs=value]` and `[data-quilljs=editor]` are found inside the host
  when it attaches; without both, nothing happens.
