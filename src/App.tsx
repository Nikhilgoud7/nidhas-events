import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProofStrip } from './components/ProofStrip';
import { AboutServices } from './components/AboutServices';
import { EventsGallery } from './components/EventsGallery';
import { PlanOfAction } from './components/PlanOfAction';
import { SocialProof } from './components/SocialProof';
import { FaqSection } from './components/FaqSection';
import { BriefComposer } from './components/BriefComposer';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const appRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.72,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 87%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('.reveal-stagger').forEach((container) => {
          const items = container.querySelectorAll('.reveal-item');
          if (!items.length) return;
          gsap.from(items, {
            y: 18,
            opacity: 0,
            duration: 0.58,
            stagger: 0.055,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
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
        {/* 1. Hero */}
        <HeroSection />
        {/* 2. Proof Strip (hidden until real verified stats are supplied) */}
        <ProofStrip />
        {/* 3. Services as cards (what's included & who it's for) */}
        <AboutServices />
        {/* 4. Filterable past events gallery & short case studies */}
        <EventsGallery />
        {/* 5. How it works: Enquire, Plan, Staff, Execute */}
        <PlanOfAction />
        {/* 6. Client logos & testimonials (hidden until real assets/reviews are supplied) */}
        <SocialProof />
        {/* 7. FAQ: pricing basis, notice period, areas served */}
        <FaqSection />
        {/* 8. Enquiry form */}
        <BriefComposer />
      </main>

      {/* 9. Footer */}
      <Footer />

      {/* Mobile sticky Call & WhatsApp actions */}
      <MobileStickyBar />
    </div>
  );
}

export default App;
