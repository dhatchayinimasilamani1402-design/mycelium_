"use strict";

/**
 * Hyphae Network Clepsydra — Phase 04: Fungal Theme Styling & Consistent UI
 * Renders the DPR-aware 1000x600 dark underground fungal background on canvas
 * (soil strata, hyphae bio-pulses, mushroom silhouettes, drifting green/cyan spores)
 * and synchronizes the CSS-styled game screens without gameplay mechanics yet.
 */

const GAME_CONFIG = {
  logicalWidth: 1000,
  logicalHeight: 600,
  maxDpr: 2,
};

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
  },
  {
    id: 2,
    code: "SECTOR 02",
    name: "Cyan Veil Cavern",
    difficulty: "Adept",
    clepsydraFlow: "Steady Tide",
  },
  {
    id: 3,
    code: "SECTOR 03",
    name: "Abyssal Clepsydra",
    difficulty: "Master",
    clepsydraFlow: "Rapid Surge",
  },
];

const gameState = {
  phase: "fungal-theme",
  screen: "menu", // "menu" | "play" | "levels" | "instructions"
  selectedLevelId: 1,
  isInitialized: false,
  isRunning: false,
  dpr: 1,
  frameCount: 0,
  elapsedTime: 0,
  lastTimestamp: 0,
  canvas: null,
  ctx: null,
  backgroundBuffer: null,
  player: null,
  track: null,
  clepsydraTimer: 0,
};

const domRefs = {
  overlay: null,
  screens: {},
  sectorCards: [],
  activeSectorBadge: null,
  standbyLevelTitle: null,
  standbyLevelMeta: null,
  footerHint: null,
};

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
 * Initializes the canvas element, 2D context, and DPR-aware backing resolution.
 * @returns {boolean}
 */
function initCanvas() {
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

  gameState.canvas = canvas;
  gameState.ctx = ctx;
  configureCanvasResolution();
  return true;
}

/**
 * Applies DPR scaling while preserving the logical 1000x600 coordinate space.
 */
