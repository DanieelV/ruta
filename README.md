# Ruta

A personal study app for a 54-week plan: English (A2 to B1) and backend development with Python.

It runs entirely in the browser. There is no server and no account: progress is saved on the device, and a backup file can be downloaded and restored from the Progress view. It can be installed on a phone or a PC and works offline after the first visit.

## Features

- **Today**: the daily 30–45 minute session (a fixed English block plus a rotating main block), with a timer, steps and a minimum mode for bad days.
- **Learn**: 108 short lessons (English and software, one each per week), 565 self-graded exercises, and a Python editor that runs code in the browser (Pyodide), with 38 coding challenges checked automatically.
- **Cards**: spaced repetition with English, technical English and Python decks, plus your own cards.
- **Practice**: journal, dictation, pronunciation with speech recognition, and speaking questions with model answers.
- **Progress**: consistency, streak, minutes, a calendar of completed days, the route map, EF SET results, weekly review, settings and backup.

## Run locally

Serve the folder with any static server, for example:

```
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly from disk works for everything except the Python editor and offline mode.

## Update

After changing any file, bump `VERSION` in `sw.js` so installed copies download the new version.
