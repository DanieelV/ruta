/* Ruta v3: lógica principal de la app.
   Funciona sin cuentas ni servidores: los datos viven en este dispositivo (localStorage).
   Las lecciones avanzan en orden: nunca se salta una, aunque pasen días sin estudiar.
   Las actividades (juegos, videos, práctica oral) están en js/games.js. */

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd();
const dn = s => { const p = s.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 864e5); };
const fromDn = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); };
const dow = s => new Date(dn(s) * 864e5).getUTCDay();
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIA = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const fmt = s => { const p = s.split('-'); return (+p[2]) + ' ' + MES[p[1] - 1]; };
const fmtY = s => { const p = s.split('-'); return MES[p[1] - 1] + ' ' + p[0]; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seedN = Date.now() % 2147483647 || 1;
const rnd = () => (seedN = seedN * 16807 % 2147483647) / 2147483647;
const shuffle = (a, seed) => { let n = seed || Math.floor(rnd() * 2147483646) + 1; const r = () => (n = n * 16807 % 2147483647) / 2147483647; return a.map(x => [r(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]); };
const CHECK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const START_DEFAULT = '2026-12-03';

/* ---------- datos ---------- */
const DEF = {
  main: () => ({ v: 3, start: null, newPerDay: 5, days: {}, topics: {}, efset: [], reviews: [], ex: {}, task: {}, les: {}, seen: {}, skipT: {}, xp: 0, badges: {}, acts: {}, best: {}, voice: '', rate: 0.9, lastBackup: null }),
  srs: () => ({ c: {} }), custom: () => ({ cards: [] }), code: () => ({})
};
const D = { main: DEF.main(), srs: DEF.srs(), custom: DEF.custom(), code: DEF.code() };
let view = 'hoy', storeWarned = false, askedPersist = false;
function loadLocal() { try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('ruta:')) { const v = JSON.parse(localStorage.getItem(k)); if (v && typeof v === 'object') D[k.slice(5)] = v; } } } catch (e) {} }
function norm() {
  for (const k of Object.keys(DEF)) D[k] = Object.assign(DEF[k](), D[k] && typeof D[k] === 'object' ? D[k] : {});
  const m = D.main;
  for (const k of ['days', 'topics', 'ex', 'task', 'les', 'seen', 'skipT', 'badges', 'acts', 'best']) if (!m[k] || typeof m[k] !== 'object' || Array.isArray(m[k])) m[k] = {};
  for (const k of ['efset', 'reviews']) if (!Array.isArray(m[k])) m[k] = [];
  if (!D.srs.c || typeof D.srs.c !== 'object') D.srs.c = {};
  if (!Array.isArray(D.custom.cards)) D.custom.cards = [];
  /* v2 → v3: las lecciones con ejercicios hechos cuentan como completadas */
  if ((+m.v || 2) < 3) {
    Object.keys(m.ex).forEach(k => { if (/^\d+(en|sw)$/.test(k) && !m.les[k]) { m.les[k] = m.ex[k].d || today(); const u = parseInt(k, 10); if (k.endsWith('sw') && RUTA.W[u] && RUTA.W[u].sw.task && !m.task[u]) m.skipT[u] = 1; } });
    m.v = 3;
  }
}
function save(n) {
  try { localStorage.setItem('ruta:' + n, JSON.stringify(D[n])); }
  catch (e) { if (!storeWarned) { storeWarned = true; toast('No se pudo guardar en este navegador. Descarga un respaldo desde Progreso.'); } }
  if (!askedPersist && navigator.storage && navigator.storage.persist) { askedPersist = true; navigator.storage.persist().catch(() => {}); }
}
const saveT = {};
const saveSoon = n => { clearTimeout(saveT[n]); saveT[n] = setTimeout(() => save(n), 500); };
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3000); }

/* ---------- avance por lecciones (en orden, sin saltos) ---------- */
const ORDER = []; for (let u = 1; u <= NW; u++) ORDER.push(u + 'en', u + 'sw');
const NL = ORDER.length;
const parseKey = k => ({ k, u: parseInt(k, 10), tr: k.replace(/^\d+/, '') });
const nLes = () => ORDER.filter(k => D.main.les[k]).length;
function curLesson() { const i = ORDER.findIndex(k => !D.main.les[k]); return i < 0 ? null : Object.assign(parseKey(ORDER[i]), { i }); }
const curUnit = () => { const c = curLesson(); return c ? c.u : NW; };
const wk = u => WK[Math.min(Math.max(u, 1), NW) - 1];
const phaseOf = u => PH.find(p => u <= p.last) || PH[PH.length - 1];
function lessonStatus(u, tr) {
  const L = RUTA.W[u][tr], k = u + tr, hasTask = tr === 'sw' && !!L.task;
  return { k, seen: !!D.main.seen[k], ex: !!D.main.ex[k], hasTask, task: !hasTask || !!D.main.task[u] || !!D.main.skipT[u], taskPassed: !!D.main.task[u], done: !!D.main.les[k] };
}
function tryComplete(u, tr) {
  const s = lessonStatus(u, tr); if (s.done || !s.ex || !s.task) return false;
  D.main.les[s.k] = today();
  const r = day(today(), 1), mins = T.on && T.key === 'b' ? Math.max(1, Math.round(elapsed() / 60000)) : 15;
  r.b = (r.b || 0) + mins; r.bt = tr; r.ln = (r.ln || 0) + 1; if (T.on && T.key === 'b') stopTimer(true);
  addXP(50); save('main'); checkBadges();
  toast('¡Lección completada! +50 XP');
  return true;
}
/* puntos y niveles */
const level = x => Math.floor(Math.sqrt((x || 0) / 40)) + 1;
const lvlFloor = l => 40 * (l - 1) * (l - 1);
function addXP(n) { const b = level(D.main.xp); D.main.xp = (D.main.xp || 0) + n; const a = level(D.main.xp); if (a > b) setTimeout(() => toast('¡Subiste a nivel ' + a + '!'), 1400); }
/* logros */
const totalActs = () => Object.values(D.main.acts).reduce((s, n) => s + (+n || 0), 0);
const journalCount = () => Object.keys(D).filter(k => /^j\d{4}-\d{2}$/.test(k)).reduce((s, k) => s + ((D[k].e || []).length), 0);
const phaseDone = i => { const p = PH[i]; for (let u = p.first; u <= p.last; u++) if (!D.main.les[u + 'en'] || !D.main.les[u + 'sw']) return false; return true; };
const BADGES = [
  ['les1', 'Primer paso', 'Completa tu primera lección', () => nLes() >= 1],
  ['les10', 'Diez lecciones', 'Completa 10 lecciones', () => nLes() >= 10],
  ['les30', 'Treinta lecciones', 'Completa 30 lecciones', () => nLes() >= 30],
  ['les54', 'Mitad del camino', 'Completa 54 lecciones', () => nLes() >= 54],
  ['les108', 'Ruta completa', 'Completa las 108 lecciones', () => nLes() >= NL],
  ['ph0', 'Arranque', 'Termina la Fase 0', () => phaseDone(0)], ['ph1', 'Fundamentos', 'Termina la Fase 1', () => phaseDone(1)],
  ['ph2', 'Desarrollador', 'Termina la Fase 2', () => phaseDone(2)], ['ph3', 'Datos', 'Termina la Fase 3', () => phaseDone(3)],
  ['ph4', 'APIs', 'Termina la Fase 4', () => phaseDone(4)], ['ph5', 'Empleable', 'Termina la Fase 5', () => phaseDone(5)],
  ['str3', 'Racha de 3', '3 días seguidos', () => stats().streak >= 3], ['str7', 'Una semana', '7 días seguidos', () => stats().streak >= 7], ['str30', 'Un mes', '30 días seguidos', () => stats().streak >= 30],
  ['reto1', 'Primer reto', 'Supera un reto de código', () => Object.keys(D.main.task).length >= 1], ['reto10', 'Programador', 'Supera 10 retos de código', () => Object.keys(D.main.task).length >= 10],
  ['card100', 'Cien tarjetas', 'Repasa 100 tarjetas distintas', () => Object.keys(D.srs.c).length >= 100], ['card500', 'Quinientas', 'Repasa 500 tarjetas distintas', () => Object.keys(D.srs.c).length >= 500],
  ['act10', 'Jugador', 'Completa 10 actividades', () => totalActs() >= 10], ['act50', 'Incansable', 'Completa 50 actividades', () => totalActs() >= 50],
  ['cw5', 'Crucigramista', 'Resuelve 5 crucigramas', () => (D.main.acts.crucigrama || 0) >= 5], ['diary10', 'Escritor', 'Escribe 10 entradas en el diario', () => journalCount() >= 10],
  ['efset1', 'Línea base', 'Registra tu primer resultado de EF SET', () => D.main.efset.length >= 1], ['lvl5', 'Nivel 5', 'Llega al nivel 5', () => level(D.main.xp) >= 5], ['lvl10', 'Nivel 10', 'Llega al nivel 10', () => level(D.main.xp) >= 10]
];
function checkBadges() {
  const got = [];
  for (const [id, name, , fn] of BADGES) { if (D.main.badges[id]) continue; let okk = false; try { okk = fn(); } catch (e) {} if (okk) { D.main.badges[id] = today(); got.push(name); } }
  if (got.length) { save('main'); setTimeout(() => toast('Logro desbloqueado: ' + got.join(', ')), 2200); }
}

