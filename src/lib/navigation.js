export function resolveRoute(pathname) {
  if (pathname === "/") return { type: "home" };
  const match = pathname.match(/^\/(events|projects)\/([^/]+)\/?$/);
  if (!match) return { type: "notFound" };
  return { type: match[1] === "events" ? "event" : "project", slug: match[2] };
}

export function getAnchorId(hash) {
  try {
    return decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return hash.replace(/^#/, "");
  }
}

export function getInternalDestination(event, anchor, currentHref) {
  if (!anchor || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      anchor.hasAttribute("download") ||
      (anchor.target && anchor.target.toLowerCase() !== "_self")) return null;
  let url;
  try {
    url = new URL(anchor.href, currentHref);
  } catch {
    return null;
  }
  if (url.origin !== new URL(currentHref).origin ||
      resolveRoute(url.pathname).type === "notFound") return null;
  return `${url.pathname}${url.search}${url.hash}`;
}
