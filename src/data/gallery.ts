/**
 * Representative photography manifest for Ashapura Interior & Modular Kitchen.
 * Every image below is a unique, full-resolution architectural photograph.
 * Zero duplicate crops and zero repeated images within any page.
 * Replace any path below with real Ashapura project photography whenever available.
 */

export const IMAGES = {
  // Kitchens (2 unique full-resolution photographs)
  kitchenIvoryWalnut: '/src/assets/images/hero_modular_kitchen_1797668683546.jpg',
  kitchenMarbleIsland: '/src/assets/images/luxury_island_kitchen_marble_1797672167479.jpg',

  // Wardrobes (2 unique full-resolution photographs)
  wardrobeWalkIn: '/src/assets/images/service_walkin_wardrobe_1797668685357.jpg',
  wardrobeBedroomSuite: '/src/assets/images/luxury_sliding_wardrobe_bedroom_1797672171583.jpg',

  // TV Units & Living (2 unique full-resolution photographs)
  tvUnitSlattedWalnut: '/src/assets/images/service_living_tv_unit_1797668686025.jpg',
  tvUnitTravertineWall: '/src/assets/images/luxury_marble_tv_lounge_1797672169176.jpg',

  // Full Home Interiors & Dining (2 unique full-resolution photographs)
  fullHomeLivingDining: '/src/assets/images/service_full_home_interior_1797668688172.jpg',
  diningKitchenArch: '/src/assets/images/luxury_dining_kitchen_pass_1797672167688.jpg',

  // Office Furniture (2 unique full-resolution photographs)
  officeExecutiveDesk: '/src/assets/images/service_office_desk_1797668687409.jpg',
  officeStudioTwinDesks: '/src/assets/images/luxury_executive_conference_office_1797672168370.jpg',

  // Custom Woodwork & Craftsmanship (2 unique full-resolution photographs)
  woodworkJoineryStudy: '/src/assets/images/craft_woodwork_detail_1797668684582.jpg',
  foyerFlutedConsole: '/src/assets/images/luxury_foyer_woodwork_craft_1797672166681.jpg',
} as const;

// --- HOME PAGE UNIQUE IMAGE ALLOCATION (12 distinct photos, zero reuse on Home) ---

// Home Slots 1–3: Hero crossfading slides
export const HERO_SLIDES = [
  {
    src: IMAGES.kitchenMarbleIsland,
    alt: 'Illustrative marble waterfall island modular kitchen with smoked-walnut tall cabinetry and alabaster pendants',
    label: 'Modular Kitchens',
  },
  {
    src: IMAGES.wardrobeBedroomSuite,
    alt: 'Illustrative serene master bedroom featuring matte greige sliding wardrobes with perimeter warm lighting',
    label: 'Bespoke Wardrobes',
  },
  {
    src: IMAGES.tvUnitTravertineWall,
    alt: 'Illustrative luxury living lounge with backlit honed travertine TV feature wall and smoked-oak console',
    label: 'Living & TV Units',
  },
] as const;

