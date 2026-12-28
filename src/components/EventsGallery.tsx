import React, { useMemo, useState } from 'react';
import { Camera } from 'lucide-react';
import {
  BRAND,
  CASE_STUDIES,
  EVENT_CATEGORIES,
  EventCategory,
} from '../data/nidhasContent';
import { NidhasEmblem } from './NidhasEmblem';
import { TiltCard } from './TiltCard';

export const EventsGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((event) => event.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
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
        <div className="reveal-block flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">PAST EVENTS &amp; CASE STUDIES</p>
            <h2
              id="events-heading"
              className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.12] font-bold text-[#5B1533]"
            >
              Our Experience
            </h2>
            <p className="mt-4 text-[1.02rem] leading-[1.7] text-[#4A443E]">
              Outcome-focused deployments delivered across government,
              corporate, hospitality, and entertainment formats in Hyderabad.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter past events by type"
            className="flex flex-wrap gap-2"
          >
            {EVENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center rounded-sm border px-4 text-[0.76rem] font-semibold tracking-[0.14em] uppercase transition-all duration-150 ${
                    active
                      ? 'border-[#5B1533] bg-[#5B1533] text-[#F7F5EF]'
                      : 'border-[#B59449]/45 bg-[#FCFBF7] text-[#1F1D1A] hover:border-[#5B1533] hover:bg-[#EFE9DA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-6 text-[0.78rem] font-medium tracking-[0.16em] text-[#665E55] uppercase"
        >
          Showing {filteredEvents.length}{' '}
          {filteredEvents.length === 1 ? 'case study' : 'case studies'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>

        {/* Case Study Cards with Consistent 16:9 Media Containers */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredEvents.map((event) => {
            const isFeatured = Boolean(event.featured);
            return (
              <TiltCard
                key={event.id}
                maxTilt={2.6}
                glareColor={
                  isFeatured
                    ? 'rgba(232, 215, 173, 0.14)'
                    : 'rgba(181, 148, 73, 0.12)'
                }
                className={`rounded-sm border ${
                  isFeatured
                    ? 'border-[#5B1533] border-t-[3.5px] border-t-[#B59449] bg-[#5B1533] text-[#F7F5EF] shadow-[0_18px_38px_-22px_rgba(91,21,51,0.72)]'
                    : 'border-[#B59449]/35 border-t-[3px] border-t-[#B59449] bg-[#FCFBF7] text-[#1F1D1A]'
                }`}
              >
                <article className="flex h-full flex-col">
                  {/* 16:9 Media Slot: Real photo when supplied, architectural editorial plate otherwise */}
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden border-b ${
                      isFeatured
                        ? 'border-[#B59449]/35 bg-[#430E25]'
                        : 'border-[#B59449]/25 bg-[#EFE9DA]'
                    }`}
                  >
                    {event.imageSrc ? (
                      <img
                        src={event.imageSrc}
                        alt={
                          event.imageAlt ??
                          `${event.title} supported by NIDHAS Events`
                        }
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        {/* Subtle background architectural rings */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute h-[180px] w-[180px] rounded-full border ${
                            isFeatured
                              ? 'border-[#B59449]/18'
                              : 'border-[#B59449]/25'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-dashed ${
                            isFeatured
                              ? 'border-[#B59449]/14'
                              : 'border-[#B59449]/20'
                          }`}
                        />
                        <NidhasEmblem
                          size={58}
                          decorative
                          className={
                            isFeatured ? 'relative opacity-85' : 'relative opacity-90'
                          }
                        />
                        <p
                          className={`font-display relative mt-3 text-[1.15rem] font-semibold tracking-[0.04em] ${
                            isFeatured ? 'text-[#F7F5EF]' : 'text-[#5B1533]'
                          }`}
                        >
                          {event.title}
                        </p>
                        <p
                          className={`relative mt-1 inline-flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-[0.2em] uppercase ${
                            isFeatured ? 'text-[#E8D7AD]/90' : 'text-[#7A5F21]'
                          }`}
                        >
                          <Camera size={11} aria-hidden="true" />
                          <span>On-site media slot · {event.category}</span>
                        </p>
                      </div>
                    )}
                    {/* Corner case number badge */}
                    <span
                      className={`font-display absolute top-3 right-3 rounded-sm px-2.5 py-1 text-[0.78rem] font-bold tabular-nums ${
                        isFeatured
                          ? 'bg-[#5B1533]/85 text-[#E8D7AD] ring-1 ring-[#B59449]/40'
                          : 'bg-[#FCFBF7]/90 text-[#7A5F21] ring-1 ring-[#B59449]/35'
                      }`}
                      aria-hidden="true"
                    >
                      {event.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div>
                      <p className={isFeatured ? 'eyebrow-light' : 'eyebrow'}>
                        {event.eyebrow}
                      </p>
                      <h3
                        className={`font-display mt-2 text-[clamp(1.45rem,2.4vw,1.9rem)] leading-[1.18] font-bold ${
                          isFeatured ? 'text-white' : 'text-[#5B1533]'
                        }`}
                      >
                        {event.title}
                      </h3>
                      <p
                        className={`mt-1 text-[0.72rem] font-semibold tracking-[0.18em] uppercase ${
                          isFeatured ? 'text-[#E8D7AD]' : 'text-[#7A5F21]'
                        }`}
                      >
                        {event.locationOrTag}
                      </p>
                    </div>

                    <dl
                      className={`mt-6 space-y-3 border-t pt-5 text-[0.93rem] leading-relaxed ${
                        isFeatured
                          ? 'border-[#B59449]/35 text-[#F1E6EC]'
                          : 'border-[#B59449]/25 text-[#1F1D1A]'
                      }`}
                    >
                      <div>
                        <dt
                          className={`text-[0.68rem] font-semibold tracking-[0.18em] uppercase ${
                            isFeatured ? 'text-[#E8D7AD]' : 'text-[#7A5F21]'
                          }`}
                        >
                          Client Need
                        </dt>
                        <dd className="mt-0.5">{event.clientNeed}</dd>
                      </div>
                      <div>
                        <dt
                          className={`text-[0.68rem] font-semibold tracking-[0.18em] uppercase ${
                            isFeatured ? 'text-[#E8D7AD]' : 'text-[#7A5F21]'
                          }`}
                        >
                          What We Provided
                        </dt>
                        <dd className="mt-0.5">{event.whatWeProvided}</dd>
                      </div>
                      <div>
                        <dt
                          className={`text-[0.68rem] font-semibold tracking-[0.18em] uppercase ${
                            isFeatured ? 'text-[#E8D7AD]' : 'text-[#7A5F21]'
                          }`}
                        >
                          Outcome
                        </dt>
                        <dd className="mt-0.5">{event.result}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>

        {/* Authoritative Brand Statement Banner */}
        <div className="reveal-block mt-14 rounded-sm border-b-[3.5px] border-b-[#B59449] bg-[#5B1533] px-6 py-10 text-center shadow-[0_18px_36px_-22px_rgba(91,21,51,0.72)] sm:py-12">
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
