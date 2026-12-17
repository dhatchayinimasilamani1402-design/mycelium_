# Hyphae Network Clepsydra

**Phase 09 — Clepsydra Vessel Objects**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal grove.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, Track View dock, and menu/selection/instruction screens.
- `style.css` — Dark green, brown, and cyan subterranean fungal theme with glowing borders, smooth button hover animations, and responsive `1000:600` layout scaling.
- `main.js` — `GameEngine` and `CanvasRenderer` rendering the underground fungal grove, interconnected hyphae pathways, glowing blue/cyan water-drip siphon mechanism, and transparent animated clepsydra water vessels (`WEST`, `NORTH`, `EAST`, `GATE`).
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling & `CanvasRenderer` pipeline
- [x] Underground fungal grove 2D background & interconnected hyphae racing pathways
- [x] Glowing blue & cyan water-drip siphon pipes with smooth arc-length droplet motion
- [x] Multiple transparent clepsydra vessel objects with animated glowing cyan water filling
- [x] Core `GameEngine` initialized (`gameState`, `currentLevel`, `score`, `timer`, `requestAnimationFrame()`)
- [ ] Active racing movement & gameplay mechanics (upcoming phases)
