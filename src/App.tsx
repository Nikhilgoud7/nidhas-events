import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EventStrip } from './components/EventStrip';
import { AboutLeadership } from './components/AboutLeadership';
import { AboutServices } from './components/AboutServices';
import { EventsGallery } from './components/EventsGallery';
import { PlanOfAction } from './components/PlanOfAction';
import { FaqSection } from './components/FaqSection';
import { BriefComposer } from './components/BriefComposer';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { LegalPage } from './components/LegalPage';
import { getLegalPageByPath } from './data/legalPages';
import { SITE_URL } from './data/nidhasConfig';

gsap.registerPlugin(ScrollTrigger);

const HOME_TITLE = 'NIDHAS Events — Hyderabad | Your Moments, Our Magic.';
const HOME_DESCRIPTION =
  'NIDHAS Events is a Hyderabad-based event management and staffing team supporting organizers, brands, and businesses with trained volunteers, manpower coordination, and practical on-ground support.';

function normalizePath(raw: string): string {
  const cleaned = raw.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return cleaned || '/';
}

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps) {
  const appRef = useRef<HTMLDivElement>(null);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  const activeLegalPage = getLegalPageByPath(currentPath);
  const isHome = !activeLegalPage;

  // Sync browser back/forward history
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update per-page document title, meta description & canonical on client navigation
  useEffect(() => {
    const title = activeLegalPage ? activeLegalPage.seoTitle : HOME_TITLE;
    const description = activeLegalPage
      ? activeLegalPage.seoDescription
      : HOME_DESCRIPTION;
    const canonical = activeLegalPage
      ? `${SITE_URL}${activeLegalPage.path}`
      : `${SITE_URL}/`;

    document.title = title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', description);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', canonical);
  }, [activeLegalPage]);

  const navigate = useCallback((path: string, hash?: string) => {
    const targetPath = normalizePath(path);
    const fullUrl = hash && hash !== 'top' ? `${targetPath}#${hash}` : targetPath;

    if (normalizePath(window.location.pathname) !== targetPath) {
      window.history.pushState({}, '', fullUrl);
      setCurrentPath(targetPath);

      // Scroll after React renders the destination route
      window.requestAnimationFrame(() => {
        if (hash && hash !== 'top') {
          const el = document.getElementById(hash);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        ScrollTrigger.refresh();
      });
    } else if (hash === 'top' || !hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Subtle fade & slide section reveals on scroll (home route)
  useGSAP(
    () => {
      if (!isHome) return;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.62,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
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
            duration: 0.55,
            stagger: 0.055,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: container,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: appRef, dependencies: [isHome], revertOnUpdate: true },
  );

  return (
    <div ref={appRef} className="pdf-frame editorial-canvas min-h-dvh">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SmoothScroll />
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content">
        {activeLegalPage ? (
          <LegalPage page={activeLegalPage} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection />
            <EventStrip />
            <AboutLeadership />
            <AboutServices />
            <EventsGallery />
            <PlanOfAction />
            <FaqSection />
            <BriefComposer onOpenPolicy={(path) => navigate(path)} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
      {isHome && <MobileStickyBar />}
    </div>
  );
}

export default App;
