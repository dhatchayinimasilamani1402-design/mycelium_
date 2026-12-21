"use strict";

/**
 * Hyphae Network Clepsydra — Phase 32: Level 6 — Mycelium Grand Finale
 * Implements Sector 06 (Mycelium Grand Finale): apex fungal cavern combining
 * 12 converging branching routes, 4 dead-end spurs, 4 rapid clepsydra vessels,
 * 6 fast-cycling colored barriers, 6 sequence water gates, and 10 mixed static
 * & patrolling obstacles while preserving all previous levels (Sectors 01–05).
 */

const GAME_CONFIG = {
  logicalWidth: 1000,
  logicalHeight: 600,
  maxDpr: 2,
  maxDeltaSeconds: 0.1,
  playerBounds: {
    minX: 24,
    maxX: 976,
    minY: 42,
    maxY: 576,
  },
};

const DRIP_TIMING_CONFIG = Object.freeze({
  baseInterval: 1.4,
  minRateScale: 0.5,
  maxRateScale: 2.0,
  rateStep: 0.25,
  beatWindowTail: 0.8,
  beatWindowHead: 0.22,
  presets: [
    { id: "slow", label: "SLOW", rateScale: 0.75 },
    { id: "steady", label: "STEADY", rateScale: 1.0 },
    { id: "rapid", label: "RAPID", rateScale: 1.5 },
  ],
  dialBounds: { x: 500, y: 65, width: 248, height: 28 },
});

const GAME_STATES = Object.freeze({
  MENU: "menu",
  PLAY: "play",
  LEVELS: "levels",
  INSTRUCTIONS: "instructions",
  COMPLETE: "complete",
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
  // Luminous green, cyan & blue accents
  glowGreen: "#34d399",
  particleGreen: "#4ade80",
  glowCyan: "#22d3ee",
  cyanBright: "#67e8f9",
  cyanDeep: "#0e7490",
  waterBlue: "#3b82f6",
  waterSky: "#38bdf8",
  waterCyan: "#22d3ee",
  waterMist: "#bae6fd",
  pipeGlass: "rgba(9, 30, 48, 0.78)",
  collisionAmber: "#fbbf24",
  collisionCoral: "#fb7185",
  barrierRed: "#ef4444",
  barrierRedBright: "#fca5a5",
  barrierAmber: "#f59e0b",
  barrierAmberBright: "#fde68a",
  barrierCyan: "#22d3ee",
  barrierCyanBright: "#a5f3fc",
};

const LEVELS = [
  {
    id: 1,
    code: "SECTOR 01",
    name: "Spore Hollow",
    theme: "fungal-grove",
    isTutorial: true,
    difficulty: "Tutorial",
    clepsydraFlow: "Gentle Flow",
    baseDuration: 75,
    ambientTint: "rgba(52, 211, 153, 0.06)",
    siphonSpeed: 0.2,
    dripSpeedFactor: 1.0,
    vesselFillRate: 0.08,
    matchTolerance: 0.08,
    obstacleRadius: 6,
    obstacleBounce: 0.28,
    timedGateChallenges: false,
    timedVesselAlignment: false,
    alignLockDuration: 0,
    barrierCycleScale: 1.0,
    completionBonus: 250,
    timeBonusRate: 10,
  },
  {
    id: 2,
    code: "SECTOR 02",
    name: "Crystal Siphon Raceway",
    theme: "crystal-cavern",
    isTutorial: false,
    difficulty: "Adept",
    clepsydraFlow: "Rapid Crystal Flow",
    baseDuration: 68,
    ambientTint: "rgba(56, 189, 248, 0.09)",
    siphonSpeed: 0.3,
    dripSpeedFactor: 1.35,
    vesselFillRate: 0.13,
    matchTolerance: 0.055,
    obstacleRadius: 7,
    obstacleBounce: 0.48,
    timedGateChallenges: true,
    timedVesselAlignment: true,
    alignLockDuration: 18.0,
    barrierCycleScale: 1.18,
    completionBonus: 350,
    timeBonusRate: 12,
  },
  {
    id: 3,
    code: "SECTOR 03",
    name: "Amber Spore Forest",
    theme: "amber-forest",
    isTutorial: false,
    difficulty: "Master",
    clepsydraFlow: "Turbulent Amber Surge",
    baseDuration: 58,
    ambientTint: "rgba(249, 115, 22, 0.1)",
    siphonSpeed: 0.38,
    dripSpeedFactor: 1.55,
    vesselFillRate: 0.16,
    matchTolerance: 0.04,
    obstacleRadius: 8,
    obstacleBounce: 0.56,
    timedGateChallenges: true,
    timedVesselAlignment: true,
    alignLockDuration: 12.0,
    timedSiphons: true,
    amberBarrierHazard: true,
    sequenceGates: true,
    barrierCycleScale: 1.32,
    sporeCycleScale: 0.65,
    completionBonus: 500,
    timeBonusRate: 15,
  },
  {
    id: 4,
    code: "SECTOR 04",
    name: "Cyan Underground Maze",
    theme: "cyan-maze",
    isTutorial: false,
    difficulty: "Labyrinth",
    clepsydraFlow: "Labyrinthine Tide",
    baseDuration: 52,
    ambientTint: "rgba(6, 182, 212, 0.11)",
    siphonSpeed: 0.42,
    dripSpeedFactor: 1.72,
    vesselFillRate: 0.178,
    matchTolerance: 0.036,
    obstacleRadius: 8,
    obstacleBounce: 0.6,
    timedGateChallenges: true,
    timedVesselAlignment: true,
    alignLockDuration: 10.5,
    timedSiphons: true,
    amberBarrierHazard: true,
    sequenceGates: true,
    barrierCycleScale: 1.4,
    sporeCycleScale: 0.58,
    completionBonus: 650,
    timeBonusRate: 18,
  },
  {
    id: 5,
    code: "SECTOR 05",
    name: "Dual Vessel Circuit",
    theme: "dual-circuit",
    isTutorial: false,
    difficulty: "Apex",
    clepsydraFlow: "Twin-Siphon Surge",
    baseDuration: 54,
    ambientTint: "rgba(16, 185, 129, 0.1)",
    siphonSpeed: 0.44,
    dripSpeedFactor: 1.78,
    vesselFillRate: 0.185,
    matchTolerance: 0.042,
    obstacleRadius: 8,
    obstacleBounce: 0.62,
    timedGateChallenges: true,
    timedVesselAlignment: true,
    alignLockDuration: 11.5,
    timedSiphons: true,
    amberBarrierHazard: true,
    sequenceGates: true,
    barrierCycleScale: 1.45,
    sporeCycleScale: 0.6,
    completionBonus: 750,
    timeBonusRate: 20,
  },
  {
    id: 6,
    code: "SECTOR 06",
    name: "Mycelium Grand Finale",
    theme: "grand-finale",
    isTutorial: false,
    difficulty: "Grand Finale",
    clepsydraFlow: "Prism Mycelial Convergence",
    baseDuration: 50,
    ambientTint: "rgba(34, 211, 238, 0.1)",
    siphonSpeed: 0.46,
    dripSpeedFactor: 1.85,
    vesselFillRate: 0.195,
    matchTolerance: 0.034,
    obstacleRadius: 8,
    obstacleBounce: 0.65,
    timedGateChallenges: true,
    timedVesselAlignment: true,
    alignLockDuration: 10.0,
    timedSiphons: true,
    amberBarrierHazard: true,
    sequenceGates: true,
    barrierCycleScale: 1.5,
    sporeCycleScale: 0.54,
    completionBonus: 1000,
    timeBonusRate: 25,
  },
];

/**
 * Interconnected mycelial junction nodes (A-D outer circuit, E central nexus, DA-DC dead-end caps).
 */
const DEAD_END_NODES = [
  { id: "DA", x: 266, y: 88, radius: 15, color: PALETTE.collisionAmber, phase: 0.5, isDeadEnd: true },
  { id: "DB", x: 724, y: 88, radius: 15, color: PALETTE.collisionAmber, phase: 1.7, isDeadEnd: true },
  { id: "DC", x: 734, y: 444, radius: 15, color: PALETTE.collisionAmber, phase: 2.6, isDeadEnd: true },
];

const NETWORK_NODES = [
  { id: "A", x: 185, y: 162, radius: 19, color: PALETTE.glowCyan, phase: 0.2 },
  { id: "B", x: 805, y: 158, radius: 19, color: PALETTE.glowGreen, phase: 1.1 },
  { id: "C", x: 825, y: 374, radius: 19, color: PALETTE.glowCyan, phase: 2.0 },
  { id: "D", x: 165, y: 372, radius: 19, color: PALETTE.glowGreen, phase: 2.9 },
  { id: "E", x: 495, y: 266, radius: 22, color: PALETTE.cyanBright, phase: 0.7 },
  { id: "G", x: 498, y: 410, radius: 0, color: PALETTE.cyanBright, phase: 0 },
  ...DEAD_END_NODES,
];

/**
 * Primary outer racing circuit segments.
 */
const MAIN_CIRCUIT_SEGMENTS = [
  { id: "M1", from: "A", to: "B", startX: 185, startY: 162, cp1X: 365, cp1Y: 102, cp2X: 620, cp2Y: 102, endX: 805, endY: 158, tone: "cyan", width: 34 },
  { id: "M2", from: "B", to: "C", startX: 805, startY: 158, cp1X: 905, cp1Y: 192, cp2X: 912, cp2Y: 314, endX: 825, endY: 374, tone: "green", width: 34 },
  { id: "M3", from: "C", to: "G", startX: 825, startY: 374, cp1X: 738, cp1Y: 434, cp2X: 608, cp2Y: 422, endX: 498, endY: 410, tone: "cyan", width: 34 },
  { id: "M4", from: "G", to: "D", startX: 498, startY: 410, cp1X: 390, cp1Y: 398, cp2X: 262, cp2Y: 434, endX: 165, endY: 372, tone: "green", width: 34 },
  { id: "M5", from: "D", to: "A", startX: 165, startY: 372, cp1X: 84, cp1Y: 320, cp2X: 92, cp2Y: 198, endX: 185, endY: 162, tone: "cyan", width: 34 },
];

/**
 * Interconnected branching fungal routes linking junctions through the central nexus.
 */
const BRANCH_ROUTE_SEGMENTS = [
  { id: "B1", from: "A", to: "E", startX: 185, startY: 162, cp1X: 288, cp1Y: 224, cp2X: 390, cp2Y: 256, endX: 495, endY: 266, tone: "green", width: 24 },
  { id: "B2", from: "E", to: "B", startX: 495, startY: 266, cp1X: 605, cp1Y: 258, cp2X: 706, cp2Y: 222, endX: 805, endY: 158, tone: "cyan", width: 24 },
  { id: "B3", from: "D", to: "E", startX: 165, startY: 372, cp1X: 282, cp1Y: 334, cp2X: 392, cp2Y: 296, endX: 495, endY: 266, tone: "cyan", width: 24 },
  { id: "B4", from: "E", to: "C", startX: 495, startY: 266, cp1X: 610, cp1Y: 296, cp2X: 722, cp2Y: 336, endX: 825, endY: 374, tone: "green", width: 24 },
];

/**
 * Dead-end hyphae spur pathways sealed by dormant & cycling spore obstacles.
 */
const DEAD_END_SEGMENTS = [
  { id: "DE1", from: "A", to: "DA", startX: 185, startY: 162, cp1X: 205, cp1Y: 118, cp2X: 235, cp2Y: 96, endX: 266, endY: 88, tone: "amber", width: 28, isDeadEnd: true },
  { id: "DE2", from: "B", to: "DB", startX: 805, startY: 158, cp1X: 785, cp1Y: 116, cp2X: 755, cp2Y: 96, endX: 724, endY: 88, tone: "amber", width: 28, isDeadEnd: true },
  { id: "DE3", from: "C", to: "DC", startX: 825, startY: 374, cp1X: 808, cp1Y: 414, cp2X: 774, cp2Y: 436, endX: 734, endY: 444, tone: "amber", width: 28, isDeadEnd: true },
];

const ALL_PATHWAY_SEGMENTS = [...MAIN_CIRCUIT_SEGMENTS, ...BRANCH_ROUTE_SEGMENTS, ...DEAD_END_SEGMENTS];

const CEILING_VEINS = [
  { startX: 0, startY: 148, cp1X: 96, cp1Y: 118, cp2X: 145, cp2Y: 156, endX: 185, endY: 162, tone: "green" },
  { startX: 1000, startY: 144, cp1X: 912, cp1Y: 116, cp2X: 854, cp2Y: 152, endX: 805, endY: 158, tone: "cyan" },
];

/**
 * Twin curved clepsydra water-drip siphon systems flanking the underground grove.
 */
const SIPHON_SYSTEMS = [
  {
    id: "left-siphon",
    label: "WEST SIPHON",
    linkedVessels: ["west-vessel", "north-vessel"],
    funnel: { x: 132, y: 92, width: 34, height: 22 },
    nozzle: { x: 64, y: 392 },
    basin: { x: 64, y: 428, width: 46, height: 34 },
    ceilingDropX: 132,
    ceilingStartY: 56,
    segments: [
      { startX: 132, startY: 112, cp1X: 112, cp1Y: 140, cp2X: 42, cp2Y: 148, endX: 46, endY: 254 },
      { startX: 46, startY: 254, cp1X: 50, cp1Y: 334, cp2X: 64, cp2Y: 356, endX: 64, endY: 392 },
    ],
    joint: { x: 46, y: 254 },
  },
  {
    id: "right-siphon",
    label: "EAST SIPHON",
    linkedVessels: ["east-vessel", "gate-vessel"],
    funnel: { x: 868, y: 92, width: 34, height: 22 },
    nozzle: { x: 936, y: 392 },
    basin: { x: 936, y: 428, width: 46, height: 34 },
    ceilingDropX: 868,
    ceilingStartY: 56,
    segments: [
      { startX: 868, startY: 112, cp1X: 888, cp1Y: 140, cp2X: 958, cp2Y: 148, endX: 954, endY: 254 },
      { startX: 954, startY: 254, cp1X: 950, cp1Y: 334, cp2X: 936, cp2Y: 356, endX: 936, endY: 392 },
    ],
    joint: { x: 954, y: 254 },
  },
];

/**
 * Clepsydra Vessel Object descriptors with calibrated target levels.
 */
const VESSEL_LAYOUTS = [
  {
    id: "west-vessel",
    label: "WEST",
    x: 226,
    y: 268,
    width: 38,
    height: 68,
    initialFill: 0.28,
    targetLevel: 0.65,
    rateFactor: 1.0,
    phase: 0.3,
  },
  {
    id: "north-vessel",
    label: "NORTH",
    x: 496,
    y: 184,
    width: 38,
    height: 68,
    initialFill: 0.54,
    targetLevel: 0.72,
    rateFactor: 0.92,
    phase: 1.4,
  },
  {
    id: "east-vessel",
    label: "EAST",
    x: 774,
    y: 268,
    width: 38,
    height: 68,
    initialFill: 0.76,
    targetLevel: 0.58,
    rateFactor: 1.08,
    phase: 2.2,
  },
  {
    id: "gate-vessel",
    label: "GATE",
    x: 498,
    y: 344,
    width: 38,
    height: 68,
    initialFill: 0.4,
    targetLevel: 0.8,
    rateFactor: 0.96,
    phase: 0.9,
  },
];

/**
 * Animated mycelial pathway sluice gates linked 1-to-1 with each Clepsydra Vessel.
 */
const GATE_LAYOUTS = [
  {
    id: "west-gate",
    label: "WEST GATE",
    linkedVesselId: "west-vessel",
    segmentId: "M5",
    t: 0.72,
    alignOpenDuration: 10.0,
    matchOpenDuration: 5.5,
  },
  {
    id: "north-gate",
    label: "NORTH GATE",
    linkedVesselId: "north-vessel",
    segmentId: "M1",
    t: 0.5,
    alignOpenDuration: 10.0,
    matchOpenDuration: 5.5,
  },
  {
    id: "east-gate",
    label: "EAST GATE",
    linkedVesselId: "east-vessel",
    segmentId: "M2",
    t: 0.3,
    alignOpenDuration: 10.0,
    matchOpenDuration: 5.5,
  },
  {
    id: "south-gate",
    label: "CIRCUIT GATE",
    linkedVesselId: "gate-vessel",
    segmentId: "M3",
    t: 0.5,
    alignOpenDuration: 10.0,
    matchOpenDuration: 5.5,
  },
];

/**
 * Phase 20: Color-coded barrier specifications (Red -> Amber -> Cyan cycling).
 */
const BARRIER_CYCLE_ORDER = Object.freeze(["red", "amber", "cyan"]);

const BARRIER_COLOR_CONFIG = Object.freeze({
  red: {
    mode: "red",
    label: "RED",
    stroke: "#ef4444",
    core: "#fecaca",
    glowRgba: "rgba(239, 68, 68, 0.48)",
    tintRgba: "rgba(127, 29, 29, 0.58)",
    badgeBg: "rgba(69, 10, 10, 0.92)",
    badgeText: "#fecaca",
    duration: 3.2,
    isBlocking: true,
    restitution: 0.62,
    scoreDelta: -15,
  },
  amber: {
    mode: "amber",
    label: "AMBER",
    stroke: "#f59e0b",
    core: "#fef3c7",
    glowRgba: "rgba(245, 158, 11, 0.46)",
    tintRgba: "rgba(120, 53, 15, 0.55)",
    badgeBg: "rgba(69, 34, 6, 0.92)",
    badgeText: "#fde68a",
    duration: 2.2,
    isBlocking: true,
    restitution: 0.36,
    scoreDelta: 0,
  },
  cyan: {
    mode: "cyan",
    label: "CYAN",
    stroke: "#22d3ee",
    core: "#e0f2fe",
    glowRgba: "rgba(34, 211, 238, 0.46)",
    tintRgba: "rgba(8, 51, 68, 0.4)",
    badgeBg: "rgba(8, 47, 73, 0.92)",
    badgeText: "#bae6fd",
    duration: 3.4,
    isBlocking: false,
    restitution: 0,
    scoreDelta: 50,
  },
});

const BARRIER_LAYOUTS = [
  {
    id: "barrier-nw",
    label: "NW BARRIER",
    linkedVesselId: "west-vessel",
    segmentId: "B1",
    t: 0.5,
    initialColorIndex: 0, // red
    activationDelay: 0.6,
  },
  {
    id: "barrier-ne",
    label: "NE BARRIER",
    linkedVesselId: "north-vessel",
    segmentId: "B2",
    t: 0.5,
    initialColorIndex: 1, // amber
    activationDelay: 1.0,
  },
  {
    id: "barrier-sw",
    label: "SW BARRIER",
    linkedVesselId: "gate-vessel",
    segmentId: "B3",
    t: 0.5,
    initialColorIndex: 2, // cyan
    activationDelay: 1.4,
  },
  {
    id: "barrier-se",
    label: "SE BARRIER",
    linkedVesselId: "east-vessel",
    segmentId: "B4",
    t: 0.5,
    initialColorIndex: 0, // red
    activationDelay: 1.8,
  },
];

const FUNGAL_TREES = [
  {
    x: 68,
    baseY: 516,
    height: 220,
    trunkWidth: 24,
    lean: 12,
    capW: 140,
    capH: 52,
    accent: PALETTE.glowCyan,
    secondary: PALETTE.glowGreen,
  },
  {
    x: 932,
    baseY: 518,
    height: 224,
    trunkWidth: 24,
    lean: -12,
    capW: 144,
    capH: 54,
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

const MUSHROOM_CLUSTERS = [
  {
    x: 118,
    y: 472,
    items: [
      { dx: 0, dy: 0, h: 34, w: 26, bend: 4, color: PALETTE.glowCyan },
      { dx: -18, dy: 5, h: 24, w: 20, bend: -4, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 418,
    y: 194,
    items: [
      { dx: 0, dy: 0, h: 24, w: 20, bend: -3, color: PALETTE.glowCyan },
      { dx: 16, dy: 4, h: 18, w: 15, bend: 4, color: PALETTE.glowGreen },
    ],
  },
  {
    x: 582,
    y: 356,
    items: [
      { dx: 0, dy: 0, h: 24, w: 20, bend: 3, color: PALETTE.glowGreen },
      { dx: -16, dy: 4, h: 18, w: 15, bend: -4, color: PALETTE.glowCyan },
    ],
  },
  {
    x: 882,
    y: 472,
    items: [
      { dx: 0, dy: 0, h: 34, w: 26, bend: -4, color: PALETTE.glowGreen },
      { dx: 18, dy: 5, h: 24, w: 20, bend: 4, color: PALETTE.glowCyan },
    ],
  },
];

const GLOW_ANCHORS = [
  { x: 64, y: 422, radius: 74, color: "rgba(56, 189, 248, 0.16)", phase: 0.4 },
  { x: 936, y: 422, radius: 74, color: "rgba(34, 211, 238, 0.16)", phase: 1.7 },
  { x: 132, y: 96, radius: 56, color: "rgba(56, 189, 248, 0.13)", phase: 2.3 },
  { x: 868, y: 96, radius: 56, color: "rgba(34, 211, 238, 0.13)", phase: 1.1 },
  { x: 495, y: 266, radius: 96, color: "rgba(34, 211, 238, 0.11)", phase: 0.9 },
];

/**
 * Sector 02 (Crystal Siphon Raceway): new twin-crest crystal circuit, 3 interactive
 * crystal siphons, timed gate challenges, moving crystal sentinels, and prism cavern props.
 */
const LEVEL2_DEAD_END_NODES = [
  { id: "DA", x: 248, y: 86, radius: 15, color: PALETTE.collisionAmber, phase: 0.8, isDeadEnd: true },
  { id: "DB", x: 748, y: 86, radius: 15, color: PALETTE.collisionAmber, phase: 2.1, isDeadEnd: true },
];

const LEVEL2_NODES = [
  { id: "D", x: 138, y: 346, radius: 19, color: PALETTE.glowCyan, phase: 0.3 },
  { id: "A", x: 176, y: 152, radius: 19, color: PALETTE.waterSky, phase: 1.0 },
  { id: "M", x: 498, y: 112, radius: 20, color: PALETTE.cyanBright, phase: 1.6 },
  { id: "B", x: 820, y: 152, radius: 19, color: PALETTE.waterSky, phase: 2.2 },
  { id: "C", x: 858, y: 346, radius: 19, color: PALETTE.glowCyan, phase: 2.9 },
  { id: "G", x: 498, y: 410, radius: 0, color: PALETTE.cyanBright, phase: 0 },
  { id: "E", x: 498, y: 256, radius: 22, color: PALETTE.cyanBright, phase: 0.6 },
  ...LEVEL2_DEAD_END_NODES,
];

const LEVEL2_MAIN_SEGMENTS = [
  { id: "R1", from: "D", to: "A", startX: 138, startY: 346, cp1X: 84, cp1Y: 274, cp2X: 102, cp2Y: 196, endX: 176, endY: 152, tone: "cyan", width: 32 },
  { id: "R2", from: "A", to: "M", startX: 176, startY: 152, cp1X: 276, cp1Y: 94, cp2X: 388, cp2Y: 88, endX: 498, endY: 112, tone: "crystal", width: 32 },
  { id: "R3", from: "M", to: "B", startX: 498, startY: 112, cp1X: 608, cp1Y: 88, cp2X: 720, cp2Y: 94, endX: 820, endY: 152, tone: "cyan", width: 32 },
  { id: "R4", from: "B", to: "C", startX: 820, startY: 152, cp1X: 894, cp1Y: 196, cp2X: 912, cp2Y: 274, endX: 858, endY: 346, tone: "crystal", width: 32 },
  { id: "R5", from: "C", to: "G", startX: 858, startY: 346, cp1X: 776, cp1Y: 418, cp2X: 632, cp2Y: 424, endX: 498, endY: 410, tone: "cyan", width: 32 },
  { id: "R6", from: "G", to: "D", startX: 498, startY: 410, cp1X: 364, cp1Y: 424, cp2X: 220, cp2Y: 418, endX: 138, endY: 346, tone: "crystal", width: 32 },
];

const LEVEL2_BRANCH_SEGMENTS = [
  { id: "X1", from: "A", to: "E", startX: 176, startY: 152, cp1X: 294, cp1Y: 222, cp2X: 396, cp2Y: 248, endX: 498, endY: 256, tone: "crystal", width: 24 },
  { id: "X2", from: "E", to: "B", startX: 498, startY: 256, cp1X: 600, cp1Y: 248, cp2X: 702, cp2Y: 222, endX: 820, endY: 152, tone: "cyan", width: 24 },
  { id: "X3", from: "D", to: "E", startX: 138, startY: 346, cp1X: 264, cp1Y: 320, cp2X: 380, cp2Y: 286, endX: 498, endY: 256, tone: "cyan", width: 24 },
  { id: "X4", from: "E", to: "C", startX: 498, startY: 256, cp1X: 616, cp1Y: 286, cp2X: 732, cp2Y: 320, endX: 858, endY: 346, tone: "crystal", width: 24 },
  { id: "X5", from: "M", to: "E", startX: 498, startY: 112, cp1X: 484, cp1Y: 162, cp2X: 512, cp2Y: 208, endX: 498, endY: 256, tone: "cyan", width: 22 },
];

const LEVEL2_DEAD_END_SEGMENTS = [
  { id: "CDE1", from: "A", to: "DA", startX: 176, startY: 152, cp1X: 194, cp1Y: 112, cp2X: 218, cp2Y: 92, endX: 248, endY: 86, tone: "amber", width: 26, isDeadEnd: true },
  { id: "CDE2", from: "B", to: "DB", startX: 820, startY: 152, cp1X: 802, cp1Y: 112, cp2X: 778, cp2Y: 92, endX: 748, endY: 86, tone: "amber", width: 26, isDeadEnd: true },
];

const LEVEL2_SIPHON_SYSTEMS = [
  {
    id: "west-crystal-siphon",
    label: "WEST CRYSTAL SIPHON",
    linkedVessels: ["west-vessel", "north-vessel"],
    funnel: { x: 102, y: 82, width: 34, height: 22 },
    nozzle: { x: 54, y: 392 },
    basin: { x: 54, y: 426, width: 46, height: 32 },
    ceilingDropX: 102,
    ceilingStartY: 50,
    segments: [
      { startX: 102, startY: 104, cp1X: 88, cp1Y: 136, cp2X: 38, cp2Y: 148, endX: 42, endY: 252 },
      { startX: 42, startY: 252, cp1X: 46, cp1Y: 332, cp2X: 54, cp2Y: 356, endX: 54, endY: 392 },
    ],
    joint: { x: 42, y: 252 },
  },
  {
    id: "apex-crystal-siphon",
    label: "APEX CRYSTAL SIPHON",
    linkedVessels: ["north-vessel", "east-vessel"],
    funnel: { x: 640, y: 122, width: 28, height: 16 },
    nozzle: { x: 642, y: 162 },
    basin: { x: 642, y: 176, width: 38, height: 24 },
    ceilingDropX: 640,
    ceilingStartY: 54,
    segments: [
      { startX: 640, startY: 138, cp1X: 660, cp1Y: 140, cp2X: 676, cp2Y: 144, endX: 674, endY: 150 },
      { startX: 674, startY: 150, cp1X: 672, cp1Y: 156, cp2X: 652, cp2Y: 158, endX: 642, endY: 162 },
    ],
    joint: { x: 674, y: 150 },
  },
  {
    id: "east-crystal-siphon",
    label: "EAST CRYSTAL SIPHON",
    linkedVessels: ["east-vessel", "gate-vessel"],
    funnel: { x: 898, y: 82, width: 34, height: 22 },
    nozzle: { x: 946, y: 392 },
    basin: { x: 946, y: 426, width: 46, height: 32 },
    ceilingDropX: 898,
    ceilingStartY: 50,
    segments: [
      { startX: 898, startY: 104, cp1X: 912, cp1Y: 136, cp2X: 962, cp2Y: 148, endX: 958, endY: 252 },
      { startX: 958, startY: 252, cp1X: 954, cp1Y: 332, cp2X: 946, cp2Y: 356, endX: 946, endY: 392 },
    ],
    joint: { x: 958, y: 252 },
  },
];

const LEVEL2_VESSEL_LAYOUTS = [
  {
    id: "west-vessel",
    label: "WEST",
    x: 222,
    y: 250,
    width: 36,
    height: 64,
    initialFill: 0.24,
    targetLevel: 0.68,
    rateFactor: 1.04,
    phase: 0.4,
  },
  {
    id: "north-vessel",
    label: "APEX",
    x: 358,
    y: 164,
    width: 36,
    height: 62,
    initialFill: 0.48,
    targetLevel: 0.74,
    rateFactor: 1.1,
    phase: 1.5,
  },
  {
    id: "east-vessel",
    label: "EAST",
    x: 774,
    y: 250,
    width: 36,
    height: 64,
    initialFill: 0.78,
    targetLevel: 0.54,
    rateFactor: 1.14,
    phase: 2.3,
  },
  {
    id: "gate-vessel",
    label: "GATE",
    x: 498,
    y: 344,
    width: 36,
    height: 64,
    initialFill: 0.34,
    targetLevel: 0.82,
    rateFactor: 1.0,
    phase: 0.9,
  },
];

const LEVEL2_GATE_LAYOUTS = [
  {
    id: "west-gate",
    label: "WEST CRYSTAL GATE",
    linkedVesselId: "west-vessel",
    segmentId: "R1",
    t: 0.56,
    alignOpenDuration: 7.0,
    matchOpenDuration: 4.0,
    timedBonusWindow: 4.4,
    timedBonusPoints: 175,
  },
  {
    id: "north-gate",
    label: "APEX ARCH GATE",
    linkedVesselId: "north-vessel",
    segmentId: "R2",
    t: 0.64,
    alignOpenDuration: 6.4,
    matchOpenDuration: 3.8,
    timedBonusWindow: 3.8,
    timedBonusPoints: 200,
  },
  {
    id: "sapphire-gate",
    label: "SAPPHIRE SPRINT GATE",
    linkedVesselId: "east-vessel",
    segmentId: "R3",
    t: 0.62,
    alignOpenDuration: 5.8,
    matchOpenDuration: 3.6,
    timedBonusWindow: 3.6,
    timedBonusPoints: 225,
  },
  {
    id: "east-gate",
    label: "PRISM EAST GATE",
    linkedVesselId: "east-vessel",
    segmentId: "R4",
    t: 0.44,
    alignOpenDuration: 6.8,
    matchOpenDuration: 4.0,
    timedBonusWindow: 4.0,
    timedBonusPoints: 175,
  },
  {
    id: "south-gate",
    label: "RACEWAY FINISH GATE",
    linkedVesselId: "gate-vessel",
    segmentId: "R5",
    t: 0.48,
    alignOpenDuration: 6.5,
    matchOpenDuration: 3.8,
    timedBonusWindow: 3.8,
    timedBonusPoints: 200,
  },
];

const LEVEL2_BARRIER_LAYOUTS = [
  {
    id: "barrier-nw",
    label: "PRISM NW",
    linkedVesselId: "north-vessel",
    segmentId: "X1",
    t: 0.52,
    initialColorIndex: 0,
    activationDelay: 0.5,
  },
  {
    id: "barrier-ne",
    label: "PRISM NE",
    linkedVesselId: "east-vessel",
    segmentId: "X2",
    t: 0.48,
    initialColorIndex: 1,
    activationDelay: 0.8,
  },
  {
    id: "barrier-sw",
    label: "PRISM SW",
    linkedVesselId: "west-vessel",
    segmentId: "X3",
    t: 0.52,
    initialColorIndex: 2,
    activationDelay: 1.1,
  },
  {
    id: "barrier-se",
    label: "PRISM SE",
    linkedVesselId: "gate-vessel",
    segmentId: "X4",
    t: 0.48,
    initialColorIndex: 0,
    activationDelay: 1.4,
  },
];

const LEVEL2_OBSTACLE_SPECS = [
  { id: "l2-obs-r1", segmentId: "R1", t: 0.28, lateralOffset: 12.5, radius: 7, kind: "crystal", isMoving: false },
  { id: "l2-obs-r3", segmentId: "R3", t: 0.8, lateralOffset: -12.5, radius: 7.5, kind: "crystal", isMoving: false },
  { id: "l2-obs-r6", segmentId: "R6", t: 0.32, lateralOffset: 12.5, radius: 7.5, kind: "crystal", isMoving: false },
  { id: "l2-obs-r5", segmentId: "R5", t: 0.72, lateralOffset: -12.5, radius: 7.5, kind: "crystal", isMoving: false },
  { id: "l2-obs-x1", segmentId: "X1", t: 0.28, lateralOffset: 10.5, radius: 7, kind: "crystal", isMoving: false },
  { id: "l2-move-r2", segmentId: "R2", t: 0.34, tMin: 0.18, tMax: 0.48, speedT: 0.25, lateralAmp: 8, lateralFreq: 2.2, radius: 8.5, kind: "crystal-drone", isMoving: true },
  { id: "l2-move-r3", segmentId: "R3", t: 0.3, tMin: 0.16, tMax: 0.44, speedT: 0.27, lateralAmp: 8, lateralFreq: 2.4, radius: 8.5, kind: "crystal-drone", isMoving: true },
  { id: "l2-move-r4", segmentId: "R4", t: 0.72, tMin: 0.58, tMax: 0.86, speedT: 0.23, lateralAmp: 7, lateralFreq: 1.9, radius: 8.5, kind: "crystal-drone", isMoving: true },
  { id: "l2-move-x5", segmentId: "X5", t: 0.5, tMin: 0.22, tMax: 0.78, speedT: 0.3, lateralAmp: 5, lateralFreq: 2.6, radius: 8, kind: "crystal-drone", isMoving: true },
];

const LEVEL2_DORMANT_SPORE_SPECS = [
  { id: "l2-spore-de1-mid", segmentId: "CDE1", t: 0.54, kind: "cycling", initialPhase: "warning", baseRadius: 6.5, bloomRadius: 11.2 },
  { id: "l2-spore-de1-cap", segmentId: "CDE1", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 8.5, bloomRadius: 11.2 },
  { id: "l2-spore-de2-mid", segmentId: "CDE2", t: 0.54, kind: "cycling", initialPhase: "dormant", baseRadius: 6.5, bloomRadius: 11.2 },
  { id: "l2-spore-de2-cap", segmentId: "CDE2", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 8.5, bloomRadius: 11.2 },
];

const LEVEL2_CRYSTAL_CLUSTERS = [
  { x: 96, y: 472, scale: 1.15, primary: "#22d3ee", secondary: "#818cf8", count: 5 },
  { x: 904, y: 472, scale: 1.15, primary: "#38bdf8", secondary: "#a78bfa", count: 5 },
  { x: 286, y: 292, scale: 0.75, primary: "#67e8f9", secondary: "#818cf8", count: 4 },
  { x: 712, y: 292, scale: 0.75, primary: "#22d3ee", secondary: "#a78bfa", count: 4 },
  { x: 432, y: 194, scale: 0.65, primary: "#a5f3fc", secondary: "#38bdf8", count: 3 },
  { x: 564, y: 356, scale: 0.68, primary: "#38bdf8", secondary: "#818cf8", count: 3 },
];

const LEVEL2_GLOW_ANCHORS = [
  { x: 54, y: 422, radius: 78, color: "rgba(34, 211, 238, 0.2)", phase: 0.3 },
  { x: 946, y: 422, radius: 78, color: "rgba(56, 189, 248, 0.2)", phase: 1.4 },
  { x: 642, y: 168, radius: 64, color: "rgba(129, 140, 248, 0.16)", phase: 2.1 },
  { x: 498, y: 112, radius: 72, color: "rgba(103, 232, 249, 0.14)", phase: 0.8 },
  { x: 498, y: 256, radius: 102, color: "rgba(34, 211, 238, 0.14)", phase: 1.9 },
];

const LEVEL2_EXPLORER_TOUR = [
  { segmentId: "R6", dir: 1, pauseAtEnd: 0.7 },
  { segmentId: "R1", dir: 1, pauseAtEnd: 0.5 },
  { segmentId: "R2", dir: 1, pauseAtEnd: 0.6 },
  { segmentId: "X5", dir: 1, pauseAtEnd: 1.0 },
  { segmentId: "X2", dir: 1, pauseAtEnd: 0.6 },
  { segmentId: "R4", dir: 1, pauseAtEnd: 0.6 },
  { segmentId: "R5", dir: 1, pauseAtEnd: 1.1 },
];

/**
 * Sector 03 (Amber Spore Forest): dark amber fungal forest, glowing orange mushrooms,
 * extensive branching racing pathways, dormant spore obstacles, and moving spore hazards.
 */
const LEVEL3_DEAD_END_NODES = [
  { id: "DA", x: 240, y: 86, radius: 15, color: PALETTE.collisionAmber, phase: 0.6, isDeadEnd: true },
  { id: "DB", x: 756, y: 86, radius: 15, color: PALETTE.collisionAmber, phase: 1.8, isDeadEnd: true },
  { id: "DC", x: 894, y: 434, radius: 15, color: PALETTE.collisionAmber, phase: 2.7, isDeadEnd: true },
];

const LEVEL3_NODES = [
  { id: "D", x: 146, y: 344, radius: 19, color: "#fb923c", phase: 0.3 },
  { id: "A", x: 176, y: 154, radius: 19, color: "#fbbf24", phase: 1.0 },
  { id: "M", x: 498, y: 108, radius: 20, color: "#fdba74", phase: 1.6 },
  { id: "B", x: 820, y: 154, radius: 19, color: "#fbbf24", phase: 2.2 },
  { id: "C", x: 850, y: 344, radius: 19, color: "#fb923c", phase: 2.9 },
  { id: "FL", x: 324, y: 244, radius: 16, color: "#f97316", phase: 0.9 },
  { id: "FR", x: 672, y: 244, radius: 16, color: "#f97316", phase: 2.1 },
  { id: "E", x: 498, y: 256, radius: 22, color: "#fbbf24", phase: 0.5 },
  { id: "G", x: 498, y: 410, radius: 0, color: PALETTE.cyanBright, phase: 0 },
  ...LEVEL3_DEAD_END_NODES,
];

const LEVEL3_MAIN_SEGMENTS = [
  { id: "F1", from: "D", to: "A", startX: 146, startY: 344, cp1X: 86, cp1Y: 274, cp2X: 102, cp2Y: 196, endX: 176, endY: 154, tone: "orange", width: 30 },
  { id: "F2", from: "A", to: "M", startX: 176, startY: 154, cp1X: 276, cp1Y: 94, cp2X: 388, cp2Y: 86, endX: 498, endY: 108, tone: "amber-trail", width: 30 },
  { id: "F3", from: "M", to: "B", startX: 498, startY: 108, cp1X: 608, cp1Y: 86, cp2X: 720, cp2Y: 94, endX: 820, endY: 154, tone: "orange", width: 30 },
  { id: "F4", from: "B", to: "C", startX: 820, startY: 154, cp1X: 894, cp1Y: 196, cp2X: 908, cp2Y: 274, endX: 850, endY: 344, tone: "amber-trail", width: 30 },
  { id: "F5", from: "C", to: "G", startX: 850, startY: 344, cp1X: 772, cp1Y: 418, cp2X: 632, cp2Y: 424, endX: 498, endY: 410, tone: "orange", width: 30 },
  { id: "F6", from: "G", to: "D", startX: 498, startY: 410, cp1X: 364, cp1Y: 424, cp2X: 224, cp2Y: 418, endX: 146, endY: 344, tone: "amber-trail", width: 30 },
];

const LEVEL3_BRANCH_SEGMENTS = [
  { id: "FB1", from: "A", to: "FL", startX: 176, startY: 154, cp1X: 224, cp1Y: 192, cp2X: 276, cp2Y: 222, endX: 324, endY: 244, tone: "amber-trail", width: 24 },
  { id: "FB2", from: "FL", to: "E", startX: 324, startY: 244, cp1X: 382, cp1Y: 256, cp2X: 440, cp2Y: 262, endX: 498, endY: 256, tone: "orange", width: 24 },
  { id: "FB3", from: "FL", to: "D", startX: 324, startY: 244, cp1X: 272, cp1Y: 288, cp2X: 208, cp2Y: 322, endX: 146, endY: 344, tone: "orange", width: 23 },
  { id: "FB4", from: "B", to: "FR", startX: 820, startY: 154, cp1X: 772, cp1Y: 192, cp2X: 720, cp2Y: 222, endX: 672, endY: 244, tone: "amber-trail", width: 24 },
  { id: "FB5", from: "FR", to: "E", startX: 672, startY: 244, cp1X: 614, cp1Y: 256, cp2X: 556, cp2Y: 262, endX: 498, endY: 256, tone: "orange", width: 24 },
  { id: "FB6", from: "FR", to: "C", startX: 672, startY: 244, cp1X: 724, cp1Y: 288, cp2X: 788, cp2Y: 322, endX: 850, endY: 344, tone: "amber-trail", width: 23 },
  { id: "FB7", from: "M", to: "E", startX: 498, startY: 108, cp1X: 482, cp1Y: 158, cp2X: 514, cp2Y: 208, endX: 498, endY: 256, tone: "orange", width: 22 },
];

const LEVEL3_DEAD_END_SEGMENTS = [
  { id: "ADE1", from: "A", to: "DA", startX: 176, startY: 154, cp1X: 192, cp1Y: 112, cp2X: 214, cp2Y: 92, endX: 240, endY: 86, tone: "amber", width: 25, isDeadEnd: true },
  { id: "ADE2", from: "B", to: "DB", startX: 820, startY: 154, cp1X: 804, cp1Y: 112, cp2X: 782, cp2Y: 92, endX: 756, endY: 86, tone: "amber", width: 25, isDeadEnd: true },
  { id: "ADE3", from: "C", to: "DC", startX: 850, startY: 344, cp1X: 874, cp1Y: 374, cp2X: 890, cp2Y: 406, endX: 894, endY: 434, tone: "amber", width: 25, isDeadEnd: true },
];

const LEVEL3_SIPHON_SYSTEMS = [
  {
    id: "west-amber-siphon",
    label: "WEST AMBER SIPHON",
    linkedVessels: ["west-vessel", "north-vessel"],
    funnel: { x: 102, y: 82, width: 34, height: 22 },
    nozzle: { x: 54, y: 392 },
    basin: { x: 54, y: 426, width: 46, height: 32 },
    ceilingDropX: 102,
    ceilingStartY: 50,
    segments: [
      { startX: 102, startY: 104, cp1X: 88, cp1Y: 136, cp2X: 38, cp2Y: 148, endX: 42, endY: 252 },
      { startX: 42, startY: 252, cp1X: 46, cp1Y: 332, cp2X: 54, cp2Y: 356, endX: 54, endY: 392 },
    ],
    joint: { x: 42, y: 252 },
  },
  {
    id: "canopy-amber-siphon",
    label: "CANOPY AMBER SIPHON",
    linkedVessels: ["north-vessel", "east-vessel"],
    funnel: { x: 640, y: 122, width: 28, height: 16 },
    nozzle: { x: 642, y: 162 },
    basin: { x: 642, y: 176, width: 38, height: 24 },
    ceilingDropX: 640,
    ceilingStartY: 54,
    segments: [
      { startX: 640, startY: 138, cp1X: 660, cp1Y: 140, cp2X: 676, cp2Y: 144, endX: 674, endY: 150 },
      { startX: 674, startY: 150, cp1X: 672, cp1Y: 156, cp2X: 652, cp2Y: 158, endX: 642, endY: 162 },
    ],
    joint: { x: 674, y: 150 },
  },
  {
    id: "east-amber-siphon",
    label: "EAST AMBER SIPHON",
    linkedVessels: ["east-vessel", "gate-vessel"],
    funnel: { x: 898, y: 82, width: 34, height: 22 },
    nozzle: { x: 946, y: 392 },
    basin: { x: 946, y: 426, width: 46, height: 32 },
    ceilingDropX: 898,
    ceilingStartY: 50,
    segments: [
      { startX: 898, startY: 104, cp1X: 912, cp1Y: 136, cp2X: 962, cp2Y: 148, endX: 958, endY: 252 },
      { startX: 958, startY: 252, cp1X: 954, cp1Y: 332, cp2X: 946, cp2Y: 356, endX: 946, endY: 392 },
    ],
    joint: { x: 958, y: 252 },
  },
];

const LEVEL3_VESSEL_LAYOUTS = [
  {
    id: "west-vessel",
    label: "WEST",
    x: 216,
    y: 250,
    width: 36,
    height: 64,
    initialFill: 0.22,
    targetLevel: 0.68,
    rateFactor: 1.08,
    phase: 0.4,
  },
  {
    id: "north-vessel",
    label: "CANOPY",
    x: 364,
    y: 160,
    width: 36,
    height: 62,
    initialFill: 0.5,
    targetLevel: 0.76,
    rateFactor: 1.14,
    phase: 1.5,
  },
  {
    id: "east-vessel",
    label: "EAST",
    x: 780,
    y: 250,
    width: 36,
    height: 64,
    initialFill: 0.8,
    targetLevel: 0.52,
    rateFactor: 1.2,
    phase: 2.3,
  },
  {
    id: "gate-vessel",
    label: "GATE",
    x: 498,
    y: 344,
    width: 36,
    height: 64,
    initialFill: 0.3,
    targetLevel: 0.84,
    rateFactor: 1.06,
    phase: 0.9,
  },
];

const LEVEL3_GATE_LAYOUTS = [
  {
    id: "west-gate",
    label: "WEST CANOPY GATE",
    linkedVesselId: "west-vessel",
    segmentId: "F1",
    t: 0.56,
    alignOpenDuration: 6.2,
    matchOpenDuration: 3.6,
    timedBonusWindow: 3.8,
    timedBonusPoints: 200,
    sequenceStep: 1,
  },
  {
    id: "north-gate",
    label: "AMBER CROWN GATE",
    linkedVesselId: "north-vessel",
    segmentId: "F2",
    t: 0.64,
    alignOpenDuration: 5.8,
    matchOpenDuration: 3.4,
    timedBonusWindow: 3.4,
    timedBonusPoints: 225,
    sequenceStep: 1,
  },
  {
    id: "amber-arch-gate",
    label: "SUNDRIP ARCH GATE",
    linkedVesselId: "east-vessel",
    segmentId: "F3",
    t: 0.6,
    alignOpenDuration: 5.5,
    matchOpenDuration: 3.2,
    timedBonusWindow: 3.2,
    timedBonusPoints: 250,
    sequenceStep: 1,
  },
  {
    id: "east-gate",
    label: "EAST ROOT GATE",
    linkedVesselId: "east-vessel",
    segmentId: "F4",
    t: 0.44,
    alignOpenDuration: 6.0,
    matchOpenDuration: 3.5,
    timedBonusWindow: 3.5,
    timedBonusPoints: 225,
    sequenceStep: 2,
    requiresGateId: "amber-arch-gate",
  },
  {
    id: "branch-core-gate",
    label: "SPORE HEART GATE",
    linkedVesselId: "west-vessel",
    segmentId: "FB2",
    t: 0.5,
    alignOpenDuration: 5.6,
    matchOpenDuration: 3.3,
    timedBonusWindow: 3.4,
    timedBonusPoints: 225,
    sequenceStep: 2,
    requiresGateId: "west-gate",
  },
  {
    id: "south-gate",
    label: "FOREST FINISH GATE",
    linkedVesselId: "gate-vessel",
    segmentId: "F5",
    t: 0.48,
    alignOpenDuration: 5.8,
    matchOpenDuration: 3.4,
    timedBonusWindow: 3.5,
    timedBonusPoints: 250,
    sequenceStep: 3,
    requiresGateId: "east-gate",
  },
];

const LEVEL3_BARRIER_LAYOUTS = [
  {
    id: "barrier-nw",
    label: "AMBER NW",
    linkedVesselId: "north-vessel",
    segmentId: "FB1",
    t: 0.46,
    initialColorIndex: 1,
    activationDelay: 0.35,
  },
  {
    id: "barrier-sw",
    label: "AMBER SW",
    linkedVesselId: "west-vessel",
    segmentId: "FB3",
    t: 0.5,
    initialColorIndex: 1,
    activationDelay: 0.65,
  },
  {
    id: "barrier-ne",
    label: "AMBER NE",
    linkedVesselId: "east-vessel",
    segmentId: "FB4",
    t: 0.46,
    initialColorIndex: 0,
    activationDelay: 0.9,
  },
  {
    id: "barrier-se",
    label: "AMBER SE",
    linkedVesselId: "gate-vessel",
    segmentId: "FB6",
    t: 0.5,
    initialColorIndex: 1,
    activationDelay: 1.15,
  },
];

const LEVEL3_OBSTACLE_SPECS = [
  { id: "l3-obs-f1", segmentId: "F1", t: 0.28, lateralOffset: 12.5, radius: 7.5, kind: "sporepod", isMoving: false },
  { id: "l3-obs-f3", segmentId: "F3", t: 0.8, lateralOffset: -12.5, radius: 8, kind: "sporepod", isMoving: false },
  { id: "l3-obs-f5", segmentId: "F5", t: 0.72, lateralOffset: -12.5, radius: 8, kind: "sporepod", isMoving: false },
  { id: "l3-obs-f6", segmentId: "F6", t: 0.34, lateralOffset: 12.5, radius: 8, kind: "sporepod", isMoving: false },
  { id: "l3-hazard-f2", segmentId: "F2", t: 0.34, tMin: 0.16, tMax: 0.48, speedT: 0.3, lateralAmp: 8.5, lateralFreq: 2.6, radius: 9, kind: "spore-hazard", isMoving: true },
  { id: "l3-hazard-f3", segmentId: "F3", t: 0.3, tMin: 0.14, tMax: 0.44, speedT: 0.32, lateralAmp: 8.5, lateralFreq: 2.8, radius: 9, kind: "spore-hazard", isMoving: true },
  { id: "l3-hazard-f4", segmentId: "F4", t: 0.72, tMin: 0.56, tMax: 0.86, speedT: 0.28, lateralAmp: 8, lateralFreq: 2.3, radius: 9, kind: "spore-hazard", isMoving: true },
  { id: "l3-hazard-fb5", segmentId: "FB5", t: 0.5, tMin: 0.22, tMax: 0.78, speedT: 0.34, lateralAmp: 6, lateralFreq: 2.9, radius: 8.5, kind: "spore-hazard", isMoving: true },
  { id: "l3-hazard-fb7", segmentId: "FB7", t: 0.5, tMin: 0.2, tMax: 0.8, speedT: 0.36, lateralAmp: 6, lateralFreq: 3.1, radius: 8.5, kind: "spore-hazard", isMoving: true },
];

const LEVEL3_DORMANT_SPORE_SPECS = [
  { id: "l3-spore-de1-mid", segmentId: "ADE1", t: 0.54, kind: "cycling", initialPhase: "warning", baseRadius: 7.0, bloomRadius: 12.0 },
  { id: "l3-spore-de1-cap", segmentId: "ADE1", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 9.0, bloomRadius: 12.0 },
  { id: "l3-spore-de2-mid", segmentId: "ADE2", t: 0.54, kind: "cycling", initialPhase: "dormant", baseRadius: 7.0, bloomRadius: 12.0 },
  { id: "l3-spore-de2-cap", segmentId: "ADE2", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 9.0, bloomRadius: 12.0 },
  { id: "l3-spore-de3-mid", segmentId: "ADE3", t: 0.54, kind: "cycling", initialPhase: "warning", baseRadius: 7.0, bloomRadius: 12.0 },
  { id: "l3-spore-de3-cap", segmentId: "ADE3", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 9.0, bloomRadius: 12.0 },
  { id: "l3-spore-fb1", segmentId: "FB1", t: 0.78, kind: "cycling", initialPhase: "dormant", baseRadius: 6.8, bloomRadius: 11.4 },
  { id: "l3-spore-fb4", segmentId: "FB4", t: 0.78, kind: "cycling", initialPhase: "warning", baseRadius: 6.8, bloomRadius: 11.4 },
];

const LEVEL3_AMBER_TREES = [
  { x: 64, baseY: 518, height: 224, trunkWidth: 25, lean: 14, capW: 146, capH: 52, accent: "#f97316", secondary: "#fbbf24" },
  { x: 936, baseY: 518, height: 226, trunkWidth: 25, lean: -14, capW: 148, capH: 54, accent: "#fb923c", secondary: "#fbbf24" },
  { x: 288, baseY: 312, height: 98, trunkWidth: 15, lean: -8, capW: 90, capH: 34, accent: "#f97316", secondary: "#fdba74" },
  { x: 710, baseY: 312, height: 98, trunkWidth: 15, lean: 8, capW: 90, capH: 34, accent: "#fb923c", secondary: "#fbbf24" },
];

const LEVEL3_ORANGE_MUSHROOMS = [
  {
    x: 116,
    y: 472,
    items: [
      { dx: 0, dy: 0, h: 38, w: 30, bend: 4, color: "#f97316", glow: "rgba(249, 115, 22, 0.34)" },
      { dx: -20, dy: 5, h: 26, w: 22, bend: -5, color: "#fb923c", glow: "rgba(251, 146, 60, 0.28)" },
      { dx: 18, dy: 6, h: 20, w: 17, bend: 6, color: "#fbbf24", glow: "rgba(251, 191, 36, 0.26)" },
    ],
  },
  {
    x: 422,
    y: 194,
    items: [
      { dx: 0, dy: 0, h: 26, w: 22, bend: -4, color: "#fb923c", glow: "rgba(249, 115, 22, 0.3)" },
      { dx: 17, dy: 4, h: 19, w: 16, bend: 4, color: "#fbbf24", glow: "rgba(251, 191, 36, 0.26)" },
    ],
  },
  {
    x: 578,
    y: 356,
    items: [
      { dx: 0, dy: 0, h: 26, w: 22, bend: 4, color: "#f97316", glow: "rgba(249, 115, 22, 0.3)" },
      { dx: -17, dy: 4, h: 19, w: 16, bend: -4, color: "#fb923c", glow: "rgba(251, 146, 60, 0.26)" },
    ],
  },
  {
    x: 882,
    y: 472,
    items: [
      { dx: 0, dy: 0, h: 38, w: 30, bend: -4, color: "#f97316", glow: "rgba(249, 115, 22, 0.34)" },
      { dx: 20, dy: 5, h: 26, w: 22, bend: 5, color: "#fb923c", glow: "rgba(251, 146, 60, 0.28)" },
      { dx: -18, dy: 6, h: 20, w: 17, bend: -6, color: "#fbbf24", glow: "rgba(251, 191, 36, 0.26)" },
    ],
  },
  {
    x: 244,
    y: 444,
    items: [
      { dx: 0, dy: 0, h: 28, w: 23, bend: -3, color: "#fb923c", glow: "rgba(249, 115, 22, 0.28)" },
      { dx: 15, dy: 4, h: 19, w: 15, bend: 4, color: "#f97316", glow: "rgba(249, 115, 22, 0.24)" },
    ],
  },
  {
    x: 754,
    y: 444,
    items: [
      { dx: 0, dy: 0, h: 28, w: 23, bend: 3, color: "#f97316", glow: "rgba(249, 115, 22, 0.28)" },
      { dx: -15, dy: 4, h: 19, w: 15, bend: -4, color: "#fbbf24", glow: "rgba(251, 191, 36, 0.24)" },
    ],
  },
];

const LEVEL3_GLOW_ANCHORS = [
  { x: 54, y: 422, radius: 78, color: "rgba(249, 115, 22, 0.2)", phase: 0.4 },
  { x: 946, y: 422, radius: 78, color: "rgba(251, 146, 60, 0.2)", phase: 1.5 },
  { x: 324, y: 244, radius: 66, color: "rgba(251, 191, 36, 0.16)", phase: 2.0 },
  { x: 672, y: 244, radius: 66, color: "rgba(249, 115, 22, 0.16)", phase: 0.9 },
  { x: 498, y: 256, radius: 108, color: "rgba(249, 115, 22, 0.16)", phase: 1.7 },
];

const LEVEL3_EXPLORER_TOUR = [
  { segmentId: "F6", dir: 1, pauseAtEnd: 0.6 },
  { segmentId: "F1", dir: 1, pauseAtEnd: 0.5 },
  { segmentId: "FB1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "FB2", dir: 1, pauseAtEnd: 0.8 },
  { segmentId: "FB5", dir: -1, pauseAtEnd: 0.4 },
  { segmentId: "FB6", dir: 1, pauseAtEnd: 0.5 },
  { segmentId: "F5", dir: 1, pauseAtEnd: 1.0 },
];

/**
 * Sector 04 (Cyan Underground Maze): glowing cyan labyrinth, multi-switchback
 * branching paths, confusing false-turn decoy routes, water gates, and moving sentinels.
 */
const LEVEL4_DEAD_END_NODES = [
  { id: "DA", x: 242, y: 84, radius: 14, color: "#fbbf24", phase: 0.4, isDeadEnd: true },
  { id: "DB", x: 754, y: 84, radius: 14, color: "#fbbf24", phase: 1.2, isDeadEnd: true },
  { id: "DC", x: 358, y: 354, radius: 14, color: "#fbbf24", phase: 2.0, isDeadEnd: true },
  { id: "DD", x: 638, y: 354, radius: 14, color: "#fbbf24", phase: 2.8, isDeadEnd: true },
  { id: "DE", x: 498, y: 274, radius: 14, color: "#fbbf24", phase: 3.4, isDeadEnd: true },
];

const LEVEL4_NODES = [
  { id: "D", x: 132, y: 348, radius: 18, color: "#22d3ee", phase: 0.3 },
  { id: "A", x: 164, y: 148, radius: 18, color: "#67e8f9", phase: 0.9 },
  { id: "M", x: 498, y: 102, radius: 19, color: "#a5f3fc", phase: 1.5 },
  { id: "B", x: 832, y: 148, radius: 18, color: "#67e8f9", phase: 2.1 },
  { id: "C", x: 864, y: 348, radius: 18, color: "#22d3ee", phase: 2.7 },
  { id: "MA", x: 274, y: 178, radius: 16, color: "#06b6d4", phase: 0.6 },
  { id: "MB", x: 274, y: 304, radius: 16, color: "#38bdf8", phase: 1.3 },
  { id: "MC", x: 412, y: 248, radius: 16, color: "#22d3ee", phase: 1.9 },
  { id: "MN", x: 498, y: 198, radius: 20, color: "#a5f3fc", phase: 2.4 },
  { id: "MD", x: 584, y: 248, radius: 16, color: "#22d3ee", phase: 3.0 },
  { id: "ME", x: 722, y: 178, radius: 16, color: "#06b6d4", phase: 0.8 },
  { id: "MF", x: 722, y: 304, radius: 16, color: "#38bdf8", phase: 1.7 },
  { id: "G", x: 498, y: 410, radius: 0, color: PALETTE.cyanBright, phase: 0 },
  ...LEVEL4_DEAD_END_NODES,
];

const LEVEL4_MAIN_SEGMENTS = [
  { id: "MZ1", from: "D", to: "A", startX: 132, startY: 348, cp1X: 84, cp1Y: 276, cp2X: 100, cp2Y: 192, endX: 164, endY: 148, tone: "maze-cyan", width: 27 },
  { id: "MZ2", from: "A", to: "M", startX: 164, startY: 148, cp1X: 270, cp1Y: 92, cp2X: 386, cp2Y: 86, endX: 498, endY: 102, tone: "maze-electric", width: 27 },
  { id: "MZ3", from: "M", to: "B", startX: 498, startY: 102, cp1X: 610, cp1Y: 86, cp2X: 726, cp2Y: 92, endX: 832, endY: 148, tone: "maze-cyan", width: 27 },
  { id: "MZ4", from: "B", to: "C", startX: 832, startY: 148, cp1X: 896, cp1Y: 192, cp2X: 912, cp2Y: 276, endX: 864, endY: 348, tone: "maze-electric", width: 27 },
  { id: "MZ5", from: "C", to: "G", startX: 864, startY: 348, cp1X: 778, cp1Y: 422, cp2X: 636, cp2Y: 426, endX: 498, endY: 410, tone: "maze-cyan", width: 27 },
  { id: "MZ6", from: "G", to: "D", startX: 498, startY: 410, cp1X: 360, cp1Y: 426, cp2X: 218, cp2Y: 422, endX: 132, endY: 348, tone: "maze-electric", width: 27 },
];

const LEVEL4_BRANCH_SEGMENTS = [
  { id: "MB1", from: "A", to: "MA", startX: 164, startY: 148, cp1X: 204, cp1Y: 184, cp2X: 238, cp2Y: 146, endX: 274, endY: 178, tone: "maze-electric", width: 22 },
  { id: "MB2", from: "MA", to: "MB", startX: 274, startY: 178, cp1X: 256, cp1Y: 220, cp2X: 292, cp2Y: 262, endX: 274, endY: 304, tone: "maze-cyan", width: 22 },
  { id: "MB3", from: "MB", to: "D", startX: 274, startY: 304, cp1X: 226, cp1Y: 342, cp2X: 178, cp2Y: 320, endX: 132, endY: 348, tone: "maze-electric", width: 22 },
  { id: "MB4", from: "MA", to: "MC", startX: 274, startY: 178, cp1X: 324, cp1Y: 218, cp2X: 368, cp2Y: 216, endX: 412, endY: 248, tone: "maze-cyan", width: 22 },
  { id: "MB5", from: "MB", to: "MC", startX: 274, startY: 304, cp1X: 326, cp1Y: 288, cp2X: 368, cp2Y: 282, endX: 412, endY: 248, tone: "maze-electric", width: 22 },
  { id: "MB6", from: "M", to: "MN", startX: 498, startY: 102, cp1X: 478, cp1Y: 136, cp2X: 518, cp2Y: 168, endX: 498, endY: 198, tone: "maze-cyan", width: 22 },
  { id: "MB7", from: "MC", to: "MN", startX: 412, startY: 248, cp1X: 444, cp1Y: 238, cp2X: 468, cp2Y: 208, endX: 498, endY: 198, tone: "maze-electric", width: 22 },
  { id: "MB8", from: "MN", to: "MD", startX: 498, startY: 198, cp1X: 528, cp1Y: 208, cp2X: 552, cp2Y: 238, endX: 584, endY: 248, tone: "maze-cyan", width: 22 },
  { id: "MB9", from: "MD", to: "ME", startX: 584, startY: 248, cp1X: 628, cp1Y: 216, cp2X: 672, cp2Y: 218, endX: 722, endY: 178, tone: "maze-electric", width: 22 },
  { id: "MB10", from: "MD", to: "MF", startX: 584, startY: 248, cp1X: 628, cp1Y: 282, cp2X: 670, cp2Y: 288, endX: 722, endY: 304, tone: "maze-cyan", width: 22 },
  { id: "MB11", from: "B", to: "ME", startX: 832, startY: 148, cp1X: 792, cp1Y: 184, cp2X: 758, cp2Y: 146, endX: 722, endY: 178, tone: "maze-electric", width: 22 },
  { id: "MB12", from: "ME", to: "MF", startX: 722, startY: 178, cp1X: 740, cp1Y: 220, cp2X: 704, cp2Y: 262, endX: 722, endY: 304, tone: "maze-cyan", width: 22 },
  { id: "MB13", from: "MF", to: "C", startX: 722, startY: 304, cp1X: 770, cp1Y: 342, cp2X: 818, cp2Y: 320, endX: 864, endY: 348, tone: "maze-electric", width: 22 },
];

// Confusing false-turn decoy corridors inside the glowing cyan maze
const LEVEL4_DEAD_END_SEGMENTS = [
  { id: "MDE1", from: "A", to: "DA", startX: 164, startY: 148, cp1X: 184, cp1Y: 108, cp2X: 212, cp2Y: 90, endX: 242, endY: 84, tone: "maze-decoy", width: 23, isDeadEnd: true },
  { id: "MDE2", from: "B", to: "DB", startX: 832, startY: 148, cp1X: 812, cp1Y: 108, cp2X: 784, cp2Y: 90, endX: 754, endY: 84, tone: "maze-decoy", width: 23, isDeadEnd: true },
  { id: "MDE3", from: "MB", to: "DC", startX: 274, startY: 304, cp1X: 304, cp1Y: 348, cp2X: 332, cp2Y: 356, endX: 358, endY: 354, tone: "maze-decoy", width: 22, isDeadEnd: true },
  { id: "MDE4", from: "MF", to: "DD", startX: 722, startY: 304, cp1X: 692, cp1Y: 348, cp2X: 664, cp2Y: 356, endX: 638, endY: 354, tone: "maze-decoy", width: 22, isDeadEnd: true },
  { id: "MDE5", from: "MN", to: "DE", startX: 498, startY: 198, cp1X: 486, cp1Y: 228, cp2X: 510, cp2Y: 254, endX: 498, endY: 274, tone: "maze-decoy", width: 21, isDeadEnd: true },
];

const LEVEL4_SIPHON_SYSTEMS = [
  {
    id: "west-maze-siphon",
    label: "WEST LABYRINTH SIPHON",
    linkedVessels: ["west-vessel", "north-vessel"],
    funnel: { x: 96, y: 80, width: 34, height: 22 },
    nozzle: { x: 48, y: 392 },
    basin: { x: 48, y: 426, width: 46, height: 32 },
    ceilingDropX: 96,
    ceilingStartY: 48,
    segments: [
      { startX: 96, startY: 102, cp1X: 82, cp1Y: 136, cp2X: 34, cp2Y: 148, endX: 38, endY: 252 },
      { startX: 38, startY: 252, cp1X: 42, cp1Y: 332, cp2X: 48, cp2Y: 356, endX: 48, endY: 392 },
    ],
    joint: { x: 38, y: 252 },
  },
  {
    id: "core-maze-siphon",
    label: "CORE LABYRINTH SIPHON",
    linkedVessels: ["north-vessel", "east-vessel", "gate-vessel"],
    funnel: { x: 640, y: 122, width: 28, height: 16 },
    nozzle: { x: 642, y: 162 },
    basin: { x: 642, y: 176, width: 38, height: 24 },
    ceilingDropX: 640,
    ceilingStartY: 54,
    segments: [
      { startX: 640, startY: 138, cp1X: 660, cp1Y: 140, cp2X: 676, cp2Y: 144, endX: 674, endY: 150 },
      { startX: 674, startY: 150, cp1X: 672, cp1Y: 156, cp2X: 652, cp2Y: 158, endX: 642, endY: 162 },
    ],
    joint: { x: 674, y: 150 },
  },
  {
    id: "east-maze-siphon",
    label: "EAST LABYRINTH SIPHON",
    linkedVessels: ["east-vessel", "gate-vessel"],
    funnel: { x: 904, y: 80, width: 34, height: 22 },
    nozzle: { x: 952, y: 392 },
    basin: { x: 952, y: 426, width: 46, height: 32 },
    ceilingDropX: 904,
    ceilingStartY: 48,
    segments: [
      { startX: 904, startY: 102, cp1X: 918, cp1Y: 136, cp2X: 966, cp2Y: 148, endX: 962, endY: 252 },
      { startX: 962, startY: 252, cp1X: 958, cp1Y: 332, cp2X: 952, cp2Y: 356, endX: 952, endY: 392 },
    ],
    joint: { x: 962, y: 252 },
  },
];

const LEVEL4_VESSEL_LAYOUTS = [
  {
    id: "west-vessel",
    label: "WEST",
    x: 204,
    y: 250,
    width: 34,
    height: 62,
    initialFill: 0.2,
    targetLevel: 0.7,
    rateFactor: 1.12,
    phase: 0.4,
  },
  {
    id: "north-vessel",
    label: "NEXUS",
    x: 356,
    y: 152,
    width: 34,
    height: 60,
    initialFill: 0.46,
    targetLevel: 0.78,
    rateFactor: 1.18,
    phase: 1.5,
  },
  {
    id: "east-vessel",
    label: "EAST",
    x: 792,
    y: 250,
    width: 34,
    height: 62,
    initialFill: 0.82,
    targetLevel: 0.5,
    rateFactor: 1.24,
    phase: 2.3,
  },
  {
    id: "gate-vessel",
    label: "GATE",
    x: 498,
    y: 348,
    width: 34,
    height: 60,
    initialFill: 0.28,
    targetLevel: 0.86,
    rateFactor: 1.1,
    phase: 0.9,
  },
];

const LEVEL4_GATE_LAYOUTS = [
  {
    id: "west-gate",
    label: "WEST LABYRINTH GATE",
    linkedVesselId: "west-vessel",
    segmentId: "MZ1",
    t: 0.54,
    alignOpenDuration: 5.4,
    matchOpenDuration: 3.1,
    timedBonusWindow: 3.0,
    timedBonusPoints: 240,
    sequenceStep: 1,
  },
  {
    id: "north-gate",
    label: "NORTH NEXUS GATE",
    linkedVesselId: "north-vessel",
    segmentId: "MZ2",
    t: 0.6,
    alignOpenDuration: 5.2,
    matchOpenDuration: 3.0,
    timedBonusWindow: 2.9,
    timedBonusPoints: 250,
    sequenceStep: 1,
  },
  {
    id: "cyan-core-gate",
    label: "CORE SWITCHBACK GATE",
    linkedVesselId: "west-vessel",
    segmentId: "MB7",
    t: 0.5,
    alignOpenDuration: 5.0,
    matchOpenDuration: 2.9,
    timedBonusWindow: 2.9,
    timedBonusPoints: 275,
    sequenceStep: 2,
    requiresGateId: "west-gate",
  },
  {
    id: "maze-crown-gate",
    label: "CROWN CONDUIT GATE",
    linkedVesselId: "east-vessel",
    segmentId: "MZ3",
    t: 0.56,
    alignOpenDuration: 5.0,
    matchOpenDuration: 2.9,
    timedBonusWindow: 2.8,
    timedBonusPoints: 260,
    sequenceStep: 1,
  },
  {
    id: "east-gate",
    label: "EAST SLUICE GATE",
    linkedVesselId: "east-vessel",
    segmentId: "MZ4",
    t: 0.46,
    alignOpenDuration: 5.2,
    matchOpenDuration: 3.0,
    timedBonusWindow: 3.0,
    timedBonusPoints: 250,
    sequenceStep: 2,
    requiresGateId: "maze-crown-gate",
  },
  {
    id: "south-gate",
    label: "MAZE FINISH GATE",
    linkedVesselId: "gate-vessel",
    segmentId: "MZ5",
    t: 0.5,
    alignOpenDuration: 5.2,
    matchOpenDuration: 3.0,
    timedBonusWindow: 3.0,
    timedBonusPoints: 300,
    sequenceStep: 3,
    requiresGateId: "east-gate",
  },
];

const LEVEL4_BARRIER_LAYOUTS = [
  {
    id: "barrier-nw",
    label: "MAZE NW",
    linkedVesselId: "north-vessel",
    segmentId: "MB1",
    t: 0.5,
    initialColorIndex: 0,
    activationDelay: 0.3,
  },
  {
    id: "barrier-sw",
    label: "MAZE SW",
    linkedVesselId: "west-vessel",
    segmentId: "MB5",
    t: 0.5,
    initialColorIndex: 1,
    activationDelay: 0.55,
  },
  {
    id: "barrier-ne",
    label: "MAZE NE",
    linkedVesselId: "east-vessel",
    segmentId: "MB9",
    t: 0.5,
    initialColorIndex: 2,
    activationDelay: 0.8,
  },
  {
    id: "barrier-se",
    label: "MAZE SE",
    linkedVesselId: "gate-vessel",
    segmentId: "MB10",
    t: 0.5,
    initialColorIndex: 1,
    activationDelay: 1.05,
  },
];

const LEVEL4_OBSTACLE_SPECS = [
  { id: "l4-obs-mz1", segmentId: "MZ1", t: 0.26, lateralOffset: 11.5, radius: 7.5, kind: "crystal", isMoving: false },
  { id: "l4-obs-mz5", segmentId: "MZ5", t: 0.74, lateralOffset: -11.5, radius: 8, kind: "crystal", isMoving: false },
  { id: "l4-obs-mz6", segmentId: "MZ6", t: 0.36, lateralOffset: 11.5, radius: 8, kind: "crystal", isMoving: false },
  { id: "l4-obs-mb3", segmentId: "MB3", t: 0.48, lateralOffset: -9.5, radius: 7.5, kind: "crystal", isMoving: false },
  { id: "l4-sent-mz2", segmentId: "MZ2", t: 0.32, tMin: 0.14, tMax: 0.44, speedT: 0.34, lateralAmp: 7.5, lateralFreq: 2.8, radius: 8.5, kind: "maze-sentinel", isMoving: true },
  { id: "l4-sent-mz3", segmentId: "MZ3", t: 0.28, tMin: 0.14, tMax: 0.42, speedT: 0.36, lateralAmp: 7.5, lateralFreq: 3.0, radius: 8.5, kind: "maze-sentinel", isMoving: true },
  { id: "l4-sent-mz4", segmentId: "MZ4", t: 0.74, tMin: 0.58, tMax: 0.88, speedT: 0.32, lateralAmp: 7.0, lateralFreq: 2.6, radius: 8.5, kind: "maze-sentinel", isMoving: true },
  { id: "l4-sent-mb2", segmentId: "MB2", t: 0.5, tMin: 0.18, tMax: 0.82, speedT: 0.38, lateralAmp: 5.5, lateralFreq: 3.2, radius: 8.0, kind: "maze-sentinel", isMoving: true },
  { id: "l4-sent-mb6", segmentId: "MB6", t: 0.5, tMin: 0.2, tMax: 0.8, speedT: 0.4, lateralAmp: 5.0, lateralFreq: 3.4, radius: 8.0, kind: "maze-sentinel", isMoving: true },
  { id: "l4-sent-mb12", segmentId: "MB12", t: 0.5, tMin: 0.18, tMax: 0.82, speedT: 0.38, lateralAmp: 5.5, lateralFreq: 3.2, radius: 8.0, kind: "maze-sentinel", isMoving: true },
];

const LEVEL4_DORMANT_SPORE_SPECS = [
  { id: "l4-spore-de1", segmentId: "MDE1", t: 0.86, kind: "deadend-cap", initialPhase: "warning", baseRadius: 7.5, bloomRadius: 11.8 },
  { id: "l4-spore-de2", segmentId: "MDE2", t: 0.86, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 7.5, bloomRadius: 11.8 },
  { id: "l4-spore-de3", segmentId: "MDE3", t: 0.84, kind: "deadend-cap", initialPhase: "warning", baseRadius: 7.5, bloomRadius: 11.8 },
  { id: "l4-spore-de4", segmentId: "MDE4", t: 0.84, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 7.5, bloomRadius: 11.8 },
  { id: "l4-spore-de5", segmentId: "MDE5", t: 0.82, kind: "deadend-cap", initialPhase: "warning", baseRadius: 7.5, bloomRadius: 11.5 },
  { id: "l4-spore-mb4", segmentId: "MB4", t: 0.55, kind: "cycling", initialPhase: "dormant", baseRadius: 6.5, bloomRadius: 11.2 },
];

const LEVEL4_MAZE_MONOLITHS = [
  { x: 224, y: 204, w: 32, h: 48, accent: "#22d3ee" },
  { x: 772, y: 204, w: 32, h: 48, accent: "#06b6d4" },
  { x: 224, y: 314, w: 30, h: 44, accent: "#38bdf8" },
  { x: 772, y: 314, w: 30, h: 44, accent: "#22d3ee" },
  { x: 432, y: 176, w: 28, h: 44, accent: "#67e8f9" },
  { x: 564, y: 176, w: 28, h: 44, accent: "#22d3ee" },
];

const LEVEL4_GLOW_ANCHORS = [
  { x: 48, y: 422, radius: 78, color: "rgba(34, 211, 238, 0.22)", phase: 0.3 },
  { x: 952, y: 422, radius: 78, color: "rgba(6, 182, 212, 0.22)", phase: 1.5 },
  { x: 274, y: 240, radius: 72, color: "rgba(34, 211, 238, 0.16)", phase: 0.9 },
  { x: 722, y: 240, radius: 72, color: "rgba(56, 189, 248, 0.16)", phase: 2.1 },
  { x: 498, y: 200, radius: 108, color: "rgba(103, 232, 249, 0.16)", phase: 1.7 },
];

const LEVEL4_EXPLORER_TOUR = [
  { segmentId: "MZ6", dir: 1, pauseAtEnd: 0.5 },
  { segmentId: "MZ1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB2", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB5", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB7", dir: 1, pauseAtEnd: 0.6 },
  { segmentId: "MB8", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB9", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB12", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "MB13", dir: 1, pauseAtEnd: 0.5 },
  { segmentId: "MZ5", dir: 1, pauseAtEnd: 0.9 },
];

/**
 * Sector 05: Dual Vessel Circuit — Fungal racing environment with 2 vessels,
 * twin-wing branching hyphae pathways, twin-feed siphons, and obstacles.
 */
const LEVEL5_DEAD_END_NODES = [
  { id: "DA", x: 246, y: 82, radius: 15, color: PALETTE.collisionAmber, phase: 0.5, isDeadEnd: true },
  { id: "DB", x: 750, y: 82, radius: 15, color: PALETTE.collisionAmber, phase: 1.8, isDeadEnd: true },
];

const LEVEL5_NODES = [
  { id: "D", x: 138, y: 344, radius: 19, color: PALETTE.glowGreen, phase: 0.2 },
  { id: "A", x: 174, y: 144, radius: 19, color: PALETTE.glowCyan, phase: 0.8 },
  { id: "M", x: 498, y: 108, radius: 20, color: PALETTE.cyanBright, phase: 1.4 },
  { id: "B", x: 822, y: 144, radius: 19, color: PALETTE.glowGreen, phase: 2.0 },
  { id: "C", x: 858, y: 344, radius: 19, color: PALETTE.glowCyan, phase: 2.6 },
  { id: "WL", x: 320, y: 246, radius: 18, color: PALETTE.glowCyan, phase: 0.5 },
  { id: "E", x: 498, y: 246, radius: 21, color: PALETTE.particleGreen, phase: 1.2 },
  { id: "EL", x: 676, y: 246, radius: 18, color: PALETTE.glowCyan, phase: 2.1 },
  { id: "G", x: 498, y: 410, radius: 0, color: PALETTE.cyanBright, phase: 0 },
  ...LEVEL5_DEAD_END_NODES,
];

const LEVEL5_MAIN_SEGMENTS = [
  { id: "DC1", from: "D", to: "A", startX: 138, startY: 344, cp1X: 88, cp1Y: 274, cp2X: 104, cp2Y: 192, endX: 174, endY: 144, tone: "green", width: 30 },
  { id: "DC2", from: "A", to: "M", startX: 174, startY: 144, cp1X: 280, cp1Y: 96, cp2X: 390, cp2Y: 94, endX: 498, endY: 108, tone: "cyan", width: 30 },
  { id: "DC3", from: "M", to: "B", startX: 498, startY: 108, cp1X: 606, cp1Y: 94, cp2X: 716, cp2Y: 96, endX: 822, endY: 144, tone: "green", width: 30 },
  { id: "DC4", from: "B", to: "C", startX: 822, startY: 144, cp1X: 892, cp1Y: 192, cp2X: 908, cp2Y: 274, endX: 858, endY: 344, tone: "cyan", width: 30 },
  { id: "DC5", from: "C", to: "G", startX: 858, startY: 344, cp1X: 774, cp1Y: 422, cp2X: 636, cp2Y: 426, endX: 498, endY: 410, tone: "green", width: 30 },
  { id: "DC6", from: "G", to: "D", startX: 498, startY: 410, cp1X: 360, cp1Y: 426, cp2X: 222, cp2Y: 422, endX: 138, endY: 344, tone: "cyan", width: 30 },
];

const LEVEL5_BRANCH_SEGMENTS = [
  { id: "DB1", from: "A", to: "WL", startX: 174, startY: 144, cp1X: 226, cp1Y: 180, cp2X: 274, cp2Y: 214, endX: 320, endY: 246, tone: "cyan", width: 24 },
  { id: "DB2", from: "D", to: "WL", startX: 138, startY: 344, cp1X: 204, cp1Y: 318, cp2X: 266, cp2Y: 282, endX: 320, endY: 246, tone: "green", width: 24 },
  { id: "DB3", from: "WL", to: "E", startX: 320, startY: 246, cp1X: 382, cp1Y: 228, cp2X: 438, cp2Y: 264, endX: 498, endY: 246, tone: "cyan", width: 24 },
  { id: "DB4", from: "M", to: "E", startX: 498, startY: 108, cp1X: 478, cp1Y: 152, cp2X: 518, cp2Y: 202, endX: 498, endY: 246, tone: "green", width: 23 },
  { id: "DB5", from: "E", to: "G", startX: 498, startY: 246, cp1X: 518, cp1Y: 300, cp2X: 478, cp2Y: 356, endX: 498, endY: 410, tone: "cyan", width: 23 },
  { id: "DB6", from: "E", to: "EL", startX: 498, startY: 246, cp1X: 558, cp1Y: 228, cp2X: 614, cp2Y: 264, endX: 676, endY: 246, tone: "green", width: 24 },
  { id: "DB7", from: "EL", to: "B", startX: 676, startY: 246, cp1X: 722, cp1Y: 214, cp2X: 770, cp2Y: 180, endX: 822, endY: 144, tone: "cyan", width: 24 },
  { id: "DB8", from: "EL", to: "C", startX: 676, startY: 246, cp1X: 730, cp1Y: 282, cp2X: 792, cp2Y: 318, endX: 858, endY: 344, tone: "green", width: 24 },
];

const LEVEL5_DEAD_END_SEGMENTS = [
  { id: "DDE1", from: "A", to: "DA", startX: 174, startY: 144, cp1X: 194, cp1Y: 106, cp2X: 218, cp2Y: 88, endX: 246, endY: 82, tone: "amber", width: 23, isDeadEnd: true },
  { id: "DDE2", from: "B", to: "DB", startX: 822, startY: 144, cp1X: 802, cp1Y: 106, cp2X: 778, cp2Y: 88, endX: 750, endY: 82, tone: "amber", width: 23, isDeadEnd: true },
];

const LEVEL5_SIPHON_SYSTEMS = [
  {
    id: "west-twin-siphon",
    label: "WEST TWIN SIPHON",
    linkedVessels: ["west-vessel"],
    funnel: { x: 102, y: 80, width: 34, height: 22 },
    nozzle: { x: 48, y: 392 },
    basin: { x: 48, y: 426, width: 46, height: 32 },
    ceilingDropX: 102,
    ceilingStartY: 48,
    segments: [
      { startX: 102, startY: 102, cp1X: 84, cp1Y: 136, cp2X: 36, cp2Y: 150, endX: 40, endY: 252 },
      { startX: 40, startY: 252, cp1X: 44, cp1Y: 332, cp2X: 48, cp2Y: 356, endX: 48, endY: 392 },
    ],
    joint: { x: 40, y: 252 },
  },
  {
    id: "nexus-twin-siphon",
    label: "NEXUS TWIN SPLITTER",
    linkedVessels: ["west-vessel", "east-vessel"],
    funnel: { x: 562, y: 120, width: 28, height: 16 },
    nozzle: { x: 562, y: 164 },
    basin: { x: 562, y: 178, width: 38, height: 24 },
    ceilingDropX: 562,
    ceilingStartY: 94,
    segments: [
      { startX: 562, startY: 136, cp1X: 594, cp1Y: 140, cp2X: 594, cp2Y: 146, endX: 592, endY: 152 },
      { startX: 592, startY: 152, cp1X: 590, cp1Y: 158, cp2X: 572, cp2Y: 160, endX: 562, endY: 164 },
    ],
    joint: { x: 592, y: 152 },
  },
  {
    id: "east-twin-siphon",
    label: "EAST TWIN SIPHON",
    linkedVessels: ["east-vessel"],
    funnel: { x: 898, y: 80, width: 34, height: 22 },
    nozzle: { x: 952, y: 392 },
    basin: { x: 952, y: 426, width: 46, height: 32 },
    ceilingDropX: 898,
    ceilingStartY: 48,
    segments: [
      { startX: 898, startY: 102, cp1X: 916, cp1Y: 136, cp2X: 964, cp2Y: 150, endX: 960, endY: 252 },
      { startX: 960, startY: 252, cp1X: 956, cp1Y: 332, cp2X: 952, cp2Y: 356, endX: 952, endY: 392 },
    ],
    joint: { x: 960, y: 252 },
  },
];

const LEVEL5_VESSEL_LAYOUTS = [
  {
    id: "west-vessel",
    label: "WEST TWIN",
    x: 262,
    y: 246,
    width: 38,
    height: 68,
    initialFill: 0.24,
    targetLevel: 0.74,
    rateFactor: 1.15,
    phase: 0.5,
  },
  {
    id: "east-vessel",
    label: "EAST TWIN",
    x: 734,
    y: 246,
    width: 38,
    height: 68,
    initialFill: 0.8,
    targetLevel: 0.46,
    rateFactor: 1.22,
    phase: 1.9,
  },
];

const LEVEL5_GATE_LAYOUTS = [
  {
    id: "west-gate",
    label: "WEST TWIN GATE",
    linkedVesselId: "west-vessel",
    segmentId: "DC1",
    t: 0.55,
    alignOpenDuration: 5.5,
    matchOpenDuration: 3.2,
    timedBonusWindow: 3.1,
    timedBonusPoints: 250,
    sequenceStep: 1,
  },
  {
    id: "west-bridge-gate",
    label: "WEST NEXUS GATE",
    linkedVesselId: "west-vessel",
    segmentId: "DB3",
    t: 0.5,
    alignOpenDuration: 5.2,
    matchOpenDuration: 3.0,
    timedBonusWindow: 3.0,
    timedBonusPoints: 275,
    sequenceStep: 2,
    requiresGateId: "west-gate",
  },
  {
    id: "east-gate",
    label: "EAST TWIN GATE",
    linkedVesselId: "east-vessel",
    segmentId: "DC4",
    t: 0.45,
    alignOpenDuration: 5.5,
    matchOpenDuration: 3.2,
    timedBonusWindow: 3.1,
    timedBonusPoints: 250,
    sequenceStep: 1,
  },
  {
    id: "south-gate",
    label: "DUAL FINISH GATE",
    linkedVesselId: "east-vessel",
    segmentId: "DB5",
    t: 0.52,
    alignOpenDuration: 5.4,
    matchOpenDuration: 3.1,
    timedBonusWindow: 3.0,
    timedBonusPoints: 300,
    sequenceStep: 2,
    requiresGateId: "east-gate",
  },
];

const LEVEL5_BARRIER_LAYOUTS = [
  {
    id: "barrier-nw",
    label: "TWIN NW",
    linkedVesselId: "west-vessel",
    segmentId: "DB1",
    t: 0.52,
    initialColorIndex: 0,
    activationDelay: 0.35,
  },
  {
    id: "barrier-sw",
    label: "TWIN SW",
    linkedVesselId: "west-vessel",
    segmentId: "DB2",
    t: 0.52,
    initialColorIndex: 1,
    activationDelay: 0.6,
  },
  {
    id: "barrier-ne",
    label: "TWIN NE",
    linkedVesselId: "east-vessel",
    segmentId: "DB7",
    t: 0.48,
    initialColorIndex: 2,
    activationDelay: 0.85,
  },
  {
    id: "barrier-se",
    label: "TWIN SE",
    linkedVesselId: "east-vessel",
    segmentId: "DB8",
    t: 0.48,
    initialColorIndex: 1,
    activationDelay: 1.1,
  },
];

const LEVEL5_OBSTACLE_SPECS = [
  { id: "l5-obs-dc1", segmentId: "DC1", t: 0.25, lateralOffset: 12, radius: 8, kind: "pod", isMoving: false },
  { id: "l5-obs-dc2", segmentId: "DC2", t: 0.72, lateralOffset: -11, radius: 8, kind: "crystal", isMoving: false },
  { id: "l5-obs-dc5", segmentId: "DC5", t: 0.32, lateralOffset: 12, radius: 8, kind: "pod", isMoving: false },
  { id: "l5-obs-dc6", segmentId: "DC6", t: 0.64, lateralOffset: -12, radius: 8, kind: "crystal", isMoving: false },
  { id: "l5-mov-dc2", segmentId: "DC2", t: 0.34, tMin: 0.16, tMax: 0.48, speedT: 0.34, lateralAmp: 7.5, lateralFreq: 2.8, radius: 8.5, kind: "spore-hazard", isMoving: true },
  { id: "l5-mov-dc3", segmentId: "DC3", t: 0.52, tMin: 0.2, tMax: 0.8, speedT: 0.36, lateralAmp: 8.0, lateralFreq: 2.9, radius: 8.5, kind: "crystal-drone", isMoving: true },
  { id: "l5-mov-db4", segmentId: "DB4", t: 0.5, tMin: 0.18, tMax: 0.82, speedT: 0.38, lateralAmp: 5.5, lateralFreq: 3.1, radius: 8.0, kind: "spore-hazard", isMoving: true },
  { id: "l5-mov-db6", segmentId: "DB6", t: 0.5, tMin: 0.2, tMax: 0.8, speedT: 0.36, lateralAmp: 5.5, lateralFreq: 3.0, radius: 8.0, kind: "crystal-drone", isMoving: true },
];

const LEVEL5_DORMANT_SPORE_SPECS = [
  { id: "l5-spore-de1", segmentId: "DDE1", t: 0.85, kind: "deadend-cap", initialPhase: "warning", baseRadius: 7.5, bloomRadius: 11.5 },
  { id: "l5-spore-de2", segmentId: "DDE2", t: 0.85, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 7.5, bloomRadius: 11.5 },
  { id: "l5-spore-db2", segmentId: "DB2", t: 0.28, kind: "cycling", initialPhase: "dormant", baseRadius: 6.5, bloomRadius: 11.0 },
  { id: "l5-spore-db8", segmentId: "DB8", t: 0.72, kind: "cycling", initialPhase: "warning", baseRadius: 6.5, bloomRadius: 11.0 },
];

const LEVEL5_GLOW_ANCHORS = [
  { x: 48, y: 422, radius: 80, color: "rgba(52, 211, 153, 0.2)", phase: 0.3 },
  { x: 952, y: 422, radius: 80, color: "rgba(34, 211, 238, 0.2)", phase: 1.5 },
  { x: 262, y: 246, radius: 92, color: "rgba(34, 211, 238, 0.16)", phase: 0.8 },
  { x: 734, y: 246, radius: 92, color: "rgba(52, 211, 153, 0.16)", phase: 2.0 },
  { x: 498, y: 246, radius: 105, color: "rgba(74, 222, 128, 0.14)", phase: 1.3 },
];

const LEVEL5_EXPLORER_TOUR = [
  { segmentId: "DC6", dir: 1, pauseAtEnd: 0.5 },
  { segmentId: "DC1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "DB1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "DB3", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "DB6", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "DB8", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "DC5", dir: 1, pauseAtEnd: 0.9 },
];

/**
 * Sector 06: Mycelium Grand Finale — Challenging fungal convergence uniting
 * branching hyphae paths, 4 vessels, 6 colored barriers, timed gates & hazards.
 */
const LEVEL6_DEAD_END_NODES = [
  { id: "DA", x: 246, y: 84, radius: 15, color: PALETTE.collisionAmber, phase: 0.4, isDeadEnd: true },
  { id: "DB", x: 750, y: 84, radius: 15, color: PALETTE.collisionAmber, phase: 1.6, isDeadEnd: true },
  { id: "DC", x: 358, y: 360, radius: 14, color: PALETTE.collisionAmber, phase: 2.3, isDeadEnd: true },
  { id: "DD", x: 638, y: 360, radius: 14, color: PALETTE.collisionAmber, phase: 3.0, isDeadEnd: true },
];

const LEVEL6_NODES = [
  { id: "D", x: 132, y: 348, radius: 19, color: PALETTE.glowGreen, phase: 0.2 },
  { id: "A", x: 168, y: 144, radius: 19, color: PALETTE.glowCyan, phase: 0.8 },
  { id: "M", x: 498, y: 100, radius: 20, color: PALETTE.cyanBright, phase: 1.4 },
  { id: "B", x: 828, y: 144, radius: 19, color: PALETTE.glowGreen, phase: 2.0 },
  { id: "C", x: 864, y: 348, radius: 19, color: PALETTE.glowCyan, phase: 2.6 },
  { id: "WL", x: 278, y: 248, radius: 17, color: PALETTE.glowCyan, phase: 0.5 },
  { id: "NM", x: 498, y: 194, radius: 18, color: PALETTE.particleGreen, phase: 1.0 },
  { id: "E", x: 498, y: 256, radius: 21, color: PALETTE.cyanBright, phase: 1.6 },
  { id: "SM", x: 498, y: 322, radius: 17, color: PALETTE.glowGreen, phase: 2.2 },
  { id: "EL", x: 718, y: 248, radius: 17, color: PALETTE.glowCyan, phase: 2.8 },
  { id: "G", x: 498, y: 410, radius: 0, color: PALETTE.cyanBright, phase: 0 },
  ...LEVEL6_DEAD_END_NODES,
];

const LEVEL6_MAIN_SEGMENTS = [
  { id: "GF1", from: "D", to: "A", startX: 132, startY: 348, cp1X: 84, cp1Y: 274, cp2X: 100, cp2Y: 190, endX: 168, endY: 144, tone: "green", width: 28 },
  { id: "GF2", from: "A", to: "M", startX: 168, startY: 144, cp1X: 276, cp1Y: 92, cp2X: 388, cp2Y: 88, endX: 498, endY: 100, tone: "cyan", width: 28 },
  { id: "GF3", from: "M", to: "B", startX: 498, startY: 100, cp1X: 608, cp1Y: 88, cp2X: 720, cp2Y: 92, endX: 828, endY: 144, tone: "crystal", width: 28 },
  { id: "GF4", from: "B", to: "C", startX: 828, startY: 144, cp1X: 896, cp1Y: 190, cp2X: 912, cp2Y: 274, endX: 864, endY: 348, tone: "cyan", width: 28 },
  { id: "GF5", from: "C", to: "G", startX: 864, startY: 348, cp1X: 778, cp1Y: 422, cp2X: 636, cp2Y: 426, endX: 498, endY: 410, tone: "orange", width: 28 },
  { id: "GF6", from: "G", to: "D", startX: 498, startY: 410, cp1X: 360, cp1Y: 426, cp2X: 218, cp2Y: 422, endX: 132, endY: 348, tone: "green", width: 28 },
];

const LEVEL6_BRANCH_SEGMENTS = [
  { id: "GB1", from: "A", to: "WL", startX: 168, startY: 144, cp1X: 210, cp1Y: 184, cp2X: 244, cp2Y: 214, endX: 278, endY: 248, tone: "cyan", width: 22 },
  { id: "GB2", from: "D", to: "WL", startX: 132, startY: 348, cp1X: 186, cp1Y: 314, cp2X: 234, cp2Y: 280, endX: 278, endY: 248, tone: "green", width: 22 },
  { id: "GB3", from: "WL", to: "NM", startX: 278, startY: 248, cp1X: 350, cp1Y: 216, cp2X: 424, cp2Y: 204, endX: 498, endY: 194, tone: "crystal", width: 22 },
  { id: "GB4", from: "M", to: "NM", startX: 498, startY: 100, cp1X: 480, cp1Y: 132, cp2X: 516, cp2Y: 162, endX: 498, endY: 194, tone: "cyan", width: 22 },
  { id: "GB5", from: "WL", to: "E", startX: 278, startY: 248, cp1X: 354, cp1Y: 256, cp2X: 426, cp2Y: 252, endX: 498, endY: 256, tone: "green", width: 22 },
  { id: "GB6", from: "NM", to: "E", startX: 498, startY: 194, cp1X: 486, cp1Y: 214, cp2X: 510, cp2Y: 236, endX: 498, endY: 256, tone: "amber-trail", width: 21 },
  { id: "GB7", from: "E", to: "EL", startX: 498, startY: 256, cp1X: 570, cp1Y: 252, cp2X: 642, cp2Y: 256, endX: 718, endY: 248, tone: "cyan", width: 22 },
  { id: "GB8", from: "B", to: "EL", startX: 828, startY: 144, cp1X: 786, cp1Y: 184, cp2X: 752, cp2Y: 214, endX: 718, endY: 248, tone: "crystal", width: 22 },
  { id: "GB9", from: "C", to: "EL", startX: 864, startY: 348, cp1X: 810, cp1Y: 314, cp2X: 762, cp2Y: 280, endX: 718, endY: 248, tone: "orange", width: 22 },
  { id: "GB10", from: "EL", to: "NM", startX: 718, startY: 248, cp1X: 646, cp1Y: 216, cp2X: 572, cp2Y: 204, endX: 498, endY: 194, tone: "green", width: 22 },
  { id: "GB11", from: "E", to: "SM", startX: 498, startY: 256, cp1X: 512, cp1Y: 278, cp2X: 484, cp2Y: 300, endX: 498, endY: 322, tone: "cyan", width: 21 },
  { id: "GB12", from: "SM", to: "G", startX: 498, startY: 322, cp1X: 482, cp1Y: 352, cp2X: 514, cp2Y: 382, endX: 498, endY: 410, tone: "amber-trail", width: 22 },
];

const LEVEL6_DEAD_END_SEGMENTS = [
  { id: "GDE1", from: "A", to: "DA", startX: 168, startY: 144, cp1X: 188, cp1Y: 108, cp2X: 216, cp2Y: 90, endX: 246, endY: 84, tone: "amber", width: 22, isDeadEnd: true },
  { id: "GDE2", from: "B", to: "DB", startX: 828, startY: 144, cp1X: 808, cp1Y: 108, cp2X: 780, cp2Y: 90, endX: 750, endY: 84, tone: "amber", width: 22, isDeadEnd: true },
  { id: "GDE3", from: "WL", to: "DC", startX: 278, startY: 248, cp1X: 300, cp1Y: 304, cp2X: 328, cp2Y: 344, endX: 358, endY: 360, tone: "amber", width: 21, isDeadEnd: true },
  { id: "GDE4", from: "EL", to: "DD", startX: 718, startY: 248, cp1X: 696, cp1Y: 304, cp2X: 668, cp2Y: 344, endX: 638, endY: 360, tone: "amber", width: 21, isDeadEnd: true },
];

const LEVEL6_SIPHON_SYSTEMS = [
  {
    id: "west-finale-siphon",
    label: "WEST APEX SIPHON",
    linkedVessels: ["west-vessel", "north-vessel"],
    funnel: { x: 98, y: 80, width: 34, height: 22 },
    nozzle: { x: 48, y: 392 },
    basin: { x: 48, y: 426, width: 46, height: 32 },
    ceilingDropX: 98,
    ceilingStartY: 48,
    segments: [
      { startX: 98, startY: 102, cp1X: 82, cp1Y: 136, cp2X: 34, cp2Y: 148, endX: 38, endY: 252 },
      { startX: 38, startY: 252, cp1X: 42, cp1Y: 332, cp2X: 48, cp2Y: 356, endX: 48, endY: 392 },
    ],
    joint: { x: 38, y: 252 },
  },
  {
    id: "core-finale-siphon",
    label: "CONVERGENCE SIPHON",
    linkedVessels: ["north-vessel", "gate-vessel", "east-vessel"],
    funnel: { x: 642, y: 122, width: 28, height: 16 },
    nozzle: { x: 642, y: 162 },
    basin: { x: 642, y: 176, width: 38, height: 24 },
    ceilingDropX: 642,
    ceilingStartY: 96,
    segments: [
      { startX: 642, startY: 138, cp1X: 676, cp1Y: 142, cp2X: 676, cp2Y: 148, endX: 674, endY: 150 },
      { startX: 674, startY: 150, cp1X: 672, cp1Y: 156, cp2X: 652, cp2Y: 158, endX: 642, endY: 162 },
    ],
    joint: { x: 674, y: 150 },
  },
  {
    id: "east-finale-siphon",
    label: "EAST APEX SIPHON",
    linkedVessels: ["east-vessel", "gate-vessel"],
    funnel: { x: 902, y: 80, width: 34, height: 22 },
    nozzle: { x: 952, y: 392 },
    basin: { x: 952, y: 426, width: 46, height: 32 },
    ceilingDropX: 902,
    ceilingStartY: 48,
    segments: [
      { startX: 902, startY: 102, cp1X: 918, cp1Y: 136, cp2X: 966, cp2Y: 148, endX: 962, endY: 252 },
      { startX: 962, startY: 252, cp1X: 958, cp1Y: 332, cp2X: 952, cp2Y: 356, endX: 952, endY: 392 },
    ],
    joint: { x: 962, y: 252 },
  },
];

const LEVEL6_VESSEL_LAYOUTS = [
  {
    id: "west-vessel",
    label: "WEST",
    x: 204,
    y: 248,
    width: 34,
    height: 62,
    initialFill: 0.22,
    targetLevel: 0.76,
    rateFactor: 1.16,
    phase: 0.4,
  },
  {
    id: "north-vessel",
    label: "CROWN",
    x: 356,
    y: 152,
    width: 34,
    height: 60,
    initialFill: 0.44,
    targetLevel: 0.68,
    rateFactor: 1.2,
    phase: 1.4,
  },
  {
    id: "east-vessel",
    label: "EAST",
    x: 792,
    y: 248,
    width: 34,
    height: 62,
    initialFill: 0.84,
    targetLevel: 0.44,
    rateFactor: 1.26,
    phase: 2.2,
  },
  {
    id: "gate-vessel",
    label: "CORE",
    x: 612,
    y: 344,
    width: 34,
    height: 60,
    initialFill: 0.26,
    targetLevel: 0.88,
    rateFactor: 1.14,
    phase: 0.9,
  },
];

const LEVEL6_GATE_LAYOUTS = [
  {
    id: "west-gate",
    label: "WEST APEX GATE",
    linkedVesselId: "west-vessel",
    segmentId: "GF1",
    t: 0.54,
    alignOpenDuration: 5.0,
    matchOpenDuration: 2.9,
    timedBonusWindow: 2.8,
    timedBonusPoints: 260,
    sequenceStep: 1,
  },
  {
    id: "north-gate",
    label: "CROWN GATE",
    linkedVesselId: "north-vessel",
    segmentId: "GF2",
    t: 0.6,
    alignOpenDuration: 5.0,
    matchOpenDuration: 2.9,
    timedBonusWindow: 2.8,
    timedBonusPoints: 270,
    sequenceStep: 1,
  },
  {
    id: "crown-gate",
    label: "CONVERGENCE GATE",
    linkedVesselId: "north-vessel",
    segmentId: "GB3",
    t: 0.52,
    alignOpenDuration: 4.8,
    matchOpenDuration: 2.8,
    timedBonusWindow: 2.7,
    timedBonusPoints: 300,
    sequenceStep: 2,
    requiresGateId: "west-gate",
  },
  {
    id: "east-gate",
    label: "EAST APEX GATE",
    linkedVesselId: "east-vessel",
    segmentId: "GF4",
    t: 0.46,
    alignOpenDuration: 5.0,
    matchOpenDuration: 2.9,
    timedBonusWindow: 2.8,
    timedBonusPoints: 260,
    sequenceStep: 1,
  },
  {
    id: "east-core-gate",
    label: "APEX SLUICE GATE",
    linkedVesselId: "east-vessel",
    segmentId: "GB9",
    t: 0.5,
    alignOpenDuration: 4.8,
    matchOpenDuration: 2.8,
    timedBonusWindow: 2.7,
    timedBonusPoints: 290,
    sequenceStep: 2,
    requiresGateId: "east-gate",
  },
  {
    id: "south-gate",
    label: "GRAND FINALE GATE",
    linkedVesselId: "gate-vessel",
    segmentId: "GF5",
    t: 0.5,
    alignOpenDuration: 5.0,
    matchOpenDuration: 2.9,
    timedBonusWindow: 2.8,
    timedBonusPoints: 350,
    sequenceStep: 3,
    requiresGateId: "east-core-gate",
  },
];

const LEVEL6_BARRIER_LAYOUTS = [
  {
    id: "barrier-nw",
    label: "FINALE NW",
    linkedVesselId: "west-vessel",
    segmentId: "GB1",
    t: 0.52,
    initialColorIndex: 0,
    activationDelay: 0.25,
  },
  {
    id: "barrier-sw",
    label: "FINALE SW",
    linkedVesselId: "west-vessel",
    segmentId: "GB2",
    t: 0.52,
    initialColorIndex: 1,
    activationDelay: 0.45,
  },
  {
    id: "barrier-n",
    label: "FINALE TOP",
    linkedVesselId: "north-vessel",
    segmentId: "GB4",
    t: 0.5,
    initialColorIndex: 2,
    activationDelay: 0.65,
  },
  {
    id: "barrier-ne",
    label: "FINALE NE",
    linkedVesselId: "east-vessel",
    segmentId: "GB8",
    t: 0.48,
    initialColorIndex: 0,
    activationDelay: 0.85,
  },
  {
    id: "barrier-se",
    label: "FINALE SE",
    linkedVesselId: "east-vessel",
    segmentId: "GB7",
    t: 0.5,
    initialColorIndex: 1,
    activationDelay: 1.05,
  },
  {
    id: "barrier-core",
    label: "APEX CORE",
    linkedVesselId: "gate-vessel",
    segmentId: "GB11",
    t: 0.5,
    initialColorIndex: 1,
    activationDelay: 0.35,
  },
];

const LEVEL6_OBSTACLE_SPECS = [
  { id: "l6-obs-gf1", segmentId: "GF1", t: 0.26, lateralOffset: 11.5, radius: 8, kind: "crystal", isMoving: false },
  { id: "l6-obs-gf5", segmentId: "GF5", t: 0.74, lateralOffset: -11.5, radius: 8, kind: "pod", isMoving: false },
  { id: "l6-obs-gf6", segmentId: "GF6", t: 0.36, lateralOffset: 11.5, radius: 8, kind: "crystal", isMoving: false },
  { id: "l6-obs-gb10", segmentId: "GB10", t: 0.5, lateralOffset: -9.5, radius: 7.5, kind: "pod", isMoving: false },
  { id: "l6-mov-gf2", segmentId: "GF2", t: 0.32, tMin: 0.14, tMax: 0.44, speedT: 0.36, lateralAmp: 7.5, lateralFreq: 3.0, radius: 8.5, kind: "spore-hazard", isMoving: true },
  { id: "l6-mov-gf3", segmentId: "GF3", t: 0.5, tMin: 0.2, tMax: 0.8, speedT: 0.38, lateralAmp: 7.5, lateralFreq: 3.1, radius: 8.5, kind: "crystal-drone", isMoving: true },
  { id: "l6-mov-gf4", segmentId: "GF4", t: 0.74, tMin: 0.58, tMax: 0.88, speedT: 0.35, lateralAmp: 7.0, lateralFreq: 2.8, radius: 8.5, kind: "maze-sentinel", isMoving: true },
  { id: "l6-mov-gb5", segmentId: "GB5", t: 0.5, tMin: 0.18, tMax: 0.82, speedT: 0.4, lateralAmp: 5.5, lateralFreq: 3.3, radius: 8.0, kind: "maze-sentinel", isMoving: true },
  { id: "l6-mov-gb6", segmentId: "GB6", t: 0.5, tMin: 0.18, tMax: 0.82, speedT: 0.42, lateralAmp: 5.0, lateralFreq: 3.4, radius: 8.0, kind: "spore-hazard", isMoving: true },
  { id: "l6-mov-gb12", segmentId: "GB12", t: 0.5, tMin: 0.18, tMax: 0.8, speedT: 0.4, lateralAmp: 5.5, lateralFreq: 3.2, radius: 8.0, kind: "crystal-drone", isMoving: true },
];

const LEVEL6_DORMANT_SPORE_SPECS = [
  { id: "l6-spore-de1", segmentId: "GDE1", t: 0.86, kind: "deadend-cap", initialPhase: "warning", baseRadius: 7.5, bloomRadius: 11.8 },
  { id: "l6-spore-de2", segmentId: "GDE2", t: 0.86, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 7.5, bloomRadius: 11.8 },
  { id: "l6-spore-de3", segmentId: "GDE3", t: 0.84, kind: "deadend-cap", initialPhase: "warning", baseRadius: 7.5, bloomRadius: 11.5 },
  { id: "l6-spore-de4", segmentId: "GDE4", t: 0.84, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 7.5, bloomRadius: 11.5 },
  { id: "l6-spore-gb2", segmentId: "GB2", t: 0.25, kind: "cycling", initialPhase: "dormant", baseRadius: 6.5, bloomRadius: 11.2 },
  { id: "l6-spore-gb8", segmentId: "GB8", t: 0.76, kind: "cycling", initialPhase: "warning", baseRadius: 6.5, bloomRadius: 11.2 },
];

const LEVEL6_CRYSTAL_CLUSTERS = [
  { x: 244, y: 204, scale: 0.72, primary: "#22d3ee", secondary: "#818cf8", count: 4 },
  { x: 752, y: 204, scale: 0.72, primary: "#38bdf8", secondary: "#34d399", count: 4 },
  { x: 432, y: 172, scale: 0.66, primary: "#67e8f9", secondary: "#f59e0b", count: 3 },
  { x: 564, y: 172, scale: 0.66, primary: "#34d399", secondary: "#22d3ee", count: 3 },
];

const LEVEL6_GLOW_ANCHORS = [
  { x: 48, y: 422, radius: 80, color: "rgba(52, 211, 153, 0.22)", phase: 0.3 },
  { x: 952, y: 422, radius: 80, color: "rgba(34, 211, 238, 0.22)", phase: 1.5 },
  { x: 278, y: 248, radius: 86, color: "rgba(34, 211, 238, 0.18)", phase: 0.8 },
  { x: 718, y: 248, radius: 86, color: "rgba(249, 115, 22, 0.16)", phase: 2.0 },
  { x: 498, y: 256, radius: 118, color: "rgba(129, 140, 248, 0.18)", phase: 1.2 },
];

const LEVEL6_EXPLORER_TOUR = [
  { segmentId: "GF6", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "GF1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "GB1", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "GB5", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "GB7", dir: 1, pauseAtEnd: 0.4 },
  { segmentId: "GB9", dir: -1, pauseAtEnd: 0.4 },
  { segmentId: "GF5", dir: 1, pauseAtEnd: 0.8 },
];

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

function buildPipeLut(segments, samplesPerSegment = 48) {
  const samples = [];
  let totalLength = 0;
  let prev = getCubicBezierPoint(segments[0], 0);
  samples.push({ x: prev.x, y: prev.y, dist: 0, angle: 0 });

  for (const seg of segments) {
    for (let i = 1; i <= samplesPerSegment; i++) {
      const t = i / samplesPerSegment;
      const pt = getCubicBezierPoint(seg, t);
      const dx = pt.x - prev.x;
      const dy = pt.y - prev.y;
      totalLength += Math.hypot(dx, dy);
      samples.push({
        x: pt.x,
        y: pt.y,
        dist: totalLength,
        angle: Math.atan2(dy, dx),
      });
      prev = pt;
    }
  }

  return { samples, totalLength };
}

function samplePipeLut(lut, u) {
  const clamped = ((u % 1) + 1) % 1;
  const targetDist = clamped * lut.totalLength;
  return sampleLutByDistance(lut, targetDist);
}

/**
 * Samples position and tangent angle along a pathway LUT at clamped distance [0, totalLength].
 */
function sampleSegmentLut(lut, dist) {
  const targetDist = Math.max(0, Math.min(lut.totalLength, dist));
  return sampleLutByDistance(lut, targetDist);
}

function sampleLutByDistance(lut, targetDist) {
  const { samples } = lut;

  let lo = 0;
  let hi = samples.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].dist < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  const a = samples[lo];
  const b = samples[hi];
  const span = b.dist - a.dist || 1;
  const alpha = (targetDist - a.dist) / span;

  return {
    x: a.x + (b.x - a.x) * alpha,
    y: a.y + (b.y - a.y) * alpha,
    angle: b.angle,
  };
}

/**
 * Builds arc-length LUTs and node adjacency links for any pathway blueprint.
 */
function buildTrackNetworkFrom(nodes, allSegments) {
  const segmentMap = {};
  const nodeLinks = {};

  for (const node of nodes) {
    nodeLinks[node.id] = [];
  }

  for (const seg of allSegments) {
    const lut = buildPipeLut([seg], 44);
    const entry = { config: seg, lut };
    segmentMap[seg.id] = entry;

    const startSample = sampleSegmentLut(lut, 4);
    const endSample = sampleSegmentLut(lut, Math.max(0, lut.totalLength - 4));

    if (nodeLinks[seg.from]) {
      nodeLinks[seg.from].push({
        segmentId: seg.id,
        dir: 1,
        exitAngle: startSample.angle,
      });
    }
    if (nodeLinks[seg.to]) {
      nodeLinks[seg.to].push({
        segmentId: seg.id,
        dir: -1,
        exitAngle: endSample.angle + Math.PI,
      });
    }
  }

  return { segmentMap, nodeLinks };
}

function buildPathCorridorsFrom(allSegments) {
  const capsules = [];
  const steps = 24;

  for (const seg of allSegments) {
    const allowedRadius = seg.width * 0.44;
    let prev = getCubicBezierPoint(seg, 0);
    for (let i = 1; i <= steps; i++) {
      const next = getCubicBezierPoint(seg, i / steps);
      const dx = next.x - prev.x;
      const dy = next.y - prev.y;
      const lenSq = dx * dx + dy * dy;
      if (lenSq > 0.0001) {
        capsules.push({
          ax: prev.x,
          ay: prev.y,
          dx,
          dy,
          lenSq,
          radius: allowedRadius,
        });
      }
      prev = next;
    }
  }

  return capsules;
}

function buildDeadEndZonesFrom(deadEndSegments, network) {
  return deadEndSegments.map((seg) => {
    const lut = network.segmentMap[seg.id].lut;
    const mid = sampleSegmentLut(lut, lut.totalLength * 0.55);
    const tip = sampleSegmentLut(lut, lut.totalLength);
    return {
      segmentId: seg.id,
      midX: mid.x,
      midY: mid.y,
      tipX: tip.x,
      tipY: tip.y,
      radius: 36,
    };
  });
}

function compileLevelBlueprint(spec) {
  const allSegments = [
    ...spec.mainSegments,
    ...spec.branchSegments,
    ...spec.deadEndSegments,
  ];
  const network = buildTrackNetworkFrom(spec.nodes, allSegments);
  const corridors = buildPathCorridorsFrom(allSegments);
  const deadEndZones = buildDeadEndZonesFrom(spec.deadEndSegments, network);
  return {
    ...spec,
    allSegments,
    network,
    corridors,
    deadEndZones,
  };
}

function buildTrackNetwork() {
  return buildTrackNetworkFrom(NETWORK_NODES, ALL_PATHWAY_SEGMENTS);
}

const TRACK_NETWORK = buildTrackNetwork();

function buildPathCorridors() {
  return buildPathCorridorsFrom(ALL_PATHWAY_SEGMENTS);
}

const PATH_CORRIDORS = buildPathCorridors();

function buildDeadEndZones() {
  return buildDeadEndZonesFrom(DEAD_END_SEGMENTS, TRACK_NETWORK);
}

const DEAD_END_ZONES = buildDeadEndZones();

/**
 * Clamps world coordinates strictly inside the visible 1000x600 canvas margins.
 */
function clampToCanvas(x, y) {
  const { minX, maxX, minY, maxY } = GAME_CONFIG.playerBounds;
  return {
    x: Math.max(minX, Math.min(maxX, x)),
    y: Math.max(minY, Math.min(maxY, y)),
    clamped: x < minX || x > maxX || y < minY || y > maxY,
  };
}

/**
 * Restricts a candidate (x, y) position to stay within the glowing hyphae pathways
 * and junction hubs, projecting smoothly back onto the nearest path edge if outside.
 */
function constrainToHyphaePath(x, y, bp = getActiveBlueprint()) {
  let bestDistToCenter = Infinity;
  let bestClearance = Infinity;
  let bestClosestX = x;
  let bestClosestY = y;
  let bestAllowedRadius = 12;

  for (const cap of bp.corridors) {
    const t = Math.max(
      0,
      Math.min(1, ((x - cap.ax) * cap.dx + (y - cap.ay) * cap.dy) / cap.lenSq)
    );
    const cx = cap.ax + cap.dx * t;
    const cy = cap.ay + cap.dy * t;
    const dist = Math.hypot(x - cx, y - cy);
    const clearance = dist - cap.radius;

    if (clearance < bestClearance) {
      bestClearance = clearance;
      bestDistToCenter = dist;
      bestClosestX = cx;
      bestClosestY = cy;
      bestAllowedRadius = cap.radius;
    }
  }

  for (const node of bp.nodes) {
    if (node.radius <= 0) continue;
    const dist = Math.hypot(x - node.x, y - node.y);
    const allowed = node.radius + 2;
    const clearance = dist - allowed;

    if (clearance < bestClearance) {
      bestClearance = clearance;
      bestDistToCenter = dist;
      bestClosestX = node.x;
      bestClosestY = node.y;
      bestAllowedRadius = allowed;
    }
  }

  if (bestClearance <= 0.001) {
    return {
      x,
      y,
      hitBoundary: false,
      normalX: 0,
      normalY: 0,
      contactX: x,
      contactY: y,
    };
  }

  const invDist = bestDistToCenter > 0.0001 ? 1 / bestDistToCenter : 0;
  const nx = (x - bestClosestX) * invDist;
  const ny = (y - bestClosestY) * invDist;
  const clampedX = bestClosestX + nx * bestAllowedRadius;
  const clampedY = bestClosestY + ny * bestAllowedRadius;

  return {
    x: clampedX,
    y: clampedY,
    hitBoundary: true,
    normalX: nx,
    normalY: ny,
    contactX: clampedX + nx * 6,
    contactY: clampedY + ny * 6,
  };
}

/**
 * Places glowing fungal crystal obstacles along pathway shoulders and verifies
 * non-overlapping spacing against vessels, junction nodes, and the Start Gate.
 */
const OBSTACLE_SPECS = [
  { id: "obs-m1-west", segmentId: "M1", t: 0.28, lateralOffset: -13.5, radius: 7, kind: "crystal" },
  { id: "obs-m1-east", segmentId: "M1", t: 0.72, lateralOffset: 13.5, radius: 7, kind: "sporepod" },
  { id: "obs-m2-mid", segmentId: "M2", t: 0.52, lateralOffset: -13.5, radius: 7, kind: "crystal" },
  { id: "obs-m4-mid", segmentId: "M4", t: 0.5, lateralOffset: -13.5, radius: 7, kind: "sporepod" },
  { id: "obs-m5-mid", segmentId: "M5", t: 0.5, lateralOffset: 13.5, radius: 7, kind: "crystal" },
];

function createObstacles(vessels, bp = getActiveBlueprint()) {
  const obstacles = bp.obstacleSpecs.map((spec, idx) => {
    const segEntry = bp.network.segmentMap[spec.segmentId];
    const dist = segEntry.lut.totalLength * spec.t;
    const sample = sampleSegmentLut(segEntry.lut, dist);
    const perpX = -Math.sin(sample.angle);
    const perpY = Math.cos(sample.angle);
    const latOffset = spec.lateralOffset || 0;

    return {
      id: spec.id,
      segmentId: spec.segmentId,
      kind: spec.kind,
      isMoving: Boolean(spec.isMoving),
      baseT: spec.t,
      t: spec.t,
      tMin: spec.tMin !== undefined ? spec.tMin : spec.t,
      tMax: spec.tMax !== undefined ? spec.tMax : spec.t,
      dirT: idx % 2 === 0 ? 1 : -1,
      speedT: spec.speedT || 0,
      lateralOffset: latOffset,
      lateralAmp: spec.lateralAmp || 0,
      lateralFreq: spec.lateralFreq || 2.0,
      x: sample.x + perpX * latOffset,
      y: sample.y + perpY * latOffset,
      vx: 0,
      vy: 0,
      radius: spec.radius,
      hitFlash: 0,
      wobble: 0,
      cooldown: 0,
      phase: idx * 1.1,
    };
  });

  // Prevent any static overlap with vessels, junction nodes, or other static obstacles
  const anchors = [
    ...vessels.map((v) => ({ x: v.x, y: v.y, radius: v.width * 0.55 })),
    ...bp.nodes.map((n) => ({ x: n.x, y: n.y, radius: Math.max(12, n.radius) })),
  ];

  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < obstacles.length; i++) {
      const a = obstacles[i];
      if (a.isMoving) continue;
      for (let j = i + 1; j < obstacles.length; j++) {
        const b = obstacles[j];
        if (b.isMoving) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = a.radius + b.radius + 10;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.5;
          const nx = dist > 0.001 ? dx / dist : 1;
          const ny = dist > 0.001 ? dy / dist : 0;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
        }
      }
      for (const anchor of anchors) {
        const dx = a.x - anchor.x;
        const dy = a.y - anchor.y;
        const dist = Math.hypot(dx, dy);
        const minDist = a.radius + anchor.radius + 4;
        if (dist < minDist) {
          const nx = dist > 0.001 ? dx / dist : 1;
          const ny = dist > 0.001 ? dy / dist : 0;
          a.x = anchor.x + nx * minDist;
          a.y = anchor.y + ny * minDist;
        }
      }
    }
  }

  return obstacles;
}

/**
 * Phase 23: Dormant Spore Obstacles cycling through dormant -> warning -> blooming
 * inside the Level 1 dead-end spurs and terminal spore cul-de-sac caps.
 */
const DORMANT_SPORE_SPECS = [
  { id: "spore-de1-mid", segmentId: "DE1", t: 0.54, kind: "cycling", initialPhase: "dormant", baseRadius: 6.0, bloomRadius: 10.5 },
  { id: "spore-de1-cap", segmentId: "DE1", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 8.5, bloomRadius: 10.5 },
  { id: "spore-de2-mid", segmentId: "DE2", t: 0.54, kind: "cycling", initialPhase: "warning", baseRadius: 6.0, bloomRadius: 10.5 },
  { id: "spore-de2-cap", segmentId: "DE2", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 8.5, bloomRadius: 10.5 },
  { id: "spore-de3-mid", segmentId: "DE3", t: 0.54, kind: "cycling", initialPhase: "dormant", baseRadius: 6.0, bloomRadius: 10.5 },
  { id: "spore-de3-cap", segmentId: "DE3", t: 0.96, kind: "deadend-cap", initialPhase: "dormant", baseRadius: 8.5, bloomRadius: 10.5 },
];

const DORMANT_SPORE_CYCLE_CONFIG = Object.freeze({
  dormant: { duration: 3.0, next: "warning" },
  warning: { duration: 1.6, next: "blooming" },
  blooming: { duration: 2.0, next: "dormant" },
});

function createDormantSporeObstacles(bp = getActiveBlueprint()) {
  return bp.dormantSporeSpecs.map((spec, idx) => {
    const segEntry = bp.network.segmentMap[spec.segmentId];
    const dist = segEntry.lut.totalLength * spec.t;
    const sample = sampleSegmentLut(segEntry.lut, dist);
    const phaseState = spec.initialPhase || "dormant";
    const dur = DORMANT_SPORE_CYCLE_CONFIG[phaseState].duration;

    return {
      id: spec.id,
      segmentId: spec.segmentId,
      kind: spec.kind,
      x: sample.x,
      y: sample.y,
      baseRadius: spec.baseRadius,
      bloomRadius: spec.bloomRadius,
      radius: spec.baseRadius,
      cycleState: phaseState, // "dormant" | "warning" | "blooming"
      cycleTimer: dur,
      cycleDuration: dur,
      bloomProgress: phaseState === "blooming" ? 1 : 0,
      warningLevel: phaseState === "warning" ? 1 : 0,
      isPlayerNear: false,
      hitFlash: 0,
      wobble: 0,
      cooldown: 0,
      phase: idx * 0.95,
    };
  });
}

function createCollisionSparks(count) {
  const sparks = [];
  for (let i = 0; i < count; i++) {
    sparks.push({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 2,
      life: 0,
      maxLife: 0.45,
      color: PALETTE.collisionAmber,
    });
  }
  return sparks;
}

/**
 * Curated hyphae exploration loop showcasing both outer circuit and inner branches.
 */
const EXPLORER_TOUR = [
  { segmentId: "M4", dir: 1, pauseAtEnd: 1.0 },
  { segmentId: "B3", dir: 1, pauseAtEnd: 1.5 },
  { segmentId: "B2", dir: 1, pauseAtEnd: 0.7 },
  { segmentId: "M2", dir: 1, pauseAtEnd: 0.7 },
  { segmentId: "M3", dir: 1, pauseAtEnd: 1.4 },
  { segmentId: "M4", dir: 1, pauseAtEnd: 0 },
  { segmentId: "M5", dir: 1, pauseAtEnd: 0.8 },
  { segmentId: "B1", dir: 1, pauseAtEnd: 1.4 },
  { segmentId: "B4", dir: 1, pauseAtEnd: 0.7 },
  { segmentId: "M3", dir: 1, pauseAtEnd: 1.4 },
];

const LEVEL_BLUEPRINTS = {
  1: {
    id: 1,
    theme: "fungal-grove",
    nodes: NETWORK_NODES,
    mainSegments: MAIN_CIRCUIT_SEGMENTS,
    branchSegments: BRANCH_ROUTE_SEGMENTS,
    deadEndSegments: DEAD_END_SEGMENTS,
    deadEndNodes: DEAD_END_NODES,
    allSegments: ALL_PATHWAY_SEGMENTS,
    network: TRACK_NETWORK,
    corridors: PATH_CORRIDORS,
    deadEndZones: DEAD_END_ZONES,
    siphonSystems: SIPHON_SYSTEMS,
    vesselLayouts: VESSEL_LAYOUTS,
    gateLayouts: GATE_LAYOUTS,
    barrierLayouts: BARRIER_LAYOUTS,
    obstacleSpecs: OBSTACLE_SPECS,
    dormantSporeSpecs: DORMANT_SPORE_SPECS,
    glowAnchors: GLOW_ANCHORS,
    crystalClusters: [],
    explorerTour: EXPLORER_TOUR,
    startSegmentId: "M4",
    finishX: 498,
    finishY: 410,
  },
  2: compileLevelBlueprint({
    id: 2,
    theme: "crystal-cavern",
    nodes: LEVEL2_NODES,
    mainSegments: LEVEL2_MAIN_SEGMENTS,
    branchSegments: LEVEL2_BRANCH_SEGMENTS,
    deadEndSegments: LEVEL2_DEAD_END_SEGMENTS,
    deadEndNodes: LEVEL2_DEAD_END_NODES,
    siphonSystems: LEVEL2_SIPHON_SYSTEMS,
    vesselLayouts: LEVEL2_VESSEL_LAYOUTS,
    gateLayouts: LEVEL2_GATE_LAYOUTS,
    barrierLayouts: LEVEL2_BARRIER_LAYOUTS,
    obstacleSpecs: LEVEL2_OBSTACLE_SPECS,
    dormantSporeSpecs: LEVEL2_DORMANT_SPORE_SPECS,
    glowAnchors: LEVEL2_GLOW_ANCHORS,
    crystalClusters: LEVEL2_CRYSTAL_CLUSTERS,
    explorerTour: LEVEL2_EXPLORER_TOUR,
    startSegmentId: "R6",
    finishX: 498,
    finishY: 410,
  }),
  3: compileLevelBlueprint({
    id: 3,
    theme: "amber-forest",
    nodes: LEVEL3_NODES,
    mainSegments: LEVEL3_MAIN_SEGMENTS,
    branchSegments: LEVEL3_BRANCH_SEGMENTS,
    deadEndSegments: LEVEL3_DEAD_END_SEGMENTS,
    deadEndNodes: LEVEL3_DEAD_END_NODES,
    siphonSystems: LEVEL3_SIPHON_SYSTEMS,
    vesselLayouts: LEVEL3_VESSEL_LAYOUTS,
    gateLayouts: LEVEL3_GATE_LAYOUTS,
    barrierLayouts: LEVEL3_BARRIER_LAYOUTS,
    obstacleSpecs: LEVEL3_OBSTACLE_SPECS,
    dormantSporeSpecs: LEVEL3_DORMANT_SPORE_SPECS,
    glowAnchors: LEVEL3_GLOW_ANCHORS,
    crystalClusters: [],
    amberTrees: LEVEL3_AMBER_TREES,
    orangeMushrooms: LEVEL3_ORANGE_MUSHROOMS,
    explorerTour: LEVEL3_EXPLORER_TOUR,
    startSegmentId: "F6",
    finishX: 498,
    finishY: 410,
  }),
  4: compileLevelBlueprint({
    id: 4,
    theme: "cyan-maze",
    nodes: LEVEL4_NODES,
    mainSegments: LEVEL4_MAIN_SEGMENTS,
    branchSegments: LEVEL4_BRANCH_SEGMENTS,
    deadEndSegments: LEVEL4_DEAD_END_SEGMENTS,
    deadEndNodes: LEVEL4_DEAD_END_NODES,
    siphonSystems: LEVEL4_SIPHON_SYSTEMS,
    vesselLayouts: LEVEL4_VESSEL_LAYOUTS,
    gateLayouts: LEVEL4_GATE_LAYOUTS,
    barrierLayouts: LEVEL4_BARRIER_LAYOUTS,
    obstacleSpecs: LEVEL4_OBSTACLE_SPECS,
    dormantSporeSpecs: LEVEL4_DORMANT_SPORE_SPECS,
    glowAnchors: LEVEL4_GLOW_ANCHORS,
    crystalClusters: [],
    mazeMonoliths: LEVEL4_MAZE_MONOLITHS,
    explorerTour: LEVEL4_EXPLORER_TOUR,
    startSegmentId: "MZ6",
    finishX: 498,
    finishY: 410,
  }),
  5: compileLevelBlueprint({
    id: 5,
    theme: "dual-circuit",
    nodes: LEVEL5_NODES,
    mainSegments: LEVEL5_MAIN_SEGMENTS,
    branchSegments: LEVEL5_BRANCH_SEGMENTS,
    deadEndSegments: LEVEL5_DEAD_END_SEGMENTS,
    deadEndNodes: LEVEL5_DEAD_END_NODES,
    siphonSystems: LEVEL5_SIPHON_SYSTEMS,
    vesselLayouts: LEVEL5_VESSEL_LAYOUTS,
    gateLayouts: LEVEL5_GATE_LAYOUTS,
    barrierLayouts: LEVEL5_BARRIER_LAYOUTS,
    obstacleSpecs: LEVEL5_OBSTACLE_SPECS,
    dormantSporeSpecs: LEVEL5_DORMANT_SPORE_SPECS,
    glowAnchors: LEVEL5_GLOW_ANCHORS,
    crystalClusters: [],
    explorerTour: LEVEL5_EXPLORER_TOUR,
    startSegmentId: "DC6",
    finishX: 498,
    finishY: 410,
  }),
  6: compileLevelBlueprint({
    id: 6,
    theme: "grand-finale",
    nodes: LEVEL6_NODES,
    mainSegments: LEVEL6_MAIN_SEGMENTS,
    branchSegments: LEVEL6_BRANCH_SEGMENTS,
    deadEndSegments: LEVEL6_DEAD_END_SEGMENTS,
    deadEndNodes: LEVEL6_DEAD_END_NODES,
    siphonSystems: LEVEL6_SIPHON_SYSTEMS,
    vesselLayouts: LEVEL6_VESSEL_LAYOUTS,
    gateLayouts: LEVEL6_GATE_LAYOUTS,
    barrierLayouts: LEVEL6_BARRIER_LAYOUTS,
    obstacleSpecs: LEVEL6_OBSTACLE_SPECS,
    dormantSporeSpecs: LEVEL6_DORMANT_SPORE_SPECS,
    glowAnchors: LEVEL6_GLOW_ANCHORS,
    crystalClusters: LEVEL6_CRYSTAL_CLUSTERS,
    explorerTour: LEVEL6_EXPLORER_TOUR,
    startSegmentId: "GF6",
    finishX: 498,
    finishY: 410,
  }),
};

let activeBlueprintLevelId = 1;

function getBlueprintForLevel(levelId = 1) {
  return LEVEL_BLUEPRINTS[Number(levelId)] || LEVEL_BLUEPRINTS[1];
}

function getActiveBlueprint() {
  return getBlueprintForLevel(activeBlueprintLevelId);
}

/**
 * Creates the Fantasy Fungal Explorer player character placed at the Start Gate.
 */
function createFungalExplorer(bp = getActiveBlueprint()) {
  const startSegId = bp.startSegmentId || "M4";
  const startSeg = bp.network.segmentMap[startSegId];
  const startSample = sampleSegmentLut(startSeg.lut, 0);
  const trailParticles = [];
  for (let i = 0; i < 20; i++) {
    trailParticles.push({
      active: false,
      x: startSample.x,
      y: startSample.y,
      vx: 0,
      vy: 0,
      radius: 2,
      life: 0,
      maxLife: 0.75,
      isCyan: i % 2 === 0,
    });
  }

  const footstepRings = [];
  for (let i = 0; i < 8; i++) {
    footstepRings.push({
      active: false,
      x: startSample.x,
      y: startSample.y,
      radius: 2,
      alpha: 0,
      isCyan: i % 2 === 0,
    });
  }

  return {
    x: startSample.x,
    y: startSample.y,
    vx: 0,
    vy: 0,
    radius: 6,
    segmentId: startSegId,
    dist: 0,
    dir: 1,
    angle: startSample.angle,
    facing: -1,
    smoothFacing: -1,
    smoothDirX: -1,
    smoothDirY: 0,
    speed: 0,
    maxSpeed: 126,
    animState: "idle", // "idle" | "running"
    runBlend: 0,
    runCycle: 0,
    prevStrideSign: 0,
    idleTime: 0,
    tourIndex: 0,
    pauseTimer: 1.2,
    boundaryFlash: 0,
    boundaryContact: { x: startSample.x, y: startSample.y, nx: 0, ny: 0, alpha: 0 },
    collisionFlash: 0,
    collisionCount: 0,
    boostTimer: 0,
    trailSpawnTimer: 0,
    trailParticles,
    footstepRings,
  };
}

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

function traceSegmentChain(context, segments) {
  if (!segments.length) return;
  context.beginPath();
  context.moveTo(segments[0].startX, segments[0].startY);
  for (const seg of segments) {
    context.bezierCurveTo(
      seg.cp1X,
      seg.cp1Y,
      seg.cp2X,
      seg.cp2Y,
      seg.endX,
      seg.endY
    );
  }
}

/**
 * Traces the curved amphora/clepsydra transparent glass container silhouette
 * centered at (x, y) with total width and height.
 */
function traceClepsydraVesselPath(context, x, y, width, height) {
  const topY = y - height * 0.5;
  const bottomY = y + height * 0.5;
  const neckW = width * 0.28;
  const waistW = width * 0.22;
  const upperBulgeW = width * 0.48;
  const lowerBulgeW = width * 0.54;

  context.beginPath();
  // Top rim left -> right
  context.moveTo(x - neckW, topY);
  context.lineTo(x + neckW, topY);

  // Right profile: upper bulb -> waist -> lower bulb -> base
  context.bezierCurveTo(
    x + upperBulgeW,
    topY + height * 0.16,
    x + upperBulgeW,
    topY + height * 0.34,
    x + waistW,
    y - height * 0.04
  );
  context.bezierCurveTo(
    x + lowerBulgeW,
    y + height * 0.14,
    x + lowerBulgeW,
    bottomY - height * 0.12,
    x + width * 0.34,
    bottomY
  );

  // Curved glass bottom
  context.quadraticCurveTo(x, bottomY + 5, x - width * 0.34, bottomY);

  // Left profile: base -> lower bulb -> waist -> upper bulb -> top rim
  context.bezierCurveTo(
    x - lowerBulgeW,
    bottomY - height * 0.12,
    x - lowerBulgeW,
    y + height * 0.14,
    x - waistW,
    y - height * 0.04
  );
  context.bezierCurveTo(
    x - upperBulgeW,
    topY + height * 0.34,
    x - upperBulgeW,
    topY + height * 0.16,
    x - neckW,
    topY
  );

  context.closePath();
}

/**
 * Instantiates clepsydra vessel objects with measurement state, target levels,
 * smooth animated fill tracking, drips, ripples, and bubbles.
 */
function createClepsydraVessels(bp = getActiveBlueprint()) {
  const levelCfg = LEVELS.find((l) => l.id === bp.id) || LEVELS[0];
  const defaultTolerance = levelCfg.matchTolerance;
  return bp.vesselLayouts.map((cfg, idx) => {
    const isMatched = Math.abs(cfg.initialFill - cfg.targetLevel) <= defaultTolerance;
    return {
      id: cfg.id,
      label: cfg.label,
      x: cfg.x,
      y: cfg.y,
      width: cfg.width,
      height: cfg.height,
      fillLevel: cfg.initialFill,
      displayFillLevel: cfg.initialFill,
      targetLevel: cfg.targetLevel,
      tolerance: defaultTolerance,
      rateFactor: cfg.rateFactor,
      minFill: 0.16,
      maxFill: 0.92,
      fillDirection: 1,
      isMatched,
      isAligned: false,
      alignmentStatus: "pending", // "pending" | "success" | "fail"
      levelDeltaPct: Math.round((cfg.initialFill - cfg.targetLevel) * 100),
      levelDirection: isMatched ? "match" : cfg.initialFill < cfg.targetLevel ? "low" : "high",
      matchProgress: isMatched ? 1 : 0,
      matchHoldTimer: 0,
      matchBurstAlpha: 0,
      matchBurstRadius: cfg.width * 0.5,
      successFlash: 0,
      failFlash: 0,
      failShake: 0,
      isProximityTarget: false,
      surfaceRippleAlpha: 0,
      surfaceRippleWidth: 2,
      isHovered: false,
      hoverGlow: 0,
      clickPulse: 0,
      clickGlow: 0,
      phase: cfg.phase,
      dripY: cfg.y - cfg.height * 0.5 - 10 + idx * 4,
      dripProgress: idx * 0.25,
      dripStepBase: 0.095,
      dripStreak: 0,
      dripBeatFlash: 0,
      dripTimingReady: false,
      alignLockDuration: levelCfg.timedVesselAlignment ? (levelCfg.alignLockDuration || 18.0) : 0,
      alignLockTimer: 0,
      bubbles: [
        { dx: -0.18, progress: 0.15, r: 1.4, speed: 0.34, phase: 0.4 },
        { dx: 0.04, progress: 0.48, r: 1.8, speed: 0.42, phase: 1.7 },
        { dx: 0.17, progress: 0.78, r: 1.2, speed: 0.3, phase: 2.9 },
        { dx: -0.06, progress: 0.92, r: 1.5, speed: 0.38, phase: 3.6 },
      ],
    };
  });
}

/**
 * Instantiates animated sluice gate objects along the active racing circuit.
 */
function createClepsydraGates(bp = getActiveBlueprint()) {
  const levelCfg = LEVELS.find((l) => l.id === bp.id) || LEVELS[0];
  const timedChallenge = Boolean(levelCfg.timedGateChallenges);
  return bp.gateLayouts.map((cfg, idx) => {
    const segEntry = bp.network.segmentMap[cfg.segmentId];
    const dist = segEntry.lut.totalLength * cfg.t;
    const sample = sampleSegmentLut(segEntry.lut, dist);
    const segHalfWidth = (segEntry.config.width || 34) * 0.5;
    const dirX = Math.cos(sample.angle);
    const dirY = Math.sin(sample.angle);

    return {
      id: cfg.id,
      label: cfg.label,
      linkedVesselId: cfg.linkedVesselId,
      segmentId: cfg.segmentId,
      x: sample.x,
      y: sample.y,
      angle: sample.angle,
      dirX,
      dirY,
      perpX: -dirY,
      perpY: dirX,
      halfSpan: segHalfWidth + 4,
      thickness: 9,
      isOpen: false,
      isUnlocked: false,
      openProgress: 0, // 0 = closed, 1 = fully open
      openTimer: 0,
      openDuration: cfg.alignOpenDuration,
      alignOpenDuration: cfg.alignOpenDuration,
      matchOpenDuration: cfg.matchOpenDuration,
      timedChallenge,
      timedWindowDuration: cfg.timedBonusWindow || 4.2,
      timedWindowRemaining: 0,
      timedBonusPoints: cfg.timedBonusPoints || 175,
      sequenceStep: cfg.sequenceStep || 1,
      requiresGateId: cfg.requiresGateId || null,
      openReason: "locked", // "locked" | "matched" | "aligned" | "manual" | "circuit"
      closingWarning: false,
      passAwarded: false,
      playerInside: false,
      passCount: 0,
      isHovered: false,
      hoverGlow: 0,
      isProximityTarget: false,
      hitFlash: 0,
      rejectFlash: 0,
      pulseFlash: 0,
      tetherFlash: 0,
      cooldown: 0,
      phase: idx * 0.85,
    };
  });
}

/**
 * Instantiates color-coded barrier entities across inner branch routes.
 */
function createColorCodedBarriers(bp = getActiveBlueprint()) {
  return bp.barrierLayouts.map((cfg, idx) => {
    const segEntry = bp.network.segmentMap[cfg.segmentId];
    const dist = segEntry.lut.totalLength * cfg.t;
    const sample = sampleSegmentLut(segEntry.lut, dist);
    const segHalfWidth = (segEntry.config.width || 24) * 0.5;
    const dirX = Math.cos(sample.angle);
    const dirY = Math.sin(sample.angle);
    const initialMode = BARRIER_CYCLE_ORDER[cfg.initialColorIndex % BARRIER_CYCLE_ORDER.length];
    const modeSpec = BARRIER_COLOR_CONFIG[initialMode];

    return {
      id: cfg.id,
      label: cfg.label,
      linkedVesselId: cfg.linkedVesselId,
      segmentId: cfg.segmentId,
      x: sample.x,
      y: sample.y,
      angle: sample.angle,
      dirX,
      dirY,
      perpX: -dirY,
      perpY: dirX,
      halfSpan: segHalfWidth + 3,
      thickness: 8,
      initialColorIndex: cfg.initialColorIndex,
      colorIndex: cfg.initialColorIndex % BARRIER_CYCLE_ORDER.length,
      colorMode: initialMode,
      cycleTimer: modeSpec.duration,
      cycleDuration: modeSpec.duration,
      activationDelay: cfg.activationDelay,
      activationTimer: cfg.activationDelay,
      isActivated: false,
      activationProgress: 0,
      activationPulse: 0,
      shiftFlash: 0,
      hitFlash: 0,
      cooldown: 0,
      isHovered: false,
      hoverGlow: 0,
      isProximityTarget: false,
      playerInside: false,
      passAwarded: false,
      passCount: 0,
      phase: idx * 0.9,
    };
  });
}

function createSiphonState(bp = getActiveBlueprint()) {
  const levelCfg = LEVELS.find((l) => l.id === bp.id) || LEVELS[0];
  const timedMode = Boolean(levelCfg.timedSiphons);
  return bp.siphonSystems.map((sys, sysIdx) => {
    const lut = buildPipeLut(sys.segments, 48);
    const pipeDroplets = [];
    const dropletCount = 8;
    for (let i = 0; i < dropletCount; i++) {
      pipeDroplets.push({
        progress: i / dropletCount,
        size: 3.4 + (i % 3) * 0.7,
        isBlueAccent: i % 2 === 0,
      });
    }

    const readyDur = 4.8;
    const cooldownDur = 3.2;
    return {
      config: sys,
      lut,
      pipeDroplets,
      flowOffset: sysIdx * 12,
      isHovered: false,
      hoverGlow: 0,
      pulseBoost: 0,
      surgeProgress: -1,
      clickGlow: 0,
      timedMode,
      timedState: "ready", // "ready" | "cooldown"
      readyDuration: readyDur,
      cooldownDuration: cooldownDur,
      timedTimer: readyDur - sysIdx * 0.6,
      timedClicks: 0,
      nozzleDrip: {
        active: true,
        swell: sysIdx * 0.45,
        falling: false,
        y: sys.nozzle.y + 4,
        vy: 0,
      },
      ceilingDrip: {
        y: sys.ceilingStartY + sysIdx * 12,
        vy: 30,
      },
      ripples: [
        { active: false, radius: 2, alpha: 0 },
        { active: false, radius: 2, alpha: 0 },
        { active: false, radius: 2, alpha: 0 },
      ],
      bubbles: [
        { dx: -10, y: 12, r: 1.4, speed: 12, phase: 0.2 },
        { dx: 4, y: 18, r: 1.8, speed: 15, phase: 1.6 },
        { dx: 11, y: 8, r: 1.2, speed: 10, phase: 2.8 },
      ],
    };
  });
}

function createClickBursts(count) {
  const bursts = [];
  for (let i = 0; i < count; i++) {
    bursts.push({
      active: false,
      x: 0,
      y: 0,
      radius: 4,
      maxRadius: 34,
      alpha: 0,
      color: PALETTE.cyanBright,
      label: "",
      floatY: 0,
    });
  }
  return bursts;
}

function createTransferPulses(count) {
  const pulses = [];
  for (let i = 0; i < count; i++) {
    pulses.push({
      active: false,
      startX: 0,
      startY: 0,
      targetVesselId: null,
      targetX: 0,
      targetY: 0,
      progress: 0,
      speed: 2.2,
      amount: 0.08,
    });
  }
  return pulses;
}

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
 * Central game state environment initialized for Phase 09 and future phases.
 */
const initialVessels = createClepsydraVessels();

const gameState = {
  phase: "level-2-crystal-siphon-raceway",
  currentState: GAME_STATES.MENU,
  currentLevel: 1,
  score: 0,
  highScore: 0,
  progression: {
    unlockedLevels: new Set([1]),
    completedLevels: new Set(),
    justUnlockedLevel: null,
    lockNotice: "",
    lockNoticeTimer: 0,
  },
  victoryAnim: {
    active: false,
    elapsed: 0,
    rings: [],
    spores: [],
  },
  timer: {
    duration: LEVELS[0].baseDuration,
    remaining: LEVELS[0].baseDuration,
    elapsed: 0,
    isTicking: false,
  },
  dripTiming: {
    rateScale: 1.0,
    baseInterval: DRIP_TIMING_CONFIG.baseInterval,
    effectiveInterval: DRIP_TIMING_CONFIG.baseInterval,
    phase: 0,
    beatPulse: 0,
    dripCount: 0,
    inWindow: false,
    feedbackLabel: "STEADY FLOW",
    feedbackAlpha: 0,
    dialHovered: false,
    dialButtonHover: null, // "slower" | "preset" | "faster" | null
  },
  matchFeedback: {
    status: "idle", // "idle" | "success" | "failure"
    message: "",
    timer: 0,
  },
  tutorial: {
    active: true,
    stepIndex: 0,
    moved: false,
    siphoned: false,
    aligned: false,
    gatePassed: false,
    completed: false,
    rewardClaimed: false,
    completeBannerTimer: 0,
  },
  runProgress: {
    finishGateUnlocked: false,
    circuitsCompleted: 0,
    beatAlignHits: 0,
    rhythmMasterAwarded: false,
    gatesTraversed: 0,
    timedGatesCleared: 0,
    timedSiphonsTriggered: 0,
    sequenceChainsCleared: 0,
    outcome: null, // "victory" | "timeout" | null
    timeBonus: 0,
    completionBonus: 0,
  },
  environment: {
    biome: "underground-fungal-grove",
    bioluminescence: 1.0,
    pulsePhase: 0,
    particles: createGroveParticles(38),
    siphons: createSiphonState(),
    clickBursts: createClickBursts(12),
    transferPulses: createTransferPulses(12),
    collisionSparks: createCollisionSparks(24),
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
    activeBlueprintId: 1,
    player: createFungalExplorer(),
    track: {
      nodes: NETWORK_NODES,
      mainSegments: MAIN_CIRCUIT_SEGMENTS,
      branchSegments: BRANCH_ROUTE_SEGMENTS,
      deadEndNodes: DEAD_END_NODES,
      deadEndSegments: DEAD_END_SEGMENTS,
      network: TRACK_NETWORK,
      corridors: PATH_CORRIDORS,
    },
    clepsydraVessels: initialVessels,
    gates: createClepsydraGates(),
    barriers: createColorCodedBarriers(),
    obstacles: createObstacles(initialVessels),
    dormantSpores: createDormantSporeObstacles(),
    inDeadEndZone: false,
    matchedVesselsCount: 0,
    alignedVesselsCount: 0,
    openGatesCount: 0,
    activeBarriersCount: 0,
    circuitResetTimer: 0,
    spores: [],
  },
  input: {
    heldDirections: new Set(),
    pointer: {
      active: false,
      x: 500,
      y: 300,
      smoothX: 500,
      smoothY: 300,
      hoverType: null,
    },
  },
};

const domRefs = {
  overlay: null,
  screens: {},
  sectorCards: [],
  levelSelectNotice: null,
  activeSectorBadge: null,
  standbyLevelTitle: null,
  standbyLevelMeta: null,
  hudLevelValue: null,
  hudMatchValue: null,
  hudScoreValue: null,
  hudTimerValue: null,
  hudDripValue: null,
  btnDripSlower: null,
  btnDripPreset: null,
  btnDripFaster: null,
  btnRestartRun: null,
  btnPlayAgain: null,
  btnPlayAgainText: null,
  btnNextSector: null,
  btnNextSectorText: null,
  completePanel: null,
  completeEyebrow: null,
  completeTitle: null,
  completeSubtitle: null,
  completeUnlockBadge: null,
  completeScoreValue: null,
  completeHighScoreValue: null,
  completeTimeValue: null,
  completeBeatValue: null,
  completeGatesValue: null,
  engineStatusBadge: null,
  engineFpsBadge: null,
  footerHint: null,
  lastFpsText: "",
  lastMatchText: "",
  lastDripText: "",
  lastTimerText: "",
};

/**
 * Canvas Rendering System — renders the fungal grove, hyphae pathways,
 * siphon mechanism, and transparent animated clepsydra vessels.
 */
const CanvasRenderer = {
  canvas: null,
  ctx: null,
  dpr: 1,
  backgroundBuffer: null,
  backgroundBuffers: {},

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
    this.backgroundBuffers = {};
    this.backgroundBuffer = this.getBackgroundBuffer(1);
    return true;
  },

  getBackgroundBuffer(levelId = 1) {
    const bp = getBlueprintForLevel(levelId);
    const cacheKey = String(bp.id);
    if (!this.backgroundBuffers[cacheKey]) {
      this.backgroundBuffers[cacheKey] = this.buildBackgroundBuffer(bp);
    }
    this.backgroundBuffer = this.backgroundBuffers[cacheKey];
    return this.backgroundBuffers[cacheKey];
  },

  configureResolution() {
    if (!this.canvas || !this.ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, GAME_CONFIG.maxDpr);
    this.dpr = dpr;

    this.canvas.width = Math.round(GAME_CONFIG.logicalWidth * dpr);
    this.canvas.height = Math.round(GAME_CONFIG.logicalHeight * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  drawCavernBackdrop(bctx, width, height, bp = LEVEL_BLUEPRINTS[1]) {
    const isCrystal = bp.theme === "crystal-cavern";
    const isAmberForest = bp.theme === "amber-forest";
    const isCyanMaze = bp.theme === "cyan-maze";
    const isDualCircuit = bp.theme === "dual-circuit";
    const isGrandFinale = bp.theme === "grand-finale";
    const skyGrad = bctx.createLinearGradient(0, 0, 0, height);
    if (isGrandFinale) {
      skyGrad.addColorStop(0, "#040614");
      skyGrad.addColorStop(0.36, "#081929");
      skyGrad.addColorStop(0.76, "#0c2420");
      skyGrad.addColorStop(1, "#040b0e");
    } else if (isCyanMaze) {
      skyGrad.addColorStop(0, "#020b14");
      skyGrad.addColorStop(0.36, "#041a2b");
      skyGrad.addColorStop(0.76, "#052538");
      skyGrad.addColorStop(1, "#020d17");
    } else if (isCrystal) {
      skyGrad.addColorStop(0, "#030714");
      skyGrad.addColorStop(0.38, "#07152b");
      skyGrad.addColorStop(0.76, "#061b2f");
      skyGrad.addColorStop(1, "#030917");
    } else if (isAmberForest) {
      skyGrad.addColorStop(0, "#080301");
      skyGrad.addColorStop(0.36, "#160903");
      skyGrad.addColorStop(0.76, "#210e04");
      skyGrad.addColorStop(1, "#0c0502");
    } else {
      skyGrad.addColorStop(0, PALETTE.cavernTop);
      skyGrad.addColorStop(0.36, PALETTE.cavernMid);
      skyGrad.addColorStop(0.76, "#0a1912");
      skyGrad.addColorStop(1, PALETTE.cavernDeep);
    }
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
    if (isCyanMaze) {
      groveMist.addColorStop(0, "rgba(34, 211, 238, 0.16)");
      groveMist.addColorStop(0.55, "rgba(6, 182, 212, 0.09)");
      groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else if (isCrystal) {
      groveMist.addColorStop(0, "rgba(34, 211, 238, 0.14)");
      groveMist.addColorStop(0.55, "rgba(99, 102, 241, 0.09)");
      groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else if (isAmberForest) {
      groveMist.addColorStop(0, "rgba(249, 115, 22, 0.14)");
      groveMist.addColorStop(0.55, "rgba(217, 119, 6, 0.09)");
      groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else if (isGrandFinale) {
      groveMist.addColorStop(0, "rgba(129, 140, 248, 0.16)");
      groveMist.addColorStop(0.45, "rgba(34, 211, 238, 0.12)");
      groveMist.addColorStop(0.8, "rgba(52, 211, 153, 0.08)");
      groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else if (isDualCircuit) {
      groveMist.addColorStop(0, "rgba(52, 211, 153, 0.14)");
      groveMist.addColorStop(0.55, "rgba(34, 211, 238, 0.11)");
      groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else {
      groveMist.addColorStop(0, "rgba(34, 211, 238, 0.09)");
      groveMist.addColorStop(0.5, "rgba(16, 185, 129, 0.07)");
      groveMist.addColorStop(1, "rgba(0, 0, 0, 0)");
    }
    bctx.fillStyle = groveMist;
    bctx.fillRect(0, 0, width, height);

    bctx.save();
    bctx.fillStyle = isCyanMaze
      ? "#03111f"
      : isCrystal
        ? "#050d1e"
        : isAmberForest
          ? "#130702"
          : PALETTE.earthDark;
    bctx.beginPath();
    bctx.moveTo(0, 0);
    bctx.lineTo(width, 0);
    bctx.lineTo(width, 84);
    bctx.bezierCurveTo(820, 44, 660, 68, 500, 38);
    bctx.bezierCurveTo(330, 70, 170, 46, 0, 88);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = isCyanMaze
      ? "rgba(34, 211, 238, 0.1)"
      : isCrystal
        ? "rgba(103, 232, 249, 0.08)"
        : isAmberForest
          ? "rgba(251, 146, 60, 0.08)"
          : "rgba(52, 211, 153, 0.045)";
    bctx.lineWidth = 1.2;
    for (let y = 128; y < 410; y += 68) {
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.bezierCurveTo(width * 0.3, y - 12, width * 0.7, y + 10, width, y - 6);
      bctx.stroke();
    }
    bctx.restore();
  },

  drawAmberForestEnvironment(bctx, width, height, bp) {
    bctx.save();

    // Distant dark amber fungal canopy silhouettes
    const distantTrees = [
      { x: 256, topY: 164, w: 72, stemW: 10 },
      { x: 498, topY: 142, w: 86, stemW: 12 },
      { x: 742, topY: 164, w: 72, stemW: 10 },
    ];
    for (const dt of distantTrees) {
      bctx.fillStyle = "rgba(38, 16, 6, 0.78)";
      bctx.fillRect(dt.x - dt.stemW / 2, dt.topY + 10, dt.stemW, 138);

      bctx.fillStyle = "rgba(68, 26, 8, 0.82)";
      bctx.beginPath();
      bctx.ellipse(dt.x, dt.topY + 12, dt.w / 2, 19, 0, Math.PI, 0);
      bctx.closePath();
      bctx.fill();

      bctx.strokeStyle = "rgba(249, 115, 22, 0.35)";
      bctx.lineWidth = 1.2;
      bctx.stroke();
    }

    // Gnarled forest ceiling roots & amber sap veins
    const ceilingRoots = [
      { sx: 62, sy: 0, c1x: 86, c1y: 56, c2x: 44, c2y: 96, ex: 72, ey: 148, w: 8.5 },
      { sx: 212, sy: 0, c1x: 198, c1y: 42, c2x: 230, c2y: 74, ex: 216, ey: 110, w: 5.5 },
      { sx: 786, sy: 0, c1x: 800, c1y: 42, c2x: 766, c2y: 76, ex: 782, ey: 110, w: 5.5 },
      { sx: 938, sy: 0, c1x: 916, c1y: 56, c2x: 954, c2y: 98, ex: 926, ey: 150, w: 8.5 },
    ];
    for (const root of ceilingRoots) {
      bctx.beginPath();
      bctx.moveTo(root.sx, root.sy);
      bctx.bezierCurveTo(root.c1x, root.c1y, root.c2x, root.c2y, root.ex, root.ey);
      bctx.strokeStyle = "#2b1307";
      bctx.lineWidth = root.w;
      bctx.lineCap = "round";
      bctx.stroke();
    }

    // Deep umber & burnt-orange fungal forest banks
    bctx.fillStyle = "#190b04";
    bctx.beginPath();
    bctx.moveTo(0, 428);
    bctx.quadraticCurveTo(250, 390, 500, 412);
    bctx.quadraticCurveTo(750, 390, width, 428);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    const bankGrad = bctx.createLinearGradient(0, 446, 0, height);
    bankGrad.addColorStop(0, "#2f1608");
    bankGrad.addColorStop(1, "#120703");
    bctx.fillStyle = bankGrad;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = "#f97316";
    bctx.lineWidth = 3.2;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.stroke();

    for (const sys of bp.siphonSystems) {
      bctx.strokeStyle = "rgba(251, 146, 60, 0.32)";
      bctx.lineWidth = 1.8;
      bctx.beginPath();
      bctx.moveTo(sys.ceilingDropX - 24, 0);
      bctx.quadraticCurveTo(sys.ceilingDropX - 8, 28, sys.ceilingDropX, sys.ceilingStartY);
      bctx.stroke();
    }

    bctx.restore();
  },

  drawCyanMazeEnvironment(bctx, width, height, bp = LEVEL_BLUEPRINTS[4]) {
    bctx.save();

    // Subtle subterranean labyrinth lattice grid
    bctx.strokeStyle = "rgba(34, 211, 238, 0.055)";
    bctx.lineWidth = 1;
    for (let x = 40; x < width; x += 64) {
      bctx.beginPath();
      bctx.moveTo(x, 48);
      bctx.lineTo(x, 448);
      bctx.stroke();
    }
    for (let y = 76; y < 440; y += 54) {
      bctx.beginPath();
      bctx.moveTo(0, y);
      bctx.lineTo(width, y);
      bctx.stroke();
    }

    // Distant subterranean cyan stone arches & conduits
    const mazeArches = [
      { x: 205, topY: 96, w: 96, h: 280 },
      { x: 500, topY: 72, w: 126, h: 310 },
      { x: 795, topY: 96, w: 96, h: 280 },
    ];
    for (const arch of mazeArches) {
      bctx.strokeStyle = "rgba(6, 182, 212, 0.14)";
      bctx.lineWidth = 8;
      bctx.beginPath();
      bctx.moveTo(arch.x - arch.w * 0.5, arch.topY + arch.h);
      bctx.lineTo(arch.x - arch.w * 0.5, arch.topY + 34);
      bctx.quadraticCurveTo(arch.x, arch.topY - 12, arch.x + arch.w * 0.5, arch.topY + 34);
      bctx.lineTo(arch.x + arch.w * 0.5, arch.topY + arch.h);
      bctx.stroke();
    }

    // Glowing cyan monolith dividers separating maze corridors
    for (const mono of bp.mazeMonoliths || []) {
      const mGrad = bctx.createLinearGradient(mono.x - mono.w * 0.5, mono.y - mono.h * 0.5, mono.x + mono.w * 0.5, mono.y + mono.h * 0.5);
      mGrad.addColorStop(0, "rgba(14, 116, 144, 0.72)");
      mGrad.addColorStop(0.55, "rgba(8, 51, 68, 0.88)");
      mGrad.addColorStop(1, "rgba(3, 18, 30, 0.94)");

      bctx.fillStyle = mGrad;
      bctx.strokeStyle = mono.accent || "#22d3ee";
      bctx.lineWidth = 1.6;
      bctx.beginPath();
      bctx.roundRect(mono.x - mono.w * 0.5, mono.y - mono.h * 0.5, mono.w, mono.h, 6);
      bctx.fill();
      bctx.stroke();

      // Inner rune slit
      bctx.strokeStyle = "rgba(165, 243, 252, 0.65)";
      bctx.lineWidth = 1.3;
      bctx.beginPath();
      bctx.moveTo(mono.x, mono.y - mono.h * 0.28);
      bctx.lineTo(mono.x, mono.y + mono.h * 0.28);
      bctx.stroke();
    }

    // Deep slate floor shelf & bright cyan ridge
    bctx.fillStyle = "#062134";
    bctx.beginPath();
    bctx.moveTo(0, 428);
    bctx.quadraticCurveTo(250, 392, 500, 412);
    bctx.quadraticCurveTo(750, 392, width, 428);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    const bankGrad = bctx.createLinearGradient(0, 446, 0, height);
    bankGrad.addColorStop(0, "#083344");
    bankGrad.addColorStop(1, "#020e18");
    bctx.fillStyle = bankGrad;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = "#22d3ee";
    bctx.lineWidth = 3.2;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.stroke();

    for (const sys of bp.siphonSystems) {
      bctx.strokeStyle = "rgba(34, 211, 238, 0.38)";
      bctx.lineWidth = 1.8;
      bctx.beginPath();
      bctx.moveTo(sys.ceilingDropX - 24, 0);
      bctx.quadraticCurveTo(sys.ceilingDropX - 8, 28, sys.ceilingDropX, sys.ceilingStartY);
      bctx.stroke();
    }

    bctx.restore();
  },

  drawCrystalCluster(bctx, cluster) {
    const { x, y, scale, primary, secondary, count } = cluster;
    bctx.save();
    bctx.translate(x, y);
    bctx.scale(scale, scale);

    const pool = bctx.createRadialGradient(0, -10, 4, 0, -10, 56);
    pool.addColorStop(0, "rgba(34, 211, 238, 0.24)");
    pool.addColorStop(0.6, "rgba(129, 140, 248, 0.12)");
    pool.addColorStop(1, "rgba(0, 0, 0, 0)");
    bctx.fillStyle = pool;
    bctx.beginPath();
    bctx.arc(0, -10, 56, 0, Math.PI * 2);
    bctx.fill();

    const shards = [
      { dx: 0, h: 66, w: 15, tilt: 0, col: primary },
      { dx: -15, h: 46, w: 11, tilt: -0.28, col: secondary },
      { dx: 15, h: 48, w: 11, tilt: 0.26, col: primary },
      { dx: -26, h: 30, w: 8, tilt: -0.45, col: primary },
      { dx: 26, h: 32, w: 8, tilt: 0.44, col: secondary },
    ];

    for (let i = 0; i < Math.min(count, shards.length); i++) {
      const sh = shards[i];
      bctx.save();
      bctx.translate(sh.dx, 0);
      bctx.rotate(sh.tilt);

      const shardGrad = bctx.createLinearGradient(-sh.w, -sh.h, sh.w, 6);
      shardGrad.addColorStop(0, "#e0f2fe");
      shardGrad.addColorStop(0.35, sh.col);
      shardGrad.addColorStop(1, "rgba(12, 34, 68, 0.92)");

      bctx.fillStyle = shardGrad;
      bctx.strokeStyle = "#bae6fd";
      bctx.lineWidth = 1.25;
      bctx.beginPath();
      bctx.moveTo(0, -sh.h);
      bctx.lineTo(sh.w * 0.72, -sh.h * 0.34);
      bctx.lineTo(sh.w * 0.56, 4);
      bctx.lineTo(-sh.w * 0.56, 4);
      bctx.lineTo(-sh.w * 0.72, -sh.h * 0.34);
      bctx.closePath();
      bctx.fill();
      bctx.stroke();

      // Facet highlight ridge
      bctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.moveTo(0, -sh.h);
      bctx.lineTo(sh.w * 0.08, 3);
      bctx.stroke();
      bctx.restore();
    }

    bctx.fillStyle = "#081426";
    bctx.beginPath();
    bctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2);
    bctx.fill();
    bctx.restore();
  },

  drawCrystalCavernEnvironment(bctx, width, height, bp) {
    bctx.save();

    // Distant illuminated crystalline spire arches
    const spires = [
      { x: 260, baseY: 420, h: 175, w: 32, col: "rgba(34, 211, 238, 0.14)" },
      { x: 498, baseY: 410, h: 215, w: 42, col: "rgba(129, 140, 248, 0.14)" },
      { x: 740, baseY: 420, h: 175, w: 32, col: "rgba(56, 189, 248, 0.14)" },
    ];
    for (const sp of spires) {
      bctx.fillStyle = sp.col;
      bctx.beginPath();
      bctx.moveTo(sp.x, sp.baseY - sp.h);
      bctx.lineTo(sp.x + sp.w, sp.baseY);
      bctx.lineTo(sp.x - sp.w, sp.baseY);
      bctx.closePath();
      bctx.fill();
    }

    // Hanging ceiling crystal stalactites
    const stalactites = [
      { x: 56, h: 86, w: 15, col: "#22d3ee" },
      { x: 164, h: 64, w: 12, col: "#818cf8" },
      { x: 344, h: 52, w: 10, col: "#38bdf8" },
      { x: 656, h: 52, w: 10, col: "#38bdf8" },
      { x: 836, h: 64, w: 12, col: "#818cf8" },
      { x: 944, h: 88, w: 15, col: "#22d3ee" },
    ];
    for (const st of stalactites) {
      bctx.fillStyle = "rgba(12, 42, 74, 0.78)";
      bctx.strokeStyle = st.col;
      bctx.lineWidth = 1.1;
      bctx.beginPath();
      bctx.moveTo(st.x - st.w, 0);
      bctx.lineTo(st.x + st.w, 0);
      bctx.lineTo(st.x + st.w * 0.4, st.h * 0.52);
      bctx.lineTo(st.x, st.h);
      bctx.lineTo(st.x - st.w * 0.4, st.h * 0.52);
      bctx.closePath();
      bctx.fill();
      bctx.stroke();
    }

    // Lower crystalline shelf banks
    bctx.fillStyle = "#061529";
    bctx.beginPath();
    bctx.moveTo(0, 428);
    bctx.quadraticCurveTo(250, 392, 500, 412);
    bctx.quadraticCurveTo(750, 392, width, 428);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    const bankGrad = bctx.createLinearGradient(0, 446, 0, height);
    bankGrad.addColorStop(0, "#0b223d");
    bankGrad.addColorStop(1, "#040c1a");
    bctx.fillStyle = bankGrad;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = "#38bdf8";
    bctx.lineWidth = 3;
    bctx.beginPath();
    bctx.moveTo(0, 456);
    bctx.bezierCurveTo(190, 434, 340, 468, 500, 474);
    bctx.bezierCurveTo(660, 468, 810, 434, width, 456);
    bctx.stroke();

    // Luminous crystal veins feeding ceiling siphons
    for (const sys of bp.siphonSystems) {
      bctx.strokeStyle = "rgba(103, 232, 249, 0.34)";
      bctx.lineWidth = 1.8;
      bctx.beginPath();
      bctx.moveTo(sys.ceilingDropX - 24, 0);
      bctx.quadraticCurveTo(sys.ceilingDropX - 8, 28, sys.ceilingDropX, sys.ceilingStartY);
      bctx.stroke();
    }

    bctx.restore();

    for (const cluster of bp.crystalClusters || []) {
      this.drawCrystalCluster(bctx, cluster);
    }
  },

  drawDistantGrove(bctx, width, height) {
    bctx.save();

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

    bctx.fillStyle = PALETTE.mossDeep;
    bctx.beginPath();
    bctx.moveTo(0, 428);
    bctx.quadraticCurveTo(250, 390, 500, 412);
    bctx.quadraticCurveTo(750, 390, width, 428);
    bctx.lineTo(width, height);
    bctx.lineTo(0, height);
    bctx.closePath();
    bctx.fill();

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

  drawHyphaeNetworkPathways(bctx, bp = LEVEL_BLUEPRINTS[1]) {
    const isCrystal = bp.theme === "crystal-cavern";
    const isAmberForest = bp.theme === "amber-forest";
    const isCyanMaze = bp.theme === "cyan-maze";
    const segments = bp.allSegments;
    const nodes = bp.nodes;
    bctx.save();
    bctx.lineCap = "round";
    bctx.lineJoin = "round";

    for (const seg of segments) {
      traceCurve(bctx, seg);
      bctx.strokeStyle = isCyanMaze
        ? "#062336"
        : isCrystal
          ? "#0a1c34"
          : isAmberForest
            ? "#2d1407"
            : PALETTE.earthMid;
      bctx.lineWidth = seg.width + 24;
      bctx.stroke();

      bctx.strokeStyle = isCyanMaze
        ? "#0b3b54"
        : isCrystal
          ? "#102d4d"
          : isAmberForest
            ? "#472009"
            : PALETTE.mossMid;
      bctx.lineWidth = seg.width + 16;
      bctx.stroke();
    }

    for (const seg of segments) {
      traceCurve(bctx, seg);
      bctx.strokeStyle = seg.tone === "maze-decoy"
        ? "rgba(6, 182, 212, 0.2)"
        : seg.isDeadEnd
          ? "rgba(245, 158, 11, 0.16)"
          : seg.tone === "maze-electric"
            ? "rgba(103, 232, 249, 0.22)"
            : seg.tone === "maze-cyan"
              ? "rgba(34, 211, 238, 0.2)"
              : seg.tone === "orange"
                ? "rgba(249, 115, 22, 0.2)"
                : seg.tone === "amber-trail"
                  ? "rgba(251, 191, 36, 0.18)"
                  : seg.tone === "crystal"
                    ? "rgba(129, 140, 248, 0.2)"
                    : seg.tone === "cyan"
                      ? "rgba(34, 211, 238, 0.18)"
                      : "rgba(74, 222, 128, 0.16)";
      bctx.lineWidth = seg.width + 12;
      bctx.stroke();
    }

    for (const seg of segments) {
      traceCurve(bctx, seg);
      bctx.strokeStyle = seg.tone === "maze-decoy"
        ? "rgba(34, 211, 238, 0.72)"
        : seg.isDeadEnd
          ? "rgba(245, 158, 11, 0.62)"
          : seg.tone === "maze-electric"
            ? "rgba(103, 232, 249, 0.9)"
            : seg.tone === "maze-cyan"
              ? "rgba(34, 211, 238, 0.86)"
              : seg.tone === "orange"
                ? "rgba(249, 115, 22, 0.86)"
                : seg.tone === "amber-trail"
                  ? "rgba(251, 191, 36, 0.82)"
                  : seg.tone === "crystal"
                    ? "rgba(129, 140, 248, 0.84)"
                    : seg.tone === "cyan"
                      ? "rgba(34, 211, 238, 0.82)"
                      : "rgba(74, 222, 128, 0.8)";
      bctx.lineWidth = seg.width + 5;
      bctx.stroke();
    }

    for (const seg of segments) {
      traceCurve(bctx, seg);
      bctx.strokeStyle = isCyanMaze
        ? "#031624"
        : isCrystal
          ? "#061124"
          : isAmberForest
            ? "#190a04"
            : PALETTE.roadbedDark;
      bctx.lineWidth = seg.width - 2;
      bctx.stroke();
    }

    for (const seg of segments) {
      traceCurve(bctx, seg);

      bctx.save();
      bctx.setLineDash(seg.isDeadEnd ? [10, 8] : [22, 10, 8, 12]);
      bctx.strokeStyle = seg.tone === "maze-decoy"
        ? "rgba(45, 212, 191, 0.2)"
        : seg.isDeadEnd
          ? "rgba(251, 191, 36, 0.2)"
          : seg.tone === "maze-electric"
            ? "rgba(165, 243, 252, 0.22)"
            : seg.tone === "maze-cyan"
              ? "rgba(34, 211, 238, 0.2)"
              : seg.tone === "orange"
                ? "rgba(251, 146, 60, 0.2)"
                : seg.tone === "amber-trail"
                  ? "rgba(253, 224, 71, 0.16)"
                  : seg.tone === "crystal"
                    ? "rgba(165, 180, 252, 0.22)"
                    : seg.tone === "cyan"
                      ? "rgba(103, 232, 249, 0.16)"
                      : "rgba(110, 231, 183, 0.16)";
      bctx.lineWidth = seg.width * 0.44;
      bctx.stroke();

      bctx.setLineDash(seg.isDeadEnd ? [6, 8] : [12, 16]);
      bctx.strokeStyle = seg.tone === "maze-decoy"
        ? "rgba(103, 232, 249, 0.4)"
        : seg.isDeadEnd
          ? "rgba(251, 191, 36, 0.46)"
          : seg.tone === "maze-electric"
            ? "rgba(207, 250, 254, 0.44)"
            : seg.tone === "maze-cyan"
              ? "rgba(103, 232, 249, 0.4)"
              : seg.tone === "orange"
                ? "rgba(253, 186, 116, 0.38)"
                : seg.tone === "amber-trail"
                  ? "rgba(253, 230, 138, 0.36)"
                  : seg.tone === "crystal"
                    ? "rgba(196, 181, 253, 0.4)"
                    : seg.tone === "cyan"
                      ? "rgba(165, 243, 252, 0.34)"
                      : "rgba(167, 243, 208, 0.34)";
      bctx.lineWidth = 2;
      bctx.stroke();
      bctx.restore();

      const steps = seg.width > 28 ? 14 : 10;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const pt = getCubicBezierPoint(seg, t);
        const offsetSide = i % 2 === 0 ? 1 : -1;
        const spread = seg.width * 0.24 * offsetSide;

        bctx.beginPath();
        bctx.arc(pt.x + spread * 0.35, pt.y + spread * 0.45, 1.7, 0, Math.PI * 2);
        bctx.fillStyle = seg.tone === "maze-decoy"
          ? "rgba(103, 232, 249, 0.34)"
          : seg.isDeadEnd
            ? "rgba(251, 191, 36, 0.32)"
            : seg.tone === "maze-cyan" || seg.tone === "maze-electric"
              ? (i % 2 === 0 ? "rgba(34, 211, 238, 0.4)" : "rgba(165, 243, 252, 0.38)")
              : seg.tone === "orange" || seg.tone === "amber-trail"
                ? (i % 2 === 0 ? "rgba(249, 115, 22, 0.38)" : "rgba(251, 191, 36, 0.34)")
                : seg.tone === "crystal"
                  ? (i % 2 === 0 ? "rgba(165, 180, 252, 0.38)" : "rgba(56, 189, 248, 0.36)")
                  : (i + (seg.tone === "cyan" ? 0 : 1)) % 2 === 0
                    ? "rgba(34, 211, 238, 0.3)"
                    : "rgba(74, 222, 128, 0.3)";
        bctx.fill();
      }
    }

    for (const node of nodes) {
      bctx.beginPath();
      bctx.arc(node.x, node.y, node.radius + 3, 0, Math.PI * 2);
      bctx.fillStyle = isCyanMaze
        ? "#031624"
        : isCrystal
          ? "#061124"
          : isAmberForest
            ? "#190a04"
            : PALETTE.roadbedDark;
      bctx.fill();

      bctx.beginPath();
      bctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      bctx.strokeStyle = node.color;
      bctx.lineWidth = 2.4;
      bctx.stroke();

      if (node.isDeadEnd && node.radius > 0) {
        bctx.save();
        bctx.strokeStyle = "rgba(251, 113, 133, 0.65)";
        bctx.lineWidth = 1.6;
        bctx.beginPath();
        bctx.moveTo(node.x - 6, node.y - 6);
        bctx.lineTo(node.x + 6, node.y + 6);
        bctx.moveTo(node.x + 6, node.y - 6);
        bctx.lineTo(node.x - 6, node.y + 6);
        bctx.stroke();
        bctx.restore();
      } else {
        bctx.beginPath();
        bctx.arc(node.x, node.y, node.radius * 0.52, 0, Math.PI * 2);
        bctx.fillStyle = isCyanMaze
          ? "rgba(8, 51, 68, 0.9)"
          : isCrystal
            ? "rgba(12, 42, 74, 0.88)"
            : isAmberForest
              ? "rgba(64, 24, 8, 0.88)"
              : "rgba(16, 48, 38, 0.85)";
        bctx.fill();
        bctx.strokeStyle = isAmberForest ? "rgba(253, 186, 116, 0.55)" : "rgba(165, 243, 252, 0.5)";
        bctx.lineWidth = 1.2;
        bctx.stroke();

        bctx.beginPath();
        bctx.arc(node.x, node.y, 3.6, 0, Math.PI * 2);
        bctx.fillStyle = node.color;
        bctx.fill();
      }
    }

    const gateX = bp.finishX || 498;
    const gateY = bp.finishY || 410;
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

  drawFungalTree(bctx, tree, isAmberForest = false) {
    const { x, baseY, height, trunkWidth, lean, capW, capH, accent, secondary } = tree;
    const topX = x + lean;
    const topY = baseY - height;

    bctx.save();

    bctx.fillStyle = isAmberForest ? "#241006" : PALETTE.barkDark;
    bctx.beginPath();
    bctx.moveTo(x - trunkWidth * 1.25, baseY + 10);
    bctx.quadraticCurveTo(x - trunkWidth * 0.52, baseY - 24, topX - trunkWidth * 0.34, topY + 10);
    bctx.lineTo(topX + trunkWidth * 0.34, topY + 10);
    bctx.quadraticCurveTo(x + trunkWidth * 0.52, baseY - 24, x + trunkWidth * 1.25, baseY + 10);
    bctx.closePath();
    bctx.fill();

    bctx.strokeStyle = isAmberForest ? "#78350f" : PALETTE.barkHighlight;
    bctx.lineWidth = Math.max(2, trunkWidth * 0.16);
    bctx.beginPath();
    bctx.moveTo(x - trunkWidth * 0.18, baseY);
    bctx.quadraticCurveTo(x + lean * 0.35, baseY - height * 0.5, topX - trunkWidth * 0.1, topY + 18);
    bctx.stroke();

    bctx.strokeStyle = isAmberForest ? "#d97706" : PALETTE.mossBright;
    bctx.lineWidth = Math.max(1.8, trunkWidth * 0.12);
    bctx.beginPath();
    bctx.moveTo(x + trunkWidth * 0.2, baseY - 10);
    bctx.quadraticCurveTo(x + trunkWidth * 0.16, baseY - height * 0.4, topX + trunkWidth * 0.1, topY + 30);
    bctx.stroke();

    bctx.fillStyle = isAmberForest ? "#2d1205" : "#081c17";
    bctx.beginPath();
    bctx.ellipse(topX, topY + 7, capW * 0.48, capH * 0.32, 0, 0, Math.PI * 2);
    bctx.fill();

    bctx.strokeStyle = accent;
    bctx.globalAlpha = isAmberForest ? 0.62 : 0.48;
    bctx.lineWidth = 1.2;
    for (let i = -4; i <= 4; i++) {
      bctx.beginPath();
      bctx.moveTo(topX, topY + 5);
      bctx.lineTo(topX + (i / 4) * (capW * 0.44), topY + 11 + Math.abs(i) * 0.5);
      bctx.stroke();
    }
    bctx.globalAlpha = 1;

    const capGrad = bctx.createLinearGradient(topX, topY - capH, topX, topY + 12);
    if (isAmberForest) {
      capGrad.addColorStop(0, "#7c2d12");
      capGrad.addColorStop(0.65, "#431407");
      capGrad.addColorStop(1, "#1c0a04");
    } else {
      capGrad.addColorStop(0, PALETTE.canopyMid);
      capGrad.addColorStop(0.65, PALETTE.canopyDark);
      capGrad.addColorStop(1, "#1e160f");
    }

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
      { dx: -0.28, dy: -0.28, r: 3.4, color: accent },
      { dx: -0.1, dy: -0.4, r: 2.6, color: secondary },
      { dx: 0.14, dy: -0.34, r: 3.6, color: accent },
      { dx: 0.3, dy: -0.22, r: 2.5, color: secondary },
    ];
    for (const spot of spots) {
      bctx.beginPath();
      bctx.arc(topX + spot.dx * capW, topY + spot.dy * capH, spot.r, 0, Math.PI * 2);
      bctx.fillStyle = spot.color;
      bctx.globalAlpha = 0.82;
      bctx.fill();
    }

    bctx.restore();
  },

  drawGlowingMushroomCluster(bctx, cluster, isAmberForest = false) {
    bctx.save();

    for (const item of cluster.items) {
      const baseX = cluster.x + item.dx;
      const baseY = cluster.y + item.dy;
      const capX = baseX + item.bend;
      const capY = baseY - item.h;

      const pool = bctx.createRadialGradient(baseX, baseY, 2, baseX, baseY, item.w * (isAmberForest ? 1.1 : 0.85));
      pool.addColorStop(0, item.glow || (isAmberForest ? "rgba(249, 115, 22, 0.32)" : "rgba(34, 211, 238, 0.16)"));
      pool.addColorStop(1, "rgba(0, 0, 0, 0)");
      bctx.fillStyle = pool;
      bctx.beginPath();
      bctx.arc(baseX, baseY, item.w * (isAmberForest ? 1.1 : 0.85), 0, Math.PI * 2);
      bctx.fill();

      bctx.strokeStyle = isAmberForest ? "#fed7aa" : "#b8d8ce";
      bctx.lineWidth = Math.max(2.2, item.w * 0.14);
      bctx.lineCap = "round";
      bctx.beginPath();
      bctx.moveTo(baseX, baseY);
      bctx.quadraticCurveTo(baseX - item.bend * 0.35, baseY - item.h * 0.52, capX, capY);
      bctx.stroke();

      bctx.fillStyle = isAmberForest ? "#581c0c" : PALETTE.canopyDark;
      bctx.strokeStyle = item.color;
      bctx.lineWidth = 1.9;
      bctx.beginPath();
      bctx.ellipse(capX, capY, item.w * 0.5, item.w * 0.28, 0, Math.PI, 0);
      bctx.quadraticCurveTo(capX, capY + 5, capX - item.w * 0.5, capY);
      bctx.closePath();
      bctx.fill();
      bctx.stroke();

      bctx.beginPath();
      bctx.arc(capX - item.w * 0.1, capY - item.w * 0.12, item.w * 0.08, 0, Math.PI * 2);
      bctx.fillStyle = isAmberForest ? "#fef08a" : item.color;
      bctx.fill();
    }

    bctx.restore();
  },

  drawSiphonCasings(bctx, bp = LEVEL_BLUEPRINTS[1]) {
    bctx.save();
    bctx.lineCap = "round";
    bctx.lineJoin = "round";

    for (const sys of bp.siphonSystems) {
      traceSegmentChain(bctx, sys.segments);
      bctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
      bctx.lineWidth = 22;
      bctx.stroke();

      traceSegmentChain(bctx, sys.segments);
      bctx.strokeStyle = PALETTE.pipeGlass;
      bctx.lineWidth = 14;
      bctx.stroke();

      traceSegmentChain(bctx, sys.segments);
      bctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
      bctx.lineWidth = 14.5;
      bctx.stroke();

      traceSegmentChain(bctx, sys.segments);
      bctx.strokeStyle = "rgba(6, 22, 36, 0.92)";
      bctx.lineWidth = 10.5;
      bctx.stroke();

      bctx.save();
      bctx.translate(-2, -1);
      traceSegmentChain(bctx, sys.segments);
      bctx.strokeStyle = "rgba(186, 230, 253, 0.24)";
      bctx.lineWidth = 2;
      bctx.stroke();
      bctx.restore();

      const { funnel, joint, nozzle, basin } = sys;
      bctx.fillStyle = "rgba(8, 30, 46, 0.86)";
      bctx.strokeStyle = PALETTE.waterSky;
      bctx.lineWidth = 1.8;
      bctx.beginPath();
      bctx.moveTo(funnel.x - funnel.width * 0.5, funnel.y);
      bctx.lineTo(funnel.x + funnel.width * 0.5, funnel.y);
      bctx.lineTo(funnel.x + 7, funnel.y + funnel.height);
      bctx.lineTo(funnel.x - 7, funnel.y + funnel.height);
      bctx.closePath();
      bctx.fill();
      bctx.stroke();

      const collars = [
        { x: funnel.x, y: funnel.y + funnel.height },
        { x: joint.x, y: joint.y },
        { x: nozzle.x, y: nozzle.y - 2 },
      ];
      for (const c of collars) {
        bctx.fillStyle = "#173c4d";
        bctx.strokeStyle = PALETTE.cyanBright;
        bctx.lineWidth = 1.4;
        bctx.beginPath();
        bctx.ellipse(c.x, c.y, 9, 4, 0, 0, Math.PI * 2);
        bctx.fill();
        bctx.stroke();
      }

      const bx = basin.x - basin.width * 0.5;
      const by = basin.y;
      bctx.fillStyle = "rgba(7, 22, 36, 0.82)";
      bctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
      bctx.lineWidth = 1.8;
      bctx.beginPath();
      bctx.moveTo(bx, by);
      bctx.lineTo(bx + 5, by + basin.height);
      bctx.quadraticCurveTo(basin.x, by + basin.height + 6, bx + basin.width - 5, by + basin.height);
      bctx.lineTo(bx + basin.width, by);
      bctx.stroke();
      bctx.fill();

      bctx.beginPath();
      bctx.ellipse(basin.x, by, basin.width * 0.5, 5, 0, 0, Math.PI * 2);
      bctx.strokeStyle = PALETTE.cyanBright;
      bctx.lineWidth = 1.4;
      bctx.stroke();
    }

    bctx.restore();
  },

  buildBackgroundBuffer(bp = LEVEL_BLUEPRINTS[1]) {
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const buffer = document.createElement("canvas");
    buffer.width = logicalWidth;
    buffer.height = logicalHeight;

    const bctx = buffer.getContext("2d");
    if (!bctx) return null;

    this.drawCavernBackdrop(bctx, logicalWidth, logicalHeight, bp);
    if (bp.theme === "cyan-maze") {
      this.drawCyanMazeEnvironment(bctx, logicalWidth, logicalHeight, bp);
      this.drawHyphaeNetworkPathways(bctx, bp);
      this.drawSiphonCasings(bctx, bp);
    } else if (bp.theme === "crystal-cavern") {
      this.drawCrystalCavernEnvironment(bctx, logicalWidth, logicalHeight, bp);
      this.drawHyphaeNetworkPathways(bctx, bp);
      this.drawSiphonCasings(bctx, bp);
    } else if (bp.theme === "amber-forest") {
      this.drawAmberForestEnvironment(bctx, logicalWidth, logicalHeight, bp);
      this.drawHyphaeNetworkPathways(bctx, bp);

      for (const tree of bp.amberTrees || []) {
        this.drawFungalTree(bctx, tree, true);
      }
      for (const cluster of bp.orangeMushrooms || []) {
        this.drawGlowingMushroomCluster(bctx, cluster, true);
      }

      this.drawSiphonCasings(bctx, bp);
    } else if (bp.theme === "grand-finale") {
      this.drawDistantGrove(bctx, logicalWidth, logicalHeight);
      this.drawOrganicRoots(bctx);
      this.drawHyphaeNetworkPathways(bctx, bp);

      for (const tree of FUNGAL_TREES) {
        this.drawFungalTree(bctx, tree);
      }

      for (const cluster of MUSHROOM_CLUSTERS) {
        this.drawGlowingMushroomCluster(bctx, cluster);
      }

      for (const crystal of bp.crystalClusters || []) {
        this.drawCrystalCluster(bctx, crystal);
      }

      this.drawSiphonCasings(bctx, bp);
    } else {
      this.drawDistantGrove(bctx, logicalWidth, logicalHeight);
      this.drawOrganicRoots(bctx);
      this.drawHyphaeNetworkPathways(bctx, bp);

      for (const tree of FUNGAL_TREES) {
        this.drawFungalTree(bctx, tree);
      }

      for (const cluster of MUSHROOM_CLUSTERS) {
        this.drawGlowingMushroomCluster(bctx, cluster);
      }

      this.drawSiphonCasings(bctx, bp);
    }

    return buffer;
  },

  clear() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, GAME_CONFIG.logicalWidth, GAME_CONFIG.logicalHeight);
  },

  drawWaterDroplet(ctx, x, y, radius, angle, isBlueAccent) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.beginPath();
    ctx.arc(0, 0, radius * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = isBlueAccent
      ? "rgba(59, 130, 246, 0.28)"
      : "rgba(34, 211, 238, 0.28)";
    ctx.fill();

    const grad = ctx.createLinearGradient(-radius * 1.6, 0, radius * 1.4, 0);
    grad.addColorStop(0, PALETTE.waterBlue);
    grad.addColorStop(0.55, PALETTE.waterSky);
    grad.addColorStop(1, PALETTE.waterMist);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(radius * 1.45, 0);
    ctx.bezierCurveTo(radius * 0.4, -radius * 0.95, -radius * 1.3, -radius * 0.75, -radius * 1.65, 0);
    ctx.bezierCurveTo(-radius * 1.3, radius * 0.75, radius * 0.4, radius * 0.95, radius * 1.45, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(radius * 0.45, -radius * 0.24, radius * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.restore();
  },

  /**
   * Renders all Clepsydra Vessel objects with transparent glass bodies,
   * dynamic cyan/blue water filling, water-level indicators, target level markers,
   * and matching level detection feedback.
   */
  renderClepsydraVessels(state) {
    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;

    const dripState = state.dripTiming;
    const inBeatWindow = dripState.inWindow;

    for (const vessel of state.entities.clepsydraVessels) {
      const {
        x,
        y,
        width,
        height,
        fillLevel,
        displayFillLevel,
        targetLevel,
        tolerance,
        fillDirection,
        rateFactor,
        dripStepBase,
        isMatched,
        isAligned,
        matchProgress,
        matchBurstAlpha,
        matchBurstRadius,
        successFlash,
        failFlash,
        failShake,
        isProximityTarget,
        levelDeltaPct,
        levelDirection,
        dripBeatFlash,
        dripTimingReady,
        dripProgress,
        surfaceRippleAlpha,
        surfaceRippleWidth,
        isHovered,
        hoverGlow,
        clickPulse,
        clickGlow,
        phase,
        bubbles,
      } = vessel;

      const shakeX = failShake > 0.01 ? Math.sin(elapsed * 58 + phase) * failShake * 3.5 : 0;
      const vx = x + shakeX;
      const topY = y - height * 0.5;
      const bottomY = y + height * 0.5;
      const usableHeight = height - 8;
      const waterBottomY = bottomY - 3;
      const waterHeight = usableHeight * displayFillLevel;
      const waterSurfaceY = waterBottomY - waterHeight;

      const targetY = waterBottomY - usableHeight * targetLevel;
      const bandTopY = waterBottomY - usableHeight * Math.min(1, targetLevel + tolerance);
      const bandBottomY = waterBottomY - usableHeight * Math.max(0, targetLevel - tolerance);
      const bandHeight = Math.max(4, bandBottomY - bandTopY);

      ctx.save();
      if (clickPulse > 0.005) {
        const scale = 1 + Math.sin(clickPulse * Math.PI) * 0.07;
        ctx.translate(vx, y);
        ctx.scale(scale, scale);
        ctx.translate(-vx, -y);
      }

      // 1. Ground bioluminescent aura (emerald on aligned, coral on failure, cyan when ready)
      const auraRadius =
        width * (1.3 + (isAligned ? 0.45 : matchProgress * 0.35) + hoverGlow * 0.25 + clickGlow * 0.3);
      const aura = ctx.createRadialGradient(vx, bottomY + 2, 2, vx, bottomY + 2, auraRadius);
      if (failFlash > 0.15) {
        aura.addColorStop(0, `rgba(251, 113, 133, ${0.52 * failFlash})`);
        aura.addColorStop(0.55, `rgba(251, 191, 36, ${0.22 * failFlash})`);
      } else if (isAligned || successFlash > 0.15) {
        aura.addColorStop(0, "rgba(74, 222, 128, 0.52)");
        aura.addColorStop(0.55, "rgba(34, 211, 238, 0.26)");
      } else {
        aura.addColorStop(
          0,
          isMatched || clickGlow > 0.2
            ? "rgba(56, 189, 248, 0.48)"
            : hoverGlow > 0.1
              ? "rgba(103, 232, 249, 0.38)"
              : "rgba(34, 211, 238, 0.24)"
        );
        aura.addColorStop(0.55, "rgba(37, 99, 235, 0.16)");
      }
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.ellipse(vx, bottomY + 3, auraRadius * 0.9, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Smooth interactive hover or keyboard proximity ring around vessel
      if (hoverGlow > 0.02 || (isProximityTarget && !isAligned)) {
        ctx.save();
        ctx.globalAlpha = Math.max(hoverGlow * 0.72, isProximityTarget ? 0.75 : 0);
        ctx.strokeStyle = isProximityTarget ? PALETTE.glowGreen : PALETTE.cyanBright;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.ellipse(vx, bottomY + 2, width * 0.68, 9, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Phase 17: Contracting drip timing cadence ring & beat impact wave
      if (!isAligned) {
        const ringShrink = 1.24 - dripState.phase * 0.3;
        ctx.save();
        ctx.globalAlpha = inBeatWindow || dripBeatFlash > 0.1 ? 0.68 : 0.28;
        ctx.strokeStyle = dripTimingReady
          ? PALETTE.glowGreen
          : inBeatWindow || dripBeatFlash > 0.1
            ? PALETTE.cyanBright
            : PALETTE.waterSky;
        ctx.lineWidth = dripBeatFlash > 0.2 ? 2.0 : 1.2;
        ctx.beginPath();
        ctx.ellipse(
          vx,
          bottomY + 2,
          width * 0.56 * ringShrink,
          6.5 * ringShrink,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      }

      // Expanding resonance shockwave on target alignment or match entry
      if (matchBurstAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = matchBurstAlpha;
        ctx.strokeStyle = isAligned ? PALETTE.particleGreen : PALETTE.cyanBright;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(
          vx,
          y,
          matchBurstRadius,
          matchBurstRadius * 1.35,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      }

      // 2. Dark pedestal cradle with status-colored glowing rim
      ctx.fillStyle = PALETTE.barkDark;
      ctx.strokeStyle =
        failFlash > 0.2
          ? PALETTE.collisionCoral
          : isAligned
            ? PALETTE.particleGreen
            : isMatched
              ? PALETTE.cyanBright
              : PALETTE.waterSky;
      ctx.lineWidth = isAligned || isMatched ? 1.8 : 1.3;
      ctx.beginPath();
      ctx.ellipse(vx, bottomY + 2, width * 0.46, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 3. Transparent glass container body
      traceClepsydraVesselPath(ctx, vx, y, width, height);
      ctx.fillStyle =
        failFlash > 0.2
          ? "rgba(88, 22, 38, 0.42)"
          : isAligned
            ? "rgba(8, 46, 42, 0.4)"
            : isHovered
              ? "rgba(12, 42, 62, 0.44)"
              : "rgba(7, 26, 40, 0.34)";
      ctx.fill();

      // 4. Clipped interior: target tolerance zone, smooth animated cyan/blue water, ripples, bubbles
      ctx.save();
      traceClepsydraVesselPath(ctx, vx, y, width, height);
      ctx.clip();

      // Target tolerance band highlighted inside the glass
      ctx.fillStyle =
        failFlash > 0.2
          ? "rgba(251, 113, 133, 0.24)"
          : isAligned
            ? "rgba(74, 222, 128, 0.24)"
            : isMatched
              ? "rgba(103, 232, 249, 0.26)"
              : "rgba(56, 189, 248, 0.14)";
      ctx.fillRect(vx - width, bandTopY, width * 2, bandHeight);

      // Intake water trickle & falling droplet when dynamically filling (stops once locked aligned)
      if (!isAligned && fillDirection === 1) {
        const nextFill = Math.min(vessel.maxFill || 0.92, fillLevel + (dripStepBase || 0.095) * (rateFactor || 1));
        const nextFillY = waterBottomY - usableHeight * nextFill;
        if (nextFillY > topY + 6 && nextFillY < waterSurfaceY - 2) {
          ctx.save();
          ctx.setLineDash([2.5, 2.5]);
          ctx.strokeStyle = dripTimingReady
            ? "rgba(74, 222, 128, 0.78)"
            : "rgba(186, 230, 253, 0.42)";
          ctx.lineWidth = dripTimingReady ? 1.4 : 1.0;
          ctx.beginPath();
          ctx.moveTo(vx - width * 0.34, nextFillY);
          ctx.lineTo(vx + width * 0.34, nextFillY);
          ctx.stroke();
          ctx.restore();
        }

        const spoutY = topY + 3;
        if (dripState.phase < 0.72) {
          const swellRatio = dripState.phase / 0.72;
          const swellR = 1.3 + swellRatio * 1.9;
          ctx.save();
          ctx.fillStyle = dripTimingReady ? PALETTE.glowGreen : PALETTE.cyanBright;
          ctx.beginPath();
          ctx.arc(vx, spoutY + swellRatio * 2.5, swellR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          const fallSpan = Math.max(8, waterSurfaceY - spoutY);
          const fallY = spoutY + dripProgress * fallSpan;
          this.drawWaterDroplet(ctx, vx, fallY, 2.6, Math.PI * 0.5, dripTimingReady);
        }
      }
      if (!isAligned && vessel.fillDirection === 1 && vessel.matchHoldTimer <= 0) {
        const streamAlpha = 0.45 + 0.28 * Math.sin(elapsed * 5 + phase);
        ctx.strokeStyle = `rgba(56, 189, 248, ${streamAlpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(vx, topY);
        ctx.lineTo(vx, waterSurfaceY + 2);
        ctx.stroke();

        const dropSpan = Math.max(8, waterSurfaceY - topY - 6);
        const dropY = topY + 6 + vessel.dripProgress * dropSpan;
        ctx.beginPath();
        ctx.arc(vx, dropY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.waterMist;
        ctx.fill();
      }

      // Multi-stop cyan & blue water fill with dual-harmonic wave surface
      const waterGrad = ctx.createLinearGradient(0, waterSurfaceY, 0, bottomY + 4);
      if (isAligned) {
        waterGrad.addColorStop(0, "rgba(167, 243, 208, 0.94)");
        waterGrad.addColorStop(0.3, "rgba(34, 211, 238, 0.9)");
        waterGrad.addColorStop(0.7, "rgba(56, 189, 248, 0.86)");
        waterGrad.addColorStop(1, "rgba(14, 116, 144, 0.9)");
      } else if (isMatched) {
        waterGrad.addColorStop(0, "rgba(165, 243, 252, 0.94)");
        waterGrad.addColorStop(0.28, "rgba(34, 211, 238, 0.88)");
        waterGrad.addColorStop(0.68, "rgba(56, 189, 248, 0.84)");
        waterGrad.addColorStop(1, "rgba(37, 99, 235, 0.9)");
      } else {
        waterGrad.addColorStop(0, "rgba(103, 232, 249, 0.86)");
        waterGrad.addColorStop(0.32, "rgba(34, 211, 238, 0.78)");
        waterGrad.addColorStop(0.7, "rgba(2, 132, 199, 0.78)");
        waterGrad.addColorStop(1, "rgba(29, 78, 216, 0.86)");
      }

      ctx.fillStyle = waterGrad;
      ctx.beginPath();
      ctx.moveTo(vx - width, waterSurfaceY);
      for (let wx = -width; wx <= width; wx += 3) {
        const waveAmp = isAligned ? 0.9 : 1.6;
        const wave =
          Math.sin(wx * 0.22 + elapsed * 4.2 + phase) * waveAmp +
          Math.cos(wx * 0.14 - elapsed * 2.8 + phase) * (waveAmp * 0.5);
        ctx.lineTo(vx + wx, waterSurfaceY + wave);
      }
      ctx.lineTo(vx + width, bottomY + 8);
      ctx.lineTo(vx - width, bottomY + 8);
      ctx.closePath();
      ctx.fill();

      // Bright luminous cyan-blue meniscus edge
      ctx.strokeStyle = isAligned || isMatched ? "#ffffff" : PALETTE.waterMist;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      for (let wx = -width * 0.6; wx <= width * 0.6; wx += 3) {
        const waveAmp = isAligned ? 0.9 : 1.6;
        const wave =
          Math.sin(wx * 0.22 + elapsed * 4.2 + phase) * waveAmp +
          Math.cos(wx * 0.14 - elapsed * 2.8 + phase) * (waveAmp * 0.5);
        if (wx === -width * 0.6) {
          ctx.moveTo(vx + wx, waterSurfaceY + wave);
        } else {
          ctx.lineTo(vx + wx, waterSurfaceY + wave);
        }
      }
      ctx.stroke();

      // Surface impact ripple when droplet lands or user aligns/surges water
      if (surfaceRippleAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = surfaceRippleAlpha;
        ctx.strokeStyle = failFlash > 0.2 ? PALETTE.collisionCoral : PALETTE.cyanBright;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(vx, waterSurfaceY + 1, surfaceRippleWidth, 2.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Rising micro-bubbles inside the cyan/blue water
      for (const b of bubbles) {
        const bubbleSpan = Math.max(8, waterHeight - 4);
        const by = bottomY - 4 - b.progress * bubbleSpan;
        if (by > waterSurfaceY + 2) {
          const bx = vx + b.dx * width + Math.sin(elapsed * 3.2 + b.phase) * 1.5;
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(224, 242, 254, 0.84)";
          ctx.fill();
        }
      }

      // Target level horizontal marker line inside glass
      ctx.save();
      ctx.setLineDash(isAligned || isMatched ? [] : [4, 3]);
      ctx.strokeStyle =
        failFlash > 0.2
          ? PALETTE.collisionCoral
          : isAligned
            ? PALETTE.particleGreen
            : isMatched
              ? "#ffffff"
              : PALETTE.cyanBright;
      ctx.lineWidth = isAligned || isMatched ? 2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(vx - width * 0.52, targetY);
      ctx.lineTo(vx + width * 0.52, targetY);
      ctx.stroke();
      ctx.restore();

      // Glass specular reflection streaks
      ctx.strokeStyle = "rgba(224, 242, 254, 0.28)";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(vx - width * 0.22, topY + height * 0.14);
      ctx.quadraticCurveTo(vx - width * 0.34, y - height * 0.15, vx - width * 0.18, y - height * 0.04);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(vx - width * 0.2, y + height * 0.1);
      ctx.quadraticCurveTo(vx - width * 0.38, y + height * 0.26, vx - width * 0.24, bottomY - height * 0.14);
      ctx.stroke();

      ctx.restore();

      // 5. Outer glowing vessel outline & collars
      traceClepsydraVesselPath(ctx, vx, y, width, height);
      ctx.strokeStyle =
        failFlash > 0.2
          ? PALETTE.collisionCoral
          : isAligned
            ? PALETTE.particleGreen
            : isMatched
              ? PALETTE.cyanBright
              : isHovered
                ? PALETTE.waterMist
                : "rgba(56, 189, 248, 0.85)";
      ctx.lineWidth = isAligned || isMatched || failFlash > 0.2 ? 2.3 : 1.6;
      ctx.stroke();

      // Top rim ellipse
      ctx.beginPath();
      ctx.ellipse(vx, topY, width * 0.3, 3.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = isAligned ? "rgba(74, 222, 128, 0.25)" : "rgba(34, 211, 238, 0.25)";
      ctx.fill();
      ctx.strokeStyle = isAligned ? PALETTE.particleGreen : isMatched ? "#e0f2fe" : PALETTE.cyanBright;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Pinched waist collar
      ctx.beginPath();
      ctx.ellipse(vx, y - height * 0.04, width * 0.24, 3, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#10283d";
      ctx.fill();
      ctx.strokeStyle = isAligned ? PALETTE.particleGreen : isMatched ? PALETTE.cyanBright : PALETTE.waterSky;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 6. Left-side Water-Level Indicator Gauge (vertical bar + ticks + live pointer + % readout)
      const gaugeX = vx - width * 0.5 - 10;
      const gaugeTop = waterBottomY - usableHeight;
      const gaugeBottom = waterBottomY;

      ctx.fillStyle = "rgba(6, 22, 36, 0.86)";
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.rect(gaugeX - 2.5, gaugeTop, 5, usableHeight);
      ctx.fill();
      ctx.stroke();

      const gaugeGrad = ctx.createLinearGradient(0, waterSurfaceY, 0, gaugeBottom);
      gaugeGrad.addColorStop(0, isAligned ? PALETTE.particleGreen : PALETTE.cyanBright);
      gaugeGrad.addColorStop(1, PALETTE.waterBlue);
      ctx.fillStyle = gaugeGrad;
      ctx.fillRect(gaugeX - 1.5, waterSurfaceY, 3, Math.max(2, gaugeBottom - waterSurfaceY));

      ctx.strokeStyle = "rgba(186, 230, 253, 0.6)";
      ctx.lineWidth = 1;
      for (const frac of [0.25, 0.5, 0.75, 1.0]) {
        const ty = gaugeBottom - usableHeight * frac;
        ctx.beginPath();
        ctx.moveTo(gaugeX - 5, ty);
        ctx.lineTo(gaugeX - 2.5, ty);
        ctx.stroke();
      }

      ctx.fillStyle = isAligned ? PALETTE.particleGreen : isMatched ? "#ffffff" : PALETTE.cyanBright;
      ctx.beginPath();
      ctx.moveTo(gaugeX + 3.5, waterSurfaceY);
      ctx.lineTo(gaugeX + 8.5, waterSurfaceY - 3.5);
      ctx.lineTo(gaugeX + 8.5, waterSurfaceY + 3.5);
      ctx.closePath();
      ctx.fill();

      const pctText = `${Math.round(displayFillLevel * 100)}%`;
      ctx.font = "700 10px 'Cascadia Mono', 'Consolas', monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(5, 18, 30, 0.88)";
      ctx.fillRect(gaugeX - 36, waterSurfaceY - 7, 29, 14);
      ctx.strokeStyle = isAligned ? PALETTE.particleGreen : isMatched ? PALETTE.cyanBright : "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 1;
      ctx.strokeRect(gaugeX - 36, waterSurfaceY - 7, 29, 14);
      ctx.fillStyle = isAligned ? "#bbf7d0" : isMatched ? "#e0f2fe" : PALETTE.cyanBright;
      ctx.fillText(pctText, gaugeX - 9, waterSurfaceY + 0.5);

      // 7. Right-side Target Level Marker brackets & TGT readout
      const rightEdgeX = vx + width * 0.5 + 3;
      ctx.fillStyle = isAligned ? PALETTE.particleGreen : isMatched ? "#ffffff" : PALETTE.waterSky;
      ctx.beginPath();
      ctx.moveTo(rightEdgeX, targetY);
      ctx.lineTo(rightEdgeX + 6, targetY - 4);
      ctx.lineTo(rightEdgeX + 6, targetY + 4);
      ctx.closePath();
      ctx.fill();

      const targetPctText = `T:${Math.round(targetLevel * 100)}%`;
      ctx.textAlign = "left";
      ctx.font = "700 9.5px 'Cascadia Mono', 'Consolas', monospace";
      ctx.fillStyle = "rgba(5, 18, 30, 0.88)";
      ctx.fillRect(rightEdgeX + 8, targetY - 7, 36, 14);
      ctx.strokeStyle = isAligned ? PALETTE.particleGreen : isMatched ? "#e0f2fe" : "rgba(34, 211, 238, 0.65)";
      ctx.lineWidth = 1;
      ctx.strokeRect(rightEdgeX + 8, targetY - 7, 36, 14);
      ctx.fillStyle = isAligned ? "#bbf7d0" : isMatched ? "#ffffff" : PALETTE.waterMist;
      ctx.fillText(targetPctText, rightEdgeX + 10.5, targetY + 0.5);

      if (!isAligned && (isHovered || isMatched || failFlash > 0.1 || isProximityTarget)) {
        const sign = levelDeltaPct > 0 ? "+" : "";
        const cmpText = isMatched ? "MATCH ✓" : `Δ ${sign}${levelDeltaPct}%`;
        ctx.fillStyle = "rgba(5, 18, 30, 0.88)";
        ctx.fillRect(rightEdgeX + 8, targetY + 9, 44, 12);
        ctx.strokeStyle = isMatched
          ? PALETTE.glowGreen
          : failFlash > 0.15
            ? PALETTE.collisionCoral
            : "rgba(56, 189, 248, 0.55)";
        ctx.lineWidth = 0.9;
        ctx.strokeRect(rightEdgeX + 8, targetY + 9, 44, 12);
        ctx.fillStyle = isMatched
          ? "#6ee7b7"
          : failFlash > 0.15
            ? "#fda4af"
            : levelDirection === "low"
              ? PALETTE.waterSky
              : PALETTE.collisionAmber;
        ctx.font = "700 8.5px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillText(cmpText, rightEdgeX + 10.5, targetY + 15.5);
      }

      // 8. Alignment Status Badge above the vessel (ALIGNED ✓ / MISALIGNED / READY! / [SPACE])
      let badgeLabel = "";
      let badgeStroke = PALETTE.cyanBright;
      let badgeFill = "rgba(8, 47, 73, 0.92)";
      let badgeText = "#e0f2fe";
      let badgeAlpha = 1;

      if (isAligned) {
        if (vessel.alignLockDuration > 0 && !state.runProgress.finishGateUnlocked) {
          const warnLock = vessel.alignLockTimer <= 5.0;
          badgeLabel = `LOCK ${vessel.alignLockTimer.toFixed(1)}s`;
          badgeStroke = warnLock ? PALETTE.collisionAmber : PALETTE.particleGreen;
          badgeFill = warnLock ? "rgba(66, 40, 8, 0.94)" : "rgba(6, 46, 38, 0.94)";
          badgeText = warnLock ? "#fde68a" : "#bbf7d0";
        } else {
          badgeLabel = "ALIGNED ✓";
          badgeStroke = PALETTE.particleGreen;
          badgeFill = "rgba(6, 46, 38, 0.94)";
          badgeText = "#bbf7d0";
        }
      } else if (failFlash > 0.15) {
        badgeLabel = "MISALIGNED";
        badgeStroke = PALETTE.collisionCoral;
        badgeFill = "rgba(69, 14, 28, 0.94)";
        badgeText = "#fecdd3";
        badgeAlpha = Math.min(1, failFlash * 1.4);
      } else if (matchProgress > 0.25) {
        badgeLabel = isProximityTarget ? "[SPACE] ALIGN" : "READY!";
        badgeStroke = PALETTE.cyanBright;
        badgeAlpha = matchProgress;
      } else if (isProximityTarget) {
        badgeLabel = "[SPACE]";
        badgeStroke = PALETTE.glowGreen;
        badgeAlpha = 0.85;
      }

      if (badgeLabel) {
        ctx.save();
        ctx.globalAlpha = badgeAlpha;
        const badgeY = topY - 14;
        const bw = badgeLabel.length > 8 ? 84 : 64;
        ctx.fillStyle = badgeFill;
        ctx.strokeStyle = badgeStroke;
        ctx.lineWidth = 1.2;
        ctx.fillRect(vx - bw * 0.5, badgeY - 7, bw, 14);
        ctx.strokeRect(vx - bw * 0.5, badgeY - 7, bw, 14);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 9.5px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillStyle = badgeText;
        ctx.fillText(badgeLabel, vx, badgeY + 0.5);

        if (isAligned && vessel.alignLockDuration > 0 && !state.runProgress.finishGateUnlocked) {
          const lockRatio = Math.max(0, Math.min(1, vessel.alignLockTimer / vessel.alignLockDuration));
          ctx.fillStyle = badgeStroke;
          ctx.fillRect(vx - bw * 0.5 + 3, badgeY + 5, (bw - 6) * lockRatio, 1.8);
        }
        ctx.restore();
      }

      ctx.restore();
    }
  },

  renderSiphonLayer(state) {
    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;

    for (const siphon of state.environment.siphons) {
      const {
        config,
        lut,
        pipeDroplets,
        flowOffset,
        hoverGlow,
        pulseBoost,
        surgeProgress,
        clickGlow,
        nozzleDrip,
        ceilingDrip,
        ripples,
        bubbles,
      } = siphon;

      // Interactive hover & click glow along the entire siphon conduit
      if (hoverGlow > 0.02 || clickGlow > 0.02) {
        ctx.save();
        ctx.lineCap = "round";
        traceSegmentChain(ctx, config.segments);
        ctx.strokeStyle = `rgba(103, 232, 249, ${Math.min(0.6, hoverGlow * 0.28 + clickGlow * 0.36)})`;
        ctx.lineWidth = 22 + clickGlow * 6;
        ctx.stroke();

        // Highlight upper funnel and lower basin rim
        ctx.strokeStyle = `rgba(186, 230, 253, ${Math.min(0.85, hoverGlow * 0.55 + clickGlow * 0.5)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(
          config.funnel.x,
          config.funnel.y + 4,
          config.funnel.width * 0.58,
          6,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(
          config.basin.x,
          config.basin.y,
          config.basin.width * 0.58,
          6.5,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.lineCap = "round";
      traceSegmentChain(ctx, config.segments);
      ctx.strokeStyle =
        pulseBoost > 0.05
          ? `rgba(56, 189, 248, ${0.24 + pulseBoost * 0.28})`
          : "rgba(56, 189, 248, 0.24)";
      ctx.lineWidth = 7 + pulseBoost * 2.5;
      ctx.stroke();

      ctx.setLineDash([14, 16]);
      ctx.lineDashOffset = -flowOffset;
      ctx.strokeStyle =
        pulseBoost > 0.05 ? PALETTE.waterMist : "rgba(34, 211, 238, 0.55)";
      ctx.lineWidth = 3.5 + pulseBoost * 1.2;
      ctx.stroke();
      ctx.restore();

      for (const drop of pipeDroplets) {
        const sample = samplePipeLut(lut, drop.progress);
        this.drawWaterDroplet(
          ctx,
          sample.x,
          sample.y,
          drop.size + pulseBoost * 0.8,
          sample.angle,
          drop.isBlueAccent
        );
      }

      // High-velocity glowing cyan surge orb racing down the pipe on click
      if (surgeProgress >= 0 && surgeProgress <= 1) {
        const surgePt = samplePipeLut(lut, surgeProgress);
        ctx.save();
        const orbGrad = ctx.createRadialGradient(
          surgePt.x,
          surgePt.y,
          1,
          surgePt.x,
          surgePt.y,
          16
        );
        orbGrad.addColorStop(0, "#ffffff");
        orbGrad.addColorStop(0.45, "rgba(103, 232, 249, 0.85)");
        orbGrad.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(surgePt.x, surgePt.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      this.drawWaterDroplet(
        ctx,
        config.ceilingDropX,
        ceilingDrip.y,
        2.6,
        Math.PI * 0.5,
        true
      );

      ctx.save();
      const fw = config.funnel.width * 0.36;
      const fy = config.funnel.y + 8 + Math.sin(elapsed * 3.2) * 1.2;
      ctx.beginPath();
      ctx.ellipse(config.funnel.x, fy, fw, 3.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.65)";
      ctx.fill();
      ctx.restore();

      const { basin } = config;
      const waterTop = basin.y + 11;
      const waterBottom = basin.y + basin.height - 2;
      const halfW = basin.width * 0.44;

      ctx.save();
      const waterGrad = ctx.createLinearGradient(0, waterTop, 0, waterBottom);
      waterGrad.addColorStop(0, "rgba(34, 211, 238, 0.72)");
      waterGrad.addColorStop(0.5, "rgba(56, 189, 248, 0.62)");
      waterGrad.addColorStop(1, "rgba(37, 99, 235, 0.68)");

      ctx.fillStyle = waterGrad;
      ctx.beginPath();
      ctx.moveTo(basin.x - halfW, waterTop);
      for (let wx = -halfW; wx <= halfW; wx += 4) {
        const wave = Math.sin(wx * 0.22 + elapsed * 4.2) * 1.5;
        ctx.lineTo(basin.x + wx, waterTop + wave);
      }
      ctx.lineTo(basin.x + halfW - 3, waterBottom);
      ctx.quadraticCurveTo(basin.x, waterBottom + 5, basin.x - halfW + 3, waterBottom);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PALETTE.waterMist;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let wx = -halfW; wx <= halfW; wx += 4) {
        const wave = Math.sin(wx * 0.22 + elapsed * 4.2) * 1.5;
        if (wx === -halfW) {
          ctx.moveTo(basin.x + wx, waterTop + wave);
        } else {
          ctx.lineTo(basin.x + wx, waterTop + wave);
        }
      }
      ctx.stroke();

      for (const b of bubbles) {
        const bx = basin.x + b.dx + Math.sin(elapsed * 3 + b.phase) * 1.8;
        const by = waterTop + 2 + b.y;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(186, 230, 253, 0.72)";
        ctx.fill();
      }

      for (const r of ripples) {
        if (!r.active) continue;
        ctx.globalAlpha = r.alpha;
        ctx.strokeStyle = PALETTE.cyanBright;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(basin.x, waterTop + 1, r.radius, r.radius * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      if (nozzleDrip.falling) {
        this.drawWaterDroplet(
          ctx,
          config.nozzle.x,
          nozzleDrip.y,
          3.4,
          Math.PI * 0.5,
          false
        );
      } else {
        const swellRadius = 1.6 + nozzleDrip.swell * 2.2;
        this.drawWaterDroplet(
          ctx,
          config.nozzle.x,
          config.nozzle.y + 4 + nozzleDrip.swell * 2,
          swellRadius,
          Math.PI * 0.5,
          true
        );
      }

      // Capillary water-flow conduits carrying automatic drip beads to linked vessels
      const dripPhase = state.dripTiming.phase;
      const dripBeat = state.dripTiming.beatPulse;
      for (const vesselId of config.linkedVessels || []) {
        const vessel = state.entities.clepsydraVessels.find((v) => v.id === vesselId);
        if (!vessel) continue;

        const sx = config.funnel.x;
        const sy = config.funnel.y + 4;
        const tx = vessel.x;
        const ty = vessel.y - vessel.height * 0.5 - 1;
        const cpx = (sx + tx) * 0.5 + (sx < 500 ? -24 : 24);
        const cpy = Math.min(sy, ty) - 18;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(cpx, cpy, tx, ty);
        ctx.strokeStyle = vessel.isAligned
          ? "rgba(52, 211, 153, 0.24)"
          : `rgba(56, 189, 248, ${0.22 + dripBeat * 0.22})`;
        ctx.lineWidth = vessel.isAligned ? 1.4 : 1.8;
        ctx.setLineDash([6, 7]);
        ctx.lineDashOffset = -dripPhase * 39;
        ctx.stroke();

        if (!vessel.isAligned) {
          for (let k = 0; k < 2; k++) {
            const bt = (dripPhase + k * 0.5) % 1;
            const omt = 1 - bt;
            const bx = omt * omt * sx + 2 * omt * bt * cpx + bt * bt * tx;
            const by = omt * omt * sy + 2 * omt * bt * cpy + bt * bt * ty;
            ctx.beginPath();
            ctx.arc(bx, by, 2.2 + dripBeat * 0.8, 0, Math.PI * 2);
            ctx.fillStyle = state.dripTiming.inWindow ? "#e0f2fe" : PALETTE.cyanBright;
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Timed Siphon window badge in Sector 03 Amber Spore Forest
      if (siphon.timedMode && state.currentState === GAME_STATES.PLAY) {
        const isReady = siphon.timedState === "ready";
        const bx = config.joint.x < 100 ? config.joint.x + 30 : config.joint.x > 900 ? config.joint.x - 30 : config.joint.x;
        const by = config.joint.y - 26;
        const bw = 72;
        const dur = isReady ? siphon.readyDuration : siphon.cooldownDuration;
        const ratio = Math.max(0, Math.min(1, siphon.timedTimer / Math.max(0.1, dur)));
        const label = isReady ? `SURGE ${siphon.timedTimer.toFixed(1)}s` : `WAIT ${siphon.timedTimer.toFixed(1)}s`;

        ctx.save();
        ctx.globalAlpha = isReady || siphon.isHovered ? 0.96 : 0.76;
        this.traceRoundedRect(ctx, bx - bw * 0.5, by - 7, bw, 14, 4);
        ctx.fillStyle = isReady ? "rgba(66, 32, 6, 0.92)" : "rgba(15, 23, 42, 0.88)";
        ctx.fill();
        ctx.strokeStyle = isReady ? "#fb923c" : "rgba(148, 163, 184, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 8.5px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillStyle = isReady ? "#fed7aa" : "#cbd5e1";
        ctx.fillText(label, bx, by + 0.5);

        ctx.fillStyle = isReady ? "#f97316" : "#64748b";
        ctx.fillRect(bx - bw * 0.5 + 3, by + 4.8, (bw - 6) * ratio, 1.6);
        ctx.restore();
      }
    }
  },

  traceRoundedRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width * 0.5, height * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  },

  /**
   * Renders the interactive Water Drip Cadence & Timing Control Dial in PLAY mode
   * cleanly above the top hyphae circuit.
   */
  renderDripTimingDial(state) {
    if (state.currentState !== GAME_STATES.PLAY) return;

    const ctx = this.ctx;
    const { x, y, width, height } = DRIP_TIMING_CONFIG.dialBounds;
    const left = x - width * 0.5;
    const top = y - height * 0.5;
    const drip = state.dripTiming;
    const inWin = drip.inWindow;

    ctx.save();
    // Glassy dark cavern capsule
    this.traceRoundedRect(ctx, left, top, width, height, 14);
    ctx.fillStyle = inWin ? "rgba(6, 40, 44, 0.88)" : "rgba(5, 18, 26, 0.84)";
    ctx.fill();
    ctx.strokeStyle =
      drip.beatPulse > 0.35 || inWin
        ? PALETTE.glowGreen
        : drip.dialHovered
          ? PALETTE.cyanBright
          : "rgba(56, 189, 248, 0.52)";
    ctx.lineWidth = drip.dialHovered || inWin ? 1.7 : 1.2;
    ctx.stroke();

    // Left circular beat metronome droplet indicator
    const dialCx = left + 18;
    const dialCy = y;
    const dialR = 9.5;
    ctx.beginPath();
    ctx.arc(dialCx, dialCy, dialR, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(dialCx, dialCy, dialR, -Math.PI * 0.5, -Math.PI * 0.5 + drip.phase * Math.PI * 2);
    ctx.strokeStyle = inWin ? PALETTE.particleGreen : PALETTE.cyanBright;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    if (drip.beatPulse > 0.05) {
      ctx.globalAlpha = drip.beatPulse * 0.75;
      ctx.beginPath();
      ctx.arc(dialCx, dialCy, dialR + (1 - drip.beatPulse) * 8, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.cyanBright;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    this.drawWaterDroplet(ctx, dialCx, dialCy, 2.4 + drip.beatPulse * 0.6, Math.PI * 0.5, inWin);

    // Center rate readout & smooth timing progress strip
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = "700 10px 'Cascadia Mono', 'Consolas', monospace";
    ctx.fillStyle = inWin ? "#bbf7d0" : "#e0f2fe";
    const statusLabel =
      drip.feedbackAlpha > 0.15
        ? drip.feedbackLabel
        : inWin
          ? "BEAT WINDOW"
          : `DRIP ${drip.rateScale.toFixed(2).replace(/\.00$/, ".0")}x (${drip.effectiveInterval.toFixed(1)}s)`;
    ctx.fillText(statusLabel, left + 35, y - 3);

    const barX = left + 35;
    const barY = y + 6.5;
    const barW = width - 96;
    ctx.fillStyle = "rgba(15, 42, 58, 0.9)";
    ctx.fillRect(barX, barY, barW, 3);
    ctx.fillStyle = inWin ? PALETTE.particleGreen : PALETTE.cyanBright;
    ctx.fillRect(barX, barY, barW * drip.phase, 3);

    // Right [-] slower & [+] faster stepper buttons on canvas
    const minusX = left + width - 48;
    const plusX = left + width - 24;
    const btnButtons = [
      { id: "slower", cx: minusX, sym: "−" },
      { id: "faster", cx: plusX, sym: "+" },
    ];
    for (const btn of btnButtons) {
      const hovered = drip.dialButtonHover === btn.id;
      this.traceRoundedRect(ctx, btn.cx - 9, y - 9, 18, 18, 5);
      ctx.fillStyle = hovered ? "rgba(14, 74, 96, 0.95)" : "rgba(8, 28, 42, 0.9)";
      ctx.fill();
      ctx.strokeStyle = hovered ? PALETTE.cyanBright : "rgba(56, 189, 248, 0.5)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.font = "700 12px 'Cascadia Mono', 'Consolas', monospace";
      ctx.fillStyle = hovered ? "#ffffff" : PALETTE.waterMist;
      ctx.fillText(btn.sym, btn.cx, y + 0.5);
    }

    ctx.restore();
  },

  renderBackgroundLayer(state) {
    const ctx = this.ctx;
    const { logicalWidth, logicalHeight } = GAME_CONFIG;
    const elapsed = state.loop.totalElapsed;
    const bp = getBlueprintForLevel(state.currentLevel);
    const isCrystal = bp.theme === "crystal-cavern";
    const isAmberForest = bp.theme === "amber-forest";
    const isCyanMaze = bp.theme === "cyan-maze";
    const bgBuf = this.getBackgroundBuffer(state.currentLevel);

    if (bgBuf) {
      ctx.drawImage(bgBuf, 0, 0, logicalWidth, logicalHeight);
    } else {
      ctx.fillStyle = PALETTE.cavernMid;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    }

    ctx.save();
    for (const anchor of bp.glowAnchors) {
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

    ctx.save();
    for (const node of bp.nodes) {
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

    ctx.save();
    for (let i = 0; i < bp.allSegments.length; i++) {
      const seg = bp.allSegments[i];
      const pulseSpeed = isCyanMaze ? 0.48 : isAmberForest ? 0.42 : isCrystal ? 0.36 : 0.28;
      const t = ((elapsed * pulseSpeed + i * 0.17) % 1 + 1) % 1;
      const pt = getCubicBezierPoint(seg, t);
      const isCyan = seg.tone === "cyan";
      const isMazeLane =
        seg.tone === "maze-cyan" || seg.tone === "maze-electric" || seg.tone === "maze-decoy";
      const isCrystalLane = seg.tone === "crystal";
      const isOrangeLane = seg.tone === "orange" || seg.tone === "amber-trail";

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = isMazeLane
        ? "rgba(34, 211, 238, 0.3)"
        : isOrangeLane
          ? "rgba(249, 115, 22, 0.28)"
          : isCrystalLane
            ? "rgba(129, 140, 248, 0.28)"
            : isCyan
              ? "rgba(34, 211, 238, 0.24)"
              : "rgba(74, 222, 128, 0.24)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = isMazeLane
        ? "#a5f3fc"
        : isOrangeLane
          ? "#fed7aa"
          : isCrystalLane
            ? "#c7d2fe"
            : isCyan
              ? PALETTE.cyanBright
              : PALETTE.particleGreen;
      ctx.fill();
    }
    ctx.restore();

    // Pulsing cyan monolith runes & perimeter maze navigation chevrons in Sector 04
    if (isCyanMaze) {
      if (bp.mazeMonoliths) {
        ctx.save();
        for (let i = 0; i < bp.mazeMonoliths.length; i++) {
          const mono = bp.mazeMonoliths[i];
          const pulse = 0.24 + 0.34 * Math.sin(elapsed * 2.9 + i * 1.15);
          ctx.globalAlpha = pulse;
          const glow = ctx.createRadialGradient(mono.x, mono.y, 4, mono.x, mono.y, 40);
          glow.addColorStop(0, "rgba(34, 211, 238, 0.48)");
          glow.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(mono.x, mono.y, 40, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (state.currentState === GAME_STATES.PLAY) {
        ctx.save();
        ctx.strokeStyle = "#67e8f9";
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let sIdx = 0; sIdx < bp.mainSegments.length; sIdx++) {
          const segEntry = bp.network.segmentMap[bp.mainSegments[sIdx].id];
          if (!segEntry) continue;
          for (const u of [0.24, 0.76]) {
            const sample = sampleSegmentLut(segEntry.lut, segEntry.lut.totalLength * u);
            ctx.save();
            ctx.translate(sample.x, sample.y);
            ctx.rotate(sample.angle);
            ctx.globalAlpha = 0.2 + 0.26 * (0.5 + 0.5 * Math.sin(elapsed * 3.6 - sIdx - u * 4));
            ctx.beginPath();
            ctx.moveTo(-4, -4);
            ctx.lineTo(3, 0);
            ctx.lineTo(-4, 4);
            ctx.stroke();
            ctx.restore();
          }
        }
        ctx.restore();
      }
    }

    // Glowing orange mushroom aura pulses in Sector 03 Amber Spore Forest
    if (isAmberForest && bp.orangeMushrooms) {
      ctx.save();
      for (let i = 0; i < bp.orangeMushrooms.length; i++) {
        const cl = bp.orangeMushrooms[i];
        const pulse = 0.22 + 0.26 * Math.sin(elapsed * 2.5 + i * 1.1);
        ctx.globalAlpha = pulse;
        const glow = ctx.createRadialGradient(cl.x, cl.y - 16, 4, cl.x, cl.y - 16, 42);
        glow.addColorStop(0, "rgba(249, 115, 22, 0.55)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cl.x, cl.y - 16, 42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Prism glints twinkling over crystal formations in Sector 02+
    if (isCrystal && bp.crystalClusters) {
      ctx.save();
      for (let i = 0; i < bp.crystalClusters.length; i++) {
        const cl = bp.crystalClusters[i];
        const glint = 0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(elapsed * 2.8 + i * 1.3)), 4);
        const gx = cl.x + Math.sin(i * 2.1) * 10;
        const gy = cl.y - 42 * cl.scale;
        ctx.globalAlpha = glint;
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx - 5, gy);
        ctx.lineTo(gx + 5, gy);
        ctx.moveTo(gx, gy - 5);
        ctx.lineTo(gx, gy + 5);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.save();
    for (const p of state.environment.particles) {
      const twinkle =
        (0.55 + 0.45 * Math.sin(elapsed * 2.1 + p.phase)) *
        state.environment.bioluminescence;

      ctx.globalAlpha = twinkle * 0.45;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 3.6, 0, Math.PI * 2);
      ctx.fillStyle = isAmberForest
        ? "rgba(249, 115, 22, 0.24)"
        : isCrystal
          ? "rgba(129, 140, 248, 0.22)"
          : p.haloColor;
      ctx.fill();

      ctx.globalAlpha = twinkle;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = isAmberForest
        ? (p.radius > 1.8 ? "#fb923c" : "#fbbf24")
        : isCrystal && p.radius > 1.8
          ? "#c7d2fe"
          : p.color;
      ctx.fill();
    }
    ctx.restore();
  },

  /**
   * Renders glowing fungal crystal, spore-pod, and moving crystal sentinel obstacles.
   */
  renderObstacles(state) {
    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;

    for (const obs of state.entities.obstacles) {
      const { x, y, radius, kind, isMoving, hitFlash, wobble, phase } = obs;
      const pulse = 0.78 + 0.22 * Math.sin(elapsed * 2.4 + phase);
      const jitterX = wobble > 0.01 ? Math.sin(elapsed * 45 + phase) * wobble * 2.4 : 0;

      ctx.save();
      ctx.translate(x + jitterX, y);

      // Ground glow pool (shifts toward amber on impact)
      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, radius * 2.4);
      if (hitFlash > 0.05) {
        aura.addColorStop(0, `rgba(251, 191, 36, ${0.45 * hitFlash})`);
      } else if (kind === "maze-sentinel") {
        aura.addColorStop(0, `rgba(34, 211, 238, ${0.44 * pulse})`);
        aura.addColorStop(0.6, `rgba(6, 182, 212, ${0.22 * pulse})`);
      } else if (kind === "spore-hazard") {
        aura.addColorStop(0, `rgba(249, 115, 22, ${0.42 * pulse})`);
        aura.addColorStop(0.6, `rgba(251, 113, 133, ${0.2 * pulse})`);
      } else if (kind === "crystal-drone") {
        aura.addColorStop(0, `rgba(129, 140, 248, ${0.34 * pulse})`);
        aura.addColorStop(0.6, `rgba(34, 211, 238, ${0.18 * pulse})`);
      } else {
        aura.addColorStop(
          0,
          kind === "crystal"
            ? `rgba(34, 211, 238, ${0.24 * pulse})`
            : `rgba(251, 191, 36, ${0.22 * pulse})`
        );
      }
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Dark earthen/basalt base pad
      ctx.fillStyle =
        kind === "crystal-drone" || kind === "maze-sentinel" ? "#081226" : PALETTE.earthDark;
      ctx.beginPath();
      ctx.ellipse(0, radius * 0.45, radius * 1.05, radius * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      if (kind === "maze-sentinel") {
        // Rotating cyan orbital warning ring
        ctx.save();
        ctx.rotate(elapsed * (isMoving ? 3.2 : 1.2) + phase);
        ctx.strokeStyle = hitFlash > 0.15 ? PALETTE.collisionCoral : "#22d3ee";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(0, 0, radius + 3.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Spinning octagonal cyan labyrinth sentinel core
        ctx.save();
        ctx.rotate(-elapsed * 1.8 + phase);
        const sentGrad = ctx.createRadialGradient(0, -1, 1, 0, 0, radius);
        sentGrad.addColorStop(0, "#ecfeff");
        sentGrad.addColorStop(0.45, hitFlash > 0.15 ? PALETTE.collisionCoral : "#22d3ee");
        sentGrad.addColorStop(1, "#0e7490");
        ctx.fillStyle = sentGrad;
        ctx.strokeStyle = hitFlash > 0.15 ? "#fecdd3" : "#a5f3fc";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const rr = i % 2 === 0 ? radius * 1.05 : radius * 0.78;
          const px = Math.cos(a) * rr;
          const py = Math.sin(a) * rr;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (kind === "spore-hazard") {
        // Pulsing orange-coral warning orbit ring for patrolling moving spore hazards
        ctx.save();
        ctx.rotate(-elapsed * (isMoving ? 2.8 : 1.1) + phase);
        ctx.strokeStyle = hitFlash > 0.15 ? PALETTE.collisionCoral : "#fb923c";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(0, 0, radius + 3.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Swirling orange spore cloud tendrils + fiery amber nucleus
        const podGrad = ctx.createRadialGradient(0, -1, 1, 0, 0, radius);
        podGrad.addColorStop(0, "#fef08a");
        podGrad.addColorStop(0.5, hitFlash > 0.15 ? PALETTE.collisionCoral : "#f97316");
        podGrad.addColorStop(1, "#7c2d12");
        ctx.fillStyle = podGrad;
        ctx.strokeStyle = hitFlash > 0.15 ? "#fecdd3" : "#fb923c";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 + elapsed * 2.2 + phase;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * radius * 0.68, Math.sin(a) * radius * 0.68, 2.0, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? "#fdba74" : "#fb7185";
          ctx.fill();
        }
      } else if (kind === "crystal-drone") {
        // Orbiting sentry warning ring for moving obstacle visibility
        ctx.save();
        ctx.rotate(elapsed * (isMoving ? 2.4 : 1.0) + phase);
        ctx.strokeStyle = hitFlash > 0.15 ? PALETTE.collisionCoral : "#818cf8";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, radius + 3.2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Spinning faceted prism crystal core
        ctx.save();
        ctx.rotate(Math.sin(elapsed * 2 + phase) * 0.22);
        const coreGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
        coreGrad.addColorStop(0, "#e0f2fe");
        coreGrad.addColorStop(0.45, hitFlash > 0.15 ? PALETTE.collisionCoral : "#38bdf8");
        coreGrad.addColorStop(1, "#4f46e5");
        ctx.fillStyle = coreGrad;
        ctx.strokeStyle = hitFlash > 0.15 ? "#fecdd3" : "#a5f3fc";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -radius * 1.25);
        ctx.lineTo(radius * 0.95, 0);
        ctx.lineTo(0, radius * 1.15);
        ctx.lineTo(-radius * 0.95, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (kind === "crystal") {
        // Faceted glowing cyan/amber fungal crystal cluster
        const primary = hitFlash > 0.15 ? PALETTE.collisionAmber : PALETTE.cyanBright;
        ctx.fillStyle = hitFlash > 0.15 ? "rgba(251, 191, 36, 0.75)" : "rgba(14, 116, 144, 0.85)";
        ctx.strokeStyle = primary;
        ctx.lineWidth = 1.4;

        ctx.beginPath();
        ctx.moveTo(0, -radius * 1.3);
        ctx.lineTo(radius * 0.72, -radius * 0.15);
        ctx.lineTo(radius * 0.48, radius * 0.55);
        ctx.lineTo(-radius * 0.48, radius * 0.55);
        ctx.lineTo(-radius * 0.72, -radius * 0.15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Side crystal shard
        ctx.beginPath();
        ctx.moveTo(radius * 0.5, -radius * 0.75);
        ctx.lineTo(radius * 1.05, -radius * 0.05);
        ctx.lineTo(radius * 0.65, radius * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Glowing thorny spore-pod cluster
        const rimColor = hitFlash > 0.15 ? PALETTE.collisionCoral : PALETTE.collisionAmber;
        ctx.fillStyle = hitFlash > 0.15 ? "rgba(251, 113, 133, 0.8)" : "rgba(52, 34, 22, 0.92)";
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = 1.5;

        const podBreath = 0.92 + 0.1 * Math.sin(elapsed * 3.1 + phase);
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.88 * podBreath, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cycling bioluminescent spore nodes orbiting pod
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + elapsed * 0.7 + phase;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * radius * 0.44, Math.sin(a) * radius * 0.44, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = rimColor;
          ctx.fill();
        }
      }

      // Impact ring when struck
      if (hitFlash > 0.05) {
        ctx.globalAlpha = hitFlash;
        ctx.strokeStyle = PALETTE.collisionAmber;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, radius + (1 - hitFlash) * 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }
  },

  /**
   * Renders cycling dormant spore obstacles, dead-end spur caps, and proximity/bloom warning visuals.
   */
  renderDormantSporeDeadEnds(state) {
    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;

    const bp = getBlueprintForLevel(state.currentLevel);
    // 1. Dead-End Cap Warning Signs
    for (const node of bp.deadEndNodes) {
      const pulse = 0.55 + 0.45 * Math.sin(elapsed * 3.6 + node.phase);
      ctx.save();
      if (state.currentState === GAME_STATES.PLAY) {
        const badgeY = node.y - 23;
        ctx.globalAlpha = 0.72 + pulse * 0.25;
        this.traceRoundedRect(ctx, node.x - 31, badgeY - 6, 62, 12, 4);
        ctx.fillStyle = "rgba(56, 28, 8, 0.9)";
        ctx.fill();
        ctx.strokeStyle = PALETTE.collisionAmber;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 8px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillStyle = "#fde68a";
        ctx.fillText("DEAD END", node.x, badgeY + 0.5);
      }
      ctx.restore();
    }

    // 2. Dormant / Warning / Blooming Spore Obstacles
    for (const sp of state.entities.dormantSpores) {
      const {
        x,
        y,
        radius,
        kind,
        cycleState,
        cycleTimer,
        cycleDuration,
        bloomProgress,
        warningLevel,
        isPlayerNear,
        hitFlash,
        wobble,
        phase,
      } = sp;

      const breath = 0.94 + 0.08 * Math.sin(elapsed * 2.8 + phase);
      const warnPulse = 0.5 + 0.5 * Math.sin(elapsed * 11 + phase);
      const jitterX =
        wobble > 0.01
          ? Math.sin(elapsed * 48 + phase) * wobble * 2.5
          : cycleState === "warning"
            ? Math.sin(elapsed * 32 + phase) * 0.9
            : 0;

      ctx.save();
      ctx.translate(x + jitterX, y);

      // Telegraph / warning visual ring
      if (warningLevel > 0.08 || isPlayerNear || bloomProgress > 0.1) {
        const ringR =
          radius +
          (cycleState === "warning" ? 6 + warnPulse * 6 : 4 + bloomProgress * 4);
        ctx.save();
        ctx.globalAlpha = Math.max(
          warningLevel * (0.45 + warnPulse * 0.45),
          bloomProgress * 0.65,
          isPlayerNear ? 0.65 : 0
        );
        ctx.setLineDash(cycleState === "warning" ? [4, 3] : []);
        ctx.strokeStyle =
          cycleState === "blooming" ? PALETTE.collisionCoral : PALETTE.collisionAmber;
        ctx.lineWidth = cycleState === "warning" ? 1.8 : 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Outer bioluminescent spore halo
      const haloR = radius * (2.2 + bloomProgress * 0.8);
      const halo = ctx.createRadialGradient(0, 0, 1.5, 0, 0, haloR);
      if (hitFlash > 0.1 || cycleState === "blooming") {
        halo.addColorStop(0, "rgba(251, 113, 133, 0.45)");
        halo.addColorStop(0.55, "rgba(251, 191, 36, 0.2)");
      } else if (cycleState === "warning") {
        halo.addColorStop(0, `rgba(251, 191, 36, ${0.38 + warnPulse * 0.24})`);
        halo.addColorStop(0.6, "rgba(245, 158, 11, 0.14)");
      } else {
        halo.addColorStop(0, "rgba(45, 212, 191, 0.26)");
        halo.addColorStop(0.6, "rgba(15, 118, 110, 0.12)");
      }
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Cycling radiating spore tendrils
      const armCount = kind === "deadend-cap" ? 6 : 5;
      for (let i = 0; i < armCount; i++) {
        const ang = (i / armCount) * Math.PI * 2 + elapsed * (0.6 + bloomProgress * 1.6) + phase;
        const reach = radius * (0.78 + bloomProgress * 0.45);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * reach, Math.sin(ang) * reach);
        ctx.strokeStyle =
          cycleState === "blooming"
            ? "#fda4af"
            : cycleState === "warning"
              ? PALETTE.collisionAmber
              : "rgba(94, 234, 212, 0.55)";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(Math.cos(ang) * reach, Math.sin(ang) * reach, 1.5 + bloomProgress * 0.6, 0, Math.PI * 2);
        ctx.fillStyle =
          cycleState === "blooming"
            ? PALETTE.collisionCoral
            : cycleState === "warning"
              ? PALETTE.collisionAmber
              : PALETTE.glowGreen;
        ctx.fill();
      }

      // Central spore bulb
      const drawR = radius * 0.78 * breath;
      ctx.beginPath();
      ctx.arc(0, 0, drawR, 0, Math.PI * 2);
      ctx.fillStyle =
        hitFlash > 0.15 || cycleState === "blooming"
          ? "rgba(159, 18, 57, 0.9)"
          : cycleState === "warning"
            ? "rgba(120, 53, 15, 0.92)"
            : "rgba(13, 48, 42, 0.92)";
      ctx.fill();
      ctx.strokeStyle =
        hitFlash > 0.15 || cycleState === "blooming"
          ? PALETTE.collisionCoral
          : cycleState === "warning"
            ? PALETTE.collisionAmber
            : "#5eead4";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Warning exclamation symbol or countdown badge in PLAY mode
      if (state.currentState === GAME_STATES.PLAY && (cycleState === "warning" || cycleState === "blooming" || isPlayerNear)) {
        const badgeText =
          cycleState === "warning"
            ? `! ${cycleTimer.toFixed(1)}s`
            : cycleState === "blooming"
              ? "BLOOM!"
              : "DORMANT";
        ctx.font = "700 8px 'Cascadia Mono', 'Consolas', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const bw = 44;
        ctx.fillStyle =
          cycleState === "blooming"
            ? "rgba(69, 10, 24, 0.92)"
            : "rgba(56, 30, 8, 0.92)";
        ctx.strokeStyle =
          cycleState === "blooming" ? PALETTE.collisionCoral : PALETTE.collisionAmber;
        ctx.lineWidth = 1;
        this.traceRoundedRect(ctx, -bw * 0.5, -radius - 15, bw, 11, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cycleState === "blooming" ? "#fecdd3" : "#fde68a";
        ctx.fillText(badgeText, 0, -radius - 9.2);
      }

      ctx.restore();
    }
  },

  /**
   * Renders the Fantasy Fungal Explorer character on the hyphae pathways with
   * smooth running & idle animations, 2D movement-direction expression,
   * walking footstep particles, and layered bioluminescent glowing effects.
   */
  renderPlayer(state) {
    const player = state.entities.player;
    if (!player) return;

    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;
    const {
      x,
      y,
      smoothFacing,
      smoothDirX,
      smoothDirY,
      runBlend,
      runCycle,
      idleTime,
      trailParticles,
      footstepRings,
    } = player;

    // Effective horizontal facing factor (keeps smooth directional turn feel)
    const dirSign = smoothFacing >= 0 ? 1 : -1;
    const turnSquash = Math.max(0.55, Math.abs(smoothFacing));

    // 1. Walking footstep rings & trailing glowing spore particles
    ctx.save();
    for (const ring of footstepRings) {
      if (!ring.active) continue;
      ctx.globalAlpha = ring.alpha * 0.7;
      ctx.strokeStyle = ring.isCyan ? PALETTE.cyanBright : PALETTE.particleGreen;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y + 1, ring.radius, ring.radius * 0.48, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const mote of trailParticles) {
      if (!mote.active) continue;
      const ratio = Math.max(0, mote.life / mote.maxLife);
      const color = mote.isCyan ? PALETTE.cyanBright : PALETTE.particleGreen;

      ctx.globalAlpha = ratio * 0.32;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.radius * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.globalAlpha = ratio * 0.9;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.radius * (0.55 + ratio * 0.55), 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.restore();

    // 2. Multi-layered glowing character aura, rotating idle spore ring & contact shadow
    ctx.save();
    const auraPulse = 0.84 + 0.16 * Math.sin(elapsed * 3.2);
    const auraRadius = (24 + runBlend * 8) * auraPulse;
    const groundAura = ctx.createRadialGradient(x, y, 2, x, y, auraRadius);
    groundAura.addColorStop(0, "rgba(103, 232, 249, 0.4)");
    groundAura.addColorStop(0.5, "rgba(52, 211, 153, 0.2)");
    groundAura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = groundAura;
    ctx.beginPath();
    ctx.ellipse(x, y + 1, auraRadius, auraRadius * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle pulsing mycelial rune ring beneath feet during idle
    if (runBlend < 0.85) {
      ctx.globalAlpha = (1 - runBlend) * (0.35 + 0.18 * Math.sin(idleTime * 2.4));
      ctx.strokeStyle = PALETTE.cyanBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.ellipse(x, y + 1, 13.5, 6, 0, idleTime * 0.9, idleTime * 0.9 + Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    if (player.boundaryFlash > 0.02) {
      ctx.globalAlpha = player.boundaryFlash * 0.65;
      ctx.strokeStyle = PALETTE.cyanBright;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y + 1, 14, 6.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = "rgba(2, 8, 7, 0.7)";
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 9.5 - runBlend * 1.4, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Character local animation metrics (idle breathing vs dynamic stride & squash-stretch)
    const idleBob = Math.sin(idleTime * 2.8) * 1.35 * (1 - runBlend);
    const idleBreath = Math.sin(idleTime * 2.8) * 0.04 * (1 - runBlend);
    const runWave = Math.sin(runCycle);
    const runBounce = Math.abs(runWave) * 3.8 * runBlend;
    const bodyY = idleBob - runBounce;
    const stride = runWave * runBlend;
    const verticalLift = smoothDirY * 1.6 * runBlend;

    // Subtle squash & stretch on stride apex/impact
    const stretchY = 1 + (Math.abs(runWave) - 0.5) * 0.1 * runBlend + idleBreath * 0.5;
    const squashX = (1 / stretchY) * turnSquash;

    // Directional lean & cap lag
    const lean = smoothDirX * 0.16 * runBlend + Math.sin(idleTime * 1.5) * 0.025 * (1 - runBlend);
    const capLagY = -Math.sin(runCycle - 0.6) * 1.2 * runBlend;
    const capTilt =
      Math.sin(idleTime * 1.8) * 0.055 * (1 - runBlend) -
      smoothDirX * 0.08 * runBlend;

    ctx.save();
    ctx.translate(x, y);

    // 4. Directional flowing bioluminescent scarf / cape tail (streams opposite 2D velocity)
    const trailDirX = Math.abs(smoothDirX) > 0.15 ? -smoothDirX : -dirSign;
    const trailDirY = -smoothDirY;
    const scarfFlutter = Math.sin(elapsed * 6.5 + runCycle * 1.5) * (1.8 + runBlend * 3.2);
    const scarfLen = 13 + runBlend * 10;

    ctx.save();
    ctx.translate(0, bodyY - 12);
    ctx.fillStyle = "rgba(14, 116, 144, 0.88)";
    ctx.strokeStyle = PALETTE.cyanBright;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(trailDirX * 2.5, -2);
    ctx.quadraticCurveTo(
      trailDirX * (scarfLen * 0.6),
      trailDirY * 3 + scarfFlutter * 0.45,
      trailDirX * scarfLen,
      4 + trailDirY * 6 + scarfFlutter
    );
    ctx.quadraticCurveTo(
      trailDirX * (scarfLen * 0.45),
      6 + trailDirY * 3 + scarfFlutter * 0.5,
      trailDirX * 1.5,
      3
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 5. Articulated explorer legs & glowing-sole boots (scaled with directional stride)
    const strideSpan = 7.0 * (0.65 + 0.35 * Math.abs(smoothDirX));
    const backFootX = -stride * strideSpan;
    const backFootY = -Math.max(0, -stride) * 4.2 + verticalLift * 0.35;
    const frontFootX = stride * strideSpan;
    const frontFootY = -Math.max(0, stride) * 4.2 - verticalLift * 0.35;

    // Back leg + boot
    ctx.strokeStyle = "#102820";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-smoothFacing * 2.2, bodyY - 7);
    ctx.lineTo(backFootX, backFootY - 1.5);
    ctx.stroke();

    ctx.fillStyle = PALETTE.barkHighlight;
    ctx.beginPath();
    ctx.ellipse(backFootX + dirSign * 1.2, backFootY - 1, 3.4, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front leg + boot
    ctx.strokeStyle = "#183c30";
    ctx.beginPath();
    ctx.moveTo(smoothFacing * 2.2, bodyY - 7);
    ctx.lineTo(frontFootX, frontFootY - 1.5);
    ctx.stroke();

    ctx.fillStyle = "#5c3c27";
    ctx.beginPath();
    ctx.ellipse(frontFootX + dirSign * 1.4, frontFootY - 1, 3.6, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.cyanBright;
    ctx.fillRect(frontFootX - 1.5, frontFootY + 0.5, 4.2, 1.1);

    // 6. Upper torso, cloak, spore-lantern, directional eyes & glowing fungal cap
    ctx.translate(0, bodyY);
    ctx.rotate(lean);
    ctx.scale(squashX, stretchY);

    // Soft glowing character body aura
    const bodyGlow = ctx.createRadialGradient(0, -14, 2, 0, -14, 22);
    bodyGlow.addColorStop(0, "rgba(34, 211, 238, 0.22)");
    bodyGlow.addColorStop(0.6, "rgba(74, 222, 128, 0.1)");
    bodyGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bodyGlow;
    ctx.beginPath();
    ctx.arc(0, -14, 22, 0, Math.PI * 2);
    ctx.fill();

    // Cloak torso
    const cloakGrad = ctx.createLinearGradient(0, -18, 0, -4);
    cloakGrad.addColorStop(0, "#165944");
    cloakGrad.addColorStop(1, "#0b2e22");
    ctx.fillStyle = cloakGrad;
    ctx.strokeStyle = "rgba(103, 232, 249, 0.78)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-6.5, -5.5);
    ctx.quadraticCurveTo(-7.5, -13, -4.5, -17.5);
    ctx.lineTo(4.5, -17.5);
    ctx.quadraticCurveTo(7.5, -13, 6.5, -5.5);
    ctx.quadraticCurveTo(0, -3.5, -6.5, -5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Leather explorer satchel strap
    ctx.strokeStyle = PALETTE.barkHighlight;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-dirSign * 4.5, -16);
    ctx.lineTo(dirSign * 4.5, -8.5);
    ctx.stroke();

    // Swinging glowing spore-lantern on front arm
    const lanternSwing =
      Math.sin(runCycle) * 2.6 * runBlend +
      Math.sin(idleTime * 2.2) * 0.9 * (1 - runBlend);
    const lanternX = dirSign * 8.6 + lanternSwing * 0.45;
    const lanternY = -10.5 + Math.abs(lanternSwing) * 0.25 + smoothDirY * 1.2 * runBlend;

    ctx.strokeStyle = PALETTE.barkHighlight;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(dirSign * 4.5, -13.5);
    ctx.lineTo(lanternX, lanternY - 2.5);
    ctx.stroke();

    const lanternGlow = ctx.createRadialGradient(lanternX, lanternY, 1, lanternX, lanternY, 13);
    lanternGlow.addColorStop(0, "rgba(103, 232, 249, 0.78)");
    lanternGlow.addColorStop(0.55, "rgba(74, 222, 128, 0.28)");
    lanternGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lanternGlow;
    ctx.beginPath();
    ctx.arc(lanternX, lanternY, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(lanternX, lanternY, 2.7, 0, Math.PI * 2);
    ctx.fillStyle = "#e0f2fe";
    ctx.fill();

    // Head peek under mushroom cap + 2D directional glowing cyan eyes
    ctx.fillStyle = "#061511";
    ctx.beginPath();
    ctx.arc(0, -18.5, 5.2, 0, Math.PI * 2);
    ctx.fill();

    const blinkPhase = idleTime % 4.2;
    const isBlinking = runBlend < 0.2 && blinkPhase > 4.02;
    const eyeShiftX = smoothDirX * 2.2;
    const eyeShiftY = -18.2 + smoothDirY * 1.1;

    if (!isBlinking) {
      ctx.fillStyle = PALETTE.cyanBright;
      ctx.beginPath();
      ctx.arc(eyeShiftX - 1.7, eyeShiftY, 1.25, 0, Math.PI * 2);
      ctx.arc(eyeShiftX + 1.9, eyeShiftY, 1.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(eyeShiftX - 1.5, eyeShiftY - 0.3, 0.55, 0, Math.PI * 2);
      ctx.arc(eyeShiftX + 2.1, eyeShiftY - 0.3, 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = PALETTE.cyanBright;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(eyeShiftX - 2.6, eyeShiftY);
      ctx.lineTo(eyeShiftX - 0.8, eyeShiftY);
      ctx.moveTo(eyeShiftX + 1, eyeShiftY);
      ctx.lineTo(eyeShiftX + 2.8, eyeShiftY);
      ctx.stroke();
    }

    // 7. Fantasy Bioluminescent Mushroom Cap Hat with secondary bounce lag
    ctx.save();
    ctx.translate(0, -21.5 + capLagY);
    ctx.rotate(capTilt);
    ctx.scale(1 + idleBreath, 1 - idleBreath * 0.6);

    const capHalo = ctx.createRadialGradient(0, -4, 3, 0, -4, 24);
    capHalo.addColorStop(0, "rgba(74, 222, 128, 0.36)");
    capHalo.addColorStop(0.55, "rgba(34, 211, 238, 0.22)");
    capHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = capHalo;
    ctx.beginPath();
    ctx.arc(0, -4, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#082923";
    ctx.beginPath();
    ctx.ellipse(0, 1.5, 13.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    const capGrad = ctx.createLinearGradient(0, -14, 0, 3);
    capGrad.addColorStop(0, "#2dd4bf");
    capGrad.addColorStop(0.45, "#0f766e");
    capGrad.addColorStop(1, "#064e3b");

    ctx.fillStyle = capGrad;
    ctx.strokeStyle = PALETTE.cyanBright;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(-14, 1.5);
    ctx.bezierCurveTo(-15, -9, -7, -14.5, 0, -14.5);
    ctx.bezierCurveTo(7, -14.5, 15, -9, 14, 1.5);
    ctx.quadraticCurveTo(0, 5.2, -14, 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const capPulse = 0.72 + 0.28 * Math.sin(elapsed * 3.5);
    ctx.globalAlpha = capPulse;
    const spots = [
      { sx: -6.5, sy: -4.5, r: 2.1, color: PALETTE.cyanBright },
      { sx: -1, sy: -8.5, r: 2.4, color: PALETTE.particleGreen },
      { sx: 5.8, sy: -5.2, r: 1.9, color: PALETTE.cyanBright },
      { sx: 2.2, sy: -2, r: 1.4, color: "#e0f2fe" },
    ];
    for (const s of spots) {
      ctx.beginPath();
      ctx.arc(s.sx, s.sy, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
    }

    ctx.restore();
    ctx.restore();
  },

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
   * Renders glowing water transfer pulses from clicked siphons to linked vessels,
   * smooth pointer hover reticle, and click ripple/burst feedback.
   */
  renderClickFeedbackLayer(state) {
    const ctx = this.ctx;

    // 1. Transfer pulses traveling from clicked siphons to linked clepsydra vessels
    for (const pulse of state.environment.transferPulses) {
      if (!pulse.active) continue;
      const t = pulse.progress;
      const arcLift = Math.sin(t * Math.PI) * -28;
      const px = pulse.startX + (pulse.targetX - pulse.startX) * t;
      const py = pulse.startY + (pulse.targetY - pulse.startY) * t + arcLift;
      const angle = Math.atan2(
        pulse.targetY - pulse.startY + Math.cos(t * Math.PI) * -28 * Math.PI,
        pulse.targetX - pulse.startX
      );
      this.drawWaterDroplet(ctx, px, py, 4.2, angle, true);
    }

    // 2. Expanding click burst rings, splash motes & feedback labels
    ctx.save();
    for (const burst of state.environment.clickBursts) {
      if (!burst.active) continue;

      ctx.globalAlpha = burst.alpha;
      ctx.strokeStyle = burst.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(burst.x, burst.y, burst.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = burst.alpha * 0.55;
      ctx.strokeStyle = PALETTE.waterSky;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(burst.x, burst.y, burst.radius * 0.58, 0, Math.PI * 2);
      ctx.stroke();

      // 6 tiny radial splash motes
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + burst.radius * 0.04;
        const mx = burst.x + Math.cos(a) * burst.radius * 0.85;
        const my = burst.y + Math.sin(a) * burst.radius * 0.85;
        ctx.globalAlpha = burst.alpha * 0.85;
        ctx.fillStyle = i % 2 === 0 ? PALETTE.cyanBright : PALETTE.waterBlue;
        ctx.beginPath();
        ctx.arc(mx, my, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (burst.label) {
        ctx.globalAlpha = Math.min(1, burst.alpha * 1.3);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 10.5px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillStyle = "#e0f2fe";
        ctx.fillText(burst.label, burst.x, burst.y - 16 - burst.floatY);
      }
    }
    ctx.restore();

    // 3. Smooth damped cursor aura when hovering interactive game objects in PLAY mode
    const ptr = state.input.pointer;
    if (state.currentState === GAME_STATES.PLAY && ptr.active && ptr.hoverType) {
      ctx.save();
      const halo = ctx.createRadialGradient(
        ptr.smoothX,
        ptr.smoothY,
        2,
        ptr.smoothX,
        ptr.smoothY,
        20
      );
      halo.addColorStop(0, "rgba(103, 232, 249, 0.32)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ptr.smoothX, ptr.smoothY, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(186, 230, 253, 0.72)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ptr.smoothX, ptr.smoothY, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  },

  /**
   * Renders visual collision feedback: glowing amber/cyan obstacle impact sparks,
   * player recoil ring, and pathway boundary contact glow arc.
   */
  renderCollisionFeedbackLayer(state) {
    const ctx = this.ctx;
    const player = state.entities.player;

    // 1. Pathway boundary contact arc
    if (player && player.boundaryContact && player.boundaryContact.alpha > 0.02) {
      const bc = player.boundaryContact;
      const baseAngle = Math.atan2(bc.ny, bc.nx);
      ctx.save();
      ctx.globalAlpha = bc.alpha * 0.85;
      ctx.strokeStyle = PALETTE.cyanBright;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(bc.x, bc.y, 12, baseAngle - 0.85, baseAngle + 0.85);
      ctx.stroke();

      ctx.globalAlpha = bc.alpha * 0.45;
      ctx.strokeStyle = PALETTE.glowGreen;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(bc.x, bc.y, 15, baseAngle - 0.6, baseAngle + 0.6);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Player obstacle-impact flash ring
    if (player && player.collisionFlash > 0.02) {
      ctx.save();
      ctx.globalAlpha = player.collisionFlash * 0.85;
      ctx.strokeStyle = PALETTE.collisionAmber;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(
        player.x,
        player.y - 6,
        player.radius + 6 + (1 - player.collisionFlash) * 10,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();
    }

    // 3. Collision impact sparks
    ctx.save();
    for (const sp of state.environment.collisionSparks) {
      if (!sp.active) continue;
      const ratio = Math.max(0, sp.life / sp.maxLife);
      ctx.globalAlpha = ratio * 0.35;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.radius * 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = ratio;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  },

  /**
   * Renders animated clepsydra gates across the hyphae racing circuit with clear
   * open/closed visual states, sliding energy leaves, vessel tethers, and countdown bars.
   */
  renderGates(state) {
    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;

    for (const gate of state.entities.gates) {
      const {
        x,
        y,
        angle,
        halfSpan,
        isOpen,
        openProgress,
        openTimer,
        openDuration,
        closingWarning,
        isHovered,
        hoverGlow,
        isProximityTarget,
        hitFlash,
        rejectFlash,
        pulseFlash,
        tetherFlash,
        phase,
      } = gate;

      const gx = rejectFlash > 0.02 ? x + Math.sin(elapsed * 64 + phase) * rejectFlash * 3 : x;
      const vessel = GameEngine.getGateLinkedVessel(gate);
      const waterReady = GameEngine.isGateUnlockAllowed(gate);

      const prereqGate = GameEngine.getPrerequisiteGate(gate);
      const seqBlocked = Boolean(prereqGate && prereqGate.passCount === 0);

      // 1. Energetic tether connecting linked clepsydra vessel (or sequence prereq) to gate
      if (tetherFlash > 0.02 || hoverGlow > 0.08 || isProximityTarget || seqBlocked) {
        if (seqBlocked && prereqGate) {
          ctx.save();
          ctx.globalAlpha = hoverGlow > 0.08 || isProximityTarget ? 0.65 : 0.34;
          ctx.setLineDash([4, 5]);
          ctx.lineDashOffset = -elapsed * 24;
          ctx.strokeStyle = PALETTE.collisionAmber;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(prereqGate.x, prereqGate.y);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.restore();
        } else if (vessel) {
          ctx.save();
          ctx.globalAlpha = Math.max(tetherFlash * 0.72, hoverGlow * 0.5, isProximityTarget ? 0.45 : 0);
          ctx.setLineDash([6, 6]);
          ctx.lineDashOffset = -elapsed * 32;
          ctx.strokeStyle = isOpen
            ? PALETTE.particleGreen
            : waterReady
              ? PALETTE.cyanBright
              : PALETTE.collisionCoral;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(vessel.x, vessel.y);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 2. Rotated gate portal & animated sliding leaves
      ctx.save();
      ctx.translate(gx, y);
      ctx.rotate(angle);

      const flashWarn = closingWarning && Math.sin(elapsed * 16) > 0;
      const primaryColor = isOpen
        ? flashWarn
          ? PALETTE.collisionAmber
          : PALETTE.particleGreen
        : hitFlash > 0.15
          ? PALETTE.collisionCoral
          : waterReady
            ? PALETTE.cyanBright
            : PALETTE.collisionCoral;

      // Portal floor glow channel
      ctx.fillStyle = isOpen
        ? flashWarn
          ? "rgba(251, 191, 36, 0.22)"
          : "rgba(52, 211, 153, 0.2)"
        : "rgba(251, 113, 133, 0.15)";
      ctx.fillRect(-10, -halfSpan, 20, halfSpan * 2);

      // Retracting sliding barrier leaves (-halfSpan..-slideOffset and +slideOffset..+halfSpan)
      const slideOffset = openProgress * (halfSpan * 0.88);
      const leafLen = Math.max(3, halfSpan - slideOffset);

      for (const side of [-1, 1]) {
        const yOuter = side * halfSpan;
        const yInner = side * slideOffset;
        const rectY = side === -1 ? yOuter : yInner;

        ctx.fillStyle = isOpen
          ? "rgba(16, 185, 129, 0.42)"
          : hitFlash > 0.15
            ? "rgba(251, 113, 133, 0.65)"
            : "rgba(88, 22, 38, 0.72)";
        ctx.fillRect(-4.5, rectY, 9, leafLen);

        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 1.6 + hoverGlow * 0.6 + pulseFlash * 0.6;
        ctx.strokeRect(-4.5, rectY, 9, leafLen);

        // Luminous edge laser core
        ctx.beginPath();
        ctx.moveTo(0, yOuter);
        ctx.lineTo(0, yInner);
        ctx.strokeStyle = isOpen ? "#a7f3d0" : "#fecdd3";
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      // Center iris lock seal when barrier leaves are nearly closed
      if (openProgress < 0.45) {
        const sealScale = 1 - openProgress / 0.45;
        ctx.save();
        ctx.scale(sealScale, sealScale);
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(7, 0);
        ctx.lineTo(0, 7);
        ctx.lineTo(-7, 0);
        ctx.closePath();
        ctx.fillStyle = waterReady ? PALETTE.cyanBright : PALETTE.collisionCoral;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // Flanking mycelial gate emitter pylons
      for (const side of [-1, 1]) {
        const py = side * halfSpan;
        ctx.beginPath();
        ctx.arc(0, py, 5.8, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.barkDark;
        ctx.fill();
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, py, 2.3 + Math.sin(elapsed * 4 + phase) * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = primaryColor;
        ctx.fill();
      }

      ctx.restore();

      // 3. Upright status badge & timed countdown bar above gate
      if (state.currentState === GAME_STATES.PLAY) {
        const badgeY = y - 28;
        let label = "LOCKED";
        let badgeW = 58;
        let strokeCol = PALETTE.collisionCoral;
        let fillCol = "rgba(58, 14, 26, 0.9)";
        let textCol = "#fecdd3";
        let alpha = 0.78;

        if (isOpen) {
          if (gate.timedChallenge && gate.timedWindowRemaining > 0) {
            label = `RUSH ${gate.timedWindowRemaining.toFixed(1)}s • +${gate.timedBonusPoints || 175}`;
            badgeW = 108;
            strokeCol = closingWarning ? PALETTE.collisionAmber : PALETTE.cyanBright;
            fillCol = "rgba(8, 42, 64, 0.94)";
            textCol = "#a5f3fc";
          } else {
            label = closingWarning
              ? `CLOSING ${openTimer.toFixed(1)}s`
              : `OPEN • ${openTimer.toFixed(1)}s`;
            badgeW = 84;
            strokeCol = closingWarning ? PALETTE.collisionAmber : PALETTE.particleGreen;
            fillCol = closingWarning ? "rgba(66, 40, 8, 0.92)" : "rgba(6, 46, 38, 0.92)";
            textCol = closingWarning ? "#fde68a" : "#bbf7d0";
          }
          alpha = 1;
        } else if (rejectFlash > 0.15) {
          label = seqBlocked && prereqGate ? `SEQ ${gate.sequenceStep} • PASS FIRST` : "LOCKED • MISMATCH";
          badgeW = 104;
          strokeCol = seqBlocked ? PALETTE.collisionAmber : PALETTE.collisionCoral;
          fillCol = seqBlocked ? "rgba(66, 36, 8, 0.95)" : "rgba(69, 14, 28, 0.95)";
          textCol = seqBlocked ? "#fde68a" : "#fecdd3";
          alpha = 1;
        } else if (seqBlocked && prereqGate) {
          label = `SEQ ${gate.sequenceStep} • LOCKED`;
          badgeW = 86;
          strokeCol = PALETTE.collisionAmber;
          fillCol = "rgba(56, 30, 8, 0.9)";
          textCol = "#fde68a";
          alpha = isHovered || isProximityTarget ? 0.98 : 0.8;
        } else if (waterReady) {
          label = isProximityTarget ? "[SPACE] UNLOCK" : "CLICK UNLOCK";
          badgeW = 86;
          strokeCol = PALETTE.cyanBright;
          fillCol = "rgba(8, 47, 73, 0.92)";
          textCol = "#e0f2fe";
          alpha = 0.95;
        } else if (isHovered || isProximityTarget || hitFlash > 0.1) {
          label = vessel ? `ALIGN ${vessel.label}` : "LOCKED";
          badgeW = 76;
          alpha = 0.96;
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        this.traceRoundedRect(ctx, gx - badgeW * 0.5, badgeY - 7, badgeW, 14, 4);
        ctx.fillStyle = fillCol;
        ctx.fill();
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 9px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillStyle = textCol;
        ctx.fillText(label, gx, badgeY + 0.5);

        if (isOpen && openDuration > 0) {
          const ratio = Math.max(0, Math.min(1, openTimer / openDuration));
          ctx.fillStyle = strokeCol;
          ctx.fillRect(gx - badgeW * 0.5 + 3, badgeY + 5, (badgeW - 6) * ratio, 1.8);
        }
        ctx.restore();
      }
    }
  },

  /**
   * Renders color-coded Red, Amber, and Cyan barriers across branch pathways
   * with layered glowing plasma cores, emitter pylons, activation rings, and timers.
   */
  renderBarriers(state) {
    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;
    const beatPulse = state.dripTiming.beatPulse || 0;

    for (const barrier of state.entities.barriers) {
      const {
        x,
        y,
        angle,
        halfSpan,
        colorMode,
        cycleTimer,
        cycleDuration,
        isActivated,
        activationTimer,
        activationProgress,
        activationPulse,
        shiftFlash,
        hitFlash,
        isHovered,
        hoverGlow,
        isProximityTarget,
        phase,
      } = barrier;

      const spec = BARRIER_COLOR_CONFIG[colorMode] || BARRIER_COLOR_CONFIG.red;
      const pulseWave = 0.72 + 0.28 * Math.sin(elapsed * 4.5 + phase);
      const glowStrength = (0.55 + activationProgress * 0.45) * (pulseWave + beatPulse * 0.2);

      // 1. Soft atmospheric radial glow beneath barrier span
      ctx.save();
      const auraR = halfSpan * (1.85 + hoverGlow * 0.25 + activationPulse * 0.35 + hitFlash * 0.3);
      const aura = ctx.createRadialGradient(x, y, 2, x, y, auraR);
      aura.addColorStop(0, spec.glowRgba);
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.globalAlpha = glowStrength;
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(x, y, auraR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Rotated barrier beam spanning the branch corridor
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Expanding activation burst ring
      if (activationPulse > 0.03 || shiftFlash > 0.03) {
        const ringAlpha = Math.max(activationPulse, shiftFlash * 0.75);
        ctx.save();
        ctx.globalAlpha = ringAlpha;
        ctx.strokeStyle = spec.stroke;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 12 + (1 - ringAlpha) * 14, halfSpan * 1.15, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Outer energy sheath
      ctx.save();
      ctx.globalAlpha = isActivated ? 0.55 + hitFlash * 0.35 : 0.38;
      ctx.fillStyle = spec.tintRgba;
      ctx.fillRect(-5, -halfSpan, 10, halfSpan * 2);
      ctx.restore();

      // Multi-layer glowing plasma laser beam
      const beamSpan = isActivated ? halfSpan : halfSpan * activationProgress;
      ctx.save();
      ctx.lineCap = "round";

      // Wide outer glow halo
      ctx.globalAlpha = isActivated ? 0.42 + hoverGlow * 0.2 + hitFlash * 0.35 : 0.22;
      ctx.strokeStyle = spec.stroke;
      ctx.lineWidth = 9 + hoverGlow * 2.5 + hitFlash * 3;
      ctx.beginPath();
      ctx.moveTo(0, -beamSpan);
      ctx.lineTo(0, beamSpan);
      ctx.stroke();

      // Crisp primary colored beam
      ctx.globalAlpha = isActivated ? 0.95 : 0.65;
      ctx.strokeStyle = spec.stroke;
      ctx.lineWidth = colorMode === "cyan" ? 3.2 : 4.2;
      if (colorMode === "cyan") {
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -elapsed * 28;
      } else if (!isActivated) {
        ctx.setLineDash([4, 4]);
      }
      ctx.beginPath();
      ctx.moveTo(0, -beamSpan);
      ctx.lineTo(0, beamSpan);
      ctx.stroke();

      // Inner white-hot luminescent filament
      ctx.setLineDash([]);
      ctx.globalAlpha = isActivated ? 0.88 : 0.45;
      ctx.strokeStyle = spec.core;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -beamSpan * 0.92);
      ctx.lineTo(0, beamSpan * 0.92);
      ctx.stroke();
      ctx.restore();

      // Center diamond energy node (solid when blocking, hollow ring when passable cyan)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(6, 0);
      ctx.lineTo(0, 6);
      ctx.lineTo(-6, 0);
      ctx.closePath();
      if (colorMode === "cyan") {
        ctx.fillStyle = "rgba(8, 47, 73, 0.72)";
        ctx.fill();
      } else {
        ctx.fillStyle = spec.stroke;
        ctx.fill();
      }
      ctx.strokeStyle = spec.core;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();

      // Flanking mycelial barrier emitter pylons
      for (const side of [-1, 1]) {
        const py = side * halfSpan;
        ctx.beginPath();
        ctx.arc(0, py, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.barkDark;
        ctx.fill();
        ctx.strokeStyle = spec.stroke;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, py, 2.2 + beatPulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = spec.core;
        ctx.fill();
      }

      ctx.restore();

      // 3. Compact status & timer badge in PLAY mode
      if (state.currentState === GAME_STATES.PLAY) {
        const badgeY = y - 24;
        const label = !isActivated
          ? `ARM ${activationTimer.toFixed(1)}s`
          : colorMode === "cyan"
            ? `CYAN PASS ${cycleTimer.toFixed(1)}s`
            : `${spec.label} • ${cycleTimer.toFixed(1)}s`;
        const bw = colorMode === "cyan" ? 84 : 74;

        ctx.save();
        ctx.globalAlpha = isHovered || isProximityTarget || hitFlash > 0.1 || !isActivated ? 0.98 : 0.82;
        this.traceRoundedRect(ctx, x - bw * 0.5, badgeY - 6.5, bw, 13, 4);
        ctx.fillStyle = spec.badgeBg;
        ctx.fill();
        ctx.strokeStyle = spec.stroke;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 8.5px 'Cascadia Mono', 'Consolas', monospace";
        ctx.fillStyle = spec.badgeText;
        ctx.fillText(label, x, badgeY + 0.5);

        if (isActivated && cycleDuration > 0) {
          const ratio = Math.max(0, Math.min(1, cycleTimer / cycleDuration));
          ctx.fillStyle = spec.stroke;
          ctx.fillRect(x - bw * 0.5 + 3, badgeY + 4.5, (bw - 6) * ratio, 1.5);
        }
        ctx.restore();
      }
    }
  },

  /**
   * Renders beginner-friendly Level 1 tutorial visual aids: glowing outer circuit
   * direction chevrons, labeled Siphon Stations, objective beacons, and the
   * 4-step Tutorial Guide Pill above the bottom Track Dock.
   */
  renderTutorialEnvironment(state) {
    const level = GameEngine.getCurrentLevel();
    if (!level.isTutorial || state.currentState !== GAME_STATES.PLAY) return;

    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;
    const tut = state.tutorial;

    ctx.save();

    // 1. Gentle glowing route direction chevrons along the outer tutorial hyphae circuit
    for (let sIdx = 0; sIdx < MAIN_CIRCUIT_SEGMENTS.length; sIdx++) {
      const segEntry = TRACK_NETWORK.segmentMap[MAIN_CIRCUIT_SEGMENTS[sIdx].id];
      if (!segEntry) continue;
      for (const u of [0.22, 0.78]) {
        const sample = sampleSegmentLut(segEntry.lut, segEntry.lut.totalLength * u);
        const pulse = 0.22 + 0.25 * (0.5 + 0.5 * Math.sin(elapsed * 3.2 - sIdx - u * 4));
        ctx.save();
        ctx.translate(sample.x, sample.y);
        ctx.rotate(sample.angle);
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = PALETTE.glowGreen;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(-4, -4);
        ctx.lineTo(3, 0);
        ctx.lineTo(-4, 4);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 2. Clear glowing Siphon Station signposts flanking West & East stations
    for (const siphon of state.environment.siphons) {
      const { joint, basin, label } = siphon.config;
      const sx = joint.x < 500 ? joint.x + 12 : joint.x - 12;
      const sy = basin.y + basin.height + 14;
      ctx.save();
      ctx.globalAlpha = 0.86;
      this.traceRoundedRect(ctx, sx - 42, sy - 7, 84, 14, 4);
      ctx.fillStyle = "rgba(6, 26, 38, 0.86)";
      ctx.fill();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "700 8.5px 'Cascadia Mono', 'Consolas', monospace";
      ctx.fillStyle = PALETTE.waterMist;
      ctx.fillText(label, sx, sy + 0.5);
      ctx.restore();
    }

    // 3. Pulsing objective beacon ring highlighting the active tutorial target
    let beacon = null;
    if (!tut.completed) {
      if (tut.stepIndex === 0 && state.entities.player) {
        beacon = { x: state.entities.player.x, y: state.entities.player.y - 6, r: 24, color: PALETTE.particleGreen };
      } else if (tut.stepIndex === 1 && state.environment.siphons[0]) {
        const s0 = state.environment.siphons[0].config;
        beacon = { x: s0.joint.x, y: s0.joint.y, r: 24, color: PALETTE.waterSky };
      } else if (tut.stepIndex === 2) {
        const readyV =
          state.entities.clepsydraVessels.find((v) => !v.isAligned && v.isMatched) ||
          state.entities.clepsydraVessels.find((v) => !v.isAligned);
        if (readyV) {
          beacon = { x: readyV.x, y: readyV.y, r: 34, color: PALETTE.cyanBright };
        }
      } else if (tut.stepIndex === 3) {
        const openG =
          state.entities.gates.find((g) => g.isOpen) ||
          state.entities.gates[0];
        if (openG) {
          beacon = { x: openG.x, y: openG.y, r: 26, color: PALETTE.particleGreen };
        }
      }
    }

    if (beacon) {
      const wave = (elapsed * 1.4) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - wave) * 0.85;
      ctx.strokeStyle = beacon.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(beacon.x, beacon.y, beacon.r + wave * 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Compact Tutorial Step Pill positioned cleanly between bottom track and HUD dock
    const showComplete = tut.completed && tut.completeBannerTimer > 0;
    if (!tut.completed || showComplete) {
      const prompts = [
        "STEP 1/4: Move the explorer along the glowing hyphae using WASD or Arrow keys",
        "STEP 2/4: Click a glowing WEST / EAST SIPHON station to surge water to vessels",
        "STEP 3/4: Match water to the Target Band, then Click Vessel or press SPACE to Align",
        "STEP 4/4: Ride through an Unlocked Green Gate (or Cyan Barrier) to finish Tutorial",
      ];
      const msg = showComplete
        ? "TUTORIAL COMPLETE (+150) — Keep aligning all 4 Clepsydra Vessels!"
        : prompts[Math.min(3, tut.stepIndex)];

      const boxW = 548;
      const boxH = 24;
      const boxX = 500 - boxW * 0.5;
      const boxY = 456;

      this.traceRoundedRect(ctx, boxX, boxY, boxW, boxH, 13);
      ctx.fillStyle = showComplete ? "rgba(6, 46, 38, 0.9)" : "rgba(5, 22, 26, 0.88)";
      ctx.fill();
      ctx.strokeStyle = showComplete ? PALETTE.particleGreen : PALETTE.cyanBright;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Step progress pips on left
      for (let i = 0; i < 4; i++) {
        const pipX = boxX + 16 + i * 11;
        const pipY = boxY + boxH * 0.5;
        const done = tut.completed || i < tut.stepIndex;
        const active = !tut.completed && i === tut.stepIndex;
        ctx.beginPath();
        ctx.arc(pipX, pipY, active ? 3.6 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = done
          ? PALETTE.particleGreen
          : active
            ? PALETTE.cyanBright
            : "rgba(148, 163, 184, 0.35)";
        ctx.fill();
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = "600 10.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillStyle = showComplete ? "#bbf7d0" : "#e0f2fe";
      ctx.fillText(msg, boxX + 64, boxY + boxH * 0.5 + 0.5);
    }

    ctx.restore();
  },

  /**
   * Renders the Start/Finish Clepsydra Portal at node G (498, 410), showing locked progress
   * until all 4 vessels align, then igniting as the active Finish Gate to complete the level.
   */
  renderFinishGate(state) {
    if (state.currentState !== GAME_STATES.PLAY && state.currentState !== GAME_STATES.COMPLETE) {
      return;
    }

    const ctx = this.ctx;
    const elapsed = state.loop.totalElapsed;
    const gateX = 498;
    const gateY = 410;
    const unlocked = state.runProgress.finishGateUnlocked;

    ctx.save();
    if (unlocked) {
      const pulse = 0.65 + 0.35 * Math.sin(elapsed * 5.2);
      const aura = ctx.createRadialGradient(gateX, gateY, 4, gateX, gateY, 44);
      aura.addColorStop(0, "rgba(74, 222, 128, 0.52)");
      aura.addColorStop(0.55, "rgba(34, 211, 238, 0.28)");
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(gateX, gateY, 44, 0, Math.PI * 2);
      ctx.fill();

      const wave = (elapsed * 1.5) % 1;
      ctx.globalAlpha = (1 - wave) * 0.9;
      ctx.strokeStyle = PALETTE.particleGreen;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(gateX, gateY, 20 + wave * 18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = pulse;
      ctx.strokeStyle = "#bbf7d0";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(gateX, gateY, 17, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "rgba(103, 232, 249, 0.6)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(gateX, gateY, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const totalVessels = state.entities.clepsydraVessels.length || 4;
    const label = unlocked
      ? "FINISH OPEN • CROSS TO WIN!"
      : `FINISH GATE (${state.entities.alignedVesselsCount}/${totalVessels})`;
    const bw = unlocked ? 164 : 118;
    const by = gateY + 28;
    ctx.globalAlpha = unlocked ? 1 : 0.78;
    this.traceRoundedRect(ctx, gateX - bw * 0.5, by - 7.5, bw, 15, 5);
    ctx.fillStyle = unlocked ? "rgba(6, 48, 38, 0.94)" : "rgba(7, 22, 34, 0.88)";
    ctx.fill();
    ctx.strokeStyle = unlocked ? PALETTE.particleGreen : "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 9px 'Cascadia Mono', 'Consolas', monospace";
    ctx.fillStyle = unlocked ? "#bbf7d0" : PALETTE.waterMist;
    ctx.fillText(label, gateX, by + 0.5);
    ctx.restore();
  },

  /**
   * Renders celebratory shockwave rings & floating victory spores on Level victory.
   */
  renderVictoryAnimation(state) {
    const va = state.victoryAnim;
    if (!va || !va.active) return;

    const ctx = this.ctx;
    ctx.save();

    for (const r of va.rings) {
      if (r.alpha <= 0.01) continue;
      ctx.globalAlpha = r.alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.lineWidth;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const s of va.spores) {
      if (s.alpha <= 0.02) continue;
      ctx.globalAlpha = s.alpha * 0.35;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius * 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = "#ecfdf5";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  },

  render(state) {
    if (!this.ctx) return;
    this.clear();
    this.renderBackgroundLayer(state);
    this.renderSiphonLayer(state);
    this.renderClepsydraVessels(state);
    this.renderDripTimingDial(state);
    this.renderFinishGate(state);
    this.renderGates(state);
    this.renderBarriers(state);
    this.renderObstacles(state);
    this.renderDormantSporeDeadEnds(state);
    this.renderPlayer(state);
    this.renderCollisionFeedbackLayer(state);
    this.renderClickFeedbackLayer(state);
    this.renderVictoryAnimation(state);
    this.renderTutorialEnvironment(state);
    this.renderEnvironmentLayer(state);
  },
};

/**
 * Core Game Engine — orchestrates state environment, level/score/timer tracking,
 * siphon & clepsydra vessel animations, requestAnimationFrame() loop, and rendering.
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

  addScore(delta) {
    gameState.score = Math.max(0, gameState.score + delta);
    if (gameState.score > gameState.highScore) {
      gameState.highScore = gameState.score;
    }
    if (domRefs.hudScoreValue) {
      domRefs.hudScoreValue.textContent = this.formatScore(gameState.score);
    }
  },

  /**
   * Computes current automatic drip beat interval in seconds based on player
   * drip timing scale and active sector flow multiplier.
   */
  getEffectiveDripInterval() {
    const level = this.getCurrentLevel();
    const sectorSpeedFactor = level.dripSpeedFactor || 1 + (level.id - 1) * 0.1;
    const rateScale = Math.max(
      DRIP_TIMING_CONFIG.minRateScale,
      Math.min(DRIP_TIMING_CONFIG.maxRateScale, gameState.dripTiming.rateScale || 1)
    );
    const interval = DRIP_TIMING_CONFIG.baseInterval / (rateScale * sectorSpeedFactor);
    return Math.max(0.45, Math.min(3.2, interval));
  },

  /**
   * Returns true while the automatic drip cycle is within its beat alignment window.
   */
  isInDripBeatWindow() {
    const phase = gameState.dripTiming.phase;
    return (
      phase >= DRIP_TIMING_CONFIG.beatWindowTail ||
      phase <= DRIP_TIMING_CONFIG.beatWindowHead ||
      gameState.dripTiming.beatPulse >= 0.35
    );
  },

  /**
   * Adjusts automatic drip timing multiplier smoothly and updates HUD & visuals.
   */
  adjustDripRateScale(deltaScale, burstPoint = null) {
    const drip = gameState.dripTiming;
    const next = Math.round((drip.rateScale + deltaScale) / DRIP_TIMING_CONFIG.rateStep) *
      DRIP_TIMING_CONFIG.rateStep;
    const clamped = Math.max(
      DRIP_TIMING_CONFIG.minRateScale,
      Math.min(DRIP_TIMING_CONFIG.maxRateScale, Number(next.toFixed(2)))
    );

    if (clamped === drip.rateScale) {
      drip.feedbackLabel = clamped >= DRIP_TIMING_CONFIG.maxRateScale ? "MAX DRIP" : "MIN DRIP";
      drip.feedbackAlpha = 0.9;
      return false;
    }

    drip.rateScale = clamped;
    drip.effectiveInterval = this.getEffectiveDripInterval();
    drip.feedbackLabel = deltaScale > 0 ? `DRIP FASTER ${clamped.toFixed(2)}x` : `DRIP SLOWER ${clamped.toFixed(2)}x`;
    drip.feedbackAlpha = 1.0;

    if (burstPoint) {
      this.spawnClickBurst(burstPoint.x, burstPoint.y, `${clamped.toFixed(2)}x`, PALETTE.cyanBright);
    }
    this.syncUiState();
    return true;
  },

  /**
   * Cycles between Slow, Steady, and Rapid water drip timing presets.
   */
  cycleDripPreset(burstPoint = null) {
    const presets = DRIP_TIMING_CONFIG.presets;
    const cur = gameState.dripTiming.rateScale;
    let nextIdx = 0;
    for (let i = 0; i < presets.length; i++) {
      if (Math.abs(presets[i].rateScale - cur) < 0.08) {
        nextIdx = (i + 1) % presets.length;
        break;
      }
      if (cur < presets[i].rateScale) {
        nextIdx = i;
        break;
      }
    }
    const chosen = presets[nextIdx];
    gameState.dripTiming.rateScale = chosen.rateScale;
    gameState.dripTiming.effectiveInterval = this.getEffectiveDripInterval();
    gameState.dripTiming.feedbackLabel = `${chosen.label} (${gameState.dripTiming.effectiveInterval.toFixed(1)}s)`;
    gameState.dripTiming.feedbackAlpha = 1.0;
    if (burstPoint) {
      this.spawnClickBurst(burstPoint.x, burstPoint.y, chosen.label, PALETTE.cyanBright);
    }
    this.syncUiState();
  },

  resetVesselAlignments(level = this.getCurrentLevel()) {
    const bp = getBlueprintForLevel(level.id);
    let matchedCount = 0;
    for (const vessel of gameState.entities.clepsydraVessels) {
      const cfg = bp.vesselLayouts.find((item) => item.id === vessel.id);
      const initialFill = cfg ? cfg.initialFill : 0.4;
      vessel.tolerance = level.matchTolerance;
      vessel.fillLevel = initialFill;
      vessel.displayFillLevel = initialFill;
      vessel.fillDirection = 1;
      vessel.isAligned = false;
      vessel.alignmentStatus = "pending";
      const cmp = this.compareVesselWaterLevel(vessel);
      vessel.isMatched = cmp.matched;
      vessel.levelDeltaPct = cmp.deltaPct;
      vessel.levelDirection = cmp.direction;
      if (vessel.isMatched) matchedCount += 1;
      vessel.matchProgress = vessel.isMatched ? 1 : 0;
      vessel.matchHoldTimer = 0;
      vessel.matchBurstAlpha = 0;
      vessel.successFlash = 0;
      vessel.failFlash = 0;
      vessel.failShake = 0;
      vessel.isProximityTarget = false;
      vessel.dripBeatFlash = 0;
      vessel.dripStreak = 0;
      vessel.dripTimingReady = vessel.isMatched;
      vessel.alignLockDuration = level.timedVesselAlignment ? (level.alignLockDuration || 18.0) : 0;
      vessel.alignLockTimer = 0;
    }
    gameState.entities.matchedVesselsCount = matchedCount;
    gameState.entities.alignedVesselsCount = 0;
    gameState.entities.circuitResetTimer = 0;
    gameState.matchFeedback.status = "idle";
    gameState.matchFeedback.message = "";
    gameState.matchFeedback.timer = 0;
    this.resetGates();
    this.resetBarriers();
  },

  resetBarriers() {
    let activeCount = 0;
    for (const barrier of gameState.entities.barriers) {
      const idx = barrier.initialColorIndex % BARRIER_CYCLE_ORDER.length;
      const mode = BARRIER_CYCLE_ORDER[idx];
      const spec = BARRIER_COLOR_CONFIG[mode];
      barrier.colorIndex = idx;
      barrier.colorMode = mode;
      barrier.cycleTimer = spec.duration;
      barrier.cycleDuration = spec.duration;
      barrier.activationTimer = barrier.activationDelay;
      barrier.isActivated = barrier.activationDelay <= 0;
      barrier.activationProgress = barrier.isActivated ? 1 : 0.45;
      barrier.activationPulse = 0;
      barrier.shiftFlash = 0;
      barrier.hitFlash = 0;
      barrier.cooldown = 0;
      barrier.isProximityTarget = false;
      barrier.playerInside = false;
      barrier.passAwarded = false;
      barrier.passCount = 0;
      if (barrier.isActivated) activeCount += 1;
    }
    gameState.entities.activeBarriersCount = activeCount;
    this.applyLevelObstacleProfile();
  },

  applyLevelObstacleProfile(level = this.getCurrentLevel()) {
    const rad = level.obstacleRadius || 7;
    for (const obs of gameState.entities.obstacles) {
      if (!obs.isMoving) {
        obs.radius = rad;
      }
    }
  },

  findBarriersForVessel(vesselId) {
    return gameState.entities.barriers.filter((b) => b.linkedVesselId === vesselId);
  },

  findBarrierForVessel(vesselId) {
    return this.findBarriersForVessel(vesselId)[0] || null;
  },

  setBarrierColorMode(barrier, mode, customDuration = null, silent = false) {
    const spec = BARRIER_COLOR_CONFIG[mode];
    if (!barrier || !spec) return;
    const prevMode = barrier.colorMode;
    barrier.colorMode = mode;
    barrier.colorIndex = Math.max(0, BARRIER_CYCLE_ORDER.indexOf(mode));
    const level = this.getCurrentLevel();
    const sectorScale = Math.max(0.72, 1 - (level.id - 1) * 0.08);
    const amberScale = level.amberBarrierHazard && mode === "amber" ? 1.45 : mode === "cyan" && level.amberBarrierHazard ? 0.85 : 1.0;
    const dur =
      customDuration !== null
        ? customDuration
        : mode === "cyan" && level.isTutorial
          ? 4.6 * sectorScale
          : mode === "red" && level.isTutorial
            ? 2.4 * sectorScale
            : spec.duration * sectorScale * amberScale;
    barrier.cycleDuration = Number(dur.toFixed(2));
    barrier.cycleTimer = barrier.cycleDuration;
    barrier.shiftFlash = 1;
    if (mode !== "cyan") {
      barrier.passAwarded = false;
    }
    if (!silent && prevMode !== mode && gameState.currentState === GAME_STATES.PLAY) {
      this.spawnClickBurst(barrier.x, barrier.y - 10, `${spec.label} PHASE`, spec.stroke);
    }
  },

  cycleBarrierColor(barrier, silent = false) {
    if (!barrier) return null;
    const nextIdx = (barrier.colorIndex + 1) % BARRIER_CYCLE_ORDER.length;
    const nextMode = BARRIER_CYCLE_ORDER[nextIdx];
    this.setBarrierColorMode(barrier, nextMode, null, silent);
    return nextMode;
  },

  /**
   * Shifts a barrier immediately into its safe passable cyan phase (used when vessel aligns).
   */
  harmonizeBarrierToCyan(barrier, duration = 6.0) {
    if (!barrier) return;
    barrier.isActivated = true;
    barrier.activationTimer = 0;
    barrier.activationProgress = 1;
    barrier.activationPulse = 1;
    this.setBarrierColorMode(barrier, "cyan", duration, true);
    if (gameState.currentState === GAME_STATES.PLAY) {
      this.spawnClickBurst(barrier.x, barrier.y - 12, "BARRIER CYAN!", PALETTE.barrierCyan);
    }
  },

  /**
   * Interactive click or Space/E modulation on a color-coded barrier.
   */
  interactWithBarrier(barrier, clickPoint = null) {
    if (!barrier || gameState.currentState !== GAME_STATES.PLAY) return false;
    const fx = clickPoint ? clickPoint.x : barrier.x;
    const fy = clickPoint ? clickPoint.y : barrier.y - 10;

    if (!barrier.isActivated) {
      this.spawnClickBurst(fx, fy, `ARMING ${barrier.activationTimer.toFixed(1)}s`, PALETTE.collisionAmber);
      return false;
    }

    const vessel = gameState.entities.clepsydraVessels.find((v) => v.id === barrier.linkedVesselId);
    const linkedReady = Boolean(vessel && (vessel.isAligned || this.compareVesselWaterLevel(vessel).matched));
    const onDripBeat = this.isInDripBeatWindow();

    if (barrier.colorMode !== "cyan" && (onDripBeat || linkedReady)) {
      this.cycleBarrierColor(barrier, true);
      if (onDripBeat) {
        this.recordBeatChallengeHit(barrier.x, barrier.y - 16);
      }
      this.addScore(25);
      const spec = BARRIER_COLOR_CONFIG[barrier.colorMode];
      this.spawnClickBurst(fx, fy, `SHIFT ${spec.label} +25`, spec.stroke);
      this.setMatchFeedback("success", `✓ ${barrier.label} SHIFTED TO ${spec.label} (+25)`, 2.0);
      return true;
    }

    const spec = BARRIER_COLOR_CONFIG[barrier.colorMode];
    const msg =
      barrier.colorMode === "cyan"
        ? "CYAN PASS OPEN"
        : `${spec.label} • ${barrier.cycleTimer.toFixed(1)}s`;
    this.spawnClickBurst(fx, fy, msg, spec.stroke);
    if (barrier.colorMode !== "cyan") {
      this.setMatchFeedback(
        "failure",
        `✗ ${barrier.label} IS ${spec.label} — WAIT ${barrier.cycleTimer.toFixed(1)}s OR SHIFT ON BEAT`,
        2.2
      );
    }
    return false;
  },

  resetGates() {
    for (const gate of gameState.entities.gates) {
      gate.isOpen = false;
      gate.isUnlocked = false;
      gate.openProgress = 0;
      gate.openTimer = 0;
      gate.openDuration = gate.alignOpenDuration;
      gate.openReason = "locked";
      gate.closingWarning = false;
      gate.passAwarded = false;
      gate.playerInside = false;
      gate.isProximityTarget = false;
      gate.hitFlash = 0;
      gate.rejectFlash = 0;
      gate.pulseFlash = 0;
      gate.tetherFlash = 0;
      gate.cooldown = 0;
    }
    gameState.entities.openGatesCount = 0;
  },

  /**
   * Compares a vessel's current fill level against its calibrated target level and tolerance.
   */
  compareVesselWaterLevel(vessel) {
    if (!vessel) {
      return {
        matched: false,
        current: 0,
        target: 0,
        tolerance: 0,
        delta: 0,
        absDelta: 0,
        deltaPct: 0,
        direction: "low",
      };
    }
    const delta = vessel.fillLevel - vessel.targetLevel;
    const absDelta = Math.abs(delta);
    const matched = absDelta <= vessel.tolerance;
    const direction = matched ? "match" : delta < 0 ? "low" : "high";
    return {
      matched,
      current: vessel.fillLevel,
      target: vessel.targetLevel,
      tolerance: vessel.tolerance,
      delta,
      absDelta,
      deltaPct: Math.round(delta * 100),
      direction,
    };
  },

  getPrerequisiteGate(gate) {
    if (!gate || !gate.requiresGateId) return null;
    return gameState.entities.gates.find((g) => g.id === gate.requiresGateId) || null;
  },

  /**
   * Verifies strictly whether a gate is permitted to unlock based on linked water
   * alignment AND sequence prerequisite traversal.
   */
  isGateUnlockAllowed(gate, ignoreSequence = false) {
    const vessel = this.getGateLinkedVessel(gate);
    if (!vessel) return false;
    const waterReady = Boolean(vessel.isAligned || this.compareVesselWaterLevel(vessel).matched);
    if (!waterReady) return false;
    if (!ignoreSequence) {
      const prereq = this.getPrerequisiteGate(gate);
      if (prereq && prereq.passCount === 0) return false;
    }
    return true;
  },

  /**
   * Sets live HUD success/failure feedback for water matching and gate unlock status.
   */
  setMatchFeedback(status, message, duration = 2.6) {
    gameState.matchFeedback.status = status;
    gameState.matchFeedback.message = message;
    gameState.matchFeedback.timer = duration;
    this.syncUiState();
  },

  getGateLinkedVessel(gate) {
    if (!gate) return null;
    return (
      gameState.entities.clepsydraVessels.find((v) => v.id === gate.linkedVesselId) || null
    );
  },

  findGateForVessel(vesselId) {
    return (
      gameState.entities.gates.find((g) => g.linkedVesselId === vesselId) || null
    );
  },

  findGatesForVessel(vesselId) {
    return gameState.entities.gates.filter((g) => g.linkedVesselId === vesselId);
  },

  /**
   * Triggers timed gate opening strictly when linked water levels match target.
   * Prevents incorrect gate opening and emits failure feedback if levels mismatch.
   */
  openGate(gate, reason = "aligned", duration = null) {
    if (!gate) return false;
    const vessel = this.getGateLinkedVessel(gate);
    const cmp = this.compareVesselWaterLevel(vessel);

    // Strictly guard against opening a gate whose sequence prereq or water level isn't met
    const allowSequenceBypass = reason === "circuit";
    if (!this.isGateUnlockAllowed(gate, allowSequenceBypass)) {
      const prereq = this.getPrerequisiteGate(gate);
      const isSeqBlocked = Boolean(
        !allowSequenceBypass &&
          prereq &&
          prereq.passCount === 0 &&
          vessel &&
          (vessel.isAligned || cmp.matched)
      );
      gate.isOpen = false;
      gate.isUnlocked = false;
      gate.openTimer = 0;
      gate.openReason = "locked";
      gate.hitFlash = 1;
      gate.rejectFlash = 1;
      gate.tetherFlash = 1;
      if (isSeqBlocked && prereq) {
        if (gameState.currentState === GAME_STATES.PLAY) {
          this.spawnClickBurst(gate.x, gate.y - 12, `PASS ${prereq.label}`, PALETTE.collisionAmber);
          this.setMatchFeedback(
            "failure",
            `⛓ ${gate.label} (SEQ ${gate.sequenceStep}) LOCKED — PASS ${prereq.label} FIRST!`,
            2.6
          );
        }
        return false;
      }
      if (vessel) {
        vessel.failFlash = Math.max(vessel.failFlash, 0.75);
      }
      const curPct = Math.round(cmp.current * 100);
      const tgtPct = Math.round(cmp.target * 100);
      const sign = cmp.deltaPct > 0 ? "+" : "";
      if (gameState.currentState === GAME_STATES.PLAY) {
        this.spawnClickBurst(gate.x, gate.y - 12, "LOCKED • MISMATCH", PALETTE.collisionCoral);
        this.setMatchFeedback(
          "failure",
          `✗ ${gate.label} LOCKED — ${vessel ? vessel.label : "VESSEL"} ${curPct}% vs ${tgtPct}% (${sign}${cmp.deltaPct}%)`,
          2.6
        );
      }
      return false;
    }

    const level = this.getCurrentLevel();
    const sectorScale = Math.max(0.7, 1 - (level.id - 1) * 0.1);
    const rawDur =
      duration !== null
        ? duration
        : reason === "matched"
          ? gate.matchOpenDuration
          : gate.alignOpenDuration;
    const finalDur = Number((rawDur * sectorScale).toFixed(2));
    const wasOpen = gate.isOpen;

    gate.isUnlocked = true;
    gate.isOpen = true;
    gate.openReason = reason;
    gate.openDuration = finalDur;
    gate.openTimer = Math.max(gate.openTimer, finalDur);
    if (gate.timedChallenge) {
      gate.timedWindowRemaining = Math.min(
        gate.openTimer,
        gate.timedWindowDuration || 4.2
      );
    }
    gate.closingWarning = false;
    gate.rejectFlash = 0;
    gate.pulseFlash = 1;
    gate.tetherFlash = 1;
    if (!wasOpen) {
      gate.passAwarded = false;
      if (gameState.currentState === GAME_STATES.PLAY) {
        this.spawnClickBurst(
          gate.x,
          gate.y - 12,
          gate.timedChallenge ? "TIMED GATE OPEN!" : "GATE UNLOCKED!",
          PALETTE.particleGreen
        );
      }
    }
    return true;
  },

  /**
   * Automatically or manually closes a pathway gate with visual feedback.
   */
  closeGate(gate, silent = false) {
    if (!gate) return;
    const wasOpen = gate.isOpen;
    const vessel = this.getGateLinkedVessel(gate);
    gate.isOpen = false;
    gate.isUnlocked = Boolean(vessel && (vessel.isAligned || this.compareVesselWaterLevel(vessel).matched));
    gate.openTimer = 0;
    gate.timedWindowRemaining = 0;
    gate.closingWarning = false;
    gate.openReason = "locked";
    gate.passAwarded = false;
    gate.pulseFlash = 0.7;

    if (wasOpen && !silent && gameState.currentState === GAME_STATES.PLAY) {
      this.spawnClickBurst(
        gate.x,
        gate.y - 12,
        gate.timedChallenge ? "TIMED GATE CLOSED" : "GATE CLOSED",
        PALETTE.collisionAmber
      );
    }
  },

  /**
   * Handles direct mouse or Space/E player interaction with a clepsydra gate.
   */
  interactWithGate(gate, clickPoint = null) {
    if (!gate || gameState.currentState !== GAME_STATES.PLAY) return false;
    const fx = clickPoint ? clickPoint.x : gate.x;
    const fy = clickPoint ? clickPoint.y : gate.y - 10;
    const vessel = this.getGateLinkedVessel(gate);
    const cmp = this.compareVesselWaterLevel(vessel);
    const waterReady = this.isGateUnlockAllowed(gate);

    if (gate.isOpen) {
      this.closeGate(gate, false);
      return true;
    }

    if (waterReady) {
      const opened = this.openGate(gate, "manual", gate.alignOpenDuration);
      if (opened && vessel) {
        this.setMatchFeedback(
          "success",
          `✓ ${vessel.label} MATCHED (${Math.round(cmp.current * 100)}%) — ${gate.label} UNLOCKED`,
          2.4
        );
      }
      return opened;
    }

    gate.hitFlash = 1;
    gate.rejectFlash = 1;
    gate.tetherFlash = 1;
    const curPct = Math.round(cmp.current * 100);
    const tgtPct = Math.round(cmp.target * 100);
    const sign = cmp.deltaPct > 0 ? "+" : "";
    const needLabel = vessel
      ? `${vessel.label} ${cmp.direction === "low" ? "LOW" : "HIGH"} (${sign}${cmp.deltaPct}%)`
      : "WATER UNALIGNED";
    this.spawnClickBurst(fx, fy, needLabel, PALETTE.collisionCoral);
    this.setMatchFeedback(
      "failure",
      `✗ ${gate.label} LOCKED — ${vessel ? vessel.label : "VESSEL"} ${curPct}% vs ${tgtPct}% (${sign}${cmp.deltaPct}%)`,
      2.6
    );
    return false;
  },

  resetRunState() {
    const level = this.getCurrentLevel();
    activeBlueprintLevelId = level.id;
    const bp = getBlueprintForLevel(level.id);
    gameState.score = 0;
    gameState.timer.duration = level.baseDuration;
    gameState.timer.remaining = level.baseDuration;
    gameState.timer.elapsed = 0;
    gameState.timer.isTicking = false;
    gameState.dripTiming.phase = 0;
    gameState.dripTiming.beatPulse = 0;
    gameState.dripTiming.dripCount = 0;
    gameState.dripTiming.effectiveInterval = this.getEffectiveDripInterval();
    gameState.dripTiming.inWindow = false;
    gameState.dripTiming.feedbackAlpha = 0;
    gameState.entities.circuitResetTimer = 0;

    gameState.environment.biome = bp.theme;
    for (const pulse of gameState.environment.transferPulses) {
      pulse.active = false;
    }
    for (const burst of gameState.environment.clickBursts) {
      burst.active = false;
    }
    for (const spark of gameState.environment.collisionSparks) {
      spark.active = false;
      spark.life = 0;
    }

    // Rebuild entity layouts only when entering a different blueprint; reuse in-place on same-level reset
    if (gameState.entities.activeBlueprintId !== bp.id) {
      gameState.environment.siphons = createSiphonState(bp);
      const sectorVessels = createClepsydraVessels(bp);
      gameState.entities.track = {
        nodes: bp.nodes,
        mainSegments: bp.mainSegments,
        branchSegments: bp.branchSegments,
        deadEndNodes: bp.deadEndNodes,
        deadEndSegments: bp.deadEndSegments,
        network: bp.network,
        corridors: bp.corridors,
      };
      gameState.entities.clepsydraVessels = sectorVessels;
      gameState.entities.gates = createClepsydraGates(bp);
      gameState.entities.barriers = createColorCodedBarriers(bp);
      gameState.entities.obstacles = createObstacles(sectorVessels, bp);
      gameState.entities.dormantSpores = createDormantSporeObstacles(bp);
      gameState.entities.activeBlueprintId = bp.id;
    } else {
      const freshSiphons = createSiphonState(bp);
      for (let i = 0; i < gameState.environment.siphons.length; i++) {
        Object.assign(gameState.environment.siphons[i], freshSiphons[i]);
      }
      const freshObstacles = createObstacles(gameState.entities.clepsydraVessels, bp);
      for (let i = 0; i < gameState.entities.obstacles.length; i++) {
        Object.assign(gameState.entities.obstacles[i], freshObstacles[i]);
      }
    }

    this.resetRunProgress();
    this.resetTutorialState(level);
    this.resetVesselAlignments(level);
    this.resetDormantSpores(level);

    gameState.entities.player = createFungalExplorer(bp);

    if (CanvasRenderer.ctx) {
      CanvasRenderer.getBackgroundBuffer(level.id);
    }

    this.syncUiState();
  },

  resetRunProgress() {
    const rp = gameState.runProgress;
    rp.finishGateUnlocked = false;
    rp.circuitsCompleted = 0;
    rp.beatAlignHits = 0;
    rp.rhythmMasterAwarded = false;
    rp.gatesTraversed = 0;
    rp.timedGatesCleared = 0;
    rp.timedSiphonsTriggered = 0;
    rp.sequenceChainsCleared = 0;
    rp.outcome = null;
    rp.timeBonus = 0;
    rp.completionBonus = 0;
  },

  /**
   * Records a drip-timing challenge hit and awards a rhythm mastery bonus at 2+ hits.
   */
  recordBeatChallengeHit(fx, fy) {
    const rp = gameState.runProgress;
    rp.beatAlignHits += 1;
    if (!rp.rhythmMasterAwarded && rp.beatAlignHits >= 2) {
      rp.rhythmMasterAwarded = true;
      this.addScore(100);
      this.spawnClickBurst(fx, fy - 12, "DRIP CHALLENGE +100", PALETTE.cyanBright);
    }
  },

  /**
   * Level Progression & Unlock System: Level 2 unlocks strictly after completing Level 1.
   */
  isLevelUnlocked(levelId) {
    const num = Number(levelId);
    return num === 1 || gameState.progression.unlockedLevels.has(num);
  },

  isLevelCompleted(levelId) {
    return gameState.progression.completedLevels.has(Number(levelId));
  },

  unlockNextLevel(clearedLevelId) {
    const cleared = Number(clearedLevelId);
    gameState.progression.completedLevels.add(cleared);
    gameState.progression.justUnlockedLevel = null;

    const nextId = cleared + 1;
    if (nextId <= LEVELS.length) {
      const newlyUnlocked = !gameState.progression.unlockedLevels.has(nextId);
      gameState.progression.unlockedLevels.add(nextId);
      if (newlyUnlocked) {
        gameState.progression.justUnlockedLevel = nextId;
      }
    }
  },

  launchVictoryAnimation() {
    const va = gameState.victoryAnim;
    va.active = true;
    va.elapsed = 0;
    va.rings = [
      { x: 498, y: 410, radius: 14, maxRadius: 210, speed: 130, alpha: 0.95, lineWidth: 3, color: PALETTE.particleGreen },
      { x: 498, y: 410, radius: 6, maxRadius: 260, speed: 105, alpha: 0.85, lineWidth: 2.2, color: PALETTE.cyanBright },
      { x: 495, y: 266, radius: 10, maxRadius: 190, speed: 95, alpha: 0.78, lineWidth: 2, color: "#a7f3d0" },
      { x: 498, y: 410, radius: 22, maxRadius: 300, speed: 145, alpha: 0.72, lineWidth: 1.8, color: "#fde68a" },
    ];
    va.spores = [];
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.14;
      const speed = 55 + (i % 5) * 28;
      const isCyan = i % 2 === 0;
      va.spores.push({
        x: 498,
        y: 410,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 24,
        radius: 1.8 + (i % 3) * 0.8,
        alpha: 1,
        life: 1.8 + (i % 4) * 0.35,
        maxLife: 1.8 + (i % 4) * 0.35,
        color: isCyan ? PALETTE.cyanBright : PALETTE.particleGreen,
      });
    }
  },

  updateVictoryAnimation(deltaTime) {
    const va = gameState.victoryAnim;
    if (!va || !va.active) return;

    va.elapsed += deltaTime;
    for (const r of va.rings) {
      r.radius += r.speed * deltaTime;
      if (r.radius >= r.maxRadius) {
        r.radius = 12;
      }
      r.alpha = Math.max(0.12, 1 - r.radius / r.maxRadius);
    }

    for (const s of va.spores) {
      s.x += s.vx * deltaTime;
      s.y += s.vy * deltaTime;
      s.vy += 12 * deltaTime;
      s.life -= deltaTime;
      if (s.life <= 0) {
        s.x = 498;
        s.y = 410;
        s.life = s.maxLife;
      }
      s.alpha = Math.max(0.15, s.life / s.maxLife);
    }
  },

  /**
   * Completes or ends the active sector run cleanly and displays the run summary screen.
   */
  finishLevelRun(outcome = "victory") {
    if (gameState.currentState !== GAME_STATES.PLAY) return;

    const level = this.getCurrentLevel();
    const rp = gameState.runProgress;
    rp.outcome = outcome;
    gameState.timer.isTicking = false;
    gameState.input.heldDirections.clear();

    if (outcome === "victory") {
      const timeRate = level.timeBonusRate || 10;
      rp.timeBonus = Math.round(gameState.timer.remaining * timeRate);
      rp.completionBonus = level.completionBonus || 250;
      this.addScore(rp.timeBonus + rp.completionBonus);
      this.unlockNextLevel(level.id);
      this.launchVictoryAnimation();
      this.spawnClickBurst(498, 396, `${level.code} CLEAR!`, PALETTE.particleGreen);
    } else {
      rp.timeBonus = 0;
      rp.completionBonus = 0;
      gameState.victoryAnim.active = false;
      gameState.progression.justUnlockedLevel = null;
    }

    this.setState(GAME_STATES.COMPLETE, true);
  },

  restartCurrentLevel() {
    handleCanvasPointerLeave();
    gameState.input.heldDirections.clear();
    gameState.victoryAnim.active = false;
    this.resetRunState();
    this.setState(GAME_STATES.PLAY, false);
  },

  advanceToNextLevel() {
    const nextId = gameState.currentLevel + 1;
    if (nextId <= LEVELS.length && this.isLevelUnlocked(nextId)) {
      gameState.victoryAnim.active = false;
      gameState.progression.justUnlockedLevel = null;
      gameState.progression.lockNotice = "";
      gameState.progression.lockNoticeTimer = 0;
      gameState.currentLevel = nextId;
      activeBlueprintLevelId = nextId;
      this.setState(GAME_STATES.PLAY, false);
      return true;
    }
    // Keep progression gated if next sector is locked
    if (nextId > LEVELS.length) {
      gameState.victoryAnim.active = false;
      gameState.progression.justUnlockedLevel = null;
      gameState.progression.lockNotice = "";
      gameState.progression.lockNoticeTimer = 0;
      gameState.currentLevel = 1;
      activeBlueprintLevelId = 1;
      this.setState(GAME_STATES.PLAY, false);
      return true;
    }
    gameState.progression.lockNotice = `Locked: Complete Sector 0${nextId - 1} to unlock Sector 0${nextId}.`;
    gameState.progression.lockNoticeTimer = 2.5;
    this.syncUiState();
    return false;
  },

  resetTutorialState(level = this.getCurrentLevel()) {
    const tut = gameState.tutorial;
    tut.active = Boolean(level.isTutorial);
    tut.stepIndex = 0;
    tut.moved = false;
    tut.siphoned = false;
    tut.aligned = false;
    tut.gatePassed = false;
    tut.completed = false;
    tut.rewardClaimed = false;
    tut.completeBannerTimer = 0;
  },

  updateTutorialProgress(deltaTime) {
    const tut = gameState.tutorial;
    const level = this.getCurrentLevel();
    tut.active = Boolean(level.isTutorial);
    if (!tut.active || gameState.currentState !== GAME_STATES.PLAY) return;

    if (tut.completeBannerTimer > 0) {
      tut.completeBannerTimer = Math.max(0, tut.completeBannerTimer - deltaTime);
    }

    const player = gameState.entities.player;
    if (!tut.moved && player) {
      const startSeg = TRACK_NETWORK.segmentMap.M4;
      const startPt = sampleSegmentLut(startSeg.lut, 0);
      if (Math.hypot(player.x - startPt.x, player.y - startPt.y) >= 34 || player.speed > 18) {
        tut.moved = true;
      }
    }

    if (!tut.aligned && gameState.entities.alignedVesselsCount >= 1) {
      tut.aligned = true;
    }

    if (!tut.gatePassed) {
      const anyGatePassed = gameState.entities.gates.some((g) => g.passCount > 0);
      const anyCyanPassed = gameState.entities.barriers.some((b) => b.passCount > 0);
      if (anyGatePassed || anyCyanPassed || gameState.entities.alignedVesselsCount === 4) {
        tut.gatePassed = true;
      }
    }

    if (!tut.moved) {
      tut.stepIndex = 0;
    } else if (!tut.siphoned) {
      tut.stepIndex = 1;
    } else if (!tut.aligned) {
      tut.stepIndex = 2;
    } else if (!tut.gatePassed) {
      tut.stepIndex = 3;
    } else {
      tut.stepIndex = 4;
      if (!tut.completed) {
        tut.completed = true;
        tut.completeBannerTimer = 4.5;
        if (!tut.rewardClaimed) {
          tut.rewardClaimed = true;
          this.addScore(150);
          if (player) {
            this.spawnClickBurst(player.x, player.y - 16, "TUTORIAL CLEAR +150", PALETTE.particleGreen);
          }
          this.setMatchFeedback("success", "✓ TUTORIAL GROVE COMPLETE (+150) — MASTER ALL 4 VESSELS!", 3.2);
        }
      }
    }
  },

  setLevel(levelId) {
    const validLevel = LEVELS.find((lvl) => lvl.id === Number(levelId));
    if (!validLevel) return false;

    if (!this.isLevelUnlocked(validLevel.id)) {
      gameState.progression.lockNotice = `🔒 ${validLevel.code} LOCKED — Complete Sector 0${validLevel.id - 1} first!`;
      gameState.progression.lockNoticeTimer = 2.8;
      this.syncUiState();
      return false;
    }

    gameState.progression.lockNotice = "";
    gameState.progression.lockNoticeTimer = 0;
    gameState.currentLevel = validLevel.id;
    activeBlueprintLevelId = validLevel.id;
    this.resetRunState();
    return true;
  },

  setState(nextState, moveFocus = true) {
    if (!domRefs.screens[nextState]) return;
    const prevState = gameState.currentState;
    gameState.currentState = nextState;

    if (nextState !== GAME_STATES.PLAY) {
      handleCanvasPointerLeave();
      gameState.input.heldDirections.clear();
      gameState.timer.isTicking = false;
      if (nextState !== GAME_STATES.COMPLETE) {
        gameState.victoryAnim.active = false;
      }
    } else {
      gameState.victoryAnim.active = false;
      if (prevState === GAME_STATES.COMPLETE || gameState.timer.remaining <= 0) {
        this.resetRunState();
      } else if (prevState === GAME_STATES.MENU) {
        gameState.entities.player = createFungalExplorer();
      }
      gameState.timer.isTicking = true;
    }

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
          : nextState === GAME_STATES.PLAY
            ? "WASD MOVE • SPACE/CLICK VESSEL OR GATE • [/] DRIP • R RESTART • ESC MENU"
            : nextState === GAME_STATES.COMPLETE
              ? "R RETRY • N NEXT SECTOR • ENTER ACTIVATE • ESC MENU"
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
      const fb = gameState.matchFeedback;
      const showFeedback = gameState.currentState === GAME_STATES.PLAY && fb.timer > 0 && fb.message;
      domRefs.standbyLevelMeta.textContent = showFeedback
        ? fb.message
        : `Difficulty: ${activeLevel.difficulty} • Flow: ${activeLevel.clepsydraFlow}`;
      domRefs.standbyLevelMeta.classList.toggle(
        "dock-meta--success",
        Boolean(showFeedback && fb.status === "success")
      );
      domRefs.standbyLevelMeta.classList.toggle(
        "dock-meta--failure",
        Boolean(showFeedback && fb.status === "failure")
      );
    }
    if (domRefs.hudLevelValue) {
      domRefs.hudLevelValue.textContent = `${String(activeLevel.id).padStart(2, "0")} • ${activeLevel.name}`;
    }
    if (domRefs.hudMatchValue) {
      const totalVessels = gameState.entities.clepsydraVessels.length;
      const alignedCount = gameState.entities.alignedVesselsCount;
      const matchText = `${alignedCount} / ${totalVessels}`;
      if (matchText !== domRefs.lastMatchText) {
        domRefs.hudMatchValue.textContent = matchText;
        domRefs.hudMatchValue.classList.toggle(
          "telemetry-value--matched",
          alignedCount === totalVessels && totalVessels > 0
        );
        domRefs.lastMatchText = matchText;
      }
    }
    if (domRefs.hudScoreValue) {
      domRefs.hudScoreValue.textContent = formattedScore;
    }
    if (domRefs.hudTimerValue && formattedTimer !== domRefs.lastTimerText) {
      domRefs.hudTimerValue.textContent = formattedTimer;
      domRefs.hudTimerValue.classList.toggle(
        "telemetry-value--warning",
        gameState.currentState === GAME_STATES.PLAY && gameState.timer.remaining <= 12
      );
      domRefs.lastTimerText = formattedTimer;
    }

    if (gameState.currentState === GAME_STATES.COMPLETE) {
      const rp = gameState.runProgress;
      const isWin = rp.outcome !== "timeout";
      const nextId = activeLevel.id + 1;
      const nextLevelObj = LEVELS.find((l) => l.id === nextId) || null;
      const canContinueNext = Boolean(isWin && nextLevelObj && this.isLevelUnlocked(nextId));
      const justUnlocked = gameState.progression.justUnlockedLevel;

      if (domRefs.completePanel) {
        domRefs.completePanel.classList.toggle("is-timeout", !isWin);
      }
      const isFinalClear = Boolean(isWin && !nextLevelObj);
      if (domRefs.completeEyebrow) {
        domRefs.completeEyebrow.textContent = isFinalClear
          ? "MYCELIUM CIRCUIT MASTERED"
          : isWin
            ? `${activeLevel.code} COMPLETE`
            : `${activeLevel.code} • TIME EXPIRED`;
      }
      if (domRefs.completeTitle) {
        domRefs.completeTitle.textContent = isWin
          ? `${activeLevel.name.toUpperCase()} CLEARED!`
          : "CLEPSYDRA DRAINED — TRY AGAIN";
      }
      if (domRefs.completeSubtitle) {
        domRefs.completeSubtitle.textContent = isFinalClear
          ? `Grand Victory! All ${LEVELS.length} sectors conquered — +${rp.completionBonus} clear bonus and +${rp.timeBonus} time bonus awarded.`
          : isWin
            ? `Victory! +${rp.completionBonus} clear bonus and +${rp.timeBonus} time bonus awarded.`
            : activeLevel.id === 1
              ? "Complete Level 1 before the timer expires to unlock Level 2."
              : `Align all vessels and cross the Finish Gate before time expires to clear ${activeLevel.code}.`;
      }
      if (domRefs.completeUnlockBadge) {
        if (isFinalClear) {
          domRefs.completeUnlockBadge.hidden = false;
          domRefs.completeUnlockBadge.textContent = `★ GRAND FINALE COMPLETE — ALL ${LEVELS.length} SECTORS MASTERED!`;
        } else if (isWin && justUnlocked === nextId && nextLevelObj) {
          domRefs.completeUnlockBadge.hidden = false;
          domRefs.completeUnlockBadge.textContent = `★ LEVEL ${nextId} UNLOCKED: ${nextLevelObj.name.toUpperCase()}`;
        } else if (canContinueNext && nextLevelObj) {
          domRefs.completeUnlockBadge.hidden = false;
          domRefs.completeUnlockBadge.textContent = `✓ LEVEL ${nextId} READY: ${nextLevelObj.name.toUpperCase()}`;
        } else {
          domRefs.completeUnlockBadge.hidden = true;
        }
      }
      if (domRefs.completeScoreValue) domRefs.completeScoreValue.textContent = formattedScore;
      if (domRefs.completeHighScoreValue) {
        domRefs.completeHighScoreValue.textContent = this.formatScore(gameState.highScore);
      }
      if (domRefs.completeTimeValue) domRefs.completeTimeValue.textContent = formattedTimer;
      if (domRefs.completeBeatValue) domRefs.completeBeatValue.textContent = String(rp.beatAlignHits);
      if (domRefs.completeGatesValue) domRefs.completeGatesValue.textContent = String(rp.gatesTraversed);

      if (domRefs.btnNextSector) {
        const hasNext = Boolean(canContinueNext && nextLevelObj);
        domRefs.btnNextSector.hidden = !hasNext;
        domRefs.btnNextSector.disabled = !hasNext;
        if (domRefs.btnNextSectorText && nextLevelObj) {
          domRefs.btnNextSectorText.textContent = `Continue to Level ${nextId}`;
        }
      }
      if (domRefs.btnPlayAgain) {
        domRefs.btnPlayAgain.classList.toggle("fungal-btn--primary", !canContinueNext);
        if (domRefs.btnPlayAgainText) {
          domRefs.btnPlayAgainText.textContent = isWin
            ? "Play Again"
            : `Retry Level ${activeLevel.id}`;
        }
      }
    }
    if (domRefs.hudDripValue) {
      const interval = this.getEffectiveDripInterval();
      gameState.dripTiming.effectiveInterval = interval;
      const dripText = `${gameState.dripTiming.rateScale.toFixed(2).replace(/\.00$/, ".0")}x • ${interval.toFixed(1)}s`;
      if (dripText !== domRefs.lastDripText) {
        domRefs.hudDripValue.textContent = dripText;
        domRefs.lastDripText = dripText;
      }
      domRefs.hudDripValue.classList.toggle(
        "telemetry-value--beat",
        this.isInDripBeatWindow()
      );
    }

    if (domRefs.levelSelectNotice) {
      if (gameState.progression.lockNoticeTimer > 0 && gameState.progression.lockNotice) {
        domRefs.levelSelectNotice.textContent = gameState.progression.lockNotice;
      } else if (this.isLevelUnlocked(6)) {
        domRefs.levelSelectNotice.textContent =
          "All sectors unlocked! Sector 06 (Mycelium Grand Finale) ready.";
      } else if (this.isLevelUnlocked(5)) {
        domRefs.levelSelectNotice.textContent =
          "Sector 05 unlocked! Clear Dual Vessel Circuit to unlock Level 6.";
      } else if (this.isLevelUnlocked(4)) {
        domRefs.levelSelectNotice.textContent =
          "Sector 04 unlocked! Clear Cyan Underground Maze to unlock Level 5.";
      } else if (this.isLevelUnlocked(3)) {
        domRefs.levelSelectNotice.textContent =
          "Sector 03 unlocked! Clear Amber Spore Forest to unlock Level 4.";
      } else if (this.isLevelUnlocked(2)) {
        domRefs.levelSelectNotice.textContent =
          "Sector 02 unlocked! Clear Crystal Siphon Raceway to unlock Level 3.";
      } else {
        domRefs.levelSelectNotice.textContent = "Complete Sector 01 (Spore Hollow) to unlock Level 2";
      }
    }

    for (const card of domRefs.sectorCards) {
      const lvlId = Number(card.dataset.levelId);
      const isUnlocked = this.isLevelUnlocked(lvlId);
      const isCompleted = this.isLevelCompleted(lvlId);
      const isSelected = lvlId === activeLevel.id;
      card.classList.toggle("is-selected", isSelected && isUnlocked);
      card.classList.toggle("is-locked", !isUnlocked);
      card.setAttribute("aria-pressed", String(isSelected));
      card.setAttribute("aria-disabled", String(!isUnlocked));
      const statusEl = card.querySelector(".sector-status");
      if (statusEl) {
        statusEl.textContent = !isUnlocked
          ? `🔒 LOCKED • CLEAR SECTOR 0${lvlId - 1}`
          : isSelected
            ? "● SELECTED SECTOR"
            : isCompleted
              ? "✓ CLEARED • CLICK TO PLAY"
              : "● UNLOCKED • CLICK TO PLAY";
      }
    }
  },

  updateSiphons(deltaTime) {
    const level = this.getCurrentLevel();
    const dripScale = gameState.dripTiming.rateScale || 1;
    const baseSpeed = (level.siphonSpeed || 0.24) * (0.65 + dripScale * 0.35);

    for (const siphon of gameState.environment.siphons) {
      const { config, pipeDroplets, nozzleDrip, ceilingDrip, ripples, bubbles } = siphon;

      // Timed siphon surge window countdown (Sector 03)
      if (siphon.timedMode && gameState.currentState === GAME_STATES.PLAY) {
        siphon.timedTimer -= deltaTime;
        if (siphon.timedTimer <= 0) {
          if (siphon.timedState === "ready") {
            siphon.timedState = "cooldown";
            siphon.timedTimer = siphon.cooldownDuration;
          } else {
            siphon.timedState = "ready";
            siphon.timedTimer = siphon.readyDuration;
          }
        }
      }

      // Smooth hover glow & click boost decay
      const hoverTarget = siphon.isHovered ? 1 : 0;
      siphon.hoverGlow += (hoverTarget - siphon.hoverGlow) * (1 - Math.exp(-12 * deltaTime));
      siphon.pulseBoost = Math.max(0, siphon.pulseBoost - deltaTime * 0.85);
      siphon.clickGlow = Math.max(0, siphon.clickGlow - deltaTime * 1.4);

      if (siphon.surgeProgress >= 0) {
        siphon.surgeProgress += deltaTime * 1.55;
        if (siphon.surgeProgress > 1) {
          siphon.surgeProgress = -1;
        }
      }

      const speed = baseSpeed * (1 + siphon.pulseBoost * 1.45);
      siphon.flowOffset =
        (siphon.flowOffset + deltaTime * ((56 + siphon.pulseBoost * 110) * (0.65 + dripScale * 0.35))) %
        30;
      for (const drop of pipeDroplets) {
        drop.progress = (drop.progress + speed * deltaTime) % 1;
      }

      ceilingDrip.vy += 120 * dripScale * deltaTime;
      ceilingDrip.y += ceilingDrip.vy * deltaTime;
      if (ceilingDrip.y >= config.funnel.y + 8) {
        ceilingDrip.y = config.ceilingStartY;
        ceilingDrip.vy = 26 * dripScale;
      }

      const waterSurfaceY = config.basin.y + 11;
      if (!nozzleDrip.falling) {
        nozzleDrip.swell = Math.min(0.98, gameState.dripTiming.phase * 1.15);
      } else {
        nozzleDrip.vy += 280 * deltaTime;
        nozzleDrip.y += nozzleDrip.vy * deltaTime;
        if (nozzleDrip.y >= waterSurfaceY) {
          nozzleDrip.falling = false;
          nozzleDrip.y = config.nozzle.y + 4;
          nozzleDrip.vy = 0;

          const slot = ripples.find((r) => !r.active) || ripples[0];
          slot.active = true;
          slot.radius = 2;
          slot.alpha = 0.9;
        }
      }

      for (const r of ripples) {
        if (!r.active) continue;
        r.radius += deltaTime * 22;
        r.alpha -= deltaTime * 1.15;
        if (r.alpha <= 0) {
          r.active = false;
          r.alpha = 0;
        }
      }

      for (const b of bubbles) {
        b.y -= b.speed * deltaTime;
        if (b.y <= 1) {
          b.y = config.basin.height - 15;
        }
      }
    }
  },

  /**
   * Advances the automatic drip cadence cycle, updates visual timing window state,
   * and fires synchronized drip beats that drive flow animations and vessel filling.
   */
  updateDripTiming(deltaTime) {
    const drip = gameState.dripTiming;
    const interval = this.getEffectiveDripInterval();
    drip.effectiveInterval = interval;

    drip.beatPulse = Math.max(0, drip.beatPulse - deltaTime * 2.4);
    drip.feedbackAlpha = Math.max(0, drip.feedbackAlpha - deltaTime * 0.75);

    const prevPhase = drip.phase;
    drip.phase += deltaTime / interval;

    // Release siphon nozzle droplets just before impact beat (phase ~0.72)
    if (prevPhase < 0.72 && drip.phase >= 0.72) {
      for (const siphon of gameState.environment.siphons) {
        if (!siphon.nozzleDrip.falling) {
          siphon.nozzleDrip.falling = true;
          siphon.nozzleDrip.swell = 0;
          siphon.nozzleDrip.y = siphon.config.nozzle.y + 6;
          siphon.nozzleDrip.vy = 32 * (drip.rateScale || 1);
        }
      }
    }

    if (drip.phase >= 1) {
      drip.phase %= 1;
      drip.dripCount += 1;
      drip.beatPulse = 1;
      this.deliverAutomaticDrip();
    }

    const nowInWindow = this.isInDripBeatWindow();
    if (nowInWindow !== drip.inWindow) {
      drip.inWindow = nowInWindow;
      if (domRefs.hudDripValue) {
        domRefs.hudDripValue.classList.toggle("telemetry-value--beat", nowInWindow);
      }
    }
  },

  /**
   * Executes one automatic synchronized water drip pulse across active vessels
   * and siphons, handling timing-based filling and target-window feedback.
   */
  deliverAutomaticDrip() {
    let anyMatchedAfterDrip = false;

    for (const siphon of gameState.environment.siphons) {
      siphon.pulseBoost = Math.max(siphon.pulseBoost, 0.22);
    }

    for (const vessel of gameState.entities.clepsydraVessels) {
      if (vessel.isAligned) continue;

      if (vessel.fillDirection === 1) {
        if (vessel.matchHoldTimer > 0) {
          vessel.dripBeatFlash = 0.75;
          vessel.surfaceRippleAlpha = Math.max(vessel.surfaceRippleAlpha, 0.78);
          vessel.surfaceRippleWidth = Math.max(vessel.surfaceRippleWidth, 3);
        } else {
          const dripAmount = (vessel.dripStepBase || 0.095) * (vessel.rateFactor || 1);
          vessel.fillLevel += dripAmount;
          if (vessel.fillLevel >= vessel.maxFill) {
            vessel.fillLevel = vessel.maxFill;
            vessel.fillDirection = -1;
          }
          vessel.dripStreak += 1;
          vessel.dripBeatFlash = 1.0;
          vessel.surfaceRippleAlpha = Math.max(vessel.surfaceRippleAlpha, 0.96);
          vessel.surfaceRippleWidth = 4;
        }
      } else {
        vessel.dripBeatFlash = 0.45;
      }

      const nextPredicted = vessel.fillLevel + (vessel.dripStepBase || 0.095) * (vessel.rateFactor || 1);
      vessel.dripTimingReady =
        vessel.fillDirection === 1 &&
        Math.abs(nextPredicted - vessel.targetLevel) <= vessel.tolerance;

      if (this.isVesselLevelMatched(vessel)) {
        anyMatchedAfterDrip = true;
      }
    }

    if (anyMatchedAfterDrip) {
      gameState.dripTiming.feedbackLabel = "ALIGN WINDOW!";
      gameState.dripTiming.feedbackAlpha = 1.0;
    }
  },

  /**
   * Spawns a glowing cyan/blue visual click feedback burst at (x, y).
   */
  spawnClickBurst(x, y, label = "", color = PALETTE.cyanBright) {
    const slot =
      gameState.environment.clickBursts.find((b) => !b.active) ||
      gameState.environment.clickBursts[0];
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.radius = 4;
    slot.maxRadius = label ? 34 : 22;
    slot.alpha = 0.95;
    slot.color = color;
    slot.label = label;
    slot.floatY = 0;
  },

  /**
   * Triggers a clickable water siphon pulse, accelerating pipe droplets and
   * launching glowing cyan/blue water transfer pulses into its linked vessels.
   */
  triggerSiphonClick(siphon, clickPoint = null) {
    if (!siphon) return false;

    const { config, ripples, nozzleDrip } = siphon;
    const burstX = clickPoint ? clickPoint.x : config.joint.x;
    const burstY = clickPoint ? clickPoint.y : config.joint.y;

    if (siphon.timedMode && gameState.currentState === GAME_STATES.PLAY) {
      if (siphon.timedState === "cooldown") {
        siphon.clickGlow = 0.35;
        this.spawnClickBurst(
          burstX,
          burstY,
          `WAIT ${siphon.timedTimer.toFixed(1)}s`,
          PALETTE.collisionAmber
        );
        this.setMatchFeedback(
          "failure",
          `⏱ ${config.label} RECHARGING (${siphon.timedTimer.toFixed(1)}s) — CLICK DURING SURGE WINDOW!`,
          2.1
        );
        return false;
      }
      siphon.timedClicks += 1;
      siphon.timedState = "cooldown";
      siphon.timedTimer = siphon.cooldownDuration;
      gameState.runProgress.timedSiphonsTriggered += 1;
      this.addScore(75);
    }

    if (gameState.tutorial.active) {
      gameState.tutorial.siphoned = true;
    }

    siphon.pulseBoost = 1;
    siphon.clickGlow = 1;
    siphon.surgeProgress = 0;

    // Immediate nozzle drop & basin ripple reaction
    nozzleDrip.falling = true;
    nozzleDrip.y = config.nozzle.y + 8;
    nozzleDrip.vy = 95;

    const rippleSlot = ripples.find((r) => !r.active) || ripples[0];
    rippleSlot.active = true;
    rippleSlot.radius = 3;
    rippleSlot.alpha = 0.95;

    this.spawnClickBurst(
      burstX,
      burstY,
      siphon.timedMode ? "TIMED SIPHON +75" : "SIPHON PULSE",
      siphon.timedMode ? "#fb923c" : PALETTE.waterSky
    );

    // Channel glowing water transfer pulses to linked clepsydra vessels
    const startX = config.basin.x;
    const startY = config.basin.y + 10;
    for (const vesselId of config.linkedVessels || []) {
      const targetVessel = gameState.entities.clepsydraVessels.find(
        (v) => v.id === vesselId
      );
      if (!targetVessel) continue;

      const slot =
        gameState.environment.transferPulses.find((p) => !p.active) ||
        gameState.environment.transferPulses[0];
      slot.active = true;
      slot.startX = startX;
      slot.startY = startY;
      slot.targetVesselId = targetVessel.id;
      slot.targetX = targetVessel.x;
      slot.targetY = targetVessel.y - targetVessel.height * 0.45;
      slot.progress = 0;
      slot.speed = siphon.timedMode ? 2.4 : 2.0;
      slot.amount = siphon.timedMode ? 0.11 : 0.08;
    }
    return true;
  },

  /**
   * Returns whether a vessel's current water level falls within its target marker band.
   */
  isVesselLevelMatched(vessel) {
    return this.compareVesselWaterLevel(vessel).matched;
  },

  /**
   * Injects a smooth cyan-blue water surge into a clicked vessel with visual feedback.
   */
  surgeVesselWater(vessel, amount = 0.14, clickPoint = null, label = "+SURGE") {
    if (!vessel) return;
    if (vessel.isAligned) {
      vessel.surfaceRippleAlpha = 0.7;
      vessel.surfaceRippleWidth = 4;
      vessel.clickGlow = 0.65;
      return;
    }

    vessel.matchHoldTimer = 0;
    vessel.fillDirection = 1;
    vessel.fillLevel += amount;
    if (vessel.fillLevel > vessel.maxFill) {
      vessel.fillLevel = vessel.minFill + (vessel.fillLevel - vessel.maxFill);
    }
    vessel.surfaceRippleAlpha = 0.95;
    vessel.surfaceRippleWidth = 4;
    vessel.clickPulse = 1;
    vessel.clickGlow = 1;

    const fx = clickPoint ? clickPoint.x : vessel.x;
    const fy = clickPoint ? clickPoint.y : vessel.y;
    const matchedNow = this.isVesselLevelMatched(vessel);
    this.spawnClickBurst(
      fx,
      fy,
      matchedNow ? "READY!" : label,
      matchedNow ? PALETTE.glowGreen : PALETTE.cyanBright
    );
  },

  /**
   * Attempts to lock/align a clepsydra vessel at its calibrated target level.
   * Grants +150 score (+225 on drip beat window) on success, +300 bonus on 4/4 circuit
   * completion, or -25 penalty + shake/coral flash on misalignment.
   */
  attemptVesselAlignment(vessel, clickPoint = null) {
    if (!vessel || gameState.currentState !== GAME_STATES.PLAY) return false;

    const fx = clickPoint ? clickPoint.x : vessel.x;
    const fy = clickPoint ? clickPoint.y : vessel.y - 8;

    if (vessel.isAligned) {
      vessel.clickPulse = 0.6;
      vessel.clickGlow = 0.8;
      this.spawnClickBurst(fx, fy, "LOCKED ✓", PALETTE.particleGreen);
      return true;
    }

    const level = this.getCurrentLevel();
    const cmp = this.compareVesselWaterLevel(vessel);
    const linkedGates = this.findGatesForVessel(vessel.id);
    const linkedGate = linkedGates[0] || null;

    if (cmp.matched) {
      vessel.isAligned = true;
      vessel.alignmentStatus = "success";
      vessel.isMatched = true;
      vessel.levelDeltaPct = 0;
      vessel.levelDirection = "match";
      vessel.matchProgress = 1;
      vessel.fillLevel = vessel.targetLevel;
      vessel.successFlash = 1;
      vessel.failFlash = 0;
      vessel.failShake = 0;
      vessel.matchBurstAlpha = 1;
      vessel.matchBurstRadius = vessel.width * 0.48;
      vessel.surfaceRippleAlpha = 1;
      vessel.surfaceRippleWidth = 5;
      vessel.clickPulse = 1;
      vessel.clickGlow = 1;
      vessel.alignLockDuration = level.timedVesselAlignment ? (level.alignLockDuration || 18.0) : 0;
      vessel.alignLockTimer = vessel.alignLockDuration;

      const onBeat = this.isInDripBeatWindow() || vessel.dripBeatFlash > 0.35;
      if (onBeat) {
        this.recordBeatChallengeHit(fx, fy);
      }
      const points = onBeat ? 225 : 150;
      this.addScore(points);
      this.spawnClickBurst(
        fx,
        fy,
        onBeat ? "TIMED ALIGN +225" : "ALIGNED +150",
        onBeat ? "#67e8f9" : PALETTE.particleGreen
      );

      for (const gate of linkedGates) {
        this.openGate(gate, "aligned", gate.alignOpenDuration);
      }

      for (const linkedBarrier of this.findBarriersForVessel(vessel.id)) {
        this.harmonizeBarrierToCyan(linkedBarrier, 6.0);
      }

      let alignedCount = 0;
      for (const v of gameState.entities.clepsydraVessels) {
        if (v.isAligned) alignedCount += 1;
      }
      gameState.entities.alignedVesselsCount = alignedCount;

      if (alignedCount === gameState.entities.clepsydraVessels.length) {
        this.addScore(300);
        gameState.entities.circuitResetTimer = level.timedVesselAlignment ? 0 : 3.0;
        gameState.runProgress.finishGateUnlocked = true;
        gameState.runProgress.circuitsCompleted += 1;
        for (const g of gameState.entities.gates) {
          this.openGate(g, "circuit", 6.5);
        }
        for (const b of gameState.entities.barriers) {
          this.harmonizeBarrierToCyan(b, 6.5);
        }
        this.spawnClickBurst(495, 266, "CIRCUIT COMPLETE +300", "#a7f3d0");
        this.setMatchFeedback(
          "success",
          `✓ ALL ${gameState.entities.clepsydraVessels.length} VESSELS ALIGNED (+300) — CROSS FINISH GATE BELOW TO WIN!`,
          4.0
        );
      } else {
        const gateNames = linkedGates.map((g) => g.label).join(" & ");
        const lockNote =
          vessel.alignLockDuration > 0 ? ` (${vessel.alignLockDuration.toFixed(0)}s SEAL)` : "";
        this.setMatchFeedback(
          "success",
          `✓ ${vessel.label} MATCHED (${Math.round(vessel.targetLevel * 100)}%)${lockNote} — ${gateNames || "GATE"} UNLOCKED (+${points})`,
          2.8
        );
      }

      this.syncUiState();
      return true;
    }

    // Mismatch -> visual failure feedback on vessel & prevent incorrect gate opening
    vessel.alignmentStatus = "fail";
    vessel.failFlash = 1;
    vessel.failShake = 1;
    vessel.clickPulse = 0.85;
    vessel.surfaceRippleAlpha = 0.92;
    vessel.surfaceRippleWidth = 5;
    vessel.levelDeltaPct = cmp.deltaPct;
    vessel.levelDirection = cmp.direction;

    for (const gate of linkedGates) {
      gate.isOpen = false;
      gate.isUnlocked = false;
      gate.openTimer = 0;
      gate.hitFlash = 1;
      gate.rejectFlash = 1;
      gate.tetherFlash = 1;
    }

    this.addScore(-25);
    const sign = cmp.deltaPct > 0 ? "+" : "";
    const hint = cmp.direction === "low" ? `TOO LOW (${sign}${cmp.deltaPct}%)` : `TOO HIGH (${sign}${cmp.deltaPct}%)`;
    this.spawnClickBurst(fx, fy, hint, PALETTE.collisionCoral);
    this.setMatchFeedback(
      "failure",
      `✗ ${vessel.label} MISMATCH (${Math.round(cmp.current * 100)}% vs ${Math.round(cmp.target * 100)}%, ${sign}${cmp.deltaPct}%) — ${linkedGate ? linkedGate.label : "GATE"} LOCKED`,
      2.8
    );
    return false;
  },

  /**
   * Aligns nearest vessel OR interacts with nearest gate depending on explorer proximity.
   */
  interactNearestObject() {
    if (gameState.currentState !== GAME_STATES.PLAY) return false;
    const player = gameState.entities.player;

    let bestGate = null;
    let bestGateDist = Infinity;
    for (const gate of gameState.entities.gates) {
      const dist = Math.hypot(player.x - gate.x, player.y - gate.y);
      if (dist <= 66 && dist < bestGateDist) {
        bestGate = gate;
        bestGateDist = dist;
      }
    }

    let bestBarrier = null;
    let bestBarrierDist = Infinity;
    for (const barrier of gameState.entities.barriers) {
      const dist = Math.hypot(player.x - barrier.x, player.y - barrier.y);
      if (dist <= 62 && dist < bestBarrierDist) {
        bestBarrier = barrier;
        bestBarrierDist = dist;
      }
    }

    let bestVessel = null;
    let bestVesselDist = Infinity;
    for (const vessel of gameState.entities.clepsydraVessels) {
      const dist = Math.hypot(player.x - vessel.x, player.y - vessel.y);
      if (dist <= 76 && (!vessel.isAligned || !bestVessel)) {
        if (!vessel.isAligned && (bestVessel === null || bestVessel.isAligned || dist < bestVesselDist)) {
          bestVessel = vessel;
          bestVesselDist = dist;
        } else if (vessel.isAligned && bestVessel === null && dist < bestVesselDist) {
          bestVessel = vessel;
          bestVesselDist = dist;
        }
      }
    }

    let bestSiphon = null;
    let bestSiphonDist = Infinity;
    for (const siphon of gameState.environment.siphons) {
      const { basin, joint, funnel } = siphon.config;
      const dist = Math.min(
        Math.hypot(player.x - basin.x, player.y - basin.y),
        Math.hypot(player.x - joint.x, player.y - joint.y),
        Math.hypot(player.x - funnel.x, player.y - funnel.y)
      );
      if (dist <= 68 && dist < bestSiphonDist) {
        bestSiphon = siphon;
        bestSiphonDist = dist;
      }
    }

    if (
      bestSiphon &&
      bestSiphonDist < bestGateDist &&
      bestSiphonDist < bestBarrierDist &&
      bestSiphonDist < bestVesselDist
    ) {
      return this.triggerSiphonClick(bestSiphon);
    }
    if (bestGate && (!bestVessel || bestGateDist <= bestVesselDist) && (!bestBarrier || bestGateDist <= bestBarrierDist)) {
      return this.interactWithGate(bestGate, { x: bestGate.x, y: bestGate.y - 10 });
    }
    if (bestBarrier && (!bestVessel || bestBarrierDist <= bestVesselDist)) {
      return this.interactWithBarrier(bestBarrier, { x: bestBarrier.x, y: bestBarrier.y - 10 });
    }
    if (bestVessel) {
      return this.attemptVesselAlignment(bestVessel, { x: bestVessel.x, y: bestVessel.y - 10 });
    }

    return this.attemptNearestVesselAlignment();
  },

  /**
   * Aligns the nearest unaligned vessel within explorer proximity (Space/E control).
   */
  attemptNearestVesselAlignment() {
    if (gameState.currentState !== GAME_STATES.PLAY) return false;
    const player = gameState.entities.player;
    const maxRange = 76;

    let bestVessel = null;
    let bestDist = Infinity;

    for (const vessel of gameState.entities.clepsydraVessels) {
      const dist = Math.hypot(player.x - vessel.x, player.y - vessel.y);
      if (dist <= maxRange && (!vessel.isAligned || !bestVessel)) {
        if (!vessel.isAligned && (bestVessel === null || bestVessel.isAligned || dist < bestDist)) {
          bestVessel = vessel;
          bestDist = dist;
        } else if (vessel.isAligned && bestVessel === null && dist < bestDist) {
          bestVessel = vessel;
          bestDist = dist;
        }
      }
    }

    if (!bestVessel) {
      this.spawnClickBurst(player.x, player.y - 16, "MOVE NEAR VESSEL", PALETTE.waterSky);
      return false;
    }

    return this.attemptVesselAlignment(bestVessel, { x: bestVessel.x, y: bestVessel.y - 10 });
  },

  /**
   * Animates smooth mouse feedback bursts, transfer pulses, and cursor smoothing.
   */
  updateClickFeedback(deltaTime) {
    const ptr = gameState.input.pointer;
    const ptrBlend = 1 - Math.exp(-18 * deltaTime);
    ptr.smoothX += (ptr.x - ptr.smoothX) * ptrBlend;
    ptr.smoothY += (ptr.y - ptr.smoothY) * ptrBlend;

    for (const burst of gameState.environment.clickBursts) {
      if (!burst.active) continue;
      burst.radius += deltaTime * 54;
      burst.floatY += deltaTime * 20;
      burst.alpha -= deltaTime * 1.55;
      if (burst.alpha <= 0 || burst.radius >= burst.maxRadius + 14) {
        burst.active = false;
        burst.alpha = 0;
      }
    }

    for (const pulse of gameState.environment.transferPulses) {
      if (!pulse.active) continue;
      pulse.progress += pulse.speed * deltaTime;
      if (pulse.progress >= 1) {
        pulse.active = false;
        pulse.progress = 0;
        const target = gameState.entities.clepsydraVessels.find(
          (v) => v.id === pulse.targetVesselId
        );
        if (target) {
          this.surgeVesselWater(target, pulse.amount, null, "+SIPHON");
        }
      }
    }
  },

  /**
   * Animates timing-based water filling synced to the automatic drip beat,
   * alignment states, proximity prompts, visual timing feedback, ripples, and bubbles.
   */
  updateClepsydraVessels(deltaTime) {
    const level = this.getCurrentLevel();
    const baseDrainRate = (level.vesselFillRate || 0.1) * (0.75 + (gameState.dripTiming.rateScale || 1) * 0.35);
    const player = gameState.entities.player;
    const isPlaying = gameState.currentState === GAME_STATES.PLAY;
    let matchedCount = 0;
    let alignedCount = 0;

    if (gameState.entities.circuitResetTimer > 0) {
      gameState.entities.circuitResetTimer = Math.max(
        0,
        gameState.entities.circuitResetTimer - deltaTime
      );
      if (gameState.entities.circuitResetTimer === 0) {
        this.resetVesselAlignments(level);
        this.syncUiState();
      }
    }

    for (const vessel of gameState.entities.clepsydraVessels) {
      vessel.tolerance = level.matchTolerance;
      const drainRate = baseDrainRate * (vessel.rateFactor || 1);

      const hoverTarget = vessel.isHovered ? 1 : 0;
      vessel.hoverGlow += (hoverTarget - vessel.hoverGlow) * (1 - Math.exp(-12 * deltaTime));
      vessel.clickPulse = Math.max(0, vessel.clickPulse - deltaTime * 3.4);
      vessel.clickGlow = Math.max(0, vessel.clickGlow - deltaTime * 1.6);
      vessel.successFlash = Math.max(0, vessel.successFlash - deltaTime * 1.2);
      vessel.failFlash = Math.max(0, vessel.failFlash - deltaTime * 1.35);
      vessel.failShake = Math.max(0, vessel.failShake - deltaTime * 2.8);
      vessel.dripBeatFlash = Math.max(0, vessel.dripBeatFlash - deltaTime * 2.2);

      const playerDist = Math.hypot(player.x - vessel.x, player.y - vessel.y);
      vessel.isProximityTarget = isPlaying && !vessel.isAligned && playerDist <= 76;

      if (vessel.isAligned) {
        if (
          isPlaying &&
          level.timedVesselAlignment &&
          !gameState.runProgress.finishGateUnlocked &&
          vessel.alignLockDuration > 0
        ) {
          vessel.alignLockTimer = Math.max(0, vessel.alignLockTimer - deltaTime);
          if (vessel.alignLockTimer <= 0) {
            vessel.isAligned = false;
            vessel.alignmentStatus = "pending";
            vessel.failFlash = 0.9;
            vessel.fillDirection = 1;
            vessel.fillLevel = Math.max(vessel.minFill, Number((vessel.targetLevel - 0.18).toFixed(2)));
            vessel.displayFillLevel = vessel.fillLevel;
            vessel.isMatched = false;
            vessel.matchProgress = 0;
            for (const g of this.findGatesForVessel(vessel.id)) {
              this.closeGate(g, false);
            }
            this.spawnClickBurst(vessel.x, vessel.y - 12, "SEAL EXPIRED!", PALETTE.collisionAmber);
            this.setMatchFeedback(
              "failure",
              `⏱ ${vessel.label} TIMED ALIGNMENT EXPIRED — RE-SYNC VESSEL!`,
              2.6
            );
            continue;
          }
        }
        alignedCount += 1;
        matchedCount += 1;
        vessel.fillLevel = vessel.targetLevel;
        vessel.displayFillLevel +=
          (vessel.targetLevel - vessel.displayFillLevel) * (1 - Math.exp(-10 * deltaTime));
        vessel.isMatched = true;
        vessel.matchProgress = 1;
        vessel.dripTimingReady = false;
      } else {
        // Timing-based vessel filling: fills cleanly in pulses on drip beats; drains smoothly on overflow
        if (vessel.matchHoldTimer > 0) {
          vessel.matchHoldTimer = Math.max(0, vessel.matchHoldTimer - deltaTime);
        } else if (vessel.fillDirection === -1) {
          vessel.fillLevel -= drainRate * 1.35 * deltaTime;
          if (vessel.fillLevel <= vessel.minFill) {
            vessel.fillLevel = vessel.minFill;
            vessel.fillDirection = 1;
            vessel.dripStreak = 0;
          }
        }

        const nextPredicted =
          vessel.fillLevel + (vessel.dripStepBase || 0.095) * (vessel.rateFactor || 1);
        vessel.dripTimingReady =
          vessel.fillDirection === 1 &&
          Math.abs(nextPredicted - vessel.targetLevel) <= vessel.tolerance;

        // Smooth exponential interpolation for liquid pour settling
        const smoothFactor = 1 - Math.exp(-11 * deltaTime);
        vessel.displayFillLevel += (vessel.fillLevel - vessel.displayFillLevel) * smoothFactor;

        // Matching level detection & brief timing hold window
        const wasMatched = vessel.isMatched;
        const cmp = this.compareVesselWaterLevel(vessel);
        const nowMatched = cmp.matched;
        vessel.isMatched = nowMatched;
        vessel.levelDeltaPct = cmp.deltaPct;
        vessel.levelDirection = cmp.direction;

        if (nowMatched) {
          matchedCount += 1;
        }

        const matchedGates = this.findGatesForVessel(vessel.id);
        const primaryMatchedGate = matchedGates[0] || null;
        if (!wasMatched && nowMatched) {
          vessel.matchHoldTimer = level.timedVesselAlignment ? 0.5 : 0.65;
          vessel.matchBurstAlpha = 0.95;
          vessel.matchBurstRadius = vessel.width * 0.52;
          vessel.surfaceRippleAlpha = 0.95;
          vessel.surfaceRippleWidth = 4;

          let anyUnlocked = false;
          for (const g of matchedGates) {
            if (this.openGate(g, "matched", g.matchOpenDuration)) {
              anyUnlocked = true;
            }
          }
          if (anyUnlocked && primaryMatchedGate && isPlaying) {
            this.setMatchFeedback(
              "success",
              `✓ ${vessel.label} LEVEL MATCH (${Math.round(cmp.current * 100)}%) — ${primaryMatchedGate.label} UNLOCKED`,
              2.2
            );
          }
        } else if (wasMatched && !nowMatched) {
          for (const g of matchedGates) {
            if (!g.isOpen) g.isUnlocked = false;
          }
        }

        const targetProgress = nowMatched ? 1 : 0;
        vessel.matchProgress += (targetProgress - vessel.matchProgress) * (1 - Math.exp(-8 * deltaTime));

        // Sync falling droplet visual directly to automatic drip timing phase
        if (vessel.fillDirection === 1 && vessel.matchHoldTimer <= 0) {
          const dripPhase = gameState.dripTiming.phase;
          vessel.dripProgress = dripPhase >= 0.72 ? (dripPhase - 0.72) / 0.28 : 0;
        }
      }

      if (vessel.matchBurstAlpha > 0) {
        vessel.matchBurstRadius += deltaTime * 34;
        vessel.matchBurstAlpha = Math.max(0, vessel.matchBurstAlpha - deltaTime * 1.35);
      }

      if (vessel.surfaceRippleAlpha > 0) {
        vessel.surfaceRippleWidth = Math.min(vessel.width * 0.44, vessel.surfaceRippleWidth + deltaTime * 28);
        vessel.surfaceRippleAlpha = Math.max(0, vessel.surfaceRippleAlpha - deltaTime * 1.4);
      }

      for (const b of vessel.bubbles) {
        b.progress = (b.progress + b.speed * deltaTime) % 1;
      }
    }

    gameState.entities.matchedVesselsCount = matchedCount;
    if (alignedCount !== gameState.entities.alignedVesselsCount) {
      gameState.entities.alignedVesselsCount = alignedCount;
      this.syncUiState();
    }
  },

  /**
   * Computes normalized directional input vector from held WASD / Arrow keys.
   */
  getMovementInput() {
    if (gameState.currentState !== GAME_STATES.PLAY) {
      return null;
    }
    const dirs = gameState.input.heldDirections;
    let ix = 0;
    let iy = 0;
    if (dirs.has("left")) ix -= 1;
    if (dirs.has("right")) ix += 1;
    if (dirs.has("up")) iy -= 1;
    if (dirs.has("down")) iy += 1;

    if (ix === 0 && iy === 0) return null;
    const len = Math.hypot(ix, iy);
    return { x: ix / len, y: iy / len };
  },

  /**
   * Spawns glowing amber & cyan collision sparks at an impact contact point.
   */
  spawnCollisionSparks(x, y, nx, ny, count = 6, color = PALETTE.collisionAmber) {
    const sparks = gameState.environment.collisionSparks;
    for (let i = 0; i < count; i++) {
      const slot = sparks.find((s) => !s.active) || sparks[0];
      const spread = (i - (count - 1) * 0.5) * 0.45;
      const baseAngle = Math.atan2(ny, nx) + spread;
      const speed = 38 + (i % 3) * 18;
      slot.active = true;
      slot.x = x;
      slot.y = y;
      slot.vx = Math.cos(baseAngle) * speed;
      slot.vy = Math.sin(baseAngle) * speed;
      slot.radius = 1.6 + (i % 2) * 0.6;
      slot.life = 0.42;
      slot.maxLife = 0.42;
      slot.color = i % 2 === 0 ? color : PALETTE.cyanBright;
    }
  },

  /**
   * Resolves circle-vs-circle overlap and applies smooth physical bounce/slide response.
   */
  resolveCircleCollision(player, objX, objY, objRadius, restitution = 0.42) {
    const dx = player.x - objX;
    const dy = player.y - objY;
    const dist = Math.hypot(dx, dy);
    const minDist = player.radius + objRadius;

    if (dist >= minDist) {
      return { collided: false, nx: 0, ny: 0, contactX: objX, contactY: objY };
    }

    const nx = dist > 0.0001 ? dx / dist : 1;
    const ny = dist > 0.0001 ? dy / dist : 0;

    // Separate objects completely so they never overlap
    player.x = objX + nx * (minDist + 0.3);
    player.y = objY + ny * (minDist + 0.3);

    // Reflect inward normal velocity with smooth elastic restitution
    const vDotN = player.vx * nx + player.vy * ny;
    if (vDotN < 0) {
      player.vx -= (1 + restitution) * vDotN * nx;
      player.vy -= (1 + restitution) * vDotN * ny;
    }

    return {
      collided: true,
      nx,
      ny,
      contactX: objX + nx * objRadius,
      contactY: objY + ny * objRadius,
    };
  },

  /**
   * Updates obstacle animations, cooldowns, and collision spark particles.
   */
  /**
   * Animates gate open/close leaves, timed opening countdowns, automatic closing,
   * player proximity prompts, and open-gate traversal bonuses.
   */
  updateGates(deltaTime) {
    const player = gameState.entities.player;
    const isPlaying = gameState.currentState === GAME_STATES.PLAY;
    let openCount = 0;

    if (gameState.matchFeedback.timer > 0) {
      gameState.matchFeedback.timer = Math.max(0, gameState.matchFeedback.timer - deltaTime);
      if (gameState.matchFeedback.timer === 0) {
        gameState.matchFeedback.status = "idle";
        gameState.matchFeedback.message = "";
        this.syncUiState();
      }
    }

    for (const gate of gameState.entities.gates) {
      const hoverTarget = gate.isHovered ? 1 : 0;
      gate.hoverGlow += (hoverTarget - gate.hoverGlow) * (1 - Math.exp(-12 * deltaTime));
      gate.hitFlash = Math.max(0, gate.hitFlash - deltaTime * 2.2);
      gate.rejectFlash = Math.max(0, gate.rejectFlash - deltaTime * 1.5);
      gate.pulseFlash = Math.max(0, gate.pulseFlash - deltaTime * 1.8);
      gate.tetherFlash = Math.max(0, gate.tetherFlash - deltaTime * 1.1);
      gate.cooldown = Math.max(0, gate.cooldown - deltaTime);

      const distToPlayer = player ? Math.hypot(player.x - gate.x, player.y - gate.y) : Infinity;
      gate.isProximityTarget = isPlaying && distToPlayer <= 66;
      gate.isUnlocked = gate.isOpen || this.isGateUnlockAllowed(gate);

      if (gate.isOpen) {
        gate.openTimer = Math.max(0, gate.openTimer - deltaTime);
        if (gate.timedChallenge && gate.timedWindowRemaining > 0) {
          gate.timedWindowRemaining = Math.max(0, gate.timedWindowRemaining - deltaTime);
        }
        gate.closingWarning = gate.openTimer <= 2.2;
        if (gate.openTimer <= 0) {
          this.closeGate(gate, false);
        } else {
          openCount += 1;
        }
      }

      const targetOpen = gate.isOpen ? 1 : 0;
      gate.openProgress += (targetOpen - gate.openProgress) * (1 - Math.exp(-8.5 * deltaTime));

      // Detect clean traversal through an open gate for racing / timed gate reward
      if (isPlaying && player && gate.isOpen && gate.openProgress >= 0.45) {
        const dx = player.x - gate.x;
        const dy = player.y - gate.y;
        const forwardDist = Math.abs(dx * gate.dirX + dy * gate.dirY);
        const perpDist = Math.abs(dx * gate.perpX + dy * gate.perpY);
        if (forwardDist <= 12 && perpDist <= gate.halfSpan) {
          if (!gate.playerInside && !gate.passAwarded) {
            gate.passAwarded = true;
            gate.passCount += 1;
            gameState.runProgress.gatesTraversed += 1;
            if (gate.requiresGateId) {
              gameState.runProgress.sequenceChainsCleared += 1;
            }
            const timedHit = Boolean(gate.timedChallenge && gate.timedWindowRemaining > 0);
            if (timedHit) {
              const pts = gate.timedBonusPoints || 175;
              gameState.runProgress.timedGatesCleared += 1;
              player.boostTimer = 1.6;
              this.addScore(pts);
              this.spawnClickBurst(gate.x, gate.y - 16, `TIMED GATE +${pts}`, PALETTE.cyanBright);
              this.setMatchFeedback(
                "success",
                `✦ ${gate.label} TIMED CHALLENGE CLEARED (+${pts})!`,
                2.2
              );
            } else {
              player.boostTimer = 1.25;
              this.addScore(100);
              this.spawnClickBurst(gate.x, gate.y - 16, "GATE PASS +100", PALETTE.cyanBright);
            }

            // Unlock any downstream sequence gates waiting on this gate
            for (const nextGate of gameState.entities.gates) {
              if (nextGate.requiresGateId === gate.id && !nextGate.isOpen) {
                this.openGate(nextGate, "sequence", nextGate.alignOpenDuration);
              }
            }
          }
          gate.playerInside = true;
        } else if (forwardDist > 16) {
          gate.playerInside = false;
        }
      } else {
        gate.playerInside = false;
      }
    }

    gameState.entities.openGatesCount = openCount;
  },

  /**
   * Advances timed barrier activation, automatic red -> amber -> cyan cycling,
   * cyan traversal bonuses, and visual glow pulses.
   */
  updateBarriers(deltaTime) {
    const level = this.getCurrentLevel();
    const player = gameState.entities.player;
    const isPlaying = gameState.currentState === GAME_STATES.PLAY;
    const cycleRateScale =
      (0.8 + (gameState.dripTiming.rateScale || 1) * 0.2) *
      (level.barrierCycleScale || 1.0);
    let activeCount = 0;

    for (const barrier of gameState.entities.barriers) {
      const hoverTarget = barrier.isHovered ? 1 : 0;
      barrier.hoverGlow += (hoverTarget - barrier.hoverGlow) * (1 - Math.exp(-12 * deltaTime));
      barrier.hitFlash = Math.max(0, barrier.hitFlash - deltaTime * 2.2);
      barrier.shiftFlash = Math.max(0, barrier.shiftFlash - deltaTime * 1.8);
      barrier.activationPulse = Math.max(0, barrier.activationPulse - deltaTime * 1.4);
      barrier.cooldown = Math.max(0, barrier.cooldown - deltaTime);

      const distToPlayer = player ? Math.hypot(player.x - barrier.x, player.y - barrier.y) : Infinity;
      barrier.isProximityTarget = isPlaying && distToPlayer <= 62;

      if (!barrier.isActivated) {
        if (isPlaying) {
          barrier.activationTimer = Math.max(0, barrier.activationTimer - deltaTime);
          const delay = Math.max(0.01, barrier.activationDelay);
          barrier.activationProgress = Math.max(
            0.35,
            Math.min(1, 0.35 + (1 - barrier.activationTimer / delay) * 0.65)
          );
          if (barrier.activationTimer <= 0) {
            barrier.isActivated = true;
            barrier.activationProgress = 1;
            barrier.activationPulse = 1;
            const spec = BARRIER_COLOR_CONFIG[barrier.colorMode];
            this.spawnClickBurst(barrier.x, barrier.y - 12, `${spec.label} ACTIVE`, spec.stroke);
          }
        }
      } else {
        activeCount += 1;
        barrier.activationProgress += (1 - barrier.activationProgress) * (1 - Math.exp(-8 * deltaTime));

        barrier.cycleTimer -= deltaTime * cycleRateScale;
        if (barrier.cycleTimer <= 0) {
          this.cycleBarrierColor(barrier, false);
        }

        // Reward traversing safely across an active cyan barrier
        if (isPlaying && player && barrier.colorMode === "cyan") {
          const dx = player.x - barrier.x;
          const dy = player.y - barrier.y;
          const forwardDist = Math.abs(dx * barrier.dirX + dy * barrier.dirY);
          const perpDist = Math.abs(dx * barrier.perpX + dy * barrier.perpY);
          if (forwardDist <= 10 && perpDist <= barrier.halfSpan) {
            if (!barrier.playerInside && !barrier.passAwarded) {
              barrier.passAwarded = true;
              barrier.passCount += 1;
              player.boostTimer = Math.max(player.boostTimer || 0, 1.0);
              this.addScore(BARRIER_COLOR_CONFIG.cyan.scoreDelta);
              this.spawnClickBurst(barrier.x, barrier.y - 14, "CYAN PASS +50", PALETTE.barrierCyan);
            }
            barrier.playerInside = true;
          } else if (forwardDist > 14) {
            barrier.playerInside = false;
          }
        } else {
          barrier.playerInside = false;
        }
      }
    }

    gameState.entities.activeBarriersCount = activeCount;
  },

  resetDormantSpores(level = this.getCurrentLevel()) {
    const bp = getBlueprintForLevel(level.id);
    const cycleScale = level.sporeCycleScale || (level.isTutorial ? 1.0 : 0.78);
    for (let i = 0; i < gameState.entities.dormantSpores.length; i++) {
      const sp = gameState.entities.dormantSpores[i];
      const spec = bp.dormantSporeSpecs[i];
      const initialPhase = spec ? spec.initialPhase : "dormant";
      const dur = DORMANT_SPORE_CYCLE_CONFIG[initialPhase].duration * cycleScale;
      sp.cycleState = initialPhase;
      sp.cycleDuration = dur;
      sp.cycleTimer = dur;
      sp.bloomProgress = initialPhase === "blooming" ? 1 : 0;
      sp.warningLevel = initialPhase === "warning" ? 1 : 0;
      sp.radius = sp.baseRadius;
      sp.isPlayerNear = false;
      sp.hitFlash = 0;
      sp.wobble = 0;
      sp.cooldown = 0;
    }
    gameState.entities.inDeadEndZone = false;
  },

  /**
   * Cycles dormant spore obstacles through dormant -> warning -> blooming,
   * tracks explorer proximity & dead-end spur entry, and updates crystal/pod flash decay.
   */
  updateObstaclesAndSparks(deltaTime) {
    const level = this.getCurrentLevel();
    const bp = getBlueprintForLevel(level.id);
    const player = gameState.entities.player;
    const isPlaying = gameState.currentState === GAME_STATES.PLAY;
    const cycleScale = level.sporeCycleScale || (level.isTutorial ? 1.0 : 0.78);

    for (const obs of gameState.entities.obstacles) {
      obs.hitFlash = Math.max(0, obs.hitFlash - deltaTime * 2.4);
      obs.wobble = Math.max(0, obs.wobble - deltaTime * 2.8);
      obs.cooldown = Math.max(0, obs.cooldown - deltaTime);

      if (obs.isMoving && obs.segmentId) {
        const segEntry = bp.network.segmentMap[obs.segmentId];
        if (segEntry) {
          const prevX = obs.x;
          const prevY = obs.y;
          obs.t += obs.dirT * obs.speedT * deltaTime;
          if (obs.t >= obs.tMax) {
            obs.t = obs.tMax;
            obs.dirT = -1;
          } else if (obs.t <= obs.tMin) {
            obs.t = obs.tMin;
            obs.dirT = 1;
          }

          const dist = segEntry.lut.totalLength * obs.t;
          const sample = sampleSegmentLut(segEntry.lut, dist);
          const perpX = -Math.sin(sample.angle);
          const perpY = Math.cos(sample.angle);
          const sway =
            obs.lateralOffset +
            Math.sin(gameState.loop.totalElapsed * obs.lateralFreq + obs.phase) * obs.lateralAmp;

          const nextX = sample.x + perpX * sway;
          const nextY = sample.y + perpY * sway;
          if (deltaTime > 0.0001) {
            obs.vx = (nextX - prevX) / deltaTime;
            obs.vy = (nextY - prevY) / deltaTime;
          }
          obs.x = nextX;
          obs.y = nextY;
        }
      }
    }

    for (const sp of gameState.entities.dormantSpores) {
      sp.hitFlash = Math.max(0, sp.hitFlash - deltaTime * 2.4);
      sp.wobble = Math.max(0, sp.wobble - deltaTime * 2.8);
      sp.cooldown = Math.max(0, sp.cooldown - deltaTime);

      sp.cycleTimer -= deltaTime;
      if (sp.cycleTimer <= 0) {
        const nextPhase = DORMANT_SPORE_CYCLE_CONFIG[sp.cycleState].next;
        sp.cycleState = nextPhase;
        const nextDur = DORMANT_SPORE_CYCLE_CONFIG[nextPhase].duration * cycleScale;
        sp.cycleDuration = nextDur;
        sp.cycleTimer = nextDur;
      }

      const targetBloom = sp.cycleState === "blooming" ? 1 : 0;
      const targetWarn = sp.cycleState === "warning" ? 1 : 0;
      sp.bloomProgress += (targetBloom - sp.bloomProgress) * (1 - Math.exp(-8 * deltaTime));
      sp.warningLevel += (targetWarn - sp.warningLevel) * (1 - Math.exp(-10 * deltaTime));

      const effectiveBloomRadius = level.isTutorial ? sp.bloomRadius : sp.bloomRadius + 1.8;
      sp.radius = sp.baseRadius + (effectiveBloomRadius - sp.baseRadius) * sp.bloomProgress;

      sp.isPlayerNear = Boolean(
        isPlaying && player && Math.hypot(player.x - sp.x, player.y - sp.y) <= 58
      );
    }

    if (isPlaying && player) {
      let inDeadEnd = false;
      for (const zone of bp.deadEndZones) {
        if (
          Math.hypot(player.x - zone.midX, player.y - zone.midY) <= zone.radius ||
          Math.hypot(player.x - zone.tipX, player.y - zone.tipY) <= zone.radius
        ) {
          inDeadEnd = true;
          break;
        }
      }
      if (inDeadEnd && !gameState.entities.inDeadEndZone) {
        this.spawnClickBurst(player.x, player.y - 16, "DEAD END • TURN BACK", PALETTE.collisionAmber);
        this.setMatchFeedback("failure", "⚠ DEAD-END SPORE SPUR — TURN BACK TO MAIN CIRCUIT", 2.0);
      }
      gameState.entities.inDeadEndZone = inDeadEnd;
    } else {
      gameState.entities.inDeadEndZone = false;
    }

    for (const sp of gameState.environment.collisionSparks) {
      if (!sp.active) continue;
      sp.x += sp.vx * deltaTime;
      sp.y += sp.vy * deltaTime;
      sp.vx *= Math.exp(-4 * deltaTime);
      sp.vy *= Math.exp(-4 * deltaTime);
      sp.life -= deltaTime;
      if (sp.life <= 0) {
        sp.active = false;
        sp.life = 0;
      }
    }
  },

  /**
   * Smoothly updates the fantasy fungal explorer:
   * - In PLAY mode: responsive WASD & Arrow 2D movement with smooth damping,
   *   obstacle & vessel collision separation, strict hyphae pathway boundary
   *   detection, and explicit 1000x600 canvas boundary clamping.
   * - On background screens: gentle autonomous hyphae circuit patrol.
   */
  updatePlayer(deltaTime) {
    const player = gameState.entities.player;
    if (!player) return;

    player.boundaryFlash = Math.max(0, player.boundaryFlash - deltaTime * 2.8);
    player.collisionFlash = Math.max(0, player.collisionFlash - deltaTime * 2.6);
    if (player.boundaryContact) {
      player.boundaryContact.alpha = Math.max(
        0,
        player.boundaryContact.alpha - deltaTime * 3.2
      );
    }

    if (gameState.currentState === GAME_STATES.PLAY) {
      player.boostTimer = Math.max(0, (player.boostTimer || 0) - deltaTime);
      const effectiveMaxSpeed = player.maxSpeed * (player.boostTimer > 0 ? 1.18 : 1);
      const inputVec = this.getMovementInput();
      const targetVx = inputVec ? inputVec.x * effectiveMaxSpeed : 0;
      const targetVy = inputVec ? inputVec.y * effectiveMaxSpeed : 0;

      // Smooth exponential acceleration & deceleration
      const accelRate = inputVec ? 11.5 : 13.0;
      const blend = 1 - Math.exp(-accelRate * deltaTime);
      player.vx += (targetVx - player.vx) * blend;
      player.vy += (targetVy - player.vy) * blend;

      if (!inputVec && Math.hypot(player.vx, player.vy) < 3) {
        player.vx = 0;
        player.vy = 0;
      }

      // Advance candidate position
      player.x += player.vx * deltaTime;
      player.y += player.vy * deltaTime;

      // Multi-pass collision & boundary solver to prevent any overlapping objects
      let hitAnyPathBoundary = false;
      let lastPathConstraint = null;
      let hitCanvasEdge = false;

      const obsBounce = this.getCurrentLevel().obstacleBounce || 0.45;
      for (let pass = 0; pass < 2; pass++) {
        // 1. Player vs. Pathway & Moving Obstacles
        for (const obs of gameState.entities.obstacles) {
          const res = this.resolveCircleCollision(
            player,
            obs.x,
            obs.y,
            obs.radius,
            obs.isMoving ? obsBounce + 0.08 : obsBounce
          );
          if (res.collided) {
            player.collisionFlash = 1;
            obs.hitFlash = 1;
            obs.wobble = 1;
            if (obs.cooldown <= 0) {
              obs.cooldown = obs.isMoving ? 0.65 : 0.25;
              player.collisionCount += 1;
              this.spawnCollisionSparks(
                res.contactX,
                res.contactY,
                res.nx,
                res.ny,
                7,
                obs.isMoving ? PALETTE.collisionCoral : PALETTE.collisionAmber
              );
              if (obs.isMoving) {
                player.boostTimer = 0;
                const isMazeSentinel = obs.kind === "maze-sentinel";
                const isSporeHazard = obs.kind === "spore-hazard";
                const penalty = isMazeSentinel ? -18 : isSporeHazard ? -15 : -10;
                const label = isMazeSentinel
                  ? `MAZE SENTINEL ${penalty}`
                  : isSporeHazard
                    ? `SPORE HAZARD ${penalty}`
                    : `CRYSTAL DRONE ${penalty}`;
                this.addScore(penalty);
                this.spawnClickBurst(
                  obs.x,
                  obs.y - 12,
                  label,
                  PALETTE.collisionCoral
                );
              }
            }
          }
        }

        // 1b. Player vs. Dormant Spore Obstacles (cycling dead-end hazards & terminal caps)
        for (const sp of gameState.entities.dormantSpores) {
          const isActiveBloom = sp.cycleState === "blooming";
          const res = this.resolveCircleCollision(
            player,
            sp.x,
            sp.y,
            sp.radius,
            isActiveBloom ? (obsBounce + 0.1) : 0.25
          );
          if (res.collided) {
            player.collisionFlash = 1;
            sp.hitFlash = 1;
            sp.wobble = 1;
            if (sp.cooldown <= 0) {
              sp.cooldown = 0.4;
              player.collisionCount += 1;
              const sparkCol = isActiveBloom ? PALETTE.collisionCoral : PALETTE.collisionAmber;
              this.spawnCollisionSparks(res.contactX, res.contactY, res.nx, res.ny, 7, sparkCol);
              if (isActiveBloom) {
                const penalty = this.getCurrentLevel().isTutorial ? -5 : -15;
                this.addScore(penalty);
                this.spawnClickBurst(sp.x, sp.y - 12, `SPORE BLOOM ${penalty}`, PALETTE.collisionCoral);
              } else {
                this.spawnClickBurst(sp.x, sp.y - 12, "DORMANT SPORE!", PALETTE.collisionAmber);
              }
            }
          }
        }

        // 2. Player vs. Clepsydra Vessels (prevents overlapping vessel pedestals)
        for (const vessel of gameState.entities.clepsydraVessels) {
          const res = this.resolveCircleCollision(
            player,
            vessel.x,
            vessel.y,
            vessel.width * 0.45,
            0.35
          );
          if (res.collided) {
            player.collisionFlash = Math.max(player.collisionFlash, 0.7);
            vessel.surfaceRippleAlpha = Math.max(vessel.surfaceRippleAlpha, 0.65);
            vessel.surfaceRippleWidth = Math.max(vessel.surfaceRippleWidth, 3);
          }
        }

        // 2b. Player vs. Closed Clepsydra Gates (solid barrier until opened by alignment)
        for (const gate of gameState.entities.gates) {
          if (gate.isOpen && gate.openProgress >= 0.45) continue;

          const dx = player.x - gate.x;
          const dy = player.y - gate.y;
          const perpProj = Math.max(
            -gate.halfSpan,
            Math.min(gate.halfSpan, dx * gate.perpX + dy * gate.perpY)
          );
          const closestX = gate.x + gate.perpX * perpProj;
          const closestY = gate.y + gate.perpY * perpProj;
          const res = this.resolveCircleCollision(
            player,
            closestX,
            closestY,
            gate.thickness * 0.55,
            0.42
          );
          if (res.collided) {
            player.collisionFlash = 1;
            gate.hitFlash = 1;
            gate.tetherFlash = 1;
            if (gate.cooldown <= 0) {
              gate.cooldown = 0.45;
              player.collisionCount += 1;
              this.spawnCollisionSparks(
                res.contactX,
                res.contactY,
                res.nx,
                res.ny,
                7,
                PALETTE.collisionCoral
              );
              const linkedVessel = this.getGateLinkedVessel(gate);
              const hint = linkedVessel ? `ALIGN ${linkedVessel.label}` : "GATE LOCKED";
              this.spawnClickBurst(gate.x, gate.y - 16, hint, PALETTE.collisionCoral);
            }
          }
        }

        // 2c. Player vs. Active Red/Amber Color-Coded Barriers
        const currentLvlCfg = this.getCurrentLevel();
        for (const barrier of gameState.entities.barriers) {
          const spec = BARRIER_COLOR_CONFIG[barrier.colorMode];
          if (!barrier.isActivated || !spec || !spec.isBlocking) continue;

          const isAmberHazard = Boolean(
            currentLvlCfg.amberBarrierHazard && barrier.colorMode === "amber"
          );
          const dx = player.x - barrier.x;
          const dy = player.y - barrier.y;
          const perpProj = Math.max(
            -barrier.halfSpan,
            Math.min(barrier.halfSpan, dx * barrier.perpX + dy * barrier.perpY)
          );
          const closestX = barrier.x + barrier.perpX * perpProj;
          const closestY = barrier.y + barrier.perpY * perpProj;
          const res = this.resolveCircleCollision(
            player,
            closestX,
            closestY,
            barrier.thickness * 0.55,
            isAmberHazard ? 0.68 : spec.restitution
          );
          if (res.collided) {
            player.collisionFlash = 1;
            barrier.hitFlash = 1;
            if (barrier.cooldown <= 0) {
              barrier.cooldown = 0.45;
              player.collisionCount += 1;
              this.spawnCollisionSparks(
                res.contactX,
                res.contactY,
                res.nx,
                res.ny,
                8,
                spec.stroke
              );
              const barrierDelta = isAmberHazard ? -10 : spec.scoreDelta;
              if (barrierDelta < 0) {
                player.boostTimer = 0;
                this.addScore(barrierDelta);
                this.spawnClickBurst(
                  barrier.x,
                  barrier.y - 14,
                  `${spec.label} BARRIER ${barrierDelta}`,
                  spec.stroke
                );
                this.setMatchFeedback(
                  "failure",
                  `✗ ${barrier.label} (${spec.label}) BLOCKED (${barrierDelta}) — WAIT FOR CYAN`,
                  2.2
                );
              } else {
                this.spawnClickBurst(
                  barrier.x,
                  barrier.y - 14,
                  `AMBER CAUTION • ${barrier.cycleTimer.toFixed(1)}s`,
                  spec.stroke
                );
              }
            }
          }
        }

        // 3. Player vs. Pathway Boundary
        const pathConstrained = constrainToHyphaePath(player.x, player.y);
        player.x = pathConstrained.x;
        player.y = pathConstrained.y;
        if (pathConstrained.hitBoundary) {
          hitAnyPathBoundary = true;
          lastPathConstraint = pathConstrained;
          const vDotN =
            player.vx * pathConstrained.normalX + player.vy * pathConstrained.normalY;
          if (vDotN > 0) {
            player.vx -= vDotN * pathConstrained.normalX;
            player.vy -= vDotN * pathConstrained.normalY;
          }
        }

        // 4. Player vs. Canvas Boundary
        const canvasClamped = clampToCanvas(player.x, player.y);
        player.x = canvasClamped.x;
        player.y = canvasClamped.y;
        if (canvasClamped.clamped) {
          hitCanvasEdge = true;
        }
      }

      if (hitAnyPathBoundary && lastPathConstraint && (inputVec || player.speed > 18)) {
        player.boundaryFlash = Math.max(player.boundaryFlash, 0.85);
        player.boundaryContact.x = lastPathConstraint.contactX;
        player.boundaryContact.y = lastPathConstraint.contactY;
        player.boundaryContact.nx = lastPathConstraint.normalX;
        player.boundaryContact.ny = lastPathConstraint.normalY;
        player.boundaryContact.alpha = 1;
      }

      if (hitCanvasEdge) {
        if (player.x <= GAME_CONFIG.playerBounds.minX || player.x >= GAME_CONFIG.playerBounds.maxX) {
          player.vx = 0;
        }
        if (player.y <= GAME_CONFIG.playerBounds.minY || player.y >= GAME_CONFIG.playerBounds.maxY) {
          player.vy = 0;
        }
        player.boundaryFlash = 1;
      }

      player.speed = Math.hypot(player.vx, player.vy);
      if (Math.abs(player.vx) > 6) {
        player.facing = player.vx >= 0 ? 1 : -1;
      } else if (inputVec && Math.abs(inputVec.x) > 0.1) {
        player.facing = inputVec.x >= 0 ? 1 : -1;
      }
    } else {
      // Gentle showcase patrol on Menu / Level Select / Instructions screens
      const bp = getActiveBlueprint();
      const tour = bp.explorerTour || EXPLORER_TOUR;
      const segEntry = bp.network.segmentMap[player.segmentId];
      if (!segEntry) return;

      let desiredSpeed = 0;
      if (player.pauseTimer > 0) {
        player.pauseTimer = Math.max(0, player.pauseTimer - deltaTime);
        desiredSpeed = 0;
      } else {
        const tourStep = tour[player.tourIndex % tour.length];
        player.segmentId = tourStep.segmentId;
        player.dir = tourStep.dir;

        const remaining =
          player.dir === 1 ? segEntry.lut.totalLength - player.dist : player.dist;

        if (tourStep.pauseAtEnd > 0 && remaining < 28) {
          desiredSpeed = Math.max(26, (remaining / 28) * 104);
        } else {
          desiredSpeed = 98;
        }
      }

      const accelRate = desiredSpeed > player.speed ? 6.5 : 8.5;
      player.speed += (desiredSpeed - player.speed) * (1 - Math.exp(-accelRate * deltaTime));
      if (desiredSpeed === 0 && player.speed < 2) {
        player.speed = 0;
      }

      const activeSeg = bp.network.segmentMap[player.segmentId];
      player.dist += player.dir * player.speed * deltaTime;

      if (
        player.pauseTimer <= 0 &&
        ((player.dir === 1 && player.dist >= activeSeg.lut.totalLength) ||
          (player.dir === -1 && player.dist <= 0))
      ) {
        const finishedStep = tour[player.tourIndex % tour.length];
        player.tourIndex = (player.tourIndex + 1) % tour.length;
        const nextStep = tour[player.tourIndex];
        const nextSeg = bp.network.segmentMap[nextStep.segmentId];

        player.segmentId = nextStep.segmentId;
        player.dir = nextStep.dir;
        player.dist = nextStep.dir === 1 ? 0 : nextSeg.lut.totalLength;
        if (finishedStep.pauseAtEnd > 0) {
          player.pauseTimer = finishedStep.pauseAtEnd;
          player.speed = 0;
        }
      }

      const finalSeg = bp.network.segmentMap[player.segmentId];
      const sample = sampleSegmentLut(finalSeg.lut, player.dist);
      const clamped = clampToCanvas(sample.x, sample.y);
      player.x = clamped.x;
      player.y = clamped.y;
      player.angle = player.dir === 1 ? sample.angle : sample.angle + Math.PI;
      player.vx = Math.cos(player.angle) * player.speed;
      player.vy = Math.sin(player.angle) * player.speed;

      const moveCos = Math.cos(player.angle);
      if (Math.abs(moveCos) > 0.12) {
        player.facing = moveCos >= 0 ? 1 : -1;
      }
    }

    const isRunning = player.speed > 14;
    player.animState = isRunning ? "running" : "idle";
    const targetBlend = isRunning ? Math.min(1, player.speed / (player.maxSpeed * 0.7)) : 0;
    player.runBlend += (targetBlend - player.runBlend) * (1 - Math.exp(-10 * deltaTime));

    // Smoothly interpolate facing & 2D movement direction vectors for visual expression
    const dirBlend = 1 - Math.exp(-14 * deltaTime);
    player.smoothFacing += (player.facing - player.smoothFacing) * dirBlend;

    let targetDirX = player.facing;
    let targetDirY = 0;
    if (player.speed > 6) {
      targetDirX = player.vx / player.speed;
      targetDirY = player.vy / player.speed;
    }
    player.smoothDirX += (targetDirX - player.smoothDirX) * dirBlend;
    player.smoothDirY += (targetDirY - player.smoothDirY) * dirBlend;

    if (isRunning) {
      player.runCycle =
        (player.runCycle + deltaTime * (7.5 + (player.speed / player.maxSpeed) * 5.5)) %
        (Math.PI * 2);

      // Trigger footstep ring & walking spore dust whenever a stride crosses plant phase
      const strideSin = Math.sin(player.runCycle);
      const strideSign = strideSin >= 0 ? 1 : -1;
      if (player.prevStrideSign !== 0 && strideSign !== player.prevStrideSign) {
        const ringSlot =
          player.footstepRings.find((r) => !r.active) || player.footstepRings[0];
        ringSlot.active = true;
        ringSlot.x = player.x;
        ringSlot.y = player.y;
        ringSlot.radius = 2.5;
        ringSlot.alpha = 0.85;

        for (let k = 0; k < 2; k++) {
          const moteSlot =
            player.trailParticles.find((m) => !m.active) || player.trailParticles[0];
          moteSlot.active = true;
          moteSlot.x = player.x - player.smoothDirX * 3 + (k === 0 ? -2 : 2);
          moteSlot.y = player.y - 1;
          moteSlot.vx = -player.smoothDirX * 14 + (k === 0 ? -6 : 6);
          moteSlot.vy = -10 - player.smoothDirY * 8;
          moteSlot.radius = 1.5 + k * 0.4;
          moteSlot.life = 0.55;
          moteSlot.maxLife = 0.55;
        }
      }
      player.prevStrideSign = strideSign;
    } else {
      player.idleTime += deltaTime;
      player.prevStrideSign = 0;
    }

    // Emit glowing walking spore trail motes opposite movement direction
    if (isRunning) {
      player.trailSpawnTimer += deltaTime;
      if (player.trailSpawnTimer >= 0.075) {
        player.trailSpawnTimer = 0;
        const slot =
          player.trailParticles.find((m) => !m.active) || player.trailParticles[0];
        slot.active = true;
        slot.x = player.x - player.smoothDirX * 6;
        slot.y = player.y - 5 - player.smoothDirY * 3;
        slot.vx = -player.smoothDirX * 15;
        slot.vy = -12 - player.smoothDirY * 10;
        slot.radius = 1.6 + (gameState.loop.frameCount % 3) * 0.4;
        slot.life = 0.7;
        slot.maxLife = 0.7;
      }
    }

    for (const ring of player.footstepRings) {
      if (!ring.active) continue;
      ring.radius += deltaTime * 22;
      ring.alpha -= deltaTime * 2.2;
      if (ring.alpha <= 0) {
        ring.active = false;
        ring.alpha = 0;
      }
    }

    for (const mote of player.trailParticles) {
      if (!mote.active) continue;
      mote.x += mote.vx * deltaTime;
      mote.y += mote.vy * deltaTime;
      mote.life -= deltaTime;
      if (mote.life <= 0) {
        mote.active = false;
        mote.life = 0;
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

    this.updateDripTiming(deltaTime);
    this.updateSiphons(deltaTime);
    this.updateClepsydraVessels(deltaTime);
    this.updateGates(deltaTime);
    this.updateBarriers(deltaTime);
    this.updateObstaclesAndSparks(deltaTime);
    this.updatePlayer(deltaTime);
    this.updateTutorialProgress(deltaTime);
    this.updateClickFeedback(deltaTime);
    this.updateVictoryAnimation(deltaTime);

    if (gameState.progression.lockNoticeTimer > 0) {
      gameState.progression.lockNoticeTimer = Math.max(
        0,
        gameState.progression.lockNoticeTimer - deltaTime
      );
      if (gameState.progression.lockNoticeTimer === 0) {
        gameState.progression.lockNotice = "";
        this.syncUiState();
      }
    }

    if (timer.isTicking) {
      timer.elapsed += deltaTime;
      timer.remaining = Math.max(0, timer.remaining - deltaTime);

      const formattedTimer = this.formatTimer(timer.remaining);
      if (domRefs.hudTimerValue && formattedTimer !== domRefs.lastTimerText) {
        domRefs.hudTimerValue.textContent = formattedTimer;
        domRefs.hudTimerValue.classList.toggle(
          "telemetry-value--warning",
          gameState.currentState === GAME_STATES.PLAY && timer.remaining <= 12
        );
        domRefs.lastTimerText = formattedTimer;
      }

      if (timer.remaining <= 0 && gameState.currentState === GAME_STATES.PLAY) {
        this.finishLevelRun("timeout");
        return;
      }
    }

    // Check Finish Gate level completion condition in PLAY mode
    if (
      gameState.currentState === GAME_STATES.PLAY &&
      gameState.runProgress.finishGateUnlocked &&
      gameState.entities.player
    ) {
      const p = gameState.entities.player;
      if (Math.hypot(p.x - 498, p.y - 410) <= 28) {
        this.finishLevelRun("victory");
        return;
      }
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
    [GAME_STATES.COMPLETE]: document.getElementById("screen-complete"),
  };
  domRefs.sectorCards = Array.from(document.querySelectorAll(".sector-card"));
  domRefs.levelSelectNotice = document.getElementById("levelSelectNotice");
  domRefs.activeSectorBadge = document.getElementById("activeSectorBadge");
  domRefs.standbyLevelTitle = document.getElementById("standbyLevelTitle");
  domRefs.standbyLevelMeta = document.getElementById("standbyLevelMeta");
  domRefs.hudLevelValue = document.getElementById("hudLevelValue");
  domRefs.hudMatchValue = document.getElementById("hudMatchValue");
  domRefs.hudScoreValue = document.getElementById("hudScoreValue");
  domRefs.hudTimerValue = document.getElementById("hudTimerValue");
  domRefs.hudDripValue = document.getElementById("hudDripValue");
  domRefs.btnDripSlower = document.getElementById("btnDripSlower");
  domRefs.btnDripPreset = document.getElementById("btnDripPreset");
  domRefs.btnDripFaster = document.getElementById("btnDripFaster");
  domRefs.btnRestartRun = document.getElementById("btnRestartRun");
  domRefs.btnPlayAgain = document.getElementById("btnPlayAgain");
  domRefs.btnPlayAgainText = document.getElementById("btnPlayAgainText");
  domRefs.btnNextSector = document.getElementById("btnNextSector");
  domRefs.btnNextSectorText = document.getElementById("btnNextSectorText");
  domRefs.completePanel = document.getElementById("completePanel");
  domRefs.completeEyebrow = document.getElementById("completeEyebrow");
  domRefs.completeTitle = document.getElementById("completeTitle");
  domRefs.completeSubtitle = document.getElementById("completeSubtitle");
  domRefs.completeUnlockBadge = document.getElementById("completeUnlockBadge");
  domRefs.completeScoreValue = document.getElementById("completeScoreValue");
  domRefs.completeHighScoreValue = document.getElementById("completeHighScoreValue");
  domRefs.completeTimeValue = document.getElementById("completeTimeValue");
  domRefs.completeBeatValue = document.getElementById("completeBeatValue");
  domRefs.completeGatesValue = document.getElementById("completeGatesValue");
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

  if (domRefs.btnDripSlower) {
    domRefs.btnDripSlower.addEventListener("click", () => {
      GameEngine.adjustDripRateScale(-DRIP_TIMING_CONFIG.rateStep);
      domRefs.btnDripSlower.blur();
    });
  }
  if (domRefs.btnDripPreset) {
    domRefs.btnDripPreset.addEventListener("click", () => {
      GameEngine.cycleDripPreset();
      domRefs.btnDripPreset.blur();
    });
  }
  if (domRefs.btnDripFaster) {
    domRefs.btnDripFaster.addEventListener("click", () => {
      GameEngine.adjustDripRateScale(DRIP_TIMING_CONFIG.rateStep);
      domRefs.btnDripFaster.blur();
    });
  }
  if (domRefs.btnRestartRun) {
    domRefs.btnRestartRun.addEventListener("click", () => {
      GameEngine.restartCurrentLevel();
      domRefs.btnRestartRun.blur();
    });
  }
  if (domRefs.btnPlayAgain) {
    domRefs.btnPlayAgain.addEventListener("click", () => {
      GameEngine.restartCurrentLevel();
    });
  }
  if (domRefs.btnNextSector) {
    domRefs.btnNextSector.addEventListener("click", () => {
      GameEngine.advanceToNextLevel();
    });
  }

  if (CanvasRenderer.canvas) {
    CanvasRenderer.canvas.addEventListener("pointermove", handleCanvasPointerMove);
    CanvasRenderer.canvas.addEventListener("pointerdown", handleCanvasPointerDown);
    CanvasRenderer.canvas.addEventListener("pointerleave", handleCanvasPointerLeave);
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleWindowBlur);
  window.addEventListener("resize", handleResize);
  document.addEventListener("visibilitychange", handleVisibilityChange);
}

function getLogicalCanvasPoint(event) {
  const canvas = CanvasRenderer.canvas;
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  return {
    x: ((event.clientX - rect.left) / rect.width) * GAME_CONFIG.logicalWidth,
    y: ((event.clientY - rect.top) / rect.height) * GAME_CONFIG.logicalHeight,
  };
}

function findVesselAtPoint(point) {
  if (!point) return null;
  return (
    gameState.entities.clepsydraVessels.find(
      (v) =>
        point.x >= v.x - v.width * 0.85 &&
        point.x <= v.x + v.width * 0.85 &&
        point.y >= v.y - v.height * 0.65 &&
        point.y <= v.y + v.height * 0.65
    ) || null
  );
}

function findSiphonAtPoint(point) {
  if (!point) return null;
  for (const siphon of gameState.environment.siphons) {
    const { funnel, basin } = siphon.config;
    // Check funnel intake
    if (
      Math.abs(point.x - funnel.x) <= funnel.width * 0.85 &&
      point.y >= funnel.y - 10 &&
      point.y <= funnel.y + funnel.height + 12
    ) {
      return siphon;
    }
    // Check lower glass catch basin
    if (
      Math.abs(point.x - basin.x) <= basin.width * 0.72 &&
      point.y >= basin.y - 10 &&
      point.y <= basin.y + basin.height + 12
    ) {
      return siphon;
    }
    // Check along curved siphon pipe samples
    for (const s of siphon.lut.samples) {
      if (Math.hypot(point.x - s.x, point.y - s.y) <= 20) {
        return siphon;
      }
    }
  }
  return null;
}

function findNodeAtPoint(point) {
  if (!point) return null;
  return (
    getActiveBlueprint().nodes.find(
      (n) => n.radius > 0 && Math.hypot(point.x - n.x, point.y - n.y) <= n.radius + 8
    ) || null
  );
}

function findDripControlAtPoint(point) {
  if (!point || gameState.currentState !== GAME_STATES.PLAY) return null;
  const { x, y, width, height } = DRIP_TIMING_CONFIG.dialBounds;
  const left = x - width * 0.5;
  const top = y - height * 0.5;
  if (point.x < left || point.x > left + width || point.y < top || point.y > top + height) {
    return null;
  }
  const minusX = left + width - 48;
  const plusX = left + width - 24;
  if (Math.abs(point.x - minusX) <= 11 && Math.abs(point.y - y) <= 11) {
    return "slower";
  }
  if (Math.abs(point.x - plusX) <= 11 && Math.abs(point.y - y) <= 11) {
    return "faster";
  }
  return "preset";
}

function findGateAtPoint(point) {
  if (!point) return null;
  for (const gate of gameState.entities.gates) {
    const dx = point.x - gate.x;
    const dy = point.y - gate.y;
    const forwardDist = Math.abs(dx * gate.dirX + dy * gate.dirY);
    const perpDist = Math.abs(dx * gate.perpX + dy * gate.perpY);
    if (forwardDist <= 22 && perpDist <= gate.halfSpan + 10) {
      return gate;
    }
  }
  return null;
}

function findBarrierAtPoint(point) {
  if (!point) return null;
  for (const barrier of gameState.entities.barriers) {
    const dx = point.x - barrier.x;
    const dy = point.y - barrier.y;
    const forwardDist = Math.abs(dx * barrier.dirX + dy * barrier.dirY);
    const perpDist = Math.abs(dx * barrier.perpX + dy * barrier.perpY);
    if (forwardDist <= 20 && perpDist <= barrier.halfSpan + 10) {
      return barrier;
    }
  }
  return null;
}

function handleCanvasPointerMove(event) {
  if (gameState.currentState !== GAME_STATES.PLAY) {
    handleCanvasPointerLeave();
    return;
  }

  const point = getLogicalCanvasPoint(event);
  if (!point) return;

  const ptr = gameState.input.pointer;
  if (!ptr.active) {
    ptr.smoothX = point.x;
    ptr.smoothY = point.y;
  }
  ptr.active = true;
  ptr.x = point.x;
  ptr.y = point.y;

  const hoveredDripControl = findDripControlAtPoint(point);
  gameState.dripTiming.dialHovered = hoveredDripControl !== null;
  gameState.dripTiming.dialButtonHover = hoveredDripControl;

  const hoveredVessel = hoveredDripControl ? null : findVesselAtPoint(point);
  const hoveredGate = !hoveredDripControl && !hoveredVessel ? findGateAtPoint(point) : null;
  const hoveredBarrier =
    !hoveredDripControl && !hoveredVessel && !hoveredGate ? findBarrierAtPoint(point) : null;
  const hoveredSiphon =
    !hoveredDripControl && !hoveredVessel && !hoveredGate && !hoveredBarrier
      ? findSiphonAtPoint(point)
      : null;
  const hoveredNode =
    !hoveredDripControl && !hoveredVessel && !hoveredGate && !hoveredBarrier && !hoveredSiphon
      ? findNodeAtPoint(point)
      : null;

  for (const vessel of gameState.entities.clepsydraVessels) {
    vessel.isHovered = vessel === hoveredVessel;
  }
  for (const gate of gameState.entities.gates) {
    gate.isHovered = gate === hoveredGate;
  }
  for (const barrier of gameState.entities.barriers) {
    barrier.isHovered = barrier === hoveredBarrier;
  }
  for (const siphon of gameState.environment.siphons) {
    siphon.isHovered = siphon === hoveredSiphon;
  }

  ptr.hoverType = hoveredDripControl
    ? "drip-dial"
    : hoveredVessel
      ? "vessel"
      : hoveredGate
        ? "gate"
        : hoveredBarrier
          ? "barrier"
          : hoveredSiphon
            ? "siphon"
            : hoveredNode
              ? "node"
              : null;

  if (CanvasRenderer.canvas) {
    CanvasRenderer.canvas.style.cursor = ptr.hoverType ? "pointer" : "default";
  }
}

function handleCanvasPointerDown(event) {
  if (gameState.currentState !== GAME_STATES.PLAY) return;

  // Keep keyboard movement focus clean when clicking inside the canvas
  if (document.activeElement && typeof document.activeElement.blur === "function") {
    document.activeElement.blur();
  }

  const point = getLogicalCanvasPoint(event);
  if (!point) return;

  const clickedDripControl = findDripControlAtPoint(point);
  if (clickedDripControl === "slower") {
    GameEngine.adjustDripRateScale(-DRIP_TIMING_CONFIG.rateStep, point);
    return;
  }
  if (clickedDripControl === "faster") {
    GameEngine.adjustDripRateScale(DRIP_TIMING_CONFIG.rateStep, point);
    return;
  }
  if (clickedDripControl === "preset") {
    GameEngine.cycleDripPreset(point);
    return;
  }

  const clickedVessel = findVesselAtPoint(point);
  if (clickedVessel) {
    GameEngine.attemptVesselAlignment(clickedVessel, point);
    return;
  }

  const clickedGate = findGateAtPoint(point);
  if (clickedGate) {
    GameEngine.interactWithGate(clickedGate, point);
    return;
  }

  const clickedBarrier = findBarrierAtPoint(point);
  if (clickedBarrier) {
    GameEngine.interactWithBarrier(clickedBarrier, point);
    return;
  }

  const clickedSiphon = findSiphonAtPoint(point);
  if (clickedSiphon) {
    GameEngine.triggerSiphonClick(clickedSiphon, point);
    return;
  }

  const clickedNode = findNodeAtPoint(point);
  if (clickedNode) {
    GameEngine.spawnClickBurst(clickedNode.x, clickedNode.y, "NEXUS PULSE", clickedNode.color);
    return;
  }

  // Subtle ambient click ripple anywhere on canvas for responsive mouse feedback
  GameEngine.spawnClickBurst(point.x, point.y, "", PALETTE.glowCyan);
}

function handleCanvasPointerLeave() {
  for (const vessel of gameState.entities.clepsydraVessels) {
    vessel.isHovered = false;
  }
  for (const gate of gameState.entities.gates) {
    gate.isHovered = false;
  }
  for (const barrier of gameState.entities.barriers) {
    barrier.isHovered = false;
  }
  for (const siphon of gameState.environment.siphons) {
    siphon.isHovered = false;
  }
  gameState.dripTiming.dialHovered = false;
  gameState.dripTiming.dialButtonHover = null;
  gameState.input.pointer.active = false;
  gameState.input.pointer.hoverType = null;
  if (CanvasRenderer.canvas) {
    CanvasRenderer.canvas.style.cursor = "default";
  }
}

const KEY_TO_DIRECTION = {
  ArrowUp: "up",
  KeyW: "up",
  w: "up",
  ArrowDown: "down",
  KeyS: "down",
  s: "down",
  ArrowLeft: "left",
  KeyA: "left",
  a: "left",
  ArrowRight: "right",
  KeyD: "right",
  d: "right",
};

function getMovementDirection(event) {
  if (event.code && KEY_TO_DIRECTION[event.code]) {
    return KEY_TO_DIRECTION[event.code];
  }
  const key = typeof event.key === "string" ? event.key : "";
  return KEY_TO_DIRECTION[key] || KEY_TO_DIRECTION[key.toLowerCase()] || null;
}

function handleKeyDown(event) {
  const activeSection = domRefs.screens[gameState.currentState];
  if (!activeSection) return;

  if (event.key === "Escape" && gameState.currentState !== GAME_STATES.MENU) {
    event.preventDefault();
    GameEngine.setState(GAME_STATES.MENU, true);
    return;
  }

  const moveDir = getMovementDirection(event);
  if (gameState.currentState === GAME_STATES.PLAY && moveDir) {
    event.preventDefault();
    gameState.input.heldDirections.add(moveDir);
    return;
  }

  if (gameState.currentState === GAME_STATES.PLAY) {
    if (
      event.key === " " ||
      event.code === "Space" ||
      event.key === "e" ||
      event.key === "E"
    ) {
      event.preventDefault();
      GameEngine.interactNearestObject();
      return;
    }
    if (
      event.key === "[" ||
      event.key === "-" ||
      event.code === "BracketLeft" ||
      event.code === "Minus"
    ) {
      event.preventDefault();
      GameEngine.adjustDripRateScale(-DRIP_TIMING_CONFIG.rateStep);
      return;
    }
    if (
      event.key === "]" ||
      event.key === "=" ||
      event.key === "+" ||
      event.code === "BracketRight" ||
      event.code === "Equal"
    ) {
      event.preventDefault();
      GameEngine.adjustDripRateScale(DRIP_TIMING_CONFIG.rateStep);
      return;
    }
    if (event.key === "r" || event.key === "R" || event.code === "KeyR") {
      event.preventDefault();
      GameEngine.restartCurrentLevel();
      return;
    }
  }

  if (gameState.currentState === GAME_STATES.COMPLETE) {
    if (event.key === "r" || event.key === "R" || event.code === "KeyR") {
      event.preventDefault();
      GameEngine.restartCurrentLevel();
      return;
    }
    if (event.key === "n" || event.key === "N" || event.code === "KeyN") {
      if (GameEngine.advanceToNextLevel()) {
        event.preventDefault();
        return;
      }
    }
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

function handleKeyUp(event) {
  const moveDir = getMovementDirection(event);
  if (moveDir) {
    gameState.input.heldDirections.delete(moveDir);
  }
}

function handleWindowBlur() {
  gameState.input.heldDirections.clear();
}

function handleResize() {
  CanvasRenderer.configureResolution();
  if (!gameState.loop.isRunning) {
    CanvasRenderer.render(gameState);
  }
}

function handleVisibilityChange() {
  if (document.hidden) {
    gameState.input.heldDirections.clear();
  } else {
    gameState.loop.lastTimestamp = performance.now();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  GameEngine.init();
});
