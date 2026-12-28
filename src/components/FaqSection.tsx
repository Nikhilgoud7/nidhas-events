import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/nidhasContent';

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative border-t border-[#B59449]/25 bg-[#F7F5EF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10">
        <div className="reveal-block text-center">
          <p className="eyebrow">COMMON QUESTIONS</p>
          <h2
            id="faq-heading"
            className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-bold text-[#5B1533]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[1rem] leading-relaxed text-[#4A443E]">
            Clear details on quoting, scheduling, service coverage, and on-site
            coordination.
          </p>
        </div>

        <div className="reveal-block mt-12 divide-y divide-[#B59449]/35 border-y border-[#B59449]/35">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group py-1"
            >
              <summary className="flex min-h-[58px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[1.06rem] font-semibold text-[#5B1533] transition-colors hover:text-[#430E25] [&::-webkit-details-marker]:hidden">
                <span className="font-display text-[1.18rem] leading-snug sm:text-[1.26rem]">
                  {item.question}
                </span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-[#7A5F21] transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div className="pb-5 pr-8 text-[0.98rem] leading-[1.72] text-[#1F1D1A]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
