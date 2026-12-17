"use strict";

/**
 * Hyphae Network Clepsydra — Phase 07: Hyphae Network Pathways
 * Adds interconnected glowing green & cyan fungal racing pathways,
 * branching routes, junction nexus hubs, and organic mycelial roadbed texture
 * integrated into the underground fungal grove and GameEngine.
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
  cavernTop: "#090604",
  cavernMid: "#081611",
  cavernDeep: "#0c0806",
  earthDark: "#150e09",
  earthMid: "#23170f",
  earthLight: "#3b271a",
  barkDark: "#21150e",
  barkMid: "#342216",
  barkHighlight: "#4f3422",
  // Dark green tones
  mossDeep: "#06150f",
  mossMid: "#0e2b20",
  mossBright: "#184c37",
  canopyDark: "#0a2219",
  canopyMid: "#113829",
  roadbedDark: "#071512",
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
    ambientTint: "rgba(52, 211, 153, 0.05)",
  },
  {
    id: 2,
    code: "SECTOR 02",
    name: "Cyan Veil Cavern",
    difficulty: "Adept",
    clepsydraFlow: "Steady Tide",
    baseDuration: 75,
    ambientTint: "rgba(34, 211, 238, 0.06)",
  },
  {
    id: 3,
    code: "SECTOR 03",
    name: "Abyssal Clepsydra",
    difficulty: "Master",
    clepsydraFlow: "Rapid Surge",
    baseDuration: 90,
    ambientTint: "rgba(20, 184, 166, 0.06)",
  },
];

/**
 * Interconnected mycelial junction nodes (A-D outer circuit, E central nexus).
 */
const NETWORK_NODES = [
  { id: "A", x: 185, y: 162, radius: 19, color: PALETTE.glowCyan, phase: 0.2 },
  { id: "B", x: 805, y: 158, radius: 19, color: PALETTE.glowGreen, phase: 1.1 },
  { id: "C", x: 825, y: 374, radius: 19, color: PALETTE.glowCyan, phase: 2.0 },
  { id: "D", x: 165, y: 372, radius: 19, color: PALETTE.glowGreen, phase: 2.9 },
  { id: "E", x: 495, y: 266, radius: 22, color: PALETTE.cyanBright, phase: 0.7 },
];

/**
 * Primary outer racing circuit segments (wide, clear main hyphae loop).
 */
const MAIN_CIRCUIT_SEGMENTS = [
  { id: "M1", startX: 185, startY: 162, cp1X: 365, cp1Y: 102, cp2X: 620, cp2Y: 102, endX: 805, endY: 158, tone: "cyan", width: 34 },
  { id: "M2", startX: 805, startY: 158, cp1X: 905, cp1Y: 192, cp2X: 912, cp2Y: 314, endX: 825, endY: 374, tone: "green", width: 34 },
  { id: "M3", startX: 825, startY: 374, cp1X: 738, cp1Y: 434, cp2X: 608, cp2Y: 422, endX: 498, endY: 410, tone: "cyan", width: 34 },
  { id: "M4", startX: 498, startY: 410, cp1X: 390, cp1Y: 398, cp2X: 262, cp2Y: 434, endX: 165, endY: 372, tone: "green", width: 34 },
  { id: "M5", startX: 165, startY: 372, cp1X: 84, cp1Y: 320, cp2X: 92, cp2Y: 198, endX: 185, endY: 162, tone: "cyan", width: 34 },
];

/**
 * Interconnected branching fungal routes linking junctions through the central nexus.
 */
const BRANCH_ROUTE_SEGMENTS = [
  { id: "B1", startX: 185, startY: 162, cp1X: 288, cp1Y: 224, cp2X: 390, cp2Y: 256, endX: 495, endY: 266, tone: "green", width: 24 },
  { id: "B2", startX: 495, startY: 266, cp1X: 605, cp1Y: 258, cp2X: 706, cp2Y: 222, endX: 805, endY: 158, tone: "cyan", width: 24 },
  { id: "B3", startX: 165, startY: 372, cp1X: 282, cp1Y: 334, cp2X: 392, cp2Y: 296, endX: 495, endY: 266, tone: "cyan", width: 24 },
  { id: "B4", startX: 495, startY: 266, cp1X: 610, cp1Y: 296, cp2X: 722, cp2Y: 336, endX: 825, endY: 374, tone: "green", width: 24 },
];

