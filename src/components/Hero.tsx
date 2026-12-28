import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import { BUNDLED_HERO_IMAGE } from './studioImages';

interface HeroProps {
  onBookConsultation: () => void;
}

const PROOF_METRICS = [
  { value: '2007', label: 'Established in Greater Noida West' },
  { value: '4.9 / 5', label: '150+ client ratings & Google reviews' },
  { value: 'Turnkey', label: 'Design, carpentry & site execution' },
  { value: 'Delhi NCR', label: 'Residential & commercial studio' },
];

export function Hero({ onBookConsultation }: HeroProps) {
  return (
    <section id="top" className="w-full border-b border-[#E4E0D8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-12 md:pt-14 md:pb-16 lg:pt-16 lg:pb-20">
        {/* Balanced 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#57544E] tracking-wide mb-5 leading-snug">
              Est. {BUSINESS_INFO.established}
              <span aria-hidden="true" className="mx-2 text-[#B8B2A6]">·</span>
              <span>Panchsheel Greens 2,</span>{' '}
              <span className="whitespace-nowrap">Greater Noida West</span>
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,4.4vw,3.9rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#171715] mb-6">
              Architectural interiors built for how you actually live.
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.68] text-[#57544E] max-w-[46ch] mb-8">
              From complete 2BHK–4BHK home interiors and modular kitchens to custom
              carpentry and office fit-outs, our studio manages drawings, materials,
              and on-site execution under one roof.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F332B]"
              >
                Book Free Consultation
              </button>

              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#171715] border border-[#D4CFC5] hover:border-[#171715] bg-transparent transition-colors whitespace-nowrap shrink-0 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
              >
                <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="mt-7">
              <a
                href={BUSINESS_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#57544E] hover:text-[#171715] underline underline-offset-4 decoration-[#C8C2B6] hover:decoration-[#171715] transition-colors"
              >
                View our Google Business Profile
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="w-full relative aspect-[16/10] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#EFECE6]">
              <ResilientImage
                src={BUNDLED_HERO_IMAGE}
                alt={HERO_IMAGE.alt}
                fallbackTitle="H F Interior & Architect"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip directly below the hero split */}
        <div className="mt-12 md:mt-14 pt-8 border-t border-[#E4E0D8] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="flex flex-col">
              <span className="font-serif text-[26px] sm:text-[30px] leading-tight text-[#171715] tabular-nums">
                {item.value}
              </span>
              <span className="mt-1 text-[13px] leading-snug text-[#57544E]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
