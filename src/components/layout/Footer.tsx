import React from "react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Mission & Vision", href: "#mission" },
  { name: "Programs", href: "#programs" },
  { name: "Advocacy", href: "#advocacy" },
  { name: "News", href: "#news" },
  { name: "Get Involved", href: "#get-involved" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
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
          {/* Brand */}
          <div>
            <div className="font-serif font-bold text-2xl tracking-tighter text-secondary-foreground mb-3">
              GWWA
            </div>
            <p className="text-secondary-foreground/60 text-sm leading-relaxed max-w-xs">
              Garment Workers Welfare Association — a worker-led grassroots organization fighting for dignity, rights, and justice in Bangladesh's garment industry.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-secondary-foreground/50 mb-5">
              Navigation
            </h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-secondary-foreground/50 mb-5">
              Contact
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
          <p className="text-xs text-secondary-foreground/40">
            &copy; 2024 Garment Workers Welfare Association (GWWA). All rights reserved.
          </p>
          <p className="text-xs text-secondary-foreground/40">
            Built by workers, for workers.
          </p>
        </div>
      </div>
    </footer>
  );
}