const ALL_PATHWAY_SEGMENTS = [...MAIN_CIRCUIT_SEGMENTS, ...BRANCH_ROUTE_SEGMENTS];

/**
 * Ceiling hyphae tendrils connecting into the upper cavern canopy.
 */
const CEILING_VEINS = [
  { startX: 0, startY: 148, cp1X: 96, cp1Y: 118, cp2X: 145, cp2Y: 156, endX: 185, endY: 162, tone: "green" },
  { startX: 1000, startY: 144, cp1X: 912, cp1Y: 116, cp2X: 854, cp2Y: 152, endX: 805, endY: 158, tone: "cyan" },
];

/**
 * Hero fungal trees framing the outer grove without obstructing the racing network.
 */
const FUNGAL_TREES = [
  {
    x: 56,
    baseY: 504,
    height: 245,
    trunkWidth: 28,
    lean: -10,
    capW: 165,
    capH: 60,
    accent: PALETTE.glowCyan,
    secondary: PALETTE.glowGreen,
  },
  {
    x: 946,
    baseY: 508,
    height: 252,
    trunkWidth: 30,
    lean: 10,
    capW: 170,
    capH: 62,
    accent: PALETTE.glowGreen,
    secondary: PALETTE.glowCyan,
  },
  {
    x: 336,
    baseY: 288,
    height: 92,
    trunkWidth: 14,
    lean: -6,
    capW: 86,
    capH: 34,
    accent: PALETTE.glowGreen,
    secondary: PALETTE.glowCyan,
  },
  {
    x: 662,
    baseY: 288,
    height: 94,
    trunkWidth: 14,
    lean: 6,
    capW: 88,
    capH: 34,
    accent: PALETTE.glowCyan,
    secondary: PALETTE.glowGreen,
  },
];

/**
 * Clusters of glowing mushrooms nestled along roots, banks, and grove pockets.
 */
