import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919318366402"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl z-50 group cursor-pointer"
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Background Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping -z-10"></span>

      {/* SVG Icon */}
      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.522-2.961-2.638-.087-.117-.708-.941-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.231.001.332.005c.109.004.258-.041.404.311.159.389.542 1.32.59 1.417.048.097.081.21.014.341-.067.13-.101.21-.201.325-.1.116-.21.259-.3.348-.098.097-.2.203-.086.401.115.197.511.844 1.102 1.368.759.673 1.398.881 1.597.98.199.099.317.081.436-.057.118-.138.513-.598.65-.805.137-.206.275-.173.463-.103.188.07.119.562 1.684 1.339.141.07.235.105.342.274.107.17.107.747-.037 1.152z"></path>
      </svg>

      {/* Floating Hover Label */}
      <span className="absolute right-full mr-4 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-frost-gray dark:border-slate-800 pointer-events-none select-none">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
