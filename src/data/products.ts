import type { CategoryInfo, Product } from '../types/product';

/**
 * STORE CONFIGURATION
 * Centralized constants so delivery rates, phone numbers, and future integrations
 * (e.g. Urdu/RTL localization, payment gateways, ERP inventory sync) can be updated in one place.
 */
export const STORE_CONFIG = {
  brandName: 'Mastertech',
  subBrandName: 'Cheetah',
  manufacturer: 'Siddiq Electric Industry',
  foundedYear: 1973,
  tagline: 'Quality | Trust | Your Choice',
  scriptTagline: 'Built for a Better Tomorrow',
  heroHeadline: 'Customer Satisfaction Is Our Identity',
  primaryPhoneDisplay: '+92 323 2777786',
  primaryPhoneRaw: '923232777786',
  secondaryPhoneDisplay: '+92 333 4005907',
  secondaryPhoneRaw: '923334005907',
  /**
   * Configurable flat delivery fee in PKR for Cash on Delivery orders.
   * TODO: Replace with city/weight-based courier calculation when backend is connected.
   */
  flatDeliveryFeePKR: 250,
  expectedDeliveryWindow: '3–5 working days across Pakistan',
  currencySymbol: 'Rs.',
  /**
   * EXTENSION POINT: Localization (Urdu / RTL)
   * Default locale config prepared for future `ur-PK` RTL dictionary switching.
   */
  defaultLocale: 'en-PK' as const,
};

export const PAKISTAN_PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Islamabad Capital Territory',
  'Azad Jammu & Kashmir',
  'Gilgit-Baltistan',
] as const;

export const PAKISTAN_CITIES: { city: string; province: string }[] = [
  { city: 'Lahore', province: 'Punjab' },
  { city: 'Karachi', province: 'Sindh' },
  { city: 'Islamabad', province: 'Islamabad Capital Territory' },
  { city: 'Rawalpindi', province: 'Punjab' },
  { city: 'Faisalabad', province: 'Punjab' },
  { city: 'Multan', province: 'Punjab' },
  { city: 'Gujranwala', province: 'Punjab' },
  { city: 'Sialkot', province: 'Punjab' },
  { city: 'Peshawar', province: 'Khyber Pakhtunkhwa' },
  { city: 'Quetta', province: 'Balochistan' },
  { city: 'Hyderabad', province: 'Sindh' },
  { city: 'Bahawalpur', province: 'Punjab' },
  { city: 'Sargodha', province: 'Punjab' },
  { city: 'Gujrat', province: 'Punjab' },
  { city: 'Sukkur', province: 'Sindh' },
  { city: 'Abbottabad', province: 'Khyber Pakhtunkhwa' },
  { city: 'Mardan', province: 'Khyber Pakhtunkhwa' },
  { city: 'Sheikhupura', province: 'Punjab' },
  { city: 'Sahiwal', province: 'Punjab' },
  { city: 'Mirpur (AJK)', province: 'Azad Jammu & Kashmir' },
  { city: 'Muzaffarabad', province: 'Azad Jammu & Kashmir' },
  { city: 'Gilgit', province: 'Gilgit-Baltistan' },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'insect-killers',
    name: 'Insect Killers',
    shortName: 'Insect Killers',
    tagline: 'UV Attraction · Instant Electric Grid',
    description:
      'Plug-in and standing Cheetah electric insect mosquito lamps built for clean, chemical-free protection at home.',
    posterSrc: '/assets/aistudio/Mastertech_Cheetah_Insect_Killer_Poster_ae9b2fef.png',
    visualKind: 'insect-plugin',
  },
  {
    slug: 'led-bulbs',
    name: 'SMD LED Bulbs',
    shortName: 'LED Bulbs',
    tagline: 'Energy Saving · 5 Vivid Colors',
    description:
      'Durable, bright Cheetah SMD energy saving bulbs with reliable base fit in Green, Golden, White, Purple/Blue, and Redish/Pink.',
    posterSrc: '/assets/aistudio/Mastertech_Cheetah_LED_Bulb_Advertisement_20d30cbd.png',
    visualKind: 'bulb-color',
  },
];

