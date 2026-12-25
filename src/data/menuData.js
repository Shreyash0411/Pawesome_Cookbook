export const CATEGORIES = [
  {
    id: 'all',
    label: 'All Items',
    shortLabel: 'All',
    accent: '#231A15',
    darkAccent: '#D9A77B',
    bg: '#EFE7DC',
    darkBg: '#2B221C',
    tint: '#F5EFE6',
    darkTint: '#241C17',
  },
  {
    id: 'hot-beverages',
    label: 'Hot Beverages',
    shortLabel: 'Hot Coffee',
    accent: '#A6562E',
    darkAccent: '#C97246',
    bg: '#F8EAE0',
    darkBg: '#32231B',
    tint: '#FBF2EB',
    darkTint: '#281C16',
  },
  {
    id: 'cold-beverages',
    label: 'Cold Beverages',
    shortLabel: 'Cold Coffee',
    accent: '#3A6B7C',
    darkAccent: '#5B98AD',
    bg: '#E4EFF3',
    darkBg: '#1D2C32',
    tint: '#EFF5F8',
    darkTint: '#182429',
  },
  {
    id: 'hojicha-matcha',
    label: 'Hojicha & Matcha',
    shortLabel: 'Matcha',
    accent: '#4F7747',
    darkAccent: '#73A668',
    bg: '#E6F0E3',
    darkBg: '#202D1E',
    tint: '#F0F6EE',
    darkTint: '#1A2519',
  },
  {
    id: 'cakes',
    label: 'Cakes',
    shortLabel: 'Cakes',
    accent: '#9E6B24',
    darkAccent: '#C9903B',
    bg: '#F8EFE0',
    darkBg: '#312617',
    tint: '#FCF6EC',
    darkTint: '#271F14',
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    shortLabel: 'Sandwiches',
    accent: '#B55B34',
    darkAccent: '#D1764C',
    bg: '#F8E9E1',
    darkBg: '#32221B',
    tint: '#FCF3EE',
    darkTint: '#281C16',
  },
  {
    id: 'burger',
    label: 'Burger',
    shortLabel: 'Burger',
    accent: '#922F4A',
    darkAccent: '#C44D6D',
    bg: '#F6E4E9',
    darkBg: '#321E24',
    tint: '#FAF0F3',
    darkTint: '#28181D',
  },
];

export const ADD_ONS = [
  { id: 'extra-milk', name: 'Extra Milk', price: 50, icon: 'milk' },
  { id: 'extra-chocolate', name: 'Extra Chocolate', price: 50, icon: 'chocolate' },
];

