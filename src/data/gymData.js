/**
 * CENTRALIZED BUSINESS DATA — OMKAR GYM
 * Edit contact details, social links, pricing, timings, trainers, and copy here.
 * Every page and component reads directly from this single source of truth.
 */

export const GYM_INFO = {
  brandName: 'OMKAR GYM',
  tagline: 'DISCIPLINE BUILT IN IRON.',
  shortLocation: 'Dindoshi, Malad East, Mumbai',
  neighborhoodTag: 'DINDOSHI, MALAD EAST • MUMBAI',

  // --- DIRECT CONTACT (Editable) ---
  phoneDisplay: '+91 88506 16546',
  phoneRaw: '+918850616546',
  callHref: 'tel:+918850616546',
  whatsappNumber: '918850616546',
  whatsappLink:
    'https://wa.me/918850616546?text=Hi%20Omkar%20Gym%2C%20I%20would%20like%20to%20book%20a%20Free%20Trial%20session.',

  // --- EMAIL / GMAIL (Editable) ---
  email: 'omkarmanjrekar10@gmail.com',
  emailHref: 'mailto:omkarmanjrekar10@gmail.com',

  // --- SOCIAL PROFILES (Editable alongside Gmail) ---
  instagramHandle: '@btwitsomi',
  instagramUrl: 'https://instagram.com/btwitsomi',
  linkedinLabel: 'Omkar Manjrekar',
  linkedinUrl: 'https://www.linkedin.com/in/omkarmanjrekar', // Editable LinkedIn profile URL

  // --- LOCATION & LIVE MAPS (Editable) ---
  addressLine1: '14/A, near Prayag Heights, Shivdham Complex',
  addressLine2: 'Dindoshi, Malad East, Mumbai, Maharashtra 400097',
  fullAddress:
    '14/A, near Prayag Heights, Shivdham Complex, Dindoshi, Malad East, Mumbai, Maharashtra 400097',
  liveMapUrl:
    'https://www.google.com/maps/search/?api=1&query=14%2FA%2C+near+Prayag+Heights%2C+Shivdham+Complex%2C+Dindoshi%2C+Malad+East%2C+Mumbai%2C+Maharashtra+400097',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=14%2FA%2C%20near%20Prayag%20Heights%2C%20Shivdham%20Complex%2C%20Dindoshi%2C%20Malad%20East%2C%20Mumbai%2C%20Maharashtra%20400097&t=&z=16&ie=UTF8&iwloc=&output=embed',

  // --- OPERATING HOURS (Editable) ---
  timings: {
    weekdays: 'Mon–Sat: 6:00 AM – 10:30 PM',
    sunday: 'Sun: 8:00 AM – 1:00 PM',
    weekdayHours: '6:00 AM – 10:30 PM',
    sundayHours: '8:00 AM – 1:00 PM',
  },
};

export function buildWhatsAppTrialUrl({ name, phone, goal, slot, notes } = {}) {
  const parts = ['Hi Omkar Gym, I would like to book a Free Trial session.'];
  if (name) parts.push(`Name: ${name}`);
  if (phone) parts.push(`Phone: ${phone}`);
  if (goal) parts.push(`Goal: ${goal}`);
  if (slot) parts.push(`Preferred Slot: ${slot}`);
  if (notes) parts.push(`Notes: ${notes}`);
  return `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(
    parts.join('\n')
  )}`;
}

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Programs', path: '/programs' },
  { label: 'Facility', path: '/facility' },
  { label: 'Trainers', path: '/trainers' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    id: 'hero-1',
    image: '/images/hero-1.jpg',
    alt: 'Architectural strength floor inside Omkar Gym with matte black steel power racks and warm oak walls',
    indexLabel: '01 / MAIN FLOOR',
  },
  {
    id: 'hero-2',
    image: '/images/hero-2.jpg',
    alt: 'Focused Indian athlete preparing for a heavy deadlift on an inlaid oak lifting platform at Omkar Gym',
    indexLabel: '02 / IRON DISCIPLINE',
  },
  {
    id: 'hero-3',
    image: '/images/hero-3.jpg',
    alt: 'Tiered matte black knurled iron dumbbell gallery with warm architectural cove lighting',
    indexLabel: '03 / PRECISION GEAR',
  },
];

export const METRICS_STRIP = [
  {
    index: '01',
    value: 'PRO IRON',
    label: 'Calibrated racks & commercial-grade floor',
  },
  {
    index: '02',
    value: 'CERTIFIED',
    label: 'Hands-on coaches guiding every session',
  },
  {
    index: '03',
    value: '6 AM – 10:30 PM',
    label: 'Mon–Sat · Sun 8:00 AM – 1:00 PM',
  },
  {
    index: '04',
    value: 'MALAD EAST',
    label: 'Shivdham Complex, Dindoshi',
  },
];

