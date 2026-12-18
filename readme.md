# Hyphae Network Clepsydra

**Phase 21 — Level 1 Tutorial Environment**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal grove.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, Track View dock (`LEVEL`, `ALIGNED`, `SCORE`, `TIMER`, and `DRIP TIMING`), and menu/selection/instruction screens.
- `style.css` — Dark green, brown, and cyan subterranean fungal theme with glowing borders, smooth button hover animations, and responsive `1000:600` layout scaling.
- `main.js` — `GameEngine` and `CanvasRenderer` rendering the underground fungal grove, interconnected hyphae pathways, clickable water-drip siphon stations, interactive cyan/blue clepsydra vessels, easy beginner obstacles & generous Level 1 gates, color-coded barriers, and an interactive 4-step Level 1 Tutorial guide.
- `readme.md` — Project overview, structure, and status.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local HTTP server:

```bash
npx serve .
```

## Current Status

- [x] Responsive `1000×600` HTML5 canvas with DPR scaling & `CanvasRenderer` pipeline
- [x] Underground fungal grove 2D background & interconnected hyphae racing pathways
- [x] Clickable blue & cyan water-drip siphon pipes & interactive clepsydra water-level vessels
- [x] Fantasy fungal explorer with smooth running & idle animations, 2D directional lean/eye/scarf animation, footstep spore rings & walking particle effects, and glowing aura effects
- [x] Keyboard (`Arrow`/`WASD`) + mouse controls and collision detection with overlap prevention
- [x] Clepsydra vessel alignment mechanics (mouse click & `Space`/`E` proximity alignment, `+150` / `+225` beat bonus, `+300` circuit completion, `-25` misalignment feedback)
- [x] Automatic water drip mechanics, adjustable drip timing (`0.50x–2.00x` via HUD buttons, canvas dial, or `[`/`]` keys), capillary water flow animations, and timing-based vessel filling & visual cadence feedback
- [x] Animated pathway gates with timed opening on water-level match/alignment, automatic closing countdowns, player traversal/toggle interaction, and open/closed barrier states
- [x] Strict vessel level matching & gate-unlock validation (`compareVesselWaterLevel`, `isGateUnlockAllowed`) preventing incorrect gate opening with HUD & canvas delta/rejection feedback
- [x] Color-coded barrier system (`Red`, `Amber`, `Cyan`) across inner branches with timed activation, automatic color cycling, player collision/pass responses, multi-layer glow effects, and drip/vessel synchronization
- [x] Beginner-friendly Level 1 Tutorial Environment (`Spore Hollow`) featuring gentle flow (`75s`, `0.08` tolerance), easy obstacles (`r=6`, `0.28` bounce), route chevrons, siphon station beacons, and a 4-step interactive tutorial guide (`+150` completion bonus)
