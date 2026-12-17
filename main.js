"use strict";

/**
 * Hyphae Network Clepsydra — Phase 02: HTML5 Canvas Structure
 * Sets up responsive 1000x600 canvas initialization (with DPR scaling),
 * layered dark underground fungal background rendering, and screen layout.
 * No gameplay mechanics are implemented yet.
 */

const GAME_CONFIG = {
  title: "HYPHAE NETWORK CLEPSYDRA",
  subtitle: "Subterranean Mycelial Time-Trial Racing",
  welcomeMessage:
    "Welcome to the subterranean mycelial circuit. Canvas structure initialized for Phase 02.",
  logicalWidth: 1000,
  logicalHeight: 600,
  maxDpr: 2,
};

const LAYOUT = {
  padding: 20,
  headerHeight: 56,
  footerHeight: 46,
  arenaTop: 72,
  arenaBottom: 534,
  arenaLeft: 28,
  arenaRight: 972,
};

const PALETTE = {
  soilTop: "#050907",
  soilMid: "#0a1310",
  soilDeep: "#060a08",
  cavernGlow: "rgba(52, 211, 153, 0.08)",
  amberGlow: "rgba(251, 191, 36, 0.04)",
  strataLine: "rgba(110, 231, 183, 0.035)",
  hyphaePrimary: "rgba(94, 234, 212, 0.16)",
  hyphaeSecondary: "rgba(167, 243, 208, 0.08)",
  sporeMint: "rgba(110, 231, 183, 0.6)",
  sporeAmber: "rgba(251, 191, 36, 0.5)",
  chromeFill: "rgba(6, 12, 10, 0.78)",
  chromeBorder: "rgba(110, 231, 183, 0.2)",
  arenaBorder: "rgba(110, 231, 183, 0.14)",
  cardFill: "rgba(7, 13, 11, 0.84)",
  cardBorder: "rgba(110, 231, 183, 0.3)",
  titleText: "#e6fff5",
  accentMint: "#6ee7b7",
  accentAmber: "#fbbf24",
  bodyText: "#a4c2b6",
  mutedText: "#6f8f82",
};

/**
 * Core game state and canvas references initialized for future phases.
 */
