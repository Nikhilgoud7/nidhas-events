import React from 'react';
import { CLIENT_LOGOS, TESTIMONIALS } from '../data/nidhasConfig';

/**
 * Client Logos & Testimonials — intentionally renders nothing until real
 * logo assets and approved client testimonials are supplied in src/data/nidhasConfig.ts.
 */
export const SocialProof: React.FC = () => {
  if (CLIENT_LOGOS.length === 0 && TESTIMONIALS.length === 0) return null;

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="border-t border-[#B59449]/25 bg-[#F4F1EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="reveal-block text-center">
          <p className="eyebrow">CLIENTS &amp; FEEDBACK</p>
          <h2
            id="clients-heading"
            className="font-display mt-3 text-[clamp(2rem,4vw,2.9rem)] leading-[1.12] font-bold text-[#5B1533]"
          >
            Trusted by Event Teams
          </h2>
        </div>

        {CLIENT_LOGOS.length > 0 && (
          <ul className="mt-12 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENT_LOGOS.map((logo) => (
              <li key={logo.name}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain opacity-80 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        )}

        {TESTIMONIALS.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={`${item.author}-${item.organization}`}
                className="flex h-full flex-col rounded-sm border border-[#B59449]/35 border-t-[3px] border-t-[#B59449] bg-[#FCFBF7] p-7"
              >
                <blockquote className="font-editorial flex-1 text-[1.2rem] leading-relaxed text-[#1F1D1A] italic">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-[#B59449]/25 pt-4">
                  <p className="font-display text-[1rem] font-semibold text-[#5B1533]">
                    {item.author}
                  </p>
                  <p className="text-[0.78rem] text-[#4A443E]">
                    {item.role}, {item.organization}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
