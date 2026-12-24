/*
 * What goes into the bread. Each function draws one full layer centred on 0,0 and growing
 * upwards, `reach` pixels to either side. Layers are drawn whole, not only the part that
 * shows, because the builder can take the kebab apart.
 */
import { blob, curve, dice, group, line, n, oval, shape } from './pen.js';

/** How far a layer sinks at its ends, so the filling stands higher in the middle. */
const arch = (x, reach, depth = 46) => depth * (x / reach) ** 2;

/** Even places across the layer with a little disorder, outer ones first so the middle lies on top. */
function places(random, count, reach, jitter = 12) {
  return Array.from({ length: count }, (_, i) => {
    const share = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
    return share * reach + random.between(-jitter, jitter);
  }).sort((a, b) => Math.abs(b) - Math.abs(a));
}

export function lettuce(reach, id) {
  const random = dice(11);
  const leaf = (x) => {
    const lean = (x / reach) * 34 + random.between(-6, 6);
    const height = random.between(132, 158) - Math.abs(x / reach) * 26;
    const width = random.between(84, 102);
    const [p1, p2] = [random.between(0, 6), random.between(0, 6)];
    /* The rim is two waves of different length, which folds like a leaf and not like a saw. */
    const rim = (size, deep) =>
      Array.from({ length: 45 }, (_, i) => {
        const angle = Math.PI * (1.08 - (i / 44) * 1.16);
        const frill = size + deep * (0.05 * Math.sin(angle * 15 + p1) + 0.03 * Math.sin(angle * 27 + p2));
        return [Math.cos(angle) * width * frill, -Math.sin(angle) * height * frill + 8];
      });
    const outline = `${curve(rim(1, 1))}L24 46L-24 46Z`;
    const ribs = [-0.66, -0.34, 0, 0.34, 0.66]
      .map((share) =>
        line(
          `M${n(share * 16)} 40Q${n(share * 36)} ${n(-height * 0.34)} ${n(share * width * 0.86)} ${n(-height * (0.8 - Math.abs(share) * 0.4))}`,
          '#eef8c4',
          share === 0 ? 7 : 2.6,
          `opacity="${share === 0 ? 0.55 : 0.5}"`,
        ),
      )
      .join('');
    return group(
      x,
      arch(x, reach, 34),
      lean,
      shape(outline, '#1f4d17', 'opacity=".34" transform="translate(4 8)"') +
        shape(outline, `url(#${id}-leaf)`) +
        ribs +
        line(curve(rim(0.9, 1.5).slice(3, -3)), '#2f6f1a', 5, 'opacity=".28"') +
        line(curve(rim(0.985, 1)), '#c9e67c', 4, 'opacity=".9"'),
    );
  };
  return places(random, Math.max(4, Math.round(reach / 40)), reach * 0.76)
    .map(leaf)
    .join('');
}

export function cabbage(reach) {
  const random = dice(29);
  const shreds = Math.round(reach / 4.2);
  return Array.from({ length: shreds }, () => {
    const x = random.between(-reach, reach);
    const y = arch(x, reach) - random.between(6, 104 - Math.abs(x / reach) * 34);
    const long = random.between(40, 74);
    const bend = random.between(-34, 34);
    const d = `M${n(-long)} ${n(random.between(-8, 8))}Q${n(random.between(-16, 16))} ${n(bend)} ${n(long)} ${n(random.between(-10, 10))}`;
    const [dark, body, light] = random.pick([
      ['#4b1441', '#8d2f77', '#d47fbd'],
      ['#4b1441', '#a63f8b', '#e8a9d6'],
      ['#6a2a5d', '#d9a3cd', '#faeef7'],
      ['#3f1038', '#742463', '#b9599f'],
    ]);
    return group(
      x,
      y,
      random.between(-42, 42),
      line(d, dark, 11, 'opacity=".5" transform="translate(1 3)"') +
        line(d, body, 9) +
        line(d, light, 2.4, 'transform="translate(-1 -2)"'),
    );
  }).join('');
}

