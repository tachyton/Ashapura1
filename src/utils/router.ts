import { BUSINESS, type EnquiryRequirement } from '../data/business';

export type AppRoute = '/' | '/services' | '/portfolio' | '/about' | '/contact';

export const APP_ROUTES: readonly { path: AppRoute; label: string }[] = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
] as const;

export function normalizeHashRoute(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, '').split('?')[0].trim().toLowerCase();
  if (!cleaned || cleaned === '/' || cleaned === '/home') return '/';
  const withoutTrailing = cleaned.length > 1 ? cleaned.replace(/\/+$/, '') : cleaned;
  switch (withoutTrailing) {
    case '/services':
      return '/services';
    case '/portfolio':
      return '/portfolio';
    case '/about':
      return '/about';
    case '/contact':
      return '/contact';
    default:
      return '/';
  }
}

export function routeToHash(route: AppRoute): string {
  return route === '/' ? '#/' : `#${route}`;
}

export interface EnquiryFormValues {
  name: string;
  requirement: EnquiryRequirement;
  message: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  message?: string;
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.message.trim() || values.message.trim().length < 8) {
    errors.message = 'Please share a brief note about your space or requirement.';
  }
  return errors;
}

export function buildWhatsAppEnquiryUrl(values: EnquiryFormValues): string {
  const cleanName = values.name.trim();
  const cleanMessage = values.message.trim();
  const text = [
    `Hello ${BUSINESS.name},`,
    '',
    `Name: ${cleanName}`,
    `Requirement: ${values.requirement}`,
    `Details: ${cleanMessage}`,
  ].join('\n');

  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppConsultationUrl(topic?: string): string {
  const text = topic
    ? `Hello ${BUSINESS.name}, I would like to book a free consultation regarding ${topic}.`
    : `Hello ${BUSINESS.name}, I would like to book a free consultation for my interior project.`;
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function filterItemsByCategory<T extends { category: string }>(
  items: readonly T[],
  activeCategory: string
): T[] {
  if (activeCategory === 'All') return [...items];
  return items.filter((item) => item.category === activeCategory);
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function formatCountUp(progress: number, target: number, decimals = 0): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const value = target * eased;
  return value.toFixed(decimals);
}
