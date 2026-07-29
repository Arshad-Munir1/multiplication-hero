# Multiplication Hero

A Guitar Hero–style rhythm game for practicing times tables (1-12), with a shared cross-player leaderboard.

## Stack

- **Frontend**: React + Vite (`frontend/`)
- **Backend**: Node.js + Express + Knex (`backend/`)
- **Database**: SQLite for local dev, swappable to Postgres for production (see `backend/knexfile.js`)

## Running locally

Prerequisites: Node.js 18+.

```bash
npm install
cp backend/.env.example backend/.env
npm run migrate
npm run dev
```

This installs both workspaces, creates the local SQLite database schema, and starts:
- Backend on [http://localhost:4000](http://localhost:4000)
- Frontend on [http://localhost:5173](http://localhost:5173)

Open [http://localhost:5173](http://localhost:5173) to play.

Optional: seed the leaderboard with sample scores:

```bash
npm run seed
```

## How to play

- Pick a difficulty (Easy/Medium/Hard/Mixed) — controls note speed and which times tables are used.
- A problem like `7 × 8` appears, and 4 lanes of falling numbers scroll down — one is the correct answer.
- Hit the correct lane as its note crosses the glowing hit zone:
  - Keyboard: **A / S / D / F** map to lanes 1-4
  - Touch/mouse: tap the lane directly
- Timing determines your judgment: **Perfect**, **Good**, or **Miss**. Consecutive hits build a combo multiplier.
- After 20 rounds, submit your nickname to the shared leaderboard, or view it anytime from the home screen without playing.

## Project structure

```
backend/    Express API + Knex/SQLite data layer (see backend/src)
frontend/   React app: game engine, components, screens (see frontend/src)
```

## Switching to Postgres later

Set these in `backend/.env`:

```
DB_CLIENT=pg
DATABASE_URL=postgres://user:password@host:5432/dbname
```

Then re-run `npm run migrate`. No application code changes are required — all database access goes through Knex's dialect-agnostic query builder in `backend/src/repositories/scoresRepository.js`.