export function cucumber(reach) {
  const random = dice(41);
  return places(random, Math.max(4, Math.round(reach / 34)), reach * 0.88)
    .map((x) => {
      const r = random.between(46, 53);
      const seeds = Array.from({ length: 9 }, (_, i) => {
        const angle = (i / 9) * 360 + random.between(-8, 8);
        return `<ellipse cx="0" cy="${n(-r * 0.4)}" rx="3.4" ry="8" fill="#f3f7d6" stroke="#a9c96f" stroke-width="1.4" transform="rotate(${n(angle)})"/>`;
      }).join('');
      return group(
        x,
        arch(x, reach) - random.between(42, 58),
        random.between(-24, 24),
        oval(4, 6, r, r, '#1c3d1a', 'opacity=".35"') +
          oval(0, 0, r, r, '#2f6b2c') +
          oval(0, 0, r - 4.5, r - 4.5, '#9cc964') +
          oval(0, 0, r - 9, r - 9, '#dcecae') +
          oval(0, 0, r * 0.62, r * 0.62, '#c5de90') +
          seeds +
          `<path d="M${n(-r * 0.62)} ${n(-r * 0.4)}A${n(r * 0.74)} ${n(r * 0.74)} 0 0 1 ${n(-r * 0.1)} ${n(-r * 0.73)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
      );
    })
    .join('');
}

export function tomato(reach, id) {
  const random = dice(53);
  return places(random, Math.max(3, Math.round(reach / 46)), reach * 0.82)
    .map((x) => {
      const r = random.between(60, 68);
      const chambers = 5;
      const rooms = Array.from({ length: chambers }, (_, i) => {
        const seeds = [-9, 0, 9]
          .map((dx, k) => oval(dx, -r * (k === 1 ? 0.62 : 0.5), 2.6, 4.6, '#f9dc8f'))
          .join('');
        const room = `M0 ${n(-r * 0.24)}C${n(r * 0.24)} ${n(-r * 0.3)} ${n(r * 0.42)} ${n(-r * 0.62)} ${n(r * 0.24)} ${n(-r * 0.76)}C${n(r * 0.1)} ${n(-r * 0.84)} ${n(-r * 0.1)} ${n(-r * 0.84)} ${n(-r * 0.24)} ${n(-r * 0.76)}C${n(-r * 0.42)} ${n(-r * 0.62)} ${n(-r * 0.24)} ${n(-r * 0.3)} 0 ${n(-r * 0.24)}Z`;
        return `<g transform="rotate(${n((i / chambers) * 360)})">${shape(room, '#f58a57')}${seeds}</g>`;
      }).join('');
      return group(
        x,
        arch(x, reach) - random.between(50, 62),
        random.between(-30, 30),
        oval(5, 7, r, r * 0.97, '#5a0f0a', 'opacity=".35"') +
          oval(0, 0, r, r * 0.97, '#b41f16') +
          oval(0, 0, r - 4, r * 0.97 - 4, `url(#${id}-tomato)`) +
          rooms +
          `<path d="M${n(-r * 0.7)} ${n(-r * 0.42)}A${n(r * 0.84)} ${n(r * 0.84)} 0 0 1 ${n(-r * 0.12)} ${n(-r * 0.83)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
      );
    })
    .join('');
}

export function onion(reach) {
  const random = dice(67);
  return places(random, Math.max(4, Math.round(reach / 32)), reach * 0.88, 16)
    .map((x) => {
      const r = random.between(40, 56);
      const ry = r * random.between(0.62, 0.86);
      const rings = [1, 0.74].map((size) => {
        const at = `cx="0" cy="0" rx="${n(r * size)}" ry="${n(ry * size)}" fill="none"`;
        return (
          `<ellipse ${at} stroke="#5e1746" stroke-width="12" opacity=".3" transform="translate(2 5)"/>` +
          `<ellipse ${at} stroke="#a3387c" stroke-width="12"/>` +
          `<ellipse ${at} stroke="#f6e4f0" stroke-width="8"/>` +
          `<ellipse ${at} stroke="#fff" stroke-width="2.4" stroke-dasharray="${n(r * size)} ${n(r * size * 1.6)}" transform="translate(-1 -2)"/>`
        );
      });
      return group(
        x,
        arch(x, reach) - random.between(36, 66),
        random.between(-50, 50),
        random.chance(0.45) ? rings.join('') : rings[0],
      );
    })
    .join('');
}

export function pickles(reach) {
  const random = dice(83);
  return places(random, Math.max(4, Math.round(reach / 36)), reach * 0.86, 14)
    .map((x) => {
      const r = random.between(33, 39);
      const rim = Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const reachOut = r * (i % 2 ? 1 : 0.92);
        return [Math.cos(angle) * reachOut, Math.sin(angle) * reachOut * 0.92];
      });
      const seeds = Array.from({ length: 7 }, (_, i) =>
        oval(0, -r * 0.42, 2.6, 5, '#f1edb1', `transform="rotate(${n((i / 7) * 360)})"`),
      ).join('');
      return group(
        x,
        arch(x, reach) - random.between(30, 52),
        random.between(-30, 30),
        shape(curve(rim, true), '#33390e', 'opacity=".4" transform="translate(4 6)"') +
          shape(curve(rim, true), '#66751f') +
          oval(0, 0, r * 0.8, r * 0.74, '#b9bf4d') +
          oval(0, 0, r * 0.56, r * 0.52, '#d3d27a') +
          seeds +
          `<path d="M${n(-r * 0.6)} ${n(-r * 0.3)}A${n(r * 0.66)} ${n(r * 0.62)} 0 0 1 ${n(-r * 0.06)} ${n(-r * 0.61)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"/>`,
      );
    })
    .join('');
}

/** Heaped pieces: rows from the top down, so the lower ones lie in front. */
function heap(random, reach, count, tall, draw) {
  return Array.from({ length: count }, () => {
    const x = random.between(-1, 1);
    return { x: x * reach * 0.94, lift: random.between(0, 1) * (tall - Math.abs(x) * tall * 0.42) };
  })
    .sort((a, b) => b.lift - a.lift)
    .map(({ x, lift }) => draw(x, arch(x, reach) - lift))
    .join('');
}

export function lamb(reach, id) {
  const random = dice(97);
  return heap(random, reach, Math.round(reach / 6.4), 116, (x, y) => {
    const long = random.between(46, 74);
    const thick = random.between(13, 20);
    const bend = random.between(-16, 16);
    const top = [-1, -0.5, 0, 0.5, 1].map((share) => [
      share * long,
      -thick * (1 - share * share * 0.7) + bend * share * share + random.between(-3, 3),
    ]);
    const under = [0.8, 0.3, -0.3, -0.8].map((share) => [
      share * long,
      thick * (1 - share * share * 0.7) + bend * share * share + random.between(-3, 3),
    ]);
    const slab = curve([...top, ...under], true);
    const grain = [-0.4, 0, 0.42]
      .map((level) =>
        line(
          `M${n(-long * 0.72)} ${n(level * thick + bend * 0.5)}Q0 ${n(level * thick - 3)} ${n(long * 0.72)} ${n(level * thick + bend * 0.5)}`,
          level === 0 ? '#59260f' : '#d99a63',
          level === 0 ? 2.2 : 1.8,
          `opacity="${level === 0 ? 0.55 : 0.6}"`,
        ),
      )
      .join('');
    return group(
      x,
      y,
      random.between(-34, 34),
      shape(slab, '#2d0f05', 'opacity=".5" transform="translate(3 7)"') +
        shape(slab, `url(#${id}-${random.pick(['lamb', 'lamb', 'crisp'])})`) +
        grain +
        line(curve(top), '#f0b780', 2.6, 'opacity=".75"'),
    );
  });
}

export function chicken(reach, id) {
  const random = dice(113);
  return heap(random, reach, Math.round(reach / 8.4), 112, (x, y) => {
    const chunk = blob(random, random.between(36, 48), random.between(24, 32), 8, 0.14);
    const char = [-12, 3, 17]
      .map((dx) =>
        line(`M${n(dx - 6)} ${n(random.between(-17, -13))}L${n(dx + 6)} ${n(random.between(10, 16))}`, '#6b2f0c', 4.6, 'opacity=".55"'),
      )
      .join('');
    const herbs = [0, 1, 2]
      .map(() => oval(random.between(-26, 26), random.between(-14, 14), 3, 2, '#54731f'))
      .join('');
    return group(
      x,
      y,
      random.between(-40, 40),
      shape(chunk, '#4a1f05', 'opacity=".45" transform="translate(4 7)"') +
        shape(chunk, `url(#${id}-chicken)`) +
        char +
        herbs +
        line(`M${n(-26)} ${n(-11)}Q-10 -24 14 -21`, '#fff2cf', 4, 'opacity=".8"'),
    );
  });
}

export function falafel(reach, id) {
  const random = dice(131);
  const ball = (x, y, r, cut) => {
    const crumbs = Array.from({ length: 26 }, () => {
      const angle = random.between(0, Math.PI * 2);
      const far = Math.sqrt(random.between(0, 1)) * r * 0.86;
      return oval(
        Math.cos(angle) * far,
        Math.sin(angle) * far,
        random.between(2, 4.4),
        random.between(1.6, 3),
        random.pick(['#e0a45a', '#4e2a0d', '#8a5320', '#c98a44']),
        'opacity=".75"',
      );
    }).join('');
    const inside = cut
      ? oval(0, 3, r * 0.82, r * 0.74, '#7b8f35') +
        oval(0, 3, r * 0.72, r * 0.64, '#a9bd5b') +
        Array.from({ length: 20 }, () =>
          oval(
            random.between(-r * 0.5, r * 0.5),
            random.between(-r * 0.36, r * 0.46),
            random.between(2, 4),
            2.2,
            random.pick(['#d7e095', '#5f7a22', '#e9e7b4', '#49671a']),
          ),
        ).join('')
      : crumbs;
    const skin = blob(random, r, r * 0.95, 14, 0.035);
    return group(
      x,
      y,
      0,
      shape(skin, '#2a1203', 'opacity=".45" transform="translate(4 8)"') +
        shape(skin, `url(#${id}-falafel)`) +
        inside,
    );
  };
  const r = 52;
  const front = Math.max(3, Math.round(reach / 56));
  const row = (count, spread, lift) =>
    places(random, count, spread, 5).map((x) => [x, arch(x, reach) - lift]);
  return [...row(front - 1, reach * 0.6, 112), ...row(front, reach * 0.8, 46)]
    .map(([x, y], i, all) => ball(x, y, r + random.between(-3, 3), i === all.length - 2))
    .join('');
}

/** Sauce runs over the filling in loose loops and drips at the front. */
function pour(seed, reach, [shade, body, shine], thick, extra = () => '') {
  const random = dice(seed);
  const loops = Math.max(3, Math.round(reach / 46));
  const width = (reach * 1.72) / loops;
  const points = [];
  const lows = [];
  for (let i = 0; i < loops; i += 1) {
    const x = -reach * 0.86 + i * width + random.between(-9, 9);
    const top = arch(x + width / 2, reach, 40) - random.between(70, 96);
    const low = arch(x, reach, 40) - random.between(4, 30);
    /* Two points at every turn keep it round, as poured from a bottle. */
    points.push([x - width * 0.1, low - 12], [x + width * 0.14, low]);
    points.push([x + width * 0.4, top + 9], [x + width * 0.66, top]);
    lows.push([x + width * 0.06, low]);
  }
  points.push([reach * 0.84, arch(reach * 0.84, reach, 40) - 22]);
  const drips = lows
    .filter(() => random.chance(0.7))
    .map(([x, y]) => ({ x, y, end: y + random.between(18, 46) }));
  const path = curve(points);
  const drip = ({ x, y, end }, colour, wide) =>
    line(`M${n(x)} ${n(y)}V${n(end)}`, colour, wide) + oval(x, end, wide * 0.68, wide * 0.78, colour);
  return (
    `<g opacity=".4" transform="translate(3 8)">${line(path, shade, thick + 2)}${drips.map((d) => drip(d, shade, thick * 0.74)).join('')}</g>` +
    drips.map((d) => drip(d, body, thick * 0.74)).join('') +
    line(path, body, thick) +
    line(path, shine, thick * 0.2, `transform="translate(${n(-thick * 0.16)} ${n(-thick * 0.24)})" opacity=".9"`) +
    drips.map(({ x, end }) => oval(x - thick * 0.16, end, thick * 0.12, thick * 0.26, shine)).join('') +
    extra(random, points)
  );
}

export const garlic = (reach) =>
  pour(149, reach, ['#4d2a12', '#f4efdc', '#ffffff'], 21, (random, points) =>
    points
      .map(([x, y]) => oval(x + random.between(-7, 7), y + random.between(-5, 5), 2.6, 1.8, '#5f8a35'))
      .join(''),
  );

export const spicy = (reach) =>
  pour(167, reach * 0.94, ['#5c1606', '#ef7b4d', '#ffd0b0'], 18, (random, points) =>
    points
      .flatMap(([x, y]) => [0, 1].map(() => [x + random.between(-9, 9), y + random.between(-6, 6)]))
      .map(([x, y]) => oval(x, y, 2.4, 2, '#a81f0e'))
      .join(''),
  );

/** Hummus is spread with a spoon: one soft bank with ridges, oil and paprika. */
export function hummus(reach) {
  const random = dice(181);
  const top = Array.from({ length: 9 }, (_, i) => {
    const x = ((i / 8) * 2 - 1) * reach * 0.96;
    return [x, arch(x, reach, 34) - (i % 2 ? random.between(62, 74) : random.between(44, 54))];
  });
  const bank = `${curve(top)}Q${n(reach * 0.9)} 62 0 44Q${n(-reach * 0.9)} 62 ${n(top[0][0])} ${n(top[0][1])}Z`;
  const ridge = (dy, colour, wide, opacity) =>
    line(curve(top.slice(1, -1).map(([x, y], i) => [x, y + dy + (i % 2 ? 7 : -5)])), colour, wide, `opacity="${opacity}"`);
  return (
    shape(bank, '#4d2a12', 'opacity=".4" transform="translate(3 8)"') +
    shape(bank, '#e0bd80') +
    ridge(15, '#f8e3b6', 9, 0.95) +
    ridge(27, '#b98d4b', 6, 0.5) +
    ridge(37, '#f3d9a4', 7, 0.8) +
    ridge(22, '#a8ad2a', 5, 0.75) +
    Array.from({ length: Math.round(reach / 8) }, () => {
      const x = random.between(-reach * 0.8, reach * 0.8);
      return oval(x, arch(x, reach, 34) - random.between(6, 48), 2.6, 2, random.pick(['#b5371c', '#d1552d', '#5f7a22']));
    }).join('')
  );
}
