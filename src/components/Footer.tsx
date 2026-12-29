import React from 'react';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/nidhasContent';
import { SOCIAL_LINKS } from '../data/nidhasConfig';
import { LEGAL_PAGES } from '../data/legalPages';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B59449]/30 bg-[#F4F1EA] pt-16 pb-12">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-[#B59449]/30 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'top');
              }}
              className="font-display inline-block text-[2.1rem] font-bold tracking-[0.22em] text-[#5B1533]"
            >
              {BRAND.name}
            </a>
            <p className="mt-2 font-sans text-[0.92rem] font-semibold tracking-[0.14em] text-[#1F1D1A]">
              {BRAND.tagline}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-[0.92rem] text-[#4A443E]">
              <MapPin size={15} aria-hidden="true" className="text-[#7A5F21]" />
              <span>{BRAND.serviceArea}</span>
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`NIDHAS Events on ${link.platform}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#B59449]/45 bg-[#FCFBF7] px-3 text-[0.78rem] font-semibold text-[#5B1533] transition-colors hover:border-[#5B1533] hover:bg-[#EFE9DA]"
                >
                  {link.platform === 'Instagram' ? (
                    <Instagram size={15} aria-hidden="true" />
                  ) : (
                    <Linkedin size={15} aria-hidden="true" />
                  )}
                  <span>{link.platform}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="space-y-3 md:col-span-4">
            <p className="eyebrow">CONTACT</p>
            <ul className="space-y-2.5 text-[0.95rem] text-[#1F1D1A]">
              <li>
                <a
                  href={`tel:+${BRAND.primaryPhoneRaw}`}
                  className="inline-flex min-h-[38px] items-center gap-2 transition-colors hover:text-[#5B1533]"
                >
                  <Phone size={15} aria-hidden="true" className="text-[#7A5F21]" />
                  <span className="tabular-nums">{BRAND.primaryPhoneDisplay}</span>
                  <span className="text-[0.82rem] text-[#665E55]">
                    ({BRAND.primaryContactName})
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${BRAND.secondaryPhoneRaw}`}
                  className="inline-flex min-h-[38px] items-center gap-2 transition-colors hover:text-[#5B1533]"
                >
                  <Phone size={15} aria-hidden="true" className="text-[#7A5F21]" />
                  <span className="tabular-nums">
                    {BRAND.secondaryPhoneDisplay}
                  </span>
                  <span className="text-[0.82rem] text-[#665E55]">
                    ({BRAND.secondaryContactName})
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex min-h-[38px] items-center gap-2 break-all transition-colors hover:text-[#5B1533]"
                >
                  <Mail
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#7A5F21]"
                  />
                  <span>{BRAND.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Policies & Legal Column */}
          <div className="space-y-3 md:col-span-4">
            <p className="eyebrow">POLICIES &amp; LEGAL</p>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {LEGAL_PAGES.map((page) => (
                <li key={page.slug}>
                  <a
                    href={page.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(page.path);
                    }}
                    className="inline-flex min-h-[32px] items-center text-[0.88rem] text-[#4A443E] transition-colors hover:text-[#5B1533] hover:underline hover:underline-offset-2"
                  >
                    {page.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-[0.74rem] font-medium tracking-[0.1em] text-[#4A443E] sm:flex-row">
          <p>© {year} NIDHAS Events. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase">{BRAND.descriptor}</p>
        </div>
      </div>
    </footer>
  );
};