/**
 * SINGLE SOURCE OF TRUTH — PRODUCT CATALOG
 *
 * TODO (Before Production Launch):
 * 1. Replace placeholder `basePricePKR` and `priceDeltaPKR` values with final retail PKR prices
 *    (or set `basePricePKR: 0` to display "Price on request").
 * 2. Update any spec marked `pendingConfirmation: true` ("To be confirmed") once factory datasheet is finalized.
 * 3. Drop high-res product photos into `/public/products/<slug>/` matching the `src` filenames below;
 *    the storefront will automatically render them with zero code changes.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'prod-cheetah-insect-killer',
    slug: 'cheetah-insect-killer',
    name: 'Cheetah Insect Killer',
    subtitle: 'Electric Insect Mosquito Lamp',
    brand: 'Cheetah',
    manufacturer: 'Siddiq Electric Industry',
    category: 'insect-killers',
    categoryLabel: 'Insect Killers',
    shortDescription:
      'Chemical-free UV mosquito & insect lamp with secure instant-kill electric grid and easy-clean tray.',
    description:
      'Engineered by Siddiq Electric Industry under the trusted Mastertech promise since 1973, the Cheetah Electric Insect Mosquito Lamp uses a high-attraction UV lamp paired with a secure internal electric grid to clear mosquitoes and flying insects without smoke, sprays, or odor. Available in compact Plug-in Bulb Type for wall sockets and sturdy Standing Lamp Type for bedrooms, lounges, and shops.',
    features: [
      {
        id: 'ik-uv',
        title: 'Advanced UV Lamp',
        subtitle: 'Wide attraction draws mosquitoes and flying insects effectively',
        icon: 'uv',
        ringColor: 'green',
      },
      {
        id: 'ik-grid',
        title: 'Instant Kill Grid',
        subtitle: 'Secure internal electric grid for reliable pest control',
        icon: 'grid',
        ringColor: 'red',
      },
      {
        id: 'ik-base',
        title: 'Quality Base Fit',
        subtitle: 'Stable 2-pin brass plug-in base built for Pakistani sockets',
        icon: 'base',
        ringColor: 'red',
      },
      {
        id: 'ik-tray',
        title: 'Easy Clean Tray',
        subtitle: 'Removable collection chamber for quick, mess-free disposal',
        icon: 'tray',
        ringColor: 'green',
      },
    ],
    specs: [
      { key: 'Product Type', value: 'Electric Insect Mosquito Lamp' },
      { key: 'Sub-Brand', value: 'Cheetah by Mastertech' },
      { key: 'Power Supply', value: 'AC 220V, 50/60Hz' },
      { key: 'Discharging Time', value: '10,000+ UC' },
      { key: 'Available Models', value: 'Plug-in Bulb Type, Standing Lamp Type' },
      { key: 'Manufacturer', value: 'Siddiq Electric Industry' },
      { key: 'Origin', value: 'Made in Pakistan' },
      // TODO: Confirm exact wattage from Siddiq Electric Industry factory test sheet
      { key: 'Power Consumption (Wattage)', value: 'To be confirmed', pendingConfirmation: true },
      // TODO: Confirm effective indoor coverage area in sq. ft.
      { key: 'Effective Coverage Area', value: 'To be confirmed', pendingConfirmation: true },
      // TODO: Confirm official warranty period & claim terms
      { key: 'Warranty', value: 'To be confirmed', pendingConfirmation: true },
    ],
    safetyNotes: [
      'High voltage. Do not touch the electric net.',
      'Always unplug the unit from the AC 220V outlet before removing or cleaning the collection tray.',
      'Do not insert fingers, metal objects, or wet cloths through the protective outer cage.',
      'Keep out of reach of children. Intended for dry indoor household use only.',
    ],
    usageSteps: [
      'Choose a shaded spot away from direct bright lights so the UV lamp attracts insects effectively.',
      'Plug directly into a standard AC 220V, 50/60Hz socket (Plug-in Bulb Type) or place on a flat, dry surface (Standing Lamp Type).',
      'For best night-time results in bedrooms, switch the lamp on 20–30 minutes before sleeping.',
      'Switch off and unplug before detaching and emptying the easy-clean tray.',
    ],
    faqs: [
      {
        question: 'Does the Cheetah Insect Killer use chemicals or coils?',
        answer:
          'No. It uses a UV light tube to attract insects into an enclosed high-voltage electric grid—no smoke, sprays, or chemical refills required.',
      },
      {
        question: 'What is the difference between Plug-in Bulb Type and Standing Lamp Type?',
        answer:
          'The Plug-in Bulb Type fits directly into a standard 2-pin socket with a blue/white body, while the Standing Lamp Type features a black freestanding cage housing ideal for tables, shelves, or shop counters.',
      },
      {
        question: 'Is Cash on Delivery available across Pakistan?',
        answer:
          'Yes, Cash on Delivery is available nationwide. You can also place or confirm your order directly on WhatsApp at +92 323 2777786.',
      },
    ],
    images: [
      {
        id: 'ik-img-1',
        src: '/products/cheetah-insect-killer/plug-in-main.jpg',
        alt: 'Cheetah Insect Killer — Plug-in Bulb Type with blue protective cage and white 2-pin base',
        caption: 'Plug-in Bulb Type',
        fallbackKind: 'insect-plugin',
        variantId: 'ik-plugin',
      },
      {
        id: 'ik-img-2',
        src: '/products/cheetah-insect-killer/standing-main.jpg',
        alt: 'Cheetah Insect Killer — Standing Lamp Type in black protective cage housing',
        caption: 'Standing Lamp Type',
        fallbackKind: 'insect-standing',
        variantId: 'ik-standing',
      },
      {
        id: 'ik-img-3',
        src: '/products/cheetah-insect-killer/poster-official.jpg',
        posterSrc: '/assets/aistudio/Mastertech_Cheetah_Insect_Killer_Poster_ae9b2fef.png',
        alt: 'Mastertech Cheetah Insect Killer official product poster and packaging details',
        caption: 'Official Product Poster & Packaging',
        fallbackKind: 'poster',
      },
    ],
    variants: [
      {
        id: 'ik-plugin',
        label: 'Plug-in Bulb Type',
        type: 'model',
        swatchHex: '#1D4ED8',
        priceDeltaPKR: 0,
        sku: 'MT-CH-IK-PLUG',
        inStock: true,
        imagePath: '/products/cheetah-insect-killer/plug-in-main.jpg',
      },
      {
        id: 'ik-standing',
        label: 'Standing Lamp Type',
        type: 'model',
        swatchHex: '#18181B',
        // TODO: Replace placeholder price delta with confirmed Standing Lamp retail price difference
        priceDeltaPKR: 400,
        sku: 'MT-CH-IK-STAND',
        inStock: true,
        imagePath: '/products/cheetah-insect-killer/standing-main.jpg',
      },
    ],
    // TODO: Replace placeholder price (Rs. 1,450) with confirmed Mastertech retail price. Set 0 for "Price on request".
    basePricePKR: 1450,
    priceIsPlaceholder: true,
    inStock: true,
    tags: ['insect-killer', 'mosquito-lamp', 'uv-lamp', 'plug-in', 'standing', 'made-in-pakistan'],
    createdAt: '2026-02-15',
    ratingPlaceholder: {
      label: 'Customer reviews coming soon',
      note: 'Verified buyer ratings will appear here once reviews are enabled.',
    },
  },
  {
    id: 'prod-cheetah-smd-led-bulb',
    slug: 'cheetah-smd-energy-saving-bulb',
    name: 'Cheetah SMD Energy Saving Bulb',
    subtitle: 'High Quality · Save Energy · Nature Friendly',
    brand: 'Cheetah',
    manufacturer: 'Siddiq Electric Industry',
    category: 'led-bulbs',
    categoryLabel: 'SMD LED Bulbs',
    shortDescription:
      'Bright, energy-efficient SMD LED plug-in bulb with durable housing and reliable 2-pin fit in 5 vivid colors.',
    description:
      'Built for everyday Pakistani homes, corridors, bedrooms, and decorative lighting, the Cheetah SMD Energy Saving Bulb delivers bright, steady light output inside a durable impact-resistant body. Designed with a secure brass-pin base fit and available in five distinct color outputs—Green, Golden, White, Purple/Blue, and Redish/Pink.',
    features: [
      {
        id: 'bulb-bright',
        title: 'Bright Light Output',
        subtitle: 'Clean, even SMD illumination for indoor and night-lamp use',
        icon: 'bright',
        ringColor: 'green',
      },
      {
        id: 'bulb-durable',
        title: 'Durable Body',
        subtitle: 'Sturdy heat-resistant housing engineered for long service life',
        icon: 'durable',
        ringColor: 'red',
      },
      {
        id: 'bulb-base',
        title: 'Quality Base Fit',
        subtitle: 'Precision brass 2-pin connector for a firm, wobble-free fit',
        icon: 'base',
        ringColor: 'red',
      },
      {
        id: 'bulb-energy',
        title: 'Energy Efficient',
        subtitle: 'Save energy with nature-friendly SMD LED technology',
        icon: 'leaf',
        ringColor: 'green',
      },
    ],
    specs: [
      { key: 'Product Type', value: 'SMD Energy Saving LED Bulb' },
      { key: 'Sub-Brand', value: 'Cheetah by Mastertech' },
      { key: 'Available Colors', value: 'Green, Golden, White, Purple / Blue, Redish / Pink' },
      { key: 'Highlights', value: 'High Quality · Save Energy · Nature Friendly' },
      { key: 'Base Fit', value: 'Quality 2-Pin Plug-in Base' },
      { key: 'Manufacturer', value: 'Siddiq Electric Industry' },
      { key: 'Origin', value: 'Made in Pakistan' },
      // TODO: Confirm exact rated wattage from Siddiq Electric Industry specification sheet
      { key: 'Rated Wattage', value: 'To be confirmed', pendingConfirmation: true },
      // TODO: Confirm luminous flux (lumens) per color variant
      { key: 'Luminous Output (Lumens)', value: 'To be confirmed', pendingConfirmation: true },
      // TODO: Confirm rated lifespan hours & warranty terms
      { key: 'Warranty', value: 'To be confirmed', pendingConfirmation: true },
    ],
    safetyNotes: [
      'Ensure the switch is turned OFF before inserting or removing the bulb from the holder/socket.',
      'Do not use inside fully sealed wet fixtures or expose directly to rain.',
      'Do not open or modify the diffuser dome.',
    ],
    usageSteps: [
      'Select your preferred light color: White for bright clarity, Golden for warm ambience, or Green, Purple/Blue, and Redish/Pink for soft room/night lighting.',
      'Switch off power at the wall before fitting the 2-pin base firmly into the socket.',
      'Wipe exterior gently with a dry cloth when cool and disconnected.',
    ],
    faqs: [
      {
        question: 'Which colors are available for the Cheetah SMD Energy Saving Bulb?',
        answer:
          'Five colors are available right on this page: Green, Golden, White, Purple / Blue, and Redish / Pink.',
      },
      {
        question: 'Can I order mixed colors in a single delivery?',
        answer:
          'Yes! Select a color, click Add to Cart, then select your next color and add it too. All items ship together with one flat delivery charge.',
      },
      {
        question: 'Are wholesale or bulk shop orders supported?',
        answer:
          'Yes. Contact Siddiq Electric Industry / Mastertech directly via Call or WhatsApp at +92 323 2777786 or +92 333 4005907 for carton and dealer rates.',
      },
    ],
    images: [
      {
        id: 'bulb-img-main',
        src: '/products/cheetah-smd-energy-saving-bulb/bulb-white.jpg',
        alt: 'Cheetah SMD Energy Saving Bulb with clean white diffuser and 2-pin brass base',
        caption: 'Product View (Reflects Selected Color)',
        fallbackKind: 'bulb-color',
      },
      {
        id: 'bulb-img-poster',
        src: '/products/cheetah-smd-energy-saving-bulb/poster-official.jpg',
        posterSrc: '/assets/aistudio/Mastertech_Cheetah_LED_Bulb_Advertisement_20d30cbd.png',
        alt: 'Mastertech Cheetah SMD Energy Saving Bulb official poster showing packaging and 5 colors',
        caption: 'Official Product Poster & Packaging',
        fallbackKind: 'poster',
      },
    ],
    variants: [
      {
        id: 'bulb-white',
        label: 'White',
        type: 'color',
        swatchHex: '#F4F6F8',
        priceDeltaPKR: 0,
        sku: 'MT-CH-LED-WHT',
        inStock: true,
        imagePath: '/products/cheetah-smd-energy-saving-bulb/bulb-white.jpg',
      },
      {
        id: 'bulb-golden',
        label: 'Golden',
        type: 'color',
        swatchHex: '#E5A817',
        priceDeltaPKR: 0,
        sku: 'MT-CH-LED-GLD',
        inStock: true,
        imagePath: '/products/cheetah-smd-energy-saving-bulb/bulb-golden.jpg',
      },
      {
        id: 'bulb-green',
        label: 'Green',
        type: 'color',
        swatchHex: '#15803D',
        priceDeltaPKR: 0,
        sku: 'MT-CH-LED-GRN',
        inStock: true,
        imagePath: '/products/cheetah-smd-energy-saving-bulb/bulb-green.jpg',
      },
      {
        id: 'bulb-purple-blue',
        label: 'Purple / Blue',
        type: 'color',
        swatchHex: '#5B21B6',
        secondarySwatchHex: '#2563EB',
        priceDeltaPKR: 0,
        sku: 'MT-CH-LED-PBL',
        inStock: true,
        imagePath: '/products/cheetah-smd-energy-saving-bulb/bulb-purple-blue.jpg',
      },
      {
        id: 'bulb-redish-pink',
        label: 'Redish / Pink',
        type: 'color',
        swatchHex: '#DB2777',
        secondarySwatchHex: '#DC2626',
        priceDeltaPKR: 0,
        sku: 'MT-CH-LED-RPK',
        inStock: true,
        imagePath: '/products/cheetah-smd-energy-saving-bulb/bulb-redish-pink.jpg',
      },
    ],
    // TODO: Replace placeholder price (Rs. 350) with confirmed Mastertech retail price. Set 0 for "Price on request".
    basePricePKR: 350,
    priceIsPlaceholder: true,
    inStock: true,
    tags: ['led-bulb', 'smd', 'energy-saving', 'nature-friendly', 'colors', 'made-in-pakistan'],
    createdAt: '2026-03-01',
    ratingPlaceholder: {
      label: 'Customer reviews coming soon',
      note: 'Verified buyer ratings will appear here once reviews are enabled.',
    },
  },
];
