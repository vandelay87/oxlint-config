---
"@akli-dev/oxlint-config": patch
---

The `react` layer turns off `react/memo-dependencies`, a React Compiler copy of `exhaustive-deps` that reported every missing `useMemo` and `useCallback` dependency a second time.
