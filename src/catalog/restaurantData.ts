export const MENU_CATEGORIES = [
  'All',
  'Nepali Specials',
  'Starters',
  'Main Course',
  'Wood-Fired Pizza',
  'Desserts & Drinks',
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];
export type DishCategory = Exclude<MenuCategory, 'All'>;
export type DietaryTag = 'Veg' | 'Spicy' | "Chef's Special";

export interface MenuItem {
  id: string;
  name: string;
  category: DishCategory;
  dietaryTag: DietaryTag;
  description: string;
  /** Base price in Nepali Rupees (NPR) */
  price: number;
  rating: number;
  reviewCount: number;
  prepTime: string;
  calories: string;
  ingredients: string[];
  chefNote: string;
  image: string;
  imageAlt: string;
  /** Optional phonetic & regional search keywords for instant auto-suggestions */
  searchKeywords?: string[];
  /** Controlled from Admin Menu Manager (defaults to true) */
  available?: boolean;
  /** Optional custom table guarantee prep time in minutes (defaults to rule/5 min) */
  timerMinutes?: number;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
  ctaLabel: string;
  actionType: 'scroll-menu' | 'toast-reservation' | 'toast-catering';
  iconName: 'delivery' | 'reservation' | 'catering';
}

export interface DishComment {
  id: string;
  dishId: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface GuestReview {
  id: string;
  name: string;
  role: string;
  visitContext: string;
  rating: number;
  quote: string;
  dishOrdered: string;
}

export const INITIAL_DISH_COMMENTS: Record<string, DishComment[]> = {
  'nepali-jhol-momo': [
    {
      id: 'dc-momo-1',
      dishId: 'nepali-jhol-momo',
      author: 'Sujan Thapa',
      rating: 5,
      comment:
        'Proper Kathmandu jhol achar with roasted sesame and timur tang—the dumplings arrive piping hot and juicy.',
      createdAt: 'Yesterday',
    },
    {
      id: 'dc-momo-2',
      dishId: 'nepali-jhol-momo',
      author: 'Anisha Karki',
      rating: 5,
      comment:
        'Thin handmade wrappers and generous spiced filling. Easily the best Jhol Mo:Mo in town!',
      createdAt: '3 days ago',
    },
  ],
  'nepali-street-chowmein': [
    {
      id: 'dc-chowmein-1',
      dishId: 'nepali-street-chowmein',
      author: 'Bikash Gurung',
      rating: 5,
      comment:
        'Real smoky wok-hei flavor just like New Road street chowmein, and the red tomato chili achar on the side hits hard.',
      createdAt: '2 days ago',
    },
  ],
  'tibetan-spicy-laphing': [
    {
      id: 'dc-laphing-1',
      dishId: 'tibetan-spicy-laphing',
      author: 'Pema Lama',
      rating: 5,
      comment:
        'Boudha-level authenticity! Silky mung bean rolls packed with crunchy Wai Wai crumble and bold Sichuan chili-garlic oil.',
      createdAt: 'Yesterday',
    },
  ],
  'wai-wai-sadeko': [
    {
      id: 'dc-waiwai-1',
      dishId: 'wai-wai-sadeko',
      author: 'Rohan Maharjan',
      rating: 5,
      comment:
        'Super crunchy, zesty fresh lime, roasted peanuts, and spicy green chilies—the ultimate evening snack with friends.',
      createdAt: '4 days ago',
    },
  ],
  'nepali-charcoal-sekuwa': [
    {
      id: 'dc-sekuwa-1',
      dishId: 'nepali-charcoal-sekuwa',
      author: 'Dipesh Shrestha',
      rating: 5,
      comment:
        'Smoky coal-charred crust with tender juicy centers. Paired with crisp chiura and mula ko achar, nothing beats it.',
      createdAt: '2 days ago',
    },
  ],
  'royal-thakali-khana': [
    {
      id: 'dc-thakali-1',
      dishId: 'royal-thakali-khana',
      author: 'Nirmala Adhikari',
      rating: 5,
      comment:
        'Jimbu-tempered kalo dal with melted ghee over fluffy basmati rice—feels just like dining in Mustang.',
      createdAt: '3 days ago',
    },
  ],
  'burrata-sourdough': [
    {
      id: 'dc-burrata-1',
      dishId: 'burrata-sourdough',
      author: 'Hannah K.',
      rating: 5,
      comment:
        'The sourdough arrived still crackly warm and the basil oil with sweet blistered tomatoes is balanced to perfection.',
      createdAt: '2 days ago',
    },
    {
      id: 'dc-burrata-2',
      dishId: 'burrata-sourdough',
      author: 'Marcus V.',
      rating: 5,
      comment:
        'Best starter on the menu. Creamiest burrata in town and generous enough for two to share.',
      createdAt: '5 days ago',
    },
  ],
  'calabrian-diavola-pizza': [
    {
      id: 'dc-diavola-1',
      dishId: 'calabrian-diavola-pizza',
      author: 'Elena R.',
      rating: 5,
      comment:
        'Leopard-spotted crust stayed airy and crisp even after delivery. That wildflower hot honey with the spicy salami cups is addictive.',
      createdAt: 'Yesterday',
    },
    {
      id: 'dc-diavola-2',
      dishId: 'calabrian-diavola-pizza',
      author: 'Samir P.',
      rating: 5,
      comment:
        'Ordered twice this week already—perfect char and genuine heat without overpowering the San Marzano sauce.',
      createdAt: '4 days ago',
    },
  ],
  'saffron-scallop-risotto': [
    {
      id: 'dc-risotto-1',
      dishId: 'saffron-scallop-risotto',
      author: 'Claire D.',
      rating: 5,
      comment:
        'Scallops had a golden caramel crust and tender center. The Kashmiri saffron aroma hits as soon as it reaches the table.',
      createdAt: '3 days ago',
    },
    {
      id: 'dc-risotto-2',
      dishId: 'saffron-scallop-risotto',
      author: 'Jordan T.',
      rating: 5,
      comment:
        'Rich without feeling heavy—the Meyer lemon zest lifts every spoonful.',
      createdAt: '1 week ago',
    },
  ],
  'rosemary-lamb-chops': [
    {
      id: 'dc-lamb-1',
      dishId: 'rosemary-lamb-chops',
      author: 'Tariq A.',
      rating: 5,
      comment:
        'Cooked an exact medium-rare over oak embers. The smoked eggplant puree underneath pairs brilliantly with the rosemary crust.',
      createdAt: '2 days ago',
    },
    {
      id: 'dc-lamb-2',
      dishId: 'rosemary-lamb-chops',
      author: 'Nadia S.',
      rating: 4,
      comment:
        'Incredible smoky flavor and tender chops; the blistered shishito peppers had a great mild kick.',
      createdAt: '6 days ago',
    },
  ],
  'hearth-mezze-board': [
    {
      id: 'dc-mezze-1',
      dishId: 'hearth-mezze-board',
      author: 'Owen L.',
      rating: 5,
      comment:
        'Roasting the whole garlic confit right on the flatbread is genius. Our table wiped the saffron oil bowl clean.',
      createdAt: '3 days ago',
    },
  ],
  'espresso-tiramisu': [
    {
      id: 'dc-tiramisu-1',
      dishId: 'espresso-tiramisu',
      author: 'Sofia M.',
      rating: 5,
      comment:
        'Light, cloud-like mascarpone with bold real espresso—not overly sugary. Pairing it with the cold brew glass is a dream.',
      createdAt: 'Yesterday',
    },
  ],
};

export const HERO_IMAGE = {
  src: './src/assets/images/hero_hearth_feast_1797395929485.jpg',
  alt: 'Artisanal wood-fired flatbread, roasted heirloom tomatoes, saffron olive oil, and warm sourdough bread arranged on a rustic stone dining table',
};

export const SERVICES: ServiceOffering[] = [
  {
    id: 'delivery',
    number: '01',
    title: 'Express Doorstep Delivery',
    description:
      'Real-time order tracking from our open hearth straight to your table. Insulated stone-warm carriers keep crusts crisp and jhol steaming within 30 minutes.',
    highlight: 'Avg. 24 min local arrival',
    ctaLabel: 'Browse delivery menu',
    actionType: 'scroll-menu',
    iconName: 'delivery',
  },
  {
    id: 'reservation',
    number: '02',
    title: 'Instant Table Reservation',
    description:
      'Book poolside, garden, stage-side, or hearth-counter seats in seconds with zero wait time. Pick your exact time slot and receive instant table confirmation.',
    highlight: 'Live floor availability',
    ctaLabel: 'Select your table',
    actionType: 'toast-reservation',
    iconName: 'reservation',
  },
  {
    id: 'catering',
    number: '03',
    title: 'Custom Catering & Events',
    description:
      'Curated wood-fired platters, live mo:mo stations, and tailored bulk ordering for studio lunches, family milestones, and evening gatherings.',
    highlight: 'Groups from 12 to 150 guests',
    ctaLabel: 'Plan catering & events',
    actionType: 'toast-catering',
    iconName: 'catering',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Authentic Nepali Specials (All priced in NPR)
  {
    id: 'nepali-jhol-momo',
    name: 'Steamed & Jhol Mo:Mo',
    category: 'Nepali Specials',
    dietaryTag: "Chef's Special",
    description:
      'Ten hand-pleated Kathmandu-style juicy dumplings bathed in warm roasted sesame-tomato jhol achar, finished with fresh coriander and aromatic chili oil.',
    price: 320,
    rating: 4.9,
    reviewCount: 684,
    prepTime: '14 mins',
    calories: '480 kcal',
    ingredients: [
      'Hand-rolled thin wheat dumpling wrappers',
      'Spiced minced chicken or veg timur filling',
      'Roasted sesame, soybean & tomato jhol achar',
      'Himalayan timur (Sichuan pepper) & ginger',
      'Fresh cilantro & toasted chili oil drizzle',
    ],
    chefNote: 'Served steaming in our signature slow-simmered jhol broth—Kathmandu comfort at its finest.',
    image: './src/assets/images/nepali_jhol_momo_1797566039666.jpg',
    imageAlt:
      'Authentic Nepali steamed mo:mo dumplings arranged in a dark ceramic bowl filled with rich golden roasted sesame-tomato jhol achar, cilantro, and chili oil',
    searchKeywords: ['momo', 'mo:mo', 'dumpling', 'jhol momo', 'steam momo', 'nepali', 'kathmandu'],
  },
  {
    id: 'nepali-street-chowmein',
    name: 'Kathmandu Street-Style Chowmein',
    category: 'Nepali Specials',
    dietaryTag: 'Spicy',
    description:
      'High-flame wok-tossed Himalayan noodles with charred cabbage, sweet carrots, spiced chicken strips, spring onions, and fiery house tomato-chili achar.',
    price: 290,
    rating: 4.8,
    reviewCount: 512,
    prepTime: '12 mins',
    calories: '590 kcal',
    ingredients: [
      'Springy Nepali egg noodles',
      'Smoky wok-seared spiced chicken strips',
      'Crisp shredded cabbage, carrots & bell peppers',
      'Dark soy, toasted cumin & timur spice blend',
      'Fresh lime wedge & red chili-tomato achar',
    ],
    chefNote: 'Flash-fried in seasoned cast-iron woks for authentic smoky Kathmandu street flavor.',
    image: './src/assets/images/nepali_street_chowmein_1797566040827.jpg',
    imageAlt:
      'Smoky Kathmandu street-style Nepali chicken chowmein stir-fried noodles on a warm ceramic plate with lime wedge and spicy red tomato achar',
    searchKeywords: ['chowmein', 'chowmine', 'chaumin', 'noodles', 'nepali', 'street food', 'stir fry'],
  },
  {
    id: 'tibetan-spicy-laphing',
    name: 'Spicy Cold Tibetan Laphing',
    category: 'Nepali Specials',
    dietaryTag: 'Spicy',
    description:
      'Silky chilled mung-bean starch noodle rolls stuffed with crunchy Wai Wai & spiced soy crumble, drenched in crimson Sichuan chili-garlic oil and tangy soy vinegar.',
    price: 240,
    rating: 4.9,
    reviewCount: 438,
    prepTime: '8 mins',
    calories: '360 kcal',
    ingredients: [
      'House-steamed yellow mung-bean starch sheets',
      'Crunchy crushed Wai Wai & seasoned soy crumble',
      'Infused Sichuan red chili-garlic oil',
      'Aged black vinegar & garlic-ginger soy jhol',
      'Chopped fresh coriander & toasted sesame',
    ],
    chefNote: 'Inspired by Boudhanath lanes—refreshingly cold, silky, crunchy, and addictively spicy.',
    image: './src/assets/images/tibetan_spicy_laphing_1797566040615.jpg',
    imageAlt:
      'Spicy cold Tibetan Nepali yellow laphing rolls stuffed with crunchy noodle crumble and drenched in crimson chili-garlic oil and fresh cilantro',
    searchKeywords: ['laphing', 'lafing', 'cold noodles', 'boudha', 'tibetan', 'spicy', 'nepali'],
  },
  {
    id: 'wai-wai-sadeko',
    name: 'Crunchy Wai Wai Sadeko',
    category: 'Nepali Specials',
    dietaryTag: 'Veg',
    description:
      'Nepal’s beloved crispy spiced noodle chaat tossed fresh to order with roasted peanuts, ruby tomatoes, red onion, green chili, mustard oil, and fresh lime.',
    price: 195,
    rating: 4.8,
    reviewCount: 391,
    prepTime: '6 mins',
    calories: '340 kcal',
    ingredients: [
      'Crunchy golden Wai Wai brown noodles',
      'Roasted salted peanuts & diced heirloom tomatoes',
      'Finely chopped purple red onion & green chili',
      'Cold-pressed mustard oil & roasted cumin spice',
      'Fresh coriander leaves & zesty green lime wedge',
    ],
    chefNote: 'Tossed moments before serving so every single bite stays loud, crisp, and tangy.',
    image: './src/assets/images/wai_wai_sadeko_1797566042526.jpg',
    imageAlt:
      'Nepali Wai Wai Sadeko crispy spiced noodle chaat in a dark stoneware bowl with roasted peanuts, diced tomatoes, red onions, green chili, and lime wedge',
    searchKeywords: ['wai wai', 'waiwai', 'sadeko', 'chatpate', 'chaat', 'crunchy', 'snack', 'nepali'],
  },
  {
    id: 'nepali-charcoal-sekuwa',
    name: 'Charcoal-Grilled Mustang Sekuwa',
    category: 'Nepali Specials',
    dietaryTag: 'Spicy',
    description:
      'Wood-ember charred tender meat skewers marinated in Himalayan jimbu, ginger-garlic, and timur, plated with puffed chiura, pickled radish, and tomato achar.',
    price: 540,
    rating: 4.9,
    reviewCount: 347,
    prepTime: '18 mins',
    calories: '620 kcal',
    ingredients: [
      '24-hour spiced charcoal-grilled meat skewers',
      'Himalayan jimbu herb, cumin & smoked chili rub',
      'Crisp traditional beaten rice (chiura)',
      'Tangy mustard-seed radish pickle (mula ko achar)',
      'Fire-roasted tomato timur chutney & green chilies',
    ],
    chefNote: 'Seared directly over white-oak embers in our open hearth for deep smoky aroma.',
    image: './src/assets/images/nepali_charcoal_sekuwa_1797566042222.jpg',
    imageAlt:
      'Nepali charcoal-grilled Mustang sekuwa skewers on a dark slate platter with puffed chiura, yellow radish pickle, tomato chutney, and glowing hearth embers',
    searchKeywords: ['sekuwa', 'sekwa', 'bbq', 'grill', 'chiura', 'mustang', 'nepali', 'skewer'],
  },
  {
    id: 'royal-thakali-khana',
    name: 'Royal Thakali Khana Set',
    category: 'Nepali Specials',
    dietaryTag: "Chef's Special",
    description:
      'Complete hammered brass-thali Himalayan feast with steamed basmati rice, jimbu-tempered black kalo dal, rich chicken curry, sautéed rayo saag, ghee, and papad.',
    price: 690,
    rating: 5.0,
    reviewCount: 465,
    prepTime: '20 mins',
    calories: '790 kcal',
    ingredients: [
      'Fragrant steamed basmati rice & clarified ghee',
      'Slow-simmered kalo dal tempered with Mustang jimbu',
      'Homestyle spiced Nepali chicken curry (or veg tarkari)',
      'Garlic-sautéed rayo ko saag & spicy potato achar',
      'Crispy papadum, cucumber-radish salad & sweet dahi',
    ],
    chefNote: 'Served in gleaming traditional brassware with unlimited warmth and authentic Mustang spices.',
    image: './src/assets/images/royal_thakali_khana_1797566044961.jpg',
    imageAlt:
      'Authentic Royal Nepali Thakali Khana Set served on a hammered brass thali with steamed rice, ghee spoon, black kalo dal, chicken curry, rayo saag, and papadum',
    searchKeywords: ['thakali', 'khana', 'dal bhat', 'thali', 'rice', 'curry', 'nepali', 'mustang'],
  },

  // Wood-Fired Hearth Classics (Converted cleanly to NPR)
  {
    id: 'burrata-sourdough',
    name: 'Heirloom Burrata & Charred Sourdough',
    category: 'Starters',
    dietaryTag: 'Veg',
    description:
      'Hand-pulled Puglia burrata over oak-charred country sourdough with blistered heirloom tomatoes, emerald basil oil, and toasted pine nuts.',
    price: 1450,
    rating: 4.9,
    reviewCount: 318,
    prepTime: '12 mins',
    calories: '420 kcal',
    ingredients: [
      'Creamy artisanal burrata',
      '48-hour fermented sourdough',
      'Blistered heirloom tomatoes',
      'Cold-pressed basil oil & flaky sea salt',
      'Toasted Mediterranean pine nuts',
    ],
    chefNote: 'Served warm from the hearth so the burrata melts gently into the crisp crust.',
    image: './src/assets/images/dish_burrata_starter_1797395929074.jpg',
    imageAlt: 'Creamy torn burrata over charred sourdough toast with colorful heirloom tomatoes and emerald basil oil',
    searchKeywords: ['burrata', 'sourdough', 'cheese', 'starter', 'tomato', 'veg'],
  },
  {
    id: 'calabrian-diavola-pizza',
    name: 'Calabrian Chili & Hot Honey Diavola',
    category: 'Wood-Fired Pizza',
    dietaryTag: 'Spicy',
    description:
      '72-hour naturally leavened dough baked at 850°F with San Marzano tomatoes, fior di latte, crisp spicy salami cups, basil, and wildflower hot honey.',
    price: 1850,
    rating: 4.9,
    reviewCount: 542,
    prepTime: '15 mins',
    calories: '780 kcal',
    ingredients: [
      '72-hour cold-fermented sourdough crust',
      'Crushed San Marzano D.O.P. tomatoes',
      'Fresh fior di latte mozzarella',
      'Calabrian chili cupped salami',
      'House-infused wildflower hot honey & basil',
    ],
    chefNote: 'Our most ordered wood-fired pie—charred, airy cornicione with sweet-heat balance.',
    image: './src/assets/images/dish_woodfired_pizza_1797395932194.jpg',
    imageAlt: 'Wood-fired Neapolitan pizza with blistered crust, melted mozzarella, spicy salami cups, fresh basil, and hot honey drizzle on a wooden peel',
    searchKeywords: ['pizza', 'diavola', 'pepperoni', 'salami', 'hot honey', 'wood-fired'],
  },
  {
    id: 'saffron-scallop-risotto',
    name: 'Saffron Pan-Seared Scallop Risotto',
    category: 'Main Course',
    dietaryTag: "Chef's Special",
    description:
      'Carnaroli rice slow-simmered in Kashmiri saffron broth, crowned with three caramelized sea scallops, Meyer lemon zest, and browned herb butter.',
    price: 2450,
    rating: 4.9,
    reviewCount: 274,
    prepTime: '22 mins',
    calories: '640 kcal',
    ingredients: [
      'Aged Acquerello Carnaroli rice',
      'Hand-steeped Kashmiri saffron threads',
      'Dry-packed caramelized sea scallops',
      'Browned cultured butter & micro-herbs',
      'Fresh Meyer lemon zest',
    ],
    chefNote: 'Finished to order in small copper pans for a glossy, al-onda texture.',
    image: './src/assets/images/dish_saffron_risotto_1797395929360.jpg',
    imageAlt: 'Golden saffron risotto topped with three golden pan-seared sea scallops and fresh micro-herbs in a dark ceramic bowl',
    searchKeywords: ['risotto', 'saffron', 'scallop', 'seafood', 'rice', 'main'],
  },
  {
    id: 'rosemary-lamb-chops',
    name: 'Charcoal Rosemary & Garlic Lamb Chops',
    category: 'Main Course',
    dietaryTag: 'Spicy',
    description:
      'Prime pasture-raised lamb chops seared over white-oak embers, plated over smoky charred eggplant puree with blistered shishito peppers and fresh mint.',
    price: 2850,
    rating: 4.8,
    reviewCount: 219,
    prepTime: '24 mins',
    calories: '710 kcal',
    ingredients: [
      'Pasture-raised double-cut lamb chops',
      'Crushed rosemary, garlic & chili rub',
      'Wood-smoked baba ganoush eggplant puree',
      'Blistered shishito peppers',
      'Garden mint & finishing olive oil',
    ],
    chefNote: 'Rested over fresh rosemary branches before slicing for aromatic warmth.',
    image: './src/assets/images/dish_herb_lamb_1797395931306.jpg',
    imageAlt: 'Charcoal-grilled rosemary lamb chops sliced medium-rare over smoked eggplant puree with charred shishito peppers on a stone plate',
    searchKeywords: ['lamb', 'chops', 'rosemary', 'charcoal', 'grill', 'meat'],
  },
  {
    id: 'hearth-mezze-board',
    name: 'Wood-Roasted Hearth Tasting Flatbread',
    category: 'Starters',
    dietaryTag: "Chef's Special",
    description:
      'Blistered hearth flatbread topped with roasted whole garlic confit, sweet heirloom tomatoes, saffron dipping oil, marinated olives, and charred lemon.',
    price: 1650,
    rating: 4.9,
    reviewCount: 198,
    prepTime: '14 mins',
    calories: '560 kcal',
    ingredients: [
      'Wood-fired sourdough flatbread',
      'Slow-roasted whole garlic confit',
      'Heirloom tomatoes & garden basil',
      'Saffron-infused cold-pressed olive oil',
      'Castelvetrano olives & charred lemon',
    ],
    chefNote: 'Built for sharing across the table—featured as our signature hearth opening course.',
    image: './src/assets/images/hero_hearth_feast_1797395929485.jpg',
    imageAlt: 'Blistered wood-fired sourdough flatbread with roasted garlic, heirloom tomatoes, saffron olive oil, and marinated olives',
    searchKeywords: ['flatbread', 'mezze', 'garlic', 'bread', 'starter', 'sharing'],
  },
  {
    id: 'espresso-tiramisu',
    name: 'Espresso Mascarpone Tiramisu & Cold Brew',
    category: 'Desserts & Drinks',
    dietaryTag: 'Veg',
    description:
      'Savoiardi sponge soaked in single-origin espresso, layered with whipped Lombardy mascarpone, Valrhona dark cocoa, and paired with chilled cold brew.',
    price: 950,
    rating: 4.9,
    reviewCount: 406,
    prepTime: '8 mins',
    calories: '490 kcal',
    ingredients: [
      'House-baked savoiardi ladyfingers',
      'Double-shot single-origin espresso',
      'Whipped Lombardy mascarpone cream',
      '70% Valrhona cocoa & shaved dark chocolate',
      '18-hour steeped iced espresso cold brew',
    ],
    chefNote: 'Prepared chilled every morning in small trays—rich, airy, and never overly sweet.',
    image: './src/assets/images/dish_espresso_tiramisu_1797395931615.jpg',
    imageAlt: 'Layered espresso mascarpone tiramisu dusted with dark cocoa powder and chocolate curls beside a glass of iced cold brew coffee',
    searchKeywords: ['tiramisu', 'coffee', 'espresso', 'cold brew', 'dessert', 'sweet'],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Delivery or a Table',
    description:
      'Explore Nepali classics & wood-fired dishes in NPR, customize spice notes, or lock in a patio table in two taps.',
  },
  {
    step: '02',
    title: 'Watch Live Hearth Updates',
    description:
      'Follow real-time kitchen milestones from hand-pleated mo:mo steaming and wood-fire sear to sealed courier handoff.',
  },
  {
    step: '03',
    title: 'Savor Hot or Arrive Seated',
    description:
      'Enjoy doorstep delivery in stone-warm carriers within 30 minutes—or walk straight to your prepared table.',
  },
];

export const KITCHEN_STANDARDS = [
  {
    metric: 'Grade A+',
    label: 'Open-Kitchen Hygiene',
    detail: 'Hourly temperature logs, allergen-segregated prep stations, and tamper-sealed eco packaging.',
  },
  {
    metric: 'Live ETA',
    label: 'Kitchen-to-Door Tracking',
    detail: 'Real-time hearth firing updates and courier GPS accuracy down to the minute.',
  },
  {
    metric: '15% Off',
    label: 'Free Member Perks',
    detail: 'Priority Friday seating, complimentary starter on your third order, and live NPR ⇄ USD checkout conversion.',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'review-maya',
    name: 'Maya Lindholm',
    role: 'Principal Architect',
    visitContext: 'Friday 7:30 PM Patio Reservation',
    rating: 5,
    quote:
      'We booked a table for four ten minutes before leaving the studio and walked right into our patio seats with zero wait. The saffron scallop risotto and jhol mo:mo arrived piping hot.',
    dishOrdered: 'Saffron Pan-Seared Scallop Risotto',
  },
  {
    id: 'review-devon',
    name: 'Devon Brooks',
    role: 'Operations Director, Northline Studio',
    visitContext: 'Team Catering for 28 Guests',
    rating: 5,
    quote:
      'Saffron & Hearth handled our quarterly lunch with wood-fired platters, steamed mo:mo, and clearly labeled vegetarian boards. Everything arrived 5 minutes early and stayed crisp through the last bite.',
    dishOrdered: 'Calabrian Chili & Hot Honey Diavola',
  },
  {
    id: 'review-priya',
    name: 'Dr. Priya Nair',
    role: 'Pediatrician',
    visitContext: 'Weeknight Express Delivery · 24 mins',
    rating: 4,
    quote:
      'After a late hospital shift, getting steaming Jhol Mo:Mo, crunchy Wai Wai Sadeko, and espresso tiramisu delivered in 24 minutes with live kitchen updates feels unreal.',
    dishOrdered: 'Steamed & Jhol Mo:Mo',
  },
];
