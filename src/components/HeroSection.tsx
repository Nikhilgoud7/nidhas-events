import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/nidhasContent';
import { SITE_MEDIA } from '../data/nidhasConfig';
import { NidhasEmblem } from './NidhasEmblem';
import { ErrorBoundary } from './ErrorBoundary';

const LotusScene = lazy(() =>
  import('./LotusScene').then((mod) => ({ default: mod.LotusScene })),
);

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const heroWhatsAppUrl = buildWhatsAppUrl(
  BRAND.primaryPhoneRaw,
  'Hello NIDHAS Events team, I would like to discuss event management and staffing for an upcoming event.',
);

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [canRender3D, setCanRender3D] = useState(false);
  const [webglLost, setWebglLost] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const hasHeroMedia = Boolean(SITE_MEDIA.heroVideoUrl || SITE_MEDIA.heroImageUrl);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const mobileViewport = window.matchMedia('(max-width: 767px)').matches;
    setIsMobile(mobileViewport);

    if (!hasHeroMedia && !reducedMotion && detectWebGLSupport()) {
      setCanRender3D(true);
    }

    const mq = window.matchMedia('(max-width: 767px)');
    const onMqChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onMqChange);
    return () => mq.removeEventListener('change', onMqChange);
  }, [hasHeroMedia]);

  useEffect(() => {
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const max = el.offsetHeight || window.innerHeight;
      scrollProgressRef.current = Math.max(0, Math.min(1, window.scrollY / max));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const staticFallback = (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute h-[84%] w-[84%] rounded-full border border-[#B59449]/25"
      />
      <div
        aria-hidden="true"
        className="absolute h-[96%] w-[96%] rounded-full border border-dashed border-[#B59449]/20"
      />
      <div className="emblem-float relative z-10 p-6">
        <NidhasEmblem
          size={280}
          className="h-auto w-[210px] sm:w-[260px] lg:w-[300px]"
          alt="NIDHAS Events circular gold lotus emblem"
        />
      </div>
    </div>
  );

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="NIDHAS Events introduction"
      className="relative flex min-h-dvh items-center overflow-x-clip pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-12"
    >
      {/* Subtle architectural concentric background line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B59449]/10 lg:left-[70%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B59449]/15 lg:left-[70%]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left: Headline, Promise & CTAs */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
          <div className="hero-reveal mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B59449]" aria-hidden="true" />
            <p className="eyebrow">
              {BRAND.subBrand} · {BRAND.city}
            </p>
          </div>

          <h1 className="hero-reveal font-display text-[clamp(3.15rem,8vw,5.4rem)] leading-[0.98] font-bold tracking-[0.14em] text-[#5B1533]">
            {BRAND.name}
          </h1>

          <div className="hero-reveal mt-3 flex items-center gap-3 text-[0.95rem] tracking-[0.26em] text-[#4A443E] uppercase">
            <span className="font-display text-[1.15rem] font-semibold tracking-[0.06em] text-[#7A5F21] normal-case">
              {BRAND.subBrand}
            </span>
            <span className="h-4 w-px bg-[#B59449]" aria-hidden="true" />
            <span>{BRAND.city}</span>
          </div>

          <p className="hero-reveal font-editorial mt-7 text-[clamp(1.75rem,3.6vw,2.65rem)] leading-[1.18] font-semibold text-[#1F1D1A] italic">
            {BRAND.tagline}
          </p>

          <p className="hero-reveal mt-3 max-w-md text-[1.03rem] leading-relaxed font-medium tracking-[0.02em] text-[#4A443E]">
            {BRAND.promise}
          </p>

          <p className="hero-reveal mt-2 max-w-md text-[0.94rem] leading-relaxed text-[#665E55]">
            Event management, trained volunteers, manpower coordination and
            on-ground support across Hyderabad, Telangana.
          </p>

          <div className="hero-reveal mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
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
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#B59449] bg-[#FCFBF7]/85 px-6 text-[0.82rem] font-semibold tracking-[0.16em] text-[#1F1D1A] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5B1533] hover:bg-[#EFE9DA]"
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

        {/* Right: Real Event Video/Photo Slot OR Sculptural 3D Gold Lotus Medallion */}
        <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6">
          {SITE_MEDIA.heroVideoUrl ? (
            <div className="relative aspect-[4/3] w-full max-w-[540px] overflow-hidden rounded-sm border border-[#B59449]/45 bg-[#EFE9DA] shadow-[0_24px_48px_-24px_rgba(31,29,26,0.32)]">
              <video
                src={SITE_MEDIA.heroVideoUrl}
                poster={SITE_MEDIA.heroPosterUrl ?? undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label={SITE_MEDIA.heroImageAlt}
              />
            </div>
          ) : SITE_MEDIA.heroImageUrl ? (
            <div className="relative aspect-[4/3] w-full max-w-[540px] overflow-hidden rounded-sm border border-[#B59449]/45 bg-[#EFE9DA] shadow-[0_24px_48px_-24px_rgba(31,29,26,0.32)]">
              <img
                src={SITE_MEDIA.heroImageUrl}
                alt={SITE_MEDIA.heroImageAlt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <>
              <div className="relative aspect-square w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[490px]">
                {canRender3D && !webglLost ? (
                  <ErrorBoundary fallback={staticFallback}>
                    <Suspense fallback={staticFallback}>
                      <LotusScene
                        scrollProgressRef={scrollProgressRef}
                        isMobile={isMobile}
                        onContextLost={() => setWebglLost(true)}
                        fallback={staticFallback}
                      />
                    </Suspense>
                  </ErrorBoundary>
                ) : (
                  staticFallback
                )}
              </div>
              <p className="mt-2 text-center text-[0.68rem] font-medium tracking-[0.24em] text-[#665E55] uppercase">
                {canRender3D && !webglLost
                  ? 'Move cursor to explore depth'
                  : BRAND.descriptor}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
