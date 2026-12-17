# Hyphae Network Clepsydra

**Phase 07 — Hyphae Network Pathways**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal grove.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, a bottom-docked Track View bar (`#screen-play`) that keeps the circuit unobstructed, and menu/selection/instruction screens.
- `style.css` — Dark green, brown, and cyan subterranean fungal theme with glowing borders, smooth button hover animations, and responsive `1000:600` layout scaling.
- `main.js` — `GameEngine` and `CanvasRenderer` rendering the underground fungal grove plus interconnected glowing green & cyan hyphae racing pathways, branching routes, junction nexus hubs, organic roadbed textures, and animated bio-pulses.
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling & `CanvasRenderer` pipeline
- [x] Underground fungal grove 2D background (dark green, brown, cyan palette)
- [x] Interconnected glowing green & cyan hyphae racing pathways, branching routes, and organic texture
- [x] Clear track layout with junction hubs, start/clepsydra threshold, and unobstructed Track View dock
- [x] Core `GameEngine` initialized (`gameState`, `currentLevel`, `score`, `timer`, `requestAnimationFrame()`)
- [ ] Active racing movement & gameplay mechanics (upcoming phases)
