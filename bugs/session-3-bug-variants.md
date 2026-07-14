# Session 3 — Seeded Bug Variants

Give each breakout group a **different** variant. Before the session, copy one of these
into `src/routes/assignments.js` on a throwaway copy of the repo for that group (or paste
the relevant snippet over the matching function). Reset from the `training-seed` branch
between cohort runs.

Each variant replaces the `GET /api/assignments` handler in `src/routes/assignments.js`.
The correct version (for your own reference) is the one already in this repo.

---

## Variant 1 — Wrong column
```js
router.get('/', (req, res) => {
  const { activity_id } = req.query;
  const db = getDb();
  const rows = db.prepare('SELECT * FROM assignments WHERE sevak_id = ?').all(activity_id);
  res.json({ data: rows });
});
```
**Symptom to give the participant:** "`GET /api/assignments?activity_id=3` returns assignments for the wrong activity."

---

## Variant 2 — Off-by-one on hours
```js
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { hours_logged, status } = req.body;
  const db = getDb();
  const existing = db.prepare('SELECT * FROM assignments WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'assignment not found' });
  db.prepare(
    'UPDATE assignments SET hours_logged = COALESCE(?, hours_logged) + 1, status = COALESCE(?, status) WHERE id = ?'
  ).run(hours_logged ?? null, status ?? null, id);
  res.json({ data: { id: Number(id) } });
});
```
**Symptom to give the participant:** "Every time I log hours for an assignment, the stored value is one more than what I sent."

---

## Variant 3 — Missing existence check (silently "succeeds" on a bad id)
```js
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { hours_logged, status } = req.body;
  const db = getDb();
  db.prepare(
    'UPDATE assignments SET hours_logged = COALESCE(?, hours_logged), status = COALESCE(?, status) WHERE id = ?'
  ).run(hours_logged ?? null, status ?? null, id);
  res.json({ data: { id: Number(id) } });
});
```
**Symptom to give the participant:** "PATCH on an assignment id that doesn't exist returns `{ data: { id: 999 } }` instead of a 404 — nothing tells me it didn't actually update anything."

---

## Variant 4 — Wrong HTTP status on validation failure
```js
router.post('/', (req, res) => {
  const { sevak_id, activity_id } = req.body;
  const db = getDb();
  const sevak = db.prepare('SELECT id FROM sevaks WHERE id = ?').get(sevak_id);
  const activity = db.prepare('SELECT id FROM activities WHERE id = ?').get(activity_id);
  if (!sevak || !activity) {
    return res.status(200).json({ error: 'sevak_id or activity_id does not exist' });
  }
  const result = db
    .prepare("INSERT INTO assignments (sevak_id, activity_id, status) VALUES (?, ?, 'assigned')")
    .run(sevak_id, activity_id);
  res.json({ data: { id: result.lastInsertRowid } });
});
```
**Symptom to give the participant:** "Our frontend's error handling never fires for a bad assignment — it just silently shows nothing, even though the API response has an `error` field."

---

**Facilitator note:** in every case, tell participants only the symptom (in quotes above), not which variant they have or what the underlying bug is. They should describe the *observed behavior* to the agent, not "it's broken" — this is the articulation skill from Session 1, applied to debugging.
