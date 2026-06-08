import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, BookOpen, FileText, Newspaper } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const newsData = [
  { tagKey: "news.n1.tag", dateKey: "news.n1.date", titleKey: "news.n1.title", excerptKey: "news.n1.excerpt", color: "bg-primary/10 text-primary" },
  { tagKey: "news.n2.tag", dateKey: "news.n2.date", titleKey: "news.n2.title", excerptKey: "news.n2.excerpt", color: "bg-accent/15 text-accent-foreground" },
  { tagKey: "news.n3.tag", dateKey: "news.n3.date", titleKey: "news.n3.title", excerptKey: "news.n3.excerpt", color: "bg-muted text-muted-foreground" },
];

const resourceData = [
  { icon: FileText, titleKey: "news.r1.title", descKey: "news.r1.desc" },
  { icon: BookOpen, titleKey: "news.r2.title", descKey: "news.r2.desc" },
  { icon: Newspaper, titleKey: "news.r3.title", descKey: "news.r3.desc" },
];

export function NewsAndResources() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="news" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
            {t("news.tag")}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
            {t("news.headline")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl text-sm">{t("news.subheadline")}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {newsData.map((item, i) => (
            <motion.article
              key={item.titleKey}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-testid={`news-card-${i}`}
              className="border border-border rounded-sm overflow-hidden group hover:border-primary/40 hover:shadow-md transition-all duration-300 flex flex-col bg-background"
            >
              <div className="bg-secondary/10 h-44 flex items-center justify-center">
                <div className="text-4xl font-serif font-bold text-secondary/20">GWWA</div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-sm ${item.color}`}>
                    {t(item.tagKey)}
                  </span>
                  <span className="text-xs text-muted-foreground">{t(item.dateKey)}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                  {t(item.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{t(item.excerptKey)}</p>
                <button
                  data-testid={`news-read-more-${i}`}
                  className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary hover:gap-2.5 transition-all"
                >
                  {t("news.readMore")} <ArrowRight size={12} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-secondary text-secondary-foreground rounded-sm p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-semibold tracking-widest text-accent uppercase block mb-3">
                {t("news.resources.tag")}
              </span>
              <h3 className="text-3xl font-serif font-bold mb-4">{t("news.resources.headline")}</h3>
              <p className="text-secondary-foreground/70 text-sm leading-relaxed">{t("news.resources.desc")}</p>
            </div>
            <div className="space-y-5">
              {resourceData.map((resource) => (
                <div key={resource.titleKey} className="flex items-start gap-4 group">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors mt-0.5">
                    <resource.icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-secondary-foreground mb-0.5">{t(resource.titleKey)}</h4>
                    <p className="text-xs text-secondary-foreground/60">{t(resource.descKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
