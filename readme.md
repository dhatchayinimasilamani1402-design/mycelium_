# Hyphae Network Clepsydra

**Phase 32 — Level 6: Mycelium Grand Finale**

A 2D HTML5 Canvas racing game set in a dark, bioluminescent underground fungal grove.

## Project Structure

- `index.html` — Semantic layout pairing the `1000×600` `<canvas id="gameCanvas">` with HUD chrome, Track View dock (`LEVEL`, `ALIGNED`, `SCORE`, `TIMER`, `DRIP TIMING`, `Restart`), menu/selection/instruction screens (Sectors 01–06), and the Victory / Progression summary screen.
- `style.css` — Dark green, brown, and cyan subterranean fungal theme with glowing borders, smooth button hover animations, locked-sector styling, victory animations, and responsive `1000:600` layout scaling across all six sector cards.
- `main.js` — `GameEngine` and `CanvasRenderer` running Sectors 01–06: modular level blueprints including `Spore Hollow`, `Crystal Siphon Raceway`, `Amber Spore Forest`, `Cyan Underground Maze`, `Dual Vessel Circuit`, and `Mycelium Grand Finale` (12 converging branching hyphae pathways, 4 dead-end spurs, 4 rapid vessels, 6 fast-cycling colored barriers, 6 sequence water gates, 10 mixed static & moving hazards, Finish Portal victory detection, and progression unlocking).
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
- [x] Full playable Level 1 gameplay loop: live countdown timer, water drip beat challenges (`+100` rhythm bonus), Finish Gate completion condition (`+250` clear + time bonus), timeout handling, and Play Again / Next Sector progression
- [x] Level 1 dead-end spurs (`DE1`–`DE3`), cycling dormant spore obstacles (`dormant -> warning -> blooming`), amber/coral warning telegraphs & proximity alerts, and beginner-friendly player collision separation
- [x] Level 1 completion & progression: victory shockwave & spore burst animation, Final Score & Best Score display, strict Level 2 unlock only upon Level 1 completion, and `Continue to Level 2` progression button
- [x] Level 2 (`Crystal Siphon Raceway`): glowing crystal underground cavern environment, new twin-crest racing pathways (`R1`–`R6`, `X1`–`X5`), 3 clickable crystal water siphons, timed gate challenges (`+175` rush bonus), moving crystal drone obstacles, adept-tier difficulty scaling, and full playable victory unlocking Sector 03
- [x] Level 3 (`Amber Spore Forest`): dark amber fungal forest environment, glowing orange mushroom clusters, 7 branching racing pathways (`FB1`–`FB7`), 8 dormant spore obstacles (spurs & active branch forks), 5 patrolling moving spore hazards, timed water siphons (`+75` surge window / recharge cooldown), amber color barriers (`-10` bounce hazard), challenging multi-stage gate sequences, and Master-tier completion detection
- [x] Level 4 (`Cyan Underground Maze`): glowing cyan underground labyrinth (`LEVEL4_MAZE_MONOLITHS`), 6 perimeter lanes (`MZ1`–`MZ6`), 13 labyrinth switchbacks (`MB1`–`MB13`), 5 confusing false-turn decoy spurs (`MDE1`–`MDE5`), 3 timed siphons (`core-maze-siphon` linked to 3 vessels), 6 multi-stage water gates, 6 patrolling moving `maze-sentinel` obstacles (`-18` bounce penalty), tighter timing/match challenges (`52s`, `0.036` tolerance, `10.5s` lock), and Labyrinth-tier victory detection
- [x] Level 5 (`Dual Vessel Circuit`): fungal racing circuit reusing grove backdrop/trees/mushrooms with 2 twin clepsydra vessels (`WEST TWIN`, `EAST TWIN`), 8 dual-wing branching hyphae pathways (`DB1`–`DB8`), 3 timed siphons (`nexus-twin-siphon` feeding both vessels), 4 timed sequence water gates, 4 color barriers, 8 static + patrolling obstacles, 4 dormant spore obstacles, and Apex-tier completion detection
- [x] Level 6 (`Mycelium Grand Finale`): apex fungal convergence cavern uniting fungal trees, glowing mushrooms, and crystal clusters with 12 converging branching pathways (`GB1`–`GB12`), 4 dead-end spurs (`GDE1`–`GDE4`), 4 high-speed vessels (`50s`, `0.034` tolerance, `10s` seal lock), 6 rapid-cycling colored barriers, 6 timed sequence water gates, 10 mixed static/moving hazards (`spore-hazard`, `crystal-drone`, `maze-sentinel`), 6 dormant spores, and Grand Finale victory detection (`+1000` bonus)
