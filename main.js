"use strict";

/**
 * Hyphae Network Clepsydra — Phase 06: Underground Fungal Grove Environment
 * Renders a layered 2D dark green, brown, and cyan subterranean fungal grove
 * (glowing mushrooms, fungal trees, organic roots, underground pathways,
 * and drifting glowing particles) driven by the Phase 05 GameEngine.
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
  // Dark brown & earth tones
  cavernTop: "#0a0705",
  cavernMid: "#091812",
  cavernDeep: "#0e0a07",
  earthDark: "#160f0a",
  earthMid: "#241810",
  earthLight: "#3b271a",
  barkDark: "#21150e",
  barkMid: "#342216",
  barkHighlight: "#4f3422",
  // Dark green tones
  mossDeep: "#071711",
  mossMid: "#0f2e21",
  mossBright: "#184c37",
  canopyDark: "#0b241a",
  canopyMid: "#123b2b",
  // Luminous green & cyan accents
  glowGreen: "#34d399",
  particleGreen: "#4ade80",
  glowCyan: "#22d3ee",
  cyanBright: "#67e8f9",
  cyanDeep: "#0e7490",
};

const LEVELS = [
  {
    id: 1,
    code: "SECTOR 01",
    name: "Spore Hollow",
    difficulty: "Initiate",
    clepsydraFlow: "Calm Flow",
    baseDuration: 60,
    ambientTint: "rgba(52, 211, 153, 0.06)",
  },
  {
    id: 2,
    code: "SECTOR 02",
    name: "Cyan Veil Cavern",
    difficulty: "Adept",
    clepsydraFlow: "Steady Tide",
    baseDuration: 75,
    ambientTint: "rgba(34, 211, 238, 0.07)",
  },
  {
    id: 3,
    code: "SECTOR 03",
    name: "Abyssal Clepsydra",
    difficulty: "Master",
    clepsydraFlow: "Rapid Surge",
    baseDuration: 90,
    ambientTint: "rgba(20, 184, 166, 0.07)",
  },
];

/**
 * Underground hyphae pathway guide curves for animated bio-pulses.
 */
const PATHWAY_VEINS = [
  { startX: 115, startY: 598, cp1X: 245, cp1Y: 510, cp2X: 430, cp2Y: 470, endX: 665, endY: 368, tone: "cyan" },
  { startX: 220, startY: 598, cp1X: 335, cp1Y: 535, cp2X: 485, cp2Y: 488, endX: 710, endY: 376, tone: "green" },
  { startX: 355, startY: 495, cp1X: 290, cp1Y: 448, cp2X: 240, cp2Y: 416, endX: 185, endY: 382, tone: "cyan" },
  { startX: 0, startY: 165, cp1X: 120, cp1Y: 140, cp2X: 215, cp2Y: 195, endX: 325, endY: 145, tone: "green" },
  { startX: 1000, startY: 155, cp1X: 880, cp1Y: 125, cp2X: 790, cp2Y: 190, endX: 680, endY: 140, tone: "cyan" },
];

/**
 * Hero fungal trees framing the underground grove.
 */
const FUNGAL_TREES = [
  {
    x: 118,
    baseY: 518,
    height: 285,
    trunkWidth: 34,
    lean: -14,
    capW: 215,
    capH: 76,
    accent: PALETTE.glowCyan,
    secondary: PALETTE.glowGreen,
  },
  {
    x: 242,
    baseY: 462,
    height: 190,
    trunkWidth: 20,
    lean: 12,
    capW: 132,
    capH: 50,
    accent: PALETTE.glowGreen,
    secondary: PALETTE.glowCyan,
  },
  {
    x: 878,
    baseY: 522,
    height: 295,
    trunkWidth: 36,
    lean: 16,
    capW: 224,
    capH: 80,
    accent: PALETTE.glowGreen,
    secondary: PALETTE.glowCyan,
  },
  {
    x: 758,
    baseY: 454,
    height: 185,
    trunkWidth: 19,
    lean: -10,
    capW: 126,
    capH: 48,
    accent: PALETTE.glowCyan,
    secondary: PALETTE.glowGreen,
  },
];

