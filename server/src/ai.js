import { profileOf } from './health.js';

const KEY = () => process.env.ANTHROPIC_API_KEY;
const MODEL = () => process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const GKEY = () => process.env.GEMINI_API_KEY;
const GMODEL = () => process.env.GEMINI_MODEL || 'gemini-3.8-flash';

// Google Gemini (free tier available in Google AI Studio). Used when only GEMINI_API_KEY is set.
// Chat favours speed: a light model first. Scans keep GEMINI_MODEL for accuracy.
const CHAT_MODEL = () => process.env.GEMINI_CHAT_MODEL || 'gemini-3.5-flash-lite';
// Less "thinking" means faster replies. Supported levels differ by model.
function thinking(model, fast) {
  if (model.includes('2.5-flash')) return { thinkingBudget: 0 };
  if (!model.startsWith('gemini-3')) return undefined;
  const minimal = model.includes('flash-lite') || /gemini-3\.[56]-flash/.test(model);
  return { thinkingLevel: fast && minimal ? 'minimal' : 'low' };
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function geminiOnce(model, { system, messages, max_tokens = 600, fast = false }) {
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: (Array.isArray(m.content) ? m.content : [{ type: 'text', text: String(m.content) }]).map((b) =>
      b.type === 'image'
        ? { inlineData: { mimeType: b.source.media_type, data: b.source.data } }
        : { text: b.text }),
  }));
  const generationConfig = { maxOutputTokens: max_tokens * 4 };
  const thinkingConfig = thinking(model, fast);
  if (thinkingConfig) generationConfig.thinkingConfig = thinkingConfig;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': GKEY() },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig }),
    signal: AbortSignal.timeout(fast ? 12000 : 15000),
  });
  if (!res.ok) {
    const err = new Error(`AI provider error ${res.status} (${model}): ${(await res.text()).slice(0, 300)}`);
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('\n');
  if (!text.trim()) throw new Error(`AI returned an empty answer (${model})`); // try the next model
  return text;
}

// Tries GEMINI_MODEL first, retries briefly when Google is busy (503/429), then falls back to other models.
async function callGemini(args) {
  const extra = (process.env.GEMINI_FALLBACKS || 'gemini-3.7-flash,gemini-3.6-flash,gemini-3.5-flash-lite').split(',');
  const models = [...new Set([...(args.fast ? [CHAT_MODEL()] : []), GMODEL(), ...extra].map((m) => m.trim()).filter(Boolean))];
  let lastErr;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try { return await geminiOnce(model, args); }
      catch (e) {
        lastErr = e;
        if ([400, 401, 403].includes(e.status)) throw e; // bad key or request: other models will not help
        const busy = !e.status || [429, 500, 503, 504].includes(e.status);
        console.warn(`Gemini ${model} attempt ${attempt + 1} failed: ${e.status || e.message}`);
        if (!busy) break; // e.g. 404 model not found: go to the next model
        if (e.name === 'TimeoutError') break; // already waited long enough for this one
        await sleep(700 * (attempt + 1));
      }
    }
  }
  throw lastErr;
}

async function callAI(args) {
  return KEY() ? callClaude(args) : callGemini(args);
}

async function callClaude({ system, messages, max_tokens = 600 }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': KEY(), 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: MODEL(), max_tokens, system, messages }),
  });
  if (!res.ok) throw new Error(`AI provider error ${res.status}`);
  const data = await res.json();
  return data.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
}

// Extra instruction for people using the app in another language. Only known codes are used.
const LANGS = { hi: 'Hindi', bn: 'Bengali', mr: 'Marathi', te: 'Telugu', ta: 'Tamil', gu: 'Gujarati', kn: 'Kannada', ml: 'Malayalam', pa: 'Punjabi', or: 'Odia' };
const speak = (lang, extra = '') => (Object.hasOwn(LANGS, lang) ? ` Write your answer in simple ${LANGS[lang]}.${extra}` : '');

export const aiEnabled = () => Boolean(KEY() || GKEY());

export async function diagnoseLeaf({ image_base64, media_type, plant, lang }) {
  if (!aiEnabled()) {
    return { diagnosis: 'Demo result (AI key not set)', confidence: 0, severity: 'none',
      advice: 'Set GEMINI_API_KEY (free) or ANTHROPIC_API_KEY on the server to get real leaf diagnoses.', demo: true };
  }
  const text = await callAI({
    system: 'You are a plant pathologist. Look at the leaf photo and reply with ONLY a JSON object: {"diagnosis": string, "confidence": number 0-100, "severity": "none"|"mild"|"moderate"|"severe", "advice": string (2-3 short sentences of practical care steps)}. If the image is not a plant leaf, say so in diagnosis with confidence 0.' + speak(lang, ' Keep the JSON keys and the severity value in English.'),
    messages: [{ role: 'user', content: [
      { type: 'image', source: { type: 'base64', media_type, data: image_base64 } },
      { type: 'text', text: plant ? `Plant: ${plant.name} (${profileOf(plant.species).label}).` : 'Diagnose this leaf.' },
    ] }],
  });
  try { return JSON.parse(text.replace(/```json|```/g, '').trim()); }
  catch { return { diagnosis: 'Could not read the result', confidence: 0, severity: 'none', advice: text.slice(0, 300) }; }
}

export async function chatAdvice({ question, plant, reading, history = [], lang }) {
  if (!aiEnabled()) {
    return { answer: `Monty's latest readings: moisture ${reading?.moisture ?? '?'}%, ${reading?.temperature ?? '?'}°C, pH ${reading?.ph ?? '?'}. Set GEMINI_API_KEY (free) or ANTHROPIC_API_KEY to enable full answers.`, demo: true };
  }
  let ctx = 'No sensor data available.';
  if (plant && reading) {
    const { label, ranges: g } = profileOf(plant.species);
    ctx = `Plant: ${plant.name} (${label}). Latest readings: moisture ${reading.moisture}%, temperature ${reading.temperature}°C, pH ${reading.ph}. Healthy ranges: moisture ${g.moisture.lo}-${g.moisture.hi}%, temperature ${g.temperature.lo}-${g.temperature.hi}°C, pH ${g.ph.lo}-${g.ph.hi}.`;
  }
  const answer = await callAI({
    system: `You are Aurevia, a friendly plant-care assistant. Be concise (under 100 words) and practical. ${ctx}${speak(lang)}`,
    messages: [...history.slice(-6), { role: 'user', content: question }],
    fast: true,
    max_tokens: 500,
  });
  return { answer: String(answer).replace(/\*\*/g, '') };
}
