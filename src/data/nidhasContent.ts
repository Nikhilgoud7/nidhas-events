export interface PillarItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  included: string[];
  idealFor: string;
  isFlexible?: boolean;
}

export type EventCategory =
  | 'All'
  | 'Government'
  | 'Corporate'
  | 'Hospitality'
  | 'Entertainment';

export interface CaseStudyItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  eyebrow: string;
  locationOrTag: string;
  featured?: boolean;
  /** Optional compressed on-site photo path (e.g. '/images/events/irc.webp') */
  imageSrc?: string;
  imageAlt?: string;
  clientNeed: string;
  whatWeProvided: string;
  result: string;
}

export interface EventStripItem {
  name: string;
  meta: string;
}

export interface ProcessStage {
  step: number;
  label: string;
  title: string;
  summary: string;
  details: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'NIDHAS',
  subBrand: 'Events',
  city: 'HYDERABAD',
  location: 'Hyderabad, Telangana',
  serviceArea: 'Hyderabad, Telangana',
  tagline: 'Your Moments, Our Magic.',
  promise: 'One enquiry. One team. Zero stress.',
  descriptor: 'EVENT MANAGEMENT · HYDERABAD',
  bannerQuote: 'A dependable team for events that matter.',
  bannerSub: 'EVENT MANAGEMENT & ON-GROUND SUPPORT',
  primaryPhoneDisplay: '+91 91829 66271',
  primaryPhoneRaw: '919182966271',
  secondaryPhoneDisplay: '+91 90325 36030',
  secondaryPhoneRaw: '919032536030',
  // Update to branded domain email (e.g. hello@nidhasevents.in) once configured
  email: 'nidhasevents@gmail.com',
} as const;

export const ABOUT = {
  eyebrow: 'ABOUT US · ON-GROUND LEADERSHIP',
  heading: 'Hyderabad Coordinator & Section-Lead Model',
  summaryLines: [
    'NIDHAS is a Hyderabad-based event management and staffing team built around accountable on-ground execution—from preparation through final wrap.',
    'Every deployment is led by a dedicated NIDHAS on-site coordinator overseeing briefed section team leads across ticketing, hall, stage, and crowd operations.',
    'One enquiry brings the right people and services together, with clear role ownership and immediate escalation so organizers stay focused on their guests.',
  ],
  pillars: [
    {
      title: 'One Point of Contact',
      description:
        'A single enquiry aligns the manpower, logistics, and services your event needs.',
    },
    {
      title: 'Trained Teams',
      description:
        'Volunteers and staff are sourced, briefed, and deployed against clear roles.',
    },
    {
      title: 'Flexible Scope',
      description:
        'Book individual functions or combine services seamlessly around your brief.',
    },
  ] satisfies PillarItem[],
  whySummary: [
    {
      title: 'One Contact',
      description: 'A single enquiry for people and services.',
    },
    {
      title: 'Trained Teams',
      description: 'Volunteers briefed against clear roles.',
    },
    {
      title: 'Flexible Scope',
      description: 'Services arranged around your needs.',
    },
  ] satisfies PillarItem[],
};

// Compact Client / Event Strip directly below Hero
export const EVENT_STRIP_ITEMS: EventStripItem[] = [
  { name: 'Global Investors Summit', meta: 'Bharat Future City' },
  { name: 'IRC Telangana', meta: 'HITEC City' },
  { name: 'Deccan Serai', meta: 'Hospitality' },
  { name: '360 Hotel', meta: 'Hospitality' },
  { name: 'TradeIQ', meta: 'Corporate' },
  { name: 'Hyderabad Comic Con', meta: 'Pop Culture' },
  { name: 'Poultry Expo', meta: 'HITEC City' },
];

