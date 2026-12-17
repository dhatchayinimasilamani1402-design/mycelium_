"use strict";

/**
 * Hyphae Network Clepsydra — Phase 05: JavaScript Game Engine Initialization
 * Implements the core game state environment, current level tracking,
 * player score & clepsydra timer state, requestAnimationFrame() game loop,
 * and layered CanvasRenderer system without gameplay mechanics yet.
 */

const GAME_CONFIG = {
  logicalWidth: 1000,
  logicalHeight: 600,
  maxDpr: 2,
  maxDeltaSeconds: 0.1,
};

const GAME_STATES = Object.freeze({
  MENU: "menu",
  PLAY: "play",
  LEVELS: "levels",
  INSTRUCTIONS: "instructions",
});

const PALETTE = {
  soilTop: "#020605",
  soilMid: "#071412",
  soilDeep: "#030707",
  greenGlow: "rgba(52, 211, 153, 0.15)",
  cyanGlow: "rgba(34, 211, 238, 0.13)",
  strataLine: "rgba(103, 232, 249, 0.04)",
  hyphaeGreen: "rgba(74, 222, 128, 0.22)",
  hyphaeCyan: "rgba(34, 211, 238, 0.19)",
  sporeGreen: "#4ade80",
  sporeCyan: "#22d3ee",
  accentGreen: "#4ade80",
  accentCyan: "#22d3ee",
  accentMint: "#6ee7b7",
};

const LEVELS = [
  {
    id: 1,
    code: "SECTOR 01",
    name: "Spore Hollow",
    difficulty: "Initiate",
    clepsydraFlow: "Calm Flow",
    baseDuration: 60,
    ambientTint: "rgba(74, 222, 128, 0.07)",
  },
  {
    id: 2,
    code: "SECTOR 02",
    name: "Cyan Veil Cavern",
    difficulty: "Adept",
    clepsydraFlow: "Steady Tide",
    baseDuration: 75,
    ambientTint: "rgba(34, 211, 238, 0.08)",
  },
  {
    id: 3,
    code: "SECTOR 03",
    name: "Abyssal Clepsydra",
    difficulty: "Master",
    clepsydraFlow: "Rapid Surge",
    baseDuration: 90,
    ambientTint: "rgba(110, 231, 183, 0.08)",
  },
];

/**
 * Subterranean hyphae branch curves rendered along the cavern margins.
 */
const BACKGROUND_HYPHAE = [
  { startX: 0, startY: 125, cp1X: 155, cp1Y: 82, cp2X: 250, cp2Y: 215, endX: 415, endY: 158, width: 2.3, tone: "green" },
  { startX: 168, startY: 118, cp1X: 222, cp1Y: 60, cp2X: 298, cp2Y: 42, endX: 382, endY: 16, width: 1.4, tone: "cyan" },
  { startX: 0, startY: 478, cp1X: 145, cp1Y: 432, cp2X: 265, cp2Y: 534, endX: 438, endY: 492, width: 2.1, tone: "cyan" },
  { startX: 205, startY: 470, cp1X: 258, cp1Y: 536, cp2X: 320, cp2Y: 572, endX: 396, endY: 598, width: 1.3, tone: "green" },
  { startX: 1000, startY: 116, cp1X: 830, cp1Y: 176, cp2X: 736, cp2Y: 80, endX: 588, endY: 144, width: 2.3, tone: "cyan" },
  { startX: 820, startY: 138, cp1X: 772, cp1Y: 72, cp2X: 710, cp2Y: 42, endX: 650, endY: 4, width: 1.4, tone: "green" },
  { startX: 1000, startY: 486, cp1X: 840, cp1Y: 430, cp2X: 728, cp2Y: 538, endX: 572, endY: 476, width: 2.1, tone: "green" },
  { startX: 784, startY: 482, cp1X: 736, cp1Y: 542, cp2X: 676, cp2Y: 574, endX: 616, endY: 598, width: 1.3, tone: "cyan" },
];

/**
 * Decorative glowing mushroom silhouettes along the subterranean cavern floor.
 */
const FUNGAL_CAPS = [
  { x: 76, y: 532, stemH: 34, capW: 36, capH: 18, color: PALETTE.accentGreen },
  { x: 114, y: 534, stemH: 22, capW: 24, capH: 12, color: PALETTE.accentCyan },
  { x: 892, y: 532, stemH: 32, capW: 34, capH: 17, color: PALETTE.accentCyan },
  { x: 928, y: 534, stemH: 20, capW: 22, capH: 11, color: PALETTE.accentGreen },
];

