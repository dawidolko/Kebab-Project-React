/*
 * The dishes that are not built by the visitor: the falafel plate, the desserts and the
 * spit shown in the guides. Same frame and same light as the kebab.
 */
import { breads, commonDefs, shadow } from './breads.js';
import * as fillings from './fillings.js';
import { blob, curve, dice, group, line, linear, n, oval, radial, shape } from './pen.js';

const plateDefs = (id) =>
  linear(`${id}-plate`, [0, 0, 0, 1], [
    [0, '#ffffff'],
    [1, '#dfe3d6'],
  ]) +
  linear(`${id}-well`, [0, 0, 0, 1], [
    [0, '#dfe4d5'],
    [0.5, '#f7f8f2'],
    [1, '#ffffff'],
  ]);

const plate = (id, y, rx) =>
  oval(400, y + 46, rx * 0.92, 40, '#1c1018', 'opacity=".25"') +
  shape(
    `M${400 - rx} ${y}C${400 - rx + 14} ${y + 82} ${400 - rx * 0.5} ${y + 70} ${400 - rx * 0.42} ${y + 78}H${400 + rx * 0.42}C${400 + rx * 0.5} ${y + 70} ${400 + rx - 14} ${y + 82} ${400 + rx} ${y}Z`,
    '#c3cab5',
  ) +
  oval(400, y, rx, rx * 0.27, `url(#${id}-plate)`) +
  `<ellipse cx="400" cy="${y}" rx="${n(rx * 0.93)}" ry="${n(rx * 0.245)}" fill="none" stroke="#8c1d4f" stroke-width="5"/>` +
  oval(400, y + 4, rx * 0.76, rx * 0.19, `url(#${id}-well)`);

/** A cut block seen from the corner. The two sides are filled by `side`, the lid by `lid`. */
function block(id, x, y, w, d, h, lid, side) {
  const left = `M0 0L${-w} ${-d}V${-d - h}L0 ${-h}Z`;
  const right = `M0 0L${w} ${-d}V${-d - h}L0 ${-h}Z`;
  const top = `M0 ${-h}L${-w} ${-d - h}L0 ${-d * 2 - h}L${w} ${-d - h}Z`;
  const key = `${id}-b${Math.round(x)}-${Math.round(y)}`;
  return group(
    x,
    y,
    0,
    `<clipPath id="${key}l"><path d="${left}"/></clipPath><clipPath id="${key}r"><path d="${right}"/></clipPath><clipPath id="${key}t"><path d="${top}"/></clipPath>` +
      `<g clip-path="url(#${key}l)">${side(-1)}</g><g clip-path="url(#${key}r)">${side(1)}<path d="${right}" fill="#3a1503" opacity=".22"/></g>` +
      `<g clip-path="url(#${key}t)">${lid}</g>`,
  );
}

const falafelPlate = {
  defs: (id) => plateDefs(id) + commonDefs(id) + breads.pita.defs(id) + linear(`${id}-bowl`, [0, 0, 1, 0], [
    [0, '#5e1136'],
    [0.35, '#a83467'],
    [1, '#4a0c2a'],
  ]),
  art: (id) => {
    const random = dice(5);
    const swirl = 'M-74 2C-60 -26 58 -30 70 -2C60 22 -40 22 -36 2C-26 -12 32 -12 28 2';
    return (
      plate(id, 570, 384) +
      group(664, 474, 26, `${breads.pita.back(id)}${breads.pita.front(id)}`, 'scale(.42)') +
      group(590, 476, 8, `${breads.pita.back(id)}${breads.pita.front(id)}`, 'scale(.46)') +
      group(350, 520, -4, fillings.lettuce(170, id), 'scale(1.12)') +
      group(430, 528, 0, fillings.tomato(118, id), 'scale(.92)') +
      group(604, 598, 0, fillings.pickles(86), 'scale(1)') +
      group(430, 616, 0, fillings.falafel(136, id), 'scale(1.08)') +
      group(
        184,
        566,
        0,
        oval(0, 60, 104, 20, '#1c1018', 'opacity=".3"') +
          shape('M-116 -20C-110 62 -62 76 0 76C62 76 110 62 116 -20Z', `url(#${id}-bowl)`) +
          oval(0, -20, 116, 36, '#c9537f') +
          oval(0, -18, 106, 30, '#a87c40') +
          oval(0, -20, 102, 28, '#e4c287') +
          group(0, -21, 0, line(swirl, '#b98d4b', 12, 'opacity=".45" transform="translate(0 4)"') + line(swirl, '#f8e6bd', 10) + line(swirl, '#a8ad2a', 4, 'opacity=".9" transform="translate(4 5)"')) +
          Array.from({ length: 16 }, () => oval(random.between(-70, 70), random.between(-38, -4), 3, 2, random.pick(['#b5371c', '#5f7a22']))).join('') +
          line('M-96 6C-88 40 -66 56 -44 62', '#f0a6c2', 7, 'opacity=".55"'),
      )
    );
  },
};

