import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";
import ClimateWidget from "./ClimateWidget";

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = [];
    const particleCount = 45;

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }

      reset() {
        this.x = -10;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1.5;
        this.speedX = Math.random() * 0.8 + 0.3;
        this.amplitude = Math.random() * 25 + 10;
        this.frequency = Math.random() * 0.008 + 0.003;
        this.phase = Math.random() * Math.PI * 2;
        this.opacity = Math.random() * 0.4 + 0.15;
      }

      update() {
        this.x += this.speedX;
        this.phase += this.frequency;
        this.yOffset = Math.sin(this.phase) * this.amplitude;

        if (this.x > width + 10) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y + this.yOffset, this.size, 0, Math.PI * 2);
        // Cool blue / cyan colors to represent cooling molecules
        ctx.fillStyle = `rgba(57, 184, 253, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
      // Distribute particles across the canvas initially
      particles[i].x = Math.random() * width;
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle background grid or ambient aura
      ctx.fillStyle = "rgba(19, 27, 46, 0.2)";
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative min-h-[720px] lg:min-h-[760px] flex items-center bg-primary-container overflow-hidden pt-12 md:pt-0">
      {/* HTML5 Canvas molecular airwave */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />

      {/* Hero Background Image with Parallax & Gradients */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1, opacity: 0.35 }}
          animate={{ scale: 1.02, opacity: 0.45 }}
          transition={{ duration: 15, ease: "easeOut" }}
          alt="Pro Cool AC Technician"
          className="w-full h-full object-cover select-none"
          src="https://lh3.googleusercontent.com/aida/ADBb0uhs53HIvUlWnDOd1nCaePxqxc422XHuDJ0JGA3w0RIKVYccRUpvO8me7oyavRUWW0jxz7giFGFr4nngltq8sX-bEuL7YLC9QO5XTnDxL-f55eBzIlb--B7dpeKuXrqMOTOaD-Ff4ZVdN2FTi5MkQX0xkTmQTcptsq6X9Y6uwexMPYCEu2NKW2uNxARCbrmciHoEkvYrQxEqsAHC9sgyyd0EdSc827PFXtcluGjIe-Zr-YsjVGxlogQbKkbc"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-primary-container/90 to-transparent"></div>
        {/* Animated Gradient Pulse Aura */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(0,101,145,0.2),transparent_50%)] animate-pulse duration-5000"></div>
      </div>

      <div className="relative z-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-gutter items-center w-full py-20 lg:py-24">
        <motion.div
          className="space-y-6 text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tagline Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-secondary-container/20 text-secondary-fixed-dim px-4 py-1.5 rounded-full border border-secondary-container/30 backdrop-blur-md"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <CheckCircle2 className="w-4 h-4 text-secondary-container" />
            <span className="font-mono text-xs uppercase tracking-widest">
              11 Years of Excellence
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-headline text-4xl md:text-5xl lg:text-headline-xl text-arctic-white leading-tight font-extrabold"
          >
            Fast &amp; Reliable <br />
            <span className="text-secondary-container relative inline-block">
              AC Repair
              <motion.span
                className="absolute left-0 bottom-1 h-[4px] bg-secondary-container/30 w-full rounded"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
              />
            </span>{" "}
            at <br />
            Your Doorstep
          </motion.h1>

          {/* Paragraph description */}
          <motion.p
            variants={itemVariants}
            className="font-body text-base md:text-body-lg text-outline-variant max-w-md leading-relaxed"
          >
            Expert HVAC solutions for residential and commercial spaces. Quick
            fixes, lasting comfort, and precision climate control.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.a
              href="#contact"
              className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-lg font-mono text-xs uppercase tracking-widest text-center hover:brightness-110 active:scale-95 shadow-lg shadow-secondary/20 block font-bold transition-all relative overflow-hidden group"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 20px rgba(57, 184, 253, 0.4)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Book Service</span>
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </motion.a>

            <motion.a
              href="tel:919318366402"
              className="bg-transparent border border-arctic-white text-arctic-white px-8 py-4 rounded-lg font-mono text-xs uppercase tracking-widest text-center hover:bg-arctic-white hover:text-primary-container active:scale-95 block transition-all"
              whileHover={{
                scale: 1.03,
                backgroundColor: "rgba(248, 250, 252, 0.1)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              Call Emergency
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: ClimateWidget with animated float */}
        <motion.div
          className="w-full flex justify-center lg:justify-end"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 70,
            damping: 15,
            delay: 0.4,
          }}
        >
          <motion.div
            className="w-full"
            animate={{ y: [0, -6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            }}
          >
            <ClimateWidget />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