/**
 * Ambient bioluminescent spores drifting in the dark cavern.
 */
const AMBIENT_SPORES = [
  { x: 86, y: 110, radius: 2.2, phase: 0.2, speed: 0.7, drift: 7, color: PALETTE.sporeGreen },
  { x: 196, y: 202, radius: 1.8, phase: 1.3, speed: 0.9, drift: 5, color: PALETTE.sporeCyan },
  { x: 132, y: 334, radius: 2.6, phase: 2.1, speed: 0.6, drift: 8, color: PALETTE.sporeGreen },
  { x: 90, y: 468, radius: 1.9, phase: 3.0, speed: 0.8, drift: 6, color: PALETTE.sporeCyan },
  { x: 254, y: 492, radius: 2.1, phase: 0.9, speed: 0.7, drift: 6, color: PALETTE.sporeGreen },
  { x: 468, y: 92, radius: 1.8, phase: 2.6, speed: 0.9, drift: 5, color: PALETTE.sporeCyan },
  { x: 678, y: 100, radius: 2.3, phase: 1.8, speed: 0.65, drift: 7, color: PALETTE.sporeGreen },
  { x: 874, y: 178, radius: 2.5, phase: 0.5, speed: 0.75, drift: 8, color: PALETTE.sporeCyan },
  { x: 912, y: 326, radius: 2.0, phase: 2.9, speed: 0.85, drift: 6, color: PALETTE.sporeGreen },
  { x: 836, y: 462, radius: 2.2, phase: 1.1, speed: 0.7, drift: 7, color: PALETTE.sporeCyan },
  { x: 742, y: 498, radius: 1.7, phase: 3.4, speed: 0.9, drift: 5, color: PALETTE.sporeGreen },
  { x: 540, y: 504, radius: 2.0, phase: 2.2, speed: 0.75, drift: 6, color: PALETTE.sporeCyan },
];

/**
 * Evaluates a point along a cubic Bezier curve for t in [0, 1].
 */
function getCubicBezierPoint(curve, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x:
      uuu * curve.startX +
      3 * uu * t * curve.cp1X +
      3 * u * tt * curve.cp2X +
      ttt * curve.endX,
    y:
      uuu * curve.startY +
      3 * uu * t * curve.cp1Y +
      3 * u * tt * curve.cp2Y +
      ttt * curve.endY,
  };
}

/**
 * Central game state environment initialized for Phase 05 and future phases.
 */
const gameState = {
  phase: "game-engine",
  currentState: GAME_STATES.MENU,
  currentLevel: 1,
  score: 0,
  highScore: 0,
  timer: {
    duration: LEVELS[0].baseDuration,
    remaining: LEVELS[0].baseDuration,
    elapsed: 0,
    isTicking: false,
  },
  environment: {
    biome: "subterranean-mycelium",
    bioluminescence: 1.0,
    pulsePhase: 0,
    sporeDensity: AMBIENT_SPORES.length,
  },
  loop: {
    isInitialized: false,
    isRunning: false,
    rafId: null,
    frameCount: 0,
    lastTimestamp: 0,
    deltaTime: 0,
    totalElapsed: 0,
    fps: 60,
    fpsSampleFrames: 0,
    fpsSampleTime: 0,
  },
  entities: {
    player: null,
    track: null,
    spores: [],
  },
};

const domRefs = {
  overlay: null,
  screens: {},
  sectorCards: [],
  activeSectorBadge: null,
  standbyLevelTitle: null,
  standbyLevelMeta: null,
  hudLevelValue: null,
  hudScoreValue: null,
  hudTimerValue: null,
  engineStatusBadge: null,
  engineFpsBadge: null,
  footerHint: null,
  lastFpsText: "",
};

/**
 * Canvas Rendering System — manages DPR scaling, offscreen caching, and layered drawing.
 */
