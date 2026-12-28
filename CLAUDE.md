# CLAUDE.md

This repo publishes `@akli-dev/oxlint-config`, the lint config shared by the TypeScript repos. Its design is in [specs 0001](https://github.com/vandelay87/specs/blob/main/docs/specs/0001-oxc-toolchain.md). Read it before changing the package.

## Package

- Each layer lives in `src/<layer>.ts` and is re-exported from `src/index.ts`. Every layer declares its own `plugins`.
- Tests in `tests/*.test.ts` run Oxlint on the fixtures in `tests/fixtures/<layer>/`, each with a `layers.config.ts` passed by `-c`. The name keeps Oxlint from loading fixture configs as nested configs. The repo's own lint and typecheck skip the fixtures.
- Commands: `pnpm lint`, `pnpm check:format`, `pnpm typecheck`, `pnpm test`, `pnpm build`. CI runs all five.
- Every change that reaches consumers needs a changeset (`pnpm changeset`).

## Specs

New specs that change only this repo go in `docs/specs/`. Specs that change this repo and others live in [vandelay87/specs](https://github.com/vandelay87/specs). Before implementing anything new, check both for a relevant spec and `docs/adr/` for decisions that touch the area. If a spec exists, read it fully and follow it. Do not add features beyond what the spec describes.

## Agent skills

### Issue tracker

Issues and specs are tracked in this repo's GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default triage vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
