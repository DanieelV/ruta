/* Ruta: actividades para practicar jugando.
   Este archivo se carga antes que app.js: aquí solo se definen funciones; las de app.js
   (esc, D, save, say, curUnit...) se usan cuando la persona ya está usando la app. */

const ACTS = [
  { id: 'crucigrama', n: 'Crucigrama', d: 'Palabras en inglés con pistas en español.', g: 'en' },
  { id: 'sopa', n: 'Sopa de letras', d: 'Encuentra las palabras en inglés escondidas.', g: 'en' },
  { id: 'frase', n: 'Ordena la frase', d: 'Arma oraciones de tus lecciones palabra por palabra.', g: 'en' },
  { id: 'memorama', n: 'Memorama', d: 'Encuentra las parejas inglés–español.', g: 'en' },
  { id: 'palabra', n: 'Adivina la palabra', d: 'Descubre la palabra letra por letra, con una pista.', g: 'en' },
  { id: 'escucha', n: 'Escucha y elige', d: 'Oye una palabra en inglés y elige cuál es.', g: 'en', tts: 1 },
  { id: 'contrarreloj', n: 'Contrarreloj', d: '¿Cuántas palabras traduces en 60 segundos?', g: 'en' },
  { id: 'video', n: 'Video en inglés', d: 'Mira un video corto del tema y guarda 3 palabras nuevas.', g: 'en' },
  { id: 'dictado', n: 'Dictado', d: 'Escucha una frase y escríbela tal como la oyes.', g: 'voz', tts: 1 },
  { id: 'pronunciar', n: 'Pronunciar', d: 'Lee en voz alta y la app compara palabra por palabra.', g: 'voz' },
  { id: 'hablar', n: 'Hablar', d: 'Responde en voz alta preguntas de tu unidad.', g: 'voz' },
  { id: 'diario', n: 'Diario', d: 'Escribe 3 a 5 oraciones en inglés.', g: 'voz' },
  { id: 'parsons', n: 'Ordena el código', d: 'Pon en orden las líneas de un programa.', g: 'sw' },
  { id: 'completa', n: 'Completa el código', d: 'Elige la palabra que falta en el programa.', g: 'sw' },
  { id: 'salida', n: '¿Qué imprime?', d: 'Lee el código y adivina qué muestra.', g: 'sw' },
  { id: 'videosw', n: 'Video de programación', d: 'Mira un video del tema de software (en inglés).', g: 'sw' },
  { id: 'retos', n: 'Retos pendientes', d: 'Los retos de código que dejaste para después.', g: 'sw' },
  { id: 'repaso', n: 'Repaso de lecciones', d: 'Preguntas al azar de lecciones que ya terminaste.', g: 'mix' }
];
const ACT_BY = Object.fromEntries(ACTS.map(a => [a.id, a]));
const ACT_ROT = ['crucigrama', 'video', 'parsons', 'sopa', 'frase', 'salida', 'memorama', 'contrarreloj', 'completa', 'palabra', 'videosw', 'escucha', 'repaso'];
function todayAct() { const list = ACT_ROT.filter(id => !(ACT_BY[id].tts && !hasTTS)); return list[dn(today()) % list.length]; }
let gid = '';
const G = {};
const GT = { iv: 0, to: 0 };
function gameRoute(sub) { gid = ACT_BY[sub] ? sub : ''; if (gid && G[gid] && G[gid].fin) delete G[gid]; }
function resetGames() { Object.keys(G).forEach(k => delete G[k]); }
function stopGameTimers() { clearInterval(GT.iv); clearTimeout(GT.to); if (G.contrarreloj && G.contrarreloj.run) G.contrarreloj.run = false; }
function finishAct(id, track, score) {
  const r = day(today(), 1), mins = T.on && T.key === 'c' ? Math.max(1, Math.round(elapsed() / 60000)) : 10;
  r.c = Math.min(90, (r.c || 0) + mins); r.ct = track; if (T.on && T.key === 'c') stopTimer(true);
  D.main.acts[id] = (D.main.acts[id] || 0) + 1;
  if (score != null) D.main.best[id] = Math.max(D.main.best[id] || 0, score);
  addXP(20); save('main'); checkBadges(); toast('¡Actividad completada! +20 XP');
}

/* ---------- material para las actividades: solo lo que ya viste ---------- */
function vocab(min) {
  min = min || 14;
  const c = D.srs.c, u = curUnit(), all = allCards().filter(k => k.deck !== 'py' && k.b && k.b.length <= 40);
  const seen = all.filter(k => c[k.id]), extra = all.filter(k => !c[k.id] && (k.w || 1) <= u);
  return seen.length >= min ? seen : seen.concat(extra.slice(0, Math.max(min, 30) - seen.length));
}
const singles = (min, max) => vocab(30).filter(k => new RegExp('^[A-Za-z]{' + min + ',' + max + '}$').test(k.f));
function sentences() {
  const u = curUnit(), recent = [], older = [];
  for (let k = 1; k <= u; k++) { const L = RUTA.W[k]; if (L && L.en.ex) L.en.ex.forEach(x => (k >= u - 2 ? recent : older).push({ en: x[0], es: x[1] })); }
  return shuffle(recent).concat(shuffle(older));
}
function codes() { const u = curUnit(), out = []; for (let k = 1; k <= u; k++) { const t = RUTA.W[k].sw; if (t.c && !t.cl) out.push({ c: t.c, u: k }); } return out; }
const missing = (msg, link) => `<section class="pcard"><p>${msg}</p>${link ? `<div class="row" style="margin:0"><a class="btn" href="${link[0]}">${link[1]}</a></div>` : ''}</section>`;
const endCard = (title, extra, id) => `<section class="pcard"><p class="say">${title}</p>${extra || ''}<div class="row" style="margin:0"><button class="btn" data-act="greplay" data-g="${id}">Jugar otra vez</button><a class="btn ghost" href="#practicar">Otras actividades</a><a class="btn ghost" href="#hoy">Volver a Hoy</a></div></section>`;

