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
  /** Real compressed event photo path when supplied (e.g. '/images/events/irc.webp') */
  imageSrc?: string;
  imageAlt?: string;
  clientNeed: string;
  whatWeProvided: string;
  result: string;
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
  email: 'nidhasevents@gmail.com',
} as const;

export const ABOUT = {
  eyebrow: 'ABOUT NIDHAS',
  heading: 'Who We Are',
  description:
    'NIDHAS is a Hyderabad-based event management and staffing team supporting organizers, brands and businesses with trained volunteers, manpower coordination and practical event services. We bring people and support together to help events run smoothly, from preparation through on-ground execution.',
  pillars: [
    {
      title: 'One point of contact',
      description:
        'A single enquiry brings together the people and services your event needs.',
    },
    {
      title: 'Trained teams',
      description:
        'Volunteers are sourced, briefed and deployed against clear roles.',
    },
    {
      title: 'Flexible scope',
      description:
        'Services can be arranged individually or combined around your brief.',
    },
  ] satisfies PillarItem[],
  whySummary: [
    {
      title: 'One contact',
      description: 'A single enquiry for people and services.',
    },
    {
      title: 'Trained teams',
      description: 'Volunteers briefed against clear roles.',
    },
    {
      title: 'Flexible scope',
      description: 'Services arranged around your needs.',
    },
  ] satisfies PillarItem[],
};

// Strictly grounded in NIDHAS_Profile.pdf p.2 & p.4 — no invented deliverables
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Trained volunteers & manpower',
    description:
      'Volunteer sourcing, briefing, deployment and coordination for event requirements.',
    included: [
      'Volunteer sourcing & shortlisting',
      'Pre-event role briefing',
      'On-site deployment & coordination',
    ],
    idealFor: 'Summits, expos, conferences, hackathons & large gatherings',
  },
  {
    number: '02',
    title: 'On-ground event support',
    description:
      'Ticketing assistance, guest guidance, crowd and queue support and event-floor coordination.',
    included: [
      'Ticketing & registration assistance',
      'Guest guidance & queue support',
      'Event-floor & stage coordination',
    ],
    idealFor: 'Public events, conventions, concerts & brand activations',
  },
  {
    number: '03',
    title: 'Food & catering support',
    description:
      'Food arrangements and catering support based on event size and requirements.',
    included: [
      'Food arrangement coordination',
      'Catering support aligned to event size',
      'Guest-facing hospitality assistance',
    ],
    idealFor: 'Hotels, weddings, corporate events & traditional functions',
  },
  {
    number: '04',
    title: 'Professional anchors',
    description:
      'Stage hosts and emcees to guide the programme and engage the audience.',
    included: [
      'Stage hosting & programme flow',
      'Audience engagement & announcements',
      'Coordination with the event schedule',
    ],
    idealFor: 'Conferences, summits, concerts, birthdays & celebrations',
  },
  {
    number: '05',
    title: 'Photography',
    description:
      'Event photography coverage through our available photography partners and team.',
    included: [
      'Event coverage through partner photographers',
      'Requirement-matched crew scheduling',
    ],
    idealFor: 'Corporate events, brand activations, weddings & functions',
  },
  {
    number: '06',
    title: 'Influencer promotion',
    description:
      'Influencer coordination for event visibility and promotional campaigns, where required.',
    included: [
      'Influencer coordination',
      'Promotional campaign & visibility support',
    ],
    idealFor: 'Brand activations, concerts, expos & pop-culture events',
  },
  {
    number: '07',
    title: 'Bouncers & support staff',
    description:
      "Staffing arrangements based on the event's operational and access-control needs.",
    included: [
      'Bouncer arrangements',
      'Access-control & operational support staff',
    ],
    idealFor: 'Corporate events, concerts, summits & high-footfall venues',
  },
  {
    number: '+',
    title: 'Flexible support',
    description:
      'Tell us your event date, venue, expected attendance and service requirements. We will discuss a staffing and support plan around your brief.',
    included: [
      'Single service or combined package',
      'Plan shaped around your event brief',
    ],
    idealFor: 'Organizers, brands, hotels & businesses with custom briefs',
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

// Truthful case studies derived strictly from NIDHAS_Profile.pdf p.3
// Add imageSrc / imageAlt once real event photography is supplied
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'global-investors-summit',
    number: '01',
    title: 'Global Investors Summit',
    category: 'Government',
    eyebrow: 'PRESTIGIOUS · GOVERNMENT EVENT',
    locationOrTag: 'BHARAT FUTURE CITY',
    featured: true,
    clientNeed:
      'Reliable event management volunteers to assist summit operations at Bharat Future City.',
    whatWeProvided:
      'Four volunteers from the NIDHAS team assigned to event management roles.',
    result:
      'Supported the summit team across assigned event management responsibilities.',
  },
  {
    id: 'irc-telangana',
    number: '02',
    title: 'IRC',
    category: 'Government',
    eyebrow: 'PRESTIGIOUS · GOVERNMENT EVENT',
    locationOrTag: 'TELANGANA STATE GOVERNMENT · HITEC CITY',
    featured: true,
    clientNeed:
      'Multi-zone volunteer support for the November event hosted at HITEC City.',
    whatWeProvided:
      'Supplied trained volunteers for ticketing, on-ground coordination and on-stage assistance.',
    result:
      'Coordinated coverage across ticketing, floor and stage zones throughout the programme.',
  },
  {
    id: 'deccan-serai',
    number: '03',
    title: 'Deccan Serai',
    category: 'Hospitality',
    eyebrow: 'HOTEL EVENT MANAGEMENT',
    locationOrTag: 'HYDERABAD',
    clientNeed: 'Dedicated staffing support for hotel event management operations.',
    whatWeProvided: 'Provided volunteers assigned to hotel event management roles.',
    result: 'Delivered role-briefed hospitality support for the hotel event.',
  },
  {
    id: '360-hotel',
    number: '04',
    title: '360 Hotel',
    category: 'Hospitality',
    eyebrow: 'HOTEL EVENT MANAGEMENT',
    locationOrTag: 'HYDERABAD',
    clientNeed: 'Trained manpower support for hotel event management requirements.',
    whatWeProvided: 'Provided volunteers assigned to hotel event management roles.',
    result: 'Supported smooth guest-facing and event-floor operations.',
  },
  {
    id: 'tradeiq',
    number: '05',
    title: 'TradeIQ',
    category: 'Corporate',
    eyebrow: 'CORPORATE EVENT',
    locationOrTag: 'CORPORATE',
    clientNeed:
      'Combined volunteer manpower, access-control staff and floor assistance for a corporate event.',
    whatWeProvided:
      'Volunteer deployment, bouncer arrangements and on-ground assistance.',
    result:
      'Successfully supported the event across staffing, security and floor coordination.',
  },
  {
    id: 'hyderabad-comic-con',
    number: '06',
    title: 'Hyderabad Comic Con',
    category: 'Entertainment',
    eyebrow: 'ENTERTAINMENT & POP CULTURE',
    locationOrTag: 'HYDERABAD',
    clientNeed:
      'Volunteer staffing to support a high-energy entertainment and pop-culture event.',
    whatWeProvided:
      'Supplied volunteers from the NIDHAS team against event staffing requirements.',
    result: 'Provided dependable on-ground volunteer coverage for the show.',
  },
  {
    id: 'poultry-expo',
    number: '07',
    title: 'Poultry Expo',
    category: 'Corporate',
    eyebrow: 'EXPO · HITEC CITY',
    locationOrTag: 'HITEC CITY',
    clientNeed: 'Exhibition support volunteers for an expo held at HITEC City.',
    whatWeProvided: 'Supplied volunteers to support the expo.',
    result: 'Assisted exhibition operations on site as briefed.',
  },
];

