/* ═══════════════════════════════════════
   config.js — Colours, constants, and
   shared application state.
   All other JS files read from here.
   ═══════════════════════════════════════ */

// ── Colours ──
const COL_A    = '#ff5f7e';   // Shape A  — pink/red
const COL_B    = '#4eb8ff';   // Shape B  — blue
const COL_P    = '#c8ff5f';   // P(t)     — yellow/green
const COL_GRID = '#181818';   // grid lines
const COL_AXIS = '#2a2a2a';   // x and y axes
const COL_BG   = '#0e0e0e';   // canvas background

// ── Canvas / world settings ──
const CANVAS_W = 640;
const CANVAS_H = 480;
const SCALE    = 40;   // pixels per 1 world unit
                       // origin (0,0) = centre of canvas

// ── Animation speed ──
const ANIM_SPEED = 0.008;  // how fast t changes per frame

// ── Application state ──
// These variables are shared across all JS files.
let shapeA  = [];     // finished Shape A  [ {x, y}, ... ]
let shapeB  = [];     // finished Shape B
let draftA  = [];     // points being drawn (before right-click)
let draftB  = [];
let doneA   = false;  // true once Shape A is finished
let doneB   = false;  // true once Shape B is finished
let mode    = 'A';    // which shape we are currently drawing

let tValue    = 0.5;  // blend value  0 = full A,  1 = full B
let animating = false;
let animDir   = 1;    // +1 (going toward B) or -1 (going toward A)
