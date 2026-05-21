import { motion } from "framer-motion";
import {
  Layers,
  Wrench,
  Gauge,
  CheckSquare,
  Columns,
  Factory,
  CheckCircle2,
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      icon: <Layers className="w-10 h-10 text-secondary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
      title: "AC Installation",
      description:
        "Professional setup for all leading brands ensuring maximum efficiency and energy savings.",
      bullets: ["LOAD CALCULATION", "WARRANTY PRESERVATION"],
    },
    {
      icon: <Wrench className="w-10 h-10 text-secondary group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />,
      title: "AC Repair",
      description:
        "Expert diagnosis and repair for non-cooling, water leakage, or noisy AC units.",
      bullets: ["ORIGINAL SPARES", "QUICK DIAGNOSIS"],
    },
    {
      icon: <Gauge className="w-10 h-10 text-secondary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
      title: "Gas Refill",
      description:
        "High-quality refrigerant top-up with leak detection for lasting performance.",
      bullets: ["PRESSURE TESTING", "ECO-FRIENDLY GAS"],
    },
    {
      icon: <CheckSquare className="w-10 h-10 text-secondary group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300" />,
      title: "Maintenance",
      description:
        "Comprehensive wet & dry servicing to prolong your unit's life and air quality.",
      bullets: ["FILTER CLEANING", "AMC PLANS"],
    },
    {
      icon: <Columns className="w-10 h-10 text-secondary group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />,
      title: "Split & Window AC",
      description:
        "Specialized repair and installation for all residential cooling models.",
      bullets: ["MULTI-BRAND EXPERTS", "NOISE REDUCTION"],
    },
    {
      icon: <Wrench className="w-10 h-10 text-secondary group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />,
      title: "AC Copper Piping",
      description:
        "High-grade copper piping installation and leak repair for split and window AC systems, ensuring zero refrigerant leakage.",
      bullets: ["PREMIUM GRADE COPPER", "LEAK-PROOF JOINTS"],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="services">
      <div className="text-center mb-16 space-y-4">
        <h2 className="font-headline text-3xl md:text-headline-lg font-bold text-black dark:text-white">
          Our Premium Services
        </h2>
        <div className="w-20 h-1 bg-secondary mx-auto mb-4 rounded-full"></div>
        <p className="font-body text-on-surface-variant dark:text-slate-400 text-sm md:text-body-lg max-w-2xl mx-auto">
          From residential split systems to complex industrial ventilation, we
          provide technical mastery in climate technology.
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {servicesList.map((service, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="group bg-white dark:bg-slate-900/60 p-8 rounded-xl border border-frost-gray dark:border-outline-variant/20 hover:border-secondary/30 transition-all duration-300 flex flex-col justify-between"
            whileHover={{
              y: -8,
              boxShadow: "0 20px 40px rgba(0, 101, 145, 0.06)",
            }}
          >
            <div>
              <div className="mb-6 inline-block p-3 rounded-lg bg-secondary-fixed/30 dark:bg-secondary-fixed/10">
                {service.icon}
              </div>
              <h3 className="font-headline text-xl md:text-headline-md font-bold text-on-background dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="font-body text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
            </div>
            
            <ul className="space-y-2 mt-auto">
              {service.bullets.map((bullet, bulletIdx) => (
                <li
                  key={bulletIdx}
                  className="flex items-center gap-2 font-mono text-[11px] font-semibold text-secondary dark:text-secondary-fixed-dim"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-secondary dark:text-secondary-container" />
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
