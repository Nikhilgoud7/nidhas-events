export interface PillarItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  isFlexible?: boolean;
}

export interface FeaturedEventItem {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ExperienceItem {
  number: string;
  title: string;
  category: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  label: string;
  title: string;
  description: string;
}

export interface EventFormatItem {
  title: string;
  items: string[];
}

export const BRAND = {
  name: 'NIDHAS',
  subBrand: 'Events',
  city: 'HYDERABAD',
  location: 'Hyderabad, Telangana',
  tagline: 'Your Moments, Our Magic.',
  promise: 'One enquiry. One team. Zero stress.',
  descriptor: 'EVENT MANAGEMENT · HYDERABAD',
  bannerQuote: 'A dependable team for events that matter.',
  bannerSub: 'EVENT MANAGEMENT & ON-GROUND SUPPORT',
  // Official PDF contact details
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

// Cleanly paired 01–07 + Flexible support (fixing the minor layout misalignment in PDF p.2)
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Trained volunteers & manpower',
    description:
      'Volunteer sourcing, briefing, deployment and coordination for event requirements.',
  },
  {
    number: '02',
    title: 'On-ground event support',
    description:
      'Ticketing assistance, guest guidance, crowd and queue support and event-floor coordination.',
  },
  {
    number: '03',
    title: 'Food & catering support',
    description:
      'Food arrangements and catering support based on event size and requirements.',
  },
  {
    number: '04',
    title: 'Professional anchors',
    description:
      'Stage hosts and emcees to guide the programme and engage the audience.',
  },
  {
    number: '05',
    title: 'Photography',
    description:
      'Event photography coverage through our available photography partners and team.',
  },
  {
    number: '06',
    title: 'Influencer promotion',
    description:
      'Influencer coordination for event visibility and promotional campaigns, where required.',
  },
  {
    number: '07',
    title: 'Bouncers & support staff',
    description:
      "Staffing arrangements based on the event's operational and access-control needs.",
  },
  {
    number: '+',
    title: 'Flexible support',
    description:
      'Tell us your event date, venue, expected attendance and service requirements. We will discuss a staffing and support plan around your brief.',
    isFlexible: true,
  },
];

export const FEATURED_EVENTS: FeaturedEventItem[] = [
  {
    eyebrow: 'PRESTIGIOUS · GOVERNMENT EVENT',
    title: 'Global Investors Summit',
    subtitle: 'BHARAT FUTURE CITY',
    description:
      'Provided four volunteers from the NIDHAS team in event management roles to support the summit.',
  },
  {
    eyebrow: 'PRESTIGIOUS · GOVERNMENT EVENT',
    title: 'IRC',
    subtitle: 'TELANGANA STATE GOVERNMENT · HITEC CITY',
    description:
      'Supplied volunteers for the event held at HITEC City in November. Volunteers supported ticketing, on-ground coordination and on-stage assistance.',
  },
];

export const MORE_EVENTS: ExperienceItem[] = [
  {
    number: '01',
    title: 'Deccan Serai',
    category: 'HOTEL EVENT MANAGEMENT',
    description: 'Provided volunteers for hotel event management roles.',
  },
  {
    number: '02',
    title: '360 Hotel',
    category: 'HOTEL EVENT MANAGEMENT',
    description: 'Provided volunteers for hotel event management roles.',
  },
  {
    number: '03',
    title: 'TradeIQ',
    category: 'CORPORATE EVENT',
    description:
      'Successfully supported the event with volunteer deployment, bouncer arrangements and on-ground assistance.',
  },
  {
    number: '04',
    title: 'Hyderabad Comic Con',
    category: 'ENTERTAINMENT & POP CULTURE',
    description:
      'Supplied volunteers from the NIDHAS team to support event staffing requirements.',
  },
  {
    number: '05',
    title: 'Poultry Expo',
    category: 'HITEC CITY',
    description: 'Supplied volunteers to support the expo.',
  },
];

export const PLAN_OF_ACTION: ProcessStep[] = [
  {
    step: 1,
    label: '01',
    title: 'Confirm Details',
    description:
      'Confirm event details: date, venue, expected crowd, and what the client expects from NIDHAS.',
  },
  {
    step: 2,
    label: '02',
    title: 'Shortlist Volunteers',
    description:
      'Shortlist suitable volunteers from our pool based on those requirements.',
  },
  {
    step: 3,
    label: '03',
    title: 'Allocate Roles',
    description:
      'Allocate volunteers to roles internally, based on client requirements.',
  },
  {
    step: 4,
    label: '04',
    title: 'Deploy with Coordinator',
    description:
      'Deploy the team with a NIDHAS on-site coordinator, who oversees the deployment.',
  },
  {
    step: 5,
    label: '05',
    title: 'Section Lead Reporting',
    description:
      'Section team leads manage their areas (e.g., ticketing, hall, stage, crowd support) and communicate updates to the NIDHAS event coordinator.',
  },
  {
    step: 6,
    label: '06',
    title: 'Immediate Escalation',
    description:
      'If any problem arises, the team lead will inform the NIDHAS event coordinator immediately, so it can be handled quickly and correctly.',
  },
];

// Cleaned punctuation on p.4 (no stray periods after Summits or Public events)
export const EVENT_FORMATS: EventFormatItem[] = [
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

export const BRIEF_SERVICE_OPTIONS = SERVICES.filter((s) => !s.isFlexible).map(
  (s) => s.title,
);

export const BRIEF_FORMAT_OPTIONS = EVENT_FORMATS.map((f) => f.title);

export interface BriefFormState {
  eventDate: string;
  venue: string;
  expectedCrowd: string;
  format: string;
  services: string[];
  notes: string;
}

export function composeEventBriefMessage(form: BriefFormState): string {
  const lines = [
    'Hello NIDHAS Events team,',
    '',
    "I'd like to share an event brief:",
  ];

  if (form.format) lines.push(`• Event Format: ${form.format}`);
  if (form.eventDate) lines.push(`• Event Date: ${form.eventDate}`);
  if (form.venue.trim()) lines.push(`• Venue: ${form.venue.trim()}`);
  if (form.expectedCrowd.trim()) {
    lines.push(`• Expected Crowd: ${form.expectedCrowd.trim()}`);
  }
  if (form.services.length > 0) {
    lines.push(`• Services Needed: ${form.services.join(', ')}`);
  }
  if (form.notes.trim()) {
    lines.push(`• Brief Notes: ${form.notes.trim()}`);
  }

  if (lines.length === 3) {
    lines.push('• Looking to discuss staffing and event support requirements.');
  }

  lines.push('', 'Looking forward to hearing from you.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  phoneRaw: string,
  message: string,
): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(form: BriefFormState, message: string): string {
  const subjectParts = ['Event Brief — NIDHAS Events'];
  if (form.format) subjectParts.push(form.format);
  if (form.eventDate) subjectParts.push(form.eventDate);
  const subject = subjectParts.join(' | ');
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