export const MENU_ITEMS = [
  // Hot Beverages
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 90,
    art: 'espresso',
    supportsAddOns: true,
    rawSop: '18 grams shot',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [{ name: 'Coffee shot', qty: 18, unit: 'g' }],
      },
    ],
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'hot-beverages',
    temp: 'Hot / Cold',
    price: 100,
    art: 'americano',
    supportsAddOns: true,
    rawSop: '18 grams shot with hot/cold water',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Coffee shot', qty: 18, unit: 'g' },
          { name: 'Water', text: 'Hot or cold water' },
        ],
      },
    ],
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 120,
    art: 'cappuccino',
    supportsAddOns: true,
    rawSop: '18 grams, coffee with 100 ml milk foam',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Coffee', qty: 18, unit: 'g' },
          { name: 'Milk foam', qty: 100, unit: 'ml' },
        ],
      },
    ],
  },
  {
    id: 'latte',
    name: 'Latte',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 150,
    art: 'latte',
    supportsAddOns: true,
    rawSop: '18 grams coffee with 150 ml milk',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Coffee', qty: 18, unit: 'g' },
          { name: 'Milk', qty: 150, unit: 'ml' },
        ],
      },
    ],
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 150,
    art: 'flat-white',
    supportsAddOns: true,
    rawSop: 'Double Shot with 100 ml milk',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Milk', qty: 100, unit: 'ml' },
        ],
      },
    ],
  },
  {
    id: 'affogato',
    name: 'Affogato',
    category: 'hot-beverages',
    temp: 'Hot / Cold',
    price: 100,
    art: 'affogato',
    supportsAddOns: true,
    rawSop: 'Double shot with scoop of vanilla',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Vanilla ice cream', qty: 1, unit: 'scoop' },
        ],
      },
    ],
  },
  {
    id: 'cinnamon-latte-hot',
    name: 'Cinnamon Latte',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 150,
    art: 'cinnamon-latte',
    supportsAddOns: true,
    rawSop: '5 grams honey, vanilla drops, pinch of cinnemon, 1 shot espresso, 150 mil milk',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Honey', qty: 5, unit: 'g' },
          { name: 'Vanilla extract', text: 'A few drops' },
          { name: 'Cinnamon powder', text: 'Pinch' },
          { name: 'Espresso', qty: 1, unit: 'shot' },
          { name: 'Milk', qty: 150, unit: 'ml' },
        ],
      },
    ],
  },
  {
    id: 'maple-vanilla-latte-hot',
    name: 'Maple Vanilla Latte',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 170,
    art: 'maple-latte',
    supportsAddOns: true,
    rawSop:
      'double shot espresso, pinch of salt, 7.5 grams vanilla extract, 10 grams mapple sauce, 100 grams milk',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Salt', text: 'Pinch' },
          { name: 'Vanilla extract', qty: 7.5, unit: 'g' },
          { name: 'Maple sauce', qty: 10, unit: 'g' },
          { name: 'Milk', qty: 100, unit: 'g' },
        ],
      },
    ],
  },
  {
    id: 'salted-maple-latte-hot',
    name: 'Salted Maple Latte',
    category: 'hot-beverages',
    temp: 'Hot',
    price: 150,
    art: 'salted-maple',
    supportsAddOns: true,
    rawSop: 'Double shot espresso, pich of salt, 10gm maple,',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Salt', text: 'Pinch' },
          { name: 'Maple syrup / sauce', qty: 10, unit: 'g' },
        ],
      },
    ],
  },

  // Cold Beverages
  {
    id: 'classic-cold-coffee',
    name: 'Classic Cold Coffee',
    category: 'cold-beverages',
    temp: 'Iced',
    price: null,
    art: 'cold-coffee',
    supportsAddOns: true,
    rawSop: '',
    sections: [],
    pendingNote: 'Price and SOP ingredients are not yet filled in SOP & Price - Sheet1.pdf.',
  },
  {
    id: 'hazelnut-cold-coffee',
    name: 'Hazelnut Cold Coffee',
    category: 'cold-beverages',
    temp: 'Iced',
    price: null,
    art: 'hazelnut-coffee',
    supportsAddOns: true,
    rawSop: '',
    sections: [],
    pendingNote: 'Price and SOP ingredients are not yet filled in SOP & Price - Sheet1.pdf.',
  },
  {
    id: 'choco-chip-frappuccino',
    name: 'Choco Chip Frappuccino',
    category: 'cold-beverages',
    temp: 'Blended',
    price: 200,
    art: 'choco-chip-frappe',
    supportsAddOns: true,
    rawSop: '1 shot coffee, mocha base, 100ml milk, choco chip, whipped cream, ice, chocolate sauce',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Coffee', qty: 1, unit: 'shot' },
          { name: 'Mocha base', text: 'As required' },
          { name: 'Milk', qty: 100, unit: 'ml' },
          { name: 'Choco chips', text: 'Add in & garnish' },
          { name: 'Whipped cream', text: 'Top garnish' },
          { name: 'Ice', text: 'To blend' },
          { name: 'Chocolate sauce', text: 'Drizzle' },
        ],
      },
    ],
  },
  {
    id: 'chocolate-bomb-frappuccino',
    name: 'Chocolate Bomb Frappuccino',
    category: 'cold-beverages',
    temp: 'Blended',
    price: 200,
    art: 'choco-bomb-frappe',
    supportsAddOns: true,
    rawSop: '1 shot coffee, extra chaocolate sauce, 100ml milk, ice, whipped cream,',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Coffee', qty: 1, unit: 'shot' },
          { name: 'Chocolate sauce', text: 'Extra' },
          { name: 'Milk', qty: 100, unit: 'ml' },
          { name: 'Ice', text: 'To blend' },
          { name: 'Whipped cream', text: 'Top garnish' },
        ],
      },
    ],
  },
  {
    id: 'cinnamon-latte-iced',
    name: 'Cinnamon Latte',
    subtitle: 'Iced',
    category: 'cold-beverages',
    temp: 'Iced',
    price: 170,
    art: 'iced-cinnamon',
    supportsAddOns: true,
    rawSop: '5 grams honey, vanilla drops, pinch of cinnemon, 1 shot espresso, 120 mil milk, ice',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Honey', qty: 5, unit: 'g' },
          { name: 'Vanilla extract', text: 'A few drops' },
          { name: 'Cinnamon powder', text: 'Pinch' },
          { name: 'Espresso', qty: 1, unit: 'shot' },
          { name: 'Milk', qty: 120, unit: 'ml' },
          { name: 'Ice', text: 'As needed' },
        ],
      },
    ],
  },
  {
    id: 'maple-vanilla-iced-latte',
    name: 'Maple Vanilla Iced Latte',
    category: 'cold-beverages',
    temp: 'Iced',
    price: 170,
    art: 'iced-maple-latte',
    supportsAddOns: true,
    rawSop:
      'double shot espresso, pinch of salt, 7.5 grams vanilla extract, 10 grams mapple sauce, 100 grams milk, ice',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Salt', text: 'Pinch' },
          { name: 'Vanilla extract', qty: 7.5, unit: 'g' },
          { name: 'Maple sauce', qty: 10, unit: 'g' },
          { name: 'Milk', qty: 100, unit: 'g' },
          { name: 'Ice', text: 'As needed' },
        ],
      },
    ],
  },
  {
    id: 'salted-maple-latte-iced',
    name: 'Salted Maple Latte',
    subtitle: 'Iced',
    category: 'cold-beverages',
    temp: 'Iced',
    price: 170,
    art: 'iced-salted-maple',
    supportsAddOns: true,
    rawSop: 'Double shot espresso, pich of salt, ice, 10gm maple,',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Salt', text: 'Pinch' },
          { name: 'Ice', text: 'As needed' },
          { name: 'Maple syrup / sauce', qty: 10, unit: 'g' },
        ],
      },
    ],
  },
  {
    id: 'vietnamese-iced-coffee',
    name: 'Vietnamese Iced Coffee',
    category: 'cold-beverages',
    temp: 'Iced',
    price: 150,
    art: 'vietnamese-coffee',
    supportsAddOns: true,
    rawSop: '30 grams condensed milk, double shot espresso, ice and milk',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Condensed milk', qty: 30, unit: 'g' },
          { name: 'Espresso', qty: 2, unit: 'shots', note: 'Double shot' },
          { name: 'Ice', text: 'As needed' },
          { name: 'Milk', text: 'Top up' },
        ],
      },
    ],
  },

  // Hojicha & Matcha
  {
    id: 'classic-cold-hojicha',
    name: 'Classic Cold Hojicha',
    category: 'hojicha-matcha',
    temp: 'Iced',
    price: 250,
    art: 'hojicha',
    supportsAddOns: true,
    rawSop: '2 grams Hojicha, ice, 100 ml milk, 30 grams condensed milk',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Hojicha powder', qty: 2, unit: 'g' },
          { name: 'Ice', text: 'As needed' },
          { name: 'Milk', qty: 100, unit: 'ml' },
          { name: 'Condensed milk', qty: 30, unit: 'g' },
        ],
      },
    ],
  },
  {
    id: 'classic-matcha',
    name: 'Classic Matcha',
    category: 'hojicha-matcha',
    temp: 'Iced',
    price: 250,
    art: 'matcha',
    supportsAddOns: true,
    rawSop: '3 grams matcha, ice, 100 ml milk, sugar',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Matcha powder', qty: 3, unit: 'g' },
          { name: 'Ice', text: 'As needed' },
          { name: 'Milk', qty: 100, unit: 'ml' },
          { name: 'Sugar', text: 'As required' },
        ],
      },
    ],
  },
  {
    id: 'strawberry-matcha',
    name: 'Strawberry Matcha',
    category: 'hojicha-matcha',
    temp: 'Iced',
    price: 250,
    art: 'strawberry-matcha',
    supportsAddOns: true,
    rawSop: '3 grams matcha, ice, 100 ml milk, sugar, strawberry crush',
    sections: [
      {
        title: 'Ingredients & Build',
        items: [
          { name: 'Matcha powder', qty: 3, unit: 'g' },
          { name: 'Ice', text: 'As needed' },
          { name: 'Milk', qty: 100, unit: 'ml' },
          { name: 'Sugar', text: 'As required' },
          { name: 'Strawberry crush', text: 'Base layer' },
        ],
      },
    ],
  },

  // Cakes
  {
    id: 'banana-bread-cake',
    name: 'Banana Bread Cake',
    category: 'cakes',
    price: 100,
    art: 'banana-bread',
    rawSop:
      '100 grams butter, 50 grams sugar, 2 banana, 150 ml milk, 300 grams flour, baking soda, baking powder, cinnamon powder, 50 grams chocolate, 50 grams chocochip',
    sections: [
      {
        title: 'Batch Ingredients',
        items: [
          { name: 'Butter', qty: 100, unit: 'g' },
          { name: 'Sugar', qty: 50, unit: 'g' },
          { name: 'Bananas', qty: 2, unit: 'pcs' },
          { name: 'Milk', qty: 150, unit: 'ml' },
          { name: 'Flour', qty: 300, unit: 'g' },
          { name: 'Baking soda', text: 'As required' },
          { name: 'Baking powder', text: 'As required' },
          { name: 'Cinnamon powder', text: 'As required' },
          { name: 'Chocolate', qty: 50, unit: 'g' },
          { name: 'Choco chips', qty: 50, unit: 'g' },
        ],
      },
    ],
  },
  {
    id: 'san-sebastian-cheesecake',
    name: 'San Sebastian Cheesecake',
    category: 'cakes',
    price: 200,
    art: 'san-sebastian',
    rawSop: 'cream cheese 400, 100 grams sugar, 2 eggs, salt, 1 200 mil heavy cream, 1 spoon flour',
    sections: [
      {
        title: 'Batch Ingredients',
        items: [
          { name: 'Cream cheese', qty: 400, unit: 'g' },
          { name: 'Sugar', qty: 100, unit: 'g' },
          { name: 'Eggs', qty: 2, unit: 'pcs' },
          { name: 'Salt', text: 'Pinch' },
          { name: 'Heavy cream', qty: 200, unit: 'ml', note: '1 pack (200 ml)' },
          { name: 'Flour', qty: 1, unit: 'spoon' },
        ],
      },
    ],
  },
  {
    id: 'new-york-cheesecake',
    name: 'New York Cheesecake',
    category: 'cakes',
    price: 180,
    art: 'ny-cheesecake',
    rawSop:
      'Cream cheese 400, 150 grams buscuit, 100 grams butter, sugar 100 grams, fresh cream, 1 200 mil, condensed milk 150 ml, curd, 50 grams, vanilla exract, lemon / orange and zest 1 spoon corn startch',
    sections: [
      {
        title: 'Crust & Filling Ingredients',
        items: [
          { name: 'Cream cheese', qty: 400, unit: 'g' },
          { name: 'Biscuits', qty: 150, unit: 'g', note: 'For crust' },
          { name: 'Butter', qty: 100, unit: 'g', note: 'For crust' },
          { name: 'Sugar', qty: 100, unit: 'g' },
          { name: 'Fresh cream', qty: 200, unit: 'ml', note: '1 pack (200 ml)' },
          { name: 'Condensed milk', qty: 150, unit: 'ml' },
          { name: 'Curd', qty: 50, unit: 'g' },
          { name: 'Vanilla extract', text: 'As required' },
          { name: 'Lemon / orange & zest', text: 'Juice & zest' },
          { name: 'Corn starch', qty: 1, unit: 'spoon' },
        ],
      },
    ],
  },
  {
    id: 'tres-leches',
    name: 'Tres Leches',
    category: 'cakes',
    price: 170,
    art: 'tres-leches',
    rawSop:
      '100gm butter, sugar 50gram, vanilla 5ml, condensed milk 150gm, 75 ml milk, flour 150 gram, baking soda 1tsp, vinegar 1/2 spoon, ] 500 ml milk, 1tsp cardemom powder, 50gram sugar 100 gram condensed milk, 100 gram heavy cream',
    sections: [
      {
        title: 'Part 1 · Cake Sponge',
        items: [
          { name: 'Butter', qty: 100, unit: 'g' },
          { name: 'Sugar', qty: 50, unit: 'g' },
          { name: 'Vanilla extract', qty: 5, unit: 'ml' },
          { name: 'Condensed milk', qty: 150, unit: 'g' },
          { name: 'Milk', qty: 75, unit: 'ml' },
          { name: 'Flour', qty: 150, unit: 'g' },
          { name: 'Baking soda', qty: 1, unit: 'tsp' },
          { name: 'Vinegar', qty: 0.5, unit: 'spoon' },
        ],
      },
      {
        title: 'Part 2 · Milk Soak (Tres Leches Mix)',
        items: [
          { name: 'Milk', qty: 500, unit: 'ml' },
          { name: 'Cardamom powder', qty: 1, unit: 'tsp' },
          { name: 'Sugar', qty: 50, unit: 'g' },
          { name: 'Condensed milk', qty: 100, unit: 'g' },
          { name: 'Heavy cream', qty: 100, unit: 'g' },
        ],
      },
    ],
  },

  // Sandwiches
  {
    id: 'og-meeawshroom-melt',
    name: 'The OG Meeawshroom Melt',
    category: 'sandwiches',
    price: 180,
    art: 'mushroom-melt',
    rawSop:
      '1/2 bread loaf, caramelized onion, lettuce, mushroom boiled and roasted, 1 cheese slice, 30 gram mozzarella cheese, mayoneese, cheese spread, garlic butter',
    sections: [
      {
        title: 'Ingredients & Assembly',
        items: [
          { name: 'Bread loaf', qty: 0.5, unit: 'loaf' },
          { name: 'Caramelized onion', text: 'Layer' },
          { name: 'Lettuce', text: 'Fresh' },
          { name: 'Mushrooms', text: 'Boiled & roasted' },
          { name: 'Cheese slice', qty: 1, unit: 'slice' },
          { name: 'Mozzarella cheese', qty: 30, unit: 'g' },
          { name: 'Mayonnaise', text: 'Spread' },
          { name: 'Cheese spread', text: 'Spread' },
          { name: 'Garlic butter', text: 'For toasting' },
        ],
      },
    ],
  },
  {
    id: 'duke-chicken',
    name: 'The Duke Chicken',
    category: 'sandwiches',
    price: 220,
    art: 'duke-chicken',
    rawSop:
      '1/2 bread loaf, caramelized onion, 1 cheese slice, 20 gram mozarella, 20 gram cheddar, cheese spread, garlic, butter, sweet onion sauce, garlic spread,',
    sections: [
      {
        title: 'Ingredients & Assembly',
        items: [
          { name: 'Bread loaf', qty: 0.5, unit: 'loaf' },
          { name: 'Caramelized onion', text: 'Layer' },
          { name: 'Cheese slice', qty: 1, unit: 'slice' },
          { name: 'Mozzarella cheese', qty: 20, unit: 'g' },
          { name: 'Cheddar cheese', qty: 20, unit: 'g' },
          { name: 'Cheese spread', text: 'Spread' },
          { name: 'Garlic', text: 'Seasoning' },
          { name: 'Butter', text: 'For toasting' },
          { name: 'Sweet onion sauce', text: 'Drizzle' },
          { name: 'Garlic spread', text: 'Spread' },
        ],
      },
    ],
  },
  {
    id: 'sugar-daddy',
    name: 'Sugar Daddy',
    category: 'sandwiches',
    price: 150,
    art: 'sugar-daddy',
    rawSop: '2 slice bead, mozrella, cheddar cheese, walnuts',
    sections: [
      {
        title: 'Ingredients & Assembly',
        items: [
          { name: 'Bread', qty: 2, unit: 'slices' },
          { name: 'Mozzarella cheese', text: 'Fill generously' },
          { name: 'Cheddar cheese', text: 'Fill generously' },
          { name: 'Walnuts', text: 'Chopped' },
        ],
      },
    ],
  },
  {
    id: 'everyones-pbj-c',
    name: "Everyone's PBJ-C",
    category: 'sandwiches',
    price: 120,
    art: 'pbjc',
    rawSop: 'peanut butter, bread, jelly, cheddar & cheese slice',
    sections: [
      {
        title: 'Ingredients & Assembly',
        items: [
          { name: 'Peanut butter', text: 'Spread' },
          { name: 'Bread', text: 'As needed' },
          { name: 'Jelly', text: 'Spread' },
          { name: 'Cheddar cheese', text: 'Add layer' },
          { name: 'Cheese slice', qty: 1, unit: 'slice' },
        ],
      },
    ],
  },

  // Burger
  {
    id: 'bloody-affair',
    name: 'The Bloody Affair',
    category: 'burger',
    price: 180,
    art: 'beetroot-burger',
    rawSop:
      'Beetroot, Mushroom, onion, garlic, burger buns, breadcrumbs, oats, cheese cube, cheese slice, lettuce, mayoneese, mustard sauce',
    sections: [
      {
        title: 'Patty & Prep Ingredients',
        items: [
          { name: 'Beetroot', text: 'Patty base' },
          { name: 'Mushroom', text: 'Patty mix' },
          { name: 'Onion', text: 'Finely chopped' },
          { name: 'Garlic', text: 'Seasoning' },
          { name: 'Breadcrumbs', text: 'Binding' },
          { name: 'Oats', text: 'Binding' },
          { name: 'Cheese cube', text: 'Patty / filling' },
        ],
      },
      {
        title: 'Assembly & Sauces',
        items: [
          { name: 'Burger buns', text: 'Toasted' },
          { name: 'Cheese slice', qty: 1, unit: 'slice' },
          { name: 'Lettuce', text: 'Fresh' },
          { name: 'Mayonnaise', text: 'Spread' },
          { name: 'Mustard sauce', text: 'Drizzle' },
        ],
      },
    ],
  },
];

