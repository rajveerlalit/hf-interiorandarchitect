import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  PROPERTY_TYPES,
  SCOPE_OPTIONS,
} from '../data/studioData';
import {
  buildGeneralWhatsAppMessage,
  buildInquiryWhatsAppMessage,
  estimateBudgetRange,
  formatSmsUrl,
  formatWhatsAppUrl,
  generateReferenceId,
  validateInquiryForm,
  type FinishTier,
  type InquiryFormData,
  type SavedInquiry,
} from '../utils/studioLogic';

const STORAGE_KEY = 'hf_interior_latest_inquiry_v1';

interface ContactSectionProps {
  prefillScope?: string;
  prefillMessage?: string;
  prefillNonce?: number;
}

const FINISH_TIERS: Array<{ id: FinishTier; label: string; summary: string }> = [
  { id: 'essential', label: 'Essential', summary: 'Laminate & BWR ply' },
  { id: 'signature', label: 'Signature', summary: 'Acrylic / PU & stone' },
  { id: 'luxury', label: 'Luxury', summary: 'Veneer, brass & custom' },
];

export function ContactSection({
  prefillScope,
  prefillMessage,
  prefillNonce,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    propertyType: PROPERTY_TYPES[1],
    scope: SCOPE_OPTIONS[0],
    areaSqFt: '',
    visitMode: 'Site Visit',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [savedInquiry, setSavedInquiry] = useState<SavedInquiry | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as SavedInquiry;
    } catch {
      return null;
    }
  });

  // Quick copy feedback states
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Interactive Delhi NCR budget guide calculator
  const [showEstimator, setShowEstimator] = useState(false);
  const [calcArea, setCalcArea] = useState(1250);
  const [calcTier, setCalcTier] = useState<FinishTier>('signature');

  const budgetEstimate = useMemo(
    () => estimateBudgetRange(calcArea, calcTier),
    [calcArea, calcTier],
  );

  // Sync external prefill from portfolio lightbox or services list
  useEffect(() => {
    if (!prefillNonce) {
      return;
    }
    setSavedInquiry(null);
    setFormData((prev) => ({
      ...prev,
      scope: prefillScope && SCOPE_OPTIONS.includes(prefillScope) ? prefillScope : prev.scope,
      message: prefillMessage ?? prev.message,
    }));
    setErrors({});
  }, [prefillNonce, prefillScope, prefillMessage]);

  const handleCopy = async (text: string, type: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted iframe clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (type === 'phone') {
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  const handleApplyEstimateToForm = () => {
    setSavedInquiry(null);
    setFormData((prev) => ({
      ...prev,
      areaSqFt: String(calcArea),
      message: prev.message
        ? prev.message
        : `Looking for ${calcTier} finish (~${budgetEstimate.formattedRange} guide range).`,
    }));
    setShowEstimator(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateInquiryForm(formData);
    setErrors(result.errors);
    if (!result.valid) {
      return;
    }

    const areaNumber = Number(formData.areaSqFt.replace(/,/g, ''));
    const isTurnkeyScope = formData.scope === 'Full Home Turnkey Interiors';
    const attachedEstimate =
      isTurnkeyScope && Number.isFinite(areaNumber) && areaNumber >= 100
        ? estimateBudgetRange(areaNumber, calcTier).formattedRange
        : undefined;

    const record: SavedInquiry = {
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      areaSqFt: formData.areaSqFt.trim(),
      message: formData.message.trim(),
      referenceId: generateReferenceId(),
      createdAtIso: new Date().toISOString(),
      estimatedBudget: attachedEstimate,
    };

    setSavedInquiry(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetInquiry = () => {
    setSavedInquiry(null);
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-[#EFECE6]/55">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Functional Contact Channels & Studio Details */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#57544E] mb-2">
              Start a Conversation
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-normal text-[#171715]">
              Speak directly with our studio
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#57544E] max-w-[42ch]">
              Reach us by phone, WhatsApp, or SMS for quick floor-plan queries,
              or schedule an on-site measurement anywhere in Greater Noida West &amp; Delhi NCR.
            </p>

            {/* Primary functional contact buttons */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors whitespace-nowrap shrink-0 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F332B]"
              >
                <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                Call Studio Now
              </a>

              <a
                href={formatWhatsAppUrl(
                  BUSINESS_INFO.phoneRaw,
                  buildGeneralWhatsAppMessage(),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#171715] bg-[#FFFFFF] border border-[#D4CFC5] hover:border-[#171715] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                WhatsApp Us
              </a>

              <a
                href={formatSmsUrl(
                  BUSINESS_INFO.phoneRaw,
                  'Hello H F Interior & Architect, please call me back regarding an interior design inquiry.',
                )}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#171715] bg-[#FFFFFF] border border-[#D4CFC5] hover:border-[#171715] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
              >
                <MessageSquare className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                Send SMS
              </a>

              <a
                href={BUSINESS_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#171715] bg-[#FFFFFF] border border-[#D4CFC5] hover:border-[#171715] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F332B]"
              >
                <MapPin className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                Get Directions
              </a>
            </div>

            {/* Verified Studio Details with Copy Buttons */}
            <div className="mt-10 pt-8 border-t border-[#D4CFC5] space-y-6 text-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#171715] mb-1">Phone &amp; WhatsApp</div>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="text-base text-[#171715] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57544E] hover:text-[#171715] border border-[#D4CFC5] bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F332B]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#171715] mb-1">Studio Address</div>
                  <p className="text-[#57544E] leading-relaxed">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.fullAddress, 'address')}
                  aria-label="Copy studio address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57544E] hover:text-[#171715] border border-[#D4CFC5] bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F332B]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="text-xs font-semibold text-[#171715] mb-1">Hours</div>
                  <p className="text-[#57544E]">{BUSINESS_INFO.hoursPrimary}</p>
                  <p className="text-xs text-[#78746C] mt-0.5">{BUSINESS_INFO.hoursNote}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#171715] mb-1">Google Listing</div>
                  <a
                    href={BUSINESS_INFO.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#1F332B] hover:underline font-medium"
                  >
                    Open verified profile
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Optional Compact Turnkey Budget Guide */}
            <div className="mt-8 pt-6 border-t border-[#D4CFC5]">
              <button
                type="button"
                aria-expanded={showEstimator}
                onClick={() => setShowEstimator((prev) => !prev)}
                className="text-sm font-medium text-[#1F332B] underline underline-offset-4 decoration-[#1F332B]/40 hover:decoration-[#1F332B]"
              >
                {showEstimator ? 'Hide rough budget guide' : 'Need a rough budget guide first? Open estimator'}
              </button>

              {showEstimator && (
                <div className="mt-4 p-5 bg-[#FFFFFF] border border-[#E4E0D8]">
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <label htmlFor="calc-area" className="text-xs font-semibold text-[#171715]">
                      Approximate area (sq. ft.)
                    </label>
                    <span className="text-sm font-semibold text-[#171715] tabular-nums">
                      {calcArea.toLocaleString('en-IN')} sq. ft.
                    </span>
                  </div>
                  <input
                    id="calc-area"
                    type="range"
                    min={300}
                    max={4000}
                    step={50}
                    value={calcArea}
                    onChange={(e) => setCalcArea(Number(e.target.value))}
                    className="w-full accent-[#1F332B]"
                  />

                  <div className="mt-4 grid grid-cols-3 gap-1.5 p-1 bg-[#EFECE6]">
                    {FINISH_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setCalcTier(tier.id)}
                        className={`py-2 px-2 text-center text-xs font-medium transition-colors ${
                          calcTier === tier.id
                            ? 'bg-[#FFFFFF] text-[#171715] shadow-[0_1px_2px_rgba(23,23,21,0.06)]'
                            : 'text-[#57544E] hover:text-[#171715]'
                        }`}
                      >
                        {tier.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#E4E0D8] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-serif text-[26px] leading-none text-[#171715] tabular-nums">
                        {budgetEstimate.formattedRange}
                      </div>
                      <div className="mt-1 text-xs text-[#78746C] tabular-nums">
                        {budgetEstimate.rateLabel} · full-home turnkey guide
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyEstimateToForm}
                      className="px-3.5 py-2 text-xs font-medium text-[#1F332B] border border-[#1F332B] hover:bg-[#1F332B] hover:text-[#F8F7F4] transition-colors whitespace-nowrap shrink-0"
                    >
                      Use in inquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Consultation Request Form / Saved Confirmation */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4E0D8] p-6 sm:p-10">
            {savedInquiry ? (
              <div data-testid="inquiry-confirmation" className="py-4">
                <p className="text-[13px] font-medium text-[#1F332B] mb-2">
                  Inquiry prepared · Ref {savedInquiry.referenceId}
                </p>
                <h3 className="font-serif text-[32px] leading-tight text-[#171715]">
                  Thank you, {savedInquiry.name}.
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#57544E] max-w-[50ch]">
                  Your project details are saved on this device. Send them straight to
                  our studio on WhatsApp or call us now to lock in your{' '}
                  {savedInquiry.visitMode.toLowerCase()}.
                </p>

                <dl className="mt-7 py-5 border-y border-[#E4E0D8] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div>
                    <dt className="text-[#78746C]">Mobile</dt>
                    <dd className="font-medium text-[#171715] tabular-nums">{savedInquiry.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[#78746C]">Preferred Mode</dt>
                    <dd className="font-medium text-[#171715]">{savedInquiry.visitMode}</dd>
                  </div>
                  <div>
                    <dt className="text-[#78746C]">Property</dt>
                    <dd className="font-medium text-[#171715]">{savedInquiry.propertyType}</dd>
                  </div>
                  <div>
                    <dt className="text-[#78746C]">Scope</dt>
                    <dd className="font-medium text-[#171715]">{savedInquiry.scope}</dd>
                  </div>
                  {savedInquiry.areaSqFt && (
                    <div>
                      <dt className="text-[#78746C]">Approx. Area</dt>
                      <dd className="font-medium text-[#171715] tabular-nums">
                        {savedInquiry.areaSqFt} sq. ft.
                      </dd>
                    </div>
                  )}
                  {savedInquiry.estimatedBudget && (
                    <div>
                      <dt className="text-[#78746C]">Guide Budget</dt>
                      <dd className="font-medium text-[#171715] tabular-nums">
                        {savedInquiry.estimatedBudget}
                      </dd>
                    </div>
                  )}
                  {savedInquiry.message && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#78746C]">Notes</dt>
                      <dd className="text-[#171715] mt-0.5">{savedInquiry.message}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={formatWhatsAppUrl(
                      BUSINESS_INFO.phoneRaw,
                      buildInquiryWhatsAppMessage(savedInquiry),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    Send via WhatsApp
                  </a>

                  <a
                    href={BUSINESS_INFO.telHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#171715] border border-[#D4CFC5] hover:border-[#171715] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    Call Now
                  </a>

                  <button
                    type="button"
                    onClick={handleResetInquiry}
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#57544E] hover:text-[#171715] transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    New inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-serif text-[30px] leading-tight text-[#171715] mb-1.5">
                  Request a site visit or quote
                </h3>
                <p className="text-sm text-[#57544E] mb-7">
                  Share basic project details below to prepare a direct WhatsApp brief or callback request.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#171715] mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Rajesh Verma"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#171715] bg-[#F8F7F4] border border-[#D4CFC5] focus:border-[#1F332B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-semibold text-[#171715] mb-1.5"
                    >
                      Mobile number *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98100 00000"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#171715] bg-[#F8F7F4] border border-[#D4CFC5] focus:border-[#1F332B] focus:bg-[#FFFFFF] focus:outline-none transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-property"
                      className="block text-xs font-semibold text-[#171715] mb-1.5"
                    >
                      Property type
                    </label>
                    <select
                      id="inquiry-property"
                      value={formData.propertyType}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, propertyType: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#171715] bg-[#F8F7F4] border border-[#D4CFC5] focus:border-[#1F332B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-scope"
                      className="block text-xs font-semibold text-[#171715] mb-1.5"
                    >
                      Primary scope
                    </label>
                    <select
                      id="inquiry-scope"
                      value={formData.scope}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, scope: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#171715] bg-[#F8F7F4] border border-[#D4CFC5] focus:border-[#1F332B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                    >
                      {SCOPE_OPTIONS.map((scope) => (
                        <option key={scope} value={scope}>
                          {scope}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-area"
                      className="block text-xs font-semibold text-[#171715] mb-1.5"
                    >
                      Approx. area in sq. ft. (optional)
                    </label>
                    <input
                      id="inquiry-area"
                      type="text"
                      inputMode="numeric"
                      value={formData.areaSqFt}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, areaSqFt: e.target.value }));
                        if (errors.areaSqFt) {
                          setErrors((prev) => ({ ...prev, areaSqFt: undefined }));
                        }
                      }}
                      placeholder="e.g. 1450"
                      aria-invalid={Boolean(errors.areaSqFt)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#171715] bg-[#F8F7F4] border border-[#D4CFC5] focus:border-[#1F332B] focus:bg-[#FFFFFF] focus:outline-none transition-colors tabular-nums"
                    />
                    {errors.areaSqFt && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.areaSqFt}
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#171715] mb-1.5">
                      Preferred consultation
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFECE6]">
                      {(['Site Visit', 'Studio Visit', 'Phone Call'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, visitMode: mode }))}
                          className={`py-2 px-1 text-xs font-medium transition-colors whitespace-nowrap ${
                            formData.visitMode === mode
                              ? 'bg-[#FFFFFF] text-[#171715] shadow-[0_1px_2px_rgba(23,23,21,0.06)]'
                              : 'text-[#57544E] hover:text-[#171715]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-[#171715] mb-1.5"
                  >
                    Project notes (optional)
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Society/sector name, possession date, rooms to renovate, or design references..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#171715] bg-[#F8F7F4] border border-[#D4CFC5] focus:border-[#1F332B] focus:bg-[#FFFFFF] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#F8F7F4] bg-[#1F332B] hover:bg-[#162620] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F332B]"
                  >
                    Prepare Consultation Request
                  </button>
                  <span className="text-xs text-[#78746C]">
                    No spam. Opens direct WhatsApp &amp; phone handoff.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
