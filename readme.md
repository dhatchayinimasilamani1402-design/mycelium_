# Hyphae Network Clepsydra

**Phase 02 — HTML5 Canvas Structure**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal network.

## Project Structure

- `index.html` — Semantic page layout hosting the responsive `.canvas-frame` and `1000×600` `<canvas id="gameCanvas">` element.
- `style.css` — Dark subterranean styling and aspect-ratio-locked responsive container scaling across viewports.
- `main.js` — DPR-aware canvas initialization (`initCanvas`, `configureCanvasResolution`), offscreen underground fungal background buffer (`buildBackgroundBuffer`), structured game screen layout (`drawScreenLayout`), and welcome overlay (`drawWelcomePanel`).
- `readme.md` — Project overview, structure, and phase status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas container with locked 5:3 aspect ratio
- [x] DPR-aware canvas initialization and resize handling
- [x] Layered dark underground fungal background with soil strata, hyphae veins, and ambient spores
- [x] Structured game screen layout (header bar, cavern playfield frame, welcome panel, footer status strip)
- [ ] Gameplay mechanics (upcoming phases)
