/* Ruta v2: lógica de la app.
   Funciona sin cuentas ni servidores: los datos viven en este dispositivo (localStorage).
   Lo único externo es Python (Pyodide), que se descarga la primera vez que usas el editor. */
{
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
const shuffle = (a, seed) => { let n = seed || Date.now() % 2147483647 || 1; const r = () => (n = n * 16807 % 2147483647) / 2147483647; return a.map(x => [r(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]); };
const CHECK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const START_DEFAULT = '2026-12-03';

/* ---------- datos ---------- */
const DEF = {
  main: () => ({ v: 2, start: null, newPerDay: 5, days: {}, topics: {}, efset: [], reviews: [], ex: {}, task: {}, voice: '', rate: 0.9, lastBackup: null }),
  srs: () => ({ c: {} }), custom: () => ({ cards: [] }), code: () => ({})
};
const D = { main: DEF.main(), srs: DEF.srs(), custom: DEF.custom(), code: DEF.code() };
let view = 'hoy', pmode = 'diario', storeWarned = false, askedPersist = false;
function loadLocal() { try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('ruta:')) { const v = JSON.parse(localStorage.getItem(k)); if (v && typeof v === 'object') D[k.slice(5)] = v; } } } catch (e) {} }
function norm() {
  for (const k of Object.keys(DEF)) D[k] = Object.assign(DEF[k](), D[k] && typeof D[k] === 'object' ? D[k] : {});
  const m = D.main;
  for (const k of ['days', 'topics', 'ex', 'task']) if (!m[k] || typeof m[k] !== 'object' || Array.isArray(m[k])) m[k] = {};
  for (const k of ['efset', 'reviews']) if (!Array.isArray(m[k])) m[k] = [];
  if (!D.srs.c || typeof D.srs.c !== 'object') D.srs.c = {};
  if (!Array.isArray(D.custom.cards)) D.custom.cards = [];
}
function save(n) {
  try { localStorage.setItem('ruta:' + n, JSON.stringify(D[n])); }
  catch (e) { if (!storeWarned) { storeWarned = true; toast('No se pudo guardar en este navegador. Descarga un respaldo desde Progreso.'); } }
  if (!askedPersist && navigator.storage && navigator.storage.persist) { askedPersist = true; navigator.storage.persist().catch(() => {}); }
}
const saveT = {};
const saveSoon = n => { clearTimeout(saveT[n]); saveT[n] = setTimeout(() => save(n), 500); };
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800); }

/* ---------- plan ---------- */
const start = () => D.main.start || START_DEFAULT;
const mon = s => dn(s) - ((dow(s) + 6) % 7);
const weekOf = s => Math.floor((dn(s) - mon(start())) / 7) + 1;
const clampW = w => Math.min(Math.max(w, 1), NW);
const wk = w => WK[clampW(w) - 1];
const phaseOf = w => PH.find(p => w <= p.last) || PH[PH.length - 1];
const weekRange = w => { const a = mon(start()) + (w - 1) * 7; return [fromDn(a), fromDn(a + 6)]; };
const day = (t, mk) => { const d = D.main.days; if (!d[t] && mk) d[t] = {}; return d[t] || {}; };
const planned = b => b === 'a' ? 10 : DAYS[dow(today())].m;
function split(r) { let en = 0, sw = 0; if (r.a) en += r.a; if (r.b) { const tr = TRACK[r.bt] || 'mix'; if (tr === 'en') en += r.b; else if (tr === 'sw') sw += r.b; else { en += r.b / 2; sw += r.b / 2; } } return { en, sw }; }
const ok = r => !!(r && (r.a || r.b));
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
/* marca solo el paso del día que enlaza a esa actividad */
function autoStep(hash) {
  const t = today(), dt = DAYS[dow(t)]; let hit = false;
  dt.s.forEach((x, i) => { if (x[1] === hash) { const r = day(t, 1); r.s = r.s || {}; if (!r.s['b' + i]) { r.s['b' + i] = 1; hit = true; } } });
  if (hit) save('main');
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
  const t = today(), c = D.srs.c, w = Math.max(1, weekOf(t)), r = day(t);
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
  D.srs.c[cur.id] = nextState(was, g);
  if (g === 0) Q.push(cur);
  cur = Q.shift() || null; shown = false;
  if (!cur) { r.s = r.s || {}; r.s.a0 = 1; }
  save('srs'); save('main'); renderStage();
}
function addCard(deck, f, b, x) {
  const k = String(f).trim().toLowerCase();
  if (allCards().some(c => c.f.trim().toLowerCase() === k)) return false;
  D.custom.cards.push({ id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), deck, f: String(f).slice(0, 160), b: String(b).slice(0, 200), x: String(x || '').slice(0, 300), mine: 1 });
  save('custom'); return true;
}

/* ---------- voz: leer en voz alta y reconocer voz (del navegador) ---------- */
/* Ojo: si el dispositivo no tiene una voz en inglés, el navegador lee el inglés con su voz en español
   (la voz suena bien, pero la pronunciación sale en español). Por eso se espera a que carguen las voces,
   se usa siempre una voz en inglés y, si no hay ninguna, se avisa cómo instalarla. */
let voices = [], allVoices = [], voiceWait = null, warnedVoice = false;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const hasTTS = 'speechSynthesis' in window;
const isEnglish = v => /^en([-_]|$)|^eng/i.test(String(v.lang || '').trim());
function loadVoices() { try { allVoices = speechSynthesis.getVoices() || []; voices = allVoices.filter(isEnglish); } catch (e) { allVoices = []; voices = []; } }
let voicesSettled = false;
if (hasTTS) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (voices.length) voicesSettled = true; if (['progreso', 'practicar', 'aprender', 'tarjetas'].includes(view) && !SH) render(); }); } catch (e) {} setTimeout(() => { voicesSettled = true; if (noEnglishVoice() && ['progreso', 'practicar', 'aprender', 'tarjetas'].includes(view)) render(); }, 3000); }
/* La lista de voces llega tarde: en celulares puede venir vacía al inicio, y en Edge las voces en
   inglés llegan después de las voces en español del sistema. Se espera hasta 3 s la primera vez. */
function ensureVoices() {
  if (!hasTTS) return Promise.resolve();
  loadVoices(); if (voices.length || voicesSettled) return Promise.resolve();
  if (!voiceWait) voiceWait = new Promise(res => {
    const t0 = Date.now();
    const check = () => { loadVoices(); if (voices.length || Date.now() - t0 > 3000) { voicesSettled = true; res(); } else setTimeout(check, 150); };
    check();
  });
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
/* cómo instalar una voz en inglés según el dispositivo */
const ua = navigator.userAgent || '';
const voiceHelp = () => /iPhone|iPad|iPod/i.test(ua) ? 'En el iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Inglés, y descarga una voz (por ejemplo, Samantha). Luego cierra y vuelve a abrir Ruta.'
  : /Android/i.test(ua) ? 'En Android: abre los Ajustes del teléfono y busca "Texto a voz" (en Samsung está en Administración general → Idioma → Texto a voz). Elige como motor "Servicios de voz de Google", toca el engrane → Instalar datos de voz → English (United States) y descarga una voz. Luego cierra y vuelve a abrir Ruta.'
  : 'En Windows: Configuración → Hora e idioma → Voz → Agregar voces → English (United States). En Chrome también puedes usar la voz "Google US English". Luego recarga Ruta.';
const voiceNote = () => noEnglishVoice() ? `<p class="banner">Tu dispositivo no tiene una voz en inglés instalada, por eso las frases suenan con pronunciación en español. <a href="#progreso-voz">Cómo instalarla</a></p>` : '';
function stopSay() { try { speechSynthesis.cancel(); } catch (e) {} }
/* reconocimiento de voz en inglés; llama onText(texto, final) y onEnd(texto, error) una sola vez */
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
/* grabar y escuchar tu voz, para navegadores sin reconocimiento */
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
/* comparar palabras */
const expand = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would');
const words = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s-]/g, ' ').replace(/(^|\s)['-]+|['-]+(\s|$)/g, ' ').split(/\s+/).filter(Boolean);
function lcs(a, b) {
  const n = a.length, m = b.length, T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; }
  return hit;
}
/* dictado: compara lo escrito con la frase original, palabra por palabra */
function diffTyped(target, typed) {
  const tw = String(target).split(/\s+/).filter(Boolean), tn = tw.map(w => words(w).join(' ')), hit = lcs(tn, words(typed));
  const good = tn.filter((w, i) => !w || hit[i]).length;
  return { html: tw.map((w, i) => `<span class="${!tn[i] || hit[i] ? 'w-ok' : 'w-miss'}">${esc(w)}</span>`).join(' '), score: tw.length ? Math.round(good / tw.length * 100) : 0 };
}
/* pronunciación: compara lo reconocido (con contracciones expandidas) */
function diffSpoken(target, heard) {
  const tw = words(expand(target)), hit = lcs(tw, words(expand(heard)));
  return { html: tw.map((w, i) => `<span class="${hit[i] ? 'w-ok' : 'w-miss'}">${esc(w)}</span>`).join(' '), score: tw.length ? Math.round(hit.filter(Boolean).length / tw.length * 100) : 0 };
}

