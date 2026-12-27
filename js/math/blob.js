// 方眼に のせた 池の形（6年「およその面せき」）。中に ぴったり入る ますと、線にかかる ますを 本当に数える。
export function blobCells(v) {
  const W = 11, H = 8, cx = 5.5, cy = 4, N = 72;
  const a = 3.9 + (v % 3) * 0.28, b = 2.7 + ((v * 7) % 4) * 0.16, w1 = 0.22 + ((v * 3) % 5) * 0.05, ph = v * 1.3;
  const R = Array.from({ length: N }, (_, i) => {
    const t = (i / N) * Math.PI * 2, k = 1 + w1 * Math.sin(2 * t + ph) * 0.45 + w1 * Math.cos(3 * t - ph) * 0.3;
    return [cx + a * k * Math.cos(t), cy + b * k * Math.sin(t)];
  });
  const inside = (x, y) => {
    let c = false;
    for (let i = 0, j = N - 1; i < N; j = i++) {
      const [xi, yi] = R[i], [xj, yj] = R[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const cells = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let n = 0;
      for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) if (inside(x + 0.02 + (i / 8) * 0.96, y + 0.02 + (j / 8) * 0.96)) n++;
      if (n > 0) cells.push([x, y, n === 81]);
    }
  return { R, cells, W, H, full: cells.filter((c) => c[2]).length, part: cells.filter((c) => !c[2]).length };
}
