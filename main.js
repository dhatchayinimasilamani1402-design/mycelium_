"use strict";

/**
 * Hyphae Network Clepsydra — Phase 03: Main Menu
 * Implements an interactive dark underground fungal main menu with
 * glowing green and cyan visual effects, plus Play Game, Level Selection,
 * and Instructions screen navigation. No gameplay mechanics are implemented yet.
 */

const GAME_CONFIG = {
  title: "HYPHAE NETWORK CLEPSYDRA",
  subtitle: "Subterranean Mycelial Time-Trial Racing",
  logicalWidth: 1000,
  logicalHeight: 600,
  maxDpr: 2,
};

const LAYOUT = {
  padding: 20,
  headerHeight: 54,
  footerHeight: 44,
  arenaTop: 72,
  arenaBottom: 538,
  arenaLeft: 28,
  arenaRight: 972,
};

const PALETTE = {
  soilTop: "#030706",
  soilMid: "#081412",
  soilDeep: "#040808",
  greenGlow: "rgba(52, 211, 153, 0.14)",
  cyanGlow: "rgba(34, 211, 238, 0.12)",
  strataLine: "rgba(103, 232, 249, 0.04)",
  hyphaeGreen: "rgba(52, 211, 153, 0.22)",
  hyphaeCyan: "rgba(34, 211, 238, 0.18)",
  sporeGreen: "#4ade80",
  sporeCyan: "#22d3ee",
  chromeFill: "rgba(5, 13, 12, 0.82)",
  chromeBorder: "rgba(34, 211, 238, 0.22)",
  arenaBorder: "rgba(52, 211, 153, 0.16)",
  panelFill: "rgba(6, 15, 14, 0.86)",
  panelBorder: "rgba(52, 211, 153, 0.34)",
  titleText: "#ecfdf5",
  accentGreen: "#4ade80",
  accentMint: "#6ee7b7",
  accentCyan: "#22d3ee",
  bodyText: "#a7cfc7",
  mutedText: "#6f9890",
};

const LEVELS = [
  {
    id: 1,
    code: "SECTOR 01",
    name: "Spore Hollow",
    difficulty: "Initiate",
    clepsydraFlow: "Calm Flow",
    description: "Wide bioluminescent roots and gentle mycelial curves.",
    accent: PALETTE.accentGreen,
  },
  {
    id: 2,
    code: "SECTOR 02",
    name: "Cyan Veil Cavern",
    difficulty: "Adept",
    clepsydraFlow: "Steady Tide",
    description: "Narrowing crystalline tunnels lined with glowing cyan caps.",
    accent: PALETTE.accentCyan,
  },
  {
    id: 3,
    code: "SECTOR 03",
    name: "Abyssal Clepsydra",
    difficulty: "Master",
    clepsydraFlow: "Rapid Surge",
    description: "Deep subterranean labyrinth under intense time-drip pressure.",
    accent: PALETTE.accentMint,
  },
];

const INSTRUCTION_CARDS = [
  {
    badge: "01 • NETWORK NAVIGATION",
    title: "Ride the Hyphae",
    detail: "Steer your spore vessel along illuminated underground fungal filaments.",
    accent: PALETTE.accentGreen,
  },
  {
    badge: "02 • CLEPSYDRA CLOCK",
    title: "Beat the Drip Timer",
    detail: "The subterranean water-clock drains continuously—reach checkpoints in time.",
    accent: PALETTE.accentCyan,
  },
  {
    badge: "03 • SPORE RESONANCE",
    title: "Chain Glowing Nodes",
    detail: "Collect emerald and cyan spores to charge momentum across deep caverns.",
    accent: PALETTE.accentMint,
  },
];

/**
 * Core game state and UI interaction state.
 */
