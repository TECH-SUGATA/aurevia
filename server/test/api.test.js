import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';
import { openDb } from '../src/db.js';
import { forecast } from '../src/insights.js';

let server, base, db, app;
// stand-in for Google: the "token" is the profile itself
const google = { config: { apiKey: 'k', authDomain: 'demo.firebaseapp.com', projectId: 'demo' }, verify: async (t) => { if (!t.startsWith('{')) throw new Error('bad token'); return JSON.parse(t); } };
const sent = [];
const sender = { publicKey: 'test-key', send: async (sub, payload) => { sent.push({ sub, ...JSON.parse(payload) }); } };
before(async () => {
  delete process.env.ANTHROPIC_API_KEY; delete process.env.INVITE_CODE;
  process.env.TRUST_PROXY = '1';
  db = await openDb(':memory:');
  app = createApp(db, { sender, google });
  server = app.listen(0);
  base = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

// Tiny client with its own cookie jar (one per "person").
let ip = 0;
const client = () => {
  const jar = new Map();
  const from = `10.0.0.${++ip}`;
  return async (path, method = 'GET', body, headers = {}) => {
    const res = await fetch(base + path, { method, headers: { 'content-type': 'application/json', 'x-forwarded-for': from, ...(jar.size && { cookie: [...jar].map((c) => c.join('=')).join('; ') }), ...headers }, body: body && JSON.stringify(body) });
    for (const sc of res.headers.getSetCookie()) { const [n, v] = sc.split(';')[0].split('='); if (v) jar.set(n, v); else jar.delete(n); }
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    return { status: res.status, data };
  };
};
const pi = (token) => (b) => fetch(base + '/device/readings', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(b) }).then(async (r) => ({ status: r.status, data: await r.json() }));
let piCount = 0; // each test Pi gets its own address, so the registration limit does not apply across tests
const newPi = async () => (await (await fetch(base + '/device/register', { method: 'POST', headers: { 'x-forwarded-for': `10.9.0.${++piCount}` } })).json());

test('signup, login, logout, validation', async () => {
  const a = client();
  assert.equal((await a('/plants')).status, 401);
  assert.equal((await a('/auth/signup', 'POST', { email: 'bad', password: '12345678' })).status, 400);
  assert.equal((await a('/auth/signup', 'POST', { email: 'a@x.com', password: 'short' })).status, 400);
  assert.equal((await a('/auth/signup', 'POST', { email: 'a@x.com', password: 'password1' })).status, 201);
  assert.equal((await a('/auth/me')).data.user.email, 'a@x.com');
  assert.equal((await a('/auth/signup', 'POST', { email: 'A@x.com', password: 'password1' })).status, 409);
  await a('/auth/logout', 'POST');
  assert.equal((await a('/auth/me')).status, 401);
  const b = client();
  assert.equal((await b('/auth/login', 'POST', { email: 'a@x.com', password: 'wrongpass' })).status, 401);
  assert.equal((await b('/auth/login', 'POST', { email: 'a@x.com', password: 'password1' })).status, 200);
});

test('Pi pairing: unclaimed device gets a code, claiming links it to the user', async () => {
  const u = client(); await u('/auth/signup', 'POST', { email: 'p@x.com', password: 'password1' });
  const dev = await newPi(); const send = pi(dev.device_token);
  const first = await send({ moisture: 60, temperature: 24, ph: 6.4 });
  assert.equal(first.data.claimed, false); assert.equal(first.data.pairing_code, dev.pairing_code);
  assert.equal((await u('/devices/claim', 'POST', { code: 'WRONG123' })).status, 404);
  const claim = await u('/devices/claim', 'POST', { code: dev.pairing_code.toLowerCase(), plant_name: 'Monty' });
  assert.equal(claim.status, 201);
  assert.equal((await u('/devices/claim', 'POST', { code: dev.pairing_code })).status, 404); // single use
  const ok = await send({ moisture: 60, temperature: 24, ph: 6.4 });
  assert.equal(ok.data.claimed, true); assert.equal(ok.data.health.label, 'thriving');
  assert.equal((await send({ moisture: 'x', temperature: 1, ph: 1 })).status, 400);
  const plants = (await u('/plants')).data;
  assert.equal(plants[0].name, 'Monty'); assert.equal(plants[0].device_online, true); assert.equal(plants[0].latest.moisture, 60);
  assert.equal((await pi('bogus')({})).status, 401);
});

test('auto-irrigation, manual watering is queued then delivered to the Pi', async () => {
  const u = client(); await u('/auth/signup', 'POST', { email: 'w@x.com', password: 'password1' });
  const dev = await newPi(); const send = pi(dev.device_token);
  const { data: c } = await u('/devices/claim', 'POST', { code: dev.pairing_code });
  const dry = await send({ moisture: 30, temperature: 24, ph: 6.4 });
  assert.equal(dry.data.pump.run, true);
  assert.equal((await send({ moisture: 30, temperature: 24, ph: 6.4 })).data.pump.run, false); // cooldown
  await u(`/plants/${c.plant_id}/settings`, 'PUT', { auto_water: false });
  const q = await u(`/plants/${c.plant_id}/water`, 'POST');
  assert.equal(q.status, 202); assert.equal(q.data.device_online, true);
  assert.equal((await send({ moisture: 60, temperature: 24, ph: 6.4 })).data.pump.run, true); // delivered
  assert.equal((await send({ moisture: 60, temperature: 24, ph: 6.4 })).data.pump.run, false); // only once
  const log = (await u(`/plants/${c.plant_id}/watering`)).data;
  assert.deepEqual(log.map((e) => e.source).sort(), ['auto', 'manual']);
});

test('users cannot see or touch each other\'s data', async () => {
  const a = client(), b = client();
  await a('/auth/signup', 'POST', { email: 'glink@x.com', password: 'password1' });
  await b('/auth/signup', 'POST', { email: 'other@x.com', password: 'password1' });
  const dev = await newPi();
  const { data: c } = await a('/devices/claim', 'POST', { code: dev.pairing_code });
  assert.equal((await b(`/plants/${c.plant_id}`)).status, 404);
  assert.equal((await b(`/plants/${c.plant_id}/readings`)).status, 404);
  assert.equal((await b(`/plants/${c.plant_id}/water`, 'POST')).status, 404);
  assert.equal((await b(`/plants/${c.plant_id}`, 'DELETE')).status, 404);
  assert.equal((await b(`/devices/${c.device_id}`, 'DELETE')).status, 404);
  assert.equal((await b('/plants')).data.length, 0);
  assert.equal((await a(`/plants/${c.plant_id}`)).status, 200);
});

test('removing a device revokes it; AI needs login and falls back safely; cross-site writes are blocked', async () => {
  const u = client(); await u('/auth/signup', 'POST', { email: 'r@x.com', password: 'password1' });
  const dev = await newPi(); const { data: c } = await u('/devices/claim', 'POST', { code: dev.pairing_code });
  assert.equal((await u(`/devices/${c.device_id}`, 'DELETE')).status, 204);
  assert.equal((await pi(dev.device_token)({ moisture: 50, temperature: 20, ph: 6 })).status, 401);
  assert.equal((await client()('/chat', 'POST', { question: 'hi' })).status, 401);
  assert.equal((await u('/chat', 'POST', { question: 'hi' })).data.demo, true);
  assert.equal((await u('/scan', 'POST', { image_base64: 'abc', media_type: 'image/png' })).status, 200);
  assert.equal((await u('/plants', 'GET', null, { origin: 'https://evil.example' })).status, 200); // reads are fine
  assert.equal((await u('/chat', 'POST', { question: 'hi' }, { origin: 'https://evil.example' })).status, 403);
});

const paired = async (email) => {
  const u = client(); await u('/auth/signup', 'POST', { email, password: 'password1' });
  const dev = await newPi();
  const { data: c } = await u('/devices/claim', 'POST', { code: dev.pairing_code });
  return { u, send: pi(dev.device_token), id: c.plant_id };
};
const endCooldown = () => db.prepare("UPDATE watering_events SET created_at = datetime('now','-1 hour')").run();

test('plant type changes ranges and watering threshold', async () => {
  const { u, send, id } = await paired('type@x.com');
  assert.equal((await u(`/plants/${id}/settings`, 'PUT', { species: 'nope' })).status, 400);
  const { data } = await u(`/plants/${id}/settings`, 'PUT', { species: 'succulent' });
  assert.equal(data.water_below, 15);
  const r = await send({ moisture: 25, temperature: 24, ph: 6.5 });
  assert.equal(r.data.health.score, 100); assert.equal(r.data.pump.run, false);
});

test('failsafe pauses auto-watering when the soil never gets wetter, and can be resumed', async () => {
  const { u, send, id } = await paired('fail@x.com');
  const dry = { moisture: 20, temperature: 24, ph: 6.4 };
  const runs = [];
  for (let i = 0; i < 5; i++) { runs.push((await send(dry)).data.pump.run); await endCooldown(); }
  assert.deepEqual(runs, [true, true, true, false, false]);
  assert.equal((await u(`/plants/${id}`)).data.safety_pause, true);
  assert.ok((await u(`/plants/${id}/insights`)).data.alerts.some((a) => a.id === 'safety'));
  await u(`/plants/${id}/resume`, 'POST');
  assert.equal((await send(dry)).data.pump.run, true);
});

test('failsafe stays off when watering works', async () => {
  const { u, send, id } = await paired('works@x.com');
  for (let i = 0; i < 5; i++) {
    assert.equal((await send({ moisture: 20, temperature: 24, ph: 6.4 })).data.pump.run, true);
    await send({ moisture: 60, temperature: 24, ph: 6.4 });
    await endCooldown();
  }
  assert.equal((await u(`/plants/${id}`)).data.safety_pause, false);
});

test('history, CSV export and scan journal are private to the owner', async () => {
  const { u, send, id } = await paired('hist@x.com');
  await send({ moisture: 50, temperature: 20, ph: 6 });
  await send({ moisture: 60, temperature: 22, ph: 6.4 });
  const h = (await u(`/plants/${id}/history?range=7d`)).data;
  assert.equal(h.stats.moisture.avg, 55); assert.equal(h.stats.moisture.min, 50); assert.ok(h.points.length >= 1);
  await u('/scan', 'POST', { image_base64: 'abc', media_type: 'image/png', plant_id: id });
  assert.equal((await u(`/plants/${id}/scans`)).data.length, 1);
  const csv = await u(`/plants/${id}/export.csv`);
  assert.equal(csv.status, 200);
  const other = await paired('spy@x.com');
  for (const p of ['history', 'scans', 'export.csv', 'insights']) assert.equal((await other.u(`/plants/${id}/${p}`)).status, 404);
  assert.equal((await other.u(`/plants/${id}/resume`, 'POST')).status, 404);
});

test('forecast estimates time until dry and ignores readings before a watering', () => {
  const at = (min) => new Date(Date.UTC(2026, 0, 1, 0, min)).toISOString().slice(0, 19).replace('T', ' ');
  const pts = [{ moisture: 30, created_at: at(0) }, ...[0, 15, 30, 45, 60].map((m) => ({ moisture: 70 - m / 6, created_at: at(10 + m) }))];
  assert.deepEqual(forecast(pts, 40), { hours_until_dry: 2, loss_per_hour: 10 });
  assert.equal(forecast(pts.slice(0, 3), 40), null);
});

const subscription = (name) => ({ endpoint: `https://fcm.googleapis.com/fcm/send/${name}`, keys: { p256dh: 'a'.repeat(40), auth: 'b'.repeat(22) } });
const settle = () => new Promise((r) => setTimeout(r, 100));

test('push: only real push services are accepted', async () => {
  const { u } = await paired('push1@x.com');
  for (const endpoint of ['http://fcm.googleapis.com/x', 'https://127.0.0.1/x', 'https://evil.example/x', 'https://fcm.googleapis.com.evil.example/x', 'https://fcm.googleapis.com:8080/x']) {
    assert.equal((await u('/push/subscribe', 'POST', { ...subscription('a'), endpoint })).status, 400, endpoint);
  }
  assert.equal((await u('/push/subscribe', 'POST', subscription('a'))).status, 201);
});

test('push: an empty tank is announced once, to the owner only', async () => {
  const a = await paired('push2@x.com'), b = await paired('push3@x.com');
  await a.u('/push/subscribe', 'POST', subscription('owner'));
  await b.u('/push/subscribe', 'POST', subscription('other'));
  await db.prepare('UPDATE plants SET tank_percent = 0 WHERE id = ?').run(a.id);
  sent.length = 0;
  const ok = { moisture: 60, temperature: 24, ph: 6.4 };
  await a.send(ok); await settle(); await a.send(ok); await settle();
  assert.deepEqual(sent.map((m) => [m.sub.endpoint.split('/').pop(), m.tag]), [['owner', `${a.id}-tank_empty`]]);
});

test('push: a Pi that stops reporting is announced', async () => {
  const { u, send, id } = await paired('push4@x.com');
  await u('/push/subscribe', 'POST', subscription('offline'));
  await send({ moisture: 60, temperature: 24, ph: 6.4 }); await settle();
  await db.prepare("UPDATE devices SET last_seen = datetime('now','-20 minutes') WHERE plant_id = ?").run(id);
  sent.length = 0;
  await app.locals.checkOffline(); await app.locals.checkOffline();
  assert.deepEqual(sent.map((m) => m.tag), [`${id}-offline`]);
});

test('scan list covers scans without a plant and stays private', async () => {
  const a = client(), b = client();
  await a('/auth/signup', 'POST', { email: 'scan1@x.com', password: 'password1' });
  await b('/auth/signup', 'POST', { email: 'scan2@x.com', password: 'password1' });
  const made = await a('/scan', 'POST', { image_base64: 'abc', media_type: 'image/jpeg' });
  assert.ok(made.data.id > 0);
  assert.deepEqual((await a('/scans')).data.map((s) => s.id), [made.data.id]);
  assert.equal((await b('/scans')).data.length, 0);
  assert.equal((await client()('/scans')).status, 401);
});

test('chat asks the light model first with minimal thinking', async () => {
  const { chatAdvice } = await import('../src/ai.js');
  const real = globalThis.fetch, calls = [];
  process.env.GEMINI_API_KEY = 'test';
  globalThis.fetch = async (url, o) => { calls.push({ url, body: JSON.parse(o.body) }); return { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: 'Water it.' }] } }] }) }; };
  try {
    assert.equal((await chatAdvice({ question: 'hi' })).answer, 'Water it.');
    assert.match(calls[0].url, /gemini-3\.5-flash-lite/);
    assert.deepEqual(calls[0].body.generationConfig, { maxOutputTokens: 2000, thinkingConfig: { thinkingLevel: 'minimal' } });
  } finally { globalThis.fetch = real; delete process.env.GEMINI_API_KEY; }
});

