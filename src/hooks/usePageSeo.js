import { useEffect } from 'react';

const SITE_NAME = 'Bharat Industry';
const DEFAULT_DESCRIPTION =
  'Bharat Industry manufactures stainless steel components, industrial steel tools, precision fabrication products, and engineering solutions for manufacturing, construction, and process industries.';
const DEFAULT_KEYWORDS =
  'Bharat Industry, stainless steel work, steel tools, industrial steel products, precision engineering, fabrication tools, stainless steel components, industrial machinery parts';

const ensureMeta = (selector, attributes = {}) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }

  return element;
};

const ensureLink = (selector, attributes = {}) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('link');
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }

  return element;
};

const ensureScript = (id) => {
  let element = document.head.querySelector(`#${id}`);

  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = id;
    document.head.appendChild(element);
  }

  return element;
};

const absoluteUrl = (path = '/') => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${window.location.origin}${cleanPath}`;
};

function usePageSeo({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  path = '/',
  image = '/logo.png',
  type = 'website',
  robots = 'index, follow',
  structuredData,
}) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

    ensureMeta('meta[name="description"]', { name: 'description' }).setAttribute('content', description);
    ensureMeta('meta[name="keywords"]', { name: 'keywords' }).setAttribute('content', keywords);
    ensureMeta('meta[name="robots"]', { name: 'robots' }).setAttribute('content', robots);
    ensureMeta('meta[property="og:title"]', { property: 'og:title' }).setAttribute(
      'content',
      title ? `${title} | ${SITE_NAME}` : SITE_NAME
    );
    ensureMeta('meta[property="og:description"]', { property: 'og:description' }).setAttribute('content', description);
    ensureMeta('meta[property="og:type"]', { property: 'og:type' }).setAttribute('content', type);
    ensureMeta('meta[property="og:url"]', { property: 'og:url' }).setAttribute('content', absoluteUrl(path));
    ensureMeta('meta[property="og:image"]', { property: 'og:image' }).setAttribute('content', absoluteUrl(image));
    ensureMeta('meta[name="twitter:card"]', { name: 'twitter:card' }).setAttribute('content', 'summary_large_image');
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title' }).setAttribute(
      'content',
      title ? `${title} | ${SITE_NAME}` : SITE_NAME
    );
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description' }).setAttribute('content', description);
    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image' }).setAttribute('content', absoluteUrl(image));
    ensureLink('link[rel="canonical"]', { rel: 'canonical' }).setAttribute('href', absoluteUrl(path));

    if (structuredData) {
      ensureScript('page-structured-data').textContent = JSON.stringify(structuredData);
    }
  }, [description, image, keywords, path, robots, structuredData, title, type]);
}

export default usePageSeo;
