import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scale, Shield, Users, HeartHandshake, TreePine, Baby } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const pillars = [
  { icon: Scale, title: "Fair wages for every worker" },
  { icon: Shield, title: "Safe factories where no one gets hurt" },
  { icon: Users, title: "Freedom to organize and form trade unions" },
  { icon: HeartHandshake, title: "Stronger unions that truly represent workers" },
  { icon: HeartHandshake, title: "Women's leadership and an end to harassment" },
  { icon: TreePine, title: "Climate justice for workers" },
  { icon: Baby, title: "Support for workers' children, elders, and people with disabilities" },
];

const stats = [
  { value: "200+", label: "Factories represented" },
  { value: "360", label: "Workers & union reps" },
  { value: "80%", label: "Women-led membership" },
  { value: "2023", label: "Founded" },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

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
              About GWWA
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              GWWA is our collective voice.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
              <p>
                The Garment Workers Welfare Association (GWWA) is more than an organization — it is a vision, a dream, and a commitment to justice for workers. Established in 2023 as a grassroots initiative by garment workers and labor leaders, GWWA received its official registration in 2024, giving it the freedom to work as an independent body.
              </p>
              <p>
                GWWA brings together workers from different factories, unions, and committees under one collective platform. The organization is guided by a democratically elected, women-led Executive Committee and supported by a strong membership base of garment workers across Bangladesh's garment industrial areas.
              </p>
              <p>
                Founded on the belief that workers are not just contributors to the economy but are entitled to live dignified and empowered lives, GWWA works at the intersection of economic justice, human rights, and social development.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-primary pl-4">
                  <div className="text-3xl font-serif font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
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
              <h3 className="text-xl font-serif font-bold text-foreground mb-6">What We Stand For</h3>
              <div className="space-y-4">
                {pillars.map((pillar, i) => (
                  <motion.div
                    key={pillar.title}
                    variants={fadeUp}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <pillar.icon size={15} className="text-primary" />
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed pt-1.5">{pillar.title}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm italic text-muted-foreground">
                  "GWWA is not just an organization. It is our shared dream for a just and dignified life."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
