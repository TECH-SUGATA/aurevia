// Web push notifications. Off unless VAPID keys are set (npx web-push generate-vapid-keys).
import webpush from 'web-push';

const REPEAT_HOURS = 12;
// The server sends requests to the subscription URL, so only real browser push services are accepted.
const HOSTS = [/^fcm\.googleapis\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/, /^web\.push\.apple\.com$/];

export function validSubscription(s) {
  try {
    const u = new URL(s.endpoint);
    return u.protocol === 'https:' && !u.port && HOSTS.some((h) => h.test(u.hostname)) && s.endpoint.length <= 1000
      && [s.keys.p256dh, s.keys.auth].every((k) => typeof k === 'string' && /^[A-Za-z0-9_+/=-]{16,200}$/.test(k));
  } catch { return false; }
}

export function defaultSender() {
  const { VAPID_PUBLIC_KEY: pub, VAPID_PRIVATE_KEY: priv, VAPID_SUBJECT: subject } = process.env;
  if (!pub || !priv) return null;
  try { webpush.setVapidDetails(subject || 'mailto:admin@example.com', pub, priv); }
  catch (e) { console.error('Push disabled, invalid VAPID settings:', e.message); return null; }
  return { publicKey: pub, send: (sub, payload) => webpush.sendNotification(sub, payload, { TTL: 3600, timeout: 10000 }) };
}

export function createNotifier(db, sender) {
  async function deliver(userId, message) {
    const subs = await db.prepare('SELECT endpoint, p256dh, auth FROM push_subs WHERE user_id = ?').all(userId);
    await Promise.all(subs.map(async (s) => {
      try { await sender.send({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(message)); }
      catch (e) {
        if ([404, 410].includes(e.statusCode)) await db.prepare('DELETE FROM push_subs WHERE endpoint = ?').run(s.endpoint);
        else console.warn('Push failed:', e.statusCode || e.message);
      }
    }));
    return subs.length;
  }
  /** Send each alert once, then stay quiet about it for REPEAT_HOURS. */
  async function notify(plant, alerts) {
    if (!sender || !alerts.length) return;
    if (!(await db.prepare('SELECT 1 FROM push_subs WHERE user_id = ? LIMIT 1').get(plant.user_id))) return;
    for (const a of alerts) {
      // One statement, so two readings arriving together cannot both send.
      const claimed = await db.prepare(`INSERT INTO notified (plant_id, alert_id) VALUES (?, ?)
        ON CONFLICT (plant_id, alert_id) DO UPDATE SET sent_at = datetime('now')
        WHERE notified.sent_at < datetime('now', '-${REPEAT_HOURS} hours')`).run(plant.id, a.id);
      if (claimed.changes) await deliver(plant.user_id, { title: plant.name, body: a.text, tag: `${plant.id}-${a.id}` });
    }
  }
  return { notify, deliver };
}
