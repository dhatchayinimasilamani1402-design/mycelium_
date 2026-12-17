"use strict";

/**
 * Hyphae Network Clepsydra — Phase 01: Initial Project Setup
 * Sets up the 1000x600 HTML5 canvas, basic game state variables,
 * dark underground fungal background, title, and welcome message.
 */

const GAME_CONFIG = {
  title: "HYPHAE NETWORK CLEPSYDRA",
  subtitle: "Subterranean Mycelial Time-Trial Racing",
  welcomeMessage:
    "Welcome to the subterranean mycelial circuit. Systems initialized for Phase 01.",
  canvasWidth: 1000,
  canvasHeight: 600,
};

const PALETTE = {
  soilTop: "#060a08",
  soilMid: "#0c1512",
  soilDeep: "#070b0a",
  cavernGlow: "rgba(52, 211, 153, 0.08)",
  hyphaePrimary: "rgba(94, 234, 212, 0.16)",
  hyphaeSecondary: "rgba(167, 243, 208, 0.08)",
  sporeMint: "rgba(110, 231, 183, 0.55)",
  sporeAmber: "rgba(251, 191, 36, 0.45)",
  titleText: "#e6fff5",
  subtitleText: "#6ee7b7",
  bodyText: "#a7c4b8",
  panelFill: "rgba(7, 13, 11, 0.78)",
  panelBorder: "rgba(110, 231, 183, 0.28)",
};