const NUTS = ['#7f9a2e', '#a9bf4c', '#5f7a1f', '#c9d47a', '#b07a3c'];

function crumbs(random, count, box, size, colours) {
  const [x1, y1, x2, y2] = box;
  return Array.from({ length: count }, () => {
    const x = random.between(x1, x2);
    const y = random.between(y1, y2);
    const r = random.between(size * 0.5, size);
    const bit = blob(random, r * 1.2, r * 0.8, 6, 0.24);
    return group(x, y, random.between(0, 90), shape(bit, '#3a1503', 'opacity=".4" transform="translate(2 3)"') + shape(bit, random.pick(colours)));
  }).join('');
}

const baklava = {
  defs: (id) => plateDefs(id) + linear(`${id}-gold`, [0, 0, 1, 1], [
    [0, '#ffdf94'],
    [0.5, '#eeb04a'],
    [1, '#c97f23'],
  ]),
  art: (id) => {
    const random = dice(8);
    const h = 104;
    const side = (dir) => {
      const sheets = Array.from({ length: 17 }, (_, i) => {
        const y = -4 - i * 6.4;
        const nuts = i > 6 && i < 10;
        const wave = (k) => random.between(-1.6, 1.6) - (k / 4) * 62;
        const d = curve(Array.from({ length: 5 }, (__, k) => [dir * (k / 4) * 130, y + wave(k)]));
        return line(d, nuts ? '#8a9a35' : i % 2 ? '#fbe3a2' : '#c98a33', nuts ? 8 : 5);
      }).join('');
      const bits = Array.from({ length: 26 }, () => {
        const far = random.between(4, 126);
        return oval(dir * far, -far * 0.48 - random.between(44, 66), random.between(3, 6), 3.4, random.pick(NUTS));
      }).join('');
      return `<path d="M-140 20H140V-240H-140Z" fill="#dca043"/>${sheets}${bits}`;
    };
    const piece = (x, y) => {
      const flakes = [-60, -20, 26, 66]
        .map((dx) => line(`M${dx - 60} ${-h - 60}Q${dx} ${-h - 76} ${dx + 50} ${-h - 46}`, '#fff0c2', 3, 'opacity=".55"'))
        .join('');
      const lid = `<path d="M-140 -40H140V-260H-140Z" fill="url(#${id}-gold)"/>${flakes}`;
      return (
        block(id, x, y, 128, 62, h, lid, side) +
        group(x, y - h - 62, 0, line('M-122 0L0 60L122 0', '#fff2c9', 4, 'opacity=".8"') + crumbs(random, 40, [-54, -24, 54, 22], 9, NUTS))
      );
    };
    return (
      plate(id, 590, 350) +
      oval(400, 604, 250, 46, '#d99224', 'opacity=".55"') +
      oval(400, 600, 236, 40, '#f3bb52', 'opacity=".55"') +
      piece(400, 556) +
      piece(262, 622) +
      piece(538, 622) +
      group(400, 0, 0, crumbs(random, 26, [-270, 612, 270, 640], 7, NUTS)) +
      piece(400, 556 - h - 6)
    );
  },
};

