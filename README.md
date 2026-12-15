# Ruta

A personal study app for a 108-lesson plan: English (A2 to B1) and backend development with Python.

It runs entirely in the browser. There is no server and no account: progress is saved on the device, and a backup file can be downloaded and restored from the Progress view. It can be installed on a phone or a PC and works offline after the first visit.

## Features

- **Today**: a daily session of about 40 minutes in three blocks: daily English (cards and shadowing), the next lesson, and an activity of the day.
- **Learn**: 108 short lessons in a fixed order (English and software alternate). Lessons never get skipped: if a day is missed, the next session continues where it stopped. 565 self-graded exercises and a Python editor that runs code in the browser (Pyodide), with 38 auto-checked coding challenges.
- **Cards**: spaced repetition with English, technical English and Python decks, plus your own cards.
- **Practice**: 18 activities built from what was already studied: crossword, word search, sentence builder, memory, word guessing, listening, 60-second challenge, topic videos, dictation, pronunciation, speaking, journal, code ordering, fill-in code, output prediction and lesson review.
- **Progress**: lessons done with an estimated finish date, XP, levels and badges, streak, minutes, a calendar of study days, the route map, EF SET results, weekly review, settings and backup.

## Run locally

Serve the folder with any static server, for example:

```
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly from disk works for everything except the Python editor and offline mode.

## Update

After changing any file, bump `VERSION` in `sw.js` so installed copies download the new version.
