const p = new p5(function (sketch) {
  sketch.setup = function () {
    // create canvas and attach to the div in index.html
    const cnv = sketch.createCanvas(CANVAS_W, CANVAS_H);
    cnv.parent("sketch-holder");

    // wire left click
    cnv.mouseClicked(onLeftClick);

    // wire right click (disable browser context menu)
    cnv.elt.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      onRightClick();
    });

    sketch.textFont("IBM Plex Mono");

    // wire the HTML slider
    document
      .getElementById("tSlider")
      .addEventListener("input", (e) => onSliderInput(+e.target.value));

    updateStatusBar();
  };

  sketch.draw = function () {
    sketch.background(COL_BG);

    // 1. grid and axes
    drawGrid();
    drawAxes();

    // 2. Part (b): ghost tween frames in background
    if (doneA && doneB && shapeA.length === shapeB.length) {
      drawTweenGhosts();
    }

    // 3. connector lines A→P and B→P
    if (doneA && doneB && shapeA.length === shapeB.length) {
      drawConnectors(tValue);
    }

    // 4. draw finished Shape A (faded when not active)
    if (shapeA.length > 0) {
      drawPolyline(shapeA, COL_A, doneA ? 220 : 140, false);
    }

    // 5. draw in-progress draft (dashed)
    if (mode === "A" && !doneA && draftA.length > 0) {
      drawPolyline(draftA, COL_A, 120, true);
    }
    if (mode === "B" && !doneB && draftB.length > 0) {
      drawPolyline(draftB, COL_B, 120, true);
    }

    // 6. draw finished Shape B
    if (shapeB.length > 0) {
      drawPolyline(shapeB, COL_B, doneB ? 220 : 140, false);
    }

    // 7. Part (a): draw the LERP result P(t) — brightest, on top
    if (doneA && doneB && shapeA.length === shapeB.length) {
      const tweened = lerpShape(shapeA, shapeB, tValue);
      drawPolyline(tweened, COL_P, 255, false, 3);
    }

    // 8. ghost dot + preview line at mouse cursor
    drawMouseGhost();

    // 9. HUD overlay (mode badge, t value, hints)
    drawHUD();

    // 10. Part (c): advance animation if running
    if (animating) {
      advanceAnimation();
    }
  };

  sketch.keyPressed = function () {
    onKeyPressed();
  };

  sketch.worldToScreen = function (wx, wy) {
    return [CANVAS_W / 2 + wx * SCALE, CANVAS_H / 2 - wy * SCALE];
  };

  sketch.screenToWorld = function (cx, cy) {
    return {
      x: (cx - CANVAS_W / 2) / SCALE,
      y: (CANVAS_H / 2 - cy) / SCALE,
    };
  };
}, document.getElementById("sketch-holder"));

const worldToScreen = (wx, wy) => p.worldToScreen(wx, wy);
const screenToWorld = (cx, cy) => p.screenToWorld(cx, cy);
