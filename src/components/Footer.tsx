import React from 'react';
import {
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BRAND } from '../data/nidhasContent';
import { SOCIAL_LINKS, SocialLink } from '../data/nidhasConfig';

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  if (platform === 'Instagram') {
    return <Instagram size={15} aria-hidden="true" className="text-[#7A5F21]" />;
  }
  if (platform === 'LinkedIn') {
    return <Linkedin size={15} aria-hidden="true" className="text-[#7A5F21]" />;
  }
  return <ExternalLink size={14} aria-hidden="true" className="text-[#7A5F21]" />;
}

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#B59449]/30 bg-[#F4F1EA] pt-16 pb-28 md:pb-12">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-[#B59449]/30 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-display text-[2.2rem] font-bold tracking-[0.22em] text-[#5B1533]">
              {BRAND.name}
            </p>
            <p className="mt-2 font-sans text-[0.95rem] font-semibold tracking-[0.18em] text-[#1F1D1A]">
              {BRAND.tagline}
            </p>
            <p className="font-editorial mt-2 text-[1.2rem] font-semibold text-[#7A5F21] italic">
              {BRAND.promise}
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-3 md:col-span-4">
            <p className="eyebrow">CONTACT</p>
            <ul className="space-y-2.5 text-[0.96rem] text-[#1F1D1A]">
              <li>
                <a
                  href={`tel:+${BRAND.primaryPhoneRaw}`}
                  className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#5B1533]"
                >
                  <Phone size={15} aria-hidden="true" className="text-[#7A5F21]" />
                  <span className="tabular-nums">{BRAND.primaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${BRAND.secondaryPhoneRaw}`}
                  className="inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-[#5B1533]"
                >
                  <Phone size={15} aria-hidden="true" className="text-[#7A5F21]" />
                  <span className="tabular-nums">{BRAND.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex min-h-[36px] items-center gap-2 break-all transition-colors hover:text-[#5B1533]"
                >
                  <Mail size={15} aria-hidden="true" className="shrink-0 text-[#7A5F21]" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Service Area & Social Links */}
          <div className="space-y-5 md:col-span-3">
            <div>
              <p className="eyebrow">SERVICE AREA</p>
              <p className="mt-2.5 inline-flex items-center gap-2 text-[0.96rem] font-medium text-[#1F1D1A]">
                <MapPin size={15} aria-hidden="true" className="text-[#7A5F21]" />
                <span>{BRAND.serviceArea}</span>
              </p>
            </div>

            {SOCIAL_LINKS.length > 0 && (
              <div>
                <p className="eyebrow">FOLLOW</p>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {SOCIAL_LINKS.map((link) => (
                    <li key={link.platform}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-2 text-[0.92rem] font-medium text-[#5B1533] transition-colors hover:text-[#430E25]"
                      >
                        <SocialIcon platform={link.platform} />
                        <span className="border-b border-[#B59449]/60">
                          {link.handle ?? link.platform}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Future custom domain copyright line */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[0.72rem] font-medium tracking-[0.18em] text-[#4A443E] uppercase sm:flex-row">
          <p>
            {BRAND.name} <span className="mx-1.5 text-[#B59449]">|</span> Your
            Moments, Our Magic
          </p>
          <p>{BRAND.descriptor}</p>
        </div>
      </div>
    </footer>
  );
};