/* ---------- Python en el navegador (Pyodide en un Web Worker) ---------- */
const PY = { w: null, ready: false, seq: 0, pending: null, timer: 0 };
function pyWorker() {
  if (PY.w) return PY.w;
  const w = new Worker('js/py-worker.js'); PY.w = w; PY.ready = false;
  w.onmessage = e => {
    const m = e.data;
    if (m.type === 'ready') { PY.ready = true; if (PY.pending) { PY.pending.onOut('', 'clear'); armTimer(); } return; }
    const p = PY.pending; if (!p || m.id !== p.id) return;
    if (m.type === 'out') p.onOut(m.text);
    else if (m.type === 'done') { clearTimeout(PY.timer); PY.pending = null; p.resolve(m); }
  };
  w.onerror = () => { const p = PY.pending; PY.pending = null; try { w.terminate(); } catch (e) {} PY.w = null; PY.ready = false; clearTimeout(PY.timer); if (p) p.resolve({ ok: false, out: '', error: 'No se pudo cargar Python. La primera vez necesitas internet; después funciona sin conexión.' }); };
  return w;
}
function armTimer() {
  clearTimeout(PY.timer);
  PY.timer = setTimeout(() => { const p = PY.pending; if (!p) return; try { PY.w.terminate(); } catch (e) {} PY.w = null; PY.ready = false; PY.pending = null; p.resolve({ ok: false, out: '', timeout: true, error: 'Tiempo agotado (10 segundos). ¿Hay un bucle infinito? Python se reinició.' }); }, 10000);
}
function runPy(code, stdin, test, onOut) {
  return new Promise(resolve => {
    if (PY.pending) { resolve({ ok: false, out: '', error: 'Espera a que termine la ejecución anterior.' }); return; }
    const w = pyWorker(), id = ++PY.seq;
    PY.pending = { id, resolve, onOut: onOut || (() => {}) };
    if (PY.ready) armTimer(); else PY.pending.onOut('Cargando Python… (la primera vez descarga unos 10 MB)\n', 'loading');
    w.postMessage({ id, code, stdin: stdin || '', test: test || '' });
  });
}

/* ---------- temporizador ---------- */
const T = { on: false, run: false, key: '', end: 0, left: 0, acc: 0, t0: 0, rang: false, iv: 0 }; let AC = null;
function beep() { try { if (!AC) return; const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 880; g.gain.value = .08; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + .35); } catch (e) {} }
const elapsed = () => T.acc + (T.run ? Date.now() - T.t0 : 0);
function startTimer(b) {
  if (T.on && T.key === b) { pauseTimer(); return; }
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume && AC.resume(); } catch (e) {}
  const ms = planned(b) * 60000; Object.assign(T, { on: true, run: true, key: b, left: ms, end: Date.now() + ms, acc: 0, t0: Date.now(), rang: false });
  clearInterval(T.iv); T.iv = setInterval(tick, 500); tick(); if (view === 'hoy') render();
}
function pauseTimer() { if (!T.on) return; if (T.run) { T.left = T.end - Date.now(); T.acc += Date.now() - T.t0; T.run = false; } else { T.end = Date.now() + T.left; T.t0 = Date.now(); T.run = true; } tick(); if (view === 'hoy') render(); }
function stopTimer() { clearInterval(T.iv); T.on = false; T.run = false; T.key = ''; $('#tbar').hidden = true; if (view === 'hoy') render(); }
function tick() {
  $('#tbar').hidden = false; const rem = T.run ? T.end - Date.now() : T.left, s = Math.max(0, Math.ceil(rem / 1000));
  $('#ttime').textContent = Math.floor(s / 60) + ':' + pad(s % 60);
  $('#tlabel').textContent = rem <= 0 ? 'Tiempo cumplido: marca el bloque como completado' : (T.key === 'a' ? 'Bloque A · Inglés diario' : 'Bloque B · ' + DAYS[dow(today())].t) + (T.run ? '' : ' · en pausa');
  $('#tpause').textContent = T.run ? 'Pausar' : 'Seguir';
  if (rem <= 0 && !T.rang) { T.rang = true; beep(); setTimeout(beep, 450); }
}
function complete(b) {
  if (!b) return; const t = today(), r = day(t, 1);
  if (r[b]) { delete r[b]; if (b === 'b') delete r.bt; save('main'); render(); return; }
  const el = T.on && T.key === b ? elapsed() : 0;
  r[b] = el >= 60000 ? Math.round(el / 60000) : planned(b); if (b === 'b') r.bt = DAYS[dow(t)].k;
  if (T.on && T.key === b) stopTimer();
  save('main'); render();
  toast(r.a && (r.b || r.mm) ? 'Día cumplido. Nos vemos mañana.' : 'Bloque completado');
}