// Tightened Title Case headings + consistent capitalization across all 8 cards
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Trained Volunteers & Manpower',
    description:
      'Role-briefed sourcing, scheduling, deployment, and live coordination for event operations.',
    included: [
      'Volunteer sourcing & shortlisting',
      'Pre-event role briefing',
      'On-site deployment & supervision',
    ],
    idealFor: 'Summits, expos, conferences, hackathons & large gatherings',
  },
  {
    number: '02',
    title: 'On-Ground Event Support',
    description:
      'Frontline ticketing desks, guest guidance, queue discipline, and event-floor coordination.',
    included: [
      'Ticketing & registration assistance',
      'Guest guidance & queue management',
      'Event-floor & stage coordination',
    ],
    idealFor: 'Public events, conventions, concerts & brand activations',
  },
  {
    number: '03',
    title: 'Food & Catering Support',
    description:
      'Structured food arrangements and catering support matched to event scale and service flow.',
    included: [
      'Food arrangement coordination',
      'Catering support scaled to headcount',
      'Guest-facing hospitality assistance',
    ],
    idealFor: 'Hotels, weddings, corporate events & traditional functions',
  },
  {
    number: '04',
    title: 'Professional Anchors',
    description:
      'Stage hosts and emcees who command the programme flow and keep audiences engaged.',
    included: [
      'Stage hosting & show flow',
      'Audience engagement & announcements',
      'Seamless cueing with event leads',
    ],
    idealFor: 'Conferences, summits, concerts, birthdays & celebrations',
  },
  {
    number: '05',
    title: 'Event Photography',
    description:
      'Event photography coverage delivered through our vetted photography partners and crew.',
    included: [
      'Coverage via photography partners',
      'Schedule-aligned crew coordination',
    ],
    idealFor: 'Corporate events, brand activations, weddings & functions',
  },
  {
    number: '06',
    title: 'Influencer Promotion',
    description:
      'Creator coordination for pre-event buzz, on-site visibility, and promotional campaigns.',
    included: [
      'Influencer sourcing & coordination',
      'Visibility & campaign execution support',
    ],
    idealFor: 'Brand activations, concerts, expos & pop-culture events',
  },
  {
    number: '07',
    title: 'Bouncers & Support Staff',
    description:
      'Disciplined operational and access-control staffing tailored to venue flow and protocol.',
    included: [
      'Bouncer & entry-gate arrangements',
      'Access-control & floor support staff',
    ],
    idealFor: 'Corporate events, concerts, summits & high-footfall venues',
  },
  {
    number: '+',
    title: 'Custom Event Support',
    description:
      'Share your date, venue, expected crowd, and deliverables—we structure a tailored staffing and support plan around your brief.',
    included: [
      'Single service or integrated team',
      'Scoped directly around your brief',
    ],
    idealFor: 'Organizers, brands, hotels & businesses with bespoke briefs',
    isFlexible: true,
  },
];

export const EVENT_CATEGORIES: EventCategory[] = [
  'All',
  'Government',
  'Corporate',
  'Hospitality',
  'Entertainment',
];

// Confident, outcome-focused agency case studies (add imageSrc / imageAlt when real photos are ready)
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'global-investors-summit',
    number: '01',
    title: 'Global Investors Summit',
    category: 'Government',
    eyebrow: 'PRESTIGIOUS · GOVERNMENT SUMMIT',
    locationOrTag: 'BHARAT FUTURE CITY',
    featured: true,
    clientNeed:
      'Dependable, protocol-ready event operations support for a high-profile summit at Bharat Future City.',
    whatWeProvided:
      'Dedicated NIDHAS core ops team embedded within summit event management workflows.',
    result:
      'Disciplined, high-security summit coordination delivering responsive on-ground execution across assigned duties.',
  },
  {
    id: 'irc-telangana',
    number: '02',
    title: 'IRC Telangana',
    category: 'Government',
    eyebrow: 'PRESTIGIOUS · STATE GOVERNMENT',
    locationOrTag: 'HITEC CITY · NOVEMBER',
    featured: true,
    clientNeed:
      'Synchronized multi-zone staffing for a state-level November programme hosted at HITEC City.',
    whatWeProvided:
      'Multi-zone volunteer command spanning ticketing desks, on-ground floor operations, and on-stage assistance.',
    result:
      'Cohesive command across entry, floor, and stage zones with uninterrupted programme support.',
  },
  {
    id: 'deccan-serai',
    number: '03',
    title: 'Deccan Serai',
    category: 'Hospitality',
    eyebrow: 'HOTEL EVENT MANAGEMENT',
    locationOrTag: 'HYDERABAD',
    clientNeed:
      'Polished, guest-ready staffing to reinforce hotel event management operations.',
    whatWeProvided:
      'Role-briefed NIDHAS team deployed directly into hotel floor and guest-facing positions.',
    result:
      'Briefed hospitality floor execution keeping guest flow orderly and service standards seamless.',
  },
  {
    id: '360-hotel',
    number: '04',
    title: '360 Hotel',
    category: 'Hospitality',
    eyebrow: 'HOTEL EVENT MANAGEMENT',
    locationOrTag: 'HYDERABAD',
    clientNeed:
      'Reliable manpower support to maintain smooth pacing during hosted hotel events.',
    whatWeProvided:
      'Trained hospitality event staff aligned with the venue team across active event areas.',
    result:
      'Consistent hospitality floor execution and calm, attentive guest flow from arrival to close.',
  },
  {
    id: 'tradeiq',
    number: '05',
    title: 'TradeIQ',
    category: 'Corporate',
    eyebrow: 'CORPORATE EVENT',
    locationOrTag: 'HYDERABAD',
    clientNeed:
      'Unified staffing, entry security, and active floor coordination under one accountable team.',
    whatWeProvided:
      'Integrated volunteer manpower, bouncer arrangements, and frontline on-ground assistance.',
    result:
      'Single-point execution unifying access control, manpower, and floor coordination cleanly.',
  },
  {
    id: 'hyderabad-comic-con',
    number: '06',
    title: 'Hyderabad Comic Con',
    category: 'Entertainment',
    eyebrow: 'ENTERTAINMENT & POP CULTURE',
    locationOrTag: 'HYDERABAD',
    clientNeed:
      'Energetic, alert floor staffing to handle high-footfall pop-culture crowds and queues.',
    whatWeProvided:
      'Trained NIDHAS volunteer teams supporting entry staffing, queue discipline, and show-floor requirements.',
    result:
      'Controlled crowd movement and responsive queue operations throughout high-volume show hours.',
  },
  {
    id: 'poultry-expo',
    number: '07',
    title: 'Poultry Expo',
    category: 'Corporate',
    eyebrow: 'TRADE EXHIBITION · HITEC CITY',
    locationOrTag: 'HITEC CITY',
    clientNeed:
      'Organized front-of-house and hall support for a busy trade exhibition at HITEC City.',
    whatWeProvided:
      'Volunteer staffing dedicated to registration desk handling, exhibitor guidance, and hall assistance.',
    result:
      'Structured registration throughput, clear exhibitor guidance, and smooth exhibition crowd flow.',
  },
];