test('users can delete only their own scans', async () => {
  const a = client(), b = client();
  await a('/auth/signup', 'POST', { email: 'del1@x.com', password: 'password1' });
  await b('/auth/signup', 'POST', { email: 'del2@x.com', password: 'password1' });
  const scan = (u) => u('/scan', 'POST', { image_base64: 'abc', media_type: 'image/jpeg' });
  const one = (await scan(a)).data.id; await scan(a); await scan(b);
  assert.equal((await b(`/scans/${one}`, 'DELETE')).status, 404);
  assert.equal((await a(`/scans/${one}`, 'DELETE')).status, 204);
  assert.equal((await a('/scans')).data.length, 1);
  assert.equal((await a('/scans', 'DELETE')).status, 204);
  assert.equal((await a('/scans')).data.length, 0);
  assert.equal((await b('/scans')).data.length, 1);
});

const gtoken = (sub, email, extra = {}) => ({ credential: JSON.stringify({ sub, email, email_verified: true, ...extra }) });

test('Google: creates an account once and rejects bad tokens', async () => {
  const a = client(), b = client();
  assert.equal((await a('/auth/google', 'POST', { credential: 'forged' })).status, 401);
  assert.equal((await a('/auth/google', 'POST', gtoken('1', 'g@x.com', { email_verified: false }))).status, 401);
  const first = await a('/auth/google', 'POST', gtoken('1', 'G@x.com'));
  assert.equal(first.status, 200); assert.equal(first.data.user.email, 'g@x.com');
  assert.equal((await b('/auth/google', 'POST', gtoken('1', 'g@x.com'))).data.user.id, first.data.user.id);
  assert.equal((await b('/auth/me')).status, 200);
});