/* ---------- crucigrama ---------- */
function makeCW(list, maxW, maxH) {
  const grid = new Map(), placed = [], K = (x, y) => x + ',' + y; let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  const fits = (w, x, y, d) => {
    const dx = d === 'h' ? 1 : 0, dy = 1 - dx;
    if (grid.has(K(x - dx, y - dy)) || grid.has(K(x + dx * w.length, y + dy * w.length))) return -1;
    let cross = 0;
    for (let i = 0; i < w.length; i++) {
      const cx = x + dx * i, cy = y + dy * i, g = grid.get(K(cx, cy));
      if (g) { if (g.ch !== w[i] || g[d]) return -1; cross++; }
      else if (grid.has(K(cx + dy, cy + dx)) || grid.has(K(cx - dy, cy - dx))) return -1;
    }
    if (Math.max(x1, x + dx * (w.length - 1)) - Math.min(x0, x) + 1 > maxW || Math.max(y1, y + dy * (w.length - 1)) - Math.min(y0, y) + 1 > maxH) return -1;
    return cross;
  };
  const put = (it, x, y, d) => {
    const dx = d === 'h' ? 1 : 0, dy = 1 - dx;
    for (let i = 0; i < it.w.length; i++) { const k = K(x + dx * i, y + dy * i), g = grid.get(k) || { ch: it.w[i] }; g[d] = 1; grid.set(k, g); }
    placed.push(Object.assign({}, it, { x, y, d }));
    x0 = Math.min(x0, x); x1 = Math.max(x1, x + dx * (it.w.length - 1)); y0 = Math.min(y0, y); y1 = Math.max(y1, y + dy * (it.w.length - 1));
  };
  put(list[0], 0, 0, 'h');
  for (const it of list.slice(1)) {
    let best = null;
    for (const p of placed) for (let i = 0; i < p.w.length; i++) for (let j = 0; j < it.w.length; j++) {
      if (p.w[i] !== it.w[j]) continue;
      const d = p.d === 'h' ? 'v' : 'h', px = p.d === 'h' ? p.x + i : p.x, py = p.d === 'h' ? p.y : p.y + i;
      const x = d === 'h' ? px - j : px, y = d === 'h' ? py : py - j, sc = fits(it.w, x, y, d);
      if (sc > 0 && (!best || sc > best.sc || (sc === best.sc && rnd() < .5))) best = { x, y, d, sc };
    }
    if (best) put(it, best.x, best.y, best.d);
  }
  const W = x1 - x0 + 1, H = y1 - y0 + 1, cells = {};
  grid.forEach((g, k) => { const [x, y] = k.split(',').map(Number); cells[(x - x0) + ',' + (y - y0)] = { ch: g.ch, h: !!g.h, v: !!g.v }; });
  const entries = placed.map(p => Object.assign({}, p, { x: p.x - x0, y: p.y - y0 })).sort((a, b) => a.y - b.y || a.x - b.x);
  let n = 0; const num = {};
  for (const e of entries) { const k = e.x + ',' + e.y; if (!num[k]) num[k] = ++n; e.n = num[k]; cells[k].n = num[k]; }
  return { W, H, cells, entries };
}
function cwNew() {
  const seenW = new Set(), pool = shuffle(singles(3, 9)).filter(k => { const w = k.f.toUpperCase(); if (seenW.has(w)) return false; seenW.add(w); return true; });
  if (pool.length < 4) return null;
  let best = null;
  for (let a = 0; a < 16; a++) {
    const list = shuffle(pool).slice(0, 10).map(k => ({ w: k.f.toUpperCase(), clue: k.b, en: k.f })).sort((x, y) => y.w.length - x.w.length);
    const cw = makeCW(list, 11, 11);
    if (!best || cw.entries.length > best.entries.length) best = cw;
    if (best.entries.length >= 7) break;
  }
  return Object.assign(best, { val: {}, mark: {}, dir: 'h', done: false, gave: false });
}
function cwHtml() {
  const S = G.crucigrama || (G.crucigrama = cwNew() || { none: 1 });
  if (S.none) { delete G.crucigrama; return missing('Necesitas más palabras para armar un crucigrama. Repasa algunas tarjetas primero.', ['#tarjetas', 'Ir a tarjetas']); }
  let g = '';
  for (let y = 0; y < S.H; y++) for (let x = 0; x < S.W; x++) {
    const k = x + ',' + y, c = S.cells[k];
    g += c ? `<span class="cw-c${S.mark[k] ? ' ' + S.mark[k] : ''}">${c.n ? `<b>${c.n}</b>` : ''}<input data-cw="${k}" maxlength="1" value="${esc(S.val[k] || '')}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" aria-label="Casilla ${x + 1}, ${y + 1}"${S.done ? ' disabled' : ''}></span>` : '<span class="cw-x"></span>';
  }
  const clues = d => S.entries.filter(e => e.d === d).map(e => `<li><button class="lnk" data-act="cwgo" data-k="${e.x},${e.y}" data-d="${d}">${e.n}.</button> ${esc(e.clue)} <small class="meta">(${e.w.length} letras)</small></li>`).join('') || '<li class="meta">—</li>';
  const words = S.done ? `<section class="panel" style="margin-top:14px"><p class="lab">Palabras del crucigrama</p><ul class="exl">${S.entries.map(e => `<li><b>${esc(e.en)}</b><span>${esc(e.clue)}</span><span class="acts"><button class="btn ghost sm" data-act="say" data-say="${esc(e.en)}">Escuchar</button></span></li>`).join('')}</ul></section>` : '';
  return `<p class="meta">Toca una casilla y escribe. Toca dos veces la misma casilla para cambiar entre horizontal y vertical.</p>
  <div class="cwwrap"><div class="cw" style="--cs:min(36px, calc((100vw - 40px) / ${S.W}));grid-template-columns:repeat(${S.W},var(--cs))">${g}</div>
  <div class="cwclues"><div><h3>Horizontales →</h3><ol class="clues">${clues('h')}</ol></div><div><h3>Verticales ↓</h3><ol class="clues">${clues('v')}</ol></div></div></div>
  <div class="row">${S.done ? `<span class="okmsg">${S.gave ? 'Solución mostrada.' : '¡Resuelto!'}</span>` : '<button class="btn" data-act="cwcheck">Comprobar</button><button class="btn ghost" data-act="cwhint">Pista: una letra</button><button class="btn ghost" data-act="cwshow">Ver solución</button>'}<button class="btn ghost" data-act="greplay" data-g="crucigrama">Nuevo crucigrama</button></div>${words}`;
}
function cwFocus(k) { const el = document.querySelector(`[data-cw="${k}"]`); if (el) { el.focus(); el.select && el.select(); } }
function cwStep(k, back) { const S = G.crucigrama, c = S.cells[k]; if (c && S.dir === 'h' && !c.h) S.dir = 'v'; else if (c && S.dir === 'v' && !c.v) S.dir = 'h'; const [x, y] = k.split(',').map(Number), d = back ? -1 : 1, nk = S.dir === 'h' ? (x + d) + ',' + y : x + ',' + (y + d); return S.cells[nk] ? nk : null; }
function cwCheck(final) {
  const S = G.crucigrama; let all = true, filled = true;
  Object.keys(S.cells).forEach(k => { const v = S.val[k] || ''; if (!v) { filled = false; all = false; if (final) S.mark[k] = ''; } else if (v === S.cells[k].ch) { if (final) S.mark[k] = S.mark[k] === 'hint' ? 'hint' : 'ok'; } else { all = false; if (final) S.mark[k] = 'bad'; } });
  if (all) { S.done = true; finishAct('crucigrama', 'en', S.entries.length); }
  return { all, filled };
}

/* ---------- sopa de letras ---------- */
function makeWS(list, N) {
  const g = Array.from({ length: N }, () => Array(N).fill('')), dirs = [[1, 0], [0, 1], [1, 1], [1, -1]], placed = [];
  for (const it of list) {
    const w = it.w; if (w.length > N) continue;
    for (let t = 0; t < 250; t++) {
      const [dx, dy] = dirs[Math.floor(rnd() * dirs.length)], x0 = Math.floor(rnd() * N), y0 = Math.floor(rnd() * N), xe = x0 + dx * (w.length - 1), ye = y0 + dy * (w.length - 1);
      if (xe < 0 || xe >= N || ye < 0 || ye >= N) continue;
      let fitsW = true; for (let i = 0; i < w.length; i++) { const c = g[y0 + dy * i][x0 + dx * i]; if (c && c !== w[i]) { fitsW = false; break; } }
      if (!fitsW) continue;
      const cells = []; for (let i = 0; i < w.length; i++) { g[y0 + dy * i][x0 + dx * i] = w[i]; cells.push((x0 + dx * i) + ',' + (y0 + dy * i)); }
      placed.push(Object.assign({}, it, { cells })); break;
    }
    if (placed.length >= 8) break;
  }
  const AL = 'EEEEAAAOOOIIINNRRSSSTTTLLDDCCUMPHGBYFWKV';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!g[y][x]) g[y][x] = AL[Math.floor(rnd() * AL.length)];
  return { N, g, placed, found: [], sel: null, showEn: false, flash: null };
}
function wsHtml() {
  let S = G.sopa;
  if (!S) { const pool = shuffle(singles(3, 8)); const seen = new Set(), list = pool.filter(k => { const w = k.f.toUpperCase(); if (seen.has(w)) return false; seen.add(w); return true; }).slice(0, 10).map(k => ({ w: k.f.toUpperCase(), es: k.b, en: k.f })); if (list.length < 4) return missing('Necesitas más palabras. Repasa algunas tarjetas primero.', ['#tarjetas', 'Ir a tarjetas']); S = G.sopa = makeWS(list, 10); }
  const cellCls = {}; S.found.forEach((wi, n) => S.placed[wi].cells.forEach(k => { cellCls[k] = 'f' + (n % 6); }));
  let grid = '';
  for (let y = 0; y < S.N; y++) for (let x = 0; x < S.N; x++) { const k = x + ',' + y; grid += `<button class="${cellCls[k] || ''}${S.sel === k ? ' sel' : ''}${S.flash && S.flash.includes(k) ? ' miss' : ''}" data-act="wstap" data-k="${k}" aria-label="Letra ${S.g[y][x]}">${S.g[y][x]}</button>`; }
  const done = S.found.length === S.placed.length;
  return `<p class="meta">Toca la primera y la última letra de cada palabra. Pueden ir horizontales, verticales o en diagonal. Las pistas están en español.</p>
  <div class="wswrap"><div class="ws">${grid}</div><div><p class="lab">${S.found.length} de ${S.placed.length} encontradas</p><ol class="wsl">${S.placed.map((p, i) => { const f = S.found.indexOf(i); return `<li class="${f >= 0 ? 'got f' + (f % 6) : ''}">${esc(p.es)}${f >= 0 || S.showEn ? ` → <b>${esc(p.en)}</b>` : ''}</li>`; }).join('')}</ol>
  <div class="row">${done ? '<span class="okmsg">¡Las encontraste todas!</span>' : `<button class="btn ghost sm" data-act="wsen">${S.showEn ? 'Ocultar palabras en inglés' : 'Ver palabras en inglés (más fácil)'}</button>`}<button class="btn ghost sm" data-act="greplay" data-g="sopa">Nueva sopa</button></div></div></div>`;
}
function wsTap(k) {
  const S = G.sopa; S.flash = null;
  if (!S.sel) { S.sel = k; return; }
  if (S.sel === k) { S.sel = null; return; }
  const [ax, ay] = S.sel.split(',').map(Number), [bx, by] = k.split(',').map(Number), dx = Math.sign(bx - ax), dy = Math.sign(by - ay);
  S.sel = null;
  if (!(ax === bx || ay === by || Math.abs(bx - ax) === Math.abs(by - ay))) { S.flash = [k]; return; }
  const cells = []; for (let x = ax, y = ay; ; x += dx, y += dy) { cells.push(x + ',' + y); if (x === bx && y === by) break; }
  const key = cells.join('|'), rev = cells.slice().reverse().join('|');
  const wi = S.placed.findIndex((p, i) => !S.found.includes(i) && (p.cells.join('|') === key || p.cells.join('|') === rev));
  if (wi < 0) { S.flash = cells; return; }
  S.found.push(wi); say(S.placed[wi].en);
  if (S.found.length === S.placed.length) finishAct('sopa', 'en', S.placed.length);
}

