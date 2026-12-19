/**
 * Real business constants for Ashapura Interior & Modular Kitchen.
 * Only verified data supplied by the business owner is stored here.
 * Do NOT add invented years, project counts, awards, brands, pricing, or PIN codes.
 */

export const BUSINESS = {
  name: 'Ashapura Interior & Modular Kitchen',
  shortName: 'ASHAPURA',
  subtitle: 'INTERIOR & MODULAR KITCHEN',
  owner: 'Jetharam Kumar',
  ownerRole: 'Owner',
  tagline: 'Your creativity, our execution',
  addressLine1: 'Life Republic Township, Opp. Sec: Nora 17B',
  addressLine2: 'Near Punawale Gate, Pune, Maharashtra',
  fullAddress: 'Life Republic Township, Opp. Sec: Nora 17B, Near Punawale Gate, Pune, Maharashtra',
  phonePrimaryDisplay: '+91 97648 31604',
  phonePrimaryHref: 'tel:+919764831604',
  phoneSecondaryDisplay: '+91 73507 21605',
  phoneSecondaryHref: 'tel:+917350721605',
  whatsappNumber: '919764831604',
  whatsappBaseUrl: 'https://wa.me/919764831604',
  email: 'ashapurakitchen04@gmail.com',
  emailHref: 'mailto:ashapurakitchen04@gmail.com',
  // GSTIN is displayed small in the footer and subtle GST trust line on About page only.
  gstin: '27AURPJ8528R1ZG',
  hoursDisplay: '10:00 AM to 10:00 PM',
  hoursDays: 'Every day of the week',
  rating: 5.0,
  reviewCount: 36,
  coordinates: {
    lat: 18.6224837,
    lng: 73.7231892,
  },
  mapsEmbedUrl:
    'https://www.google.com/maps?q=18.6224837,73.7231892&z=15&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/place/ASHAPURA+INTERIORS+%26+MODULAR+KITCHEN/@18.6224837,73.7231892,15z',
  factoryOutletLabel: 'Factory Outlet',
  logoOriginalPath: '/assets/aistudio/IMG_20261219_134246_b81667a8.jpg',
  logoTrimmedPath: '/assets/ashapura-logo-trimmed.jpg',
} as const;

export const ENQUIRY_REQUIREMENTS = [
  'Modular Kitchen',
  'Wardrobe',
  'TV Unit',
  'Custom Woodwork',
  'Office Furniture',
  'Full Home Interior',
  'Other',
] as const;

export type EnquiryRequirement = (typeof ENQUIRY_REQUIREMENTS)[number];

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  context: string;
}

/**
 * Real client testimonials paraphrased for editorial length while preserving original meaning.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't1',
    quote:
      'Very good experience with their modular furniture work. Design, material quality, finishing and installation were all handled professionally, with neat detailing and timely execution. A reliable option for modular kitchens, wardrobes, TV units and customized furniture.',
    attribution: 'Verified Client',
    context: 'Modular Furniture & Kitchen',
  },
  {
    id: 't2',
    quote:
      'We had an amazing experience with our 2 BHK interior. Everything turned out even better than we expected, and the team is very punctual about work and dates.',
    attribution: 'Verified Client',
    context: '2 BHK Home Interior',
  },
  {
    id: 't3',
    quote:
      'The office tables were perfectly designed and fitted, with great finishing and quality. Very professional work.',
    attribution: 'Verified Client',
    context: 'Office Furniture',
  },
  {
    id: 't4',
    quote:
      'We came with simple requirements and Jetha ji understood them perfectly, without even needing 3D/4D previews. From design to handover the process was smooth, professional and complaint-free, and the craftsmanship, finishing and timely delivery exceeded expectations.',
    attribution: 'Verified Client',
    context: 'Design to Handover',
  },
  {
    id: 't5',
    quote:
      'They understood our requirements and executed the project with beautiful precision. The materials are durable and of excellent quality, the work was completed ahead of schedule, and the onsite team was professional and courteous.',
    attribution: 'Verified Client',
    context: 'Turnkey Interior Execution',
  },
];

export const CLIENT_THEMES = [
  {
    title: 'Neat Finishing',
    description: 'Clean edge detailing, balanced alignment, and careful final fitting across every unit.',
  },
  {
    title: 'Quality Materials',
    description: 'Durable, thoughtfully chosen materials built for everyday living and long-term use.',
  },
  {
    title: 'Punctual Execution',
    description: 'Respect for agreed schedules and dependable site progress from start to finish.',
  },
  {
    title: 'Professional Team',
    description: 'Courteous onsite installation and responsive owner-led coordination throughout.',
  },
  {
    title: 'Design to Handover',
    description: 'A smooth, complaint-free process turning clear requirements into finished spaces.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Requirement Discussion',
    description:
      'We listen carefully to how you live, work, and store so every layout decision starts with your practical needs.',
  },
  {
    number: '02',
    title: 'Design & Planning',
    description:
      'Proportions, storage zones, finishes, and workflows are mapped out clearly before fabrication begins.',
  },
  {
    number: '03',
    title: 'Execution & Installation',
    description:
      'Custom woodwork and modular elements are crafted and fitted onsite with neat detailing and courteous coordination.',
  },
  {
    number: '04',
    title: 'Handover',
    description:
      'Every cabinet, hinge, edge, and surface is inspected carefully so you step into a complete, ready-to-use space.',
  },
] as const;
