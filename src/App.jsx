import { motion } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBadges from "./components/TrustBadges";
import Services from "./components/Services";
import Specialists from "./components/Specialists";
import EmergencyBanner from "./components/EmergencyBanner";
import Testimonials from "./components/Testimonials";
import BookingWizard from "./components/BookingWizard";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen bg-arctic-white dark:bg-slate-950 text-on-background dark:text-white flex flex-col relative"
    >
      {/* Micro-interaction reading progress indicator */}
      <ScrollProgress />

      {/* Sticky Header navigation */}
      <Header />

      {/* Main content sections */}
      <main className="flex-grow pt-20">
        <Hero />
        <TrustBadges />
        <Services />
        <Specialists />
        <EmergencyBanner />
        <Testimonials />
        <BookingWizard />
      </main>

      {/* Structured Footer */}
      <Footer />

      {/* Fixed/Floating UI elements */}
      <BackToTop />
      <WhatsAppButton />
    </motion.div>
  );
}

export default App;
