import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_PAGES, LegalPageData } from '../data/legalPages';

interface LegalPageProps {
  page: LegalPageData;
  onNavigate: (path: string, hash?: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ page, onNavigate }) => {
  return (
    <article className="mx-auto max-w-6xl px-6 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-10">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/', 'top');
        }}
        className="inline-flex min-h-[40px] items-center gap-2 text-[0.78rem] font-semibold tracking-[0.14em] text-[#5B1533] uppercase transition-opacity hover:opacity-75"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to Home</span>
      </a>

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Main Legal Document */}
        <div className="lg:col-span-8">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="font-display mt-3 text-[clamp(2.1rem,4.5vw,3.15rem)] leading-[1.12] font-bold text-[#5B1533]">
            {page.title}
          </h1>
          <p className="mt-3 inline-block rounded-sm border border-[#B59449]/40 bg-[#EFE9DA] px-3 py-1 text-[0.75rem] font-semibold tracking-[0.12em] text-[#7A5F21] uppercase">
            Last updated: {page.lastUpdated}
          </p>

          <p className="mt-6 text-[1.03rem] leading-[1.78] text-[#1F1D1A]">
            {page.intro}
          </p>

          <div className="mt-10 space-y-9 border-t border-[#B59449]/30 pt-9">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-[1.45rem] font-semibold text-[#5B1533]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[0.98rem] leading-[1.76] text-[#1F1D1A]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-3.5 space-y-2 text-[0.96rem] leading-relaxed text-[#1F1D1A]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B59449]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Sticky Policy Sidebar */}
        <aside
          aria-label="Other policy pages"
          className="rounded-sm border border-[#B59449]/35 border-t-[3px] border-t-[#B59449] bg-[#EFE9DA]/65 p-6 lg:sticky lg:top-24 lg:col-span-4"
        >
          <p className="eyebrow">ALL POLICIES</p>
          <ul className="mt-4 space-y-1">
            {LEGAL_PAGES.map((item) => {
              const current = item.slug === page.slug;
              return (
                <li key={item.slug}>
                  <a
                    href={item.path}
                    aria-current={current ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className={`flex min-h-[40px] items-center rounded-sm px-3 text-[0.9rem] transition-colors ${
                      current
                        ? 'bg-[#5B1533] font-semibold text-[#F7F5EF]'
                        : 'text-[#1F1D1A] hover:bg-[#FCFBF7] hover:text-[#5B1533]'
                    }`}
                  >
                    {item.navLabel}
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </article>
  );
};
