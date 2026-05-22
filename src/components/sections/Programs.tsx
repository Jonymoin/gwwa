import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Scale, Users, BookOpen, HeartPulse, Gavel, TreePine, Home, ChevronDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const programs = [
  {
    number: "01",
    icon: Scale,
    title: "Worker Rights and Freedom of Association",
    subtitle: "For workers who want to organize and be heard.",
    description: "Help simplify trade union registration so it's easier for workers. Strengthen collective bargaining so we can negotiate better wages and conditions. Support workers to exercise their rights freely, without fear. Build strong, independent trade unions that truly represent us.",
  },
  {
    number: "02",
    icon: Users,
    title: "Women's Leadership and Gender Justice",
    subtitle: "For women workers, by women workers.",
    description: "Encourage and support women workers to take leadership roles in unions and GWWA. Fight against gender-based violence and harassment in factories. Demand equal opportunities for women in wages, promotions, and safety. Work to make workplaces safe and respectful for all.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Education and Awareness",
    subtitle: "Knowledge is power. We share what we learn.",
    description: "Raise awareness about workers' rights, health, and safety. Share information about vocational and technical training opportunities available through partners. Help workers access formal and informal education through others. Spread awareness among co-workers on the factory floor. Note: GWWA connects workers to training providers like Awaj — we do not run our own training programs.",
  },
  {
    number: "04",
    icon: HeartPulse,
    title: "Health and Safety",
    subtitle: "Because no worker should get hurt or sick on the job.",
    description: "Push for safe workplaces in every factory. Share information on disease prevention and healthy living. Support maternal and child health for workers' families. Help ensure a decent, safe work environment. Work to reduce accidents and protect workers from harm.",
  },
  {
    number: "05",
    icon: Gavel,
    title: "Social Protection and Legal Aid",
    subtitle: "When things go wrong, we stand with you.",
    description: "Help workers facing accidents, legal problems, or harassment get justice. Provide free legal advice where possible. Support rehabilitation for dismissed or injured workers. Help workers find new jobs after dismissal or injury. Fight to eliminate child labor and prevent violence against women and children.",
  },
  {
    number: "06",
    icon: TreePine,
    title: "Climate and Environmental Awareness",
    subtitle: "Climate change affects our jobs, our health, and our families.",
    description: "Educate workers about climate change and how it impacts our lives. Raise awareness about environmental issues in and around factories. Encourage sustainable practices and environmental protection. Bring climate issues into our advocacy with government and brands.",
  },
  {
    number: "07",
    icon: Home,
    title: "Social Development in Our Communities",
    subtitle: "We care for our families and communities, not just the factory floor.",
    description: "Support children, youth, elders, and people with disabilities in workers' families. Offer education, recreation, and welfare activities. Promote family planning and prevent violence against women and children. Organize cultural and recreational activities to strengthen community bonds.",
  },
];

export function Programs() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="programs" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase block mb-4">
            What We Do
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight max-w-xl">
              Programs &amp; Initiatives
            </h2>
            <p className="text-muted-foreground text-sm max-w-sm">
              Our programs come from workers' real needs — in factories and in our communities. We focus on advocacy, awareness, and support.
            </p>
          </div>
        </motion.div>

        <div className="space-y-3">
          {programs.map((program, i) => (
            <motion.div
              key={program.number}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="border border-border rounded-sm overflow-hidden"
            >
              <button
                data-testid={`program-toggle-${program.number}`}
                className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-muted/30 transition-colors group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-primary/60 w-8 flex-shrink-0">{program.number}</span>
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <program.icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-bold text-foreground">{program.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{program.subtitle}</p>
                  </div>
                </div>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-muted-foreground transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pl-[4.5rem] text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                      {program.description}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
