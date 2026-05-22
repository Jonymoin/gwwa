import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";

export function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-secondary">
      {/* Background Image with Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero.webp" 
          alt="GWWA workers in a candlelight vigil" 
          className="w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        {/* Warm overlay to enhance the candlelight feel */}
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 py-12 md:py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              Grassroots Labor Rights in Bangladesh
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6">
              Together We Rise: <br />
              <span className="text-accent">A Better Future</span> <br />
              for Bangladesh's Garment Workers
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed font-light"
          >
            GWWA is built by workers, for workers. We stand together to protect our rights, our safety, and our dignity in every factory and every community.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#get-involved"
              onClick={(e) => scrollToSection(e, "#get-involved")}
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-sm transition-all duration-300 group shadow-[0_0_20px_rgba(200,60,30,0.3)] hover:shadow-[0_0_30px_rgba(200,60,30,0.5)]"
            >
              Join Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#get-involved"
              onClick={(e) => scrollToSection(e, "#get-involved")}
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/30 font-medium rounded-sm transition-all duration-300 group"
            >
              <Heart size={18} className="text-accent group-hover:scale-110 transition-transform" />
              Support Our Work
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
