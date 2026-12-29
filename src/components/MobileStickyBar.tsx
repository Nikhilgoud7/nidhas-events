import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/nidhasContent';

const quickWaUrl = buildWhatsAppUrl(
  BRAND.primaryPhoneRaw,
  'Hello NIDHAS Events team, I would like to discuss staffing and event support requirements.',
);

/**
 * Floating WhatsApp button on mobile ONLY (md:hidden).
 * Automatically hides when the enquiry form or footer enters the viewport
 * so it never covers form buttons or footer links.
 */
export const MobileStickyBar: React.FC = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById('enquire'),
      document.querySelector('footer'),
    ].filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) return;

    const visibleMap = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target, entry.isIntersecting);
        });
        const anyVisible = Array.from(visibleMap.values()).some(Boolean);
        setHidden(anyVisible);
      },
      { threshold: 0.05 },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={quickWaUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message NIDHAS Events on WhatsApp"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#5B1533] px-5 text-[0.78rem] font-semibold tracking-[0.12em] text-[#F7F5EF] uppercase shadow-[0_12px_28px_-8px_rgba(91,21,51,0.55)] ring-1 ring-[#B59449]/60 transition-all duration-250 active:scale-95 md:hidden ${
        hidden
          ? 'pointer-events-none translate-y-4 opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
};
