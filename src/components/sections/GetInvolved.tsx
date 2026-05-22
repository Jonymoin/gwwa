import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { HardHat, HandHeart, Building, Heart, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const groups = [
  {
    icon: HardHat,
    audience: "For Workers",
    color: "border-primary bg-primary/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    points: [
      "Become a member of GWWA",
      "Strengthen our collective voice for rights and justice",
      "Join awareness programs, workshops, and advocacy actions",
      "Share your story and your needs with us",
    ],
  },
  {
    icon: HandHeart,
    audience: "For Individuals",
    color: "border-border bg-background",
    iconBg: "bg-accent/10",
    iconColor: "text-accent-foreground",
    points: [
      "Volunteer your time, skills, and energy",
      "Support our awareness programs and advocacy",
      "Help spread the word among workers and communities",
    ],
  },
  {
    icon: Building,
    audience: "For Organizations",
    color: "border-border bg-background",
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
    points: [
      "Partner with GWWA to reach more workers",
      "Collaborate on advocacy campaigns and research",
      "Support our emergency services and worker welfare",
    ],
  },
  {
    icon: Heart,
    audience: "For Donors",
    color: "border-border bg-background",
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
    points: [
      "Donate to keep our programs and emergency support alive",
      "Every contribution helps workers live with dignity",
      "Support rights and justice for garment workers",
    ],
  },
];

export function GetInvolved() {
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
            Join the Movement
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight mb-4">
            Get Involved
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            GWWA lives because workers and supporters like you are part of it. This is our movement.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {groups.map((group, i) => (
            <motion.div
              key={group.audience}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`border rounded-sm p-6 flex flex-col h-full ${group.color} hover:shadow-md transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-full ${group.iconBg} flex items-center justify-center mb-5`}>
                <group.icon size={18} className={group.iconColor} />
              </div>
              <h3 className="text-base font-serif font-bold text-foreground mb-4">{group.audience}</h3>
              <ul className="space-y-2 flex-1">
                {group.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Donate CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="bg-primary text-primary-foreground rounded-sm p-10 md:p-14 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Stand With Us</h3>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-sm leading-relaxed">
            Your donation, time, and partnership help us expand awareness programs, provide emergency support when workers are in crisis, and strengthen advocacy at factory, national, and international levels. Together, we can ensure that every garment worker receives the dignity, rights, and justice they deserve.
          </p>
          <button
            data-testid="button-donate-now"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-medium rounded-sm hover:bg-white/90 transition-all group shadow-lg"
          >
            Donate Now
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
