import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  ClipboardList,
  CalendarCheck,
  ArrowRight,
  BookOpenCheck,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
});

export default function ResearchGrants() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* HERO */}
      <section className="container-padded py-12 md:py-16">
        <motion.div {...fadeUp(0)} className="max-w-3xl">
          <div className="inline-flex items-center rounded-full px-5 py-2 mb-5 bg-white/10 border border-white/10">
            <BadgeDollarSign className="w-5 h-5 mr-2" />
            <span className="text-sm font-semibold">Research Grants</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">Support that starts momentum</h1>
          <p className="text-slate-200 mt-4 text-lg" style={{ textAlign: "justify" }}>
            We provide seed funding and collaboration opportunities for projects spanning mechanisms,
            diagnostics, interventions, technology, and outcomes research. Proposals should emphasize rigor,
            transparency, and practical benefit for people affected by hearing and balance conditions.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link to="/research" className="btn-outline-brand inline-flex items-center">
              Explore research <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/donate" className="btn-brand inline-flex items-center">
              Support the program <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </motion.div>

        {/* AWARD TYPES (modeled after ERG categories, original wording) */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            {
              title: "Early Stage Investigator",
              desc:
                "For new investigators developing independent lines of inquiry with clear mentorship and feasible scope.",
            },
            {
              title: "Focused Discovery",
              desc:
                "For topic driven projects advancing a defined question, method, or population in hearing or balance science.",
            },
            {
              title: "Expanded Discovery",
              desc:
                "For work that requires added scope to validate, replicate, or extend promising early results.",
            },
          ].map((a, i) => (
            <motion.div
              key={a.title}
              {...fadeUp(0.05 * (i + 1))}
              className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 transition-transform hover:-translate-y-1.5"
            >
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="text-slate-300 mt-2" style={{ textAlign: "justify" }}>
                {a.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ELIGIBILITY */}
        <motion.div
          {...fadeUp(0.12)}
          className="mt-10 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Eligibility</h2>
          <ul className="mt-3 space-y-2 text-slate-300">
            {[
              "Applicants hold a relevant doctoral or clinical degree (e.g., PhD, MD, AuD) or are trainees with appropriate supervision.",
              "The host institution can administer grants and ensure compliance.",
              "Projects fall within hearing or balance science and align with annual priorities.",
              "Human participant or animal protocols (if applicable) have institutional approvals prior to award.",
            ].map((item) => (
              <li key={item} style={{ textAlign: "justify" }}>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* REVIEW PROCESS */}
        <motion.div
          {...fadeUp(0.18)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Review process</h2>
          <p className="text-slate-300 mt-2" style={{ textAlign: "justify" }}>
            Proposals undergo external expert review and internal panel discussion. Evaluations consider
            significance, approach and feasibility, investigator readiness, innovation, and potential impact.
            We also assess transparency plans and appropriate risk mitigation.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <motion.div
          {...fadeUp(0.24)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Timeline</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-3">
            {[
              {
                icon: ClipboardList,
                label: "Call for proposals",
                desc: "Guidance and priorities published. Optional Q&A session for applicants.",
              },
              {
                icon: CalendarCheck,
                label: "Submission deadline",
                desc: "Letter of intent or full proposal due by the posted date.",
              },
              {
                icon: BookOpenCheck,
                label: "Decisions",
                desc: "Notifications and next steps for award setup and compliance.",
              },
            ].map((t, idx) => (
              <div
                key={t.label}
                className="rounded-xl bg-slate-900/50 border border-white/10 p-4"
              >
                <t.icon className="w-5 h-5" />
                <div className="mt-2 font-semibold">{t.label}</div>
                <p className="text-slate-300 text-sm mt-1" style={{ textAlign: "justify" }}>
                  {t.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Link to="/research/grants/timeline" className="btn-outline-brand inline-flex items-center">
              See detailed timeline <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/newsletter" className="btn-brand inline-flex items-center">
              Get deadline alerts <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </motion.div>

        {/* BUDGET AND ALLOWABLE COSTS */}
        <motion.div
          {...fadeUp(0.3)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Budget and allowable costs</h2>
          <ul className="mt-3 space-y-2 text-slate-300">
            {[
              "Direct research expenses (personnel effort, supplies, participant costs, analysis, and dissemination).",
              "Equipment and software essential to the project’s aims.",
              "Reasonable travel for collaboration or results sharing when justified by the work plan.",
              "Indirect costs may be limited or capped; see each call for details.",
            ].map((item) => (
              <li key={item} style={{ textAlign: "justify" }}>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* OPEN SCIENCE AND REPORTING */}
        <motion.div
          {...fadeUp(0.36)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">Open science and reporting</h2>
          <p className="text-slate-300 mt-2" style={{ textAlign: "justify" }}>
            We encourage data sharing, preprints or peer reviewed publications, and clear acknowledgment
            of support. Awardees submit midterm and final reports describing progress, outcomes, and next steps.
          </p>
        </motion.div>

        {/* HOW TO APPLY */}
        <motion.div
          {...fadeUp(0.42)}
          className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-white/10"
        >
          <h2 className="text-xl font-semibold">How to apply</h2>
          <ol className="list-decimal ml-5 mt-3 space-y-2 text-slate-300">
            <li style={{ textAlign: "justify" }}>
              Preview the current priorities and eligibility criteria.
            </li>
            <li style={{ textAlign: "justify" }}>
              Prepare a concise abstract, milestones, and risk mitigation plan.
            </li>
            <li style={{ textAlign: "justify" }}>
              Submit by the posted deadline and include a biosketch and budget summary.
            </li>
          </ol>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn-brand inline-flex items-center">
              Discuss your proposal <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/research/grants/call" className="btn-outline-brand inline-flex items-center">
              Current call details <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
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