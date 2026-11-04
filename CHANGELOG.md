# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **`showLoader`** option on `Item` and `Collection` — set to `false` to skip the loading overlay during `loadFromRemote()` (default: `true`).

### Changed

- **`Item.loadFromRemote()`** — on an already loaded item, views re-render only when fetched data differs from the current state; the `load` event still fires when the request completes.
- **`Item.loadFromRemoteDoc()`** — skips updating internal fields when parsed data equals the current item state.
- npm package name is **`@logimaxx/kviews.js`** (renamed from `@logimaxx/kviews`). Install with `npm install @logimaxx/kviews.js`.

### Fixed

- **Loading overlay** — dropped the debug gradient/Romanian placeholder text and `z-index: 100000`. The loader is now a language-neutral spinner, mounted inside the view with a local stacking context so it no longer paints over neighboring UI.
- **`Item.perform_update()`** — failed PATCH requests now reject with the original storage/HTTP error instead of masking it with `ReferenceError: patchData is not defined`.

## [1.4.5] - 2026-11-04

### Fixed

- **`Item.loadFromRemote()`** — reloading an item whose relationships point back at an ancestor (a company and its default warehouse) no longer throws `Maximum call stack size exceeded`.

## [1.4.4] - 2026-10-26

### Fixed

- **Loading overlay** — the background is now opaque (`--bs-body-bg`, fallback `#fff`), so unrendered templates no longer show through while a view loads. Overlay and spinner colors follow the page theme (`data-bs-theme`) instead of the OS `prefers-color-scheme`.

## [1.4.3] - 2026-10-15

### Changed

- **`Collection.receiveRemoteData()`** — a single-item response whose id is already in the collection reloads that item and re-renders it. Upserts (`onduplicate=update`, including `field:add`) no longer append a second row.

## [1.2.1]

### Changed

- **`docs/examples/test.html`** — remade as a posts board demo with a two-column layout (collection + detail), compose form, and local JSON only (no external API).
- **`docs/examples/demo.css`** — self-contained styles for the example page (replaces Bootstrap in the demo).
- **`docs/examples/posts.json`** and **`post-1.json`** — JSON:API sample data with authors in `included`, status badges, and excerpts.
- **`docs/examples/collection.json`** and **`item.json`** — aligned with the posts example model.
- Removed legacy **`companies.json`** / **`company-1.json`** example files.

## [1.2.0] - 2026-05-20

### Changed

- npm package name is **`@logimaxx/kviews`** (unscoped `kviews` is blocked by npm as too similar to `iview`). Install with `npm install @logimaxx/kviews`.
- Release checklist script is now **`scripts/release.mjs`** (replaces `scripts/release.sh`).

### Added

- **Data adapters** — pluggable wire-format layer; default remains JSON:API (`adapter: 'jsonapi'`).
- **`PlainRestAdapter`** — built-in plain REST support via `adapter: 'plain'`.
- **`JsonApiAdapter`** — existing JSON:API parsing and serialization extracted into the default adapter.
- **`loadFromRemoteDoc()`** on `Item` — adapter-aware remote load; `loadFromJSONAPIDoc()` deprecated.
- **`KViews.defaultAdapter`**, **`KViews.registerAdapter()`** — global default and custom adapter registration.
- Exports: `JsonApiAdapter`, `PlainRestAdapter`, `resolveAdapter`, `registerAdapter`, `setDefaultAdapter`, `getDefaultAdapter`.
- Documentation: [docs/guides/adapters.md](docs/guides/adapters.md) and API updates for the `adapter` option.
- **`KViews.defaultHeaders`** (and `apiBaseConfig.defaultHeaders`) for default HTTP headers on every `fetch`.
- Per-instance **`headers`** and **`ajaxOpts`** for collections and items; documented merge order in `README.md` and `docs/`.
- **`KViews.basePath`** documented alongside `KViews.baseUrl` for resolving relative request URLs.
- **`CODE_OF_CONDUCT.md`** and **`SUPPORT.md`**; npm package `files` include community docs.
- Unit tests for adapters (`tests/unit/adapters.test.js`, `tests/unit/plain-rest-integration.test.js`).

### Fixed

- `createOverlay` returns a valid jQuery chain and uses `document.createElement("div")` for reliable DOM creation.
- `getRenderContext` includes `type` on flattened relationship objects, consistent with docs and tests.
- Test jQuery mock: two-argument `.data(key, value)` chains like jQuery even when `value` is `undefined`.

## [1.1.3] - 2026-05-04

### Fixed

- Item update and render-context fixes; test and documentation alignment (see git history for detail).

## [1.1.2] - 2026-05-04

Earlier releases — see git tags and commit history.
