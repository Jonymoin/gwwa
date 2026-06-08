import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const visionKeys = [
  "mv.vision1", "mv.vision2", "mv.vision3",
  "mv.vision4", "mv.vision5", "mv.vision6",
];

const valueKeys = [
  { title: "values.v1.title", desc: "values.v1.desc" },
  { title: "values.v2.title", desc: "values.v2.desc" },
  { title: "values.v3.title", desc: "values.v3.desc" },
  { title: "values.v4.title", desc: "values.v4.desc" },
  { title: "values.v5.title", desc: "values.v5.desc" },
  { title: "values.v6.title", desc: "values.v6.desc" },
  { title: "values.v7.title", desc: "values.v7.desc" },
];

export function MissionVisionValues() {
  const { t } = useLanguage();
  const missionRef = useRef(null);
  const valuesRef = useRef(null);
  const missionInView = useInView(missionRef, { once: true, amount: 0.1 });
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.05 });

  return (
    <>
      {/* Mission & Vision */}
      <section id="mission" className="py-24 md:py-32 bg-secondary text-secondary-foreground" ref={missionRef}>
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            animate={missionInView ? "visible" : "hidden"}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-medium tracking-widest text-accent uppercase block mb-4">
              {t("mv.tag")}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
              {t("mv.headline")}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={missionInView ? "visible" : "hidden"}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-sm p-8"
            >
              <div className="inline-block px-3 py-1 bg-primary/20 text-accent text-xs font-semibold uppercase tracking-widest rounded-sm mb-6">
                {t("mv.missionBadge")}
              </div>
              <p className="text-secondary-foreground/90 leading-relaxed mb-4">{t("mv.missionP1")}</p>
              <p className="text-secondary-foreground/70 leading-relaxed text-sm">{t("mv.missionP2")}</p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={missionInView ? "visible" : "hidden"}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-sm p-8"
            >
              <div className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-widest rounded-sm mb-6">
                {t("mv.visionBadge")}
              </div>
              <p className="text-secondary-foreground/80 leading-relaxed mb-6 text-sm">{t("mv.visionIntro")}</p>
              <ul className="space-y-3">
                {visionKeys.map((key, i) => (
                  <motion.li
                    key={key}
                    variants={fadeUp}
                    initial="hidden"
                    animate={missionInView ? "visible" : "hidden"}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                    className="flex items-start gap-3 text-sm text-secondary-foreground/80"
                  >
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                    {t(key)}
                  </motion.li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-secondary-foreground/50 italic">{t("mv.visionFootnote")}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="py-24 md:py-32 bg-muted/30" ref={valuesRef}>
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            animate={valuesInView ? "visible" : "hidden"}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
              {t("values.tag")}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
              {t("values.headline")}
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
              {t("values.subheadline")}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {valueKeys.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                initial="hidden"
                animate={valuesInView ? "visible" : "hidden"}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-background border border-border rounded-sm p-6 group hover:border-primary/40 hover:shadow-sm transition-all duration-300"
              >
                <div className="w-8 h-1 bg-primary rounded-full mb-4 group-hover:w-12 transition-all duration-300" />
                <h3 className="text-base font-serif font-bold text-foreground mb-2">{t(v.title)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(v.desc)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