const gameState = {
  phase: "canvas-structure",
  screen: "welcome",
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

/**
 * Subterranean hyphae branch curves rendered along the cavern margins.
 */
const BACKGROUND_HYPHAE = [
  { startX: 0, startY: 130, cp1X: 150, cp1Y: 85, cp2X: 245, cp2Y: 210, endX: 405, endY: 160, width: 2.2 },
  { startX: 170, startY: 124, cp1X: 225, cp1Y: 64, cp2X: 295, cp2Y: 46, endX: 375, endY: 18, width: 1.3 },
  { startX: 0, startY: 475, cp1X: 145, cp1Y: 432, cp2X: 260, cp2Y: 530, endX: 430, endY: 496, width: 2.0 },
  { startX: 205, startY: 470, cp1X: 255, cp1Y: 536, cp2X: 315, cp2Y: 572, endX: 392, endY: 596, width: 1.2 },
  { startX: 1000, startY: 118, cp1X: 830, cp1Y: 176, cp2X: 740, cp2Y: 82, endX: 592, endY: 144, width: 2.2 },
  { startX: 820, startY: 140, cp1X: 774, cp1Y: 74, cp2X: 710, cp2Y: 44, endX: 650, endY: 4, width: 1.3 },
  { startX: 1000, startY: 486, cp1X: 840, cp1Y: 430, cp2X: 730, cp2Y: 538, endX: 578, endY: 478, width: 2.0 },
  { startX: 785, startY: 482, cp1X: 736, cp1Y: 542, cp2X: 678, cp2Y: 574, endX: 618, endY: 598, width: 1.2 },
];

/**
 * Ambient bioluminescent spore coordinates in logical 1000x600 space.
 */
const AMBIENT_SPORES = [
  { x: 92, y: 108, radius: 2.1, phase: 0.2, color: PALETTE.sporeMint },
  { x: 242, y: 196, radius: 1.6, phase: 1.4, color: PALETTE.sporeAmber },
  { x: 136, y: 332, radius: 2.5, phase: 2.1, color: PALETTE.sporeMint },
  { x: 84, y: 504, radius: 1.8, phase: 3.0, color: PALETTE.sporeAmber },
  { x: 334, y: 520, radius: 2.0, phase: 0.9, color: PALETTE.sporeMint },
  { x: 476, y: 96, radius: 1.7, phase: 2.6, color: PALETTE.sporeMint },
  { x: 672, y: 102, radius: 2.2, phase: 1.8, color: PALETTE.sporeAmber },
  { x: 868, y: 178, radius: 2.4, phase: 0.5, color: PALETTE.sporeMint },
  { x: 916, y: 326, radius: 1.9, phase: 2.9, color: PALETTE.sporeMint },
  { x: 834, y: 506, radius: 2.1, phase: 1.1, color: PALETTE.sporeAmber },
  { x: 686, y: 518, radius: 1.6, phase: 3.4, color: PALETTE.sporeMint },
  { x: 524, y: 522, radius: 1.9, phase: 2.2, color: PALETTE.sporeMint },
];

/**
 * Safely draws a rounded rectangle path with fallback for older contexts.
 * @param {CanvasRenderingContext2D} context
 * @param {number} x
 * @param {number} y
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
function traceRoundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  if (typeof context.roundRect === "function") {
    context.roundRect(x, y, width, height, radius);
  } else {
    context.rect(x, y, width, height);
  }
}

/**
 * Initializes the canvas element, 2D context, and DPR-aware backing resolution.
 * @returns {boolean} True when initialization succeeds.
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
 * Pre-renders the static underground fungal background onto an offscreen buffer.
 */
function buildBackgroundBuffer() {
  const { logicalWidth, logicalHeight } = GAME_CONFIG;
  const buffer = document.createElement("canvas");
  buffer.width = logicalWidth;
  buffer.height = logicalHeight;

  const bctx = buffer.getContext("2d");
  if (!bctx) return null;

  // Deep soil gradient
  const soilGradient = bctx.createLinearGradient(0, 0, 0, logicalHeight);
  soilGradient.addColorStop(0, PALETTE.soilTop);
  soilGradient.addColorStop(0.5, PALETTE.soilMid);
  soilGradient.addColorStop(1, PALETTE.soilDeep);
  bctx.fillStyle = soilGradient;
  bctx.fillRect(0, 0, logicalWidth, logicalHeight);

  // Subtle cavern ambient luminescence
  const mintGlow = bctx.createRadialGradient(
    logicalWidth / 2,
    logicalHeight / 2,
    40,
    logicalWidth / 2,
    logicalHeight / 2,
    490
  );
  mintGlow.addColorStop(0, PALETTE.cavernGlow);
  mintGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  bctx.fillStyle = mintGlow;
  bctx.fillRect(0, 0, logicalWidth, logicalHeight);

  const amberGlow = bctx.createRadialGradient(
    logicalWidth * 0.82,
    logicalHeight * 0.25,
    20,
    logicalWidth * 0.82,
    logicalHeight * 0.25,
    300
  );
  amberGlow.addColorStop(0, PALETTE.amberGlow);
  amberGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  bctx.fillStyle = amberGlow;
  bctx.fillRect(0, 0, logicalWidth, logicalHeight);

  // Subtle horizontal soil strata lines
  bctx.save();
  bctx.strokeStyle = PALETTE.strataLine;
  bctx.lineWidth = 1;
  for (let y = 90; y < logicalHeight; y += 72) {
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
      strand.width > 1.5 ? PALETTE.hyphaePrimary : PALETTE.hyphaeSecondary;
    bctx.lineWidth = strand.width;
    bctx.stroke();
  }
  bctx.restore();

  return buffer;
}

/**
 * Draws the underground background buffer and subtle ambient bioluminescent spores.
 * @param {CanvasRenderingContext2D} context
 * @param {number} elapsedSeconds
 */
function drawBackground(context, elapsedSeconds) {
  const { logicalWidth, logicalHeight } = GAME_CONFIG;

  if (gameState.backgroundBuffer) {
    context.drawImage(gameState.backgroundBuffer, 0, 0, logicalWidth, logicalHeight);
  } else {
    context.fillStyle = PALETTE.soilMid;
    context.fillRect(0, 0, logicalWidth, logicalHeight);
  }

  // Softly pulsing ambient fungal spores (visual atmosphere only)
  context.save();
  for (const spore of AMBIENT_SPORES) {
    const pulse = 0.7 + 0.3 * Math.sin(elapsedSeconds * 1.6 + spore.phase);
    context.globalAlpha = pulse;

    context.beginPath();
    context.arc(spore.x, spore.y, spore.radius * 3.4, 0, Math.PI * 2);
    context.fillStyle = "rgba(110, 231, 183, 0.08)";
    context.fill();

    context.beginPath();
    context.arc(spore.x, spore.y, spore.radius, 0, Math.PI * 2);
    context.fillStyle = spore.color;
    context.fill();
  }
  context.restore();
}

/**
 * Draws a decorative clepsydra (water-clock) icon in the top header bar.
 * @param {CanvasRenderingContext2D} context
 * @param {number} centerX
 * @param {number} centerY
 */
function drawClepsydraEmblem(context, centerX, centerY) {
  context.save();
  context.strokeStyle = PALETTE.accentMint;
  context.fillStyle = "rgba(110, 231, 183, 0.16)";
  context.lineWidth = 1.5;

  // Upper vessel
  context.beginPath();
  context.moveTo(centerX - 8, centerY - 10);
  context.lineTo(centerX + 8, centerY - 10);
  context.lineTo(centerX + 2, centerY - 1);
  context.lineTo(centerX - 2, centerY - 1);
  context.closePath();
  context.fill();
  context.stroke();

  // Lower vessel
  context.beginPath();
  context.moveTo(centerX - 2, centerY + 1);
  context.lineTo(centerX + 2, centerY + 1);
  context.lineTo(centerX + 8, centerY + 10);
  context.lineTo(centerX - 8, centerY + 10);
  context.closePath();
  context.stroke();

  // Ambient amber droplet
  context.beginPath();
  context.arc(centerX, centerY + 5, 2, 0, Math.PI * 2);
  context.fillStyle = PALETTE.accentAmber;
  context.fill();
  context.restore();
}

/**
 * Draws the structured game screen layout: header bar, cavern viewport frame, and footer bar.
 * @param {CanvasRenderingContext2D} context
 */
function drawScreenLayout(context) {
  const { logicalWidth, logicalHeight } = GAME_CONFIG;
  const { padding, headerHeight, footerHeight, arenaLeft, arenaTop, arenaRight, arenaBottom } =
    LAYOUT;

  context.save();

  // 1. Top header bar
  const headerY = 12;
  const barWidth = logicalWidth - padding * 2;
  context.fillStyle = PALETTE.chromeFill;
  context.strokeStyle = PALETTE.chromeBorder;
  context.lineWidth = 1;
  traceRoundedRect(context, padding, headerY, barWidth, headerHeight - 12, 10);
  context.fill();
  context.stroke();

  context.textBaseline = "middle";
  const headerMidY = headerY + (headerHeight - 12) / 2;

  context.textAlign = "left";
  context.fillStyle = PALETTE.accentMint;
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";
  context.fillText("MYCELIAL CIRCUIT  •  1000×600", padding + 16, headerMidY);

  drawClepsydraEmblem(context, logicalWidth / 2, headerMidY);

  context.textAlign = "right";
  context.fillStyle = PALETTE.mutedText;
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";
  context.fillText("PHASE 02  •  CANVAS READY", logicalWidth - padding - 16, headerMidY);

  // 2. Main subterranean playfield frame (structural boundary for future track rendering)
  const arenaWidth = arenaRight - arenaLeft;
  const arenaHeight = arenaBottom - arenaTop;
  context.strokeStyle = PALETTE.arenaBorder;
  context.lineWidth = 1;
  traceRoundedRect(context, arenaLeft, arenaTop, arenaWidth, arenaHeight, 12);
  context.stroke();

  // Corner mycelial nodes along the playfield frame
  const corners = [
    [arenaLeft, arenaTop],
    [arenaRight, arenaTop],
    [arenaLeft, arenaBottom],
    [arenaRight, arenaBottom],
  ];
  for (const [cx, cy] of corners) {
    context.beginPath();
    context.arc(cx, cy, 3.5, 0, Math.PI * 2);
    context.fillStyle = PALETTE.accentMint;
    context.fill();
  }

  // 3. Bottom status bar (layout placeholders only — no active gameplay metrics)
  const footerY = logicalHeight - footerHeight - 8;
  context.fillStyle = PALETTE.chromeFill;
  context.strokeStyle = PALETTE.chromeBorder;
  traceRoundedRect(context, padding, footerY, barWidth, footerHeight - 8, 10);
  context.fill();
  context.stroke();

  const footerMidY = footerY + (footerHeight - 8) / 2;
  context.font = "500 12px 'Segoe UI', system-ui, sans-serif";
  context.fillStyle = PALETTE.mutedText;

  context.textAlign = "left";
  context.fillText("TRACK LAYER: STANDBY", padding + 16, footerMidY);

  context.textAlign = "center";
  context.fillText("CLEPSYDRA: IDLE", logicalWidth / 2, footerMidY);

  context.textAlign = "right";
  context.fillText("GAMEPLAY: PENDING PHASE 03", logicalWidth - padding - 16, footerMidY);

  context.restore();
}

/**
 * Draws the central welcome panel inside the playfield frame.
 * @param {CanvasRenderingContext2D} context
 */
function drawWelcomePanel(context) {
  const { logicalWidth, logicalHeight, title, subtitle, welcomeMessage } = GAME_CONFIG;
  const centerX = logicalWidth / 2;
  const centerY = logicalHeight / 2 + 4;
  const boxWidth = 740;
  const boxHeight = 232;
  const boxX = centerX - boxWidth / 2;
  const boxY = centerY - boxHeight / 2;

  context.save();

  context.fillStyle = PALETTE.cardFill;
  context.strokeStyle = PALETTE.cardBorder;
  context.lineWidth = 1.5;
  traceRoundedRect(context, boxX, boxY, boxWidth, boxHeight, 14);
  context.fill();
  context.stroke();

  context.textAlign = "center";
  context.textBaseline = "middle";

  context.fillStyle = PALETTE.accentMint;
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";
  context.fillText("CANVAS STRUCTURE INITIALIZED", centerX, boxY + 42);

  context.fillStyle = PALETTE.titleText;
  context.font = "700 34px 'Segoe UI', system-ui, sans-serif";
  context.shadowColor = "rgba(110, 231, 183, 0.35)";
  context.shadowBlur = 16;
  context.fillText(title, centerX, boxY + 96, boxWidth - 64);
  context.shadowBlur = 0;

  context.fillStyle = PALETTE.accentMint;
  context.font = "500 15px 'Segoe UI', system-ui, sans-serif";
  context.fillText(subtitle, centerX, boxY + 134, boxWidth - 64);

  context.fillStyle = PALETTE.bodyText;
  context.font = "400 15px 'Segoe UI', system-ui, sans-serif";
  context.fillText(welcomeMessage, centerX, boxY + 178, boxWidth - 64);

  context.restore();
}

/**
 * Renders one full frame of the canvas layout.
 * @param {number} timestamp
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
  drawScreenLayout(ctx);
  drawWelcomePanel(ctx);

  if (gameState.isRunning) {
    window.requestAnimationFrame(renderFrame);
  }
}

/**
 * Re-applies DPR scaling cleanly when the window resizes or DPR changes.
 */
function handleResize() {
  configureCanvasResolution();
  if (!gameState.isRunning) {
    renderFrame(performance.now());
  }
}

/**
 * Boots the Phase 02 canvas structure without gameplay mechanics.
 */
function initGame() {
  if (!initCanvas()) return;

  gameState.backgroundBuffer = buildBackgroundBuffer();
  gameState.isInitialized = true;
  gameState.isRunning = true;
  gameState.lastTimestamp = performance.now();

  window.addEventListener("resize", handleResize);
  window.requestAnimationFrame(renderFrame);
}

window.addEventListener("DOMContentLoaded", initGame);