/* ---------- escucha y repite (desde Hoy) ---------- */
let SH = null;
function shadowList() {
  const L = RUTA.W[clampW(weekOf(today()))], fromWeek = L && L.en && L.en.ex ? L.en.ex.map(x => x[0]) : [];
  const c = D.srs.c, seen = allCards().filter(k => k.deck !== 'py' && c[k.id] && k.x).map(k => k.x);
  return shuffle(fromWeek, dn(today())).slice(0, 3).concat(shuffle(seen.length ? seen : BASE.filter(k => k.deck === 'en').map(k => k.x), dn(today()) + 7).slice(0, 2));
}
async function shadow() {
  if (SH) return; const run = { stop: false }; SH = run; const list = shadowList(), sh = $('#sheet'); sh.hidden = false;
  if (!hasTTS) { $('#shst').textContent = 'Tu navegador no puede leer en voz alta: lee tú cada frase'; }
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

/* ---------- vistas ---------- */
const stop = (k, b, act, done) => `<li class="stop${done ? ' done' : ''}"><button class="dot" data-act="step" data-k="${k}" aria-pressed="${done}" aria-label="Marcar paso: ${esc(b)}">${done ? CHECK : ''}</button><div><b>${esc(b)}</b>${act || ''}</div></li>`;
function vHoy() {
  const t = today(), w = weekOf(t), wc = clampW(w), Wd = wk(w), ph = phaseOf(wc), r = day(t), s = r.s || {}, dt = DAYS[dow(t)], tr = TRACK[dt.k], st = stats(), info = pick('all');
  const p = t.split('-').map(Number);
  const col = tr === 'sw' ? 'var(--sw)' : tr === 'en' ? 'var(--en)' : 'var(--ink)';
  const topic = tr === 'sw' ? Wd.sw : tr === 'en' ? Wd.en : dt.k === 'bridge' ? Wd.sw : Wd.sw + ' · ' + Wd.en;
  const links = tr === 'sw' ? RES[ph.res] : tr === 'en' ? RES.en : dt.k === 'bridge' ? [['Videos en inglés: ' + Wd.q, 'https://www.youtube.com/results?search_query=' + encodeURIComponent(Wd.q)]] : [];
  const tl = b => T.on && T.key === b ? (T.run ? 'Pausar' : 'Seguir') : 'Iniciar ' + planned(b) + ':00';
  const block = (b, cls, c, badge, title, sub, top, steps, lk, done, faded) => `<article class="blk ${cls}${faded ? ' faded' : ''}" style="--c:${c}">
  <header><span class="badge">${badge}</span><div><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>${done ? `<span class="state">Hecho · ${done} min</span>` : ''}</header>
  ${top ? `<p class="topic">${esc(top)}</p>` : ''}
  <ol class="stops">${steps.map(x => stop(x[0], x[1], x[2], !!s[x[0]] || !!done)).join('')}</ol>
  ${lk.length ? `<p class="links">${lk.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('')}</p>` : ''}
  <footer><button class="btn" data-act="timer" data-b="${b}"${done ? ' disabled' : ''}>${tl(b)}</button><button class="btn ghost" data-act="done" data-b="${b}">${done ? 'Marcar pendiente' : 'Completar'}</button></footer></article>`;
  const A = block('a', '', 'var(--en)', 'A', 'Inglés diario', '10 min · todos los días', '', [
    ['a0', 'Tarjetas del día: ' + info.due.length + ' por repasar, ' + info.fresh.length + ' nuevas', '<a class="btn ghost sm" href="#tarjetas">Abrir tarjetas</a>'],
    ['a1', 'Escucha y repite 5 frases en voz alta, imitando ritmo y pronunciación', '<button class="btn ghost sm" data-act="shadow">Escuchar frases</button>']], [], r.a, false);
  const B = block('b', tr === 'mix' ? 'mix' : '', col, 'B', dt.t, dt.m + ' min' + (r.mm ? ' · opcional hoy (modo mínimo)' : ''), topic,
    dt.s.map((x, i) => ['b' + i, x[0], x[1] ? `<a class="btn ghost sm" href="${x[1]}">${x[2]}</a>` : '']), links, r.b, !!r.mm && !r.b);
  const note = w < 1 ? `<p class="banner">Tu plan empieza el ${fmt(start())}. Puedes adelantar las tarjetas y la primera lección.</p>` : w > NW ? `<p class="banner">Completaste las ${NW} semanas del plan. Revisa la lección de la semana 54 para elegir tu siguiente ruta.</p>` : '';
  const doneDay = r.a && (r.b || r.mm);
  return `<div class="vhead"><div><h1>${DIA[dow(t)]} ${p[2]} de ${MESL[p[1] - 1]}</h1><p class="meta">Semana ${wc} de ${NW} · Fase ${ph.i}: ${esc(ph.name)}</p></div>
  <div class="chips"><span class="chip">Consistencia ${st.cons}%</span><span class="chip">Racha ${st.streak} ${st.streak === 1 ? 'día' : 'días'}</span><button class="chip${r.mm ? ' on' : ''}" data-act="mm" aria-pressed="${!!r.mm}">Modo mínimo</button></div></div>
  ${note}${doneDay ? '<p class="banner">Día cumplido. Lo importante ahora: no fallar dos días seguidos.</p>' : ''}
  ${extrasHtml(w)}
  <div class="blocks">${A}${B}</div>`;
}
const extrasDue = w => { const ex = []; for (let k = 1; k <= Math.min(w, NW); k++) { if (WK[k - 1].x && (k === w || !D.main.topics['x' + k])) ex.push(k); } return ex; };
const extrasHtml = w => extrasDue(w).map(k => { const x = WK[k - 1].x; return `<label class="extra"><input type="checkbox" data-act="topic" data-k="x${k}"${D.main.topics['x' + k] ? ' checked' : ''}><span><b>${k === w ? 'Esta semana' : 'Pendiente de la semana ' + k}:</b> ${esc(x)}${/EF SET/.test(x) ? ' <a href="https://www.efset.org" target="_blank" rel="noopener">Abrir EF SET</a>' : ''}</span></label>`; }).join('');

/* --- Aprender --- */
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
  const foot = answered === qs.length ? `<div class="score"><span>Resultado: ${good} de ${qs.length}${good / qs.length >= 0.8 ? ' · tema dominado' : ' · repasa la lección y vuelve a intentarlo'}</span><button class="btn ghost sm" data-act="qreset" data-k="${key}">Reintentar</button></div>` : prev ? `<p class="meta">Tu último resultado: ${prev.s} de ${prev.n} (${fmt(prev.d)}).</p>` : '';
  return `<ol class="quiz" id="qz-${key}">${items}</ol>${foot}`;
}
function refreshQuiz(key) {
  const [w, tr] = [parseInt(key, 10), key.replace(/^\d+/, '')], L = RUTA.W[w]; if (!L) return;
  const box = $('#qbox-' + key); if (box) box.innerHTML = quizHtml(key, L[tr].q);
}
function answer(key, i, v, okk) {
  const w = parseInt(key, 10), tr = key.replace(/^\d+/, ''), qs = RUTA.W[w][tr].q;
  QZ[key] = QZ[key] || {}; if (QZ[key][i]) return; QZ[key][i] = { ok: okk, v };
  if (Object.keys(QZ[key]).length === qs.length) {
    const good = Object.values(QZ[key]).filter(x => x.ok).length, prev = D.main.ex[key];
    D.main.ex[key] = { s: good, n: qs.length, d: today(), best: Math.max(good, prev && prev.best || 0) };
    if (good / qs.length >= 0.8) D.main.topics[(tr === 'en' ? 'e' : 's') + w] = 1;
    save('main'); if (w === clampW(weekOf(today()))) autoStep(tr === 'en' ? '#aprender-en' : '#aprender-sw');
    toast(good / qs.length >= 0.8 ? '¡Muy bien! ' + good + ' de ' + qs.length : good + ' de ' + qs.length + ': repasa y reintenta');
  }
  refreshQuiz(key);
}
const normGap = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/[.!?,;:]+$/, '').trim();
function vAprender() {
  const cw = clampW(weekOf(today())); if (aw == null) aw = cw;
  const L = RUTA.W[aw] || {}, Wd = wk(aw), ph = phaseOf(aw), t = L[atr] || { b: [] }, key = aw + atr;
  const head = `<div class="vhead"><div><h1>Aprender</h1><p class="meta">Semana ${aw} de ${NW} · Fase ${ph.i}: ${esc(ph.name)}${aw === cw ? ' · esta semana' : ''}</p></div>
  <div class="weeknav"><button class="btn ghost sm" data-act="wk" data-d="-1" aria-label="Semana anterior"${aw <= 1 ? ' disabled' : ''}>‹</button><span class="chip">Semana ${aw}</span><button class="btn ghost sm" data-act="wk" data-d="1" aria-label="Semana siguiente"${aw >= NW ? ' disabled' : ''}>›</button>${aw !== cw ? '<button class="btn ghost sm" data-act="wk" data-d="0">Ir a esta semana</button>' : ''}</div></div>
  <div class="seg" role="tablist">${[['en', 'Inglés'], ['sw', 'Software']].map(([k, l]) => `<button role="tab" aria-selected="${atr === k}" class="${atr === k ? 'on' : ''}" data-act="atr" data-t="${k}">${l}</button>`).join('')}</div>`;
  const prev = D.main.ex[key];
  let body = `<section class="lsec"><h3>Lección</h3><div class="prose">${md(t.b)}</div></section>`;
  if (atr === 'en') {
    body += `<section class="lsec"><h3>Ejemplos</h3>${voiceNote()}<ul class="exl">${(t.ex || []).map((x, i) => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span><span class="acts"><button class="btn ghost sm" data-act="say" data-say="${esc(x[0])}" aria-label="Escuchar">Escuchar</button><button class="btn ghost sm" data-act="excard" data-i="${i}" aria-label="Agregar a tarjetas">+ Tarjeta</button></span></li>`).join('')}</ul>
    <div class="row"><a class="btn ghost sm" href="#practicar-pronunciar">Practicar pronunciación</a><a class="btn ghost sm" href="#practicar-hablar">Responder preguntas en voz alta</a></div></section>`;
  } else if (t.c) {
    const runnable = !t.cl;
    body += `<section class="lsec"><h3>Ejemplo de código</h3><pre class="code">${esc(t.c)}</pre>${runnable ? `<div class="row"><button class="btn sm" data-act="runex">Ejecutar ejemplo</button>${t.ci ? `<span class="meta">Entradas: ${esc(t.ci.replace(/\n/g, ' · '))}</span>` : ''}</div><pre class="console hidden" id="excon" aria-live="polite"></pre>` : '<p class="meta">Este ejemplo se ejecuta en la terminal de tu PC, no en la app.</p>'}</section>`;
  }
  body += `<section class="lsec"><h3>Ejercicios</h3><div id="qbox-${key}">${quizHtml(key, t.q || [])}</div></section>`;
  if (atr === 'sw') {
    const task = t.task, saved = D.code['w' + aw], starter = task ? task.s : (t.c && !t.cl ? t.c : '# Escribe aquí tu código\n');
    const stdin = task ? (task.cases && task.cases[0] && task.cases[0].i) || '' : (t.ci || '');
    const passed = D.main.task[aw];
    body += `<section class="lsec" id="reto"><h3>${task ? 'Reto de código' : 'Editor de Python'}${passed ? ' · superado' : ''}</h3>
    ${task ? `<p class="task">${esc(task.p)}</p>` : '<p class="meta">Practica libremente: modifica el ejemplo o escribe tu propio programa.</p>'}
    <label for="ed">Tu código <span class="meta">(Tab agrega 4 espacios; Esc y luego Tab para salir del editor)</span></label>
    <textarea id="ed" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="10">${esc(saved != null ? saved : starter)}</textarea>
    <label for="stdin">Entradas: una línea por cada input()</label>
    <textarea id="stdin" class="stdin" rows="2" spellcheck="false">${esc(stdin)}</textarea>
    <div class="row"><button class="btn" data-act="run">Ejecutar</button>${task ? '<button class="btn" data-act="check">Comprobar reto</button>' : ''}<button class="btn ghost" data-act="edreset">Volver al código inicial</button></div>
    <pre id="con" class="console" aria-live="polite"><span class="dim">La salida de tu programa aparece aquí.</span></pre>
    <ul id="cases" class="cases"></ul></section>`;
  }
  const c = atr === 'en' ? 'var(--en)' : 'var(--sw)';
  return head + `<article class="lesson" style="--c:${c}"><header><h2>${esc(atr === 'en' ? Wd.en : Wd.sw)}</h2><p>${atr === 'en' ? 'Inglés' : 'Software'} · semana ${aw}${prev ? ' · ejercicios: ' + prev.s + ' de ' + prev.n : ''}</p></header>${body}</article>`;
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
      const exp = c.o != null ? c.o : c.l, got = c.o != null ? out : (lines[lines.length - 1] || '');
      res.push(good ? ['ok', 'Prueba ' + (i + 1) + (c.i ? ' (entradas: ' + c.i.replace(/\n/g, ', ') + ')' : '') + ': correcta'] : ['bad', 'Prueba ' + (i + 1) + (c.i ? ' (entradas: ' + c.i.replace(/\n/g, ', ') + ')' : '') + ': se esperaba\n' + exp + '\ny salió\n' + (r.error ? friendly(r.error) : got || '(nada)')]);
      if (i === 0) { con.innerHTML = ''; conWrite(con, r.out || ''); if (r.error) conWrite(con, friendly(r.error), 'err'); }
    }
  }
  list.innerHTML = res.map(([k, m]) => `<li class="${k}" style="white-space:pre-wrap">${k === 'ok' ? '✓ ' : '✗ '}${esc(m)}</li>`).join('');
  if (all) {
    const first = !D.main.task[aw]; D.main.task[aw] = today(); save('main');
    if (aw === clampW(weekOf(today()))) autoStep('#aprender-reto');
    conWrite(con, '\n¡Reto superado!', 'okt'); if (first) toast('¡Reto superado!');
  }
}
async function runExample() {
  const L = RUTA.W[aw], t = L && L.sw, con = $('#excon'); if (!t || !con) return;
  con.classList.remove('hidden'); con.innerHTML = '';
  const r = await runPy(t.c, t.ci || '', '', (txt, kind) => { if (kind === 'clear') con.innerHTML = ''; else conWrite(con, txt, kind === 'loading' ? 'dim' : ''); });
  if (r.error) conWrite(con, friendly(r.error), 'err');
}

/* --- Tarjetas --- */
function stageHtml() {
  const r = day(today());
  if (!cur) return `<div class="fc" style="--c:var(--ink)"><p class="front">Listo por hoy</p><p>Repasaste ${r.rv || 0} ${r.rv === 1 ? 'tarjeta' : 'tarjetas'} hoy. Cada tarjeta vuelve justo antes de que la olvides.</p><button class="btn" data-act="more">Aprender 5 nuevas más</button></div>`;
  const isEn = cur.deck !== 'py', s = D.srs.c[cur.id];
  const G = [['Otra vez', 'var(--en)'], ['Difícil', 'var(--mute)'], ['Bien', 'var(--sw)'], ['Fácil', 'var(--ink)']];
  return `<article class="fc${isEn ? '' : ' py'}" style="--c:${DCOL[cur.deck]}"><div class="fch"><span class="deck">${DECK[cur.deck]}${cur.mine ? ' · tuya' : ''}${s ? '' : ' · nueva'}</span><span>${Q.length + 1} en cola</span></div>
  <p class="front">${esc(cur.f)}</p>${isEn && hasTTS ? `<button class="btn ghost sm" data-act="say" data-say="${esc(cur.f)}">Escuchar</button>` : ''}
  ${shown ? `<div class="back">${esc(cur.b)}</div>${cur.x ? (isEn ? `<p class="ex">${esc(cur.x)} ${hasTTS ? `<button class="lnk" data-act="say" data-say="${esc(cur.x)}">Escuchar frase</button>` : ''}</p>` : `<pre class="code">${esc(cur.x)}</pre>`) : ''}` : ''}</article>
  ${shown ? `<div class="grades">${G.map(([l, c], g) => `<button data-act="grade" data-g="${g}" style="--g:${c}">${l}<small>${ivl(nextState(s, g).i)}</small></button>`).join('')}</div>` : '<button class="btn big" data-act="reveal">Mostrar respuesta</button>'}
  <p class="hint">Atajos: Espacio muestra la respuesta; 1 a 4 califica.</p>`;
}
function renderStage() { const el = $('#stage'); if (el) el.innerHTML = stageHtml(); else render(); }
function vTarjetas() {
  if (!cur && !Q.length) buildQ();
  const info = pick('all'), seen = Object.keys(D.srs.c).length, mine = D.custom.cards, Wd = wk(weekOf(today()));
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
  <div class="panel"><h2>Frases de la lección</h2><p class="meta">Agrega como tarjetas las frases de ejemplo de la lección de inglés de esta semana (${esc(Wd.en)}).</p><div class="row"><button class="btn" data-act="weekcards">Agregar frases de la semana</button></div></div></div>
  <details class="panel"><summary>Mis tarjetas (${mine.length})</summary>${mine.length ? `<ul class="mine">${mine.slice().reverse().map(k => `<li><span><b>${esc(k.f)}</b> · ${esc(k.b)} <small class="meta">${DECK[k.deck] || ''}</small></span><button class="lnk" data-act="delcard" data-id="${esc(k.id)}">Borrar</button></li>`).join('')}</ul>` : '<p class="meta">Todavía no agregas tarjetas propias.</p>'}</details>`;
}

