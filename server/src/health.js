// Healthy ranges per plant type. min/max set how quickly the score drops outside lo..hi.
const profile = (label, water_below, moisture, temperature, ph) => ({
  label, water_below,
  ranges: {
    moisture: { lo: moisture[0], hi: moisture[1], min: 20, max: 90 },
    temperature: { lo: temperature[0], hi: temperature[1], min: 10, max: 35 },
    ph: { lo: ph[0], hi: ph[1], min: 4.5, max: 8 },
  },
});

// Starting points for common houseplant groups, not species-exact horticultural data.
export const PROFILES = {
  general: profile('General houseplant', 40, [45, 70], [18, 28], [5.8, 7.0]),
  tropical: profile('Tropical foliage (Monstera, Pothos)', 40, [45, 70], [18, 30], [5.5, 7.0]),
  succulent: profile('Succulent or cactus', 15, [15, 40], [15, 32], [6.0, 7.5]),
  herb: profile('Kitchen herb (Basil, Mint)', 40, [45, 70], [16, 30], [6.0, 7.0]),
  fern: profile('Fern or moisture lover', 50, [55, 80], [16, 27], [5.0, 6.5]),
};
export const profileOf = (key) => (Object.hasOwn(PROFILES, key) ? PROFILES[key] : PROFILES.general);
export const RANGES = PROFILES.general.ranges;

export function statusOf(key, v, ranges = RANGES) {
  const r = ranges[key];
  return v < r.lo ? 'low' : v > r.hi ? 'high' : 'optimal';
}

/** 0-100 score: each reading loses points the further it is outside its healthy range. */
export function healthScore(reading, ranges = RANGES) {
  let score = 100;
  for (const [k, r] of Object.entries(ranges)) {
    const v = reading[k];
    const out = v < r.lo ? r.lo - v : v > r.hi ? v - r.hi : 0;
    score -= (out / (r.max - r.min)) * 120;
  }
  return Math.max(20, Math.round(score));
}

export function healthLabel(score) {
  return score >= 75 ? 'thriving' : score >= 55 ? 'needs_care' : 'stressed';
}

export function summary(reading, ranges = RANGES) {
  const score = healthScore(reading, ranges);
  return {
    score,
    label: healthLabel(score),
    status: Object.fromEntries(Object.keys(ranges).map((k) => [k, statusOf(k, reading[k], ranges)])),
  };
}
