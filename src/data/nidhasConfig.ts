/**
 * NIDHAS Events — Single Source of Truth for Site Domain, Media & Real Proof Assets
 *
 * CUSTOM DOMAIN & BRANDED EMAIL MIGRATION:
 * When moving off Vercel preview domain (e.g., to https://nidhasevents.in):
 * 1. Update SITE_URL below AND in index.html, public/robots.txt, public/sitemap.xml.
 * 2. Update BRAND.email in src/data/nidhasContent.ts when your custom-domain mailbox is live.
 *
 * ZERO FABRICATION POLICY:
 * Leave any asset/review array empty until real approved files or quotes are supplied.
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
  platform: 'Instagram' | 'LinkedIn' | 'Facebook' | 'YouTube' | 'X';
  url: string;
  handle?: string;
}

/**
 * Current production origin.
 * Swap to your custom domain (e.g. 'https://nidhasevents.in') once DNS is connected.
 */
export const SITE_URL = 'https://nidhas-events.vercel.app';

/**
 * Optional branded email placeholder for future custom domain migration.
 * Keep null while using nidhasevents@gmail.com.
 */
export const FUTURE_BRANDED_EMAIL: string | null = null;

/**
 * Optional real hero background media (WebP/AVIF photo or short muted MP4).
 */
export const SITE_MEDIA: {
  heroImageUrl: string | null;
  heroImageAlt: string;
  heroVideoUrl: string | null;
  heroPosterUrl: string | null;
} = {
  heroImageUrl: null,
  heroImageAlt: 'NIDHAS Events team supporting a live event in Hyderabad',
  heroVideoUrl: null,
  heroPosterUrl: null,
};

/**
 * Verified proof strip counters (hidden while empty).
 */
export const PROOF_STATS: ProofStat[] = [];

/**
 * Approved client logo files (hidden while empty — typographic event strip is always active).
 */
export const CLIENT_LOGOS: ClientLogo[] = [];

/**
 * Approved written organizer testimonials (hidden while empty to avoid fabricated quotes).
 */
export const TESTIMONIALS: TestimonialItem[] = [];

/**
 * Official social profile URLs.
 * Add LinkedIn URL below once your official company page URL is ready.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/nidhasevents',
    handle: '@nidhasevents',
  },
  // { platform: 'LinkedIn', url: 'https://www.linkedin.com/company/YOUR-HANDLE', handle: 'NIDHAS Events' },
];
