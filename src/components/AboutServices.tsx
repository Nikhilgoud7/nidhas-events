import React from 'react';
import { Plus } from 'lucide-react';
import { ABOUT, SERVICES } from '../data/nidhasContent';
import { TiltCard } from './TiltCard';

export const AboutServices: React.FC = () => {
  return (
    <>
      {/* ABOUT NIDHAS */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
          <div className="reveal-block max-w-3xl">
            <p className="eyebrow">{ABOUT.eyebrow}</p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.12] font-bold text-[#5B1533]"
            >
              {ABOUT.heading}
            </h2>
            <p className="mt-5 text-[1.06rem] leading-[1.78] text-[#1F1D1A]">
              {ABOUT.description}
            </p>
          </div>

          {/* Three Burgundy Pillar Cards matching PDF p.2 */}
          <div className="reveal-stagger mt-12 grid gap-5 md:grid-cols-3">
            {ABOUT.pillars.map((pillar) => (
              <TiltCard
                key={pillar.title}
                maxTilt={3.5}
                glareColor="rgba(232, 215, 173, 0.14)"
                className="reveal-item rounded-sm border-b-[3px] border-b-[#B59449] bg-[#5B1533] shadow-[0_14px_32px_-20px_rgba(91,21,51,0.65)]"
              >
                <div className="flex h-full flex-col px-7 py-8">
                  <h3 className="font-display text-[1.32rem] font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-[#F1E6EC]">
                    {pillar.description}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Gold Diamond Divider */}
          <div className="gold-divider mt-20 sm:mt-24" aria-hidden="true">
            <span className="gold-divider-diamond" />
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative pb-20 sm:pb-28"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
          <div className="reveal-block flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">OUR SERVICES</p>
              <h2
                id="services-heading"
                className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.12] font-bold text-[#5B1533]"
              >
                What We Can Support
              </h2>
            </div>
            <p className="max-w-sm text-[0.94rem] leading-relaxed text-[#4A443E]">
              Services can be arranged individually or combined around your
              event brief.
            </p>
          </div>

          {/* Cleanly paired 01–07 + Flexible support */}
          <div className="reveal-stagger mt-11 grid gap-5 md:grid-cols-2">
            {SERVICES.map((service) => {
              const isFlex = Boolean(service.isFlexible);
              return (
                <TiltCard
                  key={service.number + service.title}
                  maxTilt={3.2}
                  glareColor={
                    isFlex
                      ? 'rgba(91, 21, 51, 0.08)'
                      : 'rgba(181, 148, 73, 0.14)'
                  }
                  className={`reveal-item rounded-sm border transition-colors ${
                    isFlex
                      ? 'border-[#B59449]/40 border-l-[3.5px] border-l-[#5B1533] bg-[#EFE9DA] hover:border-[#B59449]'
                      : 'border-[#B59449]/30 border-l-[3.5px] border-l-[#B59449] bg-[#FCFBF7] hover:border-[#B59449]/65'
                  }`}
                >
                  <div className="flex h-full items-start gap-5 px-6 py-7 sm:px-7">
                    <span
                      className={`font-display shrink-0 text-[1.45rem] leading-none font-bold tabular-nums ${
                        isFlex ? 'text-[#5B1533]' : 'text-[#7A5F21]'
                      }`}
                      aria-hidden="true"
                    >
                      {isFlex ? <Plus size={24} strokeWidth={2.2} /> : service.number}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.24rem] font-semibold text-[#5B1533]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[0.96rem] leading-relaxed text-[#1F1D1A]">
                        {service.description}
                      </p>
                      {isFlex && (
                        <a
                          href="#contact"
                          className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 border-b border-[#5B1533] text-[0.78rem] font-semibold tracking-[0.14em] text-[#5B1533] uppercase transition-opacity hover:opacity-75"
                        >
                          Discuss your brief
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