/* ---------- ordena la frase ---------- */
function fraseRound(S) {
  const it = S.list[S.i], toks = it.en.split(/\s+/).filter(Boolean);
  let order = toks.map((_, i) => i); for (let t = 0; t < 8; t++) { order = shuffle(order); if (order.some((v, i) => v !== i)) break; }
  Object.assign(S, { toks, order, picked: [], res: null });
}
function fraseHtml() {
  let S = G.frase;
  if (!S) { const list = sentences().filter(s => { const n = s.en.split(/\s+/).length; return n >= 3 && n <= 12; }).slice(0, 6); if (!list.length) return missing('Aún no hay frases. Empieza tu primera lección de inglés.', ['#aprender-lec', 'Ir a la lección']); S = G.frase = { list, i: 0, ok: 0 }; fraseRound(S); }
  if (S.fin) return endCard(`Ordenaste bien ${S.ok} de ${S.list.length} frases`, '', 'frase');
  const it = S.list[S.i];
  return `<section class="pcard"><p class="lab">Frase ${S.i + 1} de ${S.list.length}</p><p class="meta">Significa: ${esc(it.es)}</p>
  <div class="ansline" aria-label="Tu frase">${S.picked.map((ti, n) => `<button class="tok on" data-act="funpick" data-n="${n}"${S.res ? ' disabled' : ''}>${esc(S.toks[ti])}</button>`).join('') || '<span class="meta">Toca las palabras en orden…</span>'}</div>
  <div class="toks">${S.order.map(ti => S.picked.includes(ti) ? '' : `<button class="tok" data-act="fpick" data-t="${ti}"${S.res ? ' disabled' : ''}>${esc(S.toks[ti])}</button>`).join('')}</div>
  ${S.res ? `<p class="why ${S.res === 'ok' ? 'ok' : 'bad'}">${S.res === 'ok' ? '¡Correcto!' : 'Casi. La frase correcta es:'} <b>${esc(it.en)}</b></p><div class="row" style="margin:0"><button class="btn ghost sm" data-act="say" data-say="${esc(it.en)}">Escuchar</button><button class="btn" data-act="fnext">${S.i + 1 < S.list.length ? 'Siguiente frase' : 'Terminar'}</button></div>` : `<div class="row" style="margin:0"><button class="btn" data-act="fcheck"${S.picked.length === S.toks.length ? '' : ' disabled'}>Revisar</button><button class="btn ghost" data-act="fclear">Borrar</button></div>`}</section>`;
}

/* ---------- memorama ---------- */
function memoHtml() {
  let S = G.memorama;
  if (!S) { const seen = new Set(), pool = shuffle(vocab(14)).filter(k => k.b.length <= 26 && k.f.length <= 22 && !seen.has(k.f.toLowerCase()) && seen.add(k.f.toLowerCase())).slice(0, 6); if (pool.length < 4) return missing('Necesitas más palabras. Repasa algunas tarjetas primero.', ['#tarjetas', 'Ir a tarjetas']);
    const cards = []; pool.forEach((k, p) => { cards.push({ p, t: 'en', x: k.f }); cards.push({ p, t: 'es', x: k.b }); });
    S = G.memorama = { cards: shuffle(cards), open: [], got: [], moves: 0, busy: false }; }
  const done = S.got.length === S.cards.length;
  return `<p class="meta">Voltea dos tarjetas: busca la palabra en inglés y su significado en español. ${S.moves} ${S.moves === 1 ? 'intento' : 'intentos'}.</p>
  <div class="memo">${S.cards.map((c, i) => { const up = S.open.includes(i) || S.got.includes(i); return `<button class="mc${up ? ' up' : ''}${S.got.includes(i) ? ' got' : ''}${c.t === 'en' ? ' en' : ''}" data-act="memo" data-i="${i}" aria-label="${up ? esc(c.x) : 'Tarjeta tapada'}">${up ? esc(c.x) : '?'}</button>`; }).join('')}</div>
  ${done ? endCard(`¡Completado en ${S.moves} intentos!`, '', 'memorama') : ''}`;
}
function memoTap(i) {
  const S = G.memorama; if (S.busy || S.open.includes(i) || S.got.includes(i)) return;
  S.open.push(i); if (S.cards[i].t === 'en') say(S.cards[i].x);
  if (S.open.length === 2) {
    S.moves++; const [a, b] = S.open;
    if (S.cards[a].p === S.cards[b].p) { S.got.push(a, b); S.open = []; if (S.got.length === S.cards.length) finishAct('memorama', 'en', Math.max(0, 30 - S.moves)); }
    else { S.busy = true; GT.to = setTimeout(() => { S.open = []; S.busy = false; if (view === 'practicar' && gid === 'memorama') render(); }, 1000); }
  }
}

/* ---------- adivina la palabra ---------- */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function palabraHtml() {
  let S = G.palabra;
  if (!S) { const seen = new Set(), list = shuffle(singles(4, 10)).filter(k => !seen.has(k.f.toLowerCase()) && seen.add(k.f.toLowerCase())).slice(0, 5); if (list.length < 3) return missing('Necesitas más palabras. Repasa algunas tarjetas primero.', ['#tarjetas', 'Ir a tarjetas']); S = G.palabra = { list, i: 0, got: [], err: 0, st: 'play', wins: 0 }; }
  if (S.fin) return endCard(`Adivinaste ${S.wins} de ${S.list.length} palabras`, '', 'palabra');
  const k = S.list[S.i], w = k.f.toUpperCase(), shownW = w.split('').map(ch => S.got.includes(ch) || S.st !== 'play' ? ch : '_').join(' ');
  return `<section class="pcard"><p class="lab">Palabra ${S.i + 1} de ${S.list.length} · pista: ${esc(k.b)}</p>
  <p class="hw" aria-live="polite">${esc(shownW)}</p><p class="lives" aria-label="Vidas">${'♥'.repeat(6 - S.err)}<span>${'♥'.repeat(S.err)}</span></p>
  ${S.st === 'play' ? `<div class="kb">${ABC.map(ch => `<button data-act="hg" data-l="${ch}"${S.got.includes(ch) || (S.miss || []).includes(ch) ? ' disabled' : ''} class="${(S.miss || []).includes(ch) ? 'no' : S.got.includes(ch) ? 'si' : ''}">${ch}</button>`).join('')}</div>`
    : `<p class="why ${S.st === 'win' ? 'ok' : 'bad'}">${S.st === 'win' ? '¡La adivinaste!' : 'Era:'} <b>${esc(k.f)}</b> = ${esc(k.b)}</p><div class="row" style="margin:0"><button class="btn ghost sm" data-act="say" data-say="${esc(k.f)}">Escuchar</button><button class="btn" data-act="hnextw">${S.i + 1 < S.list.length ? 'Siguiente palabra' : 'Terminar'}</button></div>`}</section>`;
}
function palabraGuess(ch) {
  const S = G.palabra; if (!S || S.st !== 'play') return; const w = S.list[S.i].f.toUpperCase(); S.miss = S.miss || [];
  if (S.got.includes(ch) || S.miss.includes(ch)) return;
  if (w.includes(ch)) { S.got.push(ch); if (w.split('').every(c => S.got.includes(c))) { S.st = 'win'; S.wins++; say(S.list[S.i].f); } }
  else { S.miss.push(ch); S.err++; if (S.err >= 6) S.st = 'lose'; }
}

