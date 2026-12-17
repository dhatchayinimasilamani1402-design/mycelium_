# Hyphae Network Clepsydra

**Phase 03 — Main Menu**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal network.

## Project Structure

- `index.html` — Semantic page layout hosting the responsive `.canvas-frame` and `1000×600` `<canvas id="gameCanvas">` element.
- `style.css` — Dark subterranean styling with glowing green/cyan ambient framing and aspect-ratio-locked responsive scaling.
- `main.js` — DPR-aware canvas initialization, layered dark fungal background with animated green/cyan spores and hyphae bio-pulses, and an interactive Main Menu (`Play Game`, `Level Selection`, `Instructions`).
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling
- [x] Dark underground fungal background with glowing green & cyan visual effects
- [x] Interactive Main Menu (`Play Game`, `Level Selection`, `Instructions`) with pointer & keyboard support
- [x] Interactive Level Selection & Instructions sub-screens with Back navigation
- [ ] Gameplay mechanics (upcoming phases)
