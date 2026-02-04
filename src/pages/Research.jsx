import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FlaskConical,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Target,
  Lightbulb,
  Users,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

/* ====== Hero image ====== */
/* ⬇️ Update this path to your actual hero image file */
import heroImage from "../assets/research-hero.jpg";

/* ——— Animation helpers ——— */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
});

const cardHover =
  "transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[rgba(0,0,0,0.20)]";

/* ——— Focus areas (copy is research-forward; no clinical services) ——— */
const researchAreas = [
  {
    title: "Hearing Loss Mechanisms",
    icon: Target,
    desc:
      "Exploring cellular and systems level changes that affect how we detect and process sound.",
  },
  {
    title: "Tinnitus Science",
    icon: Lightbulb,
    desc:
      "Investigating neural circuits and potential interventions to reduce tinnitus burden.",
  },
  {
    title: "Balance & Vestibular",
    icon: Users,
    desc:
      "Understanding vestibular pathways to improve diagnostics and rehabilitation research.",
  },
  {
    title: "Assistive Tech & AI",
    icon: Sparkles,
    desc:
      "Personalized decision support for devices and therapies powered by data informed methods.",
  },
];

export default function Research() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* ===================== HERO (full-bleed image cover) ===================== */}
      <section className="relative min-h-[70vh] md:min-h-[78vh] isolate overflow-hidden">
        {/* Full background image */}
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center center" }} /* tweak framing if needed */
          loading="eager"
          decoding="async"
        />

        {/* Brand wash overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(7,11,22,0.84), rgba(7,11,22,0.64)), radial-gradient(60% 60% at 70% 0%, rgba(26,102,171,0.22) 0%, rgba(214,40,40,0.16) 40%, rgba(0,0,0,0) 70%)",
          }}
        />

        {/* Ambient glows */}
        <motion.div
          aria-hidden
          className="absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-primary), transparent 60%)", opacity: 0.3 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 65%)", opacity: 0.3 }}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />

        {/* Hero content */}
        <div className="container-padded relative z-10 py-16 md:py-24">
          <motion.div {...fadeUp(0)} className="max-w-3xl">
            <div className="inline-flex items-center rounded-full px-5 py-2 mb-5 bg-white/10 border border-white/10">
              <FlaskConical className="w-5 h-5 mr-2" />
              <span className="text-sm font-semibold">Research</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Advancing hearing and balance science
            </h1>
            <p className="text-slate-200 mt-4 text-lg leading-relaxed text-justify">
              Our research program supports practical progress from foundations in cellular biology
              to results that can inform outcomes in clinical settings and everyday life. Explore our
              focus areas, meet collaborating teams, and see how you can get involved as a supporter
              or research partner.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link to="/research/hearing-restoration" className="btn-brand focus-ring inline-flex items-center">
                Explore Hearing Restoration
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
              <Link to="/research/grants" className="btn-outline-brand focus-ring inline-flex items-center">
                Research Grants and Support
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================== PROGRAM HIGHLIGHTS ===================== */}
      <section className="py-12 md:py-16">
        <div className="container-padded">
          <motion.h2 {...fadeUp(0)} className="text-2xl md:text-3xl font-bold">
            Program highlights
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Hearing Restoration */}
            <motion.div
              {...fadeUp(0.05)}
              className={`card p-6 border border-white/10 bg-slate-900/60 rounded-2xl ${cardHover}`}
            >
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-xl grid place-items-center mr-4 border border-white/10 bg-slate-950/60">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Hearing Restoration</h3>
                  <p className="text-slate-300 mt-2 text-justify">
                    Collaborative science focused on hair cell and synapse resilience and regeneration,
                    with pathways from discovery to translation.
                  </p>
                  <Link
                    to="/research/hearing-restoration"
                    className="inline-flex items-center mt-4 text-brand-blue hover:underline"
                  >
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Research Grants */}
            <motion.div
              {...fadeUp(0.1)}
              className={`card p-6 border border-white/10 bg-slate-900/60 rounded-2xl ${cardHover}`}
            >
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-xl grid place-items-center mr-4 border border-white/10 bg-slate-950/60">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Research Grants</h3>
                  <p className="text-slate-300 mt-2 text-justify">
                    Seed funding and collaborative support for studies spanning mechanisms, diagnostics,
                    interventions, assistive technology, and outcomes research.
                  </p>
                  <Link to="/research/grants" className="inline-flex items-center mt-4 text-brand-blue hover:underline">
                    View grants <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="text-slate-400 text-sm mt-4 text-justify">
            Modeled on proven research program structures you may recognize from organizations like HHF
            (for example, a restoration initiative and a grants program). Content here is original to your
            site, while the layout is inspired by public research nonprofit architecture.
          </p>
        </div>
      </section>

      {/* ===================== IMPACT STATS ===================== */}
      <section className="py-12 md:py-16 bg-slate-900/40 border-y border-white/10">
        <div className="container-padded">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { kpi: "30+", label: "Active collaborators" },
              { kpi: "120+", label: "Participants engaged" },
              { kpi: "15", label: "Current studies" },
              { kpi: "∞", label: "Curiosity and care" },
            ].map((s, i) => (
              <motion.div key={s.label} {...fadeUp(0.05 * i)}>
                <div className="text-4xl font-extrabold">{s.kpi}</div>
                <div className="text-slate-300 mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== RESEARCH AREAS ===================== */}
      <section className="py-12 md:py-16">
        <div className="container-padded">
          <motion.h2 {...fadeUp(0)} className="text-2xl md:text-3xl font-bold">
            Focus areas
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {researchAreas.map((a, i) => (
              <motion.div
                key={a.title}
                {...fadeUp(0.05 * (i + 1))}
                className={`p-6 rounded-2xl bg-slate-900/50 border border-white/10 ${cardHover}`}
              >
                <a.icon className="w-8 h-8" />
                <h3 className="text-lg font-semibold mt-3">{a.title}</h3>
                <p className="text-slate-300 mt-2 text-justify">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW FUNDING WORKS ===================== */}
      <section className="py-12 md:py-16 bg-slate-900/40 border-y border-white/10">
        <div className="container-padded">
          <motion.h2 {...fadeUp(0)} className="text-2xl md:text-3xl font-bold">
            How funding supports progress
          </motion.h2>

        <div className="grid md:grid-cols-4 gap-6 mt-6">
            {[
              { step: "01", title: "Ideas", desc: "Promising concepts shaped by evidence and unmet needs." },
              { step: "02", title: "Pilots", desc: "Feasibility, methods, and early signals that guide scale." },
              { step: "03", title: "Studies", desc: "Controlled investigations that refine and validate impact." },
              {
                step: "04",
                title: "Translation",
                desc: "Pathways to clinical services, devices, and education through responsible dissemination.",
              },
            ].map((t, i) => (
              <motion.div
                key={t.title}
                {...fadeUp(0.05 * (i + 1))}
                className={`p-6 rounded-2xl bg-slate-900/60 border border-white/10 ${cardHover}`}
              >
                <div className="text-sm text-slate-300">{t.step}</div>
                <h3 className="text-lg font-semibold mt-1">{t.title}</h3>
                <p className="text-slate-300 mt-2 text-justify">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FAQ + CTA ===================== */}
      <section className="py-12 md:py-16 bg-slate-900/40 border-t border-white/10">
        <div className="container-padded">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div {...fadeUp(0)}>
              <h2 className="text-2xl md:text-3xl font-bold">Questions and answers</h2>
              <div className="mt-4 space-y-3">
                {[
                  {
                    q: "Can I collaborate on a project?",
                    a:
                      "Yes. Reach out with your interests and relevant experience to explore partnership opportunities.",
                  },
                  {
                    q: "Do you support student led work?",
                    a:
                      "We encourage mentorship backed proposals with clear plans and appropriate oversight.",
                  },
                  {
                    q: "How do I stay informed?",
                    a:
                      "Subscribe for updates on funding calls, studies, and events.",
                  },
                ].map((f) => (
                  <details key={f.q} className="p-4 bg-slate-900/60 rounded-xl border border-white/10">
                    <summary className="cursor-pointer font-semibold flex items-center">
                      <HelpCircle className="w-4 h-4 mr-2" /> {f.q}
                    </summary>
                    <p className="text-slate-300 mt-2 text-justify">{f.a}</p>
                  </details>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.1)} className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <h3 className="text-xl font-semibold">Stay in the loop</h3>
              <p className="text-slate-300 mt-2 text-justify">
                Get research highlights, funding calls, and participation opportunities in your inbox.
              </p>
              <form className="mt-4 grid sm:grid-cols-[1fr_auto] gap-3">
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="px-4 py-3 rounded-xl bg-slate-950/70 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                />
                <button className="btn-brand">Subscribe</button>
              </form>
              <p className="text-xs text-slate-400 mt-3">We respect your privacy.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Inline CSS helper for justified copy with no auto-hyphenation */
if (typeof document !== "undefined") {
  const css = `
    .text-justify { text-align: justify; text-justify: inter-word; hyphens: none; }
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
}