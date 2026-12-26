// Original minimalist geometric chord-flow icon (forest pine + cream staggered bars + warm accent).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function sdRoundRect(x, y, cx, cy, hw, hh, r) {
  const dx = Math.abs(x - cx) - hw + r;
  const dy = Math.abs(y - cy) - hh + r;
  return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
}

function mixRgb(bg, fg, alpha) {
  const t = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] + (fg[0] - bg[0]) * t),
    Math.round(bg[1] + (fg[1] - bg[1]) * t),
    Math.round(bg[2] + (fg[2] - bg[2]) * t)
  ];
}

const bgTop = [0x34, 0x57, 0x47];
const bgBottom = [0x29, 0x46, 0x39];
const cream = [0xf5, 0xf3, 0xec];
const creamSoft = [0xd8, 0xe0, 0xd8];
const accent = [0xd1, 0x84, 0x56];

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1 / n * 1.4;
  // Four harmonic progression bars rising left-to-right like voicings on a staff.
  const bars = [
    { cx: 0.27, cy: 0.62, hw: 0.068, hh: 0.14, r: 0.036, color: creamSoft },
    { cx: 0.425, cy: 0.54, hw: 0.068, hh: 0.22, r: 0.036, color: cream },
    { cx: 0.58, cy: 0.47, hw: 0.068, hh: 0.29, r: 0.036, color: cream },
    { cx: 0.735, cy: 0.58, hw: 0.068, hh: 0.18, r: 0.036, color: creamSoft }
  ];
  for (let y = 0; y < n; y++) {
    const ny = (y + 0.5) / n;
    const base = mixRgb(bgTop, bgBottom, ny);
    const row = y * (n * 3 + 1) + 1;
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      let col = base;
      // Subtle horizontal baseline rule tying the chords together
      const dLine = sdRoundRect(nx, ny, 0.5, 0.79, 0.30, 0.014, 0.014);
      if (dLine < aa) col = mixRgb(col, creamSoft, (0.5 - dLine / (2 * aa)) * 0.55);

      for (const b of bars) {
        const d = sdRoundRect(nx, ny, b.cx, b.cy, b.hw, b.hh, b.r);
        if (d < aa) {
          col = mixRgb(col, b.color, 0.5 - d / (2 * aa));
        }
      }
      // Subtle terracotta harmony pulse dot above bar 3
      const dDot = Math.hypot(nx - 0.58, ny - 0.12) - 0.044;
      if (dDot < aa) {
        col = mixRgb(col, accent, 0.5 - dDot / (2 * aa));
      }
      const off = row + x * 3;
      data[off] = col[0];
      data[off + 1] = col[1];
      data[off + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
