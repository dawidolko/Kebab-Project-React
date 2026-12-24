/*
 * What each dish page says beyond the menu line. General kitchen knowledge only: this is a
 * demonstration restaurant, so there are no claims about its suppliers or its recipes.
 */
export const dishTexts = {
  'classic-lamb-kebab': {
    title: 'Classic Lamb Kebab with Garlic Sauce',
    description:
      'Lamb in soft flatbread with lettuce, tomato, onion and garlic sauce for $12.99. See every layer, change it in the builder and pick a size.',
    sections: [
      {
        title: 'Why lamb and garlic sauce belong together',
        text: [
          'Lamb is a rich meat, and much of its flavour sits in the fat. A cold sauce of yogurt and garlic cuts through that and cools the tongue between bites, so the last mouthful tastes as fresh as the first.',
          'Raw onion does the same work in another way. Its sharpness answers the fat, which is why it is hard to find a lamb kebab without it.',
        ],
      },
      {
        title: 'Good changes to try',
        text: [
          'Swap the flatbread for a pita if you like more bread in every bite, or for a wrap if you are going to eat it while walking. Red cabbage adds crunch and holds up in the sauce longer than lettuce does.',
        ],
      },
    ],
    faq: [
      ['Can I have it without onion?', 'Yes. Open it in the builder, take the onion out and the price stays the same.'],
      ['What does half lamb, half chicken cost?', 'The middle of the two menu prices: $12.24 for a regular one.'],
    ],
    related: ['/guides/doner-shawarma-gyros/', '/guides/kebab-sauces/'],
  },
  'chicken-kebab-wrap': {
    title: 'Chicken Kebab Wrap with Spicy Yogurt',
    description:
      'Grilled chicken, crisp vegetables and spicy yogurt sauce in a warm wrap for $11.49. Look inside, change the filling and add it to the cart.',
    sections: [
      {
        title: 'A wrap that stays in one piece',
        text: [
          'The order of the layers matters. Lettuce lies against the bread and keeps the sauce away from it, the vegetables follow, and the chicken goes in the middle with the sauce on top. Pressed on a hot plate for a moment, the seam closes and the wrap holds its shape.',
          'Warm the bread before rolling. A cold wrap cracks along the fold, a warm one bends.',
        ],
      },
      {
        title: 'How spicy is spicy yogurt',
        text: [
          'Yogurt softens chilli, because its fat and protein carry the heat away from the tongue. The sauce tastes of pepper first and warmth second. If you want it milder, choose garlic sauce, or have both.',
        ],
      },
    ],
    faq: [
      ['Which vegetables are in it?', 'Lettuce, cucumber and tomato. You can add red cabbage, pickles and red onion in the builder without paying more.'],
      ['Can I have the chicken in a pita?', 'Yes. The bread does not change the price, so any filling goes into any bread.'],
    ],
    related: ['/guides/pita-flatbread-or-wrap/', '/guides/reheat-a-kebab/'],
  },
  'falafel-plate': {
    title: 'Falafel Plate with Hummus and Warm Pita',
    description:
      'Crispy falafel with hummus, salad, pickles and warm pita for $10.99. What falafel is made of, how to eat the plate and how to have it in bread.',
    sections: [
      {
        title: 'What falafel is made of',
        text: [
          'Falafel is ground chickpeas or broad beans with onion, garlic, parsley and coriander, shaped into balls and fried. The pulses are soaked and never boiled first, and that is the secret of a crust that breaks and an inside that stays green and loose.',
        ],
      },
      {
        title: 'How to eat the plate',
        text: [
          'Tear off a piece of pita, drag it through the hummus, put half a falafel and a slice of pickle on it and fold. The pickle is not a garnish: hummus and falafel are both mild and earthy, and the acid wakes them up.',
          'If you would rather hold it in one hand, the builder puts the same things into a pita for the same price.',
        ],
      },
    ],
    faq: [
      ['Is there meat in it?', 'No. The menu lists falafel, hummus, salad, pickles and pita bread.'],
      ['Is it safe with an allergy?', 'This is a demonstration menu without allergen data, so the page makes no promise about it. In a real restaurant, always ask the staff.'],
    ],
    related: ['/guides/pita-flatbread-or-wrap/', '/guides/kebab-sauces/'],
  },
  baklava: {
    title: 'Baklava Delight with Nuts and Honey Syrup',
    description:
      'Thin sheets of phyllo, chopped nuts and honey syrup for $5.99. How baklava gets its layers, how to serve it and what to drink with it.',
    sections: [
      {
        title: 'Where the layers come from',
        text: [
          'Phyllo is dough rolled so thin that light passes through it. Every sheet is brushed with butter before the next one is laid on top, and in the oven the water in the butter turns to steam and lifts the sheets apart.',
          'The syrup goes on at the end, and one of the two has to be hot and the other cool. Hot on hot turns the pastry soft, and then no layer cracks any more.',
        ],
      },
      {
        title: 'How to serve it',
        text: [
          'Baklava is best at room temperature, because cold makes the butter firm and dulls the honey. It is small and very sweet, so black tea or strong coffee without sugar goes well with it.',
        ],
      },
    ],
    faq: [
      ['Is there one piece or more?', 'The menu gives one price for a portion and does not state the number of pieces. The picture shows the shape, not the count.'],
      ['Does it contain nuts?', 'Yes, chopped nuts are part of the dish. The menu does not say which ones.'],
    ],
    related: ['/menu/rice-pudding/', '/party-calculator/'],
  },
  'rice-pudding': {
    title: 'Creamy Turkish Rice Pudding with Cinnamon',
    description:
      'Turkish-style rice pudding with cinnamon and vanilla for $4.99. What sütlaç is, why it is stirred for so long and how to eat it.',
    sections: [
      {
        title: 'The Turkish kind',
        text: [
          'In Turkey this pudding is called sütlaç, from süt, the word for milk. Rice cooks slowly in milk with sugar until its starch thickens everything around it. Many kitchens put the bowls under a hot grill at the end, so that a brown skin forms on top.',
        ],
      },
      {
        title: 'Why it is stirred for so long',
        text: [
          'Stirring rubs starch off the grains, and starch is all that holds the cream together. A pudding left alone gives you soft rice in thin milk, and one stirred patiently gives you a spoon that leaves a trail.',
          'Cinnamon goes on last. Cooked in the milk it turns the pudding grey, and on top it keeps its scent.',
        ],
      },
    ],
    faq: [
      ['Is it served warm or cold?', 'The menu does not say. At home both work: warm it is softer, and after a night in the fridge it can almost be cut.'],
      ['What goes with it?', 'It is the mildest of the three desserts, so it follows a spicy kebab well.'],
    ],
    related: ['/menu/sticky-date-cake/', '/menu/chicken-kebab-wrap/'],
  },
  'sticky-date-cake': {
    title: 'Sticky Date Cake with Caramel and Walnuts',
    description:
      'Moist date cake with caramel sauce and crushed walnuts for $6.49. Why dates keep a cake soft, and how it differs from sticky toffee pudding.',
    sections: [
      {
        title: 'Why dates keep a cake soft',
        text: [
          'Dates are soaked in hot water and mashed before they go into the batter. They bring sugar that holds on to water, so the crumb stays moist for days, and they melt so well that most people taste caramel and never guess the fruit.',
        ],
      },
      {
        title: 'Caramel, then walnuts',
        text: [
          'The sauce is poured while it is warm, so that it runs down the sides and soaks in a little. Walnuts come after it. They are slightly bitter, and with this much sweetness around them that is a good thing.',
        ],
      },
    ],
    faq: [
      ['Is it the same as sticky toffee pudding?', 'They are close relatives. Both start with soaked dates and end with caramel sauce, and the pudding is usually served hot.'],
      ['Does it contain nuts?', 'Yes, crushed walnuts are part of the dish.'],
    ],
    related: ['/menu/baklava/', '/party-calculator/'],
  },
};
