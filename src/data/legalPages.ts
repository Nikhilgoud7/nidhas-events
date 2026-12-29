export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageData {
  slug: string;
  path: string;
  navLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const LAST_UPDATED = '29 December 2026';

export const LEGAL_PAGES: LegalPageData[] = [
  {
    slug: 'privacy-policy',
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy | NIDHAS Events — Hyderabad',
    seoDescription:
      'Privacy notice for NIDHAS Events explaining how enquiry data is handled under India’s Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.',
    eyebrow: 'DATA PROTECTION · DPDP ACT 2023',
    intro:
      'NIDHAS Events ("we", "our", "us"), operating in Hyderabad, Telangana, India, respects your privacy. This policy describes how we collect, use, share, and protect personal data submitted through this website in line with India’s Digital Personal Data Protection Act, 2023 (DPDP Act) and the Digital Personal Data Protection Rules, 2025.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. Data We Collect',
        paragraphs: [
          'Our website does not require user accounts or online payments. When you choose to submit an enquiry or contact us directly, we collect only the details you provide:',
        ],
        bullets: [
          'Name and phone number (for WhatsApp or call follow-up)',
          'Event details such as event type, event date, city or venue area, estimated staff needed, selected services, and optional notes',
          'Your email address and message content if you choose to email us directly at nidhasevents@gmail.com',
          'Standard technical request data (such as IP address, browser type, and timestamp) processed automatically by our hosting provider, Vercel, to serve the site securely',
        ],
      },
      {
        heading: '2. Purpose & Lawful Basis',
        paragraphs: [
          'We process the personal data you share solely to respond to your enquiry, confirm availability, prepare a quote, coordinate staffing and event logistics if you confirm a booking, send invoices or operational messages, and meet applicable legal obligations in India. Your consent given through the enquiry form checkbox authorizes us to contact you regarding your request.',
        ],
      },
      {
        heading: '3. Sharing Through Third Parties & Hosting',
        paragraphs: [
          'We do not sell, rent, or trade your personal data. Because this site initiates enquiries using your own chosen messaging or email app, data you choose to send travels through:',
        ],
        bullets: [
          'WhatsApp (Meta Platforms) when you tap a WhatsApp button to send your pre-filled enquiry to +91 91829 66271 or +91 90325 36030',
          'Email providers (including Gmail for nidhasevents@gmail.com) when you contact us by email',
          'Vercel Inc. for website hosting, content delivery, and standard security logs',
          'Internal coordinators, section leads, or our kitchen partner only to the extent strictly needed to deliver the event services you request',
        ],
      },
      {
        heading: '4. Data Retention',
        paragraphs: [
          'We retain enquiry and communication records for 12 months after our last contact with you regarding an enquiry or event, unless a longer retention period is required by applicable Indian law (for example, accounting, tax, or dispute resolution obligations). Once no longer required, records are deleted or anonymized from our working files.',
        ],
      },
      {
        heading: '5. Your Rights Under India’s DPDP Act, 2023 & Rules, 2025',
        paragraphs: [
          'As a Data Principal in India, you may exercise the following rights at any time by contacting our grievance contact listed below:',
        ],
        bullets: [
          'Access: Request a summary of the personal data we hold about you and how it has been processed',
          'Correction & Completion: Ask us to correct inaccurate or incomplete personal details',
          'Erasure: Request deletion of your personal data when it is no longer needed for the purpose collected or required by law',
          'Withdraw Consent: Withdraw your consent to be contacted about an enquiry at any time; withdrawal will not affect prior lawful processing',
          'Nomination: Nominate another individual to exercise your rights in the event of death or incapacity',
          'Grievance Redressal & Complaints: Raise a concern directly with our contact first; if unresolved, you have the right to lodge a complaint with the Data Protection Board of India',
        ],
      },
      {
        heading: '6. Children & Under-18 Users',
        paragraphs: [
          'This website and our enquiry services are intended for adults aged 18 and above. We do not knowingly collect personal data from individuals under 18 years of age. If you believe a minor has submitted personal details, please contact Siddharth at nidhasevents@gmail.com so we can remove them promptly.',
        ],
      },
      {
        heading: '7. Visitors Outside India',
        paragraphs: [
          'NIDHAS Events operates from Hyderabad, Telangana, India and primarily serves local clients. Depending on where you live, laws in your country may grant you additional rights regarding access, correction, deletion, restriction, or objection to processing of your personal data. We make no claim of GDPR certification or worldwide regulatory compliance, and we handle all reasonable privacy requests in good faith when you contact us.',
        ],
      },
      {
        heading: '8. Security & Updates',
        paragraphs: [
          'We take reasonable organizational steps to limit access to enquiry messages to authorized team members working on your event. This Privacy Policy may be updated as our website or applicable laws evolve, with the latest revision date shown at the top of this page.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    path: '/terms',
    navLabel: 'Terms & Conditions',
    title: 'Terms & Conditions',
    seoTitle: 'Terms & Conditions | NIDHAS Events — Hyderabad',
    seoDescription:
      'Service terms covering quotes, bookings, payment schedule, overtime, staff welfare, safe workplace rules, liability limits, and Hyderabad jurisdiction.',
    eyebrow: 'SERVICE AGREEMENT',
    intro:
      'These Terms & Conditions apply to event management, volunteer coordination, manpower, and related support services offered by NIDHAS Events, Hyderabad, Telangana, India.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. Quotes & Booking Confirmation',
        paragraphs: [
          'All estimates and quotes shared by phone, WhatsApp, or email are non-binding proposals based on the initial brief. A quote is not a confirmed booking until the scope, schedule, headcount, pricing, and applicable advance are agreed in writing by both parties via email or WhatsApp.',
        ],
      },
      {
        heading: '2. Payment Terms',
        paragraphs: [
          'Unless otherwise stated in writing on your invoice:',
        ],
        bullets: [
          '50% advance payment is due upon booking confirmation',
          'The remaining 50% balance is due within 3 to 7 working days after the event, as specified on the invoice',
          'Any extra hours beyond the agreed shift window, additional headcount, or last-minute scope additions are billed separately',
        ],
      },
      {
        heading: '3. Client Responsibilities & Safe Workplace',
        paragraphs: [
          'To ensure safe, dependable on-ground execution, the client agrees to provide:',
        ],
        bullets: [
          'Clean drinking water, access to washrooms, and reasonable rest breaks for deployed staff and volunteers',
          'Agreed meals where included for shift duration or overnight calls',
          'A safe, respectful working environment free from physical hazards',
          'Clear venue access permissions, passes, and briefing contacts prior to call time',
        ],
      },
      {
        heading: '4. Zero Tolerance for Abuse or Harassment',
        paragraphs: [
          'Verbal abuse, intimidation, discrimination, or harassment of any NIDHAS Events coordinator, volunteer, or partner staff member is strictly prohibited. If unsafe conduct or harassment occurs and is not resolved immediately, NIDHAS Events reserves the right to withdraw affected staff from the venue to protect their safety without waiving fees already accrued for scheduled or completed work.',
        ],
      },
      {
        heading: '5. Food & Third-Party Services',
        paragraphs: [
          'Where food and catering support is arranged, food is prepared by our kitchen partner, which holds FSSAI registration. Photography, anchoring, or influencer collaborations may be fulfilled with available partners coordinated through NIDHAS Events.',
        ],
      },
      {
        heading: '6. Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by Indian law, NIDHAS Events’ total liability arising out of or relating to any booking, service, or website use shall be limited to the total fees actually paid by the client to NIDHAS Events for the specific event giving rise to the claim. We are not liable for indirect losses, venue failures, third-party vendor delays, weather disruptions, or force majeure events beyond our reasonable control.',
        ],
      },
      {
        heading: '7. Governing Law & Jurisdiction',
        paragraphs: [
          'These Terms & Conditions are governed by the laws of India. Any dispute arising out of or in connection with them shall be subject to the exclusive jurisdiction of the competent courts in Hyderabad, Telangana, India.',
        ],
      },
    ],
  },
  {
    slug: 'cancellation-refund',
    path: '/cancellation-refund',
    navLabel: 'Cancellation & Refund',
    title: 'Cancellation & Refund Policy',
    seoTitle: 'Cancellation & Refund Policy | NIDHAS Events — Hyderabad',
    seoDescription:
      'Clear 48-hour cancellation notice, advance refund rules, and written cancellation process for NIDHAS Events bookings.',
    eyebrow: 'BOOKING CANCELLATIONS',
    intro:
      'We staff events from a dedicated pool of briefed volunteers and coordinators. Because advance scheduling reserves people and shift availability, the following cancellation and refund rules apply to all confirmed bookings.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. Cancellations 48 Hours or More Before First Shift',
        paragraphs: [
          'If you cancel a confirmed booking at least 48 hours before the start time of the first scheduled shift, your advance payment will be refunded.',
        ],
      },
      {
        heading: '2. Cancellations Less Than 48 Hours Before First Shift',
        paragraphs: [
          'If you cancel a confirmed booking with less than 48 hours’ notice before the start time of the first scheduled shift, the advance payment is not refunded, as volunteers and coordinators have already been reserved and briefed for your event.',
        ],
      },
      {
        heading: '3. How to Cancel (Written Notice Required)',
        paragraphs: [
          'All cancellation requests must be sent in writing via WhatsApp or email so there is a clear timestamp:',
        ],
        bullets: [
          'WhatsApp (DHEV): +91 91829 66271',
          'WhatsApp (Siddharth): +91 90325 36030',
          'Email: nidhasevents@gmail.com',
        ],
      },
      {
        heading: '4. Rescheduling & Force Majeure',
        paragraphs: [
          'Requests to reschedule an event date or venue will be accommodated subject to team availability and updated written confirmation. Where an event cannot proceed due to government orders, severe weather, or unforeseen venue closures, please write to us immediately so we can discuss fair practical options.',
        ],
      },
    ],
  },
  {
    slug: 'copyright-trademark',
    path: '/copyright-trademark',
    navLabel: 'Copyright & Trademark',
    title: 'Copyright & Trademark Notice',
    seoTitle: 'Copyright & Trademark | NIDHAS Events — Hyderabad',
    seoDescription:
      'Ownership notice covering NIDHAS Events original website copy, lotus emblem, design, and third-party client names and logos.',
    eyebrow: 'INTELLECTUAL PROPERTY',
    intro:
      'This notice clarifies ownership of the original brand materials displayed on this website and the rights of third parties whose event names appear in our experience portfolio.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. Ownership of Original Materials',
        paragraphs: [
          `© ${new Date().getFullYear()} NIDHAS Events. All rights reserved. Unless otherwise stated, the original text, layout, visual design, brand presentation, and gold lotus emblem featured on this website belong to NIDHAS Events.`,
          'You may not copy, reproduce, redistribute, or reuse our website content, logo, or brand design for commercial purposes without our prior written permission.',
        ],
      },
      {
        heading: '2. Client Names, Event Names & Third-Party Logos',
        paragraphs: [
          'All third-party client names, event names, trademarks, service marks, and logos referenced on this website belong solely to their respective owners. They are mentioned strictly for factual identification of events where our team provided support.',
        ],
      },
      {
        heading: '3. Permissions & Takedown Requests',
        paragraphs: [
          'If you own intellectual property displayed or referenced on this website and wish to request a correction, credit adjustment, or removal, please email nidhasevents@gmail.com or contact Siddharth at +91 90325 36030.',
        ],
      },
    ],
  },
  {
    slug: 'disclaimer',
    path: '/disclaimer',
    navLabel: 'Disclaimer',
    title: 'Disclaimer',
    seoTitle: 'Disclaimer | NIDHAS Events — Hyderabad',
    seoDescription:
      'Important disclaimer clarifying that past events listed do not imply endorsement by any client or government body, plus service notes.',
    eyebrow: 'GENERAL NOTICE',
    intro:
      'Information published on this website is provided in good faith for general awareness about the event management and staffing services offered by NIDHAS Events in Hyderabad, Telangana, India.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. No Endorsement Implied',
        paragraphs: [
          'References to past events—including government, corporate, hospitality, and entertainment programmes—reflect assignments where members of the NIDHAS Events team provided support. Mentioning these events does not imply endorsement, sponsorship, partnership, or ongoing affiliation by any client, venue, organizer, or government body.',
        ],
      },
      {
        heading: '2. Business Status & Food Partner Notice',
        paragraphs: [
          'NIDHAS Events operates as an event management and staffing team in Hyderabad, Telangana, India. Where food and catering support is requested, food is prepared by our kitchen partner, which holds FSSAI registration.',
        ],
      },
      {
        heading: '3. Accuracy & External Links',
        paragraphs: [
          'While we aim to keep service descriptions, availability guidance, and contact details accurate, website content is subject to change without notice. External links—including WhatsApp, Instagram, LinkedIn, and email links—lead to third-party platforms whose content and privacy practices are outside our control.',
        ],
      },
    ],
  },
  {
    slug: 'cookie-policy',
    path: '/cookie-policy',
    navLabel: 'Cookie Policy',
    title: 'Cookie Policy',
    seoTitle: 'Cookie Policy | NIDHAS Events — Hyderabad',
    seoDescription:
      'Honest audit of cookies, browser storage, and third-party requests used on the NIDHAS Events website.',
    eyebrow: 'COOKIES & STORAGE AUDIT',
    intro:
      'This Cookie Policy reflects what the NIDHAS Events website codebase actually uses—nothing more and nothing hidden.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. First-Party Cookies & Tracking',
        paragraphs: [
          'Based on a direct check of this website’s source code:',
        ],
        bullets: [
          'First-party cookies set by NIDHAS Events: None',
          'Browser localStorage or sessionStorage used by our app: None',
          'Analytics or advertising scripts (such as Google Analytics, Meta Pixel, or Vercel Analytics): None',
        ],
      },
      {
        heading: '2. Why There Is No Cookie Consent Banner',
        paragraphs: [
          'Because this website does not set non-essential cookies or run analytics, advertising, or cross-site tracking scripts, we do not display an unnecessary cookie consent banner. If non-essential tracking is ever introduced in the future, this policy will be updated and an appropriate consent mechanism will be added before loading such scripts.',
        ],
      },
      {
        heading: '3. Standard Hosting & Third-Party Resources',
        paragraphs: [
          'When your browser loads this site, a few standard technical connections occur:',
        ],
        bullets: [
          'Vercel Hosting: Serves website files and may process standard server/security logs (such as IP address and request metadata) strictly to operate and protect the site.',
          'Google Fonts: Loads our display and body font families (Playfair Display, Cormorant Garamond, Plus Jakarta Sans) directly from Google’s font servers.',
          'External Links You Click: Opening WhatsApp, Instagram, LinkedIn, or your email client takes you to those external platforms, which apply their own cookie and privacy policies.',
        ],
      },
      {
        heading: '4. Browser Controls',
        paragraphs: [
          'You can manage or block cookies and external requests at any time through your browser settings.',
        ],
      },
    ],
  },
  {
    slug: 'grievance',
    path: '/grievance',
    navLabel: 'Grievance & Data Requests',
    title: 'Grievance & Data Requests',
    seoTitle: 'Grievance & Data Requests | NIDHAS Events — Hyderabad',
    seoDescription:
      'Contact Siddharth for privacy, DPDP data access/correction/erasure requests, consent withdrawal, or service grievances.',
    eyebrow: 'CONTACT & REDRESSAL',
    intro:
      'For any privacy question, data request under India’s Digital Personal Data Protection Act, 2023 (and DPDP Rules, 2025), or service grievance, please reach out directly to our designated contact below.',
    lastUpdated: LAST_UPDATED,
    sections: [
      {
        heading: '1. Designated Grievance & Data Contact',
        paragraphs: [
          'Contact person: Siddharth',
          'Phone / WhatsApp: +91 90325 36030',
          'Email: nidhasevents@gmail.com',
          'Location: Hyderabad, Telangana, India',
        ],
      },
      {
        heading: '2. Requests We Handle',
        paragraphs: [
          'You can write to us to:',
        ],
        bullets: [
          'Request access to a summary of personal data you shared with us',
          'Correct or update your name, phone number, or event details',
          'Request erasure of your enquiry details',
          'Withdraw consent previously given on the enquiry form',
          'Submit a nomination request or report a concern about how your data was handled',
          'Raise a booking, conduct, or event-related grievance',
        ],
      },
      {
        heading: '3. Escalation',
        paragraphs: [
          'Please include your name, the phone number or email you used when contacting us, and a short description of your request so we can locate your message quickly. If a data protection complaint remains unresolved after contacting us, you may approach the Data Protection Board of India in accordance with the DPDP Act, 2023.',
        ],
      },
    ],
  },
];

export function getLegalPageByPath(pathname: string): LegalPageData | undefined {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return LEGAL_PAGES.find((page) => page.path === normalized);
}
