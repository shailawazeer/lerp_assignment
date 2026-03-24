/* ═══════════════════════════════════════
   draw.js — All drawing / rendering code.
   These functions are called from sketch.js
   inside p.draw() every frame.
   ═══════════════════════════════════════ */


// ── Draw the background grid ──
function drawGrid() {
  p.push();
  p.stroke(COL_GRID);
  p.strokeWeight(1);
  const step = SCALE;
  for (let x = CANVAS_W / 2 % step; x < CANVAS_W; x += step) {
    p.line(x, 0, x, CANVAS_H);
  }
  for (let y = CANVAS_H / 2 % step; y < CANVAS_H; y += step) {
    p.line(0, y, CANVAS_W, y);
  }
  p.pop();
}


// ── Draw X and Y axes with tick labels ──
function drawAxes() {
  p.push();
  p.stroke(COL_AXIS);
  p.strokeWeight(1);

  // X axis
  p.line(0, CANVAS_H / 2, CANVAS_W, CANVAS_H / 2);
  // Y axis
  p.line(CANVAS_W / 2, 0, CANVAS_W / 2, CANVAS_H);

  // tick number labels
  p.fill('#2e2e2e');
  p.noStroke();
  p.textSize(9);

  p.textAlign(p.CENTER, p.TOP);
  for (let wx = -10; wx <= 10; wx++) {
    if (wx === 0) continue;
    const [cx] = worldToScreen(wx, 0);
    if (cx < 10 || cx > CANVAS_W - 10) continue;
    p.text(wx, cx, CANVAS_H / 2 + 4);
  }

  p.textAlign(p.RIGHT, p.CENTER);
  for (let wy = -8; wy <= 8; wy++) {
    if (wy === 0) continue;
    const [, cy] = worldToScreen(0, wy);
    if (cy < 10 || cy > CANVAS_H - 10) continue;
    p.text(wy, CANVAS_W / 2 - 4, cy);
  }

  p.pop();
}


// ── Draw a single polyline ──
//   pts    — array of {x, y} in WORLD coordinates
//   col    — hex colour string e.g. '#ff5f7e'
//   alpha  — opacity 0..255
//   dashed — true = draw with dashes
//   sw     — stroke weight (default 2)
function drawPolyline(pts, col, alpha, dashed, sw = 2) {
  const screenPts = pts.map(pt => worldToScreen(pt.x, pt.y));

  p.push();
  p.noFill();
  p.stroke(p.color(col + p.hex(alpha, 2)));
  p.strokeWeight(sw);

  if (dashed) p.drawingContext.setLineDash([6, 5]);

  p.beginShape();
  screenPts.forEach(([cx, cy]) => p.vertex(cx, cy));
  p.endShape();

  p.drawingContext.setLineDash([]); // reset dash

  // vertex dots with index numbers
  screenPts.forEach(([cx, cy], i) => {
    p.fill(p.color(col + p.hex(alpha, 2)));
    p.noStroke();
    p.circle(cx, cy, sw >= 3 ? 10 : 8);

    // black number label inside the dot
    p.fill(0, 200);
    p.textSize(8);
    p.textAlign(p.CENTER, p.CENTER);
    p.text(i + 1, cx, cy);
  });

  p.pop();
}


// ── Draw the ghost tween frames (Part b) ──
//   Draws n faint in-between shapes so the user
//   can see the full morph trajectory at once.
function drawTweenGhosts() {
  const frames = getTweenFrames(shapeA, shapeB, 5); // 4 ghost frames
  frames.forEach(frame => {
    drawPolyline(frame, COL_P, 30, false, 1);  // very faint
  });
}


