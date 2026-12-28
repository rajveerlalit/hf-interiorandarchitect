import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_LIST, type ServiceItem } from '../data/studioData';
import { buildGeneralWhatsAppMessage, formatWhatsAppUrl } from '../utils/studioLogic';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectServiceForInquiry }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(SERVICES_LIST[0].id);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="services" className="w-full py-16 md:py-24 border-b border-[#E4E0D8] bg-[#FFFFFF]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#57544E] mb-2">
              Studio Capabilities
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-normal text-[#171715]">
              What we design and execute
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#57544E] max-w-[36ch]">
              Select any service to view material specifications, typical execution
              timelines, and deliverables included in our itemized BOQ.
            </p>
            <div className="mt-7 pt-6 border-t border-[#E4E0D8] text-sm text-[#57544E]">
              <p className="font-medium text-[#171715]">Serving across</p>
              <p className="mt-1">{BUSINESS_INFO.serviceArea}</p>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-[#E4E0D8]">
            {SERVICES_LIST.map((service) => {
              const isOpen = expandedId === service.id;
              return (
                <div key={service.id} className="border-b border-[#E4E0D8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleService(service.id)}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F332B]"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span className="font-serif text-lg text-[#8C6D46] tabular-nums shrink-0">
                        {service.index}.
                      </span>
                      <div>
                        <h3 className="font-serif text-[25px] sm:text-[28px] leading-tight text-[#171715] group-hover:text-[#1F332B] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#57544E] max-w-[58ch]">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 mt-2 text-[#57544E] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#171715]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-7 pl-9 sm:pl-14 pr-2 sm:pr-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4 border-t border-[#E4E0D8]/70 text-sm">
                        <div>
                          <div className="text-xs font-semibold text-[#171715] mb-1">
                            Typical timeline
                          </div>
                          <div className="text-[#57544E] tabular-nums">
                            {service.typicalTimeline} · {service.startingRateLabel}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#171715] mb-1">
                            Primary materials &amp; hardware
                          </div>
                          <div className="text-[#57544E] leading-relaxed">
                            {service.materials}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="text-xs font-semibold text-[#171715] mb-2">
                          Included deliverables
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#57544E]">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#8C6D46] select-none">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectServiceForInquiry(service)}
                          className="px-4 py-2.5 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F332B]"
                        >
                          Request Site Visit
                        </button>
                        <a
                          href={formatWhatsAppUrl(
                            BUSINESS_INFO.phoneRaw,
                            buildGeneralWhatsAppMessage(service.whatsappTopic),
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#171715] border border-[#D4CFC5] hover:border-[#171715] transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                          Estimate on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
