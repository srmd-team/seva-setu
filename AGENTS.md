# Seva Setu — Agent Context

## What this is
Internal training sandbox app for coordinating sevaks and seva activities. Used across SRMD's AI coding training sessions. Not connected to any real Mission data.

## Stack
- Node.js + Express — src/server.js is the entry point
- SQLite via better-sqlite3 — db/schema.sql defines the schema, src/db.js opens the connection
- Plain HTML in src/public/ — no framework, keep it that way unless discussed

## Conventions
- One route file per resource in src/routes/
- Every route returns JSON shaped { data } on success or { error } on failure
- snake_case for DB columns, camelCase in JS

## Rules
- Never invent a sevak/activity record with a real name — use "Sevak A", "Sevak B"
- Never log or print phone numbers
- Ask before adding a new npm dependency
- Every new route in this training sandbox needs a matching test in tests/ —
  this is a habit-building convention for practice, not a claim that every
  change everywhere needs one
- If a request is underspecified, ask a few clarifying questions before writing any code

## Testing expectations
- Tests live in tests/, run via `npm test` (vitest + supertest)
- Cover the success case and at least one failure case per route

## Data-handling rules
- This is a training sandbox — never paste real devotee, donor, or sevak
  personal data into any prompt while using this repo, even though the data
  here is already fake. Practice the habit here as you would on a real repo.
