import { useEffect } from 'react';

interface SeoOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalPath?: string;
  siteUrl?: string;
  ogImage?: string | null;
  ogType?: 'website' | 'article';
  robotsIndex?: boolean;
  robotsFollow?: boolean;
  twitterHandle?: string | null;
  jsonLd?: Record<string, unknown> | null;
  jsonLdId?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content?: string | null) {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo(options: SeoOptions) {
  const {
    title,
    description,
    keywords,
    canonicalPath = '/',
    siteUrl,
    ogImage,
    ogType = 'website',
    robotsIndex = true,
    robotsFollow = true,
    twitterHandle,
    jsonLd,
    jsonLdId = 'seo-jsonld',
  } = options;

  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;
  const keywordsString = keywords && keywords.length > 0 ? keywords.join(', ') : undefined;

  useEffect(() => {
    const base = (
      siteUrl ||
      import.meta.env.VITE_SITE_URL ||
      'https://rindra-leon.vercel.app'
    ).replace(/\/$/, '');
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonical = canonicalPath === '/' ? `${base}/` : `${base}${normalizedPath}`;

    if (title) document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywordsString);
    upsertMeta(
      'name',
      'robots',
      `${robotsIndex ? 'index' : 'noindex'}, ${robotsFollow ? 'follow' : 'nofollow'}`,
    );
    upsertCanonical(canonical);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:creator', twitterHandle);

    const existingScript = document.getElementById(jsonLdId);
    if (jsonLdString) {
      let script = existingScript as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = jsonLdId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = jsonLdString;
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [
    title,
    description,
    keywordsString,
    canonicalPath,
    siteUrl,
    ogImage,
    ogType,
    robotsIndex,
    robotsFollow,
    twitterHandle,
    jsonLdString,
    jsonLdId,
  ]);
}
