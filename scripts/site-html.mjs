import { profile, publications } from "../src/data/profile.js";
import { pageMetadata, publishedPaths } from "../src/data/siteMetadata.js";

export const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

export function renderPageHtml(html, pathname, origin) {
  const page = pageMetadata(pathname);
  const values = {
    description: page.description,
    robots: page.indexable ? "index,follow" : "noindex,follow",
    "og:type": "website",
    "og:site_name": "Vishruth M V",
    "og:title": page.title,
    "og:description": page.description,
    "og:image:alt": "Vishruth M V speaking about intelligent computing and AI systems",
    "twitter:card": "summary_large_image",
    "twitter:title": page.title,
    "twitter:description": page.description,
    ...(origin ? { "og:url": `${origin}${page.path}`, "og:image": `${origin}/social-preview.jpg`,
      "twitter:image": `${origin}/social-preview.jpg` } : {}),
  };
  const structuredData = pathname === "/" ? [
    { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title, email: profile.email, url: origin || undefined, sameAs: [profile.linkedin, profile.github], alumniOf: { "@type": "CollegeOrUniversity", name: profile.education } },
    ...publications.map((paper) => ({ "@context": "https://schema.org", "@type": "ScholarlyArticle", headline: paper.title, author: paper.authors.map((name) => ({ "@type": "Person", name })), datePublished: paper.year, identifier: `https://doi.org/${paper.doi}`, isPartOf: paper.venue })),
  ] : [];
  const metadata = [
    `<title>${escapeHtml(page.title)}</title>`,
    ...Object.entries(values).map(([key, value]) => `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escapeHtml(value)}" />`),
    ...(origin && page.indexable ? [`<link rel="canonical" href="${origin}${escapeHtml(page.path)}" />`] : []),
    ...structuredData.map((item) => `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`),
  ].join("\n    ");
  return html.replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace("</head>", `    ${metadata}\n  </head>`);
}

export function renderSitemap(origin) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publishedPaths.map((pathname) => `  <url><loc>${escapeHtml(origin + pathname)}</loc></url>`).join("\n")}\n</urlset>\n`;
}