/* ---------- días y estadísticas ---------- */
const start = () => D.main.start || START_DEFAULT;
const mon = s => dn(s) - ((dow(s) + 6) % 7);
const day = (t, mk) => { const d = D.main.days; if (!d[t] && mk) d[t] = {}; return d[t] || {}; };
const PLAN = { a: 10, b: 15, c: 15 };
const trackOf = x => x === 'en' || x === 'sw' ? x : TRACK[x] || 'mix';
function split(r) {
  let en = 0, sw = 0; if (r.a) en += r.a;
  for (const [m, t] of [[r.b, r.bt], [r.c, r.ct]]) { if (!m) continue; const tr = trackOf(t); if (tr === 'en') en += m; else if (tr === 'sw') sw += m; else { en += m / 2; sw += m / 2; } }
  return { en, sw };
}
const ok = r => !!(r && (r.a || r.b || r.c));
function stats() {
  const t = today(), td = dn(t), sd = dn(start()), days = D.main.days;
  let hit = 0, tot = 0;
  for (let i = Math.max(sd, td - 29); i <= td; i++) { const g = ok(days[fromDn(i)]); if (i < td || g) { tot++; if (g) hit++; } }
  let st = 0, i = ok(days[t]) ? td : td - 1;
  while (i >= sd && ok(days[fromDn(i)])) { st++; i--; }
  let wen = 0, wsw = 0;
  for (let j = mon(t); j <= td; j++) { const s = split(days[fromDn(j)] || {}); wen += s.en; wsw += s.sw; }
  let all = 0; Object.values(days).forEach(r => { const s = split(r || {}); all += s.en + s.sw; });
  return { cons: tot ? Math.round(hit / tot * 100) : 0, hit, tot, streak: st, wen: Math.round(wen), wsw: Math.round(wsw), all: Math.round(all) };
}
/* fecha estimada para terminar, según el ritmo de las últimas 4 semanas */
function eta() {
  const td = dn(today()), from = Math.max(dn(start()), td - 27), span = td - from + 1;
  const recent = ORDER.filter(k => D.main.les[k] && dn(D.main.les[k]) >= from).length, left = NL - nLes();
  if (!left) return null;
  const rate = recent ? recent / span : 0;
  return { rate, perWeek: Math.round(rate * 7 * 10) / 10, date: rate ? fromDn(td + Math.ceil(left / rate)) : null, left };
}

/* ---------- repetición espaciada (SM-2 simplificado) ---------- */
const allCards = () => BASE.concat(D.custom.cards);
function nextState(s, g) {
  s = Object.assign({ e: 2.5, i: 0, r: 0, l: 0 }, s || {});
  if (g === 0) { s.l++; s.r = 0; s.i = 0; s.e = Math.max(1.3, s.e - .2); s.d = today(); return s; }
  if (g === 1) s.e = Math.max(1.3, s.e - .15); if (g === 3) s.e += .15;
  let i;
  if (s.r === 0) i = g === 3 ? 4 : 1;
  else { const b = Math.max(1, s.i); i = g === 1 ? Math.max(b + 1, Math.round(b * 1.2)) : g === 2 ? Math.max(b + 1, Math.round(b * s.e)) : Math.max(b + 2, Math.round(b * s.e * 1.4)); }
  s.i = i; s.r++; s.d = fromDn(dn(today()) + i); return s;
}
const ivl = i => i <= 0 ? 'hoy' : i < 30 ? i + ' d' : i < 365 ? Math.round(i / 30) + ' m' : (i / 365).toFixed(1) + ' a';
function pick(f) {
  const t = today(), c = D.srs.c, w = curUnit(), r = day(t);
  const pool = allCards().filter(k => f === 'all' || (f === 'mine' ? k.mine : k.deck === f));
  const due = pool.filter(k => c[k.id] && c[k.id].d <= t).sort((a, b) => c[a.id].d < c[b.id].d ? -1 : c[a.id].d > c[b.id].d ? 1 : 0);
  const left = Math.max(0, (+D.main.newPerDay || 0) + (r.x || 0) - (r.n || 0));
  const g = {}; pool.forEach(k => { if (!c[k.id] && (k.w || 1) <= w) (g[k.deck] || (g[k.deck] = [])).push(k); });
  Object.values(g).forEach(a => a.sort((x, y) => (y.mine ? 1 : 0) - (x.mine ? 1 : 0)));
  const ord = ['en', 'py', 'en', 'tech', 'en'], fresh = []; let i = 0;
  while (fresh.length < left && Object.values(g).some(a => a.length) && i < 2000) { const a = g[ord[i++ % 5]]; if (a && a.length) fresh.push(a.shift()); }
  return { due, fresh };
}
let Q = [], cur = null, shown = false, filt = 'all';
function buildQ() { const p = pick(filt); Q = [...p.due, ...p.fresh]; cur = Q.shift() || null; shown = false; }
function grade(g) {
  if (!cur) return; const t = today(), r = day(t, 1), was = D.srs.c[cur.id];
  if (!was) r.n = (r.n || 0) + 1; r.rv = (r.rv || 0) + 1;
  D.srs.c[cur.id] = nextState(was, g); addXP(1);
  if (g === 0) Q.push(cur);
  cur = Q.shift() || null; shown = false;
  if (!cur) { r.s = r.s || {}; r.s.a0 = 1; checkBadges(); }
  save('srs'); save('main'); renderStage();
}
function addCard(deck, f, b, x) {
  const k = String(f).trim().toLowerCase(); if (!k) return false;
  if (allCards().some(c => c.f.trim().toLowerCase() === k)) return false;
  D.custom.cards.push({ id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), deck, f: String(f).trim().slice(0, 160), b: String(b).trim().slice(0, 200), x: String(x || '').slice(0, 300), mine: 1 });
  save('custom'); return true;
}

/* ---------- voz: leer en voz alta y reconocer voz (del navegador) ---------- */
/* Si el dispositivo no tiene una voz en inglés, el navegador lee el inglés con su voz en español.
   Por eso se espera a que carguen las voces, se usa siempre una voz en inglés y, si no hay, se avisa. */
let voices = [], allVoices = [], voiceWait = null, warnedVoice = false, voicesSettled = false;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const hasTTS = 'speechSynthesis' in window;
const isEnglish = v => /^en([-_]|$)|^eng/i.test(String(v.lang || '').trim());
function loadVoices() { try { allVoices = speechSynthesis.getVoices() || []; voices = allVoices.filter(isEnglish); } catch (e) { allVoices = []; voices = []; } }
const VOICE_VIEWS = ['progreso', 'practicar', 'aprender', 'tarjetas'];
if (hasTTS) {
  loadVoices();
  try { speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (voices.length) voicesSettled = true; if (VOICE_VIEWS.includes(view) && !SH && !busyView()) render(); }); } catch (e) {}
  setTimeout(() => { voicesSettled = true; if (noEnglishVoice() && VOICE_VIEWS.includes(view) && !busyView()) render(); }, 3000);
}
function ensureVoices() {
  if (!hasTTS) return Promise.resolve();
  loadVoices(); if (voices.length || voicesSettled) return Promise.resolve();
  if (!voiceWait) voiceWait = new Promise(res => { const t0 = Date.now(); const check = () => { loadVoices(); if (voices.length || Date.now() - t0 > 3000) { voicesSettled = true; res(); } else setTimeout(check, 150); }; check(); });
  return voiceWait;
}
const noEnglishVoice = () => hasTTS && voicesSettled && allVoices.length > 0 && voices.length === 0;
function pickVoice() {
  if (!voices.length) return null;
  const v = voices.find(v => v.voiceURI === D.main.voice); if (v) return v;
  for (const p of [/Google US English/i, /(Aria|Jenny|Guy|Ava|Andrew).*Natural.*United States/i, /Samantha/i, /Aria|Jenny|Guy|Zira|Mark|David/i, /en[-_]US/i, /en[-_]GB/i]) { const f = voices.find(v => p.test(v.name) || p.test(v.lang)); if (f) return f; }
  return voices[0];
}
function say(text, rate) {
  if (!hasTTS || !text) return Promise.resolve();
  return ensureVoices().then(() => new Promise(res => {
    try {
      if (noEnglishVoice() && !warnedVoice) { warnedVoice = true; toast('Tu dispositivo no tiene voz en inglés: sonará con pronunciación en español. Ve a Progreso → Ajustes para instalarla.'); }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text)), v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = rate || +D.main.rate || 0.9;
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      u.onend = fin; u.onerror = fin; speechSynthesis.speak(u);
      setTimeout(fin, Math.max(5000, String(text).length * 200 / u.rate));
    } catch (e) { res(); }
  }));
}
const ua = navigator.userAgent || '';
const voiceHelp = () => /iPhone|iPad|iPod/i.test(ua) ? 'En el iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Inglés, y descarga una voz (por ejemplo, Samantha). Luego cierra y vuelve a abrir Ruta.'
  : /Android/i.test(ua) ? 'En Android: abre los Ajustes del teléfono y busca "Texto a voz" (en Samsung está en Administración general → Idioma → Texto a voz). Elige como motor "Servicios de voz de Google", toca el engrane → Instalar datos de voz → English (United States) y descarga una voz. Luego cierra y vuelve a abrir Ruta.'
  : 'En Windows: Configuración → Hora e idioma → Voz → Agregar voces → English (United States). En Chrome también puedes usar la voz "Google US English". Luego recarga Ruta.';
