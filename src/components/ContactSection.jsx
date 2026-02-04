import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Search } from "lucide-react";

const ContactSection = () => {
  const fadeUp = {
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* Animated decorative glows (violet / teal) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          aria-hidden
          className="absolute -top-24 right-[-10%] h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-primary), transparent 60%)", opacity: 0.40 }}
          animate={{ y: [0, -10, 0], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-10%] left-[-10%] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 65%)", opacity: 0.40 }}
          animate={{ y: [0, 12, 0], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
      </div>

      <div className="container-padded">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get in touch
          </h2>
          <p className="text-slate-300 mt-3">
            We’re here to help with research updates, prevention guidance, and care questions—so you can keep listening for life.
          </p>
        </motion.div>

        {/* Contact cards (responsive) */}
        <div className="mt-8 grid gap-6 sm:gap-8 md:grid-cols-3">
          {/* Call */}
          <motion.a
            {...fadeUp}
            href="tel:+923042232843"
            className="card p-6 brand-border-hover flex items-start gap-4 hover:shadow-brand transition-shadow"
          >
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] grid place-items-center shadow-teal shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Call us</h3>
              <p className="text-slate-300 text-sm mt-1">Islamabad office</p>
              <p className="mt-1 text-white/90 font-medium">+92 304 223 2843</p>
            </div>
          </motion.a>

          {/* Email */}
          <motion.a
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
            href="mailto:care@duahearing.org"
            className="card p-6 brand-border-hover flex items-start gap-4 hover:shadow-brand transition-shadow"
          >
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] grid place-items-center shadow-teal shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Email</h3>
              <p className="text-slate-300 text-sm mt-1">We respond within 1–2 business days</p>
              <p className="mt-1 text-white/90 font-medium">care@duahearing.org</p>
            </div>
          </motion.a>

          {/* Location */}
          <motion.a
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            href="https://www.google.com/maps/search/Shop+no+02+Main+PWD+Road+Near+London+Baker+Opposite+Sitara+Studio+Islamabad+Pakistan"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-6 brand-border-hover flex items-start gap-4 hover:shadow-brand transition-shadow"
          >
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] grid place-items-center shadow-teal shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Visit</h3>
              <p className="text-slate-300 text-sm mt-1">Islamabad, Pakistan</p>
              <div className="mt-1 text-white/90 font-medium">
                <div>Shop no. 02, Main PWD Road</div>
                <div>Near London Baker</div>
                <div>Opp. Sitara Studio</div>
              </div>
            </div>
          </motion.a>
        </div>

        {/* Search (accessible + responsive) */}
        <motion.form
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="mt-10 flex items-stretch justify-center"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="site-search" className="sr-only">
            Search resources, services, or FAQs
          </label>
          <input
            id="site-search"
            type="search"
            placeholder="Search resources, services, or FAQs…"
            className="w-full max-w-xl bg-slate-900 border border-white/10 rounded-l-md px-4 py-2.5 text-slate-100 placeholder-slate-500 focus-ring"
          />
          <button type="submit" className="btn-brand rounded-l-none">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;