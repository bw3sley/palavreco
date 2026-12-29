# AGENTS.md

## Project

**Palavreco** is a party game for 3 to 12 people sharing a single phone: everybody gets the same word except the chameleon, who gets a similar one and isn't told. It is an offline PWA with no backend, accounts, or analytics, on purpose. The full rules are in `DESIGN.md`.

## Package Manager

**Always use `npm`.** Never use `pnpm` or `yarn`.

```bash
npm install           # install deps
npm run dev           # dev server, also exposed on the local network
npm run build         # type check + production build in dist/
npm run preview       # serve dist/, needed to try the service worker
npm test              # unit tests with Vitest
npm run typecheck     # type check only
npm run lint          # oxlint
npm run format        # oxfmt, writes the files
npm run format:check  # oxfmt, only checks (used in CI)
```

## Stack Notes

- **Rendering:** client-side SPA without a router. The current page and dialog live in `src/stores/ui-store.ts`.
- **Styling:** Tailwind CSS v4. Tokens, type scale, and breakpoints live in `src/index.css`. The default breakpoints are off: use `desktop:` (960px and up) and `short:` (short phones).
- **Skins:** the `--primary*` tokens have no value in the CSS. `src/lib/skin.ts` sets them, along with `data-theme`, on `<html>`.
- **State:** Zustand with Immer. `game-store` and `theme-store` are saved to `localStorage`. When a saved shape changes, bump its `version`.
- **PWA:** `vite-plugin-pwa` in `prompt` mode. New versions wait for the person to accept, so a match is never interrupted.
- **Deploy:** Docker, with nginx serving `dist/` as non-root on port `8080` and health checks at `/health` (`docker/nginx.conf`). There is no SPA fallback, because the app only has `/`.

## Project Structure

```
docker/               # nginx config of the image
public/               # app icons
src/
  app.tsx             # picks the current page and applies the skin
  index.css           # tokens and base styles
  pages/              # one file per page
    match/            # one file per match phase
  components/
    layout.tsx        # the frame every page uses
    dialogs/          # contents of the single app dialog
    match/            # pieces used by the match phases
    ui/               # generic primitives
  constants/          # words, questions, skins, and poses
  hooks/
  lib/                # game rules and helpers, no React
  stores/             # Zustand stores
tests/                # unit tests
```

## Path Aliases

`@/*` maps to `./src/*` (set in `tsconfig.json`, `vite.config.ts`, and `vitest.config.ts`).

## Design Reference

For UI, layout, copy, and styling work, read and follow `DESIGN.md` before making changes.

## Key Conventions

- Code, comments, and docs are in English. Interface text is in Brazilian Portuguese.
- Use named exports only.
- Write named functions as `function fn() {}` declarations, not `const fn = () => {}`. Inline callbacks and store actions are unaffected.
- Name files in lowercase `kebab-case`, with one component per file. The parts of one composition share a file.
- Pick the shortest name that is still clear, without prefixes that add nothing: `header`, not `top-bar`.
- Game rules are pure functions in `src/lib/game.ts` that take a `Match` and return a new one. Stores call them, and components call the stores.
- Players are referred to by their index in `match.players`, never by name.
- Before writing a hook, check `react-use`. `use-hold` is custom because `useLongPress` doesn't report the release.
- Use `cn()` from `src/lib/utils.ts` for class merging, and semantic tokens instead of hardcoded colors.
- oxlint and oxfmt are the only lint and format tools. Do not add others.

## Secrecy

The game breaks if anything hints at who the chameleon is:

- The word page looks and behaves the same for everybody. Never vary color, pose, or timing by player.
- The word is hidden when the window loses focus, and a resumed match starts with it hidden.
- `src/pages/match.tsx` gives each phase a `key` per turn, so no local state is left for the next person. Keep it.

## Tests

Unit tests only, with Vitest, in `tests/<name>.test.ts` and never next to the source. They run in Node without a DOM, and cover rules, stores, and the word list.

## Folder Rules

Read the matching file before working in this folder:

- `src/components/AGENTS.md` - primitives in `ui/`, the page frame, and dialogs

## Before Finishing

- Run `npm run lint`, `npm run format:check`, `npm run typecheck`, and `npm test`. CI runs the same ones.

## Documentation Rules

- Keep this file updated when scripts, conventions, or folder structure change.
- Keep `src/components/AGENTS.md` updated when its rules change.
- Keep `DESIGN.md` updated when the visual language, game rules, or tokens change.
- Keep `CLAUDE.md` as an import of this file only.
