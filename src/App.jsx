import { lazy, Suspense, useEffect, useLayoutEffect, useState } from "react";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";

import { Leadership } from "@/sections/Leadership";
import { Experience } from "@/sections/Experience";

import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";
import { Achievements } from "./sections/Achievements";
import { Seminars } from "./sections/Seminars";
import { ArrowUp } from "lucide-react";
import { usePortfolioNavigation } from "./hooks/usePortfolioNavigation";
import { getAnchorId, resolveRoute } from "./lib/navigation";
import { updatePageMetadata } from "./lib/pageMetadata";

import ResearchContributions from "@/sections/ResearchContributions";

const EventDetails = lazy(() => import("./pages/EventDetails").then((module) => ({ default: module.EventDetails })));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails").then((module) => ({ default: module.ProjectDetails })));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageNavigationEffects({ location }) {
  useLayoutEffect(() => {
    updatePageMetadata(location.pathname);
    if (location.action === "pop" && location.position) {
      window.scrollTo({ left: location.position[0], top: location.position[1], behavior: "instant" });
    } else {
      const target = location.hash ? document.getElementById(getAnchorId(location.hash)) : null;
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [location]);
  return null;
}

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = usePortfolioNavigation();
  const route = resolveRoute(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen portfolio-background text-text-primary selection:bg-google-blue/30 selection:text-white relative">
      <Navbar />

      <Suspense fallback={<main className="section-container min-h-screen pt-36" aria-busy="true"><p role="status">Loading page…</p></main>}>
      {route.type === "event" ? (
        <EventDetails slug={route.slug} />
      ) : route.type === "project" ? (
        <ProjectDetails slug={route.slug} />
      ) : route.type === "notFound" ? (
        <NotFound />
      ) : (
        <main className="animate-page-enter">
          <Hero />
          <div id="about"><About /></div>
          <Experience />
          <div id="research-academic-contributions"><ResearchContributions /></div>
          <div id="projects"><Projects /></div>
          <div id="seminars"><Seminars /></div>
          <div id="achievements"><Achievements /></div>
          <div id="leadership"><Leadership /></div>
          <div id="contact"><Contact /></div>
        </main>
      )}
      <PageNavigationEffects location={location} />
      </Suspense>

      <Footer />

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-8 right-8 p-4 rounded-2xl glass border-hairline/10 text-google-blue shadow-2xl transition-smooth z-50 hover:scale-110 active:scale-95 ${showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
          }`}
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;
