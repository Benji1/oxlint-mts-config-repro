# oxlint MTS config repro — typeAware **ignored** ❌

This repo demonstrates that when oxlint is configured via `.oxlintrc.mts`, the VSCode oxc
extension silently ignores `options.typeAware: true` and does **not** fire type-aware rules
such as `typescript/no-deprecated` in the editor.

## Setup

```sh
npm install
```

## Observe

1. Open `src/index.ts` in VSCode with the [OXC extension](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) installed.
2. You will **not** see a `typescript/no-deprecated` squiggle on the `oldFunction()` call, even
   though `options.typeAware: true` is set in `.oxlintrc.mts`.
3. The rule category says it requires type information; the extension skips it because it never
   read the `typeAware` flag from the MTS config.

## CLI check (works — bug is editor-only)

```sh
npm run lint
```

The CLI **does** report the `typescript/no-deprecated` error because it passes `--type-aware`
directly. The bug is isolated to the VSCode extension's config evaluation path.

## Root cause

The extension can statically parse `.oxlintrc.json`. It **cannot** execute an `.mts` TypeScript
module to extract the `options` block at editor startup — so `options.typeAware` (and any other
`options.*` fields) are silently dropped. Rules specified in `rules:` are applied correctly; only
the `options` object is ignored.

## Workaround

Add `"oxc.typeAware": true` to `.vscode/settings.json` (workspace settings). This bypasses the
config-reading path entirely and tells the extension to always pass `--type-aware`. Note that
this is a blunt override: it applies to all files regardless of the config, and consumers of
your repo who don't use this workspace settings file won't benefit from it.

## Contrast

See [oxlint-json-config-repro](https://github.com/Benji1/oxlint-json-config-repro) for the
working case: identical config expressed as `.oxlintrc.json` is read correctly and the rule fires.
