import type { AppRoute } from './router';

interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const PAGE_SEO: Record<AppRoute, PageMeta> = {
  '/': {
    title: 'Ashapura Interior & Modular Kitchen | Pune',
    description:
      'Bespoke modular kitchens, wardrobes, TV units, custom woodwork, office furniture, and turnkey home interiors in Life Republic Township, near Punawale Gate, Pune.',
    ogTitle: 'Ashapura Interior & Modular Kitchen — Your creativity, our execution',
    ogDescription:
      'Owner-led interior design and modular kitchen craftsmanship in Life Republic Township, Pune. Rated 5.0 out of 5 across 36 Google reviews.',
  },
  '/services': {
    title: 'Services | Ashapura Interior & Modular Kitchen',
    description:
      'Explore modular kitchens, wardrobes, TV units, custom woodwork, office furniture, full home interiors, and turnkey execution from design to handover.',
    ogTitle: 'Interior & Modular Kitchen Services — Ashapura',
    ogDescription:
      'From modular kitchens and wardrobes to full 2 BHK interiors and office tables, crafted from requirement discussion through handover.',
  },
  '/portfolio': {
    title: 'Portfolio | Ashapura Interior & Modular Kitchen',
    description:
      'Illustrative gallery of modular kitchens, wardrobes, TV units, living interiors, woodwork details, and office workspaces showcasing our design direction.',
    ogTitle: 'Design Portfolio & Finishes — Ashapura',
    ogDescription:
      'Browse curated kitchen, wardrobe, TV unit, living, and office interior studies reflecting warm wood, clean proportions, and neat detailing.',
  },
  '/about': {
    title: 'About | Ashapura Interior & Modular Kitchen',
    description:
      'Owner-led by Jetharam Kumar in Life Republic Township, near Punawale Gate, Pune. Built around thoughtful execution, neat finishing, and client trust.',
    ogTitle: 'About Ashapura Interior & Modular Kitchen',
    ogDescription:
      'Your creativity, our execution. Read all five client reviews and learn about our design-to-handover approach in Pune.',
  },
  '/contact': {
    title: 'Contact | Ashapura Interior & Modular Kitchen',
    description:
      'Visit or reach Ashapura Interior & Modular Kitchen at Life Republic Township, Opp. Sec: Nora 17B, Near Punawale Gate, Pune. Open 10:00 AM to 10:00 PM daily.',
    ogTitle: 'Contact Ashapura Interior & Modular Kitchen',
    ogDescription:
      'Call +91 97648 31604, message on WhatsApp, or visit us near Punawale Gate, Life Republic Township, Pune.',
  },
};

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeo(route: AppRoute): void {
  const meta = PAGE_SEO[route];
  document.title = meta.title;
  upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.ogTitle);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.ogDescription);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.ogTitle);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.ogDescription);
  upsertMeta(
    'meta[property="og:url"]',
    'property',
    'og:url',
    `${window.location.origin}${window.location.pathname}#${route}`
  );
}
