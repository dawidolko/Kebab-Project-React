/*
 * The three breads. Every bread has a back and a front, so the filling can stand between
 * them. Height 0 is the middle of the front lip, `reach` is the width of the filling to
 * either side, `fit` scales it to the opening and `drop` lets it sink where the lip is low.
 * `side` is half its width where its name points at it when the kebab is taken apart,
 * `crown` is the height the drawing reaches above the lip at the least.
 */
import { blob, dice, group, line, linear, n, oval, radial, shape } from './pen.js';

/** Toasted spots inside `box`, where the bread touched the plate. */
function toast(seed, count, box, size, colour = '#9c5a1d') {
  const random = dice(seed);
  const [x1, y1, x2, y2] = box;
  return Array.from({ length: count }, () => {
    const r = random.between(size * 0.35, size);
    return group(
      random.between(x1, x2),
      random.between(y1, y2),
      random.between(-40, 40),
      shape(blob(random, r * 1.5, r, 8, 0.24), colour, `opacity="${n(random.between(0.12, 0.42) * 10) / 10}"`) +
        (r > size * 0.62
          ? shape(blob(random, r * 0.8, r * 0.5, 7, 0.24), '#6d3509', 'opacity=".35"')
          : ''),
    );
  }).join('');
}

const clip = (id, d) => `<clipPath id="${id}"><path d="${d}"/></clipPath>`;

/** Printed greaseproof paper: a row of little spits, the mark of the house. */
function print(id) {
  const spit = (x, y) =>
    group(
      x,
      y,
      0,
      shape('M-10 -11H10L7 11H-7Z', '#8c1d4f') +
        line('M-8 -4Q0 -1 8 -5M-7 4Q0 7 6 3', '#fbf7f3', 2.4) +
        line('M0 -18V-12M0 12V18', '#8c1d4f', 2.6),
    );
  return `<pattern id="${id}-print" width="76" height="84" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)"><rect width="76" height="84" fill="#fbf7f3"/>${spit(19, 23)}${spit(57, 65)}</pattern>`;
}

function sheet(id, name, outline, edge, folds) {
  return (
    shape(outline, '#3b1c0c', 'opacity=".28" transform="translate(0 -7)"') +
    shape(outline, `url(#${id}-print)`) +
    shape(outline, `url(#${id}-${name}-paper)`) +
    folds.map(([d, dark]) => line(d, dark ? '#5b3a45' : '#ffffff', dark ? 5 : 3, `opacity="${dark ? 0.16 : 0.9}"`)).join('') +
    line(edge, '#ffffff', 5)
  );
}

const paperShade = (id, name) =>
  linear(`${id}-${name}-paper`, [0, 0, 1, 0], [
    [0, '#3d1730', 0.3],
    [0.2, '#ffffff', 0.12],
    [0.46, '#ffffff', 0.28],
    [0.78, '#3d1730', 0.1],
    [1, '#3d1730', 0.4],
  ]);

