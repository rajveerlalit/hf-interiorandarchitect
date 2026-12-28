export type PortfolioCategory =
  | 'All'
  | 'Living & Dining'
  | 'Modular Kitchen'
  | 'Bedrooms'
  | 'Commercial'
  | 'Architecture';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  areaSqFt: number;
  year: number;
  timelineWeeks: number;
  image: string;
  alt: string;
  summary: string;
  materials: string[];
  deliverables: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  typicalTimeline: string;
  startingRateLabel: string;
  materials: string;
  deliverables: string[];
  whatsappTopic: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  duration: string;
  description: string;
}

export interface ReviewTheme {
  title: string;
  detail: string;
}

export const BUSINESS_INFO = {
  name: 'H F Interior & Architect',
  shortName: 'H F Interior',
  established: 2007,
  rating: '4.9',
  ratingCountLabel: '150+ ratings across local listings & Google',
  phoneDisplay: '+91 99990 26560',
  phoneRaw: '919999026560',
  telHref: 'tel:+919999026560',
  googleProfileUrl: 'https://share.google/gnE7pwIpDWx9PaYv7',
  addressLine1: 'A-2, Sector-2, Panchsheel Greens 2',
  addressLine2: 'Greater Noida West, Uttar Pradesh 203207',
  fullAddress:
    'A-2, Sector-2, Panchsheel Greens 2, Greater Noida West, Uttar Pradesh 203207, India',
  serviceArea: 'Greater Noida West · Noida · Ghaziabad · Delhi NCR',
  hoursPrimary: 'Opens 10:00 AM daily',
  hoursNote: 'Call ahead to confirm evening or Sunday studio visits',
} as const;

