import React from 'react';
import { PROOF_STATS } from '../data/nidhasConfig';

/**
 * Proof Strip — intentionally renders nothing until real, verified figures
 * (events handled, volunteers, years active) are added to PROOF_STATS
 * in src/data/nidhasConfig.ts.
 */
export const ProofStrip: React.FC = () => {
  if (PROOF_STATS.length === 0) return null;

  return (
    <section
      aria-label="NIDHAS Events key facts"
      className="border-y border-[#B59449]/30 bg-[#EFE9DA]/65 py-10"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-3 sm:px-8 lg:px-10">
        {PROOF_STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold text-[#5B1533] tabular-nums">
              {stat.value}
            </p>
            <p className="mt-1 text-[0.76rem] font-semibold tracking-[0.2em] text-[#7A5F21] uppercase">
              {stat.label}
            </p>
            {stat.detail && (
              <p className="mt-1 text-[0.86rem] text-[#4A443E]">{stat.detail}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
