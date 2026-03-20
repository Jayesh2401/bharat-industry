import { useEffect } from 'react';

const SITE_NAME = 'Bharat Industries';
const DEFAULT_DESCRIPTION =
  'Bharat Industries is a steel industry manufacturer delivering stainless steel components, steel fabrication, industrial parts, and precision engineering solutions for manufacturing, infrastructure, and process industries.';
const DEFAULT_KEYWORDS =
  'Bharat Industries, steel industry company, steel manufacturer, stainless steel components, steel fabrication company, industrial steel products, precision engineering, heavy fabrication, steel parts manufacturer';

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
    ensureMeta('meta[name="author"]', { name: 'author' }).setAttribute('content', SITE_NAME);
    ensureMeta('meta[name="application-name"]', { name: 'application-name' }).setAttribute('content', SITE_NAME);
    ensureMeta('meta[property="og:title"]', { property: 'og:title' }).setAttribute(
      'content',
      title ? `${title} | ${SITE_NAME}` : SITE_NAME
    );
    ensureMeta('meta[property="og:site_name"]', { property: 'og:site_name' }).setAttribute('content', SITE_NAME);
    ensureMeta('meta[property="og:description"]', { property: 'og:description' }).setAttribute('content', description);
    ensureMeta('meta[property="og:type"]', { property: 'og:type' }).setAttribute('content', type);
    ensureMeta('meta[property="og:url"]', { property: 'og:url' }).setAttribute('content', absoluteUrl(path));
    ensureMeta('meta[property="og:image"]', { property: 'og:image' }).setAttribute('content', absoluteUrl(image));
    ensureMeta('meta[property="og:locale"]', { property: 'og:locale' }).setAttribute('content', 'en_IN');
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
