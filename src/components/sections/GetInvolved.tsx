import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HardHat, HandHeart, Building, Heart, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const groupData = [
  {
    icon: HardHat,
    titleKey: "involved.g1.title",
    color: "border-primary bg-primary/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    pointKeys: ["involved.g1.p1", "involved.g1.p2", "involved.g1.p3", "involved.g1.p4"],
  },
  {
    icon: HandHeart,
    titleKey: "involved.g2.title",
    color: "border-border bg-background",
    iconBg: "bg-accent/10",
    iconColor: "text-accent-foreground",
    pointKeys: ["involved.g2.p1", "involved.g2.p2", "involved.g2.p3"],
  },
  {
    icon: Building,
    titleKey: "involved.g3.title",
    color: "border-border bg-background",
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
    pointKeys: ["involved.g3.p1", "involved.g3.p2", "involved.g3.p3"],
  },
  {
    icon: Heart,
    titleKey: "involved.g4.title",
    color: "border-border bg-background",
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
    pointKeys: ["involved.g4.p1", "involved.g4.p2", "involved.g4.p3"],
  },
];

export function GetInvolved() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="get-involved" className="py-24 md:py-32 bg-muted/20" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
            {t("involved.tag")}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-4">
            {t("involved.headline")}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            {t("involved.subheadline")}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {groupData.map((group, i) => (
            <motion.div
              key={group.titleKey}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`border rounded-sm p-6 flex flex-col h-full ${group.color} hover:shadow-md transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-full ${group.iconBg} flex items-center justify-center mb-5`}>
                <group.icon size={18} className={group.iconColor} />
              </div>
              <h3 className="text-base font-serif font-bold text-foreground mb-4">{t(group.titleKey)}</h3>
              <ul className="space-y-2 flex-1">
                {group.pointKeys.map((key) => (
                  <li key={key} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-primary" />
                    {t(key)}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="bg-primary text-primary-foreground rounded-sm p-10 md:p-14 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">{t("involved.cta.headline")}</h3>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-sm leading-relaxed">
            {t("involved.cta.desc")}
          </p>
          <button
            data-testid="button-donate-now"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-medium rounded-sm hover:bg-white/90 transition-all group shadow-lg"
          >
            {t("involved.cta.button")}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
