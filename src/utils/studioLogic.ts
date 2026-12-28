import type { PortfolioCategory, PortfolioProject } from '../data/studioData';

export interface InquiryFormData {
  name: string;
  phone: string;
  propertyType: string;
  scope: string;
  areaSqFt: string;
  visitMode: 'Site Visit' | 'Studio Visit' | 'Phone Call';
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
}

export interface SavedInquiry extends InquiryFormData {
  referenceId: string;
  createdAtIso: string;
  estimatedBudget?: string;
}

export type FinishTier = 'essential' | 'signature' | 'luxury';

export interface BudgetEstimate {
  minLakhs: number;
  maxLakhs: number;
  formattedRange: string;
  rateLabel: string;
}

const TIER_RATES_PER_SQFT: Record<FinishTier, { min: number; max: number; label: string }> = {
  essential: { min: 1100, max: 1450, label: '₹1,100 – ₹1,450 / sq. ft.' },
  signature: { min: 1500, max: 2050, label: '₹1,500 – ₹2,050 / sq. ft.' },
  luxury: { min: 2150, max: 3000, label: '₹2,150 – ₹3,000 / sq. ft.' },
};

export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function formatWhatsAppUrl(phoneRaw: string, message: string): string {
  const digits = sanitizePhoneDigits(phoneRaw);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function formatSmsUrl(phoneRaw: string, message: string): string {
  const digits = sanitizePhoneDigits(phoneRaw);
  return `sms:+${digits}?body=${encodeURIComponent(message.trim())}`;
}

export function buildGeneralWhatsAppMessage(topic?: string): string {
  if (topic) {
    return `Hello H F Interior & Architect, I would like to enquire about ${topic}. Could we schedule a consultation or site visit?`;
  }
  return 'Hello H F Interior & Architect, I saw your website and would like to discuss an interior design or architecture project.';
}

export function buildInquiryWhatsAppMessage(inquiry: {
  referenceId?: string;
  name: string;
  phone: string;
  propertyType: string;
  scope: string;
  areaSqFt?: string;
  visitMode: string;
  estimatedBudget?: string;
  message?: string;
}): string {
  const lines = [
    'Hello H F Interior & Architect,',
    inquiry.referenceId ? `Inquiry Ref: ${inquiry.referenceId}` : '',
    `Name: ${inquiry.name.trim()}`,
    `Phone: ${inquiry.phone.trim()}`,
    `Property: ${inquiry.propertyType}`,
    `Scope: ${inquiry.scope}`,
    inquiry.areaSqFt?.trim() ? `Approx. Area: ${inquiry.areaSqFt.trim()} sq. ft.` : '',
    inquiry.estimatedBudget ? `Guide Budget: ${inquiry.estimatedBudget}` : '',
    `Preferred Mode: ${inquiry.visitMode}`,
    inquiry.message?.trim() ? `Notes: ${inquiry.message.trim()}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = sanitizePhoneDigits(data.phone);
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (!data.propertyType.trim()) {
    errors.propertyType = 'Please select a property type.';
  }

  if (!data.scope.trim()) {
    errors.scope = 'Please select a project scope.';
  }

  if (data.areaSqFt.trim()) {
    const parsedArea = Number(data.areaSqFt.replace(/,/g, ''));
    if (!Number.isFinite(parsedArea) || parsedArea < 50 || parsedArea > 50000) {
      errors.areaSqFt = 'Enter an area between 50 and 50,000 sq. ft.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategory,
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getNextProjectIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev',
): number {
  if (total <= 0) {
    return 0;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

export function estimateBudgetRange(areaSqFt: number, tier: FinishTier): BudgetEstimate {
  const clampedArea = Math.max(100, Math.min(20000, Math.round(areaSqFt)));
  const rates = TIER_RATES_PER_SQFT[tier];
  const minLakhs = Math.round(((clampedArea * rates.min) / 100000) * 10) / 10;
  const maxLakhs = Math.round(((clampedArea * rates.max) / 100000) * 10) / 10;

  return {
    minLakhs,
    maxLakhs,
    formattedRange: `₹${minLakhs.toFixed(1)}L – ₹${maxLakhs.toFixed(1)}L`,
    rateLabel: rates.label,
  };
}

export function generateReferenceId(date: Date = new Date()): string {
  const y = String(date.getFullYear()).slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const tail = String(date.getTime()).slice(-4);
  return `HF-${y}${m}${d}-${tail}`;
}
