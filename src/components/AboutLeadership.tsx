import React from 'react';
import { ABOUT } from '../data/nidhasContent';

/**
 * Compact 3-line About Us / On-Ground Leadership block explaining the
 * Hyderabad coordinator + section-lead operating model.
 */
export const AboutLeadership: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative pt-20 pb-4 sm:pt-24 sm:pb-6"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="reveal-block grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{ABOUT.eyebrow}</p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.14] font-bold text-[#5B1533]"
            >
              {ABOUT.heading}
            </h2>
            <div className="mt-4 space-y-2.5 text-[0.99rem] leading-[1.7] text-[#1F1D1A]">
              {ABOUT.summaryLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
            {ABOUT.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border-l-[3px] border-l-[#B59449] bg-[#5B1533] px-5 py-4 text-[#F7F5EF]"
              >
                <h3 className="font-display text-[1.12rem] font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-[0.9rem] leading-relaxed text-[#F1E6EC]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="gold-divider mt-16 sm:mt-20" aria-hidden="true">
          <span className="gold-divider-diamond" />
        </div>
      </div>
    </section>
  );
};
