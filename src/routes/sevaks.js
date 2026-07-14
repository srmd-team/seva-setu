import { Router } from 'express';
import { getDb } from '../db.js';

const router = Router();

// GET /api/sevaks — list all sevaks, sorted by name
router.get('/', (req, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM sevaks ORDER BY name ASC').all();
  res.json({ data: rows });
});

// POST /api/sevaks — create a sevak
router.post('/', (req, res) => {
  const { name, phone, city, skills } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'name is required' });
  }
  const db = getDb();
  const result = db
    .prepare('INSERT INTO sevaks (name, phone, city, skills) VALUES (?, ?, ?, ?)')
    .run(name, phone || null, city || null, skills || null);
  res.json({ data: { id: result.lastInsertRowid } });
});

export default router;