export function formatScaledQty(item, multiplier = 1) {
  if (item.qty === undefined || item.qty === null) {
    return item.text || '';
  }
  const scaled = item.qty * multiplier;
  const formatted = Number.isInteger(scaled)
    ? scaled.toString()
    : Number(scaled.toFixed(2)).toString();

  // Pluralize simple units smoothly
  let unit = item.unit || '';
  if (unit === 'shot' && scaled !== 1) unit = 'shots';
  else if (unit === 'shots' && scaled === 1) unit = 'shot';
  else if (unit === 'slice' && scaled !== 1) unit = 'slices';
  else if (unit === 'slices' && scaled === 1) unit = 'slice';
  else if (unit === 'spoon' && scaled !== 1 && scaled > 1) unit = 'spoons';
  else if (unit === 'scoop' && scaled !== 1) unit = 'scoops';
  else if (unit === 'loaf' && scaled > 1) unit = 'loaves';
  else if (unit === 'pcs' && scaled === 1) unit = 'pc';

  // Friendly fraction for 0.5
  const displayNum =
    formatted === '0.5' ? '½' : formatted === '1.5' ? '1½' : formatted === '2.5' ? '2½' : formatted;

  return `${displayNum} ${unit}`.trim();
}

export function getIngredientCount(item) {
  return item.sections.reduce((total, sec) => total + sec.items.length, 0);
}
