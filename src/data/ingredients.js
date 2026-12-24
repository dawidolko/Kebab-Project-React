/* Everything the builder offers, in the order the visitor chooses it. */
export const breads = [
  { id: 'flatbread', name: 'Flatbread', inside: 'flatbread' },
  { id: 'pita', name: 'Pita', inside: 'a pita' },
  { id: 'wrap', name: 'Wrap', inside: 'a wrap' },
];

/* The dish says whose menu price a filling carries. */
export const mains = [
  { id: 'lamb', name: 'Lamb', dish: 'classic-lamb-kebab' },
  { id: 'chicken', name: 'Chicken', dish: 'chicken-kebab-wrap' },
  { id: 'falafel', name: 'Falafel', dish: 'falafel-plate' },
];

export const vegetables = [
  { id: 'lettuce', name: 'Lettuce' },
  { id: 'cabbage', name: 'Red cabbage' },
  { id: 'cucumber', name: 'Cucumber' },
  { id: 'tomato', name: 'Tomato' },
  { id: 'pickles', name: 'Pickles' },
  { id: 'onion', name: 'Red onion' },
];

export const sauces = [
  { id: 'garlic', name: 'Garlic sauce' },
  { id: 'spicy', name: 'Spicy yogurt' },
  { id: 'hummus', name: 'Hummus' },
];

/* A size is a share of the regular one, for the food and for the price alike. */
export const sizes = [
  { id: 'small', name: 'Small', share: 0.75, note: 'three quarters' },
  { id: 'regular', name: 'Regular', share: 1, note: 'as on the menu' },
  { id: 'large', name: 'Large', share: 1.5, note: 'half as much again' },
];

export const allParts = [...vegetables, ...mains, ...sauces];
const named = new Map([...allParts, ...breads, ...sizes].map((item) => [item.id, item]));
export const nameOf = (id) => named.get(id)?.name ?? id;
