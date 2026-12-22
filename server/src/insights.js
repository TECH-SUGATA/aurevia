// Forecasts, alerts and the daily care plan. Pure functions: no database access.
const toMs = (t) => new Date(t.replace(' ', 'T') + 'Z').getTime();
const MIN_SPAN_H = 0.5;

/**
 * Hours until moisture falls to the watering threshold, from a straight-line fit of the
 * readings since the last rise (watering). Returns null when there is not enough evidence.
 * `points` are { moisture, created_at }, oldest first.
 */
export function forecast(points, threshold) {
  let start = 0;
  for (let i = 1; i < points.length; i++) if (points[i].moisture - points[i - 1].moisture >= 5) start = i;
  const seg = points.slice(start);
  if (seg.length < 5) return null;
  const t0 = toMs(seg[0].created_at);
  const xs = seg.map((p) => (toMs(p.created_at) - t0) / 3600e3), ys = seg.map((p) => p.moisture);
  if (xs.at(-1) < MIN_SPAN_H) return null;
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const mx = mean(xs), my = mean(ys);
  const den = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  const slope = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / den;
  if (!(slope < -0.05)) return null; // steady or rising
  const hours = Math.max(0, (ys.at(-1) - threshold) / -slope);
  if (hours > 24 * 14) return null;
  return { hours_until_dry: Math.round(hours * 10) / 10, loss_per_hour: Math.round(-slope * 100) / 100 };
}

export function alertsFor({ plant, reading, health, online, seen }) {
  const out = [];
  const add = (level, id, text) => out.push({ level, id, text });
  if (plant.safety_pause) add('bad', 'safety', 'Auto-watering is paused: the soil did not get wetter after 3 waterings. Check the tank, tube, pump and moisture sensor.');
  if (plant.tank_percent < 5) add('bad', 'tank_empty', 'The water tank is empty.');
  else if (plant.tank_percent <= 20) add('warn', 'tank_low', 'The water tank is running low.');
  if (seen && !online) add('warn', 'offline', 'Your Pi is offline. Readings and watering are on hold.');
  if (reading && health && online) {
    const s = health.status;
    if (s.moisture === 'low') add('warn', 'dry', 'The soil is dry.');
    if (s.moisture === 'high') add('warn', 'wet', 'The soil is too wet. Let it drain before watering again.');
    if (s.temperature !== 'optimal') add('warn', 'temperature', `It is too ${s.temperature === 'low' ? 'cold' : 'warm'} for this plant.`);
    if (s.ph !== 'optimal') add('warn', 'ph', `Soil pH is ${s.ph}.`);
  }
  return out;
}

export function carePlan({ plant, reading, alerts, prediction, lastScan }) {
  if (!reading) return [{ when: 'Now', text: 'Connect your Pi to get a care plan.' }];
  const plan = alerts.map((a) => ({ when: 'Now', text: a.text }));
  if (!plan.length) plan.push({ when: 'Now', text: 'All good. No action needed.' });
  if (prediction && !alerts.some((a) => a.id === 'dry')) {
    const h = prediction.hours_until_dry;
    const when = h < 24 ? 'Today' : `${Math.round(h / 24)} d`;
    plan.push({ when, text: plant.auto_water && !plant.safety_pause ? `Auto-watering expected in about ${h} h.` : `Water in about ${h} h.` });
  }
  if (!lastScan || Date.now() - toMs(lastScan.created_at) > 7 * 86400e3) plan.push({ when: 'Week', text: 'Scan a leaf to catch disease early.' });
  return plan;
}
