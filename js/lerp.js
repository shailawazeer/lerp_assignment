/* ═══════════════════════════════════════
   lerp.js — Core LERP mathematics
   This file contains the pure math with
   no drawing code — just the formulas.

   Assignment parts covered here:
     Part (a) — lerpShape()
     Part (b) — getTweenFrames()
     Part (c) — advanceAnimation()
   ═══════════════════════════════════════ */


// ─────────────────────────────────────────
//  PART (a) — lerp(A, B, t)
//
//  Takes two polylines A and B (same number
//  of points) and a blend value t (0..1).
//  Returns a new polyline P where each vertex
//  is the weighted average of A and B:
//
//    P.x = (1 - t) * A.x  +  t * B.x
//    P.y = (1 - t) * A.y  +  t * B.y
//
//  At t=0  → result equals A exactly
//  At t=1  → result equals B exactly
//  At t=0.5 → result is midpoint of A and B
// ─────────────────────────────────────────
function lerpShape(a, b, t) {
  return a.map((ptA, i) => ({
    x: lerp(ptA.x, b[i].x, t),   // p5 built-in lerp(start, end, t)
    y: lerp(ptA.y, b[i].y, t)
  }));
}


// ─────────────────────────────────────────
//  PART (b) — drawTweens / getTweenFrames
//
//  Returns an array of n evenly-spaced tween
//  polylines between A and B so you can see
//  the full morph sequence at once.
//
//  e.g. n=4 gives frames at t = 0.2, 0.4, 0.6, 0.8
//  (we skip 0 and 1 because those are A and B)
// ─────────────────────────────────────────
function getTweenFrames(a, b, n) {
  const frames = [];
  for (let i = 1; i < n; i++) {
    const t = i / n;                  // evenly spaced t values
    frames.push(lerpShape(a, b, t));  // reuse lerpShape from Part (a)
  }
  return frames;
}


// ─────────────────────────────────────────
//  PART (c) — advanceAnimation()
//
//  Called every frame while animating = true.
//  Moves tValue forward or backward by ANIM_SPEED.
//  When it hits 1.0 it reverses direction (→ A).
//  When it hits 0.0 it reverses direction (→ B).
//  This creates a continuous loop:
//    A → B → A → B → A ...
//
//  The animation stops when the user presses
//  SPACE or any key (handled in input.js).
// ─────────────────────────────────────────
function advanceAnimation() {
  tValue += animDir * ANIM_SPEED;

  if (tValue >= 1) {
    tValue  = 1;
    animDir = -1;   // reverse: now going back toward A
  }
  if (tValue <= 0) {
    tValue  = 0;
    animDir = +1;   // reverse: now going toward B again
  }

  // keep slider in sync
  document.getElementById('tSlider').value = tValue * 100;
  updateStatusBar();
}


// ─────────────────────────────────────────
//  Helper: matchPointCounts(draftB, shapeA)
//
//  The assignment requires A and B to have the
//  same number of points. If the user draws fewer
//  points for B, we pad by repeating the last point.
//  If they draw more, we trim.
// ─────────────────────────────────────────
function matchPointCounts(draft, targetCount) {
  const result = [...draft];
  // pad up
  while (result.length < targetCount) {
    result.push({ ...result[result.length - 1] });
  }
  // trim down
  return result.slice(0, targetCount);
}
