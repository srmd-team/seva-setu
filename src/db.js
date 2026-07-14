import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db;

// Lazily opens (and initializes) the SQLite database on first use.
// process.env.DB_PATH is read here, not at import time, so tests can
// override it before the first request runs.
export function getDb() {
  if (!db) {
    const dbPath = process.env.DB_PATH || './db/seva-setu.sqlite';
    db = new Database(dbPath);
    const schema = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
    db.exec(schema);
  }
  return db;
}
