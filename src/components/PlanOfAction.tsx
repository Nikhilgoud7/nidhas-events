import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PLAN_OF_ACTION } from '../data/nidhasContent';

gsap.registerPlugin(ScrollTrigger);

export const PlanOfAction: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const steps = gsap.utils.toArray<HTMLElement>('.poa-step-card');
          if (!steps.length) return;

          // Update progress fill rail & active step indicator as user scrolls past the pinned left rail
          ScrollTrigger.create({
            trigger: '.poa-steps-list',
            start: 'top 52%',
            end: 'bottom 58%',
            scrub: 0.35,
            onUpdate: (self) => {
              if (railFillRef.current) {
                railFillRef.current.style.transform = `scaleY(${self.progress.toFixed(3)})`;
              }
              const idx = Math.min(
                PLAN_OF_ACTION.length - 1,
                Math.floor(self.progress * PLAN_OF_ACTION.length),
              );
              setActiveStep(idx);
            },
          });

          // Tactile entrance per step card
          steps.forEach((step) => {
            gsap.fromTo(
              step,
              { opacity: 0.55, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: step,
                  start: 'top 80%',
                  end: 'top 50%',
                  scrub: 0.3,
                },
              },
            );
          });
        },
      );

      // Mobile / reduced motion: clean instant or gentle reveal
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: '.poa-steps-list',
          start: 'top 72%',
          end: 'bottom 55%',
          scrub: 0.3,
          onUpdate: (self) => {
            if (railFillRef.current) {
              railFillRef.current.style.transform = `scaleY(${self.progress.toFixed(3)})`;
            }
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleJumpToStep = (index: number) => {
    setActiveStep(index);
    const target = sectionRef.current?.querySelector(`#poa-step-${index + 1}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="poa-layout grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Pinned Left Process Rail (Desktop) */}
          <div className="poa-pinned-rail lg:sticky lg:top-28 lg:col-span-5">
            <p className="eyebrow">OUR PROCESS</p>
            <h2
              id="process-heading"
              className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-bold text-[#5B1533]"
            >
              NIDHAS Events — Plan of Action
            </h2>
            <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-[#4A443E]">
              We focus on clear requirements, suitable staffing and coordinated
              on-ground support.
            </p>

            {/* Live Process Index Rail */}
            <div className="mt-8 hidden rounded-sm border border-[#B59449]/35 bg-[#EFE9DA]/65 p-6 lg:block">
              <div className="flex items-baseline justify-between border-b border-[#B59449]/30 pb-3">
                <span className="text-[0.72rem] font-semibold tracking-[0.2em] text-[#7A5F21] uppercase">
                  Active Stage
                </span>
                <span
                  className="font-display tabular-nums text-[1.6rem] font-bold text-[#5B1533]"
                  aria-live="polite"
                >
                  {PLAN_OF_ACTION[activeStep].label}
                  <span className="text-[1rem] font-normal text-[#665E55]">
                    {' '}
                    / 06
                  </span>
                </span>
              </div>

              <p className="font-editorial mt-3 text-[1.25rem] font-semibold text-[#1F1D1A]">
                {PLAN_OF_ACTION[activeStep].title}
              </p>

              {/* Clickable step rail buttons */}
              <div
                className="mt-5 grid grid-cols-6 gap-2"
                role="tablist"
                aria-label="Jump to plan of action step"
              >
                {PLAN_OF_ACTION.map((item, idx) => {
                  const isActive = idx === activeStep;
                  const isCompleted = idx < activeStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Jump to step ${item.label}: ${item.title}`}
                      onClick={() => handleJumpToStep(idx)}
                      className={`min-h-[40px] cursor-pointer rounded-sm border text-[0.78rem] font-semibold tabular-nums transition-all duration-200 ${
                        isActive
                          ? 'border-[#5B1533] bg-[#5B1533] text-[#F7F5EF]'
                          : isCompleted
                            ? 'border-[#B59449] bg-[#B59449]/18 text-[#5B1533]'
                            : 'border-[#B59449]/35 bg-[#FCFBF7] text-[#4A443E] hover:border-[#B59449]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Steps 01–06 with Continuous Vertical Gold Rail */}
          <div className="poa-steps-list relative lg:col-span-7">
            {/* Base vertical track */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[27px] w-[2px] bg-[#B59449]/25 sm:left-[29px]"
            />
            {/* Scrubbed fill gold rail */}
            <div
              ref={railFillRef}
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[27px] w-[2px] origin-top bg-[#B59449] sm:left-[29px]"
              style={{ transform: 'scaleY(0.16)' }}
            />

            <ol className="relative flex flex-col gap-5 sm:gap-6">
              {PLAN_OF_ACTION.map((item, idx) => {
                const isActive = idx === activeStep;
                return (
                  <li
                    key={item.step}
                    id={`poa-step-${item.step}`}
                    className="poa-step-card relative flex items-start gap-5 sm:gap-6"
                  >
                    {/* Framed Burgundy Step Circle matching PDF page 4 */}
                    <div
                      className={`relative z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-sm border bg-[#FCFBF7] p-1.5 transition-all duration-300 sm:h-[60px] sm:w-[60px] ${
                        isActive
                          ? 'border-[#5B1533] shadow-[0_8px_22px_-10px_rgba(91,21,51,0.45)]'
                          : 'border-[#B59449]/70'
                      }`}
                    >
                      <span
                        className={`flex h-full w-full items-center justify-center rounded-full font-display text-[1.1rem] font-bold tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#5B1533] text-[#F7F5EF]'
                            : 'bg-[#5B1533]/92 text-[#F7F5EF]'
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    {/* Step Content Card */}
                    <div
                      className={`flex-1 rounded-sm border bg-[#FCFBF7] px-5 py-5 transition-all duration-300 sm:px-7 sm:py-6 ${
                        isActive
                          ? 'border-[#B59449] shadow-[0_12px_28px_-18px_rgba(31,29,26,0.22)]'
                          : 'border-[#B59449]/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[0.72rem] font-semibold tracking-[0.2em] text-[#7A5F21] uppercase tabular-nums">
                          Step {item.label}
                        </span>
                        <span className="h-px flex-1 bg-[#B59449]/20" aria-hidden="true" />
                      </div>
                      <h3 className="font-display mt-2 text-[1.22rem] font-semibold text-[#5B1533]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[0.98rem] leading-relaxed text-[#1F1D1A]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
