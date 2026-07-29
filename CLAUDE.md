# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Multiplication Hero: a Guitar Hero–style rhythm game for practicing times tables (1-12), with a shared cross-player leaderboard. React frontend, Express/Knex backend, SQLite for local dev with a Postgres swap path for production. See [README.md](README.md) for gameplay rules and setup instructions aimed at end users.

## Commands

From the repo root (npm workspaces: `frontend`, `backend`):

```bash
npm install                  # installs both workspaces
cp backend/.env.example backend/.env
npm run migrate              # runs Knex migrations (creates backend/data/dev.sqlite3)
npm run seed                 # optional: seeds sample leaderboard rows
npm run dev                  # runs backend (:4000) + frontend (:5173) concurrently
```

Per-workspace commands (use `-w backend` / `-w frontend`, or `cd` into the folder):

```bash
npm run dev -w backend       # nodemon src/index.js
npm run migrate:rollback -w backend
npm run build -w frontend    # vite build
npm run preview -w frontend  # preview a production build
```

There is no lint or test tooling configured in this repo currently.

## Architecture

### Monorepo layout

`backend/` and `frontend/` are independent npm workspaces with no shared code between them. The frontend never imports backend code or vice versa; they only communicate over the HTTP API.

### Backend: layered, DB-agnostic by design

Request flow: `routes/` → `controllers/` → `repositories/` (only place that touches Knex query-builder calls) → SQLite/Postgres. `validators/scoresValidator.js` does manual validation (no schema library) before controllers touch the repository.

The SQLite→Postgres swap is a single seam: `backend/knexfile.js` picks the client from `DB_CLIENT`/`DATABASE_URL` env vars. Repository code (`backend/src/repositories/scoresRepository.js`) only calls dialect-agnostic Knex builder methods — no raw SQL, no SQLite-specific APIs — so switching to Postgres in production is an env change plus `npm run migrate`, not a rewrite. One dialect quirk already handled there: `.insert(data).returning('id')` then re-`select` by that id, because SQLite and Postgres return insert results differently.

**Gotcha**: `backend/src/config/env.js` calls `dotenv.config({ override: true })` intentionally. Some dev-server launchers/process supervisors inject their own `PORT` env var into the process tree (to detect when a dev server is "ready"), and since plain `dotenv.config()` refuses to override already-set env vars, that stray `PORT` would silently win over `backend/.env` and make the backend try to bind the frontend's port. `override: true` makes `backend/.env` authoritative regardless of what the parent process already exported.

### Frontend: single state-machine, no router

`App.jsx` is a plain `useState` screen switch (`home | difficulty | game | gameOver | leaderboard`) — there's no React Router; it's intentionally not needed at this scope.

The game itself is a reducer-based engine in `frontend/src/hooks/useGameEngine.js`, independent of rendering:
- One round = one multiplication problem, shown across all 4 lanes (1 correct answer + 3 distractors from `frontend/src/game/problemGenerator.js`, which builds distractors from common-mistake patterns like `answer±a`, `(a±1)*b`).
- Timing is timestamp-based (`performance.now()`), not frame-based: `spawnTime`/`targetTime`/`missDeadline` are computed once per round, and hit judgment (`frontend/src/game/timingWindows.js`) compares the hit timestamp against `targetTime` — the CSS fall animation is purely cosmetic and not read for hit detection.
- **Unified input**: keyboard (`useKeyboardInput.js`, A/S/D/F) and pointer/touch (`NoteLane`'s `onPointerDown`) both call the exact same `handleLaneHit(laneIndex, timestamp)` function from the engine — there is no separate touch-specific hit logic.
- Scoring/combo multiplier logic lives in `frontend/src/game/scoring.js`; difficulty presets (fall speed, timing windows, table ranges) live in `frontend/src/game/difficultyConfig.js`.
- Auto-miss-on-timeout and the gap-before-next-round are driven by `setTimeout`s inside `useGameEngine`, cleaned up on unmount/re-round.

Audio is synthesized on the fly via the Web Audio API (`frontend/src/hooks/useAudio.js`) — there are no `.mp3`/asset files to manage; sound effects are short oscillator envelopes defined inline.

Visuals rely on CSS custom properties for lane colors and theming (`frontend/src/index.css`), with per-lane color assigned via `--lane-color-N` variables — this is the intended seam for adding unlockable themes/note skins later without touching component logic.

### API contract

`POST /api/scores` and `GET /api/scores/top?limit=&difficulty=` are the only two data endpoints (plus `GET /api/health`). Validation rules (nickname pattern/length, score/combo bounds, difficulty enum) are defined once in `backend/src/validators/scoresValidator.js` and mirrored loosely on the frontend in `NicknameEntry.jsx` for UX only — the backend is the source of truth and re-validates independently.
