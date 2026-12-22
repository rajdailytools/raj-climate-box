/**
 * Centralized advertising configuration for RajClimateBox.online.
 * All Zone IDs, keys, URLs, and container IDs are preserved verbatim.
 */

export const MONETAG_CONFIG = {
  inPagePush: {
    id: 'monetag-in-page-push',
    zone: '12499939',
    src: 'https://nap5k.com/tag.min.js',
  },
  vignette: {
    id: 'monetag-vignette',
    zone: '12499942',
    src: 'https://n6wxm.com/vignette.min.js',
    cooldownMs: 15 * 60 * 1000, // 15-minute frequency cap for non-intrusive UX
    storageKey: 'rajclimatebox_vignette_last_loaded',
  },
} as const;

export const HILLTOPADS_CONFIG = {
  id: 'hilltopads-script',
  src: '//puzzled-society.com/b/XpV.sHddGLlp0yY-Wscc/Mejm-9ruQZuU/lYkfPNT/ck3NMBzyQF3/NjDbUptMNCzbc/zqNpDRc/0UOqQe',
  referrerPolicy: 'no-referrer-when-downgrade' as ReferrerPolicy,
} as const;

export type AdsterraBannerVariant = '160x300' | '160x600' | '300x250' | '320x50';

export interface AdsterraBannerSpec {
  id: string;
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  src: string;
}

export const ADSTERRA_BANNERS: Record<AdsterraBannerVariant, AdsterraBannerSpec> = {
  '160x300': {
    id: 'adsterra-160x300',
    key: '68e5938dd8fac3c8f73edf0458619513',
    format: 'iframe',
    width: 160,
    height: 300,
    src: 'https://bicea.org/22/68e5938dd8fac3c8f73edf0458619513',
  },
  '160x600': {
    id: 'adsterra-160x600',
    key: '2e6238fc577bbffa81dc0f53cf86ccba',
    format: 'iframe',
    width: 160,
    height: 600,
    src: 'https://bicea.org/22/2e6238fc577bbffa81dc0f53cf86ccba',
  },
  '300x250': {
    id: 'adsterra-300x250',
    key: 'dfd56fdb9c0ef407290a259ed03eca27',
    format: 'iframe',
    width: 300,
    height: 250,
    src: 'https://bicea.org/22/dfd56fdb9c0ef407290a259ed03eca27',
  },
  '320x50': {
    id: 'adsterra-320x50',
    key: '4c0d9359d406cb6fe61ad5ccdd70e9a5',
    format: 'iframe',
    width: 320,
    height: 50,
    src: 'https://bicea.org/22/4c0d9359d406cb6fe61ad5ccdd70e9a5',
  },
};

export const ADSTERRA_NATIVE_CONFIG = {
  id: 'adsterra-native-banner',
  scriptSrc: 'https://bicea.org/21/816ebea3d73b58bf823176f63db62d4f',
  containerId: 'container-816ebea3d73b58bf823176f63db62d4f',
} as const;

/**
 * Only load ad network scripts on public content, tool, guide, category, and homepage routes.
 * Excludes legal/trust/policy/contact/sitemap pages to maintain clean compliance and UX.
 */
const EXCLUDED_AD_ROUTES = new Set([
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/disclaimer',
  '/sitemap',
]);

export function isAdEligibleRoute(pathname: string): boolean {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (EXCLUDED_AD_ROUTES.has(normalized)) return false;

  return (
    normalized === '/' ||
    normalized === '/all-tools' ||
    normalized === '/categories' ||
    normalized === '/countries' ||
    normalized === '/climate-insights' ||
    normalized.startsWith('/country/') ||
    normalized.startsWith('/tools/') ||
    normalized.startsWith('/category/')
  );
}
