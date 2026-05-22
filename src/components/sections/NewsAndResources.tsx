import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, BookOpen, FileText, Newspaper } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const newsItems = [
  {
    tag: "Success Story",
    date: "April 2025",
    title: "Workers at Three Factories Win Fair Wage Negotiations",
    excerpt: "GWWA members at three major garment factories in Dhaka secured a 22% wage increase after months of collective bargaining and advocacy.",
    color: "bg-primary/10 text-primary",
  },
  {
    tag: "Campaign",
    date: "March 2025",
    title: "16 Days of Activism: Standing Against Gender-Based Violence",
    excerpt: "GWWA joined the global 16 Days of Activism campaign, organizing candlelight vigils, awareness sessions, and open discussions in factories across the industrial zones.",
    color: "bg-accent/15 text-accent-foreground",
  },
  {
    tag: "Announcement",
    date: "February 2025",
    title: "GWWA Presents at National Labor Policy Forum",
    excerpt: "Our executive committee presented a charter of demands to policymakers at the National Labor Policy Forum, advocating for simplified trade union registration and climate-resilient workplaces.",
    color: "bg-muted text-muted-foreground",
  },
];

const resources = [
  { icon: FileText, title: "Policy Briefs & Charters", desc: "Advocacy documents grounded in workers' realities" },
  { icon: BookOpen, title: "Awareness Toolkits", desc: "Easy-language materials on rights, health, and safety" },
  { icon: Newspaper, title: "Digital Content", desc: "Videos and visuals to share workers' messages" },
];

export function NewsAndResources() {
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
            Stay Connected
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
            News &amp; Updates
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl text-sm">
            Real stories from our community — success, resilience, and the ongoing fight for dignity and justice.
          </p>
        </motion.div>

        {/* News Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.title}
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
                    {item.tag}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item.excerpt}</p>
                <button
                  data-testid={`news-read-more-${i}`}
                  className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary hover:gap-2.5 transition-all"
                >
                  Read more <ArrowRight size={12} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Resources */}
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
                Knowledge is Power
              </span>
              <h3 className="text-3xl font-serif font-bold mb-4">Resources</h3>
              <p className="text-secondary-foreground/70 text-sm leading-relaxed">
                We make sure workers and communities can access simple, clear information about their rights, safety, and opportunities for a better future.
              </p>
            </div>
            <div className="space-y-5">
              {resources.map((resource, i) => (
                <div key={resource.title} className="flex items-start gap-4 group">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors mt-0.5">
                    <resource.icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-secondary-foreground mb-0.5">{resource.title}</h4>
                    <p className="text-xs text-secondary-foreground/60">{resource.desc}</p>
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
