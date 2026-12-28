import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS_INFO, PROCESS_STEPS, REVIEW_THEMES } from '../data/studioData';

export function ProcessSection() {
  return (
    <section id="process" className="w-full py-16 md:py-24 border-b border-[#E4E0D8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Process Header */}
        <div className="max-w-[60ch] mb-12">
          <p className="text-[13px] font-medium text-[#57544E] mb-2">
            How We Work
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-normal text-[#171715]">
            A structured four-stage workflow from measurement to handover
          </h2>
        </div>

        {/* 4-column hairline timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-8 border-t border-[#E4E0D8]">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} className="flex flex-col">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <span className="font-serif text-[32px] leading-none text-[#8C6D46] tabular-nums">
                  {step.index}
                </span>
                <span className="text-[13px] text-[#57544E] tabular-nums">
                  {step.duration}
                </span>
              </div>
              <h3 className="font-serif text-[23px] leading-snug text-[#171715] mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#57544E]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Adjacent Client Reputation & Google Business Profile Summary */}
        <div className="mt-16 pt-12 border-t border-[#E4E0D8] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#57544E] mb-2">
              Client Reputation
            </p>
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-[52px] leading-none text-[#171715] tabular-nums">
                {BUSINESS_INFO.rating}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#8C6D46]" aria-label="Rated 4.9 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-[13px] text-[#57544E]">
                  {BUSINESS_INFO.ratingCountLabel}
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#171715] border border-[#D4CFC5] hover:border-[#171715] bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              Read Reviews on Google
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEW_THEMES.map((theme) => (
              <div key={theme.title} className="pt-5 border-t border-[#D4CFC5]">
                <h3 className="text-sm font-semibold text-[#171715] mb-2">
                  {theme.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57544E]">
                  {theme.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
