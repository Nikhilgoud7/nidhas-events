import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/nidhasContent';

const heroWhatsAppUrl = buildWhatsAppUrl(
  BRAND.primaryPhoneRaw,
  'Hello NIDHAS Events team, I would like to discuss event management and staffing for an upcoming event.',
);

/**
 * Hero with SVG line-drawn gold lotus emblem (< 1.8s sequence, never blocks scroll).
 * Fully respects prefers-reduced-motion.
 */
export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      aria-label="NIDHAS Events introduction"
      className="relative flex min-h-[min(92dvh,820px)] items-center justify-center overflow-x-clip pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle architectural concentric background hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B59449]/12 sm:h-[780px] sm:w-[780px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B59449]/16 sm:h-[560px] sm:w-[560px]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center sm:px-8">
        {/* Self-drawing Gold Lotus SVG Emblem */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 240 240"
          width="192"
          height="192"
          className="mb-6 h-[156px] w-[156px] sm:mb-7 sm:h-[192px] sm:w-[192px]"
          role="img"
          aria-label="NIDHAS Events circular gold lotus emblem"
        >
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Outer solid burnished gold ring */}
            <circle
              cx="120"
              cy="120"
              r="106"
              pathLength="1"
              stroke="#B59449"
              strokeWidth="5.4"
              className="lotus-ring-draw"
            />
            {/* Inner dotted gold ring */}
            <circle
              cx="120"
              cy="120"
              r="92"
              stroke="#B59449"
              strokeWidth="2.6"
              strokeDasharray="1.2 9.2"
              className="lotus-dotted-fade"
            />
            {/* Centered top gold bindi dot */}
            <circle
              cx="120"
              cy="41.5"
              r="5"
              fill="#B59449"
              className="lotus-dot-pop"
            />

            {/* Five symmetrical lotus petals drawing outward */}
            <path
              d="M 120 140 C 86 142 54 128 38 102 C 68 96 98 112 120 140 Z"
              pathLength="1"
              fill="#B59449"
              stroke="#B59449"
              strokeWidth="3.6"
              style={
                {
                  '--petal-delay': '0.38s',
                  '--petal-opacity': '0.18',
                } as React.CSSProperties
              }
              className="lotus-petal-draw"
            />
            <path
              d="M 120 140 C 154 142 186 128 202 102 C 172 96 142 112 120 140 Z"
              pathLength="1"
              fill="#B59449"
              stroke="#B59449"
              strokeWidth="3.6"
              style={
                {
                  '--petal-delay': '0.38s',
                  '--petal-opacity': '0.18',
                } as React.CSSProperties
              }
              className="lotus-petal-draw"
            />
            <path
              d="M 120 140 C 90 124 72 100 66 72 C 92 78 112 104 120 140 Z"
              pathLength="1"
              fill="#B59449"
              stroke="#B59449"
              strokeWidth="3.6"
              style={
                {
                  '--petal-delay': '0.28s',
                  '--petal-opacity': '0.22',
                } as React.CSSProperties
              }
              className="lotus-petal-draw"
            />
            <path
              d="M 120 140 C 150 124 168 100 174 72 C 148 78 128 104 120 140 Z"
              pathLength="1"
              fill="#B59449"
              stroke="#B59449"
              strokeWidth="3.6"
              style={
                {
                  '--petal-delay': '0.28s',
                  '--petal-opacity': '0.22',
                } as React.CSSProperties
              }
              className="lotus-petal-draw"
            />
            <path
              d="M 120 140 C 98 112 98 82 120 53 C 142 82 142 112 120 140 Z"
              pathLength="1"
              fill="#B59449"
              stroke="#B59449"
              strokeWidth="3.6"
              style={
                {
                  '--petal-delay': '0.18s',
                  '--petal-opacity': '0.26',
                } as React.CSSProperties
              }
              className="lotus-petal-draw"
            />

            {/* Curved cradle arc beneath lotus */}
            <path
              d="M 68 160 Q 120 178 172 160"
              pathLength="1"
              stroke="#B59449"
              strokeWidth="4"
              className="lotus-arc-draw"
            />
          </g>
        </svg>

        {/* Wordmark */}
        <h1 className="hero-seq-1 font-display text-[clamp(3.15rem,9vw,5.6rem)] leading-[0.98] font-bold tracking-[0.18em] text-[#5B1533]">
          {BRAND.name}
        </h1>

        <div className="hero-seq-1 mt-3 flex items-center gap-3 text-[0.92rem] tracking-[0.26em] text-[#4A443E] uppercase">
          <span className="font-display text-[1.18rem] font-semibold tracking-[0.06em] text-[#7A5F21] normal-case">
            {BRAND.subBrand}
          </span>
          <span className="h-4 w-px bg-[#B59449]" aria-hidden="true" />
          <span>{BRAND.city}</span>
        </div>

        {/* Tagline & Promise */}
        <p className="hero-seq-2 font-editorial mt-7 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.16] font-semibold text-[#1F1D1A] italic">
          {BRAND.tagline}
        </p>

        <p className="hero-seq-2 mt-3 max-w-md text-[1.03rem] leading-relaxed font-medium tracking-[0.02em] text-[#4A443E]">
          {BRAND.promise}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="hero-seq-3 mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
          <a
            href="#enquire"
            className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#5B1533] px-7 text-[0.82rem] font-semibold tracking-[0.16em] text-[#F7F5EF] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#430E25] hover:shadow-[0_14px_30px_-14px_rgba(91,21,51,0.75)]"
          >
            <span>Get a Quote</span>
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <a
            href={heroWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#B59449] bg-[#FCFBF7]/90 px-6 text-[0.82rem] font-semibold tracking-[0.16em] text-[#1F1D1A] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5B1533] hover:bg-[#EFE9DA]"
          >
            <MessageCircle
              size={16}
              aria-hidden="true"
              className="text-[#7A5F21]"
            />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
};
