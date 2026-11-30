import { useEffect, useRef, useState } from "react";
import { getInternalDestination } from "../lib/navigation";

const readLocation = () => ({
  pathname: window.location.pathname,
  search: window.location.search,
  hash: window.location.hash,
});

export function usePortfolioNavigation() {
  const [location, setLocation] = useState(() => ({ ...readLocation(), action: "initial" }));
  const positions = useRef(new Map());

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    let currentKey = window.history.state?.portfolioKey || crypto.randomUUID();
    let currentHref = window.location.href;
    window.history.replaceState({ ...window.history.state, portfolioKey: currentKey }, "");
    const savePosition = () => positions.current.set(currentKey, [window.scrollX, window.scrollY]);

    const onClick = (event) => {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      const destination = getInternalDestination(event, anchor, window.location.href);
      if (destination === null) return;
      event.preventDefault();
      savePosition();
      if (new URL(destination, currentHref).href !== currentHref) {
        currentKey = crypto.randomUUID();
        window.history.pushState({ portfolioKey: currentKey }, "", destination);
      }
      currentHref = window.location.href;
      setLocation({ ...readLocation(), action: "push", key: currentKey });
    };

    const onPopState = () => {
      savePosition();
      currentKey = window.history.state?.portfolioKey || crypto.randomUUID();
      window.history.replaceState({ ...window.history.state, portfolioKey: currentKey }, "");
      currentHref = window.location.href;
      setLocation({ ...readLocation(), action: "pop", key: currentKey, position: positions.current.get(currentKey) });
    };

    const onHashChange = () => {
      if (currentHref === window.location.href) return;
      savePosition();
      currentKey = crypto.randomUUID();
      window.history.replaceState({ ...window.history.state, portfolioKey: currentKey }, "");
      currentHref = window.location.href;
      setLocation({ ...readLocation(), action: "push", key: currentKey });
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("scroll", savePosition, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", savePosition);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return location;
}