export const HERO_IMAGE = {
  src: './src/assets/images/hero_living_room_1798447120400.jpg',
  alt: 'Sunlit contemporary living room designed with fluted walnut paneling, honed travertine table, and soft neutral drapery',
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Living & Dining',
  'Modular Kitchen',
  'Bedrooms',
  'Commercial',
  'Architecture',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'courtyard-living-suite',
    title: 'Double-Height Living Suite',
    category: 'Living & Dining',
    location: 'Greater Noida West',
    areaSqFt: 620,
    year: 2025,
    timelineWeeks: 8,
    image: './src/assets/images/hero_living_room_1798447120400.jpg',
    alt: 'Double-height contemporary living room with custom fluted walnut media wall and linen sectional sofa',
    summary:
      'A calm, daylight-first living room anchored by a full-height fluted walnut media wall, recessed warm linear lighting, and low-profile upholstered seating.',
    materials: ['Smoked Walnut Veneer', 'Honed Travertine', 'Architectural Sheer Linen', 'Warm 3000K Cove LEDs'],
    deliverables: ['3D Concept & Lighting Layout', 'Custom Carpentry & TV Unit', 'False Ceiling & Curtain Pelmets', 'Furniture & Soft Styling'],
    featured: true,
  },
  {
    id: 'greige-walnut-kitchen',
    title: 'Matte Greige & Walnut Kitchen',
    category: 'Modular Kitchen',
    location: 'Panchsheel Greens 2',
    areaSqFt: 240,
    year: 2025,
    timelineWeeks: 5,
    image: './src/assets/images/portfolio_modular_kitchen_1798447122528.jpg',
    alt: 'Handleless matte warm-greige modular kitchen with fluted walnut island and veined marble countertop',
    summary:
      'Handleless modular cabinetry paired with a waterfall veined stone island, built on moisture-resistant BWR carcassing with soft-close European hardware.',
    materials: ['BWR Marine Plywood', 'Anti-Fingerprint Acrylic', 'Fluted Walnut Base', 'Veined Quartz Waterfall'],
    deliverables: ['Ergonomic Work-Triangle Plan', 'Factory-Finish Modular Units', 'Chimney & Appliance Integration', 'Under-Cabinet Task Lighting'],
  },
  {
    id: 'travertine-dining-salon',
    title: 'Travertine Dining & Crockery Salon',
    category: 'Living & Dining',
    location: 'Techzone 4, Noida Ext.',
    areaSqFt: 480,
    year: 2025,
    timelineWeeks: 7,
    image: './src/assets/images/portfolio_dining_lounge_1798447122488.jpg',
    alt: 'Modern dining salon featuring an eight-seater honed travertine table and backlit fluted glass crockery cabinet',
    summary:
      'Open-plan dining and family lounge anchored by a sculptural stone table, limewash plaster backdrop, and floor-to-ceiling fluted glass crockery storage.',
    materials: ['Limewash Texture Paint', 'Fluted Tinted Glass', 'Solid Ash & Walnut Wood', 'Brushed Bronze Pendant'],
    deliverables: ['Space Flow & Partitioning', 'Built-in Crockery Console', 'Decorative Lighting Plan', 'Custom Dining Joinery'],
  },
  {
    id: 'serene-master-suite',
    title: 'Walnut Slat Master Bedroom',
    category: 'Bedrooms',
    location: 'Sector 1, Greater Noida West',
    areaSqFt: 360,
    year: 2024,
    timelineWeeks: 6,
    image: './src/assets/images/portfolio_master_bedroom_1798447120391.jpg',
    alt: 'Serene master bedroom with upholstered bouclé headboard, vertical walnut slats, and recessed ceiling glow',
    summary:
      'Quiet hotel-grade bedroom detailing combining acoustic vertical walnut slats, floating bedside storage, and concealed cove lighting in a gypsum ceiling.',
    materials: ['Engineered Oak Flooring', 'Stone Bouclé Upholstery', 'Natural Walnut Louvers', 'Gypsum Cove Ceiling'],
    deliverables: ['Walk-in Wardrobe Coordination', 'Headboard & Wall Paneling', 'Concealed Electrical Routing', 'Ambient Dimming Setup'],
  },
  {
    id: 'boutique-executive-studio',
    title: 'Glass-Partition Executive Office',
    category: 'Commercial',
    location: 'Noida Expressway',
    areaSqFt: 1150,
    year: 2025,
    timelineWeeks: 9,
    image: './src/assets/images/portfolio_executive_office_1798447122708.jpg',
    alt: 'Minimalist executive conference room with slimline black glass partitions and built-in charcoal shelving library',
    summary:
      'A focused leadership cabin and collaborative studio divided by slimline acoustic glass partitions, dark oak joinery, and integrated sample shelving.',
    materials: ['Anodized Aluminium Glass Grid', 'Matte Charcoal Laminate', 'Solid Oak Conference Table', 'Linear Recessed Profiles'],
    deliverables: ['Commercial Zoning & BOQ', 'Acoustic Glazing & Partitions', 'Library & Display Millwork', 'HVAC & Electrical Fit-Out'],
  },
  {
    id: 'atrium-foyer-architecture',
    title: 'Double-Height Atrium & Staircase',
    category: 'Architecture',
    location: 'Greater Noida',
    areaSqFt: 540,
    year: 2024,
    timelineWeeks: 14,
    image: './src/assets/images/portfolio_architectural_elevation_1798447122678.jpg',
    alt: 'Contemporary double-height entrance foyer with travertine cladding, oak floating staircase, and overhead skylight',
    summary:
      'Full architectural entry sequence bringing natural zenithal light down through a skylight onto pale travertine cladding and solid oak floating treads.',
    materials: ['Vein-Cut Travertine Cladding', 'Cantilevered Solid Oak', 'Toughened Low-Iron Glass', 'Architectural Skylight'],
    deliverables: ['Architectural Floor Plans', 'Structural Staircase Drawings', 'Elevation & Cladding Details', 'Site Supervision'],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'turnkey-residential',
    index: '01',
    title: 'Full Home Turnkey Interiors',
    shortDesc:
      'End-to-end design, carpentry, civil upgrades, electrical, painting, and final handover for 2BHK, 3BHK, 4BHK apartments and independent villas.',
    typicalTimeline: '8 – 14 weeks',
    startingRateLabel: 'Custom BOQ after site visit',
    materials: 'IS:710 BWR ply, HDHMR boards, PU / laminate / veneer finishes, branded hardware',
    deliverables: [
      'Complete 2D layout & photorealistic 3D views',
      'Room-wise itemized Bill of Quantities (BOQ)',
      'Dedicated site supervision & milestone updates',
      'Final deep cleaning & snag-list handover',
    ],
    whatsappTopic: 'Full Home Turnkey Interiors',
  },
  {
    id: 'modular-kitchen-wardrobes',
    index: '02',
    title: 'Modular Kitchens & Wardrobes',
    shortDesc:
      'Precision-built kitchens and floor-to-ceiling wardrobes tailored for daily Indian cooking, storage volume, and moisture durability.',
    typicalTimeline: '4 – 6 weeks',
    startingRateLabel: 'Quoted per running sq. ft.',
    materials: 'Marine ply / HDHMR carcass, acrylic, matte PU or fluted laminate, soft-close channels',
    deliverables: [
      'Ergonomic work-triangle & storage zoning',
      'Corner units, tall pantries, and cutlery organizers',
      'Quartz/granite countertop & backsplash installation',
      'Chimney, hob, sink & appliance cut-out alignment',
    ],
    whatsappTopic: 'Modular Kitchen & Wardrobes',
  },
  {
    id: 'architectural-planning',
    index: '03',
    title: 'Architectural Planning & 3D Visualization',
    shortDesc:
      'Practical floor plans, front elevations, structural coordination, Vastu-aligned layouts, and realistic renders before site work begins.',
    typicalTimeline: '2 – 4 weeks',
    startingRateLabel: 'Consultation-based fee',
    materials: 'CAD working drawings, plumbing/electrical schematics, material sample boards',
    deliverables: [
      'Conceptual & final architectural floor plans',
      '3D exterior elevation & interior walkthrough frames',
      'Electrical, lighting & false-ceiling CAD drawings',
      'Material & finish specification schedule',
    ],
    whatsappTopic: 'Architectural Planning & 3D Design',
  },
  {
    id: 'carpentry-woodwork',
    index: '04',
    title: 'Custom Carpentry, Woodwork & False Ceiling',
    shortDesc:
      'Skilled on-site joinery for TV media walls, mandir units, study desks, fluted paneling, doors, and layered POP / gypsum ceilings.',
    typicalTimeline: '3 – 6 weeks',
    startingRateLabel: 'Itemized per unit / sq. ft.',
    materials: 'Seasoned teak/walnut veneers, louvers, Saint-Gobain gypsum boards, profile LED channels',
    deliverables: [
      'Custom TV consoles, foyer cabinets & mandirs',
      'Vertical wall paneling, CNC jaalis & fluted slats',
      'Acoustic gypsum false ceiling with concealed lighting',
      'Duco, PU polish & veneer melamine finishing',
    ],
    whatsappTopic: 'Custom Carpentry & False Ceiling',
  },
  {
    id: 'commercial-fitouts',
    index: '05',
    title: 'Commercial & Office Fit-Outs',
    shortDesc:
      'Clean, durable offices, retail studios, clinics, and showrooms designed to represent your business clearly and run smoothly day to day.',
    typicalTimeline: '6 – 12 weeks',
    startingRateLabel: 'Custom commercial BOQ',
    materials: 'Slimline aluminium glass partitions, acoustic tiles, commercial vinyl/stone flooring',
    deliverables: [
      'Workstation density & conference zoning',
      'Reception counters, storage walls & glass cabins',
      'Structured cabling, lighting & AC duct coordination',
      'Phased execution to meet launch dates',
    ],
    whatsappTopic: 'Commercial & Office Interior Fit-Out',
  },
  {
    id: 'renovation-civil',
    index: '06',
    title: 'Home Renovation & Civil Upgrades',
    shortDesc:
      'Reconfiguring dated layouts, upgrading bathrooms, replacing flooring, electrical rewiring, and waterproofing executed with one coordinated crew.',
    typicalTimeline: '5 – 10 weeks',
    startingRateLabel: 'Based on on-site assessment',
    materials: 'Vitrified/marble tiling, concealed CPVC plumbing, elastomeric waterproofing, texture paints',
    deliverables: [
      'Non-load-bearing wall modification & tiling',
      'Bathroom & kitchen plumbing modernization',
      'Concealed wiring, DB panel & inverter routing',
      'Repainting, polish restoration & plaster repairs',
    ],
    whatsappTopic: 'Home Renovation & Civil Work',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Site Visit & Discovery',
    duration: 'Week 1',
    description:
      'We inspect the site in person, measure every wall accurately, understand your storage priorities, and align on a realistic budget range.',
  },
  {
    index: '02',
    title: '3D Design & Itemized BOQ',
    duration: 'Weeks 2 – 3',
    description:
      'You review space plans, 3D visual concepts, and actual laminate, veneer, and stone samples alongside a transparent line-by-line cost sheet.',
  },
  {
    index: '03',
    title: 'Crafted Execution',
    duration: 'Weeks 4 – 10',
    description:
      'In-house carpenters, electricians, ceiling crews, and finishers execute to drawing specifications with regular progress photos and site walk-throughs.',
  },
  {
    index: '04',
    title: 'Snag Check & Handover',
    duration: 'Final Week',
    description:
      'Every hinge, drawer channel, light switch, and polish corner is inspected together before final handover so the space is ready to move into.',
  },
];

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    title: 'Execution & Carpentry Quality',
    detail:
      'Consistently commended for crisp woodwork finish, clean alignment on modular cabinets, and durable material selection.',
  },
  {
    title: 'Timely, Practical Delivery',
    detail:
      'Homeowners across Greater Noida West note structured supervision and realistic schedules that respect handover dates.',
  },
  {
    title: 'Balanced Aesthetics & Budget',
    detail:
      'Known for translating modern design ideas into functional, livable layouts without unnecessary cost escalation.',
  },
];

export const PROPERTY_TYPES = [
  '2BHK Apartment',
  '3BHK Apartment',
  '4BHK / Penthouse',
  'Independent Villa / Plot',
  'Office / Commercial Space',
  'Renovation / Single Room',
];

export const SCOPE_OPTIONS = [
  'Full Home Turnkey Interiors',
  'Modular Kitchen & Wardrobes',
  'Living Room & Bedroom Styling',
  'Architectural Planning & 3D Design',
  'Custom Carpentry & False Ceiling',
  'Commercial & Office Fit-Out',
  'Home Renovation & Civil Work',
];
