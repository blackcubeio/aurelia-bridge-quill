# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [2.0.0] - 2026-12-22

- The major version follows the Blackcube 2.0.0 packages. The API does not change.

## [1.0.0] - 2026-12-18

Initial release, published as `@blackcube/aurelia-bridge-quill`.

- The `blak-quilljs` attribute, registered by `QuillConfiguration`: the wysiwyg field rendered by PHP
  (`blackcube/bleet`, the `Elastic` field of format `wysiwyg`) edited with Quill, its HTML written back to the field at
  each change with a `change` that bubbles.
- The default toolbar (bold, italic, underline, bullet list, link), replaced by the options bound; the theme is always
  `snow`.
- The link format of the page: `http://`, `https://` and `://` links open another tab, the others open in the page.
- The attribute was `bleet-quilljs` in the release candidates; its class is `BlakQuilljsCustomAttribute`.
- Documentation: `docs/` for developers, `llm-doc/` for LLMs, shipped in the package.
- Tested in Chromium (Vitest, Playwright): the markup of the contract, the real Quill, the real keyboard, no mock.
- Peer dependencies: `aurelia` `^2.0.0-rc.2`, `quill` `^2.0.3`.
