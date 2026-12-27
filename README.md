# Dobble

A single-player browser game inspired by Dobble (Spot It!). Two cards share exactly one symbol: find as many matches as you can in 60 seconds.

## Features

- 60-second timed rounds with a score counter
- 8 emoji per card, drawn from a set of 57
- A new pair of cards after every correct answer
- 1-second lock after a wrong answer
- Name and room code form, with a separate route for each room

## Current limitations

- Single player only. The room code appears in the URL and on screen, but it does not connect players.
- Scores are not saved.

## Roadmap

- [ ] 1 vs 1 multiplayer over WebSockets
- [ ] Server-side card generation, timer and answer validation
- [ ] Shared score, reconnect and rematch

## How to play

1. Enter your name (3–20 characters) and a room code (4–6 characters).
2. Press **Ready**.
3. Find the symbol that appears on both cards and click it on either card.
4. Score as many points as possible before the time runs out.

## Tech stack

- React 19
- React Router 7
- Vite 8
- ESLint 10
- Plain CSS

## Getting started

Requires Node.js 22.13 or newer.

```bash
git clone https://github.com/MOODDDII/dobble.git
cd dobble
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Project structure

```
src/
├── components/Card.jsx     # card with clickable symbols
├── pages/Menu.jsx          # name and room form
├── pages/Game.jsx          # timer, score and game logic
├── utils/generateDobble.js # builds a pair with one common symbol
├── utils/shuffle.js        # Fisher–Yates shuffle
├── utils/symbols.js        # emoji set
├── App.jsx                 # routes
└── main.jsx                # entry point
```

## [Demo] (https://dobble-eight.vercel.app/)
