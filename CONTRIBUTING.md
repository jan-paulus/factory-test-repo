# Contributing

## Setup

This project uses [pnpm](https://pnpm.io/). Install dependencies from the repo root:

```sh
pnpm install
```

Then start the dev server with `pnpm dev`.

## Scripts

| Command        | Description                                  |
| -------------- | -------------------------------------------- |
| `pnpm dev`     | Start the Vite dev server                    |
| `pnpm build`   | Type-check with `tsc -b`, then `vite build`  |
| `pnpm lint`    | Lint the codebase with oxlint                |
| `pnpm test`    | Run the test suite once with Vitest          |
| `pnpm preview` | Preview the production build locally         |

## Branch naming

Branches created by automated agents follow the convention:

```
factory/<task>-<id>
```

For example, `factory/contributing-5c452f`, where `<task>` is a short
kebab-case description of the work and `<id>` is a unique identifier.
Human contributors are encouraged to use a similarly descriptive name.

## Before opening a PR

Run lint, tests and the build, and make sure they all pass:

```sh
pnpm lint
pnpm test
pnpm build
```

Keep PRs focused, and describe what changed, why, and how you verified it.