const canvas = document.getElementById("gameCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

/**
 * Basic game variables initialized for future phases.
 */
const gameState = {
  phase: "setup",
  isInitialized: false,
  isRunning: false,
  frameCount: 0,
  elapsedTime: 0,
  lastTimestamp: 0,
  player: null,
  track: null,
  clepsydraTimer: 0,
};

/**
 * Static subterranean hyphae branch descriptors for the background motif.
 */
const BACKGROUND_HYPHAE = [
  { startX: 0, startY: 140, cp1X: 160, cp1Y: 90, cp2X: 250, cp2Y: 220, endX: 410, endY: 165, width: 2.2 },
  { startX: 180, startY: 132, cp1X: 230, cp1Y: 65, cp2X: 300, cp2Y: 50, endX: 375, endY: 25, width: 1.3 },
  { startX: 0, startY: 470, cp1X: 150, cp1Y: 430, cp2X: 260, cp2Y: 530, endX: 430, endY: 495, width: 2.0 },
  { startX: 210, startY: 468, cp1X: 260, cp1Y: 540, cp2X: 320, cp2Y: 575, endX: 390, endY: 600, width: 1.2 },
  { startX: 1000, startY: 120, cp1X: 830, cp1Y: 180, cp2X: 740, cp2Y: 85, endX: 590, endY: 145, width: 2.2 },
  { startX: 820, startY: 142, cp1X: 775, cp1Y: 75, cp2X: 710, cp2Y: 45, endX: 650, endY: 0, width: 1.3 },
  { startX: 1000, startY: 490, cp1X: 840, cp1Y: 435, cp2X: 730, cp2Y: 540, endX: 575, endY: 480, width: 2.0 },
  { startX: 785, startY: 485, cp1X: 735, cp1Y: 545, cp2X: 675, cp2Y: 575, endX: 615, endY: 600, width: 1.2 },
];

/**
 * Ambient bioluminescent spore coordinates rendered in the background.
 */
const AMBIENT_SPORES = [
  { x: 95, y: 88, radius: 2.2, color: PALETTE.sporeMint },
  { x: 245, y: 195, radius: 1.6, color: PALETTE.sporeAmber },
  { x: 140, y: 340, radius: 2.6, color: PALETTE.sporeMint },
  { x: 82, y: 515, radius: 1.8, color: PALETTE.sporeAmber },
  { x: 330, y: 545, radius: 2.1, color: PALETTE.sporeMint },
  { x: 480, y: 78, radius: 1.7, color: PALETTE.sporeMint },
  { x: 675, y: 92, radius: 2.3, color: PALETTE.sporeAmber },
  { x: 865, y: 175, radius: 2.5, color: PALETTE.sporeMint },
  { x: 915, y: 325, radius: 1.9, color: PALETTE.sporeMint },
  { x: 830, y: 518, radius: 2.2, color: PALETTE.sporeAmber },
  { x: 685, y: 530, radius: 1.6, color: PALETTE.sporeMint },
  { x: 520, y: 542, radius: 2.0, color: PALETTE.sporeMint },
];

/**
 * Draws the dark underground fungal-themed backdrop, hyphae strands, and spores.
 * @param {CanvasRenderingContext2D} context
 */
function drawUndergroundBackground(context) {
  const { canvasWidth, canvasHeight } = GAME_CONFIG;

  const soilGradient = context.createLinearGradient(0, 0, 0, canvasHeight);
  soilGradient.addColorStop(0, PALETTE.soilTop);
  soilGradient.addColorStop(0.5, PALETTE.soilMid);
  soilGradient.addColorStop(1, PALETTE.soilDeep);
  context.fillStyle = soilGradient;
  context.fillRect(0, 0, canvasWidth, canvasHeight);

  const radialGlow = context.createRadialGradient(
    canvasWidth / 2,
    canvasHeight / 2,
    40,
    canvasWidth / 2,
    canvasHeight / 2,
    480
  );
  radialGlow.addColorStop(0, PALETTE.cavernGlow);
  radialGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.fillStyle = radialGlow;
  context.fillRect(0, 0, canvasWidth, canvasHeight);

  // Subtle mycelial filaments along the cavern edges
  context.save();
  context.lineCap = "round";
  for (const strand of BACKGROUND_HYPHAE) {
    context.beginPath();
    context.moveTo(strand.startX, strand.startY);
    context.bezierCurveTo(
      strand.cp1X,
      strand.cp1Y,
      strand.cp2X,
      strand.cp2Y,
      strand.endX,
      strand.endY
    );
    context.strokeStyle =
      strand.width > 1.5 ? PALETTE.hyphaePrimary : PALETTE.hyphaeSecondary;
    context.lineWidth = strand.width;
    context.stroke();
  }
  context.restore();

  // Ambient fungal spores
  context.save();
  for (const spore of AMBIENT_SPORES) {
    context.beginPath();
    context.arc(spore.x, spore.y, spore.radius * 3.2, 0, Math.PI * 2);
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
 * Draws the centered welcome card with the game title and welcome message.
 * @param {CanvasRenderingContext2D} context
 */
function drawWelcomeOverlay(context) {
  const { canvasWidth, canvasHeight, title, subtitle, welcomeMessage } = GAME_CONFIG;
  const centerX = canvasWidth / 2;
  const centerY = canvasHeight / 2;
  const boxWidth = 760;
  const boxHeight = 230;
  const boxX = centerX - boxWidth / 2;
  const boxY = centerY - boxHeight / 2;
  const radius = 14;

  context.save();

  // Card background
  context.fillStyle = PALETTE.panelFill;
  context.strokeStyle = PALETTE.panelBorder;
  context.lineWidth = 1.5;
  context.beginPath();
  if (typeof context.roundRect === "function") {
    context.roundRect(boxX, boxY, boxWidth, boxHeight, radius);
  } else {
    context.rect(boxX, boxY, boxWidth, boxHeight);
  }
  context.fill();
  context.stroke();

  // Phase badge
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = PALETTE.subtitleText;
  context.font = "600 13px 'Segoe UI', system-ui, sans-serif";
  context.fillText("PHASE 01  •  INITIAL SETUP", centerX, boxY + 42);

  // Game title
  context.fillStyle = PALETTE.titleText;
  context.font = "700 34px 'Segoe UI', system-ui, sans-serif";
  context.shadowColor = "rgba(110, 231, 183, 0.35)";
  context.shadowBlur = 16;
  context.fillText(title, centerX, boxY + 95, boxWidth - 64);
  context.shadowBlur = 0;

  // Subtitle
  context.fillStyle = PALETTE.subtitleText;
  context.font = "500 15px 'Segoe UI', system-ui, sans-serif";
  context.fillText(subtitle, centerX, boxY + 132, boxWidth - 64);

  // Welcome message
  context.fillStyle = PALETTE.bodyText;
  context.font = "400 16px 'Segoe UI', system-ui, sans-serif";
  context.fillText(welcomeMessage, centerX, boxY + 178, boxWidth - 64);

  context.restore();
}

/**
 * Renders the current initial setup scene.
 */
function renderScene() {
  if (!ctx) return;

  drawUndergroundBackground(ctx);
  drawWelcomeOverlay(ctx);
}

/**
 * Initializes canvas sizing, game state variables, and renders the initial view.
 */
function initGame() {
  if (!canvas || !ctx) {
    console.error("Failed to initialize canvas or 2D rendering context.");
    return;
  }

  canvas.width = GAME_CONFIG.canvasWidth;
  canvas.height = GAME_CONFIG.canvasHeight;

  gameState.isInitialized = true;
  gameState.isRunning = false;
  gameState.lastTimestamp = performance.now();
  gameState.frameCount = 1;

  renderScene();
}

window.addEventListener("DOMContentLoaded", initGame);
