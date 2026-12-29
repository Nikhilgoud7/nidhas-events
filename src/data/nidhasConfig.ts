/**
 * NIDHAS Events — Verified Site Config, Media & Official Links
 */

export interface ProofStat {
  value: string;
  label: string;
  detail?: string;
}

export interface ClientLogo {
  name: string;
  src: string;
  alt: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'LinkedIn';
  url: string;
  handle: string;
}

/** Current production origin — update when moving to a custom domain. */
export const SITE_URL = 'https://nidhas-events.vercel.app';

/** Official social profile URLs */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/nidhasevents',
    handle: '@nidhasevents',
  },
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/nidhas-events-122753456',
    handle: 'NIDHAS Events',
  },
];

/** Optional verified proof counters (kept empty — zero invented stats). */
export const PROOF_STATS: ProofStat[] = [];

/** Optional approved client logo assets (kept empty — zero borrowed logos). */
export const CLIENT_LOGOS: ClientLogo[] = [];

/** Optional approved written testimonials (kept empty — zero invented reviews). */
export const TESTIMONIALS: TestimonialItem[] = [];
