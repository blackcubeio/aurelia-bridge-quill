# Installation

## npm

```bash
npm install @blackcube/aurelia-bridge-quill quill
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `quill` `^2.0.3`.

The package is ESM only (`dist/index.es.js`).

## Register the configuration

Once, at the start of the application. `QuillConfiguration` registers the `blak-quilljs` attribute.

```typescript
import Aurelia from 'aurelia';
import { QuillConfiguration } from '@blackcube/aurelia-bridge-quill';

const au = new Aurelia();
au.register(QuillConfiguration);
au.enhance({ host: document.body, component: {} });
```

An application of `@blackcube/aurelia-kit` registers it beside `BlakConfiguration`:
`au.register(BlakConfiguration, QuillConfiguration)`.

## Styles

The bridge has no CSS. The application imports the stylesheet of the Quill theme in its own CSS:

```css
@import "quill/dist/quill.snow.css";
```

The editor is always made with the `snow` theme.