export const EXPERIENCE_BENTO = [
  {
    id: 'programs',
    index: '01 // DISCIPLINES',
    title: 'Training Programs',
    description:
      'Structured strength, conditioning, 1-on-1 coaching, and body recomposition engineered for measurable progress.',
    image: '/images/program-strength.jpg',
    alt: 'Focused athlete gripping a loaded matte black deadlift barbell on an oak platform',
    to: '/programs',
    cta: 'Explore Programs',
  },
  {
    id: 'facility',
    index: '02 // ARCHITECTURE',
    title: 'The Facility',
    description:
      'Raw concrete, warm oak, matte black free weights, dedicated lifting platforms, turf lane, and recovery space.',
    image: '/images/facility-squat-racks.jpg',
    alt: 'Linear row of matte black lifting racks and calibrated iron plates',
    to: '/facility',
    cta: 'Tour Facility',
  },
  {
    id: 'trainers',
    index: '03 // COACHING',
    title: 'Our Coaches',
    description:
      'Experienced coaches focused on biomechanics, progressive overload, and sustainable habit-driven transformation.',
    image: '/images/trainer-1.jpg',
    alt: 'Head strength coach portrait inside the dark concrete gym studio',
    to: '/trainers',
    cta: 'Meet Coaches',
  },
];

export const PROGRAMS = [
  {
    id: 'strength-hypertrophy',
    index: '01',
    category: 'BARBELL & RESISTANCE',
    title: 'Strength & Hypertrophy',
    subtitle: 'Build dense muscle and foundational force with progressive programming.',
    description:
      'Built around compound barbell mechanics—squat, bench, hinge, and overhead press—paired with targeted accessory work. Every block tracks volume, tempo, and load progression so you build lasting strength without guesswork.',
    image: '/images/program-strength.jpg',
    alt: 'Focused Indian male athlete gripping a loaded matte black deadlift barbell on an inlaid oak platform',
    duration: '60 – 75 Min',
    frequency: '4–5 Days / Week',
    audience: ['Beginners to Advanced', 'Muscle Gain', 'Strength Focus'],
    highlights: [
      'Structured 8-week progressive overload mesocycles',
      'Form checks on compound barbell lifts from floor coaches',
      'Dedicated power racks, bumper plates, and micro-loading',
      'Balanced hypertrophy volume for symmetry and joint longevity',
    ],
  },
  {
    id: 'functional-conditioning',
    index: '02',
    category: 'ATHLETIC CAPACITY',
    title: 'Functional Conditioning',
    subtitle: 'Engineered stamina, agility, and real-world work capacity on the turf.',
    description:
      'High-intent sled pushes, kettlebell complexes, curved treadmill intervals, and rotational core drills designed to sharpen your cardiovascular engine while keeping hard-earned muscle intact.',
    image: '/images/program-functional.jpg',
    alt: 'Focused Indian female athlete pushing a matte black prowler sled across dark conditioning turf',
    duration: '45 – 60 Min',
    frequency: '3–4 Days / Week',
    audience: ['Stamina & Speed', 'Fat Loss', 'Busy Professionals'],
    highlights: [
      'Dedicated indoor turf lane with weighted prowler sleds',
      'Metabolic energy-system intervals tailored to fitness level',
      'Mobility prep and thoracic warm-ups built into every block',
      'Joint-friendly conditioning that builds athletic resilience',
    ],
  },
  {
    id: 'personal-coaching',
    index: '03',
    category: 'BESPOKE MENTORSHIP',
    title: '1-on-1 Personal Coaching',
    subtitle: 'Unwavering accountability, custom periodization, and private coaching focus.',
    description:
      'Work directly with a dedicated Omkar Gym coach through movement screening, custom training blocks, practical nutrition guidance around Indian home-cooked meals, and bi-weekly physique & strength reviews.',
    image: '/images/program-coaching.jpg',
    alt: 'Private rack bay and matte black free weights coaching floor framed by warm walnut walls and concrete beams',
    duration: '60 Min Dedicated',
    frequency: '3–5 Sessions / Week',
    audience: ['Executives', 'First-Time Lifters', 'Injury Rehab Prep'],
    highlights: [
      'Comprehensive posture & mobility movement screening on day one',
      'Personalized workout log and load progression updated weekly',
      'Sustainable Indian-diet macro and meal structure guidance',
      'Direct WhatsApp check-ins and flexible scheduling slots',
    ],
  },
  {
    id: 'body-recomposition',
    index: '04',
    category: 'PHYSIQUE ARCHITECTURE',
    title: 'Body Recomposition',
    subtitle: 'Shed stubborn fat while sculpting lean muscle—no crash diets required.',
    description:
      'Designed for members seeking a sharper, leaner physique through a disciplined blend of resistance training, smart caloric targets, step-count architecture, and consistent sleep/recovery tracking.',
    image: '/images/program-recomp.jpg',
    alt: 'Tiered matte black dumbbell gallery and full-height mirrors lit by warm architectural cove lighting',
    duration: '60 Min',
    frequency: '4–5 Days / Week',
    audience: ['Fat Loss & Tone', 'Lean Muscle', 'Long-Term Health'],
    highlights: [
      'Strength-first programming to preserve metabolic muscle mass',
      'Bi-weekly tape measurements, photos, and trend tracking',
      'Realistic daily protein targets tailored to vegetarian & non-veg diets',
      'Zero gimmicks—built for sustainable results you keep year-round',
    ],
  },
];

