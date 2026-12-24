/*
 * Puts the layers of a kebab in order, back to front, and works out where each one stands
 * when the kebab is whole and when it is taken apart.
 */
import { breads, commonDefs, shadow } from './breads.js';
import * as fillings from './fillings.js';
import { n } from './pen.js';

export const FRAME = { width: 800, height: 800 };

/** From the back of the bread to the front. Sauces lie on top of the filling. */
export const ORDER = [
  'lettuce',
  'cabbage',
  'cucumber',
  'tomato',
  'pickles',
  'onion',
  'falafel',
  'chicken',
  'lamb',
  'hummus',
  'garlic',
  'spicy',
];

const SAUCES = ['hummus', 'garlic', 'spicy'];
const MAINS = ['falafel', 'chicken', 'lamb'];

/** Height of a layer above its own base. */
const TALL = {
  lettuce: 168,
  cabbage: 122,
  cucumber: 122,
  tomato: 134,
  pickles: 96,
  onion: 124,
  falafel: 166,
  chicken: 146,
  lamb: 140,
  hummus: 84,
  garlic: 112,
  spicy: 112,
};

const SCALE = { small: 0.86, regular: 1, large: 1.12 };

/**
 * Layers of a kebab with two places each. `whole` and `apart` hold the height of the layer,
 * `scale` shrinks the whole stack so that both states fit the same frame.
 */
export function layersOf({ bread, parts, size = 'regular' }, id = 'k') {
  const shell = breads[bread];
  const inside = ORDER.filter((name) => parts.includes(name));
  const mains = inside.filter((name) => MAINS.includes(name));
  const greens = inside.filter((name) => !MAINS.includes(name) && !SAUCES.includes(name));
  const sauces = inside.filter((name) => SAUCES.includes(name));

  const { fit, drop = 0 } = shell;
  const step = Math.min(42, 132 / Math.max(1, greens.length));
  const whole = {};
  mains.forEach((name, i) => {
    whole[name] = 34 + drop - (mains.length - 1 - i) * 36;
  });
  greens.forEach((name, i) => {
    const front = mains.length ? 34 - mains.length * 36 - 18 : 20;
    whole[name] = front - (greens.length - 1 - i) * step;
  });
  /* Hummus is spread along the lip, poured sauces run over the top of the filling. */
  const poured = sauces.filter((name) => name !== 'hummus');
  if (sauces.includes('hummus')) whole.hummus = 48 + drop;
  poured.forEach((name, i) => {
    whole[name] = (mains.length ? 14 + drop * 0.6 : -20) - (poured.length - 1 - i) * 34;
  });

  /* Taken apart, layers share the height: few of them stand clear, many overlap a little. */
  const gap = inside.length > 7 ? 0.62 : inside.length > 5 ? 0.82 : 1;
  const apart = {};
  let y = -30;
  inside.forEach((name) => {
    y += (TALL[name] * gap + 22) * fit;
    apart[name] = y;
  });
  const frontApart = y + 104;
  const apartTop = -shell.crown - 10;
  const apartHeight = frontApart + shell.height - apartTop + 24;

  const highest = Math.min(-shell.crown, ...inside.map((name) => whole[name] - TALL[name] * fit));
  const wholeHeight = shell.height - highest;
  const scale = SCALE[size] * Math.min(1.2, 684 / wholeHeight);
  const scaleApart = Math.min(scale, 780 / apartHeight);

  const place = (height, share, mid) => ({ whole: height, apart: share, mid: share + mid });
  const layers = [
    { name: 'back', art: shell.back(id), ...place(0, 0, -130) },
    ...inside.map((name) => ({
      name,
      art: `<g transform="scale(${fit})">${fillings[name](shell.reach / fit, id)}</g>`,
      ...place(whole[name], apart[name], -TALL[name] * fit * 0.5),
    })),
    { name: 'front', art: shell.front(id) + shell.paper(id), ...place(0, frontApart, shell.height * 0.3) },
  ];
  return {
    defs: commonDefs(id) + shell.defs(id),
    shadow: { art: shadow(0, bread === 'wrap' ? 190 : 260), whole: shell.height + 4, apart: frontApart + shell.height + 4 },
    layers,
    reach: shell.reach,
    side: shell.side,
    crown: shell.crown,
    /* Height and size of the stack in the frame, chosen so that the bread always stands on the same line. */
    whole: { scale, y: 772 - (shell.height + 4) * scale },
    apart: { scale: scaleApart, y: 14 - apartTop * scaleApart },
  };
}

/** Where a layer stands for a share of taking apart between 0 and 1. */
export const between = (from, to, share) => from + (to - from) * share;

/** A finished picture as one string of SVG, for files and for pages that need no builder. */
export function kebabSvg(build, { apart = 0, id = 'k', title } = {}) {
  const art = layersOf(build, id);
  const scale = between(art.whole.scale, art.apart.scale, apart);
  const y = between(art.whole.y, art.apart.y, apart);
  const put = (item) =>
    `<g transform="translate(0 ${n(between(item.whole, item.apart, apart))})">${item.art}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${FRAME.width} ${FRAME.height}">${title ? `<title>${title}</title>` : ''}<defs>${art.defs}</defs><g transform="translate(400 ${n(y)}) scale(${n(scale * 100) / 100})">${put(art.shadow)}${art.layers.map(put).join('')}</g></svg>`;
}
