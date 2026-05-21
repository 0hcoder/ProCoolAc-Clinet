import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      initials: "PJ",
      name: "Palak Jaiswal",
      role: "2 months ago",
      stars: 5,
      comment:
        "I’ve been getting my AC serviced by this technician for the past few years, and I’m very satisfied with his work. He recently worked on our ACs, and the job was done very professionally and efficiently.",
    },
    {
      initials: "MF",
      name: "M.R Faruq",
      role: "2 months ago",
      stars: 5,
      comment:
        "I contacted Pro Cool AC Repair for AC repair and service at my home. I was facing cooling problem in my split AC and they responded very fast. The technician arrived on time and did complete checking including gas pressure, filter cleaning",
    },
    {
      initials: "VS",
      name: "vinay sharma",
      role: "2 months ago",
      stars: 5,
      comment:
        "it was great welcoming and best service provided by him",
    },
    {
      initials: "DA",
      name: "Dipin Aggarwal",
      role: "2 months ago",
      stars: 5,
      comment:
        "Good Service Best Price",
    },
    {
      initials: "NB",
      name: "Naresh Bhardwaj",
      role: "2 months ago",
      stars: 5,
      comment:
        "V good working",
    },
    {
      initials: "DS",
      name: "Dheeraj Singh",
      role: "2 hours ago",
      stars: 5,
      comment:
        "Very budget friendly",
    },
  ];

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Slider animation definitions
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const current = testimonials[index];

  return (
    <section className="py-24 bg-surface dark:bg-slate-950 px-margin-mobile md:px-margin-desktop overflow-hidden border-t border-b border-frost-gray/30 dark:border-outline-variant/10">
      <div className="max-w-container-max mx-auto relative">
        <h2 className="font-headline text-3xl md:text-headline-lg font-bold text-center text-black dark:text-white mb-12">
          What Our Clients Say
        </h2>

        {/* Carousel Window */}
        <div className="relative w-full max-w-2xl mx-auto min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full bg-white dark:bg-slate-900 border border-frost-gray dark:border-outline-variant/20 p-8 sm:p-10 rounded-2xl shadow-xl relative"
            >
              {/* Decorative Quote Icon */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-secondary-container/10 dark:text-secondary-fixed/5 pointer-events-none" />

              {/* Sequential pop-in Star Rating */}
              <div className="flex text-amber-500 mb-6 gap-0.5">
                {[...Array(current.stars)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 10,
                      delay: i * 0.08,
                    }}
                  >
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </motion.div>
                ))}
              </div>

              {/* Review Comment */}
              <p className="font-body text-on-surface-variant dark:text-slate-300 italic text-base md:text-lg mb-8 leading-relaxed">
                "{current.comment}"
              </p>

              {/* Reviewer Details */}
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-12 h-12 rounded-full bg-frost-gray dark:bg-slate-800 flex items-center justify-center text-secondary dark:text-secondary-fixed-dim font-bold text-sm select-none border border-frost-gray/50 dark:border-outline-variant/10 shadow-inner"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 350, damping: 10 }}
                >
                  {current.initials}
                </motion.div>
                <div>
                  <h4 className="font-headline text-base font-bold text-on-background dark:text-white">
                    {current.name}
                  </h4>
                  <p className="font-mono text-xs text-outline dark:text-slate-400 tracking-wider">
                    {current.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute top-1/2 -left-4 md:-left-16 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-frost-gray dark:border-outline-variant/20 flex items-center justify-center text-on-surface hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-md z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute top-1/2 -right-4 md:-right-16 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-frost-gray dark:border-outline-variant/20 flex items-center justify-center text-on-surface hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-md z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
        </div>

        {/* Carousel indicators dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > index ? 1 : -1);
                setIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === idx
                  ? "bg-secondary w-6"
                  : "bg-frost-gray dark:bg-slate-700 hover:bg-slate-400"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