test('Google: same email signs straight in, keeps data and shuts out the old password', async () => {
  const before = client(), viaGoogle = client();
  const { data } = await before('/auth/signup', 'POST', { email: 'same@x.com', password: 'password1' });
  const dev = await newPi(); await before('/devices/claim', 'POST', { code: dev.pairing_code });
  const r = await viaGoogle('/auth/google', 'POST', gtoken('2', 'same@x.com'));
  assert.equal(r.status, 200); assert.equal(r.data.user.id, data.user.id); assert.equal(r.data.password_removed, true);
  assert.equal((await viaGoogle('/plants')).data.length, 1);
  assert.equal((await before('/auth/me')).status, 401);
  assert.equal((await client()('/auth/login', 'POST', { email: 'same@x.com', password: 'password1' })).status, 401);
  assert.equal((await client()('/auth/google', 'POST', gtoken('2', 'same@x.com'))).data.password_removed, false);
});

test('Google: connecting from Me keeps the password', async () => {
  const owner = client();
  await owner('/auth/signup', 'POST', { email: 'keep@x.com', password: 'password1' });
  assert.equal((await client()('/auth/google/link', 'POST', gtoken('4', 'keep@x.com'))).status, 401);
  assert.equal((await owner('/auth/google/link', 'POST', gtoken('4', 'keep@x.com'))).status, 200);
  assert.equal((await client()('/auth/google', 'POST', gtoken('4', 'keep@x.com'))).data.password_removed, false);
  assert.equal((await client()('/auth/login', 'POST', { email: 'keep@x.com', password: 'password1' })).status, 200);
});