/* ---------- escucha y elige / contrarreloj: preguntas de 4 opciones ---------- */
function mcItem(pool, used) {
  const avail = pool.filter(k => !used.includes(k.id)), k = avail.length ? avail[Math.floor(rnd() * avail.length)] : pool[Math.floor(rnd() * pool.length)];
  const others = shuffle(pool.filter(o => o.id !== k.id && o.b !== k.b && o.f.toLowerCase() !== k.f.toLowerCase())).slice(0, 3);
  return { k, opts: shuffle([k].concat(others)) };
}
function escuchaHtml() {
  let S = G.escucha;
  if (!S) { const pool = vocab(14); if (pool.length < 4) return missing('Necesitas más palabras. Repasa algunas tarjetas primero.', ['#tarjetas', 'Ir a tarjetas']); S = G.escucha = { pool, i: 0, ok: 0, used: [], n: 8 }; S.q = mcItem(pool, S.used); }
  if (S.fin) return endCard(`Reconociste ${S.ok} de ${S.n} palabras`, '', 'escucha');
  const q = S.q;
  return `<section class="pcard"><p class="lab">Palabra ${S.i + 1} de ${S.n}</p><div class="row" style="margin:0"><button class="btn big" data-act="esplay" style="max-width:320px">Escuchar</button><button class="btn ghost" data-act="esslow">Lento</button></div>
  <div class="opts">${q.opts.map((o, j) => `<button class="opt${S.ans != null ? (o.id === q.k.id ? ' ok' : j === S.ans ? ' bad' : '') : ''}" data-act="esans" data-j="${j}"${S.ans != null ? ' disabled' : ''}>${esc(o.f)}</button>`).join('')}</div>
  ${S.ans != null ? `<p class="why ${q.opts[S.ans].id === q.k.id ? 'ok' : 'bad'}">${q.opts[S.ans].id === q.k.id ? '¡Correcto!' : 'Era:'} <b>${esc(q.k.f)}</b> = ${esc(q.k.b)}</p><div class="row" style="margin:0"><button class="btn" data-act="esnext">${S.i + 1 < S.n ? 'Siguiente' : 'Terminar'}</button></div>` : ''}</section>`;
}
function ccHtml() {
  let S = G.contrarreloj;
  if (!S) { const pool = vocab(14); if (pool.length < 4) return missing('Necesitas más palabras. Repasa algunas tarjetas primero.', ['#tarjetas', 'Ir a tarjetas']); S = G.contrarreloj = { pool, run: false, score: 0, wrong: 0, used: [], end: 0 }; }
  const best = D.main.best.contrarreloj || 0;
  if (!S.run) return `<section class="pcard"><p class="say">${S.played ? `¡Tiempo! Traduciste ${S.score} ${S.score === 1 ? 'palabra' : 'palabras'}` : '60 segundos'}</p><p class="meta">${S.played ? (S.score >= best ? '¡Nuevo récord! ' : 'Tu récord: ' + best + '. ') + (S.wrong ? S.wrong + ' errores.' : '') : 'Aparece una palabra en inglés: elige su significado lo más rápido que puedas. Tu récord: ' + best + '.'}</p>
  <div class="row" style="margin:0"><button class="btn big" data-act="ccstart" style="max-width:320px">${S.played ? 'Jugar otra vez' : 'Empezar'}</button>${S.played ? '<a class="btn ghost" href="#practicar">Otras actividades</a>' : ''}</div></section>`;
  const q = S.q, left = Math.max(0, Math.ceil((S.end - Date.now()) / 1000));
  return `<section class="pcard"><div class="row" style="margin:0;justify-content:space-between"><span class="big" id="ccTime">${left}</span><span class="lab">Aciertos: <b>${S.score}</b></span></div>
  <p class="say">${esc(q.k.f)}</p><div class="opts">${q.opts.map((o, j) => `<button class="opt${S.flash === j ? ' bad' : ''}" data-act="ccans" data-j="${j}">${esc(o.b)}</button>`).join('')}</div></section>`;
}
function ccTick() { const S = G.contrarreloj; if (!S || !S.run) { clearInterval(GT.iv); return; } const left = Math.max(0, Math.ceil((S.end - Date.now()) / 1000)), el = document.getElementById('ccTime'); if (el) el.textContent = left; if (left <= 0) { clearInterval(GT.iv); S.run = false; S.played = true; finishAct('contrarreloj', 'en', S.score); if (view === 'practicar' && gid === 'contrarreloj') render(); } }

