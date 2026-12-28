import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryWhatsAppMessage,
  estimateBudgetRange,
  filterPortfolioProjects,
  formatSmsUrl,
  formatWhatsAppUrl,
  generateReferenceId,
  getNextProjectIndex,
  validateInquiryForm,
} from './studioLogic';
import { PORTFOLIO_PROJECTS } from '../data/studioData';

test('formatWhatsAppUrl sanitizes phone digits and encodes message', () => {
  const url = formatWhatsAppUrl('+91 99990-26560', 'Hello & welcome');
  assert.equal(url, 'https://wa.me/919999026560?text=Hello%20%26%20welcome');
});

test('formatSmsUrl builds valid encoded sms URI', () => {
  const url = formatSmsUrl('+91 99990 26560', 'Call me back');
  assert.equal(url, 'sms:+919999026560?body=Call%20me%20back');
});

test('validateInquiryForm catches missing required fields and invalid phone/area', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    phone: '12345',
    propertyType: '',
    scope: '',
    areaSqFt: '20',
    visitMode: 'Site Visit',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.propertyType);
  assert.ok(invalid.errors.scope);
  assert.ok(invalid.errors.areaSqFt);
});

test('validateInquiryForm passes for valid Indian mobile number with formatting', () => {
  const valid = validateInquiryForm({
    name: 'Rohan Sharma',
    phone: '+91 98101 23456',
    propertyType: '3BHK Apartment',
    scope: 'Full Home Turnkey Interiors',
    areaSqFt: '1,650',
    visitMode: 'Site Visit',
    message: 'Need modular kitchen and wardrobes',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterPortfolioProjects returns all or filtered subset accurately', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const kitchens = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Modular Kitchen');
  assert.equal(kitchens.length, 1);
  assert.equal(kitchens[0].category, 'Modular Kitchen');
});

test('getNextProjectIndex wraps cleanly in both directions', () => {
  assert.equal(getNextProjectIndex(0, 6, 'prev'), 5);
  assert.equal(getNextProjectIndex(5, 6, 'next'), 0);
  assert.equal(getNextProjectIndex(2, 6, 'next'), 3);
  assert.equal(getNextProjectIndex(0, 0, 'next'), 0);
});

test('estimateBudgetRange returns ordered realistic Lakh range', () => {
  const est = estimateBudgetRange(1200, 'signature');
  assert.equal(est.minLakhs, 18);
  assert.equal(est.maxLakhs, 24.6);
  assert.equal(est.formattedRange, '₹18.0L – ₹24.6L');
});

test('buildInquiryWhatsAppMessage includes reference, scope, and optional budget', () => {
  const msg = buildInquiryWhatsAppMessage({
    referenceId: 'HF-261228-1234',
    name: 'Ananya Verma',
    phone: '9876543210',
    propertyType: '3BHK Apartment',
    scope: 'Modular Kitchen & Wardrobes',
    areaSqFt: '1400',
    visitMode: 'Studio Visit',
    estimatedBudget: '₹15.4L – ₹20.3L',
  });
  assert.match(msg, /HF-261228-1234/);
  assert.match(msg, /Ananya Verma/);
  assert.match(msg, /₹15\.4L – ₹20\.3L/);
});

test('generateReferenceId follows HF-YYMMDD-XXXX format', () => {
  const ref = generateReferenceId(new Date('2026-12-28T10:00:00Z'));
  assert.match(ref, /^HF-261228-\d{4}$/);
});