test('Firebase: settings reach the page and forged tokens are refused', async () => {
  assert.equal((await client()('/health')).data.firebase.projectId, 'demo');
  Object.assign(process.env, { FIREBASE_API_KEY: 'k', FIREBASE_PROJECT_ID: 'demo' });
  const { defaultGoogle } = await import('../src/google.js');
  const real = defaultGoogle();
  delete process.env.FIREBASE_API_KEY; delete process.env.FIREBASE_PROJECT_ID;
  assert.equal(real.config.authDomain, 'demo.firebaseapp.com');
  const part = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  await assert.rejects(real.verify(`${part({ alg: 'none' })}.${part({ aud: 'demo', sub: '1' })}.`));
});

test('Google: the owner of the account email gets in even if another Google account was connected', async () => {
  const other = client(), owner = client();
  const { data } = await other('/auth/signup', 'POST', { email: 'mine@x.com', password: 'password1' });
  assert.equal((await other('/auth/google/link', 'POST', gtoken('5', 'second@x.com'))).status, 200);
  const r = await owner('/auth/google', 'POST', gtoken('6', 'mine@x.com'));
  assert.equal(r.status, 200); assert.equal(r.data.user.id, data.user.id);
  assert.equal((await other('/auth/me')).status, 401);
  const old = await client()('/auth/google', 'POST', gtoken('5', 'second@x.com'));
  assert.notEqual(old.data.user.id, data.user.id);
});

