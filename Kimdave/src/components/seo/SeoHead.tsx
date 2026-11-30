import React, { useEffect } from 'react';
import { siteSettings } from '../../data/siteSettings';
import { toAbsoluteUrl, type JsonLdObject } from '../../data/seoSchema';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
  jsonLd?: JsonLdObject;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  noIndex = false,
  jsonLd,
}) => {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const canonicalUrl = toAbsoluteUrl(path);
    const ogImageUrl = toAbsoluteUrl(image || siteSettings.ogImagePath);
    const resolvedImageAlt = imageAlt || `${siteSettings.businessName} — ${title}`;

    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, follow' : 'index, follow'
    );
    upsertCanonical(canonicalUrl);

    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteSettings.businessName);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_NG');
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', resolvedImageAlt);

    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    let script = document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld="true"]');
    if (serializedJsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        document.head.appendChild(script);
      }
      script.textContent = serializedJsonLd;
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, image, imageAlt, type, noIndex, serializedJsonLd]);

  return null;
};
