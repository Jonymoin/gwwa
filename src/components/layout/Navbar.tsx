import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { nameKey: "nav.about", href: "#about" },
    { nameKey: "nav.programs", href: "#programs" },
    { nameKey: "nav.advocacy", href: "#advocacy" },
    { nameKey: "nav.news", href: "#news" },
    { nameKey: "nav.getInvolved", href: "#get-involved" },
    { nameKey: "nav.contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      let current = "";
      const sections = navLinks.map(link => link.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({ top: targetElement.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-4 border-b border-border/50" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          className="group flex items-center gap-2 z-50"
        >
          <img
            src="/logo.png"
            alt="GWWA Logo"
            className="h-10 w-auto object-contain"
            style={{ filter: isScrolled ? "none" : "brightness(0) invert(1)" }}
            onError={(e) => {
              const el = e.currentTarget;
              el.style.display = "none";
              const fallback = el.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = "block";
            }}
          />
          <span
            className={`font-serif font-bold text-2xl tracking-tighter hidden ${isScrolled ? "text-foreground" : "text-white"}`}
          >
            GWWA
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.nameKey}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isScrolled
                  ? activeSection === link.href.substring(1) ? "text-primary" : "text-foreground/80"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t(link.nameKey)}
            </a>
          ))}

          {/* Language Toggle */}
          <div className="flex items-center rounded-sm border border-border text-xs font-semibold overflow-hidden bg-white">
            <button
              data-testid="button-lang-en"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1.5 transition-colors ${
                lang === "en" ? "bg-red-600 text-white" : "text-black hover:bg-gray-100"
              }`}
            >
              EN
            </button>
            <button
              data-testid="button-lang-bn"
              onClick={() => setLang("bn")}
              className={`px-2.5 py-1.5 transition-colors ${
                lang === "bn" ? "bg-red-600 text-white" : "text-black hover:bg-gray-100"
              }`}
            >
              বাং
            </button>
          </div>

          <a
            href="#get-involved"
            onClick={(e) => scrollToSection(e, "#get-involved")}
            className={`px-5 py-2.5 rounded-sm text-sm font-medium transition-all ${
              isScrolled
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                : "bg-white text-primary hover:bg-white/90"
            }`}
          >
            {t("nav.donate")}
          </a>
        </nav>

        {/* Mobile: language + hamburger */}
        <div className="md:hidden flex items-center gap-3 z-50">
          <div className="flex items-center rounded-sm border border-white/30 text-xs font-semibold overflow-hidden bg-white">
            <button
              data-testid="button-lang-en-mobile"
              onClick={() => setLang("en")}
              className={`px-2 py-1 transition-colors ${
                lang === "en" ? "bg-red-600 text-white" : "text-black hover:bg-gray-100"
              }`}
            >
              EN
            </button>
            <button
              data-testid="button-lang-bn-mobile"
              onClick={() => setLang("bn")}
              className={`px-2 py-1 transition-colors ${
                lang === "bn" ? "bg-red-600 text-white" : "text-black hover:bg-gray-100"
              }`}
            >
              বাং
            </button>
          </div>
          <button
            className={`p-2 -mr-2 ${isScrolled ? "text-foreground" : mobileMenuOpen ? "text-foreground" : "text-white"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 right-0 bg-background h-screen px-6 pt-24 pb-12 flex flex-col z-40"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <a
                  key={link.nameKey}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-2xl font-serif text-foreground/90 hover:text-primary transition-colors"
                >
                  {t(link.nameKey)}
                </a>
              ))}
            </div>
            <div className="mt-auto">
              <a
                href="#get-involved"
                onClick={(e) => scrollToSection(e, "#get-involved")}
                className="w-full block text-center py-4 bg-primary text-primary-foreground font-medium rounded-sm text-lg"
              >
                {t("nav.donate")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}