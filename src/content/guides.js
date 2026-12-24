/*
 * The guides. A section holds paragraphs in `text`, and may hold a `list`, a `table` or
 * `steps`. `open` is the kebab a guide puts into the builder.
 */
export const guides = [
  {
    slug: 'doner-shawarma-gyros',
    drawing: 'spit',
    heading: 'Döner, shawarma and gyros compared',
    tile: 'green',
    name: 'Döner, shawarma or gyros',
    short: 'One spit, three kitchens: what sets them apart',
    title: 'Döner, Shawarma and Gyros: the Difference',
    description:
      'All three are meat from a turning upright spit. Compare the meat, the seasoning, the bread and the sauce of döner, shawarma and gyros in one table.',
    lead: 'All three come from the same idea: slices of meat stacked on an upright spit that turns beside the fire, shaved off as the outside browns. What differs is the seasoning, the bread and above all the sauce.',
    sections: [
      {
        title: 'The three side by side',
        table: {
          head: ['', 'Döner', 'Shawarma', 'Gyros'],
          rows: [
            ['From', 'Turkey', 'The Levant: Lebanon, Syria, Palestine, Jordan', 'Greece'],
            ['Name means', 'turning', 'turning, from Turkish çevirme', 'turn, circle'],
            ['Usual meat', 'lamb, beef, veal or chicken', 'chicken, lamb or beef', 'pork or chicken'],
            ['Seasoning', 'mild: salt, pepper, onion', 'warm spices: cumin, cardamom, cinnamon', 'oregano, thyme, lemon'],
            ['Bread', 'flatbread, pide or a thin wrap', 'thin flatbread, rolled', 'thick pita, folded'],
            ['Sauce', 'yogurt, often with garlic', 'garlic toum or tahini', 'tzatziki'],
          ],
        },
      },
      {
        title: 'Three names for one movement',
        text: [
          'Dönmek is the Turkish verb for turning, and döner kebab is simply kebab that turns. Shawarma goes back to another Turkish word for the same movement, and gyros is the Greek one. The names are translations of each other, and so, in a way, are the dishes.',
          'The upright spit itself spread through the Ottoman kitchen in the nineteenth century. Until then meat had turned over the fire lying down, and its fat dripped into the flames. Standing up, the stack bastes itself.',
        ],
      },
      {
        title: 'How to tell them apart by taste',
        list: [
          'Garlic and cool yogurt over plain roasted meat: döner.',
          'A warm, almost sweet scent of cardamom and cinnamon: shawarma.',
          'Lemon, oregano and cucumber in the sauce: gyros.',
        ],
      },
      {
        title: 'And kebab?',
        text: [
          'Kebab is the wide word. It covers meat on skewers, minced meat on flat swords, stews and everything from the upright spit. In most of Europe the short word came to mean the döner in bread, and that is the kebab this site lets you build.',
        ],
      },
    ],
    faq: [
      ['Is döner always lamb?', 'No. Lamb is the classic, and beef, veal and chicken are all common today.'],
      ['Is shawarma spicier than döner?', 'It is more spiced, which is not the same as hotter. The heat comes from the sauce or the pickled chilli.'],
      ['Which of them is on this menu?', 'The lamb kebab with garlic sauce stands closest to döner.'],
    ],
    open: { label: 'Build one in the döner manner', build: { bread: 'flatbread', size: 'regular', parts: ['lettuce', 'cabbage', 'tomato', 'onion', 'lamb', 'garlic'] } },
    related: ['kebab-sauces', 'pita-flatbread-or-wrap'],
  },
  {
    slug: 'kebab-sauces',
    drawing: 'threeSauces',
    heading: 'Which sauce for which kebab',
    tile: 'pink',
    name: 'Kebab sauces',
    short: 'Garlic, spicy yogurt or hummus, and how to mix them',
    title: 'Kebab Sauces: Garlic, Spicy Yogurt, Hummus',
    description:
      'What each kebab sauce is made of, which filling it suits and how to make garlic yogurt sauce at home, with a table of pairings.',
    lead: 'A kebab is hot, rich and salty, and the sauce has to be what the rest is not. That is why nearly every good one is cold, sour or both.',
    sections: [
      {
        title: 'Which sauce with which filling',
        table: {
          head: ['Sauce', 'Tastes', 'Best with', 'Because'],
          rows: [
            ['Garlic sauce', 'cool, sharp, a little sour', 'lamb', 'the acid cuts the fat'],
            ['Spicy yogurt', 'warm, then mild', 'chicken', 'lean meat takes the heat well'],
            ['Hummus', 'nutty, thick, earthy', 'falafel', 'both start as chickpeas, one crisp and one smooth'],
          ],
        },
      },
      {
        title: 'Garlic sauce at home',
        text: ['Enough for four kebabs. It gets better after half an hour in the fridge, when the garlic has softened.'],
        steps: [
          'Crush one or two cloves of garlic with a good pinch of salt until they form a paste.',
          'Stir the paste into 200 g of thick plain yogurt with a tablespoon of lemon juice.',
          'Add two tablespoons of mayonnaise if you want the richer takeaway kind.',
          'Finish with chopped dill or parsley, and thin it with a spoon of water until it pours.',
        ],
      },
      {
        title: 'Two sauces without a mess',
        text: [
          'Mix by texture. One sauce that pours and one that spreads work together: hummus on the bread, garlic sauce over the meat. Two thin ones run out at the bottom.',
          'Garlic and spicy yogurt share the same base, so they blend into one without a fight. It is the pair to choose when you cannot decide.',
        ],
      },
      {
        title: 'Keep the bread dry',
        text: ['Sauce goes on the filling and never straight on the bread. A leaf of lettuce between the two buys a wrap another ten minutes.'],
      },
    ],
    faq: [
      ['Does a second sauce cost more here?', 'No. Sauces and vegetables are part of the menu price, so take one, two, three or none.'],
      ['Is garlic sauce the same as tzatziki?', 'Nearly. Tzatziki also has grated cucumber and olive oil in it and is thicker.'],
      ['How long does yogurt sauce keep?', 'With raw garlic in it, two to three days in a closed jar in the fridge.'],
    ],
    open: { label: 'Try all three sauces', build: { bread: 'pita', size: 'regular', parts: ['lettuce', 'chicken', 'garlic', 'spicy', 'hummus'] } },
    related: ['doner-shawarma-gyros', 'reheat-a-kebab'],
  },
  {
    slug: 'pita-flatbread-or-wrap',
    drawing: 'threeBreads',
    heading: 'Pita, flatbread or wrap?',
    tile: 'lemon',
    name: 'Pita, flatbread or wrap',
    short: 'Which bread holds what, and how to fold it',
    title: 'Pita, Flatbread or Wrap: Bread for a Kebab',
    description:
      'Pita, flatbread and wrap compared for kebab: how much they hold, how they are folded, what leaks and which one to choose for eating on the go.',
    lead: 'The bread decides how you eat. A pita is a pocket, a flatbread is a blanket and a wrap is a parcel, and each one fails in its own way.',
    sections: [
      {
        title: 'Compared',
        table: {
          head: ['', 'Pita', 'Flatbread', 'Wrap'],
          rows: [
            ['Shape', 'a pocket cut open', 'folded around the filling', 'rolled and closed at the end'],
            ['Thickness', 'medium, two walls', 'thick and soft', 'thin'],
            ['Holds', 'chunky things', 'a tall heap', 'small, even pieces'],
            ['Weak spot', 'the bottom seam', 'the open top', 'the fold, when cold'],
            ['Eat it', 'at a table or standing', 'with a napkin', 'while walking'],
          ],
        },
      },
      {
        title: 'Why a pita has a pocket',
        text: [
          'Pita goes into a very hot oven. The water in the dough turns to steam at once, blows the disc up like a balloon and separates the top from the bottom. When it cools, the two walls lie down and the pocket stays.',
          'That is also why an old pita tears: without moisture the walls stick. Half a minute in a warm pan brings it back.',
        ],
      },
      {
        title: 'How to roll a wrap',
        steps: [
          'Warm the bread for a few seconds on each side so that it bends.',
          'Put the filling in a line below the middle and leave two fingers free at the ends.',
          'Fold the ends in, then lift the edge near you over the filling and pull it back tight.',
          'Roll away from you and lay it seam down on a hot pan for a minute.',
        ],
      },
      {
        title: 'What fits where',
        text: ['Falafel likes a pita, because the walls keep the balls from rolling away. Shaved lamb is at home in a flatbread. Diced chicken with a lot of small vegetables is what a wrap was made for.'],
      },
    ],
    faq: [
      ['Does the bread change the price here?', 'No. Any filling goes into any of the three breads for the same price.'],
      ['What is dürüm?', 'The Turkish name for the wrap. It means roll.'],
      ['Which bread is best for taking away?', 'A wrap in paper. It is closed at the bottom, and the paper can be torn down as you eat.'],
    ],
    open: { label: 'Fill a wrap', build: { bread: 'wrap', size: 'regular', parts: ['lettuce', 'cabbage', 'cucumber', 'tomato', 'falafel', 'hummus'] } },
    related: ['kebab-sauces', 'reheat-a-kebab'],
  },
  {
    slug: 'reheat-a-kebab',
    drawing: 'pan',
    heading: 'How to reheat a kebab without soggy bread',
    tile: 'green',
    name: 'Reheating a kebab',
    short: 'Pan, oven or microwave without soggy bread',
    title: 'How to Reheat a Kebab Without Soggy Bread',
    description:
      'Reheat leftover kebab in a pan, an oven or a microwave: times, temperatures, how long it keeps in the fridge and why the salad comes out first.',
    lead: 'Take it apart first. Meat wants heat, bread wants a dry pan and salad wants neither, and most sad leftovers come from warming all three together.',
    sections: [
      {
        title: 'Three ways compared',
        table: {
          head: ['Way', 'Meat', 'Bread', 'Result'],
          rows: [
            ['Pan', '4 to 6 minutes on medium, stirring', '30 seconds a side, dry', 'crisp edges, the best one'],
            ['Oven, 180 °C', '10 to 12 minutes under foil', '2 minutes at the end', 'good for several at once'],
            ['Microwave', '1 to 2 minutes, covered, stirred halfway', 'a few seconds in a damp towel', 'fast and soft'],
          ],
        },
      },
      {
        title: 'Step by step in a pan',
        steps: [
          'Open the kebab and take out the salad. Lettuce, cucumber and tomato do not survive heat, so replace them if you can.',
          'Scrape off what you can of a yogurt sauce. It splits when it gets hot.',
          'Put the meat in a warm pan with a spoon of water, cover it for two minutes, then take the lid off and let the edges crisp.',
          'Check that it is steaming hot all the way through.',
          'Warm the bread in the same pan, then put it together with cold salad and fresh sauce.',
        ],
      },
      {
        title: 'Is it still safe?',
        text: ['These are the usual household rules for cooked meat.'],
        list: [
          'Into the fridge within two hours of being served.',
          'Eat it within three to four days.',
          'Reheat to 74 °C (165 °F) in the middle, and only once.',
          'If it stood out overnight, throw it away. Heating does not undo that.',
        ],
      },
    ],
    faq: [
      ['Can I freeze it?', 'The meat, yes, for two to three months. Bread, salad and yogurt sauce are better fresh.'],
      ['Can falafel be reheated?', 'In an oven or a dry pan, yes. The microwave makes it soft and heavy.'],
      ['Why is the meat dry the next day?', 'It lost water twice, on the spit and in the fridge. The spoon of water and the lid put some of it back.'],
    ],
    open: { label: 'Build a fresh one instead', build: { bread: 'flatbread', size: 'regular', parts: ['lettuce', 'tomato', 'onion', 'lamb', 'garlic'] } },
    related: ['pita-flatbread-or-wrap', 'kebab-sauces'],
  },
];