export const FACILITY_GALLERY = [
  {
    id: 'free-weights',
    index: '01',
    title: 'Free Weights Floor',
    zone: 'STRENGTH WING',
    description:
      'Heavy-duty matte black benches, Olympic knurled barbells, and vulcanized plates arranged with generous lifting clearance.',
    image: '/images/facility-free-weights.jpg',
    alt: 'Free weights zone with matte black benches, stacked bumper plates, and dumbbells beside tall windows',
    spanClass: 'md:col-span-7 md:row-span-2',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full md:min-h-[460px]',
  },
  {
    id: 'squat-racks',
    index: '02',
    title: 'Squat & Deadlift Bays',
    zone: 'IRON BAY',
    description:
      'Symmetric rows of heavy-duty matte black power cages and calibrated bumper plates built for focused compound lifting.',
    image: '/images/facility-squat-racks.jpg',
    alt: 'Symmetric matte black steel power racks lined against raw concrete and warm oak wall paneling',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dumbbells',
    index: '03',
    title: 'Dumbbell Gallery',
    zone: 'ACCESSORY ZONE',
    description:
      'Full progressive run of precision-balanced knurled dumbbells along frameless full-height studio mirrors.',
    image: '/images/facility-dumbbells.jpg',
    alt: 'Custom matte black steel dumbbell rack under warm architectural grazing light',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'turf',
    index: '04',
    title: 'Conditioning Turf Lane',
    zone: 'ATHLETIC DECK',
    description:
      'Dark charcoal shock-absorbing sprint turf equipped with weighted prowler sleds, cast-iron kettlebells, and slam balls.',
    image: '/images/facility-turf.jpg',
    alt: 'Indoor charcoal sprint turf lane flanked by matte black kettlebells and a prowler sled',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'cardio',
    index: '05',
    title: 'Cardio Deck',
    zone: 'ENDURANCE SUITE',
    description:
      'All-black curved slat treadmills, rowers, and climbers oriented toward soft diffused architectural daylight.',
    image: '/images/facility-cardio.jpg',
    alt: 'Minimalist cardio zone with all-black curved treadmills and rowers',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'recovery',
    index: '06',
    title: 'Mobility & Functional Corner',
    zone: 'RESTORATION',
    description:
      'Warm walnut-and-concrete corner organized with cast-iron kettlebells, matte black medicine balls, and calm ambient light for warm-ups and mobility work.',
    image: '/images/facility-recovery.jpg',
    alt: 'Minimalist warm-up and mobility corner with walnut cabinetry, cast-iron kettlebells, and matte black medicine balls',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
];

export const AMENITIES = [
  {
    title: 'Climate-Controlled Floor',
    detail: 'Balanced air circulation and temperature for focused heavy sessions year-round in Mumbai humidity.',
  },
  {
    title: 'Clean Changing & Lockers',
    detail: 'Secure day lockers, spotless washrooms, and fresh minimalist stone interiors.',
  },
  {
    title: 'Filtered Hydration Station',
    detail: 'Complimentary chilled RO water refill point right next to the conditioning deck.',
  },
  {
    title: 'Dedicated Lifting Platforms',
    detail: 'Shock-absorbing oak-and-rubber platforms built for deadlifts, cleans, and heavy squats.',
  },
  {
    title: 'Curated Soundscape',
    detail: 'Tuned acoustic volume—motivating energy without ear-splitting nightclub distortion.',
  },
  {
    title: 'Accessible Parking & Transit',
    detail: 'Conveniently located near Prayag Heights & Shivdham Complex, minutes from Western Express Highway.',
  },
];

export const TRAINERS = [
  {
    id: 'omkar-manjrekar',
    index: '01',
    name: 'Omkar Manjrekar',
    role: 'Founder & Head Strength Coach',
    experience: '8+ Years Coaching',
    image: '/images/trainer-1.jpg',
    alt: 'Omkar Manjrekar, Founder and Head Strength Coach at Omkar Gym',
    specializations: ['Powerbuilding', 'Strength Biomechanics', 'Body Recomposition'],
    certifications: [
      'Certified Strength & Conditioning Specialist',
      'K11 / Advanced Biomechanics Track',
      'Sports Nutrition & Indian Diet Planning',
    ],
    bio: 'Leads programming philosophy at Omkar Gym with a calm, no-shortcut emphasis on clean technique, structured progressive overload, and sustainable lifelong strength.',
  },
  {
    id: 'riya-deshmukh',
    index: '02',
    name: 'Riya Deshmukh',
    role: 'Conditioning & Mobility Coach',
    experience: '6+ Years Coaching',
    image: '/images/trainer-2.jpg',
    alt: 'Riya Deshmukh, Conditioning and Mobility Coach at Omkar Gym',
    specializations: ['Functional Conditioning', 'Mobility & Core', 'Women’s Strength'],
    certifications: [
      'ACE Certified Personal Trainer',
      'Functional Range & Mobility Specialist',
      'Pre & Post-Natal Safe Strength',
    ],
    bio: 'Specializes in building resilient joints, athletic endurance, and confident barbell fundamentals—helping busy Malad professionals move sharply and pain-free.',
  },
  {
    id: 'siddharth-kulkarni',
    index: '03',
    name: 'Siddharth Kulkarni',
    role: 'Hypertrophy & Transformation Coach',
    experience: '5+ Years Coaching',
    image: '/images/trainer-3.jpg',
    alt: 'Siddharth Kulkarni, Hypertrophy and Transformation Coach at Omkar Gym',
    specializations: ['Hypertrophy Programming', 'Fat Loss Recomp', 'Executive Coaching'],
    certifications: [
      'REPS Level 4 Personal Trainer',
      'Evidence-Based Hypertrophy Coaching',
      'Metabolic Conditioning & Recovery',
    ],
    bio: 'Pairs disciplined weekly training metrics with practical meal routines tailored to Mumbai work schedules so clients transform without living in the kitchen.',
  },
];

export const PRICING_PLANS = [
  {
    id: 'monthly',
    index: '01',
    name: 'Monthly',
    subtitle: 'Flexible month-to-month access with full studio privileges.',
    price: '₹3,500',
    period: '/ month',
    effectiveRate: 'Billed monthly · Zero long-term lock-in',
    highlighted: false,
    badge: null,
    features: [
      'Unlimited floor access (Mon–Sun timings)',
      'Free initial movement & goal orientation',
      'Access to free weights, racks, turf & cardio deck',
      'Locker & hydration station access',
      'Floor coach guidance on basic form checks',
    ],
    ctaLabel: 'Claim Free Trial',
  },
  {
    id: 'quarterly',
    index: '02',
    name: 'Quarterly',
    subtitle: 'Our most chosen block for visible strength and physique shifts.',
    price: '₹9,000',
    period: '/ 3 months',
    effectiveRate: 'Equals ₹3,000 / month · Save ₹1,500',
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      'Everything included in Monthly membership',
      'Structured 12-week progressive workout blueprint',
      '2 body-composition & strength review sessions',
      'Practical Indian nutrition & protein roadmap',
      'Up to 10 days membership freeze eligibility',
    ],
    ctaLabel: 'Claim Free Trial',
  },
  {
    id: 'annual',
    index: '03',
    name: 'Annual',
    subtitle: 'Full-year commitment for serious consistency and peak value.',
    price: '₹28,000',
    period: '/ year',
    effectiveRate: 'Equals ₹2,333 / month · Save ₹14,000',
    highlighted: false,
    badge: 'BEST VALUE',
    features: [
      'Everything included in Quarterly membership',
      'Quarterly 1-on-1 training program updates',
      'Priority booking for Personal Training slots',
      'Up to 30 days travel/medical membership freeze',
      '2 complimentary guest trial passes for friends',
    ],
    ctaLabel: 'Claim Free Trial',
  },
];

