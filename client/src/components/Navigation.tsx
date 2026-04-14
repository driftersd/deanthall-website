/* =============================================================
   DEAN T. HALL — APPALACHIAN NOIR
   Navigation.tsx — Sticky top nav with blur backdrop
   Style: Josefin Sans, thin horizontal bar, gold hover underline
   ============================================================= */

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Music", href: "#music" },
  { label: "Poetry", href: "#poetry" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[oklch(0.12_0.01_80/0.92)] backdrop-blur-md border-b border-white/8"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
          {/* Logo / Name */}
          <button
            onClick={() => handleNavClick("#home")}
            className="font-display text-xl font-semibold tracking-wide text-[oklch(0.90_0.03_85)] hover:text-[oklch(0.72_0.12_75)] transition-colors duration-300"
          >
            Dean T. Hall
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="font-ui text-[0.65rem] tracking-[0.2em] text-[oklch(0.60_0.02_85)] hover:text-[oklch(0.90_0.03_85)] transition-colors duration-300 gold-underline"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-[oklch(0.60_0.02_85)] hover:text-[oklch(0.90_0.03_85)] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[oklch(0.12_0.01_80/0.97)] backdrop-blur-lg flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-display text-3xl font-light text-[oklch(0.90_0.03_85)] hover:text-[oklch(0.72_0.12_75)] transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
