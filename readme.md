# Hyphae Network Clepsydra

**Phase 06 — Underground Fungal Grove Environment**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal grove.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, engine telemetry (`CURRENT LEVEL`, `PLAYER SCORE`, `CLEPSYDRA TIMER`), and screen views.
- `style.css` — Dark green, brown, and cyan subterranean fungal theme with glowing borders, smooth button hover animations, and responsive `1000:600` layout scaling.
- `main.js` — Core `GameEngine` and `CanvasRenderer` rendering the 2D underground fungal grove (glowing mushrooms, fungal trees, organic roots, underground pathways, hyphae bio-pulses, and drifting glowing particles) inside a `requestAnimationFrame()` loop.
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling & `CanvasRenderer` pipeline
- [x] Underground fungal grove 2D background (dark green, brown, cyan palette)
- [x] Glowing mushrooms, fungal trees, organic roots, underground pathways, and drifting particles
- [x] Core `GameEngine` initialized (`gameState`, `currentLevel`, `score`, `timer`, `requestAnimationFrame()`)
- [ ] Gameplay mechanics (upcoming phases)

