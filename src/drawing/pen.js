/*
 * Small drawing helpers. Every shape is a string of SVG, so the same code draws in the
 * browser, in the tests and in the scripts that write picture files.
 */

/** A repeatable random source: the same seed always draws the same slice of meat. */
export function dice(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    between: (low, high) => low + next() * (high - low),
    pick: (list) => list[Math.floor(next() * list.length)],
    chance: (share) => next() < share,
  };
}

export const n = (value) => String(Math.round(value * 10) / 10);

const point = ([x, y]) => `${n(x)} ${n(y)}`;

/** A smooth line through points. Closed shapes join the last point to the first. */
export function curve(points, closed = false) {
  const count = points.length;
  const at = (i) =>
    closed ? points[(i + count) % count] : points[Math.max(0, Math.min(count - 1, i))];
  let path = `M${point(points[0])}`;
  for (let i = 0; i < (closed ? count : count - 1); i += 1) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    path += `C${point(c1)} ${point(c2)} ${point(p2)}`;
  }
  return closed ? `${path}Z` : path;
}

/** An uneven round shape, the base of anything cut or torn by hand. */
export function blob(random, rx, ry, corners = 9, wobble = 0.12) {
  const turn = random.between(0, Math.PI * 2);
  return curve(
    Array.from({ length: corners }, (_, i) => {
      const angle = turn + (i / corners) * Math.PI * 2;
      const reach = 1 + random.between(-wobble, wobble);
      return [Math.cos(angle) * rx * reach, Math.sin(angle) * ry * reach];
    }),
    true,
  );
}

export const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra && ` ${extra}`}/>`;

export const line = (d, colour, width, extra = '') =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round"${extra && ` ${extra}`}/>`;

export const oval = (x, y, rx, ry, fill, extra = '') =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${extra && ` ${extra}`}/>`;

export const group = (x, y, angle, content, extra = '') =>
  `<g transform="translate(${n(x)} ${n(y)})${angle ? ` rotate(${n(angle)})` : ''}${extra && ` ${extra}`}">${content}</g>`;

const stops = (list) =>
  list
    .map(([offset, colour, opacity]) => {
      const alpha = opacity === undefined ? '' : ` stop-opacity="${opacity}"`;
      return `<stop offset="${offset}" stop-color="${colour}"${alpha}/>`;
    })
    .join('');

export const linear = (id, [x1, y1, x2, y2], list) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`;

export const radial = (id, [cx, cy, r], list) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(list)}</radialGradient>`;
