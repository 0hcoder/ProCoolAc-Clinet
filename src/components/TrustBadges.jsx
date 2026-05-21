import { motion } from "framer-motion";
import { Clock, ShieldCheck, Wrench } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: <Clock className="w-7 h-7 text-secondary" />,
      title: "24/7 Service",
      description: "Emergency support anytime",
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-secondary" />,
      title: "Certified Experts",
      description: "Trained professionals only",
    },
    {
      icon: <Wrench className="w-7 h-7 text-secondary" />,
      title: "Same Day Repair",
      description: "Quick turnaround guaranteed",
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
    <section className="relative z-20 -mt-10 mx-margin-mobile md:mx-margin-desktop">
      <motion.div
        className="bg-white dark:bg-slate-900 border border-frost-gray/50 dark:border-outline-variant/20 py-10 md:py-12 rounded-2xl shadow-xl max-w-container-max mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-gutter divide-y md:divide-y-0 md:divide-x divide-frost-gray dark:divide-outline-variant/30 px-6 md:px-12">
          {badges.map((badge, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`flex items-center gap-4 py-4 md:py-0 ${
                idx > 0 ? "pt-6 md:pt-0 md:pl-8 lg:pl-12" : "md:pr-4"
              }`}
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="w-14 h-14 rounded-full bg-secondary-fixed dark:bg-secondary-fixed/15 flex items-center justify-center shrink-0 shadow-inner">
                {badge.icon}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-headline text-[18px] font-bold text-on-background dark:text-white">
                  {badge.title}
                </h4>
                <p className="font-body text-on-surface-variant dark:text-slate-400 text-sm">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
