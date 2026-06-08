import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Scale, Shield, Users, HeartHandshake, TreePine, Baby } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const pillarIcons = [Scale, Shield, Users, HeartHandshake, HeartHandshake, TreePine, Baby];
const pillarKeys = [
  "about.pillar1", "about.pillar2", "about.pillar3", "about.pillar4",
  "about.pillar5", "about.pillar6", "about.pillar7",
];

export function About() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const stats = [
    { valueKey: "about.stat1.value", labelKey: "about.stat1.label" },
    { valueKey: "about.stat2.value", labelKey: "about.stat2.label" },
    { valueKey: "about.stat3.value", labelKey: "about.stat3.label" },
    { valueKey: "about.stat4.value", labelKey: "about.stat4.label" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
              {t("about.tag")}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              {t("about.headline")}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
              <p>{t("about.p3")}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {stats.map((stat) => (
                <div key={stat.labelKey} className="border-l-2 border-primary pl-4">
                  <div className="text-3xl font-serif font-bold text-primary">{t(stat.valueKey)}</div>
                  <div className="text-sm text-muted-foreground mt-1">{t(stat.labelKey)}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Pillars */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-secondary/5 border border-border rounded-sm p-8">
              <h3 className="text-xl font-serif font-bold text-foreground mb-6">{t("about.pillars.title")}</h3>
              <div className="space-y-4">
                {pillarKeys.map((key, i) => {
                  const Icon = pillarIcons[i];
                  return (
                    <motion.div
                      key={key}
                      variants={fadeUp}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon size={15} className="text-primary" />
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed pt-1.5">{t(key)}</p>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm italic text-muted-foreground">{t("about.quote")}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
