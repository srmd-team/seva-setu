CREATE TABLE IF NOT EXISTS sevaks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT,
  city TEXT,
  skills TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  activity_date TEXT NOT NULL,
  location TEXT,
  description TEXT,
  sevaks_needed INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sevak_id INTEGER NOT NULL REFERENCES sevaks(id),
  activity_id INTEGER NOT NULL REFERENCES activities(id),
  hours_logged REAL DEFAULT 0,
  status TEXT DEFAULT 'assigned'
);
