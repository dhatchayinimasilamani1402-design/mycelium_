# Hyphae Network Clepsydra

**Phase 13 — Mouse Interaction**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal grove.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, Track View dock (`LEVEL`, `MATCHED`, `SCORE`, `TIMER`), and menu/selection/instruction screens.
- `style.css` — Dark green, brown, and cyan subterranean fungal theme with glowing borders, smooth button hover animations, and responsive `1000:600` layout scaling.
- `main.js` — `GameEngine` and `CanvasRenderer` rendering the underground fungal grove, interconnected hyphae pathways, clickable water-drip siphon pipes, interactive cyan/blue clepsydra vessels, Fantasy Fungal Explorer with `Arrow`/`WASD` movement & path boundary restrictions, and smooth mouse click/hover feedback.
- `readme.md` — Project overview, structure, and status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling & `CanvasRenderer` pipeline
- [x] Underground fungal grove 2D background & interconnected hyphae racing pathways
- [x] Clickable blue & cyan water-drip siphon pipes with click surge waves and vessel transfer pulses
- [x] Interactive clepsydra water-level measurement vessels with hover glow and click water surges
- [x] Fantasy fungal explorer with idle/running animations, `Arrow`/`WASD` movement, path boundary restrictions, and canvas-edge clamping
- [x] Simultaneous mouse + keyboard controls with visual click burst feedback
