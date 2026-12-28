/**
 * NIDHAS Events — Content Slots for Real Owner-Supplied Assets & Data
 *
 * ZERO fabricated numbers, photos, logos, reviews, or social links.
 * Leave any field null / empty to keep that block cleanly hidden until
 * verified real assets or figures are supplied.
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

export const SITE_URL = 'https://nidhas-events.vercel.app';

/**
 * Optional real hero background media.
 * Example: heroImageUrl: '/images/hero-event.webp' (compressed WebP/AVIF)
 *          heroVideoUrl: '/videos/hero-reel.mp4' (short muted looping MP4)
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
 * Proof strip counters — hidden automatically while empty.
 * Supply ONLY verified figures before enabling, e.g.:
 * { value: '...', label: 'Events handled' }
 */
export const PROOF_STATS: ProofStat[] = [];

/**
 * Approved client logo files — hidden automatically while empty.
 */
export const CLIENT_LOGOS: ClientLogo[] = [];

/**
 * Approved written client testimonials — hidden automatically while empty.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

/**
 * Official social profile URLs — hidden automatically while empty.
 */
export const SOCIAL_LINKS: SocialLink[] = [];