const pita = {
  reach: 222,
  side: 306,
  crown: 236,
  fit: 1,
  height: 316,
  defs: (id) =>
    radial(`${id}-pita`, [0.42, 0.2, 0.86], [
      [0, '#fbe3b0'],
      [0.45, '#efc27c'],
      [0.8, '#d9994b'],
      [1, '#b26e2a'],
    ]) +
    linear(`${id}-crumb`, [0, 0, 0, 1], [
      [0, '#fdf0d0'],
      [0.4, '#edcf98'],
      [1, '#a9743a'],
    ]) +
    clip(`${id}-pita-front`, pitaFront) +
    clip(`${id}-pita-back`, 'M-298 -44C-318 -286 318 -286 298 -44Q0 90 -298 -44Z') +
    paperShade(id, 'pita'),
  back: (id) => {
    const d = 'M-298 -44C-318 -286 318 -286 298 -44Q0 90 -298 -44Z';
    return (
      shape(d, '#c4853d', 'transform="translate(0 -9)"') +
      shape(d, `url(#${id}-crumb)`) +
      line('M-288 -72C-280 -256 280 -256 288 -72', '#fff7e2', 6, 'opacity=".85"') +
      `<g clip-path="url(#${id}-pita-back)">${toast(61, 16, [-280, -230, 280, -60], 20, '#b97a35')}</g>`
    );
  },
  front: (id) =>
    shape(pitaFront, `url(#${id}-pita)`) +
    `<g clip-path="url(#${id}-pita-front)">${toast(7, 30, [-270, 0, 270, 270], 30)}${line('M-306 -40C-312 104 -212 308 0 308C212 308 312 104 306 -40', '#8a4c16', 26, 'opacity=".22"')}</g>` +
    shape('M-302 -54Q0 92 302 -54Q300 -34 292 -26Q0 118 -292 -26Q-300 -34 -302 -54Z', '#fdeec9') +
    line('M-292 -26Q0 118 292 -26', '#a8692b', 3, 'opacity=".45"'),
  paper: (id) =>
    sheet(
      id,
      'pita',
      'M-298 82L-40 196L276 62C262 226 160 326 0 326C-160 326 -272 224 -298 82Z',
      'M-298 82L-40 196L276 62',
      [
        ['M-40 198L-92 306', true],
        ['M-40 198L-86 304', false],
        ['M136 128L104 300', true],
      ],
    ),
};
const pitaFront =
  'M-302 -54Q0 92 302 -54C316 96 214 308 0 308C-214 308 -316 96 -302 -54Z';

const flatbread = {
  reach: 200,
  side: 250,
  crown: 264,
  fit: 0.96,
  drop: 36,
  height: 360,
  defs: (id) =>
    radial(`${id}-flat`, [0.4, 0.25, 0.9], [
      [0, '#fff0cd'],
      [0.5, '#f3d093'],
      [0.85, '#dba357'],
      [1, '#bd7c35'],
    ]) +
    linear(`${id}-flap`, [0, 0, 1, 0.5], [
      [0, '#e7b66e'],
      [0.3, '#fbe6b9'],
      [0.75, '#f0c883'],
      [1, '#c98a41'],
    ]) +
    clip(`${id}-flat-back`, flatBack) +
    clip(`${id}-flat-left`, flatLeft) +
    clip(`${id}-flat-right`, flatRight) +
    paperShade(id, 'flat'),
  back: (id) =>
    shape(flatBack, '#b9782f', 'transform="translate(0 -10)"') +
    shape(flatBack, `url(#${id}-flat)`) +
    `<g clip-path="url(#${id}-flat-back)">${toast(17, 26, [-270, -240, 270, 60], 26)}</g>` +
    line('M-268 -28C-292 -160 -178 -258 -40 -246C40 -262 230 -236 264 -56', '#fff8e4', 6, 'opacity=".7"'),
  front: (id) =>
    shape(flatRight, '#4c2408', 'opacity=".3" transform="translate(-6 -6)"') +
    shape(flatRight, `url(#${id}-flat)`) +
    `<g clip-path="url(#${id}-flat-right)">${toast(23, 14, [-20, -40, 280, 260], 24)}</g>` +
    line('M40 78C130 48 214 -14 268 -72', '#fff3d3', 13) +
    shape(flatLeft, '#4c2408', 'opacity=".34" transform="translate(9 -3)"') +
    shape(flatLeft, `url(#${id}-flap)`) +
    `<g clip-path="url(#${id}-flat-left)">${toast(31, 22, [-280, -40, 130, 300], 26)}</g>` +
    line('M-274 -62C-214 10 -60 74 62 96C100 136 104 190 92 246', '#fff3d3', 13),
  paper: (id) =>
    sheet(
      id,
      'flat',
      'M-232 104L36 214L196 122L92 352Q0 374 -92 352Z',
      'M-232 104L36 214L196 122',
      [
        ['M36 216L-24 360', true],
        ['M36 216L-18 358', false],
        ['M136 160L58 354', true],
      ],
    ),
};
const flatBack =
  'M-276 -36C-300 -170 -186 -262 -40 -250C44 -268 236 -240 272 -64C264 60 120 110 0 104C-120 110 -262 70 -276 -36Z';
const flatLeft =
  'M-278 -62C-214 14 -60 76 64 98C104 138 106 196 92 260L60 340Q0 352 -78 340C-196 236 -282 90 -278 -62Z';
