# Hyphae Network Clepsydra

**Phase 05 — JavaScript Game Engine Initialization**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal network.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, engine telemetry (`CURRENT LEVEL`, `PLAYER SCORE`, `CLEPSYDRA TIMER`), and screen views.
- `style.css` — Dark subterranean fungal theme with glowing emerald-green and cyan borders, smooth button hover animations, and responsive `1000:600` layout scaling.
- `main.js` — Core `GameEngine` and `CanvasRenderer` architecture managing the game state environment, level tracking, score, clepsydra timer state, and `requestAnimationFrame()` loop.
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling & `CanvasRenderer` pipeline
- [x] Dark underground fungal theme & consistent UI across all screens
- [x] Core `GameEngine` initialized (`gameState`, `GAME_STATES`, `currentLevel`, `score`, `timer`)
- [x] `requestAnimationFrame()` loop with clamped delta-time & FPS tracking
- [ ] Gameplay mechanics (upcoming phases)
