import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/studioData';
import {
  buildGeneralWhatsAppMessage,
  filterPortfolioProjects,
  formatWhatsAppUrl,
  getNextProjectIndex,
} from '../utils/studioLogic';
import { ResilientImage } from './ResilientImage';
import { BUNDLED_PROJECT_IMAGES } from './studioImages';

interface PortfolioSectionProps {
  onEnquireProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onEnquireProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = useMemo(
    () => filterPortfolioProjects(PORTFOLIO_PROJECTS, activeCategory),
    [activeCategory],
  );

  const activeProject =
    lightboxIndex !== null && visibleProjects[lightboxIndex]
      ? visibleProjects[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextProjectIndex(prev, visibleProjects.length, 'next'),
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextProjectIndex(prev, visibleProjects.length, 'prev'),
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleProjects.length]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="portfolio" className="w-full py-16 md:py-24 border-b border-[#E4E0D8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
          <div className="shrink-0">
            <p className="text-[13px] font-medium text-[#57544E] mb-2">
              Selected Spaces
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-normal text-[#171715]">
              Residential &amp; commercial studies
            </h2>
          </div>

          {/* Functional interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex items-center gap-1 p-1 bg-[#EFECE6] overflow-x-auto max-w-full"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#171715] shadow-[0_1px_2px_rgba(23,23,21,0.06)]'
                      : 'text-[#57544E] hover:text-[#171715]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div
          data-testid="portfolio-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 items-start"
        >
          {visibleProjects.map((project, index) => {
            const isFeaturedWide = activeCategory === 'All' && index === 0;
            const isFirstRowPair = activeCategory === 'All' && (index === 0 || index === 1);
            return (
              <article
                key={project.id}
                className={`group flex flex-col ${isFeaturedWide ? 'lg:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#1F332B] flex flex-col h-full"
                >
                  <div
                    className={`w-full overflow-hidden bg-[#EFECE6] ${
                      isFirstRowPair
                        ? 'aspect-[16/10] lg:aspect-auto lg:h-[420px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={BUNDLED_PROJECT_IMAGES[project.id] ?? project.image}
                      alt={project.alt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="pt-4 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-[13px] text-[#57544E] tabular-nums">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="text-[#B8B2A6]">·</span>
                      <span>{project.areaSqFt} sq. ft.</span>
                      <span aria-hidden="true" className="text-[#B8B2A6]">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-[25px] leading-snug text-[#171715] group-hover:text-[#1F332B] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#57544E] line-clamp-2 max-w-[60ch]">
                      {project.summary}
                    </p>

                    <span className="mt-3 text-[13px] font-medium text-[#171715] underline underline-offset-4 decoration-[#C8C2B6] group-hover:decoration-[#1F332B] transition-colors self-start">
                      View project details
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171715]/80 backdrop-blur-[2px] p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-[1060px] max-h-[92vh] overflow-y-auto bg-[#F8F7F4] text-[#171715] grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Media Column */}
            <div className="lg:col-span-7 bg-[#EFECE6] relative min-h-[260px] sm:min-h-[380px] lg:min-h-[540px]">
              <ResilientImage
                src={BUNDLED_PROJECT_IMAGES[activeProject.id] ?? activeProject.image}
                alt={activeProject.alt}
                fallbackTitle={activeProject.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
              {visibleProjects.length > 1 && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setLightboxIndex(
                        getNextProjectIndex(lightboxIndex, visibleProjects.length, 'prev'),
                      )
                    }
                    className="w-10 h-10 bg-[#F8F7F4]/95 text-[#171715] flex items-center justify-center hover:bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setLightboxIndex(
                        getNextProjectIndex(lightboxIndex, visibleProjects.length, 'next'),
                      )
                    }
                    className="w-10 h-10 bg-[#F8F7F4]/95 text-[#171715] flex items-center justify-center hover:bg-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="text-[13px] text-[#57544E] tabular-nums">
                    {activeProject.category} · {activeProject.location}
                  </div>
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setLightboxIndex(null)}
                    className="w-9 h-9 -mt-1 -mr-1 flex items-center justify-center text-[#171715] hover:bg-[#EFECE6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="lightbox-title"
                  className="font-serif text-[30px] leading-tight text-[#171715]"
                >
                  {activeProject.title}
                </h3>

                <div className="mt-4 py-3 border-y border-[#E4E0D8] grid grid-cols-3 gap-3 text-[13px] tabular-nums">
                  <div>
                    <div className="text-[#78746C]">Area</div>
                    <div className="font-medium text-[#171715]">{activeProject.areaSqFt} sq. ft.</div>
                  </div>
                  <div>
                    <div className="text-[#78746C]">Timeline</div>
                    <div className="font-medium text-[#171715]">{activeProject.timelineWeeks} weeks</div>
                  </div>
                  <div>
                    <div className="text-[#78746C]">Year</div>
                    <div className="font-medium text-[#171715]">{activeProject.year}</div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#57544E]">
                  {activeProject.summary}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-semibold text-[#171715] mb-2">
                    Key materials
                  </h4>
                  <p className="text-sm text-[#57544E] leading-relaxed">
                    {activeProject.materials.join(' · ')}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="text-xs font-semibold text-[#171715] mb-2">
                    Included scope
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#57544E]">
                    {activeProject.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#8C6D46] select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const selected = activeProject;
                    setLightboxIndex(null);
                    onEnquireProject(selected);
                  }}
                  className="w-full py-3 px-4 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F332B]"
                >
                  Enquire About Similar Space
                </button>
                <a
                  href={formatWhatsAppUrl(
                    BUSINESS_INFO.phoneRaw,
                    buildGeneralWhatsAppMessage(`${activeProject.title} (${activeProject.category})`),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-sm font-medium text-[#171715] border border-[#D4CFC5] hover:border-[#171715] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