export const PRICING_FAQS = [
  {
    id: 'p-faq-1',
    question: 'Are there any hidden registration or card fees?',
    answer:
      'No hidden charges. Your membership rate includes full access to every training zone, initial floor orientation, and day-locker access. Personal Training packages are optional and priced transparently based on session frequency.',
  },
  {
    id: 'p-faq-2',
    question: 'Can I upgrade from Monthly to Quarterly or Annual later?',
    answer:
      'Yes. Within your first 14 days on a Monthly plan, we credit your full payment toward a Quarterly or Annual upgrade so you never pay twice.',
  },
  {
    id: 'p-faq-3',
    question: 'Is Personal Training included in these memberships?',
    answer:
      'Floor coaches are always present for spotting and brief form guidance. Dedicated 1-on-1 Personal Coaching is available as an add-on plan tailored around 12, 16, or 24 sessions per month—ask during your free trial.',
  },
  {
    id: 'p-faq-4',
    question: 'Do I have to pay before trying the gym?',
    answer:
      'Never. Book your complimentary Free Trial session first, experience the equipment, meet our coaches, and only decide once you feel right at home.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Finally a gym in Malad East that feels calm, serious, and thoughtfully designed. Zero loud chaos, spotless racks, and coaches who actually correct your squat depth.',
    name: 'Karan Mehta',
    role: 'Member · 14 Months · Dindoshi',
    result: '+18 kg Deadlift PR',
  },
  {
    id: 't2',
    quote:
      'I joined as a complete beginner hesitant about lifting heavy. Omkar’s team built my confidence week by week with clear form cues and realistic home-food macros.',
    name: 'Ananya Nair',
    role: '1-on-1 Coaching · 9 Months',
    result: 'Body Recomposition',
  },
  {
    id: 't3',
    quote:
      'The 6:30 AM slot runs like clockwork. Clean lighting, heavy knurled dumbbells, proper turf space, and everyone respects the floor. Easily the best studio in the complex.',
    name: 'Rohan Joshi',
    role: 'Annual Member · Malad East',
    result: 'Consistent 5×/Week',
  },
];