const CanvasRenderer = {
  canvas: null,
  ctx: null,
  dpr: 1,
  backgroundBuffer: null,

  /**
   * Initializes the 1000x600 canvas context and builds static background layers.
   * @returns {boolean}
   */
  init() {
    const canvas = document.getElementById("gameCanvas");
    if (!canvas) {
      console.error("Canvas element #gameCanvas was not found in the DOM.");
      return false;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      console.error("Failed to acquire 2D rendering context.");
      return false;
    }

    this.canvas = canvas;
    this.ctx = ctx;
    this.configureResolution();
    this.backgroundBuffer = this.buildBackgroundBuffer();
    return true;
  },

  /**
   * Applies DPR scaling while preserving the logical 1000x600 coordinate space.
   */
  configureResolution() {
    if (!this.canvas || !this.ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, GAME_CONFIG.maxDpr);
    this.dpr = dpr;

    this.canvas.width = Math.round(GAME_CONFIG.logicalWidth * dpr);
    this.canvas.height = Math.round(GAME_CONFIG.logicalHeight * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  /**
   * Pre-renders static underground fungal strata, hyphae veins, and silhouettes.
   */
  buildBackgroundBuffer() {
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const buffer = document.createElement("canvas");
    buffer.width = logicalWidth;
    buffer.height = logicalHeight;

    const bctx = buffer.getContext("2d");
    if (!bctx) return null;

    const soilGradient = bctx.createLinearGradient(0, 0, 0, logicalHeight);
    soilGradient.addColorStop(0, PALETTE.soilTop);
    soilGradient.addColorStop(0.5, PALETTE.soilMid);
    soilGradient.addColorStop(1, PALETTE.soilDeep);
    bctx.fillStyle = soilGradient;
    bctx.fillRect(0, 0, logicalWidth, logicalHeight);

    const greenGlow = bctx.createRadialGradient(
      logicalWidth * 0.34,
      logicalHeight * 0.42,
      30,
      logicalWidth * 0.34,
      logicalHeight * 0.42,
      430
    );
    greenGlow.addColorStop(0, PALETTE.greenGlow);
    greenGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    bctx.fillStyle = greenGlow;
    bctx.fillRect(0, 0, logicalWidth, logicalHeight);

    const cyanGlow = bctx.createRadialGradient(
      logicalWidth * 0.68,
      logicalHeight * 0.56,
      30,
      logicalWidth * 0.68,
      logicalHeight * 0.56,
      420
    );
    cyanGlow.addColorStop(0, PALETTE.cyanGlow);
    cyanGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    bctx.fillStyle = cyanGlow;
    bctx.fillRect(0, 0, logicalWidth, logicalHeight);

    // Subtle horizontal soil strata lines
    bctx.save();
    bctx.strokeStyle = PALETTE.strataLine;
    bctx.lineWidth = 1;
    for (let y = 92; y < logicalHeight; y += 70) {
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.bezierCurveTo(
        logicalWidth * 0.33,
        y - 10,
        logicalWidth * 0.66,
        y + 10,
        logicalWidth,
        y - 4
      );
      bctx.stroke();
    }
    bctx.restore();

    // Branching subterranean hyphae filaments
    bctx.save();
    bctx.lineCap = "round";
    for (const strand of BACKGROUND_HYPHAE) {
      bctx.beginPath();
      bctx.moveTo(strand.startX, strand.startY);
      bctx.bezierCurveTo(
        strand.cp1X,
        strand.cp1Y,
        strand.cp2X,
        strand.cp2Y,
        strand.endX,
        strand.endY
      );
      bctx.strokeStyle =
        strand.tone === "cyan" ? PALETTE.hyphaeCyan : PALETTE.hyphaeGreen;
      bctx.lineWidth = strand.width;
      bctx.stroke();
    }
    bctx.restore();

    // Subtle glowing fungal silhouettes along bottom corners
    bctx.save();
    for (const cap of FUNGAL_CAPS) {
      bctx.strokeStyle = "rgba(167, 243, 208, 0.18)";
      bctx.lineWidth = 2.5;
      bctx.beginPath();
      bctx.moveTo(cap.x, cap.y);
      bctx.quadraticCurveTo(cap.x - 3, cap.y - cap.stemH * 0.5, cap.x, cap.y - cap.stemH);
      bctx.stroke();

      bctx.fillStyle = "rgba(6, 22, 19, 0.92)";
      bctx.strokeStyle = cap.color;
      bctx.globalAlpha = 0.4;
      bctx.lineWidth = 1.5;
      bctx.beginPath();
      bctx.ellipse(
        cap.x,
        cap.y - cap.stemH,
        cap.capW * 0.5,
        cap.capH * 0.55,
        0,
        Math.PI,
        0
      );
      bctx.closePath();
      bctx.fill();
      bctx.stroke();
    }
    bctx.restore();

    return buffer;
  },

  /**
   * Clears the logical 1000x600 canvas frame.
   */
  clear() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, GAME_CONFIG.logicalWidth, GAME_CONFIG.logicalHeight);
  },

  /**
   * Draws the cached background and animated hyphae/spore layers.
   */
  renderBackgroundLayer(state) {
    const ctx = this.ctx;
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const elapsedSeconds = state.loop.totalElapsed;

    if (this.backgroundBuffer) {
      ctx.drawImage(this.backgroundBuffer, 0, 0, logicalWidth, logicalHeight);
    } else {
      ctx.fillStyle = PALETTE.soilMid;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    }

    // Animated hyphae bio-pulses
    ctx.save();
    for (let i = 0; i < BACKGROUND_HYPHAE.length; i += 2) {
      const strand = BACKGROUND_HYPHAE[i];
      const t = ((elapsedSeconds * 0.16 + i * 0.23) % 1 + 1) % 1;
      const pt = getCubicBezierPoint(strand, t);
      const pulseColor = strand.tone === "cyan" ? PALETTE.sporeCyan : PALETTE.sporeGreen;

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
      ctx.fillStyle =
        strand.tone === "cyan" ? "rgba(34, 211, 238, 0.13)" : "rgba(74, 222, 128, 0.13)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = pulseColor;
      ctx.fill();
    }
    ctx.restore();

    // Ambient bioluminescent spores
    ctx.save();
    for (const spore of AMBIENT_SPORES) {
      const pulse =
        (0.65 + 0.35 * Math.sin(elapsedSeconds * 1.8 + spore.phase)) *
        state.environment.bioluminescence;
      const offsetY = Math.sin(elapsedSeconds * spore.speed + spore.phase) * spore.drift;
      const py = spore.y + offsetY;

      ctx.globalAlpha = pulse * 0.24;
      ctx.beginPath();
      ctx.arc(spore.x, py, spore.radius * 4.4, 0, Math.PI * 2);
      ctx.fillStyle = spore.color;
      ctx.fill();

      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(spore.x, py, spore.radius, 0, Math.PI * 2);
      ctx.fillStyle = spore.color;
      ctx.fill();
    }
    ctx.restore();
  },

  /**
   * Renders subtle level-aware atmospheric glow tied to the current level environment.
   */
  renderEnvironmentLayer(state) {
    const ctx = this.ctx;
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const level = GameEngine.getCurrentLevel();
    const breath = 0.75 + 0.25 * Math.sin(state.environment.pulsePhase);

    ctx.save();
    ctx.globalAlpha = breath;
    const aura = ctx.createRadialGradient(
      logicalWidth / 2,
      logicalHeight / 2,
      40,
      logicalWidth / 2,
      logicalHeight / 2,
      380
    );
    aura.addColorStop(0, level.ambientTint);
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    ctx.restore();
  },

  /**
   * Executes the full canvas rendering pipeline for the current engine frame.
   */
  render(state) {
    if (!this.ctx) return;
    this.clear();
    this.renderBackgroundLayer(state);
    this.renderEnvironmentLayer(state);
  },
};