test('weekly report and care reminders belong to the owner', async () => {
  const { u, send, id } = await paired('week@x.com'), other = await paired('week2@x.com');
  await send({ moisture: 60, temperature: 24, ph: 6.4 });
  const r = (await u(`/plants/${id}/report`)).data;
  assert.equal(r.current.in_range, 100); assert.equal(r.previous, null);
  const before = (await u(`/plants/${id}/care`)).data.find((t) => t.task === 'feed');
  await db.prepare("UPDATE plants SET created_at = datetime('now','-40 days') WHERE id = ?").run(id);
  assert.ok((await u(`/plants/${id}/care`)).data.find((t) => t.task === 'feed').due_in_days < 0);
  const done = (await u(`/plants/${id}/care/feed`, 'POST')).data.find((t) => t.task === 'feed');
  assert.equal(done.due_in_days, before.due_in_days);
  assert.equal((await u(`/plants/${id}/care/nope`, 'POST')).status, 404);
  assert.equal((await other.u(`/plants/${id}/report`)).status, 404);
  assert.equal((await other.u(`/plants/${id}/care/feed`, 'POST')).status, 404);
});

test('log out everywhere, then delete the account and only that account', async () => {
  const a = await paired('bye@x.com'), stay = await paired('stay@x.com');
  await a.send({ moisture: 20, temperature: 24, ph: 6.4 }); await stay.send({ moisture: 20, temperature: 24, ph: 6.4 });
  const second = client(); await second('/auth/login', 'POST', { email: 'bye@x.com', password: 'password1' });
  assert.equal((await a.u('/account/logout-all', 'POST')).status, 204);
  assert.equal((await second('/auth/me')).status, 401);
  assert.equal((await second('/auth/login', 'POST', { email: 'bye@x.com', password: 'password1' })).status, 200);
  assert.equal((await second('/account/delete', 'POST', { email: 'wrong@x.com' })).status, 400);
  assert.equal((await second('/account/delete', 'POST', { email: 'bye@x.com' })).status, 204);
  assert.equal((await client()('/auth/login', 'POST', { email: 'bye@x.com', password: 'password1' })).status, 401);
  assert.equal((await db.prepare('SELECT COUNT(*) AS c FROM readings WHERE plant_id = ?').get(a.id)).c, 0);
  assert.equal((await a.send({ moisture: 20, temperature: 24, ph: 6.4 })).status, 401);
  assert.equal((await stay.u('/plants')).data.length, 1);
});