export const HOME_FAQS = [
  {
    id: 'faq-1',
    question: 'How does the Free Trial session work?',
    answer:
      'Book your preferred slot via our Free Trial form or WhatsApp. Arrive 10 minutes early in training wear and clean indoor shoes—our coach gives you a short studio tour, discusses your goals, and walks you through a focused 45–60 minute workout.',
  },
  {
    id: 'faq-2',
    question: 'What are the gym timings during weekdays and Sundays?',
    answer:
      'We are open Monday to Saturday from 6:00 AM to 10:30 PM, and on Sundays from 8:00 AM to 1:00 PM. Morning rush peaks between 6:30–8:30 AM, while late mornings and early afternoons are extra quiet.',
  },
  {
    id: 'faq-3',
    question: 'I am a complete beginner. Will someone guide me?',
    answer:
      'Absolutely. Every new member receives an initial orientation covering safe rack setup, movement fundamentals, and a starter routine. Our floor coaches remain active on the floor to assist with form and spotting at no extra cost.',
  },
  {
    id: 'faq-4',
    question: 'How do 1-on-1 Personal Training sessions work?',
    answer:
      'Personal Training pairs you with a dedicated coach who builds your custom lifting progression, checks every rep, manages Indian diet macros around your lifestyle, and tracks weekly metrics. We offer 3×, 4×, and 5× weekly packs.',
  },
  {
    id: 'faq-5',
    question: 'Can I freeze or pause my membership while travelling?',
    answer:
      'Yes. Quarterly plans support up to 10 days of freeze time and Annual plans include up to 30 days for travel or medical recovery. Simply notify us on WhatsApp 48 hours before you pause.',
  },
  {
    id: 'faq-6',
    question: 'Where exactly is Omkar Gym located and is parking available?',
    answer:
      'Find us at 14/A, near Prayag Heights, Shivdham Complex, Dindoshi, Malad East, Mumbai 400097. Two-wheeler and limited street/complex parking are available nearby, and we are a quick ride from the Western Express Highway and Dindoshi Metro.',
  },
];

export const TRIAL_GOALS = [
  'Muscle Gain',
  'Fat Loss',
  'Strength',
  'General Fitness',
];

export const TRIAL_SLOTS = [
  'Early Morning (6:00 – 8:30 AM)',
  'Late Morning (8:30 – 12:00 PM)',
  'Afternoon (12:00 – 4:30 PM)',
  'Evening (4:30 – 7:30 PM)',
  'Late Evening (7:30 – 10:30 PM)',
  'Sunday Morning (8:00 AM – 1:00 PM)',
];
