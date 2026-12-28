import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutServices } from './components/AboutServices';
import { TrackRecord } from './components/TrackRecord';
import { PlanOfAction } from './components/PlanOfAction';
import { WhereWeFit } from './components/WhereWeFit';
import { BriefComposer } from './components/BriefComposer';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const appRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Poised initial hero entrance
        gsap.from('.hero-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.78,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Subtle editorial section reveals
        gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // Staggered architectural card grid reveals
        gsap.utils.toArray<HTMLElement>('.reveal-stagger').forEach((container) => {
          const items = container.querySelectorAll('.reveal-item');
          if (!items.length) return;
          gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: 0.62,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: container,
              start: 'top 84%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: appRef },
  );

  return (
    <div ref={appRef} className="pdf-frame editorial-canvas min-h-dvh">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SmoothScroll />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutServices />
        <TrackRecord />
        <PlanOfAction />
        <WhereWeFit />
        <BriefComposer />
      </main>

      <Footer />
    </div>
  );
}

export default App;
