import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/studioData';
import { buildGeneralWhatsAppMessage, formatWhatsAppUrl } from '../utils/studioLogic';

export function Footer() {
  return (
    <footer className="w-full bg-[#171715] text-[#EFECE6] pt-14 pb-24 md:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EFECE6]/15">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-serif text-[26px] font-medium tracking-tight text-[#FFFFFF]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#CFCAC0] max-w-[38ch]">
              {BUSINESS_INFO.addressLine1}
              <br />
              {BUSINESS_INFO.addressLine2}
            </p>
            <p className="mt-3 text-xs text-[#A5A096]">
              Established {BUSINESS_INFO.established} · {BUSINESS_INFO.serviceArea}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-[#FFFFFF] mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm text-[#CFCAC0]">
              <li>
                <a href="#portfolio" className="hover:text-[#FFFFFF] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFFFFF] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#FFFFFF] transition-colors">
                  Process &amp; Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFFFFF] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold text-[#FFFFFF] mb-4">Direct Contact</h2>
            <ul className="space-y-2.5 text-sm text-[#CFCAC0]">
              <li>
                <a
                  href={BUSINESS_INFO.telHref}
                  className="hover:text-[#FFFFFF] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={formatWhatsAppUrl(
                    BUSINESS_INFO.phoneRaw,
                    buildGeneralWhatsAppMessage(),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF] transition-colors"
                >
                  WhatsApp Chat
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF] transition-colors"
                >
                  Google Business Profile &amp; Maps
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A5A096]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>{BUSINESS_INFO.hoursPrimary}</p>
        </div>
      </div>
    </footer>
  );
}
