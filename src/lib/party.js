/*
 * Kebab for a group: how many of each, what it costs from the menu and how much raw meat
 * the same meal takes at home.
 */
import { mains, sizes } from '../data/ingredients.js';
import { findDish } from '../data/menu.js';
import { cleanBuild, priceOf } from './build.js';

export const MOST_GUESTS = 60;

/*
 * Raw boneless meat for one regular portion at home, in grams. A rule of thumb for
 * cooking, not a promise about a dish: meat loses about a quarter of its weight on heat.
 */
const RAW_MEAT = 200;
const BALLS = 5;

/** Splits guests by shares. Whoever is left after rounding goes to the largest remainders. */
export function splitGuests(guests, shares) {
  const sum = shares.reduce((all, share) => all + share, 0);
  if (!sum) return shares.map(() => 0);
  const exact = shares.map((share) => (guests * share) / sum);
  const whole = exact.map(Math.floor);
  const left = guests - whole.reduce((all, count) => all + count, 0);
  exact
    .map((value, i) => ({ i, rest: value - whole[i] }))
    .sort((a, b) => b.rest - a.rest || a.i - b.i)
    .slice(0, left)
    .forEach(({ i }) => {
      whole[i] += 1;
    });
  return whole;
}

export function planParty({ guests, size, shares, desserts }) {
  const counts = splitGuests(
    guests,
    mains.map((item) => shares[item.id] ?? 0),
  );
  const { share } = sizes.find((item) => item.id === size);
  const lines = mains
    .map((item, i) => {
      const build = cleanBuild({ ...findDish(item.dish).build, size });
      return { id: item.id, name: item.name, qty: counts[i], build, price: priceOf(build) };
    })
    .filter((line) => line.qty > 0);
  const sweet = desserts ? splitGuests(guests, desserts.map(() => 1)) : [];
  const sweets = (desserts ?? [])
    .map((slug, i) => ({ slug, qty: sweet[i], price: findDish(slug).price, name: findDish(slug).name }))
    .filter((line) => line.qty > 0);
  const total = [...lines, ...sweets].reduce((sum, line) => sum + line.qty * line.price, 0);
  const portions = (id) => (lines.find((line) => line.id === id)?.qty ?? 0) * share;
  return {
    lines,
    sweets,
    total,
    perGuest: guests ? Math.round(total / guests) : 0,
    shopping: {
      lamb: Math.round((portions('lamb') * RAW_MEAT) / 50) * 50,
      chicken: Math.round((portions('chicken') * RAW_MEAT) / 50) * 50,
      falafel: Math.ceil(portions('falafel') * BALLS),
    },
  };
}
