# @akli-dev/oxlint-config

Shared [Oxlint](https://oxc.rs/docs/guide/usage/linter) config for the akli.dev repos. It is split into layers, and each repo combines the layers it needs in its own `oxlint.config.ts`. The design is in [specs 0001](https://github.com/vandelay87/specs/blob/main/docs/specs/0001-oxc-toolchain.md).

## Install

```sh
pnpm add -D @akli-dev/oxlint-config oxlint
```

The `typeAware` layer also needs `oxlint-tsgolint`:

```sh
pnpm add -D oxlint-tsgolint
```

## Layers

| Layer       | Plugins                | Covers                                                                                                                                                                                                 |
| ----------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `base`      | `typescript`, `import` | The `correctness`, `suspicious` and `perf` categories as errors, `func-style: expression`, `prefer-arrow-callback`, `consistent-type-imports` and `no-unused-vars` ignoring names that start with `_`. |
| `typeAware` | `typescript`           | Type-aware linting and the type-aware rules from typescript-eslint's recommended type-checked set.                                                                                                     |
| `react`     | `react`, `jsx-a11y`    | React, the rules of hooks (including the React Compiler rules), `only-export-components` and the jsx-a11y recommended rules.                                                                           |
| `vitest`    | `vitest`               | The Vitest recommended rules. In `*.test.{ts,tsx}` files, `expect-expect` accepts `expect*` helpers and unused names may start with `mock`.                                                            |
| `jest`      | `jest`                 | The Jest recommended rules with `expect-expect` off. In `*.test.{ts,tsx}` files, Jest globals are defined and unused names may start with `mock`.                                                      |

`base` goes first and every repo uses it. The `react` layer relies on the `import` plugin from `base`.

## Usage

Pass the layers to `extends` and set `plugins: []` on the root config:

```ts
import { base, react, typeAware, vitest } from "@akli-dev/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base, typeAware, react, vitest],
  plugins: [],
  env: { browser: true },
});
```

A Node service tested with Jest:

```ts
import { base, jest, typeAware } from "@akli-dev/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base, typeAware, jest],
  plugins: [],
  env: { node: true },
});
```

`plugins: []` matters. A config without `plugins` turns on Oxlint's default plugins (`unicorn` and `oxc`), and through `extends` those add rules that no layer asked for. Each layer declares its own plugins for the same reason.

Globals (`env`) and rules that only one repo needs belong in that repo's config, not in a layer.

## Development

```sh
pnpm lint          # Oxlint, failing on warnings
pnpm format        # Oxfmt, writing changes
pnpm check:format  # Oxfmt in check mode
pnpm typecheck     # tsc --noEmit
pnpm test          # Vitest
pnpm build         # compile to dist/
```

The tests run each layer through the Oxlint CLI against the fixtures in `tests/fixtures/`. Each fixture either passes or reports the rules its test names.

Releases use [changesets](https://github.com/changesets/changesets): `pnpm changeset` records a change, and the release workflow publishes to npm with provenance.
