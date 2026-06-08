import React, { useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";
import { Scale, Users, BookOpen, HeartPulse, Gavel, TreePine, Home, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const programData = [
  { number: "01", icon: Scale, titleKey: "programs.p1.title", subtitleKey: "programs.p1.subtitle", descKey: "programs.p1.desc" },
  { number: "02", icon: Users, titleKey: "programs.p2.title", subtitleKey: "programs.p2.subtitle", descKey: "programs.p2.desc" },
  { number: "03", icon: BookOpen, titleKey: "programs.p3.title", subtitleKey: "programs.p3.subtitle", descKey: "programs.p3.desc" },
  { number: "04", icon: HeartPulse, titleKey: "programs.p4.title", subtitleKey: "programs.p4.subtitle", descKey: "programs.p4.desc" },
  { number: "05", icon: Gavel, titleKey: "programs.p5.title", subtitleKey: "programs.p5.subtitle", descKey: "programs.p5.desc" },
  { number: "06", icon: TreePine, titleKey: "programs.p6.title", subtitleKey: "programs.p6.subtitle", descKey: "programs.p6.desc" },
  { number: "07", icon: Home, titleKey: "programs.p7.title", subtitleKey: "programs.p7.subtitle", descKey: "programs.p7.desc" },
];

export function Programs() {
  const [open, setOpen] = useState<number | null>(0);
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="programs" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
            {t("programs.tag")}
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight max-w-xl">
              {t("programs.headline")}
            </h2>
            <p className="text-muted-foreground text-sm max-w-sm">{t("programs.subheadline")}</p>
          </div>
        </motion.div>

        <div className="space-y-3">
          {programData.map((program, i) => (
            <motion.div
              key={program.number}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="border border-border rounded-sm overflow-hidden"
            >
              <button
                data-testid={`program-toggle-${program.number}`}
                className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-muted/30 transition-colors group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-primary/60 w-8 flex-shrink-0">{program.number}</span>
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <program.icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-bold text-foreground">{t(program.titleKey)}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{t(program.subtitleKey)}</p>
                  </div>
                </div>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-muted-foreground transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pl-[4.5rem] text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                      {t(program.descKey)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
