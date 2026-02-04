import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
} from "lucide-react";
import { motion } from "framer-motion";

/**
 * Dua Hearing Foundation — Footer (Aligned with new IA)
 * - Top-level IA: About / Research / Hearing / News / How to Help
 * - Paraphrased, original copy
 * - Justified paragraph text
 * - Consistent, non-overlapping buttons (responsive)
 */

export default function Footer() {
  const fadeUp = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <footer className="text-slate-100 bg-slate-950 border-t border-white/10">
      {/* Brand gradient stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      <div className="container-padded py-10 sm:py-12">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Foundation Info */}
          <motion.div {...fadeUp}>
            <h3 className="text-lg sm:text-xl font-bold">Dua Hearing Foundation</h3>
            <p
              className="text-slate-300 mt-3 leading-relaxed text-sm"
              style={{ textAlign: "justify" }}
            >
              We advance hearing health through research, education, and prevention so more
              people can keep listening for life.
            </p>

            {/* Primary actions: Donate / Subscribe */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:gap-3 gap-2">
              <Link
                to="/donate"
                className="btn-brand focus-ring justify-center min-w-[140px]"
                aria-label="Donate to support"
              >
                Donate
              </Link>
              <Link
                to="/subscribe"
                className="btn-outline-brand focus-ring justify-center min-w-[140px]"
                aria-label="Subscribe for updates"
              >
                Subscribe
              </Link>
            </div>
          </motion.div>

          {/* Explore (top-level IA, no 'Home') */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
          >
            <h4 className="text-lg font-semibold">Explore</h4>
            <ul className="mt-4 space-y-3">
              {[
                { to: "/about", label: "About" },
                { to: "/research", label: "Research" },
                { to: "/resources", label: "Hearing" }, // Resources → Hearing
                { to: "/news", label: "News" },
                { to: "/how-to-help", label: "How to Help" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    className="link text-slate-300 hover:text-white text-sm sm:text-base"
                    to={item.to}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Get Involved */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold">Get Involved</h4>
            <ul className="mt-4 space-y-3">
              {[
                { to: "/how-to-help", label: "Ways to Help" },
                { to: "/donate", label: "Donate" },
                { to: "/subscribe", label: "Subscribe" },
                { to: "/appointment", label: "Book Appointment" },
                { to: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    className="link text-slate-300 hover:text-white text-sm sm:text-base"
                    to={item.to}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              {/* Hearing Aids shortcuts */}
              <li className="pt-2">
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  Hearing Aids
                </span>
                <ul className="mt-2 space-y-2">
                  {[
                    { to: "/hearing-aids", label: "Overview" },
                    { to: "/hearing-aids/faq", label: "FAQ" },
                    { to: "/hearing-aids/brands", label: "Brands" },
                    { to: "/hearing-aids/otc", label: "OTC Hearing Aids" },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        className="link text-slate-300 hover:text-white text-sm"
                        to={item.to}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
          >
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="mt-4 space-y-3 text-slate-300">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3" />
                <a
                  href="tel:+923001232863"
                  className="text-sm sm:text-base hover:text-white transition-colors"
                >
                  +92 300 123 2863
                </a>
              </div>
              <div className="flex items-center">
                <PhoneCall className="w-4 h-4 mr-3" />
                <a
                  href="tel:+920524343245"
                  className="text-sm sm:text-base hover:text-white transition-colors"
                >
                  0524343245
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3" />
                <a
                  href="mailto:care@duahearing.org"
                  className="text-sm sm:text-base hover:text-white transition-colors"
                >
                  care@duahearing.org
                </a>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/search/Shop+no+02+Main+PWD+Road+Near+London+Baker+Opposite+Sitara+Studio+Islamabad+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base leading-relaxed hover:text-white transition-colors"
                  style={{ textAlign: "justify" }}
                >
                  <div>Office UG-65 Rania Mall Bank Road</div>
                  <div>Saddar, Rawalpindi</div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
          className="mt-8 sm:mt-10 pt-6 border-t border-white/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-slate-400 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Dua Hearing Foundation. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/hearingclinic.isb?igsh=MnVkYWN6YTc2M2U5&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors link-underline-hover"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.tiktok.com/@hearingclinic7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors link-underline-hover"
              aria-label="TikTok"
              title="TikTok"
            >
              {/* TikTok icon */}
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/1DFDtXfrVN/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors link-underline-hover"
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          <p className="text-slate-400 text-xs sm:text-sm text-center sm:text-right">
            Research‑driven care • Prevention & education
          </p>
        </motion.div>
      </div>
    </footer>
  );
}