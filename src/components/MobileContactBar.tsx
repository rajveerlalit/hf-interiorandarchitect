import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/studioData';
import { buildGeneralWhatsAppMessage, formatWhatsAppUrl } from '../utils/studioLogic';

export function MobileContactBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#F8F7F4]/98 backdrop-blur-sm border-t border-[#D4CFC5] grid grid-cols-3 divide-x divide-[#E4E0D8]"
    >
      <a
        href={BUSINESS_INFO.telHref}
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#171715] active:bg-[#EFECE6]"
      >
        <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        Call
      </a>
      <a
        href={formatWhatsAppUrl(
          BUSINESS_INFO.phoneRaw,
          buildGeneralWhatsAppMessage(),
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F8F7F4] bg-[#1F332B] active:bg-[#162620]"
      >
        <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        WhatsApp
      </a>
      <a
        href={BUSINESS_INFO.googleProfileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#171715] active:bg-[#EFECE6]"
      >
        <MapPin className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        Directions
      </a>
    </div>
  );
}