const flatRight = 'M272 -74C214 -14 130 50 30 82L-20 340L78 340C190 240 274 90 272 -74Z';

const wrap = {
  reach: 146,
  side: 200,
  crown: 236,
  fit: 0.76,
  height: 410,
  defs: (id) =>
    linear(`${id}-wrap`, [0, 0, 1, 0], [
      [0, '#a9722f'],
      [0.12, '#dcaa62'],
      [0.36, '#fff0cc'],
      [0.62, '#f5d597'],
      [0.88, '#cd9448'],
      [1, '#94601f'],
    ]) +
    linear(`${id}-inner`, [0, 0, 0, 1], [
      [0, '#fbe8bd'],
      [1, '#a26c30'],
    ]) +
    clip(`${id}-wrap-front`, wrapFront) +
    paperShade(id, 'wrap'),
  back: (id) =>
    shape(wrapBack, '#c08a42', 'transform="translate(0 -8)"') +
    shape(wrapBack, `url(#${id}-inner)`) +
    line('M-172 -30C-160 -122 150 -140 172 -36', '#fff7e2', 6, 'opacity=".85"'),
  front: (id) => {
    const bars = [40, 104, 168, 232, 296]
      .map((y) => shape(`M-200 ${y + 62}Q0 ${y + 26} 200 ${y - 34}L200 ${y - 14}Q0 ${y + 48} -200 ${y + 84}Z`, '#8a4712', 'opacity=".5"'))
      .join('');
    return (
      shape(wrapFront, `url(#${id}-wrap)`) +
      `<g clip-path="url(#${id}-wrap-front)">${bars}${toast(43, 20, [-170, 10, 170, 380], 18)}</g>` +
      line('M-20 36C10 150 60 260 150 330', '#7c4511', 4, 'opacity=".5"') +
      line('M-14 36C16 148 66 254 154 322', '#fff4d6', 4, 'opacity=".8"') +
      line('M-180 -32Q0 74 180 -32', '#fff1cf', 13)
    );
  },
  paper: (id) =>
    sheet(
      id,
      'wrap',
      'M-190 176L-36 252L184 150L166 398Q0 432 -166 398Z',
      'M-190 176L-36 252L184 150',
      [
        ['M-36 254L-66 412', true],
        ['M-36 254L-60 410', false],
        ['M92 196L78 410', true],
      ],
    ),
};
const wrapFront = 'M-184 -34Q0 72 184 -34L160 392Q0 422 -160 392Z';
const wrapBack = 'M-180 -28C-168 -132 160 -148 180 -34Q0 72 -180 -28Z';

export const breads = { pita, flatbread, wrap };

/** Colours and patterns the whole drawing shares. `id` keeps two drawings on a page apart. */
export const commonDefs = (id) =>
  print(id) +
  linear(`${id}-leaf`, [0, 1, 0, 0], [
    [0, '#dff0a6'],
    [0.45, '#8cc63f'],
    [1, '#4f9a2b'],
  ]) +
  radial(`${id}-tomato`, [0.4, 0.35, 0.75], [
    [0, '#ef5a3a'],
    [1, '#d4301f'],
  ]) +
  linear(`${id}-lamb`, [0, 0, 0.2, 1], [
    [0, '#b9703f'],
    [0.5, '#93502a'],
    [1, '#612c12'],
  ]) +
  linear(`${id}-crisp`, [0, 0, 0.2, 1], [
    [0, '#8f4a22'],
    [0.5, '#6b3013'],
    [1, '#421a08'],
  ]) +
  linear(`${id}-chicken`, [0, 0, 0.3, 1], [
    [0, '#ffd890'],
    [0.5, '#e9a249'],
    [1, '#b8661f'],
  ]) +
  radial(`${id}-falafel`, [0.38, 0.3, 0.8], [
    [0, '#c98944'],
    [0.6, '#8d5220'],
    [1, '#52290b'],
  ]);

export const shadow = (y, width) =>
  oval(0, y, width, 20, '#1c1018', 'opacity=".22"') + oval(0, y - 3, width * 0.72, 11, '#1c1018', 'opacity=".28"');

