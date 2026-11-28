import { useEffect } from 'react';
import identity from '../data/identity.json';

const BASE_URL = (identity.canonicalUrl || 'https://devsdenepal.xyz').replace(/\/+$/, '');
const DEFAULT_IMAGE = `${BASE_URL}/assets/img.png`;

function setMetaTag(selector, attrName, attrVal, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Sets document.title, meta description, canonical URL, OpenGraph/Twitter tags,
 * robots directives, and route-level JSON-LD structured data.
 *
 * @param {string | null} title
 * @param {string | null} description
 * @param {string | { canonicalPath?: string, image?: string, imageAlt?: string, ogType?: string, robots?: string, schema?: object } | null} options
 */
export function useDocumentMeta(title, description, options = null) {
  const opts = typeof options === 'string' ? { canonicalPath: options } : options;
  const canonicalPath = opts?.canonicalPath || null;
  const image = opts?.image || null;
  const imageAlt = opts?.imageAlt || null;
  const ogType = opts?.ogType || null;
  const robots = opts?.robots || null;
  const schemaJson = opts?.schema ? JSON.stringify(opts.schema) : null;

  useEffect(() => {
    if (title) {
      document.title = title;
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
      setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }

    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    if (canonicalPath) {
      const normalized = canonicalPath === '/' ? '/' : `/${canonicalPath.replace(/^\/+|\/+$/g, '')}`;
      const href = `${BASE_URL}${normalized === '/' ? '' : normalized}`;
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', href);
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', href);
    }

    if (ogType) {
      setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    }

    if (robots || canonicalPath) {
      setMetaTag('meta[name="robots"]', 'name', 'robots', robots || 'index, follow');
    }

    if (image || canonicalPath) {
      const fullImg = image
        ? image.startsWith('http')
          ? image
          : `${BASE_URL}${image.startsWith('/') ? image : `/${image}`}`
        : DEFAULT_IMAGE;
      const alt = imageAlt || (image && title ? title : `${identity.fullName} portrait`);
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', fullImg);
      setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', alt);
      setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', fullImg);
      setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', alt);
    }

    const existingScript = document.querySelector('script[data-route-schema]');
    if (schemaJson) {
      const script = existingScript || document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-route-schema', 'true');
      script.textContent = schemaJson;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript && canonicalPath) {
      existingScript.remove();
    }
  }, [title, description, canonicalPath, image, imageAlt, ogType, robots, schemaJson]);
}
