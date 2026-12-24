import { useEffect } from 'react';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DOMAIN = 'https://www.rajclimatebox.online';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noindex = false,
  jsonLd,
}: SeoConfig) {
  useEffect(() => {
    document.title = title;

    const rawPath = canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    const normalizedPath = rawPath === '/' ? '/' : `/${rawPath.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `${DOMAIN}${normalizedPath}`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', 'RajClimateBox');
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const existingDynamicScripts = document.querySelectorAll('script[data-rcb-seo="true"]');
    existingDynamicScripts.forEach((node) => node.remove());

    if (jsonLd) {
      const payloads = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      payloads.forEach((payload) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-rcb-seo', 'true');
        script.textContent = JSON.stringify(payload);
        document.head.appendChild(script);
      });
    }

    return () => {
      const cleanupScripts = document.querySelectorAll('script[data-rcb-seo="true"]');
      cleanupScripts.forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogType, noindex, jsonLd]);
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const cleanPath = item.path === '/' ? '/' : `/${item.path.replace(/^\/+|\/+$/g, '')}`;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${DOMAIN}${cleanPath}`,
      };
    }),
  };
}
