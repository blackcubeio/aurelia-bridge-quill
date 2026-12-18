# aurelia-bridge-quill — `blak-quilljs`

Files: `src/attributes/quilljs.ts`, `src/index.ts`.

## Markup

```html
<div blak-quilljs>                                                          <!-- default options -->
    <input type="hidden" name="Page[body]" value="&lt;p&gt;…&lt;/p&gt;" data-quilljs="value">
    <div data-quilljs="editor"></div>
</div>

<div blak-quilljs.bind='{"modules":{"toolbar":[["bold","italic"]]},"formats":["bold","italic"]}'>
    …
</div>
```

| Element | Role | Ref |
|---|---|---|
| host | carries `blak-quilljs`; the targets are searched inside it | `src/attributes/quilljs.ts:51-52` |
| `[data-quilljs=value]` | the HTML: read on attach, written at each change | `:51`, `:54`, `:63-64` |
| `[data-quilljs=editor]` | becomes the editor | `:52`, `:56` |

## Bindables

| Bindable | Type, default | Meaning | Ref |
|---|---|---|---|
| `options` | `QuillOptions`, `{ theme: 'snow', modules: { toolbar: [['bold', 'italic', 'underline'], [{ list: 'bullet' }], ['link']] }, formats: ['bold', 'italic', 'link', 'underline', 'list'] }` | the Quill options; default property; bound, they replace the default | `:25`, `:31-41` |

## Behavior

| When | Does | Ref |
|---|---|---|
| module load | registers `BlackcubeLink` over `formats/link`, for every Quill of the page | `:5-18` |
| `attached` | reads the targets; both present: `editor.innerHTML = value`, `options.theme = 'snow'`, `new Quill(editor, options)`, listens to `text-change` | `:49-59` |
| `text-change` | `value = .ql-editor.innerHTML`; `change` dispatched, bubbling | `:61-67` |
| link created | `target` kept when the URL starts with `https://`, `http://`, `://`; removed otherwise | `:7-16` |
| `detaching` | removes the `text-change` listener | `:69-72` |
