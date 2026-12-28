import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EventStrip } from './components/EventStrip';
import { ProofStrip } from './components/ProofStrip';
import { AboutLeadership } from './components/AboutLeadership';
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
        {/* 1b. Compact Client / Event Wordmark Strip */}
        <EventStrip />
        {/* 2. Numeric Proof Strip (hidden until real verified counts are supplied) */}
        <ProofStrip />
        {/* 2b. Short About Us / On-Ground Leadership block */}
        <AboutLeadership />
        {/* 3. Services as cards (what's included & who it's for) */}
        <AboutServices />
        {/* 4. Filterable past events gallery & outcome-focused case studies */}
        <EventsGallery />
        {/* 5. How it works: Enquire, Plan, Staff, Execute */}
        <PlanOfAction />
        {/* 6. Approved Client Logos & Organizer Testimonials (hidden until real quotes are supplied) */}
        <SocialProof />
        {/* 7. FAQ: pricing basis, notice period, areas served */}
        <FaqSection />
        {/* 8. Enquiry form with live WhatsApp Message Preview */}
        <BriefComposer />
      </main>

      {/* 9. Footer */}
      <Footer />

      {/* Subtle mobile sticky bottom bar: Get a Quote + WhatsApp */}
      <MobileStickyBar />
    </div>
  );
}

export default App;
