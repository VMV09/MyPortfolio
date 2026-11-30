import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { profile } from "../data/profile";

const navLinks = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#research-academic-contributions", id: "research-academic-contributions", label: "Research" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#seminars", id: "seminars", label: "Academic Engagements" },
  { href: "/#achievements", id: "achievements", label: "Achievements" },
  { href: "/#leadership", id: "leadership", label: "Leadership" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const lastScrollY = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(height > 0 ? (winScroll / height) * 100 : 0);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setIsScrolled(currentScrollY > 50);
      lastScrollY.current = currentScrollY;

      const sections = navLinks.map(link => link.id);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isVisible ? "translate-y-0" : "-translate-y-full"
        } ${isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-hairline/5 py-3"
          : "bg-transparent py-6"
        }`}
    >
      <div
        className="absolute top-0 left-0 h-[2px] bg-google-blue transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className="section-container !py-0 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold tracking-tighter hover:scale-105 transition-smooth">
          VMV<span className="text-google-blue">.</span>
        </a>

        <div className="hidden xl:flex items-center gap-4">
          <div className="glass rounded-full px-2 py-1.5 flex items-center gap-1 border-hairline/5">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  href={link.href}
                  key={index}
                  className={`px-3 py-2 text-xs font-medium rounded-full transition-smooth ${isActive
                    ? "bg-google-blue text-white shadow-lg shadow-google-blue/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-hairline/5"
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a href={profile.cvUrl} download="Vishruth_M_V_CV.pdf" className="rounded-xl bg-cta px-4 py-2 text-sm font-semibold text-cta-foreground transition-smooth hover:opacity-90">Download CV</a>
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-text-secondary hover:text-text-primary hover:bg-hairline/5 transition-smooth border border-hairline/5"
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

          </div>
        </div>

        <div className="xl:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 text-text-secondary hover:text-text-primary rounded-lg transition-colors"
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button
            className="p-2 text-text-primary hover:bg-hairline/5 rounded-lg transition-colors border-hairline/5 border"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {createPortal(
        <div
          className={`fixed inset-0 top-[72px] bg-background/95 backdrop-blur-2xl z-40 xl:hidden transition-all duration-500 transform ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          inert={!isMobileMenuOpen}
        >
          <div className="flex flex-col items-center justify-center h-full gap-4 overflow-y-auto p-6 text-center">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-bold text-text-secondary hover:text-google-blue transition-smooth"
              >
                {link.label}
              </a>
            ))}
            <a href={profile.cvUrl} download="Vishruth_M_V_CV.pdf" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl bg-cta px-5 py-3 text-sm font-semibold text-cta-foreground">Download CV</a>
            <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full max-w-xs mt-4 rounded-xl p-4">Get In Touch</a>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
};
