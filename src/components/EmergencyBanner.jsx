import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";

export default function EmergencyBanner() {
  return (
    <section className="bg-primary-container py-16 md:py-20 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
      {/* Decorative skewed backdrop line */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/15 skew-x-12 transform translate-x-20 z-0 pointer-events-none"></div>
      
      <motion.div
        className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center md:text-left space-y-2">
          <h2 className="font-headline text-2xl md:text-headline-lg font-bold text-arctic-white leading-tight">
            Heating or Cooling Emergency?
          </h2>
          <p className="font-body text-sm md:text-body-lg text-outline-variant">
            Our technicians are on standby 24/7. Don't wait for the morning.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:block text-right">
            <p className="font-mono text-secondary-fixed text-xs uppercase mb-1 tracking-wider">
              Direct Hotline
            </p>
            <p className="font-headline text-lg md:text-headline-md text-arctic-white font-extrabold">
              +91 99999 99999
            </p>
          </div>
          
          <motion.a
            className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-success-azure text-white shadow-2xl shadow-success-azure/40 group cursor-pointer"
            href="tel:919999999999"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
                repeatDelay: 2,
              }}
            >
              <PhoneCall className="w-6 h-6 md:w-8 md:h-8 group-hover:rotate-12 transition-transform duration-300" />
            </motion.div>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
