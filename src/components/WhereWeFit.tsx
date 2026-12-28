import React from 'react';
import { BRAND, EVENT_FORMATS } from '../data/nidhasContent';
import { TiltCard } from './TiltCard';

export const WhereWeFit: React.FC = () => {
  return (
    <section
      id="formats"
      aria-labelledby="formats-heading"
      className="relative bg-[#F4F1EA] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-[#B59449]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-[#B59449]/25"
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="gold-divider mb-16 sm:mb-20" aria-hidden="true">
          <span className="gold-divider-diamond" />
        </div>

        <div className="reveal-block max-w-3xl">
          <p className="eyebrow">WHERE WE FIT</p>
          <h2
            id="formats-heading"
            className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.12] font-bold text-[#5B1533]"
          >
            Event Formats We Can Support
          </h2>
        </div>

        {/* 4 Champagne Cards with Gold Top Rule matching PDF p.4 */}
        <div className="reveal-stagger mt-11 grid gap-5 sm:grid-cols-2">
          {EVENT_FORMATS.map((format) => (
            <TiltCard
              key={format.title}
              maxTilt={3}
              glareColor="rgba(181, 148, 73, 0.14)"
              className="reveal-item rounded-sm border border-[#B59449]/30 border-t-[3.5px] border-t-[#B59449] bg-[#EFE9DA]"
            >
              <div className="flex h-full flex-col px-7 py-8 sm:px-8">
                <h3 className="font-display text-[1.42rem] font-semibold text-[#5B1533]">
                  {format.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-[1.75] text-[#1F1D1A]">
                  {format.items.join(' • ')}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Signature Burgundy Editorial Banner matching PDF p.4 */}
        <div className="reveal-block mt-12 rounded-sm border-b-[3.5px] border-b-[#B59449] bg-[#5B1533] px-6 py-10 text-center shadow-[0_18px_36px_-22px_rgba(91,21,51,0.72)] sm:py-12">
          <p className="font-editorial text-[clamp(1.65rem,3.4vw,2.35rem)] leading-[1.2] font-medium text-white italic">
            {BRAND.bannerQuote}
          </p>
          <p className="mt-3 text-[0.74rem] font-semibold tracking-[0.26em] text-[#E8D7AD] uppercase">
            {BRAND.bannerSub}
          </p>
        </div>
      </div>
    </section>
  );
};