function configureCanvasResolution() {
  const { canvas, ctx } = gameState;
  if (!canvas || !ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, GAME_CONFIG.maxDpr);
  gameState.dpr = dpr;

  canvas.width = Math.round(GAME_CONFIG.logicalWidth * dpr);
  canvas.height = Math.round(GAME_CONFIG.logicalHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/**
 * Pre-renders static dark subterranean layers onto an offscreen canvas buffer.
 */
function buildBackgroundBuffer() {
  const { logicalWidth, logicalHeight } = GAME_CONFIG;
  const buffer = document.createElement("canvas");
  buffer.width = logicalWidth;
  buffer.height = logicalHeight;

  const bctx = buffer.getContext("2d");
  if (!bctx) return null;

  // Deep underground soil backdrop
  const soilGradient = bctx.createLinearGradient(0, 0, 0, logicalHeight);
  soilGradient.addColorStop(0, PALETTE.soilTop);
  soilGradient.addColorStop(0.5, PALETTE.soilMid);
  soilGradient.addColorStop(1, PALETTE.soilDeep);
  bctx.fillStyle = soilGradient;
  bctx.fillRect(0, 0, logicalWidth, logicalHeight);

  // Dual green & cyan cavern ambient luminescence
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
}

/**
 * Draws the underground background, animated hyphae bio-pulses, and drifting spores.
 */
function drawBackground(context, elapsedSeconds) {
  const { logicalWidth, logicalHeight } = GAME_CONFIG;

  if (gameState.backgroundBuffer) {
    context.drawImage(gameState.backgroundBuffer, 0, 0, logicalWidth, logicalHeight);
  } else {
    context.fillStyle = PALETTE.soilMid;
    context.fillRect(0, 0, logicalWidth, logicalHeight);
  }

  // Animated glowing pulses drifting along select hyphae filaments
  context.save();
  for (let i = 0; i < BACKGROUND_HYPHAE.length; i += 2) {
    const strand = BACKGROUND_HYPHAE[i];
    const t = ((elapsedSeconds * 0.16 + i * 0.23) % 1 + 1) % 1;
    const pt = getCubicBezierPoint(strand, t);
    const pulseColor = strand.tone === "cyan" ? PALETTE.sporeCyan : PALETTE.sporeGreen;

    context.beginPath();
    context.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
    context.fillStyle =
      strand.tone === "cyan" ? "rgba(34, 211, 238, 0.13)" : "rgba(74, 222, 128, 0.13)";
    context.fill();

    context.beginPath();
    context.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
    context.fillStyle = pulseColor;
    context.fill();
  }
  context.restore();

  // Ambient glowing green and cyan spores
  context.save();
  for (const spore of AMBIENT_SPORES) {
    const pulse = 0.65 + 0.35 * Math.sin(elapsedSeconds * 1.8 + spore.phase);
    const offsetY = Math.sin(elapsedSeconds * spore.speed + spore.phase) * spore.drift;
    const py = spore.y + offsetY;

    context.globalAlpha = pulse * 0.24;
    context.beginPath();
    context.arc(spore.x, py, spore.radius * 4.4, 0, Math.PI * 2);
    context.fillStyle = spore.color;
    context.fill();

    context.globalAlpha = pulse;
    context.beginPath();
    context.arc(spore.x, py, spore.radius, 0, Math.PI * 2);
    context.fillStyle = spore.color;
    context.fill();
  }
  context.restore();
}

/**
 * Caches references to the CSS-styled UI overlay elements.
 */
function initUiRefs() {
  domRefs.overlay = document.querySelector(".ui-overlay");
  domRefs.screens = {
    menu: document.getElementById("screen-menu"),
    play: document.getElementById("screen-play"),
    levels: document.getElementById("screen-levels"),
    instructions: document.getElementById("screen-instructions"),
  };
  domRefs.sectorCards = Array.from(document.querySelectorAll(".sector-card"));
  domRefs.activeSectorBadge = document.getElementById("activeSectorBadge");
  domRefs.standbyLevelTitle = document.getElementById("standbyLevelTitle");
  domRefs.standbyLevelMeta = document.getElementById("standbyLevelMeta");
  domRefs.footerHint = document.getElementById("footerHint");
}

/**
 * Updates level-related text and active card states across all screens.
 */
function syncSelectedLevelUI() {
  const activeLevel =
    LEVELS.find((lvl) => lvl.id === gameState.selectedLevelId) || LEVELS[0];

  if (domRefs.activeSectorBadge) {
    domRefs.activeSectorBadge.textContent = `${activeLevel.code}: ${activeLevel.name.toUpperCase()}`;
  }
  if (domRefs.standbyLevelTitle) {
    domRefs.standbyLevelTitle.textContent = `${activeLevel.code}: ${activeLevel.name}`;
  }
  if (domRefs.standbyLevelMeta) {
    domRefs.standbyLevelMeta.textContent = `Difficulty: ${activeLevel.difficulty} • Flow: ${activeLevel.clepsydraFlow}`;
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
}

/**
 * Switches between consistent fungal-themed screens and sets initial focus.
 */
function setScreen(nextScreen, moveFocus = true) {
  if (!domRefs.screens[nextScreen]) return;
  gameState.screen = nextScreen;

  if (domRefs.overlay) {
    domRefs.overlay.dataset.activeScreen = nextScreen;
  }

  for (const [name, section] of Object.entries(domRefs.screens)) {
    if (!section) continue;
    const isActive = name === nextScreen;
    section.hidden = !isActive;
    section.classList.toggle("is-active", isActive);
  }

  if (domRefs.footerHint) {
    domRefs.footerHint.textContent =
      nextScreen === "menu"
        ? "HOVER OR USE TAB / ↑ ↓ + ENTER"
        : "CLICK BACK OR PRESS ESC FOR MAIN MENU";
  }

  if (moveFocus) {
    const activeSection = domRefs.screens[nextScreen];
    const preferredFocus =
      activeSection.querySelector(".is-selected") ||
      activeSection.querySelector("button");
    if (preferredFocus) {
      preferredFocus.focus({ preventScroll: true });
    }
  }
}

/**
 * Wires up click and keyboard navigation for all interactive buttons and sector cards.
 */
function bindUiEvents() {
  const navButtons = document.querySelectorAll("[data-action='goto']");
  for (const btn of navButtons) {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      if (target) setScreen(target);
    });
  }

  for (const card of domRefs.sectorCards) {
    card.addEventListener("click", () => {
      const levelId = Number(card.dataset.levelId);
      if (levelId) {
        gameState.selectedLevelId = levelId;
        syncSelectedLevelUI();
      }
    });
  }

  window.addEventListener("keydown", handleKeyDown);
}

/**
 * Supports arrow-key cycling among visible screen buttons and Escape to return.
 */
function handleKeyDown(event) {
  const activeSection = domRefs.screens[gameState.screen];
  if (!activeSection) return;

  if (event.key === "Escape" && gameState.screen !== "menu") {
    event.preventDefault();
    setScreen("menu");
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
 * Renders one animated background frame onto the 1000x600 canvas.
 */
function renderFrame(timestamp) {
  const { ctx } = gameState;
  if (!ctx) return;

  if (!gameState.lastTimestamp) {
    gameState.lastTimestamp = timestamp;
  }

  const deltaSeconds = Math.min((timestamp - gameState.lastTimestamp) / 1000, 0.1);
  gameState.lastTimestamp = timestamp;
  gameState.elapsedTime += deltaSeconds;
  gameState.frameCount += 1;

  ctx.clearRect(0, 0, GAME_CONFIG.logicalWidth, GAME_CONFIG.logicalHeight);
  drawBackground(ctx, gameState.elapsedTime);

  if (gameState.isRunning) {
    window.requestAnimationFrame(renderFrame);
  }
}

/**
 * Re-applies DPR scaling cleanly when the window resizes.
 */
function handleResize() {
  configureCanvasResolution();
  if (!gameState.isRunning) {
    renderFrame(performance.now());
  }
}

/**
 * Boots the Phase 04 fungal-themed canvas and UI screens without gameplay mechanics.
 */
function initGame() {
  if (!initCanvas()) return;

  initUiRefs();
  bindUiEvents();
  syncSelectedLevelUI();
  setScreen("menu", false);

  gameState.backgroundBuffer = buildBackgroundBuffer();
  gameState.isInitialized = true;
  gameState.isRunning = true;
  gameState.lastTimestamp = performance.now();

  window.addEventListener("resize", handleResize);
  window.requestAnimationFrame(renderFrame);
}

window.addEventListener("DOMContentLoaded", initGame);