/* --- Practicar --- */
const PMODES = ['diario', 'dictado', 'pronunciar', 'hablar'];
const PR = { dic: null, pro: null, hab: null };
function sentencePool() {
  const w = clampW(weekOf(today())), out = [];
  for (let k = w; k >= Math.max(1, w - 2); k--) { const L = RUTA.W[k]; if (L && L.en.ex) L.en.ex.forEach(x => out.push({ en: x[0], es: x[1] })); }
  const c = D.srs.c; allCards().filter(k => k.deck !== 'py' && c[k.id] && k.x && /^[A-Za-z]/.test(k.x)).forEach(k => out.push({ en: k.x, es: '' }));
  return shuffle(out);
}
function vPracticar() {
  const t = today(), w = clampW(weekOf(t)), Wd = wk(w);
  const seg = `<div class="seg" role="tablist">${[['diario', 'Diario'], ['dictado', 'Dictado'], ['pronunciar', 'Pronunciar'], ['hablar', 'Hablar']].map(([k, l]) => `<button role="tab" aria-selected="${pmode === k}" class="${pmode === k ? 'on' : ''}" data-act="mode" data-m="${k}">${l}</button>`).join('')}</div>`;
  const head = `<div class="vhead"><div><h1>Practicar inglés</h1><p class="meta">Tema de la semana: ${esc(Wd.en)}</p></div></div>`;
  const noTTS = hasTTS ? voiceNote() : '<p class="banner">Tu navegador no puede leer en voz alta. Prueba con Chrome, Edge o Safari.</p>';
  if (pmode === 'dictado') {
    const S = PR.dic || (PR.dic = { list: sentencePool(), i: 0, res: null, n: 0, sum: 0 }), it = S.list[S.i % S.list.length];
    return head + seg + noTTS + `<section class="pcard"><p class="lab">Dictado · frase ${S.i + 1}${S.n ? ` · promedio ${Math.round(S.sum / S.n)}%` : ''}</p>
    <p class="meta">Escucha la frase y escríbela tal como la oyes.</p>
    <div class="row" style="margin:0"><button class="btn" data-act="dplay">Escuchar</button><button class="btn ghost" data-act="dslow">Lento</button></div>
    <label for="dtext">Lo que escuchaste</label><input id="dtext" autocomplete="off" autocapitalize="off" spellcheck="false"${S.res ? ' disabled' : ''} value="${S.res ? esc(S.res.typed) : ''}">
    ${S.res ? `<p class="diff">${S.res.html}</p><p><b>${S.res.score}%</b>${it.es ? ' · ' + esc(it.es) : ''}</p><div class="row"><button class="btn" data-act="dnext">Siguiente frase</button></div>` : '<div class="row"><button class="btn" data-act="dcheck">Revisar</button><button class="btn ghost" data-act="dshow">No la entiendo: mostrar</button></div>'}</section>`;
  }
  if (pmode === 'pronunciar') {
    const S = PR.pro || (PR.pro = { list: sentencePool(), i: 0, heard: '', res: null, audio: null, n: 0 }), it = S.list[S.i % S.list.length];
    const rec = REC || MR;
    const speak = SR ? `<button class="btn${rec ? ' rec' : ''}" data-act="pspeak">${rec ? 'Detener' : 'Hablar'}</button>` : canRecord ? `<button class="btn${rec ? ' rec' : ''}" data-act="precord">${rec ? 'Detener grabación' : 'Grabar mi voz'}</button>` : '';
    return head + seg + noTTS + `<section class="pcard"><p class="lab">Pronunciación · frase ${S.i + 1}</p><p class="say">${esc(it.en)}</p>${it.es ? `<p class="meta">${esc(it.es)}</p>` : ''}
    <div class="row" style="margin:0"><button class="btn ghost" data-act="pplay">Escuchar modelo</button><button class="btn ghost" data-act="pslow">Lento</button>${speak}</div>
    ${!SR ? '<p class="meta">Tu navegador no reconoce voz (funciona en Chrome y Edge con internet). Puedes grabarte y comparar con el modelo.</p>' : ''}
    ${S.heard || REC ? `<p class="heard">${S.heard ? 'Escuché: “' + esc(S.heard) + '”' : 'Escuchando…'}</p>` : ''}${S.res ? `<p class="diff">${S.res.html}</p><p><b>${S.res.score}%</b> de las palabras reconocidas${S.res.score >= 80 ? ' · ¡muy bien!' : ' · escucha el modelo y repite'}</p>` : ''}
    ${S.audio ? `<audio controls src="${S.audio}"></audio>` : ''}
    <div class="row"><button class="btn ghost" data-act="pnext">Siguiente frase</button></div></section>`;
  }
  if (pmode === 'hablar') {
    const L = RUTA.W[w], base = (L && L.en.talk) || [];
    const S = PR.hab || (PR.hab = { list: base.slice(), i: 0, heard: '', model: false, audio: null, review: false });
    const it = S.list[S.i % S.list.length] || ['Tell me about yourself.', "I'm a software engineer."];
    const rec = REC || MR;
    const speak = SR ? `<button class="btn${rec ? ' rec' : ''}" data-act="hspeak">${rec ? 'Detener' : 'Responder hablando'}</button>` : canRecord ? `<button class="btn${rec ? ' rec' : ''}" data-act="hrecord">${rec ? 'Detener grabación' : 'Grabar mi respuesta'}</button>` : '';
    return head + seg + noTTS + `<section class="pcard"><p class="lab">Pregunta ${S.i % S.list.length + 1} de ${S.list.length}${S.review ? ' · repaso de semanas anteriores' : ' · esta semana'}</p><p class="say">${esc(it[0])}</p>
    <div class="row" style="margin:0"><button class="btn ghost" data-act="hplay">Escuchar pregunta</button>${speak}</div>
    <p class="meta">Responde en voz alta con 2 o 3 oraciones completas. Después compara con la respuesta modelo.</p>
    ${S.heard || REC ? `<p class="heard">${S.heard ? 'Tu respuesta: “' + esc(S.heard) + '”' : 'Escuchando…'}</p>` : ''}${S.audio ? `<audio controls src="${S.audio}"></audio>` : ''}
    ${S.model ? `<p class="lab">Respuesta modelo</p><p><b>${esc(it[1])}</b></p><div class="row" style="margin:0"><button class="btn ghost sm" data-act="say" data-say="${esc(it[1])}">Escuchar modelo</button><button class="btn ghost sm" data-act="talkcard">+ Tarjeta</button></div>` : '<div class="row" style="margin:0"><button class="btn ghost" data-act="hmodel">Ver respuesta modelo</button></div>'}
    <div class="row"><button class="btn" data-act="hnext">Siguiente pregunta</button><button class="btn ghost" data-act="hreview">${S.review ? 'Solo esta semana' : 'Repasar semanas anteriores'}</button></div></section>`;
  }
  const P = PROMPTS[dn(t) % PROMPTS.length], months = Object.keys(D).filter(k => /^j\d{4}-\d{2}$/.test(k)).sort().reverse(), E = months.flatMap(k => (D[k].e || []).slice().reverse());
  const draft = (() => { try { return localStorage.getItem('ruta-draft') || ''; } catch (e) { return ''; } })();
  return head + seg + `<div class="grid2" style="margin-top:0"><section class="panel"><p class="lab">Pregunta de hoy</p><p class="prompt">${esc(P)}</p>${hasTTS ? `<button class="lnk" data-act="say" data-say="${esc(P)}">Escuchar pregunta</button>` : ''}
   <label for="jtext">Tu respuesta: 3 a 5 oraciones en inglés</label><textarea id="jtext" rows="7">${esc(draft)}</textarea>
   <p class="meta" id="jcount">${draft.trim() ? draft.trim().split(/\s+/).length : 0} palabras</p>
   <div class="row">${SR ? `<button class="btn ghost${REC ? ' rec' : ''}" data-act="jmic">${REC ? 'Detener dictado' : 'Dictar'}</button>` : ''}<button class="btn" data-act="jsave">Guardar entrada</button><button class="btn ghost" data-act="jcopy">Copiar para corregir con una IA</button></div></section>
   <section class="panel"><p class="lab">Antes de guardar, revisa</p><ul class="checklist"><li>¿Cada oración tiene sujeto y verbo? (I am, she works...)</li><li>¿Usaste -s con he / she / it en presente?</li><li>¿Usaste pasado para lo que ya pasó?</li><li>¿Empezaste con mayúscula y terminaste con punto?</li><li>¿Usaste algo del tema de la semana?</li></ul>
   <p class="meta">Para que te corrijan: copia tu texto con el botón y pégalo en cualquier asistente de IA, o usa <a href="https://writeandimprove.com" target="_blank" rel="noopener">Write & Improve</a> (gratis).</p></section></div>
  <details class="panel"><summary>Entradas anteriores (${E.length})</summary>${E.length ? E.map(e => `<div class="entry"><p class="lab">${fmt(e.d)} · ${esc(e.p)}</p><p>${esc(e.t)}</p></div>`).join('') : '<p class="meta">Aún no hay entradas.</p>'}</details>`;
}

