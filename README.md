# Salesforce Admin Study Adventure 🏆☁️

A gamified study companion for the Salesforce Administrator (ADM-201) certification. No backend, no build step — everything runs from static files and saves your progress locally in the browser.

## Features

- **Adventure Map**: the 7 official exam domains laid out as stages. Clear a stage (70%+ on its quiz) to unlock the next. A "Final Exam Simulation" (20 mixed questions) unlocks once all 7 stages are cleared.
- **Pick a companion**: choose Astro, Codey, Cloudy, or Einstein on first visit. They level up with you and coach you after every quiz, regardless of score.
- **Persistent XP & levels**: XP from quizzes, flashcards, and notes accumulates across visits (`localStorage`) — levels and streaks survive a reload.
- **Adaptive review**: every missed question goes into a Review Mistakes bank, and clears out once you get it right again — a self-updating "what you don't know yet" quiz.
- **Notes tab**: cheat sheet by domain (first read of each topic gives a small XP bonus).
- **Flashcards**: mark cards "Still learning" / "Got it"; filter down to only what still needs review.
- **Roadmap tab**: a phase-by-phase study plan for passing in 2026, linking back to the other tabs. Exam logistics (length, timing, passing score) reflect the typical current format — always confirm exact numbers on the official Trailhead exam guide before scheduling.
- **Installable (PWA)**: works offline once loaded; "Add to Home Screen" on mobile for an app-like experience.

## Files

- `data.js` — all content: exam domains (`CATEGORIES`), notes, flashcards, quiz bank (92 questions with stable ids), companion characters, level titles, and the roadmap.
- `state.js` — persistence layer: XP/leveling, streaks, chosen companion, stage progress, mistake bank.
- `script.js` — UI wiring for all four tabs.
- `style.css`, `index.html`, `manifest.json`, `service-worker.js`.

## Local development

No build step. Serve the folder with any static server, e.g.:

```bash
python -m http.server 8421
```

## Adding more content

Add new quiz questions/flashcards/notes to `data.js`, following the existing shape (`id`, `cat`, plus the type-specific fields). Quiz and flashcard `id`s must stay unique — they're used to track mistakes and "still learning" flashcards.