test('old readings are thinned to one per hour and recent ones are untouched', async () => {
  const { thinReadings } = await import('../src/features.js');
  const { id } = await paired('thin@x.com');
  const add = (when) => db.prepare(`INSERT INTO readings (plant_id, moisture, temperature, ph, created_at) VALUES (?, 50, 20, 6, ${when})`).run(id);
  for (const m of [1, 2, 3]) await add(`strftime('%Y-%m-%d 10:0${m}:00', 'now', '-30 days')`);
  await add("datetime('now')"); await add("datetime('now')");
  assert.equal(await thinReadings(db, 0), 0);
  await thinReadings(db, 14);
  assert.equal((await db.prepare('SELECT COUNT(*) AS c FROM readings WHERE plant_id = ?').get(id)).c, 3);
});

test('photos and plant pictures are private, validated and deleted with the plant', async () => {
  const a = await paired('pics@x.com'), b = await paired('pics2@x.com');
  const img = 'data:image/jpeg;base64,/9j/4AAQSkZJRg==';
  assert.equal((await a.u(`/plants/${a.id}/photos`, 'POST', { image: img, thumb: img })).status, 201);
  assert.equal((await a.u(`/plants/${a.id}/photos`, 'POST', { image: '"><img src=x>', thumb: img })).status, 400);
  assert.equal((await a.u(`/plants/${a.id}/avatar`, 'PUT', { image: img })).status, 204);
  const [photo] = (await a.u(`/plants/${a.id}/photos`)).data;
  assert.equal((await a.u(`/plants/${a.id}/photos/${photo.id}`)).data.image, img);
  assert.equal((await b.u(`/plants/${a.id}/photos`)).status, 404);
  assert.equal((await b.u(`/plants/${b.id}/photos/${photo.id}`)).status, 404);
  assert.equal((await b.u(`/plants/${b.id}/photos/${photo.id}`, 'DELETE')).status, 404);
  assert.deepEqual((await b.u('/avatars')).data, {});
  assert.equal((await a.u('/avatars')).data[a.id], img);
  assert.equal((await a.u(`/plants/${a.id}`, 'DELETE')).status, 204);
  for (const t of ['plant_photos', 'plant_avatars']) assert.equal((await db.prepare(`SELECT COUNT(*) AS c FROM ${t} WHERE plant_id = ?`).get(a.id)).c, 0);
});

test('a Google user can set a password, and a session alone cannot change one', async () => {
  const u = client();
  await u('/auth/google', 'POST', gtoken('pw-sub', 'setpw@x.com'));
  assert.equal((await u('/auth/password', 'POST', { password: 'newpassword1' })).status, 403);
  assert.equal((await u('/auth/password', 'POST', { password: 'newpassword1', ...gtoken('someone-else', 'setpw@x.com') })).status, 403);
  assert.equal((await u('/auth/password', 'POST', { password: 'short', ...gtoken('pw-sub', 'setpw@x.com') })).status, 400);
  assert.equal((await u('/auth/password', 'POST', { password: 'newpassword1', ...gtoken('pw-sub', 'setpw@x.com') })).status, 204);
  assert.equal((await u('/auth/me')).status, 200);
  assert.equal((await client()('/auth/login', 'POST', { email: 'setpw@x.com', password: 'newpassword1' })).status, 200);
  assert.equal((await u('/auth/password', 'POST', { password: 'newpassword2', current: 'wrongpass1' })).status, 403);
  assert.equal((await u('/auth/password', 'POST', { password: 'newpassword2', current: 'newpassword1' })).status, 204);
});

test('Google keeps the password in the browser that used it, and removes it anywhere else', async () => {
  const mine = client(), elsewhere = client();
  const creds = { email: 'both@x.com', password: 'password1' };
  await mine('/auth/signup', 'POST', creds); await mine('/auth/logout', 'POST');
  const first = await mine('/auth/google', 'POST', gtoken('both-sub', 'both@x.com'));
  assert.equal(first.data.password_removed, false);
  assert.equal((await client()('/auth/login', 'POST', creds)).status, 200);

  // Someone else registered the address first: the owner's browser has no mark, so their password dies.
  await elsewhere('/auth/signup', 'POST', { email: 'victim@x.com', password: 'password1' });
  const owner = await mine('/auth/google', 'POST', gtoken('victim-sub', 'victim@x.com'));
  assert.equal(owner.data.password_removed, true);
  assert.equal((await elsewhere('/auth/me')).status, 401);
  assert.equal((await client()('/auth/login', 'POST', { email: 'victim@x.com', password: 'password1' })).status, 401);
});