// ── Draw dashed connector lines from A → P → B ──
//   Shows visually how each vertex is being pulled
//   from Shape A toward Shape B.
function drawConnectors(t) {
  p.push();
  p.strokeWeight(0.8);
  p.drawingContext.setLineDash([3, 4]);

  for (let i = 0; i < shapeA.length; i++) {
    const [ax, ay] = worldToScreen(shapeA[i].x, shapeA[i].y);
    const [bx, by] = worldToScreen(shapeB[i].x, shapeB[i].y);

    // P(t) screen position
    const px2 = p.lerp(ax, bx, t);
    const py2 = p.lerp(ay, by, t);

    // A → P  (red, fades as t increases)
    p.stroke(255, 95, 126, p.map(t, 0, 1, 110, 15));
    p.line(ax, ay, px2, py2);

    // B → P  (blue, fades as t decreases)
    p.stroke(78, 184, 255, p.map(t, 0, 1, 15, 110));
    p.line(bx, by, px2, py2);
  }

  p.drawingContext.setLineDash([]);
  p.pop();
}


// ── Draw a ghost dot + preview line at mouse position ──
//   Gives visual feedback while the user is placing points.
function drawMouseGhost() {
  const isDrawingA = mode === 'A' && !doneA;
  const isDrawingB = mode === 'B' && !doneB;
  if ((!isDrawingA && !isDrawingB) || !isMouseOverCanvas()) return;

  const col   = mode === 'A' ? COL_A : COL_B;
  const draft = mode === 'A' ? draftA : draftB;

  p.push();

  // ghost dot at cursor
  p.fill(col + '88');
  p.noStroke();
  p.circle(p.mouseX, p.mouseY, 8);

  // dashed preview line from last placed point to cursor
  if (draft.length > 0) {
    const [lx, ly] = worldToScreen(
      draft[draft.length - 1].x,
      draft[draft.length - 1].y
    );
    p.stroke(col + '55');
    p.strokeWeight(1);
    p.drawingContext.setLineDash([4, 4]);
    p.line(lx, ly, p.mouseX, p.mouseY);
    p.drawingContext.setLineDash([]);
  }

  p.pop();
}


// ── Draw the HUD overlay (mode badge, t value, hints) ──
function drawHUD() {
  p.push();
  p.noStroke();

  // ── top-left: mode badge ──
  const modeCol = mode === 'A' ? COL_A : COL_B;
  const modeStr = doneA && doneB
    ? 'Both done ✓'
    : mode === 'A'
      ? (!doneA ? `Drawing A  (${draftA.length} pts)` : 'A done ✓')
      : (!doneB ? `Drawing B  (${draftB.length} pts)` : 'B done ✓');

  p.fill(modeCol + '22');
  p.rect(10, 10, 145, 22, 4);
  p.fill(modeCol);
  p.textSize(10);
  p.textAlign(p.LEFT, p.CENTER);
  p.text(modeStr, 18, 21);

  // ── top-right: t value ──
  p.fill(COL_P + 'cc');
  p.textSize(11);
  p.textAlign(p.RIGHT, p.TOP);
  p.text('t = ' + tValue.toFixed(2), CANVAS_W - 12, 12);

  // ── top-right: ANIMATING badge ──
  if (animating) {
    p.fill(COL_P + '33');
    p.rect(CANVAS_W - 100, 30, 88, 18, 4);
    p.fill(COL_P);
    p.textSize(9);
    p.textAlign(p.CENTER, p.CENTER);
    p.text('▶  ANIMATING', CANVAS_W - 56, 39);
  }

  // ── bottom-left: keyboard hint ──
  p.fill('#333');
  p.textSize(8.5);
  p.textAlign(p.LEFT, p.BOTTOM);
  p.text('SPACE = animate   R = reset   A / B = switch   Right-click = finish shape',
    10, CANVAS_H - 8);

  // ── bottom-centre: point-count warning ──
  if (doneA && doneB && shapeA.length !== shapeB.length) {
    p.fill('#ffaa00cc');
    p.textSize(9);
    p.textAlign(p.CENTER, p.BOTTOM);
    p.text(
      `⚠  A has ${shapeA.length} pts, B has ${shapeB.length} pts — auto-matched`,
      CANVAS_W / 2, CANVAS_H - 8
    );
  }

  p.pop();
}
