import { Router } from 'express';
import { getDb } from '../db.js';

const router = Router();

// POST /api/assignments — assign a sevak to an activity
router.post('/', (req, res) => {
  const { sevak_id, activity_id } = req.body;
  const db = getDb();
  const sevak = db.prepare('SELECT id FROM sevaks WHERE id = ?').get(sevak_id);
  const activity = db.prepare('SELECT id FROM activities WHERE id = ?').get(activity_id);
  if (!sevak || !activity) {
    return res.status(400).json({ error: 'sevak_id or activity_id does not exist' });
  }
  const result = db
    .prepare("INSERT INTO assignments (sevak_id, activity_id, status) VALUES (?, ?, 'assigned')")
    .run(sevak_id, activity_id);
  res.json({ data: { id: result.lastInsertRowid } });
});

// GET /api/assignments?activity_id= — list assignments, optionally filtered
router.get('/', (req, res) => {
  const { activity_id } = req.query;
  const db = getDb();
  const rows = activity_id
    ? db.prepare('SELECT * FROM assignments WHERE activity_id = ?').all(activity_id)
    : db.prepare('SELECT * FROM assignments').all();
  res.json({ data: rows });
});

// PATCH /api/assignments/:id — log hours / update status
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { hours_logged, status } = req.body;
  const db = getDb();
  const existing = db.prepare('SELECT * FROM assignments WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'assignment not found' });
  }
  db.prepare(
    'UPDATE assignments SET hours_logged = COALESCE(?, hours_logged), status = COALESCE(?, status) WHERE id = ?'
  ).run(hours_logged ?? null, status ?? null, id);
  res.json({ data: { id: Number(id) } });
});

export default router;
