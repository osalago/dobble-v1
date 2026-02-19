/**
 * Mulberry32 — a fast seeded 32-bit PRNG.
 * Returns a function that produces floats in [0, 1).
 * @param {number} seed
 * @returns {() => number}
 */
export function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates well-spaced random positions for symbols on a circular card.
 *
 * Uses Poisson-disk-like sampling: for each symbol we try many candidates
 * and keep the one that maximises the minimum distance to already-placed
 * symbols.  Each position also gets a random rotation and scale.
 *
 * @param {number} count   Number of symbols to place
 * @param {number} seed    Seed for the PRNG (deterministic layout per card)
 * @returns {{ x: number, y: number, rotation: number, scale: number }[]}
 */
export function generatePositions(count, seed) {
  const positions = [];
  const rng = mulberry32(seed);
  const attempts = 500;

  for (let i = 0; i < count; i++) {
    let best = null;
    let bestDist = 0;

    for (let a = 0; a < attempts; a++) {
      const angle = rng() * Math.PI * 2;
      const radius = rng() * 0.34;
      const x = 0.5 + Math.cos(angle) * radius;
      const y = 0.5 + Math.sin(angle) * radius;

      let minDist = Infinity;
      for (const p of positions) {
        const dx = x - p.x;
        const dy = y - p.y;
        minDist = Math.min(minDist, Math.sqrt(dx * dx + dy * dy));
      }

      if (minDist > bestDist) {
        bestDist = minDist;
        best = { x, y };
      }
    }

    positions.push({
      ...best,
      rotation: rng() * 360,
      scale: 0.7 + rng() * 0.6,
    });
  }

  return positions;
}
