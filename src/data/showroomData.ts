import {
  CategoryHighlight,
  ContactConfig,
  ShowroomCategoryRecord,
  ShowroomService,
  Vehicle,
} from '../types/showroom';

export const STARTER_CATEGORIES: ShowroomCategoryRecord[] = [
  {
    id: 'Bike',
    titleEn: 'Motorbikes',
    titleSi: 'මෝටර් බයික්',
    subtitleEn: 'Apache RTR & Raider 125',
    subtitleSi: 'Apache RTR සහ Raider 125',
    descriptionEn:
      'Race-tuned Apache RTR streetfighters and agile Raider 125 commuters built for Sri Lankan roads.',
    descriptionSi:
      'ශ්‍රී ලංකාවේ මාර්ග සඳහා නිමවූ Apache RTR සහ Raider 125 මෝටර් බයිසිකල් පෙළ.',
    image: '/assets/aistudio/1797512524422_a0e61dd0.jpg',
    imageStyle: 'cutout',
    isVehicleCategory: true,
    sortOrder: 1,
  },
  {
    id: 'Scooter',
    titleEn: 'Scooters',
    titleSi: 'ස්කූටර්',
    subtitleEn: 'Ntorq 125 & Jupiter 110',
    subtitleSi: 'Ntorq 125 සහ Jupiter 110',
    descriptionEn:
      'Connected Ntorq 125 performance scooters and comfortable Jupiter 110 family models.',
    descriptionSi: 'Ntorq 125 ස්පෝර්ට් ස්කූටර් සහ පවුලේ ගමන් සඳහා Jupiter 110.',
    image: '/assets/aistudio/1797512528442_4f2ccd03.jpg',
    imageStyle: 'cutout',
    isVehicleCategory: true,
    sortOrder: 2,
  },
  {
    id: 'Tractor',
    titleEn: 'TAFE Tractors',
    titleSi: 'TAFE ට්‍රැක්ටර්',
    subtitleEn: '241 DI, 45 DI OIB & 4WD',
    subtitleSi: '241 DI, 45 DI OIB සහ 4WD',
    descriptionEn:
      'Dependable 2WD & 4WD Simpson diesel tractors engineered for paddy preparation and haulage.',
    descriptionSi: 'කුඹුරු වැඩ සහ ප්‍රවාහනය සඳහා අවම ඉන්ධන පිරිවැය සහිත TAFE ඩීසල් ට්‍රැක්ටර්.',
    image: '/assets/aistudio/1797512556086_bd7ec821.jpg',
    imageStyle: 'scene',
    isVehicleCategory: true,
    sortOrder: 3,
  },
  {
    id: 'Harvester',
    titleEn: 'SUMO Harvesters',
    titleSi: 'SUMO හාවෙස්ටර්',
    subtitleEn: '4LZ-4.0E & SUMO 100',
    subtitleSi: '4LZ-4.0E සහ SUMO 100',
    descriptionEn:
      'High-capacity Browns World SUMO crawler harvesters for clean, fast seasonal paddy harvesting.',
    descriptionSi: 'මහ සහ යල කන්නවල වේගවත් හා පිරිසිදු ගොයම් කැපීම සඳහා SUMO හාවෙස්ටර්.',
    image: '/assets/aistudio/1797512530953_e78a375a.jpg',
    imageStyle: 'cutout',
    isVehicleCategory: true,
    sortOrder: 4,
  },
  {
    id: 'Parts',
    titleEn: 'Parts & Gear',
    titleSi: 'අමතර කොටස්',
    subtitleEn: 'OEM Oils, Filters & Helmets',
    subtitleSi: 'ඔරිජිනල් ඔයිල්, ෆිල්ටර් හා හෙල්මට්',
    descriptionEn:
      '100% genuine OEM oils, tractor filter kits, brake pads, and certified riding helmets.',
    descriptionSi: '100% නියම TVS/TAFE එන්ජින් ඔයිල්, ෆිල්ටර් කට්ටල සහ ආරක්ෂිත හෙල්මට්.',
    image: '/src/assets/images/tvs_genuine_parts_kit_1797512091548.jpg',
    imageStyle: 'scene',
    isVehicleCategory: false,
    sortOrder: 5,
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  Bike: 'TVS Motorcycles',
  Scooter: 'TVS Scooters',
  Tractor: 'TAFE Tractors',
  Harvester: 'SUMO Harvesters',
  Parts: 'Genuine Parts & Gear',
};

export const DEFAULT_CONTACT: ContactConfig = {
  p1: '+94 77 424 2415',
  p2: '',
  wa: '94774242415',
};

export const SHOWROOM_HOURS = {
  weekdays: 'Monday – Saturday: 8:30 AM – 6:30 PM',
  sunday: 'Sunday: 9:00 AM – 2:00 PM',
  address: 'Trincomalee Road, Kantale, Sri Lanka',
};

export function formatLkr(amount: number): string {
  return `LKR ${Math.round(amount).toLocaleString('en-LK')}`;
}

export const STARTER_VEHICLES: Vehicle[] = [
  {
    id: 'tvs-apache-rtr-160-4v',
    sku: 'TVS-RTR160',
    name: 'TVS Apache RTR 160 4V (USD)',
    type: 'Bike',
    brand: 'TVS',
    price: 'LKR 1,095,000',
    priceNumeric: 1095000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Granite Grey', 'Racing Red', 'Knight Black'],
    image: '/assets/aistudio/1797512524422_a0e61dd0.jpg',
    imageStyle: 'cutout',
    summary:
      'All-new Apache RTR 160 4V equipped with gold USD front suspension, dual-channel ABS, and SmartXonnect telemetry.',
    highlights: [
      '159.7 cc Oil-Cooled 4V Engine',
      'Dual-Channel ABS + Gold USD Forks',
      '3 Ride Modes (Urban, Rain, Sport)',
    ],
    specs: {
      engine: '159.7 cc · 17.55 PS',
      transmission: '5-Speed Manual',
      keyFeature: 'USD Forks & Dual ABS',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tvs-apache-rtr-200-4v',
    sku: 'TVS-RTR200',
    name: 'TVS Apache RTR 200 4V',
    type: 'Bike',
    brand: 'TVS',
    price: 'LKR 1,395,000',
    priceNumeric: 1395000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Matte Crimson', 'Gloss Black', 'Pearl White'],
    image: '/src/assets/images/tvs_apache_studio_1797511955217.jpg',
    imageStyle: 'scene',
    summary:
      'Flagship 200 cc street performance machine featuring Race-Tuned slipper clutch, adjustable levers, and 3 ride modes.',
    highlights: [
      '197.75 cc Oil-Cooled 4V Engine',
      'RT Slipper Clutch & Dual ABS',
      'Showa Preload-Adjustable Suspension',
    ],
    specs: {
      engine: '197.8 cc · 20.82 PS',
      transmission: '5-Speed Slipper Clutch',
      keyFeature: 'Adjustable Suspension & ABS',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tvs-raider-125',
    sku: 'TVS-RDR125',
    name: 'TVS Raider 125',
    type: 'Bike',
    brand: 'TVS',
    price: 'LKR 795,000',
    priceNumeric: 795000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Striking Yellow', 'Fiery Red', 'Wicked Black'],
    image: '/assets/aistudio/1797512577634_0b292004.jpg',
    imageStyle: 'cutout',
    summary:
      'Agile 125 cc commuter motorcycle pairing spirited 3-valve acceleration with a reverse LCD cluster and under-seat storage.',
    highlights: [
      '124.8 cc 3-Valve FI Engine',
      'Eco & Power Ride Modes',
      'Under-Seat Mobile Charging Storage',
    ],
    specs: {
      engine: '124.8 cc · 11.38 PS',
      transmission: '5-Speed Manual',
      keyFeature: 'Animalistic LED & Digital LCD',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tvs-raider-125-red',
    sku: 'TVS-RDR125-RED',
    name: 'TVS Raider 125 Sport Edition',
    type: 'Bike',
    brand: 'TVS',
    price: 'LKR 835,000',
    priceNumeric: 835000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Crimson Split-Seat', 'Stealth Black'],
    image: '/src/assets/images/tvs_raider_studio_1797511958907.jpg',
    imageStyle: 'scene',
    summary:
      'Special sport-trim Raider 125 featuring split sport seating, red rim decals, and crisp throttle response for daily riding.',
    highlights: [
      'Split Sport Seat Ergonomics',
      '5-Step Adjustable Monoshock',
      'High-Efficiency iTouchstart',
    ],
    specs: {
      engine: '124.8 cc · 11.38 PS',
      transmission: '5-Speed Manual',
      keyFeature: 'Split Seat & Rim Striping',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tvs-ntorq-125',
    sku: 'TVS-NTQ125',
    name: 'TVS Ntorq 125 Race Edition',
    type: 'Scooter',
    brand: 'TVS',
    price: 'LKR 745,000',
    priceNumeric: 745000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Race Red & Black', 'Marine Blue', 'Matte Yellow'],
    image: '/assets/aistudio/1797512528442_4f2ccd03.jpg',
    imageStyle: 'cutout',
    summary:
      'Sporty 125 cc Race Edition scooter with signature T-shaped LED headlamp, SmartXonnect telemetry, and checkered graphics.',
    highlights: [
      '124.8 cc RT-Fi Race-Tuned Engine',
      'Signature LED Headlamp & Hazard Switch',
      '22 L Under-Seat Storage + USB Charger',
    ],
    specs: {
      engine: '124.8 cc · 9.38 PS',
      transmission: 'CVT Automatic',
      keyFeature: 'SmartXonnect & Race Livery',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tvs-ntorq-xt',
    sku: 'TVS-NTQ125-XT',
    name: 'TVS Ntorq 125 XT',
    type: 'Scooter',
    brand: 'TVS',
    price: 'LKR 785,000',
    priceNumeric: 785000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Metallic Red', 'Neon Titanium'],
    image: '/src/assets/images/tvs_scooter_studio_1797511957841.jpg',
    imageStyle: 'scene',
    summary:
      'Connected performance scooter with IntelliGO stop-start fuel saving, lightweight alloy wheels, and crisp disc braking.',
    highlights: [
      'IntelliGO Auto Start-Stop System',
      'Lightweight Aero Alloy Wheels',
      'Front Petal Disc Brake',
    ],
    specs: {
      engine: '124.8 cc · 9.38 PS',
      transmission: 'CVT Automatic',
      keyFeature: 'IntelliGO Fuel Saver',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tvs-jupiter-110',
    sku: 'TVS-JUP110',
    name: 'TVS Jupiter 110 Classic',
    type: 'Scooter',
    brand: 'TVS',
    price: 'LKR 645,000',
    priceNumeric: 645000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Starlight Blue', 'Titanium Grey', 'Royal Wine'],
    image: '/assets/aistudio/1797512582329_393f99a0.jpg',
    imageStyle: 'cutout',
    summary:
      'Refined family scooter featuring dual-tone beige inner panels, wide cushioned seat, and smooth telescopic front suspension.',
    highlights: [
      '109.7 cc High-Mileage Engine',
      'Metal Body Durability & Wide Seat',
      'Synchronized Braking Technology',
    ],
    specs: {
      engine: '109.7 cc · 7.88 PS',
      transmission: 'CVT Automatic',
      keyFeature: 'Metal Body & External Fuel Fill',
      warranty: '2 Years / 30,000 km',
    },
  },
  {
    id: 'tafe-241-di',
    sku: 'TAFE-241DI',
    name: 'TAFE 241 DI',
    type: 'Tractor',
    brand: 'TAFE',
    price: 'LKR 3,950,000',
    priceNumeric: 3950000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Standard 2WD', '2WD + Front Weights'],
    image: '/assets/aistudio/1797512556086_bd7ec821.jpg',
    imageStyle: 'scene',
    summary:
      'Heavy-duty 42 HP class utility tractor celebrated across Sri Lanka for low diesel consumption and effortless field agility.',
    highlights: [
      '42 HP Simpson 3-Cylinder Diesel',
      'High-Efficiency Rotary & Trailer Haulage',
      'Heavy Front Bumper & Ballast Weight',
    ],
    specs: {
      engine: '2,500 cc · 42 HP Diesel',
      transmission: '8 Forward + 2 Reverse',
      keyFeature: 'High Fuel Economy Paddy Tractor',
      warranty: '1 Year / 1,500 Hours',
    },
  },
  {
    id: 'tafe-45-di',
    sku: 'TAFE-45DI-OIB',
    name: 'TAFE 45 DI (OIB)',
    type: 'Tractor',
    brand: 'TAFE',
    price: 'LKR 4,350,000',
    priceNumeric: 4350000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Standard OIB 2WD', '2WD + Sun Canopy'],
    image: '/assets/aistudio/1797512547512_c26f076d.jpg',
    imageStyle: 'scene',
    summary:
      'Iconic 47 HP agricultural tractor upgraded with Oil-Immersed Brakes (OIB) for superior stopping power and durability.',
    highlights: [
      '47 HP Simpson Diesel Powerhouse',
      'Oil-Immersed Multi-Disc Brakes (OIB)',
      '1,700 kg Hydraulic Draft & Lift',
    ],
    specs: {
      engine: '2,500 cc · 47 HP Diesel',
      transmission: '8 Forward + 2 Reverse',
      keyFeature: 'Oil-Immersed Brakes (OIB)',
      warranty: '1 Year / 1,500 Hours',
    },
  },
  {
    id: 'tafe-45-di-4wd',
    sku: 'TAFE-45DI-4WD',
    name: 'TAFE 45 DI (4WD)',
    type: 'Tractor',
    brand: 'TAFE',
    price: 'LKR 5,150,000',
    priceNumeric: 5150000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Standard 4WD', '4WD + Paddy Wheel Kit'],
    image: '/src/assets/images/tafe_tractor_studio_1797511958210.jpg',
    imageStyle: 'scene',
    summary:
      'Four-wheel-drive traction built for muddy land preparation, rotary tilling, and heavy agricultural trailers.',
    highlights: [
      '4WD Sealed Front Axle',
      'Power Steering Standard',
      'Dual Clutch with Live 540 PTO',
    ],
    specs: {
      engine: '2,500 cc · 47 HP Diesel',
      transmission: '8 Forward + 2 Reverse (4WD)',
      keyFeature: 'Mud-Proof Sealed Hub Traction',
      warranty: '1 Year / 1,500 Hours',
    },
  },
  {
    id: 'sumo-4lz-40e',
    sku: 'SUMO-4LZ40E',
    name: 'Browns World SUMO 4LZ-4.0E',
    type: 'Harvester',
    brand: 'SUMO',
    price: 'LKR 8,900,000',
    priceNumeric: 8900000,
    availability: 'In Stock',
    isVehicle: true,
    variants: ['Standard Grain Header', 'With Sun Shade Canopy'],
    image: '/assets/aistudio/1797512530953_e78a375a.jpg',
    imageStyle: 'cutout',
    summary:
      'High-capacity Browns World SUMO paddy combine harvester engineered for rapid Maha & Yala harvesting with minimal grain loss.',
    highlights: [
      'High-Flotation Rubber Crawler Tracks',
      'Clean Grain Separation System',
      'Wide Reel & Cutter Bar Intake',
    ],
    specs: {
      engine: 'Turbocharged Diesel',
      transmission: 'Hydrostatic HST Drive',
      keyFeature: 'Low Ground Pressure Tracks',
      warranty: 'Seasonal Factory Support',
    },
  },
  {
    id: 'sumo-100',
    sku: 'SUMO-100HP',
    name: 'Browns World SUMO 100 Cabin',
    type: 'Harvester',
    brand: 'SUMO',
    price: 'LKR 11,400,000',
    priceNumeric: 11400000,
    availability: 'Pre-Order',
    isVehicle: true,
    variants: ['Standard 100 HP Cab'],
    image: '/src/assets/images/sumo_harvester_studio_1797511958461.jpg',
    imageStyle: 'scene',
    summary:
      'Heavy-duty 100 HP class cabin combine harvester engineered for high-acreage commercial paddy harvesting.',
    highlights: [
      '100 HP High-Output Engine',
      'Enclosed Operator Cabin',
      'Quick High-Capacity Unloading Auger',
    ],
    specs: {
      engine: '100 HP Class Diesel',
      transmission: 'HST Variable Speed',
      keyFeature: 'Enclosed Cabin & Large Hopper',
      warranty: 'Seasonal Factory Support',
    },
  },
  {
    id: 'tvs-genuine-service-kit',
    sku: 'PRT-TVS-KIT',
    name: 'TVS Genuine Synthetic Service Kit',
    type: 'Parts',
    brand: 'TVS',
    price: 'LKR 6,850',
    priceNumeric: 6850,
    availability: 'In Stock',
    isVehicle: false,
    variants: ['Apache RTR 160/200 Kit', 'Raider 125 Kit', 'Ntorq / Jupiter Kit'],
    image: '/src/assets/images/tvs_genuine_parts_kit_1797512091548.jpg',
    imageStyle: 'scene',
    summary:
      'Complete periodic maintenance bundle including 10W-40 synthetic oil, genuine oil filter, air filter, and brake pads.',
    highlights: [
      '100% Genuine TVS Maintenance Parts',
      '10W-40 Full Synthetic 4T Engine Oil',
      'Islandwide COD Delivery Available',
    ],
    specs: {
      engine: '10W-40 JASO MA2',
      transmission: 'Periodic 3,000 km Kit',
      keyFeature: 'Oil + Air Filter + Brake Pads',
      warranty: 'Sealed OEM Packaging',
    },
  },
  {
    id: 'tvs-racing-helmet',
    sku: 'GEAR-TVS-HLM',
    name: 'TVS Racing Full-Face Helmet',
    type: 'Parts',
    brand: 'TVS',
    price: 'LKR 18,500',
    priceNumeric: 18500,
    availability: 'In Stock',
    isVehicle: false,
    variants: ['Medium (58 cm)', 'Large (60 cm)', 'XL (62 cm)'],
    image: '/src/assets/images/tvs_riding_gear_helmet_1797512090441.jpg',
    imageStyle: 'scene',
    summary:
      'Aerodynamic matte black and crimson full-face helmet with anti-scratch clear visor and breathable comfort liner.',
    highlights: [
      'High-Impact ABS Shell',
      'Quick-Release Visor & Chin Strap',
      'Removable Washable Interior',
    ],
    specs: {
      engine: 'SLS / ECE Certified',
      transmission: 'Quick-Release Buckle',
      keyFeature: 'Anti-Scratch Clear Visor',
      warranty: '1 Year Shell & Visor Mechanism',
    },
  },
  {
    id: 'tafe-genuine-filter-pack',
    sku: 'PRT-TAFE-FLT',
    name: 'TAFE Genuine Filter & Maintenance Pack',
    type: 'Parts',
    brand: 'TAFE',
    price: 'LKR 14,900',
    priceNumeric: 14900,
    availability: 'In Stock',
    isVehicle: false,
    variants: ['TAFE 241 DI Pack', 'TAFE 45 DI Pack'],
    image: '/src/assets/images/tvs_genuine_parts_kit_1797512091548.jpg',
    imageStyle: 'scene',
    summary:
      'OEM tractor service kit featuring primary and secondary fuel filters, oil filter cartridge, and hydraulic strainer.',
    highlights: [
      'Authentic TAFE Agricultural Parts',
      'Protects Simpson Diesel Fuel Pump',
      'Ready for Pickup or Courier Dispatch',
    ],
    specs: {
      engine: 'Simpson Diesel Compatible',
      transmission: '250-Hour Service Interval',
      keyFeature: 'Dual Fuel + Oil + Hydraulic Kit',
      warranty: 'Genuine OEM Spec',
    },
  },
];

export const CATEGORY_HIGHLIGHTS: CategoryHighlight[] = [
  {
    id: 'cat-apache',
    title: 'APACHE RTR SERIES',
    description: '160 4V USD & 200 4V.',
    category: 'Bike',
    searchHint: 'Apache',
    image: '/assets/aistudio/1797512524422_a0e61dd0.jpg',
    imageStyle: 'cutout',
  },
  {
    id: 'cat-raider',
    title: 'TVS RAIDER 125',
    description: '125 cc urban performer.',
    category: 'Bike',
    searchHint: 'Raider',
    image: '/assets/aistudio/1797512577634_0b292004.jpg',
    imageStyle: 'cutout',
  },
  {
    id: 'cat-scooters',
    title: 'NTORQ & JUPITER',
    description: 'Sport & family scooters.',
    category: 'Scooter',
    image: '/assets/aistudio/1797512528442_4f2ccd03.jpg',
    imageStyle: 'cutout',
  },
  {
    id: 'cat-tafe',
    title: 'TAFE TRACTORS',
    description: '241 DI & 45 DI OIB.',
    category: 'Tractor',
    image: '/assets/aistudio/1797512556086_bd7ec821.jpg',
    imageStyle: 'scene',
  },
  {
    id: 'cat-sumo',
    title: 'SUMO HARVESTERS',
    description: 'Paddy combine harvesters.',
    category: 'Harvester',
    image: '/assets/aistudio/1797512530953_e78a375a.jpg',
    imageStyle: 'cutout',
  },
  {
    id: 'cat-parts',
    title: 'GENUINE PARTS & GEAR',
    description: 'Oils, filters & helmets.',
    category: 'Parts',
    image: '/src/assets/images/tvs_genuine_parts_kit_1797512091548.jpg',
    imageStyle: 'scene',
  },
];

export const SHOWROOM_SERVICES: ShowroomService[] = [
  {
    index: '01.',
    title: 'Online Reservation & COD Parts',
    description:
      'Add motorcycles, tractors, or genuine maintenance kits directly to your bag for Kantale showroom pickup or islandwide delivery.',
  },
  {
    index: '02.',
    title: 'Leasing & RMV Registration',
    description:
      'Fast documentation support with leading Sri Lankan finance companies, plus complete RMV number plate registration.',
  },
  {
    index: '03.',
    title: '100% Genuine OEM Parts',
    description:
      'Direct stock of original TVS, TAFE, and SUMO filters, synthetic lubricants, brake pads, and riding safety gear.',
  },
  {
    index: '04.',
    title: 'Authorized Warranty & Service',
    description:
      'Pre-delivery inspections, scheduled service reminders, and responsive local warranty care at our Kantale workshop.',
  },
];

export function buildWhatsAppUrl(waNumber: string, message: string): string {
  const digits = waNumber.replace(/\D/g, '') || '94774242415';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