const voiceNote = () => noEnglishVoice() ? `<p class="banner">Tu dispositivo no tiene una voz en inglés instalada, por eso las frases suenan con pronunciación en español. <a href="#progreso-voz">Cómo instalarla</a></p>` : '';
function stopSay() { try { speechSynthesis.cancel(); } catch (e) {} }
let REC = null;
function listen(opts) {
  if (!SR) return false;
  const r = new SR(); r.lang = 'en-US'; r.interimResults = true; r.continuous = !!opts.continuous; r.maxAlternatives = 1;
  let fin = '', ended = false;
  const end = err => { if (ended) return; ended = true; REC = null; opts.onEnd(fin.trim(), err); };
  r.onresult = e => { let inter = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + ' '; else inter += t; } opts.onText((fin + inter).trim()); };
  r.onerror = e => end(e.error || 'error');
  r.onend = () => end(null);
  try { r.start(); REC = r; } catch (e) { end('start'); return false; }
  return true;
}
const stopListen = () => { try { REC && REC.stop(); } catch (e) {} };
const micErr = e => e === 'not-allowed' || e === 'service-not-allowed' ? 'Permite el micrófono para esta página.' : e === 'no-speech' ? 'No se escuchó nada. Intenta otra vez, más cerca del micrófono.' : e === 'network' ? 'El reconocimiento de voz necesita internet.' : 'No se pudo usar el micrófono.';
let MR = null;
async function recToggle(onDone) {
  if (MR) { MR.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [], m = new MediaRecorder(stream); MR = m;
    m.ondataavailable = e => chunks.push(e.data);
    m.onstop = () => { stream.getTracks().forEach(t => t.stop()); MR = null; onDone(URL.createObjectURL(new Blob(chunks, { type: m.mimeType }))); };
    m.start(); render();
  } catch (e) { MR = null; toast('No se pudo usar el micrófono.'); }
}
const canRecord = !!(navigator.mediaDevices && window.MediaRecorder);
const expand = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would');
const words = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s-]/g, ' ').replace(/(^|\s)['-]+|['-]+(\s|$)/g, ' ').split(/\s+/).filter(Boolean);
function lcs(a, b) {
  const n = a.length, m = b.length, T2 = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T2[i][j] = a[i] === b[j] ? T2[i + 1][j + 1] + 1 : Math.max(T2[i + 1][j], T2[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (T2[i + 1][j] >= T2[i][j + 1]) i++; else j++; }
  return hit;
}
function diffTyped(target, typed) {
  const tw = String(target).split(/\s+/).filter(Boolean), tn = tw.map(w => words(w).join(' ')), hit = lcs(tn, words(typed));
  const good = tn.filter((w, i) => !w || hit[i]).length;
  return { html: tw.map((w, i) => `<span class="${!tn[i] || hit[i] ? 'w-ok' : 'w-miss'}">${esc(w)}</span>`).join(' '), score: tw.length ? Math.round(good / tw.length * 100) : 0 };
}
function diffSpoken(target, heard) {
  const tw = words(expand(target)), hit = lcs(tw, words(expand(heard)));
  return { html: tw.map((w, i) => `<span class="${hit[i] ? 'w-ok' : 'w-miss'}">${esc(w)}</span>`).join(' '), score: tw.length ? Math.round(hit.filter(Boolean).length / tw.length * 100) : 0 };
}

/* ---------- Python en el navegador (Pyodide en un Web Worker) ---------- */
const PYR = { w: null, ready: false, seq: 0, pending: null, timer: 0 };
function pyWorker() {
  if (PYR.w) return PYR.w;
  const w = new Worker('js/py-worker.js'); PYR.w = w; PYR.ready = false;
  w.onmessage = e => {
    const m = e.data;
    if (m.type === 'ready') { PYR.ready = true; if (PYR.pending) { PYR.pending.onOut('', 'clear'); armTimer(); } return; }
    const p = PYR.pending; if (!p || m.id !== p.id) return;
    if (m.type === 'out') p.onOut(m.text);
    else if (m.type === 'done') { clearTimeout(PYR.timer); PYR.pending = null; p.resolve(m); }
  };
  w.onerror = () => { const p = PYR.pending; PYR.pending = null; try { w.terminate(); } catch (e) {} PYR.w = null; PYR.ready = false; clearTimeout(PYR.timer); if (p) p.resolve({ ok: false, out: '', error: 'No se pudo cargar Python. La primera vez necesitas internet; después funciona sin conexión.' }); };
  return w;
}
function armTimer() {
  clearTimeout(PYR.timer);
  PYR.timer = setTimeout(() => { const p = PYR.pending; if (!p) return; try { PYR.w.terminate(); } catch (e) {} PYR.w = null; PYR.ready = false; PYR.pending = null; p.resolve({ ok: false, out: '', timeout: true, error: 'Tiempo agotado (10 segundos). ¿Hay un bucle infinito? Python se reinició.' }); }, 10000);
}
function runPy(code, stdin, test, onOut) {
  return new Promise(resolve => {
    if (PYR.pending) { resolve({ ok: false, out: '', error: 'Espera a que termine la ejecución anterior.' }); return; }
    const w = pyWorker(), id = ++PYR.seq;
    PYR.pending = { id, resolve, onOut: onOut || (() => {}) };
    if (PYR.ready) armTimer(); else PYR.pending.onOut('Cargando Python… (la primera vez descarga unos 10 MB)\n', 'loading');
    w.postMessage({ id, code, stdin: stdin || '', test: test || '' });
  });
}

/* ---------- temporizador ---------- */
const T = { on: false, run: false, key: '', end: 0, left: 0, acc: 0, t0: 0, rang: false, iv: 0 }; let AC = null;
const BLOCKN = { a: 'Bloque A · Inglés diario', b: 'Bloque B · Lección', c: 'Bloque C · Actividad' };
function beep() { try { if (!AC) return; const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 880; g.gain.value = .08; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + .35); } catch (e) {} }
const elapsed = () => T.acc + (T.run ? Date.now() - T.t0 : 0);
function startTimer(b) {
  if (T.on && T.key === b) { pauseTimer(); return; }
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume && AC.resume(); } catch (e) {}
  const ms = PLAN[b] * 60000; Object.assign(T, { on: true, run: true, key: b, left: ms, end: Date.now() + ms, acc: 0, t0: Date.now(), rang: false });
  clearInterval(T.iv); T.iv = setInterval(tick, 500); tick(); if (view === 'hoy') render();
}
function pauseTimer() { if (!T.on) return; if (T.run) { T.left = T.end - Date.now(); T.acc += Date.now() - T.t0; T.run = false; } else { T.end = Date.now() + T.left; T.t0 = Date.now(); T.run = true; } tick(); if (view === 'hoy') render(); }
function stopTimer(quiet) { clearInterval(T.iv); T.on = false; T.run = false; T.key = ''; $('#tbar').hidden = true; if (!quiet && view === 'hoy') render(); }
function tick() {
  $('#tbar').hidden = false; const rem = T.run ? T.end - Date.now() : T.left, s = Math.max(0, Math.ceil(rem / 1000));
  $('#ttime').textContent = Math.floor(s / 60) + ':' + pad(s % 60);
  $('#tlabel').textContent = rem <= 0 ? 'Tiempo cumplido' : BLOCKN[T.key] + (T.run ? '' : ' · en pausa');
  $('#tpause').textContent = T.run ? 'Pausar' : 'Seguir';
  $('#tfin').textContent = T.key === 'a' ? 'Completar' : 'Terminar';
  if (rem <= 0 && !T.rang) { T.rang = true; beep(); setTimeout(beep, 450); }
}
function completeA() {
  const t = today(), r = day(t, 1);
  if (r.a) { delete r.a; save('main'); render(); return; }
  const el = T.on && T.key === 'a' ? elapsed() : 0;
  r.a = el >= 60000 ? Math.round(el / 60000) : PLAN.a; addXP(10);
  if (T.on && T.key === 'a') stopTimer(true);
  save('main'); checkBadges(); render(); toast('Bloque A completado · +10 XP');
}

/* ---------- escucha y repite (desde Hoy) ---------- */
let SH = null;
function shadowList() {
  const L = RUTA.W[curUnit()], fromUnit = L && L.en && L.en.ex ? L.en.ex.map(x => x[0]) : [];
  const c = D.srs.c, seen = allCards().filter(k => k.deck !== 'py' && c[k.id] && k.x).map(k => k.x);
  return shuffle(fromUnit, dn(today())).slice(0, 3).concat(shuffle(seen.length ? seen : BASE.filter(k => k.deck === 'en').map(k => k.x), dn(today()) + 7).slice(0, 2));
}
async function shadow() {
  if (SH) return; const run = { stop: false }; SH = run; const list = shadowList(), sh = $('#sheet'); sh.hidden = false;
  if (!hasTTS) $('#shst').textContent = 'Tu navegador no puede leer en voz alta: lee tú cada frase';
  for (let i = 0; i < list.length && !run.stop; i++) {
    $('#shn').textContent = 'Frase ' + (i + 1) + ' de ' + list.length; $('#shtx').textContent = list[i];
    if (hasTTS) { $('#shst').textContent = 'Escucha…'; await say(list[i]); if (run.stop) break; }
    $('#shst').textContent = 'Ahora repite en voz alta'; await sleep(Math.max(2800, list[i].length * 130));
  }
  if (!run.stop) { const r = day(today(), 1); r.s = r.s || {}; r.s.a1 = 1; save('main'); toast('Escucha y repite: hecho'); }
  if (SH === run) SH = null; sh.hidden = true; if (view === 'hoy') render();
}

/* ---------- texto de las lecciones (markdown mínimo) ---------- */
function inl(s) { return String(s).split(/(`[^`]+`)/).map(p => p.length > 1 && p[0] === '`' && p[p.length - 1] === '`' ? '<code>' + esc(p.slice(1, -1)) + '</code>' : esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')).join(''); }
function md(lines) {
  let h = '', code = null, list = [];
  const flush = () => { if (list.length) { h += '<ul>' + list.map(x => '<li>' + inl(x) + '</li>').join('') + '</ul>'; list = []; } };
  for (const l of lines || []) {
    if (l === '```') { if (code) { h += '<pre class="code">' + esc(code.join('\n')) + '</pre>'; code = null; } else { flush(); code = []; } continue; }
    if (code) { code.push(l); continue; }
    if (l.startsWith('- ')) { list.push(l.slice(2)); continue; }
    flush(); if (l.trim()) h += '<p>' + inl(l) + '</p>';
  }
  flush(); return h;
}