const gameState = {
  phase: "main-menu",
  screen: "menu", // "menu" | "play" | "levels" | "instructions"
  selectedLevelId: 1,
  hoveredButtonId: null,
  pressedButtonId: null,
  focusedButtonIndex: 0,
  buttons: [],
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
 * Safely traces a rounded rectangle path with fallback for older contexts.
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
    bctx.strokeStyle = "rgba(167, 243, 208, 0.16)";
    bctx.lineWidth = 2.5;
    bctx.beginPath();
    bctx.moveTo(cap.x, cap.y);
    bctx.quadraticCurveTo(cap.x - 3, cap.y - cap.stemH * 0.5, cap.x, cap.y - cap.stemH);
    bctx.stroke();

    bctx.fillStyle = "rgba(6, 22, 19, 0.9)";
    bctx.strokeStyle = cap.color;
    bctx.globalAlpha = 0.35;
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
    context.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
    context.fillStyle =
      strand.tone === "cyan" ? "rgba(34, 211, 238, 0.12)" : "rgba(74, 222, 128, 0.12)";
    context.fill();

    context.beginPath();
    context.arc(pt.x, pt.y, 2.3, 0, Math.PI * 2);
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

    context.globalAlpha = pulse * 0.22;
    context.beginPath();
    context.arc(spore.x, py, spore.radius * 4.2, 0, Math.PI * 2);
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
 * Draws an animated glowing clepsydra emblem in the header bar or title banner.
 */
function drawClepsydraEmblem(context, centerX, centerY, scale, elapsedSeconds) {
  context.save();
  context.translate(centerX, centerY);
  context.scale(scale, scale);

  const glow = context.createRadialGradient(0, 0, 2, 0, 0, 20);
  glow.addColorStop(0, "rgba(34, 211, 238, 0.28)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.fillStyle = glow;
  context.beginPath();
  context.arc(0, 0, 20, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = PALETTE.accentCyan;
  context.fillStyle = "rgba(52, 211, 153, 0.16)";
  context.lineWidth = 1.6;

  // Upper chamber
  context.beginPath();
  context.moveTo(-9, -11);
  context.lineTo(9, -11);
  context.lineTo(2, -1);
  context.lineTo(-2, -1);
  context.closePath();
  context.fill();
  context.stroke();

  // Lower chamber
  context.beginPath();
  context.moveTo(-2, 1);
  context.lineTo(2, 1);
  context.lineTo(9, 11);
  context.lineTo(-9, 11);
  context.closePath();
  context.stroke();

  // Animated falling glowing droplet
  const dropProgress = (elapsedSeconds * 0.85) % 1;
  const dropY = 1 + dropProgress * 7.5;
  context.beginPath();
  context.arc(0, dropY, 1.8, 0, Math.PI * 2);
  context.fillStyle = PALETTE.accentGreen;
  context.fill();

  context.restore();
}

/**
 * Draws the persistent top header, arena border frame, and bottom status bar.
 */
function drawScreenChrome(context, elapsedSeconds) {
  const { logicalWidth, logicalHeight } = GAME_CONFIG;
  const { padding, headerHeight, footerHeight, arenaLeft, arenaTop, arenaRight, arenaBottom } =
    LAYOUT;
  const barWidth = logicalWidth - padding * 2;
  const activeLevel = LEVELS.find((lvl) => lvl.id === gameState.selectedLevelId) || LEVELS[0];

  context.save();

  // Top bar
  const headerY = 12;
  context.fillStyle = PALETTE.chromeFill;
  context.strokeStyle = PALETTE.chromeBorder;
  context.lineWidth = 1;
  traceRoundedRect(context, padding, headerY, barWidth, headerHeight - 12, 10);
  context.fill();
  context.stroke();

  const headerMidY = headerY + (headerHeight - 12) / 2;
  context.textBaseline = "middle";
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";

  context.textAlign = "left";
  context.fillStyle = PALETTE.accentMint;
  context.fillText("MYCELIAL CIRCUIT  •  1000×600", padding + 16, headerMidY);

  drawClepsydraEmblem(context, logicalWidth / 2, headerMidY, 0.9, elapsedSeconds);

  context.textAlign = "right";
  context.fillStyle = PALETTE.accentCyan;
  context.fillText(
    `${activeLevel.code}: ${activeLevel.name.toUpperCase()}`,
    logicalWidth - padding - 16,
    headerMidY
  );

  // Arena frame
  const arenaWidth = arenaRight - arenaLeft;
  const arenaHeight = arenaBottom - arenaTop;
  context.strokeStyle = PALETTE.arenaBorder;
  context.lineWidth = 1;
  traceRoundedRect(context, arenaLeft, arenaTop, arenaWidth, arenaHeight, 12);
  context.stroke();

  const corners = [
    [arenaLeft, arenaTop, PALETTE.accentGreen],
    [arenaRight, arenaTop, PALETTE.accentCyan],
    [arenaLeft, arenaBottom, PALETTE.accentCyan],
    [arenaRight, arenaBottom, PALETTE.accentGreen],
  ];
  for (const [cx, cy, color] of corners) {
    context.beginPath();
    context.arc(cx, cy, 3.5, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
  }

  // Bottom bar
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
  context.fillText("PHASE 03  •  MAIN MENU ACTIVE", padding + 16, footerMidY);

  context.textAlign = "center";
  context.fillText(
    gameState.screen === "menu"
      ? "CLICK BUTTON OR USE ↑ ↓ + ENTER"
      : "CLICK BACK OR PRESS ESC FOR MAIN MENU",
    logicalWidth / 2,
    footerMidY
  );

  context.textAlign = "right";
  context.fillText("GAMEPLAY: PENDING NEXT PHASE", logicalWidth - padding - 16, footerMidY);

  context.restore();
}

/**
 * Draws an interactive button with glowing green/cyan hover, focus, and active states.
 */
function drawInteractiveButton(context, button, isHovered, isPressed, isFocused) {
  const isHighlighted = isHovered || isFocused;
  const offsetY = isPressed ? 2 : 0;
  const x = button.x;
  const y = button.y + offsetY;
  const { width, height, variant = "secondary" } = button;

  context.save();

  // Outer bioluminescent aura on hover/focus or primary variant
  if (isHighlighted || variant === "primary") {
    context.shadowColor =
      variant === "primary"
        ? "rgba(52, 211, 153, 0.45)"
        : "rgba(34, 211, 238, 0.35)";
    context.shadowBlur = isHighlighted ? 22 : 12;
  }

  // Button fill gradient
  const grad = context.createLinearGradient(x, y, x + width, y + height);
  if (variant === "primary") {
    grad.addColorStop(
      0,
      isHighlighted ? "rgba(16, 185, 129, 0.36)" : "rgba(16, 185, 129, 0.22)"
    );
    grad.addColorStop(
      1,
      isHighlighted ? "rgba(6, 182, 212, 0.34)" : "rgba(6, 182, 212, 0.18)"
    );
  } else if (button.selected) {
    grad.addColorStop(0, "rgba(16, 185, 129, 0.26)");
    grad.addColorStop(1, "rgba(34, 211, 238, 0.22)");
  } else {
    grad.addColorStop(
      0,
      isHighlighted ? "rgba(13, 38, 35, 0.94)" : "rgba(7, 20, 18, 0.86)"
    );
    grad.addColorStop(
      1,
      isHighlighted ? "rgba(10, 34, 40, 0.94)" : "rgba(6, 16, 18, 0.86)"
    );
  }

  context.fillStyle = grad;
  traceRoundedRect(context, x, y, width, height, button.radius || 10);
  context.fill();

  context.shadowBlur = 0;

  // Border stroke
  let strokeColor = "rgba(52, 211, 153, 0.35)";
  if (variant === "primary") {
    strokeColor = isHighlighted ? "#6ee7b7" : "rgba(52, 211, 153, 0.72)";
  } else if (button.selected) {
    strokeColor = PALETTE.accentCyan;
  } else if (isHighlighted) {
    strokeColor = PALETTE.accentCyan;
  }

  context.strokeStyle = strokeColor;
  context.lineWidth = isHighlighted || button.selected ? 2 : 1.3;
  traceRoundedRect(context, x, y, width, height, button.radius || 10);
  context.stroke();

  // Left glowing spore dot accent for menu buttons
  if (button.showAccentDot !== false) {
    context.beginPath();
    context.arc(x + 22, y + height / 2, isHighlighted ? 4.5 : 3.5, 0, Math.PI * 2);
    context.fillStyle =
      variant === "primary" ? PALETTE.accentGreen : PALETTE.accentCyan;
    context.fill();
  }

  // Button label
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = isHighlighted ? "#ffffff" : PALETTE.titleText;
  context.font =
    button.font || "600 16px 'Segoe UI', system-ui, sans-serif";
  context.fillText(button.label, x + width / 2, y + height / 2 + (button.sublabel ? -8 : 0));

  if (button.sublabel) {
    context.fillStyle = isHighlighted ? PALETTE.accentCyan : PALETTE.mutedText;
    context.font = "500 12px 'Segoe UI', system-ui, sans-serif";
    context.fillText(button.sublabel, x + width / 2, y + height / 2 + 12);
  }

  context.restore();
}

/**
 * Draws the Main Menu screen with title, subtitle, and interactive buttons.
 */
function drawMainMenuScreen(context, elapsedSeconds) {
  const { logicalWidth, title, subtitle } = GAME_CONFIG;
  const centerX = logicalWidth / 2;

  context.save();

  // Central dark fungal menu chamber panel
  const panelW = 660;
  const panelH = 414;
  const panelX = centerX - panelW / 2;
  const panelY = 98;

  context.fillStyle = PALETTE.panelFill;
  context.strokeStyle = PALETTE.panelBorder;
  context.lineWidth = 1.5;
  traceRoundedRect(context, panelX, panelY, panelW, panelH, 16);
  context.fill();
  context.stroke();

  // Top decorative cyan-green header glow bar inside panel
  const accentLine = context.createLinearGradient(panelX + 90, 0, panelX + panelW - 90, 0);
  accentLine.addColorStop(0, "rgba(52, 211, 153, 0)");
  accentLine.addColorStop(0.35, PALETTE.accentGreen);
  accentLine.addColorStop(0.65, PALETTE.accentCyan);
  accentLine.addColorStop(1, "rgba(34, 211, 238, 0)");

  context.strokeStyle = accentLine;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(panelX + 90, panelY + 2);
  context.lineTo(panelX + panelW - 90, panelY + 2);
  context.stroke();

  // Decorative Clepsydra icon above title
  drawClepsydraEmblem(context, centerX, panelY + 42, 1.35, elapsedSeconds);

  // Game Title with glowing green/cyan gradient
  context.textAlign = "center";
  context.textBaseline = "middle";
  const titleGrad = context.createLinearGradient(centerX - 240, 0, centerX + 240, 0);
  titleGrad.addColorStop(0, "#a7f3d0");
  titleGrad.addColorStop(0.5, "#ecfdf5");
  titleGrad.addColorStop(1, "#67e8f9");

  context.fillStyle = titleGrad;
  context.font = "700 34px 'Segoe UI', system-ui, sans-serif";
  context.shadowColor = "rgba(34, 211, 238, 0.45)";
  context.shadowBlur = 18;
  context.fillText(title, centerX, panelY + 96, panelW - 48);
  context.shadowBlur = 0;

  // Subtitle
  context.fillStyle = PALETTE.accentCyan;
  context.font = "500 15px 'Segoe UI', system-ui, sans-serif";
  context.fillText(subtitle, centerX, panelY + 132, panelW - 60);

  // Divider line
  context.strokeStyle = accentLine;
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(centerX - 190, panelY + 158);
  context.lineTo(centerX + 190, panelY + 158);
  context.stroke();

  context.restore();

  // Register and render the 3 interactive menu buttons
  const btnW = 340;
  const btnH = 54;
  const btnX = centerX - btnW / 2;
  const startY = panelY + 184;
  const gap = 16;

  const menuButtons = [
    {
      id: "play",
      label: "Play Game",
      x: btnX,
      y: startY,
      width: btnW,
      height: btnH,
      variant: "primary",
      onClick: () => setScreen("play"),
    },
    {
      id: "levels",
      label: "Level Selection",
      x: btnX,
      y: startY + (btnH + gap),
      width: btnW,
      height: btnH,
      variant: "secondary",
      onClick: () => setScreen("levels"),
    },
    {
      id: "instructions",
      label: "Instructions",
      x: btnX,
      y: startY + (btnH + gap) * 2,
      width: btnW,
      height: btnH,
      variant: "secondary",
      onClick: () => setScreen("instructions"),
    },
  ];

  renderButtonGroup(context, menuButtons);
}

/**
 * Draws the Play Game standby screen (placeholder until gameplay phase).
 */
function drawPlayStandbyScreen(context, elapsedSeconds) {
  const { logicalWidth } = GAME_CONFIG;
  const centerX = logicalWidth / 2;
  const activeLevel = LEVELS.find((lvl) => lvl.id === gameState.selectedLevelId) || LEVELS[0];

  context.save();
  const panelW = 640;
  const panelH = 380;
  const panelX = centerX - panelW / 2;
  const panelY = 115;

  context.fillStyle = PALETTE.panelFill;
  context.strokeStyle = "rgba(52, 211, 153, 0.42)";
  context.lineWidth = 1.5;
  traceRoundedRect(context, panelX, panelY, panelW, panelH, 16);
  context.fill();
  context.stroke();

  drawClepsydraEmblem(context, centerX, panelY + 54, 1.5, elapsedSeconds);

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = PALETTE.accentGreen;
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";
  context.fillText("CHAMBER LAUNCH STANDBY", centerX, panelY + 98);

  context.fillStyle = PALETTE.titleText;
  context.font = "700 28px 'Segoe UI', system-ui, sans-serif";
  context.fillText(`${activeLevel.code}: ${activeLevel.name}`, centerX, panelY + 136);

  context.fillStyle = PALETTE.accentCyan;
  context.font = "500 15px 'Segoe UI', system-ui, sans-serif";
  context.fillText(
    `Difficulty: ${activeLevel.difficulty}  •  Flow: ${activeLevel.clepsydraFlow}`,
    centerX,
    panelY + 172
  );

  context.fillStyle = PALETTE.bodyText;
  context.font = "400 15px 'Segoe UI', system-ui, sans-serif";
  context.fillText(
    "Spore vessel docking bay ready. Racing gameplay will begin in upcoming phases.",
    centerX,
    panelY + 224,
    panelW - 72
  );

  context.restore();

  const buttons = [
    {
      id: "goto-levels",
      label: "Change Level",
      x: centerX - 230,
      y: panelY + 286,
      width: 210,
      height: 48,
      variant: "secondary",
      onClick: () => setScreen("levels"),
    },
    {
      id: "back-menu",
      label: "Back to Menu",
      x: centerX + 20,
      y: panelY + 286,
      width: 210,
      height: 48,
      variant: "primary",
      onClick: () => setScreen("menu"),
    },
  ];

  renderButtonGroup(context, buttons);
}

/**
 * Draws the Level Selection screen with 3 interactive fungal chamber cards.
 */
function drawLevelSelectScreen(context) {
  const { logicalWidth } = GAME_CONFIG;
  const centerX = logicalWidth / 2;

  context.save();
  const panelW = 820;
  const panelH = 406;
  const panelX = centerX - panelW / 2;
  const panelY = 102;

  context.fillStyle = PALETTE.panelFill;
  context.strokeStyle = PALETTE.chromeBorder;
  context.lineWidth = 1.5;
  traceRoundedRect(context, panelX, panelY, panelW, panelH, 16);
  context.fill();
  context.stroke();

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = PALETTE.accentCyan;
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";
  context.fillText("MYCELIAL SECTORS", centerX, panelY + 34);

  context.fillStyle = PALETTE.titleText;
  context.font = "700 28px 'Segoe UI', system-ui, sans-serif";
  context.fillText("LEVEL SELECTION", centerX, panelY + 68);
  context.restore();

  const cardW = 236;
  const cardH = 194;
  const gap = 22;
  const totalW = cardW * 3 + gap * 2;
  const startX = centerX - totalW / 2;
  const cardY = panelY + 110;

  const buttons = LEVELS.map((level, index) => {
    const x = startX + index * (cardW + gap);
    const isSelected = gameState.selectedLevelId === level.id;
    return {
      id: `level-${level.id}`,
      label: level.name,
      sublabel: `${level.code} • ${level.difficulty}`,
      x,
      y: cardY,
      width: cardW,
      height: cardH,
      radius: 12,
      selected: isSelected,
      showAccentDot: false,
      font: "700 18px 'Segoe UI', system-ui, sans-serif",
      onClick: () => {
        gameState.selectedLevelId = level.id;
      },
    };
  });

  buttons.push({
    id: "back-menu",
    label: "Back to Menu",
    x: centerX - 120,
    y: panelY + 332,
    width: 240,
    height: 46,
    variant: "primary",
    onClick: () => setScreen("menu"),
  });

  renderButtonGroup(context, buttons);

  // Draw extra card details cleanly on top of the level cards
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  LEVELS.forEach((level, index) => {
    const x = startX + index * (cardW + gap);
    const isSelected = gameState.selectedLevelId === level.id;

    context.fillStyle = isSelected ? PALETTE.accentGreen : PALETTE.mutedText;
    context.font = "600 11px 'Segoe UI', system-ui, sans-serif";
    context.fillText(
      isSelected ? "● SELECTED SECTOR" : "CLICK TO SELECT",
      x + cardW / 2,
      cardY + 30
    );

    context.fillStyle = PALETTE.bodyText;
    context.font = "400 12px 'Segoe UI', system-ui, sans-serif";
    context.fillText(level.clepsydraFlow, x + cardW / 2, cardY + 154, cardW - 24);
  });
  context.restore();
}

/**
 * Draws the Instructions screen explaining the game premise and controls overview.
 */
function drawInstructionsScreen(context) {
  const { logicalWidth } = GAME_CONFIG;
  const centerX = logicalWidth / 2;

  context.save();
  const panelW = 820;
  const panelH = 406;
  const panelX = centerX - panelW / 2;
  const panelY = 102;

  context.fillStyle = PALETTE.panelFill;
  context.strokeStyle = PALETTE.chromeBorder;
  context.lineWidth = 1.5;
  traceRoundedRect(context, panelX, panelY, panelW, panelH, 16);
  context.fill();
  context.stroke();

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = PALETTE.accentGreen;
  context.font = "600 12px 'Segoe UI', system-ui, sans-serif";
  context.fillText("SPORE PILOT BRIEFING", centerX, panelY + 34);

  context.fillStyle = PALETTE.titleText;
  context.font = "700 28px 'Segoe UI', system-ui, sans-serif";
  context.fillText("INSTRUCTIONS", centerX, panelY + 68);

  const cardW = 240;
  const cardH = 186;
  const gap = 18;
  const totalW = cardW * 3 + gap * 2;
  const startX = centerX - totalW / 2;
  const cardY = panelY + 112;

  INSTRUCTION_CARDS.forEach((card, index) => {
    const cx = startX + index * (cardW + gap);
    context.fillStyle = "rgba(8, 22, 20, 0.85)";
    context.strokeStyle = "rgba(34, 211, 238, 0.25)";
    context.lineWidth = 1.2;
    traceRoundedRect(context, cx, cardY, cardW, cardH, 12);
    context.fill();
    context.stroke();

    context.fillStyle = card.accent;
    context.font = "600 11px 'Segoe UI', system-ui, sans-serif";
    context.fillText(card.badge, cx + cardW / 2, cardY + 34);

    context.fillStyle = PALETTE.titleText;
    context.font = "700 17px 'Segoe UI', system-ui, sans-serif";
    context.fillText(card.title, cx + cardW / 2, cardY + 72);

    context.fillStyle = PALETTE.bodyText;
    context.font = "400 13px 'Segoe UI', system-ui, sans-serif";
    drawWrappedText(context, card.detail, cx + cardW / 2, cardY + 112, cardW - 28, 19);
  });

  context.restore();

  renderButtonGroup(context, [
    {
      id: "back-menu",
      label: "Back to Menu",
      x: centerX - 120,
      y: panelY + 332,
      width: 240,
      height: 46,
      variant: "primary",
      onClick: () => setScreen("menu"),
    },
  ]);
}

/**
 * Helper to draw multi-line centered text inside cards.
 */
function drawWrappedText(context, text, centerX, startY, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let y = startY;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, centerX, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    context.fillText(line, centerX, y);
  }
}

/**
 * Registers the current screen's buttons and renders them with hover/focus states.
 */
function renderButtonGroup(context, buttons) {
  gameState.buttons = buttons;
  if (gameState.focusedButtonIndex >= buttons.length) {
    gameState.focusedButtonIndex = 0;
  }

  buttons.forEach((btn, index) => {
    const isHovered = gameState.hoveredButtonId === btn.id;
    const isPressed = gameState.pressedButtonId === btn.id;
    const isFocused = gameState.focusedButtonIndex === index;
    drawInteractiveButton(context, btn, isHovered, isPressed, isFocused);
  });
}

/**
 * Switches between menu screens and resets transient interaction states.
 */
function setScreen(nextScreen) {
  gameState.screen = nextScreen;
  gameState.hoveredButtonId = null;
  gameState.pressedButtonId = null;
  gameState.focusedButtonIndex = 0;
  if (gameState.canvas) {
    gameState.canvas.style.cursor = "default";
  }
}

/**
 * Converts a pointer event's viewport coordinates to logical 1000x600 canvas coordinates.
 */
function getCanvasPoint(event) {
  if (!gameState.canvas) return { x: 0, y: 0 };
  const rect = gameState.canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return { x: 0, y: 0 };
  return {
    x: ((event.clientX - rect.left) / rect.width) * GAME_CONFIG.logicalWidth,
    y: ((event.clientY - rect.top) / rect.height) * GAME_CONFIG.logicalHeight,
  };
}

/**
 * Finds the interactive button located at a logical canvas coordinate.
 */
function hitTestButton(point) {
  return (
    gameState.buttons.find(
      (btn) =>
        point.x >= btn.x &&
        point.x <= btn.x + btn.width &&
        point.y >= btn.y &&
        point.y <= btn.y + btn.height
    ) || null
  );
}

function handlePointerMove(event) {
  const point = getCanvasPoint(event);
  const hit = hitTestButton(point);

  gameState.hoveredButtonId = hit ? hit.id : null;
  if (hit) {
    gameState.focusedButtonIndex = gameState.buttons.indexOf(hit);
  }
  gameState.canvas.style.cursor = hit ? "pointer" : "default";
}

function handlePointerDown(event) {
  const point = getCanvasPoint(event);
  const hit = hitTestButton(point);
  gameState.pressedButtonId = hit ? hit.id : null;
}

function handlePointerUp(event) {
  const point = getCanvasPoint(event);
  const hit = hitTestButton(point);
  const wasPressed = gameState.pressedButtonId;
  gameState.pressedButtonId = null;

  if (hit && hit.id === wasPressed && typeof hit.onClick === "function") {
    hit.onClick();
  }
}

function handlePointerLeave() {
  gameState.hoveredButtonId = null;
  gameState.pressedButtonId = null;
  if (gameState.canvas) {
    gameState.canvas.style.cursor = "default";
  }
}

function handleKeyDown(event) {
  const count = gameState.buttons.length;
  if (!count) return;

  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
    event.preventDefault();
    gameState.focusedButtonIndex = (gameState.focusedButtonIndex + 1) % count;
  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
    event.preventDefault();
    gameState.focusedButtonIndex = (gameState.focusedButtonIndex - 1 + count) % count;
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    const activeBtn = gameState.buttons[gameState.focusedButtonIndex];
    if (activeBtn && typeof activeBtn.onClick === "function") {
      activeBtn.onClick();
    }
  } else if (event.key === "Escape" && gameState.screen !== "menu") {
    event.preventDefault();
    setScreen("menu");
  }
}

/**
 * Renders one full frame of the active menu screen.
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
  drawScreenChrome(ctx, gameState.elapsedTime);

  switch (gameState.screen) {
    case "play":
      drawPlayStandbyScreen(ctx, gameState.elapsedTime);
      break;
    case "levels":
      drawLevelSelectScreen(ctx);
      break;
    case "instructions":
      drawInstructionsScreen(ctx);
      break;
    case "menu":
    default:
      drawMainMenuScreen(ctx, gameState.elapsedTime);
      break;
  }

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
 * Boots the Phase 03 main menu without gameplay mechanics.
 */
function initGame() {
  if (!initCanvas()) return;

  const { canvas } = gameState;
  gameState.backgroundBuffer = buildBackgroundBuffer();
  gameState.isInitialized = true;
  gameState.isRunning = true;
  gameState.lastTimestamp = performance.now();

  canvas.addEventListener("pointermove", handlePointerMove);
  canvas.addEventListener("pointerdown", handlePointerDown);
  canvas.addEventListener("pointerup", handlePointerUp);
  canvas.addEventListener("pointercancel", handlePointerLeave);
  canvas.addEventListener("pointerleave", handlePointerLeave);
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("resize", handleResize);

  window.requestAnimationFrame(renderFrame);
}

window.addEventListener("DOMContentLoaded", initGame);
