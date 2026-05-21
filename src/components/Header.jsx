import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Wind } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { id: "home", label: "Home", href: "#" },
    { id: "services", label: "Services", href: "#services" },
    { id: "about", label: "About", href: "#about" },
    { id: "contact", label: "Contact Us", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    // Active Section Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -35% 0px", // wider range to reliably trigger active section
      threshold: 0.05,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id || "home");
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Track sections in order
    const sections = ["services", "about", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Special check for Home/top of page and Contact/bottom of page
    const handleActiveEdgeCases = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollPosition < 150) {
        setActiveSection("home");
      } else if (windowHeight + scrollPosition >= docHeight - 120) {
        setActiveSection("contact");
      }
    };
    window.addEventListener("scroll", handleActiveEdgeCases);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleActiveEdgeCases);
      observer.disconnect();
    };
  }, []);

  const handleNavLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileOpen(false);
    
    const targetId = href.replace("#", "");
    
    setTimeout(() => {
      if (!targetId || targetId === "") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 150);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "h-16 bg-white/95 dark:bg-primary-container/95 shadow-md border-frost-gray/50 dark:border-outline-variant/30 backdrop-blur-xl"
          : "h-20 bg-white/95 dark:bg-primary-container/95 shadow-sm border-frost-gray/50 dark:border-outline-variant/30 backdrop-blur-xl"
      }`}
    >
      <div className="flex justify-between items-center h-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <img
              src="/favicon.svg"
              alt="Pro Cool AC Logo"
              className="w-8 h-8 rounded-lg shadow-sm border border-secondary/10 group-hover:scale-105 transition-transform duration-300"
            />
          </motion.div>
          <span className="font-headline text-lg md:text-headline-md font-extrabold text-black dark:text-white tracking-tight">
            Pro Cool <span className="text-secondary">AC</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 h-full">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className={`relative font-semibold text-sm transition-colors duration-300 h-full flex items-center cursor-pointer ${
                  isActive
                    ? "text-secondary dark:text-secondary-fixed-dim font-bold"
                    : "text-black/75 dark:text-white/80 hover:text-secondary dark:hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-secondary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <a
            className="hidden lg:flex items-center gap-2 font-label-sm text-xs font-bold text-secondary bg-secondary-fixed px-5 py-2.5 rounded-full hover:bg-secondary hover:text-white border border-secondary/20 transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
            href="tel:919318366402"
          >
            <Phone className="w-4 h-4" />
            EMERGENCY CALL
          </a>
          
          <button
            className="md:hidden p-2 text-on-surface-variant dark:text-white hover:text-secondary transition-colors cursor-pointer"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drop-down menu with AnimatePresence */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden w-full bg-white dark:bg-primary-container border-b border-frost-gray dark:border-outline-variant px-margin-mobile py-6 flex flex-col gap-4 shadow-xl overflow-hidden"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className={`py-2 border-b border-frost-gray/30 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-secondary dark:text-secondary-fixed-dim font-bold"
                      : "text-black/85 dark:text-white/80 hover:text-secondary dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              className="flex items-center justify-center gap-2 font-label-sm text-xs font-bold text-secondary bg-secondary-fixed py-3 rounded-lg mt-2 border border-secondary/20 hover:bg-secondary hover:text-white transition-all cursor-pointer"
              href="tel:919318366402"
            >
              <Phone className="w-4 h-4" />
              EMERGENCY CALL
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
