/*
 * A kebab put together by the visitor: { bread, size, parts }. This file holds the rules:
 * what may go in, what it costs, what it is called and how it travels in an address.
 */
import { allParts, breads, mains, nameOf, sauces, sizes, vegetables } from '../data/ingredients.js';
import { findDish, kebabs } from '../data/menu.js';

/** Two fillings at most, half of each, because a third would be a mouthful of everything. */
export const MOST_MAINS = 2;

export const defaultBuild = kebabs[0].build;

const isMain = (id) => mains.some((item) => item.id === id);
const mainsOf = (build) => mains.filter((item) => build.parts.includes(item.id));
const only = (list, build) => list.filter((item) => build.parts.includes(item.id));

/** Makes a valid kebab out of anything: an address typed by hand, an old saved cart. */
export function cleanBuild(value) {
  const parts = Array.isArray(value?.parts) ? value.parts : [];
  const kept = parts.filter(isMain).slice(0, MOST_MAINS);
  if (!kept.length) kept.push('lamb');
  const known = allParts.map((item) => item.id);
  return {
    bread: breads.some((item) => item.id === value?.bread) ? value.bread : defaultBuild.bread,
    size: sizes.some((item) => item.id === value?.size) ? value.size : 'regular',
    parts: known.filter((id) => (isMain(id) ? kept.includes(id) : parts.includes(id))),
  };
}

/** Adds or removes one part. The last filling stays, a third one takes the place of the first. */
export function togglePart(build, id) {
  if (!isMain(id)) {
    const parts = build.parts.includes(id)
      ? build.parts.filter((part) => part !== id)
      : [...build.parts, id];
    return cleanBuild({ ...build, parts });
  }
  const chosen = mainsOf(build).map((item) => item.id);
  if (chosen.includes(id)) {
    if (chosen.length === 1) return build;
    return cleanBuild({ ...build, parts: build.parts.filter((part) => part !== id) });
  }
  const dropped = chosen.length >= MOST_MAINS ? chosen[0] : null;
  return cleanBuild({ ...build, parts: [...build.parts.filter((part) => part !== dropped), id] });
}

/**
 * The price comes from the menu alone. A filling costs what its dish costs, two fillings
 * cost the middle of both, and a size takes the same share of the price as of the food.
 */
export function priceOf(build) {
  const chosen = mainsOf(build);
  const base = chosen.reduce((sum, item) => sum + findDish(item.dish).price, 0) / chosen.length;
  const { share } = sizes.find((item) => item.id === build.size);
  return Math.round(base * share);
}

/** The same sum in steps, for the visitor to follow. The steps always add up to the price. */
export function priceSteps(build) {
  const regular = priceOf({ ...build, size: 'regular' });
  const total = priceOf(build);
  const chosen = mainsOf(build);
  const size = sizes.find((item) => item.id === build.size);
  const steps = [
    {
      label:
        chosen.length === 1
          ? `${chosen[0].name}, price of the ${findDish(chosen[0].dish).name}`
          : `Half ${chosen[0].name.toLowerCase()}, half ${chosen[1].name.toLowerCase()}`,
      amount: regular,
    },
  ];
  if (total !== regular) steps.push({ label: `${size.name}, ${size.note}`, amount: total - regular });
  return steps;
}

const sameParts = (a, b) => a.length === b.length && a.every((id) => b.includes(id));

/** The dish of the menu this kebab equals, whatever its size. */
export function dishOf(build) {
  return kebabs.find((dish) => dish.build.bread === build.bread && sameParts(dish.build.parts, build.parts));
}

export function nameBuild(build) {
  const dish = dishOf(build);
  /* The falafel of the menu comes on a plate, the one built here is in bread. */
  if (dish && !dish.drawing) return dish.name;
  const fill = mainsOf(build)
    .map((item, i) => (i ? item.name.toLowerCase() : item.name))
    .join(' and ');
  return `${fill} in ${breads.find((item) => item.id === build.bread).inside}`;
}

export function describeBuild(build) {
  const list = [...only(vegetables, build), ...only(sauces, build)].map((item) => item.name.toLowerCase());
  if (!list.length) return 'no vegetables, no sauce';
  return list.join(', ');
}

/** A sentence for screen readers and for the text under a picture. */
export function sentenceOf(build) {
  const inside = [...only(vegetables, build), ...mainsOf(build), ...only(sauces, build)];
  return `${nameOf(build.size)} kebab in ${breads.find((item) => item.id === build.bread).inside} with ${inside
    .map((item) => item.name.toLowerCase())
    .join(', ')}`;
}

/** The address part that carries a kebab, short enough to read. */
export function toQuery(build) {
  return `bread=${build.bread}&size=${build.size}&in=${build.parts.join(',')}`;
}

/** Reads a kebab from an address, or null when the address carries none. */
export function fromQuery(search) {
  const query = new URLSearchParams(search);
  if (!query.has('in') && !query.has('bread')) return null;
  return cleanBuild({
    bread: query.get('bread'),
    size: query.get('size'),
    parts: (query.get('in') || '').split(','),
  });
}

/** A kebab nobody has thought of. `random` can be replaced in tests. */
export function surprise(random = Math.random) {
  const pick = (list) => list[Math.floor(random() * list.length)].id;
  const some = (list, chance) => list.filter(() => random() < chance).map((item) => item.id);
  const greens = some(vegetables, 0.6);
  const dips = some(sauces, 0.5);
  return cleanBuild({
    bread: pick(breads),
    size: 'regular',
    parts: [
      pick(mains),
      ...(random() < 0.35 ? [pick(mains)] : []),
      ...(greens.length > 1 ? greens : ['lettuce', 'tomato']),
      ...(dips.length ? dips : [pick(sauces)]),
    ],
  });
}
