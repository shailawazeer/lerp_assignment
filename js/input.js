/* ═══════════════════════════════════════
   input.js — Mouse and keyboard handling.
   Covers the "Mouse and keyboard interaction
   in a 2D LERP application" requirement.
   ═══════════════════════════════════════ */


// ─────────────────────────────────────────
//  LEFT CLICK — add a point to the active shape
//  Called by p.mouseClicked() in sketch.js
// ─────────────────────────────────────────
function onLeftClick() {
  if (!isMouseOverCanvas()) return;

  const worldPt = screenToWorld(p.mouseX, p.mouseY);

  if (mode === 'A' && !doneA) {
    draftA.push(worldPt);
  } else if (mode === 'B' && !doneB) {
    draftB.push(worldPt);
  }

  updateStatusBar();
}


// ─────────────────────────────────────────
//  RIGHT CLICK — finish the active shape
//  Need at least 2 points to form a polyline.
//  After finishing A it auto-switches to B.
//  After finishing B the tween appears.
// ─────────────────────────────────────────
function onRightClick() {
  if (mode === 'A' && !doneA && draftA.length >= 2) {
    shapeA = [...draftA];
    draftA = [];
    doneA  = true;
    setMode('B');                     // auto-switch to drawing B

  } else if (mode === 'B' && !doneB && draftB.length >= 2) {
    // ensure B has the same number of points as A (Part a requirement)
    draftB = matchPointCounts(draftB, shapeA.length);
    shapeB = [...draftB];
    draftB = [];
    doneB  = true;
  }

  updateStatusBar();
}


// ─────────────────────────────────────────
//  KEYBOARD — controls
//
//  SPACE → toggle animation on/off  (Part c)
//  R     → reset everything
//  A     → switch to drawing Shape A
//  B     → switch to drawing Shape B
// ─────────────────────────────────────────
function onKeyPressed() {
  if (p.key === ' ') {
    // Part (c): start / stop the looping animation
    animating = !animating;
    updateStatusBar();
  }

  if (p.key === 'r' || p.key === 'R') {
    resetAll();
  }

  if (p.key === 'a' || p.key === 'A') {
    setMode('A');
  }

  if (p.key === 'b' || p.key === 'B') {
    setMode('B');
  }
}


// ─────────────────────────────────────────
//  SLIDER  (defined in index.html)
//  Wired up in sketch.js setup()
// ─────────────────────────────────────────
function onSliderInput(value) {
  tValue = value / 100;
  updateStatusBar();
}


// ─────────────────────────────────────────
//  Utility — set active drawing mode
// ─────────────────────────────────────────
function setMode(m) {
  mode = m;
  updateStatusBar();
}


// ─────────────────────────────────────────
//  Utility — reset all state back to start
// ─────────────────────────────────────────
function resetAll() {
  shapeA    = [];
  shapeB    = [];
  draftA    = [];
  draftB    = [];
  doneA     = false;
  doneB     = false;
  animating = false;
  tValue    = 0.5;
  document.getElementById('tSlider').value = 50;
  setMode('A');
}


// ─────────────────────────────────────────
//  Utility — update the HTML status bar
//  below the canvas
// ─────────────────────────────────────────
function updateStatusBar() {
  document.getElementById('modeSpan').textContent =
    doneA && doneB ? 'Both done ✓'
    : mode === 'A' ? 'Drawing A'
    : 'Drawing B';

  document.getElementById('countA').textContent =
    (doneA ? shapeA.length : draftA.length) + ' pts' + (doneA ? ' ✓' : '');

  document.getElementById('countB').textContent =
    (doneB ? shapeB.length : draftB.length) + ' pts' + (doneB ? ' ✓' : '');

  document.getElementById('tSpan').textContent = tValue.toFixed(2);
}


// ─────────────────────────────────────────
//  Utility — is the mouse inside the canvas?
// ─────────────────────────────────────────
function isMouseOverCanvas() {
  return p.mouseX >= 0 && p.mouseX <= CANVAS_W &&
         p.mouseY >= 0 && p.mouseY <= CANVAS_H;
}
