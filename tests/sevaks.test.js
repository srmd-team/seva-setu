import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import fs from 'fs';
import app from '../src/server.js';

// Use a throwaway DB file for this test run so it never touches the real
// seva-setu.sqlite. db.js reads process.env.DB_PATH lazily (on first query,
// not on import), so setting it here works even though ES module imports
// are hoisted above this line.
const TEST_DB = './db/test-seva-setu.sqlite';
process.env.DB_PATH = TEST_DB;

describe('sevaks API', () => {
  afterAll(() => {
    if (fs.existsSync(TEST_DB)) fs.unlinkSync(TEST_DB);
  });

  it('creates a sevak and returns an id', async () => {
    const res = await request(app)
      .post('/api/sevaks')
      .send({ name: 'Sevak A', phone: '9999999999', city: 'Mumbai' });
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBeDefined();
  });

  it('lists sevaks sorted by name, wrapped in { data }', async () => {
    await request(app).post('/api/sevaks').send({ name: 'Zeeshan' });
    await request(app).post('/api/sevaks').send({ name: 'Amit' });
    const res = await request(app).get('/api/sevaks');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    const names = res.body.data.map((s) => s.name);
    expect(names.indexOf('Amit')).toBeLessThan(names.indexOf('Zeeshan'));
  });

  it('rejects a sevak with no name', async () => {
    const res = await request(app).post('/api/sevaks').send({ phone: '111' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
