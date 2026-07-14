import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDb } from './db.js';
import sevaksRouter from './routes/sevaks.js';
import activitiesRouter from './routes/activities.js';
import assignmentsRouter from './routes/assignments.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/sevaks', sevaksRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/assignments', assignmentsRouter);

// GET /api/reports/hours?month=YYYY-MM — aggregate seva hours for a month
app.get('/api/reports/hours', (req, res) => {
  const { month } = req.query;
  if (!month) {
    return res.status(400).json({ error: 'month query param is required, e.g. ?month=2026-07' });
  }
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT s.id as sevak_id, s.name, SUM(a.hours_logged) as total_hours
       FROM assignments a
       JOIN sevaks s ON s.id = a.sevak_id
       JOIN activities ac ON ac.id = a.activity_id
       WHERE ac.activity_date LIKE ? || '%'
       GROUP BY s.id
       ORDER BY total_hours DESC`
    )
    .all(month);
  res.json({ data: rows });
});

const PORT = process.env.PORT || 3000;

// Only bind a port when this file is run directly (npm run dev / npm start),
// not when imported by the test suite via supertest.
const isMain = process.argv[1] && process.argv[1].endsWith('server.js');
if (isMain) {
  app.listen(PORT, () => {
    console.log(`Seva Setu running on http://localhost:${PORT}`);
  });
}

export default app;
