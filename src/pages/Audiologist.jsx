import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Microscope, Ear, Heart } from "lucide-react";
import audiologistBg from "../assets/audiologist-bg.jpg";

/**
 * Find Hearing Care (education-first)
 * - Neutral guidance: how to identify independent providers, questions to ask, prep checklist.
 * - No clinical CTAs (no appointments or service promises).
 * - Tailored for HHF-style education & prevention voice.
 *
 * Suggested route: /resources/find-care
 */

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Audiologist() {
  return (
    <section
      className="relative min-h-screen py-14 sm:py-18"
      style={{
        backgroundImage: `
          linear-gradient( to bottom, rgba(7,11,22,0.75), rgba(7,11,22,0.85) ),
          radial-gradient(60% 60% at 70% 0%, rgba(91,44,131,0.22) 0%, rgba(0,167,163,0.18) 40%, rgba(0,0,0,0) 70% ),
          url(${audiologistBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Decorative brand glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          aria-hidden
          className="absolute -top-24 right-[-10%] h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-primary), transparent 60%)", opacity: 0.35 }}
          animate={{ y: [0, -10, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-10%] left-[-10%] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 65%)", opacity: 0.35 }}
          animate={{ y: [0, 12, 0], opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
      </div>

      <div className="container-padded relative z-10">
        <motion.div
          {...fadeUp(0)}
          className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur p-6 sm:p-8 md:p-10 shadow-soft"
        >
          {/* Accent top stripe */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-full mb-6" />

          <motion.h1
            {...fadeUp(0.05)}
            className="text-center text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
          >
            Find Hearing Care (Independent Providers)
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="text-slate-300 text-base md:text-lg leading-relaxed max-w-readable mx-auto mt-4 text-center text-justify"
          >
            If you notice changes in hearing or persistent tinnitus, an independent provider can help
            clarify what is changing and discuss options. This page shares neutral guidance to prepare you
            for a productive visit. <span className="block text-slate-400 text-sm mt-2">Note: We are a research and
            education nonprofit; we do not provide clinical services.</span>
          </motion.p>

          {/* Three quick guidance cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            <motion.div {...fadeUp(0.15)} className="card p-6 brand-border-hover text-center">
              <div className="w-14 h-14 rounded-xl bg-[rgba(91,44,131,0.12)] mx-auto grid place-items-center">
                <Microscope className="w-7 h-7 text-[color:var(--brand-accent)]" />
              </div>
              <h3 className="text-lg font-semibold mt-4">What to expect</h3>
              <p className="text-slate-300 text-sm mt-2 text-justify">
                A typical visit may include history, otoscopy, and a calibrated hearing check to map degree
                and type. You can ask about repeatability, safe listening, and realistic outcomes.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="card p-6 brand-border-hover text-center">
              <div className="w-14 h-14 rounded-xl bg-[rgba(91,44,131,0.12)] mx-auto grid place-items-center">
                <Ear className="w-7 h-7 text-[color:var(--brand-accent)]" />
              </div>
              <h3 className="text-lg font-semibold mt-4">Questions to ask</h3>
              <p className="text-slate-300 text-sm mt-2 text-justify">
                Which tests will you run and why? How will results guide next steps? What are device
                tradeoffs for my routines? What follow up will help me adapt? Are there prevention tips I
                should adopt?
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.25)} className="card p-6 brand-border-hover text-center">
              <div className="w-14 h-14 rounded-xl bg-[rgba(91,44,131,0.12)] mx-auto grid place-items-center">
                <Heart className="w-7 h-7 text-[color:var(--brand-accent)]" />
              </div>
              <h3 className="text-lg font-semibold mt-4">Safety & fit</h3>
              <p className="text-slate-300 text-sm mt-2 text-justify">
                Ask about safe output levels, comfort, and how settings may be updated as needs change.
                If something feels unsafe or unclear, request an explanation or a second opinion.
              </p>
            </motion.div>
          </div>

          {/* How to find independent providers */}
          <motion.div {...fadeUp(0.3)} className="mt-10 rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
            <h2 className="text-xl md:text-2xl font-semibold">How to find independent providers</h2>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-slate-300">
              <li className="text-justify">
                Look for practices that publish what tests they perform, how they verify results, and how they
                support follow up learning.
              </li>
              <li className="text-justify">
                Ask how they handle communication goals, background noise concerns, and safer listening advice.
              </li>
              <li className="text-justify">
                If you have tinnitus, ask whether they discuss sleep and stress factors and share evidence‑based
                coping strategies.
              </li>
              <li className="text-justify">
                If medical signs are present (e.g., sudden change, pain, discharge), ask about referral pathways
                to an ENT or appropriate specialist.
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/resources/how-hearing-works" className="btn-outline-brand focus-ring">
                How hearing works
              </Link>
              <Link to="/resources/safe-listening" className="btn-brand focus-ring">
                Safe listening tips
              </Link>
            </div>
          </motion.div>

          {/* Prep checklist */}
          <motion.div {...fadeUp(0.35)} className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
            <h2 className="text-xl md:text-2xl font-semibold">Preparation checklist</h2>
            <div className="grid md:grid-cols-2 gap-4 mt-3">
              <div>
                <h3 className="font-semibold text-slate-200">Bring</h3>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-300">
                  <li>List of situations that feel challenging (groups, traffic, meetings).</li>
                  <li>Any past hearing results or relevant medical notes.</li>
                  <li>Headphones or devices you use often (for connectivity questions).</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-200">Discuss</h3>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-300">
                  <li>Noise exposure at work or hobbies and hearing protection habits.</li>
                  <li>Sleep, stress, and attention if tinnitus is part of your experience.</li>
                  <li>Budget and maintenance preferences (e.g., rechargeable vs. disposable).</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Neutral CTAs */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link to="/resources" className="btn-brand focus-ring justify-center">
              Explore education hub
            </Link>
            <Link to="/newsletter" className="btn-outline-brand focus-ring justify-center">
              Subscribe for updates
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}