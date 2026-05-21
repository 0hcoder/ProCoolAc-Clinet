import { motion } from "framer-motion";
import { Shield, Award, Wrench, Clock } from "lucide-react";

export default function Specialists() {
  const highlights = [
    {
      icon: <Award className="w-8 h-8 text-secondary" />,
      title: "Certified AC Experts",
      desc: "Licensed technicians with years of field experience in residential, commercial split and window systems.",
    },
    {
      icon: <Wrench className="w-8 h-8 text-secondary" />,
      title: "Precision Diagnostics",
      desc: "We diagnose and repair systems to manufacturer specifications, ensuring maximum energy savings and cooling performance.",
    },
    {
      icon: <Clock className="w-8 h-8 text-secondary" />,
      title: "Rapid Dispatch Network",
      desc: "Equipped with real-time dispatch systems, our technicians maintain a quick response time for any cooling emergency.",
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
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
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="about">
      <div className="text-center mb-16 space-y-4">
        <h2 className="font-headline text-3xl md:text-headline-lg font-bold text-black dark:text-white">
          Why Choose Pro Cool AC?
        </h2>
        <div className="w-20 h-1 bg-secondary mx-auto mb-4 rounded-full"></div>
        <p className="font-body text-on-surface-variant dark:text-slate-400 text-sm md:text-body-lg max-w-2xl mx-auto">
          Our certified, experienced team delivers high-quality air conditioning solutions across Delhi.
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {highlights.map((item, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="bg-white dark:bg-slate-900/60 border border-frost-gray dark:border-outline-variant/20 rounded-xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:border-secondary/20"
            whileHover={{ y: -5 }}
          >
            <div className="w-16 h-16 rounded-full bg-secondary-fixed/30 dark:bg-secondary-fixed/10 flex items-center justify-center mb-6">
              {item.icon}
            </div>
            <h3 className="font-headline text-lg font-bold text-on-background dark:text-white mb-3">
              {item.title}
            </h3>
            <p className="font-body text-on-surface-variant dark:text-slate-400 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
