import React from "react";
import { Link } from "react-router-dom";
import {
  Microscope,
  Target,
  Shield,
  ArrowRight,
  Newspaper,
  Users,
  Award,
  Heart,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

/* ====== Assets ====== */
import background from "../assets/talking.jpg";   // HERO background (now full-bleed cover)
import doctorImage from "../assets/cmp.jpeg";  // Section image
import audiologistBg from "../assets/aud.jpg"; // Support CTA background

/* =========================
   Animation helpers
   ========================= */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* ===================== HERO (full-bleed cover) ===================== */}
      <section
        className="relative min-h-[100dvh] isolate overflow-hidden"
        aria-label="Research mission hero"
      >
        {/* Full-bleed background image */}
        <img
          src={background}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center center" }} // tweak if needed
          loading="eager"
          decoding="async"
        />

        {/* Brand wash overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              // darken + brand tints
              "linear-gradient(to right, rgba(7,11,22,0.80), rgba(7,11,22,0.60)), radial-gradient(60% 60% at 70% 0%, rgba(26,102,171,0.22) 0%, rgba(214,40,40,0.16) 40%, rgba(0,0,0,0) 70%)",
          }}
        />

        {/* Ambient glows */}
        <motion.div
          aria-hidden
          className="absolute -top-24 left-[-10%] h-72 w-72 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-primary), transparent 60%)", opacity: 0.35 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-10%] right-[-10%] h-80 w-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 65%)", opacity: 0.35 }}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />

        {/* Content */}
        <div className="container-padded relative z-10 text-center py-24 sm:py-28 md:py-32 lg:py-40">
          <motion.h1
            {...fadeUp(0)}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
          >
            Advancing hearing and balance research
          </motion.h1>
          <motion.p
            {...fadeUp(0.12)}
            className="text-lg sm:text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto mt-4 text-justify"
          >
            DUA Hearing Foundation supports innovative science and promotes hearing health education,
            working toward better treatments and, ultimately, cures for hearing loss and tinnitus.
          </motion.p>
          <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/research" className="btn-brand focus-ring justify-center">
              <Microscope className="w-5 h-5" />
              Explore research
            </Link>
            <Link to="/donate" className="btn-outline-brand focus-ring justify-center">
              <Heart className="w-5 h-5" />
              Donate
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===================== RESEARCH PROGRAMS ===================== */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-10">
            <div className="inline-flex items-center bg-white/10 rounded-full px-6 py-3 mb-6 border border-white/10">
              <Award className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">Research programs</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Focused investment in discovery</h2>
            <p className="text-slate-300 max-w-3xl mx-auto mt-3 text-justify">
              We fund early ideas that move the field forward and we build collaboration around restoration biology.
              Our programs emphasize rigorous methods, open communication, and community impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Emerging Investigator Grants */}
            <motion.div {...fadeUp(0.06)} className="card p-8 brand-border-hover hover:shadow-brand">
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-xl grid place-items-center shadow-teal flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
                >
                  <Microscope className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Emerging Investigator Grants</h3>
                  <p className="text-slate-300 mt-2 text-justify">
                    Seed support for early stage projects across hearing and balance science.
                    Awards help researchers gather the data needed for larger external funding.
                  </p>
                  <ul className="text-slate-300 mt-4 space-y-2">
                    {[
                      "Early stage seed support",
                      "Hearing and balance focus",
                      "Mentorship and community",
                    ].map((f) => (
                      <li key={f} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 mr-2 text-brand-blue" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Hearing Restoration Initiative */}
            <motion.div {...fadeUp(0.12)} className="card p-8 brand-border-hover hover:shadow-brand">
              <div className="flex items-start gap-4">
                <div
                  className="w-16 h-16 rounded-xl grid place-items-center shadow-teal flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
                >
                  <Target className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Hearing Restoration Initiative</h3>
                  <p className="text-slate-300 mt-2 text-justify">
                    A collaborative program focused on biological repair, including hair cell
                    and synapse pathways that aim to restore function.
                  </p>
                  <ul className="text-slate-300 mt-4 space-y-2">
                    {[
                      "Collaborative teams",
                      "Restoration biology",
                      "Open sharing of insights",
                    ].map((f) => (
                      <li key={f} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 mr-2 text-brand-blue" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== EDUCATION & RESOURCES ===================== */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-10">
            <div className="inline-flex items-center rounded-full px-6 py-3 mb-6 bg-white/10 border border-white/10">
              <Newspaper className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">Education and resources</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Trusted information for everyday life</h2>
            <p className="text-slate-300 max-w-3xl mx-auto mt-3 text-justify">
              Learn how hearing works, understand common conditions, and discover practical steps to
              protect your ears. Our guides are written in clear language with a science mindset.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "How hearing works", to: "/hearing-loss" },
              { title: "Types and causes of loss", to: "/hearing-loss" },
              { title: "Tinnitus basics", to: "/blog/tinnitus-memory" },
              { title: "Safe listening and protection", to: "/blog/prevent-hearing-loss" },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                {...fadeUp(0.06 * (i + 1))}
                className="card p-6 hover:shadow-brand transition-shadow"
              >
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="text-slate-300 mt-2 text-justify">
                  A short, practical overview with links to deeper reading and next steps.
                </p>
                <Link to={card.to} className="btn-link mt-4 inline-flex items-center">
                  Read guide <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PUBLICATIONS & EVENTS ===================== */}
      <section className="py-16">
        <div className="container-padded">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image (normalized to cover, no awkward borders) */}
            <motion.div {...fadeUp(0)} className="order-2 lg:order-1">
              <div className="relative group">
                {/* Use an aspect box to guarantee layout + cover to fill it */}
                <div className="relative w-full rounded-2xl shadow-soft overflow-hidden bg-slate-900">
                  <div className="aspect-[4/3] md:aspect-[16/10] lg:aspect-[16/9]">
                    <img
                      src={doctorImage}
                      alt="Researchers collaborating"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{ objectPosition: "center center" }}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 bg-white/90 text-slate-900 rounded-lg px-4 py-2">
                  <div className="flex items-center font-semibold">
                    <Users className="w-5 h-5 mr-2" />
                    Community and collaboration
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div {...fadeUp(0.06)} className="order-1 lg:order-2">
              <div className="inline-flex items-center rounded-full px-4 py-2 mb-4 bg-white/10 border border-white/10">
                <Newspaper className="w-4 h-4 mr-2 text-white" />
                <span className="text-sm font-semibold">Publications and webinars</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Sharing knowledge that makes a difference</h2>
              <p className="text-slate-300 mt-4 text-justify">
                Read accessible summaries of new findings, watch recorded talks, and subscribe for updates.
                We highlight practical insights that people can use in everyday contexts.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link to="/news" className="btn-brand focus-ring justify-center">
                  Latest articles
                </Link>
                <Link to="/news" className="btn-outline-brand focus-ring justify-center">
                  Webinars and events
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== TRANSPARENCY & IMPACT ===================== */}
      <section className="py-16">
        <div className="container-padded text-center">
          <motion.div {...fadeUp(0)}>
            <div className="inline-flex items-center bg-white/10 rounded-full px-6 py-3 mb-6 border border-white/10">
              <Shield className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">Transparency and impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">We are committed to accountability</h2>
            <p className="text-slate-200 mt-4 max-w-3xl mx-auto text-justify">
              We share how funds are allocated, how proposals are reviewed, and what outcomes we track.
              Explore our governance, financials, and grantmaking approach.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {[
              { icon: Award, title: "Grantmaking", desc: "Process, criteria, and cycles", to: "/research/grants" },
              { icon: Shield, title: "Governance", desc: "Policies and board oversight", to: "/about" },
              { icon: Users, title: "Leadership", desc: "Team and advisors", to: "/about" },
              { icon: Newspaper, title: "Financials", desc: "Reports and statements", to: "/donate" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(0.06 * (i + 1))}
                className="card p-8 text-center hover:shadow-brand transition-shadow"
              >
                <div
                  className="w-20 h-20 rounded-2xl grid place-items-center mx-auto mb-6 shadow-teal"
                  style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
                >
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-lg font-bold">{item.title}</h4>
                <p className="text-slate-300 mt-2">{item.desc}</p>
                <Link to={item.to} className="btn-link mt-4 inline-flex items-center">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== SUPPORT CTA (background cover) ===================== */}
      <section className="relative overflow-hidden min-h-[60vh] isolate">
        {/* Full-bleed background image as cover */}
        <img
          src={audiologistBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center center" }}
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient( to right, rgba(7,11,22,0.82), rgba(7,11,22,0.70) ), radial-gradient(60% 60% at 70% 0%, rgba(26,102,171,0.22) 0%, rgba(214,40,40,0.16) 40%, rgba(0,0,0,0) 70% )",
          }}
        />
        <div className="container-padded relative z-10 py-16">
          <motion.div {...fadeUp(0)} className="max-w-3xl">
            <div className="inline-flex items-center rounded-full px-6 py-3 mb-6 bg-white/10 border border-white/10">
              <Heart className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">Support the mission</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Your support powers discovery and education
            </h2>
            <p className="text-slate-200 mt-4 text-justify">
              With community support we can accelerate promising ideas, share actionable guidance,
              and build a healthier future for people with hearing loss and tinnitus.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link to="/donate" className="btn-brand focus-ring justify-center">
                Donate
              </Link>
              <Link to="/contact" className="btn-outline-brand focus-ring justify-center">
                Contact us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* Inline CSS helper: text justification (no automatic hyphenation) */
const styles = `
  .text-justify { text-align: justify; text-justify: inter-word; hyphens: none; }
`;
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}