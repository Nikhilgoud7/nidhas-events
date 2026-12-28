import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/nidhasContent';
import { NidhasEmblem } from './NidhasEmblem';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#track-record', label: 'Track Record' },
  { href: '#process', label: 'Plan of Action' },
  { href: '#formats', label: 'Formats' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#B59449]/30 bg-[#F7F5EF]/95 shadow-[0_6px_28px_-14px_rgba(31,29,26,0.18)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#F7F5EF]/75 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10">
        {/* Brand Lockup */}
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-3 focus-visible:rounded-sm"
          aria-label="NIDHAS Events — back to top"
        >
          <NidhasEmblem
            size={42}
            decorative
            className="transition-transform duration-500 group-hover:rotate-6"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[1.15rem] font-bold tracking-[0.22em] text-[#5B1533]">
              {BRAND.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[0.65rem] font-medium tracking-[0.2em] text-[#4A443E] uppercase">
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

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-[0.8rem] font-medium tracking-[0.12em] text-[#1F1D1A] uppercase transition-colors hover:text-[#5B1533] after:absolute after:right-0 after:bottom-1 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#B59449] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#5B1533] px-5 text-[0.78rem] font-semibold tracking-[0.14em] text-[#F7F5EF] uppercase transition-all duration-200 hover:bg-[#430E25] hover:shadow-[0_10px_24px_-12px_rgba(91,21,51,0.7)]"
          >
            Share Event Brief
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
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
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
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center border-b border-[#B59449]/20 text-[0.88rem] font-medium tracking-[0.14em] text-[#1F1D1A] uppercase transition-colors hover:text-[#5B1533]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#5B1533] px-5 text-[0.82rem] font-semibold tracking-[0.16em] text-[#F7F5EF] uppercase transition-colors hover:bg-[#430E25]"
          >
            Share Event Brief
          </a>
        </nav>
      )}
    </header>
  );
};