/* ---------- video ---------- */
function videoHtml(track) {
  const id = track === 'en' ? 'video' : 'videosw', u = curUnit(), Wd = wk(u), q = track === 'en' ? EQ[u - 1] : Wd.q, url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const ch = track === 'en' ? [['BBC Learning English', 'https://www.youtube.com/@bbclearningenglish']] : [['freeCodeCamp', 'https://www.youtube.com/@freecodecamp'], ['CS50', 'https://www.youtube.com/@cs50']];
  const S = G[id] || (G[id] = { saved: 0 });
  if (S.fin) return endCard(`¡Listo! Guardaste ${S.saved} ${S.saved === 1 ? 'palabra nueva' : 'palabras nuevas'} en tus tarjetas`, '', id);
  return `<section class="pcard"><p class="lab">Unidad ${u} · ${esc(track === 'en' ? Wd.en : Wd.sw)}</p>
  <ol class="steps"><li>Abre la búsqueda y elige un video de <b>5 a 15 minutos</b>.</li><li>Activa los subtítulos <b>en inglés</b> (no en español). Si vas rápido, baja la velocidad a 0.75.</li><li>Anota abajo 3 palabras o frases nuevas con su significado.</li></ol>
  <div class="row" style="margin:0"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Buscar videos: “${esc(q)}”</a>${ch.map(([n, l]) => `<a class="btn ghost sm" href="${esc(l)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div></section>
  <form id="vform" class="panel" style="margin-top:16px"><h2>Palabras nuevas del video</h2>
  ${[0, 1, 2].map(i => `<div class="grid2" style="margin-top:6px;gap:10px"><div><label for="vw${i}">Palabra o frase ${i + 1}</label><input id="vw${i}" autocomplete="off" autocapitalize="off" maxlength="80"></div><div><label for="vm${i}">Significado</label><input id="vm${i}" autocomplete="off" maxlength="120"></div></div>`).join('')}
  <input type="hidden" id="vtrack" value="${track}"><div class="row"><button class="btn" type="submit">Guardar y terminar</button></div></form>`;
}

/* ---------- código: ordenar, completar, qué imprime ---------- */
function parsonsHtml() {
  let S = G.parsons;
  if (!S) { const list = shuffle(codes().filter(c => { const n = c.c.split('\n').filter(l => l.trim()).length; return n >= 3 && n <= 12; })).slice(0, 3); if (!list.length) return missing('Aún no hay código para ordenar. Empieza tu primera lección de software.', ['#aprender-lec', 'Ir a la lección']); S = G.parsons = { list, i: 0, ok: 0 }; parsRound(S); }
  if (S.fin) return endCard(`Ordenaste bien ${S.ok} de ${S.list.length} programas`, '', 'parsons');
  return `<section class="pcard"><p class="lab">Programa ${S.i + 1} de ${S.list.length} · unidad ${S.list[S.i].u}</p><p class="meta">Toca las líneas en el orden correcto. La sangría (espacios al inicio) es una pista.</p>
  <div class="pans">${S.picked.map((li, n) => `<button class="pl on" data-act="punpick" data-n="${n}"${S.res ? ' disabled' : ''}>${esc(S.lines[li])}</button>`).join('') || '<span class="meta">Tu programa aparecerá aquí…</span>'}</div>
  <div class="pavail">${S.order.map(li => S.picked.includes(li) ? '' : `<button class="pl" data-act="ppick" data-l="${li}"${S.res ? ' disabled' : ''}>${esc(S.lines[li])}</button>`).join('')}</div>
  ${S.res ? `<p class="why ${S.res === 'ok' ? 'ok' : 'bad'}">${S.res === 'ok' ? '¡Correcto!' : 'No es el orden correcto. Así queda:'}</p>${S.res === 'ok' ? '' : `<pre class="code">${esc(S.lines.join('\n'))}</pre>`}<div class="row" style="margin:0"><button class="btn" data-act="pnext2">${S.i + 1 < S.list.length ? 'Siguiente programa' : 'Terminar'}</button></div>` : `<div class="row" style="margin:0"><button class="btn" data-act="pcheck"${S.picked.length === S.lines.length ? '' : ' disabled'}>Revisar</button><button class="btn ghost" data-act="pclear">Borrar</button></div>`}</section>`;
}
function parsRound(S) { const lines = S.list[S.i].c.split('\n').filter(l => l.trim()); let order = lines.map((_, i) => i); for (let t = 0; t < 8; t++) { order = shuffle(order); if (order.some((v, i) => v !== i)) break; } Object.assign(S, { lines, order, picked: [], res: null }); }
const KW = { py: ['print', 'input', 'int', 'float', 'str', 'len', 'range', 'for', 'in', 'while', 'if', 'elif', 'else', 'def', 'return', 'import', 'from', 'with', 'open', 'try', 'except', 'class', 'self', 'append', 'True', 'False', 'None', 'break', 'and', 'or', 'not', 'sum', 'max'], sql: ['SELECT', 'FROM', 'WHERE', 'ORDER', 'GROUP', 'JOIN', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE'] };
function completaItems() {
  const out = [];
  for (const c of shuffle(codes())) {
    const cands = [];
    for (const grp of ['py', 'sql']) for (const w of KW[grp]) { const re = new RegExp('\\b' + w + '\\b', 'g'); let m; while ((m = re.exec(c.c))) cands.push({ w, grp, at: m.index }); }
    if (!cands.length) continue;
    const pk = cands[Math.floor(rnd() * cands.length)], opts = shuffle([pk.w].concat(shuffle(KW[pk.grp].filter(x => x !== pk.w)).slice(0, 3)));
    out.push({ c: c.c, u: c.u, w: pk.w, at: pk.at, opts }); if (out.length >= 5) break;
  }
  return out;
}
function completaHtml() {
  let S = G.completa;
  if (!S) { const items = completaItems(); if (!items.length) return missing('Aún no hay código. Empieza tu primera lección de software.', ['#aprender-lec', 'Ir a la lección']); S = G.completa = { items, i: 0, ok: 0, ans: null }; }
  if (S.fin) return endCard(`Completaste bien ${S.ok} de ${S.items.length}`, '', 'completa');
  const it = S.items[S.i], code = esc(it.c.slice(0, it.at)) + `<span class="blank">${S.ans != null ? esc(it.w) : '____'}</span>` + esc(it.c.slice(it.at + it.w.length));
  return `<section class="pcard"><p class="lab">${S.i + 1} de ${S.items.length} · unidad ${it.u}</p><p class="meta">¿Qué palabra va en el espacio?</p><pre class="code">${code}</pre>
  <div class="opts">${it.opts.map((o, j) => `<button class="opt mono${S.ans != null ? (o === it.w ? ' ok' : j === S.ans ? ' bad' : '') : ''}" data-act="cans" data-j="${j}"${S.ans != null ? ' disabled' : ''}>${esc(o)}</button>`).join('')}</div>
  ${S.ans != null ? `<p class="why ${it.opts[S.ans] === it.w ? 'ok' : 'bad'}">${it.opts[S.ans] === it.w ? '¡Correcto!' : 'Era: ' + esc(it.w)}</p><div class="row" style="margin:0"><button class="btn" data-act="cnext">${S.i + 1 < S.items.length ? 'Siguiente' : 'Terminar'}</button></div>` : ''}</section>`;
}
/* preguntas de opción múltiple o completar, para "¿Qué imprime?" y "Repaso" */
function qrunHtml(id, makeQs, emptyMsg) {
  let S = G[id];
  if (!S) { const qs = makeQs(); if (!qs.length) return missing(emptyMsg, ['#aprender-lec', 'Ir a la lección']); S = G[id] = { qs, i: 0, ok: 0, ans: null }; }
  if (S.fin) return endCard(`Acertaste ${S.ok} de ${S.qs.length}`, '', id);
  const { q, from } = S.qs[S.i], a = S.ans;
  const fb = a ? `<p class="why ${a.ok ? 'ok' : 'bad'}">${a.ok ? 'Correcto.' : 'Incorrecto.'} ${inl(q[0] === 'm' ? (a.ok ? '' : 'Respuesta: ' + q[2][q[3]] + '. ') + (q[4] || '') : (a.ok ? '' : 'Respuesta: ' + q[2][0] + '. ') + (q[3] || ''))}</p><div class="row" style="margin:0"><button class="btn" data-act="qrnext" data-g="${id}">${S.i + 1 < S.qs.length ? 'Siguiente' : 'Terminar'}</button></div>` : '';
  const body = q[0] === 'm' ? `${q[5] ? `<pre class="code">${esc(q[5])}</pre>` : ''}<div class="opts">${q[2].map((o, j) => `<button class="opt${a ? (j === q[3] ? ' ok' : j === a.v ? ' bad' : '') : ''}" data-act="qrans" data-g="${id}" data-j="${j}"${a ? ' disabled' : ''}>${inl(o)}</button>`).join('')}</div>`
    : `<div class="gapr"><label class="sr" for="qrgap">Tu respuesta</label><input id="qrgap" autocomplete="off" autocapitalize="off" spellcheck="false" value="${a ? esc(a.v) : ''}"${a ? ' disabled' : ''}><button class="btn sm" data-act="qrgap" data-g="${id}"${a ? ' disabled' : ''}>Revisar</button></div>`;
  return `<section class="pcard"><p class="lab">Pregunta ${S.i + 1} de ${S.qs.length} · ${esc(from)}</p><p class="q">${inl(q[1])}</p>${body}${fb}</section>`;
}
function salidaQs() { const u = curUnit(), out = []; for (let k = 1; k <= u; k++) RUTA.W[k].sw.q.forEach(q => { if (q[0] === 'm' && q[5]) out.push({ q, from: 'Unidad ' + k }); }); return shuffle(out).slice(0, 6); }
function repasoQs() { const out = []; ORDER.filter(k => D.main.les[k]).forEach(k => { const { u, tr } = parseKey(k); (RUTA.W[u][tr].q || []).forEach(q => out.push({ q, from: (tr === 'en' ? 'Inglés' : 'Software') + ' · unidad ' + u })); }); return shuffle(out).slice(0, 8); }
function retosHtml() {
  const list = []; for (let u = 1; u <= NW; u++) { if (RUTA.W[u].sw.task && !D.main.task[u] && (D.main.skipT[u] || D.main.les[u + 'sw'])) list.push(u); }
  if (!list.length) return `<section class="pcard"><p class="say">No tienes retos pendientes.</p><p class="meta">Cuando dejes un reto de código para después, aparecerá aquí.</p></section>`;
  return `<section class="panel"><ul class="exl">${list.map(u => `<li><b>Unidad ${u}: ${esc(wk(u).sw)}</b><span>${esc(RUTA.W[u].sw.task.p.split('\n')[0])}</span><span class="acts"><a class="btn sm" href="#aprender-${u}reto">Resolver</a></span></li>`).join('')}</ul></section>`;
}

/* ---------- dictado, pronunciar, hablar y diario ---------- */
function speakPool() { return sentences().concat(allCards().filter(k => k.deck !== 'py' && D.srs.c[k.id] && k.x && /^[A-Za-z]/.test(k.x)).map(k => ({ en: k.x, es: '' }))); }
function dictadoHtml() {
  const S = G.dictado || (G.dictado = { list: speakPool(), i: 0, res: null, n: 0, sum: 0 }), it = S.list[S.i % S.list.length];
  if (!it) return missing('Aún no hay frases. Empieza tu primera lección de inglés.', ['#aprender-lec', 'Ir a la lección']);
  return `<section class="pcard"><p class="lab">Frase ${S.i + 1}${S.n ? ` · promedio ${Math.round(S.sum / S.n)}%` : ''}${S.n < 5 ? ` · ${5 - S.n} para completar la actividad` : ''}</p>
  <div class="row" style="margin:0"><button class="btn" data-act="dplay">Escuchar</button><button class="btn ghost" data-act="dslow">Lento</button></div>
  <label for="dtext">Lo que escuchaste</label><input id="dtext" autocomplete="off" autocapitalize="off" spellcheck="false"${S.res ? ' disabled' : ''} value="${S.res ? esc(S.res.typed) : ''}">
  ${S.res ? `<p class="diff">${S.res.html}</p><p><b>${S.res.score}%</b>${it.es ? ' · ' + esc(it.es) : ''}</p><div class="row"><button class="btn" data-act="dnext">Siguiente frase</button></div>` : '<div class="row"><button class="btn" data-act="dcheck">Revisar</button><button class="btn ghost" data-act="dshow">No la entiendo: mostrar</button></div>'}</section>`;
}
function pronunciarHtml() {
  const S = G.pronunciar || (G.pronunciar = { list: speakPool(), i: 0, heard: '', res: null, audio: null, n: 0 }), it = S.list[S.i % S.list.length];
  if (!it) return missing('Aún no hay frases. Empieza tu primera lección de inglés.', ['#aprender-lec', 'Ir a la lección']);
  const rec = REC || MR;
  const speak = SR ? `<button class="btn${rec ? ' rec' : ''}" data-act="pspeak">${rec ? 'Detener' : 'Hablar'}</button>` : canRecord ? `<button class="btn${rec ? ' rec' : ''}" data-act="precord">${rec ? 'Detener grabación' : 'Grabar mi voz'}</button>` : '';
  return `<section class="pcard"><p class="lab">Frase ${S.i + 1}${S.n < 5 ? ` · ${5 - S.n} para completar la actividad` : ''}</p><p class="say">${esc(it.en)}</p>${it.es ? `<p class="meta">${esc(it.es)}</p>` : ''}
  <div class="row" style="margin:0"><button class="btn ghost" data-act="pplay">Escuchar modelo</button><button class="btn ghost" data-act="pslow">Lento</button>${speak}</div>
  ${!SR ? '<p class="meta">Tu navegador no reconoce voz (funciona en Chrome y Edge con internet). Puedes grabarte y comparar con el modelo.</p>' : ''}
  ${S.heard || REC ? `<p class="heard">${S.heard ? 'Escuché: “' + esc(S.heard) + '”' : 'Escuchando…'}</p>` : ''}${S.res ? `<p class="diff">${S.res.html}</p><p><b>${S.res.score}%</b> de las palabras reconocidas${S.res.score >= 80 ? ' · ¡muy bien!' : ' · escucha el modelo y repite'}</p>` : ''}
  ${S.audio ? `<audio controls src="${S.audio}"></audio>` : ''}
  <div class="row"><button class="btn ghost" data-act="pnext">Siguiente frase</button></div></section>`;
}
function hablarHtml() {
  const u = curUnit(), base = (RUTA.W[u].en.talk || []).slice();
  const S = G.hablar || (G.hablar = { list: base, i: 0, heard: '', model: false, audio: null, review: false, n: 0 });
  const it = S.list[S.i % S.list.length] || ['Tell me about yourself.', "I'm a software engineer."], rec = REC || MR;
  const speak = SR ? `<button class="btn${rec ? ' rec' : ''}" data-act="hspeak">${rec ? 'Detener' : 'Responder hablando'}</button>` : canRecord ? `<button class="btn${rec ? ' rec' : ''}" data-act="hrecord">${rec ? 'Detener grabación' : 'Grabar mi respuesta'}</button>` : '';
  return `<section class="pcard"><p class="lab">Pregunta ${S.i % S.list.length + 1} de ${S.list.length}${S.review ? ' · repaso de unidades anteriores' : ' · unidad ' + u}</p><p class="say">${esc(it[0])}</p>
  <div class="row" style="margin:0"><button class="btn ghost" data-act="hplay">Escuchar pregunta</button>${speak}</div>
  <p class="meta">Responde en voz alta con 2 o 3 oraciones completas. Después compara con la respuesta modelo.</p>
  ${S.heard || REC ? `<p class="heard">${S.heard ? 'Tu respuesta: “' + esc(S.heard) + '”' : 'Escuchando…'}</p>` : ''}${S.audio ? `<audio controls src="${S.audio}"></audio>` : ''}
  ${S.model ? `<p class="lab">Respuesta modelo</p><p><b>${esc(it[1])}</b></p><div class="row" style="margin:0"><button class="btn ghost sm" data-act="say" data-say="${esc(it[1])}">Escuchar modelo</button><button class="btn ghost sm" data-act="talkcard">+ Tarjeta</button></div>` : '<div class="row" style="margin:0"><button class="btn ghost" data-act="hmodel">Ver respuesta modelo</button></div>'}
  <div class="row"><button class="btn" data-act="hnext">Siguiente pregunta</button><button class="btn ghost" data-act="hreview">${S.review ? 'Solo esta unidad' : 'Repasar unidades anteriores'}</button></div></section>`;
}
function hablarDone() { const S = G.hablar; S.n++; if (S.n === Math.min(3, S.list.length)) finishAct('hablar', 'en'); }
function diarioHtml() {
  const t = today(), P = PROMPTS[dn(t) % PROMPTS.length], months = Object.keys(D).filter(k => /^j\d{4}-\d{2}$/.test(k)).sort().reverse(), E = months.flatMap(k => (D[k].e || []).slice().reverse());
  const draft = (() => { try { return localStorage.getItem('ruta-draft') || ''; } catch (e) { return ''; } })();
  return `<div class="grid2" style="margin-top:0"><section class="panel"><p class="lab">Pregunta de hoy</p><p class="prompt">${esc(P)}</p>${hasTTS ? `<button class="lnk" data-act="say" data-say="${esc(P)}">Escuchar pregunta</button>` : ''}
   <label for="jtext">Tu respuesta: 3 a 5 oraciones en inglés</label><textarea id="jtext" rows="7">${esc(draft)}</textarea>
   <p class="meta" id="jcount">${draft.trim() ? draft.trim().split(/\s+/).length : 0} palabras</p>
   <div class="row">${SR ? `<button class="btn ghost${REC ? ' rec' : ''}" data-act="jmic">${REC ? 'Detener dictado' : 'Dictar'}</button>` : ''}<button class="btn" data-act="jsave">Guardar entrada</button><button class="btn ghost" data-act="jcopy">Copiar para corregir con una IA</button></div></section>
   <section class="panel"><p class="lab">Antes de guardar, revisa</p><ul class="checklist"><li>¿Cada oración tiene sujeto y verbo? (I am, she works...)</li><li>¿Usaste -s con he / she / it en presente?</li><li>¿Usaste pasado para lo que ya pasó?</li><li>¿Empezaste con mayúscula y terminaste con punto?</li><li>¿Usaste algo de tu unidad actual?</li></ul>
   <p class="meta">Para que te corrijan: copia tu texto con el botón y pégalo en cualquier asistente de IA, o usa <a href="https://writeandimprove.com" target="_blank" rel="noopener">Write & Improve</a> (gratis).</p></section></div>
  <details class="panel"><summary>Entradas anteriores (${E.length})</summary>${E.length ? E.map(e => `<div class="entry"><p class="lab">${fmt(e.d)} · ${esc(e.p)}</p><p>${esc(e.t)}</p></div>`).join('') : '<p class="meta">Aún no hay entradas.</p>'}</details>`;
}

/* ---------- centro de actividades ---------- */
const GV = { crucigrama: cwHtml, sopa: wsHtml, frase: fraseHtml, memorama: memoHtml, palabra: palabraHtml, escucha: escuchaHtml, contrarreloj: ccHtml, video: () => videoHtml('en'), videosw: () => videoHtml('sw'), parsons: parsonsHtml, completa: completaHtml,
  salida: () => qrunHtml('salida', salidaQs, 'Aún no hay preguntas de código. Empieza tu primera lección de software.'), repaso: () => qrunHtml('repaso', repasoQs, 'Primero completa al menos una lección.'), retos: retosHtml,
  dictado: dictadoHtml, pronunciar: pronunciarHtml, hablar: hablarHtml, diario: diarioHtml };
function vPracticar() {
  if (!gid) {
    const ta = todayAct(), pend = (() => { let n = 0; for (let u = 1; u <= NW; u++) if (RUTA.W[u].sw.task && !D.main.task[u] && (D.main.skipT[u] || D.main.les[u + 'sw'])) n++; return n; })();
    const card = a => { const n = D.main.acts[a.id] || 0; return `<a class="actc${a.id === ta ? ' rec' : ''}" href="#practicar-${a.id}"><b>${esc(a.n)}</b><span>${esc(a.d)}</span><small>${a.id === ta ? 'Recomendada hoy · ' : ''}${a.id === 'retos' ? pend + ' pendientes' : n ? 'Hecha ' + n + (n === 1 ? ' vez' : ' veces') : 'Nueva'}${a.tts && !hasTTS ? ' · necesita voz' : ''}</small></a>`; };
    return `<div class="vhead"><div><h1>Practicar</h1><p class="meta">Elige una actividad. Usan lo que ya viste en tus lecciones y tarjetas; la recomendada cambia cada día.</p></div></div>
    ${[['en', 'Juegos de inglés'], ['voz', 'Escuchar, hablar y escribir'], ['sw', 'Programación'], ['mix', 'Repaso']].map(([g, t]) => `<section class="hubsec"><h2>${t}</h2><div class="actgrid">${ACTS.filter(a => a.g === g).map(card).join('')}</div></section>`).join('')}`;
  }
  const a = ACT_BY[gid], needVoice = a.tts || a.g === 'voz';
  return `<div class="vhead"><div><p class="meta" style="margin:0 0 6px"><a href="#practicar">← Actividades</a></p><h1>${esc(a.n)}</h1><p class="meta">${esc(a.d)}</p></div></div>${needVoice ? (hasTTS ? voiceNote() : '<p class="banner">Tu navegador no puede leer en voz alta. Prueba con Chrome, Edge o Safari.</p>') : ''}${GV[gid]()}`;
}
function afterGameRender() {
  if (gid === 'crucigrama' && G.crucigrama && G.crucigrama.focus) { const k = G.crucigrama.focus; G.crucigrama.focus = null; setTimeout(() => cwFocus(k), 20); }
}
const rerender = () => { if (view === 'practicar') render(); };

/* ---------- acciones de las actividades ---------- */
const GACT = {
  greplay: el => { delete G[el.dataset.g]; rerender(); window.scrollTo(0, 0); },
  cwgo: el => { const S = G.crucigrama; S.dir = el.dataset.d; cwFocus(el.dataset.k); },
  cwcheck: () => { const r = cwCheck(true); if (!r.all) toast(r.filled ? 'Hay letras en rojo: revísalas' : 'Revisa las letras en rojo y completa las vacías'); rerender(); },
  cwhint: () => { const S = G.crucigrama, ks = Object.keys(S.cells).filter(k => (S.val[k] || '') !== S.cells[k].ch); if (!ks.length) return; const k = ks[Math.floor(rnd() * ks.length)]; S.val[k] = S.cells[k].ch; S.mark[k] = 'hint'; S.focus = k; cwCheck(false); rerender(); },
  cwshow: () => { const S = G.crucigrama; Object.keys(S.cells).forEach(k => { S.val[k] = S.cells[k].ch; S.mark[k] = 'hint'; }); S.done = true; S.gave = true; rerender(); },
  wstap: el => { wsTap(el.dataset.k); rerender(); },
  wsen: () => { G.sopa.showEn = !G.sopa.showEn; rerender(); },
  fpick: el => { const S = G.frase; S.picked.push(+el.dataset.t); rerender(); },
  funpick: el => { const S = G.frase; S.picked.splice(+el.dataset.n, 1); rerender(); },
  fclear: () => { G.frase.picked = []; rerender(); },
  fcheck: () => { const S = G.frase, it = S.list[S.i], got = S.picked.map(i => S.toks[i]).join(' '); S.res = got === it.en ? 'ok' : 'bad'; if (S.res === 'ok') S.ok++; say(it.en); rerender(); },
  fnext: () => { const S = G.frase; if (S.i + 1 >= S.list.length) { S.fin = true; finishAct('frase', 'en', S.ok); } else { S.i++; fraseRound(S); } rerender(); },
  memo: el => { memoTap(+el.dataset.i); rerender(); },
  hg: el => { palabraGuess(el.dataset.l); rerender(); },
  hnextw: () => { const S = G.palabra; if (S.i + 1 >= S.list.length) { S.fin = true; finishAct('palabra', 'en', S.wins); } else { S.i++; S.got = []; S.miss = []; S.err = 0; S.st = 'play'; } rerender(); },
  esplay: () => { say(G.escucha.q.k.f); }, esslow: () => { say(G.escucha.q.k.f, 0.6); },
  esans: el => { const S = G.escucha; S.ans = +el.dataset.j; if (S.q.opts[S.ans].id === S.q.k.id) S.ok++; rerender(); },
  esnext: () => { const S = G.escucha; S.used.push(S.q.k.id); S.ans = null; if (S.i + 1 >= S.n) { S.fin = true; finishAct('escucha', 'en', S.ok); rerender(); return; } S.i++; S.q = mcItem(S.pool, S.used); rerender(); say(S.q.k.f); },
  ccstart: () => { const S = G.contrarreloj; Object.assign(S, { run: true, score: 0, wrong: 0, used: [], end: Date.now() + 60000, flash: null }); S.q = mcItem(S.pool, S.used); clearInterval(GT.iv); GT.iv = setInterval(ccTick, 250); rerender(); },
  ccans: el => { const S = G.contrarreloj; if (!S.run) return; const j = +el.dataset.j; if (S.q.opts[j].id === S.q.k.id) { S.score++; S.flash = null; S.used.push(S.q.k.id); if (S.used.length > S.pool.length - 2) S.used = []; S.q = mcItem(S.pool, S.used); } else { S.wrong++; S.flash = j; } rerender(); },
  ppick: el => { G.parsons.picked.push(+el.dataset.l); rerender(); },
  punpick: el => { G.parsons.picked.splice(+el.dataset.n, 1); rerender(); },
  pclear: () => { G.parsons.picked = []; rerender(); },
  pcheck: () => { const S = G.parsons, got = S.picked.map(i => S.lines[i]).join('\n'); S.res = got === S.lines.join('\n') ? 'ok' : 'bad'; if (S.res === 'ok') S.ok++; rerender(); },
  pnext2: () => { const S = G.parsons; if (S.i + 1 >= S.list.length) { S.fin = true; finishAct('parsons', 'sw', S.ok); } else { S.i++; parsRound(S); } rerender(); },
  cans: el => { const S = G.completa; S.ans = +el.dataset.j; if (S.items[S.i].opts[S.ans] === S.items[S.i].w) S.ok++; rerender(); },
  cnext: () => { const S = G.completa; S.ans = null; if (S.i + 1 >= S.items.length) { S.fin = true; finishAct('completa', 'sw', S.ok); } else S.i++; rerender(); },
  qrans: el => { const S = G[el.dataset.g], q = S.qs[S.i].q, j = +el.dataset.j; S.ans = { v: j, ok: j === q[3] }; if (S.ans.ok) S.ok++; rerender(); },
  qrgap: el => { const S = G[el.dataset.g], q = S.qs[S.i].q, v = ($('#qrgap') || {}).value || ''; if (!v.trim()) { toast('Escribe tu respuesta'); return; } S.ans = { v, ok: q[2].some(a => normGap(a) === normGap(v)) }; if (S.ans.ok) S.ok++; rerender(); },
  qrnext: el => { const id = el.dataset.g, S = G[id]; S.ans = null; if (S.i + 1 >= S.qs.length) { S.fin = true; finishAct(id, id === 'salida' ? 'sw' : 'mix', S.ok); } else S.i++; rerender(); },
  /* dictado */
  dplay: () => { const S = G.dictado; say(S.list[S.i % S.list.length].en); }, dslow: () => { const S = G.dictado; say(S.list[S.i % S.list.length].en, 0.65); },
  dcheck: () => { const S = G.dictado, it = S.list[S.i % S.list.length], v = $('#dtext').value; if (!v.trim()) { toast('Escribe lo que escuchaste'); return; } const r = diffTyped(it.en, v); S.res = Object.assign({}, r, { typed: v }); S.n++; S.sum += r.score; if (S.n === 5) finishAct('dictado', 'en', Math.round(S.sum / S.n)); rerender(); },
  dshow: () => { const S = G.dictado, it = S.list[S.i % S.list.length]; S.res = Object.assign({}, diffTyped(it.en, ''), { typed: '' }); S.n++; if (S.n === 5) finishAct('dictado', 'en', Math.round(S.sum / S.n)); rerender(); },
  dnext: () => { const S = G.dictado; S.i++; S.res = null; rerender(); setTimeout(() => { const i = $('#dtext'); if (i) i.focus(); GACT.dplay(); }, 50); },
  /* pronunciar */
  pplay: () => { const S = G.pronunciar; say(S.list[S.i % S.list.length].en); }, pslow: () => { const S = G.pronunciar; say(S.list[S.i % S.list.length].en, 0.65); },
  pspeak: () => { if (REC) { stopListen(); return; } const S = G.pronunciar, it = S.list[S.i % S.list.length]; stopSay(); S.heard = ''; S.res = null;
    const go = listen({ onText: txt => { S.heard = txt; const h = $('.heard'); if (h) h.textContent = 'Escuché: “' + txt + '”'; }, onEnd: (txt, err) => { if (err && err !== 'aborted' && !txt) toast(micErr(err)); S.heard = txt; S.res = txt ? diffSpoken(it.en, txt) : null; if (txt) { S.n++; if (S.n === 5) finishAct('pronunciar', 'en'); } rerender(); } });
    if (go) rerender(); },
  precord: () => { const S = G.pronunciar; recToggle(url => { S.audio = url; S.n++; if (S.n === 5) finishAct('pronunciar', 'en'); rerender(); }); },
  pnext: () => { const S = G.pronunciar; S.i++; S.heard = ''; S.res = null; S.audio = null; rerender(); },
  /* hablar */
  hplay: () => { const S = G.hablar; say(S.list[S.i % S.list.length][0]); },
  hspeak: () => { if (REC) { stopListen(); return; } const S = G.hablar; stopSay(); S.heard = '';
    const go = listen({ continuous: true, onText: txt => { S.heard = txt; const h = $('.heard'); if (h) h.textContent = 'Tu respuesta: “' + txt + '”'; }, onEnd: (txt, err) => { if (err && err !== 'aborted' && !txt) toast(micErr(err)); S.heard = txt; if (txt) { S.model = true; hablarDone(); } rerender(); } });
    if (go) rerender(); },
  hrecord: () => { const S = G.hablar; recToggle(url => { S.audio = url; S.model = true; hablarDone(); rerender(); }); },
  hmodel: () => { G.hablar.model = true; rerender(); },
  hnext: () => { const S = G.hablar; S.i++; S.heard = ''; S.model = false; S.audio = null; rerender(); setTimeout(() => GACT.hplay(), 50); },
  hreview: () => { const S = G.hablar, u = curUnit(); S.review = !S.review; S.i = 0; S.heard = ''; S.model = false; S.audio = null;
    if (S.review) { const all = []; for (let k = 1; k < u; k++) { const L = RUTA.W[k]; if (L && L.en.talk) all.push(...L.en.talk); } S.list = all.length ? shuffle(all) : (RUTA.W[u].en.talk || []).slice(); if (!all.length) toast('Aún no hay unidades anteriores'); } else S.list = (RUTA.W[u].en.talk || []).slice(); rerender(); },
  talkcard: () => { const S = G.hablar, it = S.list[S.i % S.list.length]; toast(addCard('en', it[0], it[1], '') ? 'Tarjeta agregada' : 'Esa tarjeta ya existe'); },
  /* diario */
  jmic: () => { if (REC) { stopListen(); return; } const ta = $('#jtext'), base = ta.value && !/\s$/.test(ta.value) ? ta.value + ' ' : ta.value;
    const go = listen({ continuous: true, onText: txt => { const t = $('#jtext'); if (t) { t.value = base + txt; try { localStorage.setItem('ruta-draft', t.value); } catch (e) {} } }, onEnd: (txt, err) => { if (err && err !== 'aborted' && !txt) toast(micErr(err)); rerender(); } });
    if (go) rerender(); },
  jsave: () => { const ta = $('#jtext'), text = ta.value.trim(); if (text.length < 3) { toast('Escribe algo primero'); return; }
    const t = today(), k = 'j' + t.slice(0, 7); D[k] = D[k] && Array.isArray(D[k].e) ? D[k] : { e: [] };
    D[k].e.push({ d: t, p: PROMPTS[dn(t) % PROMPTS.length], t: text.slice(0, 4000) }); save(k); try { localStorage.removeItem('ruta-draft'); } catch (e) {}
    finishAct('diario', 'en'); rerender(); },
  jcopy: () => { const text = $('#jtext').value.trim(); if (!text) { toast('Escribe algo primero'); return; } const P = PROMPTS[dn(today()) % PROMPTS.length];
    copyText('Corrige mi texto en inglés. Mi nivel es A2. Muéstrame la versión corregida y explica en español cada error importante (máximo 4 puntos). Termina con un consejo corto.\n\nPregunta: ' + P + '\nMi texto: ' + text, 'Copiado: pégalo en tu asistente de IA'); }
};
const GSUB = {
  vform: () => { const tr = $('#vtrack').value, id = tr === 'en' ? 'video' : 'videosw', S = G[id] || (G[id] = { saved: 0 }); let n = 0;
    for (let i = 0; i < 3; i++) { const w = $('#vw' + i).value.trim(), m = $('#vm' + i).value.trim(); if (w && m && addCard(tr === 'en' ? 'en' : 'tech', w, m, '')) n++; }
    S.saved = n; S.fin = true; finishAct(id, tr); rerender(); }
};
function gameInput(e) {
  const el = e.target;
  if (el.id === 'jtext') { try { localStorage.setItem('ruta-draft', el.value); } catch (er) {} const c = $('#jcount'); if (c) { const n = el.value.trim() ? el.value.trim().split(/\s+/).length : 0; c.textContent = n + (n === 1 ? ' palabra' : ' palabras'); } return; }
  if (el.dataset && el.dataset.cw) {
    const S = G.crucigrama, k = el.dataset.cw, ch = (el.value.match(/[a-zA-ZñÑ]/g) || []).pop() || '';
    el.value = ch.toUpperCase(); S.val[k] = el.value; if (S.mark[k] && S.mark[k] !== 'hint') { S.mark[k] = ''; el.parentNode.className = 'cw-c'; }
    if (el.value) { const nk = cwStep(k); if (nk) cwFocus(nk); const r = cwCheck(false); if (r.all) rerender(); }
  }
}
let cwLast = '';
document.addEventListener('focusin', e => {
  const el = e.target; if (!el.dataset || !el.dataset.cw || !G.crucigrama) return;
  const S = G.crucigrama, k = el.dataset.cw, c = S.cells[k];
  if (c) { if (cwLast === k && c.h && c.v) S.dir = S.dir === 'h' ? 'v' : 'h'; else if (c.h && !c.v) S.dir = 'h'; else if (c.v && !c.h) S.dir = 'v'; }
  cwLast = k;
});
document.addEventListener('pointerdown', e => { const el = e.target; if (el.dataset && el.dataset.cw && document.activeElement === el && G.crucigrama) { const c = G.crucigrama.cells[el.dataset.cw]; if (c && c.h && c.v) G.crucigrama.dir = G.crucigrama.dir === 'h' ? 'v' : 'h'; } });
function gameKey(e) {
  const el = e.target;
  if (el.dataset && el.dataset.cw) {
    const S = G.crucigrama, k = el.dataset.cw, [x, y] = k.split(',').map(Number);
    const mv = { ArrowRight: [1, 0, 'h'], ArrowLeft: [-1, 0, 'h'], ArrowDown: [0, 1, 'v'], ArrowUp: [0, -1, 'v'] }[e.key];
    if (mv) { e.preventDefault(); S.dir = mv[2]; const nk = (x + mv[0]) + ',' + (y + mv[1]); if (S.cells[nk]) cwFocus(nk); return true; }
    if (e.key === 'Backspace' && !el.value) { e.preventDefault(); const pk = cwStep(k, true); if (pk) { S.val[pk] = ''; cwFocus(pk); const p = document.querySelector(`[data-cw="${pk}"]`); if (p) p.value = ''; } return true; }
    return false;
  }
  if (el.id === 'dtext' && e.key === 'Enter') { e.preventDefault(); GACT.dcheck(); return true; }
  if (el.id === 'qrgap' && e.key === 'Enter') { e.preventDefault(); const b = document.querySelector('[data-act=qrgap]'); if (b) GACT.qrgap(b); return true; }
  if (view === 'practicar' && gid === 'palabra' && /^[a-zA-Z]$/.test(e.key) && !/^(INPUT|TEXTAREA)$/.test(el.tagName)) { palabraGuess(e.key.toUpperCase()); rerender(); return true; }
  return false;
}
