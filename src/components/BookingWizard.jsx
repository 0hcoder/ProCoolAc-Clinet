import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  CheckCircle,
  MapPin,
  Phone,
  User,
  MessageSquare
} from "lucide-react";

export default function BookingWizard() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    issue: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, address, issue } = formData;
    
    const options = { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" };
    const requestTime = new Date().toLocaleString("en-IN", options);

    // Construct a beautifully formatted WhatsApp booking message
    const message = `*❄️ PRO COOL AC REPAIR & SERVICE - SERVICE BOOKING ❄️*\n` +
                    `──────────────────────\n` +
                    `👤 *Customer Name:* ${name}\n` +
                    `📞 *Contact Number:* ${phone}\n` +
                    `📍 *Service Location:* ${address}\n` +
                    `🔧 *Issue / Notes:* ${issue || "None specified"}\n` +
                    `──────────────────────\n` +
                    `📅 *Submitted On:* ${requestTime}\n` +
                    `🛡️ _Requesting Expert Diagnostics_`;
    
    // Encode message
    const encodedText = encodeURIComponent(message);
    const url = `https://wa.me/919999999999?text=${encodedText}`;
    
    setWhatsappUrl(url);
    setIsSubmitted(true);
    
    // Open in a new tab
    window.open(url, "_blank");
  };

  const handleReset = () => {
    setFormData({ name: "", phone: "", address: "", issue: "" });
    setIsSubmitted(false);
    setWhatsappUrl("");
  };

  return (
    <section className="py-24 bg-surface-container dark:bg-slate-900 border-t border-b border-frost-gray dark:border-outline-variant/20 px-margin-mobile md:px-margin-desktop" id="contact">
      <div className="max-w-container-max mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-3xl md:text-headline-lg font-bold text-black dark:text-white">
            Contact Us &amp; Booking
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-4 rounded-full"></div>
          <p className="font-body text-on-surface-variant dark:text-slate-400 text-sm md:text-body-lg max-w-2xl mx-auto">
            Ready to experience elite climate comfort? Fill out the details below to instantly dispatch a NATE-certified specialist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          
          {/* Left Side: Premium Contact Form */}
          <div className="bg-white dark:bg-slate-950 border border-frost-gray dark:border-outline-variant/20 rounded-2xl p-6 sm:p-10 shadow-lg relative min-h-[500px] flex flex-col justify-between">
            {!isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-headline text-2xl font-bold text-black dark:text-white mb-2">
                    Schedule Your Calibration
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant dark:text-slate-400">
                    Fill in your details below to instantly connect with our NATE-certified engineers via WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full border border-frost-gray dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg pl-11 pr-3 py-3 text-sm focus:border-secondary dark:focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition dark:text-white"
                          placeholder="Rahul Sharma"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                        Direct Contact Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full border border-frost-gray dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg pl-11 pr-3 py-3 text-sm focus:border-secondary dark:focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition dark:text-white"
                          placeholder="+91 99999 99999"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      Deployment Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                      <input
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full border border-frost-gray dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg pl-11 pr-3 py-3 text-sm focus:border-secondary dark:focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition dark:text-white"
                        placeholder="Delhi NCR, India"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      Diagnostic Notes / Symptom Description
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-5 w-4.5 h-4.5 text-slate-400" />
                      <textarea
                        value={formData.issue}
                        onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                        className="w-full border border-frost-gray dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg pl-11 pr-3 py-3 text-sm focus:border-secondary dark:focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition dark:text-white"
                        rows="4"
                        placeholder="Describe the issue (e.g. AC not cooling, weird noise, leaking water)..."
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#25D366] text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-[#25D366]/20 hover:shadow-xl hover:shadow-[#25D366]/30 flex items-center justify-center gap-3 cursor-pointer transition-all duration-300"
                    >
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.522-2.961-2.638-.087-.117-.708-.941-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.231.001.332.005c.109.004.258-.041.404.311.159.389.542 1.32.59 1.417.048.097.081.21.014.341-.067.13-.101.21-.201.325-.1.116-.21.259-.3.348-.098.097-.2.203-.086.401.115.197.511.844 1.102 1.368.759.673 1.398.881 1.597.98.199.099.317.081.436-.057.118-.138.513-.598.65-.805.137-.206.275-.173.463-.103.188.07.119.562 1.684 1.339.141.07.235.105.342.274.107.17.107.747-.037 1.152z"></path>
                      </svg>
                      CONNECT ON WHATSAPP
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-12 space-y-6 flex flex-col justify-center items-center my-auto"
              >
                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100 dark:border-emerald-900/50">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2 max-w-md">
                  <h4 className="font-headline text-2xl font-bold text-on-background dark:text-white">
                    Redirecting to WhatsApp...
                  </h4>
                  <p className="font-body text-sm text-on-surface-variant dark:text-slate-400">
                    Your inquiry details have been formatted. Click the button below if WhatsApp did not open automatically.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full justify-center max-w-sm">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer transition text-sm flex-1 animate-pulse"
                  >
                    Send Message Again
                  </a>
                  <button
                    onClick={handleReset}
                    className="border border-frost-gray dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-on-surface-variant dark:text-slate-300 font-bold py-3 px-6 rounded-lg transition text-sm flex-1 cursor-pointer"
                  >
                    Go Back
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Side: Sidebar Guarantee & Metrics Panels */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="bg-white dark:bg-slate-950 border border-frost-gray dark:border-outline-variant/20 rounded-2xl p-8 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
              <CheckCircle className="w-7 h-7 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-headline text-base font-bold text-on-background dark:text-white">
                  100% Precision Calibration
                </h4>
                <p className="font-body text-xs text-on-surface-variant dark:text-slate-400 leading-relaxed">
                  We calibrate HVAC units strictly to factory thermodynamic specs. If cooling margins vary by &gt; 0.5°F, we return free of charge.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-950 border border-frost-gray dark:border-outline-variant/20 rounded-2xl p-8 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
              <Clock className="w-7 h-7 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-headline text-base font-bold text-on-background dark:text-white">
                  Elite Rapid Response Metrics
                </h4>
                <p className="font-body text-xs text-on-surface-variant dark:text-slate-400 leading-relaxed">
                  With real-time GPS fleet tracking, our certified engineers maintain an average on-scene time of 32 minutes for critical calls.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-950 border border-frost-gray dark:border-outline-variant/20 rounded-2xl p-8 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
              <Shield className="w-7 h-7 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-headline text-base font-bold text-on-background dark:text-white">
                  NATE Certified Climate Masters
                </h4>
                <p className="font-body text-xs text-on-surface-variant dark:text-slate-400 leading-relaxed">
                  Every technician in our network holds master certifications from North American Technical Excellence (NATE) and undergoes thorough screening.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