export interface SpaceExplorerItem {
  id: string;
  tab: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

// Home Slots 4–7: Interactive "Our Craft" explorer tabs
export const SPACE_EXPLORER_ITEMS: readonly SpaceExplorerItem[] = [
  {
    id: 'kitchen',
    tab: 'Kitchen',
    title: 'Modular Kitchens',
    caption:
      'Clean handleless lines, practical work zones, and neatly aligned storage tailored to everyday cooking.',
    src: IMAGES.kitchenIvoryWalnut,
    alt: 'Illustrative handleless modular kitchen with matte ivory upper units and fluted walnut base',
  },
  {
    id: 'wardrobe',
    tab: 'Wardrobe',
    title: 'Wardrobes & Storage',
    caption:
      'Floor-to-ceiling wardrobes designed for effortless organisation, smooth shutters, and warm interior lighting.',
    src: IMAGES.wardrobeWalkIn,
    alt: 'Illustrative floor-to-ceiling walk-in wardrobe with glowing recessed shelving and fluted glass doors',
  },
  {
    id: 'tv-unit',
    tab: 'TV Unit',
    title: 'TV Units & Media Walls',
    caption:
      'Balanced wall paneling, concealed routing, and floating consoles that anchor calm living rooms.',
    src: IMAGES.tvUnitSlattedWalnut,
    alt: 'Illustrative living room featuring vertical slatted walnut TV unit paneling and floating console',
  },
  {
    id: 'full-home',
    tab: 'Full Home',
    title: 'Full Home Interiors',
    caption:
      'Coordinated modular furniture and custom woodwork bringing living, dining, and bedrooms into one quiet rhythm.',
    src: IMAGES.fullHomeLivingDining,
    alt: 'Illustrative open-plan living and dining interior in warm neutral wood and ivory tones',
  },
];

// Home Slots 8–11: Horizontal featured strip
export interface FeaturedStripItem {
  id: string;
  category: string;
  title: string;
  src: string;
  alt: string;
}

export const FEATURED_STRIP: readonly FeaturedStripItem[] = [
  {
    id: 'f1',
    category: 'Living & Full Interiors',
    title: 'Arched Dining & Dry Kitchen',
    src: IMAGES.diningKitchenArch,
    alt: 'Illustrative open dining room with sculpted oak table and backlit arched walnut display niche',
  },
  {
    id: 'f2',
    category: 'Office',
    title: 'Executive Study & Wall System',
    src: IMAGES.officeExecutiveDesk,
    alt: 'Illustrative custom walnut executive desk backed by illuminated floor-to-ceiling shelving',
  },
  {
    id: 'f3',
    category: 'Custom Woodwork',
    title: 'Mitered Joinery & Finish Study',
    src: IMAGES.woodworkJoineryStudy,
    alt: 'Illustrative close-up of precision mitered walnut joinery, silver profiles, and stone swatches',
  },
  {
    id: 'f4',
    category: 'Custom Woodwork',
    title: 'Fluted Foyer & Console',
    src: IMAGES.foyerFlutedConsole,
    alt: 'Illustrative curved fluted walnut entrance foyer with floating ivory console and backlit arched mirror',
  },
];

// Home Slot 12: Closing full-bleed CTA background
export const HOME_CLOSING_IMAGE = {
  src: IMAGES.officeStudioTwinDesks,
  alt: 'Illustrative contemporary studio office featuring dual bespoke walnut desks and fluted oak wall paneling',
} as const;

// Contact Page Banner Image
export const CONTACT_BANNER_IMAGE = {
  src: IMAGES.foyerFlutedConsole,
  alt: 'Illustrative calm entrance foyer featuring fluted walnut paneling and backlit arched mirror',
} as const;

// About Page Images (2 unique photographs)
export const ABOUT_IMAGES = {
  primary: {
    src: IMAGES.woodworkJoineryStudy,
    alt: 'Illustrative close-up of walnut joinery, silver profiles, and interior material swatches',
  },
  secondary: {
    src: IMAGES.diningKitchenArch,
    alt: 'Illustrative open-plan dining room with arched backlit walnut cabinetry',
  },
} as const;

// --- SERVICES PAGE UNIQUE IMAGE ALLOCATION (7 distinct photos, zero reuse) ---

export interface ServiceOffering {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  src: string;
  alt: string;
}

export const SERVICE_OFFERINGS: readonly ServiceOffering[] = [
  {
    number: '01',
    id: 'modular-kitchens',
    title: 'Modular Kitchens',
    subtitle: 'Planned for daily flow',
    description:
      'Thoughtfully proportioned kitchens combining crisp cabinet alignment, durable finishes, and clutter-free storage around how your household cooks and gathers.',
    highlights: ['Ergonomic layout planning', 'Neat edge & handle detailing', 'Easy-access modular storage'],
    src: IMAGES.kitchenMarbleIsland,
    alt: 'Illustrative marble waterfall island modular kitchen with smoked-walnut cabinetry',
  },
  {
    number: '02',
    id: 'modular-furniture',
    title: 'Modular Furniture',
    subtitle: 'Wardrobes, TV units & customised pieces',
    description:
      'Precision-built wardrobes, media walls, and bespoke modular furniture designed to sit flush against your architecture with calm symmetry and reliable hardware.',
    highlights: ['Sliding & hinged wardrobes', 'Floating TV units & paneling', 'Custom room-specific storage'],
    src: IMAGES.wardrobeWalkIn,
    alt: 'Illustrative modular walk-in wardrobe with illuminated walnut shelving and glass doors',
  },
  {
    number: '03',
    id: 'custom-woodwork',
    title: 'Custom Woodwork',
    subtitle: 'Precision joinery & grain',
    description:
      'Made-to-measure cabinetry, fluted wall cladding, and custom timber details executed carefully onsite for clean junctions and lasting everyday durability.',
    highlights: ['Tailored wall & ceiling paneling', 'Clean mitered edge finishing', 'Balanced grain & tone pairing'],
    src: IMAGES.woodworkJoineryStudy,
    alt: 'Illustrative close-up of mitered walnut joinery, silver profiles, and stone swatches',
  },
  {
    number: '04',
    id: 'interior-design',
    title: 'Interior Design',
    subtitle: 'Quietly cohesive spaces',
    description:
      'Practical, requirement-first planning that translates your ideas into harmonious layouts, colour palettes, and material selections—without unnecessary complexity.',
    highlights: ['Layout & proportion planning', 'Cohesive neutral & wood palettes', 'Clear functional zoning'],
    src: IMAGES.tvUnitTravertineWall,
    alt: 'Illustrative living lounge featuring backlit travertine TV feature wall and warm timber',
  },
  {
    number: '05',
    id: 'turnkey-execution',
    title: 'Turnkey Execution',
    subtitle: 'From design to handover',
    description:
      'Single-point, owner-led execution coordinating planning, fabrication, and courteous onsite installation so the journey from first conversation to handover stays smooth.',
    highlights: ['Owner-led site supervision', 'Punctual work coordination', 'Inspection before handover'],
    src: IMAGES.foyerFlutedConsole,
    alt: 'Illustrative bespoke entrance foyer featuring curved fluted walnut paneling and console',
  },
  {
    number: '06',
    id: 'office-furniture',
    title: 'Office Furniture',
    subtitle: 'Tailored desks & workrooms',
    description:
      'Custom office tables and integrated storage walls engineered for focused workspaces, clean proportions, and durable everyday finishing.',
    highlights: ['Made-to-fit office tables', 'Built-in filing & display walls', 'Clean professional finishing'],
    src: IMAGES.officeExecutiveDesk,
    alt: 'Illustrative modern executive walnut office table and built-in cabinet wall',
  },
  {
    number: '07',
    id: 'full-home-interiors',
    title: 'Full Home Interiors',
    subtitle: 'Complete residences, including 2 BHK',
    description:
      'End-to-end interiors tying together kitchens, bedrooms, living rooms, and dining spaces with consistent finishing, materials, and visual calm.',
    highlights: ['Coordinated living & dining', 'Unified wood & finish language', 'Complete move-in readiness'],
    src: IMAGES.fullHomeLivingDining,
    alt: 'Illustrative full apartment living and dining interior in warm daylight',
  },
];

// --- PORTFOLIO PAGE UNIQUE IMAGE ALLOCATION (12 distinct full-res photos, zero duplicates) ---

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Kitchens',
  'Wardrobes',
  'TV Units',
  'Living & Full Interiors',
  'Office',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  detail: string;
  aspect: 'wide' | 'square' | 'tall';
  src: string;
  alt: string;
}