/**
 * Core Game Engine — orchestrates state environment, level/score/timer tracking,
 * requestAnimationFrame() loop, and rendering synchronization.
 */
const GameEngine = {
  /**
   * Returns the metadata object for the active level.
   */
  getCurrentLevel() {
    return LEVELS.find((lvl) => lvl.id === gameState.currentLevel) || LEVELS[0];
  },

  /**
   * Formats score as a zero-padded 4+ digit string.
   */
  formatScore(score) {
    return String(Math.max(0, Math.floor(score))).padStart(4, "0");
  },

  /**
   * Formats timer seconds with tenth-of-a-second precision.
   */
  formatTimer(seconds) {
    return `${Math.max(0, seconds).toFixed(1)}s`;
  },

  /**
   * Resets score and timer metrics for the currently selected level.
   */
  resetRunState() {
    const level = this.getCurrentLevel();
    gameState.score = 0;
    gameState.timer.duration = level.baseDuration;
    gameState.timer.remaining = level.baseDuration;
    gameState.timer.elapsed = 0;
    gameState.timer.isTicking = false;
    this.syncUiState();
  },

  /**
   * Updates the active level and resets timer configuration to match it.
   */
  setLevel(levelId) {
    const validLevel = LEVELS.find((lvl) => lvl.id === Number(levelId));
    if (!validLevel) return;

    gameState.currentLevel = validLevel.id;
    this.resetRunState();
  },

  /**
   * Transitions between engine UI states ("menu" | "play" | "levels" | "instructions").
   */
  setState(nextState, moveFocus = true) {
    if (!domRefs.screens[nextState]) return;
    gameState.currentState = nextState;

    if (domRefs.overlay) {
      domRefs.overlay.dataset.activeScreen = nextState;
    }

    for (const [name, section] of Object.entries(domRefs.screens)) {
      if (!section) continue;
      const isActive = name === nextState;
      section.hidden = !isActive;
      section.classList.toggle("is-active", isActive);
    }

    if (domRefs.footerHint) {
      domRefs.footerHint.textContent =
        nextState === GAME_STATES.MENU
          ? "HOVER OR USE TAB / ↑ ↓ + ENTER"
          : "CLICK BACK OR PRESS ESC FOR MAIN MENU";
    }

    this.syncUiState();

    if (moveFocus) {
      const activeSection = domRefs.screens[nextState];
      const preferredFocus =
        activeSection.querySelector(".is-selected") ||
        activeSection.querySelector("button");
      if (preferredFocus) {
        preferredFocus.focus({ preventScroll: true });
      }
    }
  },

  /**
   * Synchronizes current level, score, and timer values to the DOM HUD.
   */
  syncUiState() {
    const activeLevel = this.getCurrentLevel();
    const formattedScore = this.formatScore(gameState.score);
    const formattedTimer = this.formatTimer(gameState.timer.remaining);

    if (domRefs.activeSectorBadge) {
      domRefs.activeSectorBadge.textContent = `${activeLevel.code}: ${activeLevel.name.toUpperCase()}`;
    }
    if (domRefs.standbyLevelTitle) {
      domRefs.standbyLevelTitle.textContent = `${activeLevel.code}: ${activeLevel.name}`;
    }
    if (domRefs.standbyLevelMeta) {
      domRefs.standbyLevelMeta.textContent = `Difficulty: ${activeLevel.difficulty} • Flow: ${activeLevel.clepsydraFlow}`;
    }
    if (domRefs.hudLevelValue) {
      domRefs.hudLevelValue.textContent = `${String(activeLevel.id).padStart(2, "0")} • ${activeLevel.name}`;
    }
    if (domRefs.hudScoreValue) {
      domRefs.hudScoreValue.textContent = formattedScore;
    }
    if (domRefs.hudTimerValue) {
      domRefs.hudTimerValue.textContent = formattedTimer;
    }

    for (const card of domRefs.sectorCards) {
      const isSelected = Number(card.dataset.levelId) === activeLevel.id;
      card.classList.toggle("is-selected", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
      const statusEl = card.querySelector(".sector-status");
      if (statusEl) {
        statusEl.textContent = isSelected ? "● SELECTED SECTOR" : "CLICK TO SELECT";
      }
    }
  },

  /**
   * Updates engine timing, ambient environment state, and guarded timer hooks.
   */
  update(deltaTime) {
    const { loop, environment, timer } = gameState;

    loop.deltaTime = deltaTime;
    loop.totalElapsed += deltaTime;
    loop.frameCount += 1;
    environment.pulsePhase = (environment.pulsePhase + deltaTime * 1.4) % (Math.PI * 2);

    // Timer ticks only when gameplay is active in future phases
    if (timer.isTicking) {
      timer.elapsed += deltaTime;
      timer.remaining = Math.max(0, timer.remaining - deltaTime);
    }

    // Smooth FPS readout updated twice per second
    loop.fpsSampleFrames += 1;
    loop.fpsSampleTime += deltaTime;
    if (loop.fpsSampleTime >= 0.5) {
      loop.fps = Math.round(loop.fpsSampleFrames / loop.fpsSampleTime);
      loop.fpsSampleFrames = 0;
      loop.fpsSampleTime = 0;

      const fpsText = `LOOP: ${loop.fps} FPS`;
      if (domRefs.engineFpsBadge && fpsText !== domRefs.lastFpsText) {
        domRefs.engineFpsBadge.textContent = fpsText;
        domRefs.lastFpsText = fpsText;
      }
    }
  },

  /**
   * Main requestAnimationFrame() callback.
   */
  tick: (timestamp) => {
    const { loop } = gameState;
    if (!loop.isRunning) return;

    if (!loop.lastTimestamp) {
      loop.lastTimestamp = timestamp;
    }

    const deltaSeconds = Math.min(
      Math.max((timestamp - loop.lastTimestamp) / 1000, 0),
      GAME_CONFIG.maxDeltaSeconds
    );
    loop.lastTimestamp = timestamp;

    GameEngine.update(deltaSeconds);
    CanvasRenderer.render(gameState);

    loop.rafId = window.requestAnimationFrame(GameEngine.tick);
  },

  /**
   * Starts the requestAnimationFrame() game loop safely.
   */
  start() {
    if (gameState.loop.isRunning) return;

    gameState.loop.isRunning = true;
    gameState.loop.lastTimestamp = performance.now();
    gameState.loop.rafId = window.requestAnimationFrame(this.tick);
  },

  /**
   * Stops the requestAnimationFrame() game loop cleanly.
   */
  stop() {
    gameState.loop.isRunning = false;
    if (gameState.loop.rafId !== null) {
      window.cancelAnimationFrame(gameState.loop.rafId);
      gameState.loop.rafId = null;
    }
  },

  /**
   * Initializes DOM references, event listeners, renderer, and engine loop.
   */
  init() {
    if (!CanvasRenderer.init()) return;

    initUiRefs();
    bindUiEvents();
    this.resetRunState();
    this.setState(GAME_STATES.MENU, false);

    gameState.loop.isInitialized = true;
    this.start();
  },
};

/**
 * Caches references to the CSS-styled UI overlay elements.
 */
function initUiRefs() {
  domRefs.overlay = document.querySelector(".ui-overlay");
  domRefs.screens = {
    [GAME_STATES.MENU]: document.getElementById("screen-menu"),
    [GAME_STATES.PLAY]: document.getElementById("screen-play"),
    [GAME_STATES.LEVELS]: document.getElementById("screen-levels"),
    [GAME_STATES.INSTRUCTIONS]: document.getElementById("screen-instructions"),
  };
  domRefs.sectorCards = Array.from(document.querySelectorAll(".sector-card"));
  domRefs.activeSectorBadge = document.getElementById("activeSectorBadge");
  domRefs.standbyLevelTitle = document.getElementById("standbyLevelTitle");
  domRefs.standbyLevelMeta = document.getElementById("standbyLevelMeta");
  domRefs.hudLevelValue = document.getElementById("hudLevelValue");
  domRefs.hudScoreValue = document.getElementById("hudScoreValue");
  domRefs.hudTimerValue = document.getElementById("hudTimerValue");
  domRefs.engineStatusBadge = document.getElementById("engineStatusBadge");
  domRefs.engineFpsBadge = document.getElementById("engineFpsBadge");
  domRefs.footerHint = document.getElementById("footerHint");
}

/**
 * Wires up UI button navigation, sector selection, resize, and visibility events.
 */
function bindUiEvents() {
  const navButtons = document.querySelectorAll("[data-action='goto']");
  for (const btn of navButtons) {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      if (target) {
        GameEngine.setState(target, true);
      }
    });
  }

  for (const card of domRefs.sectorCards) {
    card.addEventListener("click", () => {
      const levelId = Number(card.dataset.levelId);
      if (levelId) {
        GameEngine.setLevel(levelId);
      }
    });
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("resize", handleResize);
  document.addEventListener("visibilitychange", handleVisibilityChange);
}