const ricePudding = {
  defs: (id) =>
    linear(`${id}-clay`, [0, 0, 1, 0], [
      [0, '#4f0f2f'],
      [0.3, '#b23b6f'],
      [0.62, '#8c1d4f'],
      [1, '#3f0a24'],
    ]) +
    radial(`${id}-cream`, [0.45, 0.35, 0.75], [
      [0, '#fffdf4'],
      [0.7, '#f8edcf'],
      [1, '#e3cc9b'],
    ]),
  art: (id) => {
    const random = dice(21);
    const rice = Array.from({ length: 90 }, () => {
      const angle = random.between(0, Math.PI * 2);
      const far = Math.sqrt(random.between(0, 1));
      return group(
        400 + Math.cos(angle) * far * 236,
        404 + Math.sin(angle) * far * 70,
        random.between(-70, 70),
        oval(1, 3, 12, 5, '#c9a865', 'opacity=".5"') + oval(0, 0, 12, 5, '#fffef8'),
      );
    }).join('');
    const dust = Array.from({ length: 240 }, () => {
      const angle = random.between(0, Math.PI * 2);
      const far = random.between(0, 1) ** 0.8;
      return oval(376 + Math.cos(angle) * far * 130, 400 + Math.sin(angle) * far * 40, random.between(1.4, 3.6), 1.8, random.pick(['#8a4516', '#a95e25', '#6d3410']), 'opacity=".8"');
    }).join('');
    const stick = (x, y, turn) =>
      group(
        x,
        y,
        turn,
        shape('M-120 -10H120V24H-120Z', '#2b1005', 'opacity=".3" transform="translate(4 9)"') +
          shape('M-120 -18H120V18H-120Z', '#9a5423') +
          shape('M-120 -18H120V-4H-120Z', '#c07a3e') +
          line('M-116 2H116', '#5e2c0d', 4) +
          oval(120, 0, 8, 18, '#6b3511') +
          line('M116 -8Q126 0 117 8', '#d99a5b', 3),
      );
    return (
      shadow(716, 250).replaceAll('cx="0"', 'cx="400"') +
      shape('M122 400C130 600 220 712 400 712C580 712 670 600 678 400Z', `url(#${id}-clay)`) +
      shape('M250 700H550L536 726H264Z', '#3f0a24') +
      oval(400, 400, 278, 92, '#c9537f') +
      oval(400, 404, 262, 82, '#5e1136') +
      oval(400, 408, 256, 77, `url(#${id}-cream)`) +
      rice +
      dust +
      stick(520, 372, -24) +
      stick(536, 398, -14) +
      line('M160 470C172 570 222 636 290 668', '#f7b6cf', 13, 'opacity=".5"') +
      line('M176 520Q400 640 624 520', '#f3d9e4', 5, 'opacity=".55" stroke-dasharray="2 22"')
    );
  },
};

const dateCake = {
  defs: (id) => plateDefs(id) + linear(`${id}-caramel`, [0, 0, 1, 1], [
    [0, '#f7b549'],
    [0.5, '#d9811f'],
    [1, '#a9540d'],
  ]),
  art: (id) => {
    const random = dice(33);
    const w = 214;
    const d = 100;
    const h = 170;
    const side = (dir) => {
      const holes = Array.from({ length: 120 }, () => {
        const far = random.between(4, w);
        return oval(dir * far, -far * (d / w) - random.between(2, h), random.between(2, 7), random.between(1.6, 4), random.pick(['#3b1a0a', '#8a4d28', '#a8683b', '#4c230f']), 'opacity=".75"');
      }).join('');
      return `<path d="M-230 20H230V-300H-230Z" fill="#6b3518"/>${holes}`;
    };
    const lid = `<path d="M-230 -60H230V-420H-230Z" fill="url(#${id}-caramel)"/>`;
    const drips = [
      [-190, 60],
      [-140, 104],
      [-96, 70],
      [-46, 128],
      [0, 84],
      [44, 118],
      [96, 62],
      [150, 96],
      [194, 48],
    ];
    const edge = (x) => -h - Math.abs(x) * (d / w);
    const sauce =
      `M${-w} ${n(edge(w))}` +
      drips
        .map(([x, long]) => `L${x - 22} ${n(edge(x - 22) + 16)}Q${x - 20} ${n(edge(x) + long)} ${x} ${n(edge(x) + long)}Q${x + 20} ${n(edge(x) + long)} ${x + 22} ${n(edge(x + 22) + 16)}`)
        .join('') +
      `L${w} ${n(edge(w))}L0 ${-h}Z`;
    const walnut = (x, y, turn) =>
      group(
        x,
        y,
        turn,
        shape(blob(random, 40, 28, 11, 0.12), '#3b1a0a', 'opacity=".45" transform="translate(4 8)"') +
          shape(blob(random, 40, 28, 11, 0.12), '#c48a4c') +
          line('M-32 0Q0 -7 32 0', '#7a4418', 4) +
          line('M-24 -12Q-14 -20 -8 -8M0 -16Q8 -22 14 -9M-22 10Q-12 18 -5 8M4 12Q12 18 20 8', '#8f5722', 4) +
          line('M-24 -15Q-8 -25 12 -22', '#f0c88c', 4, 'opacity=".9"'),
      );
    return (
      plate(id, 610, 350) +
      oval(400, 630, 268, 46, '#a9540d', 'opacity=".85"') +
      oval(396, 626, 250, 38, '#d9811f') +
      line('M210 618Q300 596 380 600', '#ffd98c', 7, 'opacity=".8"') +
      block(id, 400, 640, w, d, h, lid, side) +
      group(
        400,
        640,
        0,
        shape(sauce, '#7a3807', 'opacity=".5" transform="translate(0 8)"') +
          shape(sauce, `url(#${id}-caramel)`) +
          line(`M-190 ${-h - 96}Q-60 ${-h - 160} 0 ${-h - 178}`, '#ffe3a3', 8, 'opacity=".85"') +
          drips.map(([x, long]) => line(`M${x - 8} ${n(edge(x) + 24)}V${n(edge(x) + long - 18)}`, '#ffdc93', 5, 'opacity=".7"')).join('') +
          walnut(-70, -h - 104, -20) +
          walnut(64, -h - 116, 24) +
          walnut(2, -h - 74, 4) +
          crumbs(random, 24, [-120, -h - 140, 130, -h - 66], 9, ['#c48a4c', '#a86c31', '#e0b074']),
      )
    );
  },
};

