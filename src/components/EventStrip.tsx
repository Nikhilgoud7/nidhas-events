import React from 'react';
import { EVENT_STRIP_ITEMS } from '../data/nidhasContent';

/**
 * Compact Client / Event Strip right below the hero.
 * Uses crisp typographic event wordmarks (no borrowed/unverified third-party logos).
 */
export const EventStrip: React.FC = () => {
  return (
    <section
      aria-label="Events supported by NIDHAS"
      className="relative border-y border-[#B59449]/35 bg-[#EFE9DA]/60 py-7 sm:py-8"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <p className="mb-5 text-center text-[0.68rem] font-semibold tracking-[0.26em] text-[#7A5F21] uppercase">
          Selected Events Supported Across Hyderabad
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-9">
          {EVENT_STRIP_ITEMS.map((item, idx) => (
            <li key={item.name} className="flex items-center gap-7 sm:gap-9">
              <div className="text-center">
                <span className="font-display block text-[0.98rem] leading-tight font-semibold tracking-[0.03em] text-[#5B1533] sm:text-[1.06rem]">
                  {item.name}
                </span>
                <span className="mt-0.5 block text-[0.64rem] font-medium tracking-[0.18em] text-[#665E55] uppercase">
                  {item.meta}
                </span>
              </div>
              {idx < EVENT_STRIP_ITEMS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1.5 w-1.5 rotate-45 bg-[#B59449]/65 md:inline-block"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
