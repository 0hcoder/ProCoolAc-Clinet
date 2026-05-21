import { Wind, Mail, PhoneCall, Clock, ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-container text-white dark:bg-slate-950 w-full pt-16 pb-8 border-t border-frost-gray/10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Column 1: Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <img
              src="/favicon.svg"
              alt="Pro Cool AC Logo"
              className="w-7 h-7 rounded-md border border-secondary-container/20 animate-pulse"
            />
            <span className="font-headline text-xl font-extrabold text-white tracking-tight">
              Pro Cool <span className="text-secondary-container">AC</span>
            </span>
          </div>
          <p className="font-body text-outline-variant text-sm leading-relaxed max-w-xs">
            Pro Cool AC Repair and Service offers fast, affordable air conditioning repairs and maintenance across Delhi to keep your home cool all year.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-outline-variant hover:text-secondary-container hover:bg-white/10 transition-all duration-300"
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Link"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            <a
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-outline-variant hover:text-secondary-container hover:bg-white/10 transition-all duration-300"
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Link"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-outline-variant hover:text-secondary-container hover:bg-white/10 transition-all duration-300"
              href="mailto:Procoolacservice@gmail.com"
              aria-label="Email Link"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Links */}
        <div className="space-y-4">
          <h4 className="font-headline text-[18px] text-white font-bold mb-4">Quick Links</h4>
          <nav className="flex flex-col gap-2.5 text-sm font-medium">
            <a
              className="text-outline-variant hover:text-secondary-container hover:underline transition-all"
              href="#services"
            >
              Our Services
            </a>
            <a
              className="text-outline-variant hover:text-secondary-container hover:underline transition-all"
              href="#about"
            >
              About
            </a>
            <a
              className="text-outline-variant hover:text-secondary-container hover:underline transition-all"
              href="#contact"
            >
              Contact Us
            </a>
          </nav>
        </div>

        {/* Column 3: Contact */}
        <div className="space-y-4">
          <h4 className="font-headline text-[18px] text-white font-bold mb-4">Contact Info</h4>
          <ul className="flex flex-col gap-3 font-body text-outline-variant text-sm">
            <li className="flex items-start gap-3">
              <PhoneCall className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
              <div>
                <a href="tel:919318366402" className="hover:text-white transition-colors block">
                  +91 93183 66402
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
              <a
                href="mailto:Procoolacservice@gmail.com"
                className="hover:text-white transition-colors break-all"
              >
                Procoolacservice@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-secondary-container shrink-0 mt-0.5" />
              <span>Mon-Sat (Working 24 Hours)</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Location Map */}
        <div className="space-y-4">
          <h4 className="font-headline text-[18px] text-white font-bold mb-4">Location</h4>
          <div className="h-48 w-full rounded-lg overflow-hidden border border-outline-variant/10 shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d200.55984117250125!2d77.27581190946607!3d28.69367406235024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdd934f407df%3A0xbe1feb4ebe9204ab!2sPro%20Cool%20Ac%20Repair%20and%20Service!5e1!3m2!1sen!2sin!4v1779375584777!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pro Cool AC Map Location"
            />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 pt-8 border-t border-outline-variant/10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-outline-variant text-xs">
        <p>© 2026 Pro Cool AC Repair & Service. All Rights Reserved.</p>
        <div className="flex gap-6 font-medium">
          <a className="hover:text-secondary-fixed transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-secondary-fixed transition-colors" href="#">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