export const findGuide = (slug) => guides.find((guide) => guide.slug === slug);

export const homeFaq = [
  ['Can I really order here?', 'No. Kebab House is a demonstration restaurant. You can build a kebab, fill the cart and see the finished order, but nothing is sent, nobody cooks and no payment is taken.'],
  ['How is the price of my kebab worked out?', 'From the menu alone. A filling costs what its dish costs, two fillings cost the middle of both, and bread, vegetables and sauces are included. Small is three quarters of the regular price and large is one and a half.'],
  ['Where is the list of allergens?', 'There is none. This demonstration menu has no allergen data, and guessing would be worse than saying so. In a real restaurant, always ask the staff.'],
  ['Where is my cart kept?', 'In this browser, on your device. The site has no accounts, no cookies and no visitor counting.'],
];

export const partyFaq = [
  ['How much kebab should I plan per person?', 'One regular kebab for an adult who came hungry. For children, or when there is a lot of other food, small ones are enough.'],
  ['How much raw meat is that?', 'About 200 g of boneless meat for a regular portion. It loses roughly a quarter of its weight on the heat, which leaves about 150 g in the bread.'],
  ['What if I do not know who eats meat?', 'Keep one in five for falafel. Meat eaters like it too, and it reheats well in an oven.'],
  ['Does the calculator send an order?', 'No. It fills the cart of this demonstration site, and the order stays in your browser.'],
];
