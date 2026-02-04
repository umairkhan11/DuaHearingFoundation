import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Microscope, Atom, ArrowRight, BookOpenCheck } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
});

export default function ResearchHearingRestoration() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* HERO */}
      <section className="container-padded py-12 md:py-16">
        <motion.div {...fadeUp(0)} className="max-w-3xl">
          <div className="inline-flex items-center rounded-full px-5 py-2 mb-5 bg-white/10 border border-white/10">
            <Microscope className="w-5 h-5 mr-2" />
            <span className="text-sm font-semibold">Hearing Restoration</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">From biology to better hearing</h1>
          <p className="text-slate-200 mt-4 text-lg text-justify">
            We investigate resilience, repair, and regeneration in auditory pathways. Our cross
            disciplinary approach spans cellular models, advanced imaging, and translational studies
            that can inform improved diagnostics, interventions, and public guidance.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link to="/research" className="btn-outline-brand inline-flex items-center">
              Back to Research <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/research/grants" className="btn-brand inline-flex items-center">
              See funding opportunities <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </motion.div>

        {/* PILLARS */}
        <div className="grid lg:grid-cols-3 gap-6 mt-10">
          {[
            {
              title: "Mechanisms",
              desc:
                "Hair cells, synapses, ion channels, and immune interactions under stress and recovery.",
            },
            {
              title: "Measurement",
              desc:
                "Objective markers to track progression and response, including electrophysiology and imaging.",
            },
            {
              title: "Translation",
              desc:
                "Pathways from discovery to candidate therapies, best practices, and clinical implementation.",
            },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              {...fadeUp(0.05 * (i + 1))}
              className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 transition-transform hover:-translate-y-1.5"
            >
              <Atom className="w-8 h-8" />
              <h3 className="text-lg font-semibold mt-3">{c.title}</h3>
              <p className="text-slate-300 mt-2 text-justify">{c.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* THEMES (extended content) */}
        <motion.div
          {...fadeUp(0.15)}
          className="mt-10 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Key themes</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            {[
              {
                title: "Hair cell and synapse protection",
                text:
                  "Studying molecular pathways that promote survival and repair, including oxidative stress management and synaptic resilience after noise or ototoxic exposure.",
              },
              {
                title: "Peripheral and central plasticity",
                text:
                  "Understanding changes from cochlea to cortex that follow damage or restoration, and how these influence perception and outcomes.",
              },
              {
                title: "Biomarkers and endpoints",
                text:
                  "Identifying reliable, noninvasive measures that track progression and response across species and study designs.",
              },
              {
                title: "Translation to guidance",
                text:
                  "Connecting lab insights to responsible guidance for safe listening, risk reduction, and pathways toward future interventions.",
              },
            ].map((t) => (
              <div key={t.title} className="rounded-xl bg-slate-900/50 border border-white/10 p-4">
                <div className="font-semibold">{t.title}</div>
                <p className="text-slate-300 text-sm mt-2 text-justify">{t.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* METHODS */}
        <motion.div
          {...fadeUp(0.2)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Methods we support</h2>
          <ul className="mt-3 grid md:grid-cols-2 gap-3 text-slate-300">
            {[
              "Cellular and organoid models of cochlear structures",
              "Single cell and spatial transcriptomics",
              "In vivo electrophysiology and otoacoustic metrics",
              "High resolution and functional imaging",
              "Computational modeling and data informed analysis",
              "Preclinical validation and pilot human studies with appropriate oversight",
            ].map((m) => (
              <li key={m} className="text-justify">{m}</li>
            ))}
          </ul>
        </motion.div>

        {/* COLLABORATION */}
        <motion.div
          {...fadeUp(0.25)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Collaboration and data sharing</h2>
          <p className="text-slate-300 mt-2 text-justify">
            We encourage cross institutional teams, preprints or peer reviewed publications, and sharing
            of well documented datasets or analysis pipelines when feasible. Grantees submit interim and
            final reports describing progress, outcomes, and next steps.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn-brand inline-flex items-center">
              Contact us <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/research/grants" className="btn-outline-brand inline-flex items-center">
              Apply for support <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </motion.div>

        {/* ETHICS & OVERSIGHT */}
        <motion.div
          {...fadeUp(0.3)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Ethics and oversight</h2>
          <p className="text-slate-300 mt-2 text-justify">
            All projects must comply with institutional and regulatory requirements. Human participant or
            animal studies require approvals prior to award setup. We expect rigorous methods, appropriate
            risk management, and transparent reporting.
          </p>
        </motion.div>

        {/* OPEN QUESTIONS */}
        <motion.div
          {...fadeUp(0.35)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Open questions we are exploring</h2>
          <ul className="mt-3 space-y-2 text-slate-300">
            {[
              "What molecular pathways best promote hair cell and synapse repair in mature systems?",
              "Which biomarkers most reliably forecast functional change and response?",
              "How do central adaptations support or hinder restoration over time?",
              "What translation frameworks most effectively move discoveries toward practice?",
            ].map((q) => (
              <li key={q} className="text-justify">{q}</li>
            ))}
          </ul>
        </motion.div>

        {/* GET INVOLVED (CTA) */}
        <motion.div
          {...fadeUp(0.4)}
          className="mt-10 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Get involved</h2>
          <p className="text-slate-300 mt-2 text-justify">
            Collaborators and trainees help accelerate progress. If you are interested in data partnerships,
            mentorship, or appropriate study participation, we welcome your interest.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn-brand inline-flex items-center">
              Contact the team <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/research/studies" className="btn-outline-brand inline-flex items-center">
              Find studies and calls <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Note: We are a research nonprofit. We do not provide clinical services.
          </p>
        </motion.div>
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