const pan = {
  defs: (id) =>
    commonDefs(id) +
    linear(`${id}-iron`, [0, 0, 0, 1], [
      [0, '#4a4f52'],
      [1, '#17191b'],
    ]) +
    linear(`${id}-handle`, [0, 0, 0, 1], [
      [0, '#a83467'],
      [1, '#5e1136'],
    ]),
  art: (id) => {
    const steam = (x, y) =>
      line(`M${x} ${y}c-26 -34 26 -54 0 -92c-24 -34 22 -52 4 -84`, '#ffffff', 13, 'opacity=".6"');
    return (
      oval(330, 640, 290, 34, '#1c1018', 'opacity=".28"') +
      shape('M590 520L768 470Q796 464 796 490Q796 512 772 520L598 580Z', '#1c1018', 'opacity=".3" transform="translate(-6 34)"') +
      shape('M586 508L768 456Q798 450 798 480Q798 504 772 512L594 570Z', `url(#${id}-handle)`) +
      line('M618 520L764 478', '#e58bb0', 7, 'opacity=".7"') +
      oval(770, 483, 9, 7, '#3f0a24') +
      shape('M32 500C44 600 96 640 180 646H480C564 640 616 600 628 500Z', '#17191b') +
      oval(330, 500, 298, 84, `url(#${id}-iron)`) +
      oval(330, 506, 270, 70, '#0e1011') +
      oval(330, 512, 256, 62, '#2a2e30') +
      group(330, 540, 0, fillings.lamb(196, id), 'scale(1.06)') +
      line('M44 520C64 604 112 632 184 638', '#7c8488', 8, 'opacity=".7"') +
      steam(220, 370) +
      steam(330, 340) +
      steam(440, 372)
    );
  },
};

const threeSauces = {
  defs: (id) =>
    linear(`${id}-bowl`, [0, 0, 1, 0], [
      [0, '#5e1136'],
      [0.35, '#b23b6f'],
      [1, '#4a0c2a'],
    ]) +
    linear(`${id}-bowl2`, [0, 0, 1, 0], [
      [0, '#3b5a1c'],
      [0.35, '#8fb845'],
      [1, '#2f4a14'],
    ]),
  art: (id) => {
    const random = dice(64);
    const bowl = (x, y, size, glaze, rim, [deep, body, light], specks) => {
      const swirl = 'M-118 4C-96 -40 92 -46 112 -4C96 34 -64 34 -58 4C-42 -18 52 -18 44 4';
      const dots = Array.from({ length: 26 }, () =>
        oval(random.between(-112, 112), random.between(-32, 26), random.between(2.4, 4.6), 2.6, random.pick(specks)),
      ).join('');
      return group(
        x,
        y,
        0,
        oval(0, 128, 156, 26, '#1c1018', 'opacity=".28"') +
          shape('M-182 0C-172 104 -98 134 0 134C98 134 172 104 182 0Z', `url(#${id}-${glaze})`) +
          oval(0, 0, 182, 56, rim) +
          oval(0, 4, 166, 47, deep) +
          oval(0, 1, 160, 43, body) +
          line(swirl, deep, 17, 'opacity=".5" transform="translate(0 6)"') +
          line(swirl, light, 14) +
          dots +
          line('M-150 38C-138 82 -106 104 -72 114', '#ffffff', 10, 'opacity=".35"'),
        `scale(${size})`,
      );
    };
    return (
      bowl(400, 262, 0.98, 'bowl', '#c9537f', ['#c9bfa0', '#f1ead6', '#ffffff'], ['#5f8a35', '#7aa648']) +
      bowl(218, 480, 1, 'bowl2', '#a9cf5f', ['#b34a22', '#ee7a4b', '#ffb491'], ['#a81f0e', '#c93a1c']) +
      bowl(588, 500, 1, 'bowl', '#c9537f', ['#a87c40', '#dfbb7c', '#f6e0b2'], ['#b5371c', '#8d9a24'])
    );
  },
};

