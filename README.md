# 2D LERP / Tween Tool

**Course:** Human Computer Interaction — Week 08

---

## What is LERP?

LERP (Linear Interpolation) blends two shapes by averaging their vertices.

```
P(t) = (1 - t) * A  +  t * B
```

- `t = 0` → result is Shape A
- `t = 0.5` → midpoint between A and B
- `t = 1` → result is Shape B

---

## Parts Completed

| Part | Function | What it does |
|------|----------|--------------|
| (a) | `lerpShape(A, B, t)` | Computes interpolated shape at any t |
| (b) | `drawTweens()` | Draws 4 ghost frames showing full morph |
| (c) | Animation loop | Bounces t 0→1→0 until SPACE pressed |

---

## How to Use

1. Open `index.html` in browser
2. **Left-click** on canvas → add points to Shape A
3. **Right-click** → finish Shape A, auto-switches to Shape B
4. Repeat for Shape B → right-click to finish
5. Yellow tween P(t) appears instantly
6. Press **SPACE** to animate, **R** to reset

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `SPACE` | Start / stop animation |
| `R` | Reset everything |
| `A` | Switch to drawing Shape A |
| `B` | Switch to drawing Shape B |

---


