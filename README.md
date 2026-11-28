# factory-test-repo

A small single-page web app built with React 19, TypeScript and Vite 8. It is
currently the stock Vite + React starter: a landing page with a click counter
and links to the React and Vite docs. Use it as a base to build on.

## Prerequisites

- [Node.js](https://nodejs.org) (a current LTS release or newer)
- [pnpm](https://pnpm.io) (the repo uses `pnpm-lock.yaml`)

## Getting started

```sh
pnpm install   # install dependencies
pnpm dev       # start the dev server with hot module replacement
```

Vite prints the local URL (by default <http://localhost:5173>). Edit
`src/App.tsx` and the page updates as you save.

## Build

```sh
pnpm build     # type-check with tsc, then bundle with Vite into dist/
pnpm preview   # serve the production build in dist/ locally
```

The output in `dist/` is static and can be hosted on any static file server.

## Other scripts

| Command     | What it does                |
| ----------- | --------------------------- |
| `pnpm lint` | Lint the code with Oxlint   |

## Project layout

```
index.html        HTML entry point
src/main.tsx      React entry point
src/App.tsx       Root component
src/assets/       Images used by the app
public/           Static files served as-is
vite.config.ts    Vite configuration (React plugin)
```
