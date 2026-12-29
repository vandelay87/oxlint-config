---
"@akli-dev/oxlint-config": patch
---

The `react` layer now passes jsx-a11y's recommended options to the rules that take them, so a `ul` with `role="listbox"` and `li` items with `role="option"` are no longer reported.
