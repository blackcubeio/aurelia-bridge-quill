# aurelia-bridge-quill — Extension

## Extension points

| Where | Member | Use |
|---|---|---|
| options | `blak-quilljs.bind='{…}'` | any `QuillOptions` but the theme: toolbar, formats, modules, placeholder… (`src/attributes/quilljs.ts:31-41`, `:56`) |
| formats | `Quill.register(…)` in the application, before the attach | a format or a module of its own; a `formats/link` registered after the bridge with `overwrite` true replaces `BlackcubeLink` (`:18`) |
| the change | a `change` listener on the field or the form | the field dispatches it at each text change (`:64`) |
| styles | the CSS of the application | the theme `snow` restyled |
| display | `Blackcube\Ssr\Helpers\Quill::cleanHtml()` (`blackcube/ssr`) | the posted HTML as pages and PDFs show it |

## Not extensible

| Element | Reason |
|---|---|
| the theme | forced to `snow` (`:55`) |
| the target names | `data-quilljs="value"`, `data-quilljs="editor"`, fixed (`:51-52`) |
| the merge of options | none: bound options replace the default ones (`:31`) |
| the HTML written back | `innerHTML` of `.ql-editor`, as Quill renders it (`:63`) |
| the rule of the link targets | `https://`, `http://`, `://` keep their target, fixed in `BlackcubeLink` (`:11`) |
| the end of the editor | `detaching` removes the listener only; Quill has no destroy, the editor stays in the DOM (`:69-72`) |
