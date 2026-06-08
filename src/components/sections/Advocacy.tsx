import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Megaphone, Globe, MessageSquare, Building2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const issueKeys = [
  "advocacy.issue1", "advocacy.issue2", "advocacy.issue3",
  "advocacy.issue4", "advocacy.issue5",
];

const methodData = [
  { icon: FileText, titleKey: "advocacy.m1.title", descKey: "advocacy.m1.desc" },
  { icon: Megaphone, titleKey: "advocacy.m2.title", descKey: "advocacy.m2.desc" },
  { icon: Building2, titleKey: "advocacy.m3.title", descKey: "advocacy.m3.desc" },
  { icon: MessageSquare, titleKey: "advocacy.m4.title", descKey: "advocacy.m4.desc" },
  { icon: Globe, titleKey: "advocacy.m5.title", descKey: "advocacy.m5.desc" },
];

export function Advocacy() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="advocacy" className="py-24 md:py-32 bg-muted/20" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
            {t("advocacy.tag")}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight max-w-2xl">
            {t("advocacy.headline")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl text-sm leading-relaxed">
            {t("advocacy.subheadline")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">{t("advocacy.issues.title")}</h3>
            <p className="text-sm text-muted-foreground mb-8">{t("advocacy.issues.subtitle")}</p>
            <div className="space-y-4">
              {issueKeys.map((key, i) => (
                <motion.div
                  key={key}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-5 p-4 bg-background border border-border rounded-sm group hover:border-primary/40 hover:shadow-sm transition-all duration-300"
                >
                  <span className="text-2xl font-serif font-bold text-primary/30 w-8 text-center flex-shrink-0 group-hover:text-primary/60 transition-colors">
                    {i + 1}
                  </span>
                  <p className="text-sm font-medium text-foreground">{t(key)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">{t("advocacy.how.title")}</h3>
            <p className="text-sm text-muted-foreground mb-8">{t("advocacy.how.subtitle")}</p>
            <div className="space-y-5">
              {methodData.map((method, i) => (
                <motion.div
                  key={method.titleKey}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mt-0.5 group-hover:bg-primary/20 transition-colors">
                    <method.icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">{t(method.titleKey)}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{t(method.descKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