// Mapped directly from NIDHAS_Profile.pdf p.4 Plan of Action (01–06) into 4 clear stages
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

export const EVENT_FORMATS = [
  {
    title: 'Corporate',
    items: [
      'Brand activations',
      'Conferences',
      'Summits',
      'Workshops',
      'Expos',
      'Hackathons',
    ],
  },
  {
    title: 'Entertainment',
    items: ['Concerts', 'Comic and pop-culture events', 'Public events'],
  },
  {
    title: 'Celebrations',
    items: ['Weddings', 'Birthdays', 'Traditional functions'],
  },
  {
    title: 'Hotel & hospitality',
    items: [
      'Hotel event management',
      'Food arrangements',
      'Catering support',
      'Guest-facing assistance',
    ],
  },
];

// Truthful FAQ grounded strictly in NIDHAS_Profile.pdf (no invented pricing or lead times)
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How is pricing calculated?',
    answer:
      'Pricing is quoted around your event brief rather than fixed bundles. It depends on your event size, date, venue, required headcount, and the services you combine—whether you need trained volunteers alone or additional anchors, bouncers, catering support, photography, or influencer coordination.',
  },
  {
    question: 'How much notice do you need before an event?',
    answer:
      'We have not listed a fixed notice window because availability depends on the date, expected crowd, and services needed. Share your event date and requirements as early as possible via WhatsApp or the enquiry form so we can confirm availability and shortlist suitable volunteers.',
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
  'Hotel & hospitality',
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
  const lines = ['Hello NIDHAS Events team,', '', "I'd like to request a quote for my event:"];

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
