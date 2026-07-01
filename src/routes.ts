/** Hash routes registered in App.tsx and lib/preset-site-routing.ts */
export const ORAI_ROUTES = [
  '',
  'solutions',
  'team',
  'industries',
  'process',
  'testimonials',
  'pricing',
  'why-orai',
  'about',
  'contact',
  'faq',
] as const;

export type OraiRoute = (typeof ORAI_ROUTES)[number];
