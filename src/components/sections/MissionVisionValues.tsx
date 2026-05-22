import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const values = [
  {
    title: "Respect",
    description: "We respect every worker equally, no matter race, religion, gender, caste, or job. Every person's dignity matters.",
  },
  {
    title: "Integrity & Transparency",
    description: "We act with honesty. Money and decisions are open and clear. No corruption, no hidden agendas.",
  },
  {
    title: "Responsibility & Accountability",
    description: "We take our work seriously. We are accountable to workers and to society for what we do and say.",
  },
  {
    title: "Service & Empathy",
    description: "We work with heart. We listen to workers' problems and try our best to help. We stand with the poor and vulnerable.",
  },
  {
    title: "Unity & Collaboration",
    description: "We stand together. Workers, leaders, employers, government, and partners — we build constructive relationships for change.",
  },
  {
    title: "Justice & Equity",
    description: "We fight against unfairness. We stand especially for women and children. We demand fair wages and decent work for all.",
  },
  {
    title: "Professionalism",
    description: "We do our work with care, skill, and discipline. We respect rules and take our responsibility seriously.",
  },
];

const visionPoints = [
  "Earns fair wages that support their family",
  "Works in safe, healthy workplaces",
  "Can freely join or form a union without fear",
  "Has equal opportunities, no matter gender or background",
  "Lives with dignity, safety, and no discrimination",
  "Can grow and develop their full potential",
];

export function MissionVisionValues() {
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
              Our Purpose
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
              Mission &amp; Vision
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={missionInView ? "visible" : "hidden"}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-sm p-8"
            >
              <div className="inline-block px-3 py-1 bg-primary/20 text-accent text-xs font-semibold uppercase tracking-widest rounded-sm mb-6">
                Our Mission
              </div>
              <p className="text-secondary-foreground/90 leading-relaxed mb-4">
                We are here to protect workers' rights, strengthen our collective voice, and promote dignity, safety, and justice for all garment workers in Bangladesh.
              </p>
              <p className="text-secondary-foreground/70 leading-relaxed text-sm">
                GWWA strives to be an independent, worker-led voice in the RMG sector, advocating and negotiating for better rights, better wages, better safety, and action on climate issues that affect our lives.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={missionInView ? "visible" : "hidden"}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-sm p-8"
            >
              <div className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold uppercase tracking-widest rounded-sm mb-6">
                Our Vision
              </div>
              <p className="text-secondary-foreground/80 leading-relaxed mb-6 text-sm">
                We dream of a future where every garment worker:
              </p>
              <ul className="space-y-3">
                {visionPoints.map((point, i) => (
                  <motion.li
                    key={point}
                    variants={fadeUp}
                    initial="hidden"
                    animate={missionInView ? "visible" : "hidden"}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                    className="flex items-start gap-3 text-sm text-secondary-foreground/80"
                  >
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />
                    {point}
                  </motion.li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-secondary-foreground/50 italic">
                This is not just a vision. This is what we are fighting for, together.
              </p>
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
              What Guides Us
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
              Our Values
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm">
              These values guide every one of us in GWWA — members, leaders, staff, and partners.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                initial="hidden"
                animate={valuesInView ? "visible" : "hidden"}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-background border border-border rounded-sm p-6 group hover:border-primary/40 hover:shadow-sm transition-all duration-300"
              >
                <div className="w-8 h-1 bg-primary rounded-full mb-4 group-hover:w-12 transition-all duration-300" />
                <h3 className="text-base font-serif font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