/* ---------- vista Hoy ---------- */
const dotAuto = (b, done, act) => `<li class="stop${done ? ' done' : ''}"><span class="dot" aria-hidden="true">${done ? CHECK : ''}</span><div><b>${esc(b)}${done ? '<span class="sr"> (hecho)</span>' : ''}</b>${act || ''}</div></li>`;
const stop = (k, b, act, done) => `<li class="stop${done ? ' done' : ''}"><button class="dot" data-act="step" data-k="${k}" aria-pressed="${done}" aria-label="Marcar paso: ${esc(b)}">${done ? CHECK : ''}</button><div><b>${esc(b)}</b>${act || ''}</div></li>`;
function vHoy() {
  const t = today(), r = day(t), s = r.s || {}, st = stats(), info = pick('all'), cl = curLesson(), u = curUnit(), ph = phaseOf(u), p = t.split('-').map(Number);
  const tl = b => T.on && T.key === b ? (T.run ? 'Pausar' : 'Seguir') : 'Temporizador ' + PLAN[b] + ' min';
  const lv = level(D.main.xp), lvFrom = lvlFloor(lv), lvTo = lvlFloor(lv + 1), pct = Math.round(((D.main.xp || 0) - lvFrom) / (lvTo - lvFrom) * 100);
  const head = `<div class="vhead"><div><h1>${DIA[dow(t)]} ${p[2]} de ${MESL[p[1] - 1]}</h1><p class="meta">Unidad ${u} de ${NW} · Fase ${ph.i}: ${esc(ph.name)} · ${nLes()} de ${NL} lecciones</p></div>
  <div class="chips"><span class="chip">Racha ${st.streak} ${st.streak === 1 ? 'día' : 'días'}</span><span class="chip lvchip" title="${D.main.xp || 0} XP">Nivel ${lv}<span class="lvl"><i style="width:${pct}%"></i></span></span><button class="chip${r.mm ? ' on' : ''}" data-act="mm" aria-pressed="${!!r.mm}">Modo mínimo</button></div></div>`;
  /* bloque A */
  const A = `<article class="blk" style="--c:var(--en)"><header><span class="badge">A</span><div><h2>Inglés diario</h2><p>10 min · todos los días</p></div>${r.a ? `<span class="state">Hecho · ${r.a} min</span>` : ''}</header>
  <ol class="stops">${stop('a0', 'Tarjetas del día: ' + info.due.length + ' por repasar, ' + info.fresh.length + ' nuevas', '<a class="btn ghost sm" href="#tarjetas">Abrir tarjetas</a>', !!s.a0 || !!r.a)}${stop('a1', 'Escucha y repite 5 frases en voz alta', '<button class="btn ghost sm" data-act="shadow">Escuchar frases</button>', !!s.a1 || !!r.a)}</ol>
  <footer><button class="btn" data-act="timer" data-b="a"${r.a ? ' disabled' : ''}>${tl('a')}</button><button class="btn ghost" data-act="doneA">${r.a ? 'Marcar pendiente' : 'Completar'}</button></footer></article>`;
  /* bloque B: la siguiente lección pendiente */
  let B;
  const todayLes = ORDER.filter(k => D.main.les[k] === t);
  if (!cl) B = `<article class="blk" style="--c:var(--ok)"><header><span class="badge">B</span><div><h2>¡Completaste las ${NL} lecciones!</h2><p>Sigue con repaso y actividades</p></div></header><p class="topic">Usa "Repaso de lecciones" en Practicar para no olvidar lo aprendido.</p><footer><a class="btn" href="#practicar-repaso">Repasar</a></footer></article>`;
  else {
    const L = RUTA.W[cl.u][cl.tr], ls = lessonStatus(cl.u, cl.tr), Wd = wk(cl.u), en = cl.tr === 'en';
    const doneToday = todayLes.length > 0;
    const steps = [dotAuto(en ? 'Lee la lección y escucha los ejemplos' : 'Lee la lección y ejecuta el ejemplo', ls.seen),
      dotAuto('Ejercicios (' + (L.q || []).length + ' preguntas)', ls.ex)];
    if (ls.hasTask) steps.push(dotAuto('Reto de código', ls.task, ls.task && !ls.taskPassed ? '<p class="meta" style="margin:2px 0">Lo dejaste para después: está en Retos pendientes.</p>' : ''));
    B = `<article class="blk${r.mm && !doneToday ? ' faded' : ''}" style="--c:${en ? 'var(--en)' : 'var(--sw)'}"><header><span class="badge">B</span><div><h2>${doneToday ? 'Siguiente lección (opcional)' : 'Lección de hoy'}</h2><p>~15 min · lección ${cl.i + 1} de ${NL}${r.mm ? ' · opcional hoy' : ''}</p></div>${doneToday ? `<span class="state">Hoy: ${todayLes.length} ✓</span>` : ''}</header>
    <p class="topic">${en ? 'Inglés' : 'Software'} · Unidad ${cl.u}: ${esc(en ? Wd.en : Wd.sw)}</p>
    <ol class="stops">${steps.join('')}</ol>
    ${doneToday ? '<p class="links" style="color:var(--mute)">Ya cumpliste la lección de hoy. Si tienes tiempo y ganas, puedes adelantar la siguiente.</p>' : '<p class="links" style="color:var(--mute)">Si hoy no la terminas, mañana sigue aquí: ninguna lección se salta.</p>'}
    <footer><a class="btn" href="#aprender-${cl.k}">${ls.seen || ls.ex ? 'Continuar lección' : 'Empezar lección'}</a><button class="btn ghost" data-act="timer" data-b="b">${tl('b')}</button></footer></article>`;
  }
  /* bloque C: actividad del día */
  const ta = todayAct(), A2 = ACT_BY[ta];
  const C = `<article class="blk${r.mm && !r.c ? ' faded' : ''}" style="--c:var(--ink)"><header><span class="badge">C</span><div><h2>Actividad del día</h2><p>~15 min · para practicar jugando${r.mm ? ' · opcional hoy' : ''}</p></div>${r.c ? `<span class="state">Hecho · ${r.c} min</span>` : ''}</header>
  <p class="topic">${esc(A2.n)}</p><p class="links" style="color:var(--mute);padding-top:4px">${esc(A2.d)}</p>
  <footer><a class="btn" href="#practicar-${ta}">Empezar</a><a class="btn ghost" href="#practicar">Elegir otra</a><button class="btn ghost" data-act="timer" data-b="c">${tl('c')}</button></footer></article>`;
  const doneDay = r.a && (todayLes.length || r.mm);
  return head + `${doneDay ? '<p class="banner">Día cumplido. Lo importante ahora: no fallar dos días seguidos.</p>' : ''}${extrasHtml(u)}<div class="blocks">${A}${B}${C}</div>`;
}
const extrasDue = u => { const ex = []; for (let k = 1; k <= Math.min(u, NW); k++) { if (WK[k - 1].x && !D.main.topics['x' + k]) ex.push(k); } return ex; };
const extrasHtml = u => extrasDue(u).map(k => { const x = WK[k - 1].x; return `<label class="extra"><input type="checkbox" data-act="topic" data-k="x${k}"><span><b>Pendiente (unidad ${k}):</b> ${esc(x)}${/EF SET/.test(x) ? ' <a href="https://www.efset.org" target="_blank" rel="noopener">Abrir EF SET</a>' : ''}</span></label>`; }).join('');

