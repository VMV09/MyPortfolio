import { pageMetadata } from "../data/siteMetadata.js";

export function updatePageMetadata(pathname) {
  const page = pageMetadata(pathname);
  const origin = import.meta.env.VITE_SITE_URL || window.location.origin;
  document.title = page.title;
  const values = {
    description: page.description,
    robots: page.indexable ? "index,follow" : "noindex,follow",
    "og:title": page.title,
    "og:description": page.description,
    "og:type": "website",
    "og:url": `${origin}${page.path}`,
    "og:image": `${origin}/social-preview.jpg`,
    "og:image:alt": "Vishruth M V speaking about intelligent computing and AI systems",
    "twitter:card": "summary_large_image",
    "twitter:title": page.title,
    "twitter:description": page.description,
    "twitter:image": `${origin}/social-preview.jpg`,
  };
  for (const [key, content] of Object.entries(values)) {
    const attribute = key.startsWith("og:") ? "property" : "name";
    let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.append(element);
    }
    element.content = content;
  }
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!page.indexable) {
    canonical?.remove();
    return;
  }
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  canonical.href = `${origin}${page.path}`;
}
