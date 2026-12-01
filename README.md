# Industrial Training Diary — Ritish Khosla

A responsive static website for a four-week industrial training programme in **Python and Agentic AI** at **Auribises Technologies**.

## Trainee information

- **Name:** Ritish Khosla
- **College:** Guru Nanak Dev Engineering College
- **Department:** Computer Science and Engineering
- **Organization:** Auribises Technologies
- **Duration:** 4 Weeks
- **Mentor:** Mr. Ishant Kumar
- **URN:** 2435147
- **Period:** June 2026; exact start and end dates are pending confirmation.

## Project files

- `index.html` — website structure and trainee profile
- `styles.css` — responsive visual design
- `diary.js` — 20 proposed entries grouped into four weeks
- `app.js` — search, week filtering and entry details
- `.nojekyll` — disables Jekyll processing

## Important accuracy note

The daily sequence is a **draft framework**, not a verified attendance or activity record. Entries marked `reference` are based on topics visible in the public reference repository and should still be confirmed as part of Ritish's own training. Entries marked `draft` are suggested topics and must be checked against his actual sessions. Dates are intentionally not invented.

Before using this as a final academic record, update `diary.js` with the actual dates, activities, code, outputs, screenshots and reflections. Change an entry's status to `confirmed` only after verifying it.

Reference for structure and topic cross-checking: [Dhruv-jain-dev/AGENTIC_AI_TRAINING](https://github.com/Dhruv-jain-dev/AGENTIC_AI_TRAINING). This is a separate website with original design and wording; it does not reproduce the friend's personal identity or claim his individual work as Ritish's.

## Run locally

Open `index.html` in a browser. No build system or package installation is required.

## GitHub Pages deployment

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then save.
4. After GitHub Pages finishes deploying, the expected site URL is:

   https://ritishkhosla.github.io/industrial-training-diary/

## Editing diary content

Edit `window.TRAINING_DIARY` in `diary.js`. Each item has a day, week, title, status, summary, topics, objectives, activities and reflection.