/* Ruta: ejecuta Python en el navegador con Pyodide, en un hilo aparte para no congelar la app. */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
importScripts(PYODIDE + 'pyodide.js');

const ready = loadPyodide({ indexURL: PYODIDE }).then(py => { postMessage({ type: 'ready' }); return py; });
let sqliteLoaded = false;

/* deja solo la parte del error que corresponde al código del usuario */
function clean(msg) {
  const lines = String(msg).split('\n');
  const i = lines.findIndex(l => l.includes('File "<exec>"'));
  if (i >= 0) return ('Traceback (most recent call last):\n' + lines.slice(i).join('\n')).trim();
  return lines.filter(l => l.trim()).slice(-3).join('\n');
}

self.onmessage = async e => {
  const { id, code, stdin, test } = e.data;
  let py;
  try { py = await ready; }
  catch (err) { postMessage({ id, type: 'done', ok: false, out: '', error: 'No se pudo cargar Python. La primera vez necesitas internet; después funciona sin conexión.' }); return; }

  let out = '';
  const dec = new TextDecoder();
  const emit = s => { if (!s) return; out += s; postMessage({ id, type: 'out', text: s }); };
  py.setStdout({ write: buf => { emit(dec.decode(buf, { stream: true })); return buf.length; } });
  py.setStderr({ write: buf => { emit(dec.decode(buf, { stream: true })); return buf.length; } });
  const lines = stdin ? String(stdin).replace(/\r/g, '').split('\n') : [];
  let li = 0;
  py.setStdin({ stdin: () => { if (li >= lines.length) return null; const v = lines[li++]; emit(v + '\n'); return v + '\n'; }, isatty: false });

  const all = code + '\n' + (test || '');
  if (!sqliteLoaded && /\bsqlite3\b/.test(all)) { try { await py.loadPackage('sqlite3'); sqliteLoaded = true; } catch (err) { /* se reporta al importar */ } }

  const ns = py.globals.get('dict')();
  ns.set('__name__', '__main__');
  try {
    await py.runPythonAsync(code, { globals: ns });
    if (test) await py.runPythonAsync(test, { globals: ns });
    emit(dec.decode());
    postMessage({ id, type: 'done', ok: true, out });
  } catch (err) {
    emit(dec.decode());
    postMessage({ id, type: 'done', ok: false, out, error: clean(err && err.message ? err.message : err) });
  } finally {
    try { ns.destroy(); } catch (err) {}
  }
};
