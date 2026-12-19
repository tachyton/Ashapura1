import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeHashRoute,
  routeToHash,
  validateEnquiryForm,
  buildWhatsAppEnquiryUrl,
  buildWhatsAppConsultationUrl,
  filterItemsByCategory,
  wrapIndex,
  formatCountUp,
} from './router';
import { BUSINESS, TESTIMONIALS } from '../data/business';
import {
  ABOUT_IMAGES,
  FEATURED_STRIP,
  HERO_SLIDES,
  HOME_CLOSING_IMAGE,
  PORTFOLIO_ITEMS,
  SERVICE_OFFERINGS,
  SPACE_EXPLORER_ITEMS,
} from '../data/gallery';

test('normalizeHashRoute resolves all 5 routes and falls back cleanly to /', () => {
  assert.equal(normalizeHashRoute(''), '/');
  assert.equal(normalizeHashRoute('#/'), '/');
  assert.equal(normalizeHashRoute('#/services'), '/services');
  assert.equal(normalizeHashRoute('#/services/'), '/services');
  assert.equal(normalizeHashRoute('#/portfolio?cat=kitchens'), '/portfolio');
  assert.equal(normalizeHashRoute('#/ABOUT'), '/about');
  assert.equal(normalizeHashRoute('#/contact'), '/contact');
  assert.equal(normalizeHashRoute('#/unknown-page'), '/');
});

test('routeToHash formats routes consistently', () => {
  assert.equal(routeToHash('/'), '#/');
  assert.equal(routeToHash('/services'), '#/services');
  assert.equal(routeToHash('/contact'), '#/contact');
});

test('validateEnquiryForm enforces required name and message', () => {
  const emptyErrors = validateEnquiryForm({
    name: '   ',
    requirement: 'Modular Kitchen',
    message: 'hi',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.message);

  const validErrors = validateEnquiryForm({
    name: 'Rohan',
    requirement: 'Modular Kitchen',
    message: 'Looking for an L-shaped kitchen layout for our apartment.',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('buildWhatsAppEnquiryUrl encodes pre-filled chat message to real business number', () => {
  const url = buildWhatsAppEnquiryUrl({
    name: 'Ananya',
    requirement: 'Wardrobe',
    message: 'Need a sliding wardrobe with warm interior lighting.',
  });
  assert.ok(url.startsWith('https://wa.me/919764831604?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Ananya'));
  assert.ok(decoded.includes('Wardrobe'));
  assert.ok(decoded.includes('Need a sliding wardrobe'));
});

test('buildWhatsAppConsultationUrl includes optional topic', () => {
  const url = buildWhatsAppConsultationUrl('Full Home Interiors');
  assert.ok(decodeURIComponent(url).includes('Full Home Interiors'));
});

test('filterItemsByCategory filters portfolio items accurately', () => {
  const all = filterItemsByCategory(PORTFOLIO_ITEMS, 'All');
  assert.equal(all.length, PORTFOLIO_ITEMS.length);
  const kitchens = filterItemsByCategory(PORTFOLIO_ITEMS, 'Kitchens');
  assert.ok(kitchens.length >= 2);
  assert.ok(kitchens.every((item) => item.category === 'Kitchens'));
});

test('wrapIndex cycles circularly in both directions for lightbox', () => {
  assert.equal(wrapIndex(0, 5), 0);
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(7, 5), 2);
  assert.equal(wrapIndex(3, 0), 0);
});

test('formatCountUp formats eased numbers cleanly', () => {
  assert.equal(formatCountUp(0, 5.0, 1), '0.0');
  assert.equal(formatCountUp(1, 5.0, 1), '5.0');
  assert.equal(formatCountUp(1, 36, 0), '36');
});

test('business constants contain real facts and zero PIN codes', () => {
  const serialized = JSON.stringify(BUSINESS);
  assert.equal(serialized.includes('411057'), false);
  assert.equal(serialized.includes('411033'), false);
  assert.equal(BUSINESS.rating, 5.0);
  assert.equal(BUSINESS.reviewCount, 36);
  assert.equal(TESTIMONIALS.length, 5);
  assert.equal(BUSINESS.gstin, '27AURPJ8528R1ZG');
});

test('every page and gallery uses strictly unique full-resolution images with zero duplicates', () => {
  const homeSrcs = [
    ...HERO_SLIDES.map((s) => s.src),
    ...SPACE_EXPLORER_ITEMS.map((s) => s.src),
    ...FEATURED_STRIP.map((s) => s.src),
    HOME_CLOSING_IMAGE.src,
  ];
  assert.equal(new Set(homeSrcs).size, homeSrcs.length, 'Home page must have zero duplicate images');
  assert.equal(homeSrcs.length, 12);

  const serviceSrcs = SERVICE_OFFERINGS.map((s) => s.src);
  assert.equal(new Set(serviceSrcs).size, serviceSrcs.length, 'Services page must have zero duplicate images');

  const portfolioSrcs = PORTFOLIO_ITEMS.map((p) => p.src);
  assert.equal(new Set(portfolioSrcs).size, portfolioSrcs.length, 'Portfolio page must have zero duplicate images');
  assert.equal(portfolioSrcs.length, 12);

  assert.notEqual(ABOUT_IMAGES.primary.src, ABOUT_IMAGES.secondary.src);

  const allSrcs = [...homeSrcs, ...serviceSrcs, ...portfolioSrcs];
  assert.equal(allSrcs.some((src) => src.includes('/crops/')), false, 'No cropped duplicate images allowed');
});
