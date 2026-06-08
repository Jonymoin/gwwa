import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { nameKey: "nav.about", href: "#about" },
    { nameKey: "nav.programs", href: "#programs" },
    { nameKey: "nav.advocacy", href: "#advocacy" },
    { nameKey: "nav.news", href: "#news" },
    { nameKey: "nav.getInvolved", href: "#get-involved" },
    { nameKey: "nav.contact", href: "#contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({ top: targetElement.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="font-serif font-bold text-2xl tracking-tighter text-secondary-foreground mb-3">
              GWWA
            </div>
            <p className="text-secondary-foreground/60 text-sm leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-secondary-foreground/50 mb-5">
              {t("footer.nav")}
            </h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.nameKey}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  {t(link.nameKey)}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-secondary-foreground/50 mb-5">
              {t("footer.contact")}
            </h4>
            <div className="space-y-2 text-sm text-secondary-foreground/70">
              <p>gwwapresident@org.bd</p>
              <p>gwwasecretary@org.bd</p>
              <p>+8801817425045</p>
              <p className="pt-2">Rasulbagh, Mohakhali, Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-secondary-foreground/40">{t("footer.copyright")}</p>
          <p className="text-xs text-secondary-foreground/40">{t("footer.builtBy")}</p>
        </div>
      </div>
    </footer>
  );
}