/* --- Progreso --- */
const band = s => s <= 30 ? 'A1' : s <= 40 ? 'A2' : s <= 50 ? 'B1' : s <= 60 ? 'B2' : s <= 70 ? 'C1' : 'C2';
let deferredInstall = null, pendingRestore = null, openSettings = false;
const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
function mapHtml() {
  const t = today(), wc = clampW(weekOf(t)), cp = phaseOf(wc), tp = D.main.topics;
  const pct = p => { let n = 0; for (let k = p.first; k <= p.last; k++) { if (tp['s' + k]) n++; if (tp['e' + k]) n++; } return Math.round(n / (p.w * 2) * 100); };
  const range = p => { const a = fmtY(fromDn(Math.max(dn(start()), mon(start()) + (p.first - 1) * 7))), b = fmtY(weekRange(p.last)[1]); return a === b ? a : a + ' – ' + b; };
  const tk = (k, x) => `<label class="tk"><input type="checkbox" data-act="topic" data-k="${k}"${tp[k] ? ' checked' : ''}><span>${esc(x)}</span></label>`;
  const table = p => { let h = ''; for (let k = p.first; k <= p.last; k++) { const Wd = wk(k), rg = weekRange(k); h += `<tr class="${k === wc ? 'cur' : ''}"><td data-l="Semana"><b>${k}</b><small>${fmt(rg[0])} – ${fmt(rg[1])}</small></td><td data-l="Software">${tk('s' + k, Wd.sw)}</td><td data-l="Inglés">${tk('e' + k, Wd.en)}</td></tr>`; }
    return `<div class="scroll"><table class="stack"><thead><tr><th>Semana</th><th>Software</th><th>Inglés</th></tr></thead><tbody>${h}</tbody></table></div>`; };
  return `<section style="margin-top:28px"><div class="vhead" style="margin-bottom:6px"><div><h2>Tu ruta de ${NW} semanas</h2><p class="meta">Los temas se marcan solos al sacar 80% o más en los ejercicios; también puedes marcarlos a mano.</p></div>
  <p class="legend"><span><i style="background:var(--en)"></i>Inglés</span><span><i style="background:var(--sw)"></i>Software</span></p></div>
  <ol class="map">${PH.map(p => { const c = p.i < cp.i ? 'done' : p.i === cp.i ? 'now' : 'next'; return `<li class="st ${c}"><div class="rail" aria-hidden="true"><span class="ln en"></span><span class="ln sw"></span><span class="cap"></span></div><div class="lbl"><span class="ph">Fase ${p.i} · ${pct(p)}%</span><strong>${esc(p.name)}</strong><small>${range(p)}</small><p class="g en">${esc(p.en)}</p><p class="g sw">${esc(p.sw)}</p>${c === 'now' ? `<span class="here">Estás aquí · semana ${wc}</span>` : ''}</div></li>`; }).join('')}</ol>
  ${PH.map(p => `<details class="panel"${p.i === cp.i ? ' open' : ''}><summary>Fase ${p.i}: ${esc(p.name)} · semanas ${p.first} a ${p.last}</summary>${table(p)}</details>`).join('')}</section>`;
}
function vProgreso() {
  const s = stats(), t = today(), c = Object.values(D.srs.c), learned = c.filter(x => x.i >= 7).length;
  const sd = dn(start()), td = dn(t), last = mon(t); let first = mon(start());
  let cols = Math.floor((last - first) / 7) + 1; if (cols > 26) { first = last - 25 * 7; cols = 26; } const n = Math.max(cols, 12);
  let heat = '';
  for (let i = 0; i < n; i++) {
    const d0 = first + i * 7, ds = fromDn(d0), prev = i ? fromDn(d0 - 7) : '';
    heat += `<span class="mo" style="grid-row:1">${!i || ds.slice(5, 7) !== prev.slice(5, 7) ? MES[+ds.slice(5, 7) - 1] : ''}</span>`;
    for (let j = 0; j < 7; j++) { const di = d0 + j, k = fromDn(di), r = D.main.days[k]; const cl = di < sd ? 'pre' : di > td ? 'fut' : r && r.a && r.b ? 'l2' : ok(r) ? 'l1' : ''; heat += `<i class="${cl}${di === td ? ' t' : ''}" title="${fmt(k)}${r && ok(r) ? ' · ' + Math.round(split(r).en + split(r).sw) + ' min' : ''}"></i>`; }
  }
  const ef = D.main.efset.slice().sort((a, b) => a.d < b.d ? -1 : 1), lr = D.main.reviews.slice().reverse(), sun = dow(t) === 0;
  const exDone = Object.keys(D.main.ex).length, tasksDone = Object.keys(D.main.task).length, totalTasks = Object.values(RUTA.W).filter(L => L.sw && L.sw.task).length;
  const lb = D.main.lastBackup, lbDays = lb ? dn(t) - dn(lb) : null;
  const v = pickVoice();
  return `<div class="vhead"><div><h1>Tu progreso</h1><p class="meta">Desde el ${fmt(start())} de ${start().slice(0, 4)}</p></div></div>
  <div class="kpis"><div class="kpi"><b>${s.cons}%</b><span>Consistencia</span><small>${s.hit} de ${s.tot} días (últimos 30)</small></div>
  <div class="kpi"><b>${s.streak}</b><span>Racha</span><small>${s.streak === 1 ? 'día seguido' : 'días seguidos'}</small></div>
  <div class="kpi"><b>${s.wen + s.wsw} min</b><span>Esta semana</span><small>${s.wen} inglés · ${s.wsw} software</small></div>
  <div class="kpi"><b>${(s.all / 60).toFixed(1)} h</b><span>Tiempo total</span><small>Sin contar inmersión pasiva</small></div>
  <div class="kpi"><b>${learned}</b><span>Tarjetas aprendidas</span><small>${c.length} vistas · repaso a 7+ días</small></div>
  <div class="kpi"><b>${exDone}</b><span>Ejercicios hechos</span><small>de ${NW * 2} lecciones · retos ${tasksDone} de ${totalTasks}</small></div></div>
  <section><h2>Días cumplidos</h2><div class="heatwrap" style="margin-top:12px"><div class="days"><span></span>${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span>${d}</span>`).join('')}</div><div class="heat">${heat}</div></div>
  <p class="hl"><span><i style="background:var(--soft);border:1px solid var(--rule)"></i>Sin registro</span><span><i style="background:color-mix(in srgb,var(--ink) 35%,var(--bg))"></i>Un bloque</span><span><i style="background:var(--ink)"></i>Día completo</span></p></section>
  ${mapHtml()}
  <div class="grid2">
  <form id="ef" class="panel"><h2>Prueba EF SET</h2><p class="meta">Cada 3 meses. Resultado de 0 a 100.</p>
   ${ef.length ? ef.map(e => `<div class="efrow"><span>${fmt(e.d)} ${e.d.slice(0, 4)}</span><span class="bar"><i style="width:${Math.min(100, Math.max(0, +e.s))}%"></i></span><b>${+e.s} · ${band(+e.s)}</b><button type="button" class="lnk" data-act="efdel" data-d="${esc(e.d)}" data-s="${+e.s}">Borrar</button></div>`).join('') : '<p class="meta">Aún sin resultados. Haz tu primera prueba en <a href="https://www.efset.org" target="_blank" rel="noopener">efset.org</a>.</p>'}
   <div class="grid2" style="margin-top:8px;gap:10px"><div><label for="efd">Fecha</label><input type="date" id="efd" value="${t}" max="${t}"></div><div><label for="efs">Puntaje</label><input type="number" id="efs" min="1" max="100" required inputmode="numeric"></div></div>
   <div class="row"><button class="btn" type="submit">Guardar resultado</button></div></form>
  <form id="rv" class="panel"><h2>Revisión semanal</h2><p class="meta">${sun ? 'Hoy es domingo: toca revisión.' : 'Se hace el domingo.'}${lr[0] ? ' Última: ' + fmt(lr[0].d) + '.' : ''}</p>
   <label for="rv1">¿Qué salió bien esta semana?</label><textarea id="rv1" rows="2"></textarea>
   <label for="rv2">¿Qué te costó?</label><textarea id="rv2" rows="2"></textarea>
   <label for="rv3">¿Qué ajustas para la próxima?</label><textarea id="rv3" rows="2"></textarea>
   <div class="row"><button class="btn" type="submit">Guardar revisión</button></div>
   ${lr.length ? `<details><summary>Revisiones anteriores (${lr.length})</summary>${lr.map(x => `<div class="entry"><p class="lab">${fmt(x.d)}</p><p><b>Bien:</b> ${esc(x.good)}</p><p><b>Costó:</b> ${esc(x.hard)}</p><p><b>Ajuste:</b> ${esc(x.adj)}</p></div>`).join('')}</details>` : ''}</form></div>
  <details class="panel" id="ajustes"${pendingRestore || openSettings ? ' open' : ''}><summary>Ajustes, voz y respaldo</summary>
   <div class="grid2" style="margin-top:4px;gap:12px"><div><label for="cfgStart">Fecha de inicio del plan</label><input type="date" id="cfgStart" data-act="cfgstart" value="${start()}"></div>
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