/* ---------- vista Aprender ---------- */
let aw = null, atr = 'en', scrollTarget = '';
const QZ = {};
function quizHtml(key, qs) {
  const st = QZ[key] || (QZ[key] = {}), answered = Object.keys(st).length, good = Object.values(st).filter(x => x.ok).length;
  const items = qs.map((q, i) => {
    const a = st[i], fb = a ? `<p class="why ${a.ok ? 'ok' : 'bad'}">${a.ok ? 'Correcto.' : 'Incorrecto.'} ${inl(q[0] === 'm' ? (a.ok ? '' : 'Respuesta: ' + q[2][q[3]] + '. ') + (q[4] || '') : (a.ok ? '' : 'Respuesta: ' + q[2][0] + '. ') + (q[3] || ''))}</p>` : '';
    if (q[0] === 'm') return `<li><p class="q">${inl(q[1])}</p>${q[5] ? `<pre class="code">${esc(q[5])}</pre>` : ''}<div class="opts">${q[2].map((o, j) => `<button class="opt${a ? (j === q[3] ? ' ok' : j === a.v ? ' bad' : '') : ''}" data-act="opt" data-k="${key}" data-i="${i}" data-o="${j}"${a ? ' disabled' : ''}>${inl(o)}</button>`).join('')}</div>${fb}</li>`;
    return `<li><p class="q">${inl(q[1])}</p><div class="gapr"><label class="sr" for="g-${key}-${i}">Tu respuesta</label><input id="g-${key}-${i}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${a ? esc(a.v) : ''}"${a ? ' disabled' : ''} data-gap="${key}|${i}"><button class="btn sm" data-act="gap" data-k="${key}" data-i="${i}"${a ? ' disabled' : ''}>Revisar</button></div>${fb}</li>`;
  }).join('');
  const prev = D.main.ex[key];
  const foot = answered === qs.length ? `<div class="score"><span>Resultado: ${good} de ${qs.length}${good / qs.length >= 0.8 ? ' · ¡muy bien!' : ' · repasa la lección y vuelve a intentarlo'}</span><button class="btn ghost sm" data-act="qreset" data-k="${key}">Reintentar</button></div>` : prev ? `<p class="meta">Tu último resultado: ${prev.s} de ${prev.n} (${fmt(prev.d)}).</p>` : '';
  return `<ol class="quiz" id="qz-${key}">${items}</ol>${foot}`;
}
function refreshQuiz(key) { const { u, tr } = parseKey(key), L = RUTA.W[u]; if (!L) return; const box = $('#qbox-' + key); if (box) box.innerHTML = quizHtml(key, L[tr].q); }
function answer(key, i, v, okk) {
  const { u, tr } = parseKey(key), qs = RUTA.W[u][tr].q;
  QZ[key] = QZ[key] || {}; if (QZ[key][i]) return; QZ[key][i] = { ok: okk, v };
  if (okk) addXP(2);
  if (Object.keys(QZ[key]).length === qs.length) {
    const good = Object.values(QZ[key]).filter(x => x.ok).length, prev = D.main.ex[key];
    D.main.ex[key] = { s: good, n: qs.length, d: today(), best: Math.max(good, prev && prev.best || 0) };
    if (good / qs.length >= 0.8) D.main.topics[(tr === 'en' ? 'e' : 's') + u] = 1;
    save('main');
    if (tryComplete(u, tr)) { scrollTarget = 'donebox'; render(); return; }
    toast(lessonStatus(u, tr).hasTask && !lessonStatus(u, tr).task ? 'Ejercicios listos: ahora el reto de código' : good + ' de ' + qs.length);
    refreshQuiz(key); refreshDone(); return;
  }
  save('main'); refreshQuiz(key);
}
const normGap = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/[.!?,;:]+$/, '').trim();
function doneHtml() {
  const s = lessonStatus(aw, atr), cl = curLesson(), idx = ORDER.indexOf(aw + atr), nx = ORDER[idx + 1];
  if (s.done) return `<div class="lsec donebox"><p><b>Lección completada${D.main.les[s.k] !== today() ? ' el ' + fmt(D.main.les[s.k]) : ' hoy'}.</b>${s.hasTask && !s.taskPassed ? ' El reto quedó en Retos pendientes.' : ''}</p><div class="row">${cl ? `<a class="btn" href="#aprender-${cl.k}">${cl.k === nx ? 'Siguiente lección' : 'Ir a tu lección pendiente'}</a>` : ''}<a class="btn ghost" href="#hoy">Volver a Hoy</a></div></div>`;
  if (s.ex && !s.task) return `<div class="lsec donebox"><p><b>Te falta el reto de código.</b> Si se te complica, puedes dejarlo para después: queda guardado en Retos pendientes y la lección cuenta como hecha.</p><div class="row"><button class="btn ghost" data-act="skiptask">Dejar el reto para después</button></div></div>`;
  return '';
}
function refreshDone() { const b = $('#donebox'); if (b) b.innerHTML = doneHtml(); }
function vAprender() {
  const cl = curLesson(); if (aw == null) { aw = cl ? cl.u : NW; atr = cl ? cl.tr : 'en'; }
  const L = RUTA.W[aw] || {}, Wd = wk(aw), ph = phaseOf(aw), t = L[atr] || { b: [] }, key = aw + atr, idx = ORDER.indexOf(key), s = lessonStatus(aw, atr);
  if (!D.main.seen[key]) { D.main.seen[key] = 1; saveSoon('main'); }
  const status = s.done ? 'Completada' : cl && cl.k === key ? 'Lección de hoy' : cl && idx > cl.i ? 'Próxima' : 'Pendiente';
  const head = `<div class="vhead"><div><h1>Aprender</h1><p class="meta">Lección ${idx + 1} de ${NL} · Unidad ${aw} · Fase ${ph.i}: ${esc(ph.name)}</p></div>
  <div class="weeknav"><button class="btn ghost sm" data-act="wk" data-d="-1" aria-label="Unidad anterior"${aw <= 1 ? ' disabled' : ''}>‹</button><span class="chip">Unidad ${aw}</span><button class="btn ghost sm" data-act="wk" data-d="1" aria-label="Unidad siguiente"${aw >= NW ? ' disabled' : ''}>›</button>${cl && cl.k !== key ? `<a class="btn ghost sm" href="#aprender-${cl.k}">Ir a mi lección</a>` : ''}</div></div>
  <div class="seg" role="tablist">${[['en', 'Inglés'], ['sw', 'Software']].map(([k, l]) => `<button role="tab" aria-selected="${atr === k}" class="${atr === k ? 'on' : ''}" data-act="atr" data-t="${k}">${l}${D.main.les[aw + k] ? ' ✓' : ''}</button>`).join('')}</div>`;
  let body = `<section class="lsec"><h3>Lección</h3><div class="prose">${md(t.b)}</div></section>`;
  if (atr === 'en') {
    body += `<section class="lsec"><h3>Ejemplos</h3>${voiceNote()}<ul class="exl">${(t.ex || []).map((x, i) => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span><span class="acts"><button class="btn ghost sm" data-act="say" data-say="${esc(x[0])}">Escuchar</button><button class="btn ghost sm" data-act="excard" data-i="${i}">+ Tarjeta</button></span></li>`).join('')}</ul></section>`;
  } else if (t.c) {
    body += `<section class="lsec"><h3>Ejemplo de código</h3><pre class="code">${esc(t.c)}</pre>${!t.cl ? `<div class="row"><button class="btn sm" data-act="runex">Ejecutar ejemplo</button>${t.ci ? `<span class="meta">Entradas: ${esc(t.ci.replace(/\n/g, ' · '))}</span>` : ''}</div><pre class="console hidden" id="excon" aria-live="polite"></pre>` : '<p class="meta">Este ejemplo se ejecuta en la terminal de tu PC, no en la app.</p>'}</section>`;
  }
  body += `<section class="lsec"><h3>Ejercicios</h3><div id="qbox-${key}">${quizHtml(key, t.q || [])}</div></section>`;
  if (atr === 'sw') {
    const task = t.task, saved = D.code['w' + aw], starter = task ? task.s : (t.c && !t.cl ? t.c : '# Escribe aquí tu código\n');
    const stdin = task ? (task.cases && task.cases[0] && task.cases[0].i) || '' : (t.ci || '');
    body += `<section class="lsec" id="reto"><h3>${task ? 'Reto de código' : 'Editor de Python'}${D.main.task[aw] ? ' · superado' : ''}</h3>
    ${task ? `<p class="task">${esc(task.p)}</p>` : '<p class="meta">Practica libremente: modifica el ejemplo o escribe tu propio programa.</p>'}
    <label for="ed">Tu código <span class="meta">(Tab agrega 4 espacios; Esc y luego Tab para salir del editor)</span></label>
    <textarea id="ed" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="10">${esc(saved != null ? saved : starter)}</textarea>
    <label for="stdin">Entradas: una línea por cada input()</label>
    <textarea id="stdin" class="stdin" rows="2" spellcheck="false">${esc(stdin)}</textarea>
    <div class="row"><button class="btn" data-act="run">Ejecutar</button>${task ? '<button class="btn" data-act="check">Comprobar reto</button>' : ''}<button class="btn ghost" data-act="edreset">Volver al código inicial</button></div>
    <pre id="con" class="console" aria-live="polite"><span class="dim">La salida de tu programa aparece aquí.</span></pre>
    <ul id="cases" class="cases"></ul></section>`;
  }
  body += `<div id="donebox">${doneHtml()}</div>`;
  return head + `<article class="lesson" style="--c:${atr === 'en' ? 'var(--en)' : 'var(--sw)'}"><header><h2>${esc(atr === 'en' ? Wd.en : Wd.sw)}</h2><p>${atr === 'en' ? 'Inglés' : 'Software'} · unidad ${aw} · ${status}</p></header>${body}</article>`;
}
function conWrite(el, text, cls) { if (!el) return; const s = document.createElement('span'); if (cls) s.className = cls; s.textContent = text; el.appendChild(s); el.scrollTop = el.scrollHeight; }
function friendly(err) {
  if (!err) return '';
  if (/EOFError/.test(err)) return err + '\n→ El programa pidió más datos con input(): agrega otra línea en Entradas.';
  if (/AssertionError/.test(err)) { const m = err.match(/AssertionError:?\s*(.*)$/m); return 'No pasó una prueba' + (m && m[1] ? ': ' + m[1] : '.'); }
  return err;
}
async function runEditor() {
  const ed = $('#ed'), con = $('#con'); if (!ed || !con) return;
  con.innerHTML = ''; $('#cases').innerHTML = '';
  const r = await runPy(ed.value, $('#stdin').value, '', (txt, kind) => { if (kind === 'clear') con.innerHTML = ''; else conWrite(con, txt, kind === 'loading' ? 'dim' : ''); });
  if (r.error) conWrite(con, (con.textContent ? '\n' : '') + friendly(r.error), 'err');
  else if (!con.textContent) conWrite(con, '(El programa no mostró nada. Usa print() para ver resultados.)', 'dim');
}
const normOut = s => String(s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();
async function checkTask() {
  const L = RUTA.W[aw], task = L && L.sw.task, ed = $('#ed'), con = $('#con'), list = $('#cases'); if (!task || !ed) return;
  con.innerHTML = ''; list.innerHTML = ''; const code = ed.value; let all = true; const res = [];
  if (task.test) {
    const r = await runPy(code, '', task.test, (txt, kind) => { if (kind === 'clear') con.innerHTML = ''; else conWrite(con, txt, kind === 'loading' ? 'dim' : ''); });
    all = r.ok; res.push(r.ok ? ['ok', 'Todas las pruebas pasaron.'] : ['bad', friendly(r.error)]);
  } else {
    for (let i = 0; i < task.cases.length; i++) {
      const c = task.cases[i];
      const r = await runPy(code, c.i || '', '', (txt, kind) => { if (kind === 'loading') conWrite(con, txt, 'dim'); if (kind === 'clear') con.innerHTML = ''; });
      if (r.timeout || (r.error && !r.out)) { all = false; res.push(['bad', 'Prueba ' + (i + 1) + ': ' + friendly(r.error)]); break; }
      const out = normOut(r.out || ''), lines = out.split('\n').filter(l => l.trim());
      const good = !r.error && (c.o != null ? out === normOut(c.o) : lines.length && lines[lines.length - 1].trim() === c.l.trim());
      if (!good) all = false;
      const exp = c.o != null ? c.o : c.l, got = c.o != null ? out : (lines[lines.length - 1] || ''), lab = 'Prueba ' + (i + 1) + (c.i ? ' (entradas: ' + c.i.replace(/\n/g, ', ') + ')' : '');
      res.push(good ? ['ok', lab + ': correcta'] : ['bad', lab + ': se esperaba\n' + exp + '\ny salió\n' + (r.error ? friendly(r.error) : got || '(nada)')]);
      if (i === 0) { con.innerHTML = ''; conWrite(con, r.out || ''); if (r.error) conWrite(con, friendly(r.error), 'err'); }
    }
  }
  list.innerHTML = res.map(([k, m]) => `<li class="${k}" style="white-space:pre-wrap">${k === 'ok' ? '✓ ' : '✗ '}${esc(m)}</li>`).join('');
  if (all) {
    const first = !D.main.task[aw]; D.main.task[aw] = today(); delete D.main.skipT[aw];
    if (first) addXP(30);
    save('main'); conWrite(con, '\n¡Reto superado!' + (first ? ' +30 XP' : ''), 'okt');
    if (tryComplete(aw, 'sw')) { scrollTarget = 'donebox'; render(); return; }
    if (first) toast('¡Reto superado! +30 XP');
    checkBadges(); refreshDone();
  }
}
async function runExample() {
  const L = RUTA.W[aw], t = L && L.sw, con = $('#excon'); if (!t || !con) return;
  con.classList.remove('hidden'); con.innerHTML = '';
  const r = await runPy(t.c, t.ci || '', '', (txt, kind) => { if (kind === 'clear') con.innerHTML = ''; else conWrite(con, txt, kind === 'loading' ? 'dim' : ''); });
  if (r.error) conWrite(con, friendly(r.error), 'err');
}

/* ---------- vista Tarjetas ---------- */
function stageHtml() {
  const r = day(today());
  if (!cur) return `<div class="fc" style="--c:var(--ink)"><p class="front">Listo por hoy</p><p>Repasaste ${r.rv || 0} ${r.rv === 1 ? 'tarjeta' : 'tarjetas'} hoy. Cada tarjeta vuelve justo antes de que la olvides.</p><button class="btn" data-act="more">Aprender 5 nuevas más</button></div>`;
  const isEn = cur.deck !== 'py', s = D.srs.c[cur.id];
  const G2 = [['Otra vez', 'var(--en)'], ['Difícil', 'var(--mute)'], ['Bien', 'var(--sw)'], ['Fácil', 'var(--ink)']];
  return `<article class="fc${isEn ? '' : ' py'}" style="--c:${DCOL[cur.deck]}"><div class="fch"><span class="deck">${DECK[cur.deck]}${cur.mine ? ' · tuya' : ''}${s ? '' : ' · nueva'}</span><span>${Q.length + 1} en cola</span></div>
  <p class="front">${esc(cur.f)}</p>${isEn && hasTTS ? `<button class="btn ghost sm" data-act="say" data-say="${esc(cur.f)}">Escuchar</button>` : ''}
  ${shown ? `<div class="back">${esc(cur.b)}</div>${cur.x ? (isEn ? `<p class="ex">${esc(cur.x)} ${hasTTS ? `<button class="lnk" data-act="say" data-say="${esc(cur.x)}">Escuchar frase</button>` : ''}</p>` : `<pre class="code">${esc(cur.x)}</pre>`) : ''}` : ''}</article>
  ${shown ? `<div class="grades">${G2.map(([l, c], g) => `<button data-act="grade" data-g="${g}" style="--g:${c}">${l}<small>${ivl(nextState(s, g).i)}</small></button>`).join('')}</div>` : '<button class="btn big" data-act="reveal">Mostrar respuesta</button>'}
  <p class="hint">Atajos: Espacio muestra la respuesta; 1 a 4 califica.</p>`;
}
function renderStage() { const el = $('#stage'); if (el) el.innerHTML = stageHtml(); else render(); }
function vTarjetas() {
  if (!cur && !Q.length) buildQ();
  const info = pick('all'), seen = Object.keys(D.srs.c).length, mine = D.custom.cards, Wd = wk(curUnit());
  const F = [['all', 'Todas'], ['en', 'Inglés'], ['tech', 'Técnico'], ['py', 'Python'], ['mine', 'Mías']];
  return `<div class="vhead"><div><h1>Tarjetas</h1><p class="meta">${info.due.length} por repasar · ${info.fresh.length} nuevas hoy · ${seen} vistas en total</p></div>
  <div class="chips" role="group" aria-label="Mazo">${F.map(([k, l]) => `<button class="chip${filt === k ? ' on' : ''}" data-act="filt" data-f="${k}" aria-pressed="${filt === k}">${l}</button>`).join('')}</div></div>
  ${voiceNote()}<div id="stage" class="stage">${stageHtml()}</div>
  <div class="grid2">
  <form id="addcard" class="panel"><h2>Agregar tarjeta</h2>
   <label for="cdeck">Mazo</label><select id="cdeck"><option value="en">Inglés</option><option value="tech">Inglés técnico</option><option value="py">Python</option></select>
   <label for="cf">Frente (palabra, frase o pregunta)</label><input id="cf" required maxlength="160" autocomplete="off">
   <label for="cb">Reverso (significado o respuesta)</label><input id="cb" required maxlength="200" autocomplete="off">
   <label for="cx">Ejemplo (opcional)</label><input id="cx" maxlength="240" autocomplete="off">
   <div class="row"><button class="btn" type="submit">Agregar</button></div></form>
  <div class="panel"><h2>Frases de la lección</h2><p class="meta">Agrega como tarjetas las frases de ejemplo de la unidad ${curUnit()} (${esc(Wd.en)}).</p><div class="row"><button class="btn" data-act="weekcards">Agregar frases de la unidad</button></div></div></div>
  <details class="panel"><summary>Mis tarjetas (${mine.length})</summary>${mine.length ? `<ul class="mine">${mine.slice().reverse().map(k => `<li><span><b>${esc(k.f)}</b> · ${esc(k.b)} <small class="meta">${DECK[k.deck] || ''}</small></span><button class="lnk" data-act="delcard" data-id="${esc(k.id)}">Borrar</button></li>`).join('')}</ul>` : '<p class="meta">Todavía no agregas tarjetas propias.</p>'}</details>`;
}

/* ---------- vista Progreso ---------- */
const band = s => s <= 30 ? 'A1' : s <= 40 ? 'A2' : s <= 50 ? 'B1' : s <= 60 ? 'B2' : s <= 70 ? 'C1' : 'C2';
let deferredInstall = null, pendingRestore = null, openSettings = false;
const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
function mapHtml() {
  const u = curUnit(), cp = phaseOf(u), L = D.main.les;
  const pct = p => { let n = 0; for (let k = p.first; k <= p.last; k++) { if (L[k + 'en']) n++; if (L[k + 'sw']) n++; } return Math.round(n / (p.w * 2) * 100); };
  const cell = (k, x, lab) => { const s = L[k]; return `<a class="ul${s ? ' done' : ''}" href="#aprender-${k}">${s ? '✓ ' : ''}${esc(x)}<small>${s ? 'Hecha el ' + fmt(s) : lab}</small></a>`; };
  const cl = curLesson();
  const table = p => { let h = ''; for (let k = p.first; k <= p.last; k++) { const Wd = wk(k); h += `<tr class="${k === u ? 'cur' : ''}"><td data-l="Unidad"><b>${k}</b></td><td data-l="Inglés">${cell(k + 'en', Wd.en, cl && cl.k === k + 'en' ? 'Lección actual' : 'Pendiente')}</td><td data-l="Software">${cell(k + 'sw', Wd.sw, cl && cl.k === k + 'sw' ? 'Lección actual' : 'Pendiente')}</td></tr>`; }
    return `<div class="scroll"><table class="stack"><thead><tr><th>Unidad</th><th>Inglés</th><th>Software</th></tr></thead><tbody>${h}</tbody></table></div>`; };
  return `<section style="margin-top:28px"><div class="vhead" style="margin-bottom:6px"><div><h2>Tu ruta: ${NW} unidades, ${NL} lecciones</h2><p class="meta">Avanzas lección por lección, en orden. Toca cualquier lección para repasarla.</p></div>
  <p class="legend"><span><i style="background:var(--en)"></i>Inglés</span><span><i style="background:var(--sw)"></i>Software</span></p></div>
  <ol class="map">${PH.map(p => { const c = p.i < cp.i ? 'done' : p.i === cp.i ? 'now' : 'next'; return `<li class="st ${c}"><div class="rail" aria-hidden="true"><span class="ln en"></span><span class="ln sw"></span><span class="cap"></span></div><div class="lbl"><span class="ph">Fase ${p.i} · ${pct(p)}%</span><strong>${esc(p.name)}</strong><small>Unidades ${p.first} a ${p.last}</small><p class="g en">${esc(p.en)}</p><p class="g sw">${esc(p.sw)}</p>${c === 'now' ? `<span class="here">Estás aquí · unidad ${u}</span>` : ''}</div></li>`; }).join('')}</ol>
  ${PH.map(p => `<details class="panel"${p.i === cp.i ? ' open' : ''}><summary>Fase ${p.i}: ${esc(p.name)} · unidades ${p.first} a ${p.last} · ${pct(p)}%</summary>${table(p)}</details>`).join('')}</section>`;
}
function vProgreso() {
  const s = stats(), t = today(), c = Object.values(D.srs.c), learned = c.filter(x => x.i >= 7).length, e = eta(), n = nLes();
  const sd = dn(start()), td = dn(t), last = mon(t); let first = mon(start());
  let cols = Math.floor((last - first) / 7) + 1; if (cols > 26) { first = last - 25 * 7; cols = 26; } const nc = Math.max(cols, 12);
  let heat = '';
  for (let i = 0; i < nc; i++) {
    const d0 = first + i * 7, ds = fromDn(d0), prev = i ? fromDn(d0 - 7) : '';
    heat += `<span class="mo" style="grid-row:1">${!i || ds.slice(5, 7) !== prev.slice(5, 7) ? MES[+ds.slice(5, 7) - 1] : ''}</span>`;
    for (let j = 0; j < 7; j++) { const di = d0 + j, k = fromDn(di), r = D.main.days[k]; const cl = di < sd ? 'pre' : di > td ? 'fut' : r && r.a && (r.ln || r.b) ? 'l2' : ok(r) ? 'l1' : ''; heat += `<i class="${cl}${di === td ? ' t' : ''}" title="${fmt(k)}${r && ok(r) ? ' · ' + Math.round(split(r).en + split(r).sw) + ' min' : ''}"></i>`; }
  }
  const ef = D.main.efset.slice().sort((a, b) => a.d < b.d ? -1 : 1), lr = D.main.reviews.slice().reverse(), sun = dow(t) === 0;
  const tasksDone = Object.keys(D.main.task).length, totalTasks = Object.values(RUTA.W).filter(L => L.sw && L.sw.task).length;
  const lb = D.main.lastBackup, lbDays = lb ? dn(t) - dn(lb) : null, v = pickVoice(), lv = level(D.main.xp), nb = Object.keys(D.main.badges).length;
  return `<div class="vhead"><div><h1>Tu progreso</h1><p class="meta">Desde el ${fmt(start())} de ${start().slice(0, 4)}</p></div></div>
  <div class="kpis"><div class="kpi"><b>${n}</b><span>Lecciones</span><small>de ${NL} · ${e && e.date ? 'a tu ritmo terminas en ' + fmtY(e.date) : e ? 'termina lecciones para calcular tu ritmo' : '¡ruta completa!'}</small></div>
  <div class="kpi"><b>Nivel ${lv}</b><span>${D.main.xp || 0} XP</span><small>${nb} de ${BADGES.length} logros</small></div>
  <div class="kpi"><b>${s.streak}</b><span>Racha</span><small>consistencia ${s.cons}% (30 días)</small></div>
  <div class="kpi"><b>${s.wen + s.wsw} min</b><span>Esta semana</span><small>${s.wen} inglés · ${s.wsw} software</small></div>
  <div class="kpi"><b>${learned}</b><span>Tarjetas aprendidas</span><small>${c.length} vistas · repaso a 7+ días</small></div>
  <div class="kpi"><b>${totalActs()}</b><span>Actividades</span><small>retos de código: ${tasksDone} de ${totalTasks}</small></div></div>
  <section><h2>Días de estudio</h2><div class="heatwrap" style="margin-top:12px"><div class="days"><span></span>${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span>${d}</span>`).join('')}</div><div class="heat">${heat}</div></div>
  <p class="hl"><span><i style="background:var(--soft);border:1px solid var(--rule)"></i>Sin registro</span><span><i style="background:color-mix(in srgb,var(--ink) 35%,var(--bg))"></i>Algo de estudio</span><span><i style="background:var(--ink)"></i>Bloque A y lección</span></p></section>
  <section style="margin-top:28px"><h2>Logros</h2><div class="badges">${BADGES.map(([id, name, desc]) => `<div class="bdg${D.main.badges[id] ? ' got' : ''}"><b>${esc(name)}</b><small>${esc(desc)}${D.main.badges[id] ? ' · ' + fmt(D.main.badges[id]) : ''}</small></div>`).join('')}</div></section>
  ${mapHtml()}
  <div class="grid2">
  <form id="ef" class="panel"><h2>Prueba EF SET</h2><p class="meta">Cada 3 meses, o al llegar a las unidades 16, 33 y 54. Resultado de 0 a 100.</p>
   ${ef.length ? ef.map(x => `<div class="efrow"><span>${fmt(x.d)} ${x.d.slice(0, 4)}</span><span class="bar"><i style="width:${Math.min(100, Math.max(0, +x.s))}%"></i></span><b>${+x.s} · ${band(+x.s)}</b><button type="button" class="lnk" data-act="efdel" data-d="${esc(x.d)}" data-s="${+x.s}">Borrar</button></div>`).join('') : '<p class="meta">Aún sin resultados. Haz tu primera prueba en <a href="https://www.efset.org" target="_blank" rel="noopener">efset.org</a>.</p>'}
   <div class="grid2" style="margin-top:8px;gap:10px"><div><label for="efd">Fecha</label><input type="date" id="efd" value="${t}" max="${t}"></div><div><label for="efs">Puntaje</label><input type="number" id="efs" min="1" max="100" required inputmode="numeric"></div></div>
   <div class="row"><button class="btn" type="submit">Guardar resultado</button></div></form>
  <form id="rv" class="panel"><h2>Revisión semanal</h2><p class="meta">${sun ? 'Hoy es domingo: toca revisión.' : 'Se hace el domingo.'}${lr[0] ? ' Última: ' + fmt(lr[0].d) + '.' : ''}</p>
   <label for="rv1">¿Qué salió bien esta semana?</label><textarea id="rv1" rows="2"></textarea>
   <label for="rv2">¿Qué te costó?</label><textarea id="rv2" rows="2"></textarea>
   <label for="rv3">¿Qué ajustas para la próxima?</label><textarea id="rv3" rows="2"></textarea>
   <div class="row"><button class="btn" type="submit">Guardar revisión</button></div>
   ${lr.length ? `<details><summary>Revisiones anteriores (${lr.length})</summary>${lr.map(x => `<div class="entry"><p class="lab">${fmt(x.d)}</p><p><b>Bien:</b> ${esc(x.good)}</p><p><b>Costó:</b> ${esc(x.hard)}</p><p><b>Ajuste:</b> ${esc(x.adj)}</p></div>`).join('')}</details>` : ''}</form></div>
  <details class="panel" id="ajustes"${pendingRestore || openSettings ? ' open' : ''}><summary>Ajustes, voz y respaldo</summary>
   <div class="grid2" style="margin-top:4px;gap:12px"><div><label for="cfgStart">Fecha de inicio (para las estadísticas)</label><input type="date" id="cfgStart" data-act="cfgstart" value="${start()}"></div>
   <div><label for="cfgNew">Tarjetas nuevas por día</label><input type="number" id="cfgNew" data-act="cfgnew" min="0" max="30" value="${+D.main.newPerDay}" inputmode="numeric"></div></div>
   <h3 style="margin:18px 0 4px" id="voz">Voz en inglés</h3>
   <p class="meta">${!hasTTS ? 'Este navegador no puede leer en voz alta. Usa Chrome, Edge o Safari.' : v ? 'Voz en uso: <b>' + esc(v.name) + '</b> (' + esc(v.lang) + '). Si una palabra suena rara, prueba otra voz de la lista.' : !voicesSettled ? 'Cargando las voces del dispositivo…' : allVoices.length ? '<b>Este dispositivo no tiene ninguna voz en inglés instalada.</b> Por eso el inglés se lee con la voz en español y la pronunciación sale mal.' : 'No se pudo leer la lista de voces de este dispositivo.'}</p>
   ${hasTTS && !v && voicesSettled ? `<p class="banner">${esc(voiceHelp())}</p>` : ''}
   <div class="grid2" style="margin-top:4px;gap:12px"><div><label for="cfgVoice">Elegir voz</label>${voices.length ? `<select id="cfgVoice" data-act="cfgvoice">${voices.map(x => `<option value="${esc(x.voiceURI)}"${v && x.voiceURI === v.voiceURI ? ' selected' : ''}>${esc(x.name)} (${esc(x.lang)})${x.localService === false ? ' · en línea' : ''}</option>`).join('')}</select>` : '<p class="meta">No hay voces en inglés para elegir.</p>'}</div>
   <div><label for="cfgRate">Velocidad de la voz: ${(+D.main.rate).toFixed(2)}</label><input type="range" id="cfgRate" data-act="cfgrate" min="0.6" max="1.2" step="0.05" value="${+D.main.rate}"></div></div>
   <div class="row"><button class="btn ghost" data-act="say" data-say="Hello! This is how I sound. Let's practice English together.">Probar voz</button>${deferredInstall && !standalone() ? '<button class="btn" data-act="install">Instalar app</button>' : ''}</div>
   ${standalone() ? '' : '<p class="meta">Para instalarla en el celular: en Android, menú del navegador → Instalar app o Agregar a la pantalla principal. En iPhone, botón Compartir → Agregar a inicio.</p>'}
   <h3 style="margin:18px 0 4px">Respaldo</h3>
   <p class="meta">Tus datos se guardan solo en este dispositivo y navegador. Descarga un respaldo cada semana y úsalo para pasar tus datos a otro dispositivo. ${lb ? 'Último respaldo: ' + (lbDays === 0 ? 'hoy' : 'hace ' + lbDays + (lbDays === 1 ? ' día' : ' días')) + '.' : 'Aún no has descargado ningún respaldo.'}</p>
   <div class="row"><button class="btn" data-act="backup">Descargar respaldo</button><label class="btn ghost" for="rfile" style="margin:0">Cargar respaldo</label><input type="file" id="rfile" class="sr" accept=".json,application/json" data-act="rfile"></div>
   ${pendingRestore ? `<p class="banner" style="margin-top:12px">¿Reemplazar todos tus datos actuales con el respaldo${pendingRestore.date ? ' del ' + esc(pendingRestore.date) : ''}? Esto no se puede deshacer.</p><div class="row"><button class="btn" data-act="restoreok">Sí, reemplazar</button><button class="btn ghost" data-act="restorecancel">Cancelar</button></div>` : ''}</details>`;
}

