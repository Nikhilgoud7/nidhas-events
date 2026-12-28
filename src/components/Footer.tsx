import React from 'react';
import { BRAND } from '../data/nidhasContent';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#B59449]/30 bg-[#F4F1EA] pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        {/* Closing PDF Lockup matching p.5 */}
        <div className="flex flex-col items-center text-center">
          <p className="font-display text-[2.3rem] font-bold tracking-[0.24em] text-[#5B1533] sm:text-[2.7rem]">
            {BRAND.name}
          </p>
          <p className="mt-2 font-sans text-[0.98rem] font-semibold tracking-[0.2em] text-[#1F1D1A]">
            {BRAND.tagline}
          </p>
          <p className="font-editorial mt-2 text-[1.25rem] font-semibold text-[#7A5F21] italic">
            {BRAND.promise}
          </p>
        </div>

        {/* Running Footer matching PDF bottom line */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#B59449]/30 pt-6 text-[0.72rem] font-medium tracking-[0.18em] text-[#4A443E] uppercase sm:flex-row">
          <p>
            {BRAND.name} <span className="mx-1.5 text-[#B59449]">|</span> Your Moments, Our Magic
          </p>
          <p>{BRAND.descriptor}</p>
        </div>
      </div>
    </footer>
  );
};
