import { Router } from 'express';
import { getDb } from '../db.js';

const router = Router();

// GET /api/activities — list all seva activities
router.get('/', (req, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM activities ORDER BY activity_date ASC').all();
  res.json({ data: rows });
});

// POST /api/activities — create a seva activity
router.post('/', (req, res) => {
  const { title, activity_date, location, description, sevaks_needed } = req.body;
  if (!title || !activity_date) {
    return res.status(400).json({ error: 'title and activity_date are required' });
  }
  const db = getDb();
  const result = db
    .prepare(
      'INSERT INTO activities (title, activity_date, location, description, sevaks_needed) VALUES (?, ?, ?, ?, ?)'
    )
    .run(title, activity_date, location || null, description || null, sevaks_needed || 1);
  res.json({ data: { id: result.lastInsertRowid } });
});

export default router;