function render() {
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.v === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#view').innerHTML = ({ hoy: vHoy, aprender: vAprender, tarjetas: vTarjetas, practicar: vPracticar, progreso: vProgreso })[view]();
  if (scrollTarget) { const el = document.getElementById(scrollTarget); scrollTarget = ''; if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
}
const VIEWS = ['hoy', 'aprender', 'tarjetas', 'practicar', 'progreso'];
function route() {
  const [v, sub] = location.hash.slice(1).split('-');
  const nv = VIEWS.includes(v) ? v : 'hoy';
  if (nv === 'aprender' && sub) { aw = null; if (sub === 'en' || sub === 'sw') atr = sub; if (sub === 'reto' || sub === 'editor') { atr = 'sw'; scrollTarget = 'reto'; } }
  if (nv === 'practicar' && PMODES.includes(sub)) pmode = sub;
  openSettings = nv === 'progreso' && sub === 'voz'; if (openSettings) scrollTarget = 'voz';
  if (nv === 'tarjetas') { Q = []; cur = null; }
  stopListen(); if (MR) MR.stop();
  if (nv !== view || !scrollTarget) window.scrollTo(0, 0);
  view = nv; render();
}

/* ---------- acciones ---------- */
const ACT = {
  step: el => { const r = day(today(), 1), k = el.dataset.k; r.s = r.s || {}; if (r.s[k]) delete r.s[k]; else r.s[k] = 1; save('main'); render(); },
  mm: () => { const r = day(today(), 1); r.mm = r.mm ? 0 : 1; save('main'); render(); },
  timer: el => startTimer(el.dataset.b), done: el => complete(el.dataset.b),
  tpause: () => pauseTimer(), tfinish: () => complete(T.key), tcancel: () => stopTimer(),
  shadow: () => shadow(), shstop: () => { if (SH) { SH.stop = true; SH = null; } stopSay(); $('#sheet').hidden = true; },
  reveal: () => { shown = true; renderStage(); }, grade: el => grade(+el.dataset.g),
  more: () => { const r = day(today(), 1); r.x = (r.x || 0) + 5; save('main'); buildQ(); renderStage(); },
  filt: el => { filt = el.dataset.f; buildQ(); render(); },
  say: el => { say(el.dataset.say); },
  /* aprender */
  wk: el => { const d = +el.dataset.d; aw = d === 0 ? clampW(weekOf(today())) : clampW(aw + d); render(); window.scrollTo(0, 0); },
  atr: el => { atr = el.dataset.t; render(); },
  opt: el => { const k = el.dataset.k, i = +el.dataset.i, o = +el.dataset.o, w = parseInt(k, 10), q = RUTA.W[w][k.replace(/^\d+/, '')].q[i]; answer(k, i, o, o === q[3]); },
  gap: el => { const k = el.dataset.k, i = +el.dataset.i, inp = document.getElementById('g-' + k + '-' + i), val = inp ? inp.value : ''; if (!val.trim()) { toast('Escribe tu respuesta'); return; } const w = parseInt(k, 10), q = RUTA.W[w][k.replace(/^\d+/, '')].q[i]; answer(k, i, val, q[2].some(a => normGap(a) === normGap(val))); },
  qreset: el => { delete QZ[el.dataset.k]; refreshQuiz(el.dataset.k); },
  excard: el => { const x = RUTA.W[aw].en.ex[+el.dataset.i]; toast(addCard('en', x[0], x[1], '') ? 'Tarjeta agregada' : 'Esa tarjeta ya existe'); },
  run: () => runEditor(), check: () => checkTask(), runex: () => runExample(),
  edreset: el => { const L = RUTA.W[aw].sw; if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.textContent = '¿Seguro? Toca otra vez'; setTimeout(() => { if (el.isConnected) { el.dataset.sure = ''; el.textContent = 'Volver al código inicial'; } }, 4000); return; } delete D.code['w' + aw]; save('code'); $('#ed').value = L.task ? L.task.s : (L.c && !L.cl ? L.c : ''); el.dataset.sure = ''; el.textContent = 'Volver al código inicial'; },
  /* tarjetas */
  weekcards: () => { const L = RUTA.W[clampW(weekOf(today()))]; let n = 0; (L.en.ex || []).forEach(x => { if (addCard('en', x[0], x[1], '')) n++; }); toast(n ? n + ' tarjetas agregadas' : 'Ya tenías esas frases'); Q = []; cur = null; render(); },
  delcard: el => { const id = el.dataset.id; D.custom.cards = D.custom.cards.filter(k => k.id !== id); if (D.srs.c[id]) { delete D.srs.c[id]; save('srs'); } save('custom'); Q = []; cur = null; render(); },
  /* practicar */
  mode: el => { pmode = el.dataset.m; stopListen(); location.hash = 'practicar-' + pmode; },
  dplay: () => { const S = PR.dic; say(S.list[S.i % S.list.length].en); }, dslow: () => { const S = PR.dic; say(S.list[S.i % S.list.length].en, 0.65); },
  dcheck: () => { const S = PR.dic, it = S.list[S.i % S.list.length], v = $('#dtext').value; if (!v.trim()) { toast('Escribe lo que escuchaste'); return; } const r = diffTyped(it.en, v); S.res = { ...r, typed: v }; S.n++; S.sum += r.score; const d = day(today(), 1); d.dic = (d.dic || 0) + 1; save('main'); if (d.dic >= 5) autoStep('#practicar-dictado'); render(); },
  dshow: () => { const S = PR.dic, it = S.list[S.i % S.list.length]; S.res = { ...diffTyped(it.en, ''), typed: '' }; S.n++; render(); },
  dnext: () => { const S = PR.dic; S.i++; S.res = null; render(); setTimeout(() => { const i = $('#dtext'); if (i) i.focus(); ACT.dplay(); }, 50); },
  pplay: () => { const S = PR.pro; say(S.list[S.i % S.list.length].en); }, pslow: () => { const S = PR.pro; say(S.list[S.i % S.list.length].en, 0.65); },
  pspeak: () => { if (REC) { stopListen(); return; } const S = PR.pro, it = S.list[S.i % S.list.length]; stopSay(); S.heard = ''; S.res = null;
    const okStart = listen({ onText: txt => { S.heard = txt; const h = $('.heard'); if (h) h.textContent = 'Escuché: “' + txt + '”'; }, onEnd: (txt, err) => { if (err && err !== 'aborted' && !txt) toast(micErr(err)); S.heard = txt; S.res = txt ? diffSpoken(it.en, txt) : null; if (txt) { S.n++; const d = day(today(), 1); d.pro = (d.pro || 0) + 1; save('main'); if (d.pro >= 5) autoStep('#practicar-pronunciar'); } if (view === 'practicar') render(); } });
    if (okStart) render(); },
  precord: () => { const S = PR.pro; recToggle(url => { S.audio = url; render(); }); if (MR) render(); },
  pnext: () => { const S = PR.pro; S.i++; S.heard = ''; S.res = null; S.audio = null; render(); },
  hplay: () => { const S = PR.hab; say(S.list[S.i % S.list.length][0]); },
  hspeak: () => { if (REC) { stopListen(); return; } const S = PR.hab; stopSay(); S.heard = '';
    const okStart = listen({ continuous: true, onText: txt => { S.heard = txt; const h = $('.heard'); if (h) h.textContent = 'Tu respuesta: “' + txt + '”'; }, onEnd: (txt, err) => { if (err && err !== 'aborted' && !txt) toast(micErr(err)); S.heard = txt; if (txt) { S.model = true; const d = day(today(), 1); d.hab = (d.hab || 0) + 1; save('main'); if (d.hab >= Math.min(3, S.list.length)) autoStep('#practicar-hablar'); } if (view === 'practicar') render(); } });
    if (okStart) render(); },
  hrecord: () => { const S = PR.hab; recToggle(url => { S.audio = url; S.model = true; const d = day(today(), 1); d.hab = (d.hab || 0) + 1; save('main'); if (d.hab >= Math.min(3, S.list.length)) autoStep('#practicar-hablar'); render(); }); },
  hmodel: () => { PR.hab.model = true; render(); },
  hnext: () => { const S = PR.hab; S.i++; S.heard = ''; S.model = false; S.audio = null; render(); setTimeout(() => ACT.hplay(), 50); },
  hreview: () => { const S = PR.hab, w = clampW(weekOf(today())); S.review = !S.review; S.i = 0; S.heard = ''; S.model = false; S.audio = null;
    if (S.review) { const all = []; for (let k = 1; k < w; k++) { const L = RUTA.W[k]; if (L && L.en.talk) all.push(...L.en.talk); } S.list = all.length ? shuffle(all) : (RUTA.W[w].en.talk || []).slice(); if (!all.length) toast('Aún no hay semanas anteriores'); } else S.list = (RUTA.W[w].en.talk || []).slice(); render(); },
  talkcard: () => { const S = PR.hab, it = S.list[S.i % S.list.length]; toast(addCard('en', it[0], it[1], '') ? 'Tarjeta agregada' : 'Esa tarjeta ya existe'); },
  jmic: () => { if (REC) { stopListen(); return; } const ta = $('#jtext'); const base = ta.value && !/\s$/.test(ta.value) ? ta.value + ' ' : ta.value;
    const okStart = listen({ continuous: true, onText: txt => { const t = $('#jtext'); if (t) { t.value = base + txt; try { localStorage.setItem('ruta-draft', t.value); } catch (e) {} } }, onEnd: (txt, err) => { if (err && err !== 'aborted' && !txt) toast(micErr(err)); if (view === 'practicar') render(); } });
    if (okStart) render(); },
  jsave: () => { const ta = $('#jtext'), text = ta.value.trim(); if (text.length < 3) { toast('Escribe algo primero'); return; }
    const t = today(), k = 'j' + t.slice(0, 7); D[k] = D[k] && Array.isArray(D[k].e) ? D[k] : { e: [] };
    D[k].e.push({ d: t, p: PROMPTS[dn(t) % PROMPTS.length], t: text.slice(0, 4000) }); save(k); try { localStorage.removeItem('ruta-draft'); } catch (e) {}
    autoStep('#practicar-diario'); toast('Entrada guardada'); render(); },
  jcopy: () => { const text = $('#jtext').value.trim(); if (!text) { toast('Escribe algo primero'); return; } const P = PROMPTS[dn(today()) % PROMPTS.length];
    const msg = 'Corrige mi texto en inglés. Mi nivel es A2. Muéstrame la versión corregida y explica en español cada error importante (máximo 4 puntos). Termina con un consejo corto.\n\nPregunta: ' + P + '\nMi texto: ' + text;
    copyText(msg, 'Copiado: pégalo en tu asistente de IA'); },
  /* progreso */
  efdel: el => { const i = D.main.efset.findIndex(e => e.d === el.dataset.d && +e.s === +el.dataset.s); if (i >= 0) { D.main.efset.splice(i, 1); save('main'); render(); } },
  install: () => { if (!deferredInstall) return; deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; render(); }); },
  backup: () => { const data = {}; Object.keys(D).forEach(k => { data[k] = D[k]; }); D.main.lastBackup = today(); save('main');
    const blob = new Blob([JSON.stringify({ app: 'ruta', v: 2, date: today(), data }, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'ruta-respaldo-' + today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast('Respaldo descargado'); render(); },
  restoreok: () => { const o = pendingRestore; if (!o) return; Object.keys(D).forEach(k => { if (!(k in o.data)) { delete D[k]; try { localStorage.removeItem('ruta:' + k); } catch (e) {} } });
    Object.keys(o.data).forEach(k => { if (/^(main|srs|custom|code|j\d{4}-\d{2})$/.test(k) && o.data[k] && typeof o.data[k] === 'object') { D[k] = o.data[k]; } }); norm(); Object.keys(D).forEach(save); pendingRestore = null; Q = []; cur = null; toast('Datos restaurados'); render(); },
  restorecancel: () => { pendingRestore = null; render(); },
  reload: () => location.reload()
};
function copyText(text, okMsg) {
  const fb = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); let okk = false; try { okk = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(okk ? okMsg : 'No se pudo copiar'); };
  try { navigator.clipboard.writeText(text).then(() => toast(okMsg), fb); } catch (e) { fb(); }
}
const CHG = {
  topic: el => { const k = el.dataset.k; if (el.checked) D.main.topics[k] = 1; else delete D.main.topics[k]; save('main'); },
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
    D.main.efset.push({ d, s }); const pend = extrasDue(weekOf(today())).find(k => /EF SET/.test(WK[k - 1].x) && !D.main.topics['x' + k]); if (pend) D.main.topics['x' + pend] = 1; save('main'); toast('Resultado guardado: ' + band(s)); render(); },
  rv: () => { const g = id => $('#' + id).value.trim().slice(0, 1000); if (!g('rv1') && !g('rv2') && !g('rv3')) { toast('Escribe al menos una respuesta'); return; } D.main.reviews.push({ d: today(), w: weekOf(today()), good: g('rv1'), hard: g('rv2'), adj: g('rv3') }); save('main'); toast('Revisión guardada'); render(); }
};
document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT') return; const fn = ACT[el.dataset.act]; if (fn) { e.preventDefault(); fn(el); } });
document.addEventListener('change', e => { const el = e.target, fn = el.dataset && CHG[el.dataset.act]; if (fn) fn(el); });
document.addEventListener('submit', e => { e.preventDefault(); const fn = SUB[e.target.id]; if (fn) fn(e.target); });
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'jtext') { try { localStorage.setItem('ruta-draft', el.value); } catch (er) {} const c = $('#jcount'); if (c) { const n = el.value.trim() ? el.value.trim().split(/\s+/).length : 0; c.textContent = n + (n === 1 ? ' palabra' : ' palabras'); } }
  if (el.id === 'ed') { D.code['w' + aw] = el.value; saveSoon('code'); }
});
let edEsc = false;
function insertText(ta, text) { ta.focus(); let done = false; try { done = document.execCommand('insertText', false, text); } catch (e) {} if (!done) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }
document.addEventListener('keydown', e => {
  const el = e.target;
  if (el.id === 'ed') {
    if (e.key === 'Escape') { edEsc = true; return; }
    if (e.key === 'Tab' && !edEsc && !e.shiftKey) { e.preventDefault(); insertText(el, '    '); return; }
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      const before = el.value.slice(0, el.selectionStart), line = before.slice(before.lastIndexOf('\n') + 1), ind = (line.match(/^ */) || [''])[0];
      e.preventDefault(); insertText(el, '\n' + ind + (/:\s*$/.test(line) ? '    ' : '')); return;
    }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runEditor(); return; }
    edEsc = false; return;
  }
  if (el.dataset && el.dataset.gap && e.key === 'Enter') { e.preventDefault(); const [k, i] = el.dataset.gap.split('|'); const b = document.querySelector(`[data-act=gap][data-k="${k}"][data-i="${i}"]`); if (b) ACT.gap(b); return; }
  if (el.id === 'dtext' && e.key === 'Enter') { e.preventDefault(); ACT.dcheck(); return; }
  if (view !== 'tarjetas' || !cur || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test((document.activeElement || {}).tagName || '')) return;
  if (!shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); shown = true; renderStage(); }
  else if (shown && /^[1-4]$/.test(e.key)) grade(+e.key - 1);
});
window.addEventListener('hashchange', route);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (view === 'progreso') render(); });
let lastDay = today(); setInterval(() => { if (today() !== lastDay) { lastDay = today(); Q = []; cur = null; PR.dic = PR.pro = PR.hab = null; if (!T.on) render(); } }, 60000);

/* ---------- instalación y uso sin conexión ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => { const nw = reg.installing; if (nw) nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) $('#update').hidden = false; }); });
  }).catch(() => {});
}

/* ---------- arranque ---------- */
loadLocal(); norm();
if (!D.main.start) { D.main.start = START_DEFAULT; save('main'); }
route();
}
