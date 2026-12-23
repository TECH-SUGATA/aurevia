// Weekly report, care reminders, account controls and reading cleanup.
import { profileOf } from './health.js';

// How often each job comes round, in days. General starting points for houseplants.
export const CARE_TASKS = {
  clean: { label: 'Wipe the leaves', every: 14 },
  rotate: { label: 'Turn the pot', every: 14 },
  feed: { label: 'Feed the plant', every: 30 },
  repot: { label: 'Check if it needs repotting', every: 365 },
};
const DAY = 86400e3;
const toMs = (t) => new Date(t.replace(' ', 'T') + 'Z').getTime();

/**
 * Keeps one reading per plant per hour once readings are older than `days`, so the database
 * stops growing quickly. One statement, so it cannot half-finish. 0 turns it off.
 */
export async function thinReadings(db, days = Number(process.env.READING_DETAIL_DAYS ?? 14)) {
  if (!(days >= 2)) return 0;
  const old = `created_at < datetime('now', '-${Math.floor(days)} days')`;
  const r = await db.prepare(`DELETE FROM readings WHERE ${old} AND id NOT IN
    (SELECT MIN(id) FROM readings WHERE ${old} GROUP BY plant_id, strftime('%Y-%m-%d %H', created_at))`).run();
  return r.changes;
}

export function registerFeatures(app, { db, ah, bad, requireUser, withPlant, limiter }) {
  app.get('/api/plants/:id/report', requireUser, withPlant, ah(async (req, res) => {
    const id = req.plant.id, { moisture } = profileOf(req.plant.species).ranges;
    const week = async (from, to) => {
      const span = `plant_id = ? AND created_at > datetime('now', '${from}') AND created_at <= datetime('now', '${to}')`;
      const r = await db.prepare(`SELECT COUNT(*) AS n, AVG(moisture) AS moisture, AVG(temperature) AS temperature,
        AVG(CASE WHEN moisture BETWEEN ${moisture.lo} AND ${moisture.hi} THEN 100.0 ELSE 0 END) AS in_range FROM readings WHERE ${span}`).get(id);
      const w = await db.prepare(`SELECT COUNT(*) AS c, COALESCE(SUM(amount_ml), 0) AS ml FROM watering_events WHERE ${span}`).get(id);
      return r.n ? { moisture: r.moisture, temperature: r.temperature, in_range: r.in_range, waterings: w.c, water_ml: w.ml } : null;
    };
    res.json({ plant: req.plant.name, current: await week('-7 days', '+1 minute'), previous: await week('-14 days', '-7 days') });
  }));

  const careList = async (plant) => {
    const done = await db.prepare('SELECT task, done_at FROM care_log WHERE plant_id = ?').all(plant.id);
    return Object.entries(CARE_TASKS).map(([task, t]) => {
      const last = done.find((d) => d.task === task)?.done_at;
      const due = toMs(last || plant.created_at) + t.every * DAY;
      return { task, label: t.label, every_days: t.every, last_done: last || null, due_in_days: Math.ceil((due - Date.now()) / DAY) };
    }).sort((a, b) => a.due_in_days - b.due_in_days);
  };

  app.get('/api/plants/:id/care', requireUser, withPlant, ah(async (req, res) => res.json(await careList(req.plant))));

  app.post('/api/plants/:id/care/:task', requireUser, withPlant, ah(async (req, res) => {
    if (!Object.hasOwn(CARE_TASKS, req.params.task)) return bad(res, 'Unknown task', 404);
    await db.prepare("INSERT INTO care_log (plant_id, task) VALUES (?, ?) ON CONFLICT (plant_id, task) DO UPDATE SET done_at = datetime('now')").run(req.plant.id, req.params.task);
    res.json(await careList(req.plant));
  }));

  app.post('/api/account/logout-all', requireUser, ah(async (req, res) => {
    await db.prepare('DELETE FROM push_subs WHERE user_id = ?').run(req.user.id);
    await db.prepare('DELETE FROM sessions WHERE user_id = ?').run(req.user.id);
    res.status(204).end();
  }));

  app.post('/api/account/delete', requireUser, limiter(5, 3600e3, (r) => r.user.id), ah(async (req, res) => {
    if (String(req.body?.email || '').trim().toLowerCase() !== req.user.email.toLowerCase()) return bad(res, 'Type your account email exactly to confirm');
    const mine = 'plant_id IN (SELECT id FROM plants WHERE user_id = ?)';
    // Children first, so this works whether or not the database enforces foreign keys.
    for (const sql of [
      `DELETE FROM readings WHERE ${mine}`, `DELETE FROM watering_events WHERE ${mine}`,
      `DELETE FROM care_log WHERE ${mine}`, `DELETE FROM notified WHERE ${mine}`,
      'DELETE FROM scans WHERE user_id = ?', 'DELETE FROM devices WHERE user_id = ?', 'DELETE FROM push_subs WHERE user_id = ?',
      'DELETE FROM plants WHERE user_id = ?', 'DELETE FROM sessions WHERE user_id = ?', 'DELETE FROM users WHERE id = ?',
    ]) await db.prepare(sql).run(req.user.id);
    res.status(204).end();
  }));
}
