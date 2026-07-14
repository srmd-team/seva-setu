# Seva Setu (सेवा सेतु)

Training sandbox app for the SRMD AI coding sessions. A small Node.js + Express + SQLite app for coordinating sevaks and seva activities — deliberately minimal so a full feature can be built live in minutes.

**This is a training tool only.** Fake data only — never enter real devotee, donor, or sevak information here.

## Setup

```bash
git clone <repo-url> seva-setu && cd seva-setu
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:3000` to confirm the server is running.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the server with auto-reload on file changes |
| `npm start` | Start the server once, no auto-reload |
| `npm test` | Run the test suite (vitest) |

## API surface

| Method | Route | Purpose |
|---|---|---|
| GET | /api/sevaks | List all sevaks |
| POST | /api/sevaks | Create a sevak |
| GET | /api/activities | List all seva activities |
| POST | /api/activities | Create a seva activity |
| POST | /api/assignments | Assign a sevak to an activity |
| GET | /api/assignments?activity_id= | List assignments for one activity |
| PATCH | /api/assignments/:id | Log hours / update assignment status |
| GET | /api/reports/hours?month= | Aggregate seva hours for a given month (e.g. `?month=2026-07`) |

## For facilitators

See `AGENTS.md` for the project context file used in training exercises. See the SRMD AI Coding Training Plan for how this repo is used session by session.
