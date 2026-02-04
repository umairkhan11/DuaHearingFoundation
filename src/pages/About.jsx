import { Target, Microscope, Heart, Check } from "lucide-react";
import { motion } from "framer-motion";

/* Animation */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

export default function About() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          aria-hidden
          className="absolute -top-24 -left-10 h-80 w-80 rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--brand-primary), transparent 60%)",
            opacity: 0.30,
          }}
          animate={{ y: [0, -10, 0], opacity: [0.25, 0.35, 0.25] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-10%] right-[-10%] h-96 w-96 rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--brand-accent), transparent 65%)",
            opacity: 0.30,
          }}
          animate={{ y: [0, 12, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
      </div>

      {/* HERO */}
      <section className="relative py-16 sm:py-20 bg-brand-gradient">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />
        <div className="container-padded text-center">
          <motion.h1
            {...fadeUp(0)}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            About{" "}
            <span className="text-[color:var(--brand-accent)]">
              Dua Hearing Foundation
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="mt-4 text-slate-300 text-base sm:text-lg max-w-readable mx-auto leading-relaxed text-justify"
          >
            Dua Hearing Foundation advances hearing and balance science through
            research funding, trusted education, and prevention awareness.
            We work toward a future where hearing loss and tinnitus can be
            more effectively treated and ultimately cured.
          </motion.p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-10 sm:py-12">
        <div className="container-padded">
          <motion.div
            {...fadeUp(0)}
            className="relative rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur p-6 sm:p-8 shadow-soft"
          >
            <div className="absolute -top-px inset-x-0 h-[2px] bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Our Mission</h2>

            <p className="mt-4 text-slate-300 max-w-readable text-justify">
              Our mission is to prevent and cure hearing loss and tinnitus through
              research innovation and public education. We support investigators
              exploring breakthroughs in hearing and balance science, strengthen
              community understanding of hearing health, and encourage prevention
              habits that protect lifelong listening. 
            </p>

            <p className="mt-3 text-slate-300 max-w-readable text-justify">
              Like leading hearing research nonprofits, our purpose is grounded
              in advancing scientific progress, promoting actionable knowledge,
              and ensuring equitable access to reliable information for all
              communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-6 sm:py-8">
        <div className="container-padded">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

            {/* Research Focus */}
            <motion.div
              {...fadeUp(0)}
              className="group relative rounded-xl border border-white/10 bg-slate-900/40 backdrop-blur p-6 text-center shadow-soft hover:-translate-y-1 transition-all brand-border-hover"
            >
              <div
                className="w-16 h-16 rounded-xl grid place-items-center mx-auto"
                style={{ background: "rgba(91,44,131,0.12)" }}
              >
                <Microscope className="w-8 h-8 text-[color:var(--brand-accent)]" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">Scientific Progress</h3>
              <p className="mt-2 text-slate-300 text-sm text-justify">
                We prioritize evidence based research exploring causes,
                mechanisms, and potential treatments for hearing and balance disorders.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div
              {...fadeUp(0.12)}
              className="group relative rounded-xl border border-white/10 bg-slate-900/40 backdrop-blur p-6 text-center shadow-soft hover:-translate-y-1 transition-all brand-border-hover"
            >
              <div
                className="w-16 h-16 rounded-xl grid place-items-center mx-auto"
                style={{ background: "rgba(91,44,131,0.12)" }}
              >
                <Target className="w-8 h-8 text-[color:var(--brand-accent)]" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">Education and Awareness</h3>
              <p className="mt-2 text-slate-300 text-sm text-justify">
                Our educational resources help communities understand hearing health,
                known risk factors, tinnitus science, and ways to adopt safer listening habits.
              </p>
            </motion.div>

            {/* Community Support */}
            <motion.div
              {...fadeUp(0.24)}
              className="group relative rounded-xl border border-white/10 bg-slate-900/40 backdrop-blur p-6 text-center shadow-soft hover:-translate-y-1 transition-all brand-border-hover"
            >
              <div
                className="w-16 h-16 rounded-xl grid place-items-center mx-auto"
                style={{ background: "rgba(91,44,131,0.12)" }}
              >
                <Heart className="w-8 h-8 text-[color:var(--brand-accent)]" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">Community Commitment</h3>
              <p className="mt-2 text-slate-300 text-sm text-justify">
                We advocate for accessible hearing health information and partner
                with communities to promote equitable learning, prevention, and engagement.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — REWRITTEN FOR NONPROFIT */}
      <section className="py-10 sm:py-14">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Why Support <span className="text-[color:var(--brand-accent)]">Our Work</span>?
            </h2>
            <p className="mt-3 text-slate-300 max-w-readable mx-auto text-justify">
              Our efforts fuel scientific discovery, advance public understanding,
              and strengthen prevention so future generations can experience
              healthier hearing for life.
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Transparent grantmaking and mission driven funding",
              "Public education grounded in research",
              "Collaboration with scientists, advocates, and communities",
              "Commitment to long term impact and prevention",
            ].map((item, idx) => (
              <motion.div
                key={item}
                {...fadeUp(idx * 0.1)}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-slate-900/40 p-4 hover:bg-slate-900/60 transition-colors"
              >
                <div
                  className="mt-1 grid place-items-center rounded-full w-6 h-6 shrink-0"
                  style={{ background: "var(--brand-primary)" }}
                >
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-slate-200 text-sm sm:text-base text-justify">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT — rewritten to match nonprofit research org */}
      <section className="pb-16 sm:pb-20">
        <div className="container-padded">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {[
              { value: "10+", label: "Years advancing hearing research" },
              { value: "Community", label: "Education and outreach initiatives" },
              { value: "Grants", label: "Supporting scientific innovation" },
              { value: "Prevention", label: "Promoting safer listening habits" },
            ].map((s, idx) => (
              <motion.div
                key={s.label}
                {...fadeUp(idx * 0.12)}
                className="rounded-xl border border-white/10 bg-slate-900/40 p-5 text-center hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(0,167,163,0.35)] transition-all"
              >
                <div
                  className="text-2xl sm:text-3xl font-extrabold"
                  style={{
                    color: "var(--brand-accent)",
                    textShadow: "0 0 18px rgba(0,167,163,0.25)",
                  }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-slate-300 text-xs sm:text-sm text-justify">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}