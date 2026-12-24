/*
 * The menu. Names, descriptions and prices are the only source for the whole site: the
 * builder, the party calculator and the texts read them from here. Prices are in cents.
 */
export const menu = [
  {
    slug: 'classic-lamb-kebab',
    kind: 'kebab',
    name: 'Classic Lamb Kebab',
    desc: 'Tender lamb meat wrapped in flatbread with lettuce, tomato, onion, and garlic sauce',
    price: 1299,
    main: 'lamb',
    build: { bread: 'flatbread', size: 'regular', parts: ['lettuce', 'tomato', 'onion', 'lamb', 'garlic'] },
    tile: 'green',
  },
  {
    slug: 'chicken-kebab-wrap',
    kind: 'kebab',
    name: 'Chicken Kebab Wrap',
    desc: 'Grilled chicken pieces with fresh vegetables and spicy yogurt sauce in a warm wrap',
    price: 1149,
    main: 'chicken',
    build: { bread: 'wrap', size: 'regular', parts: ['lettuce', 'cucumber', 'tomato', 'chicken', 'spicy'] },
    tile: 'pink',
  },
  {
    slug: 'falafel-plate',
    kind: 'kebab',
    name: 'Falafel Plate',
    desc: 'Crispy falafel balls served with hummus, salad, pickles, and warm pita bread',
    price: 1099,
    main: 'falafel',
    build: { bread: 'pita', size: 'regular', parts: ['lettuce', 'tomato', 'pickles', 'falafel', 'hummus'] },
    drawing: 'falafelPlate',
    tile: 'lemon',
  },
  {
    slug: 'baklava',
    kind: 'dessert',
    name: 'Baklava Delight',
    desc: 'Layers of phyllo dough filled with chopped nuts and sweetened with honey syrup',
    price: 599,
    drawing: 'baklava',
    tile: 'pink',
  },
  {
    slug: 'rice-pudding',
    kind: 'dessert',
    name: 'Creamy Rice Pudding',
    desc: 'Traditional Turkish-style rice pudding with a hint of cinnamon and vanilla',
    price: 499,
    drawing: 'ricePudding',
    tile: 'lemon',
  },
  {
    slug: 'sticky-date-cake',
    kind: 'dessert',
    name: 'Sticky Date Cake',
    desc: 'Moist date cake served with caramel sauce and crushed walnuts',
    price: 649,
    drawing: 'dateCake',
    tile: 'green',
  },
];

export const kebabs = menu.filter((dish) => dish.kind === 'kebab');
export const desserts = menu.filter((dish) => dish.kind === 'dessert');
export const findDish = (slug) => menu.find((dish) => dish.slug === slug);

/** The dish of the day, as announced on the home page. */
export const dishOfTheDay = {
  name: 'Kebab of the Day',
  desc: 'Juicy lamb kebab served with hummus, fresh veggies, and our signature garlic sauce',
  build: {
    bread: 'flatbread',
    size: 'regular',
    parts: ['lettuce', 'cucumber', 'tomato', 'onion', 'lamb', 'hummus', 'garlic'],
  },
};
