export type ProductCategory =
  | 'Signature Cakes'
  | 'Premium Cakes'
  | 'Bento Cakes'
  | 'Fruit & Fusion'
  | 'Cookies';

export type WeightOption =
  | '250g Bento'
  | '0.5 kg'
  | '1 kg'
  | '1.5 kg'
  | '2 kg'
  | 'Box of 4'
  | 'Box of 6'
  | 'Single Roll'
  | '300g Packet'
  | '500g Packet'
  | '1kg Pack';

export interface BakeryProduct {
  id: string;
  name: string;
  category: ProductCategory;
  basePriceInr: number;
  defaultWeight: WeightOption;
  availableWeights: WeightOption[];
  egglessAvailable: boolean;
  isEgglessDefault: boolean;
  shortNote: string;
  description: string;
  highlights: string[];
  image: string;
  imageFocus?: 'center' | 'bottom' | 'top';
  featuredTag?: string;
}

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  {
    id: 'classic-chocolate-cake',
    name: 'Classic Chocolate Cake',
    category: 'Signature Cakes',
    basePriceInr: 650,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Silky dark ganache drip, piped rosettes & chocolate curls',
    description:
      'Moist cocoa sponge layered with whipped dark chocolate ganache, finished with hand-piped buttercream rosettes, dark chocolate drips, and crisp cocoa nibs.',
    highlights: [
      'Rich Belgian-style cocoa sponge',
      'Custom birthday inscription included',
      '100% Eggless baked fresh to order',
    ],
    image: './images/chocolate_cake_888f2ae5.jpg',
    imageFocus: 'center',
    featuredTag: 'Bestseller',
  },
  {
    id: 'lotus-biscoff-cake',
    name: 'Lotus Biscoff Drip Cake',
    category: 'Signature Cakes',
    basePriceInr: 850,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Warm speculoos drip, caramelized biscuit crumble & cream swirls',
    description:
      'Velvety brown-sugar vanilla sponge infused with Lotus Biscoff spread, finished with a glossy caramelized drip, crunchy biscuit rim, and whole Biscoff cookies.',
    highlights: [
      'Authentic Lotus Biscoff spread',
      'Caramelized speculoos crumble base',
      'Balanced warmth and sweetness',
    ],
    image: './images/biscoff_cake_1a55e32b.jpg',
    imageFocus: 'bottom',
    featuredTag: 'House Favorite',
  },
  {
    id: 'rocher-hazelnut-cake',
    name: 'Ferrero Rocher Cake',
    category: 'Premium Cakes',
    basePriceInr: 750,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Roasted hazelnut crunch, glossy cocoa drip & golden Rocher pralines',
    description:
      'Inspired by classic luxury patisserie menus: rich chocolate hazelnut sponge layered with silky praline mousse, coated in toasted hazelnut crunch and topped with Ferrero Rocher.',
    highlights: [
      'Premium roasted hazelnut collar',
      'Belgian dark chocolate ganache drip',
      'Crowned with whole Rocher truffles',
    ],
    image: './images/justbake_rocher_cake_1796728901936.jpg',
    imageFocus: 'center',
    featuredTag: 'JustBake Hit',
  },
  {
    id: 'red-velvet-cake',
    name: 'Red Velvet Cream Cake',
    category: 'Premium Cakes',
    basePriceInr: 760,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Deep crimson cocoa sponge, cream cheese swirls & white chocolate curls',
    description:
      'Tender buttermilk-cocoa crimson sponge frosted with silky whipped cream cheese buttercream, finished with red velvet crumb detailing and delicate white chocolate curls.',
    highlights: [
      'Velvety crimson cocoa crumb',
      'Whipped cream cheese frosting',
      'Showstopper anniversary & birthday favorite',
    ],
    image: './images/justbake_red_velvet_1796728902432.jpg',
    imageFocus: 'center',
    featuredTag: 'Top Rated',
  },
  {
    id: 'rasmalai-cake',
    name: 'Royal Rasmalai Cake',
    category: 'Premium Cakes',
    basePriceInr: 740,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Saffron cardamom malai cream, rasmalai patties, pistachios & rose',
    description:
      'Celebration-grade Indian fusion cake soaked in aromatic kesar-elaichi milk, frosted in saffron malai whipped cream and adorned with soft rasmalai, green pistachios, and rose petals.',
    highlights: [
      'Real saffron & green cardamom infusion',
      '100% Eggless festive centerpiece',
      'Roasted pistachio & almond garnish',
    ],
    image: './images/justbake_rasmalai_cake_1796728902648.jpg',
    imageFocus: 'center',
    featuredTag: 'Festive Icon',
  },
  {
    id: 'pastel-floral-bento',
    name: 'Pastel Floral Bento Cake',
    category: 'Bento Cakes',
    basePriceInr: 390,
    defaultWeight: '250g Bento',
    availableWeights: ['250g Bento', '0.5 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Mini Korean lunchbox cake with pastel buttercream florals & custom text',
    description:
      'Adorable personal-sized celebration cake packed in a cream eco bento box with parchment liner and wooden fork. Hand-piped pastel blossoms and your short custom note on top.',
    highlights: [
      'Cute eco lunchbox & wooden fork included',
      'Short piped custom message included',
      'Ideal for 2–3 cake lovers',
    ],
    image: './images/bento_pastel_cake_1796728902360.jpg',
    imageFocus: 'center',
    featuredTag: 'Bento New',
  },
  {
    id: 'dark-truffle-bento',
    name: 'Dark Truffle Bento Cake',
    category: 'Bento Cakes',
    basePriceInr: 410,
    defaultWeight: '250g Bento',
    availableWeights: ['250g Bento', '0.5 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Rich mini dark chocolate truffle cake with cocoa curls & gold stars',
    description:
      'Intense double-chocolate mini bento cake nestled in parchment inside our gift lunchbox, swirled with silky ganache rosettes, shaved chocolate curls, and edible gold stars.',
    highlights: [
      'Decadent 55% dark chocolate ganache',
      'Gift-ready lunchbox presentation',
      '100% Eggless baked fresh daily',
    ],
    image: './images/bento_choco_cake_1796728902644.jpg',
    imageFocus: 'center',
    featuredTag: 'Bento New',
  },

  {
    id: 'kitkat-cake',
    name: 'KitKat Crunch Cake',
    category: 'Signature Cakes',
    basePriceInr: 790,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Crisp wafer chocolate fence with ganache peaks & KitKat chunks',
    description:
      'Decadent chocolate fudge cake wrapped in crunchy KitKat wafer bars and crowned with chocolate ganache stars and chopped wafer pieces for every chocolate lover.',
    highlights: [
      'Full KitKat wafer border',
      'Double fudge chocolate center',
      'Kid-favorite birthday centerpiece',
    ],
    image: './images/Easy_Chocolate_Kitkat_Cake_with_Border_-_Sims_Home_Kitchen_fe51576a.jpg',
    imageFocus: 'center',
  },
  {
    id: 'chocolate-truffle-cake',
    name: 'Chocolate Truffle Cake',
    category: 'Signature Cakes',
    basePriceInr: 700,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Mirror-smooth dark chocolate truffle glaze & crisp chocolate flakes',
    description:
      'Rich, fudgy dark chocolate layers enveloped in silky chocolate truffle ganache, textured with hand-curled chocolate shavings and crunchy chocolate flakes along the sides.',
    highlights: [
      'Intense 55% dark chocolate ganache',
      'Zero fondant, pure truffle finish',
      'Soft melt-in-mouth crumb',
    ],
    image: './images/chocolate_truffle_cake_8b63d0b2.jpg',
    imageFocus: 'center',
  },
  {
    id: 'black-forest-cake',
    name: 'Classic Black Forest Cake',
    category: 'Signature Cakes',
    basePriceInr: 620,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Whipped vanilla cream, juicy red cherries & dark chocolate curls',
    description:
      'Timeless dark chocolate sponge soaked lightly in cherry syrup, layered with cloud-like whipped cream and finished with generous dark chocolate shavings and whole red cherries.',
    highlights: [
      'Hand-shaved dark chocolate bark',
      'Sweet cherry compote filling',
      'Classic family favorite',
    ],
    image: './images/black_forest_cake_49cb42a1.jpg',
    imageFocus: 'center',
  },
  {
    id: 'butterscotch-cake',
    name: 'Butterscotch Praline Cake',
    category: 'Signature Cakes',
    basePriceInr: 640,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Golden caramel drip, whipped cream peaks & crunchy nut praline',
    description:
      'Caramelized brown-butter sponge layered with whipped cream and house-made golden butterscotch sauce, finished with slow caramel drips and crunchy cashew-sugar praline brittle.',
    highlights: [
      'House-made golden praline crunch',
      'Silky caramel drip finish',
      'Light, nostalgic flavor',
    ],
    image: './images/butterscotch_cake_a5aab1ff.jpg',
    imageFocus: 'center',
  },
  {
    id: 'gulab-jamun-cake',
    name: 'Gulab Jamun Cake',
    category: 'Fruit & Fusion',
    basePriceInr: 780,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Cardamom-rose sponge crowned with syrupy gulab jamuns & pistachios',
    description:
      'An Indian festive favorite: fragrant elaichi and saffron-kissed sponge layered with light malai cream, coated in roasted pistachios and almonds, and topped with soft gulab jamuns.',
    highlights: [
      '100% Eggless festive signature',
      'Fresh cardamom & pistachio crunch',
      'Ideal for family celebrations',
    ],
    image: './images/Eggless_Gulab_Jamun_Cake___Cooking_From_Heart_0189e886.jpg',
    imageFocus: 'center',
    featuredTag: 'Festive Special',
  },
  {
    id: 'mix-fruit-cake',
    name: 'Fresh Mix Fruit Cake',
    category: 'Fruit & Fusion',
    basePriceInr: 720,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Light vanilla cream topped with mango, kiwi, berries & mint',
    description:
      'Airy vanilla bean sponge layered with freshly whipped cream and seasonal fruit compote, crowned generously with ripe mango slices, kiwi, strawberries, raspberries, and blueberries.',
    highlights: [
      'Hand-sliced seasonal fresh fruits',
      'Light whipped cream frosting',
      'Crisp biscuit crumble rim',
    ],
    image: './images/download__1__33133623.jpg',
    imageFocus: 'center',
    featuredTag: 'Fresh Seasonal',
  },
  {
    id: 'blueberry-cake',
    name: 'Blueberry Swirl Cake',
    category: 'Fruit & Fusion',
    basePriceInr: 740,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Watercolor berry cream, glossy compote drip & whole blueberries',
    description:
      'Soft vanilla sponge filled with tangy house-made blueberry compote, frosted in purple-and-ivory swirled buttercream and topped with a ring of plump fresh blueberries.',
    highlights: [
      'House-simmered blueberry compote',
      'Artisanal watercolor frosting',
      'Balanced tart-sweet profile',
    ],
    image: './images/blueberry_cake_58b7801c.jpg',
    imageFocus: 'center',
  },
  {
    id: 'strawberry-cream-cake',
    name: 'Strawberry Cream Cake',
    category: 'Fruit & Fusion',
    basePriceInr: 710,
    defaultWeight: '0.5 kg',
    availableWeights: ['0.5 kg', '1 kg', '1.5 kg', '2 kg'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Blush berry buttercream, fresh sliced strawberries & cream rosettes',
    description:
      'Delicate sponge infused with fresh strawberry puree, wrapped in blush pink cream adorned with sliced berries and topped with whipped cream peaks and whole ripe strawberries.',
    highlights: [
      'Real strawberry compote layers',
      'Fresh berry crown',
      'Soft pastel celebration look',
    ],
    image: './images/download_d25bf83e.jpg',
    imageFocus: 'center',
  },
  {
    id: 'cookie-butter',
    name: 'Butter Cookies',
    category: 'Cookies',
    basePriceInr: 180,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Rich, melt-in-mouth traditional bakery butter cookies (₹180 / 300g packet)',
    description:
      'Golden-baked classic butter cookies made with pure rich butter and fine flour, offering a delicate melt-in-mouth crumb for tea time. Priced at ₹180 for 300g packet.',
    highlights: ['Pure rich butter', 'Traditional home recipe', 'Fresh 300g packet (₹180)'],
    image: './images/1_b42ef36d.jpeg',
    imageFocus: 'center',
    featuredTag: 'Tea Time',
  },
  {
    id: 'cookie-ajwain',
    name: 'Ajwain Cookies',
    category: 'Cookies',
    basePriceInr: 160,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Salty-sweet crisp cookies infused with carom seeds (₹160 / 300g packet)',
    description:
      'Crunchy golden bakery cookies spiced with roasted ajwain (carom seeds) for a flavorful traditional digestive tea-time crunch. Priced at ₹160 for 300g packet.',
    highlights: ['Roasted ajwain infusion', 'Perfect salty-sweet balance', 'Fresh 300g packet (₹160)'],
    image: './images/2_3cf03471.jpeg',
    imageFocus: 'center',
    featuredTag: 'Digestive',
  },
  {
    id: 'cookie-chocolate',
    name: 'Chocolate Cookies',
    category: 'Cookies',
    basePriceInr: 210,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Rich cocoa infusion loaded with chocolate chunks (₹210 / 300g packet)',
    description:
      'Crisp and chocolaty home-baked cookies loaded with premium cocoa powder and chocolate chunks for intense chocolate gratification. Priced at ₹210 for 300g packet.',
    highlights: ['Premium cocoa powder', 'Rich chocolate crunch', 'Fresh 300g packet (₹210)'],
    image: './images/3_86b6a637.jpeg',
    imageFocus: 'center',
    featuredTag: 'Choco Hit',
  },
  {
    id: 'cookie-nankhatai',
    name: 'Nankhatai Cookies',
    category: 'Cookies',
    basePriceInr: 190,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Traditional Indian shortbread topped with pistachios & rose (₹190 / 300g packet)',
    description:
      'Melt-in-your-mouth traditional Indian shortbread biscuits scented with cardamom and garnished with crushed green pistachios and dried rose petals. Priced at ₹190 for 300g packet.',
    highlights: ['Traditional Indian shortbread', 'Cardamom & pistachio garnish', 'Fresh 300g packet (₹190)'],
    image: './images/4_dd9025a4.jpeg',
    imageFocus: 'center',
    featuredTag: 'Traditional',
  },
  {
    id: 'cookie-ragi',
    name: 'Ragi Cookies',
    category: 'Cookies',
    basePriceInr: 210,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Nutritious finger millet cookies with almond crunch (₹210 / 300g packet)',
    description:
      'Wholesome finger millet (ragi) cookies baked with whole wheat, jaggery notes, and crunchy almond bits for a healthy snack. Priced at ₹210 for 300g packet.',
    highlights: ['Nutritious finger millet', 'Almond crunch topping', 'Fresh 300g packet (₹210)'],
    image: './images/5_a36df640.jpeg',
    imageFocus: 'center',
    featuredTag: 'Healthy',
  },
  {
    id: 'cookie-choco-chip',
    name: 'Choco Chips Cookies',
    category: 'Cookies',
    basePriceInr: 220,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Golden bakery cookies packed with dark chocolate chips (₹220 / 300g packet)',
    description:
      'Golden buttery cookies packed generously with rich chocolate chips and chunks baked to crispy golden perfection. Priced at ₹220 for 300g packet.',
    highlights: ['Loaded with chocolate chips', 'Golden buttery base', 'Fresh 300g packet (₹220)'],
    image: './images/6_d9679e9a.jpeg',
    imageFocus: 'center',
    featuredTag: 'Bestseller',
  },
  {
    id: 'cookie-kaju-pista',
    name: 'Kaju Pista Cookies',
    category: 'Cookies',
    basePriceInr: 260,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Rich butter cookies studded with cashews & pistachios (₹260 / 300g packet)',
    description:
      'Celebration-grade nutty cookies loaded with crushed royal cashews (kaju) and green pistachios (pista) in every bite. Priced at ₹260 for 300g packet.',
    highlights: ['Loaded with cashews & pistachios', 'Premium nutty flavor', 'Fresh 300g packet (₹260)'],
    image: './images/7_739314d0.jpeg',
    imageFocus: 'center',
    featuredTag: 'Royal Nutty',
  },
  {
    id: 'cookie-oats-berries',
    name: 'Oats and Berries Cookies',
    category: 'Cookies',
    basePriceInr: 240,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Hearty rolled oats cookies with sweet-tart dried berries (₹240 / 300g packet)',
    description:
      'Hearty rolled oats cookies studded with sweet-tart dried berries and dark chocolate nibs for a deliciously chewy texture. Priced at ₹240 for 300g packet.',
    highlights: ['Whole rolled oats', 'Tart dried berries', 'Fresh 300g packet (₹240)'],
    image: './images/8_89ff30c2.jpeg',
    imageFocus: 'center',
    featuredTag: 'Wholesome',
  },
  {
    id: 'cookie-jeera',
    name: 'Jeera Cookies',
    category: 'Cookies',
    basePriceInr: 160,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Crisp golden cookies spiced with toasted cumin seeds (₹160 / 300g packet)',
    description:
      'Light and crispy butter biscuits spiced with toasted cumin seeds (jeera) for a classic savory-sweet snack. Priced at ₹160 for 300g packet.',
    highlights: ['Toasted cumin seed aroma', 'Light crisp texture', 'Fresh 300g packet (₹160)'],
    image: './images/9_fe7a8718.jpeg',
    imageFocus: 'center',
    featuredTag: 'Classic',
  },
  {
    id: 'cookie-badam',
    name: 'Badam Cookies',
    category: 'Cookies',
    basePriceInr: 240,
    defaultWeight: '300g Packet',
    availableWeights: ['300g Packet', '500g Packet', '1kg Pack'],
    egglessAvailable: true,
    isEgglessDefault: true,
    shortNote: 'Crisp almond cookies crowned with sliced roasted almonds (₹240 / 300g packet)',
    description:
      'Delicious almond cookies baked with butter and crushed almonds, crowned with sliced roasted almonds on top. Priced at ₹240 for 300g packet.',
    highlights: ['Real almond infusion', 'Sliced almond topping', 'Fresh 300g packet (₹240)'],
    image: './images/10_1e07ae14.jpeg',
    imageFocus: 'center',
    featuredTag: 'Almond Rich',
  },
];
