# Hyphae Network Clepsydra

**Phase 04 — Fungal Theme Styling**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal network.

## Project Structure

- `index.html` — Semantic page layout pairing the `1000×600` `<canvas id="gameCanvas">` background with consistent HUD chrome and screen views (`Main Menu`, `Play Standby`, `Level Selection`, `Instructions`).
- `style.css` — Dark subterranean fungal theme with glowing emerald-green and cyan borders, display/monospace typography, smooth button hover shimmer animations, and responsive `1000:600` layout scaling.
- `main.js` — DPR-aware canvas background rendering (hyphae bio-pulses, fungal silhouettes, drifting spores) and interactive screen/level state synchronization.
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling
- [x] Dark underground fungal theme with glowing green & cyan CSS + canvas effects
- [x] Smooth button hover animations, refined borders, and consistent visual design across all screens
- [x] Interactive Main Menu, Play Standby, Level Selection, and Instructions screens
- [ ] Gameplay mechanics (upcoming phases)
