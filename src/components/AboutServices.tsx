import React from 'react';
import { Check, Plus } from 'lucide-react';
import { SERVICES } from '../data/nidhasContent';
import { TiltCard } from './TiltCard';

export const AboutServices: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-20 sm:py-28"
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
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-[#4A443E]">
            Services can be arranged individually or combined around your brief.
          </p>
        </div>

        {/* Service Cards with What's Included + Who It's For */}
        <div className="reveal-stagger mt-11 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => {
            const isFlex = Boolean(service.isFlexible);
            return (
              <TiltCard
                key={service.number + service.title}
                maxTilt={3}
                glareColor={
                  isFlex
                    ? 'rgba(91, 21, 51, 0.08)'
                    : 'rgba(181, 148, 73, 0.14)'
                }
                className={`reveal-item rounded-sm border transition-colors ${
                  isFlex
                    ? 'border-[#B59449]/45 border-l-[3.5px] border-l-[#5B1533] bg-[#EFE9DA] hover:border-[#B59449]'
                    : 'border-[#B59449]/30 border-l-[3.5px] border-l-[#B59449] bg-[#FCFBF7] hover:border-[#B59449]/65'
                }`}
              >
                <article className="flex h-full flex-col px-6 py-7 sm:px-7">
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-display shrink-0 text-[1.45rem] leading-none font-bold tabular-nums ${
                        isFlex ? 'text-[#5B1533]' : 'text-[#7A5F21]'
                      }`}
                      aria-hidden="true"
                    >
                      {isFlex ? (
                        <Plus size={24} strokeWidth={2.2} />
                      ) : (
                        service.number
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[1.28rem] leading-snug font-semibold text-[#5B1533]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-[#1F1D1A]">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* What's included */}
                  <div className="mt-5 border-t border-[#B59449]/20 pt-4">
                    <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#7A5F21] uppercase">
                      What&apos;s Included
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[0.9rem] leading-snug text-[#1F1D1A]"
                        >
                          <Check
                            size={14}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[#5B1533]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Who it's for */}
                  <div className="mt-4 pt-2">
                    <p className="text-[0.84rem] leading-relaxed text-[#4A443E]">
                      <span className="font-semibold text-[#5B1533]">
                        Ideal for:{' '}
                      </span>
                      {service.idealFor}
                    </p>
                  </div>

                  {isFlex && (
                    <div className="mt-4 pt-1">
                      <a
                        href="#enquire"
                        className="inline-flex min-h-[40px] items-center border-b border-[#5B1533] text-[0.78rem] font-semibold tracking-[0.14em] text-[#5B1533] uppercase transition-opacity hover:opacity-75"
                      >
                        Discuss your brief
                      </a>
                    </div>
                  )}
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
