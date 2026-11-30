import { engagementEvents } from "./events.js";
import { flagshipProjects } from "./flagshipProjects.js";

export const siteTitle = "Vishruth M V | Software Engineer & AI Researcher";
export const siteDescription = "Computer science engineer working across intelligent systems, software engineering, algorithmic optimisation and applied research. Explore research publications, technical projects and academic contributions.";
export const publishedPaths = ["/", ...engagementEvents.map((event) => `/events/${event.slug}`),
  ...flagshipProjects.map((project) => `/projects/${project.slug}`)];

export function pageMetadata(pathname) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const event = engagementEvents.find((item) => path === `/events/${item.slug}`);
  const project = flagshipProjects.find((item) => path === `/projects/${item.slug}`);
  if (event || project) {
    const item = event || project;
    return { title: `${item.title} | Vishruth M V`, description: item.description, path, indexable: true };
  }
  if (path === "/") return { title: siteTitle, description: siteDescription, path, indexable: true };
  return { title: "Page not found | Vishruth M V", description: "The requested portfolio page could not be found.", path, indexable: false };
}

export function normalizeSiteUrl(value) {
  if (!value?.trim()) return "";
  const url = new URL(value.trim());
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("VITE_SITE_URL must be an HTTPS site origin, without a path, query, or fragment.");
  }
  return url.origin;
}