export const HOW_IT_WORKS: ProcessStage[] = [
  {
    step: 1,
    label: '01',
    title: 'Enquire',
    summary:
      'Share your event details through one enquiry so we can scope everything clearly.',
    details: [
      'Confirm event date, venue, expected crowd, and what you expect from NIDHAS.',
    ],
  },
  {
    step: 2,
    label: '02',
    title: 'Plan',
    summary:
      'We shortlist suitable volunteers and align services around your event format.',
    details: [
      'Shortlist suitable volunteers from our pool based on your requirements.',
    ],
  },
  {
    step: 3,
    label: '03',
    title: 'Staff',
    summary:
      'Every team member is briefed and assigned to a clear role before the event.',
    details: [
      'Allocate volunteers to roles internally, based on client requirements.',
    ],
  },
  {
    step: 4,
    label: '04',
    title: 'Execute',
    summary:
      'Supervised deployment on site with section leads and immediate issue escalation.',
    details: [
      'Deploy the team with a NIDHAS on-site coordinator who oversees the deployment.',
      'Section team leads manage their areas (ticketing, hall, stage, crowd support) and report updates to the coordinator.',
      'If any problem arises, the team lead informs the NIDHAS event coordinator immediately so it can be handled quickly and correctly.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How is pricing calculated?',
    answer:
      'Pricing is quoted around your event brief rather than rigid packages. It depends on event scale, date, venue, required headcount, and the services you combine—whether you need trained volunteers alone or additional anchors, bouncers, catering support, photography, or influencer coordination.',
  },
  {
    question: 'How much notice do you need before an event?',
    answer:
      'Availability depends on event scale and date; reach out early, and we accommodate urgent briefs when our pool has open capacity.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'NIDHAS Events is based in Hyderabad, Telangana. Past supported events include venues across Hyderabad such as HITEC City and Bharat Future City. Reach out with your venue location to confirm support for nearby areas.',
  },
  {
    question: 'Can I book a single service or combine multiple services?',
    answer:
      'Yes. Services can be arranged individually or combined around your brief—with one point of contact coordinating the people and support your event needs.',
  },
  {
    question: 'How are volunteers managed on the ground?',
    answer:
      'Teams deploy with a dedicated NIDHAS on-site coordinator. Section team leads oversee assigned areas (such as ticketing, hall, stage, and crowd support), share updates with the coordinator, and escalate any issue immediately so it is handled quickly and correctly.',
  },
];

export const ENQUIRY_EVENT_TYPES = [
  'Corporate',
  'Government / Summit',
  'Hotel & Hospitality',
  'Entertainment',
  'Celebrations',
  'Custom / Multiple Formats',
];

export interface EnquiryFormState {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  city: string;
  staffNeeded: string;
  services: string[];
  notes: string;
}

export const SERVICE_CHECKLIST = SERVICES.filter((s) => !s.isFlexible).map(
  (s) => s.title,
);

export function composeEventBriefMessage(form: EnquiryFormState): string {
  const lines = [
    'Hello NIDHAS Events team,',
    '',
    "I'd like to request a quote for my event:",
  ];

  if (form.name.trim()) lines.push(`• Name: ${form.name.trim()}`);
  if (form.phone.trim()) lines.push(`• Phone: ${form.phone.trim()}`);
  if (form.eventType) lines.push(`• Event Type: ${form.eventType}`);
  if (form.eventDate) lines.push(`• Event Date: ${form.eventDate}`);
  if (form.city.trim()) lines.push(`• City / Venue Area: ${form.city.trim()}`);
  if (form.staffNeeded.trim()) lines.push(`• Staff Needed: ${form.staffNeeded.trim()}`);
  if (form.services.length > 0) {
    lines.push(`• Services: ${form.services.join(', ')}`);
  }
  if (form.notes.trim()) {
    lines.push(`• Notes: ${form.notes.trim()}`);
  }

  lines.push('', 'Please share availability and a quote around this brief.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(
  form: EnquiryFormState,
  message: string,
): string {
  const subjectParts = ['Quote Enquiry — NIDHAS Events'];
  if (form.eventType) subjectParts.push(form.eventType);
  if (form.eventDate) subjectParts.push(form.eventDate);
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subjectParts.join(' | '))}&body=${encodeURIComponent(message)}`;
}
