# @akli-dev/oxlint-config

## 1.0.1

### Patch Changes

- [#6](https://github.com/vandelay87/oxlint-config/pull/6) [`3a6a9af`](https://github.com/vandelay87/oxlint-config/commit/3a6a9af0d26ca4f5e07fe8beab99a9e7273d45cd) Thanks [@vandelay87](https://github.com/vandelay87)! - The `react` layer turns off `react/memo-dependencies`, a React Compiler copy of `exhaustive-deps` that reported every missing `useMemo` and `useCallback` dependency a second time.

- [#6](https://github.com/vandelay87/oxlint-config/pull/6) [`3a6a9af`](https://github.com/vandelay87/oxlint-config/commit/3a6a9af0d26ca4f5e07fe8beab99a9e7273d45cd) Thanks [@vandelay87](https://github.com/vandelay87)! - The `react` layer now passes jsx-a11y's recommended options to the rules that take them, so a `ul` with `role="listbox"` and `li` items with `role="option"` are no longer reported.

## 1.0.0

### Major Changes

- [#3](https://github.com/vandelay87/oxlint-config/pull/3) [`ecad2c8`](https://github.com/vandelay87/oxlint-config/commit/ecad2c8be724851b1d4484264cc309df20fddb43) Thanks [@vandelay87](https://github.com/vandelay87)! - First release, with the `base`, `typeAware`, `react`, `vitest` and `jest` layers.
