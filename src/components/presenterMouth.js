// Makes the presenter photo talk: the jaw below the lip line is eased downwards and the
// gap that opens between the lips is filled in as the inside of the mouth.
// All coordinates are in the 360x360 presenter image (public/pqc-presenter.jpg).

export const PRESENTER_SRC = '/pqc-presenter.jpg'
export const PRESENTER_SIZE = 360

const CX = 182        // centre of the mouth
const LIP = 254       // the line where the lips meet
const MOUTH_W = 35    // half-width of the mouth
const JAW_W = 60      // half-width of the jaw at the chin
const CHIN = 309      // jaw moves as one piece down to here…
const END = 342       // …then the movement fades out by here
const DROP = 12       // how far the jaw drops when fully open

const X0 = CX - JAW_W - 2, X1 = CX + JAW_W + 2, Y0 = LIP - 2, Y1 = END
const W = X1 - X0, H = Y1 - Y0

const INSIDE = [38, 13, 16]
const TEETH = [178, 166, 158]

/** Read the untouched pixels of the jaw region once, after the photo has been drawn. */
export function captureJaw(ctx) {
  return ctx.getImageData(X0, Y0, W, H)
}

/** Redraw the jaw region for an openness of 0 (closed) to 1 (wide open). */
export function drawJaw(ctx, jaw, open) {
  if (open < 0.02) { ctx.putImageData(jaw, X0, Y0); return }
  const out = ctx.createImageData(W, H)
  const s = jaw.data, d = out.data
  for (let y = 0; y < H; y++) {
    const py = Y0 + y
    const u = Math.min(1, Math.max(0, (py - LIP) / (CHIN - LIP)))
    const halfW = MOUTH_W + (JAW_W - MOUTH_W) * u
    let fy = 1
    if (py > CHIN) { const k = 1 - (py - CHIN) / (END - CHIN); fy = k * k * (3 - 2 * k) }
    for (let x = 0; x < W; x++) {
      const px = X0 + x, o = (y * W + x) * 4
      const ax = Math.abs(px - CX) / halfW
      const c = ax >= 1 ? 0 : Math.cos(ax * Math.PI / 2)
      const shift = py < LIP ? 0 : DROP * open * c * c * fy
      const sy = py - shift
      // Colour of the photo at the (fractional) source row.
      const r0 = Math.min(H - 1, Math.max(0, Math.floor(sy) - Y0)), r1 = Math.min(H - 1, r0 + 1), f = sy - Math.floor(sy)
      const a = (r0 * W + x) * 4, b = (r1 * W + x) * 4
      let r = s[a] + (s[b] - s[a]) * f, g = s[a + 1] + (s[b + 1] - s[a + 1]) * f, bl = s[a + 2] + (s[b + 2] - s[a + 2]) * f
      if (py >= LIP && sy < LIP) {
        // Inside the mouth: dark, with upper teeth showing once it is open enough.
        const depth = py - LIP, gap = shift
        let m = INSIDE
        const mouthX = Math.abs(px - CX) / MOUTH_W
        if (open > 0.3 && mouthX < 0.72 && depth > 0.6 && depth < 0.6 + gap * 0.34) m = TEETH
        const edge = Math.min(1, Math.min(depth + 0.6, LIP - sy) / 1.3)   // soften both lip edges
        const lip = (LIP - Y0) * W * 4 + x * 4
        r = s[lip] + (m[0] - s[lip]) * edge
        g = s[lip + 1] + (m[1] - s[lip + 1]) * edge
        bl = s[lip + 2] + (m[2] - s[lip + 2]) * edge
      }
      d[o] = r; d[o + 1] = g; d[o + 2] = bl; d[o + 3] = 255
    }
  }
  ctx.putImageData(out, X0, Y0)
}