export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  {
    id: 'p1',
    category: 'Kitchens',
    title: 'Sculpted Marble Island Kitchen',
    detail: 'Smoked walnut tall units & alabaster lighting',
    aspect: 'wide',
    src: IMAGES.kitchenMarbleIsland,
    alt: 'Illustrative marble waterfall island modular kitchen with dark smoked walnut tall cabinetry',
  },
  {
    id: 'p2',
    category: 'Wardrobes',
    title: 'Walk-In Wardrobe Suite',
    detail: 'Warm vertical LED shelving & fluted glass doors',
    aspect: 'tall',
    src: IMAGES.wardrobeWalkIn,
    alt: 'Illustrative walk-in wardrobe with warm recessed lighting and glass shutters',
  },
  {
    id: 'p3',
    category: 'TV Units',
    title: 'Backlit Travertine Media Lounge',
    detail: 'Suspended smoked-oak console & warm wall halo',
    aspect: 'wide',
    src: IMAGES.tvUnitTravertineWall,
    alt: 'Illustrative living lounge with backlit honed travertine TV wall',
  },
  {
    id: 'p4',
    category: 'Living & Full Interiors',
    title: 'Arched Dining & Dry Kitchen',
    detail: 'Solid oak table & backlit walnut alcove',
    aspect: 'wide',
    src: IMAGES.diningKitchenArch,
    alt: 'Illustrative dining area with arched plaster niche and backlit walnut shelves',
  },
  {
    id: 'p5',
    category: 'Office',
    title: 'Studio Twin Workstations',
    detail: 'Fluted oak acoustic wall & integrated cabinetry',
    aspect: 'wide',
    src: IMAGES.officeStudioTwinDesks,
    alt: 'Illustrative design studio office with dual bespoke walnut desks',
  },
  {
    id: 'p6',
    category: 'Living & Full Interiors',
    title: 'Fluted Walnut Entrance Foyer',
    detail: 'Curved timber slats, stone console & glowing mirror',
    aspect: 'tall',
    src: IMAGES.foyerFlutedConsole,
    alt: 'Illustrative entrance foyer with curved fluted walnut paneling and arched mirror',
  },
  {
    id: 'p7',
    category: 'Kitchens',
    title: 'Handleless Ivory & Walnut Kitchen',
    detail: 'Linear under-cabinet glow & honed quartz island',
    aspect: 'square',
    src: IMAGES.kitchenIvoryWalnut,
    alt: 'Illustrative handleless modular kitchen with matte ivory cabinets and fluted walnut base',
  },
  {
    id: 'p8',
    category: 'Wardrobes',
    title: 'Master Suite Sliding Wardrobes',
    detail: 'Matte greige lacquer & perimeter LED lighting',
    aspect: 'wide',
    src: IMAGES.wardrobeBedroomSuite,
    alt: 'Illustrative serene bedroom with floor-to-ceiling matte greige sliding wardrobes',
  },
  {
    id: 'p9',
    category: 'TV Units',
    title: 'Slatted Walnut Media Wall',
    detail: 'Vertical paneling & floating charcoal console',
    aspect: 'wide',
    src: IMAGES.tvUnitSlattedWalnut,
    alt: 'Illustrative living room slatted walnut TV wall with floating media console',
  },
  {
    id: 'p10',
    category: 'Living & Full Interiors',
    title: 'Open-Plan Living & Dining',
    detail: 'Cohesive timber, ivory & daylight rhythm',
    aspect: 'wide',
    src: IMAGES.fullHomeLivingDining,
    alt: 'Illustrative finished open-plan 2 BHK living and dining interior',
  },
  {
    id: 'p11',
    category: 'Office',
    title: 'Executive Study & Wall System',
    detail: 'Custom walnut desk & lit display shelving',
    aspect: 'square',
    src: IMAGES.officeExecutiveDesk,
    alt: 'Illustrative custom walnut executive desk and modular shelving wall',
  },
  {
    id: 'p12',
    category: 'Living & Full Interiors',
    title: 'Mitered Joinery & Material Study',
    detail: 'Precision walnut grain, silver profiles & swatches',
    aspect: 'square',
    src: IMAGES.woodworkJoineryStudy,
    alt: 'Illustrative close-up of mitered walnut joinery and silver aluminum profiles',
  },
];
