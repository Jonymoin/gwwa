import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Megaphone, Globe, MessageSquare, Building2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const issues = [
  { number: "1", title: "Simplifying trade union registration" },
  { number: "2", title: "Ensuring fair wages" },
  { number: "3", title: "Eliminating child labor" },
  { number: "4", title: "Ending gender-based violence" },
  { number: "5", title: "Preparing for climate crisis impacts on workers" },
];

const methods = [
  {
    icon: FileText,
    title: "Research & Policy",
    description: "Prepare policy briefs, research, and charters of demand based on workers' realities.",
  },
  {
    icon: Megaphone,
    title: "Campaigns",
    description: "Run advocacy campaigns to build public support and push for meaningful change.",
  },
  {
    icon: Building2,
    title: "Factory Advocacy",
    description: "Advocate directly with factory management to improve wages, safety, and working conditions.",
  },
  {
    icon: MessageSquare,
    title: "Stakeholder Dialogue",
    description: "Talk regularly with government, employers, brands, and NGOs to advance workers' interests.",
  },
  {
    icon: Globe,
    title: "National & International",
    description: "Speak at national and international events and share updates via website and social media.",
  },
];

export function Advocacy() {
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
            Our Voice
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight max-w-2xl">
            Advocacy &amp; Policy
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl text-sm leading-relaxed">
            Advocacy is the heart of our work. Our voices must be heard where decisions are made — in factories, in government offices, and at the tables of brands and buyers. Our advocacy is by workers, for workers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Priority Issues */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">Five Priority Issues</h3>
            <p className="text-sm text-muted-foreground mb-8">
              Developed together with workers in a consultative workshop.
            </p>
            <div className="space-y-4">
              {issues.map((issue, i) => (
                <motion.div
                  key={issue.number}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-5 p-4 bg-background border border-border rounded-sm group hover:border-primary/40 hover:shadow-sm transition-all duration-300"
                >
                  <span className="text-2xl font-serif font-bold text-primary/30 w-8 text-center flex-shrink-0 group-hover:text-primary/60 transition-colors">
                    {issue.number}
                  </span>
                  <p className="text-sm font-medium text-foreground">{issue.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* How We Advocate */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-xl font-serif font-bold text-foreground mb-2">How We Advocate</h3>
            <p className="text-sm text-muted-foreground mb-8">
              Identify real problems workers face and understand their root causes.
            </p>
            <div className="space-y-5">
              {methods.map((method, i) => (
                <motion.div
                  key={method.title}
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
                    <h4 className="text-sm font-semibold text-foreground mb-1">{method.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{method.description}</p>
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
