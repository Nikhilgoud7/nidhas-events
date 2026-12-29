import React, { useEffect, useState } from 'react';
import { Instagram, Linkedin, Menu, X } from 'lucide-react';
import { BRAND } from '../data/nidhasContent';
import { SOCIAL_LINKS } from '../data/nidhasConfig';
import { NidhasEmblem } from './NidhasEmblem';

const NAV_LINKS = [
  { id: 'services', href: '/#services', label: 'Services' },
  { id: 'events', href: '/#events', label: 'Past Events' },
  { id: 'how-it-works', href: '/#how-it-works', label: 'How It Works' },
  { id: 'faq', href: '/#faq', label: 'FAQ' },
];

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const isHome = currentPath === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track current section in view on the home page
  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }

    const sectionIds = ['about', 'services', 'events', 'how-it-works', 'faq', 'enquire'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#B59449]/35 bg-[#F7F5EF]/95 shadow-[0_6px_26px_-14px_rgba(31,29,26,0.2)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#F7F5EF]/82 backdrop-blur-xs'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 sm:px-8 lg:px-10 ${
          scrolled ? 'h-[3.85rem]' : 'h-[4.65rem]'
        }`}
      >
        {/* Brand Lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/', 'top')}
          className="group flex min-h-[44px] items-center gap-3 focus-visible:rounded-sm"
          aria-label="NIDHAS Events — home"
        >
          <NidhasEmblem
            size={scrolled ? 36 : 42}
            decorative
            className="transition-all duration-300 group-hover:rotate-6"
          />
          <div className="flex flex-col leading-none">
            <span
              className={`font-display font-bold tracking-[0.22em] text-[#5B1533] transition-all duration-300 ${
                scrolled ? 'text-[1.02rem]' : 'text-[1.15rem]'
              }`}
            >
              {BRAND.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[0.64rem] font-medium tracking-[0.2em] text-[#4A443E] uppercase">
              <span className="font-display text-[0.72rem] font-semibold tracking-[0.06em] text-[#7A5F21] normal-case">
                {BRAND.subBrand}
              </span>
              <span className="text-[#B59449]" aria-hidden="true">
                |
              </span>
              <span>{BRAND.city}</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, '/', item.id)}
                aria-current={active ? 'true' : undefined}
                className={`relative py-2 text-[0.78rem] font-medium tracking-[0.12em] uppercase transition-colors after:absolute after:right-0 after:bottom-1 after:left-0 after:h-[1.5px] after:origin-left after:bg-[#B59449] after:transition-transform after:duration-300 ${
                  active
                    ? 'text-[#5B1533] after:scale-x-100'
                    : 'text-[#1F1D1A] after:scale-x-0 hover:text-[#5B1533] hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Social Icons */}
          <div className="ml-1 flex items-center gap-1 border-l border-[#B59449]/35 pl-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`NIDHAS Events on ${social.platform}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#5B1533] transition-colors hover:bg-[#EFE9DA] hover:text-[#430E25]"
              >
                {social.platform === 'Instagram' ? (
                  <Instagram size={17} aria-hidden="true" />
                ) : (
                  <Linkedin size={17} aria-hidden="true" />
                )}
              </a>
            ))}
          </div>

          <a
            href="/#enquire"
            onClick={(e) => handleLinkClick(e, '/', 'enquire')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#5B1533] px-5 text-[0.76rem] font-semibold tracking-[0.14em] text-[#F7F5EF] uppercase transition-all duration-200 hover:bg-[#430E25] hover:shadow-[0_10px_24px_-12px_rgba(91,21,51,0.7)]"
          >
            Get a Quote
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#B59449]/45 bg-[#FCFBF7] text-[#5B1533] transition-colors hover:bg-[#EFE9DA] lg:hidden"
        >
          {mobileOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#B59449]/30 bg-[#F7F5EF] px-6 py-5 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, '/', item.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`flex min-h-[48px] items-center justify-between border-b border-[#B59449]/20 text-[0.88rem] font-medium tracking-[0.14em] uppercase transition-colors ${
                      active ? 'text-[#5B1533]' : 'text-[#1F1D1A] hover:text-[#5B1533]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rotate-45 bg-[#B59449]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`NIDHAS Events on ${social.platform}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#B59449]/45 bg-[#FCFBF7] px-3 text-[0.78rem] font-semibold tracking-[0.12em] text-[#5B1533] uppercase"
              >
                {social.platform === 'Instagram' ? (
                  <Instagram size={16} aria-hidden="true" />
                ) : (
                  <Linkedin size={16} aria-hidden="true" />
                )}
                <span>{social.platform}</span>
              </a>
            ))}
          </div>

          <a
            href="/#enquire"
            onClick={(e) => handleLinkClick(e, '/', 'enquire')}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#5B1533] px-5 text-[0.82rem] font-semibold tracking-[0.16em] text-[#F7F5EF] uppercase transition-colors hover:bg-[#430E25]"
          >
            Get a Quote
          </a>
        </nav>
      )}
    </header>
  );
};