/**
 * Clusters of glowing mushrooms nestled along roots, banks, and pathways.
 */
const MUSHROOM_CLUSTERS = [
  {
    x: 68,
    y: 548,
    items: [
      { dx: 0, dy: 0, h: 46, w: 36, bend: -6, color: PALETTE.glowCyan },
      { dx: 24, dy: 6, h: 32, w: 26, bend: 5, color: PALETTE.glowGreen },
      { dx: -20, dy: 8, h: 24, w: 20, bend: -4, color: PALETTE.cyanBright },
    ],
  },
  {
    x: 194,
    y: 514,
    items: [
      { dx: 0, dy: 0, h: 38, w: 30, bend: 4, color: PALETTE.glowGreen },
      { dx: -18, dy: 5, h: 26, w: 22, bend: -5, color: PALETTE.glowCyan },
    ],
  },
  {
    x: 344,
    y: 562,
    items: [
      { dx: 0, dy: 0, h: 34, w: 28, bend: -4, color: PALETTE.glowCyan },
      { dx: 22, dy: 4, h: 24, w: 20, bend: 4, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 656,
    y: 556,
    items: [
      { dx: 0, dy: 0, h: 36, w: 30, bend: 5, color: PALETTE.glowGreen },
      { dx: -22, dy: 6, h: 26, w: 22, bend: -4, color: PALETTE.glowCyan },
    ],
  },
  {
    x: 814,
    y: 512,
    items: [
      { dx: 0, dy: 0, h: 42, w: 34, bend: -5, color: PALETTE.glowCyan },
      { dx: 24, dy: 6, h: 28, w: 22, bend: 6, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 934,
    y: 548,
    items: [
      { dx: 0, dy: 0, h: 48, w: 38, bend: 6, color: PALETTE.glowGreen },
      { dx: -24, dy: 8, h: 30, w: 24, bend: -5, color: PALETTE.glowCyan },
      { dx: 22, dy: 10, h: 22, w: 18, bend: 4, color: PALETTE.cyanBright },
    ],
  },
];

/**
 * Dynamic glow anchors synced with fungal trees and mushroom clusters.
 */
const GLOW_ANCHORS = [
  { x: 104, y: 248, radius: 135, color: "rgba(34, 211, 238, 0.13)", phase: 0.3 },
  { x: 252, y: 285, radius: 92, color: "rgba(74, 222, 128, 0.11)", phase: 1.4 },
  { x: 890, y: 244, radius: 140, color: "rgba(74, 222, 128, 0.13)", phase: 2.1 },
  { x: 748, y: 282, radius: 90, color: "rgba(34, 211, 238, 0.11)", phase: 0.9 },
  { x: 74, y: 528, radius: 74, color: "rgba(34, 211, 238, 0.14)", phase: 2.8 },
  { x: 930, y: 528, radius: 74, color: "rgba(74, 222, 128, 0.14)", phase: 1.8 },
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
 * Creates a deterministic pre-allocated pool of drifting glowing spore particles.
 */
function createGroveParticles(count) {
  const particles = [];
  for (let i = 0; i < count; i++) {
    const seed = (i * 137.5) % 360;
    const isCyan = i % 2 === 0;
    particles.push({
      baseX: ((i * 97 + 43) % 960) + 20,
      x: ((i * 97 + 43) % 960) + 20,
      y: ((i * 61 + 29) % 580) + 10,
      radius: 1.2 + (i % 4) * 0.55,
      vy: 8 + (i % 5) * 3.4,
      swayAmp: 6 + (i % 4) * 3,
      swaySpeed: 0.55 + (i % 3) * 0.25,
      phase: (seed * Math.PI) / 180,
      color: isCyan ? PALETTE.cyanBright : PALETTE.particleGreen,
      haloColor: isCyan ? "rgba(34, 211, 238, 0.16)" : "rgba(74, 222, 128, 0.16)",
    });
  }
  return particles;
}

/**
 * Central game state environment initialized for Phase 06 and future phases.
 */
const gameState = {
  phase: "fungal-grove",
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
    biome: "underground-fungal-grove",
    bioluminescence: 1.0,
    pulsePhase: 0,
    particles: createGroveParticles(42),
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
 * Canvas Rendering System — renders the dark green, brown, and cyan underground fungal grove.
 */
const CanvasRenderer = {
  canvas: null,
  ctx: null,
  dpr: 1,
  backgroundBuffer: null,

  /**
   * Initializes the 1000x600 canvas context and builds static grove layers.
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
   * Draws the subterranean cavern gradient, earthy strata, and misty depth bands.
   */
  drawCavernBackdrop(bctx, width, height) {
    const skyGrad = bctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, PALETTE.cavernTop);
    skyGrad.addColorStop(0.38, PALETTE.cavernMid);
    skyGrad.addColorStop(0.76, "#0b1a13");
    skyGrad.addColorStop(1, PALETTE.cavernDeep);
    bctx.fillStyle = skyGrad;
    bctx.fillRect(0, 0, width, height);

    // Distant cyan-green mist pocket in the center grove
    const groveMist = bctx.createRadialGradient(
      width * 0.52,
      height * 0.45,
      30,
      width * 0.52,
      height * 0.45,
      410
    );
    groveMist.addColorStop(0, "rgba(34, 211, 238, 0.11)");
    groveMist.addColorStop(0.45, "rgba(16, 185, 129, 0.08)");
    groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    bctx.fillStyle = groveMist;
    bctx.fillRect(0, 0, width, height);

    // Cavern ceiling rock & soil silhouette arch
    bctx.save();
    bctx.fillStyle = PALETTE.earthDark;
    bctx.beginPath();
    bctx.moveTo(0, 0);
    bctx.lineTo(width, 0);
    bctx.lineTo(width, 96);
    bctx.bezierCurveTo(820, 48, 660, 74, 500, 42);
    bctx.bezierCurveTo(330, 78, 170, 50, 0, 102);
    bctx.closePath();
    bctx.fill();

    // Soft mossy green earth contour lines
    bctx.strokeStyle = "rgba(52, 211, 153, 0.05)";
    bctx.lineWidth = 1.2;
    for (let y = 135; y < 370; y += 64) {
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.bezierCurveTo(width * 0.3, y - 14, width * 0.7, y + 12, width, y - 6);
      bctx.stroke();
    }
    bctx.restore();
  },

  /**
   * Draws distant background fungal tree silhouettes and mossy cavern mounds.
   */
  drawDistantGrove(bctx, width, height) {
    bctx.save();

    // Distant subterranean fungal pillars/trees
    const distantTrees = [
      { x: 325, topY: 222, w: 94, stemW: 12 },
      { x: 458, topY: 248, w: 72, stemW: 10 },
      { x: 565, topY: 236, w: 84, stemW: 11 },
      { x: 678, topY: 214, w: 98, stemW: 13 },
    ];

    for (const dt of distantTrees) {
      bctx.fillStyle = "rgba(22, 16, 11, 0.78)";
      bctx.fillRect(dt.x - dt.stemW / 2, dt.topY + 12, dt.stemW, 210);

      bctx.fillStyle = "rgba(11, 36, 26, 0.85)";
      bctx.beginPath();
      bctx.ellipse(dt.x, dt.topY + 14, dt.w / 2, 22, 0, Math.PI, 0);
      bctx.closePath();
      bctx.fill();

      bctx.strokeStyle = "rgba(34, 211, 238, 0.16)";
      bctx.lineWidth = 1.2;
      bctx.beginPath();
      bctx.ellipse(dt.x, dt.topY + 16, dt.w * 0.44, 6, 0, 0, Math.PI);
      bctx.stroke();
    }

    // Layered earthen/mossy cavern floor hills
    bctx.fillStyle = PALETTE.mossDeep;
    bctx.beginPath();
    bctx.moveTo(0, 405);
    bctx.quadraticCurveTo(220, 355, 470, 385);
    bctx.quadraticCurveTo(730, 352, width, 396);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    // Foreground brown-earth soil banks on left and right
    const bankGrad = bctx.createLinearGradient(0, 415, 0, height);
    bankGrad.addColorStop(0, PALETTE.earthMid);
    bankGrad.addColorStop(1, PALETTE.earthDark);
    bctx.fillStyle = bankGrad;
    bctx.beginPath();
    bctx.moveTo(0, 438);
    bctx.bezierCurveTo(180, 412, 300, 468, 465, 495);
    bctx.bezierCurveTo(640, 520, 810, 432, width, 442);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    // Mossy green rim along the top of the soil banks
    bctx.strokeStyle = PALETTE.mossBright;
    bctx.lineWidth = 4;
    bctx.beginPath();
    bctx.moveTo(0, 438);
    bctx.bezierCurveTo(180, 412, 300, 468, 465, 495);
    bctx.bezierCurveTo(640, 520, 810, 432, width, 442);
    bctx.stroke();

    bctx.restore();
  },

  /**
   * Draws winding brown earthen underground pathways bordered with moss and glowing veins.
   */
  drawUndergroundPathways(bctx) {
    bctx.save();

    // Main winding subterranean pathway receding into the misty grove
    const pathGrad = bctx.createLinearGradient(120, 600, 690, 370);
    pathGrad.addColorStop(0, "#2f1f14");
    pathGrad.addColorStop(0.55, "#23170f");
    pathGrad.addColorStop(1, "#122921");

    bctx.fillStyle = pathGrad;
    bctx.beginPath();
    bctx.moveTo(85, 600);
    bctx.bezierCurveTo(220, 515, 420, 470, 655, 368);
    bctx.lineTo(712, 375);
    bctx.bezierCurveTo(495, 492, 345, 540, 245, 600);
    bctx.closePath();
    bctx.fill();

    // Branching left subterranean trail
    bctx.fillStyle = "rgba(33, 21, 14, 0.92)";
    bctx.beginPath();
    bctx.moveTo(318, 502);
    bctx.bezierCurveTo(275, 456, 232, 418, 178, 382);
    bctx.lineTo(205, 378);
    bctx.bezierCurveTo(265, 416, 315, 452, 376, 488);
    bctx.closePath();
    bctx.fill();

    // Subtle earthen stepping stones / root ridges across main pathway
    bctx.strokeStyle = "rgba(79, 52, 34, 0.55)";
    bctx.lineWidth = 2;
    const ridges = [
      [182, 576, 250, 560],
      [258, 540, 326, 526],
      [345, 504, 410, 492],
      [432, 468, 488, 460],
      [518, 434, 566, 428],
    ];
    for (const [x1, y1, x2, y2] of ridges) {
      bctx.beginPath();
      bctx.moveTo(x1, y1);
      bctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 5, x2, y2);
      bctx.stroke();
    }

    // Glowing cyan and emerald mycelial edge veins along the pathways
    bctx.lineCap = "round";
    for (const vein of PATHWAY_VEINS.slice(0, 3)) {
      bctx.beginPath();
      bctx.moveTo(vein.startX, vein.startY);
      bctx.bezierCurveTo(
        vein.cp1X,
        vein.cp1Y,
        vein.cp2X,
        vein.cp2Y,
        vein.endX,
        vein.endY
      );
      bctx.strokeStyle =
        vein.tone === "cyan"
          ? "rgba(34, 211, 238, 0.34)"
          : "rgba(52, 211, 153, 0.32)";
      bctx.lineWidth = 2;
      bctx.stroke();
    }

    bctx.restore();
  },

  /**
   * Draws hanging ceiling roots and ground-hugging brown organic root networks.
   */
  drawOrganicRoots(bctx) {
    bctx.save();
    bctx.lineCap = "round";

    const ceilingRoots = [
      { sx: 64, sy: 0, c1x: 82, c1y: 64, c2x: 45, c2y: 112, ex: 72, ey: 176, w: 9 },
      { sx: 175, sy: 0, c1x: 162, c1y: 52, c2x: 205, c2y: 95, ex: 186, ey: 148, w: 6 },
      { sx: 310, sy: 0, c1x: 295, c1y: 44, c2x: 332, c2y: 86, ex: 314, ey: 122, w: 4.5 },
      { sx: 685, sy: 0, c1x: 702, c1y: 48, c2x: 664, c2y: 92, ex: 686, ey: 128, w: 5 },
      { sx: 826, sy: 0, c1x: 842, c1y: 56, c2x: 794, c2y: 108, ex: 816, ey: 162, w: 7 },
      { sx: 938, sy: 0, c1x: 918, c1y: 68, c2x: 958, c2y: 126, ex: 926, ey: 186, w: 10 },
    ];

    for (const root of ceilingRoots) {
      // Dark brown root body
      bctx.beginPath();
      bctx.moveTo(root.sx, root.sy);
      bctx.bezierCurveTo(root.c1x, root.c1y, root.c2x, root.c2y, root.ex, root.ey);
      bctx.strokeStyle = PALETTE.barkDark;
      bctx.lineWidth = root.w;
      bctx.stroke();

      // Mossy highlight edge
      bctx.beginPath();
      bctx.moveTo(root.sx + 1.5, root.sy);
      bctx.bezierCurveTo(
        root.c1x + 1.5,
        root.c1y,
        root.c2x + 1.5,
        root.c2y,
        root.ex,
        root.ey
      );
      bctx.strokeStyle = "rgba(79, 52, 34, 0.72)";
      bctx.lineWidth = Math.max(1.5, root.w * 0.35);
      bctx.stroke();
    }

    // Winding ground roots gripping the cavern banks
    const groundRoots = [
      { sx: 0, sy: 482, c1x: 64, c1y: 492, c2x: 112, c2y: 532, ex: 184, ey: 558, w: 8 },
      { sx: 145, sy: 505, c1x: 192, c1y: 518, c2x: 235, c2y: 544, ex: 278, ey: 576, w: 5 },
      { sx: 1000, sy: 486, c1x: 932, c1y: 498, c2x: 880, c2y: 534, ex: 808, ey: 562, w: 8 },
      { sx: 855, sy: 506, c1x: 804, c1y: 524, c2x: 760, c2y: 548, ex: 718, ey: 578, w: 5 },
    ];

    for (const root of groundRoots) {
      bctx.beginPath();
      bctx.moveTo(root.sx, root.sy);
      bctx.bezierCurveTo(root.c1x, root.c1y, root.c2x, root.c2y, root.ex, root.ey);
      bctx.strokeStyle = PALETTE.barkMid;
      bctx.lineWidth = root.w;
      bctx.stroke();

      // Thin mossy green & cyan hyphae wrapping the root
      bctx.beginPath();
      bctx.moveTo(root.sx, root.sy - 2);
      bctx.bezierCurveTo(root.c1x, root.c1y - 2, root.c2x, root.c2y - 2, root.ex, root.ey);
      bctx.strokeStyle = "rgba(24, 76, 55, 0.85)";
      bctx.lineWidth = 2;
      bctx.stroke();
    }

    // Fine ceiling hyphae veins
    for (const vein of PATHWAY_VEINS.slice(3)) {
      bctx.beginPath();
      bctx.moveTo(vein.startX, vein.startY);
      bctx.bezierCurveTo(
        vein.cp1X,
        vein.cp1Y,
        vein.cp2X,
        vein.cp2Y,
        vein.endX,
        vein.endY
      );
      bctx.strokeStyle =
        vein.tone === "cyan"
          ? "rgba(34, 211, 238, 0.24)"
          : "rgba(52, 211, 153, 0.24)";
      bctx.lineWidth = 1.6;
      bctx.stroke();
    }

    bctx.restore();
  },

  /**
   * Draws a gnarled brown fungal tree with mossy shading and a glowing green/cyan canopy.
   */
  drawFungalTree(bctx, tree) {
    const { x, baseY, height, trunkWidth, lean, capW, capH, accent, secondary } = tree;
    const topX = x + lean;
    const topY = baseY - height;

    bctx.save();

    // Flaring roots at tree base
    bctx.fillStyle = PALETTE.barkDark;
    bctx.beginPath();
    bctx.moveTo(x - trunkWidth * 1.25, baseY + 12);
    bctx.quadraticCurveTo(x - trunkWidth * 0.55, baseY - 26, topX - trunkWidth * 0.34, topY + 10);
    bctx.lineTo(topX + trunkWidth * 0.34, topY + 10);
    bctx.quadraticCurveTo(x + trunkWidth * 0.55, baseY - 26, x + trunkWidth * 1.25, baseY + 12);
    bctx.closePath();
    bctx.fill();

    // Warm brown bark highlight streak
    bctx.strokeStyle = PALETTE.barkHighlight;
    bctx.lineWidth = Math.max(2, trunkWidth * 0.16);
    bctx.beginPath();
    bctx.moveTo(x - trunkWidth * 0.18, baseY);
    bctx.quadraticCurveTo(x + lean * 0.35, baseY - height * 0.5, topX - trunkWidth * 0.1, topY + 18);
    bctx.stroke();

    // Mossy green bark patch
    bctx.strokeStyle = PALETTE.mossBright;
    bctx.lineWidth = Math.max(2, trunkWidth * 0.12);
    bctx.beginPath();
    bctx.moveTo(x + trunkWidth * 0.22, baseY - 12);
    bctx.quadraticCurveTo(x + trunkWidth * 0.18, baseY - height * 0.4, topX + trunkWidth * 0.12, topY + 34);
    bctx.stroke();

    // Canopy underside gill dome
    bctx.fillStyle = "#081c17";
    bctx.beginPath();
    bctx.ellipse(topX, topY + 8, capW * 0.48, capH * 0.34, 0, 0, Math.PI * 2);
    bctx.fill();

    // Glowing gill ribs beneath cap
    bctx.strokeStyle = accent;
    bctx.globalAlpha = 0.48;
    bctx.lineWidth = 1.2;
    for (let i = -4; i <= 4; i++) {
      bctx.beginPath();
      bctx.moveTo(topX, topY + 6);
      bctx.lineTo(topX + (i / 4) * (capW * 0.44), topY + 12 + Math.abs(i) * 0.6);
      bctx.stroke();
    }
    bctx.globalAlpha = 1;

    // Main dark-green & brown mottled fungal cap
    const capGrad = bctx.createLinearGradient(topX, topY - capH, topX, topY + 12);
    capGrad.addColorStop(0, PALETTE.canopyMid);
    capGrad.addColorStop(0.65, PALETTE.canopyDark);
    capGrad.addColorStop(1, "#1e160f");

    bctx.fillStyle = capGrad;
    bctx.beginPath();
    bctx.ellipse(topX, topY + 6, capW * 0.5, capH * 0.62, 0, Math.PI, 0);
    bctx.quadraticCurveTo(topX, topY + 20, topX - capW * 0.5, topY + 6);
    bctx.closePath();
    bctx.fill();

    // Glowing rim highlight along cap edge
    bctx.strokeStyle = accent;
    bctx.lineWidth = 2;
    bctx.beginPath();
    bctx.moveTo(topX - capW * 0.49, topY + 6);
    bctx.quadraticCurveTo(topX, topY + 19, topX + capW * 0.49, topY + 6);
    bctx.stroke();

    // Bioluminescent spots across the fungal canopy
    const spots = [
      { dx: -0.28, dy: -0.28, r: 4.2, color: accent },
      { dx: -0.1, dy: -0.4, r: 3.1, color: secondary },
      { dx: 0.14, dy: -0.34, r: 4.6, color: accent },
      { dx: 0.3, dy: -0.22, r: 3.0, color: secondary },
      { dx: 0.0, dy: -0.18, r: 3.4, color: accent },
    ];
    for (const spot of spots) {
      bctx.beginPath();
      bctx.arc(topX + spot.dx * capW, topY + spot.dy * capH, spot.r, 0, Math.PI * 2);
      bctx.fillStyle = spot.color;
      bctx.globalAlpha = 0.78;
      bctx.fill();
    }

    bctx.restore();
  },

  /**
   * Draws a cluster of glowing mushrooms on the subterranean floor.
   */
  drawGlowingMushroomCluster(bctx, cluster) {
    bctx.save();

    for (const item of cluster.items) {
      const baseX = cluster.x + item.dx;
      const baseY = cluster.y + item.dy;
      const capX = baseX + item.bend;
      const capY = baseY - item.h;

      // Ground light pool
      const pool = bctx.createRadialGradient(baseX, baseY, 2, baseX, baseY, item.w * 0.9);
      pool.addColorStop(0, "rgba(34, 211, 238, 0.16)");
      pool.addColorStop(1, "rgba(0, 0, 0, 0)");
      bctx.fillStyle = pool;
      bctx.beginPath();
      bctx.arc(baseX, baseY, item.w * 0.9, 0, Math.PI * 2);
      bctx.fill();

      // Slender organic stem
      bctx.strokeStyle = "#b8d8ce";
      bctx.lineWidth = Math.max(2.5, item.w * 0.14);
      bctx.lineCap = "round";
      bctx.beginPath();
      bctx.moveTo(baseX, baseY);
      bctx.quadraticCurveTo(baseX - item.bend * 0.35, baseY - item.h * 0.52, capX, capY);
      bctx.stroke();

      // Mushroom cap with dark green base and glowing cyan/green crown
      bctx.fillStyle = PALETTE.canopyDark;
      bctx.strokeStyle = item.color;
      bctx.lineWidth = 2;
      bctx.beginPath();
      bctx.ellipse(capX, capY, item.w * 0.5, item.w * 0.28, 0, Math.PI, 0);
      bctx.quadraticCurveTo(capX, capY + 6, capX - item.w * 0.5, capY);
      bctx.closePath();
      bctx.fill();
      bctx.stroke();

      // Luminous inner cap spot
      bctx.beginPath();
      bctx.arc(capX - item.w * 0.1, capY - item.w * 0.12, item.w * 0.08, 0, Math.PI * 2);
      bctx.fillStyle = item.color;
      bctx.fill();
    }

    bctx.restore();
  },

  /**
   * Pre-renders the complete dark green, brown, and cyan fungal grove into an offscreen buffer.
   */
  buildBackgroundBuffer() {
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const buffer = document.createElement("canvas");
    buffer.width = logicalWidth;
    buffer.height = logicalHeight;

    const bctx = buffer.getContext("2d");
    if (!bctx) return null;

    this.drawCavernBackdrop(bctx, logicalWidth, logicalHeight);
    this.drawDistantGrove(bctx, logicalWidth, logicalHeight);
    this.drawUndergroundPathways(bctx);
    this.drawOrganicRoots(bctx);

    for (const tree of FUNGAL_TREES) {
      this.drawFungalTree(bctx, tree);
    }

    for (const cluster of MUSHROOM_CLUSTERS) {
      this.drawGlowingMushroomCluster(bctx, cluster);
    }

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
   * Draws the cached grove scene plus smooth animated bio-pulses, halos, and particles.
   */
  renderBackgroundLayer(state) {
    const ctx = this.ctx;
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const elapsed = state.loop.totalElapsed;

    if (this.backgroundBuffer) {
      ctx.drawImage(this.backgroundBuffer, 0, 0, logicalWidth, logicalHeight);
    } else {
      ctx.fillStyle = PALETTE.cavernMid;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    }

    // Soft breathing bioluminescence around fungal trees and mushroom clusters
    ctx.save();
    for (const anchor of GLOW_ANCHORS) {
      const breath = 0.72 + 0.28 * Math.sin(elapsed * 1.4 + anchor.phase);
      ctx.globalAlpha = breath;
      const halo = ctx.createRadialGradient(
        anchor.x,
        anchor.y,
        4,
        anchor.x,
        anchor.y,
        anchor.radius
      );
      halo.addColorStop(0, anchor.color);
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(anchor.x, anchor.y, anchor.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Animated hyphae bio-pulses traveling along pathways & ceiling roots
    ctx.save();
    for (let i = 0; i < PATHWAY_VEINS.length; i++) {
      const vein = PATHWAY_VEINS[i];
      const t = ((elapsed * 0.14 + i * 0.21) % 1 + 1) % 1;
      const pt = getCubicBezierPoint(vein, t);
      const isCyan = vein.tone === "cyan";

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
      ctx.fillStyle = isCyan ? "rgba(34, 211, 238, 0.18)" : "rgba(74, 222, 128, 0.18)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = isCyan ? PALETTE.cyanBright : PALETTE.particleGreen;
      ctx.fill();
    }
    ctx.restore();

    // Drifting glowing green and cyan spore particles
    ctx.save();
    for (const p of state.environment.particles) {
      const twinkle =
        (0.55 + 0.45 * Math.sin(elapsed * 2.1 + p.phase)) *
        state.environment.bioluminescence;

      ctx.globalAlpha = twinkle * 0.45;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 3.8, 0, Math.PI * 2);
      ctx.fillStyle = p.haloColor;
      ctx.fill();

      ctx.globalAlpha = twinkle;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.restore();
  },

  /**
   * Renders subtle level-aware atmospheric glow over the grove.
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
  getCurrentLevel() {
    return LEVELS.find((lvl) => lvl.id === gameState.currentLevel) || LEVELS[0];
  },

  formatScore(score) {
    return String(Math.max(0, Math.floor(score))).padStart(4, "0");
  },

  formatTimer(seconds) {
    return `${Math.max(0, seconds).toFixed(1)}s`;
  },

  resetRunState() {
    const level = this.getCurrentLevel();
    gameState.score = 0;
    gameState.timer.duration = level.baseDuration;
    gameState.timer.remaining = level.baseDuration;
    gameState.timer.elapsed = 0;
    gameState.timer.isTicking = false;
    this.syncUiState();
  },

  setLevel(levelId) {
    const validLevel = LEVELS.find((lvl) => lvl.id === Number(levelId));
    if (!validLevel) return;

    gameState.currentLevel = validLevel.id;
    this.resetRunState();
  },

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
   * Updates engine timing, ambient grove particle motion, and guarded timer hooks.
   */
  update(deltaTime) {
    const { loop, environment, timer } = gameState;

    loop.deltaTime = deltaTime;
    loop.totalElapsed += deltaTime;
    loop.frameCount += 1;
    environment.pulsePhase = (environment.pulsePhase + deltaTime * 1.4) % (Math.PI * 2);

    // Smoothly float glowing spore particles upward through the grove
    for (const p of environment.particles) {
      p.y -= p.vy * deltaTime;
      if (p.y < -12) {
        p.y = GAME_CONFIG.logicalHeight + 12;
      }
      p.x = p.baseX + Math.sin(loop.totalElapsed * p.swaySpeed + p.phase) * p.swayAmp;
    }

    if (timer.isTicking) {
      timer.elapsed += deltaTime;
      timer.remaining = Math.max(0, timer.remaining - deltaTime);
    }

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

  start() {
    if (gameState.loop.isRunning) return;

    gameState.loop.isRunning = true;
    gameState.loop.lastTimestamp = performance.now();
    gameState.loop.rafId = window.requestAnimationFrame(this.tick);
  },

  stop() {
    gameState.loop.isRunning = false;
    if (gameState.loop.rafId !== null) {
      window.cancelAnimationFrame(gameState.loop.rafId);
      gameState.loop.rafId = null;
    }
  },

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

function handleResize() {
  CanvasRenderer.configureResolution();
  if (!gameState.loop.isRunning) {
    CanvasRenderer.render(gameState);
  }
}

function handleVisibilityChange() {
  if (!document.hidden) {
    gameState.loop.lastTimestamp = performance.now();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  GameEngine.init();
});