const MUSHROOM_CLUSTERS = [
  {
    x: 64,
    y: 536,
    items: [
      { dx: 0, dy: 0, h: 42, w: 32, bend: -5, color: PALETTE.glowCyan },
      { dx: 22, dy: 6, h: 28, w: 22, bend: 5, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 132,
    y: 448,
    items: [
      { dx: 0, dy: 0, h: 30, w: 24, bend: 4, color: PALETTE.glowGreen },
      { dx: -16, dy: 5, h: 22, w: 18, bend: -4, color: PALETTE.glowCyan },
    ],
  },
  {
    x: 495,
    y: 190,
    items: [
      { dx: 0, dy: 0, h: 26, w: 22, bend: -3, color: PALETTE.glowCyan },
      { dx: 18, dy: 4, h: 20, w: 16, bend: 4, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 498,
    y: 342,
    items: [
      { dx: 0, dy: 0, h: 26, w: 22, bend: 3, color: PALETTE.glowGreen },
      { dx: -18, dy: 4, h: 19, w: 16, bend: -4, color: PALETTE.glowCyan },
    ],
  },
  {
    x: 868,
    y: 448,
    items: [
      { dx: 0, dy: 0, h: 30, w: 24, bend: -4, color: PALETTE.glowCyan },
      { dx: 18, dy: 6, h: 22, w: 18, bend: 5, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 936,
    y: 536,
    items: [
      { dx: 0, dy: 0, h: 44, w: 34, bend: 5, color: PALETTE.glowGreen },
      { dx: -22, dy: 6, h: 28, w: 22, bend: -5, color: PALETTE.glowCyan },
    ],
  },
];

/**
 * Dynamic glow anchors synced with fungal trees and grove pockets.
 */
const GLOW_ANCHORS = [
  { x: 52, y: 268, radius: 112, color: "rgba(34, 211, 238, 0.12)", phase: 0.3 },
  { x: 948, y: 268, radius: 116, color: "rgba(74, 222, 128, 0.12)", phase: 1.9 },
  { x: 495, y: 266, radius: 96, color: "rgba(34, 211, 238, 0.11)", phase: 0.9 },
  { x: 64, y: 522, radius: 66, color: "rgba(34, 211, 238, 0.13)", phase: 2.6 },
  { x: 936, y: 522, radius: 66, color: "rgba(74, 222, 128, 0.13)", phase: 1.4 },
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
 * Traces a cubic Bezier curve segment onto a canvas context.
 */
function traceCurve(context, curve) {
  context.beginPath();
  context.moveTo(curve.startX, curve.startY);
  context.bezierCurveTo(
    curve.cp1X,
    curve.cp1Y,
    curve.cp2X,
    curve.cp2Y,
    curve.endX,
    curve.endY
  );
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
      radius: 1.2 + (i % 4) * 0.5,
      vy: 8 + (i % 5) * 3.2,
      swayAmp: 6 + (i % 4) * 2.8,
      swaySpeed: 0.55 + (i % 3) * 0.25,
      phase: (seed * Math.PI) / 180,
      color: isCyan ? PALETTE.cyanBright : PALETTE.particleGreen,
      haloColor: isCyan ? "rgba(34, 211, 238, 0.16)" : "rgba(74, 222, 128, 0.16)",
    });
  }
  return particles;
}

/**
 * Central game state environment initialized for Phase 07 and future phases.
 */
const gameState = {
  phase: "hyphae-pathways",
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
    particles: createGroveParticles(40),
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
    track: {
      nodes: NETWORK_NODES,
      mainSegments: MAIN_CIRCUIT_SEGMENTS,
      branchSegments: BRANCH_ROUTE_SEGMENTS,
    },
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
 * Canvas Rendering System — renders the underground fungal grove and interconnected
 * green & cyan hyphae racing pathways with smooth offscreen caching.
 */
const CanvasRenderer = {
  canvas: null,
  ctx: null,
  dpr: 1,
  backgroundBuffer: null,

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

  configureResolution() {
    if (!this.canvas || !this.ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, GAME_CONFIG.maxDpr);
    this.dpr = dpr;

    this.canvas.width = Math.round(GAME_CONFIG.logicalWidth * dpr);
    this.canvas.height = Math.round(GAME_CONFIG.logicalHeight * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  /**
   * Draws the subterranean cavern backdrop, soil strata, and depth mist.
   */
  drawCavernBackdrop(bctx, width, height) {
    const skyGrad = bctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, PALETTE.cavernTop);
    skyGrad.addColorStop(0.36, PALETTE.cavernMid);
    skyGrad.addColorStop(0.76, "#0a1912");
    skyGrad.addColorStop(1, PALETTE.cavernDeep);
    bctx.fillStyle = skyGrad;
    bctx.fillRect(0, 0, width, height);

    const groveMist = bctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      30,
      width * 0.5,
      height * 0.45,
      430
    );
    groveMist.addColorStop(0, "rgba(34, 211, 238, 0.09)");
    groveMist.addColorStop(0.5, "rgba(16, 185, 129, 0.07)");
    groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    bctx.fillStyle = groveMist;
    bctx.fillRect(0, 0, width, height);

    // Cavern ceiling earth arch
    bctx.save();
    bctx.fillStyle = PALETTE.earthDark;
    bctx.beginPath();
    bctx.moveTo(0, 0);
    bctx.lineTo(width, 0);
    bctx.lineTo(width, 84);
    bctx.bezierCurveTo(820, 44, 660, 68, 500, 38);
    bctx.bezierCurveTo(330, 70, 170, 46, 0, 88);
    bctx.closePath();
    bctx.fill();

    // Subtle subterranean soil contours
    bctx.strokeStyle = "rgba(52, 211, 153, 0.045)";
    bctx.lineWidth = 1.2;
    for (let y = 128; y < 410; y += 68) {
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.bezierCurveTo(width * 0.3, y - 12, width * 0.7, y + 10, width, y - 6);
      bctx.stroke();
    }
    bctx.restore();
  },

  /**
   * Draws distant cavern floor mounds and background fungal silhouettes.
   */
  drawDistantGrove(bctx, width, height) {
    bctx.save();

    // Distant subterranean fungal pillars
    const distantTrees = [
      { x: 295, topY: 168, w: 68, stemW: 9 },
      { x: 500, topY: 148, w: 78, stemW: 10 },
      { x: 705, topY: 168, w: 68, stemW: 9 },
    ];

    for (const dt of distantTrees) {
      bctx.fillStyle = "rgba(22, 16, 11, 0.68)";
      bctx.fillRect(dt.x - dt.stemW / 2, dt.topY + 10, dt.stemW, 130);

      bctx.fillStyle = "rgba(10, 32, 23, 0.76)";
      bctx.beginPath();
      bctx.ellipse(dt.x, dt.topY + 12, dt.w / 2, 18, 0, Math.PI, 0);
      bctx.closePath();
      bctx.fill();
    }

    // Deep mossy cavern floor
    bctx.fillStyle = PALETTE.mossDeep;
    bctx.beginPath();
    bctx.moveTo(0, 428);
    bctx.quadraticCurveTo(250, 390, 500, 412);
    bctx.quadraticCurveTo(750, 390, width, 428);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    // Foreground brown-earth soil banks
    const bankGrad = bctx.createLinearGradient(0, 446, 0, height);
    bankGrad.addColorStop(0, PALETTE.earthMid);
    bankGrad.addColorStop(1, PALETTE.earthDark);
    bctx.fillStyle = bankGrad;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = PALETTE.mossBright;
    bctx.lineWidth = 3.5;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.stroke();

    bctx.restore();
  },

  /**
   * Draws ceiling and bank organic brown roots plus connecting hyphae veins.
   */
  drawOrganicRoots(bctx) {
    bctx.save();
    bctx.lineCap = "round";

    const ceilingRoots = [
      { sx: 68, sy: 0, c1x: 84, c1y: 54, c2x: 48, c2y: 96, ex: 74, ey: 146, w: 8 },
      { sx: 214, sy: 0, c1x: 202, c1y: 40, c2x: 235, c2y: 74, ex: 218, ey: 112, w: 5.5 },
      { sx: 782, sy: 0, c1x: 796, c1y: 42, c2x: 760, c2y: 78, ex: 778, ey: 116, w: 5.5 },
      { sx: 934, sy: 0, c1x: 916, c1y: 56, c2x: 952, c2y: 102, ex: 924, ey: 154, w: 8.5 },
    ];

    for (const root of ceilingRoots) {
      bctx.beginPath();
      bctx.moveTo(root.sx, root.sy);
      bctx.bezierCurveTo(root.c1x, root.c1y, root.c2x, root.c2y, root.ex, root.ey);
      bctx.strokeStyle = PALETTE.barkDark;
      bctx.lineWidth = root.w;
      bctx.stroke();

      bctx.beginPath();
      bctx.moveTo(root.sx + 1.5, root.sy);
      bctx.bezierCurveTo(root.c1x + 1.5, root.c1y, root.c2x + 1.5, root.c2y, root.ex, root.ey);
      bctx.strokeStyle = "rgba(79, 52, 34, 0.72)";
      bctx.lineWidth = Math.max(1.5, root.w * 0.35);
      bctx.stroke();
    }

    const groundRoots = [
      { sx: 0, sy: 488, c1x: 68, c1y: 496, c2x: 118, c2y: 528, ex: 186, ey: 552, w: 7.5 },
      { sx: 1000, sy: 490, c1x: 932, c1y: 498, c2x: 882, c2y: 530, ex: 814, ey: 554, w: 7.5 },
    ];

    for (const root of groundRoots) {
      bctx.beginPath();
      bctx.moveTo(root.sx, root.sy);
      bctx.bezierCurveTo(root.c1x, root.c1y, root.c2x, root.c2y, root.ex, root.ey);
      bctx.strokeStyle = PALETTE.barkMid;
      bctx.lineWidth = root.w;
      bctx.stroke();
    }

    for (const vein of CEILING_VEINS) {
      traceCurve(bctx, vein);
      bctx.strokeStyle =
        vein.tone === "cyan"
          ? "rgba(34, 211, 238, 0.28)"
          : "rgba(52, 211, 153, 0.28)";
      bctx.lineWidth = 2.2;
      bctx.stroke();
    }

    bctx.restore();
  },

  /**
   * Draws interconnected glowing hyphae racing pathways with clear track rails
   * and organic mycelial roadbed texture.
   */
  drawHyphaeNetworkPathways(bctx) {
    bctx.save();
    bctx.lineCap = "round";
    bctx.lineJoin = "round";

    // Pass 1: Earthy brown trench & mossy outer berm framing all routes
    for (const seg of ALL_PATHWAY_SEGMENTS) {
      traceCurve(bctx, seg);
      bctx.strokeStyle = PALETTE.earthMid;
      bctx.lineWidth = seg.width + 24;
      bctx.stroke();

      bctx.strokeStyle = PALETTE.mossMid;
      bctx.lineWidth = seg.width + 16;
      bctx.stroke();
    }

    // Pass 2: Outer bioluminescent green & cyan glow halos
    for (const seg of ALL_PATHWAY_SEGMENTS) {
      traceCurve(bctx, seg);
      bctx.strokeStyle =
        seg.tone === "cyan"
          ? "rgba(34, 211, 238, 0.16)"
          : "rgba(74, 222, 128, 0.16)";
      bctx.lineWidth = seg.width + 12;
      bctx.stroke();
    }

    // Pass 3: Crisp glowing cyan/green track boundary rails
    for (const seg of ALL_PATHWAY_SEGMENTS) {
      traceCurve(bctx, seg);
      bctx.strokeStyle =
        seg.tone === "cyan"
          ? "rgba(34, 211, 238, 0.82)"
          : "rgba(74, 222, 128, 0.8)";
      bctx.lineWidth = seg.width + 5;
      bctx.stroke();
    }

    // Pass 4: Dark roadbed interior carving crisp track edges
    for (const seg of ALL_PATHWAY_SEGMENTS) {
      traceCurve(bctx, seg);
      bctx.strokeStyle = PALETTE.roadbedDark;
      bctx.lineWidth = seg.width - 2;
      bctx.stroke();
    }

    // Pass 5: Organic mycelial fiber texture & cellular spore pores along roadbed
    for (const seg of ALL_PATHWAY_SEGMENTS) {
      traceCurve(bctx, seg);

      // Subtle inner fibrous filaments
      bctx.save();
      bctx.setLineDash([22, 10, 8, 12]);
      bctx.strokeStyle =
        seg.tone === "cyan"
          ? "rgba(103, 232, 249, 0.16)"
          : "rgba(110, 231, 183, 0.16)";
      bctx.lineWidth = seg.width * 0.44;
      bctx.stroke();

      // Clear racing centerline guide dashes
      bctx.setLineDash([12, 16]);
      bctx.strokeStyle =
        seg.tone === "cyan"
          ? "rgba(165, 243, 252, 0.34)"
          : "rgba(167, 243, 208, 0.34)";
      bctx.lineWidth = 2;
      bctx.stroke();
      bctx.restore();

      // Organic cellular pores sampled along the Bezier path
      const steps = seg.width > 28 ? 14 : 10;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const pt = getCubicBezierPoint(seg, t);
        const offsetSide = i % 2 === 0 ? 1 : -1;
        const spread = seg.width * 0.24 * offsetSide;

        bctx.beginPath();
        bctx.arc(pt.x + spread * 0.35, pt.y + spread * 0.45, 1.7, 0, Math.PI * 2);
        bctx.fillStyle =
          (i + (seg.tone === "cyan" ? 0 : 1)) % 2 === 0
            ? "rgba(34, 211, 238, 0.3)"
            : "rgba(74, 222, 128, 0.3)";
        bctx.fill();
      }
    }

    // Pass 6: Interconnected fungal junction hubs
    for (const node of NETWORK_NODES) {
      // Dark roadbed interior disk to blend junctions seamlessly
      bctx.beginPath();
      bctx.arc(node.x, node.y, node.radius + 3, 0, Math.PI * 2);
      bctx.fillStyle = PALETTE.roadbedDark;
      bctx.fill();

      // Glowing outer nexus ring
      bctx.beginPath();
      bctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      bctx.strokeStyle = node.color;
      bctx.lineWidth = 2.4;
      bctx.stroke();

      // Inner mycelial core ring
      bctx.beginPath();
      bctx.arc(node.x, node.y, node.radius * 0.52, 0, Math.PI * 2);
      bctx.fillStyle = "rgba(16, 48, 38, 0.85)";
      bctx.fill();
      bctx.strokeStyle = "rgba(165, 243, 252, 0.5)";
      bctx.lineWidth = 1.2;
      bctx.stroke();

      bctx.beginPath();
      bctx.arc(node.x, node.y, 3.6, 0, Math.PI * 2);
      bctx.fillStyle = node.color;
      bctx.fill();
    }

    // Pass 7: Start / Clepsydra Gate threshold on southern main straight
    const gateX = 498;
    const gateY = 410;
    bctx.strokeStyle = PALETTE.cyanBright;
    bctx.lineWidth = 3;
    bctx.beginPath();
    bctx.moveTo(gateX - 4, gateY - 21);
    bctx.lineTo(gateX + 4, gateY + 21);
    bctx.stroke();

    bctx.strokeStyle = PALETTE.glowGreen;
    bctx.lineWidth = 2;
    bctx.beginPath();
    bctx.moveTo(gateX - 11, gateY - 19);
    bctx.lineTo(gateX - 3, gateY + 19);
    bctx.stroke();

    for (const dy of [-22, 22]) {
      bctx.beginPath();
      bctx.arc(gateX + (dy > 0 ? 4 : -4), gateY + dy, 4.5, 0, Math.PI * 2);
      bctx.fillStyle = PALETTE.cyanBright;
      bctx.fill();
    }

    bctx.restore();
  },

  /**
   * Draws a gnarled brown fungal tree with mossy shading and glowing cyan/green canopy.
   */
  drawFungalTree(bctx, tree) {
    const { x, baseY, height, trunkWidth, lean, capW, capH, accent, secondary } = tree;
    const topX = x + lean;
    const topY = baseY - height;

    bctx.save();

    bctx.fillStyle = PALETTE.barkDark;
    bctx.beginPath();
    bctx.moveTo(x - trunkWidth * 1.25, baseY + 10);
    bctx.quadraticCurveTo(x - trunkWidth * 0.52, baseY - 24, topX - trunkWidth * 0.34, topY + 10);
    bctx.lineTo(topX + trunkWidth * 0.34, topY + 10);
    bctx.quadraticCurveTo(x + trunkWidth * 0.52, baseY - 24, x + trunkWidth * 1.25, baseY + 10);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = PALETTE.barkHighlight;
    bctx.lineWidth = Math.max(2, trunkWidth * 0.16);
    bctx.beginPath();
    bctx.moveTo(x - trunkWidth * 0.18, baseY);
    bctx.quadraticCurveTo(x + lean * 0.35, baseY - height * 0.5, topX - trunkWidth * 0.1, topY + 18);
    bctx.stroke();

    bctx.strokeStyle = PALETTE.mossBright;
    bctx.lineWidth = Math.max(1.8, trunkWidth * 0.12);
    bctx.beginPath();
    bctx.moveTo(x + trunkWidth * 0.2, baseY - 10);
    bctx.quadraticCurveTo(x + trunkWidth * 0.16, baseY - height * 0.4, topX + trunkWidth * 0.1, topY + 30);
    bctx.stroke();

    // Canopy underside gill dome
    bctx.fillStyle = "#081c17";
    bctx.beginPath();
    bctx.ellipse(topX, topY + 7, capW * 0.48, capH * 0.32, 0, 0, Math.PI * 2);
    bctx.fill();

    bctx.strokeStyle = accent;
    bctx.globalAlpha = 0.48;
    bctx.lineWidth = 1.2;
    for (let i = -4; i <= 4; i++) {
      bctx.beginPath();
      bctx.moveTo(topX, topY + 5);
      bctx.lineTo(topX + (i / 4) * (capW * 0.44), topY + 11 + Math.abs(i) * 0.5);
      bctx.stroke();
    }
    bctx.globalAlpha = 1;

    const capGrad = bctx.createLinearGradient(topX, topY - capH, topX, topY + 12);
    capGrad.addColorStop(0, PALETTE.canopyMid);
    capGrad.addColorStop(0.65, PALETTE.canopyDark);
    capGrad.addColorStop(1, "#1e160f");

    bctx.fillStyle = capGrad;
    bctx.beginPath();
    bctx.ellipse(topX, topY + 6, capW * 0.5, capH * 0.62, 0, Math.PI, 0);
    bctx.quadraticCurveTo(topX, topY + 18, topX - capW * 0.5, topY + 6);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = accent;
    bctx.lineWidth = 2;
    bctx.beginPath();
    bctx.moveTo(topX - capW * 0.49, topY + 6);
    bctx.quadraticCurveTo(topX, topY + 17, topX + capW * 0.49, topY + 6);
    bctx.stroke();

    const spots = [
      { dx: -0.28, dy: -0.28, r: 3.6, color: accent },
      { dx: -0.1, dy: -0.4, r: 2.8, color: secondary },
      { dx: 0.14, dy: -0.34, r: 3.8, color: accent },
      { dx: 0.3, dy: -0.22, r: 2.6, color: secondary },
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

      const pool = bctx.createRadialGradient(baseX, baseY, 2, baseX, baseY, item.w * 0.85);
      pool.addColorStop(0, "rgba(34, 211, 238, 0.16)");
      pool.addColorStop(1, "rgba(0, 0, 0, 0)");
      bctx.fillStyle = pool;
      bctx.beginPath();
      bctx.arc(baseX, baseY, item.w * 0.85, 0, Math.PI * 2);
      bctx.fill();

      bctx.strokeStyle = "#b8d8ce";
      bctx.lineWidth = Math.max(2.2, item.w * 0.14);
      bctx.lineCap = "round";
      bctx.beginPath();
      bctx.moveTo(baseX, baseY);
      bctx.quadraticCurveTo(baseX - item.bend * 0.35, baseY - item.h * 0.52, capX, capY);
      bctx.stroke();

      bctx.fillStyle = PALETTE.canopyDark;
      bctx.strokeStyle = item.color;
      bctx.lineWidth = 1.8;
      bctx.beginPath();
      bctx.ellipse(capX, capY, item.w * 0.5, item.w * 0.28, 0, Math.PI, 0);
      bctx.quadraticCurveTo(capX, capY + 5, capX - item.w * 0.5, capY);
      bctx.closePath();
      bctx.fill();
      bctx.stroke();

      bctx.beginPath();
      bctx.arc(capX - item.w * 0.1, capY - item.w * 0.12, item.w * 0.08, 0, Math.PI * 2);
      bctx.fillStyle = item.color;
      bctx.fill();
    }

    bctx.restore();
  },

  /**
   * Pre-renders the complete underground fungal grove and interconnected pathways.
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
    this.drawOrganicRoots(bctx);
    this.drawHyphaeNetworkPathways(bctx);

    for (const tree of FUNGAL_TREES) {
      this.drawFungalTree(bctx, tree);
    }

    for (const cluster of MUSHROOM_CLUSTERS) {
      this.drawGlowingMushroomCluster(bctx, cluster);
    }

    return buffer;
  },

  clear() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, GAME_CONFIG.logicalWidth, GAME_CONFIG.logicalHeight);
  },

  /**
   * Draws cached grove + pathways along with smooth runtime pulses and particles.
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

    // Soft breathing bioluminescence around trees and central hub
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

    // Pulsing junction node aura rings
    ctx.save();
    for (const node of NETWORK_NODES) {
      const pulse = 0.45 + 0.35 * Math.sin(elapsed * 2.4 + node.phase);
      const ringRadius = node.radius + 4 + 3 * Math.sin(elapsed * 2.4 + node.phase);
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(node.x, node.y, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();

    // Smooth energy bio-pulses gliding along main & branching pathways
    ctx.save();
    for (let i = 0; i < ALL_PATHWAY_SEGMENTS.length; i++) {
      const seg = ALL_PATHWAY_SEGMENTS[i];
      const t = ((elapsed * 0.28 + i * 0.17) % 1 + 1) % 1;
      const pt = getCubicBezierPoint(seg, t);
      const isCyan = seg.tone === "cyan";

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = isCyan ? "rgba(34, 211, 238, 0.24)" : "rgba(74, 222, 128, 0.24)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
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
      ctx.arc(p.x, p.y, p.radius * 3.6, 0, Math.PI * 2);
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

  update(deltaTime) {
    const { loop, environment, timer } = gameState;

    loop.deltaTime = deltaTime;
    loop.totalElapsed += deltaTime;
    loop.frameCount += 1;
    environment.pulsePhase = (environment.pulsePhase + deltaTime * 1.4) % (Math.PI * 2);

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