const threeBreads = {
  defs: (id) => commonDefs(id) + Object.values(breads).map((bread) => bread.defs(id)).join(''),
  art: (id) => {
    const one = (name, x, y, size, turn = 0) =>
      oval(x, y + breads[name].height * size, 250 * size, 26 * size, '#1c1018', 'opacity=".26"') +
      group(x, y, turn, breads[name].back(id) + breads[name].front(id), `scale(${size})`);
    return one('flatbread', 232, 268, 0.72) + one('wrap', 588, 232, 0.74) + one('pita', 420, 506, 0.76);
  },
};

const spit = {
  defs: (id) =>
    commonDefs(id) +
    linear(`${id}-steel`, [0, 0, 1, 0], [
      [0, '#8f9a92'],
      [0.35, '#f4f7f1'],
      [1, '#6f7a73'],
    ]) +
    linear(`${id}-side`, [0, 0, 1, 0], [
      [0, '#2d0f05', 0.55],
      [0.3, '#2d0f05', 0],
      [0.62, '#2d0f05', 0],
      [1, '#2d0f05', 0.62],
    ]),
  art: (id) => {
    const random = dice(77);
    const rows = 21;
    const half = (i) => 214 - i * 5.4 - (i < 2 ? (2 - i) * 30 : 0);
    const cuts = [];
    const slabs = Array.from({ length: rows }, (_, k) => {
      const i = rows - 1 - k;
      const y = 178 + i * 24;
      const w = half(i);
      const edge = [];
      for (let j = 0; j <= 12; j += 1) edge.push([400 - w + (j / 12) * w * 2 + random.between(-5, 5), y - random.between(6, 16)]);
      const under = [];
      for (let j = 12; j >= 0; j -= 1) under.push([400 - w + (j / 12) * w * 2 + random.between(-5, 5), y + random.between(18, 32)]);
      const d = curve([...edge, ...under], true);
      cuts.push(d);
      return (
        shape(d, '#240b03', 'opacity=".5" transform="translate(0 7)"') +
        shape(d, `url(#${id}-${random.pick(['lamb', 'lamb', 'lamb', 'crisp'])})`) +
        line(curve(edge.slice(1, -1)), '#f3bd86', 4, 'opacity=".8"') +
        [0, 1, 2]
          .map(() => {
            const x = 400 + random.between(-w * 0.62, w * 0.62);
            return shape(blob(random, random.between(26, 60), 8, 8, 0.2), random.pick(['#d08a52', '#5b260e', '#c0713c']), `opacity=".6" transform="translate(${n(x)} ${n(y + 6)})"`);
          })
          .join('') +
        line(`M${n(400 - w * 0.8)} ${y + 8}Q400 ${y + random.between(0, 14)} ${n(400 + w * 0.8)} ${y + 7}`, '#4a1d0a', 3, 'opacity=".5"')
      );
    }).join('');
    return (
      shadow(764, 210).replaceAll('cx="0"', 'cx="400"') +
      shape('M392 40H408V760H392Z', `url(#${id}-steel)`) +
      oval(400, 42, 15, 15, '#c9d1c9') +
      group(400, 118, 0, fillings.tomato(60, id), 'scale(.9)') +
      group(400, 156, 0, fillings.onion(120), 'scale(.8)') +
      slabs +
      `<clipPath id="${id}-meat"><path d="${cuts.join('')}"/></clipPath><path d="M170 140H630V720H170Z" fill="url(#${id}-side)" clip-path="url(#${id}-meat)"/>` +
      shape('M250 712H550L566 734H234Z', `url(#${id}-steel)`) +
      shape('M234 734H566V752H234Z', '#6f7a73')
    );
  },
};

/** Moves each dish to the middle of its frame. */
const LIFT = { falafelPlate: -76, baklava: -46, ricePudding: -134, dateCake: -92, spit: 0, pan: -20, threeSauces: 0, threeBreads: 0 };

const dishes = { falafelPlate, baklava, ricePudding, dateCake, spit, pan, threeSauces, threeBreads };

export function dishSvg(name, id = 'd') {
  const dish = dishes[name];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><defs>${dish.defs(id)}</defs><g transform="translate(0 ${LIFT[name]})">${dish.art(id)}</g></svg>`;
}
