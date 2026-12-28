import React from 'react';
import { FEATURED_EVENTS, MORE_EVENTS } from '../data/nidhasContent';
import { TiltCard } from './TiltCard';

export const TrackRecord: React.FC = () => {
  return (
    <section
      id="track-record"
      aria-labelledby="track-record-heading"
      className="relative bg-[#F4F1EA] py-20 sm:py-28"
    >
      {/* Subtle architectural hairline boundaries */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-[#B59449]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-[#B59449]/25"
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="reveal-block max-w-3xl">
          <p className="eyebrow">TRACK RECORD</p>
          <h2
            id="track-record-heading"
            className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.12] font-bold text-[#5B1533]"
          >
            Our Experience
          </h2>
          <p className="mt-4 text-[1.04rem] leading-[1.72] text-[#4A443E]">
            A selection of successful events supported by the NIDHAS team,
            alongside many more delivered across corporate, hospitality,
            entertainment and public formats.
          </p>
        </div>

        {/* Featured Prestigious Government Events (Burgundy cards matching PDF p.3) */}
        <div className="reveal-stagger mt-12 grid gap-6 md:grid-cols-2">
          {FEATURED_EVENTS.map((event) => (
            <TiltCard
              key={event.title}
              maxTilt={3.5}
              glareColor="rgba(232, 215, 173, 0.16)"
              className="reveal-item rounded-sm border-t-[3.5px] border-t-[#B59449] bg-[#5B1533] shadow-[0_18px_38px_-22px_rgba(91,21,51,0.72)]"
            >
              <article className="flex h-full flex-col px-7 py-9 sm:px-9 sm:py-10">
                <p className="eyebrow-light">{event.eyebrow}</p>
                <h3 className="font-display mt-3 text-[clamp(1.65rem,2.8vw,2.15rem)] leading-[1.16] font-bold text-white">
                  {event.title}
                </h3>
                <p className="mt-2 text-[0.76rem] font-semibold tracking-[0.2em] text-[#E8D7AD] uppercase">
                  {event.subtitle}
                </p>
                <div
                  aria-hidden="true"
                  className="my-5 h-px w-14 bg-[#B59449]/65"
                />
                <p className="text-[0.98rem] leading-[1.7] text-[#F1E6EC]">
                  {event.description}
                </p>
              </article>
            </TiltCard>
          ))}
        </div>

        {/* More Events We Have Supported (01–05 ledger matching PDF p.3) */}
        <div className="reveal-block mt-16">
          <p className="eyebrow mb-6">MORE EVENTS WE HAVE SUPPORTED</p>
          <ol className="divide-y divide-[#B59449]/35 border-y border-[#B59449]/35">
            {MORE_EVENTS.map((item) => (
              <li
                key={item.number}
                className="group grid gap-3 px-2 py-6 transition-colors duration-200 hover:bg-[#EFE9DA]/65 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4"
              >
                <span className="font-display text-[1.45rem] font-bold text-[#7A5F21] tabular-nums sm:col-span-1">
                  {item.number}
                </span>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-[1.35rem] font-semibold text-[#5B1533] transition-transform duration-200 group-hover:translate-x-1">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[#7A5F21] uppercase">
                    {item.category}
                  </p>
                </div>
                <p className="text-[0.97rem] leading-relaxed text-[#1F1D1A] sm:col-span-7">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <p className="font-editorial mt-10 text-center text-[1.35rem] font-medium text-[#7A5F21] italic">
            ...and many more events.
          </p>
        </div>
      </div>
    </section>
  );
};
