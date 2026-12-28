import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/nidhasContent';

const quickWaUrl = buildWhatsAppUrl(
  BRAND.primaryPhoneRaw,
  'Hello NIDHAS Events team, I would like to discuss staffing and event support requirements.',
);

/**
 * Mobile-first sticky bottom Call + WhatsApp action bar.
 * Shown only on viewports below md (768px) with safe-area padding.
 */
export const MobileStickyBar: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#B59449]/45 bg-[#F7F5EF]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_-14px_rgba(31,29,26,0.28)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:+${BRAND.primaryPhoneRaw}`}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#B59449] bg-[#FCFBF7] px-3 text-[0.8rem] font-semibold tracking-[0.12em] text-[#5B1533] uppercase active:bg-[#EFE9DA]"
        >
          <Phone size={16} aria-hidden="true" className="text-[#7A5F21]" />
          <span>Call Us</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#5B1533] px-3 text-[0.8rem] font-semibold tracking-[0.12em] text-[#F7F5EF] uppercase active:bg-[#430E25]"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </div>
  );
};
