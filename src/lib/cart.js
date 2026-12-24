/*
 * The cart without React: lines, quantities and reading a saved cart back safely.
 * A line is a dish of the menu ({ slug, size, qty }) or a kebab of the visitor ({ build, qty }).
 * Prices are never saved, so a stored cart cannot carry an old or changed price.
 */
import { sizes } from '../data/ingredients.js';
import { findDish } from '../data/menu.js';
import { cleanBuild, describeBuild, dishOf, nameBuild, priceOf, toQuery } from './build.js';
import { formatPrice } from './money.js';

export const MOST_OF_ONE = 50;

export const keyOf = (line) => (line.build ? toQuery(line.build) : `${line.slug}/${line.size ?? 'regular'}`);

/**
 * The line for a finished kebab. One that equals a dish of the menu becomes that dish, so
 * the cart never lists the same thing twice under one name.
 */
export function lineOf(build) {
  const dish = dishOf(build);
  return dish && !dish.drawing ? { slug: dish.slug, size: build.size } : { build };
}

/** Kebabs come in every size, desserts in one. */
export function dishPrice(dish, size = 'regular') {
  const share = dish.kind === 'kebab' ? sizes.find((item) => item.id === size).share : 1;
  return Math.round(dish.price * share);
}

const clamp = (qty) => Math.max(1, Math.min(MOST_OF_ONE, Math.floor(qty)));

export function cartReducer(lines, action) {
  switch (action.type) {
    case 'add': {
      const key = keyOf(action.line);
      const qty = clamp(action.line.qty ?? 1);
      return lines.some((line) => keyOf(line) === key)
        ? lines.map((line) => (keyOf(line) === key ? { ...line, qty: clamp(line.qty + qty) } : line))
        : [...lines, { ...action.line, qty }];
    }
    case 'set':
      return action.qty < 1
        ? lines.filter((line) => keyOf(line) !== action.key)
        : lines.map((line) => (keyOf(line) === action.key ? { ...line, qty: clamp(action.qty) } : line));
    case 'load':
      return action.lines;
    case 'clear':
      return [];
    default:
      return lines;
  }
}

/** Turns a line into what the visitor reads. */
export function showLine(line) {
  const dish = line.build ? null : findDish(line.slug);
  const price = dish ? dishPrice(dish, line.size) : priceOf(line.build);
  const size = line.build ? line.build.size : (line.size ?? 'regular');
  const about = [size !== 'regular' && size, line.build && describeBuild(line.build)].filter(Boolean).join(', ');
  return {
    key: keyOf(line),
    qty: line.qty,
    name: dish ? dish.name : nameBuild(line.build),
    details: about,
    price,
    total: price * line.qty,
    dish,
    build: line.build ?? (dish.build && { ...dish.build, size }),
  };
}

export const countOf = (lines) => lines.reduce((sum, line) => sum + line.qty, 0);
export const totalOf = (lines) => lines.reduce((sum, line) => sum + showLine(line).total, 0);

/** Reads a saved cart. Whatever is damaged or no longer on the menu is left out. */
export function parseCart(text) {
  let saved;
  try {
    saved = JSON.parse(text);
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];
  return saved.reduce((lines, item) => {
    const qty = Number(item?.qty);
    if (!Number.isFinite(qty) || qty < 1) return lines;
    if (item.build && typeof item.build === 'object') {
      return cartReducer(lines, { type: 'add', line: { build: cleanBuild(item.build), qty } });
    }
    const dish = findDish(item.slug);
    if (!dish) return lines;
    const size = dish.kind === 'kebab' && sizes.some(({ id }) => id === item.size) ? item.size : 'regular';
    return cartReducer(lines, { type: 'add', line: { slug: item.slug, size, qty } });
  }, []);
}

/** The order as plain text, to copy or print. */
export function orderText(lines, { name = '', place = '', note = '' } = {}) {
  return [
    'Kebab House, demonstration order',
    name && `Name: ${name}`,
    place && `Where: ${place}`,
    '',
    ...lines.map((line) => {
      const item = showLine(line);
      return `${item.qty} x ${item.name}${item.details ? ` (${item.details})` : ''}  ${formatPrice(item.total)}`;
    }),
    '',
    `Total: ${formatPrice(totalOf(lines))}`,
    note && `Note: ${note}`,
  ]
    .filter((row, i, all) => row || (row === '' && i > 0 && all[i - 1] !== ''))
    .join('\n')
    .trim();
}
