import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function Contact() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
      toast({ title: t("contact.toastTitle"), description: t("contact.toastDesc") });
    }, 800);
  };

  const contacts = [
    { icon: Mail, labelKey: "contact.email", lines: ["gwwapresident@org.bd", "gwwasecretary@org.bd"] },
    { icon: Phone, labelKey: "contact.phone", lines: ["+8801817425045", "+8801619631624"] },
    { icon: MapPin, labelKey: "contact.office", lines: ["Rasulbagh, Mohakhali", "Dhaka, Bangladesh"] },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
            {t("contact.tag")}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
            {t("contact.headline")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl text-sm">{t("contact.subheadline")}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            {contacts.map((contact) => (
              <div key={contact.labelKey} className="flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                  <contact.icon size={17} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5">
                    {t(contact.labelKey)}
                  </h4>
                  {contact.lines.map((line) => (
                    <p key={line} className="text-sm text-foreground">{line}</p>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-6 border-t border-border">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                {t("contact.social")}
              </h4>
              <p className="text-sm text-muted-foreground">{t("contact.socialDesc")}</p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                  {t("contact.name")}
                </label>
                <input
                  id="contact-name"
                  data-testid="input-contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  placeholder={t("contact.namePlaceholder")}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                  {t("contact.emailLabel")}
                </label>
                <input
                  id="contact-email"
                  data-testid="input-contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  placeholder={t("contact.emailPlaceholder")}
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                  {t("contact.message")}
                </label>
                <textarea
                  id="contact-message"
                  data-testid="input-contact-message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                  placeholder={t("contact.messagePlaceholder")}
                />
              </div>
              <button
                data-testid="button-contact-submit"
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed group"
              >
                {loading ? t("contact.sending") : (
                  <>
                    {t("contact.send")}
                    <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