/**
 * Supports arrow-key cycling among visible screen buttons and Escape to return.
 */
function handleKeyDown(event) {
  const activeSection = domRefs.screens[gameState.currentState];
  if (!activeSection) return;

  if (event.key === "Escape" && gameState.currentState !== GAME_STATES.MENU) {
    event.preventDefault();
    GameEngine.setState(GAME_STATES.MENU, true);
    return;
  }

  const focusables = Array.from(activeSection.querySelectorAll("button"));
  if (!focusables.length) return;

  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
    event.preventDefault();
    const idx = focusables.indexOf(document.activeElement);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % focusables.length;
    focusables[nextIdx].focus({ preventScroll: true });
  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
    event.preventDefault();
    const idx = focusables.indexOf(document.activeElement);
    const prevIdx =
      idx === -1 ? focusables.length - 1 : (idx - 1 + focusables.length) % focusables.length;
    focusables[prevIdx].focus({ preventScroll: true });
  }
}

/**
 * Re-applies DPR scaling cleanly when the window resizes.
 */
function handleResize() {
  CanvasRenderer.configureResolution();
  if (!gameState.loop.isRunning) {
    CanvasRenderer.render(gameState);
  }
}

/**
 * Resets timestamp tracking after tab switches to avoid delta-time spikes.
 */
function handleVisibilityChange() {
  if (!document.hidden) {
    gameState.loop.lastTimestamp = performance.now();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  GameEngine.init();
});