/* ---------- navegación ---------- */
const busyView = () => { const a = document.activeElement; return !!(a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.closest('#view')); };
function render() {
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.v === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#view').innerHTML = ({ hoy: vHoy, aprender: vAprender, tarjetas: vTarjetas, practicar: vPracticar, progreso: vProgreso })[view]();
  if (scrollTarget) { const el = document.getElementById(scrollTarget); scrollTarget = ''; if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
  if (view === 'practicar' && typeof afterGameRender === 'function') afterGameRender();
}
const VIEWS = ['hoy', 'aprender', 'tarjetas', 'practicar', 'progreso'];
function route() {
  const h = location.hash.slice(1), dash = h.indexOf('-'), v = dash < 0 ? h : h.slice(0, dash), sub = dash < 0 ? '' : h.slice(dash + 1);
  const nv = VIEWS.includes(v) ? v : 'hoy';
  if (nv === 'aprender' && sub) {
    const m = sub.match(/^(\d+)(en|sw|reto)$/);
    if (m) { aw = Math.min(Math.max(+m[1], 1), NW); atr = m[2] === 'en' ? 'en' : 'sw'; if (m[2] === 'reto') scrollTarget = 'reto'; }
    else if (sub === 'lec') { const cl = curLesson(); aw = cl ? cl.u : NW; atr = cl ? cl.tr : 'en'; }
    else if (sub === 'en' || sub === 'sw') { aw = curUnit(); atr = sub; }
    else if (sub === 'reto' || sub === 'editor') { aw = curUnit(); atr = 'sw'; scrollTarget = 'reto'; }
  }
  if (nv === 'practicar') gameRoute(sub);
  if (nv === 'tarjetas') { Q = []; cur = null; }
  openSettings = nv === 'progreso' && sub === 'voz'; if (openSettings) scrollTarget = 'voz';
  stopListen(); if (MR) MR.stop(); if (typeof stopGameTimers === 'function') stopGameTimers();
  window.scrollTo(0, 0);
  view = nv; render();
}

/* ---------- acciones ---------- */
const ACT = {
  step: el => { const r = day(today(), 1), k = el.dataset.k; r.s = r.s || {}; if (r.s[k]) delete r.s[k]; else r.s[k] = 1; save('main'); render(); },
  mm: () => { const r = day(today(), 1); r.mm = r.mm ? 0 : 1; save('main'); render(); },
  timer: el => startTimer(el.dataset.b), doneA: () => completeA(),
  tpause: () => pauseTimer(), tfinish: () => { if (T.key === 'a') completeA(); else stopTimer(); }, tcancel: () => stopTimer(),
  shadow: () => shadow(), shstop: () => { if (SH) { SH.stop = true; SH = null; } stopSay(); $('#sheet').hidden = true; },
  reveal: () => { shown = true; renderStage(); }, grade: el => grade(+el.dataset.g),
  more: () => { const r = day(today(), 1); r.x = (r.x || 0) + 5; save('main'); buildQ(); renderStage(); },
  filt: el => { filt = el.dataset.f; buildQ(); render(); },
  say: el => { say(el.dataset.say); },
  wk: el => { aw = Math.min(Math.max(aw + (+el.dataset.d), 1), NW); render(); window.scrollTo(0, 0); },
  atr: el => { atr = el.dataset.t; render(); },
  opt: el => { const k = el.dataset.k, i = +el.dataset.i, o = +el.dataset.o, { u, tr } = parseKey(k), q = RUTA.W[u][tr].q[i]; answer(k, i, o, o === q[3]); },
  gap: el => { const k = el.dataset.k, i = +el.dataset.i, inp = document.getElementById('g-' + k + '-' + i), val = inp ? inp.value : ''; if (!val.trim()) { toast('Escribe tu respuesta'); return; } const { u, tr } = parseKey(k), q = RUTA.W[u][tr].q[i]; answer(k, i, val, q[2].some(a => normGap(a) === normGap(val))); },
  qreset: el => { delete QZ[el.dataset.k]; refreshQuiz(el.dataset.k); },
  skiptask: () => { D.main.skipT[aw] = 1; save('main'); tryComplete(aw, 'sw'); scrollTarget = 'donebox'; render(); },
  excard: el => { const x = RUTA.W[aw].en.ex[+el.dataset.i]; toast(addCard('en', x[0], x[1], '') ? 'Tarjeta agregada' : 'Esa tarjeta ya existe'); },
  run: () => runEditor(), check: () => checkTask(), runex: () => runExample(),
  edreset: el => { const L = RUTA.W[aw].sw; if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.textContent = '¿Seguro? Toca otra vez'; setTimeout(() => { if (el.isConnected) { el.dataset.sure = ''; el.textContent = 'Volver al código inicial'; } }, 4000); return; } delete D.code['w' + aw]; save('code'); $('#ed').value = L.task ? L.task.s : (L.c && !L.cl ? L.c : ''); el.dataset.sure = ''; el.textContent = 'Volver al código inicial'; },
  weekcards: () => { const L = RUTA.W[curUnit()]; let n = 0; (L.en.ex || []).forEach(x => { if (addCard('en', x[0], x[1], '')) n++; }); toast(n ? n + ' tarjetas agregadas' : 'Ya tenías esas frases'); Q = []; cur = null; render(); },
  delcard: el => { const id = el.dataset.id; D.custom.cards = D.custom.cards.filter(k => k.id !== id); if (D.srs.c[id]) { delete D.srs.c[id]; save('srs'); } save('custom'); Q = []; cur = null; render(); },
  efdel: el => { const i = D.main.efset.findIndex(x => x.d === el.dataset.d && +x.s === +el.dataset.s); if (i >= 0) { D.main.efset.splice(i, 1); save('main'); render(); } },
  install: () => { if (!deferredInstall) return; deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; render(); }); },
  backup: () => { const data = {}; Object.keys(D).forEach(k => { data[k] = D[k]; }); D.main.lastBackup = today(); save('main');
    const blob = new Blob([JSON.stringify({ app: 'ruta', v: 3, date: today(), data }, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'ruta-respaldo-' + today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast('Respaldo descargado'); render(); },
  restoreok: () => { const o = pendingRestore; if (!o) return; Object.keys(D).forEach(k => { if (!(k in o.data)) { delete D[k]; try { localStorage.removeItem('ruta:' + k); } catch (e) {} } });
    Object.keys(o.data).forEach(k => { if (/^(main|srs|custom|code|j\d{4}-\d{2})$/.test(k) && o.data[k] && typeof o.data[k] === 'object') D[k] = o.data[k]; }); norm(); Object.keys(D).forEach(save); pendingRestore = null; Q = []; cur = null; toast('Datos restaurados'); render(); },
  restorecancel: () => { pendingRestore = null; render(); },
  reload: () => location.reload()
};
function copyText(text, okMsg) {
  const fb = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); let okk = false; try { okk = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(okk ? okMsg : 'No se pudo copiar'); };
  try { navigator.clipboard.writeText(text).then(() => toast(okMsg), fb); } catch (e) { fb(); }
}
const CHG = {
  topic: el => { const k = el.dataset.k; if (el.checked) D.main.topics[k] = 1; else delete D.main.topics[k]; save('main'); if (k[0] === 'x' && view === 'hoy') setTimeout(render, 400); },
  cfgstart: el => { if (/^\d{4}-\d{2}-\d{2}$/.test(el.value)) { D.main.start = el.value; save('main'); toast('Fecha de inicio actualizada'); } },
  cfgnew: el => { const n = Math.round(+el.value); if (n >= 0 && n <= 30) { D.main.newPerDay = n; save('main'); Q = []; cur = null; } },
  cfgvoice: el => { D.main.voice = el.value; save('main'); say('Hello! This is my voice.'); },
  cfgrate: el => { D.main.rate = +el.value; save('main'); const l = $('label[for=cfgRate]'); if (l) l.textContent = 'Velocidad de la voz: ' + (+el.value).toFixed(2); },
  rfile: el => { const f = el.files && el.files[0]; if (!f) return; const rd = new FileReader();
    rd.onload = () => { let o; try { o = JSON.parse(rd.result); } catch (e) { toast('El archivo no es un respaldo válido'); return; } const data = o && o.data ? o.data : o;
      if (!data || typeof data !== 'object' || !data.main || typeof data.main !== 'object') { toast('El archivo no es un respaldo de Ruta'); return; } pendingRestore = { data, date: o.date || '' }; render(); };
    rd.readAsText(f); el.value = ''; }
};
const SUB = {
  addcard: () => { const v = id => $('#' + id).value.trim(); if (!v('cf') || !v('cb')) return; toast(addCard($('#cdeck').value, v('cf'), v('cb'), v('cx')) ? 'Tarjeta agregada' : 'Esa tarjeta ya existe'); ['cf', 'cb', 'cx'].forEach(id => { $('#' + id).value = ''; }); $('#cf').focus(); },
  ef: () => { const d = $('#efd').value, s = Math.round(+$('#efs').value); if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !(s >= 1 && s <= 100)) { toast('Revisa la fecha y el puntaje (1 a 100)'); return; }
    D.main.efset.push({ d, s }); const pend = extrasDue(curUnit()).find(k => /EF SET/.test(WK[k - 1].x)); if (pend) D.main.topics['x' + pend] = 1; save('main'); checkBadges(); toast('Resultado guardado: ' + band(s)); render(); },
  rv: () => { const g = id => $('#' + id).value.trim().slice(0, 1000); if (!g('rv1') && !g('rv2') && !g('rv3')) { toast('Escribe al menos una respuesta'); return; } D.main.reviews.push({ d: today(), good: g('rv1'), hard: g('rv2'), adj: g('rv3') }); addXP(10); save('main'); toast('Revisión guardada · +10 XP'); render(); }
};
document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT') return; const fn = ACT[el.dataset.act] || (typeof GACT !== 'undefined' && GACT[el.dataset.act]); if (fn) { e.preventDefault(); fn(el); } });
document.addEventListener('change', e => { const el = e.target, fn = el.dataset && CHG[el.dataset.act]; if (fn) fn(el); });
document.addEventListener('submit', e => { e.preventDefault(); const fn = SUB[e.target.id] || (typeof GSUB !== 'undefined' && GSUB[e.target.id]); if (fn) fn(e.target); });
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'ed') { D.code['w' + aw] = el.value; saveSoon('code'); }
  if (typeof gameInput === 'function') gameInput(e);
});
let edEsc = false;
function insertText(ta, text) { ta.focus(); let done = false; try { done = document.execCommand('insertText', false, text); } catch (e) {} if (!done) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }
document.addEventListener('keydown', e => {
  const el = e.target;
  if (el.id === 'ed') {
    if (e.key === 'Escape') { edEsc = true; return; }
    if (e.key === 'Tab' && !edEsc && !e.shiftKey) { e.preventDefault(); insertText(el, '    '); return; }
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) { const before = el.value.slice(0, el.selectionStart), line = before.slice(before.lastIndexOf('\n') + 1), ind = (line.match(/^ */) || [''])[0]; e.preventDefault(); insertText(el, '\n' + ind + (/:\s*$/.test(line) ? '    ' : '')); return; }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runEditor(); return; }
    edEsc = false; return;
  }
  if (el.dataset && el.dataset.gap && e.key === 'Enter') { e.preventDefault(); const [k, i] = el.dataset.gap.split('|'); const b = document.querySelector(`[data-act=gap][data-k="${k}"][data-i="${i}"]`); if (b) ACT.gap(b); return; }
  if (typeof gameKey === 'function' && gameKey(e)) return;
  if (view !== 'tarjetas' || !cur || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test((document.activeElement || {}).tagName || '')) return;
  if (!shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); shown = true; renderStage(); }
  else if (shown && /^[1-4]$/.test(e.key)) grade(+e.key - 1);
});
window.addEventListener('hashchange', route);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (view === 'progreso') render(); });
let lastDay = today(); setInterval(() => { if (today() !== lastDay) { lastDay = today(); Q = []; cur = null; if (typeof resetGames === 'function') resetGames(); if (!T.on && !busyView()) render(); } }, 60000);

/* ---------- instalación y uso sin conexión ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => { const nw = reg.installing; if (nw) nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) $('#update').hidden = false; }); });
  }).catch(() => {});
}

/* ---------- arranque ---------- */
loadLocal(); norm();
if (!D.main.start) { D.main.start = START_DEFAULT; }
save('main'); checkBadges();
route();
